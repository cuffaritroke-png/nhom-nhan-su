/* Nhóm Nhân Sự — lớp dữ liệu thật kết nối Supabase (Postgres + Auth + Storage) */
window.DB = (function () {
  "use strict";

  var cfg = window.APP_CONFIG || {};
  var client = null;
  var TABLES = ["companies", "departments", "employees", "attendance", "leaves", "payroll",
    "activity", "profiles", "vouchers", "finance_settings", "partners", "debts"];
  var last = null;
  var queue = Promise.resolve();
  var reloadTimer = null;
  var onRemote = null;
  var demo = false;
  var demoCache = null;

  function init() {
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) return false;
    if (!window.supabase) throw new Error("Không nạp được thư viện Supabase (vendor/supabase.min.js)");
    client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    return true;
  }
  function ready() { return !!client; }
  function assert() { if (!client) throw new Error("Chưa cấu hình Supabase"); }
  function isDemo() { return demo; }
  function startDemo() {
    if (typeof window.DEMO_DATA !== "function") throw new Error("Bản này không có dữ liệu demo.");
    demo = true;
    demoCache = null;
    last = null;
  }
  function stopDemo() { demo = false; demoCache = null; last = null; }
  function demoSession() {
    return { user: { id: "demo-auth-1", email: "giamdoc@nhomnhansu.demo" } };
  }

  function today() {
    var d = new Date();
    return [d.getDate(), d.getMonth() + 1, d.getFullYear()].map(function (n) { return String(n).padStart(2, "0"); }).join("/");
  }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0, v = c === "x" ? r : (r & 3 | 8);
      return v.toString(16);
    });
  }
  function omit(obj) {
    var keys = Array.prototype.slice.call(arguments, 1);
    var out = {};
    Object.keys(obj || {}).forEach(function (k) { if (keys.indexOf(k) < 0) out[k] = obj[k]; });
    return out;
  }
  function roleCode(label) {
    return label === "Giám đốc" ? "director" : label === "HR" ? "hr" :
      label === "Kế toán" ? "accountant" : "manager";
  }
  function roleLabel(code) {
    return code === "director" ? "Giám đốc" : code === "hr" ? "HR" :
      code === "accountant" ? "Kế toán" : "Trưởng phòng";
  }

  /* Chuyển dữ liệu trong bộ nhớ sang bản ghi Postgres */
  function norm(table, o) {
    switch (table) {
      case "companies":
        return { id: o.id, data: omit(o, "id") };
      case "departments":
        return { id: o.id, company_id: o.companyId || null, parent_id: o.parentId || null, data: omit(o, "id", "companyId", "parentId") };
      case "employees":
        return { id: o.id, company_id: o.companyId || null, dept_id: o.deptId || null, code: o.code || "", data: omit(o, "id", "companyId", "deptId", "code") };
      case "attendance":
        return { emp_id: o.empId, company_id: o.companyId || null, month: o.month, data: omit(o, "empId", "companyId", "month") };
      case "leaves":
        return { id: o.id, emp_id: o.empId || null, company_id: o.companyId || null, data: omit(o, "id", "empId", "companyId") };
      case "payroll":
        return { id: o.id, emp_id: o.empId || null, company_id: o.companyId || null, month: o.month, data: omit(o, "id", "empId", "companyId", "month") };
      case "activity":
        return { id: o.id, actor_id: o.actorId || null, company_id: o.companyId || null, data: omit(o, "id", "actorId", "companyId") };
      case "profiles":
        return {
          id: o.id, auth_id: o.authId || null, email: o.email || "", full_name: o.name || "",
          role: roleCode(o.role), company_ids: o.companyIds || [], department_ids: o.departmentIds || [],
          status: o.status || "Chờ chấp nhận", joined: o.joined || "", locked: !!o.locked
        };
      case "vouchers":
        return { id: o.id, company_id: o.companyId || null, locked: !!o.locked,
          data: omit(o, "id", "companyId", "locked") };
      case "finance_settings":
        return { company_id: o.companyId || null, data: omit(o, "companyId") };
      case "partners":
        return { id: o.id, company_id: o.companyId || null, data: omit(o, "id", "companyId") };
      case "debts":
        return { id: o.id, company_id: o.companyId || null, data: omit(o, "id", "companyId") };
    }
    return o;
  }
  function rowKey(table, r) {
    if (table === "attendance") return r.emp_id + "|" + r.month;
    if (table === "finance_settings") return r.company_id;
    return r.id;
  }
  function mapOf(table, rows) {
    var m = {};
    (rows || []).forEach(function (r) { m[rowKey(table, r)] = r; });
    return m;
  }
  function fromRow(table, r) {
    switch (table) {
      case "companies": return Object.assign({ id: r.id }, r.data || {});
      case "departments": return Object.assign({ id: r.id, companyId: r.company_id, parentId: r.parent_id }, r.data || {});
      case "employees": return Object.assign({ id: r.id, companyId: r.company_id, deptId: r.dept_id, code: r.code }, r.data || {});
      case "attendance": return Object.assign({ empId: r.emp_id, companyId: r.company_id, month: r.month }, r.data || {});
      case "leaves": return Object.assign({ id: r.id, empId: r.emp_id, companyId: r.company_id }, r.data || {});
      case "payroll": return Object.assign({ id: r.id, empId: r.emp_id, companyId: r.company_id, month: r.month }, r.data || {});
      case "activity": return Object.assign({ id: r.id, actorId: r.actor_id, companyId: r.company_id }, r.data || {});
      case "profiles": return {
        id: r.id, authId: r.auth_id, email: r.email, name: r.full_name,
        role: roleLabel(r.role), companyIds: r.company_ids || [], departmentIds: r.department_ids || [],
        status: r.status, joined: r.joined, locked: !!r.locked
      };
      case "vouchers": return Object.assign({ id: r.id, companyId: r.company_id, locked: !!r.locked }, r.data || {});
      case "finance_settings": return Object.assign({ companyId: r.company_id }, r.data || {});
      case "partners": return Object.assign({ id: r.id, companyId: r.company_id }, r.data || {});
      case "debts": return Object.assign({ id: r.id, companyId: r.company_id }, r.data || {});
    }
    return r;
  }

  async function load() {
    if (demo) return demoCache || (demoCache = window.DEMO_DATA());
    assert();
    var res = {};
    await Promise.all(TABLES.map(async function (t) {
      var q = await client.from(t).select("*");
      if (q.error) throw new Error(t + ": " + q.error.message);
      res[t] = q.data || [];
    }));
    last = {};
    TABLES.forEach(function (t) { last[t] = mapOf(t, res[t]); });

    var attendance = {};
    res.attendance.forEach(function (r) {
      var k = r.month + "|" + r.emp_id;
      attendance[k] = Object.assign({ empId: r.emp_id, companyId: r.company_id, month: r.month }, r.data || {});
    });
    return {
      companies: res.companies.map(function (r) { return fromRow("companies", r); }),
      departments: res.departments.map(function (r) { return fromRow("departments", r); }),
      employees: res.employees.map(function (r) { return fromRow("employees", r); }),
      attendance: attendance,
      leaves: res.leaves.map(function (r) { return fromRow("leaves", r); }),
      payroll: res.payroll.map(function (r) { return fromRow("payroll", r); }),
      accounts: res.profiles.map(function (r) { return fromRow("profiles", r); }),
      activity: res.activity.map(function (r) { return fromRow("activity", r); }),
      vouchers: res.vouchers.map(function (r) { return fromRow("vouchers", r); }),
      financeSettings: res.finance_settings.map(function (r) { return fromRow("finance_settings", r); }),
      partners: res.partners.map(function (r) { return fromRow("partners", r); }),
      debts: res.debts.map(function (r) { return fromRow("debts", r); })
    };
  }

  function buildSnapshot(data) {
    var snap = {};
    TABLES.forEach(function (t) { snap[t] = {}; });
    data.companies.forEach(function (o) { snap.companies[o.id] = norm("companies", o); });
    data.departments.forEach(function (o) { snap.departments[o.id] = norm("departments", o); });
    data.employees.forEach(function (o) { snap.employees[o.id] = norm("employees", o); });
    Object.keys(data.attendance || {}).forEach(function (k) {
      var a = data.attendance[k];
      var row = norm("attendance", a);
      var key = rowKey("attendance", row);
      snap.attendance[key] = row;
    });
    data.leaves.forEach(function (o) { snap.leaves[o.id] = norm("leaves", o); });
    data.payroll.forEach(function (o) { snap.payroll[o.id] = norm("payroll", o); });
    data.accounts.forEach(function (o) { snap.profiles[o.id] = norm("profiles", o); });
    data.activity.forEach(function (o) { snap.activity[o.id] = norm("activity", o); });
    (data.vouchers || []).forEach(function (o) { snap.vouchers[o.id] = norm("vouchers", o); });
    (data.financeSettings || []).forEach(function (o) { snap.finance_settings[o.companyId] = norm("finance_settings", o); });
    (data.partners || []).forEach(function (o) { snap.partners[o.id] = norm("partners", o); });
    (data.debts || []).forEach(function (o) { snap.debts[o.id] = norm("debts", o); });
    return snap;
  }

  function stable(v) {
    if (v === null || typeof v !== "object") return JSON.stringify(v);
    if (Array.isArray(v)) return "[" + v.map(stable).join(",") + "]";
    return "{" + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ":" + stable(v[k]); }).join(",") + "}";
  }
  async function doSync(data) {
    assert();
    var next = buildSnapshot(data);
    var prev = last || {};
    var empIds = Object.keys(next.employees || {});
    var coIds = Object.keys(next.companies || {});
    var deptIds = Object.keys(next.departments || {});
    for (var i = 0; i < TABLES.length; i++) {
      var t = TABLES[i];
      var before = prev[t] || {}, after = next[t];
      var upserts = [], dels = [];
      Object.keys(after).forEach(function (k) {
        if (stable(before[k]) !== stable(after[k])) upserts.push(after[k]);
      });
      // Không gửi bản ghi con trỏ tới nhân viên / công ty / phòng ban đã bị xoá
      // (server đã xoá theo on delete cascade; gửi lại sẽ vi phạm khoá ngoại)
      upserts = upserts.filter(function (r) {
        if (r.emp_id && empIds.indexOf(r.emp_id) < 0) return false;
        if (r.company_id && coIds.indexOf(r.company_id) < 0) return false;
        if (r.dept_id && deptIds.indexOf(r.dept_id) < 0) return false;
        if (r.parent_id && deptIds.indexOf(r.parent_id) < 0) return false;
        return true;
      });
      Object.keys(before).forEach(function (k) { if (!after[k]) dels.push(before[k]); });
      if (dels.length && t !== "finance_settings") {
        if (t === "attendance") {
          for (var j = 0; j < dels.length; j++) {
            var r = await client.from(t).delete().eq("emp_id", dels[j].emp_id).eq("month", dels[j].month);
            if (r.error) throw new Error("Xoá " + t + ": " + r.error.message);
          }
        } else {
          var d = await client.from(t).delete().in("id", dels.map(function (x) { return x.id; }));
          if (d.error) throw new Error("Xoá " + t + ": " + d.error.message);
        }
      }
      if (upserts.length) {
        var conflict = t === "attendance" ? "emp_id,month" : t === "finance_settings" ? "company_id" : "id";
        var u = await client.from(t).upsert(upserts, { onConflict: conflict });
        if (u.error) throw new Error("Lưu " + t + ": " + u.error.message);
      }
    }
    last = next;
  }

  /* Xếp hàng các lần lưu, không để hai lần ghi chồng nhau */
  function sync(data) {
    var p = queue.then(function () { return doSync(data); });
    queue = p.catch(function () {});
    return p;
  }

  function onError(fn) { errorHandler = fn; }
  var errorHandler = function (err) { console.error(err); };
  function commit(data) {
    if (demo) return Promise.resolve();
    return sync(data).catch(function (err) { errorHandler(err); throw err; });
  }

  /* Auth */
  async function session() {
    if (demo) return demoSession();
    assert();
    var r = await client.auth.getSession();
    return r.data.session;
  }
  async function signIn(email, password) {
    assert();
    demo = false;
    var r = await client.auth.signInWithPassword({ email: email.trim(), password: password });
    if (r.error) throw new Error(friendlyAuth(r.error.message));
    return r.data;
  }
  async function signUp(email, password, fullName) {
    assert();
    demo = false;
    var r = await client.auth.signUp({
      email: email.trim(), password: password,
      options: { data: { full_name: fullName.trim() } }
    });
    if (r.error) throw new Error(friendlyAuth(r.error.message));
    return r.data;
  }
  async function signOut() {
    if (demo) { stopDemo(); return; }
    assert();
    var r = await client.auth.signOut();
    if (r.error) throw new Error(r.error.message);
  }
  async function deleteMyAccount() {
    if (demo) { stopDemo(); return; }
    assert();
    var r = await client.rpc("delete_my_account");
    if (r.error) {
      var msg = String(r.error.message || "");
      if (/Could not find the function|does not exist/i.test(msg)) throw new Error("Máy chủ chưa bật chức năng xoá tài khoản. Hãy liên hệ người quản trị.");
      throw new Error(msg);
    }
    try { await client.auth.signOut(); } catch (e) {}
  }
  /* Đăng ký thiết bị nhận thông báo đẩy (APNs token) */
  async function savePushToken(token) {
    if (demo || !token) return;
    assert();
    var s = await client.auth.getSession();
    var uid = s && s.data && s.data.session && s.data.session.user ? s.data.session.user.id : null;
    if (!uid) return;
    var r = await client.from("push_tokens").upsert({ token: String(token), auth_id: uid, platform: "ios" }, { onConflict: "token" });
    if (r.error) throw new Error(r.error.message);
  }
  async function removePushToken(token) {
    if (demo || !token) return;
    assert();
    try { await client.from("push_tokens").delete().eq("token", String(token)); } catch (e) {}
  }
  async function bootstrapDirector() {
    if (demo) return null;
    assert();
    var r = await client.rpc("bootstrap_director");
    if (r.error) throw new Error(r.error.message);
    return r.data;
  }
  function friendlyAuth(msg) {
    var s = String(msg || "");
    if (/Invalid login credentials/i.test(s)) return "Email hoặc mật khẩu không đúng.";
    if (/Email not confirmed/i.test(s)) return "Email chưa được xác nhận. Kiểm tra hộp thư để bấm link xác nhận.";
    if (/already registered|User already/i.test(s)) return "Email này đã đăng ký. Hãy đăng nhập hoặc liên hệ Giám đốc nhóm.";
    if (/Password should be at least/i.test(s)) return "Mật khẩu phải có ít nhất 6 ký tự.";
    if (/Unable to validate email/i.test(s)) return "Địa chỉ email không hợp lệ.";
    if (/Email rate limit/i.test(s)) return "Gửi email quá nhiều lần. Vui lòng thử lại sau ít phút.";
    return s;
  }

  /* Tài liệu đính kèm (Supabase Storage, bucket riêng 'ho-so') */
  async function uploadDoc(file, empId) {
    if (demo) return { name: file.name || "tai-lieu.pdf", date: today(), path: "demo/" + empId + "/" + (file.name || "tai-lieu") };
    assert();
    var safe = String(file.name || "tai-lieu").replace(/[^\w.\-\u00C0-\u1FFF]+/g, "_").slice(0, 120);
    var path = empId + "/" + Date.now() + "-" + safe;
    var r = await client.storage.from("ho-so").upload(path, file, { upsert: false });
    if (r.error) throw new Error("Tải lên thất bại: " + r.error.message);
    return { name: file.name, date: today(), path: path };
  }
  async function docUrl(path) {
    if (demo) throw new Error("Bản demo không mở được tệp đính kèm.");
    assert();
    var r = await client.storage.from("ho-so").createSignedUrl(path, 600);
    if (r.error) throw new Error("Không mở được tệp: " + r.error.message);
    return r.data.signedUrl;
  }

  /* Đồng bộ khi có thay đổi từ thiết bị khác */
  function subscribe(cb) {
    onRemote = cb;
    if (!client || demo) return;
    if (subscribe.bound) return;
    subscribe.bound = true;
    var ch = client.channel("nhomnhansu-sync");
    TABLES.forEach(function (t) {
      ch.on("postgres_changes", { event: "*", schema: "public", table: t }, function () {
        clearTimeout(reloadTimer);
        reloadTimer = setTimeout(function () { if (onRemote) onRemote(); }, 600);
      });
    });
    ch.subscribe();
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && !demo && onRemote) onRemote();
    });
  }

  return {
    init: init, ready: ready, load: load, commit: commit, onError: onError,
    session: session, signIn: signIn, signUp: signUp, signOut: signOut,
    bootstrapDirector: bootstrapDirector, uploadDoc: uploadDoc, docUrl: docUrl,
    subscribe: subscribe, uuid: uuid, today: today, roleLabel: roleLabel,
    friendlyAuth: friendlyAuth, isDemo: isDemo, startDemo: startDemo, stopDemo: stopDemo,
    deleteMyAccount: deleteMyAccount, savePushToken: savePushToken, removePushToken: removePushToken
  };
})();

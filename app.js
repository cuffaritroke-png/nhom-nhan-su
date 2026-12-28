/* Nhóm Nhân Sự — ứng dụng quản lý nhân sự nhiều công ty (Supabase + vanilla JS) */
(function () {
  "use strict";

  var ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 8h1m4 0h1M9 12h1m4 0h1M9 16h1m4 0h1M10 21v-3h4v3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 14h2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    chevrons: '<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    chevronLeft: '<path d="m15 6-6 6 6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    more: '<circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="m5 12 4 4L19 7"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13M9 7V4h6v3"/>',
    logout: '<path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3M16 17l5-5-5-5M21 12H9"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    alert: '<path d="M12 9v4m0 4h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>',
    userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6m-3-3h6"/>',
    upload: '<path d="M12 16V4m0 0-4 4m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    swap: '<path d="M7 7h13m0 0-4-4m4 4-4 4M17 17H4m0 0 4-4m-4 4 4 4"/>',
    chart: '<path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/>'
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) { return new Intl.NumberFormat("vi-VN").format(Number(n) || 0) + " đ"; }
  function num(n) { return new Intl.NumberFormat("vi-VN").format(Number(n) || 0); }
  function initials(name) {
    var parts = String(name || "").trim().split(/\s+/);
    if (!parts.length || !parts[0]) return "?";
    return (parts[parts.length - 2] ? parts[parts.length - 2][0] : parts[0][0]) + parts[parts.length - 1][0];
  }
  function toneOf(str) {
    var s = String(str || ""), t = 0;
    for (var i = 0; i < s.length; i++) t += s.charCodeAt(i);
    return t % 5;
  }
  function avatar(person, size) {
    var cls = "avatar" + (size ? " avatar--" + size : "") + " avatar--" + toneOf(person.name);
    var img = person.avatar ? '<img src="' + esc(person.avatar) + '" alt="" loading="lazy" onerror="this.remove()">' : "";
    return '<span class="' + cls + '" title="' + esc(person.name) + '">' + esc(initials(person.name)) + img + "</span>";
  }
  function companyIcon(short, name) {
    return '<span class="company-icon" title="' + esc(name || short) + '">' + esc(String(short || "CT").slice(0, 2).toUpperCase()) + "</span>";
  }
  function badge(text, tone, plain) {
    return '<span class="badge badge--' + (tone || "neutral") + (plain ? " badge--plain" : "") + '">' + esc(text) + "</span>";
  }

  /* ===== Dữ liệu thật (tải từ Supabase, không có dữ liệu mẫu) ===== */
  function pad(n) { return String(n).padStart(2, "0"); }
  function todayStr() { return DB.today(); }
  function monthOf(d) {
    var p = String(d || "").split("/");
    return p.length === 3 ? p[1] + "/" + p[2] : "";
  }
  function monthBack(n) {
    var d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - n);
    return pad(d.getMonth() + 1) + "/" + d.getFullYear();
  }
  function recentMonths(n) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(monthBack(i));
    return out;
  }
  var TODAY = todayStr();
  var MONTH = monthBack(0);

  function emptyData() {
    return { companies: [], departments: [], employees: [], leaves: [], attendance: {}, payroll: [],
      accounts: [], activity: [], vouchers: [], financeSettings: [], partners: [], debts: [] };
  }
  var data = emptyData();
  var me = { id: null, name: "", email: "", role: "Giám đốc", companyIds: [], departmentIds: [] };
  var currentUserId = null;
  var booted = false;

  var state = {
    route: "tong-quan", param: null,
    scope: "all",
    empStatus: "Tất cả", empCompany: "all", empDept: "all", empQuery: "", empPage: 1, empSelected: [],
    profileTab: "Thông tin",
    attMonth: MONTH, attScope: "all", attTab: "Bảng chấm công", attPage: 1,
    payMonth: MONTH, payScope: "all", payStatus: "Tất cả", payQuery: "", payPage: 1,
    finMonth: MONTH, finScope: "all", finKind: "Tất cả", finStatus: "Tất cả", finPage: 1,
    debtTab: "Công nợ", debtScope: "all", debtKind: "Tất cả", debtStatus: "Tất cả", debtPage: 1, partnerQuery: "",
    reportMonth: MONTH, reportScope: "all",
    settingsTab: "Thành viên & vai trò", accStatus: "Tất cả", accQuery: "", settingCompany: null,
    expandedDepts: {}
  };

  function save() {
    DB.commit(data).catch(function (err) { toast("Chưa lưu được: " + err.message); });
  }
  function company(id) { return data.companies.find(function (c) { return c.id === id; }) || null; }
  function companyShort(id) { var c = company(id); return c ? c.short : "—"; }
  function dept(id) { return data.departments.find(function (d) { return d.id === id; }) || null; }
  function emp(id) { return data.employees.find(function (e) { return e.id === id; }) || null; }
  function inScope(companyId, scope) { return !scope || scope === "all" || companyId === scope; }
  function scopeLabel() {
    if (state.scope === "all") return "Tất cả công ty";
    var c = company(state.scope);
    return c ? c.short : "Tất cả công ty";
  }
  function attOf(id, month) {
    var key = (month || state.attMonth) + "|" + id;
    return data.attendance[key] || { present: 0, late: 0, absent: 0, leave: 0, totalHours: 0, recent: [] };
  }
  function allowedCompanies() {
    if (me.role === "Giám đốc") return data.companies.slice();
    if (me.role === "HR" || me.role === "Kế toán") {
      return data.companies.filter(function (c) { return !me.companyIds.length || me.companyIds.indexOf(c.id) >= 0; });
    }
    var ids = me.companyIds.slice();
    data.departments.forEach(function (d) { if (me.departmentIds.indexOf(d.id) >= 0 && ids.indexOf(d.companyId) < 0) ids.push(d.companyId); });
    return data.companies.filter(function (c) { return !ids.length || ids.indexOf(c.id) >= 0; });
  }
  function can(action) {
    if (me.role === "Giám đốc") return true;
    if (me.role === "HR") {
      return ["view:employees", "edit:employees", "edit:contracts", "approve:leaves", "create:leaves",
        "view:payroll", "export:payroll", "view:settings", "edit:company-settings", "view:accounts", "export:att",
        "view:finance", "create:vouchers", "approve:vouchers", "export:finance",
        "view:debts", "edit:debts", "edit:partners", "view:reports", "export:reports"].indexOf(action) >= 0;
    }
    if (me.role === "Kế toán") {
      return ["view:finance", "create:vouchers", "export:finance",
        "view:debts", "edit:debts", "edit:partners", "view:reports", "export:reports"].indexOf(action) >= 0;
    }
    return ["view:employees", "approve:leaves", "create:leaves", "export:att",
      "view:finance", "create:vouchers", "export:finance",
      "view:debts", "view:reports", "export:reports"].indexOf(action) >= 0;
  }
  function finSetting(cid) {
    var s = (data.financeSettings || []).find(function (x) { return x.companyId === cid; });
    return { companyId: cid, limitHr: s && s.limitHr != null ? Number(s.limitHr) : 10000000,
      limitManager: s && s.limitManager != null ? Number(s.limitManager) : 3000000,
      closedMonth: s ? s.closedMonth || "" : "" };
  }
  function setFinSetting(cid, key, val) {
    data.financeSettings = data.financeSettings || [];
    var s = data.financeSettings.find(function (x) { return x.companyId === cid; });
    if (!s) { s = Object.assign(finSetting(cid)); data.financeSettings.push(s); }
    s[key] = val;
  }
  function monthIndex(m) {
    var p = String(m || "").split("/");
    return p.length === 2 ? (+p[1]) * 12 + (+p[0]) : 0;
  }
  function isMonthClosed(cid, month) {
    var c = finSetting(cid).closedMonth;
    return !!c && !!month && monthIndex(month) <= monthIndex(c);
  }
  function canApproveVoucher(v) {
    if (!v || v.locked || v.status !== "Chờ duyệt") return false;
    if (me.role === "Giám đốc") return true;
    if (me.role !== "HR") return false;
    return v.stage !== "Director" && v.createdBy !== me.name && (Number(v.amount) || 0) <= finSetting(v.companyId).limitHr;
  }
  function voucherStage(v) {
    if (v.kind !== "Chi" || v.status !== "Chờ duyệt") return "";
    return v.stage === "Director" ? "Giám đốc" : "HR";
  }
  function partner(id) { return (data.partners || []).find(function (p) { return p.id === id; }) || null; }
  function partnerName(id) { var p = partner(id); return p ? p.name : "—"; }
  function debtRemaining(d) { return Math.max(0, (Number(d.amount) || 0) - (Number(d.paid) || 0)); }
  function debtSortKey(d) {
    var p = String(d.dueDate || "").split("/");
    return p.length === 3 ? (+p[2]) * 10000 + (+p[1]) * 100 + (+p[0]) : 99999999;
  }
  function debtStatus(d) {
    if (debtRemaining(d) <= 0) return "Đã tất toán";
    if (d.dueDate && daysBetween(TODAY, d.dueDate) < 0) return "Quá hạn";
    return "Còn nợ";
  }
  function voucherAppliesDebt(v) {
    return !!(v && v.partnerId && v.status === "Đã duyệt" && (Number(v.amount) || 0) > 0 && partner(v.partnerId));
  }
  /* Ghi nhận / hoàn tác việc gắn phiếu thu–chi vào công nợ của đối tác (trả bớt nợ cũ nhất trước) */
  function adjustDebtsForVoucher(v, sign) {
    if (!v || !v.partnerId) return 0;
    var target = v.kind === "Thu" ? "Phải thu" : "Phải trả";
    if (sign < 0) {
      var reverted = 0;
      (data.debts || []).forEach(function (d) {
        if (d.companyId !== v.companyId || d.partnerId !== v.partnerId) return;
        (d.payments || []).slice().forEach(function (p) {
          if (p.code === v.code) {
            d.paid = Math.max(0, (Number(d.paid) || 0) - (Number(p.amount) || 0));
            d.payments = d.payments.filter(function (x) { return x !== p; });
            reverted += Number(p.amount) || 0;
          }
        });
      });
      return reverted;
    }
    var left = Number(v.amount) || 0;
    var list = (data.debts || []).filter(function (d) {
      return d.companyId === v.companyId && d.partnerId === v.partnerId && d.kind === target && debtRemaining(d) > 0;
    }).sort(function (a, b) { return debtSortKey(a) - debtSortKey(b) || String(a.id).localeCompare(String(b.id)); });
    for (var i = 0; i < list.length && left > 0; i++) {
      var d = list[i], pay = Math.min(left, debtRemaining(d));
      d.paid = (Number(d.paid) || 0) + pay;
      d.payments = (d.payments || []).concat([{ code: v.code, date: v.date, amount: pay }]);
      left -= pay;
    }
    return (Number(v.amount) || 0) - left;
  }
  function canDeleteVoucher(v) {
    if (!v || v.locked || isMonthClosed(v.companyId, v.month)) return false;
    if (me.role === "Giám đốc") return true;
    return me.role === "HR" && v.createdBy === me.name && v.status !== "Đã khoá";
  }
  function clampState() {
    var allowed = allowedCompanies().map(function (c) { return c.id; });
    function fix(v) { return v === "all" || allowed.indexOf(v) >= 0 ? v : "all"; }
    state.scope = fix(state.scope);
    state.empCompany = fix(state.empCompany);
    state.attScope = fix(state.attScope);
    state.payScope = fix(state.payScope);
    state.finScope = fix(state.finScope);
    state.debtScope = fix(state.debtScope);
    state.reportScope = fix(state.reportScope);
    if (state.settingCompany && allowed.indexOf(state.settingCompany) < 0) state.settingCompany = null;
    if (!state.settingCompany && allowed.length) state.settingCompany = allowed[0];
    if (!can("view:employees") && (state.route === "nhan-vien" || state.route === "nhan-vien-detail" || state.route === "cham-cong")) state.route = "tong-quan";
    if (!can("view:payroll") && state.route === "bang-luong") state.route = "tong-quan";
    if (!can("view:finance") && state.route === "thu-chi") state.route = "tong-quan";
    if (!can("view:settings") && state.route === "cai-dat") state.route = "tong-quan";
    if (!can("view:debts") && state.route === "cong-no") state.route = "tong-quan";
    if (!can("view:reports") && state.route === "bao-cao") state.route = "tong-quan";
  }
  function shortStamp() {
    var d = new Date();
    return pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + " · " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function logActivity(text, target, targetId, companyId) {
    data.activity.unshift({
      id: DB.uuid(), actorId: currentUserId, companyId: companyId || null,
      actorName: me.name, text: text, target: String(target || ""), targetId: targetId || "",
      meta: (companyId && companyShort(companyId) !== "—" ? companyShort(companyId) + " · " : "") + shortStamp()
    });
    if (data.activity.length > 40) data.activity.length = 40;
  }
  function accountScopeLabel(u) {
    var ids = u.companyIds || [];
    if (!ids.length) return "Tất cả công ty";
    if (ids.length === 1) return companyShort(ids[0]);
    return ids.length + " công ty";
  }
  function statusTone(s) {
    if (s === "Đang làm" || s === "Còn hiệu lực" || s === "Đã duyệt" || s === "Đã chốt" || s === "Đang hoạt động" || s === "Đúng giờ" || s === "Đã ghi nhận" || s === "Đã khoá") return "success";
    if (s === "Thử việc" || s === "Sắp hết hạn" || s === "Chờ duyệt" || s === "Đi muộn" || s === "Chờ ký" || s === "Chờ chấp nhận") return "warning";
    if (s === "Nghỉ thai sản" || s === "Nghỉ phép" || s === "Hết hạn") return "neutral";
    if (s === "Từ chối" || s === "Vắng mặt") return "error";
    return "neutral";
  }
  function daysBetween(a, b) {
    var pa = String(a || "").split("/"), pb = String(b || "").split("/");
    if (pa.length !== 3 || pb.length !== 3) return 0;
    var da = new Date(+pa[2], +pa[1] - 1, +pa[0]), db = new Date(+pb[2], +pb[1] - 1, +pb[0]);
    return Math.round((db - da) / 86400000);
  }
  function errText(err) {
    var s = String(err && err.message || err || "Lỗi không xác định");
    return s.replace(/^Lưu \w+: /, "").replace(/^Xoá \w+: /, "");
  }

  /* ===== Điều hướng ===== */
  var TITLES = {
    "tong-quan": "Tổng quan nhóm", "cong-ty": "Công ty & phòng ban", "nhan-vien": "Danh sách nhân viên",
    "nhan-vien-detail": "Hồ sơ nhân viên", "cham-cong": "Chấm công & nghỉ phép",
    "bang-luong": "Bảng lương", "thu-chi": "Thu chi & phê duyệt", "cong-no": "Công nợ & đối tác",
    "bao-cao": "Báo cáo tháng", "cai-dat": "Cài đặt & phân quyền"
  };
  function navigate(route, param) {
    state.route = route;
    state.param = param || null;
    state.empSelected = [];
    closeDropdown();
    var hash = route === "nhan-vien-detail" ? "#/nhan-vien/" + param : "#/" + route;
    if (location.hash !== hash) { location.hash = hash; return; }
    render();
    window.scrollTo(0, 0);
  }
  function parseHash() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parts = h.split("/");
    if (parts[0] === "nhan-vien" && parts[1]) { state.route = "nhan-vien-detail"; state.param = parts[1]; return; }
    if (TITLES[parts[0]]) { state.route = parts[0]; state.param = null; return; }
    state.route = "tong-quan"; state.param = null;
  }
  window.addEventListener("hashchange", function () {
    parseHash();
    var before = state.route;
    clampState();
    if (state.route !== before) history.replaceState(null, "", "#/" + state.route);
    render(); window.scrollTo(0, 0);
  });

  /* ===== Dropdown ===== */
  var ddEl = document.getElementById("dropdown");
  var ddItems = [];
  var ddTrigger = null;
  function closeDropdown() {
    if (ddEl.getAttribute("data-state") === "open") {
      ddEl.setAttribute("data-state", "closed");
      if (ddTrigger) ddTrigger.setAttribute("aria-expanded", "false");
      ddTrigger = null;
    }
    ddItems = [];
    ddEl.style.width = "";
  }
  function openDropdown(trigger, items, opts) {
    opts = opts || {};
    ddTrigger = trigger;
    trigger.setAttribute("aria-expanded", "true");
    ddItems = items;
    ddEl.innerHTML = (opts.head ? '<div class="dropdown__head">' + esc(opts.head) + "</div>" : "") +
      '<div class="dropdown__scroll">' + items.map(function (it, i) {
        if (it.sep) return '<div class="dropdown__sep"></div>';
        var cls = "dropdown__item" + (it.danger ? " dropdown__item--danger" : "");
        return '<button type="button" class="' + cls + '" data-dd="' + i + '" role="menuitem">' +
          (it.icon ? icon(it.icon) : "") +
          '<span class="dropdown__item__text">' + esc(it.label) + "</span>" +
          (it.sub ? '<span class="dropdown__item__sub">' + esc(it.sub) + "</span>" : "") +
          (it.checked ? '<span class="dropdown__check">' + icon("check") + "</span>" : "") +
          "</button>";
      }).join("") + "</div>";
    ddEl.setAttribute("data-state", "open");
    var r = trigger.getBoundingClientRect();
    ddEl.style.minWidth = Math.max(180, r.width) + "px";
    if (opts.width) ddEl.style.width = opts.width + "px";
    var w = ddEl.getBoundingClientRect().width;
    var h = ddEl.getBoundingClientRect().height;
    var left = opts.alignRight ? r.right - w : r.left;
    left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
    var openUp = r.bottom + h + 8 > window.innerHeight && r.top > h + 8;
    var top = openUp ? r.top - h - 6 : r.bottom + 6;
    ddEl.style.left = Math.round(left) + "px";
    ddEl.style.top = Math.round(top) + "px";
    ddEl.style.setProperty("--dd-y", openUp ? "4px" : "-4px");
    ddEl.style.setProperty("--dd-origin", (openUp ? "bottom " : "top ") + (opts.alignRight ? "right" : "left"));
  }
  ddEl.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-dd]");
    if (!btn) return;
    var item = ddItems[+btn.getAttribute("data-dd")];
    if (item && item.action) { closeDropdown(); item.action(); }
  });
  document.addEventListener("click", function (e) {
    if (e.target.closest("#demo-exit-btn")) {
      DB.stopDemo(); demoFlag(false);
      booted = false;
      me = { id: null, name: "", email: "", role: "Giám đốc", companyIds: [], departmentIds: [] };
      data = emptyData();
      history.replaceState(null, "", location.pathname + location.search);
      renderAuth("login");
      return;
    }
    if (ddEl.getAttribute("data-state") === "open" && !ddEl.contains(e.target) && !e.target.closest("[data-dd-trigger], [data-cs-trigger]")) closeDropdown();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeDropdown(); if (modalOpen) closeModal(); } });

  /* ===== Modal ===== */
  var backdrop = document.getElementById("modal-backdrop");
  var modalWrap = document.getElementById("modal-wrap");
  var modalOpen = false;
  var modalTimer = null;
  function openModal(html, wide) {
    clearTimeout(modalTimer);
    closeDropdown();
    modalWrap.innerHTML = '<div class="modal__panel' + (wide ? " modal__panel--wide" : "") + '" role="dialog" aria-modal="true">' + html + "</div>";
    backdrop.setAttribute("data-state", "open");
    modalWrap.setAttribute("data-state", "open");
    modalWrap.setAttribute("aria-hidden", "false");
    modalOpen = true;
    document.body.style.overflow = "hidden";
    enhanceSelects();
    var first = modalWrap.querySelector("input, .cselect__trigger, textarea, .btn");
    if (first) first.focus();
  }
  function enhanceSelects() {
    modalWrap.querySelectorAll("select").forEach(function (sel) {
      var opts = Array.prototype.map.call(sel.options, function (o) { return { label: o.textContent, value: o.value }; });
      var chosen = opts.find(function (o) { return o.value === sel.value; }) || opts[0] || { label: "", value: "" };
      var box = document.createElement("div");
      box.className = "cselect";
      box.setAttribute("data-name", sel.name);
      box.setAttribute("data-value", chosen.value);
      box._options = opts;
      box._onChange = sel.getAttribute("data-cs-change") || "";
      box.innerHTML = '<button type="button" class="cselect__trigger" data-cs-trigger aria-haspopup="listbox" aria-expanded="false">' +
        '<span class="cselect__label">' + esc(chosen.label) + "</span>" + icon("chevronDown") + "</button>";
      sel.parentNode.replaceChild(box, sel);
    });
  }
  function updateDeptSelect(companyId) {
    var box = modalWrap.querySelector('.cselect[data-name="deptId"]');
    if (!box) return;
    var tmp = document.createElement("div");
    tmp.innerHTML = deptOptions(companyId);
    box._options = Array.prototype.map.call(tmp.querySelectorAll("option"), function (o) { return { label: o.textContent, value: o.value }; });
    var first = box._options[0] || { label: "", value: "" };
    box.setAttribute("data-value", first.value);
    box.querySelector(".cselect__label").textContent = first.label;
  }
  function closeModal() {
    if (!modalOpen) return;
    modalOpen = false;
    backdrop.setAttribute("data-state", "closed");
    modalWrap.setAttribute("data-state", "closed");
    modalWrap.setAttribute("aria-hidden", "true");
    modalTimer = setTimeout(function () { if (!modalOpen) modalWrap.innerHTML = ""; }, 160);
    document.body.style.overflow = "";
  }
  backdrop.addEventListener("click", closeModal);
  modalWrap.addEventListener("click", function (e) {
    if (e.target === modalWrap) closeModal();
    var pa = e.target.closest('[data-action="edit-payslip"]');
    if (pa) { payrollModal(data.payroll.find(function (p) { return p.id === pa.getAttribute("data-id"); })); return; }
    var csTrigger = e.target.closest("[data-cs-trigger]");
    if (csTrigger) {
      var box = csTrigger.closest(".cselect");
      var cur = box.getAttribute("data-value");
      openDropdown(csTrigger, box._options.map(function (o) {
        return {
          label: o.label, checked: o.value === cur,
          action: function () {
            box.setAttribute("data-value", o.value);
            box.querySelector(".cselect__label").textContent = o.label;
            if (box._onChange === "dept") updateDeptSelect(o.value);
            else if (box._onChange === "vkind") voucherCategoryOptions(o.value);
            else if (box._onChange === "vcompany") voucherPartnerOptions(o.value);
          }
        };
      }), { width: Math.max(200, Math.round(csTrigger.getBoundingClientRect().width)) });
      return;
    }
    var btn = e.target.closest("[data-modal-action]");
    if (btn) {
      var a = btn.getAttribute("data-modal-action");
      if (a === "close") closeModal();
      else if (a === "submit") { var form = modalWrap.querySelector("form"); if (form) form.requestSubmit(); }
      else if (a === "confirm") { var fn = modalConfirmFn; closeModal(); if (fn) fn(); }
    }
  });
  var modalConfirmFn = null;
  function confirmDialog(title, body, actionLabel, onConfirm) {
    modalConfirmFn = onConfirm;
    openModal(
      '<div class="confirm-head"><div class="confirm-icon">' + icon("trash") + '</div><h2 class="modal__title" id="confirm-title">' + esc(title) + "</h2></div>" +
      '<p class="confirm-body" id="confirm-desc">' + esc(body) + "</p>" +
      '<div class="modal__footer"><button type="button" class="btn btn--outline" data-modal-action="close">Huỷ</button>' +
      '<button type="button" class="btn btn--danger" data-modal-action="confirm">' + esc(actionLabel) + "</button></div>"
    );
  }
  function modalFrame(title, desc, body, footer) {
    return '<div class="modal__header"><div><h2 class="modal__title">' + esc(title) + "</h2>" +
      (desc ? '<p class="modal__desc">' + esc(desc) + "</p>" : "") +
      '</div><button type="button" class="icon-btn" data-modal-action="close" aria-label="Đóng">' + icon("x") + "</button></div>" +
      '<div class="modal__body">' + body + "</div>" +
      '<div class="modal__footer">' + footer + "</div>";
  }

  /* ===== Toast ===== */
  var toastHost = document.getElementById("toast-host");
  function toast(message) {
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = '<span class="toast__text">' + esc(message) + '</span><button type="button" class="icon-btn" aria-label="Đóng">' + icon("x") + "</button>";
    toastHost.appendChild(el);
    requestAnimationFrame(function () { el.classList.add("toast--in"); });
    var timer = setTimeout(dismiss, 3600);
    function dismiss() {
      clearTimeout(timer);
      el.classList.remove("toast--in");
      el.classList.add("toast--out");
      setTimeout(function () { el.remove(); }, 210);
    }
    el.querySelector("button").addEventListener("click", dismiss);
  }

  /* ===== CSV ===== */
  function downloadCsv(filename, headers, rows) {
    var lines = [headers].concat(rows).map(function (r) {
      return r.map(function (v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"'; }).join(",");
    });
    var text = "\ufeff" + lines.join("\r\n");
    if (window.Native && window.Native.isNative()) {
      window.Native.shareCsv(filename, text).then(function (ok) {
        if (ok) toast("Đã xuất " + filename);
        else toast("Không chia sẻ được tệp " + filename);
      });
      return;
    }
    if (window.chrome && window.chrome.webview && window.chrome.webview.postMessage) {
      window.chrome.webview.postMessage({ type: "download", filename: filename, content: text });
    } else {
      var blob = new Blob([text], { type: "text/csv;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }
    toast("Đã xuất " + filename);
  }

  /* ===== Shell ===== */
  function logoMark() {
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4" y="12" width="8" height="8" rx="2"/><rect x="12" y="4" width="8" height="8" rx="2"/></svg>';
  }
  function navGroup(label, links) {
    links = links.filter(function (l) { return !l.perm || can(l.perm); });
    if (!links.length) return "";
    return '<div class="nav-group"><div class="nav-group__label">' + esc(label) + "</div>" + links.map(function (l) {
      var active = state.route === l.route || (l.route === "nhan-vien" && state.route === "nhan-vien-detail");
      return '<a class="nav-link" href="#/' + l.route + '" title="' + esc(l.label) + '"' + (active ? ' aria-current="page"' : "") + ">" + icon(l.icon) +
        '<span class="nav-link__text">' + esc(l.label) + "</span>" +
        (l.count != null ? '<span class="nav-link__count num">' + num(l.count) + "</span>" : "") + "</a>";
    }).join("") + "</div>";
  }
  function addBtn(label) {
    return '<button type="button" class="btn btn--primary" data-action="add-employee">' + icon("plus") +
      '<span class="btn-long">' + esc(label) + '</span><span class="btn-short">Thêm</span></button>';
  }
  function demoBanner() {
    if (!DB.isDemo()) return "";
    return '<div class="demo-banner" role="status"><span class="demo-banner__dot"></span>' +
      '<span class="demo-banner__text">Bản demo · Dữ liệu mẫu, không ảnh hưởng dữ liệu thật</span>' +
      '<button type="button" class="demo-banner__btn" id="demo-exit-btn">Đăng nhập thật</button></div>';
  }
  function privacyUrl() {
    return (window.APP_CONFIG && window.APP_CONFIG.PRIVACY_URL) || "./privacy.html";
  }
  function openPrivacy() {
    var url = privacyUrl();
    if (url.charAt(0) === ".") {
      if (window.Native && window.Native.isNative()) {
        var base = (window.Capacitor && typeof window.Capacitor.getServerUrl === "function") ? window.Capacitor.getServerUrl() : "";
        if (window.Native.openExternal((base || "") + "privacy.html")) return;
      }
      window.open("privacy.html", "_blank");
      return;
    }
    if (window.Native && window.Native.openExternal(url)) return;
    window.open(url, "_blank");
  }
  function renderShell(content, headerRight) {
    var pending = data.leaves.filter(function (l) { return l.status === "Chờ duyệt"; }).length;
    var pendingFin = (data.vouchers || []).filter(function (v) {
      return v.status === "Chờ duyệt" && inScope(v.companyId, state.scope) && allowedCompanies().some(function (c) { return c.id === v.companyId; });
    }).length;
    var expiring = data.employees.filter(function (e) {
      return e.status !== "Đã nghỉ" && (e.contracts || []).some(function (c) {
        return c.status === "Sắp hết hạn" || (c.end && c.end !== "—" && daysBetween(TODAY, c.end) <= 30 && daysBetween(TODAY, c.end) >= 0);
      });
    }).length;
    var scopeC = company(state.scope);
    var mobileSidebar = state.route === "nhan-vien-detail" ? "" : '<div id="sidebar-overlay" class="sidebar-overlay" data-state="closed"></div>';
    var overdue = (data.debts || []).filter(function (d) {
      return debtStatus(d) === "Quá hạn" && allowedCompanies().some(function (c) { return c.id === d.companyId; }) && inScope(d.companyId, state.scope);
    }).length;
    return '<div class="app-shell">' + mobileSidebar +
      '<aside class="sidebar" id="sidebar" data-state="closed" aria-label="Điều hướng chính">' +
        '<div class="sidebar__brand"><div class="logo-mark">' + logoMark() + '</div><span class="logo-name">Nhóm Nhân Sự</span></div>' +
        '<div class="scope-wrap"><button type="button" class="scope-btn" data-dd-trigger data-action="scope-menu" aria-expanded="false" aria-haspopup="menu">' +
          companyIcon(scopeC ? scopeC.code.slice(0, 2) : "ALL", scopeLabel()) +
          '<span class="scope-btn__label">' + esc(scopeLabel()) + "</span>" + icon("chevrons") + "</button></div>" +
        '<nav class="sidebar__nav">' +
          navGroup("Tổng quan", [{ route: "tong-quan", label: "Tổng quan nhóm", icon: "grid" }]) +
          navGroup("Tổ chức", [
            { route: "cong-ty", label: "Công ty & phòng ban", icon: "building", perm: "view:settings" },
            { route: "nhan-vien", label: "Danh sách nhân viên", icon: "users", perm: "view:employees", count: data.employees.filter(function (e) { return e.status !== "Đã nghỉ"; }).length }
          ]) +
          navGroup("Vận hành", [
            { route: "cham-cong", label: "Chấm công & nghỉ phép", icon: "clock", perm: "view:employees", count: pending },
            { route: "bang-luong", label: "Bảng lương", icon: "wallet", perm: "view:payroll" },
            { route: "thu-chi", label: "Thu chi & duyệt", icon: "wallet", perm: "view:finance", count: pendingFin },
            { route: "cong-no", label: "Công nợ & đối tác", icon: "swap", perm: "view:debts", count: overdue },
            { route: "bao-cao", label: "Báo cáo tháng", icon: "chart", perm: "view:reports" },
            { route: "cai-dat", label: "Cài đặt & phân quyền", icon: "settings", perm: "view:settings" }
          ]) +
        '</nav>' +
        '<div class="sidebar__footer"><button type="button" class="profile-btn" data-dd-trigger data-action="profile-menu" aria-expanded="false" aria-haspopup="menu">' +
          avatar({ name: me.name }, "sm") +
          '<span class="profile-btn__meta"><span class="profile-btn__name" title="' + esc(me.name || "Người dùng") + '">' + esc(me.name || "Người dùng") + '</span><span class="profile-btn__role">' + esc(me.role) + "</span></span>" +
          icon("chevrons") + "</button></div>" +
      "</aside>" +
      '<div class="main">' +
        demoBanner() +
        '<header class="header"><div class="header__left">' +
          '<button type="button" class="icon-btn icon-btn--40 menu-toggle" data-action="toggle-sidebar" aria-label="Mở menu">' + icon("menu") + "</button>" +
          (state.route === "nhan-vien-detail" ? '<button type="button" class="link-btn" data-action="back-employees">‹ Nhân viên</button>' : "") +
          '<h1 class="header__title">' + esc(TITLES[state.route]) + "</h1>" +
          '</div><div class="header__right">' +
          '<span class="header__scope">' + esc(scopeLabel()) + "</span>" +
          (headerRight || "") + "</div></header>" +
        '<main class="page"><div class="page__inner">' + content + "</div></main>" +
      "</div></div>";
  }

  /* ===== 1. Tổng quan nhóm ===== */
  function viewFinanceDashboard() {
    var allowed = allowedCompanies().map(function (c) { return c.id; });
    var vs = (data.vouchers || []).filter(function (v) {
      return inScope(v.companyId, state.scope) && allowed.indexOf(v.companyId) >= 0 && v.status !== "Từ chối";
    });
    var monthV = vs.filter(function (v) { return v.month === MONTH; });
    var totalIn = monthV.filter(function (v) { return v.kind === "Thu"; }).reduce(function (s, v) { return s + (Number(v.amount) || 0); }, 0);
    var totalOut = monthV.filter(function (v) { return v.kind === "Chi"; }).reduce(function (s, v) { return s + (Number(v.amount) || 0); }, 0);
    var cash = vs.reduce(function (s, v) { return s + (v.kind === "Thu" ? 1 : -1) * (Number(v.amount) || 0); }, 0);
    var pendingV = vs.filter(function (v) { return v.status === "Chờ duyệt"; });
    var recv = 0, pay = 0, over = 0;
    (data.debts || []).forEach(function (d) {
      if (allowed.indexOf(d.companyId) < 0 || debtStatus(d) === "Đã tất toán") return;
      if (d.kind === "Phải thu") recv += debtRemaining(d); else pay += debtRemaining(d);
      if (debtStatus(d) === "Quá hạn") over += debtRemaining(d);
    });
    var stats = [
      ["Tổng thu", money(totalIn), "Tháng " + MONTH, ""],
      ["Tổng chi", money(totalOut), "Tháng " + MONTH, ""],
      ["Tồn quỹ luỹ kế", money(cash), "Đến hết tháng", ""],
      ["Chứng từ chờ duyệt", num(pendingV.length), pendingV.length ? "Chờ HR / Giám đốc duyệt" : "Đã xong", pendingV.length ? "warn" : ""],
      ["Công nợ phải thu", money(recv), over ? "Trong đó quá hạn " + money(over) : "Còn lại", over ? "warn" : ""],
      ["Công nợ phải trả", money(pay), "Còn lại", ""]
    ];
    var statHtml = '<div class="stat-grid">' + stats.map(function (s) {
      return '<div class="stat-cell"><div class="stat-cell__label">' + esc(s[0]) + '</div>' +
        '<div class="stat-cell__value" style="font-size:18px;line-height:26px">' + esc(s[1]) + '</div>' +
        '<div class="stat-cell__sub' + (s[3] ? " stat-cell__sub--warn" : "") + '">' + esc(s[2]) + "</div></div>";
    }).join("") + "</div>";
    var todoHtml = pendingV.length ? '<div class="list-block">' + pendingV.slice(0, 8).map(function (v) {
      return '<button type="button" class="list-row" style="width:100%;border:0;border-bottom:1px solid var(--border);background:transparent;text-align:left" data-go="goto:thu-chi">' +
        '<span class="icon-btn" style="pointer-events:none">' + icon("wallet") + '</span><span class="list-row__body">' +
        '<span class="list-row__title">' + esc(v.code || "Chứng từ") + " · " + esc(v.category || v.kind) + "</span>" +
        '<span class="list-row__sub">' + esc(v.kind) + " " + money(v.amount) + " · " + esc(v.date || "") + " · chờ " + esc(voucherStage(v) || "duyệt") + "</span></span>" +
        icon("chevronRight") + "</button>";
    }).join("") + "</div>" : '<p class="empty-line">Không có chứng từ chờ duyệt</p>';
    var activityHtml = data.activity.length ? data.activity.map(function (a) {
      var p = { name: a.actorName || "Người dùng" };
      return '<div class="list-row" style="padding-left:0;padding-right:0"><span class="icon-btn" style="pointer-events:none">' + avatar(p, "sm") + "</span>" +
        '<div class="list-row__body"><div class="list-row__title" style="font-weight:400;color:var(--muted)"><span style="font-weight:500;color:var(--foreground)">' + esc(p.name) + "</span> " + esc(a.text) +
        (a.target ? ' <span style="color:var(--foreground)">' + esc(a.target) + "</span>" : "") + "</div>" +
        '<div class="list-row__sub">' + esc(a.meta) + "</div></div></div>";
    }).join("") : '<p class="empty-line">Chưa có hoạt động nào</p>';
    var content = '<div class="stack">' + statHtml +
      '<div class="grid-2"><section class="card"><div class="card__header"><h2 class="card__title">Chứng từ chờ duyệt</h2><span class="badge badge--neutral">' + num(pendingV.length) + " chờ</span></div>" + todoHtml + "</section>" +
      '<section class="card"><div class="card__header"><h2 class="card__title">Hoạt động gần đây</h2></div>' + activityHtml + "</section></div></div>";
    return renderShell(content);
  }

  function viewDashboard() {
    if (!can("view:employees")) return viewFinanceDashboard();
    var emps = data.employees;
    var active = emps.filter(function (e) { return e.status !== "Đã nghỉ"; });
    var scopeEmps = active.filter(function (e) { return inScope(e.companyId, state.scope); });
    var leftThisMonth = emps.filter(function (e) {
      return (e.history || []).some(function (h) { return monthOf(h.date) === MONTH && h.text.indexOf("Nghỉ việc") >= 0; }) && inScope(e.companyId, state.scope);
    });
    var newThisMonth = scopeEmps.filter(function (e) { return monthOf(e.start) === MONTH; });
    var onLeaveToday = Object.keys(data.attendance).filter(function (k) {
      if (k.indexOf(MONTH + "|") !== 0) return false;
      var id = k.slice(MONTH.length + 1), e = emp(id), a = data.attendance[k];
      return e && e.status !== "Đã nghỉ" && inScope(e.companyId, state.scope) && a.recent && a.recent[0] && a.recent[0].status === "Nghỉ phép";
    }).length;
    var expiring = active.filter(function (e) {
      return inScope(e.companyId, state.scope) && (e.contracts || []).some(function (c) { return c.end && c.end !== "—" && daysBetween(TODAY, c.end) <= 30 && daysBetween(TODAY, c.end) >= -30; });
    }).length;
    var pendingLeaves = data.leaves.filter(function (l) { var e = emp(l.empId); return l.status === "Chờ duyệt" && e && inScope(e.companyId, state.scope); });
    var overdue = pendingLeaves.filter(function (l) { return daysBetween(l.submitted, TODAY) > 3; }).length;

    var stats = [
      ["Tổng nhân sự", scopeEmps.length, data.companies.length + " công ty · " + data.departments.length + " phòng", ""],
      ["Mới vào tháng này", newThisMonth.length, "Trong " + MONTH, ""],
      ["Nghỉ việc tháng này", leftThisMonth.length, "Trong " + MONTH, ""],
      ["Nghỉ phép hôm nay", onLeaveToday, "Theo chấm công", ""],
      ["Hợp đồng sắp hết", expiring, "Trong 30 ngày", ""],
      ["Chờ duyệt", pendingLeaves.length, overdue ? overdue + " đơn quá hạn" : "Không có đơn quá hạn", overdue ? "warn" : ""]
    ];
    var statHtml = '<div class="stat-grid">' + stats.map(function (s) {
      return '<div class="stat-cell"><div class="stat-cell__label">' + esc(s[0]) + '</div>' +
        '<div class="stat-cell__value">' + num(s[1]) + "</div>" +
        '<div class="stat-cell__sub' + (s[3] ? " stat-cell__sub--warn" : "") + '">' + esc(s[2]) + "</div></div>";
    }).join("") + "</div>";

    // Biểu đồ cột 6 tháng tính từ hồ sơ thật, một màu, tháng hiện tại nhạt đi một bậc
    var months = recentMonths(6).reverse().map(function (m) {
      var count = emps.filter(function (e) {
        if (!inScope(e.companyId, state.scope)) return false;
        var sm = monthOf(e.start);
        if (sm && sm > m) return false;
        var left = (e.history || []).some(function (h) { return monthOf(h.date) === m && h.text.indexOf("Nghỉ việc") >= 0; });
        return !left;
      }).length;
      return [m.slice(0, 2), count];
    });
    var maxV = Math.max.apply(null, months.map(function (m) { return m[1]; }).concat([1]));
    var chart = '<div class="bar-chart">' + months.map(function (m, i) {
      var h = Math.max(8, Math.round(m[1] / maxV * 100));
      return '<div class="bar-chart__col"><span class="bar-chart__value">' + m[1] + '</span>' +
        '<div class="bar-chart__bar' + (i === months.length - 1 ? " bar-chart__bar--muted" : "") + '" style="height:' + h + '%"></div>' +
        '<span class="bar-chart__label">T' + m[0] + "</span></div>";
    }).join("") + '</div><p class="chart-caption">Số nhân sự đang làm tính đến cuối mỗi tháng · 6 tháng gần nhất</p>';

    var todos = [];
    pendingLeaves.forEach(function (l) {
      var e = emp(l.empId);
      var late = daysBetween(l.submitted, TODAY) > 3;
      var from = l.from.slice(0, 5), to = l.to.slice(0, 5);
      todos.push({
        icon: "clock", title: e.name,
        sub: l.type + "\u00A0·\u00A0" + (l.to !== l.from ? from + "–" + to : from) + "\u00A0·\u00A0" + l.days + " ngày" + (late ? "\u00A0·\u00A0Quá hạn " + daysBetween(l.submitted, TODAY) + " ngày" : ""),
        action: "leave:" + l.id
      });
    });
    expiring && todos.push({ icon: "file", title: expiring + " hợp đồng sắp hết hạn", sub: "Cần gia hạn trong 30 ngày tới", action: "goto:nhan-vien" });
    var todoHtml = todos.length ? '<div class="list-block">' + todos.map(function (t) {
      return '<button type="button" class="list-row" style="width:100%;border:0;border-bottom:1px solid var(--border);background:transparent;text-align:left" data-go="' + esc(t.action) + '">' +
        '<span class="icon-btn" style="pointer-events:none">' + icon(t.icon) + '</span><span class="list-row__body">' +
        '<span class="list-row__title">' + esc(t.title) + '</span><span class="list-row__sub">' + esc(t.sub) + "</span></span>" +
        icon("chevronRight") + "</button>";
    }).join("") + "</div>" : '<p class="empty-line">Không còn việc cần xử lý</p>';

    var companyRows = data.companies.map(function (c) {
      var count = active.filter(function (e) { return e.companyId === c.id; }).length;
      var pct = active.length ? Math.round(count / active.length * 100) : 0;
      return '<div class="list-row" style="padding-left:0;padding-right:0"><div class="list-row__body">' +
        '<div style="display:flex;align-items:center;gap:8px">' + companyIcon(c.code, c.name) +
        '<button type="button" class="link-btn" data-go="scope:' + c.id + '">' + esc(c.short) + "</button></div>" +
        '<div style="margin-top:8px;height:6px;border-radius:9999px;background:var(--secondary);overflow:hidden"><div style="height:100%;width:' + pct + '%;background:var(--primary);border-radius:9999px"></div></div>' +
        '</div><div class="list-row__right"><span class="num" style="font-weight:500">' + num(count) + '</span><span class="text-xs muted">' + pct + "%</span></div></div>";
    }).join("");

    var activityHtml = data.activity.length ? data.activity.map(function (a) {
      var p = { name: a.actorName || "Người dùng" };
      var go = a.targetId && /^[0-9a-f-]{36}$/.test(a.targetId) ? "emp:" + a.targetId : "goto:tong-quan";
      return '<div class="list-row" style="padding-left:0;padding-right:0"><button type="button" class="icon-btn" data-go="' + go + '" aria-label="Xem ' + esc(a.target) + '">' + avatar(p, "sm") + "</button>" +
        '<div class="list-row__body"><div class="list-row__title" style="font-weight:400;color:var(--muted)"><span style="font-weight:500;color:var(--foreground)">' + esc(p.name) + "</span> " + esc(a.text) +
        (a.target ? ' <span style="color:var(--foreground)">' + esc(a.target) + "</span>" : "") + "</div>" +
        '<div class="list-row__sub">' + esc(a.meta) + "</div></div></div>";
    }).join("") : '<p class="empty-line">Chưa có hoạt động nào</p>';

    var content = '<div class="stack">' + statHtml +
      '<div class="grid-2"><section class="card"><div class="card__header"><h2 class="card__title">Nhân sự theo tháng</h2></div>' + chart + "</section>" +
      '<section class="card"><div class="card__header"><h2 class="card__title">Việc cần làm</h2><span class="badge badge--' + (overdue ? "warning" : "neutral") + '">' + num(pendingLeaves.length) + " chờ duyệt</span></div>" + todoHtml + "</section></div>" +
      '<div class="grid-2--equal"><section class="card"><div class="card__header"><h2 class="card__title">Phân bổ theo công ty</h2><button type="button" class="link-btn" data-go="goto:cong-ty">Xem tất cả</button></div>' + companyRows + "</section>" +
      '<section class="card"><div class="card__header"><h2 class="card__title">Hoạt động gần đây</h2></div>' + activityHtml + "</section></div></div>";
    return renderShell(content, can("edit:employees") ? addBtn("Thêm nhân viên") : "");
  }

  /* ===== 2. Công ty & phòng ban ===== */
  function viewCompanies() {
    if (!data.companies.length) {
      return renderShell('<section class="card"><p class="empty-line">Chưa có công ty nào. Bấm “Thêm công ty” để bắt đầu thiết lập nhóm.</p></section>',
        '<button type="button" class="btn btn--primary" data-action="add-company">' + icon("plus") + "Thêm công ty</button>");
    }
    var cards = data.companies.map(function (c) {
      var emps = data.employees.filter(function (e) { return e.companyId === c.id && e.status !== "Đã nghỉ"; });
      var depts = data.departments.filter(function (d) { return d.companyId === c.id; });
      function nodes(parentId, level) {
        return depts.filter(function (d) { return d.parentId === parentId; }).map(function (d) {
          var open = state.expandedDepts[d.id] !== false;
          var count = emps.filter(function (e) { return e.deptId === d.id; }).length;
          var children = depts.filter(function (x) { return x.parentId === d.id; });
          var pad = level === 0 ? "" : level === 1 ? " tree-row--child" : " tree-row--grand";
          var row = '<div class="tree-row' + pad + '">' +
            (children.length ? '<button type="button" class="tree-row__toggle" data-action="toggle-dept" data-id="' + d.id + '" aria-expanded="' + open + '" aria-label="Thu gọn phòng ban">' + icon("chevronRight") + "</button>" : '<span class="tree-row__toggle tree-row__toggle--placeholder"></span>') +
            '<span class="tree-row__name">' + esc(d.name) + "</span>" +
            (d.manager ? '<span class="tree-row__meta">' + esc(d.manager) + "</span>" : "") +
            '<span class="tree-row__meta num">' + num(count) + " NV</span></div>";
          return '<div class="tree-node">' + row + (children.length && open ? nodes(d.id, level + 1) : "") + "</div>";
        }).join("");
      }
      return '<section class="card card--flush"><div class="card__header card__header--flush">' +
        '<div style="display:flex;align-items:center;gap:10px;min-width:0">' + companyIcon(c.code, c.name) +
        '<div style="min-width:0"><h2 class="card__title" title="' + esc(c.name) + '">' + esc(c.name) + "</h2>" +
        '<p class="card__subtitle" title="' + esc(c.code + " · " + c.manager) + '">' + esc(c.code) + " · " + esc(c.manager) + "</p></div></div>" +
        '<div class="card__actions">' + badge(c.status, "success") +
        '<button type="button" class="icon-btn" data-dd-trigger data-action="company-menu" data-id="' + c.id + '" aria-label="Thao tác công ty" aria-expanded="false">' + icon("more") + "</button></div></div>" +
        '<div style="display:flex;gap:24px;flex-wrap:wrap;padding:0 16px 12px" class="text-xs muted">' +
        '<span>Nhân sự: <strong class="num" style="color:var(--foreground)">' + num(emps.length) + "</strong></span>" +
        '<span>Phòng ban: <strong class="num" style="color:var(--foreground)">' + num(depts.length) + "</strong></span>" +
        '<span>Ngày chốt lương: <strong style="color:var(--foreground)">' + esc(c.payDay === "Cuối tháng" ? "Cuối tháng" : c.payDay + "/hàng tháng") + "</strong></span></div>" +
        '<div class="tree">' + nodes(null, 0) + "</div>" +
        (can("edit:company-settings") ? '<div style="padding:10px 16px;border-top:1px solid var(--border)">' +
          '<button type="button" class="btn btn--outline btn--sm" data-action="add-dept" data-id="' + c.id + '">' +
          icon("plus") + "Thêm phòng ban</button></div>" : "") + "</section>";
    }).join("");
    return renderShell('<div class="stack">' + cards + "</div>", '<button type="button" class="btn btn--primary" data-action="add-company">' + icon("plus") + "Thêm công ty</button>");
  }

  /* ===== 3. Danh sách nhân viên ===== */
  function filteredEmployees() {
    var q = state.empQuery.trim().toLowerCase();
    return data.employees.filter(function (e) {
      if (state.empStatus !== "Tất cả" && e.status !== state.empStatus) return false;
      if (!inScope(e.companyId, state.empCompany)) return false;
      if (state.empDept !== "all" && e.deptId !== state.empDept) return false;
      if (q && (e.name + " " + e.code + " " + e.position + " " + e.email).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }
  function viewEmployees() {
    var statuses = ["Tất cả", "Đang làm", "Thử việc", "Nghỉ thai sản", "Đã nghỉ"];
    var counts = {};
    statuses.forEach(function (s) { counts[s] = data.employees.filter(function (e) { return s === "Tất cả" || e.status === s; }).length; });
    var list = filteredEmployees();
    var per = 10;
    var totalPages = Math.max(1, Math.ceil(list.length / per));
    if (state.empPage > totalPages) state.empPage = totalPages;
    var pageRows = list.slice((state.empPage - 1) * per, state.empPage * per);

    var statusTabs = '<div class="tabs" role="tablist" aria-label="Trạng thái nhân viên">' + statuses.map(function (s) {
      return '<button type="button" class="tabs__tab" role="tab" aria-selected="' + (state.empStatus === s) + '" data-action="emp-status" data-value="' + esc(s) + '">' +
        esc(s) + ' <span class="tabs__count num">' + num(counts[s]) + "</span></button>";
    }).join("") + "</div>";

    var deptChips = "";
    if (state.empCompany !== "all") {
      var ds = data.departments.filter(function (d) { return d.companyId === state.empCompany && !d.parentId; });
      deptChips = ds.map(function (d) {
        return '<button type="button" class="chip" aria-pressed="' + (state.empDept === d.id) + '" data-action="emp-dept" data-value="' + d.id + '"><span class="chip__label">' + esc(d.name) + "</span></button>";
      }).join("");
    }
    var hasChips = state.empCompany !== "all" || state.empDept !== "all";
    var chips = '<div class="chip-row" style="margin-top:12px">' +
      '<button type="button" class="chip" aria-pressed="' + (state.empCompany === "all") + '" data-action="emp-company" data-value="all"><span class="chip__label">Tất cả công ty</span></button>' +
      data.companies.map(function (c) {
        return '<button type="button" class="chip" aria-pressed="' + (state.empCompany === c.id) + '" data-action="emp-company" data-value="' + c.id + '"><span class="chip__label">' + esc(c.short) + "</span></button>";
      }).join("") + deptChips +
      (hasChips ? '<button type="button" class="link-btn" data-action="clear-chips">Xoá lọc</button>' : "") + "</div>";

    var search = '<div class="search-wrap" style="width:100%"><input type="search" class="input" id="emp-search" placeholder="Tìm tên, mã nhân viên, chức vụ" value="' + esc(state.empQuery) + '" aria-label="Tìm nhân viên">' +
      (state.empQuery ? '<button type="button" class="search-wrap__clear" data-action="clear-search" aria-label="Xoá tìm kiếm">' + icon("x") + "</button>" : "") + "</div>";

    var selected = state.empSelected.length;
    var topBar = selected ? '<div class="toolbar" style="justify-content:space-between;margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:10px"><span style="font-weight:500">Đã chọn ' + num(selected) + "</span>" +
      '<button type="button" class="link-btn" data-action="clear-selected">Bỏ chọn</button></div>' +
      '<button type="button" class="btn btn--outline btn--sm" data-action="export-selected">' + icon("download") + "Xuất CSV</button></div>" :
      (statusTabs + '<div class="toolbar" style="margin-top:12px">' +
        '<button type="button" class="btn btn--outline status-dropdown-btn" data-dd-trigger data-action="status-dropdown" aria-expanded="false">Trạng thái: ' + esc(state.empStatus) + ' · ' + num(counts[state.empStatus]) + icon("chevronDown") + "</button>" +
        '<div class="toolbar__grow">' + search + "</div>" +
        '<div class="toolbar__spacer"></div></div>' + chips);

    var allChecked = pageRows.length > 0 && pageRows.every(function (e) { return state.empSelected.indexOf(e.id) >= 0; });
    var someChecked = pageRows.some(function (e) { return state.empSelected.indexOf(e.id) >= 0; }) && !allChecked;
    var headerCb = '<input type="checkbox" class="cb" data-action="check-all" aria-label="Chọn tất cả nhân viên trong trang"' + (allChecked ? " checked" : "") + (someChecked ? ' data-indeterminate="true"' : "") + ">";

    var rows = pageRows.map(function (e) {
      var checked = state.empSelected.indexOf(e.id) >= 0;
      return '<tr' + (checked ? ' style="background:var(--surface-hover)"' : "") + '>' +
        '<td style="width:40px;padding-left:16px;padding-right:0"><input type="checkbox" class="cb" data-action="check-emp" data-id="' + e.id + '" aria-label="Chọn ' + esc(e.name) + '"' + (checked ? " checked" : "") + "></td>" +
        '<td><div class="cell-main">' + avatar(e) + '<div class="cell-name truncate" title="' + esc(e.name) + '"><button type="button" class="link-btn" style="font-size:14px;font-weight:500;max-width:100%;overflow:hidden;text-overflow:ellipsis" data-go="emp:' + e.id + '">' + esc(e.name) + "</button>" +
        '<span class="cell-sub">' + esc(e.code) + "</span></div></div></td>" +
        '<td class="col-secondary truncate" title="' + esc(companyShort(e.companyId)) + '">' + esc(companyShort(e.companyId)) + "</td>" +
        '<td class="truncate" title="' + esc(dept(e.deptId) ? dept(e.deptId).name : "—") + '">' + esc(dept(e.deptId) ? dept(e.deptId).name : "—") + "</td>" +
        '<td class="truncate" title="' + esc(e.position) + '">' + esc(e.position) + "</td>" +
        '<td>' + badge(e.status, statusTone(e.status)) + "</td>" +
        '<td class="actions"><button type="button" class="icon-btn" data-dd-trigger data-action="emp-menu" data-id="' + e.id + '" aria-label="Thao tác với ' + esc(e.name) + '" aria-expanded="false">' + icon("more") + "</button></td></tr>";
    }).join("");

    var mobileRows = pageRows.map(function (e) {
      return '<div class="m-row"><div class="m-row__top">' +
        '<input type="checkbox" class="cb" data-action="check-emp" data-id="' + e.id + '" aria-label="Chọn ' + esc(e.name) + '">' +
        avatar(e) + '<div class="m-row__meta"><div class="m-row__name">' + esc(e.name) + '</div><div class="m-row__sub">' + esc(e.code) + " · " + esc(e.position) + "</div></div>" +
        '<button type="button" class="icon-btn" data-dd-trigger data-action="emp-menu" data-id="' + e.id + '" aria-label="Thao tác" aria-expanded="false">' + icon("more") + "</button></div>" +
        '<div class="m-row__bottom"><div class="m-row__left">' + badge(e.status, statusTone(e.status)) + '<span class="text-xs muted">' + esc(companyShort(e.companyId)) + "</span></div>" +
        '<span class="m-row__value">' + esc(dept(e.deptId) ? dept(e.deptId).name : "—") + "</span></div></div>";
    }).join("");

    var footer = list.length ? '<div class="table-footer"><span>' + ((state.empPage - 1) * per + 1) + " tới " + Math.min(state.empPage * per, list.length) + " trong " + num(list.length) + " nhân viên</span>" +
      '<div style="display:flex;align-items:center;gap:6px">' +
      '<button type="button" class="icon-btn" data-action="emp-page" data-value="' + (state.empPage - 1) + '" aria-label="Trang trước"' + (state.empPage <= 1 ? " disabled" : "") + ">" + icon("chevronLeft") + "</button>" +
      '<span class="num text-sm">' + state.empPage + " / " + totalPages + "</span>" +
      '<button type="button" class="icon-btn" data-action="emp-page" data-value="' + (state.empPage + 1) + '" aria-label="Trang sau"' + (state.empPage >= totalPages ? " disabled" : "") + ">" + icon("chevronRight") + "</button></div></div>" : "";

    var content = '<div class="stack">' + topBar +
      '<section class="card card--flush">' +
      (list.length ? '<div class="table-view"><div class="table-scroll"><table class="data-table"><thead><tr>' +
        '<th style="width:40px;padding-left:16px;padding-right:0">' + headerCb + "</th>" +
        '<th>Nhân viên</th><th class="col-secondary">Công ty</th><th>Phòng ban</th><th>Chức vụ</th><th>Trạng thái</th><th class="actions"><span class="sr-only">Thao tác</span></th>' +
        "</tr></thead><tbody>" + rows + "</tbody></table></div>" + footer + "</div>" +
        '<div class="mobile-list">' + mobileRows + (footer ? footer.replace("1 tới", "1 tới") : "") + "</div>" :
        '<p class="empty-line">Không có nhân viên nào ở mục này</p>') +
      "</section></div>";
    return renderShell(content, can("edit:employees") ? addBtn("Thêm nhân viên") : "");
  }

  /* ===== 4. Hồ sơ nhân viên ===== */
  function viewProfile() {
    var e = emp(state.param);
    if (!e) return renderShell('<div style="padding:48px 0;text-align:center"><p class="section-title">Không tìm thấy hồ sơ nhân viên</p><p class="muted" style="margin-top:8px">Nhân viên có thể đã bị xoá hoặc mã đường dẫn không đúng.</p><button type="button" class="btn btn--primary" style="margin-top:20px" data-action="back-employees">Về danh sách nhân viên</button></div>');
    var c = company(e.companyId), d = dept(e.deptId);
    var tabs = ["Thông tin", "Hợp đồng", "Chấm công", "Lương", "Tài liệu"];
    var pay = data.payroll.find(function (p) { return p.empId === e.id && p.month === MONTH; });
    var att = attOf(e.id, MONTH);
    var contracts = e.contracts || [];
    var docs = e.docs || [];
    var history = e.history || [];
    var contractTone = function (s) { return s === "Hết hạn" ? "error" : s === "Sắp hết hạn" ? "warning" : s === "Chờ ký" ? "warning" : "success"; };

    var body = "";
    if (state.profileTab === "Thông tin") {
      body = '<section class="card"><div class="card__header"><h2 class="card__title">Thông tin cá nhân</h2>' +
        (can("edit:employees") ? '<button type="button" class="btn btn--outline btn--sm" data-action="edit-employee" data-id="' + e.id + '">Sửa thông tin</button>' : "") + '</div>' +        '<dl class="dl">' +
        row("Mã nhân viên", esc(e.code)) +
        row("Công ty", esc(c ? c.name : "—")) +
        row("Phòng ban", esc(d ? d.name : "—")) +
        row("Chức vụ", esc(e.position)) +
        row("Trạng thái", badge(e.status, statusTone(e.status))) +
        row("Ngày vào làm", esc(e.start)) +
        row("Ngày sinh", esc(e.dob)) +
        row("Email", '<span style="overflow-wrap:anywhere">' + esc(e.email) + '</span> <button type="button" class="icon-btn" data-action="copy" data-value="' + esc(e.email) + '" aria-label="Sao chép email">' + icon("copy") + "</button>") +
        row("Điện thoại", '<span class="num">' + esc(e.phone) + '</span> <button type="button" class="icon-btn" data-action="copy" data-value="' + esc(e.phone) + '" aria-label="Sao chép số điện thoại">' + icon("copy") + "</button>") +
        row("Quản lý trực tiếp", esc(e.manager || "—")) +
        row("Phép năm còn lại", '<span class="num">' + num(e.leaveBalance) + " ngày</span>") +
        "</dl></section>";
    } else if (state.profileTab === "Hợp đồng") {
      body = '<section class="card"><div class="card__header"><h2 class="card__title">Hợp đồng lao động</h2>' +
        (can("edit:contracts") ? '<button type="button" class="btn btn--outline btn--sm" data-action="renew-contract" data-id="' + e.id + '">' + (contracts.length ? "Gia hạn hợp đồng" : "Tạo hợp đồng") + "</button>" : "") + '</div>' +
        (contracts.length ? '<div class="list-block">' + contracts.map(function (hc) {
          return '<div class="list-row" style="padding-left:0;padding-right:0"><div class="list-row__body">' +
            '<div class="list-row__title">' + esc(hc.type) + ' <span class="muted text-xs">' + esc(hc.number) + "</span></div>" +
            '<div class="list-row__sub num">Từ ' + esc(hc.start) + " đến " + esc(hc.end) + "</div></div>" +
            '<div class="list-row__right">' + badge(hc.status, contractTone(hc.status)) + "</div></div>";
        }).join("") + "</div>" : '<p class="empty-line">Chưa có hợp đồng nào</p>') + "</section>";
    } else if (state.profileTab === "Chấm công") {
      body = '<section class="card"><div class="card__header"><h2 class="card__title">Chấm công tháng ' + esc(MONTH) + '</h2></div>' +
        '<div class="stat-grid" style="margin-bottom:16px">' +
        [["Đi làm", att.present], ["Đi muộn", att.late], ["Vắng mặt", att.absent], ["Nghỉ phép", att.leave]].map(function (s) {
          return '<div class="stat-cell"><div class="stat-cell__label">' + s[0] + '</div><div class="stat-cell__value" style="font-size:20px;line-height:28px">' + num(s[1]) + "</div></div>";
        }).join("") + "</div>" +
        '<div class="table-scroll"><table class="data-table"><thead><tr><th>Ngày</th><th>Vào</th><th>Ra</th><th class="num">Giờ làm</th><th>Trạng thái</th></tr></thead><tbody>' +
        (att.recent.length ? att.recent.map(function (r) {
          return '<tr><td class="num">' + esc(r.day) + '</td><td class="num">' + esc(r.in) + '</td><td class="num">' + esc(r.out) + '</td><td class="num">' + (r.hours ? r.hours.toFixed(1) : "0") + '</td><td>' + badge(r.status, statusTone(r.status)) + "</td></tr>";
        }).join("") : '<tr><td colspan="5" class="empty-line">Chưa có dữ liệu chấm công tháng này</td></tr>') + "</tbody></table></div></section>";
    } else if (state.profileTab === "Lương") {
      body = !can("view:payroll") ? '<section class="card"><p class="empty-line">Bạn không có quyền xem phiếu lương</p></section>' :
        pay ? '<section class="card"><div class="card__header"><h2 class="card__title">Phiếu lương tháng ' + esc(pay.month) + '</h2>' +
        '<div class="card__actions">' + badge(pay.status, statusTone(pay.status)) +
        '<button type="button" class="btn btn--outline btn--sm" data-action="view-payslip" data-id="' + pay.id + '">Xem phiếu lương</button></div></div>' +
        '<dl class="dl">' + row("Lương cơ bản", money(pay.base)) + row("Phụ cấp", money(pay.allowance)) +
        row("Tăng ca", money(pay.overtime)) + row("Khấu trừ", money(pay.deduction)) +
        row("Thực lãnh", '<span style="font-size:18px;font-weight:600" class="num">' + money(pay.net) + "</span>") + "</dl></section>" :
        '<section class="card"><p class="empty-line">Chưa có phiếu lương cho tháng này</p></section>';
    } else {
      body = '<section class="card"><div class="card__header"><h2 class="card__title">Tài liệu</h2>' +
        (can("edit:employees") ? '<button type="button" class="btn btn--outline btn--sm" data-action="add-doc" data-id="' + e.id + '">' + icon("upload") + "Tải lên tài liệu</button>" : "") + '</div>' +
        (docs.length ? docs.map(function (doc) {
          return '<div class="doc-row"><span class="doc-row__icon">' + icon("file") + '</span>' +
            (doc.path ? '<button type="button" class="doc-row__name link-btn" style="text-align:left" data-action="open-doc" data-path="' + esc(doc.path) + '" title="' + esc(doc.name) + '">' + esc(doc.name) + "</button>" : '<span class="doc-row__name" title="' + esc(doc.name) + '">' + esc(doc.name) + "</span>") +
            '<span class="text-xs muted num">' + esc(doc.date) + "</span></div>";
        }).join("") : '<p class="empty-line">Chưa có tài liệu nào</p>') + "</section>";
    }

    var history = '<section class="card"><div class="card__header"><h2 class="card__title">Lịch sử</h2></div><div class="timeline">' +
      (history.length ? history.map(function (h) {
        return '<div class="timeline__item"><span class="timeline__dot"></span><div class="timeline__body">' + esc(h.text) + '<div class="timeline__date">' + esc(h.date) + "</div></div></div>";
      }).join("") : '<p class="empty-line">Chưa có lịch sử</p>') + "</div></section>";

    var hero = '<section class="card profile-hero">' + avatar(e, "lg") +
      '<div class="profile-hero__meta"><div class="profile-hero__name">' + esc(e.name) + "</div>" +
      '<div class="profile-hero__sub"><span>' + esc(e.code) + "</span><span>·</span><span>" + esc(e.position) + "</span><span>·</span><span>" + esc(c ? c.short : "—") + "</span>" +
      badge(e.status, statusTone(e.status)) + "</div></div></section>";

    var tabHtml = '<div class="tabs" role="tablist" aria-label="Mục hồ sơ">' + tabs.map(function (t, i) {
      if (i === 3 && !can("view:payroll")) return "";
      var count = i === 1 ? contracts.length : i === 4 ? docs.length : null;
      return '<button type="button" class="tabs__tab" role="tab" aria-selected="' + (state.profileTab === t) + '" data-action="profile-tab" data-value="' + esc(t) + '">' +
        esc(t) + (count != null ? ' <span class="tabs__count num">' + num(count) + "</span>" : "") + "</button>";
    }).join("") + "</div>";

    return renderShell('<div class="stack">' + hero + tabHtml + body + history + "</div>", "");
  }
  function row(label, value) { return '<div class="dl__row"><dt>' + label + "</dt><dd>" + value + "</dd></div>"; }

  /* ===== 5. Chấm công & nghỉ phép ===== */
  function viewAttendance() {
    var pending = data.leaves.filter(function (l) { return l.status === "Chờ duyệt" && inScope(emp(l.empId).companyId, state.attScope); });
    var monthOpts = recentMonths(4).map(function (m) {
      return '<option value="' + m + '"' + (state.attMonth === m ? " selected" : "") + ">Tháng " + m + "</option>";
    }).join("");
    var scopeOpts = '<option value="all"' + (state.attScope === "all" ? " selected" : "") + ">Tất cả công ty</option>" +
      allowedCompanies().map(function (c) { return '<option value="' + c.id + '"' + (state.attScope === c.id ? " selected" : "") + ">" + esc(c.short) + "</option>"; }).join("");

    var pendingHtml = pending.length ? '<div class="list-block">' + pending.map(function (l) {
      var e = emp(l.empId);
      var late = daysBetween(l.submitted, TODAY) > 3;
      return '<div class="list-row"><div class="list-row__body">' +
        '<div class="list-row__title">' + esc(e.name) + ' <span class="muted text-xs">· ' + esc(companyShort(e.companyId)) + "</span></div>" +
        '<div class="list-row__sub">' + esc(l.type) + " · " + esc(l.from) + (l.to !== l.from ? " – " + esc(l.to) : "") + " · " + num(l.days) + " ngày · Nộp " + esc(l.submitted) +
        (late ? ' · <span style="color:var(--warning)">Quá hạn ' + daysBetween(l.submitted, TODAY) + " ngày</span>" : "") + "</div></div>" +
        '<div class="list-row__right"><button type="button" class="btn btn--outline btn--sm" data-action="reject-leave" data-id="' + l.id + '">Từ chối</button>' +
        '<button type="button" class="btn btn--primary btn--sm" data-action="approve-leave" data-id="' + l.id + '">Duyệt</button></div></div>';
    }).join("") + "</div>" : '<p class="empty-line">Không còn đơn nào chờ duyệt</p>';

    var tabHtml = '<div class="tabs" role="tablist" aria-label="Mục chấm công">' +
      ["Bảng chấm công", "Đơn nghỉ phép"].map(function (t) {
        return '<button type="button" class="tabs__tab" role="tab" aria-selected="' + (state.attTab === t) + '" data-action="att-tab" data-value="' + t + '">' + t + "</button>";
      }).join("") + "</div>";

    var body = "";
    if (state.attTab === "Bảng chấm công") {
      var rowsEmps = data.employees.filter(function (e) { return e.status !== "Đã nghỉ" && inScope(e.companyId, state.attScope); });
      var per = 10, totalPages = Math.max(1, Math.ceil(rowsEmps.length / per));
      if (state.attPage > totalPages) state.attPage = totalPages;
      var page = rowsEmps.slice((state.attPage - 1) * per, state.attPage * per);
      body = '<section class="card card--flush">' +
        '<div class="table-view"><div class="table-scroll"><table class="data-table"><thead><tr><th>Nhân viên</th><th class="col-secondary">Phòng ban</th><th class="num">Đi làm</th><th class="num">Đi muộn</th><th class="num">Vắng</th><th class="num">Nghỉ phép</th><th class="num">Tổng giờ</th><th>Hôm nay</th></tr></thead><tbody>' +
        page.map(function (e) {
          var a = attOf(e.id, state.attMonth), today = a.recent && a.recent[0] ? a.recent[0].status : "Chưa chấm";
          return '<tr><td><div class="cell-main">' + avatar(e) + '<div><div class="cell-name truncate">' + esc(e.name) + '</div><div class="cell-sub">' + esc(e.code) + "</div></div></div></td>" +
            '<td class="col-secondary truncate">' + esc(dept(e.deptId) ? dept(e.deptId).name : "—") + "</td>" +
            '<td class="num">' + num(a.present) + '</td><td class="num">' + num(a.late) + '</td><td class="num">' + num(a.absent) + '</td><td class="num">' + num(a.leave) + '</td><td class="num">' + a.totalHours.toFixed(1) + '</td>' +
            '<td>' + badge(today, statusTone(today)) + "</td></tr>";
        }).join("") + "</tbody></table></div>" +
        '<div class="table-footer"><span>' + ((state.attPage - 1) * per + 1) + " tới " + Math.min(state.attPage * per, rowsEmps.length) + " trong " + num(rowsEmps.length) + " nhân viên</span>" +
        '<div style="display:flex;align-items:center;gap:6px"><button type="button" class="icon-btn" data-action="att-page" data-value="' + (state.attPage - 1) + '" aria-label="Trang trước"' + (state.attPage <= 1 ? " disabled" : "") + ">" + icon("chevronLeft") + '</button><span class="num text-sm">' + state.attPage + " / " + totalPages + '</span>' +
        '<button type="button" class="icon-btn" data-action="att-page" data-value="' + (state.attPage + 1) + '" aria-label="Trang sau"' + (state.attPage >= totalPages ? " disabled" : "") + ">" + icon("chevronRight") + "</button></div></div></div>" +
        '<div class="mobile-list">' + page.map(function (e) {
          var a = attOf(e.id, state.attMonth), today = a.recent && a.recent[0] ? a.recent[0].status : "Chưa chấm";
          return '<div class="m-row"><div class="m-row__top">' + avatar(e) + '<div class="m-row__meta"><div class="m-row__name">' + esc(e.name) + '</div><div class="m-row__sub">' + esc(e.code) + " · " + num(a.present) + ' ngày làm</div></div>' +
            badge(today, statusTone(today)) + '</div><div class="m-row__bottom"><span class="text-xs muted">Muộn ' + num(a.late) + ' · Vắng ' + num(a.absent) + ' · Phép ' + num(a.leave) + '</span><span class="m-row__value num">' + a.totalHours.toFixed(1) + ' giờ</span></div></div>';
        }).join("") + "</div></section>";
    } else {
      body = '<section class="card card--flush"><div class="table-scroll"><table class="data-table"><thead><tr><th>Nhân viên</th><th>Loại nghỉ</th><th class="col-secondary">Thời gian</th><th class="num">Số ngày</th><th>Trạng thái</th></tr></thead><tbody>' +
        data.leaves.filter(function (l) { return inScope(emp(l.empId).companyId, state.attScope); }).map(function (l) {
          var e = emp(l.empId);
          return '<tr><td><div class="cell-main">' + avatar(e) + '<div class="cell-name truncate">' + esc(e.name) + "</div></div></td>" +
            '<td>' + esc(l.type) + '</td><td class="col-secondary num">' + esc(l.from) + (l.to !== l.from ? " – " + esc(l.to) : "") + '</td>' +
            '<td class="num">' + num(l.days) + '</td><td>' + badge(l.status, statusTone(l.status)) + "</td></tr>";
        }).join("") + "</tbody></table></div></section>";
    }

    var content = '<div class="stack">' +
      '<div class="toolbar"><div class="select-wrap select-wrap--auto"><select class="select" id="att-month" aria-label="Chọn tháng">' + monthOpts + "</select></div>" +
      '<div class="select-wrap select-wrap--auto"><select class="select" id="att-company" aria-label="Chọn công ty">' + scopeOpts + "</select></div>" +
      '<div class="toolbar__spacer"></div><button type="button" class="btn btn--outline btn--sm" data-action="export-att">' + icon("download") + "Xuất chấm công</button></div>" +
      '<section class="card"><div class="card__header"><h2 class="card__title">Chờ duyệt</h2>' + badge(num(pending.length) + " đơn", pending.length ? "warning" : "neutral") + "</div>" + pendingHtml + "</section>" +
      tabHtml + body + "</div>";
    return renderShell(content, can("create:leaves") ? '<button type="button" class="btn btn--primary" data-action="add-leave">' + icon("plus") + "Tạo yêu cầu nghỉ</button>" : "");
  }

  /* ===== 6. Bảng lương ===== */
  function viewPayroll() {
    var q = state.payQuery.trim().toLowerCase();
    var list = data.payroll.filter(function (p) {
      var e = emp(p.empId);
      if (!e || p.month !== state.payMonth) return false;
      if (!inScope(e.companyId, state.payScope)) return false;
      if (state.payStatus !== "Tất cả" && p.status !== state.payStatus) return false;
      if (q && (e.name + " " + e.code).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var totalBase = list.reduce(function (s, p) { return s + p.base; }, 0);
    var totalAllow = list.reduce(function (s, p) { return s + p.allowance + p.overtime; }, 0);
    var totalDeduct = list.reduce(function (s, p) { return s + p.deduction; }, 0);
    var totalNet = list.reduce(function (s, p) { return s + p.net; }, 0);
    var pendingCount = list.filter(function (p) { return p.status === "Chờ duyệt"; }).length;
    var stats = [["Tổng thực lãnh", money(totalNet), num(list.length) + " phiếu"], ["Lương cơ bản", money(totalBase), "Trong kỳ"],
      ["Phụ cấp & tăng ca", money(totalAllow), "Trong kỳ"], ["Khấu trừ", money(totalDeduct), "Trong kỳ"],
      ["Chờ duyệt", num(pendingCount), pendingCount ? "Cần chốt" : "Đã xong", pendingCount ? "warn" : ""],
      ["Kỳ lương", state.payMonth, "Theo tháng"]];
    var statHtml = '<div class="stat-grid">' + stats.map(function (s) {
      return '<div class="stat-cell"><div class="stat-cell__label">' + esc(s[0]) + '</div><div class="stat-cell__value" style="font-size:18px;line-height:26px">' + esc(s[1]) + '</div>' +
        '<div class="stat-cell__sub' + (s[3] ? " stat-cell__sub--warn" : "") + '">' + esc(s[2]) + "</div></div>";
    }).join("") + "</div>";

    var per = 10, totalPages = Math.max(1, Math.ceil(list.length / per));
    if (state.payPage > totalPages) state.payPage = totalPages;
    var page = list.slice((state.payPage - 1) * per, state.payPage * per);

    var monthOpts = recentMonths(3).map(function (m) { return '<option value="' + m + '"' + (state.payMonth === m ? " selected" : "") + ">Tháng " + m + "</option>"; }).join("");
    var scopeOpts = '<option value="all"' + (state.payScope === "all" ? " selected" : "") + ">Tất cả công ty</option>" +
      allowedCompanies().map(function (c) { return '<option value="' + c.id + '"' + (state.payScope === c.id ? " selected" : "") + ">" + esc(c.short) + "</option>"; }).join("");
    var statusTabs = ["Tất cả", "Chờ duyệt", "Đã chốt"].map(function (s) {
      var count = list.filter(function (p) { return s === "Tất cả" || p.status === s; }).length;
      return '<button type="button" class="chip" aria-pressed="' + (state.payStatus === s) + '" data-action="pay-status" data-value="' + s + '"><span class="chip__label">' + s + " " + num(count) + "</span></button>";
    }).join("");
    var search = '<div class="search-wrap" style="width:100%"><input type="search" class="input" id="pay-search" placeholder="Tìm tên, mã nhân viên" value="' + esc(state.payQuery) + '" aria-label="Tìm trong bảng lương">' +
      (state.payQuery ? '<button type="button" class="search-wrap__clear" data-action="clear-pay-search" aria-label="Xoá tìm kiếm">' + icon("x") + "</button>" : "") + "</div>";

    var content = '<div class="stack">' +
      '<div class="toolbar"><div class="select-wrap select-wrap--auto"><select class="select" id="pay-month" aria-label="Chọn tháng">' + monthOpts + "</select></div>" +
      '<div class="select-wrap select-wrap--auto"><select class="select" id="pay-company" aria-label="Chọn công ty">' + scopeOpts + "</select></div>" +
      '<div style="width:200px;min-width:0">' + search + "</div>" +
      '<div class="toolbar__spacer"></div><button type="button" class="btn btn--outline btn--sm" data-action="export-payroll">' + icon("download") + "Xuất bảng lương</button></div>" +
      statHtml +
      '<div class="chip-row">' + statusTabs + "</div>" +
      '<section class="card card--flush">' + (list.length ?
        '<div class="table-view"><div class="table-scroll"><table class="data-table"><thead><tr><th>Nhân viên</th><th class="col-secondary">Công ty</th><th class="col-secondary num">Cơ bản</th><th class="num">Phụ cấp</th><th class="num">Tăng ca</th><th class="num">Khấu trừ</th><th class="num">Thực lãnh</th><th>Trạng thái</th><th class="actions"><span class="sr-only">Thao tác</span></th></tr></thead><tbody>' +
        page.map(function (p) {
          var e = emp(p.empId);
          return '<tr><td><div class="cell-main">' + avatar(e) + '<div><div class="cell-name truncate">' + esc(e.name) + '</div><div class="cell-sub">' + esc(e.code) + "</div></div></div></td>" +
            '<td class="col-secondary truncate">' + esc(companyShort(e.companyId)) + '</td>' +
            '<td class="col-secondary num">' + money(p.base) + '</td><td class="num">' + money(p.allowance) + '</td><td class="num">' + money(p.overtime) + '</td><td class="num">' + money(p.deduction) + '</td>' +
            '<td class="num" style="font-weight:600">' + money(p.net) + '</td><td>' + badge(p.status, statusTone(p.status)) + '</td>' +
            '<td class="actions"><button type="button" class="icon-btn" data-dd-trigger data-action="pay-menu" data-id="' + p.id + '" aria-label="Thao tác phiếu lương" aria-expanded="false">' + icon("more") + "</button></td></tr>";
        }).join("") + "</tbody></table></div>" +
        '<div class="table-footer"><span>' + ((state.payPage - 1) * per + 1) + " tới " + Math.min(state.payPage * per, list.length) + " trong " + num(list.length) + " phiếu</span>" +
        '<div style="display:flex;align-items:center;gap:6px"><button type="button" class="icon-btn" data-action="pay-page" data-value="' + (state.payPage - 1) + '" aria-label="Trang trước"' + (state.payPage <= 1 ? " disabled" : "") + ">" + icon("chevronLeft") + '</button><span class="num text-sm">' + state.payPage + " / " + totalPages + '</span>' +
        '<button type="button" class="icon-btn" data-action="pay-page" data-value="' + (state.payPage + 1) + '" aria-label="Trang sau"' + (state.payPage >= totalPages ? " disabled" : "") + ">" + icon("chevronRight") + "</button></div></div></div>" +
        '<div class="mobile-list">' + page.map(function (p) {
          var e = emp(p.empId);
          return '<div class="m-row"><div class="m-row__top">' + avatar(e) + '<div class="m-row__meta"><div class="m-row__name">' + esc(e.name) + '</div><div class="m-row__sub">' + esc(e.code) + " · " + esc(companyShort(e.companyId)) + "</div></div>" +
            '<button type="button" class="icon-btn" data-dd-trigger data-action="pay-menu" data-id="' + p.id + '" aria-label="Thao tác" aria-expanded="false">' + icon("more") + "</button></div>" +
            '<div class="m-row__bottom">' + badge(p.status, statusTone(p.status)) + '<span class="m-row__value">' + money(p.net) + "</span></div></div>";
        }).join("") + "</div>" : '<p class="empty-line">Không có phiếu lương nào ở mục này</p>') +
      "</section></div>";
    return renderShell(content, me.role === "Giám đốc" ? '<button type="button" class="btn btn--primary" data-action="close-payroll">' + icon("check") + "Chốt lương</button>" : "");
  }

  /* ===== 6b. Thu chi & phê duyệt ===== */
  function filteredVouchers() {
    var allowed = allowedCompanies().map(function (c) { return c.id; });
    return (data.vouchers || []).filter(function (v) {
      if (allowed.indexOf(v.companyId) < 0) return false;
      if (v.month !== state.finMonth) return false;
      if (!inScope(v.companyId, state.finScope)) return false;
      if (state.finKind !== "Tất cả" && v.kind !== state.finKind) return false;
      if (state.finStatus !== "Tất cả" && v.status !== state.finStatus) return false;
      return true;
    }).sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
  }
  function viewFinance() {
    var list = filteredVouchers();
    var counted = list.filter(function (v) { return v.status !== "Từ chối"; });
    var totalIn = counted.filter(function (v) { return v.kind === "Thu"; }).reduce(function (s, v) { return s + (Number(v.amount) || 0); }, 0);
    var totalOut = counted.filter(function (v) { return v.kind === "Chi"; }).reduce(function (s, v) { return s + (Number(v.amount) || 0); }, 0);
    var cash = (data.vouchers || []).filter(function (v) {
      return v.status !== "Từ chối" && monthIndex(v.month) <= monthIndex(state.finMonth) &&
        inScope(v.companyId, state.finScope) && allowedCompanies().some(function (c) { return c.id === v.companyId; });
    }).reduce(function (s, v) { return s + (v.kind === "Thu" ? 1 : -1) * (Number(v.amount) || 0); }, 0);
    var pending = list.filter(function (v) { return v.status === "Chờ duyệt"; }).length;
    var closed = state.finScope === "all" ? false : isMonthClosed(state.finScope, state.finMonth);

    var stats = [["Tổng thu", money(totalIn), "Tháng " + state.finMonth],
      ["Tổng chi", money(totalOut), "Tháng " + state.finMonth],
      ["Chênh lệch", money(totalIn - totalOut), "Thu trừ chi"],
      ["Tồn quỹ luỹ kế", money(cash), "Đến hết tháng"],
      ["Chờ duyệt", num(pending), pending ? "Cần phê duyệt" : "Đã xong", pending ? "warn" : ""],
      ["Sổ tháng", closed ? "Đã khoá" : "Đang mở", closed ? "Chỉ đọc" : "Có thể ghi", closed ? "" : ""]];
    var statHtml = '<div class="stat-grid">' + stats.map(function (s) {
      return '<div class="stat-cell"><div class="stat-cell__label">' + esc(s[0]) + '</div>' +
        '<div class="stat-cell__value" style="font-size:18px;line-height:26px">' + esc(s[1]) + '</div>' +
        '<div class="stat-cell__sub' + (s[3] ? " stat-cell__sub--warn" : "") + '">' + esc(s[2]) + "</div></div>";
    }).join("") + "</div>";

    var monthOpts = recentMonths(6).map(function (m) {
      return '<option value="' + m + '"' + (state.finMonth === m ? " selected" : "") + ">Tháng " + m + "</option>";
    }).join("");
    var scopeOpts = '<option value="all"' + (state.finScope === "all" ? " selected" : "") + ">Tất cả công ty</option>" +
      allowedCompanies().map(function (c) { return '<option value="' + c.id + '"' + (state.finScope === c.id ? " selected" : "") + ">" + esc(c.short) + "</option>"; }).join("");
    var kindOpts = ["Tất cả", "Thu", "Chi"].map(function (k) {
      return '<option value="' + k + '"' + (state.finKind === k ? " selected" : "") + ">" + (k === "Tất cả" ? "Thu & chi" : k) + "</option>";
    }).join("");
    var statusTabs = ["Tất cả", "Chờ duyệt", "Đã duyệt", "Đã khoá", "Từ chối"].map(function (s) {
      return '<button type="button" class="chip" aria-pressed="' + (state.finStatus === s) + '" data-action="fin-status" data-value="' + s + '">' +
        '<span class="chip__label">' + s + " " + num(list.filter(function (v) { return s === "Tất cả" || v.status === s; }).length) + "</span></button>";
    }).join("");
    var per = 10, totalPages = Math.max(1, Math.ceil(list.length / per));
    if (state.finPage > totalPages) state.finPage = totalPages;
    var page = list.slice((state.finPage - 1) * per, state.finPage * per);

    var rowHtml = function (v) {
      return '<button type="button" class="icon-btn" data-dd-trigger data-action="fin-menu" data-id="' + v.id + '" aria-label="Thao tác chứng từ" aria-expanded="false">' + icon("more") + "</button>";
    };
    var content = '<div class="stack">' +
      '<div class="toolbar"><div class="select-wrap select-wrap--auto"><select class="select" id="fin-month" aria-label="Chọn tháng">' + monthOpts + "</select></div>" +
      '<div class="select-wrap select-wrap--auto"><select class="select" id="fin-company" aria-label="Chọn công ty">' + scopeOpts + "</select></div>" +
      '<div class="select-wrap select-wrap--auto"><select class="select" id="fin-kind" aria-label="Chọn loại">' + kindOpts + "</select></div>" +
      '<div class="toolbar__spacer"></div>' +
      (can("export:finance") ? '<button type="button" class="btn btn--outline btn--sm" data-action="export-finance">' + icon("download") + "Xuất CSV</button>" : "") +
      "</div>" + statHtml + '<div class="chip-row">' + statusTabs + "</div>" +
      '<section class="card card--flush">' + (list.length ?
        '<div class="table-view"><div class="table-scroll"><table class="data-table"><thead><tr><th>Ngày / Mã</th><th>Loại</th><th class="col-secondary">Danh mục</th><th class="col-secondary">Diễn giải</th><th class="num">Số tiền</th><th>Trạng thái</th><th class="actions"><span class="sr-only">Thao tác</span></th></tr></thead><tbody>' +
        page.map(function (v) {
          return '<tr><td><div class="cell-name">' + esc(v.date || "—") + '</div><div class="cell-sub">' + esc(v.code || "") + "</div></td>" +
            '<td>' + badge(v.kind, v.kind === "Thu" ? "success" : "neutral") + '</td>' +
            '<td class="col-secondary truncate">' + esc(v.category || "—") + '</td>' +
            '<td class="col-secondary truncate" title="' + esc(v.note || "") + '">' + esc(v.note || "—") + '</td>' +
            '<td class="num" style="font-weight:600;color:' + (v.kind === "Thu" ? "var(--success)" : "var(--foreground)") + '">' +
            (v.kind === "Thu" ? "+" : "−") + money(v.amount) + '</td>' +
            '<td><span class="badge-row">' + badge(v.status, statusTone(v.status)) + (v.status === "Chờ duyệt" ? '<span class="text-xs muted">→ ' + esc(voucherStage(v)) + "</span>" : "") + "</span></td>" +
            '<td class="actions">' + rowHtml(v) + "</td></tr>";
        }).join("") + "</tbody></table></div>" +
        '<div class="table-footer"><span>' + ((state.finPage - 1) * per + 1) + " tới " + Math.min(state.finPage * per, list.length) + " trong " + num(list.length) + " chứng từ</span>" +
        '<div style="display:flex;align-items:center;gap:6px"><button type="button" class="icon-btn" data-action="fin-page" data-value="' + (state.finPage - 1) + '" aria-label="Trang trước"' + (state.finPage <= 1 ? " disabled" : "") + ">" + icon("chevronLeft") + '</button><span class="num text-sm">' + state.finPage + " / " + totalPages + '</span><button type="button" class="icon-btn" data-action="fin-page" data-value="' + (state.finPage + 1) + '" aria-label="Trang sau"' + (state.finPage >= totalPages ? " disabled" : "") + ">" + icon("chevronRight") + "</button></div></div></div>" +
        '<div class="mobile-list">' + page.map(function (v) {
          return '<div class="m-row"><div class="m-row__top"><div class="m-row__meta"><div class="m-row__name">' + esc(v.category || v.kind) + '</div><div class="m-row__sub">' + esc((v.date || "") + " · " + companyShort(v.companyId) + " · " + (v.code || "")) + "</div></div>" +
            rowHtml(v) + '</div><div class="m-row__bottom">' + badge(v.kind, v.kind === "Thu" ? "success" : "neutral") + badge(v.status, statusTone(v.status)) +
            '<span class="m-row__value">' + (v.kind === "Thu" ? "+" : "−") + money(v.amount) + "</span></div></div>";
        }).join("") + "</div>" : '<p class="empty-line">Chưa có chứng từ nào ở mục này</p>') +
      "</section></div>";
    var right = (me.role === "Giám đốc" && state.finScope !== "all" && !closed ?
      '<button type="button" class="btn btn--outline" data-action="lock-books">' + icon("lock") + "Khoá sổ tháng</button>" : "") +
      (can("create:vouchers") && !closed ? '<button type="button" class="btn btn--primary" data-action="add-voucher">' + icon("plus") + '<span class="btn-long">Thêm chứng từ</span><span class="btn-short">Thêm</span></button>' : "");
    return renderShell(content, right);
  }

  function voucherCategoryOptions(kind) {
    var box = modalWrap.querySelector('.cselect[data-name="category"]');
    if (!box) return;
    var opts = (kind === "Thu" ? ["Doanh thu bán hàng", "Thu công nợ", "Thu khác"]
      : ["Mua hàng", "Tiền lương", "Điện nước & internet", "Thuê mặt bằng", "Vận chuyển", "Chi khác"]);
    box._options = opts.map(function (c) { return { label: c, value: c }; });
    box.setAttribute("data-value", opts[0]);
    box.querySelector(".cselect__label").textContent = opts[0];
  }
  function voucherPartnerOptions(companyId) {
    var box = modalWrap.querySelector('.cselect[data-name="partnerId"]');
    if (!box) return;
    var list = (data.partners || []).filter(function (p) { return p.companyId === companyId; });
    var opts = [{ label: "Không gắn đối tác", value: "" }].concat(list.map(function (p) {
      return { label: p.name + " · " + p.type, value: p.id };
    }));
    box._options = opts;
    box.setAttribute("data-value", "");
    box.querySelector(".cselect__label").textContent = opts[0].label;
  }
  function voucherModal() {
    if (!allowedCompanies().length) { toast("Hãy thêm công ty trước khi lập chứng từ"); return; }
    var cid = state.finScope !== "all" ? state.finScope : allowedCompanies()[0].id;
    var canIncome = me.role === "Giám đốc" || me.role === "HR" || me.role === "Kế toán";
    var cats = {
      "Chi": ["Mua hàng", "Tiền lương", "Điện nước & internet", "Thuê mặt bằng", "Vận chuyển", "Chi khác"],
      "Thu": ["Doanh thu bán hàng", "Thu công nợ", "Thu khác"]
    };
    var html = modalFrame("Thêm chứng từ", "Ghi nhận phiếu thu hoặc đề xuất phiếu chi.",
      '<form id="voucher-form" novalidate><div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="form-grid">' +
      '<div class="field"><label for="v-kind">Loại *</label><div class="select-wrap"><select class="select" id="v-kind" name="kind" data-cs-change="vkind">' +
      (canIncome ? '<option value="Chi">Chi</option><option value="Thu">Thu</option>' : '<option value="Chi">Chi</option>') + "</select></div></div>" +
      '<div class="field"><label for="v-amount">Số tiền (đ) *</label><input class="input num" id="v-amount" name="amount" inputmode="numeric" placeholder="0"></div>' +
      '<div class="field"><label for="v-company">Công ty *</label><div class="select-wrap"><select class="select" id="v-company" name="companyId" data-cs-change="vcompany">' +
      allowedCompanies().map(function (c) { return '<option value="' + c.id + '"' + (c.id === cid ? " selected" : "") + ">" + esc(c.short) + "</option>"; }).join("") +
      "</select></div></div>" +
      '<div class="field"><label for="v-date">Ngày *</label><input class="input num" id="v-date" name="date" value="' + esc(TODAY) + '"></div>' +
      '<div class="field field--full"><label for="v-category">Danh mục *</label><div class="select-wrap"><select class="select" id="v-category" name="category" data-cs-change="vcat">' +
      cats["Chi"].map(function (c) { return '<option value="' + c + '">' + c + "</option>"; }).join("") + "</select></div></div>" +
      '<div class="field field--full"><label for="v-partner">Đối tác (gắn công nợ)</label><div class="select-wrap"><select class="select" id="v-partner" name="partnerId">' +
      (data.partners || []).filter(function (p) { return p.companyId === cid; }).map(function (p) {
        return '<option value="' + p.id + '">' + esc(p.name) + " · " + esc(p.type) + "</option>";
      }).join("") + "</select></div>" +
      '<p class="field__hint">Thu gắn đối tác sẽ trừ nợ phải thu, chi gắn đối tác sẽ trừ nợ phải trả (nợ cũ nhất trước).</p></div>' +
      '<div class="field field--full"><label for="v-note">Diễn giải</label><input class="input" id="v-note" name="note" placeholder="Nội dung thu/chi, số hoá đơn..."></div>' +
      "</div></form>", formFooter("Huỷ", "Lưu chứng từ"));
    openModal(html);
    modalWrap.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      var amount = Number(String(f.amount).replace(/[^\d]/g, "")) || 0;
      var d = String(f.date || "").trim() || TODAY;
      var m = monthOf(d);
      if (!amount || !f.companyId || !f.category) return formError("Vui lòng điền đủ số tiền (> 0), công ty và danh mục.");
      if (isMonthClosed(f.companyId, m)) return formError("Sổ tháng " + m + " đã khoá, không thêm được chứng từ.");
      var kind = f.kind === "Thu" && canIncome ? "Thu" : "Chi";
      var fs = finSetting(f.companyId);
      var stage = "";
      if (kind === "Chi" && me.role !== "Giám đốc") {
        if (me.role === "Kế toán") {
          // Kế toán chỉ lập phiếu chi, không tự duyệt: HR duyệt trong hạn mức HR, vượt thì Giám đốc
          stage = amount > fs.limitHr ? "Director" : "HR";
        } else {
          var lim = me.role === "HR" ? fs.limitHr : fs.limitManager;
          if (amount > lim) stage = me.role === "HR" ? "Director" : (amount > fs.limitHr ? "Director" : "HR");
        }
      }
      var status = kind === "Thu" || !stage ? "Đã duyệt" : "Chờ duyệt";
      var seq = (data.vouchers || []).filter(function (x) { return x.companyId === f.companyId; }).length + 1;
      var co = company(f.companyId);
      var partnerId = f.partnerId && partner(f.partnerId) && partner(f.partnerId).companyId === f.companyId ? f.partnerId : "";
      var v = {
        id: DB.uuid(), companyId: f.companyId, code: (co ? co.code : "CT") + "-" + String(seq).padStart(4, "0"),
        kind: kind, amount: amount, date: d, month: m, category: f.category, note: f.note || "",
        partnerId: partnerId,
        createdBy: me.name || "Người dùng", createdAt: TODAY, approvedBy: status === "Đã duyệt" ? me.name : "",
        status: status, stage: stage, locked: false
      };
      data.vouchers.unshift(v);
      var debtMsg = "";
      if (status === "Đã duyệt" && partnerId) {
        var applied = adjustDebtsForVoucher(v, 1);
        debtMsg = applied ? " · ghi giảm công nợ " + money(applied) : "";
      }
      logActivity("đã lập chứng từ " + v.kind.toLowerCase() + " " + money(v.amount), v.category, v.id, v.companyId);
      save(); closeModal();
      state.finMonth = m; state.finScope = v.companyId; state.finStatus = "Tất cả";
      toast("Đã lưu " + v.code + (status === "Chờ duyệt" ? " · chờ " + voucherStage(v) + " duyệt" : debtMsg));
      render();
    });
  }

  function voucherDetailModal(v) {
    if (!v) return;
    var html = modalFrame("Chứng từ " + (v.code || ""), companyShort(v.companyId) + " · " + (v.date || ""),
      '<dl class="dl">' + row("Loại", badge(v.kind, v.kind === "Thu" ? "success" : "neutral")) +
      row("Số tiền", '<span style="font-size:20px;font-weight:600" class="num">' + money(v.amount) + "</span>") +
      row("Danh mục", esc(v.category || "—")) + row("Diễn giải", esc(v.note || "—")) +
      (v.partnerId ? row("Đối tác", esc(partnerName(v.partnerId))) : "") +
      row("Người lập", esc(v.createdBy || "—")) + row("Người duyệt", esc(v.approvedBy || "—")) +
      (v.status === "Chờ duyệt" ? row("Cấp duyệt tiếp theo", badge(voucherStage(v), "warning")) : "") +
      row("Trạng thái", badge(v.status, statusTone(v.status))) +
      row("Khoá sổ", v.locked ? "Đã khoá · không sửa/xoá" : "Chưa khoá") + "</dl>",
      '<button type="button" class="btn btn--outline" data-modal-action="close">Đóng</button>');
    openModal(html);
  }

  function lockBooks() {
    var cid = state.finScope;
    if (me.role !== "Giám đốc" || !cid || isMonthClosed(cid, state.finMonth)) return;
    var month = state.finMonth;
    var affected = data.vouchers.filter(function (v) {
      return v.companyId === cid && v.month === month && v.status !== "Từ chối";
    });
    confirmDialog("Khoá sổ tháng " + month + "?", "Toàn bộ " + num(affected.length) + " chứng từ tháng này sẽ bị khoá vĩnh viễn: không thêm, sửa hay xoá được nữa.", "Khoá sổ", function () {
      setFinSetting(cid, "closedMonth", month);
      data.vouchers.forEach(function (v) {
        if (v.companyId === cid && v.month === month && v.status !== "Từ chối") {
          v.locked = true; v.status = "Đã khoá";
        }
      });
      logActivity("đã khoá sổ tháng " + month, companyShort(cid), null, cid);
      save(); toast("Đã khoá sổ tháng " + month + " của " + companyShort(cid)); render();
    });
  }

  /* ===== 6c. Công nợ & đối tác ===== */
  function allowedPartners() {
    var allowed = allowedCompanies().map(function (c) { return c.id; });
    return (data.partners || []).filter(function (p) { return allowed.indexOf(p.companyId) >= 0; });
  }
  function filteredDebts() {
    var allowed = allowedCompanies().map(function (c) { return c.id; });
    return (data.debts || []).filter(function (d) {
      if (allowed.indexOf(d.companyId) < 0) return false;
      if (!inScope(d.companyId, state.debtScope)) return false;
      if (state.debtKind !== "Tất cả" && d.kind !== state.debtKind) return false;
      if (state.debtStatus !== "Tất cả" && debtStatus(d) !== state.debtStatus) return false;
      return true;
    }).sort(function (a, b) { return debtSortKey(b) - debtSortKey(a); });
  }
  function filteredPartners() {
    var q = state.partnerQuery.trim().toLowerCase();
    return allowedPartners().filter(function (p) {
      if (!inScope(p.companyId, state.debtScope)) return false;
      if (q && (p.name + " " + (p.phone || "") + " " + (p.email || "")).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { return String(a.name).localeCompare(String(b.name), "vi"); });
  }
  function viewDebts() {
    var allowed = allowedCompanies().map(function (c) { return c.id; });
    var scoped = (data.debts || []).filter(function (d) { return allowed.indexOf(d.companyId) >= 0 && inScope(d.companyId, state.debtScope); });
    var receivable = 0, payable = 0, overdue = 0, settled = 0;
    scoped.forEach(function (d) {
      var rem = debtRemaining(d), st = debtStatus(d);
      if (st === "Đã tất toán") settled++;
      else if (d.kind === "Phải thu") receivable += rem;
      else payable += rem;
      if (st === "Quá hạn") overdue += rem;
    });
    var partnersCount = allowedPartners().filter(function (p) { return inScope(p.companyId, state.debtScope); }).length;
    var stats = [["Phải thu còn lại", money(receivable), "Khách hàng"],
      ["Phải trả còn lại", money(payable), "Nhà cung cấp"],
      ["Chênh lệch", money(receivable - payable), "Thu trừ trả"],
      ["Quá hạn", money(overdue), overdue ? "Cần xử lý" : "Đúng hạn", overdue ? "warn" : ""],
      ["Đã tất toán", num(settled), "Khoản nợ"],
      ["Đối tác", num(partnersCount), "Trong phạm vi"]];
    var statHtml = '<div class="stat-grid">' + stats.map(function (s) {
      return '<div class="stat-cell"><div class="stat-cell__label">' + esc(s[0]) + '</div>' +
        '<div class="stat-cell__value" style="font-size:18px;line-height:26px">' + esc(s[1]) + '</div>' +
        '<div class="stat-cell__sub' + (s[3] ? " stat-cell__sub--warn" : "") + '">' + esc(s[2]) + "</div></div>";
    }).join("") + "</div>";

    var tabs = '<div class="tabs" role="tablist" aria-label="Mục công nợ">' +
      ["Công nợ", "Đối tác"].map(function (t) {
        return '<button type="button" class="tabs__tab" role="tab" aria-selected="' + (state.debtTab === t) + '" data-action="debt-tab" data-value="' + t + '">' + t + "</button>";
      }).join("") + "</div>";
    var scopeOpts = '<option value="all"' + (state.debtScope === "all" ? " selected" : "") + ">Tất cả công ty</option>" +
      allowedCompanies().map(function (c) { return '<option value="' + c.id + '"' + (state.debtScope === c.id ? " selected" : "") + ">" + esc(c.short) + "</option>"; }).join("");

    var body = "";
    if (state.debtTab === "Công nợ") {
      var list = filteredDebts();
      var kindOpts = ["Tất cả", "Phải thu", "Phải trả"].map(function (k) {
        return '<option value="' + k + '"' + (state.debtKind === k ? " selected" : "") + ">" + k + "</option>";
      }).join("");
      var statusTabs = ["Tất cả", "Còn nợ", "Quá hạn", "Đã tất toán"].map(function (s) {
        return '<button type="button" class="chip" aria-pressed="' + (state.debtStatus === s) + '" data-action="debt-status" data-value="' + s + '">' +
          '<span class="chip__label">' + s + " " + num(list.filter(function (d) { return s === "Tất cả" || debtStatus(d) === s; }).length) + "</span></button>";
      }).join("");
      var per = 10, totalPages = Math.max(1, Math.ceil(list.length / per));
      if (state.debtPage > totalPages) state.debtPage = totalPages;
      var page = list.slice((state.debtPage - 1) * per, state.debtPage * per);
      var menu = function (d) {
        return '<button type="button" class="icon-btn" data-dd-trigger data-action="debt-menu" data-id="' + d.id + '" aria-label="Thao tác công nợ" aria-expanded="false">' + icon("more") + "</button>";
      };
      body = '<div class="toolbar"><div class="select-wrap select-wrap--auto"><select class="select" id="debt-company" aria-label="Chọn công ty">' + scopeOpts + "</select></div>" +
        '<div class="select-wrap select-wrap--auto"><select class="select" id="debt-kind" aria-label="Chọn loại">' + kindOpts + "</select></div>" +
        '<div class="toolbar__spacer"></div>' +
        (can("export:finance") ? '<button type="button" class="btn btn--outline btn--sm" data-action="export-debts">' + icon("download") + "Xuất CSV</button>" : "") + "</div>" +
        '<div class="chip-row">' + statusTabs + "</div>" +
        '<section class="card card--flush">' + (list.length ?
          '<div class="table-view"><div class="table-scroll"><table class="data-table"><thead><tr><th>Đối tác</th><th class="col-secondary">Công ty</th><th>Loại</th><th class="col-secondary num">Hạn</th><th class="col-secondary num">Tổng nợ</th><th class="num">Đã thu/trả</th><th class="num">Còn lại</th><th>Trạng thái</th><th class="actions"><span class="sr-only">Thao tác</span></th></tr></thead><tbody>' +
          page.map(function (d) {
            var st = debtStatus(d);
            return '<tr><td><div class="cell-name truncate">' + esc(partnerName(d.partnerId)) + '</div><div class="cell-sub truncate">' + esc(d.note || "—") + "</div></td>" +
              '<td class="col-secondary truncate">' + esc(companyShort(d.companyId)) + '</td>' +
              '<td>' + badge(d.kind, d.kind === "Phải thu" ? "success" : "neutral") + '</td>' +
              '<td class="col-secondary num">' + esc(d.dueDate || "—") + '</td>' +
              '<td class="col-secondary num">' + money(d.amount) + '</td><td class="num">' + money(d.paid) + '</td>' +
              '<td class="num" style="font-weight:600">' + money(debtRemaining(d)) + '</td>' +
              '<td>' + badge(st, st === "Quá hạn" ? "error" : st === "Đã tất toán" ? "success" : "warning") + '</td>' +
              '<td class="actions">' + menu(d) + "</td></tr>";
          }).join("") + "</tbody></table></div>" +
          '<div class="table-footer"><span>' + ((state.debtPage - 1) * per + 1) + " tới " + Math.min(state.debtPage * per, list.length) + " trong " + num(list.length) + " khoản</span>" +
          '<div style="display:flex;align-items:center;gap:6px"><button type="button" class="icon-btn" data-action="debt-page" data-value="' + (state.debtPage - 1) + '" aria-label="Trang trước"' + (state.debtPage <= 1 ? " disabled" : "") + ">" + icon("chevronLeft") + '</button><span class="num text-sm">' + state.debtPage + " / " + totalPages + '</span><button type="button" class="icon-btn" data-action="debt-page" data-value="' + (state.debtPage + 1) + '" aria-label="Trang sau"' + (state.debtPage >= totalPages ? " disabled" : "") + ">" + icon("chevronRight") + "</button></div></div></div>" +
          '<div class="mobile-list">' + page.map(function (d) {
            var st = debtStatus(d);
            return '<div class="m-row"><div class="m-row__top"><div class="m-row__meta"><div class="m-row__name truncate">' + esc(partnerName(d.partnerId)) + '</div><div class="m-row__sub">' + esc(companyShort(d.companyId) + " · hạn " + (d.dueDate || "—")) + "</div></div>" +
              menu(d) + '</div><div class="m-row__bottom">' + badge(d.kind, d.kind === "Phải thu" ? "success" : "neutral") + badge(st, st === "Quá hạn" ? "error" : st === "Đã tất toán" ? "success" : "warning") +
              '<span class="m-row__value">' + money(debtRemaining(d)) + "</span></div></div>";
          }).join("") + "</div>" : '<p class="empty-line">Chưa có khoản công nợ nào ở mục này</p>') +
          "</section>";
    } else {
      var plist = filteredPartners();
      var search = '<div class="search-wrap"><input type="search" class="input" id="partner-search" placeholder="Tìm đối tác, điện thoại" value="' + esc(state.partnerQuery) + '" aria-label="Tìm đối tác">' +
        (state.partnerQuery ? '<button type="button" class="search-wrap__clear" data-action="clear-partner-search" aria-label="Xoá tìm kiếm">' + icon("x") + "</button>" : "") + "</div>";
      var restOf = function (pid) {
        return (data.debts || []).filter(function (d) { return d.partnerId === pid; }).reduce(function (s, d) { return s + debtRemaining(d); }, 0);
      };
      body = '<div class="toolbar"><div class="select-wrap select-wrap--auto"><select class="select" id="debt-company" aria-label="Chọn công ty">' + scopeOpts + "</select></div>" +
        '<div class="toolbar__grow">' + search + "</div></div>" +
        '<section class="card card--flush">' + (plist.length ?
          '<div class="table-view"><div class="table-scroll"><table class="data-table"><thead><tr><th>Đối tác</th><th>Loại</th><th class="col-secondary">Liên hệ</th><th class="col-secondary">Công ty</th><th class="num">Còn nợ</th><th class="actions"><span class="sr-only">Thao tác</span></th></tr></thead><tbody>' +
          plist.map(function (p) {
            return '<tr><td><div class="cell-name truncate">' + esc(p.name) + '</div><div class="cell-sub truncate">' + esc(p.note || "—") + "</div></td>" +
              '<td>' + badge(p.type, p.type === "Khách hàng" ? "success" : "neutral") + '</td>' +
              '<td class="col-secondary truncate">' + esc([p.phone, p.email].filter(Boolean).join(" · ") || "—") + '</td>' +
              '<td class="col-secondary truncate">' + esc(companyShort(p.companyId)) + '</td>' +
              '<td class="num" style="font-weight:600">' + money(restOf(p.id)) + '</td>' +
              '<td class="actions">' + (can("edit:partners") ? '<button type="button" class="icon-btn" data-dd-trigger data-action="partner-menu" data-id="' + p.id + '" aria-label="Thao tác đối tác" aria-expanded="false">' + icon("more") + "</button>" : "") + "</td></tr>";
          }).join("") + "</tbody></table></div></div>" +
          '<div class="mobile-list">' + plist.map(function (p) {
            return '<div class="m-row"><div class="m-row__top"><div class="m-row__meta"><div class="m-row__name truncate">' + esc(p.name) + '</div><div class="m-row__sub">' + esc(companyShort(p.companyId) + " · " + p.type) + "</div></div>" +
              (can("edit:partners") ? '<button type="button" class="icon-btn" data-dd-trigger data-action="partner-menu" data-id="' + p.id + '" aria-label="Thao tác" aria-expanded="false">' + icon("more") + "</button>" : "") + '</div>' +
              '<div class="m-row__bottom">' + badge(p.type, p.type === "Khách hàng" ? "success" : "neutral") + '<span class="m-row__value">' + money(restOf(p.id)) + "</span></div></div>";
          }).join("") + "</div>" : '<p class="empty-line">Chưa có đối tác nào. Thêm đối tác để gắn vào chứng từ thu chi.</p>') +
          "</section>";
    }
    var right = state.debtTab === "Công nợ" ?
      (can("edit:debts") ? '<button type="button" class="btn btn--primary" data-action="add-debt">' + icon("plus") + '<span class="btn-long">Thêm công nợ</span><span class="btn-short">Thêm</span></button>' : "") :
      (can("edit:partners") ? '<button type="button" class="btn btn--primary" data-action="add-partner">' + icon("plus") + '<span class="btn-long">Thêm đối tác</span><span class="btn-short">Thêm</span></button>' : "");
    return renderShell('<div class="stack">' + tabs + statHtml + body + "</div>", right);
  }

  function partnerModal(p) {
    if (!allowedCompanies().length) { toast("Hãy thêm công ty trước khi thêm đối tác"); return; }
    var cid = p ? p.companyId : (state.debtScope !== "all" ? state.debtScope : allowedCompanies()[0].id);
    var html = modalFrame(p ? "Sửa đối tác" : "Thêm đối tác", "Khách hàng hoặc nhà cung cấp của công ty.",
      '<form id="partner-form" novalidate><div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="form-grid">' +
      '<div class="field field--full"><label for="pt-name">Tên đối tác *</label><input class="input" id="pt-name" name="name" value="' + esc(p ? p.name : "") + '" placeholder="Tên công ty / cá nhân"></div>' +
      '<div class="field"><label for="pt-type">Loại *</label><div class="select-wrap"><select class="select" id="pt-type" name="type">' +
      ["Khách hàng", "Nhà cung cấp", "Cả hai"].map(function (t) { return '<option value="' + t + '"' + (p && p.type === t ? " selected" : "") + ">" + t + "</option>"; }).join("") + "</select></div></div>" +
      '<div class="field"><label for="pt-company">Công ty *</label><div class="select-wrap"><select class="select" id="pt-company" name="companyId">' +
      allowedCompanies().map(function (c) { return '<option value="' + c.id + '"' + (c.id === cid ? " selected" : "") + ">" + esc(c.short) + "</option>"; }).join("") + "</select></div></div>" +
      '<div class="field"><label for="pt-phone">Điện thoại</label><input class="input" id="pt-phone" name="phone" value="' + esc(p ? p.phone || "" : "") + '"></div>' +
      '<div class="field"><label for="pt-email">Email</label><input class="input" id="pt-email" name="email" type="email" value="' + esc(p ? p.email || "" : "") + '"></div>' +
      '<div class="field field--full"><label for="pt-note">Ghi chú</label><input class="input" id="pt-note" name="note" value="' + esc(p ? p.note || "" : "") + '"></div>' +
      "</div></form>", formFooter("Huỷ", p ? "Lưu đối tác" : "Thêm đối tác"));
    openModal(html);
    modalWrap.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      if (!f.name) return formError("Vui lòng nhập tên đối tác.");
      if (!f.companyId) return formError("Vui lòng chọn công ty.");
      var obj = { name: f.name.trim(), type: f.type, companyId: f.companyId, phone: f.phone || "", email: f.email || "", note: f.note || "" };
      if (p) Object.assign(p, obj);
      else data.partners.push(Object.assign({ id: DB.uuid() }, obj));
      logActivity(p ? "đã sửa đối tác" : "đã thêm đối tác", obj.name, p ? p.id : null, obj.companyId);
      save(); closeModal(); toast(p ? "Đã lưu đối tác " + obj.name : "Đã thêm đối tác " + obj.name); render();
    });
  }

  function debtModal() {
    var list = allowedPartners().filter(function (p) { return inScope(p.companyId, state.debtScope); });
    if (!list.length) { toast("Hãy thêm đối tác trước khi lập công nợ"); return; }
    var html = modalFrame("Thêm khoản công nợ", "Ghi nhận khoản phải thu hoặc phải trả với đối tác.",
      '<form id="debt-form" novalidate><div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="form-grid">' +
      '<div class="field field--full"><label for="dt-partner">Đối tác *</label><div class="select-wrap"><select class="select" id="dt-partner" name="partnerId">' +
      list.map(function (p) { return '<option value="' + p.id + '">' + esc(p.name) + " · " + esc(companyShort(p.companyId)) + "</option>"; }).join("") + "</select></div></div>" +
      '<div class="field"><label for="dt-kind">Loại *</label><div class="select-wrap"><select class="select" id="dt-kind" name="kind"><option value="Phải thu">Phải thu</option><option value="Phải trả">Phải trả</option></select></div></div>' +
      '<div class="field"><label for="dt-amount">Tổng nợ (đ) *</label><input class="input num" id="dt-amount" name="amount" inputmode="numeric" placeholder="0"></div>' +
      '<div class="field"><label for="dt-paid">Đã thu / đã trả (đ)</label><input class="input num" id="dt-paid" name="paid" inputmode="numeric" value="0"></div>' +
      '<div class="field"><label for="dt-due">Hạn thanh toán</label><input class="input num" id="dt-due" name="dueDate" placeholder="DD/MM/YYYY"></div>' +
      '<div class="field field--full"><label for="dt-note">Diễn giải</label><input class="input" id="dt-note" name="note" placeholder="Số hoá đơn, hợp đồng..."></div>' +
      "</div></form>", formFooter("Huỷ", "Lưu công nợ"));
    openModal(html);
    modalWrap.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      function val(s) { return Number(String(s || "").replace(/[^\d]/g, "")) || 0; }
      var amount = val(f.amount), paid = val(f.paid);
      if (!amount) return formError("Vui lòng nhập tổng nợ lớn hơn 0.");
      if (paid > amount) return formError("Số đã thu/trả không được lớn hơn tổng nợ.");
      var p = partner(f.partnerId);
      if (!p) return formError("Vui lòng chọn đối tác.");
      var d = {
        id: DB.uuid(), companyId: p.companyId, partnerId: p.id, kind: f.kind,
        amount: amount, paid: paid, dueDate: f.dueDate || "", note: f.note || "",
        createdAt: TODAY, createdBy: me.name || "Người dùng",
        payments: paid ? [{ code: "Khởi tạo", date: TODAY, amount: paid }] : []
      };
      data.debts.push(d);
      logActivity("đã lập công nợ " + d.kind.toLowerCase() + " " + money(amount), p.name, d.id, d.companyId);
      save(); closeModal(); state.debtTab = "Công nợ"; toast("Đã thêm công nợ của " + p.name); render();
    });
  }

  function payDebtModal(d) {
    if (!d) return;
    var rem = debtRemaining(d);
    var html = modalFrame("Ghi nhận " + (d.kind === "Phải thu" ? "thu nợ" : "trả nợ"), partnerName(d.partnerId) + " · còn " + money(rem),
      '<form id="pay-debt-form" novalidate><div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="form-grid">' +
      '<div class="field"><label for="pd-amount">Số tiền (đ) *</label><input class="input num" id="pd-amount" name="amount" inputmode="numeric" value="' + rem + '"></div>' +
      '<div class="field"><label for="pd-date">Ngày *</label><input class="input num" id="pd-date" name="date" value="' + esc(TODAY) + '"></div>' +
      "</div></form>", formFooter("Huỷ", "Ghi nhận"));
    openModal(html);
    modalWrap.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      var amount = Number(String(f.amount || "").replace(/[^\d]/g, "")) || 0;
      if (!amount || amount > rem) return formError("Số tiền phải lớn hơn 0 và không vượt " + money(rem) + ".");
      d.paid = (Number(d.paid) || 0) + amount;
      d.payments = (d.payments || []).concat([{ code: "TT" + shortStamp(), date: f.date || TODAY, amount: amount }]);
      logActivity("đã " + (d.kind === "Phải thu" ? "thu" : "trả") + " " + money(amount) + " công nợ của", partnerName(d.partnerId), d.id, d.companyId);
      save(); closeModal(); toast("Đã ghi nhận " + money(amount) + (debtStatus(d) === "Đã tất toán" ? " · khoản nợ đã tất toán" : "")); render();
    });
  }


  /* ===== 6d. Báo cáo tháng ===== */
  function reportSummary(month, scope) {
    var allowed = allowedCompanies().map(function (c) { return c.id; }).filter(function (id) { return inScope(id, scope); });
    var emps = data.employees.filter(function (e) { return allowed.indexOf(e.companyId) >= 0; });
    var active = emps.filter(function (e) { return e.status !== "Đã nghỉ"; });
    var payroll = data.payroll.filter(function (p) { return p.month === month && inScope(p.companyId, scope) && allowed.indexOf(p.companyId) >= 0; });
    var vouchers = (data.vouchers || []).filter(function (v) { return v.month === month && inScope(v.companyId, scope) && allowed.indexOf(v.companyId) >= 0 && v.status !== "Từ chối"; });
    var totalIn = vouchers.filter(function (v) { return v.kind === "Thu"; }).reduce(function (s, v) { return s + (Number(v.amount) || 0); }, 0);
    var totalOut = vouchers.filter(function (v) { return v.kind === "Chi"; }).reduce(function (s, v) { return s + (Number(v.amount) || 0); }, 0);
    var cash = (data.vouchers || []).filter(function (v) {
      return v.status !== "Từ chối" && allowed.indexOf(v.companyId) >= 0 && monthIndex(v.month) <= monthIndex(month);
    }).reduce(function (s, v) { return s + (v.kind === "Thu" ? 1 : -1) * (Number(v.amount) || 0); }, 0);
    var att = { present: 0, late: 0, absent: 0, leave: 0, hours: 0 };
    active.forEach(function (e) {
      var key = month + "|" + e.id;
      if (!data.attendance[key] || allowed.indexOf(e.companyId) < 0) return;
      var a = data.attendance[key];
      att.present += Number(a.present) || 0; att.late += Number(a.late) || 0;
      att.absent += Number(a.absent) || 0; att.leave += Number(a.leave) || 0; att.hours += Number(a.totalHours) || 0;
    });
    var recv = 0, pay = 0, over = 0;
    (data.debts || []).forEach(function (d) {
      if (allowed.indexOf(d.companyId) < 0 || debtStatus(d) === "Đã tất toán") return;
      if (d.kind === "Phải thu") recv += debtRemaining(d); else pay += debtRemaining(d);
      if (debtStatus(d) === "Quá hạn") over += debtRemaining(d);
    });
    var net = payroll.reduce(function (s, p) { return s + (Number(p.net) || 0); }, 0);
    var gross = payroll.reduce(function (s, p) { return s + (Number(p.base) || 0) + (Number(p.allowance) || 0) + (Number(p.overtime) || 0); }, 0);
    var pendingV = vouchers.filter(function (v) { return v.status === "Chờ duyệt"; }).length;
    var pendingP = payroll.filter(function (p) { return p.status !== "Đã chốt"; }).length;
    var pendingL = data.leaves.filter(function (l) { return l.status === "Chờ duyệt" && monthOf(l.from) === month && inScope((emp(l.empId) || {}).companyId, scope); }).length;
    return { month: month, allowed: allowed, active: active.length, att: att, payroll: payroll, vouchers: vouchers,
      totalIn: totalIn, totalOut: totalOut, cash: cash, recv: recv, pay: pay, over: over, net: net, gross: gross,
      pendingV: pendingV, pendingP: pendingP, pendingL: pendingL };
  }
  function reportLines(r) {
    var delta = r.totalIn - r.totalOut;
    var pending = "Chứng từ " + num(r.pendingV);
    if (can("view:payroll")) pending += " · Phiếu lương chưa chốt " + num(r.pendingP);
    if (can("view:employees")) pending += " · Đơn nghỉ " + num(r.pendingL);
    var rows = [];
    if (can("view:employees")) {
      rows.push(["Nhân sự đang làm", num(r.active) + " người"]);
      rows.push(["Chấm công", "Đi làm " + num(r.att.present) + " · Đi muộn " + num(r.att.late) + " · Vắng " + num(r.att.absent) + " · Nghỉ phép " + num(r.att.leave) + " · " + num(Math.round(r.att.hours)) + " giờ"]);
    }
    if (can("view:payroll")) {
      rows.push(["Quỹ lương", "Tổng trước khấu trừ " + money(r.gross) + " · Thực lãnh " + money(r.net) + " (" + num(r.payroll.length) + " phiếu)"]);
    }
    rows.push(["Tổng thu", money(r.totalIn)]);
    rows.push(["Tổng chi", money(r.totalOut)]);
    rows.push(["Chênh lệch thu chi", money(delta)]);
    rows.push(["Tồn quỹ luỹ kế", money(r.cash)]);
    rows.push(["Công nợ phải thu còn lại", money(r.recv)]);
    rows.push(["Công nợ phải trả còn lại", money(r.pay)]);
    rows.push(["Công nợ quá hạn", money(r.over)]);
    rows.push(["Đang chờ xử lý", pending]);
    return { title: "BÁO CÁO THÁNG " + r.month, rows: rows };
  }
  function viewReport() {
    var r = reportSummary(state.reportMonth, state.reportScope);
    var rep = reportLines(r);
    var stats = [];
    if (can("view:employees")) stats.push(["Nhân sự", num(r.active) + " người", "Đang làm"]);
    if (can("view:payroll")) stats.push(["Quỹ lương (thực lãnh)", money(r.net), "Tổng trước khấu trừ " + money(r.gross)]);
    stats.push(["Thu – chi", money(r.totalIn - r.totalOut), "Thu " + money(r.totalIn) + " · Chi " + money(r.totalOut)],
      ["Tồn quỹ luỹ kế", money(r.cash), "Đến hết kỳ"],
      ["Công nợ còn lại", money(r.recv + r.pay), "Thu " + money(r.recv) + " · Trả " + money(r.pay)],
      ["Quá hạn", money(r.over), r.over ? "Cần xử lý" : "Đúng hạn", r.over ? "warn" : ""]);
    var statHtml = '<div class="stat-grid">' + stats.map(function (s) {
      return '<div class="stat-cell"><div class="stat-cell__label">' + esc(s[0]) + '</div>' +
        '<div class="stat-cell__value" style="font-size:18px;line-height:26px">' + esc(s[1]) + '</div>' +
        '<div class="stat-cell__sub' + (s[3] ? " stat-cell__sub--warn" : "") + '">' + esc(s[2]) + "</div></div>";
    }).join("") + "</div>";
    var monthOpts = recentMonths(6).map(function (m) {
      return '<option value="' + m + '"' + (state.reportMonth === m ? " selected" : "") + ">Tháng " + m + "</option>";
    }).join("");
    var scopeOpts = '<option value="all"' + (state.reportScope === "all" ? " selected" : "") + ">Tất cả công ty</option>" +
      allowedCompanies().map(function (c) { return '<option value="' + c.id + '"' + (state.reportScope === c.id ? " selected" : "") + ">" + esc(c.short) + "</option>"; }).join("");
    var reportEmail = state.reportScope !== "all" ? (company(state.reportScope) || {}).reportEmail || "" : "";
    var rows = rep.rows.map(function (x) {
      return '<div class="m-row"><div class="m-row__meta"><div class="m-row__sub">' + esc(x[0]) + '</div><div class="m-row__name" style="font-weight:500">' + esc(x[1]) + "</div></div></div>";
    }).join("");
    var content = '<div class="stack">' +
      '<div class="toolbar"><div class="select-wrap select-wrap--auto"><select class="select" id="rep-month" aria-label="Chọn tháng">' + monthOpts + "</select></div>" +
      '<div class="select-wrap select-wrap--auto"><select class="select" id="rep-company" aria-label="Chọn công ty">' + scopeOpts + "</select></div>" +
      '<div class="toolbar__spacer"></div>' +
      (can("export:reports") ? '<button type="button" class="btn btn--outline btn--sm" data-action="export-report">' + icon("download") + "Xuất CSV</button>" : "") +
      (can("export:reports") ? '<button type="button" class="btn btn--outline btn--sm" data-action="copy-report">' + icon("copy") + "Sao chép</button>" : "") +
      '<button type="button" class="btn btn--primary btn--sm" data-action="send-report">' + icon("file") + 'Gửi kế toán</button></div>' +
      statHtml +
      '<section class="card"><div class="card__header"><div><h2 class="card__title">Tóm tắt tháng ' + esc(state.reportMonth) + '</h2>' +
      '<p class="card__subtitle">Tự tổng hợp từ ' + (can("view:employees") ? "nhân sự, chấm công, " : "") + (can("view:payroll") ? "bảng lương, " : "") + 'thu chi và công nợ hiện có.</p></div></div>' +
      '<div class="report-lines">' + rows + "</div>" +
      (reportEmail ? "" : '<p class="card__subtitle" style="margin-top:12px">Chọn một công ty và điền Email kế toán trong Cài đặt & phân quyền để gửi nhanh.</p>') +
      "</section></div>";
    return renderShell(content);
  }

  /* ===== 7. Cài đặt & phân quyền ===== */
  function viewSettings() {
    var tabs = ["Thành viên & vai trò", "Ma trận quyền", "Thiết lập công ty"];
    var tabHtml = '<div class="tabs" role="tablist" aria-label="Mục cài đặt">' + tabs.map(function (t) {
      return '<button type="button" class="tabs__tab" role="tab" aria-selected="' + (state.settingsTab === t) + '" data-action="settings-tab" data-value="' + esc(t) + '">' + t + "</button>";
    }).join("") + "</div>";
    var body = "";

    if (state.settingsTab === "Thành viên & vai trò") {
      var q = state.accQuery.trim().toLowerCase();
      var accounts = data.accounts.filter(function (u) {
        if (state.accStatus !== "Tất cả" && u.status !== state.accStatus) return false;
        if (q && (u.name + " " + u.email).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      var counts = { "Tất cả": data.accounts.length, "Đang hoạt động": data.accounts.filter(function (u) { return u.status === "Đang hoạt động"; }).length, "Chờ chấp nhận": data.accounts.filter(function (u) { return u.status === "Chờ chấp nhận"; }).length };
      var statusTabs = '<div class="tabs" role="tablist" aria-label="Trạng thái tài khoản">' + Object.keys(counts).map(function (s) {
        return '<button type="button" class="tabs__tab" role="tab" aria-selected="' + (state.accStatus === s) + '" data-action="acc-status" data-value="' + esc(s) + '">' + esc(s) + ' <span class="tabs__count num">' + num(counts[s]) + "</span></button>";
      }).join("") + "</div>";
      var rows = accounts.map(function (u) {
        var pending = u.status === "Chờ chấp nhận";
        var name = pending ? u.email : u.name;
        return '<tr><td><div class="cell-main">' + avatar({ name: name }) +
          '<div><div class="cell-name truncate">' + esc(name) + (pending ? " " + badge("Chờ chấp nhận", "warning") : "") + "</div>" +
          (pending ? "" : '<div class="cell-sub truncate">' + esc(u.email) + "</div>") + "</div></div></td>" +
          '<td style="white-space:nowrap">' + (u.locked || me.role !== "Giám đốc" ? '<span style="font-weight:500">' + esc(u.role) + "</span>" :
            '<button type="button" class="link-btn" data-dd-trigger data-action="role-menu" data-id="' + u.id + '" aria-expanded="false" style="font-weight:500">' + esc(u.role) + icon("chevronDown") + "</button>") + "</td>" +
          '<td class="col-secondary truncate">' + esc(accountScopeLabel(u)) + "</td>" +
          '<td class="num col-secondary">' + esc(u.joined || "—") + "</td>" +
          '<td class="actions">' + (me.role === "Giám đốc" ? '<button type="button" class="icon-btn" data-dd-trigger data-action="account-menu" data-id="' + u.id + '" aria-label="Thao tác tài khoản" aria-expanded="false">' + icon("more") + "</button>" : "") + "</td></tr>";
      }).join("");
      var mRows = accounts.map(function (u) {
        var pending = u.status === "Chờ chấp nhận";
        var name = pending ? u.email : u.name;
        return '<div class="m-row"><div class="m-row__top">' + avatar({ name: name }) + '<div class="m-row__meta"><div class="m-row__name">' + esc(name) + '</div><div class="m-row__sub">' + esc(pending ? "Chờ chấp nhận" : u.email) + "</div></div>" +
          (me.role === "Giám đốc" ? '<button type="button" class="icon-btn" data-dd-trigger data-action="account-menu" data-id="' + u.id + '" aria-label="Thao tác" aria-expanded="false">' + icon("more") + "</button>" : "") + "</div>" +
          '<div class="m-row__bottom"><span class="text-xs muted">' + esc(u.role) + " · " + esc(accountScopeLabel(u)) + "</span>" +
          (pending ? badge("Chờ chấp nhận", "warning") : '<span class="text-xs muted num">' + esc(u.joined || "—") + "</span>") + "</div></div>";
      }).join("");
      body = '<div class="stack">' + statusTabs +
        '<div class="toolbar"><div class="toolbar__grow">' +
        '<div class="search-wrap"><input type="search" class="input" id="acc-search" placeholder="Tìm tên hoặc email" value="' + esc(state.accQuery) + '" aria-label="Tìm tài khoản">' +
        (state.accQuery ? '<button type="button" class="search-wrap__clear" data-action="clear-acc-search" aria-label="Xoá tìm kiếm">' + icon("x") + "</button>" : "") + "</div></div></div>" +
        '<section class="card card--flush">' + (accounts.length ?
          '<div class="table-view"><div class="table-scroll"><table class="data-table"><thead><tr><th>Thành viên</th><th>Vai trò</th><th class="col-secondary">Công ty phụ trách</th><th class="col-secondary">Ngày tham gia</th><th class="actions"><span class="sr-only">Thao tác</span></th></tr></thead><tbody>' + rows + "</tbody></table></div></div>" +
          '<div class="mobile-list">' + mRows + "</div>" : '<p class="empty-line">Không có tài khoản nào ở mục này</p>') + "</section></div>";
    } else if (state.settingsTab === "Ma trận quyền") {
      var perms = [
        ["Xem danh sách nhân viên", true, true, false, false],
        ["Thêm và sửa hồ sơ", true, true, false, false],
        ["Quản lý hợp đồng", true, true, false, false],
        ["Duyệt nghỉ phép", true, true, true, false],
        ["Xem và xuất bảng lương", true, true, false, false],
        ["Chốt lương & sửa phiếu lương", true, false, false, false],
        ["Lập chứng từ thu / chi", true, true, true, true],
        ["Tự duyệt chi trong hạn mức của mình", true, true, true, false],
        ["Duyệt chi vượt hạn mức cấp dưới", true, true, false, false],
        ["Khoá sổ thu chi theo tháng", true, false, false, false],
        ["Xem công nợ & báo cáo tháng", true, true, true, true],
        ["Quản lý đối tác & công nợ", true, true, false, true],
        ["Quản lý tài khoản & phân quyền", true, false, false, false]
      ];
      body = '<section class="card"><div class="card__header"><h2 class="card__title">Quyền theo vai trò</h2></div>' +
        '<div class="table-scroll"><table class="matrix"><thead><tr><th>Chức năng</th><th>Giám đốc</th><th>HR</th><th>Trưởng phòng</th><th>Kế toán</th></tr></thead><tbody>' +
        perms.map(function (r) {
          return '<tr><td>' + esc(r[0]) + "</td>" + [1, 2, 3, 4].map(function (i) {
            return '<td class="' + (r[i] ? "yes" : "no") + '">' + (r[i] ? "✓" : "—") + "</td>";
          }).join("") + "</tr>";
        }).join("") + "</tbody></table></div>" +
        '<p class="card__subtitle" style="margin-top:14px">Trưởng phòng chỉ xem và duyệt nghỉ phép của nhân viên trong phòng mình phụ trách. Chi vượt hạn mức Trưởng phòng chuyển HR duyệt; vượt hạn mức HR chuyển Giám đốc duyệt. Kế toán lập phiếu thu/chi, quản lý công nợ – đối tác và lập báo cáo; mọi phiếu chi do Kế toán lập đều phải chờ HR (trong hạn mức HR) hoặc Giám đốc duyệt.</p></section>';
    } else {
      var c = company(state.settingCompany) || allowedCompanies()[0];
      if (!c) {
        body = '<section class="card"><p class="empty-line">Chưa có công ty nào để thiết lập.</p></section>';
      } else {
      var companyTabs = '<div class="chip-row" style="margin-bottom:16px">' + allowedCompanies().map(function (x) {
        return '<button type="button" class="chip" aria-pressed="' + (x.id === c.id) + '" data-action="setting-company" data-value="' + x.id + '"><span class="chip__label">' + esc(x.short) + "</span></button>";
      }).join("") + "</div>";
      function settingRow(title, desc, control) {
        return '<div class="settings-row"><div><div class="settings-row__label">' + esc(title) + '</div><div class="settings-row__desc">' + esc(desc) + "</div></div>" +
          '<div class="settings-row__control">' + control + "</div></div>";
      }
      function toggle(key, title, desc, checked) {
        return settingRow(title, desc, '<button type="button" class="switch" role="switch" aria-checked="' + checked + '" aria-label="' + esc(title) + '" data-action="toggle-setting" data-company="' + c.id + '" data-key="' + key + '"><span class="switch__track"><span class="switch__knob"></span></span></button>');
      }
      body = '<div class="stack">' + companyTabs +
        '<section class="settings-group"><div class="settings-group__head"><div class="settings-group__title">' + esc(c.name) + '</div><div class="settings-group__desc">Áp dụng riêng cho công ty này</div></div>' +
        settingRow("Ngày chốt lương", "Ngày tính và chốt bảng lương hằng tháng",
          '<div class="select-wrap"><select class="select" data-setting="payDay" data-company="' + c.id + '" aria-label="Ngày chốt lương">' +
          ["25", "28", "Cuối tháng"].map(function (v) { return '<option value="' + v + '"' + (c.payDay === v ? " selected" : "") + ">" + v + "</option>"; }).join("") + "</select></div>") +
        settingRow("Số ngày phép năm", "Số ngày phép mỗi nhân viên được hưởng",
          '<input type="number" class="input" min="0" max="60" value="' + num(c.leaveDays) + '" data-setting="leaveDays" data-company="' + c.id + '" aria-label="Số ngày phép năm">') +
        settingRow("Giờ làm việc", "Khung giờ vào ra dùng để đối chiếu chấm công",
          '<input type="text" class="input" value="' + esc(c.workHours) + '" data-setting="workHours" data-company="' + c.id + '" aria-label="Giờ làm việc">') +
        settingRow("Nhắc hợp đồng trước", "Hiện cảnh báo trước ngày hợp đồng hết hạn",
          '<div class="select-wrap"><select class="select" data-setting="contractAlert" data-company="' + c.id + '" aria-label="Nhắc hợp đồng trước">' +
          ["15", "30", "60"].map(function (v) { return '<option value="' + v + '"' + (c.contractAlert === v ? " selected" : "") + ">và " + v + " ngày</option>"; }).join("") + "</select></div>") +
        toggle("alertOverdue", "Nhắc đơn nghỉ phép quá hạn", "Đánh dấu đơn chờ duyệt quá 3 ngày", c.alertOverdue) +
        toggle("exportPayslip", "Cho xuất phiếu lương", "Người quản lý công ty có thể tải phiếu lương", c.exportPayslip) +
        (function () {
          var fs = finSetting(c.id);
          var ro = me.role !== "Giám đốc";
          return settingRow("Hạn mức tự duyệt của Trưởng phòng", "Phiếu chi Trưởng phòng lập vượt mức này chuyển HR duyệt",
            ro ? '<span class="text-sm num">' + money(fs.limitManager) + "</span>" :
              '<input type="number" class="input num" min="0" step="100000" value="' + fs.limitManager + '" data-fin-setting="limitManager" data-company="' + c.id + '" aria-label="Hạn mức tự duyệt của Trưởng phòng">') +
            settingRow("Hạn mức tự duyệt của HR", "Phiếu chi lớn hơn hạn mức này chuyển lên Giám đốc",
              ro ? '<span class="text-sm num">' + money(fs.limitHr) + "</span>" :
                '<input type="number" class="input num" min="0" step="100000" value="' + fs.limitHr + '" data-fin-setting="limitHr" data-company="' + c.id + '" aria-label="Hạn mức tự duyệt của HR">') +
            settingRow("Email kế toán nhận báo cáo", "Địa chỉ nhận báo cáo tháng khi bấm Gửi kế toán",
              '<input type="email" class="input" value="' + esc(c.reportEmail || "") + '" placeholder="ketoan@congty.vn" data-setting="reportEmail" data-company="' + c.id + '" aria-label="Email kế toán nhận báo cáo">') +
            settingRow("Khoá sổ thu chi", "Tháng đã khoá không thêm/sửa/xoá chứng từ",
              '<span class="text-sm">' + (fs.closedMonth ? "Đã khoá đến tháng " + esc(fs.closedMonth) : "Chưa khoá") + "</span>");
        })() +
        "</section></div>";
      }
    }
    return renderShell('<div class="stack">' + tabHtml + body + "</div>",
      me.role === "Giám đốc" ? '<button type="button" class="btn btn--primary" data-action="add-account">' + icon("plus") + "Thêm tài khoản</button>" : "");
  }

  function render() {
    var html = "";
    if (state.route === "tong-quan") html = viewDashboard();
    else if (state.route === "cong-ty") html = viewCompanies();
    else if (state.route === "nhan-vien") html = viewEmployees();
    else if (state.route === "nhan-vien-detail") html = viewProfile();
    else if (state.route === "cham-cong") html = viewAttendance();
    else if (state.route === "bang-luong") html = viewPayroll();
    else if (state.route === "thu-chi") html = viewFinance();
    else if (state.route === "cong-no") html = viewDebts();
    else if (state.route === "bao-cao") html = viewReport();
    else html = viewSettings();
    document.getElementById("app").innerHTML = html;
    bindIndeterminate();
    syncSidebar();
  }
  function bindIndeterminate() {
    document.querySelectorAll('[data-indeterminate="true"]').forEach(function (cb) { cb.indeterminate = true; });
  }
  function syncSidebar() {
    var sb = document.getElementById("sidebar");
    var ov = document.getElementById("sidebar-overlay");
    if (!sb || !ov) return;
    var isOpen = sb.getAttribute("data-state") === "open";
    if (window.innerWidth < 1024 && isOpen) {
      // giữ trạng thái mở
    } else if (window.innerWidth >= 1024) {
      sb.setAttribute("data-state", "closed");
      ov.setAttribute("data-state", "closed");
    }
  }
  function openSidebar() {
    document.getElementById("sidebar").setAttribute("data-state", "open");
    document.getElementById("sidebar-overlay").setAttribute("data-state", "open");
  }
  function closeSidebar() {
    var sb = document.getElementById("sidebar"), ov = document.getElementById("sidebar-overlay");
    if (sb) sb.setAttribute("data-state", "closed");
    if (ov) ov.setAttribute("data-state", "closed");
  }
  window.addEventListener("resize", syncSidebar);

  /* ===== Biểu mẫu ===== */
  function formFooter(cancel, submit) {
    return '<button type="button" class="btn btn--outline" data-modal-action="close">' + esc(cancel) + '</button>' +
      '<button type="button" class="btn btn--primary" data-modal-action="submit">' + esc(submit) + "</button>";
  }
  function deptOptions(companyId, selected) {
    return '<option value="">Chọn phòng ban</option>' + data.departments.filter(function (d) { return d.companyId === companyId; }).map(function (d) {
      var prefix = d.parentId ? "↳ " : "";
      return '<option value="' + d.id + '"' + (selected === d.id ? " selected" : "") + ">" + esc(prefix + d.name) + "</option>";
    }).join("");
  }
  function companyOptions(selected, includeAll) {
    return (includeAll ? '<option value="all"' + (selected === "all" || selected === "" ? " selected" : "") + ">Tất cả công ty</option>" : "") +
      allowedCompanies().map(function (c) { return '<option value="' + c.id + '"' + (selected === c.id ? " selected" : "") + ">" + esc(c.name) + "</option>"; }).join("");
  }
  function newId() { return DB.uuid(); }
  function readForm(form) {
    var obj = {};
    new FormData(form).forEach(function (v, k) { obj[k] = String(v).trim(); });
    form.querySelectorAll(".cselect").forEach(function (box) {
      obj[box.getAttribute("data-name")] = box.getAttribute("data-value") || "";
    });
    return obj;
  }
  function formError(msg) {
    var box = document.getElementById("modal-error");
    if (box) { box.textContent = msg; box.hidden = false; }
  }

  function employeeModal(e) {
    if (!allowedCompanies().length) { toast("Hãy thêm công ty trước khi thêm nhân viên"); return; }
    var isEdit = !!e;
    var cid = isEdit ? e.companyId : (state.scope !== "all" ? state.scope : allowedCompanies()[0].id);
    var html = modalFrame(isEdit ? "Sửa thông tin nhân viên" : "Thêm nhân viên", isEdit ? "Cập nhật hồ sơ và thông tin liên hệ." : "Tạo hồ sơ mới cho nhân viên trong nhóm.",
      '<form id="employee-form" novalidate>' +
      '<div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="form-grid">' +
      '<div class="field field--full"><label for="f-name">Họ tên *</label><input class="input" id="f-name" name="name" value="' + esc(e ? e.name : "") + '" required></div>' +
      '<div class="field"><label for="f-company">Công ty *</label><div class="select-wrap"><select class="select" id="f-company" name="companyId" data-cs-change="dept">' + companyOptions(cid) + "</select></div></div>" +
      '<div class="field"><label for="f-dept">Phòng ban *</label><div class="select-wrap"><select class="select" id="f-dept" name="deptId">' + deptOptions(cid, e ? e.deptId : "") + "</select></div></div>" +
      '<div class="field field--full"><label for="f-position">Chức vụ *</label><input class="input" id="f-position" name="position" value="' + esc(e ? e.position : "") + '" placeholder="Ví dụ: Chuyên viên kinh doanh" required></div>' +
      '<div class="field"><label for="f-email">Email</label><input class="input" id="f-email" name="email" type="email" value="' + esc(e ? e.email : "") + '"></div>' +
      '<div class="field"><label for="f-phone">Điện thoại</label><input class="input num" id="f-phone" name="phone" value="' + esc(e ? e.phone : "") + '"></div>' +
      '<div class="field"><label for="f-start">Ngày vào làm</label><input class="input num" id="f-start" name="start" placeholder="DD/MM/YYYY" value="' + esc(e ? e.start : TODAY) + '"></div>' +
      '<div class="field"><label for="f-salary">Lương cơ bản (đ)</label><input class="input num" id="f-salary" name="salary" inputmode="numeric" value="' + (e ? e.salary : 0) + '"></div>' +
      '<div class="field"><label for="f-status">Trạng thái</label><div class="select-wrap"><select class="select" id="f-status" name="status">' +
      ["Đang làm", "Thử việc", "Nghỉ thai sản", "Đã nghỉ"].map(function (s) { return '<option value="' + s + '"' + (e && e.status === s ? " selected" : "") + ">" + s + "</option>"; }).join("") +
      "</select></div></div>" +
      '<div class="field"><label for="f-balance">Phép năm còn lại (ngày)</label><input class="input num" id="f-balance" name="leaveBalance" inputmode="numeric" value="' + (e ? e.leaveBalance : 12) + '"></div>' +
      "</div></form>", formFooter("Huỷ", isEdit ? "Lưu thay đổi" : "Thêm nhân viên"));
    openModal(html);
    modalWrap.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      if (!f.name || !f.companyId || !f.deptId || !f.position) return formError("Vui lòng điền đủ họ tên, công ty, phòng ban và chức vụ.");
      if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return formError("Địa chỉ email chưa đúng định dạng.");
      var salary = Number(String(f.salary).replace(/[^\d]/g, "")) || 0;
      if (isEdit) {
        e.name = f.name; e.companyId = f.companyId; e.deptId = f.deptId; e.position = f.position;
        e.email = f.email || e.email; e.phone = f.phone || "—"; e.start = f.start || e.start;
        e.salary = salary; e.status = f.status; e.leaveBalance = Number(f.leaveBalance) || 0;
        e.history = e.history || [];
        e.history.unshift({ date: TODAY, text: "Cập nhật thông tin nhân sự" });
        logActivity("đã cập nhật hồ sơ của", e.name, e.id, e.companyId);
        toast("Đã lưu thông tin " + e.name);
        save(); closeModal(); render();
      } else {
        var co = company(f.companyId);
        var prefix = co ? (co.code || "NV") : "NV";
        var seq = data.employees.length + 1;
        var code = prefix + "-" + String(seq).padStart(4, "0");
        while (data.employees.some(function (x) { return x.code === code; })) { seq++; code = prefix + "-" + String(seq).padStart(4, "0"); }
        var ne = {
          id: newId(), code: code, name: f.name, companyId: f.companyId, deptId: f.deptId, position: f.position,
          status: f.status, salary: salary, dob: "—", start: f.start || TODAY,
          email: f.email || "", phone: f.phone || "—", manager: "—", leaveBalance: Number(f.leaveBalance) || 0,
          avatar: null, contracts: [], docs: [], history: [{ date: TODAY, text: "Tạo hồ sơ nhân viên" }]
        };
        data.employees.unshift(ne);
        if (me.role === "Giám đốc") {
          data.payroll.push({ id: newId(), empId: ne.id, companyId: ne.companyId, month: MONTH, base: salary, allowance: 0, overtime: 0, deduction: 0, net: salary, status: "Chờ duyệt" });
        }
        logActivity("đã thêm nhân viên", ne.name, ne.id, ne.companyId);
        save(); closeModal(); toast("Đã thêm " + ne.name); navigate("nhan-vien-detail", ne.id);
      }
    });
  }

  function leaveModal() {
    var active = data.employees.filter(function (e) { return e.status !== "Đã nghỉ"; });
    if (!active.length) { toast("Chưa có nhân viên để tạo yêu cầu nghỉ"); return; }
    var options = active.map(function (e) {
      return '<option value="' + e.id + '">' + esc(e.name + " · " + companyShort(e.companyId)) + "</option>";
    }).join("");
    var html = modalFrame("Tạo yêu cầu nghỉ phép", "Đơn mới sẽ đưa vào danh sách chờ duyệt.",
      '<form id="leave-form" novalidate><div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="form-grid">' +
      '<div class="field field--full"><label for="l-emp">Nhân viên *</label><div class="select-wrap"><select class="select" id="l-emp" name="empId">' + options + "</select></div></div>" +
      '<div class="field"><label for="l-type">Loại nghỉ *</label><div class="select-wrap"><select class="select" id="l-type" name="type">' +
      ["Nghỉ phép năm", "Nghỉ ốm", "Nghỉ không lương", "Nghỉ thai sản"].map(function (t) { return "<option>" + t + "</option>"; }).join("") + "</select></div></div>" +
      '<div class="field"><label for="l-days">Số ngày *</label><input class="input num" id="l-days" name="days" type="number" min="1" max="60" value="1"></div>' +
      '<div class="field"><label for="l-from">Từ ngày</label><input class="input num" id="l-from" name="from" value="' + TODAY + '"></div>' +
      '<div class="field"><label for="l-to">Đến ngày</label><input class="input num" id="l-to" name="to" value="' + TODAY + '"></div>' +
      '<div class="field field--full"><label for="l-reason">Lý do</label><textarea class="textarea" id="l-reason" name="reason"></textarea></div>' +
      "</div></form>", formFooter("Huỷ", "Gửi yêu cầu"));
    openModal(html);
    modalWrap.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      var days = Number(f.days);
      if (!f.empId || !days || days < 1) return formError("Vui lòng chọn nhân viên và số ngày nghỉ.");
      if (!options) return toast("Chưa có nhân viên để tạo yêu cầu nghỉ");
      data.leaves.unshift({ id: newId(), empId: f.empId, companyId: emp(f.empId).companyId,
        type: f.type, from: f.from || TODAY, to: f.to || f.from || TODAY, days: days,
        reason: f.reason, submitted: TODAY, status: "Chờ duyệt" });
      logActivity("đã tạo đơn nghỉ phép cho", emp(f.empId).name, f.empId, emp(f.empId).companyId);
      save(); closeModal(); toast("Đã tạo yêu cầu nghỉ phép"); render();
    });
  }

  function contractModal(e) {
    var yr = new Date().getFullYear();
    var html = modalFrame("Gia hạn hợp đồng", e.name + " · " + esc(e.code),
      '<form id="contract-form" novalidate><div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="form-grid">' +
      '<div class="field"><label for="c-type">Loại hợp đồng</label><div class="select-wrap"><select class="select" id="c-type" name="type">' +
      ["1 năm", "2 năm", "Không xác định thời hạn"].map(function (t) { return "<option>" + t + "</option>"; }).join("") + "</select></div></div>" +
      '<div class="field"><label for="c-number">Số hợp đồng *</label><input class="input" id="c-number" name="number" value="HD-' + esc(e.code) + "-" + (yr + 1) + '"></div>' +
      '<div class="field"><label for="c-start">Từ ngày</label><input class="input num" id="c-start" name="start" value="01/01/' + (yr + 1) + '"></div>' +
      '<div class="field"><label for="c-end">Đến ngày</label><input class="input num" id="c-end" name="end" value="31/12/' + (yr + 1) + '"></div>' +
      "</div></form>", formFooter("Huỷ", "Lưu hợp đồng"));
    openModal(html);
    modalWrap.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      if (!f.number) return formError("Vui lòng nhập số hợp đồng.");
      e.contracts = e.contracts || []; e.history = e.history || [];
      e.contracts.unshift({ id: newId(), type: f.type, number: f.number, start: f.start, end: f.type === "Không xác định thời hạn" ? "—" : f.end, status: "Còn hiệu lực" });
      e.history.unshift({ date: TODAY, text: "Gia hạn hợp đồng " + f.number });
      logActivity("đã lưu hợp đồng cho", e.name, e.id, e.companyId);
      save(); closeModal(); toast("Đã lưu hợp đồng mới"); render();
    });
  }

  function docModal(e) {
    var isNative = !!(window.Native && window.Native.isNative());
    var nativeFile = null;
    var html = modalFrame("Tải lên tài liệu", "Đính kèm hồ sơ cho " + e.name,
      '<form id="doc-form" novalidate><div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="field"><label for="d-file">Chọn tệp *</label><input class="input" id="d-file" name="file" type="file"' + (isNative ? ' style="display:none"' : "") + '></div>' +
      (isNative ? '<div class="doc-capture"><button type="button" class="btn btn--outline" id="d-camera">' + icon("file") + ' Chụp ảnh</button>' +
        '<button type="button" class="btn btn--outline" id="d-gallery">' + icon("upload") + ' Chọn ảnh</button></div>' +
        '<p class="field__hint" id="d-file-name">Chưa chọn ảnh nào.</p>' : "") +
      '<p class="field__hint">Tệp được lưu riêng trên máy chủ của nhóm, chỉ Giám đốc và HR thấy được.</p></form>',
      formFooter("Huỷ", "Tải lên"));
    openModal(html);
    if (isNative) {
      function pick(source) {
        window.Native.cameraFile(source).then(function (file) {
          if (!file) return;
          nativeFile = file;
          modalWrap.querySelector("#d-file-name").textContent = "Đã chọn: " + file.name;
        }).catch(function (err) { formError(errText(err)); });
      }
      modalWrap.querySelector("#d-camera").addEventListener("click", function () { pick("camera"); });
      modalWrap.querySelector("#d-gallery").addEventListener("click", function () { pick("gallery"); });
    }
    modalWrap.querySelector("form").addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var file = nativeFile || modalWrap.querySelector("#d-file").files[0];
      if (!file) return formError("Vui lòng chọn tệp cần tải lên.");
      if (file.size > 10 * 1024 * 1024) return formError("Tệp tối đa 10 MB.");
      try {
        var doc = await DB.uploadDoc(file, e.id);
        e.docs = e.docs || []; e.history = e.history || [];
        e.docs.unshift(doc);
        e.history.unshift({ date: TODAY, text: "Đính kèm tài liệu " + doc.name });
        logActivity("đã tải lên tài liệu cho", e.name, e.id, e.companyId);
        save(); closeModal(); toast("Đã tải lên " + doc.name); render();
      } catch (err) { formError(errText(err)); }
    });
  }

  function allDeptOptions(selected) {
    var opts = ['<option value="">Không giới hạn phòng</option>'];
    allowedCompanies().forEach(function (c) {
      data.departments.filter(function (d) { return d.companyId === c.id; }).forEach(function (d) {
        opts.push('<option value="' + d.id + '"' + (selected === d.id ? " selected" : "") + ">" + esc(c.short + " · " + (d.parentId ? "↳ " : "") + d.name) + "</option>");
      });
    });
    return opts.join("");
  }

  function accountModal(u) {
    var isEdit = !!u;
    var curCompany = u && u.companyIds && u.companyIds.length === 1 ? u.companyIds[0] : "";
    var curDept = u && u.departmentIds && u.departmentIds.length ? u.departmentIds[0] : "";
    var html = modalFrame(isEdit ? "Cập nhật tài khoản" : "Thêm tài khoản",
      isEdit ? "Điều chỉnh vai trò và phạm vi truy cập." : "Tạo lời mời; người dùng đăng ký bằng đúng email này sẽ tự được gắn vào nhóm.",
      '<form id="account-form" novalidate><div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="form-grid">' +
      '<div class="field field--full"><label for="a-email">Email *</label><input class="input" id="a-email" name="email" type="email" value="' + esc(u ? u.email : "") + '"' + (isEdit ? " disabled" : "") + '></div>' +
      '<div class="field"><label for="a-name">Họ tên</label><input class="input" id="a-name" name="name" value="' + esc(u ? u.name : "") + '"></div>' +
      '<div class="field"><label for="a-role">Vai trò</label><div class="select-wrap"><select class="select" id="a-role" name="role">' +
      ["Giám đốc", "HR", "Trưởng phòng", "Kế toán"].map(function (r) { return '<option value="' + r + '"' + (u && u.role === r ? " selected" : "") + ">" + r + "</option>"; }).join("") + "</select></div></div>" +
      '<div class="field field--full"><label for="a-company">Công ty phụ trách</label><div class="select-wrap"><select class="select" id="a-company" name="companyId">' + companyOptions(curCompany || "all", true) + "</select></div></div>" +
      '<div class="field field--full"><label for="a-dept">Phòng ban phụ trách (cho Trưởng phòng)</label><div class="select-wrap"><select class="select" id="a-dept" name="deptId">' + allDeptOptions(curDept) + "</select></div></div>" +
      "</div></form>", formFooter("Huỷ", isEdit ? "Lưu thay đổi" : "Gửi lời mời"));
    openModal(html);
    modalWrap.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      if (!f.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return formError("Vui lòng nhập email hợp lệ.");
      var email = isEdit ? u.email : f.email;
      if (!isEdit && data.accounts.some(function (x) { return x.email.toLowerCase() === email.toLowerCase(); })) return formError("Email này đã có trong danh sách tài khoản.");
      var companyIds = f.companyId === "all" ? [] : [f.companyId];
      var departmentIds = f.deptId ? [f.deptId] : [];
      if (isEdit) {
        u.name = f.name || u.email; u.role = f.role; u.companyIds = companyIds; u.departmentIds = departmentIds;
        toast("Đã cập nhật quyền của " + u.name);
      } else {
        data.accounts.push({ id: newId(), authId: null, name: f.name || f.email, email: email,
          role: f.role, companyIds: companyIds, departmentIds: departmentIds,
          status: "Chờ chấp nhận", joined: "—", locked: false });
        toast("Đã tạo lời mời cho " + email + ". Người này đăng ký bằng email đó sẽ tự vào nhóm.");
      }
      logActivity(isEdit ? "đã cập nhật quyền của" : "đã mời tài khoản", f.name || email, "", null);
      save(); closeModal(); render();
    });
  }

  function companyModal() {
    var html = modalFrame("Thêm công ty", "Tạo đơn vị thành viên mới trong nhóm.",
      '<form id="company-form" novalidate><div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="form-grid">' +
      '<div class="field field--full"><label for="co-name">Tên công ty *</label><input class="input" id="co-name" name="name"></div>' +
      '<div class="field"><label for="co-short">Tên rút gọn *</label><input class="input" id="co-short" name="short"></div>' +
      '<div class="field"><label for="co-code">Mã công ty *</label><input class="input" id="co-code" name="code" placeholder="MPXD"></div>' +
      '<div class="field field--full"><label for="co-manager">Người phụ trách</label><input class="input" id="co-manager" name="manager"></div>' +
      "</div></form>", formFooter("Huỷ", "Thêm công ty"));
    openModal(html);
    modalWrap.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      if (!f.name || !f.short || !f.code) return formError("Vui lòng điền đủ tên, tên rút gọn và mã công ty.");
      var cid = newId();
      data.companies.push({ id: cid, name: f.name, short: f.short, code: f.code.toUpperCase(), manager: f.manager || "—", status: "Đang hoạt động", payDay: "28", leaveDays: 12, workHours: "08:00 – 17:00", contractAlert: "30", alertOverdue: true, exportPayslip: true });
      data.departments.push({ id: newId(), companyId: cid, parentId: null, name: "Ban Giám đốc", manager: f.manager || "—" });
      logActivity("đã thêm công ty", f.short, cid, cid);
      save(); closeModal(); toast("Đã thêm " + f.short); render();
    });
  }

  function deptModal(companyId) {
    var co = company(companyId);
    if (!co) return;
    var depts = data.departments.filter(function (d) { return d.companyId === companyId; });
    var html = modalFrame("Thêm phòng ban", co.name,
      '<form id="dept-form" novalidate><div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="form-grid">' +
      '<div class="field field--full"><label for="d-name">Tên phòng ban *</label><input class="input" id="d-name" name="name" placeholder="Ví dụ: Phòng Kinh doanh"></div>' +
      '<div class="field field--full"><label for="d-parent">Trực thuộc</label><div class="select-wrap"><select class="select" id="d-parent" name="parentId">' +
      '<option value="">Trực thuộc công ty</option>' +
      depts.map(function (d) { return '<option value="' + d.id + '">' + esc(d.name) + "</option>"; }).join("") +
      "</select></div></div>" +
      '<div class="field field--full"><label for="d-manager">Người phụ trách</label><input class="input" id="d-manager" name="manager"></div>' +
      "</div></form>", formFooter("Huỷ", "Thêm phòng ban"));
    openModal(html);
    modalWrap.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      if (!f.name) return formError("Vui lòng nhập tên phòng ban.");
      data.departments.push({ id: DB.uuid(), companyId: companyId, parentId: f.parentId || null, name: f.name.trim(), manager: f.manager || "" });
      logActivity("đã thêm phòng ban", f.name.trim(), null, companyId);
      save(); closeModal(); toast("Đã thêm phòng ban " + f.name.trim()); render();
    });
  }

  function payrollModal(p) {
    if (!p || me.role !== "Giám đốc") return;
    var e = emp(p.empId);
    var html = modalFrame("Sửa phiếu lương · " + p.month, e ? e.name + " · " + e.code : p.empId,
      '<form id="payroll-form" novalidate><div id="modal-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      '<div class="form-grid">' +
      '<div class="field"><label for="p-base">Lương cơ bản (đ) *</label><input class="input num" id="p-base" name="base" inputmode="numeric" value="' + (Number(p.base) || 0) + '"></div>' +
      '<div class="field"><label for="p-allow">Phụ cấp (đ)</label><input class="input num" id="p-allow" name="allowance" inputmode="numeric" value="' + (Number(p.allowance) || 0) + '"></div>' +
      '<div class="field"><label for="p-ot">Tăng ca (đ)</label><input class="input num" id="p-overtime" name="overtime" inputmode="numeric" value="' + (Number(p.overtime) || 0) + '"></div>' +
      '<div class="field"><label for="p-ded">Khấu trừ (đ)</label><input class="input num" id="p-ded" name="deduction" inputmode="numeric" value="' + (Number(p.deduction) || 0) + '"></div>' +
      '<div class="field field--full"><div class="settings-row" style="padding:10px 12px;border:1px solid var(--border);border-radius:8px"><div class="settings-row__label">Thực lãnh sau khi lưu</div><div class="settings-row__control"><strong class="num" id="p-net" style="font-size:18px">' + money(p.net) + "</strong></div></div></div>" +
      "</div></form>", formFooter("Huỷ", "Lưu phiếu lương"));
    openModal(html);
    function preview() {
      var b = Number(document.getElementById("p-base").value.replace(/[^\d]/g, "")) || 0;
      var a = Number(document.getElementById("p-allow").value.replace(/[^\d]/g, "")) || 0;
      var o = Number(document.getElementById("p-overtime").value.replace(/[^\d]/g, "")) || 0;
      var dd = Number(document.getElementById("p-ded").value.replace(/[^\d]/g, "")) || 0;
      document.getElementById("p-net").textContent = money(b + a + o - dd);
    }
    modalWrap.querySelector("form").addEventListener("input", preview);
    modalWrap.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      function val(s) { return Number(String(s || "").replace(/[^\d]/g, "")) || 0; }
      var b = val(f.base), a = val(f.allowance), o = val(f.overtime), dd = val(f.deduction);
      if (!b) return formError("Lương cơ bản phải lớn hơn 0.");
      if (b + a + o - dd < 0) return formError("Khấu trừ không được lớn hơn tổng lương và phụ cấp.");
      p.base = b; p.allowance = a; p.overtime = o; p.deduction = dd; p.net = b + a + o - dd;
      logActivity("đã sửa phiếu lương của", e ? e.name : "", p.empId, e ? e.companyId : null);
      save(); closeModal(); toast("Đã lưu phiếu lương · thực lãnh " + money(p.net)); render();
    });
  }

  function payslipModal(p) {
    var e = emp(p.empId);
    var html = modalFrame("Phiếu lương · " + p.month, e.name + " · " + e.code + " · " + companyShort(e.companyId),
      '<dl class="dl">' + row("Lương cơ bản", money(p.base)) + row("Phụ cấp", money(p.allowance)) +
      row("Tăng ca", money(p.overtime)) + row("Khấu trừ", money(p.deduction)) +
      row("Thực lãnh", '<span style="font-size:20px;font-weight:600" class="num">' + money(p.net) + "</span>") +
      row("Trạng thái", badge(p.status, statusTone(p.status))) + "</dl>",
      (me.role === "Giám đốc" ? '<button type="button" class="btn btn--outline" data-action="edit-payslip" data-id="' + p.id + '">Sửa phiếu</button>' : "") +
      '<button type="button" class="btn btn--primary" data-modal-action="close">Đóng</button>');
    openModal(html);
  }

  /* ===== Sự kiện trên #app ===== */
  var appEl = document.getElementById("app");
  appEl.addEventListener("click", function (e) {
    var go = e.target.closest("[data-go]");
    if (go) {
      var g = go.getAttribute("data-go");
      if (g.indexOf("emp:") === 0) { state.profileTab = "Thông tin"; navigate("nhan-vien-detail", g.slice(4)); }
      else if (g.indexOf("scope:") === 0) { state.scope = g.slice(6); navigate("tong-quan"); }
      else if (g.indexOf("goto:") === 0) navigate(g.slice(5));
      else if (g.indexOf("leave:") === 0) { state.attTab = "Đơn nghỉ phép"; navigate("cham-cong"); }
      return;
    }
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    if (btn.tagName === "INPUT" || btn.tagName === "SELECT") return;
    var a = btn.getAttribute("data-action"), val = btn.getAttribute("data-value"), itemId = btn.getAttribute("data-id");

    if (a === "toggle-sidebar") { openSidebar(); return; }
    if (a === "back-employees") { navigate("nhan-vien"); return; }

    // Dropdown menu
    if (a === "scope-menu") {
      var scopeItems = [{ label: "Tất cả công ty", checked: state.scope === "all", action: function () { state.scope = "all"; state.empCompany = "all"; state.attScope = "all"; state.payScope = "all"; render(); } }]
        .concat(allowedCompanies().map(function (c) {
          return { label: c.short, sub: c.code, checked: state.scope === c.id, action: function () { state.scope = c.id; state.empCompany = c.id; state.attScope = c.id; state.payScope = c.id; render(); } };
        }));
      openDropdown(btn, scopeItems, { head: "Xem theo công ty" });
      return;
    }
    if (a === "profile-menu") {
      var pItems = [{ label: me.name || "Tài khoản", sub: me.email, icon: "users", action: function () {} }];
      if (can("view:settings")) pItems.push({ sep: true }, { label: "Cài đặt & phân quyền", icon: "settings", action: function () { navigate("cai-dat"); } });
      pItems.push({ sep: true }, { label: "Chính sách bảo mật", icon: "lock", action: openPrivacy });
      if (!DB.isDemo()) pItems.push({ label: "Xoá tài khoản của tôi", icon: "trash", danger: true, action: function () {
        confirmDialog("Xoá tài khoản của bạn?", "Toàn bộ dữ liệu liên quan đến tài khoản này sẽ bị xoá vĩnh viễn. Bạn sẽ đăng xuất ngay sau khi xoá.", "Xoá vĩnh viễn", async function () {
          try {
            await DB.deleteMyAccount();
            booted = false;
            me = { id: null, name: "", email: "", role: "Giám đốc", companyIds: [], departmentIds: [] };
            data = emptyData();
            renderAuth("login");
            toast("Đã xoá tài khoản của bạn");
          } catch (err) { toast(errText(err)); }
        });
      } });
      pItems.push({ sep: true }, { label: "Đăng xuất", icon: "logout", danger: true, action: async function () {
        try { await DB.signOut(); } catch (err) {}
        demoFlag(false);
        me = { id: null, name: "", email: "", role: "Giám đốc", companyIds: [], departmentIds: [] };
        data = emptyData();
        renderAuth("login");
      } });
      openDropdown(btn, pItems, { head: me.email });
      return;
    }
    if (a === "status-dropdown") {
      var sts = ["Tất cả", "Đang làm", "Thử việc", "Nghỉ thai sản", "Đã nghỉ"];
      openDropdown(btn, sts.map(function (s) {
        return { label: s, checked: state.empStatus === s, action: function () { state.empStatus = s; state.empPage = 1; render(); } };
      }), { head: "Trạng thái" });
      return;
    }
    if (a === "emp-menu") {
      var em = emp(itemId);
      var emItems = [{ label: "Xem hồ sơ", icon: "users", action: function () { state.profileTab = "Thông tin"; navigate("nhan-vien-detail", em.id); } }];
      if (can("edit:employees")) {
        emItems.push({ label: "Sửa thông tin", icon: "settings", action: function () { employeeModal(em); } });
        if (can("edit:contracts")) emItems.push({ label: "Gia hạn hợp đồng", icon: "file", action: function () { contractModal(em); } });
        emItems.push({ sep: true }, { label: em.status === "Đã nghỉ" ? "Cho đi làm lại" : "Đánh dấu đã nghỉ", icon: "logout", danger: em.status !== "Đã nghỉ", action: function () {
          em.status = em.status === "Đã nghỉ" ? "Đang làm" : "Đã nghỉ";
          em.history = em.history || [];
          em.history.unshift({ date: TODAY, text: em.status === "Đã nghỉ" ? "Ghi nhận nghỉ việc" : "Ghi nhận đi làm lại" });
          logActivity(em.status === "Đã nghỉ" ? "đã ghi nhận nghỉ việc của" : "đã ghi nhận đi làm lại của", em.name, em.id, em.companyId);
          save(); toast("Đã cập nhật trạng thái của " + em.name); render();
        } });
      }
      openDropdown(btn, emItems, { alignRight: true });
      return;
    }
    if (a === "company-menu") {
      var co = company(itemId);
      openDropdown(btn, [
        { label: "Xem nhân viên công ty", icon: "users", action: function () { state.scope = co.id; state.empCompany = co.id; navigate("nhan-vien"); } },
        { label: "Thiết lập công ty", icon: "settings", action: function () { state.settingCompany = co.id; state.settingsTab = "Thiết lập công ty"; navigate("cai-dat"); } },
        { sep: true },
        { label: "Xoá công ty", icon: "trash", danger: true, action: function () { confirmDialog("Xoá " + co.short + "?", "Công ty và " + data.departments.filter(function (d) { return d.companyId === co.id; }).length + " phòng ban, cùng toàn bộ nhân viên của công ty sẽ bị xoá vĩnh viễn.", "Xoá công ty", function () {
          var empIds = data.employees.filter(function (x) { return x.companyId === co.id; }).map(function (x) { return x.id; });
          data.companies = data.companies.filter(function (x) { return x.id !== co.id; });
          data.departments = data.departments.filter(function (d) { return d.companyId !== co.id; });
          data.employees = data.employees.filter(function (e) { return e.companyId !== co.id; });
          data.payroll = data.payroll.filter(function (p) { return empIds.indexOf(p.empId) < 0 && p.companyId !== co.id; });
          data.leaves = data.leaves.filter(function (l) { return empIds.indexOf(l.empId) < 0 && l.companyId !== co.id; });
          Object.keys(data.attendance).forEach(function (k) {
            if (empIds.indexOf(data.attendance[k].empId) >= 0 || data.attendance[k].companyId === co.id) delete data.attendance[k];
          });
          data.activity = data.activity.filter(function (a) { return a.companyId !== co.id; });
          data.vouchers = (data.vouchers || []).filter(function (v) { return v.companyId !== co.id; });
          data.financeSettings = (data.financeSettings || []).filter(function (f) { return f.companyId !== co.id; });
          data.partners = (data.partners || []).filter(function (p) { return p.companyId !== co.id; });
          data.debts = (data.debts || []).filter(function (d) { return d.companyId !== co.id; });
          if (state.scope === co.id) state.scope = "all";
          logActivity("đã xoá công ty", co.short, co.id, co.id);
          save(); toast("Đã xoá " + co.short); render();
        }); } }
      ], { alignRight: true });
      return;
    }
    if (a === "pay-menu") {
      var pay = data.payroll.find(function (p) { return p.id === itemId; });
      var payItems = [{ label: "Xem phiếu lương", icon: "file", action: function () { payslipModal(pay); } }];
      if (me.role === "Giám đốc") payItems.push({ label: "Sửa phiếu lương", icon: "settings", action: function () { payrollModal(pay); } });
      if (me.role === "Giám đốc") payItems.push({ label: pay.status === "Đã chốt" ? "Mở lại phiếu" : "Chốt phiếu này", icon: "check", action: function () {
        pay.status = pay.status === "Đã chốt" ? "Chờ duyệt" : "Đã chốt";
        logActivity(pay.status === "Đã chốt" ? "đã chốt phiếu lương của" : "đã mở lại phiếu lương của", emp(pay.empId) ? emp(pay.empId).name : "", pay.empId, emp(pay.empId) ? emp(pay.empId).companyId : null);
        save(); toast("Đã cập nhật phiếu lương"); render();
      } });
      openDropdown(btn, payItems, { alignRight: true });
      return;
    }
    if (a === "role-menu" || a === "account-menu") {
      var u = data.accounts.find(function (x) { return x.id === itemId; });
      var items = a === "role-menu" ? ["Giám đốc", "HR", "Trưởng phòng", "Kế toán"].map(function (r) {
        return { label: r, checked: u.role === r, action: function () { u.role = r; logActivity("đã đổi vai trò của", u.name, u.id, null); save(); toast("Đã đổi vai trò của " + u.name); render(); } };
      }) : [
        { label: "Sửa vai trò & phạm vi", icon: "settings", action: function () { accountModal(u); } },
        { sep: true },
        { label: "Xoá tài khoản", icon: "trash", danger: true, action: function () { confirmDialog("Xoá tài khoản?", u.email + " sẽ không còn truy cập được nữa.", "Xoá tài khoản", function () {
          data.accounts = data.accounts.filter(function (x) { return x.id !== u.id; });
          logActivity("đã xoá tài khoản", u.email, u.id, null);
          save(); toast("Đã xoá tài khoản"); render();
        }); } }
      ];
      openDropdown(btn, items, { alignRight: true, head: u.email });
      return;
    }
    if (a === "open-doc") {
      var path = btn.getAttribute("data-path");
      DB.docUrl(path).then(function (url) {
        if (window.Native && window.Native.isNative()) window.Native.openExternal(url);
        else window.open(url, "_blank");
      }).catch(function (err) { toast(errText(err)); });
      return;
    }

    // Hành động
    if (a === "add-employee") { if (can("edit:employees")) employeeModal(null); return; }
    if (a === "edit-employee") { if (can("edit:employees")) employeeModal(emp(itemId)); return; }
    if (a === "add-company") { if (me.role === "Giám đốc") companyModal(); return; }
    if (a === "add-dept") { if (can("edit:company-settings")) deptModal(itemId); return; }
    if (a === "add-leave") { if (can("create:leaves")) leaveModal(); return; }
    if (a === "add-account") { if (me.role === "Giám đốc") accountModal(); return; }
    if (a === "add-doc") { if (can("edit:employees")) docModal(emp(itemId)); return; }
    if (a === "renew-contract") { if (can("edit:contracts")) contractModal(emp(itemId)); return; }
    if (a === "view-payslip") { payslipModal(data.payroll.find(function (p) { return p.id === itemId; })); return; }
    if (a === "toggle-dept") { state.expandedDepts[itemId] = state.expandedDepts[itemId] === false; render(); return; }
    if (a === "copy") {
      if (navigator.clipboard) navigator.clipboard.writeText(btn.getAttribute("data-value")).catch(function () {});
      toast("Đã sao chép");
      return;
    }
    if (a === "approve-leave" || a === "reject-leave") {
      if (!can("approve:leaves")) return;
      var lv = data.leaves.find(function (l) { return l.id === itemId; });
      if (lv) {
        lv.status = a === "approve-leave" ? "Đã duyệt" : "Từ chối";
        var ee = emp(lv.empId);
        if (a === "approve-leave" && ee) {
          ee.history = ee.history || [];
          ee.history.unshift({ date: TODAY, text: "Đơn " + lv.type + " (" + lv.from + ") được duyệt" });
        }
        logActivity(a === "approve-leave" ? "đã duyệt đơn nghỉ của" : "đã từ chối đơn nghỉ của", ee ? ee.name : "", lv.empId, ee ? ee.companyId : null);
        save(); toast(a === "approve-leave" ? "Đã duyệt đơn nghỉ phép" : "Đã từ chối đơn nghỉ phép"); render();
      }
      return;
    }
    if (a === "emp-status") { state.empStatus = val; state.empPage = 1; render(); return; }
    if (a === "emp-company") { state.empCompany = val; state.empDept = "all"; state.empPage = 1; render(); return; }
    if (a === "emp-dept") { state.empDept = state.empDept === val ? "all" : val; state.empPage = 1; render(); return; }
    if (a === "clear-chips") { state.empCompany = "all"; state.empDept = "all"; state.empPage = 1; render(); return; }
    if (a === "clear-search") { state.empQuery = ""; state.empPage = 1; render(); document.getElementById("emp-search").focus(); return; }
    if (a === "clear-selected") { state.empSelected = []; render(); return; }
    if (a === "emp-page") { state.empPage = +val; render(); return; }
    if (a === "export-selected") {
      var sel = state.empSelected.map(emp).filter(Boolean);
      downloadCsv("nhan-vien-da-chon.csv", ["Mã", "Họ tên", "Công ty", "Phòng ban", "Chức vụ", "Trạng thái"],
        sel.map(function (x) { return [x.code, x.name, companyShort(x.companyId), dept(x.deptId) ? dept(x.deptId).name : "", x.position, x.status]; }));
      return;
    }
    if (a === "profile-tab") { state.profileTab = val; render(); return; }
    if (a === "att-tab") { state.attTab = val; render(); return; }
    if (a === "att-page") { state.attPage = +val; render(); return; }
    if (a === "pay-status") { state.payStatus = val; state.payPage = 1; render(); return; }
    if (a === "pay-page") { state.payPage = +val; render(); return; }
    if (a === "clear-pay-search") { state.payQuery = ""; state.payPage = 1; render(); document.getElementById("pay-search").focus(); return; }
    if (a === "settings-tab") { state.settingsTab = val; render(); return; }
    if (a === "acc-status") { state.accStatus = val; render(); return; }
    if (a === "clear-acc-search") { state.accQuery = ""; render(); document.getElementById("acc-search").focus(); return; }
    if (a === "setting-company") { state.settingCompany = val; render(); return; }
    if (a === "toggle-setting") {
      if (!can("edit:company-settings")) return;
      var sc = company(btn.getAttribute("data-company"));
      var key = btn.getAttribute("data-key");
      if (sc) { sc[key] = !sc[key]; save(); render(); toast("Đã lưu thiết lập"); }
      return;
    }
    if (a === "close-payroll") {
      if (me.role !== "Giám đốc") return;
      var need = data.payroll.filter(function (p) { return p.month === state.payMonth && inScope(emp(p.empId) ? emp(p.empId).companyId : null, state.payScope) && p.status === "Chờ duyệt"; });
      if (!need.length) { toast("Không có phiếu nào cần chốt"); return; }
      confirmDialog("Chốt " + num(need.length) + " phiếu lương?", "Bảng lương tháng " + state.payMonth + " sẽ chuyển sang trạng thái đã chốt.", "Chốt lương", function () {
        need.forEach(function (p) { p.status = "Đã chốt"; });
        logActivity("đã chốt bảng lương tháng " + state.payMonth, "", "", null);
        save(); render(); toast("Đã chốt " + num(need.length) + " phiếu lương");
      });
      return;
    }
    if (a === "export-att") {
      if (!can("export:att")) return;
      var ae = data.employees.filter(function (e) { return e.status !== "Đã nghỉ" && inScope(e.companyId, state.attScope); });
      downloadCsv("cham-cong-" + state.attMonth.replace("/", "-") + ".csv", ["Mã", "Họ tên", "Đi làm", "Đi muộn", "Vắng", "Nghỉ phép", "Tổng giờ"],
        ae.map(function (e) { var at = attOf(e.id, state.attMonth); return [e.code, e.name, at.present, at.late, at.absent, at.leave, at.totalHours.toFixed(1)]; }));
      return;
    }
    if (a === "export-payroll") {
      if (!can("export:payroll")) return;
      var pl = data.payroll.filter(function (p) { return p.month === state.payMonth && inScope(emp(p.empId) ? emp(p.empId).companyId : null, state.payScope); });
      downloadCsv("bang-luong-" + state.payMonth.replace("/", "-") + ".csv", ["Mã", "Họ tên", "Công ty", "Cơ bản", "Phụ cấp", "Tăng ca", "Khấu trừ", "Thực lãnh", "Trạng thái"],
        pl.map(function (p) { var e = emp(p.empId); return [e.code, e.name, companyShort(e.companyId), p.base, p.allowance, p.overtime, p.deduction, p.net, p.status]; }));
      return;
    }
    if (a === "fin-status") { state.finStatus = val; state.finPage = 1; render(); return; }
    if (a === "fin-page") { state.finPage = Math.max(1, Number(val) || 1); render(); return; }
    if (a === "add-voucher") { if (can("create:vouchers")) voucherModal(); return; }
    if (a === "lock-books") { lockBooks(); return; }
    if (a === "export-finance") {
      if (!can("export:finance")) return;
      var fl = filteredVouchers();
      downloadCsv("thu-chi-" + state.finMonth.replace("/", "-") + ".csv", ["Mã", "Ngày", "Công ty", "Loại", "Danh mục", "Số tiền", "Diễn giải", "Người lập", "Người duyệt", "Trạng thái"],
        fl.map(function (v) { return [v.code, v.date, companyShort(v.companyId), v.kind, v.category, v.amount, v.note, v.createdBy, v.approvedBy, v.status]; }));
      return;
    }
    if (a === "fin-menu") {
      var fv = (data.vouchers || []).find(function (x) { return x.id === itemId; });
      if (!fv) return;
      var items = [];
      if (canApproveVoucher(fv)) {
        items.push({ label: "Duyệt phiếu", icon: "check", action: function () {
          fv.status = "Đã duyệt"; fv.approvedBy = me.name; fv.stage = "";
          var applied = adjustDebtsForVoucher(fv, 1);
          logActivity("đã duyệt chứng từ " + fv.code, fv.category, fv.id, fv.companyId);
          save(); toast("Đã duyệt " + fv.code + (applied ? " · ghi giảm công nợ " + money(applied) : "")); render();
        } });
        items.push({ label: "Từ chối", icon: "x", action: function () {
          var reverted = partner(fv.partnerId) ? adjustDebtsForVoucher(fv, -1) : 0;
          fv.status = "Từ chối"; fv.stage = "";
          logActivity("đã từ chối chứng từ " + fv.code, fv.category, fv.id, fv.companyId);
          save(); toast("Đã từ chối " + fv.code + (reverted ? " · hoàn lại công nợ " + money(reverted) : "")); render();
        } });
      }
      items.push({ label: "Xem chứng từ", icon: "file", action: function () { voucherDetailModal(fv); } });
      if (canDeleteVoucher(fv)) {
        items.push({ sep: true }, { label: "Xoá phiếu", icon: "trash", danger: true, action: function () {
          confirmDialog("Xoá chứng từ " + fv.code + "?", "Chứng từ chưa khoá sổ sẽ bị xoá vĩnh viễn." + (voucherAppliesDebt(fv) ? " Khoản công nợ đã ghi giảm sẽ được hoàn lại." : ""), "Xoá phiếu", function () {
            if (voucherAppliesDebt(fv)) adjustDebtsForVoucher(fv, -1);
            data.vouchers = data.vouchers.filter(function (x) { return x.id !== fv.id; });
            logActivity("đã xoá chứng từ " + fv.code, fv.category, fv.id, fv.companyId);
            save(); toast("Đã xoá " + fv.code); render();
          });
        } });
      }
      openDropdown(btn, items, { alignRight: true });
      return;
    }
    if (a === "debt-tab") { state.debtTab = val; state.debtPage = 1; render(); return; }
    if (a === "debt-status") { state.debtStatus = val; state.debtPage = 1; render(); return; }
    if (a === "debt-page") { state.debtPage = Math.max(1, Number(val) || 1); render(); return; }
    if (a === "clear-partner-search") { state.partnerQuery = ""; render(); document.getElementById("partner-search").focus(); return; }
    if (a === "add-partner") { if (can("edit:partners")) partnerModal(null); return; }
    if (a === "add-debt") { if (can("edit:debts")) debtModal(); return; }
    if (a === "export-debts") {
      if (!can("export:finance")) return;
      var dl = filteredDebts();
      downloadCsv("cong-no-" + TODAY.replace(/\//g, "-") + ".csv", ["Đối tác", "Công ty", "Loại", "Hạn", "Tổng nợ", "Đã thu/trả", "Còn lại", "Trạng thái", "Diễn giải"],
        dl.map(function (d) { return [partnerName(d.partnerId), companyShort(d.companyId), d.kind, d.dueDate, d.amount, d.paid, debtRemaining(d), debtStatus(d), d.note || ""]; }));
      return;
    }
    if (a === "debt-menu") {
      var debt = (data.debts || []).find(function (x) { return x.id === itemId; });
      if (!debt) return;
      var dItems = [];
      if (can("edit:debts") && debtRemaining(debt) > 0) dItems.push({ label: debt.kind === "Phải thu" ? "Ghi nhận thu nợ" : "Ghi nhận trả nợ", icon: "check", action: function () { payDebtModal(debt); } });
      if (can("edit:debts")) dItems.push({ label: "Xoá khoản nợ", icon: "trash", danger: true, action: function () {
        confirmDialog("Xoá khoản nợ?", "Khoản nợ của " + partnerName(debt.partnerId) + " sẽ bị xoá vĩnh viễn.", "Xoá khoản nợ", function () {
          data.debts = data.debts.filter(function (x) { return x.id !== debt.id; });
          logActivity("đã xoá khoản nợ của", partnerName(debt.partnerId), debt.id, debt.companyId);
          save(); toast("Đã xoá khoản nợ"); render();
        });
      } });
      if (!dItems.length) return;
      openDropdown(btn, dItems, { alignRight: true, head: partnerName(debt.partnerId) });
      return;
    }
    if (a === "partner-menu") {
      var pt = partner(itemId);
      if (!pt || !can("edit:partners")) return;
      openDropdown(btn, [
        { label: "Sửa đối tác", icon: "settings", action: function () { partnerModal(pt); } },
        { sep: true },
        { label: "Xoá đối tác", icon: "trash", danger: true, action: function () { confirmDialog("Xoá đối tác?", pt.name + " bị xoá cùng toàn bộ khoản công nợ của đối tác này.", "Xoá đối tác", function () {
          data.partners = data.partners.filter(function (x) { return x.id !== pt.id; });
          data.debts = (data.debts || []).filter(function (d) { return d.partnerId !== pt.id; });
          logActivity("đã xoá đối tác", pt.name, pt.id, pt.companyId);
          save(); toast("Đã xoá đối tác " + pt.name); render();
        }); } }
      ], { alignRight: true, head: pt.name });
      return;
    }
    if (a === "export-report") {
      if (!can("export:reports")) return;
      var rr = reportLines(reportSummary(state.reportMonth, state.reportScope));
      downloadCsv("bao-cao-" + state.reportMonth.replace("/", "-") + ".csv", ["Hạng mục", "Số liệu"], rr.rows);
      return;
    }
    if (a === "copy-report") {
      if (!can("export:reports")) return;
      var cr = reportLines(reportSummary(state.reportMonth, state.reportScope));
      var text = cr.title + "\n" + cr.rows.map(function (x) { return x[0] + ": " + x[1]; }).join("\n");
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { toast("Đã sao chép báo cáo"); }).catch(function () { toast("Không sao chép được trên trình duyệt này"); });
      return;
    }
    if (a === "send-report") {
      if (!can("export:reports")) return;
      var sr = reportLines(reportSummary(state.reportMonth, state.reportScope));
      var to = state.reportScope !== "all" ? (company(state.reportScope) || {}).reportEmail || "" : "";
      var body = sr.rows.map(function (x) { return x[0] + ": " + x[1]; }).join("\n");
      var url = "mailto:" + encodeURIComponent(to) + "?subject=" + encodeURIComponent(sr.title + " — Nhóm Nhân Sự") + "&body=" + encodeURIComponent(body);
      if (window.chrome && window.chrome.webview) window.open(url, "_blank");
      else window.location.href = url;
      toast(to ? "Đã mở email gửi " + to : "Đã mở email soạn báo cáo");
      return;
    }
  });

  /* ===== Sự kiện thay đổi ô nhập ===== */
  appEl.addEventListener("input", function (e) {
    var t = e.target;
    if (t.id === "emp-search") { state.empQuery = t.value; state.empPage = 1; var pos = t.selectionStart; render(); var n = document.getElementById("emp-search"); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }
    else if (t.id === "pay-search") { state.payQuery = t.value; state.payPage = 1; var pos2 = t.selectionStart; render(); var n2 = document.getElementById("pay-search"); if (n2) { n2.focus(); n2.setSelectionRange(pos2, pos2); } }
    else if (t.id === "acc-search") { state.accQuery = t.value; var pos3 = t.selectionStart; render(); var n3 = document.getElementById("acc-search"); if (n3) { n3.focus(); n3.setSelectionRange(pos3, pos3); } }
    else if (t.id === "partner-search") { state.partnerQuery = t.value; var pos4 = t.selectionStart; render(); var n4 = document.getElementById("partner-search"); if (n4) { n4.focus(); n4.setSelectionRange(pos4, pos4); } }
  });
  appEl.addEventListener("change", function (e) {
    var t = e.target;
    if (t.id === "att-month") { state.attMonth = t.value; render(); }
    else if (t.id === "att-company") { state.attScope = t.value; state.attPage = 1; render(); }
    else if (t.id === "pay-month") { state.payMonth = t.value; state.payPage = 1; render(); }
    else if (t.id === "pay-company") { state.payScope = t.value; state.payPage = 1; render(); }
    else if (t.id === "fin-month") { state.finMonth = t.value; state.finPage = 1; render(); }
    else if (t.id === "fin-company") { state.finScope = t.value; state.finPage = 1; render(); }
    else if (t.id === "fin-kind") { state.finKind = t.value; state.finPage = 1; render(); }
    else if (t.id === "debt-company") { state.debtScope = t.value; state.debtPage = 1; render(); }
    else if (t.id === "debt-kind") { state.debtKind = t.value; state.debtPage = 1; render(); }
    else if (t.id === "rep-month") { state.reportMonth = t.value; render(); }
    else if (t.id === "rep-company") { state.reportScope = t.value; render(); }
    else if (t.hasAttribute("data-fin-setting") && me.role === "Giám đốc") {
      var fc = t.getAttribute("data-company"), fk = t.getAttribute("data-fin-setting");
      if (company(fc)) {
        setFinSetting(fc, fk, Number(t.value) || 0);
        save(); toast("Đã lưu hạn mức duyệt chi");
      }
    }
    else if (t.hasAttribute("data-setting") && can("edit:company-settings")) {
      var cc = company(t.getAttribute("data-company"));
      var key = t.getAttribute("data-setting");
      if (cc) {
        cc[key] = t.type === "number" ? (Number(t.value) || 0) : t.value;
        save(); toast("Đã lưu thiết lập");
      }
    }
    else if (t.getAttribute("data-action") === "check-all") {
      var list = filteredEmployees().slice((state.empPage - 1) * 10, state.empPage * 10);
      if (t.checked) list.forEach(function (x) { if (state.empSelected.indexOf(x.id) < 0) state.empSelected.push(x.id); });
      else state.empSelected = state.empSelected.filter(function (id2) { return !list.some(function (x) { return x.id === id2; }); });
      render();
    }
    else if (t.getAttribute("data-action") === "check-emp") {
      var eid = t.getAttribute("data-id");
      if (t.checked) { if (state.empSelected.indexOf(eid) < 0) state.empSelected.push(eid); }
      else state.empSelected = state.empSelected.filter(function (x) { return x !== eid; });
      render();
    }
  });
  appEl.addEventListener("click", function (e) {
    var ov = e.target.closest("#sidebar-overlay");
    if (ov) closeSidebar();
    var link = e.target.closest(".nav-link");
    if (link) closeSidebar();
  });

  /* ===== Màn hình thiết lập & đăng nhập ===== */
  function authFrame(inner) {
    return '<div class="auth-shell"><div class="auth-card card">' +
      '<div class="auth-brand"><div class="logo-mark">' + logoMark() + '</div><span class="logo-name">Nhóm Nhân Sự</span></div>' +
      inner + "</div></div>";
  }
  function renderSetup(errMsg) {
    document.getElementById("app").innerHTML = authFrame(
      '<h1 class="auth-title">Chưa kết nối database</h1>' +
      '<p class="auth-sub">Cần project Supabase để lưu dữ liệu chung giữa PC và iPhone.</p>' +
      '<ol class="setup-steps">' +
      '<li>Vào <strong>supabase.com</strong> → tạo project mới (chọn khu vực gần Việt Nam, ví dụ Singapore).</li>' +
      '<li>Mở <strong>SQL Editor</strong> → dán toàn bộ nội dung tệp <code>supabase/schema.sql</code> → bấm <strong>Run</strong>.</li>' +
      '<li>Vào <strong>Project Settings → API</strong>, sao chép <strong>Project URL</strong> và <strong>anon public key</strong>.</li>' +
      '<li>Điền 2 giá trị đó vào <code>config.js</code>, rồi tải lại trang.</li>' +
      "</ol>" +
      (errMsg ? '<div id="auth-error" class="field__error" role="alert">' + esc(errMsg) + "</div>" : "") +
      '<button type="button" class="btn btn--primary" style="width:100%;margin-top:16px" id="setup-retry">Kiểm tra lại</button>'
    );
    document.getElementById("setup-retry").addEventListener("click", function () { location.reload(); });
  }
  function renderAuth(mode) {
    var isReg = mode === "register";
    document.getElementById("app").innerHTML = authFrame(
      '<h1 class="auth-title">' + (isReg ? "Tạo tài khoản" : "Đăng nhập") + "</h1>" +
      '<p class="auth-sub">' + (isReg ? "Tài khoản đầu tiên sẽ tự động là Giám đốc nhóm." : "Quản lý nhân sự nhiều công ty trong một nơi.") + "</p>" +
      '<div class="tabs" role="tablist" style="margin:16px 0">' +
      '<button type="button" class="tabs__tab" role="tab" aria-selected="' + (!isReg) + '" id="auth-tab-login">Đăng nhập</button>' +
      '<button type="button" class="tabs__tab" role="tab" aria-selected="' + isReg + '" id="auth-tab-register">Tạo tài khoản</button></div>' +
      '<form id="auth-form" novalidate><div id="auth-error" class="field__error" role="alert" hidden style="margin-bottom:12px"></div>' +
      (isReg ? '<div class="field"><label for="au-name">Họ tên *</label><input class="input" id="au-name" name="name" autocomplete="name" required></div>' : "") +
      '<div class="field"><label for="au-email">Email *</label><input class="input" id="au-email" name="email" type="email" autocomplete="email" required></div>' +
      '<div class="field"><label for="au-pass">Mật khẩu *</label><input class="input" id="au-pass" name="password" type="password" autocomplete="' + (isReg ? "new-password" : "current-password") + '" required></div>' +
      (isReg ? '<p class="field__hint">Tối thiểu 6 ký tự. Nếu Supabase bật xác nhận email, hãy bấm link trong hộp thư trước khi đăng nhập.</p>' : "") +
      '<button type="submit" class="btn btn--primary" style="width:100%;margin-top:16px" id="auth-submit">' + (isReg ? "Tạo tài khoản" : "Đăng nhập") + "</button></form>" +
      (window.APP_CONFIG && window.APP_CONFIG.DEMO ? '<button type="button" class="btn btn--outline" style="width:100%;margin-top:10px" id="auth-demo">Xem bản demo</button>' : "") +
      '<div class="auth-links"><button type="button" class="link-btn" id="auth-privacy">Chính sách bảo mật</button>' +
      (window.APP_CONFIG && window.APP_CONFIG.DEMO ? '<span class="muted">· Dữ liệu mẫu, không đụng dữ liệu thật</span>' : "") + "</div>"
    );
    var demoBtn = document.getElementById("auth-demo");
    if (demoBtn) demoBtn.addEventListener("click", async function () {
      try {
        DB.startDemo(); demoFlag(true);
        await reloadData();
        booted = true;
        parseHash(); render();
        if (window.Native) window.Native.requireUnlock();
      } catch (err) { toast(errText(err)); }
    });
    document.getElementById("auth-privacy").addEventListener("click", openPrivacy);
    document.getElementById("auth-tab-login").addEventListener("click", function () { renderAuth("login"); });
    document.getElementById("auth-tab-register").addEventListener("click", function () { renderAuth("register"); });
    document.getElementById("auth-form").addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var f = readForm(ev.target);
      var errBox = document.getElementById("auth-error");
      var submit = document.getElementById("auth-submit");
      errBox.hidden = true; submit.disabled = true;
      try {
        if (!f.email || !f.password) throw new Error("Vui lòng nhập đủ email và mật khẩu.");
        if (isReg) {
          if (!f.name) throw new Error("Vui lòng nhập họ tên.");
          var res = await DB.signUp(f.email, f.password, f.name);
          if (!res.session) {
            errBox.textContent = "Đã gửi email xác nhận. Bấm link trong hộp thư rồi đăng nhập.";
            errBox.hidden = false; submit.disabled = false; return;
          }
          try { await DB.bootstrapDirector(); } catch (e) {}
        } else {
          await DB.signIn(f.email, f.password);
        }
        demoFlag(false);
        await reloadData();
        booted = true;
        parseHash(); render();
        DB.subscribe(function () { if (booted) reloadData(true); });
        if (window.Native) window.Native.registerPush();
      } catch (err) {
        errBox.textContent = errText(err);
        errBox.hidden = false; submit.disabled = false;
      }
    });
  }

  /* ===== Khởi động & đồng bộ ===== */
  async function reloadData(silent) {
    var s = await DB.session();
    if (!s) {
      booted = false;
      renderAuth("login");
      return false;
    }
    currentUserId = s.user.id;
    try { await DB.bootstrapDirector(); } catch (e) {}
    data = await DB.load();
    var row = data.accounts.find(function (a) { return a.authId === currentUserId; });
    if (!row) {
      try { await DB.bootstrapDirector(); data = await DB.load(); row = data.accounts.find(function (a) { return a.authId === currentUserId; }); } catch (e) {}
    }
    if (row && !row.locked) {
      me = { id: row.id, name: row.name || s.user.email, email: row.email, role: row.role,
        companyIds: row.companyIds || [], departmentIds: row.departmentIds || [] };
    } else {
      me = { id: "", name: s.user.email, email: s.user.email, role: "Trưởng phòng", companyIds: [], departmentIds: [] };
    }
    clampState();
    if (!silent || !appEl.querySelector(".app-shell")) { parseHash(); render(); }
    return true;
  }

  DB.onError(function (err) { toast("Chưa lưu được: " + errText(err)); });

  window.addEventListener("native:push-open", function (ev) {
    if (!booted) return;
    var d = ev.detail || {};
    var route = d.route || (d.data && d.data.route);
    navigate(route && TITLES[route] ? route : "thu-chi");
  });
  window.addEventListener("native:push", function () {
    if (booted) reloadData(true);
  });

  function demoFlag(on) {
    try {
      if (on === undefined) return sessionStorage.getItem("nhomnhansu-demo") === "1";
      if (on) sessionStorage.setItem("nhomnhansu-demo", "1");
      else sessionStorage.removeItem("nhomnhansu-demo");
    } catch (e) {}
    return false;
  }
  async function start() {
    if (window.Native) window.Native.init();
    try {
      if (!DB.init()) { renderSetup(); return; }
      if ((new URLSearchParams(location.search).get("demo") === "1" || demoFlag()) && typeof window.DEMO_DATA === "function") {
        DB.startDemo(); demoFlag(true);
      }
      var s = await DB.session();
      if (!s) { renderAuth("login"); return; }
      await reloadData();
      booted = true;
      parseHash(); render();
      DB.subscribe(function () { if (booted) reloadData(true); });
      if (window.Native) { window.Native.registerPush(); window.Native.requireUnlock(); }
    } catch (err) {
      toast("Chưa kết nối được máy chủ: " + errText(err));
      renderAuth("login");
    }
  }
  start();

  /* ===== PWA: đăng ký service worker ===== */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }
})();

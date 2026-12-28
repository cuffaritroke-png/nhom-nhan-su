/* Nhóm Nhân Sự — cầu nối tính năng iOS (Capacitor). Trên web: mọi hàm trả về false/no-op. */
window.Native = (function () {
  "use strict";

  var cap = window.Capacitor || {};
  var native = typeof cap.isNativePlatform === "function" ? cap.isNativePlatform() : false;
  var P = {};
  var NAMES = ["App", "StatusBar", "SplashScreen", "PrivacyScreen", "PushNotifications",
    "LocalNotifications", "Share", "Filesystem", "Camera", "Browser", "BiometricLock"];
  if (native && typeof cap.registerPlugin === "function") {
    NAMES.forEach(function (n) {
      if (typeof cap.isPluginAvailable !== "function" || cap.isPluginAvailable(n)) {
        try { P[n] = cap.registerPlugin(n); } catch (e) { /* bỏ qua plugin thiếu */ }
      }
    });
  }
  function p(n) { return P[n] || null; }
  function ev(name, detail) { window.dispatchEvent(new CustomEvent(name, { detail: detail || {} })); }
  function safe(label, fn) {
    try { return Promise.resolve().then(fn); }
    catch (e) { console.warn("Native." + label, e); return Promise.resolve(false); }
  }

  /* ===== Khoá mở khoá bằng Face ID / Touch ID ===== */
  var bgAt = 0;
  var lockEl = null;
  function isDemo() { return !!(window.APP_CONFIG && window.APP_CONFIG.DEMO); }
  function ensureLockEl() {
    if (lockEl) return lockEl;
    var el = document.createElement("div");
    el.id = "native-lock";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.innerHTML = '<div class="native-lock__card">' +
      '<div class="logo-mark"><svg viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="12" width="8" height="8" rx="2"/><rect x="12" y="4" width="8" height="8" rx="2"/></svg></div>' +
      '<h2>Nhóm Nhân Sự</h2><p class="muted">Xác thực để mở khoá dữ liệu nhân sự.</p>' +
      '<button type="button" class="btn btn--primary" id="native-lock-btn">Mở khoá</button></div>';
    el.querySelector("button").addEventListener("click", function () { unlock(); });
    document.body.appendChild(el);
    lockEl = el;
    return el;
  }
  function showLock() { ensureLockEl().setAttribute("data-state", "open"); }
  function hideLock() { if (lockEl) lockEl.setAttribute("data-state", "closed"); }
  async function biometricType() {
    var plugin = p("BiometricLock");
    if (!plugin) return { available: false, biometryType: "none" };
    try { return await plugin.isAvailable(); }
    catch (e) { return { available: false, biometryType: "none" }; }
  }
  async function unlock() {
    var plugin = p("BiometricLock");
    var info = await biometricType();
    var btn = document.getElementById("native-lock-btn");
    if (btn) btn.textContent = info.biometryType === "face" ? "Mở khoá bằng Face ID" :
      info.biometryType === "touch" ? "Mở khoá bằng Touch ID" : "Mở khoá bằng mật mã máy";
    if (!plugin || !info.available) { hideLock(); return true; }
    try {
      await plugin.authenticate({ reason: "Mở khoá dữ liệu Nhóm Nhân Sự" });
      hideLock(); bgAt = Date.now();
      return true;
    } catch (e) { return false; }
  }
  async function requireUnlock() {
    if (!native || isDemo()) return;
    var info = await biometricType();
    if (!info.available) return;
    var btn = document.getElementById("native-lock-btn");
    if (btn) btn.textContent = info.biometryType === "face" ? "Mở khoá bằng Face ID" : "Mở khoá bằng mật mã máy";
    showLock();
    return unlock();
  }

  /* ===== Thông báo đẩy (APNs) ===== */
  async function registerPush() {
    var plugin = p("PushNotifications");
    if (!native || !plugin) return;
    try {
      var perm = await plugin.checkPermissions();
      if (perm.receive === "prompt" || perm.receive === "prompt-with-rationale") {
        perm = await plugin.requestPermissions();
      }
      if (perm.receive !== "granted") return;
      await plugin.addListener("registration", function (tok) {
        ev("native:push-token", tok);
        if (window.DB && window.DB.savePushToken) window.DB.savePushToken(tok.value).catch(function () {});
      });
      await plugin.addListener("registrationError", function (err) { console.warn("APNs", err); });
      await plugin.addListener("pushNotificationReceived", function (n) { ev("native:push", n); });
      await plugin.addListener("pushNotificationActionPerformed", function (n) {
        ev("native:push-open", n.notification && n.notification.data ? n.notification.data : {});
      });
      await plugin.register();
    } catch (e) { console.warn("Native.registerPush", e); }
  }
  async function scheduleReminder() {
    var plugin = p("LocalNotifications");
    if (!native || !plugin) return;
    try {
      var perm = await plugin.checkPermissions();
      if (perm.display === "prompt") perm = await plugin.requestPermissions();
      if (perm.display !== "granted") return;
      await plugin.cancel({ notifications: [{ id: 1001 }] }).catch(function () {});
      await plugin.schedule({ notifications: [{
        id: 1001,
        title: "Nhóm Nhân Sự",
        body: "Kiểm tra phiếu chờ duyệt và công nợ đến hạn hôm nay.",
        schedule: { hour: 8, minute: 30, repeats: true, allowWhileIdle: true }
      }] });
    } catch (e) { console.warn("Native.scheduleReminder", e); }
  }
  async function notify(title, body) {
    var plugin = p("LocalNotifications");
    if (!native || !plugin) return false;
    try {
      await plugin.schedule({ notifications: [{
        id: Math.floor(Math.random() * 900000) + 1000,
        title: title, body: body,
        schedule: { at: new Date(Date.now() + 1000) }
      }] });
      return true;
    } catch (e) { return false; }
  }

  /* ===== Xuất CSV qua hộp chia sẻ iOS ===== */
  async function shareCsv(filename, text) {
    var fs = p("Filesystem"), sh = p("Share");
    if (!native || !fs || !sh) return false;
    try {
      var res = await fs.writeFile({ path: filename, data: text, directory: "CACHE", encoding: "utf8" });
      await sh.share({ title: filename, text: "Báo cáo " + filename, url: res.uri, dialogTitle: "Chia sẻ " + filename });
      return true;
    } catch (e) {
      if (String(e && e.message || e).indexOf("cancel") >= 0) return true;
      return false;
    }
  }

  /* ===== Mở link ngoài / tệp đính kèm ===== */
  async function openExternal(url) {
    var br = p("Browser");
    if (!native || !br || !url) return false;
    try { await br.open({ url: url, presentationStyle: "fullscreen" }); return true; }
    catch (e) { return false; }
  }

  /* ===== Chụp ảnh / chọn ảnh làm tài liệu hồ sơ ===== */
  async function cameraFile(source) {
    var cam = p("Camera");
    if (!native || !cam) return null;
    try {
      var res;
      if (source === "gallery") {
        var picked = await cam.chooseFromGallery({ allowMultipleSelection: false });
        res = picked && picked.results && picked.results[0];
      } else {
        res = await cam.takePhoto({ quality: 70 });
      }
      if (!res || !res.uri) return null;
      var src = typeof cap.convertFileSrc === "function" ? cap.convertFileSrc(res.uri) : res.uri;
      var blob = await (await fetch(src)).blob();
      var ext = source === "gallery" ? "jpg" : "jpg";
      return new File([blob], "tai-lieu-" + Date.now() + "." + ext, { type: blob.type || "image/jpeg" });
    } catch (e) {
      if (String(e && e.message || e).indexOf("cancel") >= 0) return null;
      throw e;
    }
  }

  /* ===== Khởi tạo ===== */
  async function init() {
    if (!native) return;
    document.documentElement.classList.add("native");
    safe("privacy", function () { var q = p("PrivacyScreen"); return q && q.enable(); });
    safe("statusbar", function () {
      var s = p("StatusBar");
      if (!s) return;
      return Promise.all([s.setStyle({ style: "DARK" }), s.setBackgroundColor({ color: "#f4f4f6" })]);
    });
    safe("splash", function () { var q = p("SplashScreen"); return q && q.hide(); });
    var app = p("App");
    if (app) {
      app.addListener("appStateChange", function (state) {
        if (!state.isActive) {
          bgAt = Date.now();
        } else if (Date.now() - bgAt > 120000) {
          requireUnlock();
        }
      }).catch(function () {});
      app.addListener("pause", function () { bgAt = Date.now(); }).catch(function () {});
    }
    await scheduleReminder();
  }

  return {
    isNative: function () { return native; },
    init: init,
    requireUnlock: requireUnlock,
    biometricType: biometricType,
    registerPush: registerPush,
    scheduleReminder: scheduleReminder,
    notify: notify,
    shareCsv: shareCsv,
    openExternal: openExternal,
    cameraFile: cameraFile
  };
})();

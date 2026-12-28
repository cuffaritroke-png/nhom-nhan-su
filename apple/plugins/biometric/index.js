/* Plugin tối giản: dùng Face ID / Touch ID / mật mã máy để mở khoá app */
const core = (typeof window !== "undefined" && window.Capacitor && window.Capacitor.registerPlugin)
  ? window.Capacitor.registerPlugin("BiometricLock")
  : null;

module.exports = {
  BiometricLock: core || {
    isAvailable: async () => ({ available: false, biometryType: "none" }),
    authenticate: async () => { throw new Error("Biometric không khả dụng"); }
  }
};

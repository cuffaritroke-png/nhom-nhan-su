export interface BiometricLockPlugin {
  /** Kiểm tra máy có Face ID / Touch ID / mật mã không */
  isAvailable(): Promise<{ available: boolean; biometryType: 'face' | 'touch' | 'none' }>;
  /** Hiện hộp thoại Face ID / Touch ID để mở khoá app */
  authenticate(options?: { reason?: string }): Promise<{ ok: boolean }>;
}

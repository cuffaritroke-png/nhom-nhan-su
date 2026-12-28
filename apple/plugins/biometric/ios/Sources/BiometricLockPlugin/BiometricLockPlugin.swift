import Foundation
import Capacitor
import LocalAuthentication

@objc(BiometricLockPlugin)
public class BiometricLockPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "BiometricLockPlugin"
    public let jsName = "BiometricLock"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "isAvailable", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "authenticate", returnType: CAPPluginReturnPromise)
    ]

    @objc func isAvailable(_ call: CAPPluginCall) {
        let context = LAContext()
        var error: NSError?
        let available = context.canEvaluatePolicy(.deviceOwnerAuthentication, error: &error)
        var biometryType = "none"
        if available, #available(iOS 11.0, *) {
            switch context.biometryType {
            case .faceID: biometryType = "face"
            case .touchID: biometryType = "touch"
            default: biometryType = "none"
            }
        }
        call.resolve(["available": available, "biometryType": biometryType])
    }

    @objc func authenticate(_ call: CAPPluginCall) {
        let reason = call.getString("reason") ?? "Mở khoá Nhóm Nhân Sự"
        DispatchQueue.main.async {
            let context = LAContext()
            context.localizedFallbackTitle = "Dùng mật mã máy"
            context.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: reason) { success, error in
                if success {
                    call.resolve(["ok": true])
                } else {
                    call.reject(error?.localizedDescription ?? "Xác thực không thành công")
                }
            }
        }
    }
}

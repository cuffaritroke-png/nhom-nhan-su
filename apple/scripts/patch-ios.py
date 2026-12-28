"""Chỉnh sửa project iOS do `npx cap add ios` sinh ra cho Nhóm Nhân Sự.
Chạy sau `npx cap add ios` hoặc `npx cap sync ios`:  python3 scripts/patch-ios.py
"""
import os
import plistlib
import re
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(HERE)
ROOT = os.path.dirname(APP)
IOS = os.path.join(APP, "ios")
APP_DIR = os.path.join(IOS, "App", "App")
XCODE = os.path.join(IOS, "App", "App.xcodeproj", "project.pbxproj")


def patch_plist():
    path = os.path.join(APP_DIR, "Info.plist")
    with open(path, "rb") as f:
        pl = plistlib.load(f)
    pl["CFBundleDisplayName"] = "Nhóm Nhân Sự"
    pl["CFBundleName"] = "Nhóm Nhân Sự"
    pl["NSFaceIDUsageDescription"] = "Dùng Face ID để mở khoá dữ liệu nhân sự của nhóm."
    pl["NSCameraUsageDescription"] = "Chụp ảnh hồ sơ hoặc chứng từ để đính kèm nhân viên."
    pl["NSPhotoLibraryUsageDescription"] = "Chọn ảnh hồ sơ hoặc chứng từ để đính kèm nhân viên."
    pl["UIBackgroundModes"] = ["remote-notification"]
    pl["UISupportedInterfaceOrientations"] = ["UIInterfaceOrientationPortrait"]
    pl.pop("UISupportedInterfaceOrientations~ipad", None)
    pl["ITSAppUsesNonExemptEncryption"] = False
    with open(path, "wb") as f:
        plistlib.dump(pl, f)
    print("Đã cập nhật Info.plist")


def patch_appdelegate():
    path = os.path.join(APP_DIR, "AppDelegate.swift")
    with open(path, encoding="utf-8") as f:
        s = f.read()
    if "didRegisterForRemoteNotificationsWithDeviceToken" in s:
        print("AppDelegate.swift đã có callback push")
        return
    extra = """
    // MARK: - APNs (Capacitor PushNotifications)
    func application(_ application: UIApplication,
                     didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        NotificationCenter.default.post(
            name: .capacitorDidRegisterForRemoteNotifications,
            object: deviceToken
        )
    }

    func application(_ application: UIApplication,
                     didFailToRegisterForRemoteNotificationsWithError error: Error) {
        NotificationCenter.default.post(
            name: .capacitorDidFailToRegisterForRemoteNotifications,
            object: error
        )
    }
"""
    anchor = "    func application(\n        _ application: UIApplication,\n        configurationForConnecting"
    assert anchor in s, "Không tìm thấy chỗ chèn callback vào AppDelegate.swift"
    s = s.replace(anchor, extra.lstrip("\n") + "\n" + anchor, 1)
    with open(path, "w", encoding="utf-8") as f:
        f.write(s)
    print("Đã thêm 2 callback APNs vào AppDelegate.swift")


def patch_pbxproj():
    with open(XCODE, encoding="utf-8") as f:
        s = f.read()
    # Chỉ iPhone (không iPad) → không cần ảnh chụp iPad khi nộp App Store
    s = s.replace('TARGETED_DEVICE_FAMILY = "1,2";', 'TARGETED_DEVICE_FAMILY = "1";')
    s = s.replace("IPHONEOS_DEPLOYMENT_TARGET = 16.0;", "IPHONEOS_DEPLOYMENT_TARGET = 17.0;")
    with open(XCODE, "w", encoding="utf-8") as f:
        f.write(s)
    print("Đã đặt TARGETED_DEVICE_FAMILY=1 (iPhone-only), iOS 17+")


def patch_icon():
    src = os.path.join(ROOT, "apple", "appstore", "app-icon-1024.png")
    dst = os.path.join(APP_DIR, "Assets.xcassets", "AppIcon.appiconset", "AppIcon-512@2x.png")
    shutil.copyfile(src, dst)
    print("Đã thay icon 1024×1024 (RGB, không alpha)")


if __name__ == "__main__":
    assert os.path.isdir(APP_DIR), "Chưa có project iOS. Chạy: npm run ios:init"
    patch_plist()
    patch_appdelegate()
    patch_pbxproj()
    patch_icon()
    print("Xong. Mở Xcode: npm run ios:open")

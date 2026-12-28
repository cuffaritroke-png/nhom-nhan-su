#!/usr/bin/env bash
# Kiểm tra biên dịch bản iOS trên simulator — KHÔNG cần tài khoản Apple / chứng chỉ / .p8.
# Dùng để chắc chắn toàn bộ Swift + SPM + plugin Face ID biên dịch sạch trước khi đăng ký Apple.
set -euo pipefail

cd apple
npm ci
npm run ios:init
mkdir -p build

xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Debug \
  -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' \
  -derivedDataPath build/DerivedData build 2>&1 | tee build/ios-check.log

APP="$(find build/DerivedData/Build/Products/Debug-iphonesimulator -maxdepth 1 -name '*.app' -type d | head -1)"
test -n "$APP" || { echo "Không tìm thấy App.app sau khi build"; exit 1; }
(cd "$(dirname "$APP")" && zip -q -r "$OLDPWD/build/NhomNhanSu-sim.zip" "$(basename "$APP")")
echo "Biên dịch thành công → apple/build/NhomNhanSu-sim.zip"

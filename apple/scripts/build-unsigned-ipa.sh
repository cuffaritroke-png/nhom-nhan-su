#!/usr/bin/env bash
# Build IPA CHƯA KÝ (unsigned) trên máy Mac của Codemagic.
# Người dùng tự ký bằng chứng chỉ của mình trên Windows (Sideloadly / zsign...).
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd)"

xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release \
  -destination 'generic/platform=iOS' \
  -archivePath build/AppUnsigned.xcarchive \
  CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO \
  clean archive

APP_PATH="build/AppUnsigned.xcarchive/Products/Applications/App.app"
test -d "$APP_PATH" || { echo "Không tìm thấy App.app trong xcarchive"; exit 1; }

rm -rf build/Payload
mkdir -p build/Payload
cp -R "$APP_PATH" build/Payload/App.app
(cd build && zip -qr "$ROOT/build/NhomNhanSu-unsigned.ipa" Payload)

echo "Đã tạo: apple/build/NhomNhanSu-unsigned.ipa (CHƯA ký — tự ký bằng chứng chỉ của bạn)"

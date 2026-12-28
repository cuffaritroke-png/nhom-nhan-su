#!/usr/bin/env bash
# Archive + ký + xuất IPA App Store (chạy trên macOS qua Codemagic)
# Biến cần có: TEAM_ID, ASC_KEY_ID, ASC_ISSUER_ID, ASC_PRIVATE_KEY_B64
set -euo pipefail

KEY_DIR="$HOME/.appstoreconnect/private_keys"
mkdir -p "$KEY_DIR"
echo "$ASC_PRIVATE_KEY_B64" | base64 --decode > "$KEY_DIR/AuthKey_${ASC_KEY_ID}.p8"
chmod 600 "$KEY_DIR/AuthKey_${ASC_KEY_ID}.p8"

cd apple
mkdir -p build/export

cat > build/ExportOptions.plist <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>method</key><string>app-store</string>
  <key>signingStyle</key><string>automatic</string>
  <key>teamID</key><string>${TEAM_ID}</string>
  <key>destination</key><string>export</string>
  <key>uploadSymbols</key><true/>
  <key>uploadBitcode</key><false/>
</dict></plist>
EOF

AUTH=(-authenticationKeyPath "$KEY_DIR/AuthKey_${ASC_KEY_ID}.p8" \
      -authenticationKeyID "$ASC_KEY_ID" \
      -authenticationKeyIssuerID "$ASC_ISSUER_ID")

xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release \
  -destination 'generic/platform=iOS' \
  -archivePath build/App.xcarchive \
  CODE_SIGN_STYLE=Automatic DEVELOPMENT_TEAM="$TEAM_ID" \
  "${AUTH[@]}" -allowProvisioningUpdates archive

xcodebuild -exportArchive -archivePath build/App.xcarchive \
  -exportOptionsPlist build/ExportOptions.plist \
  -exportPath build/export \
  "${AUTH[@]}" -allowProvisioningUpdates

mv build/export/App.ipa build/export/NhomNhanSu.ipa
echo "Đã tạo: apple/build/export/NhomNhanSu.ipa"

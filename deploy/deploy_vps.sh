#!/usr/bin/env bash
# Triển khai / cập nhật Nhóm Nhân Sự lên Ubuntu + Caddy (tự động HTTPS)
# Cách dùng: sudo bash deploy_vps.sh app.tenban.com /tmp/NhomNhanSu-PWA.zip
set -euo pipefail

DOMAIN="${1:-}"
ZIP="${2:-/tmp/NhomNhanSu-PWA.zip}"
WEBROOT="/var/www/nhomnhansu"

if [ -z "$DOMAIN" ] || [ ! -f "$ZIP" ]; then
  echo "Dùng: sudo bash $0 <domain> [duong-dan-zip]"
  echo "Ví dụ: sudo bash $0 app.tenban.com /tmp/NhomNhanSu-PWA.zip"
  exit 1
fi
if [ "$(id -u)" -ne 0 ]; then
  echo "Cần chạy với sudo hoặc quyền root."
  exit 1
fi

apt-get update -qq
# Ubuntu 24.04 đưa gói caddy vào kho universe (bật sẵn trên bản Server thường)
if ! apt-cache show caddy >/dev/null 2>&1; then
  apt-get install -y -qq software-properties-common
  add-apt-repository -y universe
  apt-get update -qq
fi
apt-get install -y -qq caddy unzip

mkdir -p "$WEBROOT"
unzip -o -q "$ZIP" -d "$WEBROOT"
chown -R www-data:www-data "$WEBROOT"

SCHEME="https"
SITE="$DOMAIN"
if [[ "$DOMAIN" =~ ^[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  SCHEME="http"
  SITE="http://$DOMAIN"
fi

cat > /etc/caddy/Caddyfile <<EOF
$SITE {
    root * $WEBROOT
    encode gzip
    file_server
}
EOF

caddy validate --config /etc/caddy/Caddyfile
systemctl enable --now caddy >/dev/null 2>&1 || true
systemctl reload caddy

ufw allow 22/tcp >/dev/null 2>&1 || true
ufw allow 80,443/tcp >/dev/null 2>&1 || true

SCHEME="https"
if [[ "$DOMAIN" =~ ^[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$ ]]; then SCHEME="http"; fi

echo ""
echo "XONG: $SCHEME://$DOMAIN"
if [ "$SCHEME" = "https" ]; then
  echo "1) Bản ghi A của $DOMAIN phải trỏ về IP VPS này."
else
  echo "1) Đang chạy theo IP (HTTP, không có mã hoá). Muốn HTTPS: mua domain hoặc dùng subdomain miễn phí (DuckDNS) rồi chạy lại script với tên đó."
fi
echo "2) Mở port 80, 443 ở trang quản trị VPS (nếu có firewall ngoài)."
echo "3) iPhone: Safari -> Chia sẻ -> Thêm vào Màn hình chính (chỉ đầy đủ khi có HTTPS)."
echo "4) .exe: nút Đổi link -> dán $SCHEME://$DOMAIN"
echo "Cập nhật về sau: scp zip mới lên /tmp/ rồi chạy lại đúng lệnh này."

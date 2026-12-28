"""Đóng gói 17 tệp tĩnh thành NhomNhanSu-PWA.zip (Python 3, không cần thư viện ngoài).

Chạy:  python deploy/make_pwa_zip.py
Tạo bản config.js trống:  python deploy/make_pwa_zip.py --blank
"""
import os
import sys
import zipfile

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = [
    "index.html", "styles.css", "app.js", "db.js", "config.js",
    "native.js", "demo-data.js", "privacy.html",
    "vendor/supabase.min.js", "manifest.json", "sw.js",
    "icons/apple-touch-icon.png", "icons/icon-192.png",
    "icons/icon-512.png", "icons/icon-maskable-512.png",
    "fonts/inter-latin.woff2", "fonts/inter-vietnamese.woff2"
]
BLANK_CONFIG = (
    "/* Cấu hình kết nối Supabase — điền thông tin project của bạn rồi lưu lại */\n"
    "window.APP_CONFIG = {\n"
    '  SUPABASE_URL: "",\n'
    '  SUPABASE_ANON_KEY: ""\n'
    "};\n"
)


def make(out_path, blank=False):
    with zipfile.ZipFile(out_path, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for rel in FILES:
            if blank and rel == "config.js":
                z.writestr("config.js", BLANK_CONFIG)
                continue
            src = os.path.join(ROOT, *rel.split("/"))
            if not os.path.isfile(src):
                raise SystemExit("Thiếu tệp: " + src)
            z.write(src, rel)
    print("Đã tạo:", os.path.basename(out_path), os.path.getsize(out_path),
          "bytes,", len(FILES), "tệp")


if __name__ == "__main__":
    is_blank = "--blank" in sys.argv
    name = "NhomNhanSu-PWA-blank.zip" if is_blank else "NhomNhanSu-PWA.zip"
    make(os.path.join(ROOT, name), is_blank)

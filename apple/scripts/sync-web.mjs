/* Chép bộ web tĩnh vào apple/www và bật chế độ Demo cho bản iOS (App Store).
   Chạy: node apple/scripts/sync-web.mjs  (hoặc npm run sync:web trong thư mục apple) */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const appleDir = resolve(here, "..");
const root = resolve(appleDir, "..");
const out = join(appleDir, "www");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const files = ["index.html", "styles.css", "app.js", "db.js", "native.js", "demo-data.js", "privacy.html", "config.js", "vendor/supabase.min.js"];
for (const f of files) {
  if (!existsSync(join(root, f))) throw new Error("Thiếu tệp: " + f);
  mkdirSync(dirname(join(out, f)), { recursive: true });
  cpSync(join(root, f), join(out, f));
}
for (const dir of ["fonts", "icons"]) {
  cpSync(join(root, dir), join(out, dir), { recursive: true });
}
// Cầu nối JS của Capacitor (tự chứa, không cần CDN)
cpSync(join(appleDir, "node_modules/@capacitor/core/dist/capacitor.js"), join(out, "vendor/capacitor.js"));

// Bản iOS bật DEMO để Apple reviewer bấm "Xem bản demo" (dữ liệu mẫu, không đụng dữ liệu thật)
const cfg = readFileSync(join(root, "config.js"), "utf-8");
const url = (cfg.match(/SUPABASE_URL\s*:\s*"([^"]*)"/) || [])[1] || "";
const key = (cfg.match(/SUPABASE_ANON_KEY\s*:\s*"([^"]*)"/) || [])[1] || "";
writeFileSync(join(out, "config.js"),
  "/* Bản iOS — tự sinh bởi apple/scripts/sync-web.mjs */\n" +
  "window.APP_CONFIG = {\n" +
  "  SUPABASE_URL: " + JSON.stringify(url) + ",\n" +
  "  SUPABASE_ANON_KEY: " + JSON.stringify(key) + ",\n" +
  "  DEMO: true,\n" +
  "  PRIVACY_URL: \"https://nhansu-anhthu.duckdns.org/privacy.html\"\n" +
  "};\n");

let html = readFileSync(join(out, "index.html"), "utf-8");
html = html.replace('<link rel="manifest" href="manifest.json">\n', "");
html = html.replace('<script src="vendor/supabase.min.js"></script>',
  '<script src="vendor/supabase.min.js"></script>\n  <script src="vendor/capacitor.js"></script>');
writeFileSync(join(out, "index.html"), html);

console.log("Đã chép web vào apple/www (" + files.length + " tệp + fonts + icons), DEMO=true");

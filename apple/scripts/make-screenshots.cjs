/* Sinh ảnh chụp App Store từ bản demo (chạy trên máy có Playwright + Chrome).
   Chạy:  node apple/scripts/make-screenshots.cjs
   Kết quả: apple/appstore/shot-1..6-1206x2622.png và shot-1..6-1320x2868.png
   Trước khi chạy: node apple/scripts/sync-web.mjs */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

const APP = path.resolve(__dirname, "..");
const WWW = path.join(APP, "www");
const OUT = path.join(APP, "appstore");
const pwPath = process.env.PLAYWRIGHT_PATH || path.join(os.tmpdir(), "evon-probe", "node_modules", "playwright");
const { chromium } = require(pwPath);

const MIME = { ".html": "text/html", ".js": "application/javascript", ".css": "text/css", ".json": "application/json",
  ".woff2": "font/woff2", ".png": "image/png", ".svg": "image/svg+xml" };

const server = http.createServer((req, res) => {
  const rel = decodeURIComponent((req.url || "/").split("?")[0]).replace(/^\/+/, "") || "index.html";
  const f = path.join(WWW, rel);
  if (!f.startsWith(WWW) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404); res.end("not found"); return; }
  res.writeHead(200, { "Content-Type": (MIME[path.extname(f)] || "application/octet-stream") + "; charset=utf-8" });
  fs.createReadStream(f).pipe(res);
});

const SCREENS = [
  { route: "tong-quan", name: "1-tong-quan" },
  { route: "nhan-vien", name: "2-nhan-vien" },
  { route: "cham-cong", name: "3-cham-cong" },
  { route: "thu-chi", name: "4-thu-chi" },
  { route: "cong-no", name: "5-cong-no" },
  { route: "bao-cao", name: "6-bao-cao" }
];
const DEVICES = [
  { label: "1206x2622", width: 402, height: 874, dpr: 3 },
  { label: "1320x2868", width: 440, height: 956, dpr: 3 }
];

(async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;
  const base = `http://127.0.0.1:${port}`;
  const b = await chromium.launch({ channel: "chrome" });
  for (const dev of DEVICES) {
    const ctx = await b.newContext({ viewport: { width: dev.width, height: dev.height }, deviceScaleFactor: dev.dpr, isMobile: true, hasTouch: true });
    const p = await ctx.newPage();
    for (const s of SCREENS) {
      await p.goto(base + "/?demo=1#/" + s.route, { waitUntil: "domcontentloaded" });
      await p.waitForSelector(".app-shell", { timeout: 15000 });
      await p.waitForTimeout(350);
      const file = path.join(OUT, `shot-${s.name}-${dev.label}.png`);
      await p.screenshot({ path: file });
      console.log("Đã tạo", path.basename(file), fs.statSync(file).size, "bytes");
    }
    await ctx.close();
  }
  await b.close();
  server.close();
})().catch((e) => { console.error(e); server.close(); process.exit(1); });

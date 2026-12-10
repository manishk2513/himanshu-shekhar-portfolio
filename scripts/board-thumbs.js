// Verify each web board renders with the same dimensions as the original export, and cut a
// small cover thumbnail (top of the board, 16:10) for the Work page cards.
//
// Requires: npm i puppeteer-core sharp
// Usage:    node scripts/board-thumbs.js

const puppeteer = require("puppeteer-core");
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const BOARDS = path.join(ROOT, "assets", "boards");
const THUMBS = path.join(BOARDS, "thumbs");
fs.mkdirSync(THUMBS, { recursive: true });

const jobs = [
  { slug: "ajio", w: 1999, h: 30576 },
  { slug: "apple-homepage", w: 1920, h: 4885 },
  { slug: "aqua-smart", w: 1903, h: 58639 },
  { slug: "safar-solo-travel", w: 5177, h: 141238 },
  { slug: "mynzo", w: 758, h: 11124 },
  { slug: "plant-care", w: 2017, h: 57825 },
];

const RENDER_W = 1600;

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--allow-file-access-from-files", "--disable-gpu"],
    protocolTimeout: 900000,
  });

  for (const job of jobs) {
    const file = path.join(BOARDS, `${job.slug}.svg`);
    const fileUrl = "file:///" + file.split(path.sep).join("/");
    const wrapper = path.join(ROOT, ".tmp", "wrap-thumb.html");
    fs.writeFileSync(
      wrapper,
      `<!doctype html><html><head><style>html,body{margin:0;background:#fff}img{display:block;width:${RENDER_W}px}</style></head><body><img id="i" src="${fileUrl}"></body></html>`
    );
    const page = await browser.newPage();
    const t0 = Date.now();
    await page.setViewport({ width: RENDER_W, height: 1000, deviceScaleFactor: 1 });
    await page.goto("file:///" + wrapper.split(path.sep).join("/"), { waitUntil: "load", timeout: 600000 });
    await page.evaluate(
      () =>
        new Promise((r) => {
          const im = document.getElementById("i");
          if (im.complete) return r();
          im.onload = r;
          im.onerror = r;
        })
    );
    await new Promise((r) => setTimeout(r, 1500));
    const info = await page.evaluate(() => {
      const im = document.getElementById("i");
      return { nw: im.naturalWidth, nh: im.naturalHeight, cw: im.clientWidth, ch: im.clientHeight };
    });
    const ok = info.nw === job.w && Math.abs(info.nh - job.h) <= 1;

    // cover thumbnail: top of the board, 16:10
    const thumbH = Math.round(job.w * 0.625);
    const png = path.join(ROOT, ".tmp", "thumb.png");
    await page.screenshot({
      path: png,
      type: "png",
      clip: { x: 0, y: 0, width: Math.round(job.w * (RENDER_W / job.w)), height: Math.round(thumbH * (RENDER_W / job.w)) },
      captureBeyondViewport: true,
    });
    const stats = await sharp(png).stats();
    const out = path.join(THUMBS, `${job.slug}.jpg`);
    await sharp(png)
      .resize({ width: 1200 })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(out);
    const meta = await sharp(out).metadata();
    console.log(
      `${job.slug.padEnd(20)} board ${info.nw}x${info.nh} ${ok ? "OK" : "MISMATCH expected " + job.w + "x" + job.h}` +
        `  thumb ${meta.width}x${meta.height} ${(fs.statSync(out).size / 1024).toFixed(0)}KB` +
        `  stdev ${stats.channels.map((c) => Math.round(c.stdev)).join("/")}  ${((Date.now() - t0) / 1000).toFixed(0)}s`
    );
    fs.unlinkSync(png);
    await page.close();
  }
  await browser.close();
})();

// Re-creates the still images of the lily (fallback, header mark, favicon) from the WebGL version.
// Start `npm run dev` first, then: node scripts/lily-still.mjs
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';

const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu'] });
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 2 });
await page.goto((process.env.URL || 'http://localhost:5173') + '/?capture');
await page.waitForFunction(() => window.lilyCanvas, null, { timeout: 30000 });
await page.waitForTimeout(2500);
const images = await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => {
  const src = window.lilyCanvas;
  const make = (w, h, type, q) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; const s = Math.min(w / src.width, h / src.height); x.drawImage(src, (w - src.width * s) / 2, (h - src.height * s) / 2, src.width * s, src.height * s); return c.toDataURL(type, q).split(',')[1]; };
  done({ 'lily-still.webp': make(600, 735, 'image/webp', 0.82), 'lily-mark.webp': make(90, 110, 'image/webp', 0.9), 'favicon.png': make(96, 96, 'image/png') });
}))));
for (const [name, b64] of Object.entries(images)) writeFileSync(`public/lily/${name}`, Buffer.from(b64, 'base64'));
console.log('Saved', Object.keys(images).join(', '));
await browser.close();

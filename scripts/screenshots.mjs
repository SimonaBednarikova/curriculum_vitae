// Takes the fallback screenshot of every website in content.json and notes which sites
// forbid being embedded. Run after adding a website: npm run screenshots
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const content = JSON.parse(readFileSync('content.json', 'utf8'));
mkdirSync('public/images/sites', { recursive: true });
const browser = await chromium.launch({ channel: process.env.CHANNEL || 'chrome' });
const embed = {};

for (const site of content.websites.filter((s) => s.url)) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  try {
    const response = await page.goto(site.url, { waitUntil: 'load', timeout: 45000 });
    const headers = response.headers();
    embed[site.url] = !headers['x-frame-options'] && !/frame-ancestors/.test(headers['content-security-policy'] || '');
    // scroll once so lazy images load
    await page.evaluate(async () => { for (let y = 0; y < 2400; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 250)); } scrollTo(0, 0); });
    await page.waitForTimeout(3000);
    const height = Math.min(2200, await page.evaluate(() => document.documentElement.scrollHeight));
    const png = await page.screenshot({ fullPage: true, clip: { x: 0, y: 0, width: 1280, height: Math.max(800, height) } });
    // shrink to 640px wide to keep the page light
    const small = await page.evaluate(async (b64) => {
      const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
      const c = document.createElement('canvas'); c.width = 640; c.height = img.height / 2;
      const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL('image/jpeg', 0.72).split(',')[1];
    }, png.toString('base64')).catch(() => null);
    writeFileSync(`public/${site.shot}`, small ? Buffer.from(small, 'base64') : await page.screenshot({ type: 'jpeg', quality: 70 }));
    console.log('✓', site.url, embed[site.url] ? '(live)' : '(blocks embedding, screenshot only)');
  } catch (error) {
    console.log('✗', site.url, error.message.split('\n')[0]);
  }
  await page.close();
}
writeFileSync('public/images/sites/embed.json', JSON.stringify(embed, null, 2) + '\n');
await browser.close();

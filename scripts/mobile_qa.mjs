import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const out = new URL('../qa/', import.meta.url);
await mkdir(out, { recursive: true });
const scenarios = [
  { name: 'home-mobile', url: 'http://127.0.0.1:4321/', width: 375, height: 812 },
  { name: 'case-mobile', url: 'http://127.0.0.1:4321/work/short-video-script-engine/', width: 375, height: 812 },
  { name: 'about-mobile', url: 'http://127.0.0.1:4321/about/', width: 375, height: 812 },
  { name: 'home-tablet', url: 'http://127.0.0.1:4321/', width: 768, height: 1024 }
];
const results = [];
for (const s of scenarios) {
  const page = await browser.newPage({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  const response = await page.goto(s.url, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 35));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(250);
  const metrics = await page.evaluate(() => ({
    title: document.title,
    viewport: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    images: [...document.images].map((i) => ({ src: i.src.split('/').pop(), ok: i.complete && i.naturalWidth > 0 })),
    emptyLinks: [...document.querySelectorAll('a')].filter((a) => !a.textContent?.trim() && !a.getAttribute('aria-label')).length
  }));
  await page.screenshot({ path: fileURLToPath(new URL(`${s.name}.png`, out)), fullPage: true });
  results.push({ ...s, status: response?.status(), errors, ...metrics, overflow: Math.max(metrics.scrollWidth, metrics.bodyScrollWidth) > metrics.viewport });
  await page.close();
}
await browser.close();
await writeFile(new URL('results.json', out), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));

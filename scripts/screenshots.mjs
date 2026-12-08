// Usage: npm run build && npm run shots  (needs `playwright` resolvable, e.g. via npx)
import { createServer } from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { chromium } from 'playwright';

const root = process.env.OUT_DIR || new URL('../out/', import.meta.url).pathname;
const outDir = process.env.SHOTS_DIR || '/tmp/opencode/web-shots';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpeg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };

const server = createServer(async (req, res) => {
  let p = join(root, decodeURIComponent(req.url.split('?')[0]));
  try { if ((await stat(p)).isDirectory()) p = join(p, 'index.html'); } catch { p += '.html'; }
  try { res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); res.end(await readFile(p)); }
  catch { res.writeHead(404); res.end(); }
}).listen(4173);

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
for (const [name, viewport] of [['mobile', { width: 390, height: 844 }], ['desktop', { width: 1440, height: 900 }]]) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2, reducedMotion: 'reduce', locale: process.env.SHOT_LOCALE || 'en-US' });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${outDir}/${name}-hero.png` });
  for (const id of ['agents', 'git', 'screens', 'faq']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    await page.locator(`#${id}`).screenshot({ path: `${outDir}/${name}-${id}.png` });
  }
  await page.locator('footer').screenshot({ path: `${outDir}/${name}-footer.png` });
  await page.close();
}
await browser.close();
server.close();

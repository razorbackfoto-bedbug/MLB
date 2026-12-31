// Rebuilds public/downloads/*.pdf from the guide pages, so page and PDF share one text.
// Run by hand after editing src/data/guides.ts, then commit the PDFs:
//   npm run build && node scripts/build-guide-pdfs.mjs
// Needs Playwright with Chromium available; it is not a site dependency because the
// Cloudflare build only serves the committed PDFs.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const SITE = 'https://mightylittlebookshelf.com';
const dist = path.resolve('dist');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };

const server = createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = path.join(dist, pathname.endsWith('/') ? `${pathname}index.html` : pathname);
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const slugs = (await readdir(path.join(dist, 'guides'), { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name);
await mkdir('public/downloads', { recursive: true });
const browser = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1' } } : {});
try {
  const page = await browser.newPage();
  // Do not record a visit in analytics each time the PDFs are rebuilt.
  await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => route.abort());
  for (const slug of slugs) {
    await page.goto(`${origin}/guides/${slug}/`, { waitUntil: 'networkidle' });
    await page.emulateMedia({ media: 'print' });
    const fontsLoaded = await page.evaluate(async (site) => {
      // Links inside a downloaded file must point at the live site.
      document.querySelectorAll('a[href^="/"]').forEach((a) => a.setAttribute('href', site + a.getAttribute('href')));
      await document.fonts.ready;
      return ['Fraunces', 'Nunito Sans'].every((f) => [...document.fonts].some((face) => face.family.replace(/"/g, '') === f && face.status === 'loaded'));
    }, SITE);
    if (!fontsLoaded) throw new Error(`Brand fonts did not load for ${slug}`);
    await page.pdf({ path: `public/downloads/${slug}.pdf`, preferCSSPageSize: true, printBackground: true, tagged: true });
    console.log(`public/downloads/${slug}.pdf`);
  }
} finally {
  await browser.close();
  server.close();
}

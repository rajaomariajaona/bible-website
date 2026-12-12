// Renders the 3D phone with an empty screen, straight on, into src/assets/mockups/phone-skin.webp.
// The inline phones (Shot.astro) and the live demo (DemoApp.astro) lay their screens in it.
// Run only when the phone model changes: `pnpm mockups`. Needs a Chromium: Playwright's own
// (`pnpm dlx playwright install chromium`) or one named by CHROME=/path/to/chrome.
import { spawn } from 'node:child_process';
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const PAGE = 'src/pages/mockup-capture.astro';
const OUT = 'src/assets/mockups';
const PORT = 4399;
// astro dev declines to start a second server; the running one (default port) serves the page then.
const PORTS = [PORT, 4321];

copyFileSync('scripts/mockups/capture.astro', PAGE);
const dev = spawn('pnpm', ['astro', 'dev', '--port', String(PORT)], { stdio: 'ignore', detached: true });
try {
  let url = '';
  for (let i = 0; !url; i++) {
    for (const port of PORTS) {
      const u = `http://localhost:${port}/mockup-capture`;
      if (await fetch(u).then((r) => r.ok, () => false)) url = u;
    }
    if (i > 60) throw new Error(`no dev server answered on ports ${PORTS.join(', ')}`);
    await new Promise((r) => setTimeout(r, 500));
  }
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => 'capture' in window);
  const shots: Record<string, string> = await page.evaluate(() => (window as any).capture());
  await browser.close();

  if (!shots['phone-skin']) throw new Error('no phone skin captured');
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  for (const [name, data] of Object.entries(shots)) {
    writeFileSync(`${OUT}/${name}.webp`, Buffer.from(data.split(',')[1], 'base64'));
    console.log(`${OUT}/${name}.webp`);
  }
} finally {
  try {
    process.kill(-dev.pid!);
  } catch {}
  rmSync(PAGE, { force: true });
}

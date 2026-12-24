const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs/promises'),
  { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference',
        acceptDownloads: true
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(pathToFileURL(path.resolve(__dirname, '../print-repeat/index.html')).href);
      assert.equal(
        await page.locator('img').evaluate(async (i) => {
          await i.decode();
          return i.naturalWidth > 0;
        }),
        true
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true
      );
      const download = async (name, filename) => {
        const [dl] = await Promise.all([
          page.waitForEvent('download'),
          page.getByRole('button', { name }).click()
        ]);
        assert.equal(dl.suggestedFilename(), filename);
        return fs.readFile(await dl.path(), 'utf8');
      };
      assert.equal(await page.locator('#motifs path').count(), 9);
      await page.locator('#repeat').fill('4');
      await page.locator('#motif').selectOption('diamond');
      await page.locator('#rotation').selectOption('45');
      await page.getByRole('button', { name: 'Alternate direction' }).click();
      assert.equal(await page.locator('#motifs path').count(), 16);
      assert.equal(await page.locator('#motifs [data-angle="225"]').count(), 8);
      const data = await download('Download SVG', 'atelier-block-print.svg');
      assert.equal((data.match(/<path /g) || []).length, 16);
      assert.match(data, /rotate\(225\)/);
      await page.getByRole('button', { name: 'Restore print' }).click();
      assert.equal(await page.locator('#motifs path').count(), 9);
      await page.screenshot({ path: '/tmp/atelier-print-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('print-repeat pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

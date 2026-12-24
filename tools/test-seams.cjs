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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../golden-seams/index.html')).href);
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
      assert.equal(await page.locator('#paths [data-active=true]').count(), 2);
      await page.getByRole('button', { name: 'East seam' }).click();
      await page.locator('#surface-color').fill('#d1b4a0');
      assert.equal(await page.locator('#surface').getAttribute('fill'), '#d1b4a0');
      assert.equal(await page.locator('#paths [data-active=true]').count(), 3);
      const data = await download('Download SVG', 'atelier-golden-lines.svg');
      assert.equal((data.match(/data-active="true"/g) || []).length, 3);
      assert.ok(!data.includes('data-active="false"'));
      assert.match(data, /#d1b4a0/);
      await page.getByRole('button', { name: 'Restore dish' }).click();
      assert.equal(await page.locator('#paths [data-active=true]').count(), 2);
      await page.screenshot({ path: '/tmp/atelier-seams-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('golden-seams pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

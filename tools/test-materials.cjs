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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../material-list/index.html')).href);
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
      assert.equal(await page.locator('#count').textContent(), '6 / 9 UNITS READY');
      await page.locator('#name').fill('Paper flags');
      await page.locator('#required').fill('5');
      await page.locator('#ready').fill('2');
      await page.getByRole('button', { name: 'Add material' }).click();
      assert.equal(await page.locator('#count').textContent(), '8 / 14 UNITS READY');
      await page.getByRole('button', { name: 'Increase ready quantity for Paper flags' }).click();
      assert.equal(await page.locator('#count').textContent(), '9 / 14 UNITS READY');
      await page.getByRole('button', { name: 'Remove material 3' }).click();
      assert.equal(await page.locator('#count').textContent(), '6 / 9 UNITS READY');
      await page.getByRole('button', { name: 'Undo removal' }).click();
      const data = JSON.parse(await download('Download JSON', 'atelier-materials.json'));
      assert.deepEqual(data.items[2], { id: 3, name: 'Paper flags', required: 5, ready: 3 });
      assert.deepEqual(data.totals, { required: 14, ready: 9 });
      await page.screenshot({ path: '/tmp/atelier-materials-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('material-list pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

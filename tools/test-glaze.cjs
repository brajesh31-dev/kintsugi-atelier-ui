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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../glaze-mixer/index.html')).href);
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
      assert.equal(await page.locator('#tile').getAttribute('data-color'), '#8c7454');
      await page.locator('#a').fill('#000000');
      await page.locator('#b').fill('#ffffff');
      await page.locator('#mix').fill('25');
      assert.equal(await page.locator('#tile').getAttribute('data-color'), '#404040');
      await page.getByRole('button', { name: 'Swap colors' }).click();
      assert.equal(await page.locator('#mix').inputValue(), '75');
      assert.equal(await page.locator('#tile').getAttribute('data-color'), '#404040');
      const data = await download('Download CSS', 'atelier-glaze.css');
      assert.match(data, /--glaze-mix: #404040/);
      await page.getByRole('button', { name: 'Restore palette' }).click();
      assert.equal(await page.locator('#a').inputValue(), '#b86b51');
      await page.screenshot({ path: '/tmp/atelier-glaze-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('glaze-mixer pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

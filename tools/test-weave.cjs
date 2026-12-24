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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../weave-draft/index.html')).href);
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
      assert.equal(await page.locator('#grid [data-top=warp]').count(), 18);
      await page.getByRole('button', { name: 'Crossing row 1 column 1: warp on top' }).click();
      assert.equal(await page.locator('#grid [data-top=warp]').count(), 17);
      await page.getByRole('button', { name: 'Undo crossing' }).click();
      assert.equal(await page.locator('#grid [data-top=warp]').count(), 18);
      await page.getByRole('button', { name: 'Twill draft' }).click();
      assert.equal(await page.locator('#grid [data-top=warp]').count(), 24);
      const data = await download('Download SVG', 'atelier-thread-draft.svg');
      assert.equal((data.match(/data-top="warp"/g) || []).length, 24);
      assert.equal((data.match(/data-top="weft"/g) || []).length, 12);
      assert.match(
        data,
        /<g data-top="weft"><rect x="11" y="0" width="28" height="50" fill="#547459"\/><rect x="0" y="11"/
      );
      await page.screenshot({ path: '/tmp/atelier-weave-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('weave-draft pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

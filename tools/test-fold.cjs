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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../fold-sketch/index.html')).href);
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
      await page.getByRole('button', { name: 'Mark row 1 column 2', exact: true }).focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('#grid [data-filled=true]').count(), 2);
      await page.locator('#axis').selectOption('both');
      assert.equal(await page.locator('#grid [data-filled=true]').count(), 4);
      const indices = await page
        .locator('#grid button')
        .evaluateAll((bs) => bs.flatMap((b, i) => (b.dataset.filled === 'true' ? [i] : [])));
      assert.deepEqual(indices, [1, 3, 21, 23]);
      const data = await download('Download SVG', 'atelier-fold-sketch.svg');
      assert.equal((data.match(/<rect /g) || []).length, 5);
      assert.match(data, /x="150" y="200"/);
      await page.getByRole('button', { name: 'Undo last mark' }).click();
      assert.equal(await page.locator('#grid [data-filled=true]').count(), 0);
      await page.screenshot({ path: '/tmp/atelier-fold-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('fold-sketch pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.BUGBIX_PLAYWRIGHT_DIR || 'playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [1280, 375]) {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      await page.goto(pathToFileURL(path.join(__dirname, '../docs/try-it.html')).href);
      const footer = () => page.locator('#example-footer').textContent();
      const original = [
        await page.getByRole('link', { name: 'Pricing fixture' }).getAttribute('href'),
        await page.getByRole('link', { name: 'Test cases' }).getAttribute('href'),
      ];
      assert.match(await footer(), /fictional pricing test/);
      assert.match(original[0], /bugbix\/toy\.py#L5-L13$/);
      assert.equal(await page.locator('#verdict').textContent(), 'regression_observed');
      await page.getByRole('radio', { name: 'Boundary' }).check();
      assert.match(await footer(), /fictional shipping threshold test/);
      assert.match(await page.getByRole('link', { name: 'Boundary simulation source' }).getAttribute('href'), /docs\/try-it\.html#L191-L199$/);
      assert.match(await page.getByRole('link', { name: 'Boundary result explanations' }).getAttribute('href'), /docs\/try-it\.html#L232-L237$/);
      assert.equal(await page.locator('#call').textContent(), 'shipping(50)');
      assert.equal(await page.locator('#verdict').textContent(), 'regression_observed');
      await page.getByRole('radio', { name: 'Too weak' }).check();
      assert.equal(await page.locator('#call').textContent(), 'shipping(60)');
      assert.equal(await page.locator('#verdict').textContent(), 'not_demonstrated');
      await page.getByRole('radio', { name: 'Pricing' }).check();
      assert.equal(await page.getByRole('link', { name: 'Pricing fixture' }).getAttribute('href'), original[0]);
      assert.equal(await page.getByRole('link', { name: 'Test cases' }).getAttribute('href'), original[1]);
      assert.match(await footer(), /fictional pricing test/);
      await page.getByRole('radio', { name: 'Boundary' }).check();
      await page.getByRole('button', { name: 'Reset', exact: true }).click();
      assert.match(await footer(), /fictional pricing test/);
      assert.equal(await page.getByRole('link', { name: 'Pricing fixture' }).getAttribute('href'), original[0]);
      assert.equal(await page.locator('#verdict').textContent(), 'regression_observed');
      await page.close();
      console.log('Bugbix demo regression passed at ' + width + 'px');
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });

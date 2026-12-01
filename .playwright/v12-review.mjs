import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const require = createRequire(import.meta.url);
const base = new URL(process.argv[2]);
const captureRoot = '.playwright/v12-captures';
await mkdir(captureRoot, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ reducedMotion: 'reduce' });
const errors = [];
const external = new Set();
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
page.on('requestfailed', request => errors.push(request.url() + ': ' + request.failure()?.errorText));
page.on('response', response => { if (response.status() >= 400) errors.push(response.status() + ': ' + response.url()); });
page.on('request', request => {
  const url = new URL(request.url());
  if (['http:', 'https:'].includes(url.protocol) && url.origin !== base.origin) external.add(url.href);
});
const checks = [];
const targets = ['overview', 'infrastructure-engine', 'compute', 'operating-systems', 'linux-networking', 'security', 'aws-comparison', 'system', 'engineering'];
const viewports = [1920, 1440, 1024, 768, 390, 320];
const routeFor = locale => new URL(locale === 'en' ? 'en/' : '', base);
const axePath = require.resolve('axe-core/axe.min.js');

try {
  for (const locale of ['ja', 'en']) {
    const route = routeFor(locale);
    for (const width of viewports) {
      await page.setViewportSize({ width, height: 960 });
      assert.equal((await page.goto(route.href, { waitUntil: 'networkidle' })).status(), 200);
      assert.equal(await page.locator('html').getAttribute('lang'), locale);
      const cardModel = await page.evaluate(() => ({
        guestFamilies: [...document.querySelectorAll('.guest-family')].map(node => [node.dataset.guestFamily, node.querySelectorAll('.guest-card').length]),
        guestStatuses: [...document.querySelectorAll('.guest-card .guest-status')].map(node => node.dataset.techStatus),
        mappings: [...document.querySelectorAll('.infrastructure-mapping tbody .status')].map(node => node.dataset.techStatus),
        tech: document.querySelectorAll('.responsibility-card').length,
        gallery: document.querySelectorAll('.shot-placeholder').length,
        targetIds: [...document.querySelectorAll('.interview-nav a')].map(node => node.hash.slice(1)),
        logos: [...new Set([...document.querySelectorAll('img.brand-mark')].map(img => img.dataset.brand))].sort(),
      }));
      assert.deepEqual(cardModel.guestFamilies, [['linux', 8], ['windows', 2], ['custom', 3]]);
      assert.equal(cardModel.guestStatuses.length, 13);
      assert.ok(cardModel.guestStatuses.every(status => status === 'pending-verification'));
      assert.equal(cardModel.mappings.length, 16);
      assert.equal(cardModel.tech, 7);
      assert.equal(cardModel.gallery, 13);
      assert.deepEqual(cardModel.targetIds, targets);
      assert.deepEqual(cardModel.logos, ['AlmaLinux OS', 'Debian', 'Git', 'Linux', 'QEMU']);
      checks.push(cardModel);
      const layout = await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map(node => node.id);
        const missing = [...document.querySelectorAll('a[href^="#"]')].map(node => node.hash.slice(1)).filter(id => !ids.includes(id));
        const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
        const overflows = [...document.querySelectorAll('.architecture-stack svg[role="img"], .engine-detail-machine svg[role="img"]')]
          .filter(node => node.getClientRects().length).flatMap(svg => [...svg.querySelectorAll('text')].filter(text => {
            const frame = (text.parentElement.localName === 'g' ? text.parentElement.querySelector(':scope > rect')?.getBBox() : null) ?? svg.viewBox.baseVal;
            const box = text.getBBox();
            return box.x + .5 < frame.x || box.x + box.width - .5 > frame.x + frame.width;
          }).map(node => node.textContent));
        return { missing, duplicates, overflows, scrollWidth: document.documentElement.scrollWidth };
      });
      assert.deepEqual(layout, { missing: [], duplicates: [], overflows: [], scrollWidth: width }, JSON.stringify({ locale, width, ...layout }));
      assert.equal(await page.locator('.diagram:visible').count(), 8);
      if (width === 1440 || width === 390) {
        await page.addScriptTag({ path: axePath });
        const violations = await page.evaluate(async () => {
          const result = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
          return result.violations.map(item => [item.id, item.nodes.map(node => node.target)]);
        });
        assert.deepEqual(violations, [], JSON.stringify({ locale, width, violations }));
      }
      console.log(`${locale} ${width}px: bilingual content, anchors, diagrams and width passed`);
    }

    const shortcut = page.locator('.technical-link');
    await shortcut.focus();
    await page.keyboard.press('Enter');
    assert.equal(new URL(page.url()).hash, '#technical-overview');
    for (const id of targets) {
      await page.locator(`.interview-nav a[href="#${id}"]`).click();
      assert.equal(new URL(page.url()).hash, '#' + id);
    }
    for (const id of ['guests-linux', 'guests-windows', 'guests-custom', 'image-formats-heading']) {
      await page.locator(`.guest-category-nav a[href="#${id}"]`).click();
      assert.equal(new URL(page.url()).hash, '#' + id);
    }
    for (const selector of ['.responsibility-card details', '.engine-detail-machine details', '.engine-detail-linux details:nth-child(2)', '#compute .engine-disclosures details:nth-child(2)']) {
      const details = page.locator(selector).first();
      await details.locator('summary').focus();
      await page.keyboard.press('Enter');
      assert.equal(await details.getAttribute('open'), '');
      await page.keyboard.press('Enter');
      assert.equal(await details.getAttribute('open'), null);
    }
    const mobileMenu = page.locator('.mobile-menu summary');
    await mobileMenu.focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('.mobile-menu[open]').count(), 1);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.mobile-menu[open]').count(), 0);
    await page.locator('[data-filter="networking"]').click();
    assert.equal(await page.locator('[data-filter="networking"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('[data-service]:visible').count(), await page.locator('[data-service="networking"]').count());
    await page.locator('[data-service="networking"] summary').first().click();
    assert.equal(await page.locator('[data-service="networking"][open]').count(), 1);

    const resources = await page.evaluate(() => [...document.querySelectorAll('a[href],img[src],link[rel="stylesheet"],link[rel="icon"],script[src],meta[property="og:image"]')]
      .map(node => new URL(node.getAttribute('src') || node.getAttribute('href') || node.content, location.href))
      .filter(url => url.origin === location.origin || url.hostname === 'imesh12.github.io')
      .map(url => url.pathname));
    for (const asset of new Set(resources)) {
      assert.ok(asset.startsWith(base.pathname), asset);
      assert.equal((await page.request.get(new URL(asset, base).href)).status(), 200, asset);
    }
    await page.locator(`.language a[lang="${locale === 'ja' ? 'en' : 'ja'}"]`).click();
    assert.equal(await page.locator('html').getAttribute('lang'), locale === 'ja' ? 'en' : 'ja');
  }
  for (const model of checks) assert.deepEqual(model, checks[0]);

  const fixture = await browser.newPage();
  await fixture.route(base.href, async route => {
    const original = await route.fetch();
    const asset = new URL('branding/share.png', base).pathname;
    const html = (await original.text()).replace('<div class="shot-placeholder"', `<a class="screenshot-link" href="${asset}" data-screenshot data-title="QA fixture"><img src="${asset}" alt="QA fixture"></a><div hidden class="shot-placeholder"`);
    await route.fulfill({ response: original, body: html });
  });
  await fixture.goto(base.href);
  const opener = fixture.locator('[data-screenshot]');
  await opener.focus();
  await fixture.keyboard.press('Enter');
  assert.equal(await fixture.locator('dialog[open]').count(), 1);
  await fixture.keyboard.press('Escape');
  assert.equal(await fixture.locator('dialog[open]').count(), 0);
  assert.ok(await opener.evaluate(node => node === document.activeElement));
  await fixture.close();

  for (const [locale, route] of [['ja', routeFor('ja')], ['en', routeFor('en')]]) {
    await page.setViewportSize({ width: 1440, height: 1230 });
    await page.goto(route.href, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `${captureRoot}/${locale}-hero.png` });
    await page.locator('img.brand-mark').evaluateAll(images => images.forEach(image => { image.loading = 'eager'; }));
    await page.waitForFunction(() => [...document.querySelectorAll('img.brand-mark')].every(image => image.complete && image.naturalWidth > 0));
    if (locale === 'en') {
      await page.screenshot({ path: `${captureRoot}/full-desktop.jpg`, fullPage: true, type: 'jpeg', quality: 86 });
      for (const [id, filename] of [
        ['infrastructure-engine', 'infrastructure-engine'], ['compute', 'ec2-architecture'], ['operating-systems', 'os-catalog'],
        ['machine-images', 'ami-workflow'], ['linux-networking', 'linux-networking'],
      ]) {
        await page.locator('#' + id).evaluate(node => node.scrollIntoView({ block: 'start' }));
        await page.screenshot({ path: `${captureRoot}/${filename}.png` });
      }
      await page.addStyleTag({ content: 'header, .site-header { position: static !important; }' });
      await page.locator('.guest-families').screenshot({ path: `${captureRoot}/os-catalog-full.png` });
    } else {
      await page.setViewportSize({ width: 390, height: 940 });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `${captureRoot}/full-mobile.jpg`, fullPage: true, type: 'jpeg', quality: 86 });
      await page.locator('#compute').evaluate(node => node.scrollIntoView({ block: 'start' }));
      await page.screenshot({ path: `${captureRoot}/mobile-compute.png` });
    }
  }
  assert.deepEqual(errors, []);
  assert.deepEqual([...external], []);
  console.log('Passed all same-site links, logo loading, axe WCAG A/AA, keyboard interactions, screenshot viewer fixture and external-request checks. Captures saved.');
} finally {
  await browser.close();
}

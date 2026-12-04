// Browser review for the CloudLab portfolio (v1.4.0 structure).
// Usage: node .playwright/v12-review.mjs http://localhost:4321/cloudlab-page/
import assert from 'node:assert/strict';
import { mkdir, readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const require = createRequire(import.meta.url);
const base = new URL(process.argv[2]);
const SITE = process.env.CLOUDLAB_EXPECTED_SITE || 'https://imesh12.github.io';
const captureRoot = '.playwright/v140-captures';
await mkdir(captureRoot, { recursive: true });

// Production base path must be the new repository name, and the build must not mention the old one.
assert.equal(base.pathname, '/cloudlab-page/', 'run the review against the /cloudlab-page/ base path');
async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(path)); else out.push(path);
  }
  return out;
}
for (const file of (await walk('dist')).filter(name => /\.(html|css|js|svg|txt|xml|json)$/.test(name))) {
  assert.ok(!(await readFile(file, 'utf8')).includes('cloudlab-portfolio'), `stale base path in ${file}`);
}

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

// Section ids in page order. Showcase is present because v1.3.0 ships 7 approved, privacy-reviewed
// screenshots embedded throughout the sections above it (nav includes Showcase as a result).
const sectionOrder = ['overview', 'services', 'architecture', 'infrastructure-engine', 'showcase', 'engineering', 'roadmap', 'developer'];
const domains = ['engine-compute', 'engine-images', 'engine-linux', 'engine-security', 'engine-control'];
const viewports = [1920, 1440, 1024, 768, 390, 320];
const routeFor = locale => new URL(locale === 'en' ? 'en/' : '', base);
const axePath = require.resolve('axe-core/axe.min.js');
const checks = [];
// Catalog resource -> AWS concept row in the Infrastructure Engine tables. Runtime status must agree.
const runtimePairs = [
  ['EC2-style compute', 'Amazon EC2'], ['Docker sandbox', 'Docker sandbox'], ['AMI', 'Amazon Machine Image'], ['VPC', 'Amazon VPC'], ['Subnets', 'Subnet'], ['Route tables', 'Route table'],
  ['Elastic Network Interfaces', 'Elastic network interface (ENI)'], ['Internet Gateway', 'Internet Gateway'], ['NAT Gateway', 'NAT Gateway'], ['Elastic IP', 'Elastic IP'],
  ['DNS / Route 53', 'DNS and Route 53'], ['Security Groups', 'Security Group'], ['Network ACLs', 'Network ACL'],
  ['VPN / Virtual Private Gateway', 'VPN'], ['Public access / SSH', 'SSH access'], ['Storage / volumes', 'Amazon EBS'],
  ['S3 / SQS / SNS', 'Amazon S3, SQS and SNS'], ['IAM', 'AWS IAM'], ['AWS CloudFormation', 'AWS CloudFormation'],
];

async function headerOffset(p) { return p.evaluate(() => document.querySelector('.header').getBoundingClientRect().height); }

try {
  for (const locale of ['ja', 'en']) {
    const route = routeFor(locale);
    for (const width of viewports) {
      await page.setViewportSize({ width, height: 960 });
      assert.equal((await page.goto(route.href, { waitUntil: 'networkidle' })).status(), 200);
      assert.equal(await page.locator('html').getAttribute('lang'), locale);

      const model = await page.evaluate(() => {
        const label = n => (n?.dataset.resource ?? '');
        const services = [...document.querySelectorAll('#catalog-results [data-resource]')].map(n => ({
          name: label(n), future: n.hasAttribute('data-future'),
          model: n.dataset.modelStatus ?? null,
          runtime: n.dataset.runtimeStatus ?? null,
        }));
        const mapping = Object.fromEntries([...document.querySelectorAll('.infrastructure-mapping tbody tr[data-aws-concept]')].map(tr => [tr.dataset.awsConcept, tr.dataset.techStatus]));
        return {
          guestFamilies: [...document.querySelectorAll('.guest-family')].map(node => [node.dataset.guestFamily, node.querySelectorAll('.guest-card').length]),
          guestStatuses: [...document.querySelectorAll('.guest-card')].map(node => node.dataset.guestStatus),
          services, mapping,
          mappingCount: Object.keys(mapping).length,
          responsibilityCards: document.querySelectorAll('.responsibility-card').length,
          showcaseCards: document.querySelectorAll('.showcase-card').length,
          placeholders: document.querySelectorAll('.shot-placeholder').length,
          evidenceNote: document.querySelectorAll('.evidence-note').length,
          showcaseSection: document.querySelectorAll('#showcase').length,
          evidenceLinks: document.querySelectorAll('.evidence-index a').length,
          embeddedScreenshots: document.querySelectorAll('[data-screenshot] img').length,
          screenshotSources: [...document.querySelectorAll('[data-screenshot] img')].map(node => node.getAttribute('src')),
          targetLayers: document.querySelectorAll('#target-architecture .target-layers li').length,
          targetDomains: document.querySelectorAll('#target-architecture .target-domains li').length,
          targetDestinations: document.querySelectorAll('#target-architecture .target-destinations li').length,
          progress: Object.fromEntries([...document.querySelectorAll('[data-progress-domain]')].map(node => [node.dataset.progressDomain, node.dataset.developmentStage])),
          numericProgress: document.querySelectorAll('#development-progress progress, #development-progress [role="progressbar"]').length,
          roadmapMilestones: document.querySelectorAll('.roadmap > li').length,
          quickReferenceLinks: document.querySelectorAll('#aws-comparison tbody a[href^="#service-"]').length,
          domainIds: [...document.querySelectorAll('.engine-index a')].map(node => node.hash.slice(1)),
          // Hero now carries id="hero" too (the evidence index's "Management console" link targets it),
          // but it was never one of the nav-driven page sections, so it's excluded here as before.
          sectionIds: [...document.querySelectorAll('main > section[id], main > .band-surface > section[id]')].map(node => node.id).filter(id => id !== 'hero'),
          navIds: [...document.querySelectorAll('.desktop-nav a')].map(node => node.hash.slice(1)),
          mobileNavIds: [...document.querySelectorAll('.mobile-menu nav a')].map(node => node.hash.slice(1)),
          footerNavIds: [...document.querySelectorAll('.footer-main nav a')].map(node => node.hash.slice(1)),
          legend: document.querySelectorAll('.status-legend').length,
          legendDefinitions: document.querySelectorAll('.status-definitions > div').length,
          logos: [...new Set([...document.querySelectorAll('img.brand-mark')].map(img => img.dataset.brand))].sort(),
          diagrams: document.querySelectorAll('.diagram').length,
          corePaths: document.querySelectorAll('#system [data-core-path]').length,
          coreChips: [...document.querySelectorAll('#system .core-chips li')].map(n => n.textContent.trim()).filter(t => ['QEMU/KVM', 'Python network broker', 'nftables', 'conntrack', 'Docker Engine', 'LocalStack'].includes(t)),
          releases: [...document.querySelectorAll('.release-roadmap > li')].map(n => n.dataset.release),
          milestoneSegments: [document.querySelectorAll('.milestone-segments span').length, ...['reported', 'active', 'upcoming'].map(k => document.querySelectorAll('.milestone-segments [data-segment="' + k + '"]').length)],
          oldSections: ['capabilities', 'technology', 'technical-overview', 'aws-technology-mapping'].filter(id => document.getElementById(id)),
        };
      });
      assert.deepEqual(model.guestFamilies, [['linux', 8], ['windows', 2], ['custom', 3]]);
      assert.equal(model.guestStatuses.length, 13);
      assert.ok(model.guestStatuses.every(status => status === 'pending-verification'), 'no guest OS may be promoted without evidence');
      assert.equal(model.services.filter(s => !s.future).length, 28);
      assert.equal(model.services.filter(s => s.future).length, 11);
      assert.ok(model.services.filter(s => s.future).every(s => s.model === null && s.runtime === null), 'future services carry no model/runtime chips');
      assert.equal(model.mappingCount, 22);
      assert.equal(model.responsibilityCards, 10);
      // No legacy gallery/placeholder markup, no fallback evidence-note; a real Showcase section instead.
      assert.deepEqual([model.showcaseCards, model.placeholders, model.evidenceNote, model.showcaseSection], [0, 0, 0, 1]);
      // The Showcase section is a compact evidence index (one link per primary location), not a duplicate gallery.
      assert.equal(model.evidenceLinks, 5, 'evidence index links to all 5 embedded-screenshot locations');
      // All 7 approved, privacy-reviewed screenshots are embedded exactly once across the page.
      assert.equal(model.embeddedScreenshots, 7, 'all 7 approved screenshots are embedded exactly once');
      assert.deepEqual(model.screenshotSources.map(source => source.split('/').at(-1)).sort(), [
        'console-services.webp', 'ec2-ami-catalog.webp', 'ec2-create-key-pair.webp', 'ec2-key-pairs.webp',
        'ec2-launch-configuration.webp', 'ec2-launch-instance.webp', 'vpc-dashboard.webp',
      ]);
      assert.deepEqual([model.targetLayers, model.targetDomains, model.targetDestinations], [3, 6, 2]);
      assert.equal(model.corePaths, 4, 'core architecture shows four independent execution paths');
      assert.deepEqual(model.coreChips.sort(), ['Docker Engine', 'LocalStack', 'Python network broker', 'QEMU/KVM', 'conntrack', 'nftables'], 'core architecture names the selected technologies');
      assert.deepEqual(model.releases, ['v1', 'v2'], 'Version 1 and Version 2 are both presented');
      assert.deepEqual(model.milestoneSegments, [26, 6, 4, 16], 'milestone distribution counts only, no percentage');
      assert.deepEqual(model.progress, {
        console: 'foundation', compute: 'developing', images: 'partial', network: 'developing', security: 'developing',
        application: 'partial', advanced: 'partial', operations: 'partial', expansion: 'proposed',
      });
      assert.equal(model.numericProgress, 0, 'milestone-only data must not render a progress bar');
      assert.equal(model.roadmapMilestones, 2);
      assert.equal(model.quickReferenceLinks, 39);
      assert.equal(new Set(model.services.map(service => service.name)).size, 39, 'one primary explanation per service');
      assert.doesNotMatch(await page.locator('main').textContent(), /pending verification|requires verification|unverified|確認待ち|確認中|要確認|確認が必要/i);
      const mainText = await page.locator('main').textContent();
      assert.doesNotMatch(mainText, /S1-\d{2}|STAGE_1|Phase 35|\bC1\b|\bH[1-4]\b|CLOUDLAB_STATE_DIR|\/home\/|\/mnt\/|C:\\/, 'no internal identifiers, findings or paths');
      assert.doesNotMatch(mainText, /\b\d{1,3}(\.\d+)?\s?%|完了率\s*\d/, 'no completion percentage');
      assert.match(mainText, /LocalStack/);
      assert.match(mainText, /Python/);
      assert.doesNotMatch(await page.title(), /互換を目指す/, 'the Japanese title must not imply AWS compatibility');
      assert.doesNotMatch(await page.locator('#vpc-dashboard-heading ~ p').first().textContent(), /Docker|ポート公開/, 'VPC caption does not describe Docker networking');
      assert.deepEqual(model.domainIds, domains);
      assert.deepEqual(model.sectionIds, sectionOrder, 'section order');
      assert.deepEqual(model.navIds, sectionOrder, 'header navigation order equals page order');
      assert.deepEqual(model.mobileNavIds, sectionOrder);
      assert.deepEqual(model.footerNavIds, sectionOrder);
      assert.equal(model.legend, 1);
      assert.equal(model.legendDefinitions, 9);
      assert.deepEqual(model.logos, ['AlmaLinux OS', 'Debian', 'Git', 'Linux', 'QEMU']);
      assert.deepEqual(model.oldSections, [], 'removed sections must not reappear');
      assert.equal(model.diagrams, 14, 'seven SVG diagrams; each has a compact variant (R3 added compact security and lifecycle)');

      // One source of truth: the catalog's runtime chip equals the Engine table status; no unexpected promotions.
      const byName = Object.fromEntries(model.services.map(s => [s.name, s]));
      for (const [resource, concept] of runtimePairs) assert.equal(byName[resource].runtime, model.mapping[concept], `${resource} runtime vs ${concept}`);
      assert.deepEqual(model.services.filter(s => s.runtime === 'recorded').map(s => s.name).sort(), ['Key Pairs'], 'no VM or SSH runtime is promoted to recorded');
      assert.deepEqual([byName['NAT Gateway'].model, byName['NAT Gateway'].runtime], ['metadata', 'selected']);
      assert.deepEqual([byName.VPC.model, byName.VPC.runtime], ['metadata', 'selected']);
      assert.deepEqual([byName['Security Groups'].model, byName['Security Groups'].runtime], ['partial', 'selected']);
      assert.deepEqual([byName['EC2-style compute'].model, byName['EC2-style compute'].runtime], ['recorded', 'selected']);
      for (const name of ['Transit Gateway', 'IAM', 'Elastic Load Balancing', 'AWS CloudFormation', 'CloudWatch-style monitoring']) assert.equal(byName[name].model, 'partial', name + ' keeps its recorded partial implementation');
      for (const name of ['S3 / SQS / SNS', 'Docker sandbox', 'DNS / Route 53', 'Network ACLs']) assert.ok(byName[name], name + ' is in the catalog');
      checks.push({ ...model, services: model.services.map(s => [s.name, s.model, s.runtime]) });

      const layout = await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map(node => node.id);
        const missing = [...document.querySelectorAll('a[href^="#"]')].map(node => node.hash.slice(1)).filter(id => id && !ids.includes(id));
        const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
        const overflows = [...document.querySelectorAll('.architecture-stack svg[role="img"], .engine-domain svg[role="img"]')]
          .filter(node => node.getClientRects().length).flatMap(svg => [...svg.querySelectorAll('text')].filter(text => {
            const frame = (text.parentElement.localName === 'g' ? text.parentElement.querySelector(':scope > rect')?.getBBox() : null) ?? svg.viewBox.baseVal;
            const box = text.getBBox();
            return box.x + .5 < frame.x || box.x + box.width - .5 > frame.x + frame.width;
          }).map(node => node.textContent));
        const wide = [...document.querySelectorAll('main *')].filter(el => el.getClientRects().length && el.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && !el.closest('.table-wrap, svg')).map(el => el.className || el.tagName).slice(0, 5);
        return { missing, duplicates, overflows, wide, scrollWidth: document.documentElement.scrollWidth };
      });
      assert.deepEqual(layout, { missing: [], duplicates: [], overflows: [], wide: [], scrollWidth: width }, JSON.stringify({ locale, width, ...layout }));
      assert.equal(await page.locator('.diagram:visible').count(), 7);
      if (width === 1440 || width === 390 || width === 1024) {
        await page.addScriptTag({ path: axePath });
        const violations = await page.evaluate(async () => {
          const result = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
          return result.violations.map(item => [item.id, item.nodes.map(node => node.target)]);
        });
        assert.deepEqual(violations, [], JSON.stringify({ locale, width, violations }));
      }
      console.log(`${locale} ${width}px: content model, status consistency, nav order, anchors, diagrams and width passed`);
    }

    // Metadata for the GitHub Pages base path.
    const meta = await page.evaluate(() => ({
      canonical: document.querySelector('link[rel=canonical]').href,
      alternates: Object.fromEntries([...document.querySelectorAll('link[rel=alternate]')].map(l => [l.hreflang, l.href])),
      ogUrl: document.querySelector('meta[property="og:url"]').content,
      ogImage: document.querySelector('meta[property="og:image"]').content,
      title: document.title,
    }));
    const ja = SITE + base.pathname; const en = ja + 'en/';
    assert.equal(meta.canonical, locale === 'ja' ? ja : en);
    assert.deepEqual(meta.alternates, { ja, en, 'x-default': ja });
    assert.equal(meta.ogUrl, locale === 'ja' ? ja : en);
    assert.equal(meta.ogImage, ja + 'branding/share.png');

    // Navigation: hero shortcut, footer links, domain index (with anchor offset), guest nav, mobile menu.
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(route.href, { waitUntil: 'networkidle' });
    await page.locator('.technical-link').focus();
    await page.keyboard.press('Enter');
    assert.equal(new URL(page.url()).hash, '#infrastructure-engine');
    for (const id of sectionOrder) {
      await page.locator(`.desktop-nav a[href="#${id}"]`).click();
      assert.equal(new URL(page.url()).hash, '#' + id);
    }
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
    const header = await headerOffset(page);
    for (const id of domains) {
      await page.locator(`.engine-index a[href="#${id}"]`).click();
      assert.equal(new URL(page.url()).hash, '#' + id);
      const top = await page.locator('#' + id).evaluate(node => node.getBoundingClientRect().top);
      assert.ok(top >= header - 2 && top < 260, `anchor offset for ${id}: ${top}`);
    }
    for (const id of ['guests-linux', 'guests-windows', 'guests-custom', 'image-formats-heading']) {
      await page.locator(`.guest-category-nav a[href="#${id}"]`).click();
      assert.equal(new URL(page.url()).hash, '#' + id);
    }
    // Targets inside the Engine must clear both the sticky header and the sticky domain index.
    const clearance = await page.locator('.engine-index').evaluate(node => node.getBoundingClientRect().bottom);
    for (const id of ['guests-linux', 'image-formats-heading', 'machine-images', 'provisioning', 'linux-networking']) {
      await page.evaluate(target => { location.hash = '#' + target; }, id);
      await page.waitForTimeout(150);
      const top = await page.locator('#' + id).evaluate(node => node.getBoundingClientRect().top);
      assert.ok(top >= clearance - 2, `${id} hidden behind sticky navigation (top ${top}, clearance ${clearance})`);
    }
    for (const selector of ['.responsibility-card details', '.engine-detail-machine details', '.engine-detail-linux details:nth-child(2)', '#engine-compute .engine-disclosures details:nth-child(2)',
      '.provisioning-details', '.domain-mapping', '.stack-details', '.compare-view', '.future-group', '.progress-method']) {
      const details = page.locator(selector).first();
      const wasOpen = await details.evaluate(node => node.open);
      await details.locator('> summary, summary').first().focus();
      await page.keyboard.press('Enter');
      assert.equal(await details.evaluate(node => node.open), !wasOpen, selector);
      await page.keyboard.press('Enter');
      assert.equal(await details.evaluate(node => node.open), wasOpen, selector);
    }

    // Service filtering, including the collapsed future-services group.
    await page.locator('[data-filter="networking"]').click();
    assert.equal(await page.locator('[data-filter="networking"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('[data-service]:visible').count(), await page.locator('[data-service="networking"]').count());
    await page.locator('[data-filter="roadmap"]').click();
    assert.equal(await page.locator('[data-service]:visible').count(), 11);
    await page.locator('[data-filter="all"]').click();
    assert.equal(await page.locator('.future-group').evaluate(node => node.open), false);
    await page.locator('.catalog-group:not(.future-group) > summary').nth(1).click();
    await page.locator('[data-service="networking"] summary').first().click();
    assert.equal(await page.locator('[data-service="networking"][open]').count(), 1);
    await page.locator('[data-filter="networking"]').click();
    const quickReference = page.locator('#aws-comparison');
    await quickReference.locator('summary').click();
    await quickReference.locator('a[href="#service-aws-cloudformation"]').click();
    assert.equal(new URL(page.url()).hash, '#service-aws-cloudformation');
    assert.equal(await page.locator('#service-aws-cloudformation').evaluate(node => node.open && !node.hidden), true);
    assert.equal(await page.locator('#service-aws-cloudformation').evaluate(node => node.closest('.catalog-group').open), true, 'deep link opens its category group');
    await quickReference.locator('a[href="#service-terraform"]').click();
    assert.equal(await page.locator('.future-group').evaluate(node => node.open && !node.hidden), true, 'deep link opens the Version 2 group');

    // Mobile menu: Enter opens, Escape closes, a link navigates and closes it.
    await page.setViewportSize({ width: 390, height: 844 });
    const mobileMenu = page.locator('.mobile-menu summary');
    await mobileMenu.focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('.mobile-menu[open]').count(), 1);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.mobile-menu[open]').count(), 0);
    await mobileMenu.click();
    await page.locator('.mobile-menu nav a[href="#services"]').click();
    assert.equal(new URL(page.url()).hash, '#services');
    assert.equal(await page.locator('.mobile-menu[open]').count(), 0);

    const resources = await page.evaluate(() => [...document.querySelectorAll('a[href],img[src],link[rel="stylesheet"],link[rel="icon"],script[src],meta[property="og:image"]')]
      .map(node => new URL(node.getAttribute('src') || node.getAttribute('href') || node.content, location.href))
      .filter(url => url.origin === location.origin || url.hostname === 'imesh12.github.io')
      .map(url => url.pathname));
    for (const asset of new Set(resources)) {
      assert.ok(asset.startsWith(base.pathname), asset);
      assert.equal((await page.request.get(new URL(asset, base).href)).status(), 200, asset);
    }
    const brokenImages = await page.evaluate(() => [...document.images].filter(img => !img.closest('dialog') && img.complete && img.naturalWidth === 0).map(img => img.src));
    assert.deepEqual(brokenImages, []);
    await page.locator(`.language a[lang="${locale === 'ja' ? 'en' : 'ja'}"]`).click();
    assert.equal(await page.locator('html').getAttribute('lang'), locale === 'ja' ? 'en' : 'ja');
  }
  for (const model of checks) assert.deepEqual(model, checks[0], 'Japanese and English must carry the same structure and statuses');

  // Native navigation and disclosures with JavaScript disabled.
  for (const locale of ['ja', 'en']) {
    const plain = await browser.newPage({ javaScriptEnabled: false, reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
    await plain.goto(routeFor(locale).href, { waitUntil: 'load' });
    assert.equal(await plain.locator('[data-service]').count(), 39, 'all services remain readable');
    assert.equal(await plain.locator('[data-filters]').evaluate(node => node.hidden), true, 'filters are hidden without JavaScript');
    await plain.locator('.engine-index a[href="#engine-linux"]').click();
    assert.equal(new URL(plain.url()).hash, '#engine-linux');
    const summary = plain.locator('.provisioning-details summary');
    await summary.click();
    assert.equal(await plain.locator('.provisioning-details').evaluate(node => node.open), true);
    await plain.locator('.footer-main nav a[href="#roadmap"]').click();
    assert.equal(new URL(plain.url()).hash, '#roadmap');
    await plain.close();
  }

  // Screenshot viewer, tested with an injected fixture while no approved screenshots exist.
  const fixture = await browser.newPage();
  await fixture.route(base.href, async route => {
    const original = await route.fetch();
    const asset = new URL('branding/share.png', base).pathname;
    const html = (await original.text()).replace('</main>', `<a class="screenshot-link" href="${asset}" data-screenshot data-title="QA fixture"><img src="${asset}" alt="QA fixture"></a></main>`);
    await route.fulfill({ response: original, body: html });
  });
  await fixture.goto(base.href);
  // Disambiguate from the real embedded screenshots now present on the production page (strict-mode safe).
  const opener = fixture.locator('[data-screenshot][data-title="QA fixture"]');
  await opener.focus();
  await fixture.keyboard.press('Enter');
  assert.equal(await fixture.locator('dialog[open]').count(), 1);
  await fixture.keyboard.press('Escape');
  assert.equal(await fixture.locator('dialog[open]').count(), 0);
  assert.ok(await opener.evaluate(node => node === document.activeElement));
  await fixture.close();

  // Screenshot viewer against a real embedded screenshot (the hero capture), not just the synthetic fixture.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(routeFor('ja').href, { waitUntil: 'networkidle' });
  const heroShot = page.locator('.hero-visual [data-screenshot]');
  const heroAlt = await heroShot.locator('img').getAttribute('alt');
  await heroShot.focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('dialog[open]').count(), 1);
  assert.equal(await page.locator('dialog[open] img').getAttribute('alt'), heroAlt, 'viewer shows the real screenshot, matching alt text');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('dialog[open]').count(), 0);
  assert.ok(await heroShot.evaluate(node => node === document.activeElement), 'focus restored to the real screenshot opener');

  // Captures from the production build (kept local, not published).
  for (const [locale, route] of [['ja', routeFor('ja')], ['en', routeFor('en')]]) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(route.href, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `${captureRoot}/${locale}-hero-1440.png` });
    await page.addStyleTag({ content: 'header, .header { position: static !important; } .engine-index { position: static !important; } .skip-link:not(:focus) { visibility: hidden; }' });
    for (const id of ['overview', 'services', 'architecture', 'target-architecture', 'infrastructure-engine', 'engine-compute', 'engine-images', 'engine-linux', 'engine-security', 'engine-control', 'showcase', 'engineering', 'roadmap', 'development-progress', 'developer']) {
      await page.locator('#' + id).screenshot({ path: `${captureRoot}/${locale}-${id}-1440.png` });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route.href, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `${captureRoot}/${locale}-hero-390.png` });
    await page.locator('.mobile-menu summary').click();
    await page.screenshot({ path: `${captureRoot}/${locale}-menu-390.png` });
    await page.keyboard.press('Escape');
    await page.addStyleTag({ content: 'header, .header { position: static !important; } .skip-link:not(:focus) { visibility: hidden; }' });
    for (const id of ['services', 'engine-compute', 'engine-images', 'engine-linux', 'showcase', 'engineering']) {
      await page.locator('#' + id).screenshot({ path: `${captureRoot}/${locale}-${id}-390.png` });
    }
  }
  assert.deepEqual(errors, []);
  assert.deepEqual([...external], []);
  console.log('Passed: base path and metadata, status consistency, nav order, domain index and anchor offsets, disclosures, JS-disabled navigation, conditional showcase, viewer fixture, axe WCAG A/AA, external-request checks. Captures saved.');
} finally {
  await browser.close();
}

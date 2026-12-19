const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const origin = 'http://localhost:' + (process.env.PORT || 3000);
const sizes = [
  [1920, 1080],
  [1440, 900],
  [1280, 720],
  [768, 1024],
  [390, 844],
];
const errors = [];

async function visit(page, path) {
  const response = await page.goto(path);
  assert.equal(response.status(), 200, path);
  await page.evaluate(() => document.fonts.ready);
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    'Débordement sur ' + path + ' à ' + page.viewportSize().width,
  );
}

async function links(page) {
  const routes = new Set(['/']);
  const anchors = new Set();
  const ids = new Map();
  for (const path of routes) {
    await visit(page, path);
    ids.set(
      path,
      await page.locator('[id]').evaluateAll((list) => list.map((el) => el.id)),
    );
    const urls = await page
      .locator('a[href]')
      .evaluateAll((list) =>
        list.map((a) => new URL(a.getAttribute('href'), document.baseURI).href),
      );
    for (const href of urls) {
      const url = new URL(href);
      if (url.origin !== origin) continue;
      routes.add(url.pathname + url.search);
      if (url.hash) anchors.add(href);
    }
  }
  for (const href of anchors) {
    const url = new URL(href);
    assert.ok(
      ids
        .get(url.pathname + url.search)
        .includes(decodeURIComponent(url.hash.slice(1))),
      href,
    );
  }
  console.log(routes.size, 'pages,', anchors.size, 'ancres');
}

async function navigation(page, touch) {
  const mobile = page.locator('#mobile');
  const trigger = page.locator('.site-header .trigger').first();
  const expanded = async (value) =>
    assert.equal(await trigger.getAttribute('aria-expanded'), String(value));
  if (touch) {
    await mobile.tap();
    await trigger.tap();
    await expanded(true);
    await trigger.tap();
    await expanded(false);
    await mobile.tap();
    assert.equal(await mobile.getAttribute('aria-expanded'), 'false');
    await mobile.tap();
    const arrow = page.locator('[aria-controls="menu-recherche"]');
    const link = page.locator('.fallback[href="/recherche"]');
    assert.equal(await arrow.innerText(), '');
    const box = await arrow.boundingBox();
    const label = await link.boundingBox();
    assert.ok(box.width >= 56 && box.height >= 56);
    assert.ok(label.x + label.width <= box.x);
    await arrow.tap({ position: { x: 2, y: 3 } });
    assert.equal(await arrow.getAttribute('aria-expanded'), 'true');
    await trigger.tap();
    await expanded(true);
    assert.equal(await arrow.getAttribute('aria-expanded'), 'false');
    await trigger.tap();
    await link.tap({ position: { x: Math.floor(label.width) - 2, y: 24 } });
    await page.waitForURL('**/recherche');
    await visit(page, '/');
    return;
  }
  await trigger.hover();
  await expanded(true);
  const resources = page.locator('.site-header .trigger').nth(1);
  await resources.hover();
  await expanded(false);
  assert.equal(await resources.getAttribute('aria-expanded'), 'true');
  await page.mouse.click(10, page.viewportSize().height - 10);
  assert.equal(await resources.getAttribute('aria-expanded'), 'false');
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expanded(true);
  await page.keyboard.press('Tab');
  assert.ok(await page.locator('.panel a:focus').count());
  await page.keyboard.press('Escape');
  await expanded(false);
  assert.ok(await trigger.evaluate((t) => t === document.activeElement));
}

async function directory(page) {
  await visit(page, '/annuaire');
  const profiles = page.locator('.profile');
  const all = await profiles.allTextContents();
  assert.ok(all.length > 1);
  const q = page.locator('[name=q]');
  const topic = page.locator('[name=topic]');
  const submit = async () => {
    await Promise.all([page.waitForNavigation(), q.press('Enter')]);
  };
  await page.locator('[name=sort]').selectOption('desc');
  await submit();
  assert.deepEqual(await profiles.allTextContents(), all.reverse());
  await topic.selectOption('Données personnelles');
  await submit();
  assert.ok(
    (await profiles.count()) > 0 && (await profiles.count()) < all.length,
  );
  for (const item of await profiles.allTextContents())
    assert.match(item, /Données personnelles/);
  await q.fill('002');
  await submit();
  assert.equal(await profiles.count(), 1);
  await page.locator('main a[href^="/annuaire/"]').first().click();
  assert.match(page.url(), /annuaire\/002$/);
  assert.match(await page.locator('main').innerText(), /communs numériques/);
  await page.goBack();
  await q.fill('zzz000');
  await submit();
  assert.equal(await profiles.count(), 0);
  assert.match(await page.locator('main').innerText(), /aucun/i);
}

async function check(browser, width, height, javaScriptEnabled = true) {
  const touch = width === 390;
  const page = await browser.newPage({
    colorScheme: 'dark',
    baseURL: origin,
    viewport: { width, height },
    isMobile: touch,
    hasTouch: touch,
    javaScriptEnabled,
    reducedMotion: width === 768 ? 'reduce' : 'no-preference',
  });
  page.setDefaultTimeout(5000);
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  await visit(page, '/');
  if (javaScriptEnabled) {
    const metrics = await page.evaluate(() => ({
      loadMs: Math.round(
        performance.getEntriesByType('navigation')[0].loadEventEnd,
      ),
      bytes: performance
        .getEntriesByType('resource')
        .reduce((n, r) => n + r.transferSize, 0),
      animations: document.getAnimations().length,
    }));
    console.log(width, metrics);
    if (width === 768) {
      assert.equal(metrics.animations, 0);
      const facade = page.locator('.temple g[transform]').first();
      assert.notEqual(
        await facade.evaluate((g) => getComputedStyle(g).transform),
        'none',
      );
    }
    await page.screenshot({
      path: 'build/captures/' + width + '.png',
      animations: 'disabled',
    });
    if (touch || width === 1440) await navigation(page, touch);
    const toggle = page.locator('#theme');
    assert.equal(
      await page.locator('html').getAttribute('data-theme'),
      'light',
    );
    await toggle.click();
    await page.reload();
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    await toggle.press('Enter');
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
    const stories = page.locator('.spotlight button');
    if (width <= 900) {
      const first = stories.first();
      if (touch) await first.tap();
      else await first.click();
      assert.equal(await first.getAttribute('aria-expanded'), 'false');
      assert.equal(await page.locator('.summary:visible').count(), 0);
      await first.press('Enter');
      assert.equal(await first.getAttribute('aria-expanded'), 'true');
      assert.ok(await page.locator('#story-0').isVisible());
    }
    await stories.nth(1).click();
    assert.equal(await stories.nth(1).getAttribute('aria-expanded'), 'true');
    assert.equal(
      await page.locator('.cover:visible').count(),
      width > 900 ? 3 : 1,
    );
    await stories.first().press('Enter');
    assert.ok(await page.locator('#story-0').isVisible());
    if (width === 1440) {
      const covers = page.locator('.covers .cover');
      for (const index of [1, 2, 1, 0]) {
        await covers
          .nth(index)
          .evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' }),
          );
        await page.locator('#story-' + index).waitFor();
        if (index === 1) {
          const left = page.locator('.stories');
          const before = (await covers.first().boundingBox()).y;
          await page.evaluate(() => window.scrollBy(0, 100));
          assert.ok(Math.abs((await left.boundingBox()).y - 110) < 2);
          assert.ok(
            Math.abs((await covers.first().boundingBox()).y - before + 100) < 2,
          );
        }
      }
    }
    const last = page.locator('.reveal').last();
    assert.equal(
      await last.evaluate((el) => el.classList.contains('pending')),
      width !== 768,
    );
    await last.scrollIntoViewIfNeeded();
    if (width !== 768) await page.locator('.reveal.visible').last().waitFor();
    await page.waitForFunction(
      () =>
        document.querySelector('.site-header.scrolled') &&
        getComputedStyle([...document.querySelectorAll('.reveal')].at(-1))
          .opacity === '1',
    );
    if (touch || width === 1440) await links(page);
  } else {
    assert.equal(await page.locator('.summary:visible').count(), 3);
    assert.ok(await page.locator('h1').isVisible());
    assert.ok(await page.locator('a[href="/annuaire"]:visible').count());
  }
  await directory(page);
  if (javaScriptEnabled && (width === 1440 || touch)) {
    await visit(page, '/annuaire');
    const profile = page.locator('.profile').first();
    await profile.hover();
    await profile.evaluate(async (el) => {
      await Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished));
    });
    const frame = await profile.boundingBox();
    const badge = await profile.locator('span').boundingBox();
    const arrow = await profile.locator('svg').boundingBox();
    assert.ok(badge.x >= frame.x + 8);
    assert.ok(arrow.x + arrow.width <= frame.x + frame.width - 8);
  }
  await visit(page, '/formations');
  if (width === 1440) {
    const button = page.locator('form button');
    await button.hover({ position: { x: 20, y: 12 } });
    await page.waitForFunction(() =>
      getComputedStyle(document.querySelector('form button')).backgroundImage.includes('radial-gradient'),
    );
    await page.locator('footer a[href="/contact"]').click();
    await page.waitForURL('**/contact');
    await page.goBack();
    await page.waitForURL('**/formations');
    assert.equal(await page.evaluate(() => scrollY), 0);
  }
  await page.locator('[name=level]').selectOption('M1');
  await page.locator('form button').click();
  await page.locator('svg a[aria-label^="Corse"]').click();
  assert.equal(await page.locator('.course').count(), 1);
  await visit(page, '/bibliographie');
  await page.locator('[name=kind]').selectOption('Thèses');
  await page.locator('form button').click();
  assert.equal(await page.locator('.reference').count(), 45);
  await visit(page, '/evenements');
  await page.locator('.collections a').last().click();
  assert.match(await page.locator('main').innerText(), /Aucune annonce/);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    console.log('Chrome', browser.version());
    for (const [width, height] of sizes) await check(browser, width, height);
    await check(browser, 390, 844, false);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();

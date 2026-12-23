'use strict';
/* [AD · D6.3] Opt-in offline learning prototype E2E test (?load=lazy&offline=1):
 *  - Default (no ?offline=1): disabled, 0 Service Workers, B7a default intact.
 *  - With ?load=lazy&offline=1:
 *    1. Pre-download 1 Grade-3 Math lesson (m3-mul-div) + 1 Grade-7 Math lesson (m7-rational).
 *    2. Verify Cache Storage holds ONLY public lesson JS files (0 /api/*, 0 PIN, 0 token, 0 profile).
 *    3. Go OFFLINE -> reopen m3-mul-div & m7-rational from cache -> continue studying -> save locally.
 *    4. Reconnect -> syncs progress to server EXACTLY ONCE (postCount === 1).
 *    5. Stale version cache (kl-offline-pack-v0) is purged and rejected.
 *    6. QuotaExceededError handled cleanly with friendly message, zero crash.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const L = require('./lib');

const SITE = 'https://offline-d63.test';
const PINS = 'An | 7 | 1111\nBinh | 3 | 2222\nBo me | bố mẹ | 9999\n';

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
    s.on('error', reject);
  });
}

async function main() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kl-d63-offline-'));
  const port = String(await freePort());
  const pinFile = path.join(dir, 'MA-PIN.txt');
  const keyFile = path.join(dir, 'API-KEY.txt');
  fs.writeFileSync(pinFile, PINS);

  const server = spawn('python3', [
    '-B', path.join(L.ROOT, 'serve-learning.py'),
    '--port', port,
    '--public-origin', SITE,
    '--gold-config', path.join(dir, 'gold-relay.json'),
    '--ai-config', path.join(dir, 'ai-providers.json'),
    '--family',
    '--pin-file', pinFile,
    '--key-file', keyFile,
    '--state-dir', path.join(dir, 'state')
  ]);
  let log = '';
  server.stderr.on('data', d => { log += d; });

  let browser;
  try {
    const origin = await new Promise((resolve, reject) => {
      server.once('exit', code => reject(new Error('serve-learning exited ' + code + ': ' + log)));
      server.stdout.on('data', d => { const m = d.toString().match(/http:\/\/127\.0\.0\.1:\d+/); if (m) resolve(m[0]); });
    });

    browser = await L.browserType().launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(() => { window.__KL_TIME_SCALE = 0.01; });

    let offline = false;
    let progressPostCount = 0;
    await ctx.route(SITE + '/**', async route => {
      const req = route.request();
      const url = new URL(req.url());
      if (offline && (url.pathname.startsWith('/lessons/') || url.pathname.startsWith('/api/'))) {
        return route.abort('internetdisconnected');
      }
      if (req.method() === 'PUT' && url.pathname === '/api/progress/u2') {
        progressPostCount++;
      }
      const headers = await req.allHeaders();
      if (req.method() !== 'GET') headers.origin = SITE;
      const res = await L.forward(origin + url.pathname + url.search, {
        method: req.method(), headers, body: req.postData() ?? undefined
      });
      await route.fulfill({
        status: res.status,
        contentType: res.headers.get('content-type') || undefined,
        body: Buffer.from(await res.arrayBuffer())
      });
    });

    const page = await ctx.newPage();
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));

    // 1. Default URL (no ?offline=1): offlinePack is OFF and 0 Service Workers registered
    await page.goto(SITE + '/?load=lazy');
    await page.waitForSelector('html[data-ready="1"]');
    const defCheck = await page.evaluate(async () => ({
      enabled: KL.offlinePack.enabled(),
      swCount: navigator.serviceWorker ? (await navigator.serviceWorker.getRegistrations()).length : 0
    }));
    assert.equal(defCheck.enabled, false, 'offlinePack must be OFF by default');
    assert.equal(defCheck.swCount, 0, 'Must NOT register any Service Worker');

    // 2. Opt-in ?load=lazy&offline=1 -> sign in as Binh (u2) and pre-download m3-mul-div + m7-rational
    await page.goto(SITE + '/?load=lazy&offline=1');
    await page.waitForSelector('html[data-ready="1"]');
    await page.click('[data-profile="u2"]');
    await page.fill('[data-role="family-pin"]', '2222');
    await page.click('[data-act="family-pin-go"]');
    await page.waitForSelector('.home, .today-card');
    await page.evaluate(async () => { await KL.goldSync.syncNow(); });

    // Seed a stale v0 cache to prove purgeStale cleans it
    const prefRes = await page.evaluate(async () => {
      await caches.open('kl-offline-pack-v0');
      const r3 = await KL.offlinePack.prefetch('m3-mul-div');
      const r7 = await KL.offlinePack.prefetch('m7-rational');
      const allCacheNames = await caches.keys();
      const c = await caches.open('kl-offline-pack-v1');
      const cachedUrls = (await c.keys()).map(r => new URL(r.url).pathname);
      return { r3, r7, allCacheNames, cachedUrls };
    });
    assert.equal(prefRes.r3.ok, true, 'prefetch m3-mul-div must succeed');
    assert.equal(prefRes.r7.ok, true, 'prefetch m7-rational must succeed');
    assert.deepEqual(prefRes.allCacheNames, ['kl-offline-pack-v1'], 'stale v0 cache must be purged');
    assert.equal(prefRes.cachedUrls.length, 4, 'exactly 4 public lesson JS files cached');
    assert.ok(prefRes.cachedUrls.every(u => /^\/lessons\/(m3-mul-div|m7-rational)\/(widgets|lesson)\.js$/.test(u)),
      'Cache Storage must ONLY hold public lesson JS, never /api/ or private data: ' + JSON.stringify(prefRes.cachedUrls));

    // 3. Go OFFLINE -> open m3-mul-div (unloaded in KL.lessons!) -> loads from cache -> click answer & save locally
    offline = true;
    progressPostCount = 0;
    assert.equal(await page.evaluate(() => Object.keys(KL.lessons).length), 0, '0 lessons loaded before opening');

    await page.evaluate(() => { location.hash = '#/lesson/m3-mul-div'; });
    await page.waitForSelector('[data-opt="0"]');
    await page.click('[data-opt="0"]');
    await page.waitForSelector('.opt-picked');
    await page.evaluate(() => {
      const p = KL.store.active();
      const rec = KL.store.lessonRec(p, 'm3-mul-div');
      if (rec.stepsDone.indexOf('hook') < 0) rec.stepsDone.push('hook');
      rec.checks['offline-study'] = true;
      KL.store.save();
    });

    // Also verify m7-rational loads offline from Cache Storage!
    const m7Ok = await page.evaluate(async () => KL.loader.ensureLesson('m7-rational'));
    assert.equal(m7Ok, true, 'm7-rational must also load offline from Cache Storage');

    // 4. Reconnect -> navigate home & sync -> verify server receives EXACTLY ONE POST!
    offline = false;
    await page.evaluate(async () => {
      location.hash = '#/home';
      await new Promise(r => setTimeout(r, 80));
      await KL.goldSync.syncNow();
      // Second sync immediately after must be a no-op (no duplicate POST!)
      await KL.goldSync.syncNow();
    });
    assert.equal(progressPostCount, 1, 'Reconnecting must sync offline progress to server EXACTLY ONCE, got ' + progressPostCount);

    // 5. Simulate QuotaExceededError cleanly
    const quotaRes = await page.evaluate(async () => {
      const origOpen = caches.open.bind(caches);
      caches.open = async () => ({ put: async () => { const e = new Error('QuotaExceededError'); e.name = 'QuotaExceededError'; throw e; } });
      const res = await KL.offlinePack.prefetch('m3-clock');
      caches.open = origOpen;
      return res;
    });
    assert.equal(quotaRes.ok, false);
    assert.equal(quotaRes.reason, 'quota');
    assert.deepEqual(errors, [], 'Zero pageerrors in D6.3 offline-pack E2E');

    await ctx.close();
    console.log('offline-pack: opt-in D6.3 (m3-mul-div + m7-rational offline reopen, 1x sync on reconnect, stale purge, quota guard, 0 SW) OK');
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

main().catch(err => {
  console.error('offline-pack FAILED:', err && err.stack || err);
  process.exit(1);
});

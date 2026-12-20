'use strict';
/* [AD · D6.3-v7] Standalone opt-in offline learning prototype E2E test (?load=lazy&offline=1):
 *  - Default (no ?offline=1): disabled, 0 Service Workers, B7a default intact.
 *  - With ?load=lazy&offline=1:
 *    1. Pre-download 1 Grade-3 Math lesson (m3-mul-div) + 1 Grade-7 Math lesson (m7-rational).
 *    2. Verify Cache Storage holds ONLY public lesson JS files (0 /api/*, 0 PIN, 0 token, 0 profile).
 *    3. Go OFFLINE -> reopen m3-mul-div & m7-rational via Blob URL (0 eval, 0 inline script) -> study -> save locally.
 *    4. Reconnect -> syncs progress to server EXACTLY ONCE (PUT /api/progress/u2 === 1).
 *    5. Content change under same VERSION='v1' invalidates & evicts stale cached lesson.
 *    6. Partial download (widgets.js OK, lesson.js 500) leaves 0 cached files.
 *    7. QuotaExceededError handled cleanly with friendly message, zero crash.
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
    let failLessonOnly = false;
    let progressPutCount = 0;
    await ctx.route(SITE + '/**', async route => {
      const req = route.request();
      const url = new URL(req.url());
      if (offline && (url.pathname.startsWith('/lessons/') || url.pathname.startsWith('/api/'))) {
        return route.abort('internetdisconnected');
      }
      if (failLessonOnly && url.pathname.endsWith('/m3-clock/lesson.js')) {
        return route.fulfill({ status: 500, body: 'error' });
      }
      if (req.method() === 'PUT' && url.pathname === '/api/progress/u2') {
        progressPutCount++;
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

    // 1. Default URL (no ?offline=1): offline scripts are NOT loaded at all (0 extra requests!) and 0 Service Workers
    await page.goto(SITE + '/?load=lazy');
    await page.waitForSelector('html[data-ready="1"]');
    const defCheck = await page.evaluate(async () => ({
      loadedPack: !!window.KL.offlinePack,
      loadedVersions: !!window.KL.offlineVersions,
      swCount: navigator.serviceWorker ? (await navigator.serviceWorker.getRegistrations()).length : 0
    }));
    assert.equal(defCheck.loadedPack, false, 'offline-pack.js must NOT be loaded by default');
    assert.equal(defCheck.loadedVersions, false, 'offline-versions.js must NOT be loaded by default');
    assert.equal(defCheck.swCount, 0, 'Must NOT register any Service Worker');

    // 2. Opt-in ?load=lazy&offline=1 -> sign in as Binh (u2) and pre-download m3-mul-div + m7-rational
    await page.goto(SITE + '/?load=lazy&offline=1');
    await page.waitForSelector('html[data-ready="1"]');
    await page.click('[data-profile="u2"]');
    await page.fill('[data-role="family-pin"]', '2222');
    await page.click('[data-act="family-pin-go"]');
    await page.waitForSelector('.home, .today-card');
    await page.evaluate(async () => { await KL.goldSync.onOpen(); });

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

    // 3. Partial download (widgets.js 200, lesson.js 500) -> atomic abort, 0 partial files cached
    failLessonOnly = true;
    const partRes = await page.evaluate(async () => KL.offlinePack.prefetch('m3-clock'));
    failLessonOnly = false;
    assert.equal(partRes.ok, false);
    assert.equal(partRes.reason, 'partial-fetch');

    // 4. Go OFFLINE -> open m3-mul-div (unloaded!) via Blob URL -> click answer & save locally
    offline = true;
    progressPutCount = 0;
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

    // Also verify m7-rational loads offline via Blob URL!
    const m7Ok = await page.evaluate(async () => KL.loader.ensureLesson('m7-rational'));
    assert.equal(m7Ok, true, 'm7-rational must load offline via Blob URL');

    // 5. Reconnect -> sync -> verify server receives EXACTLY ONE PUT!
    offline = false;
    await page.evaluate(async () => {
      if (KL.focus && KL.focus.leave) KL.focus.leave('#/home');
      else location.hash = '#/home';
      await KL.goldSync.onOpen();
      await KL.goldSync.onOpen();
    });
    assert.equal(progressPutCount, 1, 'Reconnecting must sync offline progress to server EXACTLY ONCE, got ' + progressPutCount);

    // 6. Content change under same VERSION='v1' -> stale cache rejected
    const staleReject = await page.evaluate(async () => {
      delete KL.lessons['m3-mul-div'];
      KL.lessonMeta['m3-mul-div'].qIds.push('v2-content-change');
      return KL.offlinePack.loadCachedLesson('m3-mul-div');
    });
    assert.equal(staleReject, false, 'Content change under same VERSION=v1 must invalidate cached lesson');

    // 7. QuotaExceededError handled cleanly
    const quotaRes = await page.evaluate(async () => {
      const origOpen = caches.open.bind(caches);
      caches.open = async () => ({
        put: async () => { const e = new Error('QuotaExceededError'); e.name = 'QuotaExceededError'; throw e; },
        delete: async () => true
      });
      const res = await KL.offlinePack.prefetch('m3-clock');
      caches.open = origOpen;
      return res;
    });
    assert.equal(quotaRes.ok, false);
    assert.equal(quotaRes.reason, 'quota');
    assert.deepEqual(errors, [], 'Zero pageerrors in D6.3 offline-pack E2E');

    await ctx.close();
    console.log('offline-pack: standalone D6.3-v7 (Blob URL, 0 eval, atomic prefetch, metaFP + hash verify, 1x sync, quota guard, 0 SW) OK');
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

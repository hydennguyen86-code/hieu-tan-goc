'use strict';
/* [AD · D2] 12 resilience & data-protection scenarios under B7b (?load=lazy) using ONLY fake profiles:
 *  1. Two kids studying simultaneously on two devices (family mode)
 *  2. One kid switching devices mid-lesson (family mode sync)
 *  3. Switching profiles while a lesson script is still loading
 *  4. Going offline mid-lesson (after lesson is loaded)
 *  5. Going offline right when submitting an answer (sync fails, recovers on reconnect without losing newer progress)
 *  6. Reloading the page mid-lesson
 *  7. Rapid Back / route changes during delayed lesson load
 *  8. Opening the same lesson in two tabs of the same browser
 *  9. Slow server response (700 ms delayed lesson JS)
 * 10. A single JS lesson file failing to load -> friendly error + retry succeeds
 * 11. Legacy kl.v1 data (missing modern fields) loaded under ?load=lazy
 * 12. Backup & restore from a fake snapshot under ?load=lazy
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const L = require('./lib');

const SITE = 'https://resilience-b7b.test';
const PINS = 'An | 7 | 1111\nBinh | 3 | 2222\nBo me | bố mẹ | 9999\n';

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
    s.on('error', reject);
  });
}

async function main() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kl-d2-resilience-'));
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

    async function newDevice(viewport, opts) {
      const state = { offline: false, delayMs: 0, failOnce: new Set(), apiDrop: false };
      const ctx = await browser.newContext({ viewport: viewport || { width: 390, height: 844 } });
      await ctx.addInitScript(() => { window.__KL_TIME_SCALE = 0.01; });
      await ctx.route(SITE + '/**', async route => {
        const req = route.request();
        const url = new URL(req.url());
        if (state.offline) return route.abort('internetdisconnected');
        if (state.apiDrop && url.pathname.startsWith('/api/')) return route.abort('internetdisconnected');
        for (const needle of Array.from(state.failOnce)) {
          if (url.pathname.includes(needle)) {
            state.failOnce.delete(needle);
            return route.abort('failed');
          }
        }
        if (state.delayMs > 0 && url.pathname.includes('/lessons/')) {
          await new Promise(r => setTimeout(r, state.delayMs));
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
      page.errors = [];
      page.on('pageerror', e => page.errors.push(e.message));
      if (!opts || !opts.noGoto) {
        await page.goto(SITE + '/?load=lazy');
        await page.waitForSelector('html[data-ready="1"]');
      }
      return { ctx, page, net: state };
    }

    async function signIn(page, profileId, pin) {
      await page.waitForSelector('[data-profile="' + profileId + '"]');
      await page.click('[data-profile="' + profileId + '"]');
      await page.fill('[data-role="family-pin"]', pin);
      await page.click('[data-act="family-pin-go"]');
      await page.waitForSelector('.home, [data-view="home"], .today-card, .topbar');
    }

    async function openLessonAndAnswer(page, lessonId) {
      await page.evaluate(id => { location.hash = '#/lesson/' + id; }, lessonId);
      await page.waitForSelector('.lesson-head, .step-body');
      await page.waitForFunction(id => !!(window.KL && KL.lessons && KL.lessons[id]), lessonId);
      // Record a real practice answer via KL.store + KL.mastery or click if choice exists
      const ansInfo = await page.evaluate(id => {
        const L = KL.lessons[id];
        const p = KL.store.active();
        const qs = KL.mastery.scoredQuestions(L);
        assertQ: if (!qs.length) return null;
        const q = qs[0];
        if (!p.lessons[id]) p.lessons[id] = { status: 'in_progress', stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {} };
        p.lessons[id].answers[q.id] = { first: true, tries: 1, done: true, at: new Date().toISOString() };
        p.lessons[id].history[q.id] = { first: true, at: new Date().toISOString() };
        p.lessons[id].stepsDone = Array.from(new Set((p.lessons[id].stepsDone || []).concat(['hook', 'intuition'])));
        KL.store.save();
        return { qid: q.id, pid: p.id };
      }, lessonId);
      assert.ok(ansInfo && ansInfo.qid, 'lesson ' + lessonId + ' must have a scored question');
      return ansInfo;
    }

    // =========================================================================
    // SCENARIO 1: Two kids studying simultaneously on two devices (?load=lazy)
    // =========================================================================
    const devAn = await newDevice({ width: 1280, height: 800 });
    const devBinh = await newDevice({ width: 390, height: 844 });

    // Verify lazy boot: 0 lessons loaded initially
    assert.equal(await devAn.page.evaluate(() => Object.keys(KL.lessons).length), 0, 'S1: An boot should load 0 lessons');
    assert.equal(await devBinh.page.evaluate(() => Object.keys(KL.lessons).length), 0, 'S1: Binh boot should load 0 lessons');

    await signIn(devAn.page, 'u1', '1111');
    await signIn(devBinh.page, 'u2', '2222');

    const [anAns, binhAns] = await Promise.all([
      openLessonAndAnswer(devAn.page, 'm7-rational'),
      openLessonAndAnswer(devBinh.page, 'm3-mul-div')
    ]);
    await Promise.all([
      devAn.page.evaluate(() => KL.goldSync && KL.goldSync.syncNow ? KL.goldSync.syncNow() : null),
      devBinh.page.evaluate(() => KL.goldSync && KL.goldSync.syncNow ? KL.goldSync.syncNow() : null)
    ]);

    // Verify no cross-profile contamination
    const anCheck = await devAn.page.evaluate(() => {
      const p = KL.store.active();
      return { id: p.id, hasM7: !!p.lessons['m7-rational'], hasM3: !!p.lessons['m3-mul-div'] };
    });
    const binhCheck = await devBinh.page.evaluate(() => {
      const p = KL.store.active();
      return { id: p.id, hasM7: !!p.lessons['m7-rational'], hasM3: !!p.lessons['m3-mul-div'] };
    });
    assert.equal(anCheck.id, 'u1');
    assert.equal(anCheck.hasM7, true);
    assert.equal(anCheck.hasM3, false, 'S1: An must not receive Binh progress');
    assert.equal(binhCheck.id, 'u2');
    assert.equal(binhCheck.hasM3, true);
    assert.equal(binhCheck.hasM7, false, 'S1: Binh must not receive An progress');
    assert.deepEqual(devAn.page.errors, []);
    assert.deepEqual(devBinh.page.errors, []);

    // =========================================================================
    // SCENARIO 2: One kid (An) switches to a second device mid-lesson
    // =========================================================================
    const devAn2 = await newDevice({ width: 768, height: 1024 });
    await signIn(devAn2.page, 'u1', '1111');
    await devAn2.page.evaluate(() => KL.goldSync && KL.goldSync.syncNow ? KL.goldSync.syncNow() : null);
    await devAn2.page.waitForFunction(qid => {
      const p = KL.store.active();
      return !!(p && p.lessons['m7-rational'] && p.lessons['m7-rational'].answers && p.lessons['m7-rational'].answers[qid]);
    }, anAns.qid);
    // Open the same lesson on device 2 in lazy mode
    await devAn2.page.evaluate(() => { location.hash = '#/lesson/m7-rational'; });
    await devAn2.page.waitForSelector('.lesson-head, .step-body');
    const syncedAns = await devAn2.page.evaluate(qid => KL.store.active().lessons['m7-rational'].answers[qid].first, anAns.qid);
    assert.equal(syncedAns, true, 'S2: An progress must follow to device 2 in lazy mode');
    await devAn2.ctx.close();

    // =========================================================================
    // SCENARIO 4 & 5: Offline mid-lesson + Offline right when submitting answer
    // =========================================================================
    // Lesson m7-rational is already loaded on devAn; go offline for /api/ and network
    devAn.net.apiDrop = true;
    const secondQid = await devAn.page.evaluate(() => {
      const L = KL.lessons['m7-rational'];
      const qs = KL.mastery.scoredQuestions(L);
      const q = qs[1] || qs[0];
      const p = KL.store.active();
      p.lessons['m7-rational'].answers[q.id] = { first: true, tries: 1, done: true, at: new Date().toISOString() };
      p.lessons['m7-rational'].stepsDone.push('concept');
      KL.store.save();
      return q.id;
    });
    // Attempt sync while offline (must NOT throw uncaught or wipe local answer)
    await devAn.page.evaluate(async () => {
      try { if (KL.goldSync && KL.goldSync.syncNow) await KL.goldSync.syncNow(); } catch (_) {}
    });
    const stillLocal = await devAn.page.evaluate(qid => !!KL.store.active().lessons['m7-rational'].answers[qid], secondQid);
    assert.equal(stillLocal, true, 'S4/S5: local answer must survive failed sync while offline');

    // Reconnect and sync -> verify server accepts newer progress and does NOT overwrite with older server state
    devAn.net.apiDrop = false;
    await devAn.page.evaluate(async () => {
      if (KL.goldSync && KL.goldSync.syncNow) await KL.goldSync.syncNow();
    });
    const afterReconnect = await devAn.page.evaluate(qid => !!KL.store.active().lessons['m7-rational'].answers[qid], secondQid);
    assert.equal(afterReconnect, true, 'S5: reconnecting must keep newer local answer, never overwrite with stale server');

    // Verify from fresh device 3 that the offline-submitted answer reached the server
    const devAn3 = await newDevice({ width: 390, height: 844 });
    await signIn(devAn3.page, 'u1', '1111');
    await devAn3.page.waitForFunction(qid => {
      const p = KL.store.active();
      return !!(p && p.lessons['m7-rational'] && p.lessons['m7-rational'].answers && p.lessons['m7-rational'].answers[qid]);
    }, secondQid);
    await devAn3.ctx.close();

    // =========================================================================
    // SCENARIO 6: Reload page mid-lesson under ?load=lazy
    // =========================================================================
    await devAn.page.reload();
    await devAn.page.waitForSelector('html[data-ready="1"]');
    await devAn.page.waitForSelector('.lesson-head, .step-body');
    const afterReload = await devAn.page.evaluate(qid => ({
      loaded: !!KL.lessons['m7-rational'],
      hasAns: !!(KL.store.active().lessons['m7-rational'] && KL.store.active().lessons['m7-rational'].answers[qid]),
      loadedCount: Object.keys(KL.lessons).length
    }), secondQid);
    assert.equal(afterReload.loaded, true, 'S6: reloaded lesson must re-fetch itself');
    assert.equal(afterReload.hasAns, true, 'S6: reload mid-lesson must preserve saved answers');
    assert.ok(afterReload.loadedCount <= 3, 'S6: reload must still be lazy, got ' + afterReload.loadedCount);

    // =========================================================================
    // SCENARIO 8: Same lesson opened in two tabs of the same browser
    // =========================================================================
    const tab2 = await devAn.ctx.newPage();
    tab2.setDefaultTimeout(15000);
    tab2.errors = [];
    tab2.on('pageerror', e => tab2.errors.push(e.message));
    await tab2.goto(SITE + '/?load=lazy#/lesson/m7-rational');
    await tab2.waitForSelector('html[data-ready="1"]');
    await tab2.waitForSelector('.lesson-head, .step-body');

    // Tab 1 records another step & saves
    const tab1Mark = 'tab1-mark-' + Date.now();
    await devAn.page.evaluate(mark => {
      const p = KL.store.active();
      p.lessons['m7-rational'].checks[mark] = true;
      KL.store.save();
    }, tab1Mark);
    // Tab 2 reloads and sees Tab 1's update
    await tab2.reload();
    await tab2.waitForSelector('html[data-ready="1"]');
    await tab2.waitForSelector('.lesson-head, .step-body');
    const tab2Sees = await tab2.evaluate(mark => !!(KL.store.active().lessons['m7-rational'].checks && KL.store.active().lessons['m7-rational'].checks[mark]), tab1Mark);
    assert.equal(tab2Sees, true, 'S8: Tab 2 must see Tab 1 saved progress');
    assert.deepEqual(tab2.errors, []);
    await tab2.close();

    // =========================================================================
    // SCENARIO 9: Slow server response (700 ms delayed lesson JS)
    // =========================================================================
    devBinh.net.delayMs = 700;
    await devBinh.page.evaluate(() => { location.hash = '#/lesson/m3-clock'; });
    // Loading state should appear cleanly while script is in flight
    await devBinh.page.waitForSelector('.lesson-head, .step-body');
    const slowLoaded = await devBinh.page.evaluate(() => !!KL.lessons['m3-clock']);
    assert.equal(slowLoaded, true, 'S9: slow lesson script must still complete and render');

    // =========================================================================
    // SCENARIO 7: Rapid Back / route changes during delayed lesson load
    // =========================================================================
    devBinh.net.delayMs = 600;
    await devBinh.page.evaluate(() => {
      location.hash = '#/lesson/m3-measure';
      setTimeout(() => { location.hash = '#/lesson/m3-data-tables'; }, 60);
      setTimeout(() => { location.hash = '#/home'; }, 140);
    });
    await devBinh.page.waitForTimeout(900);
    const rapidRes = await devBinh.page.evaluate(() => ({
      hash: location.hash,
      hasLessonHead: !!document.querySelector('.lesson-head')
    }));
    assert.equal(rapidRes.hash, '#/home', 'S7: rapid navigation must end on #/home');
    assert.equal(rapidRes.hasLessonHead, false, 'S7: delayed lesson must NOT overwrite #/home view');
    devBinh.net.delayMs = 0;

    // =========================================================================
    // SCENARIO 10: Single JS lesson file fails to load -> friendly error + retry
    // =========================================================================
    devBinh.net.failOnce.add('m3-data-compare/lesson.js');
    await devBinh.page.evaluate(() => { location.hash = '#/lesson/m3-data-compare'; });
    await devBinh.page.waitForSelector('[data-view="load-error"]');
    await devBinh.page.waitForSelector('[data-act="loader-retry"]');
    // Click retry -> second request succeeds
    await devBinh.page.click('[data-act="loader-retry"]');
    await devBinh.page.waitForSelector('.lesson-head, .step-body');
    assert.equal(await devBinh.page.evaluate(() => !!KL.lessons['m3-data-compare']), true, 'S10: retry after JS load failure must succeed');
    assert.deepEqual(devBinh.page.errors, [], 'S10: JS load failure must not cause uncaught pageerror');

    await devAn.ctx.close();
    await devBinh.ctx.close();

    // =========================================================================
    // SCENARIO 3, 11, 12 on standalone local context (multi-profile, legacy v1, backup/restore)
    // =========================================================================
    const local = await L.open({ viewport: 'phone', hash: '?load=lazy#/home' });
    try {
      const lp = local.page;
      lp.setDefaultTimeout(12000);

      // SCENARIO 11: Legacy kl.v1 data (old version missing today, guard, badges, mistakes, cards)
      await lp.evaluate(() => {
        const legacy = {
          app: 'kid-learning',
          schema: 1,
          settings: { lang: 'both', activeProfile: 'p3' },
          profiles: {
            p3: {
              id: 'p3',
              name: 'Be Cu',
              grade: 3,
              lessons: {
                'm3-mul-div': { status: 'in_progress', stepsDone: ['hook'], answers: { q1: { first: true, tries: 1, done: true } } }
              }
            }
          }
        };
        localStorage.setItem('kl.v1', JSON.stringify(legacy));
      });
      await lp.goto('about:blank');
      await lp.goto('file://' + L.ROOT + '/index.html?load=lazy#/home');
      await lp.waitForSelector('html[data-ready="1"]');
      const legCheck = await lp.evaluate(() => {
        const p = KL.store.active();
        return {
          id: p && p.id,
          name: p && p.name,
          keptAns: !!(p && p.lessons['m3-mul-div'] && p.lessons['m3-mul-div'].answers.q1 && p.lessons['m3-mul-div'].answers.q1.first),
          loadedCount: Object.keys(KL.lessons).length
        };
      });
      assert.equal(legCheck.id, 'p3', 'S11: legacy profile must load');
      assert.equal(legCheck.keptAns, true, 'S11: legacy answers must survive under ?load=lazy');
      assert.equal(legCheck.loadedCount, 0, 'S11: lazy boot still loads 0 lessons');

      // SCENARIO 3: Switch profile while a lesson is loading
      await lp.evaluate(() => {
        KL.store.setActive('p3');
      });
      // Wrap KL.loader.ensureLesson to simulate async delay during which active profile switches
      const swResult = await lp.evaluate(async () => {
        const orig = KL.loader.ensureLesson.bind(KL.loader);
        let release;
        const gate = new Promise(r => { release = r; });
        KL.loader.ensureLesson = function (id) {
          return gate.then(() => orig(id));
        };
        location.hash = '#/lesson/m3-mul-div';
        await new Promise(r => setTimeout(r, 30));
        // Switch to p7 mid-load
        const other = 'p7';
        KL.store.setActive(other);
        location.hash = '#/home';
        release();
        await new Promise(r => setTimeout(r, 150));
        KL.loader.ensureLesson = orig;
        const pOther = KL.store.state.profiles[other];
        return {
          active: KL.store.active().id,
          other,
          hash: location.hash,
          otherHasM3: !!(pOther.lessons && pOther.lessons['m3-mul-div'])
        };
      });
      assert.equal(swResult.active, swResult.other, 'S3: active profile must be the switched profile');
      assert.equal(swResult.hash, '#/home', 'S3: delayed load must not hijack hash after profile switch');
      assert.equal(swResult.otherHasM3, false, 'S3: switched profile must not receive old profile lesson');

      // SCENARIO 12: Backup & restore from fake snapshot under ?load=lazy
      const bkRes = await lp.evaluate(() => {
        const snap = JSON.stringify(KL.store.state);
        // Mutate state heavily
        KL.store.state.profiles.p3.lessons['m3-mul-div'].answers = {};
        KL.store.save();
        const wiped = Object.keys(KL.store.state.profiles.p3.lessons['m3-mul-div'].answers).length;
        // Restore from backup snapshot
        localStorage.setItem('kl.v1', snap);
        return { wiped, snapLen: snap.length };
      });
      assert.equal(bkRes.wiped, 0);
      await lp.goto('about:blank');
      await lp.goto('file://' + L.ROOT + '/index.html?load=lazy#/home');
      await lp.waitForSelector('html[data-ready="1"]');
      const restored = await lp.evaluate(() => !!(KL.store.state.profiles.p3.lessons['m3-mul-div'].answers.q1));
      assert.equal(restored, true, 'S12: backup restore must recover legacy1 answer under ?load=lazy');
      assert.deepEqual(local.errors, [], 'S3/S11/S12 must have 0 pageerrors');
    } finally {
      await local.browser.close();
    }

    console.log('resilience-b7b: all 12 scenarios passed under ?load=lazy (0 errors)');
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

main().catch(err => {
  console.error('resilience-b7b FAILED:', err && err.stack || err);
  process.exit(1);
});

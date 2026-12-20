'use strict';
const assert = require('node:assert/strict');
const cp = require('node:child_process');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const L = require('./lib');

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
    s.on('error', reject);
  });
}

(async () => {
  const port = await freePort();
  const tmpCfg = path.join(os.tmpdir(), 'kl-d61-cfg-' + Date.now() + '.json');
  const srv = cp.spawn('python3', ['-B', path.join(L.ROOT, 'serve-learning.py'), '--port', String(port), '--gold-config', tmpCfg], { cwd: L.ROOT, stdio: 'ignore' });
  const origin = 'http://127.0.0.1:' + port;
  await new Promise(r => setTimeout(r, 700));

  const pw = require(process.env.PLAYWRIGHT_PATH);
  const browser = await pw.chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  try {
    // =========================================================================
    // 1. HTTP: Two tabs open WITHOUT reload — A saves step 1, B (stale) saves step 2
    //    Both steps MUST survive after reload!
    // =========================================================================
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(() => { window.__KL_TIME_SCALE = 0.01; });
    const tabA = await ctx.newPage();
    const tabB = await ctx.newPage();
    const errs = [];
    tabA.on('pageerror', e => errs.push('A:' + e.message));
    tabB.on('pageerror', e => errs.push('B:' + e.message));

    await tabA.goto(origin + '/?load=lazy');
    await tabA.waitForSelector('html[data-ready="1"]');
    await tabA.click('[data-profile="p3"]');
    await tabA.waitForSelector('.home, .today-card');
    await tabA.evaluate(() => { location.hash = '#/lesson/m3-mul-div'; });
    await tabA.waitForSelector('[data-opt="0"]');

    await tabB.goto(origin + '/?load=lazy#/lesson/m3-clock');
    await tabB.waitForSelector('html[data-ready="1"]');
    await tabB.waitForSelector('[data-opt="0"]');

    // Record Tab B's current input/route before Tab A saves
    await tabB.evaluate(() => {
      window.__tabBMarker = document.querySelector('.step-body');
    });

    // Tab A saves progress on m3-mul-div (hook + custom check)
    await tabA.click('[data-opt="0"]');
    await tabA.waitForSelector('.opt-picked');
    await tabA.evaluate(() => {
      const p = KL.store.active();
      const rec = KL.store.lessonRec(p, 'm3-mul-div');
      if (rec.stepsDone.indexOf('hook') < 0) rec.stepsDone.push('hook');
      rec.checks['tabA-step'] = true;
      KL.store.save();
    });

    // Give storage/BroadcastChannel a moment, then verify Tab B did NOT destroy its DOM/position
    await tabB.waitForTimeout(150);
    const tabBIntact = await tabB.evaluate(() => ({
      sameDom: document.querySelector('.step-body') === window.__tabBMarker,
      hash: location.hash,
      activeId: KL.store.active() && KL.store.active().id
    }));
    assert.equal(tabBIntact.sameDom, true, 'Tab B DOM/current question must stay intact when Tab A saves');
    assert.equal(tabBIntact.hash, '#/lesson/m3-clock', 'Tab B route must not change when Tab A saves');

    // Tab B (WITHOUT reload!) saves progress on m3-clock AND a different step on m3-mul-div
    await tabB.click('[data-opt="0"]');
    await tabB.waitForSelector('.opt-picked');
    await tabB.evaluate(() => {
      const p = KL.store.active();
      const recClock = KL.store.lessonRec(p, 'm3-clock');
      if (recClock.stepsDone.indexOf('hook') < 0) recClock.stepsDone.push('hook');
      recClock.checks['tabB-clock'] = true;
      const recMul = KL.store.lessonRec(p, 'm3-mul-div');
      if (recMul.stepsDone.indexOf('explore') < 0) recMul.stepsDone.push('explore');
      recMul.checks['tabB-step'] = true;
      KL.store.save();
    });

    // Reload Tab B and verify BOTH Tab A's and Tab B's steps survived!
    await tabB.reload();
    await tabB.waitForSelector('html[data-ready="1"]');
    const afterReload = await tabB.evaluate(() => {
      const p = KL.store.profile('p3');
      const mul = p.lessons['m3-mul-div'] || {};
      const clk = p.lessons['m3-clock'] || {};
      return {
        mulSteps: (mul.stepsDone || []).slice().sort(),
        hasTabACheck: !!(mul.checks && mul.checks['tabA-step']),
        hasTabBCheck: !!(mul.checks && mul.checks['tabB-step']),
        hasClockCheck: !!(clk.checks && clk.checks['tabB-clock'])
      };
    });
    assert.equal(afterReload.hasTabACheck, true, 'Tab A check on m3-mul-div must survive Tab B save + reload');
    assert.equal(afterReload.hasTabBCheck, true, 'Tab B check on m3-mul-div must survive reload');
    assert.equal(afterReload.hasClockCheck, true, 'Tab B check on m3-clock must survive reload');
    assert.ok(afterReload.mulSteps.includes('hook') && afterReload.mulSteps.includes('explore'),
      'Both hook (Tab A) and explore (Tab B) steps must survive: ' + JSON.stringify(afterReload.mulSteps));

    // =========================================================================
    // 2. Profile isolation: Tab A switches to p7 -> Tab B MUST stay on p3!
    // =========================================================================
    await tabA.evaluate(() => { KL.store.setActive('p7'); });
    await tabB.waitForTimeout(150);
    const bProfile = await tabB.evaluate(() => KL.store.active() && KL.store.active().id);
    assert.equal(bProfile, 'p3', 'Tab B must NOT switch active child when Tab A switches to p7');

    // =========================================================================
    // 3. No broadcast/storage write loop: save count stays bounded
    // =========================================================================
    const loopCount = await tabB.evaluate(async () => {
      let writes = 0;
      const orig = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) { if (k === 'kl.v1') writes++; return orig.apply(this, arguments); };
      await new Promise(r => setTimeout(r, 250));
      Storage.prototype.setItem = orig;
      return writes;
    });
    assert.equal(loopCount, 0, 'Idle tab must not re-write localStorage in a sync loop');
    assert.deepEqual(errs, [], 'Zero pageerrors in two-tab HTTP test');
    await ctx.close();

    // =========================================================================
    // 4. file:// fallback (simulating restricted cross-tab storage events):
    //    Even when Tab B never receives a storage event, saving in Tab B
    //    merges with latest localStorage instead of clobbering Tab A!
    // =========================================================================
    const fCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await fCtx.addInitScript(() => { window.__KL_TIME_SCALE = 0.01; });
    const fPage = await fCtx.newPage();
    await fPage.goto('file://' + L.ROOT + '/index.html?load=lazy');
    await fPage.waitForSelector('html[data-ready="1"]');
    await fPage.click('[data-profile="p3"]');
    await fPage.waitForSelector('.home, .today-card');

    const fallbackRes = await fPage.evaluate(() => {
      // Simulate Tab A writing directly to localStorage WITHOUT firing storage event on this tab
      const disk = JSON.parse(localStorage.getItem('kl.v1'));
      disk.profiles.p3.lessons['m3-mul-div'] = {
        status: 'in_progress', passed: false, best: 0,
        stepsDone: ['hook'], checks: { fromOtherTabFile: true },
        answers: {}, history: {}, tasks: {}
      };
      localStorage.setItem('kl.v1', JSON.stringify(disk));

      // Now THIS tab (which has stale in-memory state!) saves a different lesson
      const p = KL.store.active();
      const rec = KL.store.lessonRec(p, 'm3-clock');
      rec.stepsDone.push('hook');
      rec.checks['fromThisTabFile'] = true;
      KL.store.save();

      const finalDisk = JSON.parse(localStorage.getItem('kl.v1'));
      return {
        keptOtherTab: !!(finalDisk.profiles.p3.lessons['m3-mul-div'] && finalDisk.profiles.p3.lessons['m3-mul-div'].checks.fromOtherTabFile),
        keptThisTab: !!(finalDisk.profiles.p3.lessons['m3-clock'] && finalDisk.profiles.p3.lessons['m3-clock'].checks.fromThisTabFile)
      };
    });
    assert.equal(fallbackRes.keptOtherTab, true, 'file:// fallback must preserve other tab progress on save even without storage event');
    assert.equal(fallbackRes.keptThisTab, true, 'file:// fallback must preserve this tab progress on save');
    await fCtx.close();

    console.log('two-tab-sync: HTTP two-tab (no reload), profile isolation, loop guard, and file:// fallback OK');
  } finally {
    await browser.close();
    srv.kill('SIGTERM');
    try { fs.unlinkSync(tmpCfg); } catch (_) {}
  }
})().catch(err => {
  console.error('two-tab-sync FAILED:', err && err.stack || err);
  process.exit(1);
});

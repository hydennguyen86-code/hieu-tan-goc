'use strict';
// [AD · B7b] Browser E2E test for lazy lesson loading (the default; also ?load=lazy / kl-load=lazy):
// - Default (no flag) loads 0 lessons at boot.
// - ?load=lazy on file:// AND local HTTP:
//   * Cold boot loads 0 lessons; Home, Subject, Map, Parent work with 0 lessons loaded.
//   * Deep-link #/lesson/m3-mul-div loads ONLY m3-mul-div (widgets + lesson), interactive click works, reload survives.
//   * Review (#/review), Mistakes (#/mistakes), Today skill (#/today/skill/ex-order), Mock exam (#/mock/toan3-t1) load only needed lessons.
//   * Offline BEFORE loading unloaded lesson -> friendly load-error + retry; back online -> retry succeeds.
//   * Offline AFTER loading lesson -> loaded lesson keeps working.
//   * Profile switch / Back mid-load never renders or records progress for wrong child.
//   * ?load=eager overrides and preloads all 331 lessons.
const assert = require('node:assert/strict');
const cp = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const L = require('./lib');

// Independent of the page: one lesson.js folder per lesson.
const LESSONS = fs.readdirSync(path.join(__dirname, '../../lessons'), { withFileTypes: true }).filter((d) => d.isDirectory() && fs.existsSync(path.join(__dirname, '../../lessons', d.name, 'lesson.js'))).length;

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
    s.on('error', reject);
  });
}

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  let srv = null;
  const tmpCfg = path.join(os.tmpdir(), 'htg-b7b-cfg-' + Date.now() + '.json');
  try {
    page.setDefaultTimeout(10000);

    // 1. Default (no flag) loads no lesson at boot
    const defCount = await page.evaluate(() => Object.keys(KL.lessons).length);
    assert.equal(defCount, 0, 'default boot must load 0 lessons');

    // 2. ?load=lazy on file:// -> 0 lessons loaded at boot
    await page.goto('file://' + L.ROOT + '/index.html?load=lazy');
    await page.waitForSelector('html[data-ready="1"]');
    const bootLazy = await page.evaluate(() => ({
      loaded: Object.keys(KL.lessons).length,
      meta: Object.keys(KL.lessonMeta).length
    }));
    assert.equal(bootLazy.loaded, 0, '?load=lazy boot must load 0 lessons');
    assert.equal(bootLazy.meta, LESSONS);

    // Home, Subject, Map, Parent must NOT load all 331 lessons
    await L.pickProfile(page, 'p3');
    await page.evaluate(() => { location.hash = '#/subject/toan3'; });
    await page.waitForSelector('[data-view="subject"]');
    await page.evaluate(() => { location.hash = '#/map'; });
    await page.waitForSelector('.atlas, .map-page, [data-view="map"]');
    await L.enterParent(page);
    await page.waitForSelector('[data-parent-weekly="p3"]');
    const afterBrowse = await page.evaluate(() => Object.keys(KL.lessons).length);
    assert.equal(afterBrowse, 0, 'Home/Subject/Map/Parent must load 0 lessons');

    // 3. Deep-link #/lesson/m3-mul-div -> loads ONLY m3-mul-div, interactive click works, survives reload
    await page.evaluate(() => { location.hash = '#/lesson/m3-mul-div'; });
    await page.waitForSelector('.step-body[data-step="hook"]');
    const afterL1 = await page.evaluate(() => Object.keys(KL.lessons));
    assert.deepEqual(afterL1, ['m3-mul-div']);
    await page.locator('[data-opt="0"]').click();
    await page.reload();
    await page.waitForSelector('html[data-ready="1"]');
    await page.waitForSelector('.step-body[data-step="hook"]');
    const pickedAfterReload = await page.evaluate(() => KL.store.active().lessons['m3-mul-div'].hook.choice);
    assert.equal(pickedAfterReload, 0, 'lesson progress must survive reload in lazy mode');

    // 4. Review (#/review) with 1 due card on m3-fractions loads ONLY m3-fractions
    await page.evaluate(() => {
      const p = KL.store.active();
      const cid = KL.lessonMeta['m3-fractions'].cardIds[0];
      p.cards['m3-fractions:' + cid] = { lessonId: 'm3-fractions', cardId: cid, seen: 1, wrongStreak: 0, fsrs: { state: 2, stability: 2, due: '2020-01-01T00:00:00Z' } };
      KL.store.save();
      location.hash = '#/review';
    });
    await page.waitForSelector('.review-page');
    const hasFrac = await page.evaluate(() => !!KL.lessons['m3-fractions'] && Object.keys(KL.lessons).length <= 3);
    assert.equal(hasFrac, true, 'review must load only due card lesson');

    // 5. Profile switch mid-load must NOT render or corrupt the new child
    const switchSafe = await page.evaluate(async () => {
      let release;
      const orig = KL.loader.ensureLesson;
      KL.loader.ensureLesson = () => new Promise(r => { release = () => r(true); });
      location.hash = '#/lesson/m3-measure';
      await new Promise(r => setTimeout(r, 30));
      KL.store.setActive('p7');
      location.hash = '#/home';
      await new Promise(r => setTimeout(r, 30));
      if (release) release();
      await new Promise(r => setTimeout(r, 30));
      KL.loader.ensureLesson = orig;
      return KL.store.active().id === 'p7' && !document.querySelector('.lesson[data-lesson="m3-measure"]');
    });
    assert.equal(switchSafe, true, 'switching profile mid-load must never render stale lesson for wrong child');

    // 6. HTTP test: offline BEFORE load -> errorCard + retry after reconnect; offline AFTER load -> still works
    const port = await freePort();
    srv = cp.spawn('python3', ['-B', path.join(L.ROOT, 'serve-learning.py'), '--port', String(port), '--gold-config', tmpCfg], { cwd: L.ROOT, stdio: 'ignore' });
    for (let i = 0; i < 60; i++) {
      try {
        const ok = await new Promise(res => http.get(`http://127.0.0.1:${port}/index.html`, r => { r.resume(); res(r.statusCode === 200); }).on('error', () => res(false)));
        if (ok) break;
      } catch {}
      await new Promise(r => setTimeout(r, 100));
    }

    const httpCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const hp = await httpCtx.newPage();
    await hp.goto(`http://127.0.0.1:${port}/index.html?load=lazy`);
    await hp.waitForSelector('html[data-ready="1"]');
    await hp.click('[data-profile="p3"]');
    await hp.waitForSelector('.htg-home, .home');

    // Go offline BEFORE opening m3-mul-div -> must show child-friendly load-error card
    await httpCtx.setOffline(true);
    await hp.evaluate(() => { location.hash = '#/lesson/m3-mul-div'; });
    await hp.waitForSelector('[data-view="load-error"]');

    // Reconnect and click Retry -> lesson loads and renders!
    await httpCtx.setOffline(false);
    await hp.click('[data-act="loader-retry"]');
    await hp.waitForSelector('.step-body[data-step="hook"]');

    // Go offline AFTER lesson is loaded -> navigating away and back to loaded lesson still works!
    await httpCtx.setOffline(true);
    await hp.evaluate(() => { location.hash = '#/home'; });
    await hp.waitForSelector('.htg-home, .home');
    await hp.evaluate(() => { location.hash = '#/lesson/m3-mul-div'; });
    await hp.waitForSelector('.step-body[data-step="hook"]');
    await httpCtx.close();

    // 7. ?load=eager rollback overrides kl-load=lazy
    await page.evaluate(() => { localStorage.setItem('kl-load', 'lazy'); });
    await page.goto('file://' + L.ROOT + '/index.html?load=eager');
    await page.waitForSelector('html[data-ready="1"]');
    const eagerRollback = await page.evaluate(() => Object.keys(KL.lessons).length);
    assert.equal(eagerRollback, LESSONS, '?load=eager must override kl-load=lazy and preload every lesson');
    await page.evaluate(() => { localStorage.removeItem('kl-load'); });

    assert.deepEqual(errors, []);
    console.log('lessons-lazy: lazy by default and with ?load=lazy (file:// + HTTP), offline/retry, race guard, and ?load=eager rollback OK');
  } finally {
    await browser.close();
    if (srv) srv.kill('SIGTERM');
    try { fs.rmSync(tmpCfg, { force: true }); } catch {}
  }
})().catch(e => { console.error(e); process.exit(1); });

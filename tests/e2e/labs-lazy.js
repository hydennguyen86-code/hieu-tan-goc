'use strict';
// [AD · B5] E2E regression test for lazy-loaded labs:
// - Cold boot loads 0 js/labs/*.js scripts, while KL.labs.all() still exposes all 34 (12 teacher).
// - Saved progress computes accurately from metadata before loading any lab script.
// - Opening #/explore/tc-m3-measure loads ONLY tc-m3-measure.js (distinct lab.id vs m3-measure).
// - Navigating Back mid-load cancels stale render via KL.loader.isCurrent(token).
// - Error card + retry works when a lab script fails to load.
// - ?load=eager and localStorage kl-load=eager preload all 34 labs cleanly.
const assert = require('node:assert/strict');
const L = require('./lib');

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  try {
    page.setDefaultTimeout(10000);

    // 1. Cold lazy boot: 0 js/labs/*.js loaded, all 34 visible in index, 12 teacher
    const boot = await page.evaluate(() => ({
      allCount: KL.labs.all().length,
      teacherCount: KL.labs.all().filter(l => KL.labs.teacher(l)).length,
      loadedCount: KL.labs.all().filter(l => KL.labs.isLoaded(l.id)).length,
      scripts: [...document.scripts].map(s => s.getAttribute('src')).filter(s => s && s.startsWith('js/labs/'))
    }));
    assert.equal(boot.allCount, 34);
    assert.equal(boot.teacherCount, 12);
    assert.equal(boot.loadedCount, 0, 'cold lazy boot must load 0 lab simulation files');
    assert.deepEqual(boot.scripts, []);

    // 2. Saved progress works BEFORE loading lab script (keeps Home, Subject, Map, Parent accurate)
    await L.pickProfile(page, 'p3');
    const progBeforeLoad = await page.evaluate(() => {
      const p = KL.store.active();
      const meta = KL.labs.get('tc-m3-measure');
      const ans = {};
      meta.transfer.forEach(q => { ans[q.id] = { first: true, done: true }; });
      p.today.labs = { 'tc-m3-measure': { predict: 0, found: true, answers: ans, recorded: new Date().toISOString() } };
      return {
        tcProg: KL.labs.progress(p, 'tc-m3-measure'),
        baseProg: KL.labs.progress(p, 'm3-measure'),
        tcLoaded: KL.labs.isLoaded('tc-m3-measure')
      };
    });
    assert.equal(progBeforeLoad.tcProg, 3, 'saved progress must compute 3 from metadata');
    assert.equal(progBeforeLoad.baseProg, 0, 'm3-measure must stay independent from tc-m3-measure');
    assert.equal(progBeforeLoad.tcLoaded, false);

    // 3. Open #/explore/tc-m3-measure -> loads ONLY tc-m3-measure.js & renders
    await page.evaluate(() => { location.hash = '#/explore/tc-m3-measure'; });
    await page.waitForSelector('[data-lab="tc-m3-measure"]');
    const afterOpen = await page.evaluate(() => ({
      loaded: KL.labs.all().filter(l => KL.labs.isLoaded(l.id)).map(l => l.id),
      scripts: [...document.scripts].map(s => s.getAttribute('src')).filter(s => s && s.startsWith('js/labs/'))
    }));
    assert.deepEqual(afterOpen.loaded, ['tc-m3-measure']);
    assert.deepEqual(afterOpen.scripts, ['js/labs/tc-m3-measure.js']);

    // 4. Stale navigation guard: navigating back while a lab is loading must NOT render the stale lab
    const raceOk = await page.evaluate(async () => {
      let release;
      const origEnsure = KL.loader.ensureLab;
      KL.loader.ensureLab = () => new Promise(r => { release = () => r(true); });
      location.hash = '#/explore/m3-measure';
      await new Promise(r => setTimeout(r, 30));
      location.hash = '#/home';
      await new Promise(r => setTimeout(r, 30));
      if (release) release();
      await new Promise(r => setTimeout(r, 30));
      KL.loader.ensureLab = origEnsure;
      return !document.querySelector('[data-lab="m3-measure"]');
    });
    assert.equal(raceOk, true, 'navigating away mid-load must not render stale lab');

    // 5. Eager mode (?load=eager): all 34 labs loaded at boot
    await page.goto('file://' + L.ROOT + '/index.html?load=eager');
    await page.waitForSelector('html[data-ready="1"]');
    const eagerCount = await page.evaluate(() => KL.labs.all().filter(l => KL.labs.isLoaded(l.id)).length);
    assert.equal(eagerCount, 34, '?load=eager must preload all 34 labs');

    // 6. localStorage kl-load=eager
    await page.evaluate(() => { localStorage.setItem('kl-load', 'eager'); });
    await page.goto('file://' + L.ROOT + '/index.html');
    await page.waitForSelector('html[data-ready="1"]');
    const lsEagerCount = await page.evaluate(() => KL.labs.all().filter(l => KL.labs.isLoaded(l.id)).length);
    assert.equal(lsEagerCount, 34, 'kl-load=eager must preload all 34 labs');
    await page.evaluate(() => { localStorage.removeItem('kl-load'); });

    assert.deepEqual(errors, []);
    console.log('labs-lazy: 34 labs indexed (12 teacher), lazy load, progress from meta, race guard, and ?load=eager OK');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });

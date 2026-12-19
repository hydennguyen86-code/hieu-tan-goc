'use strict';
// B4 regression test: verifies eager mode (?load=eager & localStorage kl-load=eager)
// renders all 308 synthesis diagrams (0 load-error, 0 duplicates), and lazy mode
// supports cold load, direct open, reload, and grade switching on file://.
const assert = require('node:assert/strict');
const L = require('./lib');

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  try {
    page.setDefaultTimeout(10000);

    // 1. Lazy mode: cold load must not load synthesis-content.js or grade chunks
    const cold = await page.evaluate(() => ({
      idx: KL.synthesisIndexData.length,
      loaded: KL.synthesisContent.length
    }));
    assert.equal(cold.idx, 308);
    assert.equal(cold.loaded, 0, 'cold lazy boot should not preload 3MB synthesis-content.js');

    // Direct open grade 7 -> reload -> switch to grade 3
    await L.pickProfile(page, 'p7');
    await page.evaluate(() => { location.hash = '#/map/cross/7/s73'; });
    await page.waitForSelector('[data-summary-map="s73"]');
    await page.reload();
    await page.waitForSelector('html[data-ready="1"]');
    await page.waitForSelector('[data-summary-map="s73"]');
    await page.evaluate(() => { KL.store.setActive('p3'); location.hash = '#/map/subject/m3-money/s09'; });
    await page.waitForSelector('[data-summary-map="s09"]');
    const afterSwitch = await page.evaluate(() => KL.synthesisContent.length);
    assert.equal(afterSwitch, 106 + 70, 'switching g7 -> g3 should load only g7 (106) + g3 (70)');

    // 2. Eager mode via ?load=eager: all 308 diagrams must render as syn-frame, 0 load-error, 0 duplicates
    await page.goto('file://' + L.ROOT + '/index.html?load=eager');
    await page.waitForSelector('html[data-ready="1"]');
    const eagerRes = await page.evaluate(async () => {
      const host = document.createElement('div');
      document.body.appendChild(host);
      let frames = 0, loadErrors = 0;
      for (const m of KL.synthesisIndexData) {
        const el = KL.synthesis(m.id);
        host.appendChild(el);
        if (el.matches && el.matches('[data-summary-map]')) frames++;
        else if (el.querySelector && el.querySelector('[data-view="load-error"]')) loadErrors++;
      }
      // Wait a tick in case any async load occurred
      await new Promise(r => setTimeout(r, 100));
      const finalFrames = host.querySelectorAll('[data-summary-map]').length;
      const finalErrors = host.querySelectorAll('[data-view="load-error"]').length;
      host.remove();
      const ids = KL.synthesisContent.map(x => x.id);
      return {
        total: KL.synthesisIndexData.length,
        contentLen: KL.synthesisContent.length,
        uniqueIds: new Set(ids).size,
        frames,
        finalFrames,
        loadErrors,
        finalErrors
      };
    });
    assert.equal(eagerRes.finalFrames, eagerRes.total, 'every diagram must render as syn-frame in ?load=eager');
    assert.equal(eagerRes.finalErrors, 0, 'zero load-error cards in ?load=eager');
    assert.equal(eagerRes.contentLen, eagerRes.uniqueIds, 'no duplicate entries in KL.synthesisContent');

    // 3. Eager mode via localStorage kl-load='eager' (without URL param) + reload
    await page.evaluate(() => { KL.store.setActive('p7'); localStorage.setItem('kl-load', 'eager'); });
    await page.goto('file://' + L.ROOT + '/index.html#/map/cross/7/s73');
    await page.waitForSelector('html[data-ready="1"]');
    await page.waitForSelector('[data-summary-map="s73"]');
    const lsEager = await page.evaluate(() => ({
      loaded: KL.synthesisContent.length,
      s09Ok: KL.synthesis('s09').matches('[data-summary-map="s09"]')
    }));
    assert.equal(lsEager.loaded, 308);
    assert.equal(lsEager.s09Ok, true);
    await page.evaluate(() => { localStorage.removeItem('kl-load'); });

    assert.deepEqual(errors, []);
    console.log('synthesis-eager: lazy + ?load=eager (308/308) + kl-load=eager + grade switch OK');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });

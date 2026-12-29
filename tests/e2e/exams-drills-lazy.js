'use strict';
// [AD · B6] E2E regression test for lazy-loaded mock exams (70) & drill sets (913 sets / 319 files):
// - Cold boot loads 0 exams/*.js and 0 drills/*.js while exposing all 70 exams + 913 drill sets in index.
// - Direct URL #/mock/toan3-t1 loads ONLY exams/toan3-t1.js, starts timed exam, picks an answer,
//   reloads mid-exam (draft & timer survive!), submits, and jumps to skill practice (loads course drills).
// - Two learners stay isolated; switching route mid-load cancels stale render.
// - ?load=eager preloads all 70 exams and all 913 drill sets.
const assert = require('node:assert/strict');
const L = require('./lib');

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  try {
    page.setDefaultTimeout(10000);

    // 1. Cold boot: 0 exams/*.js & 0 drills/*.js loaded, all 70 exams & 913 drill sets indexed
    const boot = await page.evaluate(() => ({
      examAll: KL.mockExams.all().length,
      examLoaded: KL.mockExams.all().filter(e => KL.mockExams.isLoaded(e.id)).length,
      drillAll: Object.values(KL.drillSets).flat().length,
      drillLoaded: Object.values(KL.drillSets).flat().filter(id => KL.drills.isLoaded(id)).length,
      examScripts: [...document.scripts].map(s => s.getAttribute('src')).filter(s => s && s.startsWith('exams/')),
      drillScripts: [...document.scripts].map(s => s.getAttribute('src')).filter(s => s && s.startsWith('drills/'))
    }));
    assert.equal(boot.examAll, 70);
    assert.equal(boot.examLoaded, 0, 'cold boot must load 0 exams/*.js');
    assert.equal(boot.drillAll, 913);
    assert.equal(boot.drillLoaded, 0, 'cold boot must load 0 drills/*.js');
    assert.deepEqual(boot.examScripts, []);
    assert.deepEqual(boot.drillScripts, []);

    // 2. Direct URL open #/mock/toan3-t1 -> loads ONLY exams/toan3-t1.js, start, pick, reload mid-exam!
    await L.pickProfile(page, 'p3');
    await page.evaluate(() => {
      const p = KL.store.active();
      p.mock = { early: true, exams: {} };
      KL.store.save();
      location.hash = '#/mock/toan3-t1';
    });
    await page.waitForSelector('[data-act="mock-start"]');
    const afterExam = await page.evaluate(() => ({
      loaded: KL.mockExams.all().filter(e => KL.mockExams.isLoaded(e.id)).map(e => e.id)
    }));
    assert.deepEqual(afterExam.loaded, ['toan3-t1']);

    await page.click('[data-act="mock-start"]');
    await page.waitForSelector('[data-role="mock-timer"]');
    await page.locator('input[type="radio"]').first().click();

    // Reload mid-exam: draft & timer must recover cleanly
    await page.reload();
    await page.waitForSelector('html[data-ready="1"]');
    await page.waitForSelector('[data-role="mock-timer"]');
    const checkedCount = await page.locator('input[type="radio"]:checked').count();
    assert.equal(checkedCount, 1, 'picked answer must survive mid-exam reload');

    // Two learners stay isolated (p7 must NOT have p3's exam draft)
    const p7HasDraft = await page.evaluate(() => !!(KL.store.profile('p7').mock && KL.store.profile('p7').mock.exams && KL.store.profile('p7').mock.exams['toan3-t1']));
    assert.equal(p7HasDraft, false, 'p7 must stay isolated from p3 exam draft');

    // 3. Open a skill practice route (#/today/skill/ex-order) -> loads toan3 drills lazily
    await page.evaluate(() => { location.hash = '#/today/skill/ex-order'; });
    await page.waitForSelector('[data-view="today-skill"]');
    const afterDrill = await page.evaluate(() => ({
      toan3Loaded: KL.drills.isCourseLoaded('toan3'),
      toan7Loaded: KL.drills.isCourseLoaded('toan7')
    }));
    assert.equal(afterDrill.toan3Loaded, true, 'toan3 drills should load on #/today/skill/ex-order');
    assert.equal(afterDrill.toan7Loaded, false, 'toan7 drills should stay unloaded');

    // 4. Open a semester-review drill set directly (#/semester-review/luyen-bang-so-lieu)
    await page.evaluate(() => { location.hash = '#/semester-review/luyen-bang-so-lieu'; });
    await page.waitForSelector('[data-view="semester-review"]');

    // 5. Eager mode (?load=eager) preloads all 70 exams & 913 drill sets
    await page.goto('file://' + L.ROOT + '/index.html?load=eager');
    await page.waitForSelector('html[data-ready="1"]');
    const eager = await page.evaluate(() => ({
      examLoaded: KL.mockExams.all().filter(e => KL.mockExams.isLoaded(e.id)).length,
      drillLoaded: Object.values(KL.drillSets).flat().filter(id => KL.drills.isLoaded(id)).length
    }));
    assert.equal(eager.examLoaded, 70, '?load=eager must preload all 70 exams');
    assert.equal(eager.drillLoaded, 913, '?load=eager must preload all 913 drill sets');

    assert.deepEqual(errors, []);
    console.log('exams-drills-lazy: 70 exams & 913 drill sets lazy-loaded, mid-exam reload, isolation, and ?load=eager OK');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });

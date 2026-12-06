/* Toán 7 skill drills through the real UI (js/drills.js + the review page), phone 390x844:
 * grade-7 profile -> Toán 7 subject page -> "Luyện kỹ năng" -> each of the 6 sets: one wrong answer, the rest right,
 * submit, score and per-question explanation shown, "Xem lại bài" opens the lesson; the subject tab stays on Toán 7.
 * Run: node tests/e2e/drills.js
 */
'use strict';
const assert = require('assert');
const L = require('./lib');

(async () => {
  const s = await L.open({ viewport: 'phone' });
  const page = s.page;
  await L.pickProfile(page, 'p7');
  const sets = await page.evaluate(() => KL.drillSets.toan7.map((id) => ({ id, n: KL.semesterExams[id].groups.reduce((a, g) => a + g.items.length, 0) })));
  assert.equal(sets.length, 6);
  for (let k = 0; k < sets.length; k++) {
    const set = sets[k];
    await page.click('[data-subject-tab="toan7"]');
    await page.waitForSelector('[data-view="subject"][data-course="toan7"] [data-role="course-drills"]');
    await L.assertNoHScroll(page, 'toan7 subject page');
    if (k === 0) await L.shot(page, 'drills-01-subject-phone');
    const link = page.locator('[data-act="open-drill"][data-exam="' + set.id + '"]');
    await link.scrollIntoViewIfNeeded(); await link.click();
    await page.waitForSelector('[data-view="semester-review"][data-exam="' + set.id + '"]');
    assert.equal(await page.getAttribute('[data-subject-tab="toan7"]', 'aria-current'), 'page', 'the Toán 7 tab stays marked on a drill page');
    const qs = page.locator('[data-semester-question]');
    assert.equal(await qs.count(), set.n, set.id + ' question count');
    // answer the first question wrong, the rest right. On-screen index of the correct option of each question (exact text match; options are shuffled on screen)
    const rightAt = await page.evaluate((id) => {
      const items = KL.semesterExams[id].groups.flatMap((g) => g.items);
      return Array.from(document.querySelectorAll('[data-semester-question]')).map((f, i) => {
        const shown = Array.from(f.querySelectorAll('label.semester-option')).map((l) => l.textContent.trim());
        const ok = items[i].question.options.find((o) => o.correct).text;
        const hits = shown.map((t, j) => (t === ok.vi || t === ok.vi + ok.en || t === (ok.vi + ' ' + ok.en) ? j : -1)).filter((j) => j >= 0);
        return hits.length === 1 ? hits[0] : -1;
      });
    }, set.id);
    for (let i = 0; i < set.n; i++) {
      const labels = qs.nth(i).locator('label.semester-option');
      let pick = rightAt[i];
      assert.ok(pick >= 0, set.id + ' q' + (i + 1) + ': exactly one option on screen is the correct one');
      const count = await labels.count();
      if (i === 0) pick = (pick + 1) % count;
      await labels.nth(pick).locator('input').check();
    }
    await L.assertNoHScroll(page, set.id);
    await page.click('[data-act="semester-submit"]');
    await page.waitForSelector('[data-role="semester-result"]:not([hidden])');
    const score = await page.textContent('[data-role="semester-result"] h2');
    assert.ok(score.indexOf((set.n - 1) + '/' + set.n) >= 0, set.id + ' score ' + score);
    const first = qs.nth(0).locator('.semester-feedback');
    assert.ok(await first.locator('.semester-why').count(), set.id + ': why the chosen option is wrong');
    const back = first.locator('[data-act="review-lesson"]');
    assert.ok(await back.count(), set.id + ': link back to the lesson');
    if (k === 0) await L.shot(page, 'drills-02-result-phone');
    const lesson = await back.getAttribute('data-lesson');
    await back.click();
    await page.waitForFunction((x) => location.hash.indexOf('#/lesson/' + x) === 0, lesson);
    console.log(set.id + ': ' + score.trim() + ', review link -> ' + lesson);
    await page.goto(page.url().split('#')[0] + '#/home'); await page.waitForSelector('.home');
  }
  assert.deepEqual(s.errors, [], 'console errors');
  await s.browser.close();
  console.log('drills e2e OK');
})().catch((e) => { console.error('DRILLS E2E FAILED:', e); process.exit(1); });

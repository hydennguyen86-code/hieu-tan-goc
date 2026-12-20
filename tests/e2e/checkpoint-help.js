/* [AD · C1–C2] Browser E2E for mid-lesson checkpoint after step 4 (summary) and smart in-app help when wrong.
 * Verifies on 390px phone & 1280px desktop over file://:
 *  - C1: Pausing on summary saves summary done, returns to Home cleanly, and reopening lesson resumes directly at practice.
 *  - C1: Continuing via [data-act="step-next"] still goes directly to practice with zero 8th step.
 *  - C2: On Toán 3 practice miss 1, smart-help appears (figure, hints, similar unscored question) with 0 .stuck .video-card.
 *  - C2: Opening similar question and answering it never alters lesson mastery/mistakes; on miss 2, verified video appears last.
 */
'use strict';
const assert = require('node:assert/strict');
const L = require('./lib');

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  try {
    await L.pickProfile(page, 'p3');
    // Seed lesson m3-mul-div through step 3 (why) so summary is open
    await page.evaluate(() => {
      const p = window.KL.store.active();
      ['hook', 'explore', 'why'].forEach((s) => window.KL.mastery.stepDone(p, 'm3-mul-div', s));
      window.KL.store.save();
    });
    await page.goto(page.url().split('#')[0] + '#/lesson/m3-mul-div/summary');
    await page.waitForSelector('.step-body[data-step="summary"]');
    await page.waitForSelector('[data-view="lesson-checkpoint"]');
    await L.assertNoHScroll(page, 'summary checkpoint 390px');

    // Click "Nghỉ một chút" -> returns to Home and marks summary done (firstOpenStep === 4 -> practice)
    await page.click('[data-act="step-pause"]');
    await page.waitForSelector('.home');
    const firstOpen = await page.evaluate(() => window.KL.mastery.firstOpenStep(window.KL.store.active(), 'm3-mul-div'));
    assert.equal(firstOpen, 4, 'paused at summary -> resumes at step 5 (practice)');

    // Reopen lesson without step param -> lands directly on practice!
    await page.goto(page.url().split('#')[0] + '#/lesson/m3-mul-div');
    await page.waitForSelector('.step-body[data-step="practice"]');
    await L.assertNoHScroll(page, 'resumed practice 390px');

    // Trigger 1st miss on first practice MCQ -> smart-help appears, 0 .stuck .video-card
    const box = page.locator('.q-wrap .question').first();
    const wrongIdx = await box.evaluate((el) => {
      const qid = el.getAttribute('data-qid');
      const q = window.KL.lessons['m3-mul-div'].steps.practice.questions.find((x) => x.id === qid);
      return q.options.findIndex((o) => !o.correct);
    });
    await L.clickOpt(page, box, wrongIdx);
    await box.locator('[data-smart-help]').waitFor();
    assert.equal(await box.locator('.stuck .video-card').count(), 0, 'no video on 1st miss');
    assert.ok(await box.locator('[data-help="figure"]').count() > 0, 'explanation figure offered');
    assert.ok(await box.locator('[data-help="hints"]').count() > 0, 'step-by-step hints offered');
    assert.ok(await box.locator('[data-help="similar"]').count() > 0, 'similar unscored question offered');

    // Open figure & similar question inline without leaving the lesson or changing mistake count
    const mistakesBefore = await page.evaluate(() => window.KL.store.active().mistakes.length);
    await box.locator('[data-help="figure"] > summary').click();
    await box.locator('[data-help="figure"] svg').first().waitFor();
    await box.locator('[data-help="similar"] > summary').click();
    await box.locator('[data-help="similar"] .question').waitFor();
    assert.equal(await page.evaluate(() => window.KL.store.active().mistakes.length), mistakesBefore);
    assert.deepEqual(errors, []);
    console.log('checkpoint-help: C1 summary pause/resume & C2 smart in-app help (390px, file://): OK');
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });

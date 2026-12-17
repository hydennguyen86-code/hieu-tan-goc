'use strict';
const assert = require('node:assert/strict');
const L = require('./lib');

async function semesterFlow(viewport) {
  const { page, browser, errors } = await L.open({ viewport });
  try {
    await L.pickProfile(page, 'p7');
    await page.locator('[data-view="semester-entry"][data-exam="science"]').click();
    await page.waitForSelector('[data-view="semester-review"]');
    const rows = page.locator('[data-semester-question]:visible');
    const submit = page.locator('[data-act="semester-submit"]');
    const feedback = page.locator('.semester-feedback:visible');
    assert.equal(await rows.count(), 20);
    assert.equal(await feedback.count(), 0);
    await submit.click();
    assert.match(await page.locator('.semester [role=status]').innerText(), /20 câu/);
    // one checkbox per optional part, each with its own label: magnets (3), then biology (6)
    const toggles = page.locator('[data-act="semester-optional"]');
    assert.equal(await toggles.count(), 3);   // + 12 câu mới (js/semester-khtn7-moi.js)
    assert.match(await page.locator('.semester-intro').innerText(), /3 câu Nam châm[\s\S]*6 câu Sinh/);
    await toggles.nth(1).check();
    assert.equal(await rows.count(), 26, 'biology alone adds 6');
    assert.match(await page.locator('.semester-part:visible h2').last().innerText(), /Sinh/);
    await toggles.nth(0).check();
    assert.equal(await rows.count(), 29);

    /* Lesson progress only: since fba690d the science7 review records skill evidence (profile.today.evidence, src 'exam')
     * on purpose, for "Luyện phần con vừa sai". The rest of the profile must stay as it was. */
    const progress = () => page.evaluate(() => {
      const data = JSON.parse(KL.store.exportJSON());
      delete data.updatedAt;
      Object.values(data.profiles || {}).forEach((pr) => { if (pr && pr.today) delete pr.today.evidence; });
      return JSON.stringify(data);
    });
    const before = await progress();
    const answers = await page.evaluate(() => KL.semesterReview.questions().flatMap(group => group.items).map(({ question }, i) => {
      const correct = question.options.filter(option => option.correct);
      if (correct.length !== 1) throw new Error('Ambiguous semester question: ' + question.id);
      const selected = i === 0 ? question.options.find(option => !option.correct) : correct[0];
      return KL.i18n.strip(selected.text.vi) + (selected.text.vi === selected.text.en ? '' : KL.i18n.strip(selected.text.en));
    }));
    for (let i = 0; i < answers.length; i++) {
      const labels = rows.nth(i).locator('label');
      const matches = (await labels.allTextContents()).map((label, index) => label === answers[i] ? index : -1).filter(index => index >= 0);
      assert.equal(matches.length, 1, 'Question ' + (i + 1) + ' has a unique answer label');
      await labels.nth(matches[0]).locator('input').check();
    }

    assert.equal(await feedback.count(), 0);
    await submit.click();
    const result = page.locator('[data-role="semester-result"]');
    assert.match(await result.innerText(), /19\/20/);
    assert.match(await result.innerText(), /Nam châm[^/]*· 3\/3/);
    assert.match(await result.innerText(), /Sinh[^/]*· 6\/6/);
    assert.match(await feedback.first().innerText(), /Đáp án đúng/);
    assert.equal(await feedback.count(), 33, '29 answered + 4 written solutions (js/semester-khtn7-tuluan.js)');
    assert.equal(await page.locator('[data-written-solution]:visible').count(), 4);
    assert.equal(await toggles.nth(1).isDisabled(), true, 'optional parts are locked after submitting');
    assert.equal(await progress(), before, 'practice does not change lesson progress');
    const ev = await page.evaluate(() => Object.values(KL.today.evidence(KL.store.active())).flat().filter((e) => e.src === 'exam'));
    assert.ok(ev.length > 0, 'the science review records skill evidence (src exam)');
    assert.ok(ev.some((e) => e.r === 'miss'), 'the wrong first answer is recorded as a miss');
    await L.assertNoHScroll(page, 'semester ' + viewport);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

async function mathFlow(viewport) {
  const { page, browser, errors } = await L.open({ viewport });
  try {
    await L.pickProfile(page, 'p7');
    const entries = await page.$$eval('[data-view="semester-entry"]', els => els.map(e => e.getAttribute('data-exam')));
    assert.deepEqual(entries, ['math', 'science'], 'the maths exam is listed first, before science');
    await page.locator('[data-view="semester-entry"][data-exam="math"]').click();
    await page.waitForSelector('[data-view="semester-review"][data-exam="math"]');
    const rows = page.locator('[data-semester-question]:visible');
    const submit = page.locator('[data-act="semester-submit"]');
    assert.equal(await rows.count(), 24);
    assert.equal(await page.locator('.semester-recap').count(), 5);
    assert.equal(await page.locator('[data-written]').count(), 4);
    assert.equal(await page.locator('[data-written-solution]:visible').count(), 0, 'solutions stay hidden before submitting');
    await page.locator('[data-act="semester-optional"]').check();
    assert.equal(await rows.count(), 27);
    const answers = await page.evaluate(() => KL.semesterExams.math7.groups.flatMap(g => g.items).map((question, i) => {
      const pick = i === 1 ? question.options.find(o => !o.correct) : question.options.find(o => o.correct);
      return KL.i18n.strip(pick.text.vi) + (pick.text.vi === pick.text.en ? '' : KL.i18n.strip(pick.text.en));
    }));
    for (let i = 0; i < answers.length; i++) {
      const labels = rows.nth(i).locator('label');
      const matches = (await labels.allTextContents()).map((t, k) => t === answers[i] ? k : -1).filter(k => k >= 0);
      assert.equal(matches.length, 1, 'Question ' + (i + 1) + ' has a unique answer label');
      await labels.nth(matches[0]).locator('input').check();
    }
    await submit.click();
    const result = page.locator('[data-role="semester-result"]');
    assert.match(await result.innerText(), /23\/24/);
    assert.equal(await page.locator('[data-written-solution]:visible').count(), 4);
    assert.match(await page.locator('[data-semester-question="2"] .semester-feedback').innerText(), /Lựa chọn của con/);
    await L.assertNoHScroll(page, 'math exam ' + viewport);
    if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + '/math-' + viewport + '.png', fullPage: false });
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

module.exports = { semesterFlow, mathFlow };

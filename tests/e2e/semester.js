'use strict';
const assert = require('node:assert/strict');
const L = require('./lib');

async function semesterFlow(viewport) {
  const { page, browser, errors } = await L.open({ viewport });
  try {
    await L.pickProfile(page, 'p7');
    await page.locator('[data-view="semester-entry"] a').click();
    await page.waitForSelector('[data-view="semester-review"]');
    const rows = page.locator('[data-semester-question]:visible');
    const submit = page.locator('[data-act="semester-submit"]');
    const feedback = page.locator('.semester-feedback:visible');
    assert.equal(await rows.count(), 20);
    assert.equal(await feedback.count(), 0);
    await submit.click();
    assert.match(await page.locator('.semester [role=status]').innerText(), /20 câu/);
    await page.locator('[data-act="semester-optional"]').check();
    assert.equal(await rows.count(), 23);

    const before = await page.evaluate(() => KL.store.exportJSON());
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
    assert.match(await result.innerText(), /3\/3/);
    assert.match(await feedback.first().innerText(), /Đáp án đúng/);
    assert.equal(await feedback.count(), 23);
    assert.equal(await page.evaluate(() => KL.store.exportJSON()), before, 'practice does not change lesson progress');
    await L.assertNoHScroll(page, 'semester ' + viewport);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

module.exports = { semesterFlow };

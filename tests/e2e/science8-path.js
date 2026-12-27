'use strict';
const assert = require('node:assert/strict');
const L = require('./lib');

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  try {
    await page.click('[data-act="new-learner"]');
    await page.fill('#learner-name', 'Hồ sơ thử Sinh 8');
    await page.selectOption('#learner-grade', '8');
    await page.click('[data-view="profile-create"] button[type="submit"]');
    await page.waitForSelector('.home');
    const child = await page.evaluate(() => KL.store.active().id);
    // the home suggests for one subject at a time: "Đổi môn" offers Sinh 8 too
    await page.click('[data-act="htg-subject"]');
    await page.click('#htg-courses [data-course="sinhhoc8"]');
    await page.waitForSelector('.htg-hero[data-course="sinhhoc8"]');
    await page.click('[data-view="courses"] a[href="#/subject/sinhhoc8"]');
    await page.waitForSelector('.course-page[data-course="sinhhoc8"]');
    assert.equal(await page.locator('[data-role="science-skills"] li').count(), 143);
    await L.assertNoHScroll(page, 'Sinh 8');
    await page.click('[data-view="subject"] a[href^="#/today/where"]');
    await page.click('[data-act="where-start"]');
    const plan = await page.evaluate(() => KL.today.placementPlan('sinhhoc8'));
    assert.ok(plan.length > 0);
    for (const item of plan) {
      await L.answer(page, item.lesson, null, item.question, 'right');
      await page.click('[data-act="where-next"]');
    }
    await page.waitForSelector('[data-where-done]');
    await page.evaluate(() => { location.hash = '#/subject/sinhhoc8'; });
    await page.waitForSelector('.course-page[data-course="sinhhoc8"]');
    const sid = plan[0].skill;
    await page.click('[data-role="science-skills"] a[href="#/today/skill/' + sid + '"]');
    await page.waitForSelector('[data-view="today-skill"]');
    const session = await page.evaluate(() => KL.store.active().today['session-sinhhoc8'].items.map((it) => ({
      lesson: it.lesson, question: KL.guard.findQuestion(it.lesson, it.q).q
    })));
    for (const it of session) await L.answer(page, it.lesson, null, it.question, 'right');
    await page.waitForSelector('[data-skill-done]');
    await page.reload();
    await page.waitForSelector('[data-view="today-skill"]');
    const followup = await page.evaluate((skill) => KL.store.active().today.followups.find((f) => f.skill === skill), sid);
    assert.ok(followup && !session.some((it) => it.question.id === followup.q));
    await page.evaluate((f) => {
      KL.now = () => new Date(Date.parse(f.dueAt) + 1000);
      location.hash = '#/today/variant/sinhhoc8';
    }, followup);
    await page.waitForSelector('[data-view="today-variant"] .question');
    const q = await page.evaluate((f) => KL.guard.findQuestion(f.lesson, f.q).q, followup);
    await L.answer(page, followup.lesson, null, q, 'right');
    await page.waitForSelector('[data-variant-done="right"]');
    await L.enterParent(page);
    const report = page.locator('[data-path-report="' + child + '"][data-course="sinhhoc8"] [data-report="last-review"]');
    assert.match(await report.innerText(), /đúng/);
    assert.deepEqual(errors, []);
    console.log('Sinh 8: 143 kỹ năng, kiểm tra đầu vào, luyện, ôn câu khác và báo cáo tại 390 px.');
  } finally { await browser.close(); }
})().catch((err) => { console.error(err); process.exitCode = 1; });

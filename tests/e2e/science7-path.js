'use strict';
const assert = require('node:assert/strict');
const L = require('./lib');
const COURSES = [['hoahoc7', 'c7-atom-parts'], ['vatly7', 'p7-speed-calc'], ['sinhhoc7', 'b7-ps-factors']];

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  try {
    await page.click('[data-act="new-learner"]');
    await page.fill('#learner-name', 'Hồ sơ thử KHTN');
    await page.selectOption('#learner-grade', '7');
    await page.click('[data-view="profile-create"] button[type="submit"]');
    await page.waitForSelector('.home');
    const route = async (hash, selector) => {
      await page.evaluate((value) => { location.hash = value; }, hash);
      await page.waitForSelector(selector);
    };

    for (const [course] of COURSES) {
      await route('#/subject/' + course, '[data-role="science-skills"]');
      await L.assertNoHScroll(page, course);
      await page.click('[data-view="subject"] a[href^="#/today/where"]');
      await page.click('[data-act="where-start"]');
      const plan = await page.evaluate((c) => KL.today.placementPlan(c), course);
      for (const item of plan) {
        await L.answer(page, item.lesson, null, item.question, 'right');
        await page.click('[data-act="where-next"]');
      }
      await page.waitForSelector('[data-where-done]');
    }

    await route('#/semester-review', '[data-semester-question]');
    const exam = await page.evaluate(() => KL.semesterExams.science7.groups());
    const wrongSkills = new Set(COURSES.map(([, id]) => id));
    // the biology part of the review is optional (taught in semester 1 by some schools): tick it, so Sinh 7 gets evidence too
    const bio = exam.findIndex((group) => group.optional && /Sinh/.test(group.title.vi));
    assert.ok(bio >= 0, 'optional biology part');
    await page.check('[data-act="semester-optional"][data-part="' + bio + '"]');
    const choices = await page.evaluate((groups) => groups.flatMap((group, g) => group.items.map((item) => ({
      group: g, optional: group.optional,
      skill: KL.today.skillOf(item.lesson, item.question.id).id,
      options: item.question.options.map((o) => ({ correct: !!o.correct, text: o.text.vi.replace(/\*\*/g, '') }))
    }))), exam);
    for (let i = 0; i < choices.length; i++) {
      if (choices[i].optional && choices[i].group !== bio) continue;   // the other optional part stays off
      const row = choices[i], wrong = wrongSkills.delete(row.skill);
      const opt = row.options.find((o) => o.correct !== wrong);
      await page.locator('[data-semester-question="' + (i + 1) + '"] label').filter({ hasText: opt.text }).first().click();
    }
    assert.equal(wrongSkills.size, 0);
    await page.click('[data-act="semester-submit"]');
    const hrefs = await page.locator('[data-role="semester-missed-skills"] a').evaluateAll((links) => links.map((a) => a.getAttribute('href')));
    for (const [course, sid] of COURSES) {
      assert.ok(hrefs.includes('#/today/skill/' + sid));
      await route('#/today/skill/' + sid, '[data-view="today-skill"]');
      const session = await page.evaluate((c) => KL.store.active().today['session-' + c].items.map((q) => ({
        lesson: q.lesson, question: KL.guard.findQuestion(q.lesson, q.q).q
      })), course);
      for (const item of session) await L.answer(page, item.lesson, null, item.question, 'right');
      await page.waitForSelector('[data-skill-done]');
      const scheduled = await page.evaluate((id) => KL.store.active().today.followups.find((f) => f.skill === id), sid);
      assert.ok(!session.some((item) => item.question.id === scheduled.q));
      await page.reload();
      await page.waitForSelector('[data-view="today-skill"]');
      await page.evaluate((due) => { KL.now = () => new Date(Date.parse(due) + 1000); }, scheduled.dueAt);
      await route('#/today/variant/' + course, '[data-view="today-variant"] .question');
      const recheck = await page.evaluate((f) => KL.guard.findQuestion(f.lesson, f.q).q, scheduled);
      await L.answer(page, scheduled.lesson, null, recheck, 'right');
      assert.equal(await page.evaluate((f) => KL.store.active().today.followups.find((x) => x.skill === f.skill).result.first, scheduled), true);
    }

    const learner = await page.evaluate(() => KL.store.active().id);
    await L.enterParent(page);
    for (const [course] of COURSES) {
      const report = page.locator('[data-path-report][data-course="' + course + '"][data-path-report="' + learner + '"] [data-report="last-review"]');
      assert.match(await report.textContent(), /đúng/);   // folded courses: read the text, not what is painted
      assert.equal(await page.locator('[data-path-report][data-course="' + course + '"]:not([data-path-report="' + learner + '"])').filter({ hasText: /chưa ôn lần nào/ }).count(), 1);
    }
    assert.deepEqual(errors, []);
    console.log('Hóa 7, Lý 7 và Sinh 7: đầu vào, đề ôn → luyện → ôn lại → báo cáo, 390 px.');
  } finally { await browser.close(); }
})().catch((error) => { console.error(error); process.exitCode = 1; });

/* Atlas skill placement on every subject page, through the real UI.
 */
'use strict';
const L = require('./lib');

function check(condition, message) { if (!condition) throw new Error(message); }

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'desktop' });
  const courses = await page.evaluate(() => {
    const byCourse = {};
    for (const skill of KL.today.SKILLS) (byCourse[skill.course] || (byCourse[skill.course] = [])).push(skill.id);
    return Object.keys(byCourse).sort().map((id) => ({ id, grade: KL.courses.get(id).grade, skills: byCourse[id] }));
  });
  const total = courses.reduce((n, course) => n + course.skills.length, 0);
  check(total >= 420, 'Atlas skill catalog should contain 420 entries; got ' + total);

  // Use the app's seeded p3/p7 learners and add clean, deterministic learners for the other grades.
  const profiles = await page.evaluate(() => {
    const byGrade = { 3: 'p3', 7: 'p7' };
    const grades = Array.from(new Set(KL.today.SKILLS.map((skill) => KL.courses.get(skill.course).grade))).sort((a, b) => a - b);
    for (const grade of grades) {
      if (byGrade[grade]) continue;
      const profile = KL.store.createProfile('Atlas Test ' + grade, grade);
      if (!profile) throw new Error('Could not seed test learner for grade ' + grade);
      byGrade[grade] = profile.id;
    }
    return byGrade;
  });

  for (const viewport of ['desktop', 'phone']) {
    await page.setViewportSize(viewport === 'phone' ? { width: 390, height: 844 } : { width: 1280, height: 800 });
    for (const course of courses) {
      await page.evaluate((id) => KL.store.setActive(id), profiles[course.grade]);
      await page.goto('file://' + L.ROOT + '/index.html#/subject/' + course.id);
      await page.waitForSelector('[data-view="subject"][data-course="' + course.id + '"]');
      const placement = await page.evaluate(id => KL.today.placementPlan(id).length > 0, course.id);
      check(await page.locator('[data-view="subject"] a[href^="#/today/where"]').count() === Number(placement), course.id + ' placement count');
      const links = page.locator('[data-view="subject"] .practice-choice');
      const actual = await links.evaluateAll((els) => els.map((el) => el.getAttribute('href').replace('#/today/skill/', '')));
      const expected = course.skills.slice().sort();
      const sortedActual = actual.slice().sort();
      check(JSON.stringify(sortedActual) === JSON.stringify(expected), course.id + ' (' + viewport + '): skill links should match the catalog exactly once; got ' + actual.length + '/' + expected.length);
      check(new Set(actual).size === actual.length, course.id + ' (' + viewport + '): duplicate placement link');
      if (course.id === 'hoahoc7' && process.env.SHOTS) {
        const tag = await page.addStyleTag({content: '.header{position:static!important}'});
        await page.locator('.practice-topics').screenshot({path: process.env.SHOTS + '/skills-' + viewport + '.png', animations:'disabled'});
        await tag.evaluate(el => el.remove());
      }
      const display = await links.first().evaluate((el) => getComputedStyle(el).display);
      check(display === 'grid', course.id + ' (' + viewport + '): skill choice should use the horizontal grid layout, got ' + display);
      await L.assertNoHScroll(page, course.id + ' ' + viewport);
    }
  }
  check(errors.length === 0, 'browser errors: ' + errors.join(' | '));
  await browser.close();
  console.log('atlas-skills e2e: all catalog skills appear once on their subject pages at desktop and phone widths');
})().catch((error) => { console.error(error); process.exit(1); });

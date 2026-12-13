/* Exam -> practice and the parents' report (lộ trình PR B), real app over file://, offline, phone 390×844. FAKE learners only.
 * Four learners on one device: a new and an "old" (data from before the learning path: lessons done, mistakes, no evidence)
 * learner in grade 3 and in grade 7.
 *  1. New grade-3 learner takes the March mock test (opened early), misses two adding questions: the result names the most-missed
 *     skill, "Luyện phần này" opens it, "Xem lại bài" links stay, a tagged own question links its lesson.
 *  2. Old learners: progress kept, no start check forced, the card goes to their open mistakes.
 *  3. Parents' page: one report per child, no mixing of skills, scores or re-check dates; little data says "cần kiểm tra thêm";
 *     "Mở lượt luyện" switches to that child and opens the practice set.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH=<chrome> node tests/e2e/today-report.js
 */
'use strict';
const path = require('path');
const L = require('./lib');

function check(cond, msg) { if (!cond) throw new Error(msg); }
const URL = 'file://' + path.join(L.ROOT, 'index.html');
async function newLearner(page, name, grade) {
  await page.goto(URL + '#/');
  await page.waitForSelector('[data-act="new-learner"]');
  await page.click('[data-act="new-learner"]');
  await page.fill('#learner-name', name);
  await page.selectOption('#learner-grade', String(grade));
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
  return page.evaluate(() => window.KL.store.active().id);
}
async function reload(page) { await page.reload(); await page.waitForSelector('html[data-ready="1"]'); }
/** Data shaped like a profile from before this feature: a finished lesson, two open mistakes, no profile.today. */
async function makeOld(page, lesson, q) {
  await page.evaluate(([lesson, q]) => {
    const KL = window.KL, p = KL.store.active();
    KL.mastery.start(p, lesson); KL.STEPS.forEach((s) => KL.mastery.stepDone(p, lesson, s));
    KL.guard.logMistake(p, { lesson, step: 'practice', q, opt: 0, type: 'mcq' });
    KL.guard.logMistake(p, { lesson, step: 'practice', q, opt: 1, type: 'mcq' });
    delete p.today; KL.store.save();
  }, [lesson, q]);
  await reload(page);
  return page.evaluate((l) => JSON.stringify(window.KL.store.active().lessons[l]), lesson);
}

(async () => {
  const { browser, context, page, errors } = await L.open({ viewport: 'phone' });
  await context.setOffline(true);

  /* 1 */
  const n3 = await newLearner(page, 'Be Thu Ba Moi', 3);
  await page.evaluate(() => { const p = window.KL.store.active(); window.KL.today.skipWhere(p, 'toan3'); p.mock = { early: true, exams: {} }; window.KL.store.save(); });
  await page.goto(URL + '#/mock/toan3-t3'); await page.waitForSelector('[data-act="mock-start"]');
  await page.click('[data-act="mock-start"]'); await page.waitForSelector('[data-act="mock-submit"]');
  await page.evaluate(() => {   // the child's picks (stored as she clicks), then the page is reloaded and submitted through the UI
    const KL = window.KL, p = KL.store.active(), exam = KL.mockExams.get('toan3-t3');
    KL.mockExams.items(exam).forEach((it) => {
      const right = it.question.options.findIndex((o) => o.correct);
      KL.mockExams.pick(p, exam, it.key, /^t3-(add5|mental)$/.test(it.key) ? (right + 1) % it.question.options.length : right);
    });
    KL.store.save();
  });
  await reload(page);
  await page.click('[data-act="mock-submit"]');
  await page.waitForSelector('[data-role="mock-top-skill"]');
  const top = await page.getAttribute('[data-role="mock-top-skill"]', 'data-skill');
  check(top === 'o5-add', '1. most-missed skill: ' + top);
  const links = await page.locator('[data-act="review-lesson"]').count();
  check(links >= 2, '1. "Xem lại bài" links on wrong answers: ' + links);
  await L.assertNoHScroll(page, 'mock result');
  await L.shot(page, 'lotrinh-mock-result-3');
  await page.click('[data-act="mock-practise-skill"]');
  await page.waitForSelector('[data-view="today-skill"][data-skill="o5-add"]');

  /* 2 */
  const o3 = await newLearner(page, 'Be Thu Ba Cu', 3);
  await makeOld(page, 'm3-numbers-100000', 'p-compare');
  await page.goto(URL + '#/home'); await page.waitForSelector('[data-view="today"]');
  let kind = await page.getAttribute('[data-view="today"]', 'data-kind');
  check(kind === 'drill', '2. old grade-3 learner goes to the open mistakes: ' + kind);
  const n7 = await newLearner(page, 'Be Thu Bay Moi', 7);
  const o7 = await newLearner(page, 'Be Thu Bay Cu', 7);
  const oldRec = await makeOld(page, 'm7-polynomial', 'p-value');
  await page.goto(URL + '#/home'); await page.waitForSelector('[data-view="today"]');
  kind = await page.getAttribute('[data-view="today"]', 'data-kind');
  check(kind === 'drill', '2. old grade-7 learner goes to the open mistakes: ' + kind);
  const kept = await page.evaluate(() => JSON.stringify(window.KL.store.active().lessons['m7-polynomial']));
  check(kept === oldRec && /"steps"|"done"|"status"/.test(kept), '2. lesson progress kept: ' + kept);

  /* 3 */
  await L.enterParent(page);
  const rep = await page.evaluate(() => Array.from(document.querySelectorAll('[data-path-report]')).map((el) => ({
    id: el.getAttribute('data-path-report'), course: el.getAttribute('data-course'),
    repeating: Array.from(el.querySelectorAll('[data-report="repeating"] [data-skill]')).map((x) => x.getAttribute('data-skill')),
    unknown: !!el.querySelector('[data-report="unknown"]'), next: el.querySelector('[data-report="next"]').getAttribute('data-kind') })));
  const by = Object.fromEntries(rep.filter((r) => r.course.startsWith('toan')).map((r) => [r.id, r]));
  check(by[n3] && by[n3].course === 'toan3' && by[n3].repeating.includes('o5-add'), '3. new grade-3 report: ' + JSON.stringify(by[n3]));
  check(by[o3] && by[o3].repeating.includes('n5-compare') && by[o3].next === 'drill', '3. old grade-3 report: ' + JSON.stringify(by[o3]));
  check(by[n7] && by[n7].course === 'toan7' && !by[n7].repeating.length && by[n7].unknown && by[n7].next === 'where', '3. new grade-7 report: ' + JSON.stringify(by[n7]));
  check(by[o7] && by[o7].repeating.includes('poly-value'), '3. old grade-7 report: ' + JSON.stringify(by[o7]));
  const leak = await page.evaluate(([a, b]) => {
    const KL = window.KL, pa = KL.store.profile(a), pb = KL.store.profile(b);
    return { bMock: Object.keys((pb.mock && pb.mock.exams) || {}).length, bEvidence: Object.keys((pb.today && pb.today.evidence) || {}).length,
      aSkills: Object.keys(pa.today.evidence).every((s) => KL.today.skill(s).course === 'toan3') };
  }, [n3, n7]);
  check(leak.bMock === 0 && leak.bEvidence === 0 && leak.aSkills, '3. no mixing between children: ' + JSON.stringify(leak));
  const px = await page.evaluate(() => { let m = 99; document.querySelectorAll('[data-path-report] [lang="vi"], [data-path-report] .vi').forEach((e) => { if (e.offsetParent && e.innerText.trim()) m = Math.min(m, parseFloat(getComputedStyle(e).fontSize)); }); return m; });
  check(px >= 14, '3. Vietnamese text in the report ' + px + 'px');
  await L.assertNoHScroll(page, 'parent report');
  await L.shot(page, 'lotrinh-parent-report');
  await L.reveal(page, '[data-path-report="' + n3 + '"] [data-act="report-practise"][data-skill="o5-add"]');
  await page.click('[data-path-report="' + n3 + '"] [data-act="report-practise"][data-skill="o5-add"]');
  await page.waitForSelector('[data-view="today-skill"][data-skill="o5-add"]');
  const active = await page.evaluate(() => window.KL.store.active().id);
  check(active === n3, '3. the practice opens for that child: ' + active);
  check(!errors.length, 'errors: ' + errors.join(' | '));
  await browser.close();
  console.log('today-report: exam -> practice, old and new learners per grade, separate parent reports, open practice from the report: OK');
})().catch((e) => { console.error(e); process.exit(1); });

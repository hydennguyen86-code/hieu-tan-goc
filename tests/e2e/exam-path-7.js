/* A real path for the new grade-7 content (m7-perpendicular-bisectors-altitudes, 06/12), app over file://, offline, phone 390×844, FAKE learners only:
 *  0. The new lesson opens from the Toán 3 subject page.
 *  1. Mock test of April: the child misses m7-alt-def (which segment is the altitude) -> the result names skill pb-ortho, "Luyện phần này" opens it.
 *  2. Practice: 3 questions of that skill (first one wrong, then reload, then right) -> evidence hint/solo/solo, a re-check is
 *     booked with ANOTHER question.
 *  3. 3 days later the card asks that other question; right -> "tự làm được" after a re-check.
 *  4. Parents' page: this child's Toán 7 report lists the skill as done alone; a second (grade-3) child's report stays empty.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH=<chrome> node tests/e2e/exam-path-7.js
 */
'use strict';
const path = require('path');
const L = require('./lib');

const CASE = { grade: 7, course: 'toan7', exam: 'toan7-t4', miss: 'm7-alt-def', skill: 'pb-ortho', lesson: 'm7-perpendicular-bisectors-altitudes' };
const URL = 'file://' + path.join(L.ROOT, 'index.html');
function check(cond, msg) { if (!cond) throw new Error(msg); }
async function reload(page) { await page.reload(); await page.waitForSelector('html[data-ready="1"]'); }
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
async function travel(page, days) {
  await page.evaluate((d) => { const off = d * 864e5; const base = Date.now; window.KL.now = () => new Date(base() + off); }, days);
}

(async () => {
  const c = CASE;
  const { browser, context, page, errors } = await L.open({ viewport: 'phone' });
  await context.setOffline(true);
  const other = await newLearner(page, 'Be Thu Khac', c.grade === 3 ? 7 : 3);
  const me = await newLearner(page, 'Be Thu Lop ' + c.grade, c.grade);
  await page.evaluate((cs) => { const p = window.KL.store.active(); window.KL.today.skipWhere(p, cs); p.mock = { early: true, exams: {} }; window.KL.store.save(); }, c.course);

  /* 0 */
  await page.click('[data-subject-tab="' + c.course + '"]'); await page.waitForSelector('[data-view="subject"]');
  await page.click('[data-lesson="' + c.lesson + '"]');
  await page.waitForSelector('.step-body[data-step="hook"], [data-view="lesson-locked"]');
  if (await page.locator('[data-view="lesson-locked"]').count()) {   // a new learner meets the prerequisite gate; a parent opens all lessons
    await page.evaluate(() => { const p = window.KL.store.active(); p.unlockAll = true; window.KL.store.save(); window.KL.app.route(); });
    await page.waitForSelector('.step-body[data-step="hook"]');
  }
  await L.assertNoHScroll(page, 'lesson ' + c.lesson);
  await L.shot(page, 'exam-path-' + c.grade + '-lesson');

  /* 1 */
  await page.goto(URL + '#/mock/' + c.exam); await page.waitForSelector('[data-act="mock-start"]');
  await page.click('[data-act="mock-start"]'); await page.waitForSelector('[data-act="mock-submit"]');
  await page.evaluate(([id, miss]) => {
    const KL = window.KL, p = KL.store.active(), exam = KL.mockExams.get(id);
    KL.mockExams.items(exam).forEach((it) => {
      const right = it.question.options.findIndex((o) => o.correct);
      KL.mockExams.pick(p, exam, it.key, it.key === miss ? (right + 1) % it.question.options.length : right);
    });
    KL.store.save();
  }, [c.exam, c.miss]);
  await reload(page);
  await page.click('[data-act="mock-submit"]');
  await page.waitForSelector('[data-role="mock-top-skill"]');
  const top = await page.getAttribute('[data-role="mock-top-skill"]', 'data-skill');
  check(top === c.skill, '1. most-missed skill: ' + top);
  await L.assertNoHScroll(page, 'mock result');
  await L.shot(page, 'exam-path-' + c.grade + '-result');
  await page.click('[data-act="mock-practise-skill"]');
  await page.waitForSelector('[data-view="today-skill"][data-skill="' + c.skill + '"]');

  /* 2 */
  const items = await page.evaluate(() => window.KL.store.active().today.session.items);
  check(items.length === 3 && items.every((it) => it.lesson === c.lesson), '2. three questions of the lesson: ' + JSON.stringify(items));
  const qs = await page.evaluate((list) => list.map((it) => window.KL.guard.findQuestion(it.lesson, it.q).q), items);
  await L.answer(page, items[0].lesson, 'skill', qs[0], 'wrong-first');
  await reload(page);
  await page.waitForSelector('[data-q-done="' + items[0].q + '"]');
  for (let i = 1; i < 3; i++) await L.answer(page, items[i].lesson, 'skill', qs[i], 'right');
  await page.waitForSelector('[data-skill-done]');
  await L.assertNoHScroll(page, 'skill done');
  await L.shot(page, 'exam-path-' + c.grade + '-skill');
  const ev = await page.evaluate((sid) => window.KL.today.evidence(window.KL.store.active())[sid].map((e) => e.src + ':' + e.r), c.skill);
  check(ev.includes('exam:miss') && ev.filter((e) => /^skill:/.test(e)).join() === 'skill:hint,skill:solo,skill:solo', '2. evidence ' + JSON.stringify(ev));
  const f = await page.evaluate((sid) => window.KL.store.active().today.followups.find((x) => x.skill === sid && !x.result), c.skill);
  check(f && !items.some((it) => it.q === f.q), '2. re-check with another question: ' + JSON.stringify(f));

  /* 3 */
  await travel(page, 3); await page.evaluate(() => { location.hash = '#/home'; }); await page.waitForSelector('[data-view="today"]');
  await page.evaluate(() => window.KL.app.route()); await page.waitForSelector('[data-view="today"]');
  const kind = await page.getAttribute('[data-view="today"]', 'data-kind');
  check(kind === 'variant', '3. re-check card: ' + kind);
  await page.click('[data-act="today-go"]');
  await page.waitForSelector('[data-view="today-variant"]');
  const vq = await page.evaluate((x) => window.KL.guard.findQuestion(x.lesson, x.q).q, f);
  await L.answer(page, f.lesson, 'variant', vq, 'right');
  await page.waitForSelector('[data-variant-done="right"]');
  const st = await page.evaluate((sid) => window.KL.today.skillStatus(window.KL.store.active(), sid), c.skill);
  check(st.status === 'solid' && st.recheck && st.recheck.ok, '3. status after re-check: ' + JSON.stringify(st));

  /* 4 */
  await L.enterParent(page);
  await page.waitForSelector('[data-path-report="' + me + '"]');
  const rep = await page.evaluate(([a, b]) => {
    const one = (id) => { const el = document.querySelector('[data-path-report="' + id + '"]'); return el && { course: el.getAttribute('data-course'),
      solid: (el.querySelector('[data-report="solid"]') || { innerText: '' }).innerText, text: el.innerText }; };
    return { me: one(a), other: one(b) };
  }, [me, other]);
  const name = await page.evaluate((sid) => window.KL.today.skill(sid).name.vi.toLowerCase(), c.skill);
  check(rep.me && rep.me.course === c.course && rep.me.solid.toLowerCase().includes(name), '4. report of this child: ' + JSON.stringify(rep.me));
  const otherEv = await page.evaluate((id) => Object.keys((window.KL.store.profile(id).today || {}).evidence || {}).length, other);
  check(rep.other && !rep.other.solid.toLowerCase().includes(name) && otherEv === 0, '4. other child stays apart: ' + JSON.stringify(rep.other) + ' evidence ' + otherEv);
  await L.assertNoHScroll(page, 'parent report');
  await L.shot(page, 'exam-path-' + c.grade + '-parent');
  check(!errors.length, 'errors: ' + errors.join(' | '));
  await browser.close();
  console.log('exam-path-' + c.grade + ': lesson opens, missed exam question -> ' + c.skill + ' practice -> re-check with another question -> parent report: OK');
})().catch((e) => { console.error(e); process.exit(1); });

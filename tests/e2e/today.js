/* "Hôm nay học gì?" (js/today.js) in the real app over file://, offline, on a phone (390×844) and on a desktop.
 * FAKE learners only (created through the form). Steps:
 *  1. New grade-7 learner: the card offers "Con đang ở đâu?"; skipping it, the card says "start" and opens the first Toán 7 lesson.
 *  2. Leave after the first step: the card says "continue" at the next step.
 *  3. Finish the lesson with some practice questions wrong first: the card names the Toán 7 skill and opens the drill.
 *  4. The drill is answered right on the first try: mistakes fixed, a follow-up question of the same skill is booked
 *     3 days later; the card no longer asks for the drill.
 *  5. 3 days later (app clock moved): the card asks ONE new question; answering it right closes the follow-up.
 *  6. Reload: everything is still there. Parents page: the skill row shows the fix and the re-check result.
 *  7. A second grade-7 learner and a grade-3 learner each start fresh with their own start check (profiles are kept apart).
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH=<chrome> node tests/e2e/today.js
 */
'use strict';
const path = require('path');
const L = require('./lib');

function check(cond, msg) { if (!cond) throw new Error(msg); }
const card = (page) => page.evaluate(() => { const c = document.querySelector('[data-view="today"]'); return c ? { kind: c.getAttribute('data-kind'), skill: c.getAttribute('data-skill'), text: c.querySelector('.today-reason').innerText.split('\n')[0] } : null; });
async function home(page) { await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/home'); await page.waitForSelector('.home'); }
async function newLearner(page, name, grade) {
  await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/');
  await page.waitForSelector('[data-act="new-learner"]');
  await page.click('[data-act="new-learner"]');
  await page.fill('#learner-name', name);
  await page.selectOption('#learner-grade', String(grade));
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
}
async function travel(page, days) {
  await page.evaluate((d) => { const off = d * 864e5; const base = Date.now; window.KL.now = () => new Date(base() + off); window.KL.app.route(); }, days);
  await page.waitForSelector('.home');
}

(async () => {
  for (const viewport of ['phone', 'desktop']) {
    const { browser, context, page, errors } = await L.open({ viewport });
    await context.setOffline(true);   // the pilot needs no network
    await newLearner(page, 'Be Thu Toan 7', 7);
    let c = await card(page);
    check(c && c.kind === 'where' && /^Con đang ở đâu\?/.test(c.text), '1. start-check card: ' + JSON.stringify(c));
    await page.click('[data-act="today-go"]');
    await page.click('[data-act="where-skip"]');
    await page.waitForSelector('.home');
    c = await card(page);
    check(c && c.kind === 'start' && /^Bắt đầu Toán 7 với bài/.test(c.text), '1. start card: ' + JSON.stringify(c));
    await L.assertNoHScroll(page, 'home ' + viewport);
    if (viewport === 'phone') await L.shot(page, 'today-start-phone');
    await page.click('[data-act="today-go"]');
    await L.waitStep(page, 'hook');
    const lessonId = await page.evaluate(() => location.hash.split('/')[2]);
    check(/^m7-/.test(lessonId), '1. opens a Toán 7 lesson: ' + lessonId);

    /* 2: one step, then home */
    await page.click('.step-body[data-step="hook"] .opt[data-opt="0"]'); await L.next(page); await L.waitStep(page, 'explore');
    await home(page);
    c = await card(page);
    check(c.kind === 'resume' && /đang học dở bài .* tới bước Khám phá/.test(c.text), '2. resume card: ' + JSON.stringify(c));

    /* 3: finish with two practice questions wrong first */
    const practice = await page.evaluate(async (id) => { await window.KL.loader.ensureLesson(id); return window.KL.lessons[id].steps.practice.questions.filter((q) => q.type === 'mcq').slice(0, 2).map((q) => q.id); }, lessonId);
    await L.runLesson(page, lessonId, { wrong: practice });
    await home(page);
    c = await card(page);
    const skills = await page.evaluate((a) => a.qs.map((q) => window.KL.today.skillOf(a.id, q).id), { id: lessonId, qs: practice });
    check(c.kind === 'drill' && skills.includes(c.skill), '3. drill card names a skill of the wrong questions: ' + JSON.stringify(c) + ' ' + skills);
    check(/^Con còn nhầm .+\. Luyện 2 câu, khoảng 3 phút\.$/.test(c.text), '3. reason text: ' + c.text);
    if (viewport === 'phone') await L.shot(page, 'today-drill-phone');

    /* 4: the drill, right on the first try */
    await page.click('[data-act="today-go"]');
    await page.waitForSelector('[data-view="drill"]');
    for (const qid of practice) {
      const q = await page.evaluate((a) => window.KL.guard.findQuestion(a.l, a.q).q, { l: lessonId, q: qid });
      await L.answer(page, lessonId, 'drill', q, 'right');
    }
    await page.waitForSelector('[data-drill-done="1"]');
    const fu = await page.evaluate(() => window.KL.store.active().today.followups);
    check(fu.length >= 1 && fu.every((f) => !practice.includes(f.q) || f.q !== f.from), '4. follow-up booked with another question: ' + JSON.stringify(fu));
    await home(page);
    c = await card(page);
    check(c.kind !== 'drill' && c.kind !== 'variant', '4. after the drill the card moves on: ' + c.kind);

    /* 5: three days later */
    await travel(page, 3);
    c = await card(page);
    check(c.kind === 'variant' && /đã sửa lỗi .+\. Làm 1 câu mới/.test(c.text), '5. variant card: ' + JSON.stringify(c));
    if (viewport === 'phone') await L.shot(page, 'today-variant-phone');
    await page.click('[data-act="today-go"]');
    await page.waitForSelector('[data-view="today-variant"]');
    const f0 = fu[0];
    const vq = await page.evaluate((f) => window.KL.guard.findQuestion(f.lesson, f.q).q, f0);
    await L.answer(page, f0.lesson, 'variant', vq, 'right');
    await page.waitForSelector('[data-variant-done="right"]');
    await L.assertNoHScroll(page, 'variant ' + viewport);

    /* 6: reload keeps it; the parents page shows it */
    await page.reload(); await page.waitForSelector('html[data-ready="1"]');
    const kept = await page.evaluate(() => window.KL.store.active().today.followups.filter((f) => f.result && f.result.first).length);
    check(kept >= 1, '6. follow-up result kept after reload');
    await home(page); await travel(page, 3);
    await L.enterParent(page);
    const rows = await page.locator('[data-path-report][data-course="toan7"] [data-insight="retention"] [data-recheck]').evaluateAll((els) => els.map((e) => e.getAttribute('data-recheck') + ' ' + e.textContent));
    check(rows.some((r) => /^right .*vẫn đúng với câu khác/.test(r)), '6. parent report, question 4: ' + JSON.stringify(rows));
    if (viewport === 'phone') await L.shot(page, 'today-parent-phone');

    /* 7: other learners */
    await newLearner(page, 'Be Thu Toan 7 B', 7);
    c = await card(page);
    check(c && c.kind === 'where', '7. second grade-7 learner starts fresh: ' + JSON.stringify(c));
    await newLearner(page, 'Be Thu Lop 3', 3);
    c = await card(page);
    check(c && c.kind === 'where' && /Toán 3/.test(c.text), '7. grade 3 has its own start check: ' + JSON.stringify(c));
    check(!errors.length, 'errors: ' + errors.join(' | '));
    await browser.close();
    console.log('today (' + viewport + '): start, resume, drill, follow-up 3 days later, reload, parents page, separate profiles: OK');
  }
  console.log('today e2e OK');
})().catch((e) => { console.error(e); process.exit(1); });

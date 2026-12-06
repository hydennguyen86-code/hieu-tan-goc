/* Learning path (js/today-path.js + js/today.js) in the real app over file://, OFFLINE, on a phone (390×844), for a fake grade-3
 * and a fake grade-7 learner. FAKE learners only (created through the form).
 *  1. New learner: card "Con đang ở đâu?"; keyboard Enter starts it; first question wrong, the rest right; reload in the middle resumes.
 *  2. Result: 1–3 skills, the missed one first, Vietnamese text ≥ 14 px, no horizontal scroll; "Luyện ngay" opens the skill.
 *  3. Skill practice: 3 questions (first wrong once, then right); reload in the middle keeps the answered ones; a re-check is booked.
 *  4. 3 days later: the card asks ONE other question of that skill; right -> evidence "re-ok".
 *  5. Mixed re-check (#/today/mix) a week later: one question per skill, recorded as re-checks.
 *  6. A typical lesson (hook predict -> explore -> why -> practice new questions) leaves evidence for its skills.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH=<chrome> node tests/e2e/today-path.js
 */
'use strict';
const path = require('path');
const L = require('./lib');

function check(cond, msg) { if (!cond) throw new Error(msg); }
const URL = 'file://' + path.join(L.ROOT, 'index.html');
const card = (page) => page.evaluate(() => { const c = document.querySelector('[data-view="today"]'); return c ? { kind: c.getAttribute('data-kind'), skill: c.getAttribute('data-skill'), text: c.querySelector('.today-reason').innerText.split('\n')[0] } : null; });
async function home(page) { await page.goto(URL + '#/home'); await page.waitForSelector('.home'); }
async function newLearner(page, name, grade) {
  await page.goto(URL + '#/');
  await page.waitForSelector('[data-act="new-learner"]');
  await page.click('[data-act="new-learner"]');
  await page.fill('#learner-name', name);
  await page.selectOption('#learner-grade', String(grade));
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
}
async function travel(page, days) {
  await page.evaluate((d) => { const off = d * 864e5; const base = Date.now; window.KL.now = () => new Date(base() + off); }, days);
}
async function reload(page) { await page.reload(); await page.waitForSelector('html[data-ready="1"]'); }
/** Smallest Vietnamese text (px) inside a selector. */
async function smallestText(page, sel) {
  return page.evaluate((s) => {
    let min = 99;
    document.querySelectorAll(s + ' [lang="vi"], ' + s + ' .vi').forEach((el) => { if (el.offsetParent && el.innerText.trim()) min = Math.min(min, parseFloat(getComputedStyle(el).fontSize)); });
    return min;
  }, sel);
}
/** One untracked start-check question: right, or wrong once (first choice is all that counts). */
async function answerOnce(page, q, right) {
  const box = page.locator('.question[data-qid="' + q.id + '"]');
  if (right) { await L.answer(page, null, 'where', q, 'right'); return; }
  if (q.type === 'mcq') await L.clickOpt(page, box, q.options.findIndex((o) => !o.correct));
  else { await box.locator('.num-input').fill(String(q.answer + 1)); await box.locator('[data-act="check"]').click(); }
}

async function run(grade, viewport, lessonId) {
  const { browser, context, page, errors } = await L.open({ viewport });
  await context.setOffline(true);
  await newLearner(page, 'Be Thu Lo Trinh ' + grade, grade);
  const course = 'toan' + grade;

  /* 1 */
  let c = await card(page);
  check(c && c.kind === 'where', '1. where card: ' + JSON.stringify(c));
  await page.click('[data-act="today-go"]');
  await page.waitForSelector('[data-where-intro]');
  await page.focus('[data-act="where-start"]'); await page.keyboard.press('Enter');
  const plan = await page.evaluate((cs) => window.KL.today.placementPlan(cs).map((x) => ({ skill: x.skill, q: x.question })), course);
  check(plan.length === 6, '1. six questions: ' + plan.length);
  for (let i = 0; i < plan.length; i++) {
    await page.waitForSelector('[data-where-step="' + (i + 1) + '"]');
    await answerOnce(page, plan[i].q, i !== 0);
    await page.waitForSelector('[data-act="where-next"]:not([hidden])');
    if (i === 2) { await reload(page); await page.waitForSelector('[data-where-step="3"]'); }   // answered, not moved on yet
    await page.click('[data-act="where-next"]');
  }

  /* 2 */
  await page.waitForSelector('[data-where-done]');
  const recs = await page.locator('[data-rec]').evaluateAll((els) => els.map((e) => [e.getAttribute('data-rec'), e.getAttribute('data-rec-kind')]));
  check(recs.length >= 1 && recs.length <= 3 && recs[0][0] === plan[0].skill && recs[0][1] === 'missed', '2. recs: ' + JSON.stringify(recs));
  const px = await smallestText(page, '[data-where-done]');
  check(px >= 14, '2. Vietnamese text ' + px + 'px');
  await L.assertNoHScroll(page, 'where result ' + grade);
  if (viewport === 'phone') await L.shot(page, 'lotrinh-where-' + grade);
  await page.click('[data-rec="' + recs[0][0] + '"] [data-act="where-practise"]');

  /* 3 */
  await page.waitForSelector('[data-view="today-skill"]');
  const items = await page.evaluate(() => window.KL.store.active().today.session.items);
  check(items.length === 3, '3. three questions');
  const qs = await page.evaluate((list) => list.map((it) => { const h = window.KL.guard.findQuestion(it.lesson, it.q); return h && h.q; }), items);
  await L.answer(page, items[0].lesson, 'skill', qs[0], 'wrong-first');
  await reload(page);
  await page.waitForSelector('[data-q-done="' + items[0].q + '"]');
  for (let i = 1; i < 3; i++) await L.answer(page, items[i].lesson, 'skill', qs[i], 'right');
  await page.waitForSelector('[data-skill-done]');
  await L.assertNoHScroll(page, 'skill done ' + grade);
  if (viewport === 'phone') await L.shot(page, 'lotrinh-skill-' + grade);
  const ev = await page.evaluate((sid) => window.KL.today.evidence(window.KL.store.active())[sid].filter((e) => e.src === 'skill').map((e) => e.r), recs[0][0]);
  check(JSON.stringify(ev) === JSON.stringify(['hint', 'solo', 'solo']), '3. evidence ' + JSON.stringify(ev));
  const f = await page.evaluate((sid) => window.KL.store.active().today.followups.find((x) => x.skill === sid && !x.result), recs[0][0]);
  check(f && !items.some((it) => it.q === f.q), '3. re-check with another question: ' + JSON.stringify(f));

  /* 4 */
  await travel(page, 3); await home(page);
  await travel(page, 3); await page.evaluate(() => window.KL.app.route()); await page.waitForSelector('.home');
  c = await card(page);
  check(c.kind === 'variant' && /đã luyện/.test(c.text), '4. re-check card: ' + JSON.stringify(c));
  await page.click('[data-act="today-go"]');
  await page.waitForSelector('[data-view="today-variant"]');
  const vq = await page.evaluate((x) => window.KL.guard.findQuestion(x.lesson, x.q).q, f);
  await L.answer(page, f.lesson, 'variant', vq, 'right');
  await page.waitForSelector('[data-variant-done="right"]');
  const st = await page.evaluate((sid) => window.KL.today.skillStatus(window.KL.store.active(), sid), recs[0][0]);
  check(st.status === 'solid' && st.recheck.ok, '4. status after re-check: ' + JSON.stringify(st));

  /* 5 */
  await page.evaluate(() => { const off = 10 * 864e5; const base = Date.now; window.KL.now = () => new Date(base() + off); });
  await page.goto(URL + '#/today/mix'); await page.waitForSelector('[data-view="today-mix"]');
  const mix = await page.evaluate(() => window.KL.store.active().today.mixDraft.items);
  check(mix.length >= 2, '5. mixed re-check has 2+ skills: ' + JSON.stringify(mix));
  for (const it of mix) {
    const q = await page.evaluate((x) => { const h = window.KL.guard.findQuestion(x.lesson, x.q); return h && h.q; }, it);
    if (q) await L.answer(page, it.lesson, 'mix', q, 'right');
  }
  await page.waitForSelector('[data-mix-done]');
  const re = await page.evaluate((list) => list.map((it) => window.KL.today.evidence(window.KL.store.active())[it.skill].slice(-1)[0].r), mix);
  check(re.every((r) => r === 're-ok'), '5. mix evidence ' + JSON.stringify(re));
  await L.assertNoHScroll(page, 'mix ' + grade);

  /* 6 */
  await page.evaluate(() => { window.KL.now = () => new Date(); const p = window.KL.store.active(); p.unlockAll = true; window.KL.store.save(); });   // as a parent would ("mở hết bài")
  const before = await page.evaluate(() => Object.values(window.KL.today.evidence(window.KL.store.active())).reduce((n, l) => n + l.filter((e) => e.src === 'lesson').length, 0));
  await L.runLesson(page, lessonId, {});
  const after = await page.evaluate((id) => Object.entries(window.KL.today.evidence(window.KL.store.active())).filter(([sid]) => window.KL.today.skill(sid).lesson === id).map(([sid, l]) => [sid, l.filter((e) => e.src === 'lesson' && e.r === 'solo').length]), lessonId);
  check(before === 0 && after.length >= 2 && after.every(([, n]) => n >= 1), '6. lesson evidence: ' + JSON.stringify(after));
  check(!errors.length, 'errors: ' + errors.join(' | '));
  await browser.close();
  console.log('today-path grade ' + grade + ' (' + viewport + '): start check, reload, skill practice, re-check, mixed re-check, lesson evidence: OK');
}

(async () => {
  await run(3, 'phone', 'm3-numbers-100000');
  await run(7, 'phone', 'm7-proportion');
  if (!process.env.QUICK) await run(3, 'desktop', 'm3-ops-100000');
  console.log('today-path e2e OK');
})().catch((e) => { console.error(e); process.exit(1); });

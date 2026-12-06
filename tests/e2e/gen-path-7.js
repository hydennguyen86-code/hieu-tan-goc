/* Toán 7 GENERATED questions (js/gen-toan7-*.js) in the real app: phone 390×844, offline, FAKE learner only.
 *  1. Every lesson question of three skills (pow-sign, ot-move, prob-value) was done a week ago, so "Luyện theo kỹ năng"
 *     hands out generated questions.
 *  2. A typical mistake (a commonError value) gets ITS OWN feedback, not the generic one.
 *  3. Negative answers are typed like on an iPhone decimal keypad (no minus key): digits, then the ± button.
 *     Decimal answers are typed with a comma.
 *     A mistake like 2,125 (2125 or 2.125?) makes the app ask which was meant: the test picks the decimal.
 *  4. Each skill ends with a re-check booked on ANOTHER generated question; same id = same numbers after a reload.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH=<chrome> node tests/e2e/gen-path-7.js
 */
'use strict';
const path = require('path');
const L = require('./lib');

const SKILLS = ['pow-sign', 'ot-move', 'prob-value'];
const URL = 'file://' + path.join(L.ROOT, 'index.html');
function check(cond, msg) { if (!cond) throw new Error(msg); }
const comma = (x) => String(x).replace('.', ',');

(async () => {
  const { browser, context, page, errors } = await L.open({ viewport: 'phone' });
  await context.setOffline(true);
  await page.goto(URL + '#/');
  await page.click('[data-act="new-learner"]');
  await page.fill('#learner-name', 'Be Thu Lop 7');
  await page.selectOption('#learner-grade', '7');
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
  await page.evaluate((ids) => {
    const KL = window.KL, p = KL.store.active(), at = new Date(Date.now() - 7 * 864e5).toISOString();
    KL.today.skipWhere(p, 'toan7');
    ids.forEach((sid) => { const s = KL.today.skill(sid); s.qs.forEach((q) => KL.today.addEvidence(p, sid, { r: 'solo', q, lesson: s.lesson, src: 'lesson', at })); });
    KL.store.save();
  }, SKILLS);

  let negatives = 0, decimals = 0, ownFeedback = 0, asked = 0;
  for (const sid of SKILLS) {
    await page.evaluate((s) => { location.hash = '#/today/skill/' + s; }, sid);
    await page.waitForSelector('[data-view="today-skill"][data-skill="' + sid + '"]');
    const items = await page.evaluate(() => window.KL.store.active().today.session.items);
    check(items.length >= 2 && items.every((it) => /^gen\./.test(it.q)), sid + ': generated questions only: ' + JSON.stringify(items));
    const qs = await page.evaluate((list) => list.map((it) => window.KL.guard.findQuestion(it.lesson, it.q).q), items);
    await L.assertNoHScroll(page, sid + ' question');
    for (let i = 0; i < qs.length; i++) {
      const q = qs[i], box = page.locator('.question[data-qid="' + q.id + '"]');
      await box.scrollIntoViewIfNeeded();
      check(await box.locator('[data-act="num-sign"]').count() === 1, q.id + ': ± button on every grade-7 numeric question');
      if (await box.locator('[data-conf="sure"]').count()) await box.locator('[data-conf="sure"]').click();
      if (i === 0 && q.commonErrors.length) {   // a typical mistake gets its own explanation
        const e = q.commonErrors[0];
        await box.locator('.num-input').fill(comma(e.value).replace('-', '−'));
        await box.locator('[data-act="check"]').click();
        if (await box.locator('[data-num-ask]').count()) { await box.locator('[data-num-pick="1"]').click(); asked++; }   // "2,125": 2125 or 2.125? pick the decimal
        const fb = (await box.innerText()).replace(/\s+/g, ' ');
        check(fb.includes(e.feedback.vi.replace(/\*\*/g, '').slice(0, 30)), q.id + ': own feedback for ' + e.code + ': ' + fb.slice(0, 200));
        ownFeedback++;
        await L.ackRead(box);
      }
      const typed = comma(Math.abs(q.answer));
      await box.locator('.num-input').fill(typed);
      if (q.answer < 0) { await box.locator('[data-act="num-sign"]').click(); negatives++; }
      if (!Number.isInteger(q.answer)) decimals++;
      check((await box.locator('.num-input').inputValue()) === (q.answer < 0 ? '−' : '') + typed, q.id + ': input ' + await box.locator('.num-input').inputValue());
      await box.locator('[data-act="check"]').click();
      await box.locator('.num-input:disabled').waitFor({ timeout: 8000 }).catch(async () => {   // graded right: the input locks
        throw new Error(q.id + ' answer ' + q.answer + ' typed ' + await box.locator('.num-input').inputValue() + ' | ' + (await box.innerText()).replace(/\s+/g, ' ').slice(0, 300));
      });
      check(/Đúng rồi/.test(await box.innerText()), q.id + ': graded right');
    }
    await page.waitForSelector('[data-skill-done]');
    const f = await page.evaluate((s) => window.KL.store.active().today.followups.find((x) => x.skill === s && !x.result), sid);
    check(f && /^gen\./.test(f.q) && !items.some((it) => it.q === f.q), sid + ': re-check with another generated question: ' + JSON.stringify(f));
    const before = await page.evaluate((x) => window.KL.guard.findQuestion(x.lesson, x.q).q.prompt.vi, f);
    await page.reload(); await page.waitForSelector('html[data-ready="1"]');
    const after = await page.evaluate((x) => window.KL.guard.findQuestion(x.lesson, x.q).q.prompt.vi, f);
    check(before === after, sid + ': same numbers after a reload');
  }
  check(negatives >= 1, 'at least one negative answer typed with ±');
  check(ownFeedback === SKILLS.length, 'own feedback for a typical mistake in each skill');
  check(!errors.length, 'errors: ' + errors.join(' | '));
  await L.shot(page, 'gen-path-7');
  await browser.close();
  console.log('gen-path-7: ' + SKILLS.join(', ') + ' with generated questions, ' + negatives + ' negative (±), ' + decimals + ' decimal answers, ' + asked + ' "1,020"-style asks, typical-mistake feedback, re-check: OK');
})().catch((e) => { console.error(e); process.exit(1); });

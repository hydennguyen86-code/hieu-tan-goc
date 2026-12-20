/* Phòng thử (js/labs.js, js/labs/*.js), Hiểu Tận Gốc 2.0 PR B, in the real app over file://, OFFLINE, phone 390 × 844, FAKE learners.
 * For Toán 3 (m3-perimeter-area) and Toán × Lý 7 (m7-proportional):
 *  1. From "Hôm nay" the main button opens the lab; the original problem is always on screen; the model waits for a guess.
 *  2. Guess (keyboard), change the model with the + / − buttons (no dragging), reload in the middle: guess and values come back.
 *  3. Wrong answer on the first new question: a hint about that answer, the answer itself is not shown; fixed → next question.
 *  4. Done: evidence 'hint' once; a reload or "Thử lại từ đầu" adds nothing; a re-check with another question is booked.
 *  5. A second learner goes straight through with "Xem minh họa": 'solo'; the first learner's lab is untouched.
 *  6. VI / EN / VI+EN and text 200 %: no horizontal scroll. The lesson links the lab (exact href), also beside an older exploration.
 *  7. The subject page ("Khám phá") offers the lab once its lesson is unlocked the usual way, and opens it.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core node tests/e2e/labs.js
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
}
const ev = (page, skill) => page.evaluate((s) => (window.KL.today.evidence(window.KL.store.active())[s] || []).map((e) => e.r + ':' + e.src), skill);

async function run(page, grade, lesson, skill, ctl, transfer) {
  await newLearner(page, 'Be Thu Phong Thu ' + grade, grade);
  await page.click('.htg-go');
  await page.waitForSelector('[data-lab="' + lesson + '"]');
  check(await page.isVisible('.lab-base svg'), grade + ' 1. original problem drawn');
  check(!(await page.$('.lab-model')), grade + ' 1. the model waits for a guess');
  await page.focus('[data-predict="0"]'); await page.keyboard.press('Enter');
  await page.waitForSelector('.lab-model');
  const before = await page.textContent('.lab-readout');
  await page.click('[data-inc="' + ctl + '"]');
  const after = await page.textContent('.lab-readout');
  check(before !== after, grade + ' 2. + button changes the model');
  check(await page.isVisible('.lab-base svg'), grade + ' 2. original problem still on screen');
  await page.reload(); await page.waitForSelector('[data-lab="' + lesson + '"] .lab-explain');
  check((await page.textContent('.lab-readout')) === after && await page.getAttribute('[data-predict="0"]', 'aria-pressed') === 'true', grade + ' 2. reload keeps the guess and the values');
  await L.assertNoHScroll(page, 'lab ' + grade);
  /* 3 · anti-guessing: the shown order is dealt per learner, saved, and the same after a reload */
  const shown = () => page.evaluate(() => Array.from(document.querySelectorAll('.lab-q [data-pos]')).map((b) => b.getAttribute('data-pos') + '=' + b.getAttribute('data-answer')).join());
  const o1 = await shown();
  await page.reload(); await page.waitForSelector('[data-lab="' + lesson + '"] .lab-q');
  check(o1 && (await shown()) === o1, grade + ' 3. same option order after a reload: ' + o1);
  const [q1, wrong, right1] = transfer[0], [q2, right2] = transfer[1];
  await page.click('[data-answer="' + q1 + ':' + wrong + '"]');
  await page.waitForSelector('[data-q="' + q1 + '"] .lab-hint');
  check(!(await page.$('[data-q="' + q1 + '"] .lab-ok')) && !(await page.$('[data-q="' + q2 + '"]')), grade + ' 3. hint only, answer hidden, next question waits');
  await page.click('[data-answer="' + q1 + ':' + right1 + '"]');
  await page.waitForSelector('[data-q="' + q2 + '"]');
  await page.click('[data-answer="' + q2 + ':' + right2 + '"]');
  await page.waitForSelector('[data-lab-done="hint"]');
  /* 4 */
  let e = await ev(page, skill);
  check(e.join() === 'hint:explore', grade + ' 4. evidence once: ' + e);
  await page.reload(); await page.waitForSelector('[data-lab-done]');
  await page.click('[data-act="lab-again"]'); await page.waitForSelector('[data-predict="0"][aria-pressed="false"]');
  e = await ev(page, skill);
  check(e.join() === 'hint:explore', grade + ' 4. no double count after reload / start again: ' + e);
  const f = await page.evaluate((s) => (window.KL.store.active().today.followups || []).filter((x) => x.skill === s && !x.result).map((x) => x.q), skill);
  check(f.length === 1 && !/^xp-/.test(f[0]), grade + ' 4. re-check booked with another question: ' + f);
  if (grade === 3) await L.shot(page, 'htg2-lab3-390');
  /* 5 */
  await newLearner(page, 'Be Thu Minh Hoa ' + grade, grade);
  await page.goto(URL + '#/explore/' + lesson); await page.waitForSelector('[data-lab]');
  await page.click('[data-predict="1"]'); await page.click('[data-act="lab-show"]');
  await page.waitForSelector('.lab-explain');
  await page.click('[data-answer="' + q1 + ':' + right1 + '"]'); await page.click('[data-answer="' + q2 + ':' + right2 + '"]');
  await page.waitForSelector('[data-lab-done="solo"]');
  check((await ev(page, skill)).join() === 'solo:explore', grade + ' 5. second learner: solo');
  if (grade === 7) await L.shot(page, 'htg2-lab7-390');
  /* 5b · pressing the same place on every question never finishes the lab, for each place */
  for (const pos of [0, 1, 2]) {
    await newLearner(page, 'Be Bam ' + pos + ' ' + grade, grade);
    await page.goto(URL + '#/explore/' + lesson); await page.waitForSelector('[data-lab]');
    await page.click('[data-predict="0"]'); await page.click('[data-act="lab-show"]'); await page.waitForSelector('.lab-q');
    for (let k = 0; k < 6; k++) {
      const b = await page.$$('.lab-q [data-pos="' + pos + '"]:not([disabled])');
      if (!b.length) break;
      await b[b.length - 1].click();
    }
    check(!(await page.$('[data-lab-done]')) && !(await ev(page, skill)).length, grade + ' 5b. pressing place ' + (pos + 1) + ' every time does not pass');
  }
  /* 6 */
  for (const lang of ['en', 'vi', 'both']) { await page.click('[data-lang-btn="' + lang + '"]'); await page.waitForSelector('[data-lab]'); await L.assertNoHScroll(page, 'lab ' + grade + ' ' + lang); }
  const tag = await page.addStyleTag({ content: 'html{font-size:200%!important}' });
  const wide = await page.evaluate(() => Array.from(document.querySelectorAll('.lab *')).filter((x) => x.getBoundingClientRect().right > innerWidth + 1).length);
  check(wide === 0, grade + ' 6. text 200%: ' + wide + ' elements too wide');
  await tag.evaluate((x) => x.remove());
  await page.evaluate(() => { window.KL.store.active().unlockAll = true; window.KL.store.save(); });   // a fake learner: open the lesson directly
  await page.goto(URL + '#/lesson/' + lesson + '/hook'); await L.waitStep(page, 'hook');
  check(!!(await page.$('[data-act="open-lab"][href="#/explore/' + lesson + '"]')), grade + ' 6. the lesson links its own lab (exact href), also next to an older exploration');
  /* 7 · the subject page offers the lab, only once its lesson is unlocked by the usual rules (no unlockAll, no URL) */
  await newLearner(page, 'Be Tim Phong ' + grade, grade);
  const course = await page.evaluate((id) => window.KL.courses.ofLesson(id).id, lesson);
  const offered = async () => { await page.goto(URL + '#/home'); await page.waitForSelector('.home'); await page.click('[data-subject-tab="' + course + '"]'); await page.waitForSelector('[data-view="subject"]');
    return page.$$eval('[data-act="subject-lab"]', (a) => a.map((x) => x.getAttribute('href'))); };
  const locked = await page.evaluate((id) => !window.KL.mastery.isUnlocked(window.KL.store.active(), id), lesson);
  if (locked) {
    check(!(await offered()).includes('#/explore/' + lesson), grade + ' 7. a locked lesson\'s lab is not offered');
    await page.evaluate((id) => { const p = window.KL.store.active();   // the prerequisites passed the usual way (a record, not unlockAll)
      window.KL.mastery.missingPrereqs(p, id).forEach((x) => { p.lessons[x] = Object.assign(p.lessons[x] || {}, { status: 'done', passed: true, best: 100 }); });
      window.KL.store.save(); }, lesson);
  }
  const hrefs = await offered();
  check(hrefs.includes('#/explore/' + lesson), grade + ' 7. subject page offers the lab: ' + JSON.stringify(hrefs));
  const link = '[data-act="subject-lab"][href="#/explore/' + lesson + '"]';
  if (!(await page.isVisible(link))) await page.click('[data-act="subject-labs-more"]');   // labs after the first 3 sit under "Xem thêm"
  await page.click(link);
  await page.waitForSelector('[data-lab="' + lesson + '"]');
  check(await page.evaluate(() => !window.KL.store.active().unlockAll), grade + ' 7. nothing was unlocked to get there');
  await L.assertNoHScroll(page, 'subject labs ' + grade);
}

(async () => {
  const { browser, context, page, errors } = await L.open({ viewport: 'phone' });
  await context.setOffline(true);
  await run(page, 3, 'm3-perimeter-area', 'pa-area', 'w', [['xp-pa-tiles', 1, 0], ['xp-pa-why', 0]]);
  await run(page, 7, 'm7-proportional', 'pq-direct', 't', [['xp-pq-rest', 1, 0], ['xp-pq-condition', 0]]);
  check(!errors.length, 'errors: ' + errors.join(' | '));
  await browser.close();
  console.log('labs: Toán 3 and Toán × Lý 7 · guess, buttons instead of dragging, reload, hint without the answer, evidence once, second learner, languages: OK');
})().catch((e) => { console.error(e); process.exit(1); });

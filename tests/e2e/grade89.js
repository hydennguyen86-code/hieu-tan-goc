/* Grades 8 and 9 in the real UI (file://), FAKE learners created through the form, WITHOUT unlockAll:
 * every lesson of the grade, in the order the prerequisite chain opens them, goes through all 7 steps.
 *  - Explore: a scripted driver (tests/e2e/drivers-89.js, scratchpad/sonnet-e2e/drivers.js) or the generic explorer
 *    (tests/e2e/explore-auto.js). Every auto task must be ticked by the widget itself, never by the test.
 *  - Questions: the first question of EACH type in the lesson (mcq, multi, order, numeric, classify) is answered
 *    wrong first (gate / read-and-acknowledge), then right; the rest right.
 *  - After the lesson: the state is passed and saved; a reload shows it again.
 *  - Resume: a lesson left in the middle of Practice opens again at Practice with the answered questions kept.
 *  - Redo: "Luyện lại câu hỏi" on the done screen clears Practice/Apply and the lesson can be passed again.
 *  - Hint: on a question that has one (p7-electromagnet p-double), the hint shows after the first wrong try.
 *  - Phone 390×844: no horizontal scroll at any step (fails); Vietnamese picture labels under 14px are listed as warnings.
 *   node tests/e2e/grade89.js [--only=phone|desktop] [--grade=8|9|3|7|3,7] [--lessons=a,b]
 * Grades 3 and 7 use the same rules (drivers in tests/e2e/drivers-3.js and drivers-7.js).
 * Coverage table (lesson, driver, widget kinds driven, question types) -> stdout and $SHOTS/grade89-coverage.json.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { autoExplore } = require('./explore-auto');

const args = process.argv.slice(2);
const arg = (k) => (args.find((a) => a.startsWith('--' + k + '=')) || '').split('=')[1];
const ONLY = arg('only'), GRADE = arg('grade'), LESSONS = arg('lessons') ? arg('lessons').split(',') : null;
const DRIVERS = Object.assign({}, require('../../scratchpad/sonnet-e2e/drivers.js'),
  ...fs.readdirSync(__dirname).filter((f) => /^drivers-[\w-]+\.js$/.test(f)).sort().map((f) => require('./' + f)));   // drivers-89, -3, -7, -6, -9 …
/* grades 8 and 9 by default; --grade=3, 6, 7 or 9 (or a list) runs those grades the same way */
const GRADES = GRADE ? GRADE.split(',').map(Number) : [8, 9];
const OUT = L.shotsDir('grade89');
const MIN_PX = 14;

function check(cond, msg) { if (!cond) throw new Error(msg); }
const url = (hash) => 'file://' + path.join(L.ROOT, 'index.html') + hash;

async function newLearner(page, name, grade) {
  await page.goto(url('#/'));
  await page.waitForSelector('[data-act="new-learner"]');
  await page.click('[data-act="new-learner"]');
  await page.fill('#learner-name', name);
  await page.selectOption('#learner-grade', String(grade));
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
}
async function smallLabels(page) {
  return page.$$eval('.step-body svg text:not(.en)', (ts, min) => ts.map((t) => ({ s: t.textContent.trim(), h: t.getBoundingClientRect().height }))
    .filter((t) => t.h > 0 && t.s && t.h < min).map((t) => t.s.slice(0, 24) + ' ' + t.h.toFixed(1) + 'px'), MIN_PX);
}
const allQuestions = (lesson) => lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(lesson.steps.practice.questions, lesson.steps.apply.questions);
/** One question of each type answered wrong first. "Why" checks are not scored, so they are used first; scored
 *  (practice/apply) misses stay within 25% so the lesson can still pass (pass mark 70%). */
function wrongFirst(lesson) {
  const checks = lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  const scored = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  let budget = Math.max(1, Math.floor(scored.length * 0.25));
  const seen = {}, out = [];
  checks.concat(scored).forEach((q) => {
    if (seen[q.type]) return;
    const isScored = !checks.includes(q);
    if (isScored && budget <= 0) return;
    seen[q.type] = 1; out.push(q.id); if (isScored) budget--;
  });
  return out;
}

async function playLesson(page, id, vp, cov) {
  const lesson = await page.evaluate(async (x) => { await KL.loader.ensureLesson(x); return JSON.parse(JSON.stringify(KL.lessons[x])); }, id);
  const st = await page.evaluate((x) => KL.mastery.state(KL.store.active(), x), id);
  check(st === 'available' || st === 'started', id + ': should be open by its prerequisites, state ' + st);
  const row = cov[id] = cov[id] || { grade: lesson.grade || null, types: [...new Set(allQuestions(lesson).map((q) => q.type))].sort().join(' '), wrongFirst: wrongFirst(lesson).length };
  const small = [];
  await L.runLesson(page, id, {
    wrong: wrongFirst(lesson),
    explore: async (p) => {
      const drv = DRIVERS[id];
      if (drv) { await drv(p, vp); row.driver = 'script'; }
      else { const r = await autoExplore(p, lesson); row.driver = 'auto'; row.kinds = Object.keys(r.kinds).filter((k) => r.kinds[k]).join('+'); row['actions-' + vp] = r.actions; }
      const auto = lesson.steps.explore.tasks.filter((t) => t.auto).map((t) => t.id);
      const missing = [];
      for (const t of auto) if (!(await p.locator('[data-task="' + t + '"]').isChecked())) missing.push(t);
      row['explore-' + vp] = missing.length ? 'MISSING ' + missing.join(',') : 'all ' + auto.length + ' auto tasks';
      check(!missing.length, id + ' (' + vp + '): auto tasks not ticked by real input: ' + missing.join(','));
    },
    onStep: async (step) => {
      await L.assertNoHScroll(page, id + ' ' + step + ' (' + vp + ')');
      if (vp === 'phone') (await smallLabels(page)).forEach((s) => small.push(step + ': ' + s));
    }
  });
  const passed = await page.evaluate(() => document.querySelector('[data-view="lesson-done"]').getAttribute('data-passed'));
  check(passed === '1', id + ': not passed with first-try misses on one question per type');
  row['passed-' + vp] = true;
  if (small.length) row['small-' + vp] = small;
  return small;
}

(async () => {
  const cov = {}, problems = [], warnings = [];
  for (const viewport of ['phone', 'desktop'].filter((v) => !ONLY || v === ONLY)) {
    for (const grade of GRADES) {
      const { browser, context, page, errors } = await L.open({ viewport });
      await newLearner(page, 'Be Thu Lop ' + grade, grade);
      /* lessons in the order the chain opens them: always take the first available one */
      let ids = await page.evaluate((g) => KL.graph.forGrade(g).filter((x) => KL.lessonMeta[x]), grade);
      if (LESSONS) ids = ids.filter((x) => LESSONS.includes(x));
      if (viewport === 'desktop' && !LESSONS) ids = ids.slice(0, 3);   // the phone run covers every lesson; desktop spot-checks
      const done = new Set();
      while (done.size < ids.length) {
        const id = await page.evaluate((a) => a.ids.find((x) => !a.done.includes(x) && ['available', 'started'].includes(KL.mastery.state(KL.store.active(), x))), { ids, done: [...done] });
        if (!id) { problems.push('grade ' + grade + ': lessons never opened by the chain: ' + ids.filter((x) => !done.has(x)).join(',')); break; }
        try {
          const small = await playLesson(page, id, viewport, cov);
          if (small.length) warnings.push(id + ' (' + viewport + '): labels under ' + MIN_PX + 'px: ' + [...new Set(small)].join(' | '));
          console.log('grade ' + grade + ' ' + viewport + ': ' + id + ' ' + cov[id].driver + ' ' + cov[id]['explore-' + viewport]);
        } catch (e) {
          problems.push(String(e.message || e).split('\n')[0]);
          console.log('grade ' + grade + ' ' + viewport + ': ' + id + ' FAILED ' + String(e.message || e).split('\n')[0]);
        }
        done.add(id);
      }
      if (viewport === 'phone' && grade === 8) try {
        /* saved and shown after a reload */
        const first = ids[0];
        await page.reload(); await page.waitForSelector('html[data-ready="1"]');
        const course = await page.evaluate((x) => { const c = KL.courses && KL.courses.ofLesson(x); return c ? c.id || c : null; }, first);
        await page.goto(url(course ? '#/subject/' + course : '#/home')); await page.waitForSelector('a.lesson-card[data-lesson="' + first + '"]');
        const state = await page.evaluate((x) => KL.mastery.state(KL.store.active(), x), first);
        check(state === 'passed' || state === 'mastered', 'reload: ' + first + ' is ' + state);
        check(await page.locator('[data-lesson="' + first + '"].st-card-' + state).count() >= 1, 'reload: the home card of ' + first + ' shows ' + state);
        /* redo: practice and apply are cleared and can be passed again */
        await page.goto(url('#/lesson/' + first + '/done')); await page.waitForSelector('[data-view="lesson-done"]');
        await page.click('[data-act="redo"]');
        await L.waitStep(page, 'practice');
        const open = await page.locator('.step-body[data-step="practice"] .question:not([data-done="1"])').count();
        check(open > 0, 'redo: practice questions are open again');
        /* resume: answer the first practice question, reload, come back at Practice with that answer kept */
        const lesson = await page.evaluate(async (x) => { await KL.loader.ensureLesson(x); return JSON.parse(JSON.stringify(KL.lessons[x])); }, first);
        const q0 = lesson.steps.practice.questions[0];
        await L.answer(page, first, 'practice', q0, 'right');
        await page.reload(); await page.waitForSelector('html[data-ready="1"]');
        await page.goto(url('#/lesson/' + first)); await L.waitStep(page, 'practice');
        check(await page.locator('.question[data-qid="' + q0.id + '"][data-done="1"]').count() === 1, 'resume: the answered practice question is kept after a reload');
        for (const q of lesson.steps.practice.questions.slice(1)) await L.answer(page, first, 'practice', q, 'right');
        await L.next(page); await L.waitStep(page, 'apply');
        for (const q of lesson.steps.apply.questions) await L.answer(page, first, 'apply', q, 'right');
        await L.next(page);   // after a redo the review cards are already scheduled: Next goes to Review or straight to the done screen
        await page.waitForSelector('.step-body[data-step="review"], [data-view="lesson-done"]');
        console.log('grade 8 phone: reload keeps "passed", redo reopens practice, resume after reload keeps answers');
      } catch (e) { problems.push('reload/redo/resume: ' + String(e.message || e).split('\n').slice(0, 3).join(' ') + ' @' + (String(e.stack).match(/grade89.js:(\d+)/) || [])[1]); }
      if (errors.length) problems.push('grade ' + grade + ' ' + viewport + ' console: ' + errors.slice(0, 3).join(' | '));
      await browser.close();
      void context;
    }
  }
  if (!ONLY || ONLY === 'phone') {
    /* hint: grades 8-9 have no question with a hint yet, so use the grade-7 one */
    const { browser, page } = await L.open({ viewport: 'phone' });
    await L.pickProfile(page, 'p7');
    await page.evaluate(() => { KL.store.active().unlockAll = true; KL.store.save(); });
    await L.runLesson(page, 'p7-electromagnet');
    await page.click('[data-act="redo"]'); await L.waitStep(page, 'practice');   // redo, then miss p-double once
    const q = await page.evaluate(() => KL.guard.findQuestion('p7-electromagnet', 'p-double').q);
    const box = page.locator('.question[data-qid="p-double"]');
    await box.scrollIntoViewIfNeeded();
    check(!/Gợi ý/.test(await box.innerText()), 'hint: hidden before any try');
    await box.locator('.num-input').fill(L.wrongNumber(q));
    await box.locator('[data-act="check"]').click();
    await box.locator('.fb-info').first().waitFor();
    check(/Gợi ý/.test(await box.innerText()), 'hint: p7-electromagnet p-double shows its hint after a wrong try');
    console.log('hint: shown after the first wrong try (p7-electromagnet p-double)');
    await browser.close();
  }
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'grade89-coverage.json'), JSON.stringify(cov, null, 2));
  console.log('\nlesson                  driver  widget input      question types                 phone');
  Object.keys(cov).forEach((id) => { const r = cov[id]; console.log(id.padEnd(24) + (r.driver || '-').padEnd(8) + (r.kinds || (r.driver === 'script' ? 'scripted' : '-')).padEnd(18) + r.types.padEnd(31) + (r['explore-phone'] || '-')); });
  if (warnings.length) console.log('\nWARNINGS (picture labels under ' + MIN_PX + 'px at 390px; reported, not failed):\n - ' + warnings.join('\n - '));
  if (problems.length) { console.log('\nPROBLEMS:\n - ' + problems.join('\n - ')); process.exit(1); }
  console.log('grade ' + GRADES.join(', ') + ' e2e OK');
})().catch((e) => { console.error(e); process.exit(1); });

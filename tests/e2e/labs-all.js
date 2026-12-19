/* Every phòng thử in js/labs/ (HTG 2.0), in the real app over file://, OFFLINE, FAKE learners of the lab's grade.
 * For each lab, at 390 × 844 and 1280 × 800:
 *  1. #/explore/<lesson> opens; the original problem is drawn; the model waits for a guess.
 *  2. Guess with the keyboard, then press every value of every control (buttons only, no dragging): the readout and the
 *     picture change, nothing throws, the original problem stays on screen.
 *  3. Every new question answered right on the first try → 'solo' once; the lesson page offers the lab.
 *  4. VI / EN / VI+EN and text 200 %: no horizontal scroll, no element wider than the screen.
 *  Screenshots: scratchpad/e2e/lab-<lesson>-390.png and -1280.png (full page) for a person to look at.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core node tests/e2e/labs-all.js [lesson…]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const L = require('./lib');

function check(cond, msg) { if (!cond) throw new Error(msg); }
const URL = 'file://' + path.join(L.ROOT, 'index.html');
const only = process.argv.slice(2);
const labs = fs.readdirSync(path.join(L.ROOT, 'js/labs')).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3))
  .filter((id) => !only.length || only.includes(id));
const H = require('../helpers'), ENV = H.load({}), NODES = ENV.KL.nodes;
/* Each lab names its lesson (lab.lesson); the file name is the activity id, which may differ (tc-<lesson>, m3-clock-plan…). */
H.pathScripts().forEach(ENV.run); ENV.run('js/labs.js'); labs.forEach((id) => ENV.run('js/labs/' + id + '.js'));
const lessonOf = (id) => { const x = ENV.KL.labs.get(id); if (!x || !x.lesson) throw new Error(id + ': lab has no lesson'); return x.lesson; };
const gradeOf = (id) => (NODES[id] && NODES[id].grade) || +id.match(/\d/)[0];  // tc-<lesson> is looked up by its lesson

async function newLearner(page, name, grade) {
  await page.goto(URL + '#/');
  await page.waitForSelector('[data-act="new-learner"]');
  await page.click('[data-act="new-learner"]');
  await page.fill('#learner-name', name);
  await page.selectOption('#learner-grade', String(grade));
  await page.click('[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
}

async function run(page, lesson, width) {
  const home = lessonOf(lesson), grade = gradeOf(home);
  await newLearner(page, ('Be ' + width + ' ' + lesson.replace(/-/g, ' ')).slice(0, 24), grade);
  await page.goto(URL + '#/explore/' + lesson);
  await page.waitForSelector('[data-lab="' + lesson + '"]');
  check(await page.isVisible('.lab-base svg'), lesson + ' 1. original problem drawn');
  check(!(await page.$('.lab-model')), lesson + ' 1. the model waits for a guess');
  const tc = await page.evaluate((id) => !!window.KL.labs.teacher(window.KL.labs.get(id)), lesson);
  if (tc) check(await page.isVisible('.lab-teacher .lab-says'), lesson + ' 1. who says what is on screen');
  await page.focus('[data-predict="0"]'); await page.keyboard.press('Enter');
  await page.waitForSelector('.lab-model');
  /* 2 · every value of every control, by buttons */
  const controls = await page.evaluate((id) => window.KL.labs.get(id).model.controls.map((c) => ({ id: c.id, kind: c.kind, values: c.values })), lesson);
  for (const c of controls) {
    if (c.kind === 'range') {
      while (await page.$('[data-dec="' + c.id + '"]:not([disabled])')) await page.click('[data-dec="' + c.id + '"]');
      let seen = new Set([await page.innerHTML('.lab-trial')]);
      while (await page.$('[data-inc="' + c.id + '"]:not([disabled])')) { await page.click('[data-inc="' + c.id + '"]'); seen.add(await page.innerHTML('.lab-trial')); }
      check(seen.size === c.values.length, lesson + ' 2. ' + c.id + ': ' + seen.size + ' different pictures for ' + c.values.length + ' values');
    } else {
      const seen = new Set();
      for (const x of c.values) { await page.click('[data-pick="' + c.id + ':' + x + '"]'); seen.add(await page.innerHTML('.lab-trial')); }
      check(seen.size === c.values.length, lesson + ' 2. ' + c.id + ': the picture changes with each choice');
    }
    check(await page.isVisible('.lab-base svg'), lesson + ' 2. original problem still on screen');
  }
  if (tc) {
    /* a teacher activity opens the explanation only once a counterexample is on the model: go to the lab's example by buttons */
    const ex = await page.evaluate((id) => window.KL.labs.get(id).model.example, lesson);
    for (const c of controls) {
      const want = c.values.indexOf(ex[c.id]);
      if (c.kind !== 'range') { await page.click('[data-pick="' + c.id + ':' + ex[c.id] + '"]'); continue; }
      const now = await page.evaluate(([id, k]) => window.KL.labs.state(window.KL.store.active(), id).values[k], [lesson, c.id]);
      for (let i = c.values.indexOf(now); i < want; i++) await page.click('[data-inc="' + c.id + '"]');
      for (let i = c.values.indexOf(now); i > want; i--) await page.click('[data-dec="' + c.id + '"]');
    }
    await page.waitForSelector('[data-counter="yes"]');
    const st = await page.evaluate((id) => window.KL.labs.state(window.KL.store.active(), id), lesson);
    check(st.found && !st.shown, lesson + ' 2. found by the child, not shown: ' + JSON.stringify(st));
    check(!(await page.$('[data-act="lab-show"]')), lesson + ' 2. "show me" goes away once found');
    await page.reload(); await page.waitForSelector('[data-lab="' + lesson + '"] .lab-explain');
  }
  await page.waitForSelector('.lab-explain');
  await L.assertNoHScroll(page, 'lab ' + lesson + ' ' + width);
  /* 3 · right first time, every question */
  const qs = await page.evaluate((id) => window.KL.labs.get(id).transfer.map((q) => q.id + ':' + q.correct), lesson);
  for (const a of qs) { await page.waitForSelector('[data-answer="' + a + '"]'); await page.click('[data-answer="' + a + '"]'); }
  await page.waitForSelector('[data-lab-done="solo"]');
  const skill = await page.evaluate((id) => window.KL.labs.get(id).skill, lesson);
  const ev = await page.evaluate((s) => (window.KL.today.evidence(window.KL.store.active())[s] || []).map((e) => e.r + ':' + e.src).join(), skill);
  check(ev === 'solo:explore', lesson + ' 3. evidence once: ' + ev);
  await L.shot(page, 'lab-' + lesson + '-' + width);
  if (tc) {
    /* a second learner starts clean; switching back keeps the first learner's finished activity */
    const first = await page.evaluate(() => window.KL.store.active().id);
    await newLearner(page, ('Em ' + width + ' ' + home.replace(/-/g, ' ')).slice(0, 24), grade);
    await page.goto(URL + '#/explore/' + lesson); await page.waitForSelector('[data-lab="' + lesson + '"]');
    check(!(await page.$('.lab-model')) && !(await page.$('.lab-explain')), lesson + ' profiles: the new learner starts clean');
    await page.evaluate((id) => { window.KL.store.setActive(id); }, first);
    await page.reload(); await page.waitForSelector('[data-lab-done="solo"]');
  }
  /* 4 · languages and big text */
  for (const lang of ['en', 'vi', 'both']) { await page.click('[data-lang-btn="' + lang + '"]'); await page.waitForSelector('[data-lab]'); await L.assertNoHScroll(page, 'lab ' + lesson + ' ' + lang); }
  const tag = await page.addStyleTag({ content: 'html{font-size:200%!important}' });
  const wide = await page.evaluate(() => Array.from(document.querySelectorAll('.lab *')).filter((x) => x.getBoundingClientRect().right > innerWidth + 1).length);
  check(wide === 0, lesson + ' 4. text 200%: ' + wide + ' elements too wide');
  await tag.evaluate((x) => x.remove());
  await page.evaluate(() => { window.KL.store.active().unlockAll = true; window.KL.store.save(); });
  await page.goto(URL + '#/lesson/' + home + '/hook'); await L.waitStep(page, 'hook');
  if (tc) check(!!(await page.$('[data-act="open-teacher"][href="#/explore/' + lesson + '"]')), lesson + ' 3. the lesson offers "you be the teacher" (exact href)');
  else check(!!(await page.$('[data-act="open-lab"][href="#/explore/' + lesson + '"]')), lesson + ' 3. the lesson links this lab (exact href), also beside an older exploration');
}

/* Codex 18/12 · Gấu Mập: "chu vi lớn hơn thì diện tích LUÔN lớn hơn". On a fresh screen, length 4 → 8 first, then width 4 → 2:
 * 8 m × 2 m has 20 m and 16 m² (equal, not larger), which already refutes "always" and must open the explanation.
 * 5 m × 4 m (18 m, 20 m²) holds the claim and opens nothing. */
async function bearPath(page, width) {
  const id = 'tc-m3-perimeter-area';
  await newLearner(page, ('Gau ' + width + ' tam tam').slice(0, 24), 3);
  await page.goto(URL + '#/explore/' + id); await page.waitForSelector('[data-lab="' + id + '"]');
  await page.click('[data-predict="0"]'); await page.waitForSelector('.lab-model');
  await page.click('[data-inc="d"]');
  check(await page.getAttribute('[data-counter]', 'data-counter') === 'special' && !(await page.$('.lab-explain')), id + ' bear: 5 × 4 holds the claim, nothing opens');
  for (let i = 0; i < 3; i++) await page.click('[data-inc="d"]');
  for (let i = 0; i < 2; i++) await page.click('[data-dec="r"]');
  const v = await page.evaluate((x) => window.KL.labs.state(window.KL.store.active(), x).values, id);
  check(v.d === 8 && v.r === 2, id + ' bear: at 8 × 2: ' + JSON.stringify(v));
  check(await page.getAttribute('[data-counter]', 'data-counter') === 'yes', id + ' bear: 8 × 2 (equal area) is a counterexample');
  await page.waitForSelector('.lab-explain');
  const st = await page.evaluate((x) => window.KL.labs.state(window.KL.store.active(), x), id);
  check(st.found && !st.shown, id + ' bear: found by the child at 8 × 2, not shown: ' + JSON.stringify(st));
  check(/bằng/.test(await page.textContent('.lab-readout')), id + ' bear: the readout says the areas are equal');
}

/* Codex 18/12 · finding a lab without a URL: a fresh learner (no unlockAll) opens each subject from its tab; the "Khám phá" card
 * offers only labs of that subject whose lesson the usual rules have unlocked, every link is exactly #/explore/<id>, and it opens. */
async function subjectPaths(page, width) {
  for (const grade of [3, 7]) {
    await newLearner(page, ('Tim ' + width + ' lop ' + grade).slice(0, 24), grade);
    const courses = await page.evaluate((g) => Array.from(new Set(window.KL.labs.all().map((x) => window.KL.courses.ofLesson(x.lesson)).filter((c) => c && c.grade === g).map((c) => c.id))), grade);
    check(courses.length >= (grade === 3 ? 2 : 4), grade + ' subjects with labs: ' + courses);
    for (const course of courses) {
      await page.goto(URL + '#/home'); await page.waitForSelector('.home');
      check(!!(await page.$('[data-subject-tab="' + course + '"]')), course + ': its tab is on the home page');
      await page.click('[data-subject-tab="' + course + '"]'); await page.waitForSelector('[data-view="subject"]');
      const got = await page.evaluate((course) => {
        const K = window.KL, p = K.store.active();
        const hrefs = Array.from(document.querySelectorAll('[data-act="subject-lab"]')).map((a) => a.getAttribute('href'));
        const open = K.labs.all().filter((x) => K.courses.ofLesson(x.lesson).id === course && K.mastery.isUnlocked(p, x.lesson)).map((x) => '#/explore/' + (x.id || x.lesson));
        const shown = document.querySelectorAll('.subject-labs > .subject-labs-list [data-act="subject-lab"]').length, more = !!document.querySelector('[data-act="subject-labs-more"]');
        return { hrefs, open, shown, more, unlockAll: !!p.unlockAll };
      }, course);
      check(!got.unlockAll, course + ': a real learner, nothing unlocked');
      check(got.hrefs.length === got.open.length && got.hrefs.every((x) => got.open.includes(x)) && new Set(got.hrefs).size === got.hrefs.length, course + ': offers every open lab exactly once, open labs only, exact hrefs: ' + JSON.stringify(got));
      check(got.shown === Math.min(3, got.open.length) && (got.open.length > 3) === got.more, course + ': 3 labs shown at once, the rest under "Xem thêm": ' + JSON.stringify(got));
      if (!got.hrefs.length) continue;
      const last = got.hrefs[got.hrefs.length - 1];   // the last one: under "Xem thêm" when there are more than 3
      if (got.more) await page.click('[data-act="subject-labs-more"]');
      await page.click('[data-act="subject-lab"][href="' + last + '"]');
      await page.waitForSelector('[data-lab="' + last.slice('#/explore/'.length) + '"]');
      await L.assertNoHScroll(page, 'subject ' + course + ' → ' + got.hrefs[0] + ' ' + width);
    }
  }
}

(async () => {
  for (const vp of ['phone', 'desktop']) {
    const { browser, context, page, errors } = await L.open({ viewport: vp });
    await context.setOffline(true);
    const width = vp === 'phone' ? 390 : 1280;
    for (const id of labs) await run(page, id, width);
    if (labs.includes('tc-m3-perimeter-area')) await bearPath(page, width);
    if (!only.length) await subjectPaths(page, width);
    check(!errors.length, 'errors: ' + errors.join(' | '));
    await browser.close();
  }
  console.log('labs-all: ' + labs.length + ' labs (' + labs.join(', ') + ') · every control value, solo once, VI/EN/VI+EN, 200 %, 390 and 1280: OK');
})().catch((e) => { console.error(e); process.exit(1); });

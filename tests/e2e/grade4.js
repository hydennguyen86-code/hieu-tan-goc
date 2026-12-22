/* Grades 3 to 9 in the real UI (file://). A FAKE grade-4 learner is created through the form, opens the toan4 subject
 * and walks m4-fractions through all 7 steps (desktop and phone), tapping the widget for real; then the default
 * grade-3 and grade-7 learners still open and finish their old lessons. No real child data is used or written.
 *   node tests/e2e/grade4.js
 *   # without Playwright browsers: PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node tests/e2e/grade4.js
 * Screenshots go to $SHOTS (default docs/screenshots, git-ignored).
 */
'use strict';
const path = require('path');
const L = require('./lib');

async function check(cond, msg) { if (!cond) throw new Error(msg); }

(async () => {
  for (const viewport of ['desktop', 'phone']) {
    const { browser, page, errors } = await L.open({ viewport });
    await page.click('[data-act="new-learner"]');
    await page.waitForSelector('[data-view="profile-create"]');
    const grades = await page.$$eval('#learner-grade option', (os) => os.map((o) => o.value).filter(Boolean));
    await check(grades.join(',') === '1,2,3,4,5,6,7,8,9', 'grade choices: ' + grades);
    await page.fill('#learner-name', 'Be Thu Lop 4');
    await page.selectOption('#learner-grade', '4');
    await page.click('[data-view="profile-create"] button[type="submit"]');
    await page.waitForSelector('.home');
    const look = await page.evaluate(() => document.documentElement.dataset.grade + '/' + document.documentElement.dataset.tone);
    await check(look === '4/p3', 'grade 4 should look like grade 3, got ' + look);
    await page.click('[data-course="toan4"] [data-act="open-course"]');
    await page.waitForSelector('[data-view="subject"][data-course="toan4"] [data-lesson="m4-fractions"]');
    if (viewport === 'desktop') await L.shot(page, 'grade4-subject');
    await page.click('[data-view="subject"] [data-lesson="m4-fractions"]');
    await page.waitForSelector('.step-body[data-step="hook"]');
    await L.runLesson(page, 'm4-fractions', {
      wrong: ['c-five', 'p-error', 'p-one', 'a-bread'],
      explore: async (p) => {
        for (const i of [0, 1, 2, 3]) await p.locator('[data-role="piece"]').nth(i).click();
        await p.click('[data-role="view"] button[data-value="share"]');
        await p.click('[data-role="share-step"]'); await p.click('[data-role="share-step"]');
        const ticked = await p.$$eval('[data-task]', (cs) => cs.every((c) => c.checked));
        await check(ticked, 'explore tasks should tick themselves from real taps');
      },
      onStep: async (step) => {
        await L.assertNoHScroll(page, step + ' (' + viewport + ')');
        if (viewport === 'phone') {   // AGENTS.md: Vietnamese labels inside pictures stay readable on a phone
          const small = await page.$$eval('.step-body svg text:not(.en)', (ts) => ts.map((t) => ({ s: t.textContent.trim(), h: t.getBoundingClientRect().height }))
            .filter((t) => t.h > 0 && t.s && t.h < 14).map((t) => t.s + ' ' + t.h.toFixed(1) + 'px'));
          await check(!small.length, 'labels under 14px on the phone at ' + step + ': ' + small.join(', '));
        }
        if (step === 'summary') await check(await page.locator('details.terms-fold').count() === 1, 'grade 4 folds the word table');
        await L.shot(page, 'grade4-' + viewport + '-' + step);
      }
    });
    await check(!errors.length, 'errors: ' + errors.join(' | '));
    await browser.close();
    console.log('grade 4 (' + viewport + '): m4-fractions, 7 steps done');
  }

  for (const [pid, lessons, look] of [['p3', ['m3-mul-div', 'm3-fractions'], '3/p3'], ['p7', ['m7-angles'], '7/p7']]) {
    const { browser, page, errors } = await L.open();
    await L.pickProfile(page, pid);
    const got = await page.evaluate(() => document.documentElement.dataset.grade + '/' + document.documentElement.dataset.tone);
    await check(got === look, pid + ' look ' + got);
    if (pid === 'p3') {   // the prerequisite lock still works
      await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/lesson/m3-fractions/hook');
      await page.waitForSelector('[data-view="lesson-locked"]');
    }
    for (const id of lessons) await L.runLesson(page, id, { onStep: async (s) => L.assertNoHScroll(page, id + ' ' + s) });
    await check(!errors.length, 'errors: ' + errors.join(' | '));
    await browser.close();
    console.log(pid + ': ' + lessons.join(', ') + ' done');
  }
  {   // grades without lessons yet (read from the manifest at run time, so new grades do not break this check):
      // marked "coming soon" in the form, and home says lessons are on the way (not "you finished everything").
      // Grades that have lessons carry no "coming soon" tag.
    const { browser, page, errors } = await L.open();
    const empty = await page.evaluate(() => KL.GRADES.filter((g) => !KL.graph.forGrade(g).some((id) => KL.lessonMeta[id])));
    await page.click('[data-act="new-learner"]');
    const labels = await page.$$eval('#learner-grade option', (os) => os.filter((o) => o.value).map((o) => ({ g: +o.value, soon: /\(sắp có\)/.test(o.textContent), text: o.textContent })));
    for (const l of labels) await check(l.soon === empty.includes(l.g), 'grade label "' + l.text + '" (grades without lessons: ' + empty.join(',') + ')');
    if (empty.length) {
      await page.fill('#learner-name', 'Be Thu Lop ' + empty[0]);
      await page.selectOption('#learner-grade', String(empty[0]));
      await page.click('[data-view="profile-create"] button[type="submit"]');
      await page.waitForSelector('.home');
      const text = await page.textContent('.home');
      await check(/đang được soạn bài/.test(text) && !/học hết các bài/.test(text), 'grade ' + empty[0] + ' home message');
    }
    await check(!errors.length, 'errors: ' + errors.join(' | '));
    await browser.close();
    console.log('grade labels: ' + (empty.length ? 'coming soon for grade ' + empty.join(', ') : 'every grade has lessons'));
  }
  console.log('grade4 e2e OK');
})().catch((e) => { console.error(e); process.exit(1); });

/* Đợt 1 + đợt 2 (lớp 4 + lớp 8), đợt 3 (Sinh lớp 7 + lớp 8), đợt 4 (lớp 5 + lớp 9) và đợt 5 (học kỳ 2 lớp 3 + lớp 7), in the real UI (file://), on a phone. FAKE grade-4, -8, -7, -5, -9 and -3 learners are created through
 * the form and walk every new lesson through all 7 steps (one wrong answer first in each step that has questions).
 * Checks per step: no horizontal scroll, Vietnamese labels inside pictures readable on the phone, no console errors.
 * No real child data is used or written.
 *   node tests/e2e/dot1.js
 *   # without Playwright browsers: PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node tests/e2e/dot1.js
 * Screenshots go to $SHOTS (default docs/screenshots, git-ignored).
 */
'use strict';
const L = require('./lib');

async function check(cond, msg) { if (!cond) throw new Error(msg); }

// grade, learner name, lessons in an order that respects prerequisites, smallest readable label (px) on a 390 phone
const RUNS = [
  [4, 'Be Thu Lop 4', ['m4-angles', 'm4-big-numbers', 's4-water', 's4-air',                     // đợt 1
    'm4-expressions', 'm4-compare-round', 's4-water-cycle', 's4-wind'], 14, '4/p3'],              // đợt 2
  [8, 'Be Thu Lop 8', ['m8-polynomials', 'm8-identities', 'c8-reactions', 'p8-density',           // đợt 1
    'm8-poly-ops', 'm8-cubes', 'c8-mole', 'p8-pressure',                                          // đợt 2
    'b8-digestion', 'b8-circulation', 'b8-breathing', 'b8-ecosystem'], 12, '8/p7'],                // đợt 3, Sinh
  [7, 'Be Thu Lop 7', ['b7-photosynthesis', 'b7-respiration', 'b7-plant-transport', 'b7-responses',               // đợt 3, Sinh
    'm7-proportion', 'm7-proportional', 'm7-polynomial', 'm7-probability', 'm7-triangle-sides', 'b7-growth', 'b7-reproduction'], 12, '7/p7'],  // đợt 5
  [3, 'Be Thu Lop 3', ['m3-numbers-10000', 'm3-ops-10000', 's3-animal-parts', 's3-digestion', 's3-climate-zones'], 14, '3/p3'],            // đợt 5
  [5, 'Be Thu Lop 5', ['m5-decimals', 'm5-area-units', 's5-soil', 's5-mixtures'], 14, '5/p3'],                     // đợt 4
  [9, 'Be Thu Lop 9', ['m9-linear-systems', 'm9-square-roots', 'p9-mechanical-energy', 'p9-refraction'], 12, '9/p7']  // đợt 4
];

(async () => {
  for (const [grade, name, lessons, minPx, look] of RUNS) {
    const { browser, page, errors } = await L.open({ viewport: 'phone' });
    await page.click('[data-act="new-learner"]');
    await page.waitForSelector('[data-view="profile-create"]');
    await page.fill('#learner-name', name);
    await page.selectOption('#learner-grade', String(grade));
    await page.click('[data-view="profile-create"] button[type="submit"]');
    await page.waitForSelector('.home');
    const got = await page.evaluate(() => document.documentElement.dataset.grade + '/' + document.documentElement.dataset.tone);
    await check(got === look, 'grade ' + grade + ' look ' + got);
    for (const id of lessons) {
      const wrong = await page.evaluate(async (x) => {
        await KL.loader.ensureLesson(x);
        const s = KL.lessons[x].steps, firstMcq = (qs) => (qs.find((q) => q.type === 'mcq') || {}).id;
        return [firstMcq(s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question)), firstMcq(s.practice.questions), firstMcq(s.apply.questions)].filter(Boolean);
      }, id);
      await L.runLesson(page, id, {
        wrong,
        onStep: async (step) => {
          await L.assertNoHScroll(page, id + ' ' + step);
          const small = await page.$$eval('.step-body svg text:not(.en)', (ts) => ts.map((t) => ({ s: t.textContent.trim(), h: t.getBoundingClientRect().height })));
          const bad = small.filter((t) => t.h > 0 && t.s && t.h < minPx).map((t) => t.s + ' ' + t.h.toFixed(1) + 'px');
          await check(!bad.length, id + ' ' + step + ': labels under ' + minPx + 'px: ' + bad.join(', '));
          if (step === 'why' || step === 'summary') await L.shot(page, 'dot1-' + id + '-' + step);
        }
      });
      console.log('grade ' + grade + ': ' + id + ', 7 steps done');
    }
    await check(!errors.length, 'errors: ' + errors.join(' | '));
    await browser.close();
  }
  console.log('dot1 e2e OK');
})().catch((e) => { console.error(e); process.exit(1); });

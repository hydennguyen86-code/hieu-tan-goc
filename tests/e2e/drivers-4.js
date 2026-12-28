/* [Claude] Explore-step drivers for the grade-4 lessons whose widgets ask the child to predict first.
 * Same rules and helpers as drivers-89.js: real clicks only, it never sets a task checkbox and never calls widget code.
 * grade89.js loads every drivers-*.js file by itself (run it with --grade=4).
 */
'use strict';

const EX = '.step-body[data-step="explore"] ';
const checked = (page, id) => page.locator('[data-task="' + id + '"]').isChecked();
async function waitTask(page, id, ms) {
  for (let i = 0; i < (ms || 8000) / 100; i++) { if (await checked(page, id)) return; await page.waitForTimeout(100); }
  throw new Error('auto task "' + id + '" never ticked');
}
/** Wait (up to ~8 s in all) for every listed auto task; one error naming all the missing ones. */
async function waitAll(page, lesson, ids, ms) {
  const end = Date.now() + (ms || 8000);
  let missing = ids;
  while (Date.now() < end) {
    missing = [];
    for (const id of ids) if (!(await checked(page, id))) missing.push(id);
    if (!missing.length) return;
    await page.waitForTimeout(100);
  }
  throw new Error(lesson + ': auto task(s) never ticked by the widget: ' + missing.join(', '));
}
/** Click an element inside the explore step (Playwright scrolls it into view first). */
const tap = (page, sel) => page.locator(EX + sel).first().click();
const pick = (page, role, value) => tap(page, '[data-role="' + role + '"] [data-value="' + value + '"]');
async function taps(page, sel, n) { for (let i = 0; i < n; i++) await tap(page, sel); }
const D = {};

// Shade 4 pieces of the bar, then share the cakes step by step (opens Adding fractions in the lesson chain)
D['m4-fractions'] = async function (page) {
  for (let i = 0; i < 4; i++) await page.locator(EX + '[data-role="piece"]').nth(i).click();
  await pick(page, 'view', 'share');
  await taps(page, '[data-role="share-step"]', 2);
  await waitAll(page, 'm4-fractions', ['three-quarters', 'whole', 'share']);
};

// Three sums on the strips, one wrong split on the way, then a wrong guess in Predict: the task still ticks after watching
D['m4-add-fractions'] = async function (page) {
  await tap(page, '[data-role="target-3"]'); await tap(page, '[data-role="btn-split"]');
  for (const [id, n, c] of [['p1', 4, 1], ['p3', 6, 1], ['p5', 12, 0]]) {
    for (const r of ['prob-' + id, 'target-' + n, 'btn-split', 'btn-join', 'choice-' + c]) await tap(page, '[data-role="' + r + '"]');
  }
  await waitTask(page, 'solve-three');
  for (const r of ['mode-predict', 'guess-more', 'btn-predict-join']) await tap(page, '[data-role="' + r + '"]');
  await waitAll(page, 'm4-add-fractions', ['split-and-join', 'solve-three', 'predict-one']);
};

// Every way of playing the drum, the four cases in order, then a wrong guess in Predict
D['s4-sound'] = async function (page) {
  for (const r of ['hit-gentle', 'hit-hard', 'dist-far', 'hit-damp']) await tap(page, '[data-role="' + r + '"]');
  await waitTask(page, 'try-drum');
  for (const r of ['mode-rank', 'rank-hard-near', 'rank-hard-far', 'rank-gentle-far', 'rank-damped']) await tap(page, '[data-role="' + r + '"]');
  await waitTask(page, 'rank-four');
  for (const r of ['mode-predict', 'guess-louder', 'btn-predict-test']) await tap(page, '[data-role="' + r + '"]');
  await waitAll(page, 's4-sound', ['try-drum', 'rank-four', 'predict-hand']);
};

module.exports = D;

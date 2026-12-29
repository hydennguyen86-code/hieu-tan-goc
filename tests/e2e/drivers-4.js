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

// A wrong answer first, then four pairs, each inspected with a tool; then a wrong guess in Predict
D['m4-parallel-lines'] = async function (page) {
  await tap(page, '[data-role="tool-measure"]'); await tap(page, '[data-role="ans-intersect"]');
  for (const [tool, ans] of [['extend', 'parallel'], ['setsquare', 'perpendicular'], ['measure', 'intersect'], ['setsquare', 'perpendicular']]) {
    await tap(page, '[data-role="tool-' + tool + '"]'); await tap(page, '[data-role="ans-' + ans + '"]'); await tap(page, '[data-role="next-pair"]');
  }
  await waitTask(page, 'solve-four');
  for (const r of ['tab-predict', 'pred-never', 'pred-run']) await tap(page, '[data-role="' + r + '"]');
  await waitAll(page, 'm4-parallel-lines', ['check-one', 'solve-four', 'predict-extend']);
};

// Three materials, one wrong order, the right order, then a wrong guess in Predict
D['s4-light'] = async function (page) {
  for (const r of ['mat-frosted', 'mat-glass', 'mat-cardboard', 'pos-far', 'pos-near']) await tap(page, '[data-role="' + r + '"]');
  await waitTask(page, 'test-materials');
  for (const r of ['order-near', 'order-mid', 'order-far', 'order-far', 'order-mid', 'order-near']) await tap(page, '[data-role="' + r + '"]');
  await waitTask(page, 'order-shadows');
  for (const r of ['tab-predict', 'pred-bigger', 'pred-run']) await tap(page, '[data-role="' + r + '"]');
  await waitAll(page, 's4-light', ['test-materials', 'order-shadows', 'predict-wall']);
};

// Open the side from 40° to 90°, 100°, then 180°, and make the sides short (needed because m4-parallel-lines opens after it)
D['m4-angles'] = async function (page) {
  await taps(page, '[data-delta="10"]', 5); await waitTask(page, 'right');
  await tap(page, '[data-delta="10"]'); await waitTask(page, 'obtuse');
  await taps(page, '[data-delta="10"]', 8);
  await pick(page, 'sides', 'false');
  await waitAll(page, 'm4-angles', ['right', 'obtuse', 'straight', 'sides']);
};

// An answer before the bar is ready, a wrong answer, two problems, then a wrong guess in Predict
D['m4-multiply-fractions'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['ans-1_10', 'cols-2', 'takec-1', 'rows-5', 'taker-1', 'ans-2_7', 'ans-1_10', 'next-prob', 'cols-3', 'takec-2', 'rows-5', 'taker-1', 'ans-2_15']);
  await waitTask(page, 'make-two');
  await go(['tab-predict', 'pred-bigger', 'pred-view']);
  await waitAll(page, 'm4-multiply-fractions', ['make-two', 'predict-smaller']);
};

// One backwards chain, reset, two right chains, then a wrong guess in Predict
D['s4-food-chains'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['card-ran', 'card-chuot', 'card-lua', 'reset-chain', 'card-lua', 'card-chuot', 'card-ran', 'hab-pond', 'card-beo', 'card-tom', 'card-canho', 'card-co']);
  await waitTask(page, 'build-two');
  await go(['tab-predict', 'pred-down', 'pred-view']);
  await waitAll(page, 's4-food-chains', ['build-two', 'predict-snake']);
};

// Cold cups, a wrap changed halfway, a wrong pick, the right pick, then a wrong guess in Predict
D['s4-keep-heat'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['step-10', 'mode-cold', 'step-10', 'wrapA-foam', 'step-10', 'pick-cold-foil', 'pick-cold-foam']);
  await waitTask(page, 'keep-cold');
  await go(['tab-predict', 'pred-faster', 'pred-reveal']);
  await waitAll(page, 's4-keep-heat', ['keep-cold', 'predict-snowman']);
};

// Two days, move a mouldy slice, sort six cards with one mistake, then a wrong guess in Predict
D['s4-fungi'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['add-day', 'add-day', 'slice-1-dry', 'add-day']);
  await waitTask(page, 'watch-mold');
  await go(['tab-sort', 'grp-danger', 'grp-food', 'grp-danger', 'grp-spoil', 'grp-spoil', 'grp-food', 'grp-danger']);
  await waitTask(page, 'sort-fungi');
  await go(['tab-predict', 'pred-gone', 'pred-reveal']);
  await waitAll(page, 's4-fungi', ['watch-mold', 'sort-fungi', 'predict-fridge']);
};

// One bar wrong at the first check, then the steps of 2 and 10, then a wrong guess in Predict
D['m4-bar-charts'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  const up = async (list) => { for (let i = 0; i < list.length; i++) await taps(page, '[data-role="plus-' + i + '"]', list[i]); };
  await up([2, 3, 2, 1]); await go(['check-btn', 'plus-3', 'check-btn']);
  await waitTask(page, 't-build-small');
  await go(['tab-paper']); await up([2, 3, 2, 2]); await go(['check-btn']);
  await waitTask(page, 't-build-large');
  await go(['tab-predict', 'pred-1']);
  await waitAll(page, 'm4-bar-charts', ['t-build-small', 't-build-large', 't-predict']);
};

// A wrong value for one part, an answer before the bar is long enough, then the trays, then a wrong guess in Predict
D['m4-unit-rate'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['split-btn', 'unit-0', 'unit-2', 'final-2', 'part-plus', 'part-plus', 'part-plus', 'final-0', 'final-2']);
  await waitTask(page, 't-forward');
  await go(['prob-3', 'split-btn', 'unit-0', 'final-check', 'part-plus', 'part-plus', 'part-plus', 'part-plus', 'final-check']);
  await waitTask(page, 't-inverse');
  await go(['tab-predict', 'pred-8', 'pred-reveal']);
  await waitAll(page, 'm4-unit-rate', ['t-forward', 't-inverse', 't-predict']);
};

// One card on the wrong side, five cards for the cow, five for the bean plant by day, then a wrong guess about the night
D['s4-body-exchange'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['card-o2', 'place-out', 'place-in', 'card-water', 'place-in', 'card-food', 'place-in', 'card-co2', 'place-out', 'card-waste', 'place-out']);
  await waitTask(page, 't-animal');
  await go(['org-plant-day', 'card-light', 'place-in', 'card-minerals', 'place-in', 'card-food', 'place-in', 'place-none', 'card-co2', 'place-in', 'card-o2', 'place-out']);
  await waitTask(page, 't-plant');
  await go(['tab-predict', 'pred-no', 'pred-reveal']);
  await waitAll(page, 's4-body-exchange', ['t-animal', 't-plant', 't-predict']);
};

// A clumsy order first, the round pairs next; one wrong product at the cut; then a wrong guess about swapping
D['m4-smart-calc'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['card-0', 'card-1', 'card-0', 'card-1', 'card-0', 'card-1', 'pairs-reset', 'card-0', 'card-2', 'card-1', 'card-2', 'card-0', 'card-1']);
  await waitTask(page, 't-pairs');
  const pick = async (side, value) => page.locator('[data-role^="' + side + '-"]', { hasText: new RegExp('^' + value + '$') }).click();
  await go(['mode-rect']);
  await pick('left', 36);
  await pick('right', 54);
  await pick('left', 30);
  await waitTask(page, 't-rect');
  await go(['mode-predict', 'pred-plus']);
  await waitAll(page, 'm4-smart-calc', ['t-pairs', 't-rect', 't-predict']);
};

// Ten rows and a wrong total, then the right one; a unit too small, three objects; then a wrong guess
D['m4-area-units'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['tile-add', 'tile-add', 'tile-fill']);
  const total = async (value) => page.locator('[data-role^="total-"]', { hasText: new RegExp('^' + value + '$') }).click();
  await total(20);
  await total(100);
  await waitTask(page, 't-tile');
  await go(['mode-unit', 'unit-3', 'unit-0', 'obj-2', 'unit-2', 'obj-5', 'unit-3']);
  await waitTask(page, 't-unit');
  await go(['mode-predict', 'pred-smaller']);
  await waitAll(page, 'm4-area-units', ['t-tile', 't-unit', 't-predict']);
};

// One odd basket first, then two; one house on the wrong side; then a wrong guess
D['m4-even-odd'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['pair-btn', 'merge-btn', 'b-inc', 'pair-btn', 'merge-btn']);
  await waitTask(page, 't-merge');
  await go(['tab-street', 'house-0-odd', 'house-1-even', 'house-2-odd', 'house-3-odd', 'house-4-even', 'street-check', 'house-2-even', 'street-check']);
  await waitTask(page, 't-street');
  await go(['tab-predict', 'pred-depends', 'pred-reveal']);
  await waitAll(page, 'm4-even-odd', ['t-merge', 't-street', 't-predict']);
};

// One bar shaded wrongly first; bars checked before the parts match; then a wrong guess
D['m4-compare-fractions'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['split-2', 'shade-inc', 'shade-inc', 'shade-check', 'shade-inc', 'shade-inc', 'shade-check', 'split-3', ...Array(6).fill('shade-inc'), 'shade-check']);
  await waitTask(page, 't-equiv');
  await go(['tab-compare', 'pick-bot', 'cmp-check', 'sa-2', 'cmp-check', 'pair-1', 'sa-3', 'sb-4', 'pick-bot', 'cmp-check', 'pick-top', 'cmp-check']);
  await waitTask(page, 't-compare');
  await go(['tab-predict', 'pred-eq', 'pred-reveal']);
  await waitAll(page, 'm4-compare-fractions', ['t-equiv', 't-compare', 't-predict']);
};

// A tray that lacks a group, a look at one dish, a full tray, three days, then a wrong guess
D['s4-balanced-meals'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['food-com', 'food-rau', 'check-meal', 'inspect-toggle', 'food-ca', 'inspect-toggle', 'food-ca', 'food-cam', 'food-bi', 'check-meal']);
  await waitTask(page, 't-meal');
  await go(['tab-week', 'check-week', 'day-1', 'food-bun', 'food-lac', 'food-carot', 'day-2', 'food-khoai', 'food-trung', 'check-week']);
  await waitTask(page, 't-week');
  await go(['tab-predict', 'pred-dau', 'pred-reveal']);
  await waitAll(page, 's4-balanced-meals', ['t-meal', 't-week', 't-predict']);
};

// Checks too early, then records eight minutes; sorts by swapping; a wrong day first; then a wrong guess
D['m4-data-series'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['check-record']);
  for (const [i, n] of [3, 5, 0, 4, 5, 2, 6, 3].entries()) await go(['turn-' + i].concat(Array(n).fill('val-plus'), ['save-turn']));
  await go(['check-record']);
  await waitTask(page, 't-record');
  await go(['tab-sort', 'card-0', 'card-1', 'card-1', 'card-3', 'card-2', 'card-5', 'card-3', 'card-5', 'card-3', 'card-4']);
  const cards = await page.locator('[data-role^="card-"]').allTextContents();
  const cur = cards.map(Number);
  for (let i = 0; i < cur.length; i++) {
    let m = i; for (let j = i + 1; j < cur.length; j++) if (cur[j] < cur[m]) m = j;
    if (m !== i) { await go(['card-' + i, 'card-' + m]); [cur[i], cur[m]] = [cur[m], cur[i]]; }
  }
  await go(['q1-sorted', 'q1-ans-t1', 'q2-orig', 'q2-ans-3', 'check-sort', 'q1-orig', 'q1-ans-t2', 'check-sort']);
  await waitTask(page, 't-sort');
  await go(['tab-predict', 'pred-max', 'pred-reveal']);
  await waitAll(page, 'm4-data-series', ['t-record', 't-sort', 't-predict']);
};

// Two quick estimates; a wrong number of ticks first, then both targets; then a wrong guess
D['m4-seconds'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['est-btn', 'est-btn', 'est-btn', 'est-btn']);
  await waitTask(page, 't-estimate');
  await go(['tab-set', 'check-set', 'turn-p1', 'sec-p5', 'check-set', 'sec-p5', 'sec-p5', 'sec-p5', 'sec-p5', 'check-set']);
  await go(['turn-p1', 'turn-p1', 'sec-p5', 'sec-p5', 'sec-p5', 'sec-p5', 'sec-p5', 'sec-p5', 'sec-m1', 'sec-m1', 'check-set']);
  await waitTask(page, 't-set-hand');
  await go(['tab-pred', 'run-pred', 'pred-b', 'run-pred']);
  await waitAll(page, 'm4-seconds', ['t-estimate', 't-set-hand', 't-predict']);
};

module.exports = D;

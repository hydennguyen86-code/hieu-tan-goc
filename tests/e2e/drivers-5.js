/* [Claude] Explore-step drivers for the grade-5 lessons whose widgets ask the child to predict first.
 * Same rules and helpers as drivers-89.js: real clicks only, it never sets a task checkbox and never calls widget code.
 * grade89.js loads every drivers-*.js file by itself (run it with --grade=5).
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

// Screen 1: five trusted adults; screen 2: only the first colour of each case counts, all 4 right in one round
D['s5-body-safety'] = async function (page) {
  for (const id of ['parents', 'grandparent', 'teacher', 'nurse', 'aunt']) await tap(page, '[data-person="' + id + '"]');
  await waitTask(page, 'pick-trust');
  await tap(page, '[data-tab="light"]');
  for (const [id, color] of [['doctor', 'green'], ['hug', 'yellow'], ['swimsuit', 'red'], ['photo', 'red']]) {
    await tap(page, '[data-scenario="' + id + '"]');
    await tap(page, '[data-color="' + color + '"]');
  }
  await waitAll(page, 's5-body-safety', ['pick-trust', 'sort-one', 'sort-all']);
};

// One number: 0 -> 0,3 by three tenths; 0,9 + 0,1; 2,45 place by place. Compare: guess that B (0,9) is bigger than A (0,85).
D['m5-decimals'] = async function (page) {
  const plus = (n) => taps(page, '[data-role="plus"]', n);
  await pick(page, 'place', 'tenths'); await plus(3);
  await waitTask(page, 'three-tenths');
  await pick(page, 'preset', '900'); await plus(1);
  await waitTask(page, 'carry');
  await pick(page, 'preset', '0');
  await pick(page, 'place', 'ones'); await plus(2);
  await pick(page, 'place', 'tenths'); await plus(4);
  await pick(page, 'place', 'hundredths'); await plus(5);
  await waitTask(page, 'build-245');
  await pick(page, 'mode', 'compare');
  await pick(page, 'guess', 'b');
  await waitAll(page, 'm5-decimals', ['three-tenths', 'carry', 'build-245', 'compare']);
};

// Zoom: the orange square has 100 m sides, 1 000 000 squares of 1 m² cover 1 km². Converter: guess the factor, then the result shows.
D['m5-area-units'] = async function (page) {
  await pick(page, 'zoom-guess', '100');
  await tap(page, '[data-role="zoom-in"]');
  await waitTask(page, 'zoom-ha');
  await taps(page, '[data-role="zoom-in"]', 2);
  await pick(page, 'zoom-guess', '1000000');
  await waitTask(page, 'zoom-m2');
  await pick(page, 'view', 'convert');
  await pick(page, 'value', '4'); await pick(page, 'from', 'km2'); await pick(page, 'to', 'ha');
  await pick(page, 'conv-guess', '100');
  await waitTask(page, 'convert-km');
  await pick(page, 'value', '1'); await pick(page, 'from', 'ha'); await pick(page, 'to', 'm2');
  await pick(page, 'conv-guess', '10000');
  await waitTask(page, 'convert-ha');
  await pick(page, 'value', '0.4'); await pick(page, 'conv-guess', '10000');
  await waitAll(page, 'm5-area-units', ['zoom-ha', 'zoom-m2', 'convert-km', 'convert-ha', 'convert-half']);
};

// Each route: choose the best scale, then press "Draw it"; right at the first try finishes the task
D['m5-map-scale'] = async function (page) {
  for (const [trip, scale, task] of [['stadium', '5000', 't-fit-stadium'], ['museum', '25000', 't-fit-museum'], ['park', '2000', 't-detail-park']]) {
    await tap(page, '[data-trip="' + trip + '"]');
    await tap(page, '[data-scale="' + scale + '"]');
    await tap(page, '[data-role="draw"]');
    await waitTask(page, task);
  }
  await waitAll(page, 'm5-map-scale', ['t-fit-stadium', 't-fit-museum', 't-detail-park']);
};

// Three round objects rolled and measured, then a wrong guess in Predict: the task still ticks after watching both tracks
D['m5-circle'] = async function (page) {
  for (const [id, c] of [['lid', '12.56'], ['plate', '15.7'], ['wheel', '25.12']]) {
    await tap(page, '[data-role="obj-' + id + '"]');
    await tap(page, '[data-role="roll-btn"]');
    await tap(page, '[data-role="choice-btn"][data-value="' + c + '"]');
  }
  await waitTask(page, 'roll-three');
  for (const r of ['mode-predict', 'predict-3', 'predict-roll']) await tap(page, '[data-role="' + r + '"]');
  await waitAll(page, 'm5-circle', ['roll-one', 'roll-three', 'predict-double']);
};

// Three boxes filled to an exact fit (steppers start at 2 x 1 x 1), then a wrong guess in Predict
D['m5-volume'] = async function (page) {
  for (const [id, a, b, c] of [['chalk', 3, 2, 2], ['tea', 4, 2, 3], ['wood', 3, 3, 3]]) {
    await tap(page, '[data-role="box-' + id + '"]');
    await taps(page, '[data-role="a-inc"]', a - 2);
    await taps(page, '[data-role="b-inc"]', b - 1);
    await taps(page, '[data-role="c-inc"]', c - 1);
    await tap(page, '[data-role="pack-btn"]');
    await tap(page, '[data-role="vol-choice"][data-value="' + a * b * c + '"]');
  }
  await waitTask(page, 'pack-three');
  for (const r of ['mode-predict', 'predict-4', 'predict-pack']) await tap(page, '[data-role="' + r + '"]');
  await waitAll(page, 'm5-volume', ['pack-one', 'pack-three', 'predict-cube']);
};

// Three bags turned into exactly 100 cells, one wrong scale on the way, then a wrong guess in Predict
D['m5-percent'] = async function (page) {
  await tap(page, '[data-role="scale-2"]'); await tap(page, '[data-role="btn-fill"]');
  for (const [id, n, c] of [['b1', 10, 1], ['b2', 5, 0], ['b3', 4, 2]]) {
    for (const r of ['bag-' + id, 'scale-' + n, 'btn-fill', 'choice-' + c]) await tap(page, '[data-role="' + r + '"]');
  }
  await waitTask(page, 'fill-three');
  for (const r of ['mode-predict', 'guess-higher', 'btn-predict-fill']) await tap(page, '[data-role="' + r + '"]');
  await waitAll(page, 'm5-percent', ['fill-one', 'fill-three', 'predict-compare']);
};

// Four triangles set to the target height, joined into a rectangle and halved, then a wrong guess in Predict
D['m5-triangle-area'] = async function (page) {
  for (const [id, step, n, c] of [['t1', 'h-up', 1, 1], ['t2', 'h-up', 2, 0], ['t3', 'h-down', 2, 2], ['t4', 'h-up', 2, 1]]) {
    await tap(page, '[data-role="task-' + id + '"]');
    await taps(page, '[data-role="' + step + '"]', n);
    await tap(page, '[data-role="apex-right"]');
    await tap(page, '[data-role="btn-double"]');
    await tap(page, '[data-role="choice-' + c + '"]');
  }
  await waitTask(page, 'solve-four');
  for (const r of ['mode-predict', 'guess-more', 'btn-predict-check']) await tap(page, '[data-role="' + r + '"]');
  await waitAll(page, 'm5-triangle-area', ['double-one', 'solve-four', 'predict-shear']);
};

// Compute once while the points are out of line, then line up and solve five sums, then a wrong guess in Predict
D['m5-decimal-ops'] = async function (page) {
  await tap(page, '[data-role="compute"]');
  const five = [['left', 1], ['right', 2], ['left', 0], ['right', 2], ['left', 1]];
  for (let i = 0; i < five.length; i++) {
    if (i) await tap(page, '[data-role="next-puzzle"]');
    for (const r of ['shift-' + five[i][0], 'compute', 'choice-' + five[i][1]]) await tap(page, '[data-role="' + r + '"]');
  }
  await waitTask(page, 'solve-five');
  for (const r of ['tab-predict', 'pred-lt', 'pred-run']) await tap(page, '[data-role="' + r + '"]');
  await waitAll(page, 'm5-decimal-ops', ['align-one', 'solve-five', 'predict-times']);
};

// One wrong check, then four surveys split into slices, then a wrong guess in Predict
D['m5-pie-charts'] = async function (page) {
  await tap(page, '[data-role="check-btn"]');
  for (const steps of [['dec-0', 2, 'inc-1', 2], ['inc-0', 3, 'dec-1', 2, 'dec-2', 1], ['inc-0', 3, 'dec-1', 3], ['dec-0', 2, 'inc-1', 2]]) {
    for (let i = 0; i < steps.length; i += 2) for (let k = 0; k < steps[i + 1]; k++) await tap(page, '[data-role="' + steps[i] + '"]');
    await tap(page, '[data-role="check-btn"]'); await tap(page, '[data-role="next-puzzle"]');
  }
  await waitTask(page, 'build-all');
  for (const r of ['tab-predict', 'pred-equal', 'pred-run']) await tap(page, '[data-role="' + r + '"]');
  await waitAll(page, 'm5-pie-charts', ['build-one', 'build-all', 'predict-schools']);
};

// One cake too many, one wrong check, then two trays with different slices, then a wrong guess in Predict
D['m5-mixed-numbers'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['pack-one', 'pack-one', 'pack-one', 'check-btn', 'whole-2', 'rem-3', 'check-btn']);
  await waitTask(page, 't-pack');
  await go(['puzzle-1', 'pack-one', 'pack-one', 'pack-one', 'whole-3', 'rem-1', 'check-btn']);
  await waitTask(page, 't-more');
  await go(['tab-predict', 'pred-b']);
  await waitAll(page, 'm5-mixed-numbers', ['t-pack', 't-more', 't-predict']);
};

// The lid forgotten at the first check, then a tray with no lid, then a wrong guess in Predict
D['m5-box-surface'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['face-bot', 'face-front', 'face-back', 'face-left', 'face-right', 'check-btn', 'face-top', 'check-btn']);
  await waitTask(page, 't-wrap-all');
  await go(['prob-p-chalk', 'face-bot', 'face-front', 'face-back', 'face-left', 'face-right', 'check-btn']);
  await waitTask(page, 't-wrap-part');
  await go(['tab-predict', 'pred-2', 'pred-reveal']);
  await waitAll(page, 'm5-box-surface', ['t-wrap-all', 't-wrap-part', 't-predict']);
};

// Random runs: count the drawn tallies, tap one wrong ratio, then the right one; then a wrong guess in Predict
D['m5-repeat-count'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  for (const [tab, task] of [['tab-coin', 't-coin'], ['tab-spinner', 't-spin']]) {
    await go([tab, 'toss-10', 'toss-1', 'toss-10']);
    const [hit, miss] = await page.$$eval('.tally-hit, .tally-miss', (rows) => rows.map((r) => r.querySelectorAll('.obj-tally').length));
    const texts = await page.$$eval('[data-role^="choice-"]', (bs) => bs.map((b) => b.textContent.trim()));
    const at = texts.indexOf(hit + '/' + (hit + miss));
    if (hit + miss !== 21 || at < 0) throw new Error('tallies ' + hit + ', ' + miss + ' do not match ' + texts);
    await go(['choice-' + (at + 1) % 3, 'choice-' + at]);
    await waitTask(page, task);
  }
  await go(['tab-predict', 'pred-same', 'pred-reveal']);
  await waitAll(page, 'm5-repeat-count', ['t-coin', 't-spin', 't-predict']);
};

// 2.6 m first (the zero forgotten), then 2.06 m; a decimal split back into two units; then a wrong guess
D['m5-measure-decimals'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  const times = (r, n) => Array(n).fill(r);
  await go([...times('col-inc-0', 2), ...times('col-inc-1', 6), 'col-zero-2', 'check-btn', 'col-zero-1', ...times('col-inc-2', 6), 'check-btn']);
  await waitTask(page, 't-forward');
  await go(['prob-4', 'col-inc-0', ...times('col-inc-1', 8), 'col-zero-2', 'check-btn', 'small-8', 'small-80']);
  await waitTask(page, 't-reverse');
  await go(['tab-predict', 'pred-equal', 'pred-reveal']);
  await waitAll(page, 'm5-measure-decimals', ['t-forward', 't-reverse', 't-predict']);
};

// A wrong flag first, then all three levels; a number that rounds elsewhere; then a wrong guess
D['m5-round-decimals'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['check-zoom', 'flag-high', 'check-zoom', 'flag-low', 'check-zoom', 'level-1', 'flag-high', 'check-zoom', 'level-2', 'flag-high', 'check-zoom']);
  await waitTask(page, 't-zoom');
  await go(['tab-find', 'save-cand', 'step-p5', 'save-cand', 'step-p1', 'save-cand', 'step-p5', 'save-cand']);
  await waitTask(page, 't-find');
  await go(['tab-predict', 'pred-always', 'pred-reveal']);
  await waitAll(page, 'm5-round-decimals', ['t-zoom', 't-find', 't-predict']);
};

// A card that overlaps, then two real nets; a neighbour picked before the opposite face; then a wrong guess
D['m5-nets'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  const cells = (list) => list.map((c) => 'cell-' + c);
  await go(cells(['0-1', '0-2', '1-0', '1-1', '1-2', '1-3']).concat(['check-net', 'cell-0-2', 'cell-2-1', 'check-net', 'clear-grid']));
  await go(cells(['0-0', '0-1', '1-1', '1-2', '2-2', '2-3']).concat(['check-net']));
  await waitTask(page, 't-two-nets');
  await go(['tab-opposite', 'opp-face-0', 'fold-check', 'opp-face-3', 'fold-check', 'opp-net-1', 'opp-face-5', 'fold-check']);
  await waitTask(page, 't-opposite');
  await go(['tab-predict', 'pred-opt-0', 'pred-reveal']);
  await waitAll(page, 'm5-nets', ['t-two-nets', 't-opposite', 't-predict']);
};

// Checks empty, then right total with the wrong ratio, then both beds; then a wrong guess
D['m5-sum-ratio'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  const fill = async (key, a, b) => {
    await page.locator('[data-role="' + key + '-ans-a"]').first().fill(String(a));
    await page.locator('[data-role="' + key + '-ans-b"]').first().fill(String(b));
    await go([key + '-check']);
  };
  await go(['ab-check', 'ab-a-p1', 'ab-b-p1', 'ab-b-p1'].concat(Array(7).fill('ab-deal')));
  await fill('ab', 15, 20); await fill('ab', 14, 21);
  await waitTask(page, 't-ratio-ab');
  await go(['tab-frac', 'frac-b-p1', 'frac-b-p1', 'frac-deal', 'frac-reset']);
  await fill('frac', 8, 16); await fill('frac', 6, 18);
  await waitTask(page, 't-ratio-frac');
  await go(['tab-pred', 'run-pred', 'pred-same', 'run-pred']);
  await waitAll(page, 'm5-sum-ratio', ['t-ratio-ab', 't-ratio-frac', 't-predict']);
};

module.exports = D;

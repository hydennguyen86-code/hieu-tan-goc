/* [Claude] Explore-step drivers for four grade-5 science lessons whose widgets ask the child to predict first.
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

// Only the first guess of a case counts. Garden jar: gravel at the bottom; sandy jar: sand thickest; all on: healthy; only air off: wilting
D['s5-soil'] = async function (page) {
  const settle = async (guess) => { await tap(page, '[data-role="shake"]'); await pick(page, 'jar-guess', guess); await taps(page, '[data-role="settle"]', 3); };
  await settle('gravel');
  await waitTask(page, 'settle');
  await pick(page, 'sample', 'sandy');
  await settle('sand');
  await waitTask(page, 'compare');
  await pick(page, 'view', 'roots');
  await tap(page, '[data-role="need-water"]');
  await pick(page, 'root-guess', 'fresh');
  await waitTask(page, 'fresh');
  await tap(page, '[data-role="need-air"]');
  await pick(page, 'root-guess', 'wilted');
  await waitAll(page, 's5-soil', ['settle', 'compare', 'fresh', 'no-air']);
};

// Only the first guess of each mixture-and-tool pair counts
D['s5-mixtures'] = async function (page) {
  const runs = [['sand-water', 'filter', 'solid', 'filter-sand'], ['salt-water', 'filter', 'pass', 'salt-filter'], ['salt-water', 'sun', 'solid', 'salt-sun'],
    ['iron-sand', 'magnet', 'stick', 'magnet'], ['oil-water', 'settle', 'top', 'oil-settle']];
  for (const [mix, tool, guess, task] of runs) {
    await pick(page, 'mixture', mix);
    await pick(page, 'method', tool);
    await pick(page, 'predict', guess);
    await waitTask(page, task);
  }
  await waitAll(page, 's5-mixtures', runs.map((r) => r[3]));
};

// Only the first guess of a leg counts. Trip 1: stamen, stigma, into an ovule, ovary to fruit and ovules to seeds
D['s5-flowers'] = async function (page) {
  await tap(page, '[data-choice="0"]');
  await tap(page, '[data-role="next"]');
  await tap(page, '[data-choice="1"]');
  await tap(page, '[data-role="next"]');
  await tap(page, '[data-choice="2"]');
  await tap(page, '[data-role="next"]');
  await tap(page, '[data-choice="0"]');
  await waitAll(page, 's5-flowers', ['bee', 'stigma', 'fertilised', 'fruit']);
};

// Only the first guess of a case counts. Tube: button fits, wood block does not. Home: lamp off and puddle are fall risks, flat mat is fine
D['s5-life-stages'] = async function (page) {
  await tap(page, '[data-tab="tube"]');
  await tap(page, '[data-item="button"]');
  await tap(page, '[data-guess="0"]');
  await tap(page, '[data-item="block"]');
  await tap(page, '[data-guess="1"]');
  await tap(page, '[data-tab="home"]');
  await tap(page, '[data-spot="1"]');
  await tap(page, '[data-guess="0"]');
  await tap(page, '[data-spot="3"]');
  await tap(page, '[data-guess="0"]');
  await tap(page, '[data-spot="5"]');
  await tap(page, '[data-guess="1"]');
  await waitAll(page, 's5-life-stages', ['test-small', 'test-large', 'fix-home']);
};

// Bulb stays off with the switch open, lights with the nail, four things sorted, then a wrong guess in Predict
D['s5-circuit'] = async function (page) {
  await tap(page, '[data-action="test"]');
  await tap(page, '[data-action="toggle-switch"]');
  for (const [id, kind] of [['nail', 'conductor'], ['spoon', 'conductor'], ['ruler', 'insulator'], ['band', 'insulator']]) {
    for (const sel of ['[data-pick="' + id + '"]', '[data-action="test"]', '[data-sort="' + kind + '"]']) await tap(page, sel);
  }
  await waitTask(page, 'sort-items');
  for (const sel of ['[data-tab="predict"]', '[data-guess="lit"]', '[data-action="predict-test"]']) await tap(page, sel);
  await waitAll(page, 's5-circuit', ['light-bulb', 'sort-items', 'predict-switch']);
};

// Two hours with warm and fridge boxes, one wrong order, the right order, then a wrong guess in Predict
D['s5-bacteria'] = async function (page) {
  for (const r of ['add-hour', 'add-hour']) await tap(page, '[data-role="' + r + '"]');
  await waitTask(page, 'compare-places');
  for (const r of ['tab-order', 'order-A', 'order-B', 'order-C', 'check-order', 'clear-order', 'order-C', 'order-A', 'order-B', 'check-order']) await tap(page, '[data-role="' + r + '"]');
  await waitTask(page, 'order-boxes');
  for (const r of ['tab-predict', 'pred-stop', 'pred-run']) await tap(page, '[data-role="' + r + '"]');
  await waitAll(page, 's5-bacteria', ['compare-places', 'order-boxes', 'predict-warmup']);
};

// Sort all eight cases with one mistake, then a wrong guess in Predict
D['s5-new-substance'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['clue-btn', 'pick-new', 'pick-same']);
  const kinds = ['same', 'new', 'same', 'same', 'new', 'new', 'same', 'new'];
  for (let i = 1; i < kinds.length; i++) await go(['case-' + i, 'pick-' + kinds[i]]);
  await waitTask(page, 't-sort-all');
  await go(['tab-predict', 'nail-A', 'day-20']);
  await waitAll(page, 's5-new-substance', ['t-sort-4', 't-sort-all', 't-rust-predict']);
};

// A wrong guess first, then the two lamp puzzles in the village
D['s5-clean-energy'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['pred-0', 'tab-sim', 'time-night', 'wind-moderate', 'wind-strong']);
  await waitTask(page, 't-night-wind');
  await go(['time-noon']);
  await waitAll(page, 's5-clean-energy', ['t-predict', 't-night-wind', 't-all-lamps']);
};

// One wrong basket, the clue, the four tricky animals, then a wrong guess about the two eggs
D['s5-animal-young'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['pick-egg', 'clue-btn', 'pick-live', 'animal-turtle', 'pick-egg', 'animal-penguin', 'pick-egg', 'animal-bat', 'pick-live']);
  await waitTask(page, 't-tricky-4');
  await go(['tab-predict', 'pred-both', 'pred-reveal', 'day-7', 'day-21']);
  await waitAll(page, 's5-animal-young', ['t-sort-4', 't-tricky-4', 't-predict']);
};

// A leaf that does not grow, a plant with no tuber, two seeds, two other parts, then a wrong guess about the dishes
D['s5-new-plants'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['part-la', 'grow-btn', 'part-cu', 'grow-btn', 'part-hat', 'grow-btn', 'plant-ngo', 'part-hat', 'grow-btn']);
  await waitTask(page, 't-seed');
  await go(['plant-khoai-tay', 'part-cu', 'grow-btn', 'plant-la-bong', 'part-la', 'grow-btn']);
  await waitTask(page, 't-other');
  await go(['tab-predict', 'pred-flood', 'day-next', 'day-next', 'day-next', 'day-next']);
  await waitAll(page, 's5-new-plants', ['t-seed', 't-other', 't-predict']);
};

// Two different valleys in the rain; the litter first, which leaves the mud, then the forest; then a wrong guess
D['s5-environment'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['run-rain', 'exp-factory-bad', 'run-rain']);
  await waitTask(page, 't-rain');
  await go(['tab-detective', 'det-litter-good', 'det-rain', 'det-litter-bad', 'det-forest-good', 'det-rain']);
  await waitTask(page, 't-detective');
  await go(['tab-predict', 'pred-stay', 'pred-reveal']);
  await waitAll(page, 's5-environment', ['t-rain', 't-detective', 't-predict']);
};

// The closed room is refused, then one change at a time; one card in the wrong group; then a wrong guess
D['s5-fuels'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  await go(['win-closed', 'boil-btn', 'win-open', 'boil-btn', 'lid-on', 'boil-btn', 'flame-fit', 'boil-btn']);
  await waitTask(page, 't-save');
  await go(['sort', 'xang-liquid', 'cui-solid', 'khi-ga-liquid', 'than-da-solid', 'biogas-gas', 'dau-hoa-liquid', 'check', 'khi-ga-gas', 'check'].map((r) => (r === 'sort' ? 'tab-sort' : r === 'check' ? 'check-sort' : 'sort-' + r)));
  await waitTask(page, 't-sort');
  await go(['tab-predict', 'pred-b', 'pred-reveal']);
  await waitAll(page, 's5-fuels', ['t-save', 't-sort', 't-predict']);
};

// Two cards swapped first, then right; a cycle that starts in the middle; one card in the wrong group; then a wrong guess
D['s5-life-cycles'] = async function (page) {
  const go = async (list) => { for (const r of list) await tap(page, '[data-role="' + r + '"]'); };
  const put = async (list) => { for (let i = 0; i < 4; i++) await go(['card-' + list[i], 'slot-' + i]); };
  await put(['egg', 'chrysalis', 'caterpillar', 'butterfly']);
  await go(['check-wheel', 'clear-wheel']);
  await put(['egg', 'caterpillar', 'chrysalis', 'butterfly']);
  await go(['check-wheel', 'species-bean']);
  await put(['seedling', 'flower-pod', 'seed', 'sprout']);
  await go(['check-wheel']);
  await waitTask(page, 't-cycles');
  await go(['tab-young', 'young-tadpole-diff', 'young-chick-same', 'young-caterpillar-diff', 'young-nymph-diff', 'young-wriggler-diff', 'check-young', 'young-nymph-same', 'check-young']);
  await waitTask(page, 't-young');
  await go(['tab-predict', 'pred-stay', 'pred-reveal']);
  await waitAll(page, 's5-life-cycles', ['t-cycles', 't-young', 't-predict']);
};

module.exports = D;

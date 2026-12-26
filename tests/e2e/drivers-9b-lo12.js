/* Explore drivers for grade 9 upgrade batch 12: m9-parabola, m9-vieta, m9-sample-space, m9-regular-polygons.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* Explore-step driver for m9-parabola: real clicks only; one wrong first guess, then three right ones in each part. */
const EX = '.step-body[data-step="explore"] ';
module.exports = {
  'm9-parabola': async function (page) {
    const pick = (role, v) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + v + '"]').first().click();
    const guess = async (c, place) => { await pick('case', c); await pick('pick', place); };
    await pick('mode', 'sign');
    for (const [c, p] of [[0, 1], [1, 0], [2, 3], [3, 1]]) await guess(c, p);   // the first question is missed
    await pick('mode', 'width');
    for (const [c, p] of [[0, 0], [1, 3], [2, 0], [3, 2]]) await guess(c, p);
    await pick('mode', 'point');
    for (const [c, p] of [[0, 0], [1, 1], [2, 2], [3, 0]]) await guess(c, p);
    const ids = ['flip-sign', 'compare-width', 'check-symmetry'];
    for (let i = 0; i < 80; i++) {
      const on = await Promise.all(ids.map((t) => page.locator('[data-task="' + t + '"]').isChecked()));
      if (on.every(Boolean)) return;
      await page.waitForTimeout(100);
    }
    throw new Error('m9-parabola: auto tasks never ticked');
  }
};
});

add(function (module) {
/* Explore-step driver for m9-vieta: real clicks only; one wrong first guess in each part, then enough right ones. */
const EX = '.step-body[data-step="explore"] ';
module.exports = {
  'm9-vieta': async function (page) {
    const pick = (role, v) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + v + '"]').first().click();
    const part = async (mode, list) => { await pick('mode', mode); for (const [c, p] of list) { await pick('case', c); await pick('pick', p); } };
    await part('pair', [[0, 0], [1, 0], [2, 3], [3, 1]]);
    await part('equal', [[0, 0], [1, 3], [2, 0], [3, 2]]);
    await part('exist', [[0, 0], [1, 0], [2, 0], [3, 1], [5, 2]]);
    const ids = ['find-no-solution', 'find-double', 'find-pair'];
    for (let i = 0; i < 80; i++) {
      const on = await Promise.all(ids.map((t) => page.locator('[data-task="' + t + '"]').isChecked()));
      if (on.every(Boolean)) return;
      await page.waitForTimeout(100);
    }
    throw new Error('m9-vieta: auto tasks never ticked');
  }
};
});

add(function (module) {
/* m9-sample-space: real clicks only; ends when both auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'm9-sample-space': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    for (const [game, guesses] of [[0, [[0, 0], [1, 2], [3, 1], [5, 0]]], [1, [[0, 1], [1, 0], [3, 2], [5, 1]]]]) {
      await seg('mode', game);
      for (const [i, k] of guesses) { await seg('case', i); await seg('pick', k); }
    }
    for (const id of ['pick-sum7', 'pick-other']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* m9-regular-polygons: like a child, choose a picture and guess. Four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
const D = {};
D['m9-regular-polygons'] = async function (page) {
  const seg = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').click();
  for (const [game, picks] of [[0, [0, 2, 2, 1]], [1, [1, 0, 0, 2]]]) {
    await seg('mode', game);
    for (let c = 0; c < picks.length; c++) { await seg('case', c); await seg('pick', picks[c]); }
  }
  for (const id of ['hit-144', 'flip-dir']) {
    const box = page.locator('[data-task="' + id + '"]');
    for (let t = 0; t < 80 && !(await box.isChecked()); t++) await page.waitForTimeout(100);
    if (!(await box.isChecked())) throw new Error('m9-regular-polygons: task not ticked: ' + id);
  }
};
module.exports = D;
});

module.exports = D;

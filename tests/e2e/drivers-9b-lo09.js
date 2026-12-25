/* Explore drivers for grade 9 upgrade batch 09: m9-linear-systems, m9-square-roots, m9-radical-simplify, m9-quadratic.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* m9-linear-systems: real clicks only; one wrong guess in the first game, then three right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'm9-linear-systems': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 0], [1, 0], [2, 3], [3, 1]], [[0, 1], [1, 3], [2, 0]], [[0, 3], [1, 1], [2, 2]], [[0, 0], [1, 2], [2, 1]]];   // [system, guess]
    for (let g = 0; g < 4; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['cross', 'parallel', 'same', 'steps']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* m9-square-roots: real clicks only; one wrong guess in the first game, then three right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'm9-square-roots': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 0], [1, 0], [2, 3], [3, 1]], [[0, 1], [1, 3], [3, 2]], [[0, 3], [1, 0], [3, 1]], [[0, 1], [1, 3], [2, 2]]];   // [question, guess]
    for (let g = 0; g < 4; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['perfect', 'two', 'abs-neg', 'formula']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* Explore driver for m9-radical-simplify: real clicks only; ends when the four auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'm9-radical-simplify': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    const games = { out: [2, 2, 1, 1], in: [1, 0, 0, 2], rat: [1, 1, 0, 0], mult: [2, 0, 0, 1] };
    for (const kind of Object.keys(games)) {
      await seg('mode', kind);
      for (const [i, k] of games[kind].entries()) { await seg(kind + '-case', i); await seg(kind + '-pick', k); }
    }
    for (const id of ['out-step', 'out-second', 'rat-simple', 'rat-conj']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* Explore-step driver for m9-quadratic: real clicks only; one wrong first guess, then four right equations in each part. */
const EX = '.step-body[data-step="explore"] ';
module.exports = {
  'm9-quadratic': async function (page) {
    const pick = (role, v) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + v + '"]').first().click();
    const guess = async (eq, place) => { await pick('case', eq); await pick('pick', place); };
    await pick('mode', 'count');
    for (const [c, p] of [[0, 1], [1, 2], [2, 2], [3, 1], [5, 0]]) await guess(c, p);   // the first equation is missed
    await pick('mode', 'find');
    for (const [c, p] of [[0, 2], [1, 0], [2, 0], [3, 2], [4, 2]]) await guess(c, p);
    const ids = ['tangent', 'cross'];
    for (let i = 0; i < 80; i++) {
      const on = await Promise.all(ids.map((t) => page.locator('[data-task="' + t + '"]').isChecked()));
      if (on.every(Boolean)) return;
      await page.waitForTimeout(100);
    }
    throw new Error('m9-quadratic: auto tasks never ticked');
  }
};
});

module.exports = D;

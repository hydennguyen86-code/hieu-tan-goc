/* Explore drivers for grade 9 upgrade batch 08: p9-pendulum-clock, p9-power-bank, p9-rooftop-solar, p9-electric-power.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* p9-pendulum-clock: real clicks only; one wrong guess in the first game, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p9-pendulum-clock': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 0], [1, 1], [2, 1], [3, 0], [4, 0]], [[0, 1], [1, 0], [2, 0], [3, 2]]];   // [question, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['predict-angle', 'tune-length']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* Explore driver for p9-power-bank: real clicks only; ends when both auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p9-power-bank': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    const games = [[[0, 0], [1, 2], [2, 2], [3, 1]], [[0, 2], [1, 0], [2, 0], [3, 1]]];
    for (let g = 0; g < 2; g++) {
      await seg('mode', g);
      for (const [i, k] of games[g]) { await seg('case', i); await seg('pick', k); }
      await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, ['predict-label', 'predict-max-mah'][g], { timeout: 8000 });
    }
  }
};
});

add(function (module) {
/* Explore driver for p9-rooftop-solar: real clicks only; ends when both auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p9-rooftop-solar': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    const games = [[[0, 0], [1, 2], [2, 2], [3, 1]], [[0, 2], [1, 0], [2, 0], [3, 1]]];
    for (let g = 0; g < 2; g++) {
      await seg('mode', g);
      for (const [i, k] of games[g]) { await seg('case', i); await seg('pick', k); }
      await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, ['size-lam-dong', 'size-hcm'][g], { timeout: 8000 });
    }
  }
};
});

add(function (module) {
/* p9-electric-power: real clicks only; one wrong guess in the first game, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p9-electric-power': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 1], [1, 0], [2, 0], [3, 2]]];   // [question, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['p9ep-t1', 'p9ep-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

module.exports = D;

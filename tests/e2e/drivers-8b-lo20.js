/* Explore drivers for new grade 8 lessons, batch 20: p8-air-pressure, b8-food-safety, b8-hearing, b8-addiction.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* p8-air-pressure: real clicks only; one wrong guess in the first game, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p8-air-pressure': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 2], [1, 1], [2, 1], [3, 0]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case' + g, c); await tap('pick' + g, p); }
    }
    for (const id of ['p8ap-t1', 'p8ap-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b8-food-safety: real clicks only; one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b8-food-safety': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[5, 1], [0, 0], [1, 2], [2, 2], [3, 1]], [[5, 0], [0, 1], [1, 0], [2, 0], [3, 2]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b8fs-t1', 'b8fs-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b8-hearing: real clicks only; one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b8-hearing': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[5, 1], [0, 0], [1, 2], [2, 2], [3, 1]], [[5, 0], [0, 2], [1, 0], [2, 0], [3, 1]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b8hr-t1', 'b8hr-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b8-addiction: real clicks only; one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b8-addiction': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[1, 0], [0, 0], [2, 2], [3, 1], [4, 1]], [[5, 0], [0, 1], [1, 0], [2, 0], [3, 2]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b8ad-t1', 'b8ad-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

module.exports = D;

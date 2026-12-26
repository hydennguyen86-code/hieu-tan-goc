/* Explore drivers for upgraded grade 8 lessons, batch 43: b8-liver, b8-night-light, p8-siphon.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* b8-liver: real clicks only; one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b8-liver': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[5, 1], [0, 0], [1, 2], [2, 2], [3, 1]], [[5, 0], [0, 1], [1, 0], [2, 0], [3, 2]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b8lv-t1', 'b8lv-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b8-night-light: real clicks only; one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b8-night-light': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[5, 0], [0, 1], [1, 1], [2, 0], [3, 0]], [[5, 1], [0, 2], [1, 0], [2, 0], [3, 1]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b8nl-t1', 'b8nl-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* p8-siphon: real clicks only; one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p8-siphon': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[5, 1], [0, 0], [1, 2], [2, 2], [3, 1]], [[5, 0], [0, 1], [1, 0], [2, 0], [3, 2]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['p8si-t1', 'p8si-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

module.exports = D;

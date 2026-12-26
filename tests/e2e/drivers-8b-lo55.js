/* Explore drivers for upgraded grade 8 lessons, batch 55: p8-water-wheel, c8-balloon-lift.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = { 'p8-water-wheel': async function (page) {
  const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
  const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 0], [1, 0], [2, 0], [3, 1], [4, 1]]];   // one wrong first guess, then four right, in each game
  for (let g = 0; g < 2; g++) { await tap('mode', g); for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); } }
  for (const id of ['p8ww-t1', 'p8ww-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
} };
});

add(function (module) {
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = { 'c8-balloon-lift': async function (page) {
  const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
  const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 0], [1, 0], [2, 0], [3, 1], [4, 1]]];   // one wrong first guess, then four right, in each game
  for (let g = 0; g < 2; g++) { await tap('mode', g); for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); } }
  for (const id of ['c8bl-t1', 'c8bl-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
} };
});

module.exports = D;

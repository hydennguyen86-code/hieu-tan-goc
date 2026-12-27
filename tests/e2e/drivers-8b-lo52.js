/* Explore drivers for upgraded grade 8 lessons, batch 52: p8-dike, b8-rice-shrimp.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = { 'p8-dike': async function (page) {
  const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
  const play = [[[0, 2], [1, 0], [2, 0], [3, 2], [4, 2]], [[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]]];   // one wrong first guess, then four right, in each game
  for (let g = 0; g < 2; g++) { await tap('mode', g); for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); } }
  for (const id of ['p8dk-t1', 'p8dk-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
} };
});

add(function (module) {
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = { 'b8-rice-shrimp': async function (page) {
  const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
  const play = [[[0, 0], [1, 0], [2, 0], [3, 1], [4, 1]], [[0, 1], [1, 1], [2, 1], [3, 2], [4, 2]]];   // one wrong first guess, then four right, in each game
  for (let g = 0; g < 2; g++) { await tap('mode', g); for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); } }
  for (const id of ['b8rs-t1', 'b8rs-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
} };
});

module.exports = D;

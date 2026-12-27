/* Explore driver for c11-essential-oil: real clicks only. */
'use strict';
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = { 'c11-essential-oil': async function (page) {
  const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
  const play = [[[0, 0], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 2], [1, 0], [2, 0], [3, 1], [4, 1]]];   // one wrong first guess, then four right, in each game
  for (let g = 0; g < 2; g++) { await tap('mode', g); for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); } }
  for (const id of ['c11eo-t1', 'c11eo-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
} };

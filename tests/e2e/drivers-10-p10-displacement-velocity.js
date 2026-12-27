/* Explore driver for p10-displacement-velocity: real clicks only. */
'use strict';
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = { 'p10-displacement-velocity': async function (page) {
  const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
  const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 0], [1, 0], [2, 0], [3, 1], [4, 1]]];   // one wrong first guess, then four right, in each game
  for (let g = 0; g < 2; g++) { await tap('mode', g); for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); } }
  for (const id of ['p10dv-t1', 'p10dv-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
} };

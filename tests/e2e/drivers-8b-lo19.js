/* Explore drivers for new grade 8 lessons, batch 19: p8-circuit-protection.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* p8-circuit-protection: real clicks only; one wrong guess in the first game, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p8-circuit-protection': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 1], [1, 0], [2, 0], [3, 2]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case' + g, c); await tap('pick' + g, p); }
    }
    for (const id of ['p8cp-t1', 'p8cp-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

module.exports = D;

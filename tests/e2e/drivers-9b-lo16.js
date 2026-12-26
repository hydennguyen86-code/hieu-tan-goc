/* Explore drivers for grade 9 upgrade batch 16: b9-mendel, b9-dihybrid.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* Driver for b9-mendel: real clicks, one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
const RIGHT = [[2, 1, 1, 0, 2, 2], [1, 0, 0, 2, 2, 1]];
module.exports = {
  'b9-mendel': async function (page) {
    const press = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').click();
    for (const g of [0, 1]) {
      await press('mode', g);
      await press('case', 5); await press('pick', (RIGHT[g][5] + 1) % 3);   // wrong: this question waits
      for (let i = 0; i < 4; i++) { await press('case', i); await press('pick', RIGHT[g][i]); }
    }
    for (const id of ['first', 'second']) await page.waitForFunction((t) => document.querySelector('[data-task="' + t + '"]').checked, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b9-dihybrid: real clicks only; one wrong guess in the first game, four right first guesses in games 1 and 2, then the table to colour. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b9-dihybrid': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 1], [1, 0], [2, 0], [3, 2]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    await tap('mode', 2);
    for (const [k, cells] of [['YW', [5, 7, 13]], ['GR', [10, 11, 14]]]) { await tap('brush', k); for (const n of cells) await tap('grid', n); await tap('check', 'check'); }
    await page.locator('[data-task="b9dh-t3"]').check();
    for (const id of ['b9dh-t1', 'b9dh-t2', 'b9dh-t3']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

module.exports = D;

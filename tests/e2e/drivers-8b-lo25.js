/* Explore drivers for new grade 8 lessons, batch 25: b8-gut-care, b8-brain-care, c8-soil-ph.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* b8-gut-care: real clicks only; one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b8-gut-care': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[5, 0], [0, 1], [1, 0], [2, 0], [3, 2]], [[5, 0], [0, 2], [1, 0], [2, 0], [3, 1]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b8gc-t1', 'b8gc-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b8-brain-care: real clicks only; one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b8-brain-care': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[5, 1], [0, 0], [1, 2], [2, 2], [3, 1]], [[5, 0], [0, 2], [1, 0], [2, 0], [3, 1]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b8br-t1', 'b8br-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* c8-soil-ph: real clicks only; right first guesses in both games until all four tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-soil-ph': async function (page) {
    const play = { test: [1, 1, 0, 0], mix: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of ['test', 'mix']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['test-four', 'test-all', 'mix-four', 'mix-all']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-soil-ph: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

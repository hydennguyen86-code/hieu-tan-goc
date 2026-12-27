/* Explore drivers for upgraded grade 8 lessons, batch 40: p8-pressure, b8-asthma, b8-toxin-chain.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* p8-pressure: real clicks only; one wrong guess first in each game (it must not count), then right guesses until all five tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'p8-pressure': async function (page) {
    const ok = { face: [0, 1, 1, 2], force: [1, 1, 2, 2], stack: [0, 0, 2, 2], same: [1, 1, 0, 0], life: [2, 1, 1, 0] };   // right place in each case
    for (const g of Object.keys(ok)) {
      await tap(page, 'mode', g);
      const play = async (i, p) => { await tap(page, g + '-case', i); await tap(page, g + '-pick', p); };
      await play(0, (ok[g][0] + 1) % 3);   // wrong: this case waits until a new one is right
      for (const i of [1, 2, 3, 0]) await play(i, ok[g][i]);
    }
    for (const id of ['faces', 'explain', 'stack', 'same-p', 'deepest']) {
      let done = false;
      for (let k = 0; k < 80 && !done; k++) { done = await page.locator('[data-task="' + id + '"]').isChecked(); if (!done) await page.waitForTimeout(100); }
      if (!done) throw new Error('p8-pressure: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b8-asthma: real clicks only; one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b8-asthma': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[5, 1], [0, 0], [1, 2], [2, 2], [3, 1]], [[5, 0], [0, 1], [1, 0], [2, 0], [3, 2]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b8as-t1', 'b8as-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b8-toxin-chain: real clicks only; one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b8-toxin-chain': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[5, 1], [0, 0], [1, 2], [2, 2], [3, 1]], [[5, 0], [0, 1], [1, 0], [2, 0], [3, 2]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b8tc-t1', 'b8tc-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

module.exports = D;

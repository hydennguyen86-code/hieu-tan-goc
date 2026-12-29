/* Explore drivers for new grade 8 lessons, batch 18: b8-blood-groups, b8-immunity, b8-first-aid, c8-making-solutions.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* b8-blood-groups: real clicks only; one wrong guess in the first game, then enough right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b8-blood-groups': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 0], [1, 0], [2, 3], [3, 1]], [[0, 0], [1, 2], [2, 2], [3, 1]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b8bg-t1', 'b8bg-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b8-immunity: real clicks only; one wrong first guess in each game, then four right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b8-immunity': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 0], [1, 0], [2, 0], [3, 2], [4, 2]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b8im-t1', 'b8im-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b8-first-aid: real clicks only; right first guesses in both games until all four tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-first-aid': async function (page) {
    const play = { first: [0, 2, 2, 1], signs: [1, 0, 0, 2] };   // right places of the first four cases
    for (const g of ['first', 'signs']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['first-four', 'first-kinds', 'signs-four', 'signs-kinds']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-first-aid: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c8-making-solutions: real clicks only; one wrong guess first in the first game, then right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'c8-making-solutions': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 1], [1, 0], [2, 0], [3, 2]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case-' + g, c); await tap('pick-' + g, p); }
    }
    for (const id of ['c8mk-t1', 'c8mk-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

module.exports = D;

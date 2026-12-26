/* Explore drivers for new grade 9 lessons, batch 17: p9-series-parallel, m9-system-problems, b9-gene-tech, b9-life-history.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* p9-series-parallel: real clicks only; one wrong guess in the first game, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p9-series-parallel': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 1], [1, 0], [2, 0], [3, 2]]];   // [question, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['p9sp-t1', 'p9sp-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* m9-system-problems: real clicks only; right first tries in both games until both tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'm9-system-problems': async function (page) {
    const row = [1, 0, 0, 2], pair = [[2, 0], [1, 2], [0, 2]];   // right places of the first stories
    await tap(page, 'mode', 'row');
    for (let i = 0; i < row.length; i++) { await tap(page, 'row-case', i); await tap(page, 'row-pick', row[i]); }
    await tap(page, 'mode', 'pair');
    for (let i = 0; i < pair.length; i++) {
      await tap(page, 'pair-case', i); await tap(page, 'pair-pick1', pair[i][0]); await tap(page, 'pair-pick2', pair[i][1]); await tap(page, 'pair-go', 'go');
    }
    for (const id of ['row', 'pair']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('m9-system-problems: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b9-gene-tech: real clicks only; one wrong guess in the first game, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b9-gene-tech': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 1], [1, 0], [2, 0], [3, 2]]];   // [case, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b9gt-t1', 'b9gt-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b9-life-history: real clicks only; one wrong guess in the first game, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b9-life-history': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 1], [1, 0], [3, 2], [4, 2]]];   // [question, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b9lh-t1', 'b9lh-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

module.exports = D;

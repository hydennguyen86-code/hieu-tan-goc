/* Explore drivers for grade 9 upgrade batch 07: b9-dna-gene, b9-translation-mutation, b9-chromosomes-division, b9-genetics-intro.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* b9-dna-gene: real clicks only; two pieces built right the first time in each game. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b9-dna-gene': async function (page) {
    const play = { dna: ['GTACT', 'AAGTC'], rna: ['AUGCU', 'CAAUG'] };   // partner strands of pieces 1 and 2
    for (const g of ['dna', 'rna']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 2; i++) {
        await tap(page, 'case', i);
        for (const c of play[g][i]) await tap(page, 'letter', c);
        await page.locator(EX + '[data-role="check"]').first().click();
      }
    }
    for (const id of ['b9dg-t1', 'b9dg-t2']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b9-dna-gene: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b9-translation-mutation: real clicks only; one wrong guess in the first game, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b9-translation-mutation': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 0], [1, 1], [2, 0], [3, 0], [4, 2]], [[0, 2], [1, 0], [2, 0], [3, 1]]];   // [piece, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b9tm-t1', 'b9tm-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b9-chromosomes-division: real clicks only; one wrong first guess, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b9-chromosomes-division': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const right = [[1, 1, 0, 0, 2, 2], [1, 0, 0, 2, 2, 1]];
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      await tap('case', 5); await tap('pick', 0);
      for (let c = 0; c < 4; c++) { await tap('case', c); await tap('pick', right[g][c]); }
    }
    for (const id of ['b9cd-t1', 'b9cd-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* Driver for b9-genetics-intro: real clicks, one wrong first check in each game, then four right first checks. */
const W = '.step-body[data-step="explore"] [data-widget] ';
const AT = { read: [[0, 1], [2, 1], [0, 1], [0, 0], [1, 0], [2, 0]], cross: [[1, 2], [1, 0], [0, 1], [1, 1], [0, 2], [0, 0]] };
module.exports = {
  'b9-genetics-intro': async function (page) {
    const press = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').click();
    const go = async (i, a, b) => { await press('case', i); await press('first', a); await press('second', b); await page.locator(W + '[data-role="check"]').click(); };
    for (const g of ['read', 'cross']) {
      await press('mode', g);
      await go(5, 1 - Math.min(1, AT[g][5][0]), AT[g][5][1]);   // wrong: this case waits
      for (let i = 0; i < 4; i++) await go(i, AT[g][i][0], AT[g][i][1]);
    }
    for (const id of ['b9gi-t1', 'b9gi-t2']) await page.waitForFunction((t) => document.querySelector('[data-task="' + t + '"]').checked, id, { timeout: 8000 });
  }
};
});

module.exports = D;

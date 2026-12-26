/* Explore drivers for upgraded grade 8 lessons, batch 31: c8-salts, c8-oxides, p8-charges.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* c8-salts: real clicks only; four right first guesses in each of the three games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-salts': async function (page) {
    const play = { build: [0, 2, 2, 1], dissolve: [1, 0, 0, 2], mix: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['t-agcl', 't-baso4', 't-naco3']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-salts: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c8-oxides: real clicks only; four right first guesses in each of the three games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-oxides': async function (page) {
    const play = { acid: [0, 2, 2, 1], base: [1, 0, 0, 2], tubes: [2, 0, 3, 1] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['t-base', 't-acid', 't-special']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-oxides: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* p8-charges: real clicks only; one wrong guess first in each game (it must not count), then right guesses until all four tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'p8-charges': async function (page) {
    const ok = [[1, 0, 0, 2, 2, 1], [0, 1, 1, 2, 2, 0]];   // right place in each question
    const play = async (i, p) => { await tap(page, 'case', i); await tap(page, 'pick', p); };
    for (const g of [0, 1]) {
      await tap(page, 'game', g);
      await play(0, 2);   // wrong: this question waits until a new one is right
      for (const i of [1, 2, 3, 4, 5, 0]) await play(i, ok[g][i]);
    }
    for (const id of ['t-plastic', 't-glass', 't-repel', 't-attract']) {
      let done = false;
      for (let k = 0; k < 80 && !done; k++) { done = await page.locator('[data-task="' + id + '"]').isChecked(); if (!done) await page.waitForTimeout(100); }
      if (!done) throw new Error('p8-charges: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

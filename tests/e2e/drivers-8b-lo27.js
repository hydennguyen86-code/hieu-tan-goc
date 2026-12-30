/* Explore drivers for new grade 8 lessons, batch 27: c8-fire, c8-acid-rain.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* c8-fire: real clicks only; right first guesses in both games until all four tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-fire': async function (page) {
    const play = { cut: [1, 1, 0, 0], act: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of ['cut', 'act']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['cut-four', 'cut-all', 'act-four', 'act-all']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-fire: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c8-acid-rain: real clicks only; right first guesses in both games until all four tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-acid-rain': async function (page) {
    const play = { gas: [1, 1, 0, 0], land: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of ['gas', 'land']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['gas-four', 'gas-all', 'land-four', 'land-all']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-acid-rain: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

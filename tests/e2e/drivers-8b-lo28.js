/* Explore drivers for new grade 8 lessons, batch 28: c8-wastewater.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* c8-wastewater: real clicks only; right first guesses in both games until all four tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-wastewater': async function (page) {
    const play = { filter: [1, 1, 0, 0], tank: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of ['filter', 'tank']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['filter-four', 'filter-all', 'tank-four', 'tank-all']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-wastewater: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

/* Explore drivers for upgraded grade 8 lessons, batch 36: b8-body-overview, b8-ecological-factors, b8-biosphere.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* b8-body-overview: real clicks only; four right first guesses in each of the three games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-body-overview': async function (page) {
    const play = { where: [0, 2, 2, 1], part: [1, 0, 0, 2], help: [0, 1, 1, 2] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['thoracic', 'abdominal', 'four']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-body-overview: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b8-ecological-factors: real clicks only; four right first guesses in each of the three games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-ecological-factors': async function (page) {
    const play = { curve: [1, 0, 0, 2], cause: [2, 0, 0, 1], change: [0, 1, 1, 2] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['optimal', 'stress', 'lethal']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-ecological-factors: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b8-biosphere: real clicks only; four right first guesses in each of the three games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-biosphere': async function (page) {
    const play = { card: [0, 2, 2, 1], life: [1, 0, 0, 2], sea: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['rainforest', 'extreme', 'marine']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-biosphere: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

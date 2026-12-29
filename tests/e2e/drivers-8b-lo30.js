/* Explore drivers for upgraded grade 8 lessons, batch 30: c8-stoichiometry, c8-conservation, c8-solutions, p8-heat-transfer.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* c8-stoichiometry: real clicks only; right first guesses in the three games until all three tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-stoichiometry': async function (page) {
    const play = { ratio: [0, 2, 2, 1], mix: [1, 0, 0, 2], weigh: [1, 1, 0, 0] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['t-zn', 't-fe', 't-yield']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-stoichiometry: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c8-conservation: real clicks only; right first guesses in the three games, then the free workbench. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-conservation': async function (page) {
    const play = { pans: [1, 0, 0, 2], notes: [0, 2, 2, 1], gaps: [2, 1, 1, 0] };   // right places of the first four cases
    for (const g of ['pans', 'notes', 'gaps']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['t-h2o', 't-al2o3', 't-fe3o4']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-conservation: auto task "' + id + '" never ticked');
    }
    await tap(page, 'mode', 'bench');
    for (const f of ['H₂', 'H₂O']) await page.locator(EX + 'button[data-term="' + f + '"][data-op="plus"]').click();
  }
};
});

add(function (module) {
/* c8-solutions: real clicks only; four right first guesses in each of the three games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-solutions': async function (page) {
    const play = { percent: [0, 2, 2, 1], saturated: [1, 0, 0, 2], molar: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['t-percent', 't-saturated', 't-molar']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-solutions: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* p8-heat-transfer: real clicks only; one wrong guess first (it must not count), then right guesses until all three tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'p8-heat-transfer': async function (page) {
    const ok = [1, 0, 0, 2, 2, 1];   // right place in each scene
    const play = async (i, p) => { await tap(page, 'case', i); await tap(page, 'pick', p); };
    await play(0, 0);   // wrong: this scene waits until a new one is right
    for (const i of [1, 2, 3, 4, 5, 0]) await play(i, ok[i]);
    for (const id of ['t-conduction', 't-convection', 't-radiation']) {
      let done = false;
      for (let k = 0; k < 80 && !done; k++) { done = await page.locator('[data-task="' + id + '"]').isChecked(); if (!done) await page.waitForTimeout(100); }
      if (!done) throw new Error('p8-heat-transfer: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

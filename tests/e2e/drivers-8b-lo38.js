/* Explore drivers for upgraded grade 8 lessons, batch 38: b8-nerves-senses, b8-skin-temperature, b8-reproduction, b8-digestion.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* b8-nerves-senses: real clicks only; enough right first guesses in each of the four games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-nerves-senses': async function (page) {
    const play = { road: [2, 0, 0, 1], order: [0, 2, 2, 1], eye: [1, 0, 0, 2], ear: [1, 1, 0, 0] };   // right places of the first cases
    for (const g of Object.keys(play)) {
      await tap(page, 'view', g);
      for (let i = 0; i < play[g].length; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['predict', 'signal', 'eye', 'ear']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-nerves-senses: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b8-skin-temperature: real clicks only; four right first guesses in each of the four games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-skin-temperature': async function (page) {
    const play = { vein: [0, 1, 1, 2], heat: [2, 0, 0, 1], layer: [1, 2, 2, 0], care: [1, 0, 0, 2] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['predict', 'thermo', 'layers', 'care']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-skin-temperature: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b8-reproduction: real clicks only; enough right first guesses in each of the four games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-reproduction': async function (page) {
    const play = { organs: [0, 2, 2, 1], fert: [2, 0, 3], implant: [1, 0, 0, 2], cycle: [1, 1, 0, 0] };   // right places of the first cases
    for (const g of Object.keys(play)) {
      await tap(page, 'view', g);
      for (let i = 0; i < play[g].length; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of Object.keys(play)) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-reproduction: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b8-digestion: real clicks only; four right first guesses in each of the four games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-digestion': async function (page) {
    const play = { start: [0, 2, 2, 1], dest: [1, 0, 0, 2], lack: [1, 1, 0, 0], tray: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['rice', 'meat', 'oil', 'tray']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-digestion: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

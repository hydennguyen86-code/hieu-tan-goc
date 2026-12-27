/* Explore drivers for upgraded grade 8 lessons, batch 37: b8-breathing, b8-movement, b8-excretion, b8-hormones.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* b8-breathing: real clicks only; three right first guesses in each of the five games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-breathing': async function (page) {
    const play = { inhale: [2, 0, 3], exhale: [1, 3, 0], jar: [3, 0, 2], exchange: [0, 2, 3], air: [3, 1, 0] };   // right places of the first three questions
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 3; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of Object.keys(play)) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-breathing: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b8-movement: real clicks only; right first guesses in each of the three games until all four tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-movement': async function (page) {
    const play = { parts: [0, 2, 2, 1], pull: [1, 0, 0, 2, 2], health: [2, 0, 0, 1] };   // right places of the first cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < play[g].length; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['parts', 'flex', 'extend', 'health']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-movement: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b8-excretion: real clicks only; four right first guesses in each of the four games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-excretion': async function (page) {
    const play = { sift: [0, 2, 2, 1], tube: [1, 0, 0, 2], part: [1, 1, 0, 0], urine: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['predict', 'filter', 'pathway', 'water']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-excretion: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b8-hormones: real clicks only; enough right first guesses in each of the four games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-hormones': async function (page) {
    const play = { compare: [2, 0, 3], jobs: [0, 2, 2, 1], glands: [1, 0, 0, 2], glucose: [1, 1, 0, 0] };   // right places of the first cases
    for (const g of Object.keys(play)) {
      await tap(page, 'view', g);
      for (let i = 0; i < play[g].length; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['predict', 'compare', 'glands', 'glucose']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-hormones: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

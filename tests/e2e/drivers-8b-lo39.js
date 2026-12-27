/* Explore drivers for upgraded grade 8 lessons, batch 39: b8-circulation, c8-mole, c8-reactions, b8-ecosystem.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* b8-circulation: real clicks only; four right first guesses in each of the four games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-circulation': async function (page) {
    const play = { lungs: [0, 2, 2, 1], organs: [1, 0, 0, 2], lap: [1, 1, 0, 0], guess: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of Object.keys(play)) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-circulation: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c8-mole: real clicks only; four right first guesses in each of the four games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-mole': async function (page) {
    const play = { count: [0, 2, 2, 1], mass: [1, 0, 0, 2], gas: [2, 0, 0, 1], balloon: [0, 1, 1, 2] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['one-mol', 'double', 'gas', 'balloon']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-mole: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c8-reactions: real clicks only; right first guesses in the four games, then the free bench. The buttons are made once and nothing is timed. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-reactions': async function (page) {
    const play = { sort: [0, 2, 2, 1], bubbles: [1, 0, 0, 2], water: [2, 1, 1, 0], more: [1, 2, 0, 0] };   // right places of the first four cases
    for (const g of ['sort', 'bubbles', 'water', 'more']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + g + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-reactions: auto task "' + g + '" never ticked');
    }
    await tap(page, 'mode', 'bench');
    const act = (role, f) => page.locator(EX + '[data-role="' + role + '"][data-formula="' + f + '"]').click();
    for (const f of ['H2', 'H2', 'O2']) await act('break', f);
    await act('build', 'H2O');
  }
};
});

add(function (module) {
/* b8-ecosystem: real clicks only; four right first guesses in each of the four games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-ecosystem': async function (page) {
    const play = { change: [0, 2, 2, 1], level: [1, 0, 0, 2], arrow: [1, 1, 0, 0], role: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['snake', 'pest', 'chains', 'sort']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-ecosystem: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

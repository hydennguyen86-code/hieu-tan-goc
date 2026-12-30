/* Explore drivers for upgraded grade 8 lessons, batch 34: c8-fertilizers, p8-fluid-pressure, p8-buoyancy, p8-lever.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* c8-fertilizers: real clicks only; four right first guesses in each of the three games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-fertilizers': async function (page) {
    const play = { label: [1, 0, 0, 2], setup: [0, 2, 2, 1], two: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['t-16168', 't-highk', 't-25kg']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-fertilizers: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* p8-fluid-pressure: real clicks only; one wrong guess first in each game (it must not count), then right guesses until all three tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'p8-fluid-pressure': async function (page) {
    const ok = { deep: [2, 1, 1, 0], ear: [0, 1, 1, 2], pascal: [1, 1, 0, 0] };   // right place in each case
    for (const g of Object.keys(ok)) {
      await tap(page, 'mode', g);
      const play = async (i, p) => { await tap(page, g + '-case', i); await tap(page, g + '-pick', p); };
      await play(0, (ok[g][0] + 1) % 3);   // wrong: this case waits until a new one is right
      for (const i of [1, 2, 3, 0]) await play(i, ok[g][i]);
    }
    for (const id of ['deep', 'ear', 'pascal']) {
      let done = false;
      for (let k = 0; k < 80 && !done; k++) { done = await page.locator('[data-task="' + id + '"]').isChecked(); if (!done) await page.waitForTimeout(100); }
      if (!done) throw new Error('p8-fluid-pressure: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* p8-buoyancy: real clicks only; one wrong guess first in each game (it must not count), then right guesses until all three tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'p8-buoyancy': async function (page) {
    const ok = [[0, 2, 2, 1, 1, 0], [1, 0, 0, 2, 2, 1]];   // right place in each question
    const play = async (i, p) => { await tap(page, 'case', i); await tap(page, 'pick', p); };
    for (const g of [0, 1]) {
      await tap(page, 'game', g);
      await play(0, 2);   // wrong: this question waits until a new one is right
      for (const i of [1, 2, 3, 4, 5, 0]) await play(i, ok[g][i]);
    }
    for (const id of ['float', 'sink', 'switch']) {
      let done = false;
      for (let k = 0; k < 80 && !done; k++) { done = await page.locator('[data-task="' + id + '"]').isChecked(); if (!done) await page.waitForTimeout(100); }
      if (!done) throw new Error('p8-buoyancy: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* p8-lever: real clicks only; one wrong guess first in each game (it must not count), then right guesses until all three tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'p8-lever': async function (page) {
    const ok = { turn: [0, 1, 1, 2], pair: [2, 1, 1, 0], level: [2, 2, 1, 1] };   // right place in each case
    for (const g of Object.keys(ok)) {
      await tap(page, 'mode', g);
      const play = async (i, p) => { await tap(page, g + '-case', i); await tap(page, g + '-pick', p); };
      await play(0, (ok[g][0] + 1) % 3);   // wrong: this case waits until a new one is right
      for (const i of [1, 2, 3, 0]) await play(i, ok[g][i]);
    }
    for (const id of ['zero', 'far', 'balance']) {
      let done = false;
      for (let k = 0; k < 80 && !done; k++) { done = await page.locator('[data-task="' + id + '"]').isChecked(); if (!done) await page.waitForTimeout(100); }
      if (!done) throw new Error('p8-lever: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

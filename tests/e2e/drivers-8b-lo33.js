/* Explore drivers for upgraded grade 8 lessons, batch 33: p8-meters, p8-thermal-energy, p8-thermal-expansion.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* p8-meters: real clicks only; one wrong guess first in each game (it must not count), then right guesses until all four tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'p8-meters': async function (page) {
    const ok = [[0, 1, 1, 2, 2, 0], [1, 0, 0, 2, 2, 1]];   // right place in each question
    const play = async (i, p) => { await tap(page, 'case', i); await tap(page, 'pick', p); };
    for (const g of [0, 1]) {
      await tap(page, 'game', g);
      await play(0, 2);   // wrong: this question waits until a new one is right
      for (const i of [1, 2, 3, 4, 5, 0]) await play(i, ok[g][i]);
    }
    for (const id of ['t-ammeter-series', 't-voltmeter-parallel', 't-voltage-6', 't-wrong-place']) {
      let done = false;
      for (let k = 0; k < 80 && !done; k++) { done = await page.locator('[data-task="' + id + '"]').isChecked(); if (!done) await page.waitForTimeout(100); }
      if (!done) throw new Error('p8-meters: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* p8-thermal-energy: real clicks only; one wrong guess first (it must not count), then right guesses in the three games. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'p8-thermal-energy': async function (page) {
    const games = { coil: [0, 1, 1, 2], speed: [2, 2, 1, 1], total: [2, 2, 0, 0] }, task = { coil: 't-heat', speed: 't-hot', total: 't-mass' };   // right places
    for (const k of Object.keys(games)) {
      const play = async (i, p) => { await tap(page, k + '-case', i); await tap(page, k + '-pick', p); };
      await tap(page, 'mode', k);
      await play(0, (games[k][0] + 1) % 3);   // wrong: this case waits until a new one is right
      for (const i of [1, 2, 0]) {
        if (await page.locator('[data-task="' + task[k] + '"]').isChecked()) throw new Error('p8-thermal-energy: "' + task[k] + '" ticked too early');
        await play(i, games[k][i]);
      }
      let done = false;
      for (let n = 0; n < 80 && !done; n++) { done = await page.locator('[data-task="' + task[k] + '"]').isChecked(); if (!done) await page.waitForTimeout(100); }
      if (!done) throw new Error('p8-thermal-energy: auto task "' + task[k] + '" never ticked');
    }
  }
};
});

add(function (module) {
/* p8-thermal-expansion: real clicks only; one wrong guess first in each game (it must not count), then right guesses until all three tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'p8-thermal-expansion': async function (page) {
    const ok = { rods: [2, 1, 1, 0], strip: [0, 1, 1, 2], water: [0, 0, 2, 2] };   // right place in each case
    for (const g of Object.keys(ok)) {
      await tap(page, 'mode', g);
      const play = async (i, p) => { await tap(page, g + '-case', i); await tap(page, g + '-pick', p); };
      await play(0, 1);   // wrong: this case waits until a new one is right
      for (const i of [1, 2, 3, 0]) await play(i, ok[g][i]);
    }
    for (const id of ['t-compare', 't-bimetallic', 't-water4c']) {
      let done = false;
      for (let k = 0; k < 80 && !done; k++) { done = await page.locator('[data-task="' + id + '"]').isChecked(); if (!done) await page.waitForTimeout(100); }
      if (!done) throw new Error('p8-thermal-expansion: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

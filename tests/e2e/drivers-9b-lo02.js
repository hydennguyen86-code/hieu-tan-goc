/* Explore drivers for grade 9 upgrade batch 02: b9-chromosome-mutation, b9-human-genetics, b9-sex-linkage, b9-evolution.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* b9-chromosome-mutation: real clicks only; one wrong guess in the first game, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'b9-chromosome-mutation': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 0], [1, 2], [2, 2], [3, 0], [4, 0]], [[0, 0], [1, 2], [2, 2], [3, 1]], [[0, 1], [1, 0], [2, 0], [3, 2]]];   // [picture, guess]
    for (let g = 0; g < 3; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['b9cm-t1', 'b9cm-t2', 'b9cm-t3']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b9-human-genetics: in each of the three games, pick a picture, make the right guess, press Check, four times. */
const W = '.step-body[data-step="explore"] [data-widget] ';
const D = {};
D['b9-human-genetics'] = async function (page) {
  const seg = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').click();
  const RIGHT = { gen: [[0, 2], [1, 2], [2, 0], [3, 1]], way: [[0, 2], [1, 2], [2, 0], [3, 0]], home: [[0, 1], [1, 1], [2, 2], [3, 2]] };
  for (const g of Object.keys(RIGHT)) {
    await seg('mode', g);
    for (const [i, k] of RIGHT[g]) { await seg('case', i); await seg('pick', k); await page.locator(W + '[data-role="check"]').click(); }
  }
  for (const id of ['b9hg-t1', 'b9hg-t2', 'b9hg-t3']) {
    const box = page.locator('[data-task="' + id + '"]');
    for (let t = 0; t < 80 && !(await box.isChecked()); t++) await page.waitForTimeout(100);
    if (!(await box.isChecked())) throw new Error('b9-human-genetics: task not ticked: ' + id);
  }
};
module.exports = D;
});

add(function (module) {
/* Driver for b9-sex-linkage: real clicks, one wrong guess first, then right first guesses. */
const W = '.step-body[data-step="explore"] [data-widget] ';
const RIGHT = [[0, 1, 1, 2], [2, 1, 1, 0], [0, 1, 1, 2]];
module.exports = {
  'b9-sex-linkage': async function (page) {
    const press = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').click();
    for (let g = 0; g < 3; g++) {
      await press('mode', g);
      await press('case', 3); await press('pick', 1);   // wrong: this case waits
      for (let c = 0; c < 3; c++) { await press('case', c); await press('pick', RIGHT[g][c]); }
    }
    for (const id of ['b9sl-t1', 'b9sl-t2', 'b9sl-t3']) await page.waitForFunction((t) => document.querySelector('[data-task="' + t + '"]').checked, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* b9-evolution: real clicks only; three right first guesses in each of the three games. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b9-evolution': async function (page) {
    const play = [[2, 1, 1], [0, 1, 1], [2, 1, 1]];   // right options of questions 1–3 in each game
    for (let g = 0; g < 3; g++) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 3; i++) { await tap(page, 'case', i); await tap(page, 'pick', play[g][i]); }
    }
    for (const id of ['b9ev-t1', 'b9ev-t2', 'b9ev-t3']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b9-evolution: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

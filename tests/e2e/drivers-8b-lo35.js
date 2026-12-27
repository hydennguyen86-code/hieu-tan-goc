/* Explore drivers for upgraded grade 8 lessons, batch 35: p8-circuits, c8-acids-bases, c8-lab-safety, b8-homeostasis.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* p8-circuits: real clicks only; one wrong guess first in each game (it must not count), then right guesses until all three tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'p8-circuits': async function (page) {
    const ok = [[0, 2, 2, 1, 1, 0], [1, 0, 0, 2, 2, 1]];   // right place in each question
    const play = async (i, p) => { await tap(page, 'case', i); await tap(page, 'pick', p); };
    for (const g of [0, 1]) {
      await tap(page, 'game', g);
      await play(0, 2);   // wrong: this question waits until a new one is right
      for (const i of [1, 2, 3, 4, 5, 0]) await play(i, ok[g][i]);
    }
    for (const id of ['light', 'gap', 'reverse']) {
      let done = false;
      for (let k = 0; k < 80 && !done; k++) { done = await page.locator('[data-task="' + id + '"]').isChecked(); if (!done) await page.waitForTimeout(100); }
      if (!done) throw new Error('p8-circuits: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c8-acids-bases: real clicks only; four right first guesses in each of the three games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-acids-bases': async function (page) {
    const play = { dip: [0, 2, 2, 1], scale: [1, 0, 0, 2], ion: [2, 1, 1, 0] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['acid', 'neutral', 'base']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-acids-bases: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c8-lab-safety: real clicks only; four right first guesses in each of the three games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c8-lab-safety': async function (page) {
    const play = { take: [1, 0, 0, 2], wire: [0, 2, 2, 1], risk: [2, 0, 0, 1] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['chemical', 'electric', 'four']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c8-lab-safety: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* b8-homeostasis: real clicks only; four right first guesses in each of the three games until all tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'b8-homeostasis': async function (page) {
    const play = { body: [0, 2, 2, 1], slip: [1, 0, 0, 2], uric: [2, 1, 1, 0] };   // right places of the first four cases
    for (const g of Object.keys(play)) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['normal-glucose', 'high-glucose', 'female-uric']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('b8-homeostasis: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

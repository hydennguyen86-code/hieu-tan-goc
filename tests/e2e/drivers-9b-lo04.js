/* Explore drivers for grade 9 upgrade batch 04: c9-extraction-alloys, c9-nonmetals, c9-ethanol, c9-earth-resources.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* c9-extraction-alloys: real clicks only; four right first guesses in each of the two games. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c9-extraction-alloys': async function (page) {
    const play = { metal: [0, 2, 2, 1], test: [1, 0, 0, 2] };   // right options of cases 1–4
    for (const mode of ['metal', 'test']) {
      await tap(page, 'mode', mode);
      for (let i = 0; i < 4; i++) { await tap(page, 'case', i); await tap(page, 'pick', play[mode][i]); }
    }
    for (const id of ['c9ea-t1', 'c9ea-t2']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c9-extraction-alloys: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c9-nonmetals: real clicks only; five right first guesses with the lamp, four with the electrons. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c9-nonmetals': async function (page) {
    const play = { lamp: [1, 1, 2, 0, 0], move: [0, 2, 2, 1] };   // right places of the first cases
    for (const g of ['lamp', 'move']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < play[g].length; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['c9nm-t1', 'c9nm-t2']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c9-nonmetals: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c9-ethanol: right first guesses in both parts, with real clicks. */
const D = {};
D['c9-ethanol'] = async function (page) {
  const box = page.locator('.c9et'), seg = (role, v) => box.locator('[data-role="' + role + '"] button[data-value="' + v + '"]');
  async function guess(kind, i, pick) { await seg(kind + '-case', i).click(); await seg(kind + '-pick', pick).click(); await box.locator('[data-role="' + kind + '-go"]').click(); }
  await guess('mix', 0, 0); await guess('mix', 1, 2); await guess('mix', 2, 2); await guess('mix', 5, 0);
  await seg('mode', 'sodium').click();
  await guess('sodium', 0, 0); await guess('sodium', 1, 1); await guess('sodium', 3, 2); await guess('sodium', 2, 1);
  for (const t of ['c9et-t1', 'c9et-t2']) await page.waitForFunction((x) => { const e = document.querySelector('[data-task="' + x + '"]'); return e && e.checked; }, t, { timeout: 5000 });
};
module.exports = D;
});

add(function (module) {
/* c9-earth-resources: real clicks only; right first guesses in both games. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c9-earth-resources': async function (page) {
    const play = [[1, 0, 2, 2, 1], [0, 2, 2, 1]];   // right options of the first questions in each game
    for (let g = 0; g < 2; g++) {
      await tap(page, 'mode', g);
      for (let i = 0; i < play[g].length; i++) { await tap(page, 'case', i); await tap(page, 'pick', play[g][i]); }
    }
    for (const id of ['c9er-t1', 'c9er-t2']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c9-earth-resources: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

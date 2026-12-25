/* Explore drivers for grade 9 upgrade batch 13: c9-metals, c9-fuels, c9-acetic-acid, c9-lipid-sugars.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* c9-metals: real clicks only; right first guesses in both games until all four tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c9-metals': async function (page) {
    const play = { water: [0, 2, 2, 1], salt: [1, 0, 0, 2] };   // right places of the first four cases
    for (const g of ['water', 'salt']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['zinc-acid', 'copper-acid', 'iron-salt', 'copper-salt']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c9-metals: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c9-fuels: real clicks only; right first guesses in both games until both tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c9-fuels': async function (page) {
    const play = { tower: [0, 2, 2, 1], leak: [1, 0, 0, 2] };   // right places of the first four cases
    for (const g of ['tower', 'leak']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['c9fu-t1', 'c9fu-t2']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c9-fuels: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c9-acetic-acid: right first guesses in both parts, with real clicks. */
const D = {};
D['c9-acetic-acid'] = async function (page) {
  const box = page.locator('.c9aa'), seg = (role, v) => box.locator('[data-role="' + role + '"] button[data-value="' + v + '"]');
  async function guess(kind, i, pick) { await seg(kind + '-case', i).click(); await seg(kind + '-pick', pick).click(); await box.locator('[data-role="' + kind + '-go"]').click(); }
  await seg('mode', 'drop').click();
  await guess('drop', 0, 0); await guess('drop', 1, 2); await guess('drop', 2, 2); await guess('drop', 4, 1);
  await seg('mode', 'ester').click();
  await guess('ester', 0, 1); await guess('ester', 2, 0); await guess('ester', 3, 2); await guess('ester', 5, 1);
  for (const t of ['c9aa-t1', 'c9aa-t2']) await page.waitForFunction((x) => { const e = document.querySelector('[data-task="' + x + '"]'); return e && e.checked; }, t, { timeout: 5000 });
};
module.exports = D;
});

add(function (module) {
/* c9-lipid-sugars: right first guesses in both parts, with real clicks. */
const D = {};
D['c9-lipid-sugars'] = async function (page) {
  const box = page.locator('.c9ls'), seg = (role, v) => box.locator('[data-role="' + role + '"] button[data-value="' + v + '"]');
  async function guess(kind, i, pick) { await seg(kind + '-case', i).click(); await seg(kind + '-pick', pick).click(); await box.locator('[data-role="' + kind + '-go"]').click(); }
  await seg('mode', 'sugar').click();
  await guess('sugar', 0, 1); await guess('sugar', 1, 0); await guess('sugar', 3, 2); await guess('sugar', 4, 2);
  await seg('mode', 'fat').click();
  await guess('fat', 0, 0); await guess('fat', 2, 2); await guess('fat', 3, 1); await guess('fat', 5, 0);
  for (const t of ['c9ls-t1', 'c9ls-t2']) await page.waitForFunction((x) => { const e = document.querySelector('[data-task="' + x + '"]'); return e && e.checked; }, t, { timeout: 5000 });
};
module.exports = D;
});

module.exports = D;

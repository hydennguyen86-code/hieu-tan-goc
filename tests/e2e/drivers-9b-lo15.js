/* Explore drivers for grade 9 upgrade batch 15: c9-organic-alkanes, c9-alkenes, c9-polymers, c9-fish-sauce-grade.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* c9-organic-alkanes: real clicks only; right first guesses in both games until both tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c9-organic-alkanes': async function (page) {
    const play = { build: [2, 0, 0, 1], sort: [0, 1, 1, 2] };   // right places of the first four cases
    for (const g of ['build', 'sort']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['c9oa-t1', 'c9oa-t2']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c9-organic-alkanes: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c9-alkenes: real clicks only; right first guesses in both games until both tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'c9-alkenes': async function (page) {
    const play = { bromine: [0, 2, 2, 1], count: [1, 0, 0, 2] };   // right places of the first four cases
    for (const g of ['bromine', 'count']) {
      await tap(page, 'mode', g);
      for (let i = 0; i < 4; i++) { await tap(page, g + '-case', i); await tap(page, g + '-pick', play[g][i]); }
    }
    for (const id of ['c9al-t1', 'c9al-t2']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('c9-alkenes: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* c9-polymers: right first guesses in both parts, with real clicks. */
const D = {};
D['c9-polymers'] = async function (page) {
  const box = page.locator('.c9po'), seg = (role, v) => box.locator('[data-role="' + role + '"] button[data-value="' + v + '"]');
  async function guess(kind, i, pick) { await seg(kind + '-case', i).click(); await seg(kind + '-pick', pick).click(); await box.locator('[data-role="' + kind + '-go"]').click(); }
  await seg('mode', 'chain').click();
  await guess('chain', 0, 0); await guess('chain', 2, 2); await guess('chain', 4, 1); await guess('chain', 5, 0);
  await seg('mode', 'things').click();
  await guess('things', 0, 1); await guess('things', 2, 0); await guess('things', 3, 2); await guess('things', 5, 1);
  for (const t of ['c9po-t1', 'c9po-t2']) await page.waitForFunction((x) => { const e = document.querySelector('[data-task="' + x + '"]'); return e && e.checked; }, t, { timeout: 5000 });
};
module.exports = D;
});

add(function (module) {
/* c9-fish-sauce-grade: right first guesses in both parts, with real clicks. */
const D = {};
D['c9-fish-sauce-grade'] = async function (page) {
  const box = page.locator('.c9fs'), seg = (role, v) => box.locator('[data-role="' + role + '"] button[data-value="' + v + '"]');
  async function guess(kind, i, pick) { await seg(kind + '-case', i).click(); await seg(kind + '-pick', pick).click(); await box.locator('[data-role="' + kind + '-go"]').click(); }
  await seg('mode', 'mix').click();
  await guess('mix', 0, 0); await guess('mix', 1, 2); await guess('mix', 3, 1); await guess('mix', 4, 1);
  await seg('mode', 'pour').click();
  await guess('pour', 0, 1); await guess('pour', 1, 0); await guess('pour', 3, 2); await guess('pour', 5, 1);
  for (const t of ['predict-blend', 'pour-target']) await page.waitForFunction((x) => { const e = document.querySelector('[data-task="' + x + '"]'); return e && e.checked; }, t, { timeout: 5000 });
};
module.exports = D;
});

module.exports = D;

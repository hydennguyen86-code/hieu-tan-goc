/* Explore drivers for grade 9 upgrade batch 14: m9-cylinder-cone, p9-energy-sources, p9-lab-report, c9-starch-protein.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* m9-cylinder-cone: real clicks only; four right first guesses in each game. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'm9-cylinder-cone': async function (page) {
    const play = { spin: [2, 1, 1, 0], net: [0, 2, 2, 1] };   // cases 1–4 of each game
    for (const mode of ['spin', 'net']) {
      await tap(page, 'mode', mode);
      for (let i = 0; i < 4; i++) { await tap(page, 'case', i); await tap(page, 'pick', play[mode][i]); }
    }
    for (const id of ['change-r', 'change-h']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('m9-cylinder-cone: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* Explore driver for p9-energy-sources: real clicks only; ends when both auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p9-energy-sources': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    const games = [[[0, 0], [1, 2], [2, 2], [3, 1]], [[0, 1], [1, 0], [2, 0], [3, 2]]];
    for (let g = 0; g < 2; g++) {
      await seg('mode', g);
      for (const [i, k] of games[g]) { await seg('case', i); await seg('pick', k); }
      await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, ['p9es-t1', 'p9es-t2'][g], { timeout: 8000 });
    }
  }
};
});

add(function (module) {
/* p9-lab-report: four right first guesses in each of the two parts, with real clicks. */
const D = {};
D['p9-lab-report'] = async function (page) {
  const box = page.locator('.p9lr'), seg = (role, v) => box.locator('[data-role="' + role + '"] button[data-value="' + v + '"]');
  for (const [mode, answers] of [[0, [0, 2, 2, 1]], [1, [1, 0, 0, 2]]]) {
    await seg('mode', mode).click();
    for (let i = 0; i < 4; i++) { await seg('case', i).click(); await seg('pick', answers[i]).click(); }
  }
  for (const t of ['p9lr-t1', 'p9lr-t2']) await page.waitForFunction((x) => { const e = document.querySelector('[data-task="' + x + '"]'); return e && e.checked; }, t, { timeout: 5000 });
};
module.exports = D;
});

add(function (module) {
/* c9-starch-protein: right first guesses in both parts, with real clicks. */
const D = {};
D['c9-starch-protein'] = async function (page) {
  const box = page.locator('.c9sp'), seg = (role, v) => box.locator('[data-role="' + role + '"] button[data-value="' + v + '"]');
  async function guess(kind, i, pick) { await seg(kind + '-case', i).click(); await seg(kind + '-pick', pick).click(); await box.locator('[data-role="' + kind + '-go"]').click(); }
  await seg('mode', 'iodine').click();
  await guess('iodine', 0, 1); await guess('iodine', 1, 0); await guess('iodine', 2, 0); await guess('iodine', 5, 1);
  await seg('mode', 'protein').click();
  await guess('protein', 0, 0); await guess('protein', 1, 2); await guess('protein', 2, 2); await guess('protein', 4, 1);
  for (const t of ['c9sp-t1', 'c9sp-t2']) await page.waitForFunction((x) => { const e = document.querySelector('[data-task="' + x + '"]'); return e && e.checked; }, t, { timeout: 5000 });
};
module.exports = D;
});

module.exports = D;

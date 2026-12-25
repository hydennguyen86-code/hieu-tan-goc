/* Explore drivers for grade 9 upgrade batch 03: m9-trig-ratios, m9-cyclic-quad, m9-circum-incircle, m9-frequency.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* Explore driver for m9-trig-ratios: real clicks only; ends when both auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'm9-trig-ratios': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    for (const [i, k] of [[0, 1], [1, 2], [2, 2], [3, 0]]) { await seg('size-case', i); await seg('size-pick', k); }
    await seg('mode', 'angle');
    for (const [i, k] of [[0, 0], [1, 1], [2, 1], [3, 2]]) { await seg('angle-case', i); await seg('angle-pick', k); }
    for (const id of ['scale-same', 'pick-angle']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* m9-cyclic-quad: real clicks only; four right first guesses in each game (from the angles of the cases). */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'm9-cyclic-quad': async function (page) {
    const play = { sum: ['in', 'out', 'on', 'in'], place: ['out', 'on', 'in', 'on'] };   // cases 1–4 of each game
    for (const mode of ['sum', 'place']) {
      await tap(page, 'mode', mode);
      for (let i = 0; i < 4; i++) { await tap(page, 'case', i); await tap(page, 'pick', play[mode][i]); }
    }
    for (const id of ['hit-in', 'hit-out']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('m9-cyclic-quad: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* Explore driver for m9-circum-incircle: real clicks only; ends when both auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'm9-circum-incircle': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    for (const [i, k] of [[0, 0], [1, 2], [2, 2], [3, 1]]) { await seg('where-case', i); await seg('where-pick', k); }
    await seg('mode', 'lines');
    for (const [i, k] of [[0, 1], [1, 0], [2, 0], [3, 2]]) { await seg('lines-case', i); await seg('lines-pick', k); }
    for (const id of ['hit-right', 'hit-obtuse']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* m9-frequency: real clicks and typing only; ends when both auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'm9-frequency': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    for (const [i, v] of [[0, '3'], [1, '5'], [3, '4']]) {
      await seg('count-case', i);
      await page.fill(W + '[data-role="count-input"]', v);
      await page.click(W + '[data-role="count-check"]');
    }
    await seg('mode', 'chart');
    for (const [i, k] of [[0, 2], [1, 1], [2, 1], [4, 2]]) { await seg('chart-case', i); await seg('chart-pick', k); }
    for (const id of ['try-width-4', 'try-width-10']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

module.exports = D;

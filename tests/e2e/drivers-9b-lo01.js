/* Explore drivers for grade 9 upgrade batch 01: m9-two-circles, m9-line-circle, m9-quadratic-problems, m9-right-triangle.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* m9-two-circles: like a child, pick a pair, type OO′, press Check. Two pairs for each way of touching. */
const W = '.step-body[data-step="explore"] [data-widget] ';
const D = {};
D['m9-two-circles'] = async function (page) {
  const seg = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').click();
  async function pair(i, d) {
    await seg('pair', i);
    await page.locator(W + '[data-role="dist-input"]').fill(String(d));
    await page.locator(W + '[data-role="check"]').click();
  }
  await seg('mode', 'ext'); await pair(0, 8); await pair(1, 7);
  await seg('mode', 'int'); await pair(0, 2); await pair(3, 3);
  for (const id of ['hit-ext', 'hit-int']) {
    const box = page.locator('[data-task="' + id + '"]');
    for (let t = 0; t < 80 && !(await box.isChecked()); t++) await page.waitForTimeout(100);
    if (!(await box.isChecked())) throw new Error('m9-two-circles: task not ticked: ' + id);
  }
};
module.exports = D;
});

add(function (module) {
/* m9-line-circle: real clicks only; four right first guesses in each game (geometry worked out from the case numbers). */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'm9-line-circle': async function (page) {
    const play = { line: ['2', '0', '1', '1'], turn: ['x', 'y', 'none', 'x'] };   // cases 1–4 of each game
    for (const mode of ['line', 'turn']) {
      await tap(page, 'mode', mode);
      for (let i = 0; i < 4; i++) { await tap(page, 'case', i); await tap(page, 'pick', play[mode][i]); }
    }
    for (const id of ['hit-out', 'hit-tan']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('m9-line-circle: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* Explore-step driver for m9-quadratic-problems: real clicks only; one wrong first guess, then four right stories in Set up and three in Sort the roots. */
const EX = '.step-body[data-step="explore"] ';
module.exports = {
  'm9-quadratic-problems': async function (page) {
    const pick = (role, v) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + v + '"]').first().click();
    const answer = async (story, option) => { await pick('case', story); await pick('pick', option); await page.locator(EX + '[data-role="check"]').first().click(); };
    await pick('mode', 'setup');
    for (const [s, o] of [[0, 0], [1, 2], [2, 0], [3, 1], [4, 0]]) await answer(s, o);   // the garden is missed first
    await pick('mode', 'roots');
    for (const [s, o] of [[0, 2], [2, 3], [3, 2]]) await answer(s, o);
    const ids = ['try-overshoot', 'match-target'];
    for (let i = 0; i < 80; i++) {
      const on = await Promise.all(ids.map((t) => page.locator('[data-task="' + t + '"]').isChecked()));
      if (on.every(Boolean)) return;
      await page.waitForTimeout(100);
    }
    throw new Error('m9-quadratic-problems: auto tasks never ticked');
  }
};
});

add(function (module) {
/* Explore driver for m9-right-triangle: real clicks and typing only; ends when both auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'm9-right-triangle': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    for (const [i, v] of [[0, '9,5'], [1, '11']]) {
      await seg('easy-case', i);
      await page.fill(W + '[data-role="easy-input"]', v);
      await page.click(W + '[data-role="easy-check"]');
    }
    await seg('mode', 'pick');
    for (const [i, k] of [[0, 0], [1, 2], [2, 2], [3, 1]]) { await seg('pick-case', i); await seg('pick-op', k); }
    for (const id of ['measure-45', 'change-dist']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

module.exports = D;

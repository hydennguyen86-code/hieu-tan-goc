/* Explore drivers for grade 9 upgrade batch 06: m9-sphere, m9-sqrt-mul-div, m9-cube-roots, m9-inequalities.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* m9-sphere: real clicks only; four right first guesses in each game (answers worked out from the case numbers). */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'm9-sphere': async function (page) {
    const play = { cut: [1, 0, 0, 2], scale: [2, 0, 0, 1] };   // cases 1–4 of each game
    for (const mode of ['cut', 'scale']) {
      await tap(page, 'mode', mode);
      for (let i = 0; i < 4; i++) { await tap(page, 'case', i); await tap(page, 'pick', play[mode][i]); }
    }
    for (const id of ['drag-r', 'hit-double']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('m9-sphere: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* Explore driver for m9-sqrt-mul-div: real clicks only; ends when the four auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'm9-sqrt-mul-div': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    const games = { split: [1, 0, 0, 2], join: [2, 1, 1, 0], div: [0, 2, 1, 1], sign: [1, 0, 0, 2] };
    for (const kind of Object.keys(games)) {
      await seg('mode', kind);
      for (const [i, k] of games[kind].entries()) { await seg(kind + '-case', i); await seg(kind + '-pick', k); }
    }
    for (const id of ['mul-split', 'mul-join', 'div-rule', 'neg-trap']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* m9-cube-roots: real clicks only; ends when all four auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'm9-cube-roots': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    // [case, option] pairs; the first game starts with one miss, as a child would
    const plays = { count: [[1, 1], [0, 2], [3, 1], [2, 3]], edge: [[0, 1], [2, 0], [1, 3]], neg: [[0, 3], [3, 1], [1, 0]], est: [[1, 0], [2, 3], [0, 2]] };
    for (const g of Object.keys(plays)) {
      await seg('game', g);
      for (const [c, k] of plays[g]) { await seg('case', c); await seg('pick', k); await page.click(W + '[data-role="go"]'); }
    }
    for (const id of ['build-3', 'build-other', 'find-neg', 'find-noncube']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* m9-inequalities: real clicks only. Four right first guesses of a sign, four right first guesses of an integer (option numbers worked out by hand). */
const EX = '.step-body[data-step="explore"] ';
module.exports = {
  'm9-inequalities': async function (page) {
    const play = { sign: [[0, 1], [1, 0], [2, 2], [3, 2]], int: [[0, 2], [1, 0], [2, 0], [3, 1]] };
    for (const mode of ['sign', 'int']) {
      await page.locator(EX + '[data-role="mode"] [data-value="' + mode + '"]').click();
      const panel = EX + '[data-role="panel-' + mode + '"] ';
      for (const [i, pick] of play[mode]) {
        await page.locator(panel + '[data-role="case"] [data-value="' + i + '"]').click();
        await page.locator(panel + '[data-role="pick"] [data-value="' + pick + '"]').click();
      }
    }
    for (const id of ['flip-neg', 'max-int']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('m9-inequalities: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

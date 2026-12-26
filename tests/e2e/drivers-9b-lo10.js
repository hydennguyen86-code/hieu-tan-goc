/* Explore drivers for grade 9 upgrade batch 10: p9-mechanical-energy, p9-work-power, p9-refraction, p9-ohm.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* p9-mechanical-energy: real clicks only; one wrong guess in the first game, then three right first guesses in each of the four games. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p9-mechanical-energy': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 0], [1, 0], [2, 3], [3, 1]], [[0, 1], [1, 3], [2, 0]], [[0, 3], [1, 0], [2, 2]], [[0, 0], [1, 2], [2, 1]]];   // [question, guess]
    for (let g = 0; g < 4; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['bottom', 'mass', 'double', 'friction']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* p9-work-power: real clicks only; one wrong guess in the first game, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p9-work-power': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 1], [1, 2], [2, 2], [3, 1], [4, 1]], [[0, 1], [1, 0], [2, 0], [3, 2]]];   // [question, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['p9wp-t1', 'p9wp-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

add(function (module) {
/* Driver for p9-refraction (widget version 6): real clicks. Guesses the cases, then tries the free ray table. */
const DOWN = [0, 1, 1, 2, 2, 0], UP = [2, 0, 0, 1, 1, 2];   // place of the right button in cases 1-6 of each part
async function play(page, part, cases, places) {
  await page.click('.p9rf [data-role="mode"] [data-value="' + part + '"]');
  for (const i of cases) {
    await page.click('.p9rf [data-role="' + part + '-case"] [data-value="' + i + '"]');
    await page.click('.p9rf [data-role="' + part + '-pick"] [data-value="' + places[i] + '"]');
  }
}
module.exports = {
  'p9-refraction': async function (page) {
    await play(page, 'down', [0, 1, 2, 4, 5], DOWN);
    await play(page, 'up', [0, 1, 3, 4], UP);
    for (const t of ['less', 'zero', 'glass', 'reverse', 'tir']) await page.waitForFunction((id) => { const e = document.querySelector('[data-task="' + id + '"]'); return e && e.checked; }, t);
    await page.click('.p9rf [data-role="mode"] [data-value="free"]');
    await page.click('.p9rf [data-role="free-m"] [data-value="glass"]');
    await page.focus('.p9rf [data-role="free-i"]'); await page.keyboard.press('ArrowRight');
  }
};
});

add(function (module) {
/* p9-ohm: real clicks only; one wrong guess in the first game, then four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p9-ohm': async function (page) {
    const tap = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').first().click();
    const play = [[[0, 0], [1, 0], [2, 0], [3, 2], [4, 2]], [[0, 0], [1, 2], [2, 2], [3, 1]]];   // [question, guess]
    for (let g = 0; g < 2; g++) {
      await tap('mode', g);
      for (const [c, p] of play[g]) { await tap('case', c); await tap('pick', p); }
    }
    for (const id of ['p9oh-t1', 'p9oh-t2']) await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, id, { timeout: 8000 });
  }
};
});

module.exports = D;

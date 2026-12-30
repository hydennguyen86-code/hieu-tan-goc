/* Explore drivers for upgraded grade 8 lessons, batch 40: p8-pressure.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* p8-pressure: real clicks only; one wrong guess first in each game (it must not count), then right guesses until all five tasks tick. */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'p8-pressure': async function (page) {
    const ok = { face: [0, 1, 1, 2], force: [1, 1, 2, 2], stack: [0, 0, 2, 2], same: [1, 1, 0, 0], life: [2, 1, 1, 0] };   // right place in each case
    for (const g of Object.keys(ok)) {
      await tap(page, 'mode', g);
      const play = async (i, p) => { await tap(page, g + '-case', i); await tap(page, g + '-pick', p); };
      await play(0, (ok[g][0] + 1) % 3);   // wrong: this case waits until a new one is right
      for (const i of [1, 2, 3, 0]) await play(i, ok[g][i]);
    }
    for (const id of ['faces', 'explain', 'stack', 'same-p', 'deepest']) {
      let done = false;
      for (let k = 0; k < 80 && !done; k++) { done = await page.locator('[data-task="' + id + '"]').isChecked(); if (!done) await page.waitForTimeout(100); }
      if (!done) throw new Error('p8-pressure: auto task "' + id + '" never ticked');
    }
  }
};
});

module.exports = D;

/* Explore drivers for grade 9 upgrade batch 05: p9-lenses, p9-total-reflection-prism, p9-induction-ac, p9-lab-focal-length.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* p9-lenses: like a child, open each part, pick a picture, press one guess. Four right first guesses per task. */
const D = {};
D['p9-lenses'] = async function (page) {
  const W = '.step-body[data-step="explore"] [data-widget] ';
  const press = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').click();
  await press('mode', 'rays');
  for (const [i, a] of [[0, 2], [1, 1], [2, 1], [3, 0]]) { await press('rays-case', i); await press('rays-pick', a); }
  await press('mode', 'images');
  for (const [i, a] of [[0, 0], [1, 2], [2, 2], [3, 1]]) { await press('images-case', i); await press('images-pick', a); }
  for (const id of ['p9ln-t1', 'p9ln-t2']) {
    const box = page.locator('[data-task="' + id + '"]');
    for (let t = 0; t < 80 && !(await box.isChecked()); t++) await page.waitForTimeout(100);
    if (!(await box.isChecked())) throw new Error('p9-lenses: task not ticked: ' + id);
  }
};
module.exports = D;
});

add(function (module) {
/* Driver for p9-total-reflection-prism: real clicks. Works each case out from the facts on screen order (widget version 2). */
const TIR = [1, 0, 0, 2], PRISM = [2, 0, 0, 1];   // place of the right button in cases 1-4 of each part
async function play(page, part, picks) {
  await page.click('.p9tr [data-role="mode"] [data-value="' + part + '"]');
  for (let i = 0; i < picks.length; i++) {
    await page.click('.p9tr [data-role="' + part + '-case"] [data-value="' + i + '"]');
    await page.click('.p9tr [data-role="' + part + '-pick"] [data-value="' + picks[i] + '"]');
  }
}
module.exports = {
  'p9-total-reflection-prism': async function (page) {
    await play(page, 'tir', TIR);
    await play(page, 'prism', PRISM);
    for (const t of ['p9tr-t1', 'p9tr-t2']) await page.waitForFunction((id) => { const e = document.querySelector('[data-task="' + id + '"]'); return e && e.checked; }, t);
  }
};
});

add(function (module) {
/* Explore driver for p9-induction-ac: real clicks only; ends when both auto tasks are ticked by the widget. */
const W = '.step-body[data-step="explore"] [data-widget] ';
module.exports = {
  'p9-induction-ac': async function (page) {
    const seg = (role, v) => page.click(W + '[data-role="' + role + '"] [data-value="' + v + '"]');
    const games = [[[0, 2], [1, 1], [2, 1], [3, 0]], [[0, 1], [1, 1], [2, 0], [4, 0]]];
    for (let g = 0; g < 2; g++) {
      await seg('game', g);
      for (const [i, k] of games[g]) { await seg('case', i); await seg('pick', k); }
      await page.waitForFunction((t) => { const c = document.querySelector('[data-task="' + t + '"]'); return c && c.checked; }, ['p9ia-t1', 'p9ia-t2'][g], { timeout: 8000 });
    }
  }
};
});

add(function (module) {
/* p9-lab-focal-length: right first guesses in all three parts, with real clicks, real slider keys and typing. */
const D = {};
D['p9-lab-focal-length'] = async function (page) {
  const box = page.locator('.p9lf'), seg = (role, v) => box.locator('[data-role="' + role + '"] button[data-value="' + v + '"]');
  async function guess(kind, i, pick) { await seg(kind + '-case', i).click(); await seg(kind + '-pick', pick).click(); await box.locator('[data-role="' + kind + '-go"]').click(); }
  await guess('meet', 0, 1); await guess('meet', 1, 2); await guess('meet', 2, 2); await guess('meet', 3, 0);
  await seg('mode', 'bench').click();
  for (const [i, f] of [[0, 45], [1, 65]]) {
    await seg('bench-case', i).click();
    const slide = box.locator('[data-role="bench-slide"]');
    await slide.focus();
    for (let k = 0; k < (2 * f - 60) / 5; k++) await slide.press('ArrowRight');
    await box.locator('[data-role="bench-input"]').fill(String(f));
    await box.locator('[data-role="bench-go"]').click();
  }
  await seg('mode', 'table').click();
  await guess('table', 0, 1); await guess('table', 1, 3); await guess('table', 2, 0);
  for (const t of ['p9lf-t1', 'p9lf-t2', 'p9lf-t3']) await page.waitForFunction((x) => { const e = document.querySelector('[data-task="' + x + '"]'); return e && e.checked; }, t, { timeout: 5000 });
};
module.exports = D;
});

module.exports = D;

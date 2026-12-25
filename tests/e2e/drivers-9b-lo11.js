/* Explore drivers for grade 9 upgrade batch 11: m9-circle-intro, m9-inscribed-angles, m9-arc-length, m9-reducible-eq.
 * Real input only. Each block keeps its own helpers. Loaded by grade89.js and full.js with every drivers-*.js file. */
'use strict';
const D = {};
function add(block) { const m = { exports: {} }; block(m); Object.assign(D, m.exports); }

add(function (module) {
/* m9-circle-intro: real clicks only; four right first guesses in each game (worked out from the case numbers). */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'm9-circle-intro': async function (page) {
    const play = { point: ['out', 'on', 'in', 'on'], mirror: ['in', 'on', 'out', 'in'] };   // cases 1–4 of each game
    for (const mode of ['point', 'mirror']) {
      await tap(page, 'mode', mode);
      for (let i = 0; i < 4; i++) { await tap(page, 'case', i); await tap(page, 'pick', play[mode][i]); }
    }
    for (const id of ['hit-on', 'hit-out']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('m9-circle-intro: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* m9-inscribed-angles: real clicks only; four right first guesses in each game (cases 1–4). */
const EX = '.step-body[data-step="explore"] ';
const tap = (page, role, value) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + value + '"]').first().click();
module.exports = {
  'm9-inscribed-angles': async function (page) {
    const play = { move: ['same', 'more', 'more', 'less'], kind: ['acute', 'right', 'right', 'obtuse'] };
    for (const mode of ['move', 'kind']) {
      await tap(page, 'mode', mode);
      for (let i = 0; i < 4; i++) { await tap(page, 'case', i); await tap(page, 'pick', play[mode][i]); }
    }
    for (const id of ['move', 'diameter']) {
      let ok = false;
      for (let k = 0; k < 80 && !ok; k++) { ok = await page.locator('[data-task="' + id + '"]').isChecked(); if (!ok) await page.waitForTimeout(100); }
      if (!ok) throw new Error('m9-inscribed-angles: auto task "' + id + '" never ticked');
    }
  }
};
});

add(function (module) {
/* m9-arc-length: like a child, choose a picture and guess. Four right first guesses in each game. */
const W = '.step-body[data-step="explore"] [data-widget] ';
const D = {};
D['m9-arc-length'] = async function (page) {
  const seg = (role, v) => page.locator(W + '[data-role="' + role + '"] button[data-value="' + v + '"]').click();
  for (const [game, picks] of [[0, [0, 2, 2, 1]], [1, [2, 0, 0, 1]]]) {
    await seg('mode', game);
    for (let c = 0; c < picks.length; c++) { await seg('case', c); await seg('pick', picks[c]); }
  }
  for (const id of ['set-120', 'change-r']) {
    const box = page.locator('[data-task="' + id + '"]');
    for (let t = 0; t < 80 && !(await box.isChecked()); t++) await page.waitForTimeout(100);
    if (!(await box.isChecked())) throw new Error('m9-arc-length: task not ticked: ' + id);
  }
};
module.exports = D;
});

add(function (module) {
/* Explore-step driver for m9-reducible-eq: real clicks only; one wrong first choice, then four right equations in each part. */
const EX = '.step-body[data-step="explore"] ';
module.exports = {
  'm9-reducible-eq': async function (page) {
    const pick = (role, v) => page.locator(EX + '[data-role="' + role + '"] [data-value="' + v + '"]').first().click();
    const guess = async (eq, place) => { await pick('case', eq); await pick('pick', place); };
    await pick('mode', 'ban');
    for (const [c, p] of [[0, 1], [1, 2], [2, 2], [3, 1], [5, 0]]) await guess(c, p);   // the first equation is missed
    await pick('mode', 'keep');
    for (const [c, p] of [[1, 2], [0, 1], [2, 0], [4, 2], [3, 2]]) await guess(c, p);
    const ids = ['find-bad', 'find-root'];
    for (let i = 0; i < 80; i++) {
      const on = await Promise.all(ids.map((t) => page.locator('[data-task="' + t + '"]').isChecked()));
      if (on.every(Boolean)) return;
      await page.waitForTimeout(100);
    }
    throw new Error('m9-reducible-eq: auto tasks never ticked');
  }
};
});

module.exports = D;

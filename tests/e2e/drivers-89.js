/* [Opus] Explore-step drivers for 10 grade-8/9 lessons that the generic random explorer (explore-auto.js) cannot finish.
 * Each driver D[id] = async (page, vp) plays the widget like a child, with REAL input only (clicks on buttons and SVG
 * parts); it never sets a task checkbox and never calls widget code. At the end it waits until every auto task of the
 * lesson is ticked by the widget itself and throws a clear error otherwise. vp is 'desktop' | 'phone'.
 * Style follows scratchpad/sonnet-e2e/drivers.js. Usage: open the lesson, reach the explore step, then await D[id](page, vp).
 */
'use strict';

const EX = '.step-body[data-step="explore"] ';
const checked = (page, id) => page.locator('[data-task="' + id + '"]').isChecked();
async function waitTask(page, id, ms) {
  for (let i = 0; i < (ms || 8000) / 100; i++) { if (await checked(page, id)) return; await page.waitForTimeout(100); }
  throw new Error('auto task "' + id + '" never ticked');
}
/** Wait (up to ~8 s in all) for every listed auto task; one error naming all the missing ones. */
async function waitAll(page, lesson, ids, ms) {
  const end = Date.now() + (ms || 8000);
  let missing = ids;
  while (Date.now() < end) {
    missing = [];
    for (const id of ids) if (!(await checked(page, id))) missing.push(id);
    if (!missing.length) return;
    await page.waitForTimeout(100);
  }
  throw new Error(lesson + ': auto task(s) never ticked by the widget: ' + missing.join(', '));
}
/** Click an element inside the explore step (Playwright scrolls it into view first). */
const tap = (page, sel) => page.locator(EX + sel).first().click();
const pick = (page, role, value) => tap(page, '[data-role="' + role + '"] [data-value="' + value + '"]');
async function taps(page, sel, n) { for (let i = 0; i < n; i++) await tap(page, sel); }
/** First "n/total" number found in an element's text (readouts are bilingual; both halves carry the same numbers). */
async function counter(page, sel) {
  const t = await page.locator(EX + sel).first().innerText();
  const m = /(\d+)\s*\/\s*(\d+)/.exec(t);
  if (!m) throw new Error('no n/total counter in ' + sel + ': ' + t);
  return { n: +m[1], total: +m[2] };
}
/** Sorting game: for each card try the answer buttons in turn until the score goes up, then go to the next card. */
async function sortAll(page, answers, lesson) {
  let { n, total } = await counter(page, '[data-role="score"]');
  for (let guard = 0; n < total && guard < total * 2; guard++) {
    for (const a of answers) {
      await tap(page, '[data-role="' + a + '"]');
      const now = (await counter(page, '[data-role="score"]')).n;
      if (now > n) { n = now; break; }
    }
    if (n < total) await tap(page, '[data-role="next"]');
  }
  if (n < total) throw new Error(lesson + ': sorting stuck at ' + n + '/' + total);
}

const D = {};

D['m8-polynomials'] = async function (page) {
  const add = (kind, n) => taps(page, '[data-role="add"][data-kind="' + kind + '"]', n || 1);
  const sign = (s) => pick(page, 'sign', s);
  const clear = () => tap(page, '[data-role="clear"]');
  const collect = () => tap(page, '[data-role="collapse"]');
  // not-like: 2 x tiles + 3 y tiles stay apart after collecting
  await sign(1); await add('x', 2); await add('y', 3); await collect();
  await waitTask(page, 'not-like');
  // zero-pair + degree: x², red −x², x -> the pair vanishes, degree 1 although an x² tile was used
  await clear(); await sign(1); await add('x2'); await sign(-1); await add('x2'); await sign(1); await add('x'); await collect();
  await waitTask(page, 'zero-pair'); await waitTask(page, 'degree');
  // value: x² − 2x + 1 at x = 3
  await clear(); await sign(1); await add('x2'); await add('one'); await sign(-1); await add('x', 2);
  await pick(page, 'xval', '3');
  await waitAll(page, 'm8-polynomials', ['not-like', 'zero-pair', 'degree', 'value']);
};

D['c8-reactions'] = async function (page) {
  await pick(page, 'mode', 'sort');
  await sortAll(page, ['physical', 'chemical'], 'c8-reactions');
  await waitTask(page, 'sort'); await waitTask(page, 'bubbles');
  await pick(page, 'mode', 'build');
  const run = async (rxn) => {
    await pick(page, 'reaction', rxn);
    for (let k = 0; k < 10 && await page.locator(EX + 'button[data-role="break"]').count(); k++) await tap(page, 'button[data-role="break"]');
    for (let k = 0; k < 10 && await page.locator(EX + 'button[data-role="build"]').count(); k++) await tap(page, 'button[data-role="build"]');
    await page.locator(EX + '[data-role="done"]:not([hidden])').waitFor({ timeout: 3000 });
  };
  await run('water'); await waitTask(page, 'water');
  await run('methane');
  await waitAll(page, 'c8-reactions', ['sort', 'bubbles', 'water', 'more']);
};

D['m8-poly-ops'] = async function (page) {
  await pick(page, 'mode', 'mul'); await pick(page, 'preset', '0');      // (x + 2)(x + 3)
  await tap(page, '[data-role="fill"]'); await waitTask(page, 'cross');
  await tap(page, '[data-role="collect"]'); await waitTask(page, 'collect');
  await pick(page, 'mode', 'sub'); await tap(page, '[data-role="open"]'); await waitTask(page, 'flip');
  await pick(page, 'mode', 'div'); await pick(page, 'preset', '3');      // (x³ + 2x² + 5) : x², 5 cannot be divided
  for (let k = 0; k < 6 && await page.locator(EX + '[data-role="div-step"]:not([disabled])').count(); k++) await tap(page, '[data-role="div-step"]');
  await waitAll(page, 'm8-poly-ops', ['cross', 'collect', 'flip', 'divide']);
};

D['b8-digestion'] = async function (page) {
  await pick(page, 'view', 'journey');
  const go = async (food, stops) => { await pick(page, 'food', food); await taps(page, '[data-role="next"]', stops); };
  await go('rice', 5); await waitTask(page, 'rice');      // plate -> mouth, pharynx, esophagus, stomach, small intestine
  await go('meat', 4); await waitTask(page, 'meat');      // ... stomach
  await go('oil', 5);
  await pick(page, 'view', 'tray');
  for (const d of ['rice', 'fish', 'greens']) await tap(page, '[data-role="dish-' + d + '"]');
  await waitAll(page, 'b8-digestion', ['rice', 'meat', 'oil', 'tray']);
};

D['b8-circulation'] = async function (page) {
  // stage order: rv, pulmonary artery, lungs, pulmonary veins, la, lv, aorta, organs, vena cava, ra; O2-rich when leaving
  const RICH = [false, false, true, true, true, true, true, false, false, false];
  await pick(page, 'mode', 'watch'); await tap(page, '[data-role="reset"]');
  await taps(page, '[data-role="next"]', 10);             // a whole lap back to the right ventricle
  await waitTask(page, 'lungs'); await waitTask(page, 'organs'); await waitTask(page, 'lap');
  await pick(page, 'mode', 'guess');
  for (let k = 0; k < 5; k++) {
    const { n } = await counter(page, '[data-role="stage"]');          // "Stage n/10"
    const nextRich = RICH[n % 10];                                      // index of the NEXT stage = n (0-based)
    await tap(page, nextRich ? '[data-role="guess-rich"]' : '[data-role="guess-poor"]');
  }
  await waitAll(page, 'b8-circulation', ['lungs', 'organs', 'lap', 'guess']);
};

D['b8-breathing'] = async function (page) {
  await pick(page, 'view', 'chest');
  for (let k = 0; k < 6 && await page.locator(EX + '[data-role="inhale"]:not([disabled])').count(); k++) await tap(page, '[data-role="inhale"]');
  await waitTask(page, 'inhale');                          // diaphragm at its lowest
  await tap(page, '[data-role="exhale"]'); await waitTask(page, 'exhale');
  await pick(page, 'view', 'jar');
  await tap(page, '[data-role="inhale"]'); await waitTask(page, 'jar');      // pull the rubber sheet down
  await pick(page, 'view', 'exchange');
  await tap(page, '[data-role="site-lung"]'); await tap(page, '[data-role="site-tissue"]');
  await pick(page, 'view', 'air');
  await tap(page, '[data-role="sample-inhaled"]'); await tap(page, '[data-role="sample-exhaled"]');
  await waitAll(page, 'b8-breathing', ['inhale', 'exhale', 'jar', 'exchange', 'air']);
};

D['b8-ecosystem'] = async function (page) {
  await pick(page, 'mode', 'web');
  await pick(page, 'species', 'ran'); await tap(page, '[data-role="remove"]'); await waitTask(page, 'snake');
  await pick(page, 'species', 'sau'); await tap(page, '[data-role="remove"]'); await tap(page, '[data-role="ripple"]');
  await waitTask(page, 'pest');
  await tap(page, '[data-role="chain"]');
  const { total } = await counter(page, '[data-role="info"]');        // "Chain 1/N"
  await taps(page, '[data-role="chain"]', total - 1);
  await waitTask(page, 'chains');
  await pick(page, 'mode', 'sort');
  await sortAll(page, ['producer', 'consumer', 'decomposer'], 'b8-ecosystem');
  await waitAll(page, 'b8-ecosystem', ['snake', 'pest', 'chains', 'sort']);
};

D['m9-square-roots'] = async function (page) {
  await pick(page, 'mode', 'area');
  const area = async () => Number((/S = (\d+)/.exec(await page.locator(EX + '[data-role="out"]').innerText()) || [])[1]);
  // walk S to 2 with the -5 / -1 / +1 buttons (starts at 7, which is not a perfect square)
  for (let k = 0; k < 20; k++) {
    const s = await area();
    if (s === 2) break;
    await tap(page, '[data-role="area-steps"] [data-step="' + (s - 2 >= 5 ? -5 : s > 2 ? -1 : 1) + '"]');
  }
  await waitTask(page, 'two');
  await taps(page, '[data-role="area-steps"] [data-step="1"]', 2);   // S = 4, a perfect square
  await waitTask(page, 'perfect');
  await pick(page, 'mode', 'abs');
  for (let k = 0; k < 20; k++) {                               // make A negative if it is not already
    const a = await page.locator(EX + '[data-role="a-point"]').getAttribute('data-x');
    if (+a < 0) break;
    await tap(page, '[data-role="a-steps"] [data-step="-1"]');
  }
  await waitTask(page, 'abs-neg');
  await pick(page, 'mode', 'formula'); await pick(page, 'a', '9'); await pick(page, 'b', '16');
  await waitAll(page, 'm9-square-roots', ['perfect', 'two', 'abs-neg', 'formula']);
};

D['p9-mechanical-energy'] = async function (page) {
  const slideDown = async () => { await tap(page, '[data-role="reset"]'); await taps(page, '[data-role="step"]', 4); };
  await pick(page, 'friction', 'false'); await pick(page, 'mass', '20'); await pick(page, 'height', '1');
  await slideDown(); await waitTask(page, 'bottom');
  await pick(page, 'mass', '30'); await slideDown(); await waitTask(page, 'mass');      // same height, other mass
  await pick(page, 'height', '4'); await slideDown(); await waitTask(page, 'double');   // 4x height -> 2x speed
  await pick(page, 'friction', 'true'); await slideDown();
  await waitAll(page, 'p9-mechanical-energy', ['bottom', 'mass', 'double', 'friction']);
};

D['p9-refraction'] = async function (page) {
  const angle = async () => +(await page.locator(EX + '[data-role="incident"]').getAttribute('data-deg'));
  const turn = (d) => tap(page, '[data-role="turn"] [data-delta="' + d + '"]');
  await pick(page, 'dir', 'in'); await pick(page, 'medium', 'water');
  if (await angle() === 0) await turn(5);
  await turn(5); await turn(5); await turn(-1);              // at least three different angles from air into water
  await waitTask(page, 'less');
  await pick(page, 'medium', 'glass'); await waitTask(page, 'glass');
  for (let k = 0; k < 40 && await angle() > 0; k++) await turn((await angle()) >= 5 ? -5 : -1);
  await waitTask(page, 'zero');
  await pick(page, 'dir', 'out'); await turn(5); await waitTask(page, 'reverse');   // 5° from glass out into air
  for (let k = 0; k < 20 && !(await checked(page, 'tir')); k++) await turn(5);      // up past the critical angle
  await waitAll(page, 'p9-refraction', ['less', 'zero', 'glass', 'reverse', 'tir']);
};

/* Toán 8 wave 1 (PR #29). Factor-block board: for each pair, clear, then tap the factors of the smallest common
 * denominator (read from the widget's own model, the clicks are real). */
D['m8-fractions-alg-ops'] = async function (page) {
  const pairs = await page.evaluate(() => { const m = KL.widgets['m8-fractions-alg-ops/mtc-board'].model; return m.PAIRS.map((p) => ({ id: p.id, least: m.mtc(p.den1, p.den2) })); });
  for (const p of pairs) {
    await tap(page, '[data-pair="' + p.id + '"]');
    await tap(page, '[data-role="clear"]');
    for (const f of p.least) await tap(page, '[data-add="' + f + '"]');
  }
  await waitAll(page, 'm8-fractions-alg-ops', ['build', 'extra', 'repeat']);
};

/* Two-pan balance: x2 then :2; try x values until the beam is level; then move chips (numbers left -> right,
 * x-chips right -> left), collect, divide by a, until only x is left. */
D['m8-linear-eq'] = async function (page) {
  await tap(page, '[data-role="scale-x2"]'); await tap(page, '[data-role="scale-:2"]');
  const xs = await page.locator(EX + '[data-role="xval"] [data-value]').count();
  for (let i = 0; i < xs && !(await checked(page, 'level-check')); i++) await page.locator(EX + '[data-role="xval"] [data-value]').nth(i).click();
  for (let k = 0; k < 16 && !(await checked(page, 'solve-x')); k++) {
    const chips = await page.$$eval(EX + 'svg [data-term]', (gs) => gs.map((g) => ({ side: g.getAttribute('data-side'), i: g.getAttribute('data-i'), x: /x/.test(g.textContent) })));
    const c = chips.find((t) => t.side === 'left' && !t.x) || chips.find((t) => t.side === 'right' && t.x);
    const enabled = async (r) => page.locator(EX + '[data-role="' + r + '"]').isEnabled();
    if (c) { await page.locator(EX + 'svg [data-term][data-side="' + c.side + '"][data-i="' + c.i + '"]').click(); await tap(page, '[data-role="move"]'); }
    else if (await enabled('gather')) await tap(page, '[data-role="gather"]');
    else if (await enabled('clear')) await tap(page, '[data-role="clear"]');
    else if (await enabled('divide')) await tap(page, '[data-role="divide"]');
    else break;
  }
  await waitAll(page, 'm8-linear-eq', ['move-term', 'scale-both', 'level-check', 'solve-x']);
};

module.exports = D;

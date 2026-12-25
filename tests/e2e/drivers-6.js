/* [Opus] Explore-step drivers for the grade-6 lessons that the generic random explorer (explore-auto.js) cannot finish.
 * Same rules as drivers-89.js: each driver D[id] = async (page, vp) plays the widget like a child with REAL input only
 * (clicks, keyboard, typing into the widget's own inputs) inside the explore step; it never sets a task checkbox and
 * never calls widget code. It ends by waiting until every auto task is ticked by the widget itself.
 * The answers and data-role selectors come from reading lessons/<id>/widgets.js. vp is 'desktop' | 'phone'.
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
/** Wait until an element inside the explore step is enabled again (after an animation). */
const enabled = (page, sel, ms) => page.locator(EX + sel + ':not([disabled])').first().waitFor({ timeout: ms || 15000 });

const D = {};

D['m6-powers'] = async function (page) {
  // doubling machine, base 2: predict 2³ and 2⁴ before pressing + (only the first prediction counts)
  await taps(page, '[data-role="plus"]', 2);
  await pick(page, 'guess', '8');
  await tap(page, '[data-role="plus"]');
  await waitTask(page, 'two-cubed');
  await pick(page, 'guess', '16');
  await tap(page, '[data-role="plus"]');
  await waitTask(page, 'double-32');
  // order of operations: 20 − 3 · 4 -> press − first (refused), start again, then · and −
  await pick(page, 'mode', 'order');
  await pick(page, 'expr-choice', '0');
  await tap(page, '[data-role="op"][data-index="1"]');
  await waitTask(page, 'order-wrong');
  await tap(page, '[data-role="reset"]');
  await tap(page, '[data-role="op"][data-index="3"]');
  await tap(page, '[data-role="op"][data-index="1"]');
  // 3 · 2²: the power (index 3) first, then ·
  await pick(page, 'expr-choice', '1');
  await tap(page, '[data-role="op"][data-index="3"]');
  await tap(page, '[data-role="op"][data-index="1"]');
  await waitAll(page, 'm6-powers', ['two-cubed', 'double-32', 'order-wrong', 'order-13', 'order-18']);
};

D['m6-divisibility'] = async function (page) {
  // equal rows: 12 candies, predict 6 divisors, then try every number of rows
  await pick(page, 'n', '12');
  await pick(page, 'guess', '6');
  await tap(page, '[data-role="try-all"]');
  await waitTask(page, 'all12');
  // 5 rows: predict 2 left over before the machine shows it
  await taps(page, '[data-role="rows-plus"]', 2);
  await pick(page, 'rest-guess', '2');
  await waitTask(page, 'rest');
  // rules, typed by the child: 13 ends in 3 but is not divisible by 3; 12 is divisible by 3, not by 9
  await pick(page, 'view', 'rules');
  const num = page.locator(EX + '[data-role="num"]');
  await num.fill('13'); await num.press('Enter');
  await waitTask(page, 'last3');
  await num.fill('12'); await tap(page, '[data-role="check"]');
  await waitAll(page, 'm6-divisibility', ['all12', 'rest', 'last3', 'by3not9']);
};

D['m6-integers'] = async function (page) {
  // each case: predict first (the first guess counts), then jump; the comparison chip appears when the frog has landed
  const jump = async (guess) => {
    await pick(page, 'guess', guess);
    await tap(page, '[data-role="go"]');
    await page.locator(EX + '[data-role="cmp"]').waitFor({ timeout: 8000 });
  };
  // two negatives: (−2) + (−6)
  await tap(page, '[data-role="reset"]');
  await jump('-8');
  // different signs: (−5) + 3 stops before 0, (−5) + 8 goes past 0
  await taps(page, '[data-role="start-down"]', 3);
  await taps(page, '[data-role="b-up"]', 9);
  await jump('-2');
  await taps(page, '[data-role="b-up"]', 5);
  await jump('3');
  // 4 − (−2)
  await taps(page, '[data-role="start-up"]', 9);
  await pick(page, 'op', '-');
  await taps(page, '[data-role="b-down"]', 10);
  await jump('6');
  // thermometer: −1 °C drops by 4 °C
  await pick(page, 'mode', 'thermo');
  await taps(page, '[data-role="start-down"]', 5);
  await pick(page, 'op', '-');
  await taps(page, '[data-role="b-up"]', 6);
  await jump('-5');
  await waitAll(page, 'm6-integers', ['same', 'diff', 'sub', 'thermo']);
};

D['m6-symmetry'] = async function (page) {
  // predict first (yes = fits, no = does not fit), then fold over line n or do the half-turn
  const guess = (g) => tap(page, '[data-role="guess"] [data-guess="' + g + '"]');
  const fold = async (n, g) => { await guess(g); await tap(page, '[data-role="lines"] button[data-line="' + n + '"]'); await page.locator(EX + '[data-role="lines"] button[data-line="' + n + '"][data-ok]').waitFor({ timeout: 5000 }); };
  const turn = async (g) => { await guess(g); await tap(page, '[data-role="turn"]'); await page.locator(EX + '[data-role="center"]').waitFor({ timeout: 5000 }); };
  // rectangle: one middle line fits, one diagonal does not
  await tap(page, '[data-role="shapes"] [data-shape="rect"]');
  await fold('1', 'yes'); await fold('3', 'no');
  // square: all four lines fit
  await tap(page, '[data-role="shapes"] [data-shape="square"]');
  for (const n of ['1', '2', '3', '4']) await fold(n, 'yes');
  // parallelogram and N: two folds that do not fit, then the half-turn that fits
  await tap(page, '[data-role="shapes"] [data-shape="para"]');
  await fold('1', 'no'); await fold('2', 'no'); await turn('yes');
  await tap(page, '[data-role="letters"] [data-shape="N"]');
  await fold('1', 'no'); await fold('2', 'no'); await turn('yes');
  await waitAll(page, 'm6-symmetry', ['rectdiag', 'square-4', 'para', 'letter-n']);
};

// m6-percent: predict first, then check. A missed case opens again only after another case was right first time.
D['m6-percent'] = async function (page) {
  // grid: 10% -> 25% of 100; a wrong first guess locks the case, 25% of 60 right first time opens it again
  await tap(page, '[data-role="m-plus10"]');
  await taps(page, '[data-role="m-plus1"]', 5);
  await pick(page, 'grid-guess', 'gt');
  await tap(page, '[data-role="grid-check"]');
  await pick(page, 'whole', '60');
  await pick(page, 'grid-guess', 'lt');
  await tap(page, '[data-role="grid-check"]');
  await waitTask(page, 'of');
  await pick(page, 'whole', '100');
  await pick(page, 'grid-guess', 'lt');
  await tap(page, '[data-role="grid-check"]');
  await waitTask(page, 'grid');
  // sale: 100 000 dong, 20% off, 80 000 left to pay; then back up 20%, lower than the old price
  await pick(page, 'mode', 'sale');
  await pick(page, 'price', '100000');
  await pick(page, 'off', '20');
  await pick(page, 'sale-guess', '80000');
  await tap(page, '[data-role="sale-check"]');
  await waitTask(page, 'sale');
  await tap(page, '[data-role="raise"]');
  await pick(page, 'sale-guess', 'lt');
  await tap(page, '[data-role="sale-check"]');
  await waitAll(page, 'm6-percent', ['grid', 'of', 'sale', 'back']);
};

D['p6-measuring'] = async function (page) {
  /* The child reads the picture: the last mark is the GHĐ, two neighbouring marks give the ĐCNN, the strip end / needle /
   * liquid top gives the reading. Read here from the drawn marks (data-v on each tick), typed into the three boxes. */
  const read = async () => {
    const ticks = await page.locator(EX + 'svg .tick').evaluateAll((ts) => ts.map((t) => +t.getAttribute('data-v')));
    const end = await page.locator(EX + 'svg [data-role="strip"], ' + EX + 'svg [data-role="needle"], ' + EX + 'svg [data-role="liquid"]').first().getAttribute('data-v');
    const step = Math.round((ticks[1] - ticks[0]) * 1000) / 1000;
    await page.locator(EX + 'input[data-role="max"]').fill(String(ticks[ticks.length - 1]));
    await page.locator(EX + 'input[data-role="step"]').fill(String(step));
    await page.locator(EX + 'input[data-role="value"]').fill(end);
    await tap(page, '[data-role="check"]');
  };
  for (const kind of ['ruler', 'scale', 'thermo']) {
    await pick(page, 'kind', kind);
    if (kind === 'ruler') {   // a tool whose worked answer was opened does not count
      await tap(page, '[data-role="show"]');
      await read();
      if (await checked(page, kind)) throw new Error('p6-measuring: copying the worked answer ticked ' + kind);
      await tap(page, '[data-role="new"]');
    }
    await read();
    await waitTask(page, kind);
  }
  await waitAll(page, 'p6-measuring', ['ruler', 'scale', 'thermo']);
};

D['c6-states'] = async function (page) {
  /* The child reads the jar: particles of two states together keep the temperature still; one single state warms up or cools down. */
  const read = async () => (await page.locator(EX + '[data-role="readout"]').innerText()).replace(/−/g, '-');
  const counts = async () => { const m = /(?:Rắn|Solid) (\d+) · (?:lỏng|liquid) (\d+) · (?:khí|gas) (\d+)/.exec(await read()); return { solid: +m[1], liquid: +m[2], gas: +m[3] }; };
  const asks = () => page.locator(EX + '[data-role="pred-up"]:not([disabled])').count();
  const run = async (dir, until) => {
    for (let i = 0; i < 40; i++) {
      if (await checked(page, until)) return;
      const c = await counts();
      if (await asks()) {
        const still = dir === 'heat' ? c.solid > 0 || c.liquid > 0 && await page.locator(EX + '[data-role="readout"]', { hasText: '100 °C' }).count() > 0 : c.gas > 0;
        await tap(page, '[data-role="pred-' + (still ? 'flat' : dir === 'heat' ? 'up' : 'down') + '"]');
      }
      await tap(page, '[data-role="' + dir + '"]');
    }
    throw new Error('c6-states: "' + until + '" not reached by ' + dir);
  };
  await run('heat', 'plateau');     // both guesses at 0 °C
  await run('heat', 'evaporate');
  await run('heat', 'gas');
  await run('heat', 'boil');        // both guesses at 100 °C
  await run('cool', 'cool');        // starts to condense, then leaves 100 °C
  await waitAll(page, 'c6-states', ['plateau', 'evaporate', 'boil', 'gas', 'cool']);
};

D['c6-oxygen-air'] = async function (page) {
  const burn = async (size, time) => {
    await pick(page, 'size', size);
    await pick(page, 'pred-rise', 'fifth');
    if (time) await pick(page, 'pred-time', time);
    await tap(page, '[data-role="cover"]');
    await page.locator(EX + '[data-role="jar-out"][data-phase="out"]').waitFor({ timeout: 15000 });
  };
  await burn('250');
  await waitTask(page, 'burn');
  await burn('500', 'longer');      // pair 250-500
  await burn('1000', 'longer');     // pair 500-1000
  await burn('250', 'shorter');     // pair 1000-250: a third pair, the other way round
  await waitTask(page, 'sizes');
  // grid: 78 nitrogen, 21 oxygen, 1 other
  await pick(page, 'view', 'grid');
  await pick(page, 'gas', 'nitrogen'); await taps(page, '[data-role="plus10"]', 7); await taps(page, '[data-role="plus1"]', 8);
  await pick(page, 'gas', 'oxygen'); await taps(page, '[data-role="plus10"]', 2); await taps(page, '[data-role="plus1"]', 1);
  await pick(page, 'gas', 'other'); await taps(page, '[data-role="plus1"]', 1);
  await waitAll(page, 'c6-oxygen-air', ['burn', 'sizes', 'grid']);
};

D['b6-cells'] = async function (page) {
  const build = async (kind, parts) => {
    await pick(page, 'kind', kind);
    for (const p of parts) await pick(page, 'parts', p);
    await tap(page, '[data-role="check"]');
  };
  const guess = async (size, seen) => { await pick(page, 'size', size); await pick(page, 'size-pred', seen); await tap(page, '[data-role="size-check"]'); };
  await build('animal', ['membrane', 'cytoplasm', 'nucleus', 'mito']);
  await waitTask(page, 'animal');
  await pick(page, 'parts', 'chloro');   // the child's own trial: chloroplasts in an animal cell
  await pick(page, 'chloro-pred', 'no');
  await tap(page, '[data-role="check"]');
  await waitTask(page, 'chloro');
  await build('plant', ['membrane', 'cytoplasm', 'nucleus', 'mito', 'chloro', 'vacuole', 'wall']);
  await build('bacteria', ['membrane', 'cytoplasm', 'nucleoid']);
  await pick(page, 'view', 'size');
  await guess('bacteria', 'micro');
  await guess('egg', 'eye');
  await waitAll(page, 'b6-cells', ['animal', 'plant', 'bacteria', 'chloro', 'size']);
};

D['b6-classification'] = async function (page) {
  // game 1: walk the key for three animals with their real features (legs? wings? feathers / fur; no legs: fins?)
  const walk = async (org, answers) => {
    await pick(page, 'animal', org);
    for (const a of answers) await tap(page, '[data-role="' + (a ? 'yes' : 'no') + '"]');
  };
  await walk('cat', [true, false, true]);
  await waitTask(page, 'walk');
  await walk('bird', [true, true, true]);
  await walk('fish', [false, true]);
  await waitTask(page, 'three');
  // game 2: the reason why each of the two vague questions cannot be used
  await pick(page, 'view', 'build');
  await pick(page, 'traits', 'big'); await pick(page, 'vague-why', 'vague');
  await pick(page, 'traits', 'wingsOrBig'); await pick(page, 'vague-why', 'mixed');
  await waitTask(page, 'vague');
  // split until every group has one animal; before each split, how many animals of the group answer "Yes"
  for (const [trait, yes] of [['legs', 4], ['wings', 2], ['feathers', 1], ['fur', 1], ['fins', 1]]) {
    await pick(page, 'traits', trait); await pick(page, 'yes-count', String(yes));
  }
  await waitAll(page, 'b6-classification', ['walk', 'three', 'vague', 'build']);
};

D['p6-spring'] = async function (page) {
  // predict the length (or the event), then hang the next 50 g mass: 50 to 300 g, then the 7th mass
  const hang = async (value) => { await pick(page, 'pred-spring', value); await tap(page, '[data-role="add"]'); };
  await hang('11.5');
  await hang('14');
  await waitAll(page, 'p6-spring', ['hang', 'double']);
  for (const cm of ['16.5', '19', '21.5', '24', 'over']) await hang(cm);
  // the spring is overstretched: predict its length with all masses off
  await pick(page, 'pred-spring', 'longer');
  await tap(page, '[data-role="off"]');
  await waitTask(page, 'limit');
  // force arrow: the 40 N force shown first, at two scales
  await pick(page, 'mode', 'arrow');
  await pick(page, 'pred-arrow', '4');
  await tap(page, '[data-role="check-arrow"]');
  await pick(page, 'scale', '20');
  await pick(page, 'pred-arrow', '2');
  await tap(page, '[data-role="check-arrow"]');
  await waitAll(page, 'p6-spring', ['hang', 'double', 'limit', 'scale']);
};

D['m6-sets'] = async function (page) {
  // pick a number, then guess: two numbers right on the first try in each of the three tabs
  const guess = async (id, value) => { await tap(page, '[data-case="' + id + '"]'); await tap(page, '[data-role="choices"] [data-guess="' + value + '"]'); };
  await tap(page, '[data-mode="inspect"]');
  await guess('c1', '600');          // 3 619: the 6 is in the hundreds place
  await guess('c3', '6000');         // 6 247: the 6 is in the thousands place
  await waitTask(page, 'inspect');
  await tap(page, '[data-mode="change-digit"]');
  await guess('d1', '2693');         // 2 683 + 10
  await guess('d2', '5057');         // 4 957 + 100, with a carry
  await waitTask(page, 'change-digit');
  await tap(page, '[data-mode="roman"]');
  await guess('r2', 'XVI');
  await guess('r1', 'XXIX');
  await waitAll(page, 'm6-sets', ['inspect', 'change-digit', 'roman']);
};

/** A button inside the explore step found by its (Vietnamese) text, for widgets without data-role. */
const byText = (page, re, sel) => page.locator(EX + (sel || 'button')).filter({ hasText: re }).first();
/** One arrow key on a range input; the widget redraws itself on every input, so focus the (new) slider each time. */
async function nudge(page, sel, key, n) {
  for (let i = 0; i < (n || 1); i++) { await page.locator(EX + sel).first().focus(); await page.keyboard.press(key); }
}

D['m6-shapes'] = async function (page) {
  const type = async function (kind, value) {
    await page.locator(EX + '[data-role="' + kind + '-input"]').fill(String(value));
    await tap(page, '[data-role="' + kind + '-check"]');
  };
  // rectangle 7 by 3, then 9 by 3 (only the first check of a size counts)
  await type('rect', 21);
  await nudge(page, '[data-role="rect-a"]', 'ArrowRight');
  await type('rect', 27);
  await waitTask(page, 'resize-rect');
  // parallelogram, base 7: tilted to height 4, then to height 3
  await pick(page, 'mode', 'para');
  await nudge(page, '[data-role="para-tilt"]', 'ArrowRight');
  await type('para', 28);
  await nudge(page, '[data-role="para-tilt"]', 'ArrowRight');
  await type('para', 21);
  await waitTask(page, 'switch-para');
  // cut and move: area the same, sides 9 and 4, perimeter smaller
  await pick(page, 'mode', 'cut');
  for (const c of [['0', '1'], ['1', '0'], ['2', '2']]) {
    await pick(page, 'cut-case', c[0]);
    await pick(page, 'cut-pick', c[1]);
    await tap(page, '[data-role="cut-go"]');
  }
  await waitAll(page, 'm6-shapes', ['resize-rect', 'switch-para', 'cut-move']);
};

D['m6-lines'] = async function (page) {
  // move M once, then guess all seven cards of the first set right: 2 on AB, 2 midpoints, 3 off AB
  await nudge(page, 'input[data-k="mx"]', 'ArrowRight');
  await tap(page, '[data-step="my:1"]');
  await pick(page, 'mode', 'guess');
  const answers = ['mid', 'off', 'on', 'off', 'on', 'mid', 'off'];
  for (let i = 0; i < answers.length; i++) {
    await pick(page, 'card', String(i));
    await pick(page, 'guess', answers[i]);
  }
  await waitAll(page, 'm6-lines', ['on-segment', 'find-midpoint', 'off-line']);
};

D['m6-data'] = async function (page) {
  // tab 1: every bar starts at 4, a press is ±2: 12, 20, 16, 8
  const ups = [4, 8, 6, 2];
  for (let i = 0; i < 4; i++) await taps(page, '[data-role="inc-' + i + '"]', ups[i]);
  await tap(page, '[data-role="check"]');
  await waitTask(page, 'build-bars');
  // tab 2: one "more" chart and one "fewer" chart, right on the first try
  await tap(page, '[data-mode="read"]');
  await tap(page, '[data-case="c1"]');
  await tap(page, '[data-role="choices"] [data-guess="2"]');   // 28 = 16 + 12
  await tap(page, '[data-case="c4"]');
  await tap(page, '[data-role="choices"] [data-guess="3"]');   // 30 = 70 − 40
  await waitAll(page, 'm6-data', ['build-bars', 'read-diff']);
};

D['p6-sun-solar-system'] = async function (page) {
  // start: Venus, Earth, Mercury, Saturn, Mars, Jupiter, Neptune, Uranus; up-3 moves the planet in place 3 up
  await tap(page, '[data-role="up-3"]');
  await waitTask(page, 'try-move');
  for (const n of [2, 5, 6, 8]) await tap(page, '[data-role="up-' + n + '"]');
  await tap(page, '[data-role="check"]');
  await waitAll(page, 'p6-sun-solar-system', ['try-move', 'solve-order']);
};

D['p6-magnifier-microscope'] = async function (page) {
  const round = async (ids) => {
    for (const id of ids) await tap(page, '[data-role="act-' + id + '"]');
    await tap(page, '[data-role="check"]');
  };
  await round(['turn-light', 'place-lower', 'select-lens', 'raise-coarse', 'fine-focus']);   // cracks the slide
  await waitTask(page, 'p6mm-t1');
  await tap(page, '[data-role="reset"]');
  await round(['select-lens', 'turn-light', 'place-lower', 'raise-coarse', 'fine-focus']);
  await waitAll(page, 'p6-magnifier-microscope', ['p6mm-t1', 'p6mm-t2']);
};

D['b6-cell-division'] = async function (page) {
  const press = async (role) => { await enabled(page, '[data-role="' + role + '"]'); await tap(page, '[data-role="' + role + '"]'); };
  // the machine asks before a step that a task is about: a mature cell hardly grows any more
  await press('grow'); await press('pred-1');
  await waitTask(page, 'grow-limit');
  // the nucleus divides first
  await press('divide'); await press('pred-2');
  await waitTask(page, 'first-split');
  // the 2nd division runs without a question; before the 3rd: 8 cells
  await press('grow'); await press('divide');
  await press('grow'); await press('divide'); await press('pred-1');
  await waitTask(page, 'three');
  // quick quiz: from 3 cells to 50 or more -> 5 divisions
  await pick(page, 'view', 'quiz');
  await taps(page, '[data-role="k-plus"]', 5);
  await tap(page, '[data-role="check"]');
  await waitAll(page, 'b6-cell-division', ['grow-limit', 'first-split', 'three', 'reach']);
};

D['b6-lab-field'] = async function (page) {
  const go = async (sample, group) => { await tap(page, '[data-role="case-' + sample + '"]'); await tap(page, '[data-role="out-' + group + '"]'); };
  await go('s2', 'angiosperm');                    // wrong: closed until a new one is right
  await go('s1', 'fern');
  await waitTask(page, 'b6lf-t1');
  await go('s2', 'pending');
  await waitTask(page, 'b6lf-t3');
  await go('s3', 'moss');
  await go('s4', 'angiosperm');
  await go('s6', 'gymnosperm');
  await waitAll(page, 'b6-lab-field', ['b6lf-t1', 'b6lf-t2', 'b6lf-t3']);
};

D['b6-organisms'] = async function (page) {
  // five cards of the first plant, smallest first, then Check
  for (const id of ['cell', 'tissue', 'organ', 'system', 'organism']) await tap(page, `.b6or-wrap [data-role="lv-${id}"]`);
  await tap(page, '.b6or-wrap [data-role="check"]');
  await waitAll(page, 'b6-organisms', ['start-order', 'full-order']);
};

D['m6-angles'] = async function (page) {
  // two rounds of each kind; presses of 20° and 5° turn Oy from its start to the wanted size
  const round = async function (kind, i, turns) {
    await pick(page, 'kind', kind);
    await pick(page, 'round', String(i));
    for (const t of turns) await taps(page, '[data-step="' + t[0] + '"]', t[1]);
    await tap(page, '[data-role="measure"]');
  };
  await round('right', 0, [['-20', 2], ['-5', 2]]);                                    // Ox 20°, Oy 340° -> 290°
  await round('right', 1, [['-20', 3], ['-5', 2]]);                                    // Ox 325°, Oy 305° -> 235°
  await waitTask(page, 'make-right');
  await round('obtuse', 0, [['20', 2], ['5', 2]]);                                     // Ox 25°, Oy 85° -> 135°
  await round('obtuse', 1, [['-20', 2]]);                                              // Ox 70°, Oy 340° -> 300°
  await waitTask(page, 'make-obtuse');
  await round('straight', 0, [['-20', 7], ['-5', 1]]);                                 // Ox 15°, Oy 340° -> 195°
  await pick(page, 'round', '1');
  await nudge(page, 'input[data-k="deg"]', 'ArrowRight', 29);                          // Ox 75°, Oy 110° -> 255°
  await tap(page, '[data-role="measure"]');
  await waitAll(page, 'm6-angles', ['make-right', 'make-obtuse', 'make-straight']);
};

// Only the first guess of a pair counts, and it counts once the lamps meet or the ribbons are cut at that length
D['m6-gcd-lcm'] = async function (page) {
  await pick(page, 'lamps', '9-12');
  await pick(page, 'guess-lcm', '36');                       // LCM(9, 12) = 36: blinks at 9, 12, 18, 24, 27, 36
  await taps(page, '[data-role="next"]', 6);
  await waitTask(page, 'lcm');
  await pick(page, 'lamps', '5-8');
  await pick(page, 'guess-lcm', '40');                       // coprime: 5 · 8 = 40
  await tap(page, '[data-role="together"]');
  await waitTask(page, 'coprime');
  await pick(page, 'view', 'div');
  await pick(page, 'ribbons', '18-27');
  await pick(page, 'guess-gcd', '9');                        // GCD(18, 27) = 9
  await pick(page, 'piece', '9');
  await waitTask(page, 'gcd');
  await tap(page, '[data-role="facts-btn"]');
  await pick(page, 'guess-way', '3²');
  await waitAll(page, 'm6-gcd-lcm', ['lcm', 'coprime', 'gcd', 'factors']);
};

D['m6-integer-ops'] = async function (page) {
  // signs first, then Check; the first check of a case counts, two right cases for each kind of bracket
  const signs = async function (id, list) {
    await tap(page, '[data-value="' + id + '"]');
    for (let i = 0; i < 3; i++) await pick(page, 'sign-' + i, list[i]);
    await tap(page, '[data-role="check"]');
  };
  await signs('m1', ['-', '+', '-']);
  await signs('m2', ['+', '-', '+']);
  await waitTask(page, 'minus-bracket');
  await signs('p1', ['+', '-', '+']);
  await signs('p2', ['-', '+', '-']);
  await waitTask(page, 'plus-bracket');
  // divisor cards: 10 -> −5, 2, −10 and 9 -> −3, 9, −9 (places in the row of six)
  await pick(page, 'mode', 'divisors');
  for (const c of [['0', ['0', '3', '4']], ['2', ['1', '3', '5']]]) {
    await pick(page, 'number', c[0]);
    for (const k of c[1]) await pick(page, 'cards', k);
    await tap(page, '[data-role="check-div"]');
  }
  await waitAll(page, 'm6-integer-ops', ['minus-bracket', 'plus-bracket', 'divisors']);
};

D['m6-primes'] = async function (page) {
  // sieve: press 2, then before 3, 5 and 7 predict the first number newly crossed out (9, 25, 49)
  await tap(page, '[data-role="sieve-grid"] [data-n="2"]');
  await waitTask(page, 'sieve-2');
  for (const p of [3, 5, 7]) {
    await tap(page, '[data-role="sieve-grid"] [data-n="' + p + '"]');
    await pick(page, 'guess', String(p * p));
  }
  await waitTask(page, 'sieve-all');
  // factor tree of 60 in two different orders, no wrong press; the child says when the tree is finished
  await pick(page, 'view', 'tree');
  await pick(page, 'start', '60');
  for (const p of [2, 2, 3]) await tap(page, '[data-role="primes"] [data-p="' + p + '"]');
  await tap(page, '[data-role="tree-close"]');
  await waitTask(page, 'tree-60');
  await tap(page, '[data-role="tree-reset"]');
  for (const p of [5, 3, 2]) await tap(page, '[data-role="primes"] [data-p="' + p + '"]');
  await tap(page, '[data-role="tree-close"]');
  await waitAll(page, 'm6-primes', ['sieve-2', 'sieve-all', 'tree-60', 'tree-again']);
};

// m6-fractions: predict first, then check. Guess buttons carry data-guess: A, B, same, short, long, left, right.
D['m6-fractions'] = async function (page) {
  const guess = (role, value) => tap(page, '[data-role="' + role + '"] [data-guess="' + value + '"]');
  // 2/5 and 4/10: equal
  await tap(page, '[data-role="preset-0"]');
  await guess('guess', 'same');
  await tap(page, '[data-role="check"]');
  await waitTask(page, 'equal');
  // simplify 4/10: the top alone gets shorter, top and bottom stay the same
  await tap(page, '[data-role="reduce-B"]');
  await guess('guess-top', 'short');
  await guess('guess-both', 'same');
  await tap(page, '[data-role="check"]');
  await waitTask(page, 'reduce');
  // 2/3 and 2/5: same top, A is longer
  await tap(page, '[data-role="preset-1"]');
  await guess('guess', 'A');
  await tap(page, '[data-role="check"]');
  await waitTask(page, 'same-num');
  // 2/3 times −1: the top alone goes to the left of 0, top and bottom stay the same
  await tap(page, '[data-role="negate-A"]');
  await guess('guess-top', 'left');
  await guess('guess-both', 'same');
  await tap(page, '[data-role="check"]');
  await waitAll(page, 'm6-fractions', ['equal', 'reduce', 'same-num', 'sign']);
};

D['p6-moon'] = async function (page) {
  const dot = (k) => page.locator(EX + '[data-role="spot"]').nth(k).locator('circle').nth(1).click();
  const place = async (id, k, shape) => {
    await pick(page, 'targets', id);
    await dot(k);
    await pick(page, 'pred-sky', shape);
    await tap(page, '[data-role="check"]');
  };
  await pick(page, 'mode', 'challenge');
  await place('full', 4, 'all');
  await waitTask(page, 'full');
  await place('new', 0, 'none');
  await waitTask(page, 'new');
  await place('first-half', 2, 'right');
  await place('last-half', 6, 'left');
  await waitTask(page, 'halves');
  await pick(page, 'targets', 'cycle');
  for (let k = 0; k < 8; k++) await dot(k);
  await pick(page, 'pred-cycle', 'varies');
  await tap(page, '[data-role="check"]');
  await waitAll(page, 'p6-moon', ['full', 'new', 'halves', 'cycle']);
};

D['p6-earth-moon-scale'] = async function (page) {
  // step 1: the ball for a 15 cm Earth, then for a 20 cm Earth
  await pick(page, 'moon-picks', 'pingpong');
  await pick(page, 'earth-size', '20');
  await pick(page, 'moon-picks', 'lime');
  await waitTask(page, 'predict-moon-ball');
  // step 2: 16 and 20 cm fit the 8 m room, 28 cm does not
  await pick(page, 'step', 'room');
  const guess = async (value) => { await pick(page, 'fit-picks', value); await tap(page, '[data-role="check-fit"]'); };
  await guess('fits');
  await nudge(page, '[data-role="earth-slider"]', 'ArrowRight');
  await guess('fits');
  await nudge(page, '[data-role="earth-slider"]', 'ArrowRight', 2);
  await guess('overflow');
  await waitAll(page, 'p6-earth-moon-scale', ['predict-moon-ball', 'test-sizes']);
};

D['m6-whole-ops'] = async function (page) {
  // predict the quotient, then the remainder; two divisions right on the first try in each tab
  const guess = (value) => tap(page, '[data-role="choices"] [data-guess="' + value + '"]');
  await tap(page, '[data-mode="exact"]');
  await tap(page, '[data-case="e1"]'); await guess('4');    // 28 : 7
  await tap(page, '[data-case="e2"]'); await guess('6');    // 30 : 5
  await waitTask(page, 'exact');
  await tap(page, '[data-mode="remainder"]');
  await tap(page, '[data-case="m1"]'); await guess('3');    // 33 = 6 · 5 + 3
  await tap(page, '[data-case="m3"]'); await guess('7');    // 39 = 8 · 4 + 7
  await waitTask(page, 'remainder');
  await tap(page, '[data-mode="change-divisor"]');          // 22 balls, the divisor starts at 5
  await nudge(page, '[data-role="div-slider"]', 'ArrowRight');
  await guess('4');                                         // 22 = 6 · 3 + 4
  await nudge(page, '[data-role="div-slider"]', 'ArrowRight');
  await guess('1');                                         // 22 = 7 · 3 + 1
  await waitAll(page, 'm6-whole-ops', ['exact', 'remainder', 'change-divisor']);
};

D['b6-bacteria'] = async function (page) {
  // for each food: what the bacteria do after a day, then the reason
  const play = async (food, why) => {
    await tap(page, `.b6ba-wrap [data-role="m-${food}"]`);
    await tap(page, '.b6ba-wrap [data-role="pred-slow"]');
    await tap(page, `.b6ba-wrap [data-role="why-${why}"]`);
  };
  await play('fridge', 'cold');
  await waitTask(page, 'try-preserve');
  await play('dry', 'thirst');
  await play('salt', 'thirst');
  await waitAll(page, 'b6-bacteria', ['try-preserve', 'try-all-three']);
};

D['b6-viruses'] = async function (page) {
  const role = (r) => tap(page, '[data-role="' + r + '"]');
  await role('trait-cell'); await role('pick-bacteria');
  await role('trait-genetic'); await role('pick-virus');   // wrong: not counted
  await role('trait-host'); await role('pick-virus');
  await waitTask(page, 'inspect-one');
  await role('trait-genetic'); await role('pick-both');    // open again after a new right answer
  await waitAll(page, 'b6-viruses', ['inspect-one', 'compare-both']);
};

D['b6-protists-fungi'] = async function (page) {
  const go = async (sample, feature, group) => {
    await tap(page, '[data-role="pick-' + sample + '"]');
    await tap(page, '[data-role="trait-' + feature + '"]');
    await tap(page, '[data-role="guess-' + group + '"]');
  };
  await go('paramecium', 'move', 'protist');
  await waitTask(page, 'classify-one');
  await go('greenAlga', 'green', 'plant');   // wrong group: not counted
  await go('shiitake', 'thread', 'fungus');
  await go('yeast', 'bud', 'fungus');
  await go('greenAlga', 'green', 'protist'); // open again after a new right answer
  await waitAll(page, 'b6-protists-fungi', ['classify-one', 'classify-both']);
};

module.exports = D;

D['c6-materials'] = async function (page) {
  const role = (r) => tap(page, '[data-role="' + r + '"]');
  await role('item-window');
  await role('prop-elastic-grip');
  for (const [item, prop, mat] of [['pot-body', 'strong-rigid', 'metal'], ['tire', 'elastic-grip', 'rubber'], ['window', 'clear-light', 'glass']]) {
    await role('item-' + item);
    await role('prop-' + prop);
    await role('mat-' + mat);
  }
  await waitAll(page, 'c6-materials', ['pick-item', 'match-material']);
};

D['c6-fuels-food'] = async function (page) {
  const role = (r) => tap(page, '[data-role="' + r + '"]');
  await role('air-low');
  await role('pred-steady');
  for (const [air, pred, fix] of [['good', 'steady', 'keep'], ['low', 'smoke', 'open']]) {
    await role('air-' + air);
    await role('pred-' + pred);
    await role('fix-' + fix);
  }
  await waitAll(page, 'c6-fuels-food', ['test-low', 'test-good']);
};

D['c6-mixtures'] = async function (page) {
  await tap(page, '[data-role="sample-salt"]');
  await tap(page, '[data-role="pred-solution"]');
  await tap(page, '[data-role="sample-starch"]');
  await tap(page, '[data-role="pred-emulsion"]');   // wrong: not counted
  await tap(page, '[data-role="sample-oil"]');
  await tap(page, '[data-role="pred-emulsion"]');
  await waitTask(page, 'try-two');
  await tap(page, '[data-role="sample-starch"]');   // open again after a new right guess
  await tap(page, '[data-role="pred-suspension"]');
  await waitAll(page, 'c6-mixtures', ['try-two', 'find-all-three']);
};

D['c6-separation'] = async function (page) {
  const go = async (mix, prop, method) => {
    await tap(page, '[data-role="mix-' + mix + '"]');
    await tap(page, '[data-role="prop-' + prop + '"]');
    await tap(page, '[data-role="method-' + method + '"]');
  };
  await go('salt-water', 'sol-solid', 'evaporate');
  await go('oil-water', 'two-liquids', 'filter');   // wrong method: not counted
  await go('sand-water', 'insol-solid', 'filter');
  await waitTask(page, 'solve-two');
  await go('oil-water', 'two-liquids', 'extract');  // open again after a new right answer
  await waitAll(page, 'c6-separation', ['solve-two', 'solve-all-three']);
};

module.exports = D;

D['m6-chance'] = async function (page) {
  // tab 1: predict, toss, count the heads on screen, choose heads / 10; two right rounds in a row
  for (let i = 0; i < 25 && !(await checked(page, 'toss-10')); i++) {
    await tap(page, '[data-predict="4-6"]');
    await tap(page, '[data-role="toss"]');
    const heads = await page.locator(EX + '[data-role="picture"] .coin-S').count();
    const texts = await page.locator(EX + '[data-role="choices"] button').allTextContents();
    const at = texts.findIndex((t) => parseFloat(t.trim().replace(',', '.')) === heads / 10);
    await tap(page, '[data-pick="' + at + '"]');
    await tap(page, '[data-role="next"]');
  }
  await waitTask(page, 'toss-10');
  // tab 2: one prediction, then find the row whose dots lie closest together; two right rounds in a row
  await tap(page, '[data-mode="many"]');
  await tap(page, '[data-predict="close"]');
  for (let i = 0; i < 25 && !(await checked(page, 'toss-100')); i++) {
    await tap(page, '[data-role="toss"]');
    const at = await page.locator(EX + '[data-role="picture"] svg').evaluate((svg) => {
      const lines = [...svg.querySelectorAll('.scale')].map((l) => +l.getAttribute('y1')), rows = lines.map(() => []);
      svg.querySelectorAll('.dot').forEach((d) => rows[lines.findIndex((y) => +d.getAttribute('cy') < y)].push(+d.getAttribute('data-p')));
      const wide = rows.map((r) => Math.max(...r) - Math.min(...r));
      return wide.indexOf(Math.min(...wide));
    });
    await tap(page, '[data-pick="' + at + '"]');
    await tap(page, '[data-role="next"]');
  }
  await waitAll(page, 'm6-chance', ['toss-10', 'toss-100']);
};

module.exports = D;

D['m6-fraction-ops'] = async function (page) {
  // two sums right on the first try in tabs 1 and 2; in tab 3 one "find a part" story and one "find the whole" story
  const guess = async (id, value) => { await tap(page, '[data-case="' + id + '"]'); await tap(page, '[data-role="choices"] [data-guess="' + value + '"]'); };
  await tap(page, '[data-mode="same-denom"]');
  await guess('s1', '5/8');     // 3/8 + 2/8
  await guess('s2', '7/10');    // 1/10 + 6/10
  await waitTask(page, 'same-denom');
  await tap(page, '[data-mode="diff-denom"]');
  await guess('d1', '5/12');    // 1/4 + 1/6 = 3/12 + 2/12
  await guess('d2', '7/8');     // 1/2 + 3/8 = 4/8 + 3/8
  await waitTask(page, 'diff-denom');
  await tap(page, '[data-mode="two-probs"]');
  await guess('w1', 'A');       // 28 m is the whole roll
  await guess('p1', 'B');       // 27 sweets are the coloured part
  await waitAll(page, 'm6-fraction-ops', ['same-denom', 'diff-denom', 'two-probs']);
};

D['m6-decimals'] = async function (page) {
  // two numbers whose digit stays, two whose digit goes up, two negative ones, each right on the first try
  const guess = async (id, value) => { await tap(page, '[data-case="' + id + '"]'); await tap(page, '[data-role="choices"] [data-guess="' + value + '"]'); };
  await tap(page, '[data-mode="pos"]');
  await guess('c1', '6.2');     // 6.24 to the nearest tenth
  await guess('c5', '70');      // 72.6 to the nearest ten
  await waitTask(page, 'round-down');
  await guess('c2', '8');       // 7.62 to the nearest whole number
  await guess('c6', '20');      // 18.3 to the nearest ten
  await waitTask(page, 'round-up');
  await tap(page, '[data-mode="neg"]');
  await guess('n1', '-5');      // -4.6 to the nearest whole number
  await guess('n4', '-6.5');    // -6.53 to the nearest tenth
  await waitAll(page, 'm6-decimals', ['round-down', 'round-up', 'round-neg']);
};

D['b6-lab-microbes'] = async function (page) {
  const go = async (batch, out) => { await tap(page, '[data-role="case-' + batch + '"]'); await tap(page, '[data-role="out-' + out + '"]'); };
  await go('b3', 'short');                         // wrong reason: closed until a new one is right
  await go('b2', 'good');
  await go('b3', 'killed');
  await waitTask(page, 'b6lm-t1');
  await go('b5', 'good');
  await waitTask(page, 'b6lm-t2');
  await go('b4', 'nostarter');
  await waitAll(page, 'b6-lab-microbes', ['b6lm-t1', 'b6lm-t2', 'b6lm-t3']);
};

module.exports = D;

D['p6-star-north'] = async function (page) {
  // part 1: two cities right at the first guess (21 degrees = 2 fists, 38 degrees = 4 fists)
  await tap(page, '[data-pred-fists="2"]');
  await tap(page, '[data-city="seoul"]');
  await tap(page, '[data-pred-fists="4"]');
  await waitTask(page, 'predict-fists');
  // part 2: two nights right at the first guess, then 4 hours with the slider (moved by keys)
  await tap(page, '[data-pred-spot="3"]');
  await tap(page, '[data-night="april"]');
  await tap(page, '[data-pred-spot="1"]');
  await page.locator('[data-role="night-hours"]').focus();
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
  await waitAll(page, 'p6-star-north', ['predict-fists', 'rotate-sky']);
};

D['p6-intro-safety'] = async function (page) {
  // sign and safe action right at the first try, situation by situation
  for (const id of ['electric', 'hot', 'corrosive']) {
    await tap(page, '[data-scene="' + id + '"]');
    await tap(page, '[data-sign="' + id + '"]');
    await tap(page, '[data-action="good"]');
  }
  await waitAll(page, 'p6-intro-safety', ['p6is-t1', 'p6is-t2']);
};

D['b6-lab-cells'] = async function (page) {
  await tap(page, '[data-role="try"]');            // cover first: the work gets stuck
  await tap(page, '[data-role="up-peel"]');        // peel, cover, blot, mount, focus
  await waitTask(page, 'b6lc-t1');
  await tap(page, '[data-role="up-mount"]');
  await tap(page, '[data-role="up-mount"]');       // peel, mount, cover, blot, focus
  await tap(page, '[data-role="try"]');
  await waitTask(page, 'b6lc-t2');
  await tap(page, '[data-role="mode-fault"]');
  const go = async (slide, why) => { await tap(page, '[data-role="case-' + slide + '"]'); await tap(page, '[data-role="why-' + why + '"]'); };
  await go('fold', 'pale');                        // wrong: closed until a new one is right
  await go('thick', 'thick');
  await go('off', 'off');
  await go('pale', 'pale');
  await waitAll(page, 'b6-lab-cells', ['b6lc-t1', 'b6lc-t2', 'b6lc-t3']);
};

module.exports = D;

D['b6-plants'] = async function (page) {
  const go = async (sample, clue, group) => {
    await tap(page, '[data-role="pick-' + sample + '"]');
    await tap(page, '[data-role="trait-' + clue + '"]');
    await tap(page, '[data-role="guess-' + group + '"]');
  };
  await go('bean', 'seedClosed', 'angiosperm');
  await go('moss', 'sporePlain', 'fern');       // wrong group: not counted
  await go('cycad', 'seedOpen', 'gymnosperm');
  await waitTask(page, 'try-two');
  await go('clover', 'sporeTubes', 'fern');
  await go('moss', 'sporePlain', 'moss');       // open again after a new right answer
  await waitAll(page, 'b6-plants', ['try-two', 'try-all']);
};

D['b6-animals'] = async function (page) {
  const go = async (animal, clue, group) => {
    await tap(page, '[data-role="pick-' + animal + '"]');
    await tap(page, '[data-role="trait-' + clue + '"]');
    await tap(page, '[data-role="guess-' + group + '"]');
  };
  await go('penguin', 'feathers', 'bird');
  await go('seahorse', 'gills', 'reptile');   // wrong group: not counted
  await go('crab', 'joints', 'arthropod');
  await waitTask(page, 'try-two');
  await go('seahorse', 'gills', 'fish');      // open again after a new right answer
  await go('platypus', 'fur', 'mammal');
  await waitAll(page, 'b6-animals', ['try-two', 'try-four']);
};

D['b6-biodiversity'] = async function (page) {
  // each pair: which place has more kinds of plants (left, right, same), then why; only the first guess counts
  const pairs = [['desert-rainforest', 'right', 'water'], ['desert-tundra', 'same', 'each'], ['iceland-srilanka', 'right', 'cold'], ['borneo-arabia', 'left', 'water']];
  for (const [id, more, why] of pairs) for (const role of ['case-' + id, 'more-' + more, 'why-' + why]) await tap(page, '[data-role="' + role + '"]');
  await waitAll(page, 'b6-biodiversity', ['compare-both', 'spot-water-role']);
};

module.exports = D;

D['p6-weight-gravity'] = async function (page) {
  const guess = async (item, i) => {
    await tap(page, `.p6wg-wrap [data-role="item-${item}"]`);
    await tap(page, `.p6wg-wrap [data-role="guess-${i}"]`);
  };
  await guess('book', 0);   // wrong: closed until another object is guessed right
  await guess('apple', 1);
  await guess('book', 3);
  await waitTask(page, 'try-two');
  await guess('bag', 0);
  await guess('mystery', 2);
  await waitAll(page, 'p6-weight-gravity', ['try-two', 'try-all']);
};

D['p6-friction-drag'] = async function (page) {
  const role = (r) => tap(page, `.p6fd-wrap [data-role="${r}"]`);
  const play = async (id, picks) => {
    await role(`case-${id}`);
    for (const p of picks) await role(`opt-${p}`);
    await role('check');
  };
  await play('load', ['same']);   // wrong: closed until another challenge is right
  await play('rank', ['ice', 'wood', 'carpet']);
  await play('load', ['more']);
  await waitTask(page, 'try-two');
  await play('grip', ['two-carpet']);
  await waitAll(page, 'p6-friction-drag', ['try-two', 'try-all']);
};

D['p6-energy-forms'] = async function (page) {
  const go = async (item, form) => {
    await tap(page, '[data-role="case-' + item + '"]');
    await tap(page, '[data-role="form-' + form + '"]');
  };
  await go('windFan', 'kinetic');
  await go('foodFuel', 'chemical');
  await waitTask(page, 'try-two');
  await go('campfire', 'light');      // only one of the two forms: not counted
  await go('damWater', 'potential');  // a new right answer opens the campfire again
  await go('battery', 'electrical');
  await go('campfire', 'both');
  await waitAll(page, 'p6-energy-forms', ['try-two', 'try-five']);
};

D['p6-energy-saving'] = async function (page) {
  const go = async (device, useful, waste) => {
    await tap(page, '[data-role="dev-' + device + '"]');
    await tap(page, '[data-role="useful-' + useful + '"]');
    await tap(page, '[data-role="waste-' + waste + '"]');
  };
  await go('ledLamp', 'light', 'heat');
  await go('fan', 'kinetic', 'heat');
  await waitTask(page, 'try-two');
  await go('electricStove', 'thermal', 'none');  // wrong waste: not counted
  await go('incandescent', 'light', 'heat');     // a new right answer opens the stove again
  await go('electricStove', 'thermal', 'heat');
  await waitAll(page, 'p6-energy-saving', ['try-two', 'try-all']);
};

module.exports = D;

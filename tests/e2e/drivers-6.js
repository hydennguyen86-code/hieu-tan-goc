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
  const jump = async () => { await tap(page, '[data-role="go"]'); await page.waitForTimeout(200); await enabled(page, '[data-role="go"]'); };
  // start −3, add, −4: two negatives
  await tap(page, '[data-role="reset"]');
  await jump();
  // (−5) + 3: start −3 -> −5, second −4 -> 3
  await taps(page, '[data-role="start-down"]', 2);
  await taps(page, '[data-role="b-up"]', 7);
  await jump();
  // 4 − (−3): start −5 -> 4, subtract, second 3 -> −3
  await taps(page, '[data-role="start-up"]', 9);
  await pick(page, 'op', '-');
  await taps(page, '[data-role="b-down"]', 6);
  await jump();
  // thermometer: −2 °C, drop 4 °C
  await pick(page, 'mode', 'thermo');
  await taps(page, '[data-role="start-down"]', 6);
  await pick(page, 'op', '-');
  await taps(page, '[data-role="b-up"]', 7);
  await jump();
  await waitAll(page, 'm6-integers', ['same', 'diff', 'sub', 'thermo']);
};

D['m6-symmetry'] = async function (page) {
  const fold = async (n) => { await tap(page, '[data-role="lines"] button[data-line="' + n + '"]'); await page.locator(EX + '[data-role="lines"] button[data-line="' + n + '"][data-ok]').waitFor({ timeout: 5000 }); };
  const turn = async () => { await tap(page, '[data-role="turn"]'); await page.locator(EX + '[data-role="center"]').waitFor({ timeout: 5000 }); };
  await tap(page, '[data-role="shapes"] [data-shape="rect"]');
  for (const n of ['1', '2', '3', '4']) await fold(n);
  await tap(page, '[data-role="shapes"] [data-shape="square"]');
  for (const n of ['1', '2', '3', '4']) await fold(n);
  await tap(page, '[data-role="shapes"] [data-shape="para"]');
  await fold('1'); await turn();
  await tap(page, '[data-role="letters"] [data-shape="N"]');
  await fold('1'); await turn();
  await waitAll(page, 'm6-symmetry', ['rectdiag', 'square-4', 'para', 'letter-n']);
};

D['m6-percent'] = async function (page) {
  // 10% -> 20% -> 25%, then a = 80
  await tap(page, '[data-role="m-plus10"]');
  await taps(page, '[data-role="m-plus1"]', 5);
  await waitTask(page, 'grid');
  await pick(page, 'whole', '80');
  await pick(page, 'mode', 'sale');
  await pick(page, 'price', '100000');
  await pick(page, 'off', '20');
  await tap(page, '[data-role="raise"]');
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
    await read();
    await waitTask(page, kind);
  }
  await tap(page, '[data-role="new"]');   // another thermometer (maybe one with marks below 0 °C)
  await read();
  await waitAll(page, 'p6-measuring', ['ruler', 'scale', 'thermo']);
};

D['c6-states'] = async function (page) {
  // heat the ice from −20 °C all the way to vapour, then cool it back
  for (let i = 0; i < 40 && await page.locator(EX + '[data-role="heat"]:not([disabled])').count(); i++) await tap(page, '[data-role="heat"]');
  for (let i = 0; i < 12 && await page.locator(EX + '[data-role="cool"]:not([disabled])').count(); i++) await tap(page, '[data-role="cool"]');
  await waitAll(page, 'c6-states', ['plateau', 'evaporate', 'boil', 'gas', 'cool']);
};

D['c6-oxygen-air'] = async function (page) {
  const burn = async (size) => {
    await pick(page, 'size', size);
    await tap(page, '[data-role="cover"]');
    await page.locator(EX + '[data-role="jar-out"][data-phase="out"]').waitFor({ timeout: 15000 });
  };
  await burn('250');
  await waitTask(page, 'burn');
  await burn('500');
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
  await build('animal', ['membrane', 'cytoplasm', 'nucleus', 'mito']);
  await waitTask(page, 'animal');
  await pick(page, 'parts', 'chloro'); await tap(page, '[data-role="check"]');   // a chloroplast in an animal cell
  await build('plant', ['membrane', 'cytoplasm', 'nucleus', 'mito', 'chloro', 'vacuole', 'wall']);
  await build('bacteria', ['membrane', 'cytoplasm', 'nucleoid']);
  await pick(page, 'view', 'size');
  await pick(page, 'size', 'bacteria');
  await pick(page, 'size', 'egg');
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
  // game 2: a vague question is refused, then split with real features until every group has one animal
  await pick(page, 'view', 'build');
  await pick(page, 'traits', 'big');
  await waitTask(page, 'vague');
  for (let round = 0; round < 8 && !(await checked(page, 'build')); round++) {
    for (const t of ['legs', 'wings', 'feathers', 'fur', 'fins']) {
      if (await page.locator(EX + '[data-role="traits"] [data-value="' + t + '"]:not([disabled])').count()) await pick(page, 'traits', t);
    }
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
  // the widget has no data-role: buttons are found by their text, as a child reads them
  const btn = (re) => page.locator(EX + '.wk-btn').filter({ hasText: re }).first();
  await btn(/Hàng trăm/).click();
  await waitTask(page, 'inspect');
  await page.locator(EX + '.wk-btn').getByText('+1', { exact: true }).first().click();
  await btn(/Số La Mã/).click();
  await page.locator(EX + '.wk-btn').getByText('19', { exact: true }).first().click();
  await waitAll(page, 'm6-sets', ['inspect', 'change-digit', 'roman']);
};

/** A button inside the explore step found by its (Vietnamese) text, for widgets without data-role. */
const byText = (page, re, sel) => page.locator(EX + (sel || 'button')).filter({ hasText: re }).first();
/** One arrow key on a range input; the widget redraws itself on every input, so focus the (new) slider each time. */
async function nudge(page, sel, key, n) {
  for (let i = 0; i < (n || 1); i++) { await page.locator(EX + sel).first().focus(); await page.keyboard.press(key); }
}

D['m6-shapes'] = async function (page) {
  await nudge(page, 'input[type="range"]', 'ArrowRight');          // resize the rectangle
  await waitTask(page, 'resize-rect');
  await byText(page, /Hình bình hành/).click();
  await byText(page, /Cắt ghép thành hình chữ nhật/).click();
  await waitAll(page, 'm6-shapes', ['resize-rect', 'switch-para', 'cut-move']);
};

D['m6-lines'] = async function (page) {
  // M starts at 3 cm on AB: 3.5 (on the segment), then 5 (the midpoint), then 0.5 cm above it (MA = MB, off the line)
  await nudge(page, 'input[data-k="mx"]', 'ArrowRight');
  await waitTask(page, 'on-segment');
  await nudge(page, 'input[data-k="mx"]', 'ArrowRight', 3);
  await waitTask(page, 'find-midpoint');
  await nudge(page, 'input[data-k="my"]', 'ArrowRight');
  await waitAll(page, 'm6-lines', ['on-segment', 'find-midpoint', 'off-line']);
};

D['m6-data'] = async function (page) {
  // every bar starts at 4, a press is ±2: 12, 20, 16, 8
  const ups = [4, 8, 6, 2];
  for (let i = 0; i < 4; i++) await taps(page, '[data-role="inc-' + i + '"]', ups[i]);
  await tap(page, '[data-role="check"]');
  await waitTask(page, 'build-bars');
  await tap(page, '[data-role="diff-1"]');   // Tổ 2: 20 = 8 + 12
  await waitAll(page, 'm6-data', ['build-bars', 'read-diff']);
};

D['p6-sun-solar-system'] = async function (page) {
  // start: Kim, Thuỷ, Trái Đất, Hoả, Thổ, Mộc, … -> move Kim tinh down once and Thổ tinh down once
  const down = (row) => page.locator(EX + '.p6ss-row').nth(row).locator('button').filter({ hasText: /Xuống/ }).click();
  await down(0);
  await waitTask(page, 'try-move');
  await down(4);
  await byText(page, /Kiểm tra thứ tự/).click();
  await waitAll(page, 'p6-sun-solar-system', ['try-move', 'solve-order']);
};

D['p6-magnifier-microscope'] = async function (page) {
  for (const re of [/Chọn vật kính/, /Bật công tắc đèn/, /Đặt tiêu bản/, /Nhìn thị kính/, /Vặn ốc nhỏ/]) await byText(page, re).click();
  await byText(page, /Kiểm tra thứ tự/).click();
  await waitAll(page, 'p6-magnifier-microscope', ['p6mm-t1', 'p6mm-t2']);
};

D['b6-cell-division'] = async function (page) {
  const press = async (role) => { await enabled(page, '[data-role="' + role + '"]'); await tap(page, '[data-role="' + role + '"]'); };
  // grow twice (the cell stops growing), then divide; grow + divide until 3 divisions (each division shows two stages)
  await press('grow'); await press('grow');
  await waitTask(page, 'grow-limit');
  await press('divide');
  await waitTask(page, 'first-split');
  for (let i = 0; i < 2; i++) { await press('grow'); await press('divide'); }
  await waitTask(page, 'three');
  // quick quiz: 100 cells need 7 divisions (2⁷ = 128, 2⁶ = 64)
  await pick(page, 'view', 'quiz');
  await taps(page, '[data-role="k-plus"]', 7);
  await tap(page, '[data-role="check"]');
  await waitAll(page, 'b6-cell-division', ['grow-limit', 'first-split', 'three', 'reach']);
};

D['b6-lab-field'] = async function (page) {
  // the yes/no key: moss (no vessels), fern (vessels, no seeds), gymnosperm (seeds, no fruit), angiosperm (fruit)
  const answer = async (q, yes) => {
    const row = page.locator(EX + 'span').filter({ hasText: q }).first().locator('xpath=ancestor::div[1]');
    await row.locator('button').filter({ hasText: yes ? /Có/ : /Không/ }).first().click();
  };
  const Q1 = /^1\. Thân cây/, Q2 = /^2\. Cây có tạo hạt/, Q3 = /^3\. Cây có hoa/;
  await answer(Q1, false);
  await waitTask(page, 'b6lf-t1');
  await answer(Q1, true); await answer(Q2, false);
  await answer(Q2, true); await answer(Q3, false);
  await answer(Q3, true);
  await waitAll(page, 'b6-lab-field', ['b6lf-t1', 'b6lf-t2']);
};

D['b6-organisms'] = async function (page) {
  // cards are shown as: Cơ quan, Tế bào, Cơ thể, Mô, Hệ cơ quan; tap them from the smallest level to the largest
  const cards = page.locator(EX + '.b6or-wrap > .wk-seg').first().locator('button');
  for (const i of [1, 3, 0, 4, 2]) await cards.nth(i).click();
  await waitAll(page, 'b6-organisms', ['start-order', 'full-order']);
};

D['m6-angles'] = async function (page) {
  // 45° -> 90° (9 steps of 5°), then 95° (obtuse), then the end of the slider: 180°
  await nudge(page, 'input[data-k="deg"]', 'ArrowRight', 9);
  await waitTask(page, 'make-right');
  await nudge(page, 'input[data-k="deg"]', 'ArrowRight');
  await nudge(page, 'input[data-k="deg"]', 'End');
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
  // Bài 1: 20 − (12 − 5 + 3): a minus before the bracket flips every sign inside
  const terms = () => page.locator(EX + '.wk-row').filter({ hasText: /Chạm số hạng/ }).first().locator('button');
  for (let i = 0; i < 3; i++) await terms().nth(i).click();
  await byText(page, /Kiểm tra kết quả/).click();
  await waitTask(page, 'minus-bracket');
  // Bài 3: a plus before the bracket keeps the signs
  await byText(page, /Bài 3/).click();
  await byText(page, /Kiểm tra kết quả/).click();
  await byText(page, /Ước số nguyên/).click();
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

module.exports = D;

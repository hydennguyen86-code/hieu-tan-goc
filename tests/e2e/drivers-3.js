/* [Opus] Explore-step drivers for the grade-3 lessons (Toán 3 + Khoa học 3) that the generic explorer (explore-auto.js)
 * or the older sonnet drivers cannot finish. Each driver D[id] = async (page, vp) plays the widget like a child, with
 * REAL input only (clicks and taps on buttons and SVG parts, arrow keys on sliders); it never sets a task checkbox and
 * never calls widget code that changes state. Some drivers READ a widget's pure model (answers, target cells) to decide
 * what to tap. Each ends by waiting until every auto task of the lesson is ticked by the widget itself.
 * Style and helpers follow tests/e2e/drivers-89.js. Loaded by tests/e2e/grade89.js (--grade=3).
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
/** Scroll the explore-step SVG with this viewBox to the middle of the screen (as a child would) and return it. */
async function svgOf(page, viewBox) {
  const loc = page.locator(EX + 'svg[viewBox="' + viewBox + '"]').first();
  await loc.waitFor({ state: 'visible' });
  await loc.evaluate((s) => s.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(50);
  return loc;
}
/** Screen point of viewBox point (x, y) of svg; throws if something else covers it or it is off-screen. */
async function svgXY(svg, x, y, what) {
  const r = await svg.evaluate((s, p) => {
    const m = s.getScreenCTM(), sx = m.a * p.x + m.c * p.y + m.e, sy = m.b * p.x + m.d * p.y + m.f;
    const top = document.elementFromPoint(sx, sy);
    return { x: sx, y: sy, inside: !!top && (top === s || s.contains(top)), vw: innerWidth, vh: innerHeight };
  }, { x, y });
  if (r.x < 0 || r.y < 0 || r.x > r.vw || r.y > r.vh) throw new Error((what || 'point') + ' is off-screen at ' + Math.round(r.x) + ',' + Math.round(r.y));
  if (!r.inside) throw new Error((what || 'point') + ' is covered by another element at ' + Math.round(r.x) + ',' + Math.round(r.y));
  return r;
}
async function svgTap(page, svg, x, y, what) { const p = await svgXY(svg, x, y, what); await page.mouse.click(p.x, p.y); }
/** Range input: tap its thumb, then arrow keys until it shows `target` (each key press is a real input event). */
async function slideTo(page, range, target) {
  await range.scrollIntoViewIfNeeded();
  const f = await range.evaluate((r) => (r.value - r.min) / (r.max - r.min));
  const box = await range.boundingBox();
  await page.mouse.click(box.x + 8 + f * (box.width - 16), box.y + box.height / 2);
  for (let k = 0; k < 60; k++) {
    const v = +(await range.inputValue());
    if (v === target) return;
    await range.press(v < target ? 'ArrowRight' : 'ArrowLeft');
  }
  throw new Error('slider never reached ' + target);
}

/** Press a button again and again while it is enabled (at most `max` times). */
async function tapWhileEnabled(page, sel, max) {
  for (let k = 0; k < (max || 20) && await page.locator(EX + sel + ':not([disabled])').count(); k++) await tap(page, sel);
}
/** Column calculator "Con tự làm": tap the digit pad buttons for each written digit, in order; a step given as a
 *  string of 2+ digits (the whole total of the last × column) is tapped digit by digit, then "Viết". */
async function padWrite(page, steps) {
  for (const s of steps) {
    if (s.length > 1 || await page.locator(EX + '[data-role="pad-write"]').count()) {
      for (const ch of s) await tap(page, '[data-role="pad"] [data-digit="' + ch + '"]');
      await tap(page, '[data-role="pad-write"]');
    } else await tap(page, '[data-role="pad"] [data-digit="' + s + '"]');
  }
}

/** Visible text of an element inside the explore step. */
const textOf = (page, sel) => page.locator(EX + sel).first().innerText();

const D = {};

/* ---- Toán 3: perimeter, money, clock, measures, tables ---- */

/* Rect lab: sliders to 5 × 3 (area 15), then 3 × 3 (a square); rope mode, sides 1, 2 and 3 cm (three different shapes:
 * 4 and 5 cm would repeat 2 × 4 and 1 × 5). */
D['m3-perimeter-area'] = async function (page) {
  await slideTo(page, page.locator(EX + 'input[data-role="w"]'), 5);
  await waitTask(page, 'area');
  await slideTo(page, page.locator(EX + 'input[data-role="w"]'), 3);
  await waitTask(page, 'square');
  await pick(page, 'mode', 'rope');
  for (const w of [1, 2, 3]) await pick(page, 'rope-w', String(w));
  await waitAll(page, 'm3-perimeter-area', ['area', 'square', 'rope']);
};

/* Shop: pencils 35 000 paid with 20 000 + 10 000 + 5 000 (fewest), then 3 × 10 000 + 5 000 (a second way);
 * bread and notebook (27 000) paid with one 50 000 note; Exchange: 10 000 -> 1 000, then 50 000 -> 10 000. */
D['m3-money'] = async function (page) {
  const note = (d) => tap(page, '[data-role="wallet"] [data-den="' + d + '"]');
  await pick(page, 'view', 'shop'); await pick(page, 'item', '4');
  for (const d of [20000, 10000, 5000]) await note(d);
  await waitTask(page, 'fewest');
  await tap(page, '[data-role="clear"]');
  for (const d of [10000, 10000, 10000, 5000]) await note(d);
  await waitTask(page, 'two-ways');
  await pick(page, 'item', '3'); await note(50000);
  await waitTask(page, 'change');
  await pick(page, 'view', 'exchange');
  await pick(page, 'big', '10000'); await pick(page, 'small', '1000');
  await pick(page, 'big', '50000'); await pick(page, 'small', '10000');
  await waitAll(page, 'm3-money', ['fewest', 'two-ways', 'change', 'exchange']);
};

/* Clock (starts 7:00): +1 h and 9 × +5 min = 8:45; back to 6:30 (the minute hand has moved 60 min by then);
 * "From noon" turns it into 18:30, then −3 h and −10 min = 15:20. */
D['m3-clock'] = async function (page) {
  await tap(page, '[data-role="hour-plus"]'); await taps(page, '[data-role="min-plus5"]', 9);
  await waitTask(page, 'set845');
  await taps(page, '[data-role="hour-minus"]', 2); await taps(page, '[data-role="min-minus5"]', 3);
  await waitTask(page, 'half630'); await waitTask(page, 'hourmove');
  await pick(page, 'period', '1');
  await taps(page, '[data-role="hour-minus"]', 3); await taps(page, '[data-role="min-minus5"]', 2);
  await waitAll(page, 'm3-clock', ['set845', 'set320', 'half630', 'hourmove']);
};

/* Kitchen lab: ruler, eraser read as 42 mm and checked; balance, sugar 700 g = 500 + 200; jug to 250 ml;
 * thermometer, melting ice 0 °C and classroom 30 °C. */
D['m3-measure'] = async function (page) {
  await tap(page, '[data-role="tab-ruler"]'); await tap(page, '[data-role="obj-eraser"]'); await tap(page, '[data-role="fine-mm"]');
  await taps(page, '[data-role="ans-p10"]', 4); await taps(page, '[data-role="ans-p1"]', 2);
  await tap(page, '[data-role="ruler-check"]');
  await waitTask(page, 'eraser');
  await tap(page, '[data-role="tab-balance"]'); await tap(page, '[data-role="item-sugar"]');
  await tap(page, '[data-role="weight-500"]'); await tap(page, '[data-role="weight-200"]');
  await waitTask(page, 'balance');
  await tap(page, '[data-role="tab-jug"]');
  await taps(page, '[data-role="jug-p100"]', 2); await tap(page, '[data-role="jug-p50"]');
  await waitTask(page, 'jug');
  await tap(page, '[data-role="tab-thermo"]');
  await tap(page, '[data-role="thermo-s-ice"]'); await tap(page, '[data-role="thermo-opt-0"]');
  await tap(page, '[data-role="thermo-s-room"]'); await tap(page, '[data-role="thermo-opt-30"]');
  await waitAll(page, 'm3-measure', ['eraser', 'balance', 'jug', 'thermo']);
};

/* Fruit table: tap Apples/Morning, both Banana cells, "Afternoon total"; Tally mode: tap every fruit of the morning tray,
 * then of the afternoon tray (each fruit tapped at its body, viewBox y = 42, where the banana crescent is filled too). */
D['m3-data-tables'] = async function (page) {
  for (const [fruit, time] of [['apple', 0], ['banana', 0], ['banana', 1]]) await tap(page, '[data-role="data-cell"][data-fruit="' + fruit + '"][data-time="' + time + '"]');
  await tap(page, '[data-role="data-total"][data-time="1"]');
  await waitTask(page, 'read-cell'); await waitTask(page, 'compare-row'); await waitTask(page, 'total-column');
  await pick(page, 'mode', 'tally');
  for (const tray of ['0', '1']) {
    await pick(page, 'tray', tray);
    const svg = await svgOf(page, '0 0 560 78');
    const n = await svg.locator('[data-role="fruit-item"]').count();
    for (let i = 0; i < n; i++) await svgTap(page, svg, 32 + i * 54, 42, 'fruit ' + i);
  }
  await waitAll(page, 'm3-data-tables', ['read-cell', 'compare-row', 'total-column', 'tally-morning', 'tally-afternoon']);
};

/* Books table: a wrong first tap (must not tick), then the greatest and smallest cells; sort the three statements
 * (box read from the widget's pure model); "Change data", then tap the new greatest. */
D['m3-data-compare'] = async function (page) {
  const M = (fn, ...a) => page.evaluate(([f, args]) => { const m = KL.widgets['m3-data-compare/compare-table'].model; return m[f](...args); }, [fn, a]);
  const set0 = await page.evaluate(() => KL.widgets['m3-data-compare/compare-table'].model.SETS[0]);
  const hi = await M('maxIndex', set0), lo = await M('minIndex', set0);
  await tap(page, '[data-role="dc-cell"][data-row="' + lo + '"]');
  if (await checked(page, 'max-min')) throw new Error('m3-data-compare: a wrong cell ticked a task');
  await tap(page, '[data-role="dc-cell"][data-row="' + hi + '"]');
  await tap(page, '[data-role="dc-cell"][data-row="' + lo + '"]');
  await waitTask(page, 'max-min');
  for (const c of ['most', 'false', 'guess']) {
    await tap(page, '[data-role="dc-card"][data-card="' + c + '"]');
    await tap(page, '[data-role="dc-box"][data-box="' + (await M('boxOf', 0, c)) + '"]');
  }
  await waitTask(page, 'sort');
  await tap(page, '[data-role="dc-change"]');
  const set1 = await page.evaluate(() => KL.widgets['m3-data-compare/compare-table'].model.SETS[1]);
  await tap(page, '[data-role="dc-cell"][data-row="' + (await M('maxIndex', set1)) + '"]');
  await waitAll(page, 'm3-data-compare', ['max-min', 'sort', 'new-max']);
};

/* Predict from the contents of the box, draw six times from a mixed box, then build all three boxes. */
D['m3-chance'] = async function (page) {
  async function guess(box, color, kind) {
    await pick(page, 'box', box);
    await pick(page, 'color', color);
    await pick(page, 'guess', kind);
  }
  const feedback = (role, marker) => page.locator(EX + '[data-role="' + role + '"] [' + marker + ']');
  const tweak = (role, color) => tap(page, '[data-role="' + role + '"][data-color="' + color + '"]');
  const drawOff = () => page.locator(EX + '[data-role="draw"]').isDisabled();
  const tally = async () => (await page.locator(EX + '[data-role="tally"]').innerText()).replace(/\s+/g, ' ');
  const SAYS = /chắc chắn|có thể|không thể|không bao giờ|certain|possible|never/i;   // a conclusion about the event

  await pick(page, 'view', 'guess');
  // predict first (review of PR #45): before a guess "Bốc thử" is off and the tally gives no conclusion
  await pick(page, 'box', 'B');
  if (!(await drawOff())) throw new Error('m3-chance: "Bốc thử" must be off before a guess');
  if (SAYS.test(await tally())) throw new Error('m3-chance: the tally tells the answer before a guess: ' + await tally());
  for (const [box, color, kind, error] of [
    ['C', 'blue', 'impossible', 'few'],
    ['C', 'red', 'certain', 'many'],
    ['B', 'yellow', 'possible', 'not-there']
  ]) {
    await guess(box, color, kind);
    await feedback('msg', 'data-oops="' + error + '"').waitFor();
  }
  // a wrong guess still lets the child test it; a new colour clears the picks and needs a new guess
  await taps(page, '[data-role="draw"]', 2);
  if (!/Bốc 2 lần/.test(await tally())) throw new Error('m3-chance: the tally should count the picks, got ' + await tally());
  await pick(page, 'color', 'blue');
  if (!(await drawOff())) throw new Error('m3-chance: a new colour must need a new guess before picking');
  if (SAYS.test(await tally())) throw new Error('m3-chance: after changing colour the old picks still talk: ' + await tally());
  for (const [box, color, kind] of [
    ['A', 'red', 'certain'], ['B', 'yellow', 'impossible'], ['C', 'blue', 'possible']
  ]) {
    await guess(box, color, kind);
    await feedback('msg', 'data-right').waitFor();
    await waitTask(page, kind);
  }
  await taps(page, '[data-role="draw"]', 6);
  await waitTask(page, 'draw');
  if (!/Bốc 6 lần/.test(await tally())) throw new Error('m3-chance: after 6 picks the tally explains, got ' + await tally());

  // "Con tự xếp hộp": every job starts from a box that does not do it, so "Kiểm tra" right away names the mistake
  await pick(page, 'view', 'self');
  const n = async (c) => +(await page.locator(EX + '[data-role="n"][data-color="' + c + '"]').innerText());
  for (const [job, start, oops, fix] of [
    ['0', [2, 1, 0], 'others', [['less', 'red'], ['less', 'red']]],
    ['1', [2, 1, 1], 'has', [['less', 'yellow']]],
    ['2', [3, 0, 0], 'only', [['more', 'blue']]]
  ]) {
    await pick(page, 'job', job);
    const got = [await n('red'), await n('blue'), await n('yellow')];
    if (got.join() !== start.join()) throw new Error('m3-chance: job ' + job + ' should start with ' + start + ', got ' + got);
    await tap(page, '[data-role="check-box"]');
    await feedback('self-msg', 'data-oops="' + oops + '"').waitFor();
    for (const [role, color] of fix) await tweak(role, color);
    await tap(page, '[data-role="check-box"]');
    await feedback('self-msg', 'data-right').waitFor();
  }
  await waitAll(page, 'm3-chance', ['certain', 'impossible', 'possible', 'draw', 'self']);
};


/* ---- Toán 3: numbers and column operations to 100 000 ---- */

/* Block lab: 10 ones -> trade up; build 2 005 from 0; 9 999 + 1 then trade all the way up; round 4 350 to hundreds. */
D['m3-numbers-10000'] = async function (page) {
  await pick(page, 'view', 'blocks');
  await pick(page, 'preset', '0'); await pick(page, 'place', 'ones');
  await taps(page, '[data-role="plus"]', 10); await tap(page, '[data-role="trade-up"]');
  await waitTask(page, 'trade');
  await pick(page, 'preset', '0');
  await pick(page, 'place', 'thousands'); await taps(page, '[data-role="plus"]', 2);
  await pick(page, 'place', 'ones'); await taps(page, '[data-role="plus"]', 5);
  await waitTask(page, 'build-2005');
  await pick(page, 'preset', '9999'); await pick(page, 'place', 'ones'); await tap(page, '[data-role="plus"]');
  await tapWhileEnabled(page, '[data-role="trade-up"]', 6);      // the widget moves to the next full place itself
  await waitTask(page, 'ten-thousand');
  await pick(page, 'view', 'round'); await pick(page, 'round-preset', '4350'); await pick(page, 'to', '100');
  await tap(page, '[data-role="round"]');
  await waitAll(page, 'm3-numbers-10000', ['trade', 'build-2005', 'ten-thousand', 'round-4350']);
};

/* Column calculator: first example of each operation (each has a carry / borrow / quotient 0), "Hiện hết", then "Thử lại". */
D['m3-ops-10000'] = async function (page) {
  for (const op of ['+', '-', 'x', ':']) {
    await pick(page, 'op', op); await pick(page, 'example', '0');
    await tap(page, '[data-role="all"]');
    if (op === '+') await tap(page, '[data-role="check"]');
  }
  await waitAll(page, 'm3-ops-10000', ['add', 'sub', 'mul', 'div', 'check']);
};

/* Place-value cards: 10 thousand cards -> trade; build 30 050; 99 999 + 1 and trade up; compare a pair to the end; round 46 700. */
D['m3-numbers-100000'] = async function (page) {
  await pick(page, 'view', 'cards');
  await pick(page, 'preset', '0'); await pick(page, 'place', 'thousands');
  await taps(page, '[data-role="plus"]', 10); await tap(page, '[data-role="trade-up"]');
  await waitTask(page, 'trade');
  await pick(page, 'preset', '0');
  await pick(page, 'place', 'tenThousands'); await taps(page, '[data-role="plus"]', 3);
  await pick(page, 'place', 'tens'); await taps(page, '[data-role="plus"]', 5);
  await waitTask(page, 'build-30050');
  await pick(page, 'preset', '99999'); await pick(page, 'place', 'ones'); await tap(page, '[data-role="plus"]');
  await tapWhileEnabled(page, '[data-role="trade-up"]', 8);
  await waitTask(page, 'hundred-thousand');
  await pick(page, 'view', 'compare'); await pick(page, 'pair', '0');
  await tapWhileEnabled(page, '[data-role="cmp-step"]', 8);
  await waitTask(page, 'compare');
  await pick(page, 'view', 'round'); await pick(page, 'round-preset', '46700'); await pick(page, 'to', '10000');
  await tap(page, '[data-role="round"]');
  await waitAll(page, 'm3-numbers-100000', ['trade', 'build-30050', 'hundred-thousand', 'compare', 'round-46700']);
};

/* Columns to 100 000: 47 386 + 25 748 shown, "Thử lại"; 50 000 − 18 735 shown; "Con tự làm" writes 47 386 + 25 748 digit by
 * digit on the pad (ones first; the last column writes its whole total); story mode: right operation for 3 problems. */
D['m3-ops-100000'] = async function (page) {
  await pick(page, 'view', 'calc'); await pick(page, 'who', 'machine');
  await pick(page, 'op', '+'); await pick(page, 'example', '0'); await tap(page, '[data-role="all"]');
  await tap(page, '[data-role="check"]');
  await pick(page, 'op', '-'); await pick(page, 'example', '0'); await tap(page, '[data-role="all"]');
  await waitTask(page, 'sub-zero');
  await pick(page, 'op', '+'); await pick(page, 'example', '0'); await pick(page, 'who', 'self');
  const sum = String(47386 + 25748);                         // 73 134: ones, tens, hundreds, thousands, then "7" in the last column
  await padWrite(page, sum.split('').reverse().slice(0, 4).concat(sum.slice(0, sum.length - 4)));
  await waitTask(page, 'self');
  await pick(page, 'view', 'story');
  for (const [id, op] of [['join', 'plus'], ['take', 'minus'], ['more', 'plus']]) { await pick(page, 'story', id); await tap(page, '[data-role="pick-' + op + '"]'); }
  await waitAll(page, 'm3-ops-100000', ['add', 'sub-zero', 'check', 'self', 'story']);
};

/* × and : to 100 000: 21 427 × 3 shown; 36 248 : 4 (quotient has a 0); 17 435 : 4 (remainder 3);
 * "Con tự làm" on 21 427 × 3 (last column writes its whole total and "Viết"); story mode: right operation for 3 problems. */
D['m3-muldiv-100000'] = async function (page) {
  await pick(page, 'view', 'calc'); await pick(page, 'who', 'machine');
  await pick(page, 'op', 'x'); await pick(page, 'example', '0'); await tap(page, '[data-role="all"]');
  await pick(page, 'op', ':'); await pick(page, 'example', '0'); await tap(page, '[data-role="all"]');
  await pick(page, 'example', '2'); await tap(page, '[data-role="all"]');
  await pick(page, 'op', 'x'); await pick(page, 'example', '0'); await pick(page, 'who', 'self');
  const prod = String(21427 * 3);                            // 64 281: four single digits from the ones, then the whole "6"
  await padWrite(page, prod.split('').reverse().slice(0, 4).concat(prod.slice(0, prod.length - 4)));
  await waitTask(page, 'self');
  await pick(page, 'view', 'story');
  for (const [id, op] of [['times', 'times'], ['share', 'divide'], ['groups', 'divide']]) { await pick(page, 'story', id); await tap(page, '[data-role="pick-' + op + '"]'); }
  await waitAll(page, 'm3-muldiv-100000', ['mul', 'div-zero', 'rem', 'self', 'story']);
};


/* Expressions: 2 000 + 3 000 × 2, first a WRONG tap on "+" (the widget shows 10 000), then × and + (8 000: mixed + compare);
 * 10 000 − 4 000 + 2 000 from the left (left-right); (2 000 + 3 000) × 2, brackets then × (brackets). The operation to tap
 * is read from the widget's pure model (nextAt), the taps are real clicks on the sign buttons. */
D['m3-expressions'] = async function (page) {
  const opAt = (at) => tap(page, '[data-role="board"] [data-role="op"][data-at="' + at + '"]');
  async function solve(example) {
    for (let k = 0; k < 6; k++) {
      const at = await page.evaluate((ex) => {
        const M = KL.widgets['m3-expressions/order-lab'].model, btns = document.querySelectorAll('.step-body[data-step="explore"] [data-role="board"] [data-role="op"]');
        if (!btns.length) return -1;
        return M.nextAt(M.tokenize(document.querySelector('.step-body[data-step="explore"] [data-role="board"]').getAttribute('data-expr')));
      }, example);
      if (at < 0) return;
      await opAt(at);
    }
  }
  await pick(page, 'expr', '0');
  await opAt(1);                                             // "+" first: the wrong order
  const shown = await page.locator(EX + '[data-role="wrong"]').getAttribute('data-value');
  if (shown !== '10000') throw new Error('m3-expressions: the wrong order should show 10 000, got ' + shown);
  await solve(0);
  await waitAll(page, 'm3-expressions', ['mixed', 'compare']);
  await pick(page, 'expr', '2'); await solve(2);
  await pick(page, 'expr', '4'); await solve(4);
  await waitAll(page, 'm3-expressions', ['mixed', 'left-right', 'brackets', 'compare']);
};

/* Mental maths lab: set view, operation and the two numbers with the buttons, then tap the answer with the right number of zeros
 * (2 000 + 5 000 on the number line, 2 000 × 3, 8 000 : 4); one wrong answer first (one zero too many). */
D['m3-mental-math'] = async function (page) {
  async function play(view, op, a, b, value) {
    await pick(page, 'view', view); await pick(page, 'op', op); await pick(page, 'a', String(a)); await pick(page, 'b', String(b));
    await pick(page, 'answer', String(value));
  }
  await pick(page, 'view', 'line'); await pick(page, 'op', '+'); await pick(page, 'a', '2'); await pick(page, 'b', '5');
  await pick(page, 'answer', '70000');
  const wrong = await page.locator(EX + '[data-role="answer"] [data-value="70000"]').getAttribute('data-state');
  if (wrong !== 'wrong') throw new Error('m3-mental-math: 70 000 should be marked wrong');
  await pick(page, 'answer', '7000');
  await play('cards', '×', 2, 3, 6000);
  await play('cards', ':', 8, 4, 2000);
  await waitAll(page, 'm3-mental-math', ['add', 'mul', 'div']);
};

/* ---- Khoa học 3 (plants, animals, digestion, climate) and Roman numerals ---- */

/* Plant lab: game 1, pick each part card and tap its "?" on the plant; game 2, change ONE thing for plant B
 * (no water / dark / poor sand / flooded) and skip days until the change shows. */
D['s3-plant-parts'] = async function (page) {
  await pick(page, 'view', 'build');
  for (const p of ['root', 'stem', 'leaf', 'flower', 'fruit']) { await tap(page, '[data-card="' + p + '"]'); await tap(page, 'svg [data-slot="' + p + '"]'); }
  await waitTask(page, 'build');
  await pick(page, 'view', 'grow');
  await pick(page, 'water', 'none'); await tap(page, '[data-role="skip"]'); await waitTask(page, 'dry');        // day 3
  await pick(page, 'water', 'ok'); await pick(page, 'light', 'off'); await taps(page, '[data-role="skip"]', 3); await waitTask(page, 'dark');   // day 9
  await pick(page, 'light', 'on'); await pick(page, 'soil', 'sand'); await taps(page, '[data-role="skip"]', 4); await waitTask(page, 'minerals'); // day 12
  await pick(page, 'soil', 'good'); await pick(page, 'water', 'flood'); await taps(page, '[data-role="skip"]', 2);   // day 6
  await waitAll(page, 's3-plant-parts', ['build', 'dry', 'dark', 'minerals', 'too-much']);
};

/* Animal sort: look at the snake and 3 more; sort all 10 by covering, then by way of moving
 * (tap an animal, then try the groups until it sticks). */
D['s3-animal-parts'] = async function (page) {
  for (const a of ['snake', 'cat', 'fish', 'turtle']) await tap(page, '[data-animal="' + a + '"]');
  await waitTask(page, 'snake'); await waitTask(page, 'look');
  for (const by of ['covering', 'moves']) {
    await pick(page, 'by', by);
    const animals = await page.locator(EX + '[data-animal]').evaluateAll((bs) => bs.map((b) => b.getAttribute('data-animal')));
    const groups = await page.locator(EX + '[data-group]').evaluateAll((bs) => bs.map((b) => b.getAttribute('data-group')));
    for (const a of animals) {
      await tap(page, '[data-animal="' + a + '"]');
      for (const g of groups) {
        await tap(page, '[data-group="' + g + '"]');
        if (await page.locator(EX + '[data-animal="' + a + '"][data-placed="1"]').count()) break;
      }
    }
    await waitTask(page, by === 'moves' ? 'sort-move' : 'sort-cover');
  }
  await waitAll(page, 's3-animal-parts', ['look', 'snake', 'sort-cover', 'sort-move']);
};

/* Rice trip: "Next stop" to the anus; start again with the glands shown and go to the small intestine;
 * habits game: answer Good / Not good for each card (verdict read from the widget's pure HABITS list), Next card. */
D['s3-digestion'] = async function (page) {
  await pick(page, 'view', 'trip');
  for (let k = 0; k < 10 && await page.locator(EX + '[data-role="next"]:not([disabled])').count(); k++) await tap(page, '[data-role="next"]');
  await waitTask(page, 'stomach'); await waitTask(page, 'small'); await waitTask(page, 'trip');
  await tap(page, '[data-role="reset"]'); await tap(page, '[data-role="glands"]');
  for (let k = 0; k < 6 && !(await checked(page, 'glands')); k++) await tap(page, '[data-role="next"]');
  await pick(page, 'view', 'habits');
  const habits = await page.evaluate(() => KL.widgets['s3-digestion/rice-trip'].model.HABITS.map((x) => ({ vi: x.name.vi, good: x.good })));
  for (let k = 0; k < 20 && !(await checked(page, 'habits')); k++) {
    const name = await textOf(page, '[data-role="habit-name"]');
    const hb = habits.find((x) => name.includes(x.vi));
    await tap(page, hb && !hb.good ? '[data-role="bad"]' : '[data-role="good"]');
    await tap(page, '[data-role="next-card"]');
  }
  await waitAll(page, 's3-digestion', ['stomach', 'small', 'trip', 'glands', 'habits']);
};

/* Globe: tap the 5 zone buttons; move the sunbeam from the equator north to 60°; take each animal to
 * the zone its card belongs to (home read from the pure model); Viet Nam: Northern Hemisphere, then the hot zone. */
D['s3-climate-zones'] = async function (page) {
  await pick(page, 'mode', 'zones');
  for (const z of ['cold-n', 'temp-n', 'hot', 'temp-s', 'cold-s']) await tap(page, '[data-role="zone-buttons"] [data-zone="' + z + '"]');
  await waitTask(page, 'zones');
  await pick(page, 'mode', 'sun'); await taps(page, '[data-role="north"]', 2); await waitTask(page, 'sun');
  await pick(page, 'mode', 'home');
  for (let k = 0; k < 6 && await page.locator(EX + '[data-role="animal"]').count(); k++) {
    const a = await page.locator(EX + '[data-role="animal"]').getAttribute('data-value');
    const z = await page.evaluate((x) => KL.widgets['s3-climate-zones/globe'].model.home(x), a);
    await tap(page, '[data-role="zone-buttons"] [data-zone="' + z + '"]');
  }
  await waitTask(page, 'home');
  await pick(page, 'mode', 'vietnam'); await pick(page, 'hemisphere', 'north');
  await tap(page, '[data-role="globe"] svg [data-zone="hot"]');
  await waitAll(page, 's3-climate-zones', ['zones', 'sun', 'home', 'vietnam']);
};

/* Roman desk: build IV, IX, XIV, XIX with the I V X buttons and Check; clock tab: try the hour options until
 * "Đúng!", then "Next hour" and read a second one. */
D['m3-roman'] = async function (page) {
  await tap(page, '[data-role="tab-desk"]');
  for (const [n, row] of [[4, 'IV'], [9, 'IX'], [14, 'XIV'], [19, 'XIX']]) {
    await pick(page, 'target', String(n));
    for (const s of row) await pick(page, 'symbols', s);
    await tap(page, '[data-role="desk-check"]');
  }
  await waitAll(page, 'm3-roman', ['four', 'nine', 'fourteen', 'nineteen']);
  await tap(page, '[data-role="tab-clock"]');
  for (let r = 0; r < 2; r++) {
    const opts = await page.locator(EX + '[data-role="clock-opt"] button[data-value]').evaluateAll((bs) => bs.map((b) => b.getAttribute('data-value')));
    for (const o of opts) {
      await tap(page, '[data-role="clock-opt"] button[data-value="' + o + '"]');
      if (/Đúng!|Yes!/.test(await textOf(page, '[data-role="clock-msg"]'))) break;
    }
    await tap(page, '[data-role="clock-next"]');
  }
  await waitAll(page, 'm3-roman', ['four', 'nine', 'fourteen', 'nineteen', 'clock']);
};


/* ---- Toán 3 (km, symmetry) and Khoa học 3 (materials, water, static) ---- */

/* Route lab: answer three unit scenes (ant mm, coin mm, yard m, in the widget's fixed order), walk the road to
 * 1 km then 1 km 500 m, fill the millimetre strip with ten +100 mm. */
D['m3-km'] = async function (page) {
  for (const u of ['mm', 'mm', 'm']) {
    await tap(page, '[data-role="unit-opt"][data-value="' + u + '"]');
    await tap(page, '[data-role="scene-next"]');
  }
  await waitTask(page, 'unit');
  await tap(page, '[data-role="tab-road"]');
  await tap(page, '[data-role="road-add1km"]'); await waitTask(page, 'road-1km');
  await taps(page, '[data-role="road-add100"]', 5); await waitTask(page, 'road-1500');
  await tap(page, '[data-role="tab-mm"]');
  await taps(page, '[data-role="mm-add"][data-value="100"]', 10);
  await waitAll(page, 'm3-km', ['unit', 'road-1km', 'road-1500', 'mm-1000']);
};

/* Fold & build: square, then parallelogram, each with every fold line tried; mirror two pictures (the cells to tap
 * are read from the widget's pure model); roll twice with cylinder + sphere; stack with cube, cuboid, cylinder. */
D['m3-symmetry'] = async function (page) {
  for (const shape of ['square', 'parallelogram']) {
    await pick(page, 'shape', shape);
    const ids = await page.locator(EX + '[data-role="line-row"] [data-role="line"]').evaluateAll((bs) => bs.map((b) => b.getAttribute('data-value')));
    for (const id of ids) await tap(page, '[data-role="line"][data-value="' + id + '"]');
  }
  await waitTask(page, 'fold4'); await waitTask(page, 'fold0');
  await tap(page, '[data-role="tab-mirror"]');
  for (let level = 0; level < 2; level++) {
    const cells = await page.evaluate((l) => KL.widgets['m3-symmetry/fold-and-build'].model.mirrorPattern(l).answer, level);
    for (const c of cells) await tap(page, '[data-role="cell"][data-value="' + c + '"]');
    await tap(page, '[data-role="mirror-check"]');
    await tap(page, '[data-role="mirror-next"]');
  }
  await waitTask(page, 'mirror');
  await tap(page, '[data-role="tab-solid"]');
  await pick(page, 'mode', 'roll');
  await tap(page, '[data-role="solid"][data-value="cylinder"]'); await tap(page, '[data-role="solid"][data-value="sphere"]');
  await taps(page, '[data-role="solid-check"]', 2);
  await waitTask(page, 'roll');
  await pick(page, 'mode', 'stack');
  for (const s of ['cube', 'cuboid', 'cylinder']) await tap(page, '[data-role="solid"][data-value="' + s + '"]');
  await tap(page, '[data-role="solid-check"]');
  await waitAll(page, 'm3-symmetry', ['fold4', 'fold0', 'mirror', 'roll', 'stack']);
};

D['m3-shapes-make'] = async function (page) {
  await pick(page, 'tool', 'square'); await pick(page, 'angle', 'B');
  await tap(page, '[data-role="lay"]'); await pick(page, 'verdict', 'yes');
  await waitTask(page, 'right');
  await pick(page, 'tool', 'compass'); await pick(page, 'radius', '4'); await pick(page, 'diam', '8');
  await waitTask(page, 'circle');
  await pick(page, 'tool', 'grid');
  await taps(page, '[data-role="turn"]', 2); await tap(page, '[data-role="place"]');
  await waitTask(page, 'square');
};

/* Material box: for each test pick the samples it asks for and press "Thử mẫu này"; drop all six into water. */
D['s3-materials'] = async function (page) {
  const plan = { push: ['wood', 'rubber'], look: ['glass', 'wood'], drop: ['wood', 'plastic', 'metal', 'glass', 'paper', 'rubber'], warm: ['metal', 'wood'] };
  for (const test of Object.keys(plan)) {
    await pick(page, 'test', test);
    for (const item of plan[test]) { await pick(page, 'item', item); await tap(page, '[data-role="run"]'); }
  }
  await waitAll(page, 's3-materials', ['push', 'look', 'drop', 'warm']);
};

/* Water changer (starts 25 °C, steps of 25 °C): pour into bowl and plate while liquid, cool twice to ice, heat to
 * 10 °C (melts), on to 100 °C (boils), put the lid on while it boils. */
D['s3-states'] = async function (page) {
  await pick(page, 'vessel', 'bowl'); await pick(page, 'vessel', 'plate');
  await waitTask(page, 'shape');
  await taps(page, '[data-role="cool"]', 2); await waitTask(page, 'ice');
  await tap(page, '[data-role="heat"]'); await waitTask(page, 'melt');
  await taps(page, '[data-role="heat"]', 4); await waitTask(page, 'boil');
  await tap(page, '[data-role="lid"]');
  await waitAll(page, 's3-states', ['ice', 'melt', 'boil', 'lid', 'shape']);
};

/* Static lab: show the ruler before rubbing, rub 3 times and show again; comb until the hair stands;
 * rub the cloud 6 times. */
D['s3-static'] = async function (page) {
  await tap(page, '[data-role="tab-paper"]');
  await tap(page, '[data-role="paper-show"]'); await waitTask(page, 'paper-cold');
  await taps(page, '[data-role="paper-rub"]', 3); await tap(page, '[data-role="paper-show"]');
  await waitTask(page, 'rub-paper');
  await tap(page, '[data-role="tab-hair"]');
  for (let k = 0; k < 8 && !(await checked(page, 'hair-stands')) && await page.locator(EX + '[data-role="hair-comb"]:not([disabled])').count(); k++) await tap(page, '[data-role="hair-comb"]');
  await tap(page, '[data-role="tab-storm"]');
  await taps(page, '[data-role="storm-rub"]', 6);
  await waitAll(page, 's3-static', ['paper-cold', 'rub-paper', 'hair-stands', 'lightning']);
};

/* Forest and stream: cut too many trees (birds leave); plant young trees until the forest is full (birds return);
 * throw litter in the stream, then pick it all up (fish return). Big picture buttons in [data-role="acts"]. */
D['s3-use-wisely'] = async function (page) {
  await pick(page, 'acts', 'cut'); await waitTask(page, 'cut');
  for (let k = 0; k < 8 && !(await checked(page, 'plant')); k++) await pick(page, 'acts', 'plant');
  await pick(page, 'acts', 'litter'); await pick(page, 'acts', 'litter');
  for (let k = 0; k < 6 && !(await checked(page, 'clean')); k++) await pick(page, 'acts', 'clean');
  await waitAll(page, 's3-use-wisely', ['cut', 'plant', 'clean']);
};

/* Habit shield: tap a card, then a basket. First a wrong try (energy drink into "healthy": hint, card stays),
 * then every card into the basket the pure model names; energy, games, sleep + water, then all six. */
D['s3-harmful'] = async function (page) {
  await tap(page, '[data-role="card-energy"]'); await tap(page, '[data-role="basket-good"]');
  if (await checked(page, 'energy')) throw new Error('s3-harmful: a wrong basket ticked a task');
  for (const c of ['energy', 'games', 'sleep', 'water', 'readsport', 'smoke']) {
    const b = await page.evaluate((x) => KL.widgets['s3-harmful/shield'].model.basketOf(x), c);
    await tap(page, '[data-role="card-' + c + '"]'); await tap(page, '[data-role="basket-' + b + '"]');
  }
  await waitAll(page, 's3-harmful', ['energy', 'games', 'sleep-water', 'all']);
};

/* Yard (starts facing south): a wrong tap first (the market, asked for north) must not tick; "Turn right" until the
 * right hand points to the sunrise; tap the school (north); tap the library before turning the compass case (must not
 * tick "west"), then "Turn the compass case" and tap the library again. Buildings are tapped on the SVG map. */
D['s3-directions'] = async function (page) {
  const place = async (id) => { const svg = await svgOf(page, '0 0 400 420'); await svg.locator('[data-place="' + id + '"]').click(); };
  await place('market');
  if (await checked(page, 'north')) throw new Error('s3-directions: the market ticked "north"');
  for (let k = 0; k < 4 && !(await checked(page, 'sunrise')); k++) await tap(page, '[data-role="turn-right"]');
  await waitTask(page, 'sunrise');
  await place('school'); await waitTask(page, 'north');
  await place('library');
  if (await checked(page, 'west')) throw new Error('s3-directions: "west" ticked before the compass case was turned');
  await tap(page, '[data-role="case"]');
  await place('library');
  await waitAll(page, 's3-directions', ['sunrise', 'north', 'west']);
};

/* Nervous system: one wrong number first (must not tick "parts"), then the number of each part the widget asks for
 * (read from the pure model), tapped on the picture itself; then the hot cup and the ball (the light dot runs in, then out). */
D['s3-nervous'] = async function (page) {
  const nv = (fn, arg) => page.evaluate(fn, arg);
  const ask = await nv(() => Array.from(KL.widgets['s3-nervous/signal'].model.ASK));
  const wrong = await nv((p) => (KL.widgets['s3-nervous/signal'].model.numOf(p) % 3) + 1, ask[0]);
  await tap(page, '[data-role="nums"] [data-value="' + wrong + '"]');
  if (await checked(page, 'parts')) throw new Error('s3-nervous: "parts" ticked after a wrong number');
  for (const p of ask) {
    const n = await nv((x) => KL.widgets['s3-nervous/signal'].model.numOf(x), p);
    await tap(page, '[data-role="body"] svg .num-mark[data-num="' + n + '"] text');
  }
  await waitTask(page, 'parts');
  await tap(page, '[data-role="sit"] [data-value="hot"]'); await waitTask(page, 'hot');
  await tap(page, '[data-role="sit"] [data-value="ball"]'); await waitTask(page, 'ball');
  await waitAll(page, 's3-nervous', ['parts', 'hot', 'ball']);
};

/* Yard clean-up: a wrong try first (the bucket into the organic bin: marked wrong, no task), then every item -> the
 * action the pure model names. Tap an item card, then an action button. */
D['s3-home-hygiene'] = async function (page) {
  const m = (f, x) => page.evaluate(([f, x]) => KL.widgets['s3-home-hygiene/yard-clean'].model[f](x), [f, x]);
  await tap(page, '[data-role="item-bucket"]'); await tap(page, '[data-role="act-organic"]');
  if (await checked(page, 'clear-water')) throw new Error('s3-home-hygiene: a wrong bin ticked "clear-water"');
  for (const it of await m('items')) { await tap(page, '[data-role="item-' + it + '"]'); await tap(page, '[data-role="act-' + (await m('rightAction', it)) + '"]'); }
  await waitAll(page, 's3-home-hygiene', ['clear-water', 'sort-organic', 'clean-all']);
};

/* School tour: open each of the 4 place tabs and tap the choice the pure model calls safe (one unsafe try first). */
D['s3-school-safety'] = async function (page) {
  const model = (f, a, b) => page.evaluate(([f, a, b]) => JSON.parse(JSON.stringify(KL.widgets['s3-school-safety/school-tour'].model[f](a, b))), [f, a, b]);
  const places = await model('places');
  for (const pl of places) {
    await tap(page, '[data-role="place-' + pl + '"]');
    const ch = await model('choices', pl);
    const bad = ch.find((c) => !c.safe), good = ch.find((c) => c.safe);
    if (pl === places[0] && bad) { await tap(page, '[data-role="choice-' + bad.id + '"]'); if (await checked(page, 'safe-stairs')) throw new Error('s3-school-safety: an unsafe choice ticked a task'); }
    await tap(page, '[data-role="choice-' + good.id + '"]');
  }
  await waitAll(page, 's3-school-safety', ['safe-stairs', 'safe-hygiene', 'safe-all']);
};

/* Where things come from: tap a card, then the group button the pure model names, for all 9 cards. */
D['s3-local-production'] = async function (page) {
  const m = (f, x) => page.evaluate(([f, x]) => KL.widgets['s3-local-production/where-from'].model[f](x), [f, x]);
  for (const c of await m('cards')) { await tap(page, '[data-role="card-' + c + '"]'); await tap(page, '[data-role="group-' + (await m('groupOf', c)) + '"]'); }
  await waitAll(page, 's3-local-production', ['sort-agri', 'sort-craft', 'sort-all']);
};

/* Good deeds: each of 8 cards has "Helpful" / "Avoid" buttons; one wrong tap first, then the side the model names. */
D['s3-community-action'] = async function (page) {
  const cards = await page.evaluate(() => KL.widgets['s3-community-action/good-deeds'].model.cards().map((c) => ({ id: c.id, good: c.good })));
  await tap(page, '[data-role="' + (cards[0].good ? 'bad-' : 'good-') + cards[0].id + '"]');
  for (const c of cards) await tap(page, '[data-role="' + (c.good ? 'good-' : 'bad-') + c.id + '"]');
  await waitAll(page, 's3-community-action', ['t-good', 't-bad', 't-all']);
};

/* Heritage or nature: sort 8 places, then toggle on the 2 respectful visitor actions (one wrong action on and off first). */
D['s3-landmarks'] = async function (page) {
  const w = await page.evaluate(() => { const m = KL.widgets['s3-landmarks/site-sort'].model; return { places: m.places().map((p) => ({ id: p.id, kind: p.kind })), acts: m.actions().map((a) => ({ id: a.id, good: a.good })) }; });
  for (const p of w.places) await tap(page, '[data-role="' + p.kind + '-' + p.id + '"]');
  const bad = w.acts.find((a) => !a.good);
  if (bad) { await tap(page, '[data-role="' + bad.id + '"]'); if (await checked(page, 't-behave')) throw new Error('s3-landmarks: a wrong action ticked "t-behave"'); await tap(page, '[data-role="' + bad.id + '"]'); }
  for (const a of w.acts.filter((x) => x.good)) await tap(page, '[data-role="' + a.id + '"]');
  await waitAll(page, 's3-landmarks', ['t-heritage', 't-nature', 't-behave']);
};

D['s3-leaf-area'] = async function (page) {
  // tap both leaves, mark 3 grid squares (SVG role=button cells), answer the count, then try the compare buttons until it ticks
  const btn = (txt) => page.locator(EX + 'button', { hasText: txt }).first().click({ timeout: 5000 }).catch((e) => { throw new Error('s3-leaf-area: no button "' + txt + '": ' + e.message.split('\n')[0]); });
  await btn('Xem Lá rau muống');
  await btn('Xem Lá mít');
  for (let i = 0; i < 3; i++) await page.locator(EX + 'svg [role="button"]').nth(i * 5).click({ timeout: 5000 });
  await btn('16 cm²');
  for (const name of ['Lá mít', 'Lá rau muống', 'Bằng nhau']) {
    if (await checked(page, 'check-compare')) break;
    await page.locator(EX + '.kl-row button', { hasText: name }).last().click({ timeout: 5000 });
  }
  await waitAll(page, 's3-leaf-area', ['tap-leaf', 'mark-cells', 'check-count', 'check-compare']);
};

module.exports = D;

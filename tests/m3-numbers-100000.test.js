/* Pure model, picture counts and answer facts for the grade 3 numbers to 100 000 lesson. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, run } = load({ lessons: ['m4-big-numbers', 'm3-numbers-10000', 'm3-numbers-100000'] });
const id = 'm3-numbers-100000';
const widgetId = id + '/place-lab';
const W = KL.widgets[widgetId];
const m = W.model;
const lesson = KL.lessons[id];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const questions = [...checks, ...steps.practice.questions, ...steps.apply.questions];
const questionOf = (id) => questions.find((q) => q.id === id);
const chainOf = (prefix) => blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(prefix)).items;
const reviewOf = (id) => steps.review.cards.find((c) => c.id === id);
const correctOf = (q) => q.options.find((o) => o.correct === true).text;

const MAX = 100000;
const PLACES = [['tenThousands', 10000], ['thousands', 1000], ['hundreds', 100], ['tens', 10], ['ones', 1]];
const PLACE_IDS = PLACES.map(([p]) => p);
const ROUND_TO = [10, 100, 1000, 10000];
const LANGS = ['vi', 'en'];
const format = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const relation = (a, b) => a < b ? '<' : a > b ? '>' : '=';
const numberTokens = (s) => s.match(/\d+(?:[\s,.]\d{3}(?!\d))*/g) || [];
const numberOf = (s) => Number(s.replace(/[\s,.]/g, ''));
const numbersIn = (s) => numberTokens(s).map(numberOf);

test('format, digits, digitAt and valueAt are correct for every number to 100 000', () => {
  for (let n = 0; n <= MAX; n++) {
    assert.equal(m.format(n), format(n), 'format ' + n);
    assert.deepEqual([...m.digits(n)], Array.from(String(n), Number), 'digits ' + n);
    for (const [p, size] of PLACES) {
      const digit = Math.floor(n / size) % 10;
      assert.equal(m.digitAt(n, p), digit, p + ' digit of ' + n);
      assert.equal(m.valueAt(n, p), digit * size, p + ' value in ' + n);
    }
  }
});

test('the number methods refuse negative, out-of-range, fractional and string inputs', () => {
  for (const n of [-1, 100001, 1.5, '5', NaN]) {
    for (const method of ['format', 'digits', 'digitAt', 'valueAt', 'readVi', 'readEn', 'expand', 'cards']) {
      assert.throws(() => m[method](n, 'ones'), method + ' accepts ' + JSON.stringify(n));
    }
  }
});

const READINGS = [
  [0, 'không', 'zero'],
  [15, 'mười lăm', 'fifteen'],
  [21, 'hai mươi mốt', 'twenty-one'],
  [24, 'hai mươi tư', 'twenty-four'],
  [25, 'hai mươi lăm', 'twenty-five'],
  [105, 'một trăm linh năm', 'one hundred five'],
  [1015, 'một nghìn không trăm mười lăm', 'one thousand fifteen'],
  [10000, 'mười nghìn', 'ten thousand'],
  [15024, 'mười lăm nghìn không trăm hai mươi tư', 'fifteen thousand twenty-four'],
  [21000, 'hai mươi mốt nghìn', 'twenty-one thousand'],
  [30050, 'ba mươi nghìn không trăm năm mươi', 'thirty thousand fifty'],
  [42357, 'bốn mươi hai nghìn ba trăm năm mươi bảy', 'forty-two thousand three hundred fifty-seven'],
  [70008, 'bảy mươi nghìn không trăm linh tám', 'seventy thousand eight'],
  [99999, 'chín mươi chín nghìn chín trăm chín mươi chín', 'ninety-nine thousand nine hundred ninety-nine'],
  [100000, 'một trăm nghìn', 'one hundred thousand']
];

test('readVi and readEn match the reference readings', () => {
  for (const [n, vi, en] of READINGS) {
    assert.equal(m.readVi(n), vi, 'readVi ' + n);
    assert.equal(m.readEn(n), en, 'readEn ' + n);
  }
});

test('readings agree with both neighboring models throughout their shared ranges', () => {
  for (const [key, max] of [['m4-big-numbers/place-board', MAX], ['m3-numbers-10000/block-lab', 10000]]) {
    const ref = KL.widgets[key].model;
    for (let n = 0; n <= max; n++) {
      assert.equal(m.readVi(n), ref.readVi(n), key + ' vi ' + n);
      assert.equal(m.readEn(n), ref.readEn(n), key + ' en ' + n);
    }
  }
});

test('expand and expandText give the nonzero place values in descending order', () => {
  const sizes = [100000, ...PLACES.map(([, size]) => size)];
  for (let n = 0; n <= MAX; n++) {
    const parts = n === 0 ? [0] : sizes.map((size) => Math.floor(n / size) % 10 * size).filter(Boolean);
    assert.deepEqual([...m.expand(n)], parts, 'parts of ' + n);
    assert.equal(m.expandText(n), parts.map(format).join(' + '), 'sum for ' + n);
  }
});

function assertComparison(a, b) {
  const where = a + ' vs ' + b;
  const cmp = a < b ? -1 : a > b ? 1 : 0;
  assert.equal(m.compare(a, b), cmp, where);
  assert.equal(m.sign(a, b), relation(a, b), where);
  const da = Array.from(String(a), Number);
  const db = Array.from(String(b), Number);
  const actual = Array.from(m.compareSteps(a, b), (step) => ({ ...step }));
  if (da.length !== db.length) {
    assert.equal(m.firstDiff(a, b), 'digits', where);
    assert.deepEqual(actual, [{ place: 'digits', la: da.length, lb: db.length, rel: relation(a, b) }], where);
    return;
  }
  const places = PLACE_IDS.slice(-da.length);
  const first = da.findIndex((digit, i) => digit !== db[i]);
  assert.equal(m.firstDiff(a, b), first < 0 ? null : places[first], where);
  const count = first < 0 ? da.length : first + 1;
  const expected = places.slice(0, count).map((place, i) => ({
    place, da: da[i], db: db[i], rel: relation(da[i], db[i])
  }));
  assert.deepEqual(actual, expected, where);
}

test('comparison agrees with plain < and > and stops at the first deciding step', () => {
  for (const [a, b] of [[0, 0], [7, 8], [55, 55], [67409, 67490], [12345, 12346], [9999, 10000], [99999, MAX]]) {
    assertComparison(a, b);
    assertComparison(b, a);
  }

  let seed = 0x53a72026;
  const randomNumber = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor(seed / 0x100000000 * (MAX + 1));
  };
  for (let i = 0; i < 5000; i++) {
    const a = randomNumber();
    const b = randomNumber();
    assertComparison(a, b);
    if (a < MAX) assertComparison(a, Math.min(MAX, a + b % 10));
  }
});

test('100 000 compared with itself has six equal digit steps', () => {
  assert.equal(m.compare(MAX, MAX), 0);
  assert.equal(m.sign(MAX, MAX), '=');
  assert.equal(m.firstDiff(MAX, MAX), null);
  assert.deepEqual(Array.from(m.compareSteps(MAX, MAX), ({ da, db, rel }) => [da, db, rel]), [
    [1, 1, '='], [0, 0, '='], [0, 0, '='], [0, 0, '='], [0, 0, '='], [0, 0, '=']
  ]);
});

test('round chooses the nearest multiple for every number and rounds ties up', () => {
  for (const to of ROUND_TO) {
    for (let n = 0; n <= MAX; n++) {
      const result = m.round(n, to);
      const remainder = n % to;
      const where = n + ' to ' + to;
      assert.equal(result % to, 0, 'multiple for ' + where);
      assert.ok(result >= 0 && result <= MAX, 'range for ' + where);
      assert.ok(Math.abs(result - n) <= to / 2, 'distance for ' + where);
      assert.equal(result, remainder < to / 2 ? n - remainder : n + to - remainder, where);
      if (remainder === to / 2) assert.equal(result, n + to / 2, 'halfway ' + where);
    }
  }
  for (const to of [undefined, 0, -10, 1, 5, 50, 500, 5000, 100000, 10.5, '10', NaN]) {
    assert.throws(() => m.round(46700, to), 'invalid rounding place ' + String(to));
  }
});

test('bounds and roundInfo show the right marks and deciding digit', () => {
  const cases = [
    [46700, 1000, 46000, 47000, 'hundreds', 7, true, 47000],
    [46700, 10000, 40000, 50000, 'thousands', 6, true, 50000],
    [81499, 1000, 81000, 82000, 'hundreds', 4, false, 81000],
    [81499, 10000, 80000, 90000, 'thousands', 1, false, 80000],
    [98600, 1000, 98000, 99000, 'hundreds', 6, true, 99000],
    [98600, 10000, 90000, 100000, 'thousands', 8, true, 100000],
    [100000, 10, 99990, 100000, 'ones', 0, false, 100000],
    [100000, 100, 99900, 100000, 'tens', 0, false, 100000],
    [100000, 1000, 99000, 100000, 'hundreds', 0, false, 100000],
    [100000, 10000, 90000, 100000, 'thousands', 0, false, 100000],
    [46500, 1000, 46000, 47000, 'hundreds', 5, true, 47000]
  ];
  for (const [n, to, low, high, look, digit, up, result] of cases) {
    const mid = (low + high) / 2;
    const where = n + ' to ' + to;
    assert.deepEqual({ ...m.bounds(n, to) }, { low, high, mid }, where);
    assert.deepEqual({ ...m.roundInfo(n, to) }, {
      low, high, mid, look, digit, up, result, exact: n % to === 0, middle: n === mid
    }, where);
  }
});

test('cards and value round-trip every number to 100 000', () => {
  for (let n = 0; n <= MAX; n++) {
    const cards = m.cards(n);
    assert.equal(m.value(cards), n, 'cards of ' + n);
    assert.equal(m.isTidy(cards), true, 'tidy cards of ' + n);
    for (const [p, size] of PLACES) {
      // The top column holds card counts, including ten 10 000 cards at 100 000.
      const quotient = Math.floor(n / size);
      assert.equal(cards[p], p === 'tenThousands' ? quotient : quotient % 10, p + ' cards of ' + n);
    }
  }
});

function assertRefused(result, cards, reason) {
  assert.equal(result.ok, false, reason);
  assert.equal(result.reason, reason);
  assert.deepEqual({ ...result.c }, { ...cards }, reason + ' leaves the cards as they were');
}

test('add changes one card and refuses a full column, empty removal and overflow', () => {
  const c = m.cards(42357);
  for (const [p, size] of PLACES) {
    for (const delta of [1, -1]) {
      const result = m.add(c, p, delta);
      assert.equal(result.ok, true, p);
      assert.deepEqual({ ...result.c }, { ...c, [p]: c[p] + delta }, p);
      assert.equal(m.value(result.c), 42357 + delta * size, p);
      assert.equal(m.value(c), 42357, 'input stays unchanged');
    }
  }
  const full = { ...m.cards(0), ones: 10 };
  const empty = m.cards(0);
  const max = m.cards(MAX);
  assertRefused(m.add(full, 'ones', 1), full, 'full');
  assertRefused(m.add(empty, 'tens', -1), empty, 'empty');
  assertRefused(m.add(max, 'ones', 1), max, 'max');
  const nearMax = m.cards(99999);
  assertRefused(m.add(nearMax, 'tens', 1), nearMax, 'max');
});

test('tradeUp and tradeDown refuse all blocked moves', () => {
  const max = m.cards(MAX);
  const empty = m.cards(0);
  const tidy = m.cards(42357);
  const full = { ...empty, hundreds: 10, tens: 10 };
  assertRefused(m.tradeUp(max, 'tenThousands'), max, 'top');
  assertRefused(m.tradeUp(tidy, 'ones'), tidy, 'notTen');
  assertRefused(m.tradeUp(full, 'tens'), full, 'upperFull');
  assertRefused(m.tradeDown(tidy, 'ones'), tidy, 'bottom');
  assertRefused(m.tradeDown(empty, 'hundreds'), empty, 'empty');
  assertRefused(m.tradeDown(tidy, 'thousands'), tidy, 'lowerNotEmpty');
});

test('successful trades conserve value and reverse across each adjacent pair of places', () => {
  for (let i = 0; i < PLACES.length - 1; i++) {
    const [upper, size] = PLACES[i];
    const [lower] = PLACES[i + 1];
    // Try every possible source count, with and without cards in a more distant column.
    const backgrounds = i < 3 ? [0, 7] : [0, 2300];
    for (const background of backgrounds) {
      for (let quantity = 1; quantity <= 9; quantity++) {
        const n = quantity * size + background;
        const cards = m.cards(n);
        const down = m.tradeDown(cards, upper);
        assert.equal(down.ok, true, upper + ' at ' + n);
        assert.equal(down.to, lower);
        assert.deepEqual({ ...down.c }, { ...cards, [upper]: quantity - 1, [lower]: 10 });
        assert.equal(m.value(down.c), n);
        const up = m.tradeUp(down.c, lower);
        assert.equal(up.ok, true, lower + ' at ' + n);
        assert.equal(up.to, upper);
        assert.deepEqual({ ...up.c }, { ...cards });
        assert.equal(m.value(up.c), n);
      }
    }
  }
  const split = m.tradeDown(m.cards(MAX), 'tenThousands');
  assert.equal(split.ok, true);
  assert.equal(m.value(split.c), MAX);
  assert.deepEqual({ ...split.c }, { ...m.cards(90000), thousands: 10 });
  assert.deepEqual({ ...m.tradeUp(split.c, 'thousands').c }, { ...m.cards(MAX) });
});

test('99 999 plus one 1-card needs exactly four trade-ups to become tidy 100 000', () => {
  const added = m.add(m.cards(99999), 'ones', 1);
  assert.equal(added.ok, true);
  let cards = added.c;
  assert.equal(m.value(cards), MAX);
  const order = PLACE_IDS.slice(1).reverse();
  for (const [i, p] of order.entries()) {
    assert.equal(m.isTidy(cards), false, 'before trade ' + (i + 1));
    assert.deepEqual(PLACE_IDS.filter((place) => cards[place] === 10), [p], 'only ' + p + ' can trade up');
    const trade = m.tradeUp(cards, p);
    assert.equal(trade.ok, true, p);
    assert.equal(trade.to, PLACE_IDS[PLACE_IDS.indexOf(p) - 1]);
    cards = trade.c;
    assert.equal(m.value(cards), MAX);
  }
  assert.equal(m.isTidy(cards), true);
  assert.deepEqual({ ...cards }, { tenThousands: 10, thousands: 0, hundreds: 0, tens: 0, ones: 0 });
});

// Read the attributes and visible text from the SVG strings without a DOM.
const attr = (tag, name) => tag.match(new RegExp('\\s' + name + '="([^"]*)"'))?.[1];
const tagsOf = (svg, tag, cls) => [...svg.matchAll(new RegExp('<' + tag + '\\b[^>]*>', 'g'))]
  .map(([markup]) => markup).filter((markup) => attr(markup, 'class') === cls);
const unescape = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const textNodes = (svg) => Array.from(svg.matchAll(/(<text\b[^>]*>)([\s\S]*?)<\/text>/g), ([, tag, content]) => ({
  tag, text: unescape(content.replace(/<[^>]*>/g, ''))
}));
const texts = (svg) => textNodes(svg).map(({ text }) => text);
const houseDigits = (svg) => textNodes(svg).filter(({ tag }) => attr(tag, 'class') === 'dg')
  .map(({ tag, text }) => [attr(tag, 'data-place'), text]);
const dataValues = (svg, tag, cls) => tagsOf(svg, tag, cls).map((markup) => Number(attr(markup, 'data-value')));

function assertCards(svg, counts) {
  const drawn = tagsOf(svg, 'g', 'card');
  for (const [p, size] of PLACES) {
    const stack = drawn.filter((card) => attr(card, 'data-place') === p);
    assert.equal(stack.length, counts[p], p + ' cards');
    assert.ok(stack.every((card) => Number(attr(card, 'data-value')) === size), p + ' face value');
  }
  assert.equal(drawn.length, PLACE_IDS.reduce((total, p) => total + counts[p], 0), 'total cards');
}

test('cardsSvg draws one marked card per card count in each place', () => {
  for (const n of [0, 7, 999, 9999, 10000, 30050, 42357, 99999, MAX]) {
    const c = m.cards(n);
    const svg = m.cardsSvg(c);
    assertCards(svg, c);
    assert.deepEqual(tagsOf(svg, 'rect', 'col').map((tag) => attr(tag, 'data-place')), PLACE_IDS);
  }
  const regrouping = { tenThousands: 3, thousands: 10, hundreds: 0, tens: 2, ones: 10 };
  assertCards(m.cardsSvg(regrouping), regrouping);
});

test('houseSvg shows the digits in their rooms and leaves leading rooms blank', () => {
  const numbers = [0, 7, 10, 100, 1000, 10000, 30050, 42357, 99999];
  for (let n = 0; n < MAX; n += 97) numbers.push(n);
  for (const n of numbers) {
    const svg = m.houseSvg(n);
    assert.deepEqual(tagsOf(svg, 'rect', 'room').map((tag) => attr(tag, 'data-place')), PLACE_IDS);
    const occupied = PLACE_IDS.slice(-String(n).length);
    assert.deepEqual(houseDigits(svg), occupied.map((p) => [p, String(m.digitAt(n, p))]), String(n));
  }
  // At the endpoint the five-room card house shows ten ten-thousands.
  assert.deepEqual(houseDigits(m.houseSvg(MAX)), [
    ['tenThousands', '10'], ['thousands', '0'], ['hundreds', '0'], ['tens', '0'], ['ones', '0']
  ]);
  assert.deepEqual([...m.digits(MAX)], [1, 0, 0, 0, 0, 0]);
});

function assertCellStates(svg, expected) {
  const cells = tagsOf(svg, 'rect', 'cmp-cell');
  assert.equal(cells.length, 2 * PLACE_IDS.length);
  for (const [i, p] of PLACE_IDS.entries()) {
    const states = cells.filter((tag) => attr(tag, 'data-place') === p).map((tag) => attr(tag, 'data-state'));
    assert.deepEqual(states, expected[i], p);
  }
}

test('compareSvg marks the equal places, the first difference and the remaining cells', () => {
  const same = ['same', 'same'];
  const todo = ['todo', 'todo'];
  const a = 67409;
  const b = 67490;
  assertCellStates(m.compareSvg(a, b, { upto: 0 }), [todo, todo, todo, todo, todo]);
  assertCellStates(m.compareSvg(a, b, { upto: 2, result: true }), [same, same, todo, todo, todo]);
  assert.ok(!texts(m.compareSvg(a, b, { upto: 2, result: true })).includes('67 409 < 67 490'));
  const done = m.compareSvg(a, b, { result: true });
  assertCellStates(done, [same, same, same, ['diff', 'diff'], todo]);
  assert.ok(texts(done).includes('67 409 < 67 490'));

  const byLength = m.compareSvg(9999, 10000, { result: true });
  assertCellStates(byLength, [['none', 'todo'], todo, todo, todo, todo]);
  assert.ok(texts(byLength).includes('4 digits < 5 digits'));
  assert.ok(texts(byLength).includes('9 999 < 10 000'));
});

test('compareSvg draws all six digits of 100 000 in the comparison row', () => {
  const svg = m.compareSvg(99999, MAX, { result: true });
  const rows = tagsOf(svg, 'rect', 'cmp-cell').map((tag) => Number(attr(tag, 'y')));
  const secondRow = Math.max(...rows);
  const rowDigits = textNodes(svg)
    .filter(({ tag, text }) => Number(attr(tag, 'y')) > secondRow && /^\d$/.test(text))
    .sort((a, b) => Number(attr(a.tag, 'x')) - Number(attr(b.tag, 'x')))
    .map(({ text }) => text).join('');
  assert.equal(rowDigits, '100000');
});

function assertLine(svg, n, low, high, target) {
  assert.deepEqual(dataValues(svg, 'circle', 'pin'), [n], 'pin value');
  assert.deepEqual(dataValues(svg, 'line', 'mark'), [low, high], 'round marks');
  assert.deepEqual(dataValues(svg, 'line', 'mid'), [(low + high) / 2], 'midpoint');
  const [left, right] = tagsOf(svg, 'line', 'mark').map((tag) => Number(attr(tag, 'x1')));
  const pin = Number(attr(tagsOf(svg, 'circle', 'pin')[0], 'cx'));
  const expectedX = left + (right - left) * (n - low) / (high - low);
  assert.ok(right > left, 'the higher mark is to the right');
  assert.ok(Math.abs(pin - expectedX) <= 0.1, 'pin is drawn at ' + n);

  const arrows = tagsOf(svg, 'path', 'to-mark');
  if (n === target) {
    assert.equal(arrows.length, 0, 'already on the round mark');
    return;
  }
  assert.equal(arrows.length, 1);
  assert.equal(Number(attr(arrows[0], 'data-from')), n);
  assert.equal(Number(attr(arrows[0], 'data-to')), target);
  const [, start, tip] = attr(arrows[0], 'd').match(/^M([\d.]+),[\d.]+ L([\d.]+),/);
  const markX = target === low ? left : right;
  assert.ok(Math.abs(Number(tip) - markX) <= 5, 'arrow tip is by the target mark');
  assert.equal(relation(Number(tip), Number(start)), relation(markX, pin), 'arrow points toward the mark');
}

test('lineSvg puts the pin, marks and rounding arrow at their numerical positions', () => {
  for (const [n, to] of [[46, 10], [81449, 100], [46700, 1000], [46700, 10000], [81499, 10000], [98600, 10000], [46500, 1000], [MAX, 10000]]) {
    const { low, high } = m.bounds(n, to);
    assertLine(m.lineSvg(n, to, { result: true }), n, low, high, m.round(n, to));
  }
  assert.equal(tagsOf(m.lineSvg(46700, 1000), 'path', 'to-mark').length, 0, 'before rounding');
});

test('the hook depicts the three candidate numbers and the reading of 30 050', () => {
  const hook = steps.hook;
  const labels = texts(hook.figure.svg);
  assert.deepEqual(labels.filter((s) => /^\d[\d ]*$/.test(s)), ['3 050', '30 050', '30 500']);
  assert.ok(labels.join(' ').includes(m.readVi(30050)));
  assert.ok(labels.includes(m.readEn(30050)));
  for (const lang of LANGS) {
    assert.deepEqual(Array.from(hook.options, (o) => numberOf(o.text[lang])), [3050, 30050, 30500]);
    assert.equal(numberOf(hook.options[hook.answer].text[lang]), 30050);
  }
});

function assertTenToOne(svg, small, big) {
  assert.deepEqual(dataValues(svg, 'g', 'card'), Array(10).fill(small));
  const cards = [...svg.matchAll(/<g class="big-card">([\s\S]*?)<\/g>/g)];
  assert.equal(cards.length, 1);
  assert.deepEqual(texts(cards[0][1]), [format(big)]);
}

test('the ten-for-one pictures draw both exchanges in the chain, summary and review', () => {
  const [thousands, tenThousands] = chainOf('Mười đổi một');
  assertTenToOne(thousands.svg, 1000, 10000);
  assertTenToOne(tenThousands.svg, 10000, 100000);
  assertTenToOne(steps.summary.keyPoints[0].svg, 1000, 10000);
  assertTenToOne(reviewOf('ten-make-one').figure.svg, 10000, 100000);
});

test('the building pictures show the right card counts, house digits and sum parts', () => {
  const [cards, house, , expanded] = chainOf('Xây số 42 357');
  const counts = { tenThousands: 4, thousands: 2, hundreds: 3, tens: 5, ones: 7 };
  assertCards(cards.svg, counts);
  const digits = Object.entries(counts).map(([p, digit]) => [p, String(digit)]);
  assert.deepEqual(houseDigits(house.svg), digits);
  assert.deepEqual(houseDigits(steps.summary.keyPoints[1].svg), digits);
  assert.ok(texts(house.svg).includes('42 357'));
  const sum = texts(expanded.svg).filter((s) => /^[\d +=]+$/.test(s));
  assert.deepEqual(sum, ['42 357 =', '40 000', '+', '2 000', '+', '300', '+', '50', '+', '7']);
});

test('the empty-place pictures show 30 050 and the five 5s have different values', () => {
  const [cards, house] = chainOf('Hàng trống thì ghi 0');
  const counts = { tenThousands: 3, thousands: 0, hundreds: 0, tens: 5, ones: 0 };
  assertCards(cards.svg, counts);
  const digits = Object.entries(counts).map(([p, digit]) => [p, String(digit)]);
  assert.deepEqual(houseDigits(house.svg), digits);
  assert.deepEqual(houseDigits(steps.summary.keyPoints[2].svg), digits);
  assert.ok(texts(house.svg).includes('30 050'));

  const [fives] = chainOf('Chữ số ở hàng nào?');
  assert.deepEqual(houseDigits(fives.svg), PLACE_IDS.map((p) => [p, '5']));
  assert.deepEqual(texts(fives.svg).slice(-5), ['50 000', '5 000', '500', '50', '5']);
});

test('the lesson comparison and rounding pictures preserve their worked examples', () => {
  const [lengths, columns] = chainOf('So sánh hai số');
  assert.ok(texts(lengths.svg).includes('9 999 < 10 000'));
  for (const svg of [columns.svg, steps.summary.keyPoints[3].svg]) {
    assert.ok(texts(svg).includes('67 409 < 67 490'));
    assertCellStates(svg, [['same', 'same'], ['same', 'same'], ['same', 'same'], ['diff', 'diff'], ['todo', 'todo']]);
  }

  const [wide, , thousands, tenThousands] = chainOf('Làm tròn số');
  assert.deepEqual(dataValues(wide.svg, 'circle', 'pin'), [46700]);
  assert.deepEqual(dataValues(wide.svg, 'line', 'kmark'), Array.from({ length: 11 }, (_, i) => 10000 * i));
  const marks = tagsOf(wide.svg, 'line', 'kmark').map((tag) => Number(attr(tag, 'x1')));
  const width = marks.at(-1) - marks[0];
  assert.ok(width > 0);
  assert.deepEqual(marks, Array.from({ length: 11 }, (_, i) => marks[0] + width * i / 10));
  const pin = Number(attr(tagsOf(wide.svg, 'circle', 'pin')[0], 'cx'));
  assert.ok(Math.abs(pin - (marks[0] + width * 46700 / MAX)) <= 0.1);

  for (const svg of [thousands.svg, steps.summary.keyPoints[4].svg, reviewOf('round-1000').figure.svg]) {
    assertLine(svg, 46700, 46000, 47000, 47000);
  }
  assertLine(tenThousands.svg, 46700, 40000, 50000, 50000);
});

test('question ids are unique and MCQs and their variants have one correct, distinct choice', () => {
  assert.equal(questions.length, 19);   // + the own-words question a-own
  assert.ok(questions.every((q) => typeof q.id === 'string' && q.id.length > 0));
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  for (const q of questions) {
    if (q.type !== 'mcq') continue;
    for (const [i, version] of [q, ...(q.variants || [])].entries()) {
      const where = i === 0 ? q.id : q.id + ' variant ' + i;
      assert.equal(version.options.filter((o) => o.correct === true).length, 1, where);
      const right = correctOf(version);
      for (const { text } of version.options.filter((o) => o.correct !== true)) {
        for (const lang of LANGS) {
          assert.notEqual(text[lang].trim(), right[lang].trim(), where + ' ' + lang);
          if (/^\d[\d\s,.]*$/.test(right[lang])) {
            assert.ok(!numbersIn(text[lang]).includes(numberOf(right[lang])), where + ' distractor repeats the answer');
          }
        }
      }
    }
  }
});

function assertRightNumber(q, value) {
  for (const lang of LANGS) assert.equal(correctOf(q)[lang], format(value), q.id + ' ' + lang);
}

function assertWrongNumbers(q, values) {
  for (const lang of LANGS) {
    const wrong = Array.from(q.options.filter((o) => !o.correct), (o) => o.text[lang]);
    assert.deepEqual(wrong.sort(), values.map(format).sort(), lang + ' distractors');
  }
}

function assertPromptNumbers(q, values) {
  for (const lang of LANGS) assert.deepEqual(numbersIn(q.prompt[lang]), values, q.id + ' ' + lang + ' prompt');
}

function assertNumericAnswer(q, answer) {
  assert.equal(q.type, 'numeric', q.id);
  assert.equal(q.answer, answer, q.id);
  const errors = Array.from(q.commonErrors, (e) => e.value);
  assert.ok(errors.length > 0 && errors.every((n) => Number.isFinite(n) && n !== answer), q.id + ' wrong values');
  assert.equal(new Set(errors).size, errors.length, q.id + ' distinct wrong values');
}

test('the check answers follow the card value, place value, comparison and rounding models', () => {
  const trade = questionOf('c-trade');
  assert.deepEqual(numbersIn(trade.prompt.vi), [10, 10000]);
  assertRightNumber(trade, m.value({ ...m.cards(0), tenThousands: 10 }));

  const value = questionOf('c-value');
  assertPromptNumbers(value, [63482, 3]);
  assertRightNumber(value, m.valueAt(63482, 'thousands'));

  const compare = questionOf('c-compare');
  assertPromptNumbers(compare, [52618, 52681]);
  for (const lang of LANGS) assert.equal(correctOf(compare)[lang], m.sign(52618, 52681));

  const round = questionOf('c-round');
  assertPromptNumbers(round, [81499]);
  assertRightNumber(round, m.round(81499, 10000));
});

test('c-cards spreads the cards of 40 206 and leaves the counts for the child', () => {
  assert.equal(blocks[0].type, 'chain');
  const q = checks.find((q) => q.id === 'c-cards');
  const { svg } = q.figure;
  assertCards(svg, { tenThousands: 4, thousands: 0, hundreds: 2, tens: 0, ones: 6 });

  const cardGroup = /(<g class="card"[^>]*>)([\s\S]*?)<\/g>/g;
  const rowsByPlace = new Map(PLACE_IDS.map((p) => [p, []]));
  for (const [, tag, contents] of svg.matchAll(cardGroup)) {
    const rect = contents.match(/<rect\b[^>]*>/)[0];
    rowsByPlace.get(attr(tag, 'data-place')).push(Number(attr(rect, 'y')));
  }
  for (const [p, rows] of rowsByPlace) {
    assert.deepEqual(rows, rows.map((_, i) => rows[0] + 24 * i), p + ' card spacing');
  }
  assert.deepEqual(texts(svg.replace(cardGroup, '')).filter((s) => /^\d$/.test(s.trim())), [], 'no count digits outside the cards');
  assertRightNumber(q, m.value(m.cards(40206)));
  assertWrongNumbers(q, [4206, 40260]);
});

test('practice tests reading and writing the right numbers and the value of the 6', () => {
  const read = questionOf('p-read');
  assertPromptNumbers(read, [15024]);
  assert.equal(correctOf(read).vi, m.readVi(15024));

  const write = questionOf('p-write');
  assertPromptNumbers(write, [7008]);
  for (const lang of LANGS) {
    assert.ok(write.prompt[lang].includes(m[lang === 'vi' ? 'readVi' : 'readEn'](70008)));
    assert.ok(numbersIn(correctOf(write)[lang]).includes(70008));
    for (const wrong of write.options.filter((o) => !o.correct)) {
      assert.ok(!numbersIn(wrong.text[lang]).includes(70008));
    }
  }

  const value = questionOf('p-value');
  assertPromptNumbers(value, [46135, 6]);
  assertNumericAnswer(value, m.valueAt(46135, 'thousands'));
});

test('expanded form and its retry both reconstruct the number and use the same correct index', () => {
  const base = questionOf('p-expand');
  assert.equal(base.variants.length, 1);
  const [variant] = base.variants;
  for (const [q, n] of [[base, 80409], [variant, 63070]]) {
    const parts = [...m.expand(n)];
    assertPromptNumbers(q, parts);
    assertRightNumber(q, parts.reduce((total, part) => total + part, 0));
  }
  assert.equal(variant.options.findIndex((o) => o.correct), base.options.findIndex((o) => o.correct));
});

test('comparison practice and its retry use the deciding digits, and ordering increases', () => {
  const base = questionOf('p-compare');
  assert.equal(base.variants.length, 1);
  for (const [q, a, b] of [[base, 59870, 59807], [base.variants[0], 41352, 41523]]) {
    const p = m.firstDiff(a, b);
    const da = m.digitAt(a, p);
    const db = m.digitAt(b, p);
    for (const lang of LANGS) {
      assert.deepEqual(numbersIn(q.prompt[lang]).slice(0, 2), [a, b]);
      assert.ok(correctOf(q)[lang].includes(da + ' ' + m.sign(a, b) + ' ' + db));
    }
  }

  const order = questionOf('p-order');
  assert.equal(order.type, 'order');
  for (const lang of LANGS) {
    const numbers = Array.from(order.items, (item) => numberOf(item.text[lang]));
    assert.ok(numbers.every((n, i) => i === 0 || m.compare(numbers[i - 1], n) === -1), lang + ' increasing order');
  }
});

test('rounding practice sorts every item by its rounded value and recomputes the what-if answer', () => {
  const sort = questionOf('p-round-sort');
  assert.equal(sort.type, 'classify');
  for (const lang of LANGS) {
    const labels = new Map(sort.buckets.map((b) => [b.id, numberOf(b.label[lang])]));
    for (const item of sort.items) {
      const n = numberOf(item.text[lang]);
      assert.equal(labels.get(item.bucket), m.round(n, 1000), lang + ' bucket for ' + n);
    }
  }
  const whatIf = questionOf('p-whatif');
  assertPromptNumbers(whatIf, [46700, 47000, 46400]);
  assertRightNumber(whatIf, m.round(46400, 1000));
});

test('application answers follow from the next number, stadium comparison and rounding', () => {
  const connect = questionOf('a-connect');
  assertPromptNumbers(connect, [9999]);
  assertRightNumber(connect, m.value(m.cards(9999)) + 1);

  const stadium = questionOf('a-stadium');
  assertPromptNumbers(stadium, [1, 38460, 2, 38604]);
  assert.equal(m.sign(38604, 38460), '>');
  const winner = m.compare(38460, 38604) === -1 ? 2 : 1;
  for (const lang of LANGS) assert.deepEqual(numbersIn(correctOf(stadium)[lang]), [winner]);

  const crowd = questionOf('a-crowd');
  assertPromptNumbers(crowd, [1, 38460]);
  assertNumericAnswer(crowd, m.round(38460, 1000));
  const library = questionOf('a-library');
  assertPromptNumbers(library, [65200]);
  assertNumericAnswer(library, m.round(65200, 10000));
});

test('a-connect retries with the successor of 99 999 at the base answer index', () => {
  const base = questionOf('a-connect');
  assert.equal(base.variants.length, 1);
  const [variant] = base.variants;
  assertPromptNumbers(variant, [99999]);
  assert.match(variant.prompt.vi, /liền sau/i);
  assertRightNumber(variant, 99999 + 1);
  assert.equal(variant.options.findIndex((o) => o.correct), base.options.findIndex((o) => o.correct));
  assertWrongNumbers(variant, [99998, 10000]);
});

test('a-line marks six equally spaced values and points to the fourth tick', () => {
  const q = steps.apply.questions.find((q) => q.id === 'a-line');
  assert.equal(q.type, 'mcq');
  const { svg } = q.figure;
  const values = dataValues(svg, 'line', 'tick');
  assert.deepEqual(values, [20000, 21000, 22000, 23000, 24000, 25000]);
  const ticks = tagsOf(svg, 'line', 'tick');
  const xs = ticks.map((tag) => Number(attr(tag, 'x1')));
  const gap = (xs.at(-1) - xs[0]) / (ticks.length - 1);
  assert.ok(gap > 0, 'values increase to the right');
  assert.deepEqual(xs, ticks.map((_, i) => xs[0] + i * gap));
  assert.deepEqual(ticks.map((tag) => Number(attr(tag, 'x2'))), xs, 'vertical ticks');
  assert.deepEqual(texts(svg).filter((s) => /^\d/.test(s)), [format(values[0]), format(values.at(-1))]);

  const arrows = tagsOf(svg, 'path', undefined).filter((tag) => /^(red|#dc2626)$/i.test(attr(tag, 'stroke')));
  assert.equal(arrows.length, 1, 'one red arrow');
  const [, fromX, tipX] = attr(arrows[0], 'd').match(/^M([\d.]+),[\d.]+ L([\d.]+),/);
  assert.equal(Number(fromX), Number(tipX), 'vertical arrow');
  assert.equal(Number(tipX), xs[values.indexOf(23000)], 'tip aligned with the 23 000 tick');
  assertRightNumber(q, values[3]);
  assertWrongNumbers(q, [20000 + 3 * 100, 20000 + 4 * 1000]);   // each gap 100; counting the four marks instead of three gaps
});

test('practice is ordered from reading and writing to place value, comparison and rounding', () => {
  assert.deepEqual(Array.from(steps.practice.questions, (q) => q.id), [
    'p-read', 'p-write', 'p-value', 'p-expand', 'p-compare', 'p-order', 'p-round-sort', 'p-whatif'
  ]);
});

test('the lesson validates and is registered in the grade 3 maths manifest and course', () => {
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  assert.ok(KL.nodeOrder.includes(id));
  const node = KL.nodes[id];
  assert.equal(node.grade, 3);
  assert.equal(node.subject, 'math');
  assert.deepEqual([...node.prerequisites], ['m3-numbers-10000']);

  run('js/courses.js');
  const course = KL.courses.get('toan3');
  assert.ok(course.chapters.some((chapter) => chapter.ids.includes(id)), 'explicit toan3 chapter');
});

const VI_DIACRITICS = /[đĐ]|[aeiouy][\u0300\u0301\u0303\u0309\u0323\u0302\u0306\u031b]/iu;

function assertSpaceGroups(text, where) {
  for (const token of numberTokens(text)) {
    if (token.replace(/\D/g, '').length >= 5) {
      assert.match(token, /^\d{1,3}( \d{3})+$/, where + ' groups ' + JSON.stringify(token));
    }
  }
}

test('lesson text pairs are bilingual and large numbers use space groups, including in SVG labels', () => {
  function walk(value, path) {
    if (!value || typeof value !== 'object') return;
    if ('vi' in value || 'en' in value) {
      for (const lang of LANGS) {
        assert.equal(typeof value[lang], 'string', path + '.' + lang);
        assert.ok(value[lang].trim(), path + '.' + lang);
        assertSpaceGroups(value[lang], path + '.' + lang);
      }
      assert.doesNotMatch(value.en.normalize('NFD'), VI_DIACRITICS, path + '.en');
    }
    if (typeof value.svg === 'string') {
      for (const { tag, text } of textNodes(value.svg)) {
        assertSpaceGroups(text, path + '.svg');
        if (attr(tag, 'class') === 'en') assert.doesNotMatch(text.normalize('NFD'), VI_DIACRITICS, path + '.svg English label');
      }
    }
    for (const [key, child] of Object.entries(value)) walk(child, path + '.' + key);
  }
  walk(lesson, 'lesson');
  walk(KL.nodes[id], 'manifest');
});

test('place-lab is registered and its presets and pairs stay in 0..100 000', () => {
  assert.equal(steps.explore.widget, widgetId);
  assert.equal(typeof W, 'function');
  assert.equal(m.MAX, MAX);
  const inRange = (n) => Number.isInteger(n) && n >= 0 && n <= MAX;
  for (const presets of [m.PRESETS, m.ROUND_PRESETS]) {
    assert.ok(presets.length > 0 && presets.every(inRange));
  }
  assert.ok(m.PAIRS.length > 0);
  for (const pair of m.PAIRS) {
    assert.equal(pair.length, 2);
    assert.ok(pair.every(inRange), 'pair ' + pair);
  }
});

/* Luật 91: không chữ SVG nào tràn hộp chứa hoặc đè nhau */
test('rule 91: every SVG text inside a rect stays within box width (with negative self-test)', () => {
  assert.equal(lesson.version, 6);
  function checkSvgBoxFit(svg, where) {
    const numAttr = (tag, k) => { const mm = tag.match(new RegExp(k + '="([\\d.]+)"')); return mm ? Number(mm[1]) : null; };
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map(([t]) => ({
      x: numAttr(t, 'x') || 0, y: numAttr(t, 'y') || 0, w: numAttr(t, 'width') || 0, h: numAttr(t, 'height') || 0
    })).filter((r) => r.w > 0 && r.h > 0 && r.w < 380);
    const bad = [];
    for (const mm of svg.matchAll(/(<text\b[^>]*>)([\s\S]*?)<\/text>/g)) {
      const tag = mm[1];
      const raw = mm[2].replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!raw) continue;
      const x = numAttr(tag, 'x'), y = numAttr(tag, 'y'), fs = numAttr(tag, 'font-size');
      if (x == null || y == null || fs == null) continue;
      const isEn = /class="[^"]*\ben\b/.test(tag);
      const est = raw.length * 0.55 * fs * (isEn ? 0.8 : 1);
      const boxes = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 6);
      if (!boxes.length) continue;
      boxes.sort((a, b) => a.w * a.h - b.w * b.h);
      const box = boxes[0];
      if (est >= box.w - 16) bad.push(where + ': "' + raw + '" est=' + est.toFixed(1) + ' >= ' + (box.w - 16).toFixed(1));
    }
    return bad;
  }
  const bad = [];
  function walk(node, where) {
    if (!node || typeof node !== 'object') return;
    if (typeof node.svg === 'string') bad.push(...checkSvgBoxFit(node.svg, where));
    for (const [k, v] of Object.entries(node)) walk(v, where + '.' + k);
  }
  walk(lesson, 'lesson');
  assert.deepEqual(bad, []);
  const fakeOverflow = '<svg viewBox="0 0 400 200"><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="22">Chữ rất dài tràn khung</text></svg>';
  assert.ok(checkSvgBoxFit(fakeOverflow, 'self-test').length > 0, 'negative self-test must catch overflowing text');
});

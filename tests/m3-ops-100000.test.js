/* Pure model, picture counts and answer facts for addition and subtraction to 100 000. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, run, warnings } = load({ lessons: ['m3-numbers-10000', 'm3-ops-10000', 'm3-numbers-100000', 'm3-ops-100000'] });
const id = 'm3-ops-100000';
const widgetId = id + '/column-lab';
const widget = KL.widgets[widgetId];
const m = widget.model;
const lesson = KL.lessons[id];
const { hook, explore, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
  ...practice.questions,
  ...apply.questions
];
const questionOf = (id) => questions.find((q) => q.id === id);
const chainOf = (prefix) => why.blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(prefix)).items;
const correctOf = (q) => q.options.find((o) => o.correct === true);

const MAX = 100000;
const LANGS = ['vi', 'en'];
const VI_DIACRITICS = /[đĐ]|[aeiouy][\u0300\u0301\u0303\u0309\u0323\u0302\u0306\u031b]/iu;
const PLACES = ['ones', 'tens', 'hundreds', 'thousands', 'tenThousands', 'hundredThousands'];
const format = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const numberTokens = (s) => s.match(/\d+(?:[\s,.]\d{3}(?!\d))*/g) || [];
const numbersIn = (s) => numberTokens(s).map((token) => Number(token.replace(/\D/g, '')));
const add = (a, b) => m.addSteps(a, b).result;
const sub = (a, b) => m.subSteps(a, b).result;

function seeded(seed) {
  return (max) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor(seed / 0x100000000 * (max + 1));
  };
}

function samples(op, seed) {
  const random = seeded(seed);
  const pairs = [[0, 0], [MAX, 0], [99999, op === '+' ? 0 : 99999]];
  for (let power = 1; power <= MAX; power *= 10) {
    pairs.push(...(op === '+'
      ? [[power - 1, 1], [1, power - 1], [0, power], [power, 0]]
      : [[power, 1], [power, power - 1], [power, power], [power, 0]]));
  }
  pairs.push(...(op === '+' ? [[47386, 25748], [50000, 50000]] : [[50000, 18735], [40000, 12350], [10002, 9999]]));
  for (let i = 0; i < 4000; i++) {
    const limit = i % 2 === 0 ? MAX : 10 ** (1 + random(4));
    const a = random(limit);
    pairs.push([a, random(op === '+' ? limit - a : a)]);
  }
  return pairs;
}

const ADD_PAIRS = samples('+', 20261205);
const SUB_PAIRS = samples('-', 20261206);

// Each carry or borrow is decided by the two suffixes ending at that place.
function transfers(op, a, b) {
  return PLACES.map((_, col) => {
    const unit = 10 ** (col + 1);
    return Number(op === '+' ? a % unit + b % unit >= unit : a % unit < b % unit);
  });
}

const digitsFromRight = (n) => Array.from(String(n), Number).reverse();
const rebuild = (steps) => steps.reduce((value, s) => value + s.write * 10 ** s.col, 0);

test('addSteps reconstructs a + b and follows the column rule over edges and 4 000 seeded pairs', () => {
  for (const [a, b] of ADD_PAIRS) {
    const label = a + ' + ' + b;
    const calculation = m.addSteps(a, b);
    const { steps } = calculation;
    const top = digitsFromRight(a), bottom = digitsFromRight(b);
    const columns = Math.max(top.length, bottom.length);
    const carry = transfers('+', a, b);
    assert.deepEqual([calculation.op, calculation.a, calculation.b, calculation.result], ['+', a, b, a + b], label);
    assert.ok(steps.length === columns || (carry[columns - 1] && steps.length === columns + 1), label);
    assert.equal(rebuild(steps), a + b, label);
    steps.forEach((s, col) => {
      const where = label + ', column ' + col;
      const carryIn = carry[col - 1] || 0;
      const total = (top[col] ?? 0) + (bottom[col] ?? 0) + carryIn;
      assert.deepEqual([s.col, s.place, s.top, s.bottom], [col, PLACES[col], top[col] ?? null, bottom[col] ?? null], where);
      assert.equal(s.carryIn, carryIn, where);
      assert.equal(s.total, total, where);
      // The final step can write the extra high digit directly or carry it to its own step.
      if (col < steps.length - 1 || total < 10) assert.equal(s.carryOut, carry[col], where);
      assert.equal(s.write, col === steps.length - 1 ? total : total % 10, where);
    });
  }
});

test('subSteps follows the Vietnamese borrow rule and omits all leading zeroes over edges and 4 000 seeded pairs', () => {
  for (const [a, b] of SUB_PAIRS) {
    const label = a + ' − ' + b;
    const calculation = m.subSteps(a, b);
    const { steps } = calculation;
    const top = digitsFromRight(a), bottom = digitsFromRight(b);
    const carry = transfers('-', a, b);
    assert.deepEqual([calculation.op, calculation.a, calculation.b, calculation.result], ['-', a, b, a - b], label);
    assert.equal(steps.length, top.length, label);
    assert.equal(rebuild(steps), a - b, label);
    assert.equal(steps.filter((s) => s.written).map((s) => s.write).reverse().join(''), String(a - b), label);
    steps.forEach((s, col) => {
      const where = label + ', column ' + col;
      const carryIn = carry[col - 1] || 0;
      const under = (bottom[col] ?? 0) + carryIn;
      const borrow = top[col] < under;
      const topUsed = top[col] + (borrow ? 10 : 0);
      assert.deepEqual([s.col, s.place, s.top, s.bottom], [col, PLACES[col], top[col], bottom[col] ?? null], where);
      assert.equal(s.carryIn, carryIn, where);
      assert.equal(s.under, under, where);
      assert.equal(s.borrow, borrow, where);
      assert.equal(s.carryOut, Number(borrow), where);
      assert.equal(s.topUsed, topUsed, where);
      assert.equal(s.write, topUsed - under, where);
      assert.equal(s.written, col < String(a - b).length, where);
    });
  }
});

test('addSteps and subSteps refuse invalid operands and out-of-range results', () => {
  for (const calculate of [m.addSteps, m.subSteps]) {
    for (const bad of [-1, 1.5, MAX + 1, NaN, Infinity, '5']) {
      assert.throws(() => calculate(bad, 0), 'first operand ' + bad);
      assert.throws(() => calculate(0, bad), 'second operand ' + bad);
    }
  }
  assert.throws(() => m.addSteps(99999, 2));
  assert.throws(() => m.addSteps(MAX, 1));
  assert.throws(() => m.subSteps(12345, 12346));
});

test('check accepts exactly the right result and inverse shows the arithmetic in both languages', () => {
  for (const [op, pairs] of [['+', ADD_PAIRS], ['-', SUB_PAIRS]]) {
    for (const [a, b] of pairs) {
      const expected = op === '+' ? a + b : a - b;
      for (const result of new Set([expected, expected - 1, expected + 1, 0, MAX])) {
        const back = op === '+' ? result - b : result + b;
        const equation = [format(result), op === '+' ? '−' : '+', format(b), '=', format(back)].join(' ');
        assert.equal(m.check(op, a, b, result), result === expected, a + op + b + ' = ' + result);
        assert.deepEqual({ ...m.inverse(op, a, b, result) }, { vi: equation, en: equation });
      }
    }
  }
});

test('carries counts the transfers between operand columns and zeroBorrows finds only borrowed zeroes', () => {
  for (const [a, b] of ADD_PAIRS) {
    // Additions that carry past both operands are tested separately below.
    if (String(a + b).length > Math.max(String(a).length, String(b).length)) continue;
    assert.equal(m.carries('+', a, b), transfers('+', a, b).filter(Boolean).length, a + ' + ' + b);
  }
  for (const [a, b] of SUB_PAIRS) {
    const borrow = transfers('-', a, b);
    const top = digitsFromRight(a);
    assert.equal(m.carries('-', a, b), borrow.filter(Boolean).length, a + ' − ' + b);
    assert.deepEqual([...m.zeroBorrows(a, b)], PLACES.filter((_, i) => borrow[i] && top[i] === 0), a + ' − ' + b);
  }
  assert.deepEqual([...m.zeroBorrows(50000, 18735)], ['ones', 'tens', 'hundreds', 'thousands']);
  assert.deepEqual([...m.zeroBorrows(40000, 12350)], ['tens', 'hundreds', 'thousands']);
});

test('the leftmost column writes its whole total, as in the exercise book (no carry mark there)', () => {
  // Reviewed by Opus: same convention as m3-ops-10000 and the Vietnamese school method ("9 thêm 1 bằng 10, viết 10").
  for (const a of [9, 99, 999, 9999, 99999]) {
    const steps = m.addSteps(a, 1).steps, last = steps[steps.length - 1];
    assert.equal(last.carryOut, 0, a + ' + 1');
    assert.equal(last.write, 10, a + ' + 1 writes 10 in the leftmost column');
    assert.equal(m.carries('+', a, 1), String(a).length - 1, a + ' + 1');
  }
  assert.equal(m.addSteps(99999, 1).result, MAX);
});

// Compute each wrong calculation directly with decimal place values and no carry state.
function digitwise(a, b, combine) {
  let result = 0;
  for (let unit = 1; unit <= Math.max(1, a, b); unit *= 10) {
    const top = Math.floor(a / unit) % 10, bottom = Math.floor(b / unit) % 10;
    result += unit * combine(top, bottom);
  }
  return result;
}

test('mistake models equal independent digitwise references and go wrong whenever a transfer is needed', () => {
  for (const [a, b] of ADD_PAIRS) {
    const wrong = m.addNoCarry(a, b);
    assert.equal(wrong, digitwise(a, b, (x, y) => (x + y) % 10), a + ' + ' + b);
    assert.equal(wrong === a + b, !transfers('+', a, b).some(Boolean), a + ' + ' + b);
  }
  for (const [a, b] of SUB_PAIRS) {
    const reversed = m.subReversed(a, b), noCarry = m.subNoCarry(a, b);
    const label = a + ' − ' + b;
    assert.equal(reversed, digitwise(a, b, (x, y) => Math.max(x, y) - Math.min(x, y)), label);
    assert.equal(noCarry, digitwise(a, b, (x, y) => (10 + x - y) % 10), label);
    const needsBorrow = transfers('-', a, b).some(Boolean);
    assert.equal(reversed === a - b, !needsBorrow, label);
    assert.equal(noCarry === a - b, !needsBorrow, label);
  }
});

test('diagnose identifies the tens mistakes in the two worked examples', () => {
  assert.equal(m.diagnose('+', 47386, 25748, 1, 2).kind, 'forgot-carry');
  assert.equal(m.diagnose('+', 47386, 25748, 1, 1).kind, 'wrote-tens');
  assert.equal(m.diagnose('+', 47386, 25748, 1, 3), null);
  assert.equal(m.diagnose('−', 50000, 18735, 1, 4).kind, 'reversed');
  assert.equal(m.diagnose('−', 50000, 18735, 1, 7).kind, 'forgot-carry');
  assert.equal(m.diagnose('−', 50000, 18735, 1, 6), null);
});

test('diagnose names the usual mistake first when two mistakes give the same digit, and never gives the digit away', () => {
  // 40 000 − 20 505, hundreds: 10 − 6 = 4. Writing 5 (10 − 5) is "forgot the +1", not "bottom − top".
  assert.equal(m.diagnose('-', 40000, 20505, 2, 4), null);
  assert.equal(m.diagnose('-', 40000, 20505, 2, 5).kind, 'forgot-carry');
  assert.equal(m.diagnose('-', 40000, 20505, 2, 6).kind, 'reversed');
  // 64 999 + 35 001, last column 6 + 3 + 1 = 10: one digit only, or the 1 forgotten.
  assert.equal(m.diagnose('+', 64999, 35001, 4, 10), null);
  assert.equal(m.diagnose('+', 64999, 35001, 4, 0).kind, 'whole-last');
  assert.equal(m.diagnose('+', 64999, 35001, 4, 1).kind, 'whole-last');
  assert.equal(m.diagnose('+', 64999, 35001, 4, 9).kind, 'forgot-carry');
  // 95 + 95: the last column writes 19; forgetting the 1 writes 18.
  assert.equal(m.diagnose('+', 95, 95, 1, 19), null);
  assert.equal(m.diagnose('+', 95, 95, 1, 18).kind, 'forgot-carry');
  // the forgot-carry message asks for the sum again instead of giving it
  const tens = m.diagnose('+', 47386, 25748, 1, 2);
  assert.match(tens.vi, /8 \+ 4 \+ 1/);
  assert.doesNotMatch(tens.vi, /13/);
  // a column where only one number has a digit says "5 + 1", not "5 + 0 + 1"
  const short = m.diagnose('+', 85345, 4720, 4, 3);
  assert.equal(short.kind, 'other');
  assert.match(short.vi, /cộng lại: 8 \+ 1 \(nhớ\)/);
});

test('diagnose accepts exactly the written value and explains every wrong digit over the seeded pairs', () => {
  for (const [op, pairs] of [['+', ADD_PAIRS], ['-', SUB_PAIRS]]) {
    for (const [a, b] of pairs) {
      const top = digitsFromRight(a), bottom = digitsFromRight(b);
      const columns = op === '+' ? Math.max(top.length, bottom.length) : top.length;
      const result = op === '+' ? a + b : a - b;
      const carry = transfers(op, a, b);
      for (let col = 0; col < columns; col++) {
        const where = a + ' ' + op + ' ' + b + ', column ' + col;
        const leftmost = col === columns - 1;
        const remaining = Math.floor(result / 10 ** col);
        const right = leftmost ? remaining : remaining % 10;
        assert.equal(m.diagnose(op, a, b, col, right), null, where);

        const x = top[col] ?? 0, y = bottom[col] ?? 0;
        const carryIn = carry[col - 1] || 0;
        const mistakes = [];
        // When two mistakes give the same digit, the first explanation wins.
        if (op === '+') {
          const total = x + y + carryIn;
          // In the leftmost column the child writes the whole total, so forgetting the 1 writes the whole x + y.
          if (carryIn) mistakes.push([leftmost ? x + y : (x + y) % 10, 'forgot-carry']);
          if (!leftmost && total >= 10) mistakes.push([Math.floor(total / 10), 'wrote-tens']);
          if (leftmost && total >= 10) mistakes.push([total % 10, 'whole-last'], [Math.floor(total / 10), 'whole-last']);
        } else {
          // "Forgot the +1" is checked before "bottom − top without the +1", which is two mistakes at once.
          if (carry[col]) mistakes.push([y + carryIn - x, 'reversed']);
          if (carryIn) mistakes.push([(10 + x - y) % 10, 'forgot-carry']);
          if (carry[col] && y > x) mistakes.push([y - x, 'reversed']);
        }

        // The pad of the leftmost column of a sum also offers 10 … x + y + 1 (from the visible digits only).
        const maxDigit = op === '+' && leftmost ? Math.max(9, x + y + 1) : 9;
        for (let digit = 0; digit <= maxDigit; digit++) {
          if (digit === right) continue;
          const label = where + ', wrote ' + digit;
          const expected = mistakes.find(([wrong]) => wrong === digit)?.[1] ?? 'other';
          const feedback = m.diagnose(op, a, b, col, digit);
          assert.equal(feedback?.kind, expected, label);
          for (const lang of LANGS) {
            assert.equal(typeof feedback[lang], 'string', label + ' ' + lang);
            assert.ok(feedback[lang].trim(), label + ' ' + lang);
          }
          assert.doesNotMatch(feedback.en.normalize('NFD'), VI_DIACRITICS, label + ' en');
        }
      }
    }
  }
});

test('diagnose throws for out-of-range and fractional column indices', () => {
  for (const [op, a, b] of [['+', 47386, 25748], ['-', 50000, 18735]]) {
    for (const col of [-1, 5, 1.5]) {
      assert.throws(() => m.diagnose(op, a, b, col, 0), op + ' column ' + col);
    }
  }
});

test('diagnose rejects the array length property as a nonexistent column', () => {
  assert.throws(() => m.diagnose('+', 47386, 25748, 'length', 2));
});

const attr = (tag, name) => new RegExp('\\s' + name + '="([^"]*)"').exec(tag)?.[1];
const hasClass = (tag, cls) => (attr(tag, 'class') || '').split(/\s+/).includes(cls);
const textNodes = (svg) => Array.from(svg.matchAll(/(<text\b[^>]*>)([^<]*)<\/text>/g), ([, tag, text]) => ({ tag, text }));
const tagsWithClass = (svg, element, cls) => (svg.match(new RegExp('<' + element + '\\b[^>]*>', 'g')) || [])
  .filter((tag) => hasClass(tag, cls));
const textsOf = (svg, cls) => textNodes(svg).filter(({ tag }) => hasClass(tag, cls));
const xOf = ({ tag }) => Number(attr(tag, 'x'));
const digitsShown = (svg, cls) => textsOf(svg, cls).sort((a, b) => xOf(a) - xOf(b)).map(({ text }) => text).join('');

function assertColumn(svg, op, a, b, result) {
  const sign = op === '+' ? '+' : '−';
  assert.deepEqual(textsOf(svg, 'sign').map(({ text }) => text), [sign]);
  assert.equal(digitsShown(svg, 'dg-top'), String(a));
  assert.equal(digitsShown(svg, 'dg-bot'), String(b));
  assert.equal(digitsShown(svg, 'dg-res'), String(result));
}

function assertMarks(svg, op, count) {
  assert.deepEqual(textsOf(svg, 'carry').map(({ text }) => text), Array(count).fill(op === '+' ? '1' : '+1'));
  assert.deepEqual(textsOf(svg, 'ten').map(({ text }) => text), Array(op === '-' ? count : 0).fill('1'));
}

test('columnSvg writes the digits and draws one marker per carry or borrow between operand columns', () => {
  for (const [op, a, b] of [['+', 47386, 25748], ['+', 52345, 4120], ['+', 0, 0], ['-', 50000, 18735],
    ['-', 40000, 12350], ['-', MAX, 1], ['-', 100, 99], ['-', MAX, MAX], ['-', 63482, 21350]]) {
    const svg = m.columnSvg(op, a, b);
    assertColumn(svg, op, a, b, op === '+' ? a + b : a - b);
    assertMarks(svg, op, transfers(op, a, b).filter(Boolean).length);
  }
  assertColumn(m.columnSvg('+', 99999, 1), '+', 99999, 1, MAX);
});

test('columnSvg marks the four carries of 99 999 + 1 and writes 10 in the leftmost column', () => {
  assertMarks(m.columnSvg('+', 99999, 1), '+', 4);
});

test('columnSvg upto reveals only completed steps, including borrows in unwritten columns', () => {
  for (const [op, a, b] of [['+', 47386, 25748], ['-', 50000, 18735], ['-', 100, 99], ['-', 10, 10]]) {
    const result = String(op === '+' ? a + b : a - b);
    const carry = transfers(op, a, b);
    const columns = Math.max(String(a).length, String(b).length);
    for (let upto = 0; upto <= columns + 1; upto++) {
      const svg = m.columnSvg(op, a, b, { upto });
      assertColumn(svg, op, a, b, upto === 0 ? '' : result.slice(-upto));
      assertMarks(svg, op, carry.slice(0, upto).filter(Boolean).length);
    }
  }
});

function assertShiftedOnePlace(svg) {
  const top = textsOf(svg, 'dg-top').map(xOf).sort((a, b) => a - b);
  const bottom = textsOf(svg, 'dg-bot').map(xOf).sort((a, b) => a - b);
  assert.deepEqual(bottom, top.slice(0, -1), 'each bottom digit is one column left of its proper place');
}

test('columnSvg can show a deliberate wrong result and shift the bottom row left by a column', () => {
  const a = 52345, b = 4120, wrong = a + 10 * b;
  const svg = m.columnSvg('+', a, b, { wrong, shift: 1 });
  assertColumn(svg, '+', a, b, 93545);
  assertShiftedOnePlace(svg);
  assertMarks(svg, '+', 0);
  assertColumn(m.columnSvg('-', 10000, 1, { wrong: 0 }), '-', 10000, 1, 0);
});

function assertMentions(pair, ...values) {
  for (const lang of LANGS) {
    const shown = numbersIn(pair[lang]);
    for (const value of values) assert.ok(shown.includes(value), lang + ' must show ' + format(value) + ' in ' + pair[lang]);
  }
}

test('every story shows both operands and asks for the result of the appropriate operation', () => {
  const operations = { join: '+', more: '+', take: '-', less: '-', part: '-' };
  assert.deepEqual(new Set(Array.from(m.STORIES, (s) => s.kind)), new Set(Object.keys(operations)));
  for (const story of m.STORIES) {
    const op = operations[story.kind];
    assert.equal(m.storyOp(story), op, story.id);
    assert.equal(m.storyAnswer(story), op === '+' ? story.a + story.b : story.a - story.b, story.id);
    assertMentions(story.text, story.a, story.b);
  }
  const tricky = m.story('tricky');
  assert.match(tricky.text.vi, /nhiều hơn/);
  assert.equal(m.storyOp(tricky), '-');
  assert.equal(m.storyAnswer(tricky), 19000);
});

test('barSvg draws each story to one scale and replaces its single red question mark with the answer', () => {
  for (const story of m.STORIES) {
    const { a, b, kind, id } = story;
    const expected = {
      join: [a, b], take: [b, a - b], part: [b, a - b],
      more: [a, a, b], less: [a, a - b, b]
    }[kind];
    for (const answer of [false, true]) {
      const svg = m.barSvg(story, answer ? { answer } : undefined);
      const bars = tagsWithClass(svg, 'rect', 'bar').map((tag) => ({
        value: Number(attr(tag, 'data-value')), width: Number(attr(tag, 'width'))
      }));
      assert.deepEqual(bars.map((bar) => bar.value).sort((x, y) => x - y), expected.sort((x, y) => x - y), id);
      const largest = bars.reduce((best, bar) => bar.value > best.value ? bar : best);
      const scale = largest.width / largest.value;
      assert.ok(scale > 0, id);
      for (const { value, width } of bars) {
        assert.ok(width > 0 && Math.abs(width - scale * value) <= 1, id + ' bar for ' + value);
      }
      const marks = textsOf(svg, 'q-mark');
      assert.equal(marks.length, 1, id);
      const result = kind === 'join' || kind === 'more' ? a + b : a - b;
      assert.equal(marks[0].text, answer ? format(result) : '?', id);
      assert.equal(textNodes(svg).filter(({ text }) => text === '?').length, answer ? 0 : 1, id);
      if (!answer) assert.match(attr(marks[0].tag, 'fill'), /^(red|#dc2626)$/i, id);
    }
  }
});

function assertEquation(pair, op, a, b, result) {
  const equation = [format(a), op === '+' ? '+' : '−', format(b), '=', result === '?' ? '?' : format(result)].join(' ');
  for (const lang of LANGS) assert.ok(pair[lang].includes(equation), lang + ' must show ' + equation);
}

function assertOptionNumber(option, value) {
  for (const lang of LANGS) assert.deepEqual(numbersIn(option.text[lang]), [value], option.text[lang]);
}

function assertWrongOptions(q, values) {
  for (const lang of LANGS) {
    const wrong = q.options.filter((o) => !o.correct).map((o) => numbersIn(o.text[lang]));
    assert.deepEqual(Array.from(wrong.sort((a, b) => a[0] - b[0])), values.map((n) => [n]).sort((a, b) => a[0] - b[0]), q.id + ' ' + lang);
  }
}

function assertCommonErrors(q, values) {
  assert.deepEqual(Array.from(q.commonErrors, (error) => error.value).sort((a, b) => a - b), values.sort((a, b) => a - b), q.id);
  assert.ok(q.commonErrors.every((error) => error.value !== q.answer), q.id);
}

test('the hook shows Minh’s reversed digits and points to the correct difference', () => {
  const a = 40000, b = 12350;
  assert.equal(m.subReversed(a, b), 32350);
  assertColumn(hook.figure.svg, '-', a, b, 32350);
  assertMentions(hook.scenario, a, b, 32350);
  assert.equal(sub(a, b), 27650);
  assertOptionNumber(hook.options[hook.answer], 27650);
});

test('the addition chain shows 47 386 + 25 748 with four carries and checks it by subtraction', () => {
  const [align, ones, tens, done, check] = chainOf('Cộng có nhớ');
  const a = 47386, b = 25748, result = add(a, b);
  assert.equal(result, 73134);
  for (const [item, digits, marks] of [[align, '', 0], [ones, '4', 1], [tens, '34', 2], [done, result, 4]]) {
    assertColumn(item.svg, '+', a, b, digits);
    assertMarks(item.svg, '+', marks);
  }
  assert.equal(sub(result, b), a);
  assertColumn(check.svg, '-', result, b, a);
});

test('the subtraction chain borrows from four zero columns and checks the difference by addition', () => {
  const [ones, tens, done, check] = chainOf('Trừ qua chữ số 0');
  const a = 50000, b = 18735, result = sub(a, b);
  assert.equal(result, 31265);
  for (const [item, digits, marks] of [[ones, '5', 1], [tens, '65', 2], [done, result, 4]]) {
    assertColumn(item.svg, '-', a, b, digits);
    assertMarks(item.svg, '-', marks);
  }
  assert.equal(add(result, b), a);
  assertColumn(check.svg, '+', result, b, a);
});

function numberCards(svg) {
  return Array.from(svg.matchAll(/(<g\b[^>]*>)([\s\S]*?)<\/g>/g), ([, tag, body]) => ({ tag, body }))
    .filter(({ tag }) => hasClass(tag, 'ncard'))
    .map(({ tag, body }) => {
      const value = Number(attr(tag, 'data-value'));
      const [label] = textNodes(body);
      assert.equal(label.text, format(value));
      return { value, x: xOf(label), gone: hasClass(tag, 'gone') };
    });
}

test('mental maths pictures add 3 ten-thousands and 6 thousands to 8 thousands, and cross out 3 of 9 cards', () => {
  const [addition, subtraction] = chainOf('Tính nhẩm');
  const plus = textNodes(addition.svg).find(({ text }) => text === '+');
  const cards = numberCards(addition.svg);
  const left = cards.filter((card) => card.x < xOf(plus));
  const right = cards.filter((card) => card.x > xOf(plus));
  assert.equal(cards.length, 17);
  assert.equal(left.filter((card) => card.value === 10000).length, 3);
  assert.equal(left.filter((card) => card.value === 1000).length, 6);
  assert.equal(right.filter((card) => card.value === 1000).length, 8);
  assert.ok(cards.every((card) => !card.gone));
  assert.ok(textNodes(addition.svg).some(({ text }) => text === '36 000 + 8 000 = 44 000'));

  const subCards = numberCards(subtraction.svg);
  assert.equal(subCards.length, 9);
  assert.ok(subCards.every((card) => card.value === 10000));
  assert.equal(subCards.filter((card) => card.gone).length, 3);
  assert.ok(textNodes(subtraction.svg).some(({ text }) => text === '90 000 − 30 000 = 60 000'));
});

test('question ids are unique and every MCQ retry keeps exactly one correct option at the base index', () => {
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  for (const q of questions.filter((q) => q.type === 'mcq')) {
    const correctIndex = (version) => Array.from(version.options.keys()).filter((i) => version.options[i].correct);
    const base = correctIndex(q);
    assert.equal(base.length, 1, q.id);
    for (const [i, variant] of (q.variants || []).entries()) {
      assert.deepEqual(correctIndex(variant), base, q.id + ' variant ' + (i + 1));
    }
  }
});

test('c-carry uses the real sum, the no-carry sum and the sum missing the ones carry', () => {
  const q = questionOf('c-carry');
  const a = 38527, b = 24365, result = add(a, b);
  assertEquation(q.prompt, '+', a, b, '?');
  assert.equal(result, 62892);
  assertOptionNumber(correctOf(q), result);
  assert.equal(m.addSteps(a, b).steps[0].carryOut, 1);
  assertWrongOptions(q, [m.addNoCarry(a, b), result - 10]);
});

test('c-align shows 93 545 for the shifted 41 200 and gives 56 465 in the right feedback', () => {
  const q = questionOf('c-align');
  const a = 52345, b = 4120, result = add(a, b);
  assertMentions(q.prompt, a, b);
  assert.equal(result, 56465);
  assert.equal(add(a, b * 10), 93545);
  assertColumn(q.figure.svg, '+', a, b, 93545);
  assertShiftedOnePlace(q.figure.svg);
  assertMentions(correctOf(q).feedback, result);
});

test('c-zero uses the real difference and both incorrect digitwise differences', () => {
  const q = questionOf('c-zero');
  const a = 80000, b = 34672, result = sub(a, b);
  assertEquation(q.prompt, '-', a, b, '?');
  assert.equal(result, 45328);
  assertOptionNumber(correctOf(q), result);
  assertWrongOptions(q, [m.subReversed(a, b), m.subNoCarry(a, b)]);
});

test('c-sign compares the sum of 67 000 and 5 000 with 73 000', () => {
  const q = why.blocks.find((b) => b.type === 'check' && b.question.id === 'c-sign').question;
  assert.equal(q.type, 'mcq');
  const a = 67000, b = 5000, target = 73000;
  const sum = a + b;
  assert.equal(sum, 72000);
  const sign = sum < target ? '<' : sum > target ? '>' : '=';
  for (const lang of LANGS) {
    assert.ok(q.prompt[lang].includes(format(a) + ' + ' + format(b) + ' … ' + format(target)), lang);
    assert.equal(correctOf(q).text[lang], sign, lang);
    const wrong = Array.from(q.options.filter((o) => !o.correct), (o) => o.text[lang]);
    assert.deepEqual(wrong.sort(), ['>', '='].sort(), lang);
  }
});

test('c-story asks for the smaller quantity and draws its own bars: 30 000 − 8 000 = 22 000', () => {
  const q = questionOf('c-story'), a = 30000, b = 8000;
  assertMentions(q.prompt, a, b);
  assert.equal(sub(a, b), 22000);
  assertOptionNumber(correctOf(q), 22000);
  assertWrongOptions(q, [add(a, b), b]);
  const bars = tagsWithClass(q.figure.svg, 'rect', 'bar').map((tag) => Number(attr(tag, 'data-value')));
  assert.deepEqual(bars.sort((x, y) => x - y), [b, a - b, a]);
  assert.deepEqual(textsOf(q.figure.svg, 'q-mark').map(({ text }) => text), ['?']);
});

test('p-add uses 66 242 with 55 132 and 56 242 for the two missed-carry mistakes', () => {
  const q = questionOf('p-add');
  const a = 29458, b = 36784, noCarry = m.addNoCarry(a, b);
  assertEquation(q.prompt, '+', a, b, '?');
  assert.equal(q.answer, add(a, b));
  assert.equal(q.answer, 66242);
  assert.equal(noCarry, 55132);
  assert.equal(m.addSteps(a, b).steps[3].carryOut, 1);
  assert.equal(q.answer - 10000, 56242);
  assertCommonErrors(q, [noCarry, q.answer - 10000]);
});

test('p-add-error draws the no-carry sum and gives 84 245 in the correct feedback', () => {
  const q = questionOf('p-add-error');
  const a = 56789, b = 27456, wrong = m.addNoCarry(a, b), result = add(a, b);
  assert.equal(result, 84245);
  assertEquation(q.prompt, '+', a, b, wrong);
  assertColumn(q.figure.svg, '+', a, b, wrong);
  assertMentions(correctOf(q).feedback, result);
});

test('p-sub-zero uses 32 655 and three distinct borrow mistakes', () => {
  const q = questionOf('p-sub-zero');
  const a = 60000, b = 27345;
  assertEquation(q.prompt, '-', a, b, '?');
  assert.equal(q.answer, sub(a, b));
  assert.equal(q.answer, 32655);
  assert.equal(m.subSteps(a, b).steps[3].carryOut, 1);
  assert.equal(q.answer + 10000, 42655);
  assertCommonErrors(q, [m.subReversed(a, b), m.subNoCarry(a, b), q.answer + 10000]);
});

test('p-sub-error and its retry show the two intended mistakes and give the correct differences', () => {
  const q = questionOf('p-sub-error');
  for (const [version, a, b, mistake, wrong, right] of [
    [q, 40200, 15860, m.subReversed, 35660, 24340],
    [q.variants[0], 70400, 28150, m.subNoCarry, 52350, 42250]
  ]) {
    assert.equal(mistake(a, b), wrong);
    assert.equal(sub(a, b), right);
    assertEquation(version.prompt, '-', a, b, wrong);
    assertMentions(correctOf(version).feedback, right);
  }
});

test('p-mental and its retry use 45 000 and 44 000', () => {
  const q = questionOf('p-mental');
  assertEquation(q.prompt, '-', 54000, 9000, '?');
  assert.equal(sub(54000, 9000), 45000);
  assertOptionNumber(correctOf(q), sub(54000, 9000));
  assertEquation(q.variants[0].prompt, '+', 38000, 6000, '?');
  assert.equal(add(38000, 6000), 44000);
  assertOptionNumber(correctOf(q.variants[0]), add(38000, 6000));
});

test('p-whatif grows the sum from 73 134 to 73 144 when the second addend grows by ten', () => {
  const q = questionOf('p-whatif');
  const original = add(47386, 25748), result = add(47386, 25758);
  assert.equal(original, 73134);
  assert.equal(result, 73144);
  assert.equal(result - original, 10);
  assertEquation(q.prompt, '+', 47386, 25748, original);
  assertMentions(q.prompt, 25758);
  assertOptionNumber(correctOf(q), result);
});

test('p-choose adds for the bigger quantity and subtracts for the smaller quantity in its retry', () => {
  const q = questionOf('p-choose'), retry = q.variants[0];
  for (const [version, kind, expected] of [[q, 'more', 21000], [retry, 'less', 15500]]) {
    const story = { a: 18250, b: 2750, kind };
    assertMentions(version.prompt, story.a, story.b);
    assert.equal(m.storyAnswer(story), expected);
    assertOptionNumber(correctOf(version), expected);
    assertEquation(correctOf(version).feedback, m.storyOp(story), story.a, story.b, expected);
  }
});

test('p-choose-sort adds only when each item asks for the whole or the bigger number', () => {
  const q = questionOf('p-choose-sort');
  // Identify the quantities and relationship in each prompt, independent of item order.
  const stories = [
    { a: 12000, b: 3000, kind: 'join', relationship: /\bin all\b/i },
    { a: 12000, b: 3000, kind: 'take', relationship: /\bleft\b/i },
    { a: 5000, b: 1200, kind: 'more', relationship: /\bmore than (?:team )?A\b/i },
    { a: 5000, b: 1200, kind: 'less', relationship: /\b(?:fewer|less)\b/i },
    { a: 30000, b: 14000, kind: 'part', relationship: /\bday 2\b/i },
    { a: 5000, b: 1200, kind: 'less', relationship: /\bmore than team B\b/i }
  ];
  assert.equal(q.type, 'classify');
  assert.deepEqual(new Set(Array.from(q.buckets, (bucket) => bucket.id)), new Set(['add', 'sub']));
  assert.equal(q.items.length, stories.length);
  for (const story of stories) {
    const matches = q.items.filter((item) => story.relationship.test(item.text.en));
    assert.equal(matches.length, 1, String(story.relationship));
    const [item] = matches;
    assertMentions(item.text, story.a, story.b);
    assert.equal(item.bucket, m.storyOp(story) === '+' ? 'add' : 'sub', item.text.en);
  }
});

test('a-tickets matches the ticket board and all common errors differ from the 26 360 remaining seats', () => {
  const q = questionOf('a-tickets'), a = 50000, b = 23640;
  assertMentions(q.prompt, a, b);
  const labels = textNodes(apply.figure.svg).map(({ text }) => text);
  assert.ok(labels.includes(format(a)) && labels.includes(format(b)));
  assert.equal(q.answer, sub(a, b));
  assert.equal(q.answer, 26360);
  assertCommonErrors(q, [m.subReversed(a, b), m.subNoCarry(a, b), add(a, b)]);
});

test('a-two-step subtracts to get 18 700 for week two, then adds to get 42 200', () => {
  const q = questionOf('a-two-step'), first = 23500, gap = 4800;
  const second = sub(first, gap), total = add(first, second);
  assertMentions(q.prompt, first, gap);
  assert.equal(second, 18700);
  assert.equal(total, 42200);
  assert.equal(q.answer, total);
  assertEquation(q.explain, '-', first, gap, second);
  assertEquation(q.explain, '+', first, second, total);
  assertCommonErrors(q, [second, add(first, add(first, gap)), add(first, gap)]);
});

test('a-check chooses the sum of the difference and subtrahend, giving back 52 380', () => {
  const q = questionOf('a-check'), a = 52380, b = 17640, result = sub(a, b);
  assert.equal(result, 34740);
  assertEquation(q.prompt, '-', a, b, result);
  assert.equal(add(result, b), a);
  for (const lang of LANGS) assert.equal(correctOf(q).text[lang], '34 740 + 17 640');
  assertEquation(correctOf(q).feedback, '+', result, b, a);
});

test('a-connect links trading ten cards of 1 000 for a card of 10 000 to a carry', () => {
  const q = questionOf('a-connect');
  const { steps } = m.addSteps(17000, 5000);
  assert.equal(q.kind, 'connect');
  assert.equal(steps[3].total, 12);
  for (const lang of LANGS) {
    assert.deepEqual(numbersIn(correctOf(q).text[lang]), [steps[3].write, steps[4].carryIn]);
  }
  assert.match(correctOf(q).text.en, /ten[- ]thousands?/i);
});

test('practice follows the skill order and mixes computation, error finding and what-if questions', () => {
  assert.deepEqual(Array.from(practice.questions, (q) => q.id),
    ['p-add', 'p-add-error', 'p-sub-zero', 'p-sub-error', 'p-mental', 'p-whatif', 'p-choose', 'p-choose-sort']);
  assert.ok(practice.questions.filter((q) => q.kind === 'compute').length <= 2);
  for (const kind of ['find-error', 'what-if']) assert.ok(practice.questions.some((q) => q.kind === kind), kind);
});

test('the lesson validates and is listed in the grade 3 maths manifest and toan3 course', () => {
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  assert.deepEqual(warnings.filter((warning) => warning.includes(id)), []);
  assert.ok(KL.nodeOrder.includes(id));
  const node = KL.nodes[id];
  assert.equal(node.grade, 3);
  assert.equal(node.subject, 'math');
  assert.deepEqual([...node.prerequisites], ['m3-numbers-100000', 'm3-ops-10000']);
  run('js/courses.js');
  assert.ok(KL.courses.get('toan3').chapters.some((chapter) => chapter.ids.includes(id)));
});

function assertSpaceGroups(text, where) {
  for (const token of numberTokens(text)) {
    if (token.replace(/\D/g, '').length >= 4) assert.match(token, /^\d{1,3}( \d{3})+$/, where + ' groups ' + token);
  }
}

test('lesson and story text is bilingual and uses space groups for large numbers, including SVG labels', () => {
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
        if (hasClass(tag, 'en')) assert.doesNotMatch(text.normalize('NFD'), VI_DIACRITICS, path + '.svg English label');
      }
    }
    for (const [key, child] of Object.entries(value)) walk(child, path + '.' + key);
  }
  walk(lesson, 'lesson');
  walk(KL.nodes[id], 'manifest');
  for (const story of m.STORIES) {
    walk({ ...story, svg: m.barSvg(story) }, 'story.' + story.id);
    walk({ svg: m.barSvg(story, { answer: true }) }, 'answeredStory.' + story.id);
  }
});

test('column-lab registers valid examples of carries, borrows and borrowing through zero', () => {
  assert.equal(explore.widget, widgetId);
  assert.equal(typeof widget, 'function');
  assert.equal(m.MAX, MAX);
  for (const op of ['+', '-']) {
    assert.ok(m.EXAMPLES[op].length > 0, op);
    for (const [a, b] of m.EXAMPLES[op]) {
      const result = op === '+' ? add(a, b) : sub(a, b);
      assert.ok([a, b, result].every((n) => Number.isInteger(n) && n >= 0 && n <= MAX), a + op + b);
      assert.equal(m.invalid(op, a, b), null, a + op + b);
      assert.ok(m.carries(op, a, b) > 0, a + op + b);
    }
  }
  assert.ok(m.EXAMPLES['-'].some(([a, b]) => m.zeroBorrows(a, b).length > 0));
});

test('all five explore tasks are automatic, including self', () => {
  assert.equal(explore.tasks.length, 5);
  assert.equal(explore.tasks.filter((task) => task.id === 'self').length, 1);
  assert.ok(explore.tasks.every((task) => task.auto === true));
});

test('every subtraction preset demonstrates a borrow', () => {
  assert.deepEqual(Array.from(m.EXAMPLES['-'].filter(([a, b]) => m.carries('-', a, b) === 0), (pair) => [...pair]), []);
});

/* Added by Opus after the PR #26 review: the missing-addend problem that exam question t3-missing5 links to. */
test('a-missing finds the missing addend 17 600 = 30 000 − 12 400; the "missing" bar story uses other numbers', () => {
  const q = questionOf('a-missing'), story = m.story('missing');
  assert.equal(q.type, 'numeric');
  assert.equal(story.kind, 'part');
  assert.equal(m.storyOp(story), '-');
  assert.equal(m.storyAnswer(story), 20800);
  assert.equal(q.answer, 17600);
  assert.equal(q.answer, 30000 - 12400);
  assert.equal(q.answer + 12400, 30000, 'thử lại');
  assertMentions(q.prompt, 12400, 30000);
  assertCommonErrors(q, [30000 + 12400, m.subReversed(30000, 12400), m.subNoCarry(30000, 12400)]);
  const chain = chainOf('Chọn phép tính');
  assert.ok(chain.some((it) => it.text.vi.includes('? + 14 200 = 35 000')), 'the reasoning chain shows the missing addend');
});

test('the widget never works out a question: no preset or story shares the numbers of a check, practice or apply question', () => {
  const shown = [...m.EXAMPLES['+'], ...m.EXAMPLES['-'], ...m.STORIES.map((s) => [s.a, s.b])];
  for (const q of questions) {
    // p-whatif starts from the worked example 47 386 + 25 748 on purpose and prints its sum.
    if (q.id === 'p-whatif') continue;
    for (const version of [q, ...(q.variants || [])]) {
      const asked = numbersIn(version.prompt.vi);
      for (const [a, b] of shown) assert.ok(!(asked.includes(a) && asked.includes(b)), q.id + ' repeats ' + a + ', ' + b);
    }
  }
});

/* Idea added 10/12/2026 (Illustrative Mathematics K–5 Grade 3 Unit 3, idea only; see docs/spec-lop3/m3-ops-100000.md). */
test('nguồn mở đợt 3: estimate 50 000 − 18 735 with round ten thousands', () => {
  assert.equal(lesson.version, 6);
  const blocks = lesson.steps.why.blocks;
  assert.ok(blocks.length <= 14);
  const i = blocks.findIndex((b) => b.id === 'm3-ops100k-fig-estimate');
  assert.ok(i > 0);
  assert.equal(blocks[i - 1].title.vi, 'Tính nhẩm số tròn nghìn');
  assert.equal(Math.round(18735 / 10000) * 10000, 20000);
  assert.match(blocks[i].svg, /50 000 − 20 000 = 30 000/);
  assert.ok(Math.abs(50000 - 18735 - 30000) < 5000);
});

test('m3-ops-100000: version is 6 and Rule 91 SVG text fits boxes using text-anchor edges (with negative self-tests)', () => {
  const L = KL.lessons['m3-ops-100000'];
  assert.equal(L.version, 6);

  function checkSvgRule91(svg, label) {
    const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    const vbw = vb ? Number(vb[1]) : 400;
    const vbh = vb ? Number(vb[2]) : 220;
    const rects = [{ x: 0, y: 0, w: vbw, h: vbh }];
    const rectRe = /<rect\b([^>]*?)\/?>/g;
    let rm;
    while ((rm = rectRe.exec(svg)) !== null) {
      const attrs = rm[1];
      const get = (k) => { const mm = attrs.match(new RegExp('\\s' + k + '="([\\d.-]+)"')); return mm ? Number(mm[1]) : null; };
      const rx = get('x') || 0, ry = get('y') || 0, rw = get('width'), rh = get('height');
      if (rw && rh && rw >= 60 && rh >= 24) rects.push({ x: rx, y: ry, w: rw, h: rh });
    }
    const textRe = /<text\b([^>]*)>([^<]*)<\/text>/g;
    let tm;
    const errs = [];
    while ((tm = textRe.exec(svg)) !== null) {
      const attrs = tm[1], txt = tm[2].trim();
      if (!txt) continue;
      const getNum = (k) => { const mm = attrs.match(new RegExp('\\s' + k + '="([\\d.-]+)"')); return mm ? Number(mm[1]) : null; };
      const getStr = (k) => { const mm = attrs.match(new RegExp('\\s' + k + '="([^"]+)"')); return mm ? mm[1] : ''; };
      const x = getNum('x'), y = getNum('y'), fs = getNum('font-size');
      if (x == null || y == null || fs == null) continue;
      const anchor = getStr('text-anchor') || 'start';
      if (fs < 18) errs.push(label + ': font-size ' + fs + ' < 18 for "' + txt + '"');
      const factor = 1;   // EN font sizes in the SVG are already the shrunk ones
      const estW = txt.length * 0.55 * fs * factor;
      let left = x, right = x + estW;
      if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
      else if (anchor === 'end') { left = x - estW; right = x; }
      // Find smallest enclosing rect containing (x, y)
      let box = rects[0];
      for (const r of rects) {
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 12) {
          if (r.w * r.h < box.w * box.h) box = r;
        }
      }
      if (left < box.x + 8 || right > box.x + box.w - 8) {
        errs.push(label + ': "' + txt + '" (' + anchor + ', fs=' + fs + ', estW=' + estW.toFixed(1) + ') edges [' + left.toFixed(1) + ', ' + right.toFixed(1) + '] outside [' + (box.x + 8) + ', ' + (box.x + box.w - 8) + ']');
      }
    }
    return errs;
  }

  // Negative self-test 1: overflowing width
  const badWide = '<svg viewBox="0 0 400 120"><rect x="10" y="10" width="120" height="80"/><text x="70" y="55" text-anchor="middle" font-size="22">Chữ rất dài tràn khung</text></svg>';
  assert.ok(checkSvgRule91(badWide, 'badWide').length > 0, 'must catch overflowing text');

  // Negative self-test 2: off-center middle-anchored text that fits box width but overflows left edge
  const badOffCenter = '<svg viewBox="0 0 400 120"><rect x="10" y="10" width="220" height="80"/><text x="42" y="55" text-anchor="middle" font-size="22">Lệch trái rồi</text></svg>';
  assert.ok(checkSvgRule91(badOffCenter, 'badOffCenter').length > 0, 'must catch off-center middle-anchored text');

  // Negative self-test 3: an English label is measured at its own font size; an rx before x must not be read as x
  const badEn = '<svg viewBox="0 0 400 120"><rect rx="12" x="14" y="10" width="372" height="80"/><text class="en" x="200" y="55" text-anchor="middle" font-size="19">10 cards of 1 000 = 1 card of 10 000</text></svg>';
  assert.ok(checkSvgRule91(badEn, 'badEn').length > 0, 'must catch an English label that is too wide');

  // Walk all SVGs in lesson
  const allErrs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') allErrs.push(...checkSvgRule91(v.svg, trail));
    for (const [k, ch] of Object.entries(v)) walk(ch, trail + '.' + k);
  })(L, 'm3-ops-100000');
  assert.deepEqual(allErrs, [], allErrs.join('\n'));
});

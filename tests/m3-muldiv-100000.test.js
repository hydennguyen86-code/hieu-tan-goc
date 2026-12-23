/* Pure model, picture marks and answer facts for the m3-muldiv-100000 lesson. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({
  lessons: ['m3-mul-div', 'm3-numbers-10000', 'm3-ops-10000', 'm3-muldiv-100000'],
  exams: ['toan3-t4', 'toan3-t5']
});
const id = 'm3-muldiv-100000';
const widget = `${id}/muldiv-lab`;
const m = KL.widgets[widget].model;
const lesson = KL.lessons[id];
const { steps } = lesson;
const checks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const question = (id) => [...checks, ...practice, ...apply].find((q) => q.id === id);
const chainOf = (prefix) => steps.why.blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(prefix)).items;
const correctOf = (q) => q.options.find((o) => o.correct);
const wrongOf = (q) => q.options.filter((o) => !o.correct);
const languages = ['vi', 'en'];
const limit = 100000;

function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}

function sampleCases(op, seed, perDivisor) {
  const random = seeded(seed);
  const cases = op === 'x' ? [[9, 9], [19999, 5], [21427, 3], [50000, 2], [13052, 6]] :
    [[12408, 4], [36248, 4], [17435, 4], [35140, 7], [27045, 9]];
  for (let d = 2; d <= 9; d++) {
    const max = op === 'x' ? Math.floor(limit / d) : limit;
    for (const a of [1, d - 1, d, d + 1, 999, 1000, 9999, 10000, max - 1, max]) cases.push([a, d]);
    for (let i = 0; i < perDivisor; i++) cases.push([1 + Math.floor(random() * max), d]);
  }
  return cases;
}

function mulColumn(a, d, col) {
  const place = 10 ** col;
  const digit = Math.floor(a / place) % 10;
  const carryIn = Math.floor(((a % place) * d) / place);
  const product = digit * d;
  const total = product + carryIn;
  const leftmost = place * 10 > a;
  return { digit, carryIn, product, total, leftmost, write: leftmost ? total : total % 10 };
}

/* ---------- written calculation and checking ---------- */

test('mulSteps writes and carries from the right and rebuilds the product', () => {
  for (const [a, d] of sampleCases('x', 20261206, 125)) {
    const calc = m.mulSteps(a, d);
    assert.deepEqual([calc.op, calc.a, calc.b, calc.result], ['x', a, d, a * d]);
    assert.equal(calc.steps.length, String(a).length, `${a} × ${d}`);
    let rebuilt = 0;
    let carries = 0;
    for (const [col, step] of calc.steps.entries()) {
      const { digit, carryIn, product, total, leftmost, write } = mulColumn(a, d, col);
      const carryOut = leftmost ? 0 : Math.floor(total / 10);
      assert.deepEqual(
        [step.col, step.digit, step.carryIn, step.product, step.total, step.write, step.carryOut],
        [col, digit, carryIn, product, total, write, carryOut], `${a} × ${d}, column ${col}`
      );
      rebuilt += step.write * 10 ** col;
      carries += Number(carryOut > 0);
    }
    assert.equal(rebuilt, a * d);
    assert.equal(m.carries(a, d), carries, `${a} × ${d}`);
  }
});

test('divSteps starts with the smallest usable prefix and writes a digit for every bring-down', () => {
  for (const [a, d] of sampleCases(':', 20261207, 125)) {
    const calc = m.divSteps(a, d);
    const dividend = String(a);
    const q = Math.floor(a / d), r = a % d;
    assert.deepEqual([calc.op, calc.a, calc.b, calc.quotient, calc.remainder], [':', a, d, q, r]);
    assert.deepEqual({ ...calc.result }, { q, r });
    assert.ok(0 <= calc.remainder && calc.remainder < d);

    const first = calc.steps[0];
    assert.equal(first.partial, Number(dividend.slice(0, first.end + 1)));
    assert.ok(first.partial >= d || first.end === dividend.length - 1);
    assert.ok(Number(dividend.slice(0, first.end)) < d, `${a} : ${d}, smallest prefix`);
    assert.equal(first.line, null);
    assert.equal(first.brought, null);

    for (const [i, step] of calc.steps.entries()) {
      const label = `${a} : ${d}, step ${i}`;
      if (i > 0) {
        const previous = calc.steps[i - 1];
        assert.equal(step.end, previous.end + 1, label);
        assert.equal(step.brought, Number(dividend[step.end]), label);
        assert.equal(step.partial, previous.rem * 10 + step.brought, label);
        assert.deepEqual({ ...step.line }, { text: `${previous.rem}${step.brought}`, end: step.end }, label);
      }
      assert.equal(step.q, Math.floor(step.partial / d), label);
      assert.ok(Number.isInteger(step.q) && step.q >= 0 && step.q <= 9, label);
      assert.equal(step.product, step.q * d, label);
      assert.equal(step.rem, step.partial - step.product, label);
      assert.ok(0 <= step.rem && step.rem < d, label);
    }
    const last = calc.steps.at(-1);
    assert.equal(last.end, dividend.length - 1);
    assert.equal(last.rem, r);
    assert.deepEqual({ ...calc.remLine }, { text: String(r), end: dividend.length - 1 });
    assert.equal(calc.steps.map((s) => s.q).join(''), String(q), `${a} : ${d}, including every zero`);
    assert.equal(m.zeroDigits(a, d), [...String(q).slice(1)].filter((digit) => digit === '0').length);
  }
});

test('step functions reject operands outside their whole-number ranges', () => {
  const invalid = [[12, 1], [12, 10], [12, 0], [12, -2], [12, 2.5], [2.5, 3],
    [0, 4], [-1, 4], ['12', 3], [12, '3'], [Infinity, 3], [12, NaN]];
  for (const [a, d] of invalid) {
    assert.throws(() => m.mulSteps(a, d), /mulSteps needs/, `${a} × ${d}`);
    assert.throws(() => m.divSteps(a, d), /divSteps needs/, `${a} : ${d}`);
  }
  assert.throws(() => m.mulSteps(50001, 2), /mulSteps needs/);
  assert.throws(() => m.divSteps(100001, 9), /divSteps needs/);
});

test('check accepts precisely the right whole-number product or quotient and remainder', () => {
  for (const [a, d] of sampleCases('x', 20261208, 25)) {
    for (const result of [a * d - d, a * d - 1, a * d, a * d + 1, a * d + d]) {
      assert.equal(m.check('x', a, d, result), result === a * d, `${a} × ${d} = ${result}`);
    }
  }
  for (const [a, d] of sampleCases(':', 20261209, 25)) {
    const q = Math.floor(a / d), r = a % d;
    const results = [{ q, r }, { q, r: r + 1 }, { q: q + 1, r },
      { q: q - 1, r: r + d }, { q: q + 1, r: r - d }];
    for (const result of results) {
      assert.equal(m.check(':', a, d, result), result.q === q && result.r === r,
        `${a} : ${d}, q=${result.q}, r=${result.r}`);
    }
    assert.equal(m.check(':', a, d, q), r === 0, 'a bare quotient means no remainder');
  }
});

test('check rejects fractional quotients and remainders', () => {
  // 2.25 × 2 + 0.5 = 5, but 5 : 2 has the whole quotient 2 and remainder 1.
  assert.equal(m.check(':', 5, 2, { q: 2.25, r: 0.5 }), false);
});

test('inverse shows the opposite operation, including a nonzero remainder when needed', () => {
  assert.deepEqual({ ...m.inverse('x', 21427, 3, 64281) }, { vi: '64 281 : 3 = 21 427', en: '64 281 ÷ 3 = 21 427' });
  for (const lang of languages) {
    assert.equal(m.inverse(':', 17435, 4, { q: 4358, r: 3 })[lang], '4 358 × 4 + 3 = 17 435');
    assert.equal(m.inverse(':', 36248, 4, { q: 9062, r: 0 })[lang], '9 062 × 4 = 36 248');
    assert.equal(m.inverse(':', 36248, 4, 9062)[lang], '9 062 × 4 = 36 248');
    assert.equal(m.inverse(':', 36248, 4, 962)[lang], '962 × 4 = 3 848');
  }
});

test('inverse of a wrong product gives the actual division result', () => {
  assert.deepEqual({ ...m.inverse('x', 21427, 3, 64278) }, { vi: '64 278 : 3 = 21 426', en: '64 278 ÷ 3 = 21 426' });
});

test('mistake models match hand-worked products and quotients', () => {
  // 21 427 × 3: without carries, 63 261. Carry-first writes 1, 2, 5, 6, 6 from the right.
  assert.equal(m.mulNoCarry(21427, 3), 63261);
  assert.equal(m.mulCarryFirst(21427, 3), 66521);
  // 39 × 4: 9 × 4 = 36, then (3 + 3) × 4 = 24 for carry-first.
  assert.equal(m.mulNoCarry(39, 4), 126);
  assert.equal(m.mulCarryFirst(39, 4), 246);
  assert.equal(m.mulNoCarry(1200, 4), 4800);
  assert.equal(m.mulCarryFirst(1200, 4), 4800);
  for (const [a, d, withoutZeros] of [[12408, 4, 312], [35140, 7, 52], [27045, 9, 35], [17435, 4, 4358], [1, 9, 0]]) {
    assert.equal(m.divNoZero(a, d), withoutZeros, `${a} : ${d}`);
  }
});

/* ---------- self-practice diagnostics ---------- */

test('diagnoseMul distinguishes the right write, forgot-carry, carry-first, wrote-tens, last-ones and other', () => {
  assert.equal(m.diagnoseMul(21427, 3, 1, 6).kind, 'forgot-carry');
  // the forgot-carry hint names the product and the carry, not the total the child must write
  assert.doesNotMatch(m.diagnoseMul(21427, 3, 1, 6).vi, /\b8\b/);
  // 3 052 × 6: the last column writes 18; writing only 8 is the "last column" mistake
  assert.equal(m.diagnoseMul(3052, 6, 3, 18), null);
  assert.equal(m.diagnoseMul(3052, 6, 3, 8).kind, 'last-ones');
  assert.doesNotMatch(m.diagnoseMul(3052, 6, 3, 8).vi, /18/);
  assert.equal(m.diagnoseMul(21427, 3, 1, 8), null);
  const kinds = new Set();
  for (const [a, d] of sampleCases('x', 20261210, 20)) {
    for (let col = 0; col < String(a).length; col++) {
      const { write, digit, product, carryIn, total, leftmost } = mulColumn(a, d, col);
      const carriesFirst = (digit + carryIn) * d;
      const forgot = leftmost ? product : product % 10;
      const first = leftmost ? carriesFirst : carriesFirst % 10;
      const candidates = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, write, forgot, first]);
      for (const entry of candidates) {
        const actual = m.diagnoseMul(a, d, col, entry);
        const label = `${a} × ${d}, column ${col}, entry ${entry}`;
        if (entry === write) {
          assert.equal(actual, null, label);
          continue;
        }
        let kind = 'other';
        if (carryIn && entry === forgot) kind = 'forgot-carry';
        else if (carryIn && entry === first) kind = 'carry-first';
        else if (!leftmost && total >= 10 && entry === Math.floor(total / 10)) kind = 'wrote-tens';
        else if (leftmost && total >= 10 && entry === total % 10) kind = 'last-ones';
        assert.equal(actual?.kind, kind, label);
        kinds.add(kind);
      }
    }
  }
  assert.deepEqual(kinds, new Set(['forgot-carry', 'carry-first', 'wrote-tens', 'last-ones', 'other']));
});

test('diagnoseDiv distinguishes the right digit, zero, too-big and too-small in that order', () => {
  // 36 248 : 4, step 2 divides 2 by 4: writing 6 (the next quotient digit) or 1 is the forgotten 0, named as such
  for (const digit of [1, 6, 9]) {
    const why = m.diagnoseDiv(36248, 4, 1, digit);
    assert.equal(why.kind, 'zero', `2 : 4, entry ${digit}`);
    assert.match(why.vi, /2 bé hơn 4 .*viết 0 vào thương/);
  }
  assert.equal(m.diagnoseDiv(36248, 4, 2, 7).kind, 'too-big');
  assert.equal(m.diagnoseDiv(36248, 4, 0, 8).kind, 'too-small');
  const kinds = new Set();
  for (const [a, d] of sampleCases(':', 20261211, 20)) {
    const quotient = String(Math.floor(a / d));
    const dividend = String(a);
    const start = dividend.length - quotient.length;
    for (let k = 0; k < quotient.length; k++) {
      const end = start + k;
      const prefix = Number(dividend.slice(0, end));
      const partial = (k === 0 ? prefix : prefix % d) * 10 + Number(dividend[end]);
      for (let digit = 0; digit <= 9; digit++) {
        const diagnosis = m.diagnoseDiv(a, d, k, digit);
        if (diagnosis) kinds.add(diagnosis.kind);
        const label = `${a} : ${d}, step ${k}, entry ${digit}`;
        if (digit === Number(quotient[k])) {
          assert.equal(diagnosis, null, label);
        } else {
          const expected = partial < d ? 'zero' : digit * d > partial ? 'too-big' : 'too-small';
          assert.equal(diagnosis?.kind, expected, label);
        }
      }
    }
  }
  assert.ok(kinds.has('zero') && kinds.has('too-big') && kinds.has('too-small'), [...kinds].join(', '));
});

test('diagnoses reject nonexistent columns and steps', () => {
  for (const col of ['length', '0', -1, 1.5, 5, NaN, Infinity]) {
    assert.throws(() => m.diagnoseMul(21427, 3, col, 0), /no column/);
  }
  for (const step of ['length', '0', -1, 1.5, 4, NaN, Infinity]) {
    assert.throws(() => m.diagnoseDiv(36248, 4, step, 0), /no step/);
  }
});

/* ---------- SVG marks ---------- */

const attr = (tag, name) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
const textMarks = (svg) => Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g), ([, tag, text]) => ({
  cls: attr(tag, 'class'), x: Number(attr(tag, 'x')), y: Number(attr(tag, 'y')), text
}));
const marksOf = (svg, cls) => textMarks(svg).filter((mark) => mark.cls === cls);
const digitsOfSvg = (svg, cls) => marksOf(svg, cls).sort((a, b) => a.x - b.x).map((mark) => mark.text);
const svgNumber = (svg, cls) => digitsOfSvg(svg, cls).join('');
const rectangles = (svg) => svg.match(/<rect\b[^>]*>/g) || [];
const barsOf = (svg) => rectangles(svg).filter((tag) => attr(tag, 'class') === 'bar').map((tag) => ({
  role: attr(tag, 'data-role'), value: Number(attr(tag, 'data-value')), width: Number(attr(tag, 'width'))
}));

test('columnSvg shows the operands, written digits and visible carries for each upto', () => {
  for (const [a, d] of [[21427, 3], [13052, 6], [50000, 2], [9, 9]]) {
    const calc = m.mulSteps(a, d);
    const full = m.columnSvg(a, d);
    assert.equal(svgNumber(full, 'dg-top'), String(a));
    assert.equal(svgNumber(full, 'dg-bot'), String(d));
    assert.equal(svgNumber(full, 'dg-res'), String(a * d));
    assert.equal(marksOf(full, 'carry').length, m.carries(a, d));
    for (let upto = 0; upto <= calc.steps.length; upto++) {
      const visible = calc.steps.slice(0, upto);
      const svg = m.columnSvg(a, d, { upto });
      const written = [...visible].reverse().map((step) => step.write).join('');
      const carries = [...visible].reverse().filter((step) => step.carryOut).map((step) => String(step.carryOut));
      assert.equal(svgNumber(svg, 'dg-res'), written, `${a} × ${d}, upto ${upto}`);
      assert.deepEqual(digitsOfSvg(svg, 'carry'), carries);
    }
  }
  const wrong = m.columnSvg(16238, 4, { wrong: m.mulNoCarry(16238, 4) });
  assert.equal(svgNumber(wrong, 'dg-res'), '44822');
  assert.equal(marksOf(wrong, 'carry').length, 0);
});

test('divSvg shows one dg-q mark per quotient digit and only the rows already reached', () => {
  for (const [a, d] of [[36248, 4], [17435, 4], [35140, 7], [100000, 9], [1, 9]]) {
    const calc = m.divSteps(a, d);
    const full = m.divSvg(a, d);
    assert.equal(svgNumber(full, 'dg-a'), String(a));
    assert.equal(svgNumber(full, 'dg-d'), String(d));
    assert.deepEqual(digitsOfSvg(full, 'dg-q'), [...String(Math.floor(a / d))]);
    assert.equal(svgNumber(full, 'dg-rem'), String(a % d));
    for (let upto = 0; upto <= calc.steps.length; upto++) {
      const svg = m.divSvg(a, d, { upto });
      assert.deepEqual(digitsOfSvg(svg, 'dg-q'), [...String(calc.quotient).slice(0, upto)]);
      const lineMarks = marksOf(svg, 'dg-line').sort((a, b) => a.y - b.y || a.x - b.x);
      const lines = Array.from(calc.steps.slice(1, upto), (step) => step.line.text);
      assert.equal(lineMarks.map((mark) => mark.text).join(''), lines.join(''));
      assert.equal(new Set(lineMarks.map((mark) => mark.y)).size, lines.length);
      assert.equal(svgNumber(svg, 'dg-rem'), upto === calc.steps.length ? String(a % d) : '');
    }
  }
  const wrong = m.divSvg(12408, 4, { wrongQ: m.divNoZero(12408, 4) });
  assert.deepEqual(digitsOfSvg(wrong, 'dg-q'), ['3', '1', '2']);
  assert.equal(marksOf(wrong, 'dg-line').length, 0);
  assert.equal(marksOf(wrong, 'dg-rem').length, 0);
});

test('divSvg with hi === upto ("Con tự làm") shows the number being divided now, ringed, but not its quotient digit', () => {
  for (const [a, d] of [[36248, 4], [17435, 4], [35140, 7], [1, 9]]) {
    const calc = m.divSteps(a, d);
    for (let k = 0; k < calc.steps.length; k++) {
      const svg = m.divSvg(a, d, { upto: k, hi: k });
      assert.deepEqual(digitsOfSvg(svg, 'dg-q'), [...String(calc.quotient).slice(0, k)], `${a} : ${d}, step ${k}`);
      const lines = Array.from(calc.steps.slice(1, k + 1), (step) => step.line.text).join('');
      assert.equal(marksOf(svg, 'dg-line').sort((p, q) => p.y - q.y || p.x - q.x).map((mark) => mark.text).join(''), lines, `${a} : ${d}, step ${k}`);
      assert.equal((svg.match(/class="hi"/g) || []).length, 1, `${a} : ${d}, step ${k} is ringed`);
      // the ringed line reads as the partial dividend the keypad asks about (02 is 2)
      if (k > 0) assert.equal(Number(calc.steps[k].line.text), calc.steps[k].partial);
    }
  }
  // 36 248 : 4 at step 3: "24" is on the page, as the keypad asks "24 chia 4 được mấy?"
  assert.equal(marksOf(m.divSvg(36248, 4, { upto: 2, hi: 2 }), 'dg-line').map((mark) => mark.text).join(''), '0224');
  // no ring once every step is written
  assert.equal((m.divSvg(36248, 4, { upto: 4, hi: 4 }).match(/class="hi"/g) || []).length, 0);
});

/* ---------- stories and lesson pictures ---------- */

const numberTokens = (text) => text.match(/\d+(?:(?:[ ,.\u00a0\u202f])\d{3}(?!\d))*/g) || [];
const numbersIn = (text) => numberTokens(text).map((n) => Number(n.replace(/[ ,.\u00a0\u202f]/g, '')));
const grouped = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');

function mentions(bi, ...numbers) {
  for (const lang of languages) {
    const tokens = numberTokens(bi[lang]);
    for (const n of numbers) assert.ok(tokens.includes(grouped(n)), `${lang}: missing ${grouped(n)} in ${bi[lang]}`);
  }
}

test('STORIES use the right operation, state both operands and have whole-number answers', () => {
  const operations = { times: 'x', gap: 'x', share: ':', groups: ':', reduce: ':' };
  assert.deepEqual(new Set(Array.from(m.STORIES, (story) => story.kind)), new Set(Object.keys(operations)));
  for (const story of m.STORIES) {
    const op = operations[story.kind];
    assert.equal(m.storyOp(story), op, story.id);
    const answer = op === 'x' ? story.a * story.b : story.a / story.b;
    assert.ok(Number.isInteger(answer), story.id);
    assert.equal(m.storyAnswer(story), answer, story.id);
    mentions(story.text, story.a, story.b);
  }
});

test('barSvg gives equal parts equal widths and values, with one question or answer mark', () => {
  for (const story of m.STORIES) {
    const { kind, a, b } = story;
    const answer = m.storyAnswer(story);
    const svg = m.barSvg(story);
    const bars = barsOf(svg);
    const equal = bars.filter((bar) => bar.role !== 'rest');
    const partValue = { times: a, gap: a, share: answer, groups: b, reduce: answer }[kind];
    const roles = { times: ['part', b], share: ['part', b], groups: ['part', 3], gap: ['row2', b], reduce: ['row1', b] };
    const [role, parts] = roles[kind];
    assert.equal(equal.filter((bar) => bar.role === role).length, parts, kind);
    assert.equal(equal.length, parts + Number(kind === 'gap' || kind === 'reduce'), kind);
    assert.ok(equal[0].width > 0, kind);
    for (const part of equal) {
      assert.equal(part.width, equal[0].width, kind);
      assert.equal(part.value, partValue, kind);
    }
    if (kind === 'gap' || kind === 'reduce') {
      assert.equal(equal.filter((bar) => bar.role === (kind === 'gap' ? 'row1' : 'row2')).length, 1);
    }
    assert.deepEqual(bars.filter((bar) => bar.role === 'rest').map((bar) => bar.value), kind === 'groups' ? [a - 3 * b] : []);
    for (const reveal of [false, true]) {
      const markup = reveal ? m.barSvg(story, { answer: true }) : svg;
      const tags = markup.match(/<(?:text|g)\b[^>]*\bclass="[^"]*\bq-mark\b[^"]*"[^>]*>/g) || [];
      assert.equal(tags.length, 1, kind);
      const labels = kind === 'groups' ? textMarks(markup).filter((mark) => ['vi', 'en'].includes(mark.cls)) : marksOf(markup, 'q-mark');
      assert.equal(labels.length, kind === 'groups' ? 2 : 1, kind);
      for (const label of labels) {
        if (reveal) assert.ok(numberTokens(label.text).includes(grouped(answer)), kind);
        else assert.match(label.text, /\?/, kind);
      }
    }
  }
});

test('hook shows the dropped zero and points to the correct sharing result', () => {
  const { hook } = steps;
  const svg = hook.figure.svg;
  const wrong = m.divNoZero(12408, 4), right = m.divSteps(12408, 4).quotient;
  assert.equal(wrong, 312);
  assert.equal(right, 3102);
  assert.equal(svgNumber(svg, 'dg-a'), '12408');
  assert.equal(svgNumber(svg, 'dg-d'), '4');
  assert.equal(svgNumber(svg, 'dg-q'), String(wrong));
  mentions(hook.scenario, 12408, 4, wrong);
  mentions(hook.options[hook.answer].text, right);
});

test('written-calculation chains show the product, the zero in the quotient and the remainder check', () => {
  const mul = chainOf('Nhân').at(-1).svg;
  assert.equal(svgNumber(mul, 'dg-top'), '21427');
  assert.equal(svgNumber(mul, 'dg-bot'), '3');
  assert.equal(svgNumber(mul, 'dg-res'), '64281');
  assert.equal(marksOf(mul, 'carry').length, 2);

  const div = chainOf('Chia:');
  assert.deepEqual(Array.from(div, ({ svg }) => svgNumber(svg, 'dg-q')), ['9', '90', '906', '9062']);
  const divDone = div.at(-1).svg;
  assert.equal(svgNumber(divDone, 'dg-a'), '36248');
  assert.equal(svgNumber(divDone, 'dg-d'), '4');
  assert.equal(svgNumber(divDone, 'dg-rem'), '0');

  const [rem, check] = chainOf('Chia có dư');
  assert.equal(svgNumber(rem.svg, 'dg-a'), '17435');
  assert.equal(svgNumber(rem.svg, 'dg-d'), '4');
  assert.equal(svgNumber(rem.svg, 'dg-q'), '4358');
  assert.equal(svgNumber(rem.svg, 'dg-rem'), '3');
  assert.equal(svgNumber(check.svg, 'dg-top'), '4358');
  assert.equal(svgNumber(check.svg, 'dg-bot'), '4');
  assert.equal(svgNumber(check.svg, 'dg-res'), String(4358 * 4));
  const labels = textMarks(check.svg).map((mark) => mark.text);
  assert.ok(labels.includes('+ 3') && labels.includes('= 17 435'));
  assert.equal(4358 * 4 + 3, 17435);
});

test('mental pictures show four pairs of 10 000 cards and six equal parts of 5 000', () => {
  const [mul, div] = chainOf('Tính nhẩm');
  const cards = Array.from(mul.svg.matchAll(/(<g\b[^>]*class="ncard"[^>]*>)(<rect\b[^>]*>)([\s\S]*?)<\/g>/g));
  assert.equal(cards.length, 8);
  for (const [, group, , content] of cards) {
    assert.equal(attr(group, 'data-value'), '10000');
    assert.deepEqual(textMarks(content).map((mark) => mark.text), ['10 000']);
  }
  const groups = rectangles(mul.svg).filter((tag) => attr(tag, 'stroke-dasharray'));
  assert.equal(groups.length, 4);
  const inside = (inner, outer) => ['x', 'y'].every((axis, i) => {
    const size = i === 0 ? 'width' : 'height';
    const start = Number(attr(inner, axis)), outerStart = Number(attr(outer, axis));
    return start >= outerStart && start + Number(attr(inner, size)) <= outerStart + Number(attr(outer, size));
  });
  for (const group of groups) assert.equal(cards.filter(([, , rect]) => inside(rect, group)).length, 2);
  for (const [, , rect] of cards) assert.equal(groups.filter((group) => inside(rect, group)).length, 1);

  const parts = barsOf(div.svg);
  assert.equal(parts.length, 6);
  assert.ok(parts[0].width > 0);
  for (const part of parts) assert.deepEqual(part, { role: 'part', value: 5000, width: parts[0].width });
  assert.equal(parts.reduce((sum, part) => sum + part.value, 0), 30000);
  const labels = textMarks(div.svg).map((mark) => mark.text);
  assert.ok(labels.includes('30 000'));
  assert.equal(labels.filter((label) => label === '5 000').length, 6);
  // not the first step of p-div-error (42 : 6 = 7) or of a-check-order (48 : 6 = 8), and not the answer of c-story (9 000)
  assert.ok(!labels.some((label) => /42|48|9 000/.test(label)), 'the mental division repeats no step or answer of the lesson');
});

/* ---------- question facts ---------- */

function mcqAnswers(q, right, wrong = []) {
  assert.equal(wrongOf(q).length, wrong.length);
  const expected = [...wrong].sort((a, b) => a - b).map((n) => [n]);
  for (const lang of languages) {
    assert.deepEqual(numbersIn(correctOf(q).text[lang]), [right]);
    const values = Array.from(wrongOf(q), (option) => numbersIn(option.text[lang]));
    assert.deepEqual(values.sort((a, b) => a[0] - b[0]), expected);
  }
  assert.ok(!wrong.includes(right));
}

function numericAnswers(q, right, wrong) {
  assert.equal(q.type, 'numeric', q.id);
  assert.equal(q.answer, right, q.id);
  assert.equal(q.tolerance, 0, q.id);
  const errors = Array.from(q.commonErrors, (error) => error.value);
  assert.deepEqual(errors.sort((a, b) => a - b), [...wrong].sort((a, b) => a - b), q.id);
  assert.equal(new Set([q.answer, ...errors]).size, errors.length + 1, q.id);
}

test('question IDs are unique and every MCQ variant preserves its sole correct index', () => {
  const questions = [...checks, ...practice, ...apply];
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  const correctIndices = (q) => Array.from(q.options.keys()).filter((i) => q.options[i].correct === true);
  for (const q of questions) {
    if (q.type !== 'mcq') continue;
    const base = correctIndices(q);
    assert.equal(base.length, 1, q.id);
    for (const [i, variant] of (q.variants || []).entries()) {
      assert.deepEqual(correctIndices(variant), base, `${q.id}, variant ${i + 1}`);
    }
  }
});

test('c-mul gives 78 312, with no-carry and omitted tens carry distractors', () => {
  const q = question('c-mul');
  const a = 13052, d = 6, calc = m.mulSteps(a, d);
  const noCarry = m.mulNoCarry(a, d), noTensCarry = calc.result - 10 * calc.steps[1].carryIn;
  assert.deepEqual([calc.result, noCarry, noTensCarry], [78312, 68002, 78302]);
  assert.equal(m.diagnoseMul(a, d, 1, Math.floor(noTensCarry / 10) % 10).kind, 'forgot-carry');
  mentions(q.prompt, a, d);
  mcqAnswers(q, calc.result, [noCarry, noTensCarry]);
});

test('c-zero gives 9 042, with dropped and misplaced zero distractors', () => {
  const q = question('c-zero');
  const a = 45210, d = 5, { quotient, remainder } = m.divSteps(a, d);
  const noZero = m.divNoZero(a, d);
  assert.deepEqual([quotient, remainder, noZero], [9042, 0, 942]);
  mentions(q.prompt, a, d);
  mcqAnswers(q, quotient, [noZero, noZero * 10]);
});

test('c-mental gives 20 000 and c-story gives 9 000', () => {
  const mental = question('c-mental'), story = question('c-story');
  const mentalAnswer = m.divSteps(60000, 3).quotient;
  const storyAnswer = m.divSteps(27000, 3).quotient;
  assert.deepEqual([mentalAnswer, storyAnswer], [20000, 9000]);
  mentions(mental.prompt, 60000, 3);
  mentions(story.prompt, 27000, 3);
  // "thiếu một chữ số 0" and "bớt đi 3" instead of "chia 3"; 30 000 is avoided because it is p-mental's answer
  mcqAnswers(mental, mentalAnswer, [mentalAnswer / 10, 60000 - 3]);
  // "giảm đi 3 lần" mixed up with "gấp lên 3 lần" (× 3, still within 100 000) and with "bớt đi 3"
  mcqAnswers(story, storyAnswer, [27000 * 3, 27000 - 3]);
  assert.ok(27000 * 3 <= limit);
  // the picture is the lesson's own "reduce" story: 3 equal bars of 9 000 make 27 000, and the small tank is one bar
  const bars = barsOf(story.figure.svg);
  assert.deepEqual(bars.filter((b) => b.role === 'row1').map((b) => b.value), [9000, 9000, 9000]);
  assert.deepEqual(bars.filter((b) => b.role === 'row2').map((b) => b.value), [9000]);
  const shown = textMarks(story.figure.svg).map((mark) => mark.text);
  assert.ok(shown.includes('27 000') && shown.includes('?') && !shown.includes('9 000'), 'the picture shows 27 000 and ?, not the answer');
  // and it is not the widget's "reduce" problem, which the child already did in explore
  assert.deepEqual([m.story('reduce').a, m.story('reduce').b], [24000, 4]);
  assert.notDeepEqual([m.story('reduce').a, m.story('reduce').b], [27000, 3]);
});

test('p-mul gives 73 521 and p-mul-error shows the no-carry result and explains 64 952', () => {
  const q = question('p-mul'), error = question('p-mul-error');
  const calc = m.mulSteps(24507, 3);
  const noTensCarry = calc.result - 10 * calc.steps[1].carryIn;
  assert.deepEqual([calc.result, noTensCarry], [73521, 73501]);
  mentions(q.prompt, 24507, 3);
  numericAnswers(q, calc.result, [m.mulNoCarry(24507, 3), noTensCarry]);

  const a = 16238, d = 4, wrong = m.mulNoCarry(a, d), right = m.mulSteps(a, d).result;
  assert.equal(right, 64952);
  assert.notEqual(wrong, right);
  mentions(error.prompt, a, d, wrong);
  assert.equal(svgNumber(error.figure.svg, 'dg-top'), String(a));
  assert.equal(svgNumber(error.figure.svg, 'dg-bot'), String(d));
  assert.equal(svgNumber(error.figure.svg, 'dg-res'), String(wrong));
  assert.equal(marksOf(error.figure.svg, 'carry').length, 0);
  mentions(correctOf(error).feedback, right);
});

test('p-div-zero gives 5 020 and p-div-error and its variant restore all missing zeros', () => {
  const zero = question('p-div-zero'), error = question('p-div-error');
  const { quotient } = m.divSteps(35140, 7);
  assert.equal(quotient, 5020);
  const digits = String(quotient);
  const errors = [m.divNoZero(35140, 7), Number(digits.slice(0, -1)), Number(digits.replace('0', ''))];
  assert.deepEqual(errors, [52, 502, 520]);
  mentions(zero.prompt, 35140, 7);
  numericAnswers(zero, quotient, errors);

  for (const [q, a, d, omitted, correct] of [[error, 42168, 6, 728, 7028], [error.variants[0], 27045, 9, 35, 3005]]) {
    assert.equal(m.divNoZero(a, d), omitted);
    assert.equal(m.divSteps(a, d).quotient, correct);
    mentions(q.prompt, a, d, omitted);
    mentions(correctOf(q).feedback, correct);
  }
});

test('p-rem and its variant reject a remainder at least as big as the divisor', () => {
  const q = question('p-rem');
  for (const [item, a, d, quotient, remainder] of [[q, 23459, 4, 5864, 3], [q.variants[0], 31207, 5, 6241, 2]]) {
    assert.deepEqual({ ...m.divSteps(a, d).result }, { q: quotient, r: remainder });
    mentions(item.prompt, a, d);
    for (const lang of languages) {
      assert.deepEqual(numbersIn(correctOf(item).text[lang]), [quotient, remainder]);
      const wrong = Array.from(wrongOf(item), (option) => numbersIn(option.text[lang]));
      const withRemainder = wrong.filter((values) => values.length === 2);
      assert.deepEqual(withRemainder, [[quotient - 1, remainder + d]]);
      const [oversized] = withRemainder;
      assert.ok(oversized[1] >= d);
      assert.equal(oversized[0] * d + oversized[1], a);
      assert.equal(m.check(':', a, d, { q: oversized[0], r: oversized[1] }), false);
      assert.deepEqual(wrong.filter((values) => values.length === 1), [[quotient]]);
      assert.equal(m.check(':', a, d, quotient), false);
    }
  }
});

test('p-mental gives 30 000 and 60 000 and p-whatif gives one more 21 427', () => {
  const mental = question('p-mental'), whatif = question('p-whatif');
  const divided = m.divSteps(90000, 3).quotient, multiplied = m.mulSteps(15000, 4).result;
  assert.deepEqual([divided, multiplied], [30000, 60000]);
  mentions(mental.prompt, 90000, 3);
  assert.notEqual(divided, question('c-mental').options.find((o) => o.correct).text.vi.replace(/\D/g, '') * 1, 'not the same answer as c-mental');
  mentions(mental.variants[0].prompt, 15000, 4);
  mcqAnswers(mental, divided, [divided / 10, 90000 / 2]);
  mcqAnswers(mental.variants[0], multiplied, [15000 + 4000, m.mulNoCarry(15000, 4)]);

  const a = 21427, before = m.mulSteps(a, 3).result, after = m.mulSteps(a, 4).result;
  assert.equal(after, 85708);
  assert.equal(after, before + a);
  mentions(whatif.prompt, a, 3, 4, before);
  mcqAnswers(whatif, after, [before + 1, before + 4]);
});

test('p-choose-sort uses multiplication for a whole of equal parts or a times-as-many comparison', () => {
  const q = question('p-choose-sort');
  assert.equal(q.type, 'classify');
  assert.deepEqual(new Set(Array.from(q.buckets, (bucket) => bucket.id)), new Set(['mul', 'div']));
  const expected = [
    [12500, 4, 'mul'], // Whole of four equal boxes.
    [12500, 4, 'div'], // One of four equal shares.
    [12500, 5, 'div'], // Number of bags of five.
    [15000, 2, 'mul'], // Two times as many trees.
    [15000, 5, 'div'], // Five times fewer trees.
    [8500, 6, 'mul']   // Whole of six equal days.
  ];
  assert.equal(q.items.length, expected.length);
  for (const [i, [a, b, bucket]] of expected.entries()) {
    const item = q.items[i];
    mentions(item.text, a, b);
    assert.equal(item.bucket, bucket, `p-choose-sort, item ${i + 1}`);
  }
});

test('a-eggs counts full trays and a-two-step subtracts the rice unloaded once', () => {
  const eggs = question('a-eggs'), rice = question('a-two-step');
  const { quotient, remainder } = m.divSteps(10250, 6);
  assert.equal(quotient, Math.floor(10250 / 6));
  assert.deepEqual([quotient, remainder], [1708, 2]);
  mentions(eggs.prompt, 10250, 6);
  numericAnswers(eggs, quotient, [m.divNoZero(10250, 6), quotient + 1, m.mulSteps(10250, 6).result]);

  const initial = m.mulSteps(12500, 3).result, unloaded = 8000;
  assert.equal(initial - unloaded, 29500);
  assert.equal(m.mulSteps(12500 - unloaded, 3).result, 13500);
  mentions(rice.prompt, 12500, 3, unloaded);
  numericAnswers(rice, initial - unloaded, [initial, 12500 - unloaded, m.mulSteps(12500 - unloaded, 3).result]);
});

test('a-check multiplies the quotient by the divisor and adds the remainder to recover 29 843', () => {
  const check = question('a-check');
  const a = 29843, d = 7, { q, r } = m.divSteps(a, d).result;
  assert.deepEqual([q, r], [4263, 2]);
  assert.ok(!numberTokens(question('p-rem').prompt.vi).includes(grouped(a)), 'not the p-rem division');
  mentions(check.prompt, a, d, q, r);
  for (const lang of languages) {
    const text = correctOf(check).text[lang];
    assert.equal(text, `${grouped(q)} × ${d} + ${r}`);
    const [quotient, divisor, remainder] = numbersIn(text);
    assert.equal(m.mulSteps(quotient, divisor).result + remainder, a);
    assert.equal(m.inverse(':', a, d, { q, r })[lang], `${text} = 29 843`);
    assert.deepEqual(Array.from(wrongOf(check), (option) => option.text[lang]).sort(),
      [`${grouped(q)} + ${d} + ${r}`, `${grouped(q)} × ${d}`].sort());
  }
});

test('practice follows the skill order and explore includes five auto tasks', () => {
  assert.deepEqual(Array.from(practice, (q) => q.id), [
    'p-mul', 'p-mul-error', 'p-div-zero', 'p-div-error', 'p-rem', 'p-mental', 'p-whatif', 'p-choose-sort'
  ]);
  assert.ok(practice.filter((q) => q.kind === 'compute').length <= 2);
  for (const kind of ['find-error', 'what-if']) assert.ok(practice.some((q) => q.kind === kind), kind);
  assert.equal(question('a-connect').kind, 'connect');
  assert.deepEqual(Array.from(steps.explore.tasks, (task) => task.id), ['mul', 'div-zero', 'rem', 'self', 'story']);
  for (const task of steps.explore.tasks) assert.equal(task.auto, true, task.id);
});

/* ---------- registration and bilingual number notation ---------- */

test('the validator, Grade 3 math manifest, course chapter and April and May exam links agree', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  const row = KL.nodes[id];
  assert.equal(row.grade, 3);
  assert.equal(row.subject, 'math');
  // Bài 70–72 come after Bài 63–65 (cộng, trừ trong phạm vi 100 000); the written × and : methods come from m3-ops-10000
  assert.deepEqual([...row.prerequisites], ['m3-ops-100000', 'm3-ops-10000']);
  for (const pre of row.prerequisites) assert.equal(KL.nodes[pre]?.grade, 3, pre);
  // a new profile has every prerequisite missing; with both passed nothing is missing
  const fresh = { lessons: {} };
  assert.deepEqual([...KL.mastery.missingPrereqs(fresh, id)], ['m3-ops-100000', 'm3-ops-10000']);
  assert.equal(KL.mastery.isUnlocked(fresh, id), false);
  const course = KL.courses.get('toan3');
  assert.ok(course.chapters.some((chapter) => chapter.ids.includes(id)));
  const items = KL.mockExams.items(KL.mockExams.get('toan3-t4'));
  for (const key of ['t3-mul5', 't3-tanks', 't3-div5', 't3-div-rem5', 't3-seedlings', 't3-check-div', 't3-tickets']) {
    assert.equal(items.find((item) => item.key === key)?.review, id, key);
  }
  // May: 36 540 : 6 = 6 090 (a 0 in the quotient) is Bài 71 too
  const may = KL.mockExams.items(KL.mockExams.get('toan3-t5')).find((item) => item.key === 't3-notebooks');
  assert.equal(may?.review, id);
  assert.deepEqual({ ...m.divSteps(36540, 6).result }, { q: 6090, r: 0 });
});

const viDiacritics = /[đ\p{M}]/iu;
const hasVietnameseDiacritics = (text) => viDiacritics.test(text.normalize('NFD'));

function* walk(value, path = 'lesson') {
  if (value === null || typeof value !== 'object') return;
  yield [value, path];
  for (const [key, child] of Object.entries(value)) yield* walk(child, `${path}.${key}`);
}

test('lesson text is bilingual, with English diacritic-free and numbers space-grouped within 100 000', () => {
  function checkNumbers(text, path) {
    for (const token of numberTokens(text)) {
      const digits = token.replace(/\D/g, '');
      if (digits.length >= 4) assert.match(token, /^[1-9]\d{0,2}(?: \d{3})+$/, `${path}: ${token}`);
      assert.ok(Number(digits) <= limit, `${path}: ${token}`);
    }
  }
  for (const [value, path] of walk(lesson)) {
    if ('vi' in value || 'en' in value) {
      for (const lang of languages) {
        assert.equal(typeof value[lang], 'string', `${path}.${lang}`);
        assert.ok(value[lang].trim(), `${path}.${lang}`);
        checkNumbers(value[lang], `${path}.${lang}`);
      }
      assert.equal(hasVietnameseDiacritics(value.en), false, `${path}.en: ${value.en}`);
    }
    if (value.svg) {
      const marks = textMarks(value.svg);
      assert.equal(marks.filter((mark) => mark.cls === 'vi').length, marks.filter((mark) => mark.cls === 'en').length, path);
      for (const mark of marks) {
        checkNumbers(mark.text, `${path}.svg`);
        if (mark.cls === 'en') assert.equal(hasVietnameseDiacritics(mark.text), false, `${path}.svg: ${mark.text}`);
      }
    }
  }
});

test('SVG labels visible in English mode have English text', () => {
  const untranslated = [];
  for (const [value, path] of walk(lesson)) {
    if (!value.svg) continue;
    for (const mark of textMarks(value.svg)) {
      if (mark.cls !== 'vi' && hasVietnameseDiacritics(mark.text)) untranslated.push(`${path}.svg: ${mark.text}`);
    }
  }
  assert.deepEqual(untranslated, []);
});

test('muldiv-lab registers and offers valid examples with a quotient zero and a remainder', () => {
  assert.equal(typeof KL.widgets[widget], 'function');
  assert.equal(steps.explore.widget, widget);
  assert.equal(m.MAX, limit);
  assert.deepEqual(JSON.parse(JSON.stringify(m.EXAMPLES)), { x: [[21427, 3], [14263, 5], [18326, 4], [20000, 4]], ':': [[36248, 4], [48024, 6], [17435, 4], [25619, 6]] });
  assert.deepEqual([14263 * 5, 18326 * 4, 48024 / 6], [71315, 73304, 8004]);
  // the examples are not the lesson's own exercises (c-mul 13 052 × 6, c-zero 45 210 : 5, p-mul-error 16 238 × 4)
  for (const [a, d] of [...m.EXAMPLES.x, ...m.EXAMPLES[':']]) assert.ok(![[13052, 6], [45210, 5], [16238, 4]].some(([x, y]) => x === a && y === d), a + ' ' + d);
  for (const [a, d] of m.EXAMPLES.x) {
    assert.ok(Number.isInteger(a) && a >= 1 && Number.isInteger(d) && d >= 2 && d <= 9);
    assert.ok(a * d <= limit);
    assert.equal(m.mulSteps(a, d).result, a * d);
  }
  const division = Array.from(m.EXAMPLES[':'], ([a, d]) => {
    assert.ok(Number.isInteger(a) && a >= 1 && a <= limit && Number.isInteger(d) && d >= 2 && d <= 9);
    const calc = m.divSteps(a, d);
    assert.deepEqual({ ...calc.result }, { q: Math.floor(a / d), r: a % d });
    return calc;
  });
  assert.ok(division.some((calc) => String(calc.quotient).slice(1).includes('0')));
  assert.ok(division.some((calc) => calc.remainder > 0));
});

/* Ideas added 10/12/2026 (Illustrative Mathematics K–5 Grade 4 Unit 6, idea only; see docs/spec-lop3/m3-muldiv-100000.md). */
test('nguồn mở đợt 3: split by five places adds to 64 281; what-if digit rings the thousands and does not show the answer', () => {
  assert.equal(lesson.version, 7);
  assert.ok(steps.why.blocks.length <= 14);
  const ids = steps.why.blocks.map((b) => b.id || (b.question && b.question.id) || b.type);
  assert.equal(ids[ids.indexOf('m3-md100k-fig-split-places') - 1], 'chain');
  assert.equal(ids[ids.indexOf('c-mul') + 1], 'm3-md100k-check-whatif-digit');
  const fig = steps.why.blocks.find((b) => b.id === 'm3-md100k-fig-split-places');
  const parts = [...fig.svg.matchAll(/class="part" data-value="(\d+)"/g)].map((x) => +x[1]);
  assert.deepEqual(parts, [60000, 3000, 1200, 60, 21]);
  assert.equal(parts.reduce((a, b) => a + b, 0), 21427 * 3);
  const w = question('m3-md100k-check-whatif-digit');
  assert.equal(w.kind, 'what-if');
  assert.equal(correctOf(w).text.vi, 'Tăng ' + fmtVi(22427 * 3 - 21427 * 3));
  assert.equal((w.figure.svg.match(/class="ring"/g) || []).length, 2);
  assert.ok(!/67 281|3 000/.test(w.figure.svg), 'the picture does not show the answer');
});
function fmtVi(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

test('Rule 91: mọi chữ SVG nằm gọn trong khung và không chữ nào dưới 18px', () => {
  function checkSvgTextFits(svg) {
    const issues = [];
    const rects = [];
    for (const m of svg.matchAll(/<rect\b([^>]*)>/g)) {
      const a = m[1];
      const g = (k) => { const r = a.match(new RegExp(k + '="([^"]+)"')); return r ? Number(r[1]) : NaN; };
      const x = g('x'), y = g('y'), w = g('width'), h = g('height');
      if (Number.isFinite(w) && Number.isFinite(h)) {   // full-width cards too: text straight on a 400 card has 384 to fit in
        rects.push({ x: Number.isFinite(x) ? x : 0, y: Number.isFinite(y) ? y : 0, w, h, ring: /class="ring"/.test(a) });
      }
    }
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const g = (k) => { const r = a.match(new RegExp(k + '="([^"]+)"')); return r ? r[1] : null; };
      const x = Number(g('x')), y = Number(g('y')), fs = Number(g('font-size') || 18);
      if (fs < 18) issues.push(`font-size=${fs} < 18: "${txt}"`);
      const boxes = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 6);
      if (boxes.length) {
        boxes.sort((u, v) => u.w * u.h - v.w * v.h);
        const box = boxes[0];
        const estW = txt.length * 0.55 * fs;   // EN font-size is already the real size
        const pad = box.ring ? 0 : 16;   // only a digit ring may be filled edge to edge
        if (estW >= box.w - pad) issues.push(`"${txt}" (est ${estW.toFixed(1)} >= ${(box.w - pad).toFixed(1)}, fs=${fs}, boxW=${box.w})`);
      }
    }
    return issues;
  }
  // Tự kiểm ngược (negative self-test): đảm bảo hàm kiểm tra bắt được chữ tràn khung & chữ < 18px
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="80" height="40"/><text x="50" y="36" font-size="22">Chữ rất dài tràn khung</text></svg>').length > 0);
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><text x="50" y="36" font-size="16">Nhỏ quá</text></svg>').length > 0);
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><rect width="400" height="100"/><text x="200" y="50" font-size="30">Chữ dài nằm thẳng trên thẻ 400</text></svg>').length > 0);

  const svgs = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string' && v.svg.includes('<svg')) svgs.push(v.svg);
    for (const k of Object.keys(v)) walk(v[k]);
  })(lesson);
  assert.ok(svgs.length > 0);
  const allIssues = [];
  svgs.forEach((svg, i) => {
    const iss = checkSvgTextFits(svg);
    if (iss.length) allIssues.push(`svg#${i}: ${iss.join('; ')}`);
  });
  assert.deepEqual(allIssues, []);
});

test('a-connect starts 21 316 × 4 at the ones and a-check-order is the long division 48 312 : 6', () => {
  const c = question('a-connect');
  const first = m.mulSteps(21316, 4).steps[0];
  assert.deepEqual([first.product, first.write, first.carryOut], [24, 4, 2]);
  assert.equal(correctOf(c).text.vi, '4 (nhớ 2)'); assert.equal(correctOf(c).text.en, '4 (carry 2)');
  assert.deepEqual(Array.from(wrongOf(c), (o) => o.text.vi), ['8', '2 (nhớ 4)']);
  assert.match(c.figure.svg, /21 316 × 4/); assert.ok(!/21 427/.test(c.figure.svg + JSON.stringify(c.prompt)));
  const order = steps.apply.questions.find((q) => q.id === 'a-check-order');
  const calc = m.divSteps(48312, 6);
  assert.deepEqual([calc.quotient, calc.remainder], [8052, 0]);
  assert.equal(order.items.length, 4);
  assert.deepEqual(Array.from(order.items, (it) => it.text.vi), ['48 : 6 = 8, viết 8', 'Hạ 3; 3 : 6 = 0, viết 0', 'Hạ 1; 31 : 6 = 5 dư 1', 'Hạ 2; 12 : 6 = 2. Thử 8 052 × 6']);
  order.items.forEach((it) => { assert.ok(!/:/.test(it.text.en) && it.text.en.includes('÷'), it.text.en); });
  assert.deepEqual([48 % 6, 31 - 30, 12 % 6, 8052 * 6], [0, 1, 0, 48312]);
  assert.ok(!/42 168/.test(JSON.stringify(order)), 'not the p-div-error division');
});

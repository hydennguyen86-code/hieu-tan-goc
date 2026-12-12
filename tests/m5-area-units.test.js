/* Pure model, picture counts, answer facts and the widget run for the m5-area-units lesson (Toán 5).
 * Expected values are worked out here from the geometry (a square with sides 10 times longer has 100 times the area),
 * with an exact BigInt/decimal-string reference, not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm5-area-units';
const WIDGET = 'm5-area-units/area-zoom';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const blocks = steps.why.blocks;
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const chainOf = (prefix) => blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(prefix)).items;
const figures = blocks.filter((b) => b.type === 'figure');
const correctOf = (q) => q.options.filter((o) => o.correct);
const count = (svg, re) => (svg.match(re) || []).length;
const cls = (name) => new RegExp('class="' + name + '[ "]', 'g');

/* ---------- reference: area units by geometry ----------
 * Exponent of 10 of one unit in m²: 1 km = 1000 m, so 1 km² = (10^3)^2 = 10^6 m²; 1 ha = (100 m)^2 = 10^4 m²;
 * 1 dm = 0,1 m, so 1 dm² = (10^-1)^2 = 10^-2 m²; 1 cm = 0,01 m, so 1 cm² = 10^-4 m². */
const UNITS = ['km2', 'ha', 'm2', 'dm2', 'cm2'];
const EXP = { km2: 6, ha: 4, m2: 0, dm2: -2, cm2: -4 };
const SYM = { km2: 'km²', ha: 'ha', m2: 'm²', dm2: 'dm²', cm2: 'cm²' };
/** Exact decimal string of value x unit `from` expressed in unit `to` (value is a string with a point or comma). */
function refConvert(value, from, to) {
  const s = String(value).replace(',', '.');
  const [ip, fp = ''] = s.split('.');
  let digits = (ip + fp).replace(/^0+(?=\d)/, ''), exp = EXP[from] - EXP[to] - fp.length;
  if (/^0+$/.test(digits)) return '0';
  if (exp >= 0) return digits + '0'.repeat(exp);
  const k = -exp;
  digits = digits.padStart(k + 1, '0');
  return (digits.slice(0, -k) + '.' + digits.slice(-k)).replace(/0+$/, '').replace(/\.$/, '');
}
const group = (s) => { let [i, f] = s.split('.'); let o = ''; while (i.length > 3) { o = ' ' + i.slice(-3) + o; i = i.slice(0, -3); } return i + o + (f ? '\u0000' + f : ''); };
const fmtVi = (s) => group(s).replace('\u0000', ',');
const fmtEn = (s) => group(s).replace('\u0000', '.');
const VALUES = ['1', '3', '0.5', '2.5', '25', '300', '5000', '60000', '0.07', '1.1', '2.675', '123456.789', '0.001', '7'];

/* ============================================================ model: the ladder */
test('the five units and their ladder positions: ha is two rungs under km², m² three', () => {
  assert.deepEqual([...m.UNITS], UNITS);
  assert.deepEqual({ ...m.RANK }, { km2: 0, ha: 1, m2: 3, dm2: 4, cm2: 5 });
  assert.deepEqual({ ...m.SYMBOL }, SYM);
  for (const u of UNITS) { assert.ok(m.NAME[u].vi && m.NAME[u].en, u); }
  assert.equal(m.NAME.ha.vi, 'héc-ta');
  assert.equal(m.NAME.km2.vi, 'ki-lô-mét vuông');
});

test('steps counts the x100 rungs for all 25 pairs (consistent with the area of each unit in m²)', () => {
  const expected = {
    km2: { km2: 0, ha: 1, m2: 3, dm2: 4, cm2: 5 }, ha: { km2: -1, ha: 0, m2: 2, dm2: 3, cm2: 4 },
    m2: { km2: -3, ha: -2, m2: 0, dm2: 1, cm2: 2 }, dm2: { km2: -4, ha: -3, m2: -1, dm2: 0, cm2: 1 }, cm2: { km2: -5, ha: -4, m2: -2, dm2: -1, cm2: 0 }
  };
  for (const a of UNITS) for (const b of UNITS) {
    assert.equal(m.steps(a, b), expected[a][b], `steps(${a}, ${b})`);
    assert.equal(m.steps(a, b), -m.steps(b, a) + 0, 'antisymmetric');
    // the number of rungs times two is the number of zeros between the units: 10^(2 * rungs) = 10^(EXP[a] - EXP[b]) only counts
    // whole rungs, and the hidden rung between ha and m² (square of 10 m sides) makes up the difference
    const rungs = m.steps(a, b);
    const zeros = EXP[a] - EXP[b];
    assert.equal(Math.abs(zeros), 2 * Math.abs(rungs), `${a} to ${b}: ${rungs} rungs of x100 are ${2 * Math.abs(rungs)} zeros`);
    assert.equal(Math.sign(zeros), Math.sign(rungs));
    for (const c of UNITS) assert.equal(m.steps(a, b) + m.steps(b, c), m.steps(a, c), 'steps add up');
  }
});

test('factor: multiply going to a smaller unit, divide going to a bigger one, by 100 for every rung', () => {
  for (const a of UNITS) for (const b of UNITS) {
    const f = m.factor(a, b), s = m.steps(a, b);
    assert.equal(f.op, s > 0 ? 'mul' : s < 0 ? 'div' : 'same', `${a}->${b}`);
    assert.equal(f.by, Math.pow(10, 2 * Math.abs(s)), `${a}->${b}`);
  }
  assert.equal(m.factor('ha', 'm2').by, 10000);
  assert.equal(m.factor('km2', 'm2').by, 1000000);
  assert.equal(m.factor('km2', 'ha').by, 100);
  assert.equal(m.factor('cm2', 'm2').op, 'div');
});

test('unknown units throw', () => {
  for (const bad of ['km', 'm', 'mm2', '', 'HA', undefined, null]) {
    assert.throws(() => m.steps(bad, 'm2'), `steps(${bad})`);
    assert.throws(() => m.convert(1, 'm2', bad), `convert to ${bad}`);
    assert.throws(() => m.toM2(1, bad), `toM2 ${bad}`);
  }
});

/* ============================================================ model: converting */
test('the facts of the lesson: 1 km² = 100 ha = 1 000 000 m², 1 ha = 10 000 m², 1 m² = 100 dm², 1 dm² = 100 cm²', () => {
  assert.equal(m.convert(1, 'km2', 'ha'), 100);
  assert.equal(m.convert(1, 'km2', 'm2'), 1000000);
  assert.equal(m.convert(1, 'ha', 'm2'), 10000);
  assert.equal(m.convert(1, 'm2', 'dm2'), 100);
  assert.equal(m.convert(1, 'dm2', 'cm2'), 100);
  assert.equal(m.convert(1, 'm2', 'cm2'), 10000);
  assert.equal(m.convert(1, 'km2', 'dm2'), 100000000);
  assert.equal(m.convert(1, 'km2', 'cm2'), 10000000000);
  assert.equal(m.convert(1, 'ha', 'dm2'), 1000000);
  assert.equal(m.convert(1, 'ha', 'cm2'), 100000000);
  // the squares of the lengths: 1 km = 1 000 m, 1 ha is 100 m x 100 m, 1 m = 10 dm = 100 cm
  assert.equal(1000 * 1000, m.convert(1, 'km2', 'm2'));
  assert.equal(100 * 100, m.convert(1, 'ha', 'm2'));
  assert.equal(10 * 10, m.convert(1, 'm2', 'dm2'));
  assert.equal(100 * 100, m.convert(1, 'm2', 'cm2'));
  // and the way back
  assert.equal(m.convert(100, 'ha', 'km2'), 1);
  assert.equal(m.convert(1000000, 'm2', 'km2'), 1);
  assert.equal(m.convert(10000, 'm2', 'ha'), 1);
  assert.equal(m.convert(100, 'dm2', 'm2'), 1);
  assert.equal(m.convert(1, 'cm2', 'm2'), 0.0001);
  assert.equal(m.convert(1, 'cm2', 'km2'), 1e-10);
  assert.equal(m.convert(1, 'dm2', 'm2'), 0.01);
});

test('worked examples: 0,5 ha = 5 000 m² (number or string), 3 km² = 300 ha, 250 m² = 0,025 ha', () => {
  assert.equal(m.convert(0.5, 'ha', 'm2'), 5000);
  assert.equal(m.convert('0,5', 'ha', 'm2'), 5000);
  assert.equal(m.convert('0.5', 'ha', 'm2'), 5000);
  assert.equal(m.convert(3, 'km2', 'ha'), 300);
  assert.equal(m.convert(2, 'km2', 'ha'), 200);
  assert.equal(m.convert(300, 'km2', 'ha'), 30000);
  assert.equal(m.convert(250, 'm2', 'ha'), 0.025);
  assert.equal(m.convert(3, 'm2', 'dm2'), 300);
  assert.equal(m.convert(5, 'dm2', 'm2'), 0.05);
  assert.equal(m.convert(4, 'm2', 'dm2'), 400);
  assert.equal(m.convert(60000, 'm2', 'ha'), 6);
  assert.equal(m.convert(7140, 'm2', 'ha'), 0.714);
  assert.equal(m.convert(3, 'km2', 'm2'), 3000000);
  assert.equal(m.exact('0,5', 'ha', 'm2'), '5000');
  assert.equal(m.exact(250, 'm2', 'ha'), '0.025');
  assert.equal(m.exact(3, 'km2', 'm2'), '3000000');
});

test('unknown unit names that are inherited object keys (toString, constructor) throw too', () => {
  for (const bad of ['toString', 'constructor', 'valueOf', 'hasOwnProperty']) assert.throws(() => m.steps(bad, 'm2'), `steps(${bad})`);
});

test('convert is exact where floating point is not: 0,07 ha = 700 m², 0,29 m² = 29 dm²', () => {
  assert.notEqual(0.07 * 10000, 700, 'the float trap exists');
  assert.notEqual(0.29 * 100, 29, 'and again');
  assert.equal(m.convert(0.29, 'm2', 'dm2'), 29);
  assert.equal(m.convert(4.35, 'ha', 'm2'), 43500);
  assert.equal(m.convert(1.1, 'ha', 'm2'), 11000);
  assert.equal(m.convert(0.07, 'ha', 'm2'), 700);
  assert.equal(m.convert(2.675, 'm2', 'dm2'), 267.5);
  assert.equal(m.convert(0.1, 'km2', 'cm2'), 1000000000);
  assert.equal(m.exact(0.1, 'km2', 'cm2'), '1000000000');
  assert.equal(m.exact('0.001', 'km2', 'm2'), '1000');
  assert.equal(m.exact(0.3, 'm2', 'dm2'), '30');
  assert.equal(m.exact(1, 'cm2', 'km2'), '0.0000000001');
  assert.equal(m.exact(123456.789, 'm2', 'ha'), '12.3456789');
});

test('convert matches the exact reference for every unit pair and many values (numbers, dot strings and comma strings)', () => {
  for (const a of UNITS) for (const b of UNITS) for (const v of VALUES) {
    const want = refConvert(v, a, b);
    assert.equal(m.exact(v, a, b), want, `exact(${v}, ${a}, ${b})`);
    assert.equal(m.exact(v.replace('.', ','), a, b), want, `comma string ${v} ${a}->${b}`);
    assert.equal(m.exact(Number(v), a, b), want, `number ${v} ${a}->${b}`);
    assert.equal(m.convert(v, a, b), Number(want), `convert(${v}, ${a}, ${b})`);
  }
});

test('convert agrees with plain multiplication for whole numbers: factor = 100 per rung', () => {
  for (const a of UNITS) for (const b of UNITS) {
    const s = m.steps(a, b);
    for (const v of [1, 2, 7, 25, 300, 4096]) {
      const got = m.convert(v, a, b);
      const want = s >= 0 ? v * Math.pow(100, s) : v / Math.pow(100, -s);
      assert.ok(Math.abs(got - want) <= Math.abs(want) * 1e-12, `${v} ${a}->${b}: ${got} vs ${want}`);
    }
  }
});

test('round trips: convert(convert(x, a, b), b, a) = x for every pair', () => {
  for (const a of UNITS) for (const b of UNITS) for (const v of VALUES) {
    const there = m.exact(v, a, b);
    assert.equal(refConvert(there, b, a), refConvert(v, a, a), `string round trip ${v} ${a}->${b}->${a}`);
    assert.equal(m.convert(m.convert(v, a, b), b, a), Number(v), `${v} ${a}->${b}->${a}`);
    assert.equal(m.exact(there, b, a), m.exact(v, a, a), `exact round trip ${v} ${a} ${b}`);
  }
});

test('converting to the same unit changes nothing', () => {
  for (const u of UNITS) for (const v of VALUES) {
    assert.equal(m.convert(v, u, u), Number(v));
    assert.equal(m.exact(v, u, u), refConvert(v, u, u));
  }
  assert.equal(m.convert('0,50', 'ha', 'ha'), 0.5);
  assert.equal(m.convert('007', 'm2', 'm2'), 7);
});

test('converting zero, and negative values, and small steps through the middle rung', () => {
  for (const a of UNITS) for (const b of UNITS) assert.equal(m.convert(0, a, b), 0, `0 ${a}->${b}`);
  assert.equal(m.convert('0,0', 'ha', 'm2'), 0);
  assert.equal(m.convert(-2, 'km2', 'ha'), -200);
  assert.equal(m.convert('-0,5', 'ha', 'm2'), -5000);
  assert.equal(m.exact(-0, 'ha', 'm2'), '0');
  // a hectare is two rungs, so every other pair that crosses the gap is as well: ha -> m² = ha -> (10 m square) -> m²
  assert.equal(m.convert(m.convert(1, 'ha', 'm2') / 100, 'm2', 'ha') * 100, 1);
  assert.equal(m.convert(1, 'ha', 'm2') / 100, 100, 'the hidden rung: 1 ha = 100 squares of 100 m²');
});

test('big and small numbers written with exponents are handled exactly', () => {
  assert.equal(m.exact(1e21, 'm2', 'm2'), '1000000000000000000000');
  assert.equal(m.exact(1e-7, 'm2', 'm2'), '0.0000001');
  assert.equal(m.exact(5e-7, 'km2', 'm2'), '0.5');
  assert.equal(m.convert(1e10, 'cm2', 'km2'), 1);
});

test('convert throws on things that are not numbers', () => {
  for (const bad of ['', ' ', 'abc', '1,2,3', '--1', 'NaN', NaN, Infinity, '1 2a', undefined]) {
    assert.throws(() => m.convert(bad, 'ha', 'm2'), `convert(${String(bad)})`);
  }
});

test('toM2 gives the area of each unit in m²', () => {
  const unit = { km2: 1000000, ha: 10000, m2: 1, dm2: 0.01, cm2: 0.0001 };
  for (const u of UNITS) {
    assert.equal(m.toM2(1, u), unit[u], `1 ${u}`);
  }
  assert.equal(m.toM2(5, 'dm2'), 0.05);
  assert.equal(m.toM2(0.5, 'ha'), 5000);
  assert.equal(m.toM2('2,5', 'km2'), 2500000);
  assert.equal(m.toM2(250, 'cm2'), 0.025);
});

test('square and rect: area in m² from sides in metres, exact for decimals', () => {
  const sq = [[0.1, 0.01], [10, 100], [1000, 1000000], [0.01, 0.0001], [1.5, 2.25], [0.3, 0.09], ['0,5', 0.25], [100, 10000], [1, 1], [20, 400], [0, 0], [0.7, 0.49], [1.1, 1.21]];
  for (const [side, area] of sq) assert.equal(m.square(side), area, `square(${side})`);
  assert.notEqual(0.1 * 0.1, 0.01, 'the float trap exists');
  assert.notEqual(1.1 * 1.1, 1.21, 'and again');
  const rc = [[300, 200, 60000], [105, 68, 7140], [1.5, 2, 3], [0.1, 0.2, 0.02], [5, 0, 0], [20, 20, 400], [0.3, 0.3, 0.09], [1000, 1000, 1000000], ['0,5', '0,5', 0.25]];
  for (const [a, b, area] of rc) {
    assert.equal(m.rect(a, b), area, `rect(${a}, ${b})`);
    assert.equal(m.rect(b, a), area, 'commutative');
  }
  for (const s of [0.1, 1, 2.5, 7, 13]) assert.equal(m.rect(s, s), m.square(s));
});

test('a side 10 times longer has an area 100 times bigger (the heart of the lesson)', () => {
  for (const side of [1, 2, 3, 7, 10, 25]) {
    assert.equal(m.square(side * 10), 100 * m.square(side), `side ${side}`);
    assert.equal(m.square(side * 1000), 1000000 * m.square(side), 'x 1 000 on the side, x 1 000 000 on the area');
  }
  assert.equal(m.square(1000), 1000 * 1000, '1 km = 1 000 m: 1 km² = 1 000 000 m², not 1 000 m²');
  assert.notEqual(m.square(1000), 1000);
});

/* ============================================================ model: zoom levels */
test('the zoom levels: sides 1 km, 100 m, 10 m, 1 m, 1 dm; each square holds 10 x 10 squares with a side 10 times shorter', () => {
  const sidesCm = [100000, 10000, 1000, 100, 10];
  assert.equal(m.LEVELS.length, 5);
  m.LEVELS.forEach((L, i) => {
    assert.equal(L.sideCm, sidesCm[i], `level ${i} side in cm`);
    if (i > 0) assert.equal(m.LEVELS[i - 1].sideCm, 10 * L.sideCm, 'side 10 times shorter');
    if (i < 4) {
      assert.equal(L.cellArea, m.LEVELS[i + 1].area, `cells of level ${i} are the squares of level ${i + 1}`);
      assert.equal(L.cellSide, m.LEVELS[i + 1].side);
    }
  });
  assert.deepEqual([...m.LEVELS.map((L) => L.side)], ['1 km', '100 m', '10 m', '1 m', '1 dm']);
  assert.deepEqual([...m.LEVELS.map((L) => L.area)], ['1 km²', '1 ha', '100 m²', '1 m²', '1 dm²']);
  assert.deepEqual([...m.LEVELS.map((L) => L.cellUnit)], ['ha', null, 'm2', 'dm2', 'cm2']);
  assert.equal(m.CELLS, 100);
  assert.equal(m.cellsPerSquare(), 10 * 10);
});

test('perKm2 and levelAreaM2: how many squares cover 1 km², and the area of each shown square', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => m.perKm2(i)), [1, 100, 10000, 1000000, 100000000]);
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => m.levelAreaM2(i)), [1000000, 10000, 100, 1, 0.01]);
  for (let i = 0; i < 5; i++) {
    // squares like this one cover exactly 1 km² = 1 000 000 m²
    assert.equal(Math.round(m.perKm2(i) * m.levelAreaM2(i) * 1e6) / 1e6, 1000000, `level ${i}`);
    assert.equal(m.levelAreaM2(i), m.square(m.LEVELS[i].sideCm / 100), `level ${i} from the side`);
  }
  assert.equal(m.levelAreaM2(1), m.convert(1, 'ha', 'm2'));
  assert.equal(m.levelAreaM2(3), m.convert(1, 'm2', 'm2'));
  assert.equal(m.levelAreaM2(4), m.convert(1, 'dm2', 'm2'));
});

test('the football pitch: 105 m x 68 m = 7 140 m², a bit more than 0,7 ha and less than 1 ha', () => {
  assert.deepEqual({ ...m.PITCH }, { a: 105, b: 68 });
  assert.equal(105 * 68, 7140);
  assert.equal(m.rect(m.PITCH.a, m.PITCH.b), 7140);
  assert.equal(m.pitchHa(), 0.714);
  assert.ok(m.pitchHa() < 1 && m.pitchHa() > 0.7);
  assert.equal(Math.round(m.pitchHa() * 10) / 10, 0.7);
});

test('VALUES offered by the converter include 0,5 and the numbers of the explore tasks', () => {
  assert.deepEqual([...m.VALUES], [1, 3, 0.5, 2.5, 25, 300, 5000, 60000]);
  for (const v of m.VALUES) assert.ok(v > 0);
});

/* ============================================================ model: writing numbers */
test('formatVi/formatEn: groups of three separated by a space, comma or point for the decimals', () => {
  const table = [
    [10000, '10 000', '10 000'], [1000000, '1 000 000', '1 000 000'], [0.5, '0,5', '0.5'], ['2,5', '2,5', '2.5'], [0.025, '0,025', '0.025'],
    [5000, '5 000', '5 000'], [100, '100', '100'], [0, '0', '0'], [1234.5678, '1 234,5678', '1 234.5678'], [999, '999', '999'],
    [1000, '1 000', '1 000'], ['10 000', '10 000', '10 000'], ['10 000', '10 000', '10 000'], ['0.0001', '0,0001', '0.0001'],
    [100000000, '100 000 000', '100 000 000'], [1e-10, '0,0000000001', '0.0000000001'], [1e21, '1 000 000 000 000 000 000 000', '1 000 000 000 000 000 000 000'],
    [-5, '-5', '-5'], [-1234.5, '-1 234,5', '-1 234.5'], ['007', '7', '7'], ['2,50', '2,5', '2.5'], ['0,0', '0', '0'], ['.5', '0,5', '0.5'], [7140, '7 140', '7 140'],
    [12.3456789, '12,3456789', '12.3456789']
  ];
  for (const [x, vi, en] of table) {
    assert.equal(m.formatVi(x), vi, `formatVi(${x})`);
    assert.equal(m.formatEn(x), en, `formatEn(${x})`);
  }
});

test('formatVi/formatEn agree with the reference on every converted value', () => {
  for (const a of UNITS) for (const b of UNITS) for (const v of VALUES) {
    const exact = refConvert(v, a, b);
    assert.equal(m.formatVi(m.exact(v, a, b)), fmtVi(exact), `${v} ${a}->${b} (vi)`);
    assert.equal(m.formatEn(m.convert(v, a, b)), fmtEn(exact), `${v} ${a}->${b} (en)`);
  }
});

test('formatVi/formatEn throw on things that are not numbers', () => {
  for (const bad of ['', 'abc', '1,2,3', '--1', NaN, Infinity, 'km²', '1 2a']) assert.throws(() => m.formatVi(bad), `formatVi(${String(bad)})`);
});

/* ============================================================ lesson content: pictures match the words */
test('1 m² = 100 dm²: the grid of 1 m² has 10 x 10 = 100 cells of 1 dm², one row of 10 is coloured', () => {
  const [row, grid, cm] = chainOf('Ôn lại');
  assert.equal(count(row.svg, cls('cell-dm2')), 100);
  assert.equal(count(row.svg, /class="cell-dm2 on"/g), 10, 'one row of 10 coloured');
  assert.equal(count(grid.svg, cls('cell-dm2')), 100);
  assert.equal(count(grid.svg, /class="cell-dm2 on"/g), 0);
  assert.equal(count(cm.svg, cls('cell-cm2')), 100, '1 dm² = 100 cm²');
  assert.equal(10 * 10, 100);
  assert.match(row.text.vi, /1 m dài 10 dm/);
  assert.match(grid.text.vi, /1 m² = 100 dm²/);
  assert.match(cm.text.vi, /1 dm² = 100 cm²/);
  // the cells are squares laid out 10 by 10: 10 different x and 10 different y
  const rects = [...grid.svg.matchAll(/class="cell-dm2" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)];
  assert.equal(new Set(rects.map((r) => r[1])).size, 10);
  assert.equal(new Set(rects.map((r) => r[2])).size, 10);
  assert.ok(rects.every((r) => r[3] === r[4]), 'every cell is a square');
});

test('c-three-m2: the figure shows 3 x 100 = 300 cells of 1 dm², and 300 dm² is the only right answer', () => {
  const q = checkOf('c-three-m2');
  assert.equal(count(q.figure.svg, cls('cell-dm2')), 300);
  assert.equal(3 * 100, 300);
  assert.equal(m.convert(3, 'm2', 'dm2'), 300);
  assert.equal(correctOf(q).length, 1);
  assert.equal(correctOf(q)[0].text.vi, m.formatVi(300) + ' dm²');
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['300 dm²', '30 dm²', '3 000 dm²']);
  assert.deepEqual([...q.options.map((o) => o.text.en)], ['300 dm²', '30 dm²', '3 000 dm²']);
  // the wrong ones are the length rule (x 10) and one rung too many (x 1 000)
  assert.equal(3 * 10, 30);
  assert.equal(3 * 1000, 3000);
  assert.match(q.prompt.vi, /3 m²/);
});

test('length x 10, area x 100: the figure has a ruler of 10 dm and a square of 100 dm²', () => {
  assert.equal(figures.length, 2);
  const f = figures[0].svg;
  assert.equal(count(f, cls('seg-dm')), 10);
  assert.equal(count(f, cls('cell-dm2')), 100);
  assert.match(figures[0].caption.vi, /Độ dài thì nhân 10, còn diện tích thì nhân 100\./);
});

test('1 ha is a square of side 100 m: 100 squares of side 10 m, each 100 m², together 10 000 m²', () => {
  const [one, cells, all, pitch] = chainOf('Héc-ta');
  assert.equal(count(one.svg, cls('ha-square')), 1);
  assert.equal(count(cells.svg, cls('cell-10m')), 100);
  assert.equal(count(cells.svg, /class="cell-10m on"/g), 1);
  assert.equal(count(all.svg, cls('cell-10m')), 100);
  assert.equal(count(all.svg, /class="cell-10m on"/g), 0);
  assert.equal(10 * 10, 100);
  assert.equal(m.square(10), 100, 'each small square is 100 m²');
  assert.equal(100 * m.square(10), 10000);
  assert.equal(m.square(100), 10000);
  assert.equal(m.convert(1, 'ha', 'm2'), 10000);
  assert.match(all.text.vi, /1 ha = 10 000 m²/);
  assert.match(cells.text.vi, /100 ô vuông cạnh 10 m\. Mỗi ô 100 m²/);
  assert.equal(count(pitch.svg, cls('ha-square')), 1);
  assert.equal(count(pitch.svg, cls('pitch')), 1);
});

test('the football pitch is drawn on the same scale as the hectare (130 px = 100 m) and is smaller than it', () => {
  const svg = chainOf('Héc-ta')[3].svg;
  const ha = /class="ha-square" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/.exec(svg);
  const pitch = /class="pitch" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/.exec(svg);
  assert.ok(ha && pitch);
  const k = Number(ha[3]) / 100;                   // pixels per metre
  assert.equal(ha[3], ha[4], 'the hectare is a square');
  assert.ok(Math.abs(Number(pitch[3]) - 105 * k) < 0.06, `pitch length ${pitch[3]} vs ${105 * k}`);
  assert.ok(Math.abs(Number(pitch[4]) - 68 * k) < 0.06, `pitch width ${pitch[4]} vs ${68 * k}`);
  assert.ok(Number(pitch[3]) * Number(pitch[4]) < Number(ha[3]) * Number(ha[4]), 'smaller area');
  assert.ok(Math.abs(Number(pitch[3]) * Number(pitch[4]) / (Number(ha[3]) * Number(ha[4])) - m.pitchHa()) < 0.001, 'about 0,714 of the hectare');
  assert.match(svg, /105 m × 68 m/);
  assert.match(svg, /≈ 0,7 ha/);
  assert.match(svg, /≈ 0\.7 ha/);
});

test('1 km² has 100 squares of 1 ha (one coloured); 100 ha = 100 x 10 000 m² = 1 000 000 m²', () => {
  const [grid, all] = chainOf('Ki-lô-mét vuông');
  assert.equal(count(grid.svg, cls('cell-ha')), 100);
  assert.equal(count(grid.svg, /class="cell-ha on"/g), 1);
  assert.equal(count(all.svg, cls('cell-ha')), 100);
  assert.equal(count(all.svg, /class="cell-ha on"/g), 0);
  assert.equal(10 * 10, 100);
  assert.equal(100 * 10000, 1000000);
  assert.equal(m.convert(1, 'km2', 'ha'), 100);
  assert.match(grid.text.vi, /Cạnh 1 km gồm 10 đoạn 100 m, nên có 100 ô 1 ha/);
  assert.match(all.text.vi, /1 km² = 1 000 000 m²/);
  assert.match(all.alt.vi, /1 km² = 100 ha = 100 × 10 000 m² = 1 000 000 m²/);
  assert.equal(1000 / 100, 10, '1 000 m side / 100 m = 10 pieces');
});

test('the ladder has 6 rungs (km², ha, …, m², dm², cm²) and 5 "x 100" arrows', () => {
  const ladder = figures[1].svg;
  assert.equal(count(ladder, cls('rung')), 6);
  assert.equal(count(ladder, /<g class="x100"/g), 5);
  const labels = [...ladder.matchAll(/<text[^>]*>([^<]+)<\/text>/g)].map((x) => x[1]).filter((t) => ['km²', 'ha', '…', 'm²', 'dm²', 'cm²'].includes(t));
  assert.deepEqual(labels, ['km²', 'ha', '…', 'm²', 'dm²', 'cm²']);
  // the same ladder in the summary
  assert.equal(count(steps.summary.keyPoints[3].svg, cls('rung')), 6);
  assert.equal(count(steps.summary.keyPoints[3].svg, /<g class="x100"/g), 5);
  // 6 rungs = 5 steps of x 100, ha to m² is 2 of them (rungs 1 -> 3), and m.RANK agrees
  assert.equal(labels.length - 1, 5);
  assert.equal(m.RANK.m2 - m.RANK.ha, 2);
  assert.equal(m.RANK.cm2, 5);
  assert.match(figures[1].caption.vi, /từ ha xuống m² đi 2 bậc, nhân 10 000/);
});

test('the field 300 m x 200 m is drawn as 3 x 2 = 6 squares of 100 m, and the picture has the right proportions', () => {
  const svg = steps.apply.figure.svg;
  assert.equal(count(svg, cls('cell-ha')), 6);
  const cells = [...svg.matchAll(/class="cell-ha" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)].map((r) => r.slice(1).map(Number));
  assert.equal(new Set(cells.map((c) => c[0])).size, 3, '3 columns');
  assert.equal(new Set(cells.map((c) => c[1])).size, 2, '2 rows');
  assert.ok(cells.every((c) => c[2] === 80 && c[3] === 80), 'each square is the same size');
  const field = /<rect x="80" y="36" width="(\d+)" height="(\d+)"/.exec(svg);
  assert.equal(Number(field[1]) / Number(field[2]), 300 / 200, 'the outline has the ratio of 300 m to 200 m');
  assert.equal(Number(field[1]), 3 * 80);
  assert.equal(Number(field[2]), 2 * 80);
  assert.equal(300 / 100 * (200 / 100), 6);
  assert.match(svg, />300 m</);
  assert.match(svg, />200 m</);
});

test('summary and review pictures: 100 dm² cells, 100 cells of 10 m, 100 cells of 1 ha with one coloured', () => {
  const kp = steps.summary.keyPoints;
  assert.equal(count(kp[0].svg, cls('cell-dm2')), 100);
  assert.equal(count(kp[1].svg, cls('cell-10m')), 100);
  assert.equal(count(kp[2].svg, cls('cell-ha')), 100);
  assert.equal(count(kp[2].svg, /class="cell-ha on"/g), 1);
  assert.equal(count(kp[4].svg, cls('pitch')), 1);
  assert.equal(count(kp[4].svg, cls('ha-square')), 1);
  const f = steps.summary.figure.svg;
  assert.equal(count(f, cls('cell-dm2')), 100);
  assert.equal(count(f, cls('cell-ha')), 100);
  assert.equal(count(f, /class="cell-ha on"/g), 1);
  assert.equal(count(f, cls('ha-square')), 1);
  assert.equal(count(f, cls('pitch')), 1);
  const cards = steps.review.cards;
  assert.equal(count(cards.find((c) => c.id === 'au-m2-dm2').figure.svg, cls('cell-dm2')), 100);
  assert.equal(count(cards.find((c) => c.id === 'au-km2').figure.svg, cls('cell-ha')), 100);
  assert.equal(cards.length, 8);
});

/* ============================================================ lesson content: answers are right */
test('hook: 1 km² = 1 000 000 m², Nam is wrong with 1 000 m²', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.options[h.answer].text.vi, m.formatVi(m.convert(1, 'km2', 'm2')) + ' m²');
  assert.equal(h.options[h.answer].text.en, m.formatEn(m.convert(1, 'km2', 'm2')) + ' m²');
  assert.deepEqual([...h.options.map((o) => o.text.vi)], ['1 000 m²', '10 000 m²', '1 000 000 m²']);
  assert.equal(h.options.filter((o) => o.text.vi === '1 000 m²').length, 1, "Nam's answer is an option and is not the right one");
  assert.notEqual(h.options[h.answer].text.vi, '1 000 m²');
  assert.match(h.reveal.vi, /1 000 hàng, mỗi hàng 1 000 ô 1 m²/);
  assert.equal(1000 * 1000, 1000000);
  assert.equal(h.answer, 2);
});

test('every mcq has exactly one correct option, feedback on each option, and different option texts', () => {
  const mcqs = [...blocks.filter((b) => b.type === 'check').map((b) => b.question), ...steps.practice.questions, ...steps.apply.questions].filter((q) => q.type === 'mcq');
  assert.equal(mcqs.length, 2 + 3 + 5);   // + m5-au-apply-compare (nguồn mở đợt 3)
  for (const q of mcqs) {
    assert.equal(correctOf(q).length, 1, `${q.id} has one correct option`);
    assert.ok(q.options.length >= 3 && q.options.length <= 4, `${q.id} option count`);
    for (const o of q.options) assert.ok(o.feedback && o.feedback.vi && o.feedback.en && o.text.vi && o.text.en, `${q.id} "${o.text.vi}"`);
    const texts = q.options.map((o) => o.text.vi);
    assert.equal(new Set(texts).size, texts.length, `${q.id} options differ`);
  }
});

test('c-forest: 3 km² = 300 ha (the wrong answers are x 10 and x 1 000)', () => {
  const q = checkOf('c-forest');
  assert.match(q.prompt.vi, /3 km²/);
  assert.equal(correctOf(q)[0].text.vi, m.formatVi(m.convert(3, 'km2', 'ha')) + ' ha');
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['300 ha', '30 ha', '3 000 ha']);
  assert.equal(3 * 10, 30);
  assert.equal(3 * 1000, 3000);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
});

test('p-error: 3 m² = 300 dm², not 30 dm²', () => {
  const q = practiceOf('p-error');
  assert.match(q.prompt.vi, /3 m² = 30 dm²/);
  assert.equal(m.convert(3, 'm2', 'dm2'), 300);
  assert.notEqual(m.convert(3, 'm2', 'dm2'), 30);
  assert.equal(correctOf(q)[0].text.vi, 'Phải nhân 100, được ' + m.formatVi(300) + ' dm²');
  assert.match(q.options[1].text.vi, /nhân 1 000, được 3 000 dm²/, 'a wrong option: x 1 000 gives 3 000');
  assert.equal(3 * 1000, 3000);
  assert.match(q.options[2].text.vi, /Bình đúng/);
});

test('p-whatif: a side 10 times longer (10 m to 100 m) gives an area 100 times bigger', () => {
  const q = practiceOf('p-whatif');
  assert.match(q.prompt.vi, /cạnh 10 m.*thành 100 m/);
  assert.equal(m.square(100) / m.square(10), 100);
  assert.equal(correctOf(q)[0].text.vi, 'Gấp 100 lần');
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['Gấp 100 lần', 'Gấp 10 lần', 'Gấp 1 000 lần']);
  assert.match(correctOf(q)[0].feedback.vi, /100 m² thành 10 000 m², chính là 1 ha/);
  assert.equal(m.square(10), 100);
  assert.equal(m.square(100), m.convert(1, 'ha', 'm2'));
});

test('p-which-unit: each thing goes with a sensible unit (a province, a city: km²; a field, a small forest: ha; a room, a yard: m²)', () => {
  const q = practiceOf('p-which-unit');
  assert.deepEqual([...q.buckets.map((b) => b.id)], ['km2', 'ha', 'm2']);
  assert.deepEqual([...q.buckets.map((b) => b.label.vi)], ['km²', 'ha', 'm²']);
  const want = { 'Một tỉnh': 'km2', 'Một thành phố': 'km2', 'Một cánh đồng lúa': 'ha', 'Một khu rừng nhỏ': 'ha', 'Một phòng học': 'm2', 'Sân nhà con': 'm2' };
  assert.equal(q.items.length, 6);
  for (const it of q.items) assert.equal(it.bucket, want[it.text.vi], it.text.vi);
  for (const b of ['km2', 'ha', 'm2']) assert.equal(q.items.filter((i) => i.bucket === b).length, 2, `two items in ${b}`);
  // a classroom of 50 m² is far smaller than 1 ha
  assert.ok(m.convert(50, 'm2', 'ha') < 0.01);
});

test('p-order: 1 cm² < 1 dm² < 1 m² < 1 ha < 1 km², in the order of their areas in m²', () => {
  const q = practiceOf('p-order');
  const unit = (t) => /^1 (cm²|dm²|m²|ha|km²)$/.exec(t)[1];
  const key = { 'cm²': 'cm2', 'dm²': 'dm2', 'm²': 'm2', ha: 'ha', 'km²': 'km2' };
  const units = q.items.map((i) => key[unit(i.text.vi)]);
  assert.deepEqual([...units], ['cm2', 'dm2', 'm2', 'ha', 'km2']);
  const areas = units.map((u) => m.toM2(1, u));
  for (let i = 1; i < areas.length; i++) assert.ok(areas[i - 1] < areas[i], `${units[i - 1]} < ${units[i]}`);
  assert.deepEqual([...areas], [0.0001, 0.01, 1, 10000, 1000000]);
  q.items.forEach((i) => assert.equal(i.text.vi, i.text.en));
});

test('p-half-ha: 0,5 ha = 5 000 m²; the wrong answers are the 1 ha = 100 m², x 1 000 and x 100 000 mistakes', () => {
  const q = practiceOf('p-half-ha');
  assert.match(q.prompt.vi, /0,5 ha/);
  assert.equal(q.answer, m.convert('0,5', 'ha', 'm2'));
  assert.equal(q.answer, 0.5 * 10000);
  assert.equal(q.answer, 5000);
  assert.equal(q.tolerance, 0);
  assert.equal(q.unit.vi, 'm²');
  assert.deepEqual([...q.commonErrors.map((e) => e.value)], [50, 500, 50000]);
  assert.equal(0.5 * 100, 50, 'if 1 ha were 100 m²');
  assert.equal(0.5 * 1000, 500);
  assert.equal(0.5 * 100000, 50000);
  for (const e of q.commonErrors) assert.notEqual(e.value, q.answer);
  assert.match(q.explain.vi, /0,5 × 10 000 m² = 5 000 m²/);
});

test('p-km-ha: 2 km² = 200 ha; the wrong answers are x 10, x 1 000, and the number of m²', () => {
  const q = practiceOf('p-km-ha');
  assert.match(q.prompt.vi, /2 km²/);
  assert.equal(q.answer, m.convert(2, 'km2', 'ha'));
  assert.equal(q.answer, 2 * 100);
  assert.equal(q.tolerance, 0);
  assert.equal(q.unit.vi, 'ha');
  assert.deepEqual([...q.commonErrors.map((e) => e.value)], [20, 2000, 2000000]);
  assert.equal(m.convert(2, 'km2', 'm2'), 2000000, 'the last mistake is the number of m²');
  for (const e of q.commonErrors) assert.notEqual(e.value, q.answer);
});

test('p-garden: a square garden with side 20 m has perimeter 80 m and area 400 m²', () => {
  const q = practiceOf('p-garden');
  assert.equal(20 * 4, 80);
  assert.equal(m.square(20), 400);
  assert.equal(correctOf(q)[0].text.vi, '80 m là chu vi, diện tích là ' + m.formatVi(m.square(20)) + ' m²');
  assert.match(q.options[2].text.vi, /40 m², vì 20 × 2/);
  assert.notEqual(20 * 2, m.square(20), '40 is not the area');
  assert.match(q.options[1].text.vi, /Hà đúng, vì 20 × 4 = 80/);
});

test('a-field: 300 m x 200 m = 60 000 m² = 6 ha (the figure has 6 squares of 1 ha)', () => {
  const q = applyOf('a-field');
  assert.match(q.prompt.vi, /300 m × 200 m/);
  assert.equal(m.rect(300, 200), 60000);
  assert.equal(m.convert(60000, 'm2', 'ha'), 6);
  assert.equal(m.convert(m.rect(300, 200), 'm2', 'ha'), count(steps.apply.figure.svg, cls('cell-ha')));
  assert.equal(correctOf(q)[0].text.vi, '6 ha');
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['6 ha', '60 ha', '600 ha']);
  assert.equal(60000 / 1000, 60, 'dividing by 1 000 by mistake');
  assert.equal(60000 / 100, 600, 'thinking 1 ha = 100 m²');
  assert.match(steps.apply.intro.vi, /dài 300 m, rộng 200 m/);
});

test('a-fence: the fence is the perimeter (300 + 200) x 2 = 1 000 m, not the area', () => {
  const q = applyOf('a-fence');
  assert.equal((300 + 200) * 2, 1000);
  assert.equal(correctOf(q)[0].text.vi, '1 000 m');
  assert.equal(q.options[1].text.vi, m.formatVi(m.rect(300, 200)) + ' m', 'the area in m, a wrong unit');
  assert.equal(q.options[2].text.vi, '6 ha');
  assert.match(correctOf(q)[0].feedback.vi, /\(300 \+ 200\) × 2 = 1 000 m/);
});

test('a-pitch: 105 x 68 = 7 140 m², less than 1 ha = 10 000 m²', () => {
  const q = applyOf('a-pitch');
  assert.equal(105 * 68, 7140);
  assert.ok(7140 < m.convert(1, 'ha', 'm2'));
  assert.equal(correctOf(q)[0].text.vi, 'Nhỏ hơn 1 ha');
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['Nhỏ hơn 1 ha', 'Lớn hơn 1 ha', 'Bằng đúng 1 ha']);
  assert.match(correctOf(q)[0].feedback.vi, /7 140 m².*khoảng 0,7 ha/);
  assert.equal(Math.round(m.pitchHa() * 10) / 10, 0.7);
});

test('a-district: 300 km² = 30 000 ha (wrong: x 10 = 3 000, x 1 000 = 300 000)', () => {
  const q = applyOf('a-district');
  assert.equal(m.convert(300, 'km2', 'ha'), 30000);
  assert.equal(correctOf(q)[0].text.vi, m.formatVi(30000) + ' ha');
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['30 000 ha', '3 000 ha', '300 000 ha']);
  assert.equal(300 * 10, 3000);
  assert.equal(300 * 1000, 300000);
});

test('review cards state true facts: 4 m² = 400 dm², 1 000 x 1 000 = 1 000 000, 1 ha = 100 x 100 = 10 000 m²', () => {
  const byId = (id) => steps.review.cards.find((c) => c.id === id);
  assert.match(byId('au-ladder').back.vi, /4 m² = 400 dm²/);
  assert.equal(m.convert(4, 'm2', 'dm2'), 400);
  assert.match(byId('au-myth-1000').back.vi, /1 000 × 1 000 = 1 000 000 m²/);
  assert.match(byId('au-ha').back.vi, /100 × 100 = 10 000 m²/);
  assert.match(byId('au-m2-dm2').back.vi, /10 × 10 = 100 ô/);
  assert.match(byId('au-km2').back.vi, /10 × 10 = 100 ô 1 ha/);
  assert.match(steps.apply.mission.vi, /1 ha \(10 000 m²\)/);
});

test('callouts and summary: the myths are really wrong (1 m² is not 10 dm², 1 km² is not 1 000 m², 1 ha is not 100 m²)', () => {
  const myths = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').map((b) => b.text.vi);
  assert.equal(myths.length, 3);
  assert.match(myths[0], /1 m² = 10 dm²/);
  assert.match(myths[1], /1 km² = 1 000 m²/);
  assert.match(myths[2], /1 ha = 100 m²/);
  assert.notEqual(m.convert(1, 'm2', 'dm2'), 10);
  assert.notEqual(m.convert(1, 'km2', 'm2'), 1000);
  assert.notEqual(m.convert(1, 'ha', 'm2'), 100);
  assert.match(myths[1], /1 000 hàng, mỗi hàng 1 000 ô 1 m²/);
  assert.match(myths[2], /100 × 100 = 10 000 m²/);
  assert.match(myths[0], /10 × 10 = 100 lần/);
  assert.match(steps.summary.keyPoints[1].text.vi, /1 ha = 10 000 m²/);
  assert.match(steps.summary.keyPoints[2].text.vi, /1 km² = 100 ha/);
  assert.deepEqual([...steps.summary.links.map((l) => l.lesson)], ['m3-perimeter-area']);
  assert.ok(KL.nodes['m3-perimeter-area']);
});

/* ============================================================ vi has a decimal comma, en a decimal point */
test('the same number is written with a comma in Vietnamese and a point in English; thousands use a space in both', () => {
  const bad = [];
  const walk = (o, path) => {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') {
      for (const n of o.vi.match(/\d+,\d+/g) || []) if (!o.en.includes(n.replace(',', '.'))) bad.push(`${path}: "${n}" is not "${n.replace(',', '.')}" in the English text`);
      for (const n of o.en.match(/\d+,\d+/g) || []) bad.push(`${path}: English text keeps the comma in ${n}`);
      for (const n of o.vi.match(/\d+\.\d+/g) || []) bad.push(`${path}: Vietnamese text uses a point in ${n}`);
      for (const n of o.vi.match(/\d{1,3}(?:\.\d{3})+(?!\d)/g) || []) bad.push(`${path}: dotted thousands ${n}`);
      for (const n of o.en.match(/\d{1,3}(?:,\d{3})+(?!\d)/g) || []) bad.push(`${path}: comma thousands ${n}`);
      return;
    }
    for (const k of Object.keys(o)) walk(o[k], path ? path + '.' + k : k);
  };
  walk({ steps }, '');
  assert.deepEqual(bad, []);
  // and there are decimals in the lesson to check
  assert.match(steps.hook.reveal.vi + JSON.stringify(steps.practice.questions[4]), /0,5/);
  assert.match(JSON.stringify(steps.practice.questions[4].prompt), /0\.5 ha/, 'the English prompt says 0.5 ha');
  assert.match(JSON.stringify(steps.summary.keyPoints[4].text), /0,7 ha/);
});

test('every number with a thousands group is written with a space in the lesson (1 000 000, not 1000000)', () => {
  const bad = [];
  const walk = (o, path) => {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') for (const n of o.vi.match(/(?<![\d,.])\d{5,}(?![\d])/g) || []) bad.push(`${path}: ${n}`);
    for (const k of Object.keys(o)) walk(o[k], path ? path + '.' + k : k);
  };
  walk({ steps }, '');
  assert.deepEqual(bad, []);
});

test('explore tasks: five tasks, all automatic, tied to the widget', () => {
  assert.equal(steps.explore.widget, WIDGET);
  assert.deepEqual([...steps.explore.tasks.map((t) => t.id)], ['zoom-ha', 'zoom-m2', 'convert-km', 'convert-ha', 'convert-half']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true));
  assert.match(steps.explore.tasks[2].text.vi, /3 km² ra ha/);
  assert.match(steps.explore.tasks[3].text.vi, /1 ha ra m²/);
  assert.match(steps.explore.tasks[4].text.vi, /0,5 ha ra m²/);
});


/* ============================================================ the widget runs in a small fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join('') ; }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node, target) {
  if (node.disabled) return;
  const ev = { target: target || node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

/** Mounts the widget in a fresh fake DOM. */
function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  assert.deepEqual(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const norm = (s) => s.replace(/ /g, ' ');
  return {
    host, done, role,
    text: (r) => norm(role(r).textContent),
    vi: (r) => norm((findAll(role(r), (n) => n.className === 'vi')[0] || findAll(role(r), (n) => /bi-same/.test(n.className))[0]).textContent),
    all: (r) => findAll(host, (n) => n.attrs['data-role'] === r),
    press: (r, value) => {
      const btn = findAll(role(r), (n) => n.tag === 'button' && n.attrs['data-value'] === String(value))[0];
      assert.ok(btn, `button ${r}/${value} exists`);
      click(btn);
    },
    click: (r) => click(role(r)),
    pressed: (r) => findAll(role(r), (n) => n.tag === 'button' && n.attrs['aria-pressed'] === 'true').map((n) => n.attrs['data-value']),
    trail: () => findAll(role('trail'), (n) => n.tag === 'span').map((n) => [norm(n.textContent), n.className === 'on']).filter((x) => x[0] !== ''),
    pane: () => findAll(host, (n) => n.className === 'au5-pane').map((n) => !n.hidden)
  };
}
/** Only the spans that are direct children of the trail (the language wrappers of bi() are not in it). */
const trailOf = (w) => w.role('trail').children.map((n) => [n.textContent.replace(/ /g, ' '), n.className === 'on']);

test('widget: starts in the zoom view at 1 km², with the orange square and 100 small squares', () => {
  const w = mount();
  assert.deepEqual(w.pane(), [true, false], 'zoom pane shown, converter hidden');
  assert.deepEqual(w.pressed('view'), ['zoom']);
  assert.deepEqual(trailOf(w), [['1 km²', true], ['1 ha', false], ['100 m²', false], ['1 m²', false], ['1 dm²', false]]);
  assert.equal(w.all('cell').length, 100);
  assert.match(w.text('zoom-out'), /Cạnh 1 km: 1 km²/);
  assert.match(w.text('zoom-out'), /10 × 10 = 100 ô, mỗi ô 1 ha/);
  assert.match(w.text('zoom-out'), /Side 1 km: 1 km²/);
  assert.match(w.text('zoom-msg'), /1 km² = 100 ha/);
  assert.deepEqual(w.done, []);
  assert.equal(w.role('zoom-out-btn').disabled, true, 'cannot zoom out of the biggest square');
  assert.equal(w.role('zoom-in').disabled, false);
  assert.equal(w.role('pitch').hidden, true, 'the pitch button only shows at 1 ha');
});

test('widget: zooming in goes 1 km² -> 1 ha -> 100 m² -> 1 m² -> 1 dm², and the numbers follow the geometry', () => {
  const w = mount();
  const sides = ['1 km', '100 m', '10 m', '1 m', '1 dm'], areas = ['1 km²', '1 ha', '100 m²', '1 m²', '1 dm²'], cells = ['1 ha', '100 m²', '1 m²', '1 dm²', '1 cm²'];
  const cover = ['', '100', '10 000', '1 000 000', '100 000 000'];
  for (let level = 0; level < 5; level++) {
    const out = w.text('zoom-out');
    assert.ok(out.includes(`Cạnh ${sides[level]}: ${areas[level]}`), `level ${level}: ${out}`);
    assert.ok(out.includes(`10 × 10 = 100 ô, mỗi ô ${cells[level]}`), `level ${level} cells`);
    if (level > 0) assert.ok(out.includes(`Phủ kín 1 km² cần ${cover[level]} hình`), `level ${level} cover: ${out}`);
    else assert.ok(!out.includes('Phủ kín'));
    assert.equal(w.all('cell').length, 100);
    assert.deepEqual(trailOf(w).map((x) => x[1]), [0, 1, 2, 3, 4].map((i) => i === level));
    assert.equal(w.role('zoom-out-btn').disabled, level === 0);
    assert.equal(w.role('zoom-in').disabled, level === 4);
    assert.equal(w.role('pitch').hidden, level !== 1);
    assert.equal(w.all('cell').filter((c) => c.attrs.fill === '#fdba74').length, level < 4 ? 1 : 0, 'one orange square to zoom into, none at the end');
    if (level < 4) w.click('zoom-in');
  }
  w.click('zoom-in');                               // already at the end: nothing happens
  assert.match(w.text('zoom-out'), /Cạnh 1 dm: 1 dm²/);
  for (let level = 3; level >= 0; level--) { w.click('zoom-out-btn'); assert.ok(w.text('zoom-out').includes(`Cạnh ${sides[level]}`), `zoom out to level ${level}`); }
  w.click('zoom-out-btn');
  assert.match(w.text('zoom-out'), /Cạnh 1 km/);
});

test('widget: the messages at each level state the true facts (1 ha = 10 000 m², 1 m² = 100 dm², 1 km² = 1 000 000 m²)', () => {
  const w = mount();
  w.click('zoom-in');
  assert.match(w.text('zoom-msg'), /Đây là 1 ha, tức hình vuông cạnh 100 m/);
  assert.match(w.text('zoom-msg'), /10 × 10 = 100 m²\. 100 ô × 100 m² = 10 000 m², nên 1 ha = 10 000 m²/);
  w.click('zoom-in');
  assert.match(w.text('zoom-msg'), /Hình vuông cạnh 10 m có 100 ô 1 m², tức là 100 m²/);
  w.click('zoom-in');
  assert.match(w.text('zoom-msg'), /1 m² = 100 dm²/);
  assert.match(w.text('zoom-msg'), /1 km² = 1 000 000 m²/);
  w.click('zoom-in');
  assert.match(w.text('zoom-msg'), /1 dm² = 100 cm²/);
});

test('widget: zooming to the hectare completes "zoom-ha", to 1 m² completes "zoom-m2"; tapping a small square zooms too', () => {
  const w = mount();
  assert.deepEqual(w.done, []);
  click(w.all('cell')[7]);                          // tap a small square
  assert.deepEqual(w.done, ['zoom-ha']);
  assert.match(w.text('zoom-out'), /Cạnh 100 m: 1 ha/);
  w.click('zoom-in');
  assert.deepEqual(w.done, ['zoom-ha', 'zoom-ha'], 'level 2 still reports the task that is already done');
  assert.ok(!w.done.includes('zoom-m2'));
  w.click('zoom-in');
  assert.ok(w.done.includes('zoom-m2'));
  assert.equal(w.done.includes('convert-km'), false);
  assert.deepEqual([...new Set(w.done)], ['zoom-ha', 'zoom-m2']);
});

test('widget: the football pitch button puts a 105 m x 68 m pitch on the hectare and says 7 140 m²', () => {
  const w = mount();
  w.click('zoom-in');
  assert.equal(w.role('pitch').hidden, false);
  assert.equal(w.all('pitch-shape').length, 0);
  w.click('pitch');
  assert.equal(w.all('pitch-shape').length, 1);
  assert.match(w.text('zoom-msg'), /105 m × 68 m = 7 140 m², khoảng 0,7 ha/);
  assert.match(w.text('zoom-msg'), /7 140 m², about 0\.7 ha/);
  assert.match(w.text('pitch'), /Cất sân bóng/);
  // the pitch is drawn at the scale of the 300 px square: 3 px per metre
  const rect = w.all('pitch-shape')[0].children[0];
  assert.equal(Number(rect.attrs.width), 105 * 3);
  assert.equal(Number(rect.attrs.height), 68 * 3);
  w.click('pitch');
  assert.equal(w.all('pitch-shape').length, 0);
  w.click('pitch');
  w.click('zoom-in');                               // zooming resets the pitch
  assert.equal(w.all('pitch-shape').length, 0);
  assert.equal(w.role('pitch').hidden, true);
  w.click('zoom-out-btn');
  assert.equal(w.all('pitch-shape').length, 0, 'the pitch is gone after zooming away');
});

test('widget: the converter pane starts at 3 m² -> dm² and shows 3 m² = 300 dm²', () => {
  const w = mount();
  w.press('view', 'convert');
  assert.deepEqual(w.pane(), [false, true]);
  assert.deepEqual(w.pressed('view'), ['convert']);
  assert.deepEqual(w.pressed('value'), ['3']);
  assert.deepEqual(w.pressed('from'), ['m2']);
  assert.deepEqual(w.pressed('to'), ['dm2']);
  assert.equal(w.vi('result'), '3 m² = 300 dm²');
  assert.match(w.text('conv-out'), /× 100/);
  assert.match(w.text('conv-msg'), /Đi xuống 1 bậc, mỗi bậc nhân 100/);
  assert.match(w.text('conv-msg'), /Go down 1 step, multiplying by 100 each time/);
  assert.equal(w.all('rung').length, 6);
  assert.deepEqual(w.all('rung').map((r) => r.attrs['data-unit']), ['km2', 'ha', '', 'm2', 'dm2', 'cm2']);
});

test('widget: the converter gives the exact reference result for every pair of units and every number offered', () => {
  const w = mount();
  w.press('view', 'convert');
  for (const v of m.VALUES) {
    w.press('value', v);
    for (const a of UNITS) {
      w.press('from', a);
      for (const b of UNITS) {
        w.press('to', b);
        const exact = refConvert(String(v), a, b);
        assert.equal(w.vi('result'), `${fmtVi(refConvert(String(v), a, a))} ${SYM[a]} = ${fmtVi(exact)} ${SYM[b]}`, `${v} ${a}->${b}`);
        const s = Math.abs(EXP[a] - EXP[b]) / 2;
        const msg = w.text('conv-msg');
        const chainEl = w.role('conv-out').children[1];          // the line of "x 100 x 100 = x 10 000" under the result
        const out = chainEl ? (findAll(chainEl, (n) => n.className === 'vi')[0] || findAll(chainEl, (n) => /bi-same/.test(n.className))[0]).textContent.replace(/\u00a0/g, ' ') : '';
        if (a === b) assert.match(msg, /Hai đơn vị giống nhau/);
        else if (EXP[a] > EXP[b]) { assert.match(msg, new RegExp(`Đi xuống ${s} bậc`)); assert.equal((out.split(' = ')[0].match(/× 100/g) || []).length, s, `${a}->${b} arrows`); }
        else { assert.match(msg, new RegExp(`Đi lên ${s} bậc`)); assert.equal((out.split(' = ')[0].match(/: 100/g) || []).length, s, `${a}->${b} up arrows`); }
        // crossing the gap between ha and m² adds the sentence about the 10 m square
        const crosses = Math.min(EXP[a], EXP[b]) <= 0 && Math.max(EXP[a], EXP[b]) >= 4;
        assert.equal(/Giữa ha và m² có 2 bậc/.test(msg), crosses, `${a}->${b} gap sentence`);
        // the rung that is the start is highlighted differently from the end
        const rungs = w.all('rung');
        assert.equal(rungs.filter((r) => r.attrs.stroke === '#2563eb').length, 1, 'one blue start rung');
      }
    }
  }
});

test('widget: the English line of the converter uses a point and "÷" for going up', () => {
  const w = mount();
  w.press('view', 'convert');
  w.press('value', 0.5); w.press('from', 'ha'); w.press('to', 'm2');
  const text = w.vi('result');
  assert.equal(text, '0,5 ha = 5 000 m²');
  assert.match(findAll(w.role('result'), (n) => n.className === 'en')[0].textContent.replace(/ /g, ' '), /^0\.5 ha = 5 000 m²$/);
  w.press('value', 5000); w.press('from', 'm2'); w.press('to', 'ha');
  assert.equal(w.vi('result'), '5 000 m² = 0,5 ha');
  assert.match(findAll(w.role('result'), (n) => n.className === 'en')[0].textContent.replace(/ /g, ' '), /^5 000 m² = 0\.5 ha$/);
  assert.match(w.text('conv-out'), /: 100 : 100 = : 10 000/);
  assert.match(w.text('conv-out'), /÷ 100 ÷ 100 = ÷ 10 000/);
});

test('widget: "convert-km" (3 km² to ha), "convert-ha" (1 ha to m²) and "convert-half" (0,5 ha to m²) are completed by the right choices only', () => {
  const w = mount();
  w.press('view', 'convert');
  assert.deepEqual(w.done, [], 'the starting choice m² -> dm² completes nothing');
  w.press('from', 'km2');                           // km² -> dm²
  assert.deepEqual(w.done, []);
  w.press('to', 'ha');                              // 3 km² -> ha
  assert.deepEqual(w.done, ['convert-km']);
  assert.equal(w.vi('result'), '3 km² = 300 ha');
  w.press('from', 'ha');                            // ha -> ha
  w.press('to', 'm2');                              // 3 ha -> m²
  assert.deepEqual(w.done, ['convert-km', 'convert-ha']);
  assert.equal(w.vi('result'), '3 ha = 30 000 m²');
  w.press('value', 0.5);
  assert.deepEqual(w.done, ['convert-km', 'convert-ha', 'convert-ha', 'convert-half']);
  assert.equal(w.vi('result'), '0,5 ha = 5 000 m²');
  assert.deepEqual([...new Set(w.done)].sort(), ['convert-half', 'convert-ha', 'convert-km'].sort());
});

test('widget: other choices do not complete the convert tasks (0,5 km² to ha, 0,5 m² to ha, ha to dm²)', () => {
  const w = mount();
  w.press('view', 'convert');
  w.press('value', 0.5);
  w.press('from', 'ha'); w.press('to', 'dm2');
  w.press('from', 'm2'); w.press('to', 'ha');
  w.press('from', 'cm2'); w.press('to', 'm2');
  w.press('from', 'dm2'); w.press('to', 'ha');
  assert.deepEqual(w.done, []);
  w.press('from', 'ha'); w.press('to', 'm2');       // 0,5 ha -> m²
  assert.deepEqual([...new Set(w.done)].sort(), ['convert-ha', 'convert-half']);
});

test('widget: all five tasks of the lesson can be completed', () => {
  const w = mount();
  w.click('zoom-in'); w.click('zoom-in'); w.click('zoom-in');   // 1 m²
  w.press('view', 'convert');
  w.press('from', 'km2'); w.press('to', 'ha');
  w.press('from', 'ha'); w.press('to', 'm2');
  w.press('value', 0.5);
  assert.deepEqual([...new Set(w.done)].sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
});

test('widget: switching views keeps each pane\'s state', () => {
  const w = mount();
  w.click('zoom-in'); w.click('zoom-in');
  w.press('view', 'convert');
  w.press('view', 'zoom');
  assert.deepEqual(w.pane(), [true, false]);
  assert.match(w.text('zoom-out'), /Cạnh 10 m: 100 m²/);
});

/* ================= nguồn mở đợt 3 (12/12/2026; idea only from Illustrative Mathematics K–5, Grade 5, CC BY 4.0; words and pictures our own) ================= */
test('nguồn mở đợt 3: 2 ha vs 15 000 m² (after a-district); the picture does not answer', () => {
  assert.equal(lesson.version, 4);
  const a = steps.apply.questions.map((x) => x.id);
  assert.equal(a[a.indexOf('m5-au-apply-compare') - 1], 'a-district');
  assert.ok(!steps.practice.questions.some((x) => x.id === 'm5-au-whatif-field-300'), 'dropped: it gave away a-field');
  assert.ok(steps.apply.questions.filter((x) => x.type !== 'open').length <= 5);

  const c = applyOf('m5-au-apply-compare');
  assert.equal(c.kind, 'real-world');
  assert.ok(2 * 10000 > 15000);
  assert.equal(correctOf(c)[0].text.vi, 'Vườn nhà Mai');
  const plots = [...c.figure.svg.matchAll(/<rect x="(\d+)" y="46" width="(\d+)" height="(\d+)"/g)];
  assert.equal(plots.length, 2);
  assert.equal(plots[0][2], plots[1][2]); assert.equal(plots[0][3], plots[1][3]);   // same size: the picture does not answer
  assert.ok(!/20 000/.test(c.figure.svg));

  for (const svg of [c.figure.svg]) {
    const vi = [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].map((m) => +m[1]);
    assert.ok(vi.length && vi.every((n) => n >= 22), 'Vietnamese text in pictures is at least 22');
  }
});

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

test('VALUES offered by the converter include 0,4 and the numbers of the explore tasks', () => {
  assert.deepEqual([...m.VALUES], [1, 4, 0.4, 2.5, 25, 400, 2500, 80000]);
  // the converter must not hand out the answers of the questions: 0,5 ha, 2 or 3 km², 60 000 m²
  for (const v of [0.5, 2, 3, 7, 300, 60000]) assert.ok(![...m.VALUES].includes(v), v);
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

test('c-three-m2: the figure shows 7 x 100 = 700 cells of 1 dm², and 700 dm² is the only right answer', () => {
  const q = checkOf('c-three-m2');
  assert.equal(count(q.figure.svg, cls('cell-dm2')), 700);
  assert.equal(7 * 100, 700);
  assert.equal(m.convert(7, 'm2', 'dm2'), 700);
  assert.equal(correctOf(q).length, 1);
  assert.equal(correctOf(q)[0].text.vi, m.formatVi(700) + ' dm²');
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['700 dm²', '70 dm²', '7 000 dm²']);
  assert.deepEqual([...q.options.map((o) => o.text.en)], ['700 dm²', '70 dm²', '7 000 dm²']);
  // the wrong ones are the length rule (x 10) and one rung too many (x 1 000)
  assert.equal(7 * 10, 70);
  assert.equal(7 * 1000, 7000);
  assert.match(q.prompt.vi, /7 m²/);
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
  assert.match(svg, /7 140 m²/);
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

test('the field 300 m x 200 m is drawn to scale, whole (not split into hectares), and beside it one 1 ha square at the same scale', () => {
  const box = (svg, name) => { const r = new RegExp('class="' + name + '" x="([\\d.]+)" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"').exec(svg); assert.ok(r, name); return r.slice(1).map(Number); };
  const intro = steps.apply.figure.svg, q = applyOf('a-field').figure.svg;
  for (const svg of [intro, q]) {
    const f = box(svg, 'field');
    assert.equal(f[2] / f[3], 300 / 200, 'the outline has the ratio of 300 m to 200 m');
    assert.match(svg, />300 m</);
    assert.match(svg, />200 m</);
    assert.equal(count(svg, cls('cell-ha')), 0, 'no ready-made squares to count');
    assert.doesNotMatch(svg, /6 ha|60 000|stroke-dasharray/);
  }
  assert.equal(count(intro, cls('ha-square')), 0);
  const f = box(q, 'field'), ha = box(q, 'ha-square');
  assert.equal(ha[2], ha[3], '1 ha is a square');
  const k = f[2] / 300;                                      // pixels per metre
  assert.ok(Math.abs(ha[2] - 100 * k) < 1e-9, 'the 1 ha square has 100 m sides at the scale of the field');
  assert.ok(Math.abs(f[2] * f[3] / (ha[2] * ha[3]) - 6) < 1e-9, 'the field is 6 times the 1 ha square');
  assert.equal(300 / 100 * (200 / 100), 6);
  assert.ok(ha[0] >= f[0] + f[2] + 4, 'the square lies beside the field, not on it');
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

test('p-error: 3 m² = 300 dm², not 30 dm²; the picture that shows it is 10 rows of 10', () => {
  const q = practiceOf('p-error');
  assert.match(q.prompt.vi, /3 m² = 30 dm²/);
  assert.equal(m.convert(3, 'm2', 'dm2'), 300);
  assert.notEqual(m.convert(3, 'm2', 'dm2'), 30);
  assert.match(correctOf(q)[0].text.vi, /10 hàng, mỗi hàng 10 ô/);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.match(correctOf(q)[0].feedback.vi, /100 ô 1 dm² cho mỗi 1 m², nên 3 m² = 300 dm²/);
  assert.equal(10 * 10, m.convert(1, 'm2', 'dm2'));
  assert.match(q.options[1].text.vi, /3 m chia thành 30 phần 1 dm/, 'a wrong option: lengths, 3 m = 30 dm');
  assert.equal(3 * 10, 30);
  assert.match(q.options[2].text.vi, /1 hàng có 10 phần/);
  assert.match(q.options[2].feedback.vi, /dài 1 m, rộng 1 dm/);
  assert.equal(m.rect(1, 0.1) / m.toM2(1, 'dm2'), 10, 'such a strip is 10 dm², not 1 dm²');
});

test('p-whatif: a side 3 times longer (10 m to 30 m) gives an area 9 times bigger', () => {
  const q = practiceOf('p-whatif');
  assert.match(q.prompt.vi, /cạnh 10 m.*thành 30 m/);
  assert.equal(m.square(30) / m.square(10), 9);
  assert.equal(correctOf(q)[0].text.vi, 'Gấp 9 lần');
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['Gấp 9 lần', 'Gấp 3 lần', 'Gấp 6 lần']);
  assert.equal(3 * 3, 9);
  assert.equal(3 + 3, 6, 'adding the two threes by mistake');
  assert.match(correctOf(q)[0].feedback.vi, /100 m² lên 900 m²/);
  assert.equal(m.square(10), 100);
  assert.equal(m.square(30), 900);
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
  assert.equal(correctOf(q)[0].text.vi, '80 m là chu vi, diện tích ' + m.formatVi(m.square(20)) + ' m²');
  assert.match(q.options[2].text.vi, /40 m², vì 20 × 2/);
  assert.notEqual(20 * 2, m.square(20), '40 is not the area');
  assert.match(q.options[1].text.vi, /20 × 4 = 80/);
});

test('a-field: 300 m x 200 m = 60 000 m² = 6 ha ', () => {
  const q = applyOf('a-field');
  assert.match(q.prompt.vi, /300 m × 200 m/);
  assert.equal(m.rect(300, 200), 60000);
  assert.equal(m.convert(60000, 'm2', 'ha'), 6);
  assert.match(correctOf(q)[0].feedback.vi, /3 cột, 2 hàng/);
  assert.equal(3 * 2, m.convert(m.rect(300, 200), 'm2', 'ha'));
  for (const o of q.options.filter((x) => !x.correct)) assert.doesNotMatch(o.feedback.vi + o.feedback.en, /(?<!\d)6 ha/);
  assert.equal(correctOf(q)[0].text.vi, '6 ha');
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['6 ha', '60 ha', '600 ha']);
  assert.equal(60000 / 1000, 60, 'dividing by 1 000 by mistake');
  assert.equal(60000 / 100, 600, 'thinking 1 ha = 100 m²');
  assert.match(steps.apply.intro.vi, /dài 300 m, rộng 200 m/);
});

test('a-fence: the fence is the perimeter (300 + 200) x 2 = 1 000 m, not the area', () => {
  const q = applyOf('a-fence');
  assert.match(q.prompt.vi, /300 m × 200 m/, 'the same field as in the picture');
  assert.equal((300 + 200) * 2, 1000);
  assert.equal(correctOf(q)[0].text.vi, '1 000 m');
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.equal(q.options[1].text.vi, m.formatVi(m.rect(300, 200)) + ' m', 'the area in m, a wrong unit');
  assert.equal(q.options[2].text.vi, '6 ha');
  assert.match(correctOf(q)[0].feedback.vi, /\(300 \+ 200\) × 2 = 1 000 m/);
});

test('a-pitch: 110 x 75 = 8 250 m², less than 1 ha = 10 000 m²', () => {
  const q = applyOf('a-pitch');
  assert.equal(110 * 75, 8250);
  assert.ok(8250 < m.convert(1, 'ha', 'm2'));
  assert.equal(correctOf(q)[0].text.vi, 'Nhỏ hơn 1 ha');
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['Nhỏ hơn 1 ha', 'Lớn hơn 1 ha', 'Bằng đúng 1 ha']);
  assert.match(correctOf(q)[0].feedback.vi, /8 250 m².*nhỏ hơn 1 ha/);
  for (const o of q.options.filter((x) => !x.correct)) assert.doesNotMatch(o.feedback.vi + o.feedback.en, /8 250/, 'the product is left to the child');
  // the usual pitch, 105 m x 68 m, is about 0,7 ha (kept as a check of the model)
  assert.equal(105 * 68, 7140);
  assert.ok(7140 < m.convert(1, 'ha', 'm2'));
  assert.equal(Math.round(m.pitchHa() * 10) / 10, 0.7);
});

test('a-district: 300 km² = 30 000 ha, so the news is right (wrong: x 10 = 3 000)', () => {
  const q = applyOf('a-district');
  assert.match(q.prompt.vi, /300 km².*30 000 ha/);
  assert.equal(m.convert(300, 'km2', 'ha'), 30000);
  assert.match(correctOf(q)[0].text.vi, /^Đúng, vì 1 km² có 100 ha/);
  assert.match(correctOf(q)[0].feedback.vi, /300 × 100 = 30 000/);
  assert.equal(m.convert(1, 'km2', 'ha'), 100);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.match(q.options[1].text.vi, /^Sai, .*3 000 ha/);
  assert.equal(300 * 10, 3000);
  assert.match(q.options[2].text.vi, /^Sai, vì 30 000 lớn hơn 300/);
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
  assert.equal(steps.summary.keyPoints[4].text.vi, 'Sân bóng đá này rộng ' + m.formatVi(m.rect(105, 68)) + ' m².');
  assert.doesNotMatch(JSON.stringify(steps), /0[,.]7 ha/, 'no rounded 0,7 ha next to 7 140 m²');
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
  assert.match(steps.explore.tasks[2].text.vi, /4 km² ra ha/);
  assert.match(steps.explore.tasks[3].text.vi, /1 ha ra m²/);
  assert.match(steps.explore.tasks[4].text.vi, /0,4 ha ra m²/);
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
  let api;
  const norm = (s) => s.replace(/ /g, ' ');
  api = {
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
    /** Answers the open guess of the zoom pane (metres or number of squares). */
    zoomGuess: (v) => api.press('zoom-guess', v),
    /** Goes to a level, answering the two guesses rightly on the way. */
    goTo: (level) => {
      if (level > 0 && api.asks('zoom-guess')) api.zoomGuess(100);
      for (let i = 0; i < level; i++) click(role('zoom-in'));
      if (level > 3) { if (api.asks('zoom-guess')) api.zoomGuess(1000000); click(role('zoom-in')); }
    },
    /** Chooses number and units (any may be left out), without guessing. */
    choose: (value, from, to) => { if (value != null) api.press('value', value); if (from) api.press('from', from); if (to) api.press('to', to); },
    /** Presses the right factor for the pair on screen. */
    right: () => api.press('conv-guess', m.factor(api.pressed('from')[0], api.pressed('to')[0]).by),
    asks: (r) => !role(r).hidden && !role(r).parent.hidden && findAll(role(r), (n) => n.tag === 'button' && !n.disabled).length > 0,
    svg: (i) => serialize(findAll(host, (n) => n.tag === 'svg')[i]),
    shown: (r) => { for (let n = role(r); n; n = n.parent) if (n.hidden) return false; return true; },
    pressed: (r) => findAll(role(r), (n) => n.tag === 'button' && n.attrs['aria-pressed'] === 'true').map((n) => n.attrs['data-value']),
    trail: () => findAll(role('trail'), (n) => n.tag === 'span').map((n) => [norm(n.textContent), n.className === 'on']).filter((x) => x[0] !== ''),
    pane: () => findAll(host, (n) => n.className === 'au5-pane').map((n) => !n.hidden)
  };
  return api;
}
/** Only the spans that are direct children of the trail (the language wrappers of bi() are not in it). */
const trailOf = (w) => w.role('trail').children.map((n) => [n.textContent.replace(/ /g, ' '), n.className === 'on']);

test('widget: starts in the zoom view at 1 km² with the orange square, 100 small squares and a question, not the answer', () => {
  const w = mount();
  assert.deepEqual(w.pane(), [true, false], 'zoom pane shown, converter hidden');
  assert.deepEqual(w.pressed('view'), ['zoom']);
  assert.deepEqual(trailOf(w), [['1 km²', true], ['…', false], ['…', false], ['…', false], ['…', false]]);
  assert.equal(w.all('cell').length, 100);
  assert.match(w.text('zoom-out'), /Cạnh 1 km: 1 km²/);
  assert.match(w.text('zoom-out'), /10 × 10 = 100 ô/);
  assert.match(w.text('zoom-out'), /Side 1 km: 1 km²/);
  assert.doesNotMatch(w.text('zoom-out') + w.text('zoom-msg') + w.svg(0), /1 ha|100 m|100 ha/, 'nothing gives the side of the orange square away');
  assert.match(w.svg(0), />\? m</);
  assert.match(w.text('zoom-guess-label'), /Ô màu cam có cạnh bao nhiêu mét\?/);
  assert.deepEqual(w.done, []);
  assert.equal(w.role('zoom-out-btn').disabled, true, 'cannot zoom out of the biggest square');
  assert.equal(w.role('zoom-in').disabled, true, 'guess first');
  click(w.all('cell')[0]);
  assert.match(w.text('zoom-out'), /Cạnh 1 km: 1 km²/, 'tapping a square does not go round the question');
  assert.equal(w.role('pitch').hidden, true, 'the pitch button only shows at 1 ha');
  w.zoomGuess(100);
  assert.deepEqual(w.done, [], 'the task also asks to zoom in');
  assert.match(w.text('zoom-out'), /10 × 10 = 100 ô, mỗi ô 1 ha/);
  assert.match(w.text('zoom-msg'), /1 km² = 100 ha/);
  assert.match(w.svg(0), />100 m</);
  assert.equal(w.shown('zoom-guess'), false);
  assert.equal(w.role('zoom-in').disabled, false);
  w.click('zoom-in');
  assert.deepEqual(w.done, ['zoom-ha']);
});

test('widget: zooming in goes 1 km² -> 1 ha -> 100 m² -> 1 m² -> 1 dm², and the numbers follow the geometry', () => {
  const w = mount();
  const sides = ['1 km', '100 m', '10 m', '1 m', '1 dm'], areas = ['1 km²', '1 ha', '100 m²', '1 m²', '1 dm²'], cells = ['1 ha', '100 m²', '1 m²', '1 dm²', '1 cm²'];
  const cover = ['', '100', '10 000', '1 000 000', '100 000 000'];
  w.zoomGuess(100);
  for (let level = 0; level < 5; level++) {
    if (level === 3) { assert.ok(!w.text('zoom-out').includes('Phủ kín'), 'the count is asked first'); assert.equal(w.role('zoom-in').disabled, true); w.zoomGuess(1000000); }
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
  w.zoomGuess(100);
  w.click('zoom-in');
  assert.match(w.text('zoom-msg'), /Đây là 1 ha, tức hình vuông cạnh 100 m/);
  assert.match(w.text('zoom-msg'), /10 × 10 = 100 m²\. 100 ô × 100 m² = 10 000 m², nên 1 ha = 10 000 m²/);
  w.click('zoom-in');
  assert.match(w.text('zoom-msg'), /Hình vuông cạnh 10 m có 100 ô 1 m², tức là 100 m²/);
  w.click('zoom-in');
  assert.doesNotMatch(w.host.textContent.replace(/\u00a0/g, ' ').replace(w.text('zoom-guess'), ''), /1 000 000/, 'before the guess the number is only on the button');
  w.zoomGuess(1000000);
  assert.match(w.text('zoom-msg'), /1 m² = 100 dm²/);
  assert.match(w.text('zoom-msg'), /1 km² = 1 000 000 m²/);
  w.click('zoom-in');
  assert.match(w.text('zoom-msg'), /1 dm² = 100 cm²/);
});

test('widget: zooming to the hectare completes "zoom-ha", to 1 m² completes "zoom-m2"; tapping a small square zooms too', () => {
  const w = mount();
  assert.deepEqual(w.done, []);
  w.zoomGuess(100);
  click(w.all('cell')[7]);                          // tap a small square
  assert.deepEqual(w.done, ['zoom-ha']);
  assert.match(w.text('zoom-out'), /Cạnh 100 m: 1 ha/);
  w.click('zoom-in');
  assert.deepEqual(w.done, ['zoom-ha', 'zoom-ha'], 'level 2 still reports the task that is already done');
  assert.ok(!w.done.includes('zoom-m2'));
  w.click('zoom-in');
  assert.ok(!w.done.includes('zoom-m2'), 'reaching 1 m² is not enough: the task asks how many');
  w.zoomGuess(1000000);
  assert.ok(w.done.includes('zoom-m2'));
  assert.equal(w.done.includes('convert-km'), false);
  assert.deepEqual([...new Set(w.done)], ['zoom-ha', 'zoom-m2']);
});

test('widget: the football pitch button puts a 105 m x 68 m pitch on the hectare and says 7 140 m²', () => {
  const w = mount();
  w.goTo(1);
  assert.equal(w.role('pitch').hidden, false);
  assert.equal(w.all('pitch-shape').length, 0);
  w.click('pitch');
  assert.equal(w.all('pitch-shape').length, 1);
  assert.match(w.text('zoom-msg'), /105 m × 68 m = 7 140 m²\./);
  assert.match(w.text('zoom-msg'), /pitch is 7 140 m²\./);
  assert.doesNotMatch(w.text('zoom-msg'), /0[,.]7 ha|nhỏ hơn 1 ha|smaller than 1 ha/, 'comparing with 1 ha is left to the child');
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

test('widget: the converter pane starts at 25 m² -> dm² and shows 25 m² = 2 500 dm² after the guess', () => {
  const w = mount();
  w.press('view', 'convert');
  assert.deepEqual(w.pane(), [false, true]);
  assert.deepEqual(w.pressed('view'), ['convert']);
  assert.deepEqual(w.pressed('value'), ['25']);
  assert.deepEqual(w.pressed('from'), ['m2']);
  assert.deepEqual(w.pressed('to'), ['dm2']);
  assert.equal(w.vi('result'), '25 m² = ? dm²');
  assert.doesNotMatch(w.text('conv-out') + w.text('conv-msg') + w.svg(1).replace(/<svg[^>]*>/, (t) => /aria-label="([^"]*)"/.exec(t)[1]).replace(/<[^>]+>/g, ' '), /100/, 'no factor and no result before the guess');
  assert.match(w.text('conv-guess-label'), /Phải nhân với mấy\?/);
  assert.deepEqual(findAll(w.role('conv-guess'), (n) => n.tag === 'button').map((n) => n.attrs['data-value']), ['10', '100', '10000']);
  w.press('conv-guess', 100);
  assert.equal(w.vi('result'), '25 m² = 2 500 dm²');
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
        if (a === b) assert.equal(w.shown('conv-guess'), false);
        else {
          assert.match(w.vi('result'), / = \? /, `${v} ${a}->${b} is asked first`);
          assert.match(w.text('conv-guess-label'), EXP[a] > EXP[b] ? /Phải nhân với mấy/ : /Phải chia cho mấy/);
          assert.equal(m.factorOptions(a, b).filter((x) => x === Math.pow(10, Math.abs(EXP[a] - EXP[b]))).length, 1);
          w.right();
        }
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
  w.press('value', 0.4); w.press('from', 'ha'); w.press('to', 'm2'); w.right();
  const text = w.vi('result');
  assert.equal(text, '0,4 ha = 4 000 m²');
  assert.match(findAll(w.role('result'), (n) => n.className === 'en')[0].textContent.replace(/ /g, ' '), /^0\.4 ha = 4 000 m²$/);
  w.press('value', 2500); w.press('from', 'm2'); w.press('to', 'ha'); w.right();
  assert.equal(w.vi('result'), '2 500 m² = 0,25 ha');
  assert.match(findAll(w.role('result'), (n) => n.className === 'en')[0].textContent.replace(/ /g, ' '), /^2 500 m² = 0\.25 ha$/);
  assert.match(w.text('conv-out'), /: 100 : 100 = : 10 000/);
  assert.match(w.text('conv-out'), /÷ 100 ÷ 100 = ÷ 10 000/);
});

test('widget: "convert-km" (4 km² to ha), "convert-ha" (1 ha to m²) and "convert-half" (0,4 ha to m²) are completed by the right choices only', () => {
  const w = mount();
  w.press('view', 'convert');
  assert.deepEqual(w.done, [], 'the starting choice m² -> dm² completes nothing');
  w.press('value', 4);
  w.press('from', 'km2');                           // km² -> dm²
  assert.deepEqual(w.done, []);
  w.press('to', 'ha');                              // 4 km² -> ha
  assert.deepEqual(w.done, [], 'choosing is not enough');
  w.right();
  assert.deepEqual(w.done, ['convert-km']);
  assert.equal(w.vi('result'), '4 km² = 400 ha');
  w.press('value', 1);
  w.press('from', 'ha');                            // ha -> ha
  w.press('to', 'm2');                              // 1 ha -> m²
  assert.deepEqual(w.done, ['convert-km']);
  w.right();
  assert.deepEqual(w.done, ['convert-km', 'convert-ha']);
  assert.equal(w.vi('result'), '1 ha = 10 000 m²');
  w.press('value', 0.4);
  assert.deepEqual(w.done, ['convert-km', 'convert-ha']);
  w.right();
  assert.deepEqual([...new Set(w.done)], ['convert-km', 'convert-ha', 'convert-half']);
  assert.equal(w.vi('result'), '0,4 ha = 4 000 m²');
  assert.deepEqual([...new Set(w.done)].sort(), ['convert-half', 'convert-ha', 'convert-km'].sort());
});

test('widget: other choices do not complete the convert tasks (0,4 km² to ha, 0,4 m² to ha, ha to dm²)', () => {
  const w = mount();
  w.press('view', 'convert');
  w.press('value', 0.4);
  w.press('from', 'ha'); w.press('to', 'dm2'); w.right();
  w.press('from', 'm2'); w.press('to', 'ha'); w.right();
  w.press('from', 'cm2'); w.press('to', 'm2'); w.right();
  w.press('from', 'dm2'); w.press('to', 'ha'); w.right();
  assert.deepEqual(w.done, []);
  w.press('from', 'ha'); w.press('to', 'm2'); w.right();       // 0,4 ha -> m²
  assert.deepEqual([...new Set(w.done)].sort(), ['convert-half']);
});

test('widget: each task can be done by doing what its text says, in the order of the lesson', () => {
  const w = mount(), done = () => [...new Set(w.done)];
  w.zoomGuess(100); w.click('zoom-in');
  assert.deepEqual(done(), ['zoom-ha']);
  w.click('zoom-in'); w.click('zoom-in'); w.zoomGuess(1000000);   // 1 m²
  assert.deepEqual(done(), ['zoom-ha', 'zoom-m2']);
  w.press('view', 'convert');
  w.choose(4, 'km2', 'ha'); w.right();
  assert.deepEqual(done(), ['zoom-ha', 'zoom-m2', 'convert-km']);
  w.choose(1, 'ha', 'm2'); w.right();
  assert.deepEqual(done(), ['zoom-ha', 'zoom-m2', 'convert-km', 'convert-ha']);
  w.choose(0.4); w.right();
  assert.deepEqual(done().sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
});

const ORDERS = [[0], [1], [2], [0, 1], [1, 0], [0, 2], [2, 0], [1, 2], [2, 1], [0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];

test('widget: a wrong first guess of the side shows the result, asks for other squares, and needs two right in a row', () => {
  const w = mount();
  w.zoomGuess(10);
  assert.match(w.text('zoom-msg'), /Con chọn 10 m\. Cạnh 1 km = 1 000 m chia thành 10 đoạn, nên mỗi đoạn dài 100 m\. Con thử hình khác nhé\./);
  assert.match(w.text('zoom-msg'), /You chose 10 m\./);
  assert.match(w.svg(0), />100 m</);
  assert.equal(w.role('zoom-in').disabled, true);
  w.zoomGuess(100);                                  // the same square cannot be guessed again
  assert.deepEqual(w.pressed('zoom-guess'), ['10']);
  w.press('view', 'convert'); w.press('view', 'zoom');
  assert.deepEqual(w.pressed('zoom-guess'), ['10'], 'nor by leaving and coming back');
  w.click('zoom-next');
  assert.match(w.text('zoom-out'), /Cạnh 100 m: 1 ha/);
  assert.match(w.svg(0), />\? m</);
  w.zoomGuess(10);
  assert.match(w.text('zoom-msg'), /Con làm đúng thêm một hình nữa nhé/);
  assert.equal(w.role('zoom-in').disabled, true, 'one is not enough');
  w.click('zoom-next');
  assert.match(w.text('zoom-out'), /Cạnh 10 km: 100 km²/);
  w.zoomGuess(1000);
  assert.match(w.text('zoom-msg'), /quay lại 1 km²/);
  assert.equal(w.role('zoom-in').disabled, true, 'the 10 km square is not the one to zoom into');
  click(w.all('cell')[3]);
  assert.deepEqual(w.done, []);
  w.click('zoom-next');
  assert.match(w.text('zoom-out'), /Cạnh 1 km: 1 km²/);
  assert.match(w.text('zoom-msg'), /1 km² = 100 ha/);
  w.click('zoom-in');
  assert.deepEqual(w.done, ['zoom-ha']);
});

test('widget: a wrong first guess of the covering works the same way (1 km², 1 ha, a path of 1 km by 1 m)', () => {
  const w = mount();
  w.goTo(3);
  assert.match(w.text('zoom-guess-label'), /ô 1 m² để phủ kín 1 km²\?/);
  w.zoomGuess(1000);
  assert.match(w.text('zoom-msg'), /Con chọn 1 000 ô\. 1 km = 1 000 m, nên có 1 000 hàng, mỗi hàng 1 000 ô, tức 1 000 000 ô\. Con thử câu khác nhé\./);
  assert.ok(!w.done.includes('zoom-m2'));
  w.click('zoom-next');
  assert.match(w.text('zoom-guess-label'), /phủ kín 1 ha\?/);
  assert.doesNotMatch(w.text('zoom-out') + w.text('zoom-msg'), /10 000|1 000 000/);
  w.zoomGuess(10000);
  assert.ok(!w.done.includes('zoom-m2'));
  w.click('zoom-out-btn'); w.click('zoom-in');       // walking away and back changes nothing
  assert.deepEqual(w.pressed('zoom-guess'), ['10000']);
  w.click('zoom-next');
  assert.match(w.text('zoom-guess-label'), /Con đường dài 1 km, rộng 1 m/);
  w.zoomGuess(1000);
  assert.ok(w.done.includes('zoom-m2'));
  assert.equal(w.role('zoom-in').disabled, true);
  w.click('zoom-next');
  assert.match(w.text('zoom-msg'), /1 km² = 1 000 000 m²/);
  assert.match(w.text('zoom-out'), /Phủ kín 1 km² cần 1 000 000 hình/);
  w.click('zoom-in');
  assert.match(w.text('zoom-out'), /Cạnh 1 dm: 1 dm²/);
});

test('widget: the answers and reasons of the guess cases are right (worked out from the sizes in metres)', () => {
  const metres = { '1 km': 1000, '100 m': 100, '10 km': 10000 };
  for (const c of m.SIDES.cases) {
    assert.equal(c.answer, metres[c.side] / 10, c.side);
    assert.equal(c.cellSide, m.formatVi(c.answer) + ' m');
    assert.ok(c.why.vi.includes('mỗi đoạn dài ' + m.formatVi(c.answer) + ' m'));
  }
  assert.deepEqual([...m.SIDES.cases.map((c) => c.area)], ['1 km²', '1 ha', '100 km²']);
  assert.deepEqual([...m.COVER.cases.map((c) => c.answer)], [m.rect(1000, 1000), m.rect(100, 100), m.rect(1000, 1)]);
  for (const d of [m.SIDES, m.COVER]) {
    assert.deepEqual([...d.cases.map((c) => c.answer)].sort((a, b) => a - b), [...d.options], 'every option is right once in three cases');
    assert.equal(d.cases[0].answer === d.options[0], false);
  }
});

test('widget: pressing without thinking never passes a zoom question after a first miss (one button, two or three in turn, every order)', () => {
  for (const [level, data, task] of [[0, m.SIDES, 'zoom-ha'], [3, m.COVER, 'zoom-m2']]) {
    let first = 0;
    for (const o of ORDERS) {
      const w = mount();
      w.goTo(level);
      const before = new Set(w.done);
      let passed = false;
      for (let i = 0; i < 30 && !passed; i++) {
        w.zoomGuess(data.options[o[i % o.length]]);
        if (!w.role('zoom-in').disabled || w.text('zoom-next').startsWith('Quay lại')) passed = true;
        else w.click('zoom-next');
      }
      if (data.options[o[0]] === data.cases[0].answer) { first++; assert.ok(passed); }
      else if (o.length !== 2) { assert.equal(passed, false, task + ' ' + o); assert.deepEqual(new Set(w.done), before); }
    }
    assert.equal(first, 5);
  }
});

test('widget: a wrong factor shows the result and why; the same two units need two other numbers right in a row', () => {
  const w = mount();
  w.press('view', 'convert');
  w.choose(4, 'km2', 'ha');
  w.press('conv-guess', 10);
  assert.deepEqual(w.done, []);
  assert.equal(w.vi('result'), '4 km² = 400 ha');
  assert.match(w.text('conv-msg'), /Con chọn × 10\. Từ km² xuống ha là 1 bậc: 10 hàng, mỗi hàng 10 ô, nên × 100\. Con giữ hai đơn vị này và thử số khác nhé\./);
  w.right();                                          // too late for this number
  assert.deepEqual(w.pressed('conv-guess'), ['10']);
  w.choose(25); w.choose(4);
  assert.deepEqual(w.pressed('conv-guess'), ['10'], 'coming back to 4 does not ask again');
  w.right();
  assert.deepEqual(w.done, []);
  w.choose(25); w.right();
  assert.deepEqual(w.done, []);
  assert.match(w.text('conv-msg'), /Con đoán đúng thêm một số nữa nhé/);
  w.choose(1, 'ha', 'm2'); w.right();                 // another pair of units is another question
  assert.deepEqual([...new Set(w.done)], ['convert-ha']);
  w.choose(400, 'km2', 'ha'); w.right();
  assert.deepEqual([...new Set(w.done)], ['convert-ha', 'convert-km'], 'two in a row: the missed number is settled');
  w.choose(4);
  assert.equal(w.vi('result'), '4 km² = 400 ha');
  assert.doesNotMatch(w.text('conv-msg'), /Con chọn/);
  // dividing
  w.choose(80000, 'm2', 'ha'); w.press('conv-guess', 100);
  assert.match(w.text('conv-msg'), /Con chọn : 100\. Từ m² lên ha là 2 bậc, mỗi bậc : 100, nên : 10 000\./);
  assert.match(w.text('conv-msg'), /You chose ÷ 100\. From m² up to ha is 2 steps, each ÷ 100, so ÷ 10 000\./);
});

test('widget: pressing without thinking never completes a convert task after a first miss; when all numbers are used up the child can still go on', () => {
  for (const [id, value, from, to] of [['convert-km', 4, 'km2', 'ha'], ['convert-ha', 1, 'ha', 'm2'], ['convert-half', 0.4, 'ha', 'm2']]) {
    const opts = m.factorOptions(from, to), by = m.factor(from, to).by;
    let first = 0;
    for (const o of ORDERS) {
      const w = mount();
      w.press('view', 'convert');
      w.choose(value, from, to);
      const start = m.VALUES.indexOf(value);
      for (let i = 0; i < 40; i++) { w.choose(m.VALUES[(start + i) % m.VALUES.length]); assert.ok(w.asks('conv-guess') || w.done.length, 'never stuck'); if (w.asks('conv-guess')) w.press('conv-guess', opts[o[i % o.length]]); }
      if (opts[o[0]] === by) { first++; assert.ok(w.done.includes(id)); }
      else assert.deepEqual(w.done, [], id + ' ' + o);
    }
    assert.equal(first, 5);
  }
});

test('widget: sweeping all numbers and all units without guessing completes nothing and shows no result', () => {
  const w = mount();
  w.press('view', 'convert');
  for (const a of UNITS) for (const b of UNITS) for (const v of m.VALUES) {
    w.choose(v, a, b);
    if (a !== b) assert.match(w.vi('result'), / = \? /);
  }
  assert.deepEqual(w.done, []);
});

test('widget: the messages after a wrong guess stay within 35 words, in every pair of units', () => {
  const check = (w, r) => { for (const n of findAll(w.role(r), (x) => x.className === 'vi' || x.className === 'en')) assert.ok(n.textContent.split(/[ \n]+/).length <= 35, n.textContent); };
  const w = mount();
  w.press('view', 'convert');
  for (const a of UNITS) for (const b of UNITS) if (a !== b) { w.choose(25, a, b); w.press('conv-guess', m.factorOptions(a, b).find((x) => x !== m.factor(a, b).by)); check(w, 'conv-msg'); }
  const z = mount();
  for (const v of [10, 100, 100]) { z.zoomGuess(v); check(z, 'zoom-msg'); z.click('zoom-next'); }
});

test('widget: switching views keeps each pane\'s state', () => {
  const w = mount();
  w.zoomGuess(100); w.click('zoom-in'); w.click('zoom-in');
  w.press('view', 'convert');
  w.press('view', 'zoom');
  assert.deepEqual(w.pane(), [true, false]);
  assert.match(w.text('zoom-out'), /Cạnh 10 m: 100 m²/);
});

/* ================= nguồn mở đợt 3 (12/12/2026; idea only from Illustrative Mathematics K–5, Grade 5, CC BY 4.0; words and pictures our own) ================= */
test('nguồn mở đợt 3: 2 ha vs 15 000 m² (after a-district); the picture does not answer', () => {
  assert.equal(lesson.version, 5);
  const a = steps.apply.questions.map((x) => x.id);
  assert.equal(a[a.indexOf('m5-au-apply-compare') - 1], 'a-district');
  assert.ok(!steps.practice.questions.some((x) => x.id === 'm5-au-whatif-field-300'), 'dropped: it gave away a-field');
  assert.ok(steps.apply.questions.filter((x) => x.type !== 'open').length <= 5);

  const c = applyOf('m5-au-apply-compare');
  assert.equal(c.kind, 'real-world');
  assert.ok(2 * 10000 > 15000);
  assert.equal(correctOf(c)[0].text.vi, 'Vườn nhà Mai, vì 2 ha = ' + m.formatVi(m.convert(2, 'ha', 'm2')) + ' m²');
  assert.equal(c.options.findIndex((o) => o.correct), 0);
  const plots = [...c.figure.svg.matchAll(/<rect x="(\d+)" y="46" width="(\d+)" height="(\d+)"/g)];
  assert.equal(plots.length, 2);
  assert.equal(plots[0][2], plots[1][2]); assert.equal(plots[0][3], plots[1][3]);   // same size: the picture does not answer
  assert.ok(!/20 000/.test(c.figure.svg));

  for (const svg of [c.figure.svg]) {
    const vi = [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].map((m) => +m[1]);
    assert.ok(vi.length && vi.every((n) => n >= 22), 'Vietnamese text in pictures is at least 22');
  }
});

/* ============================================================ pictures: rule 91 */
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * coloured <tspan>s inside one line are allowed (no x or dy), turned labels are measured by their four corners;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise). ===== */
var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function attr(tag, k) { var x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; }
function num(tag, k, d) { var v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; }
function segment(a, b) {
  var n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, function (_, i) { return [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; });
}
function pts(tag) { return attr(tag, 'points').trim().split(/\s+/).map(function (s) { return s.split(',').map(Number); }); }
/** Points along a path (M L H V Q C A Z, capital or small letters): one list for each stroke piece. Arcs are measured as circles. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQCAZmlhvqcaz]|-?[\d.]+|[\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], SIZE = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7 };
  Array.from(d.matchAll(/([MLHVQCAZ])([^MLHVQCAZ]*)/gi)).forEach(function (c) {
    var up = c[1].toUpperCase(), rel = c[1] !== up, all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (up === 'Z') { out.push(segment(at, start)); at = start; return; }
    assert.ok(all.length && all.length % SIZE[up] === 0, 'path numbers: ' + c[0]);
    for (var n = 0; n < all.length; n += SIZE[up]) {
      var v = all.slice(n, n + SIZE[up]), a = at, q = [], k = up === 'M' && n ? 'L' : up;
      if (k === 'H') v = [v[0] + (rel ? a[0] : 0), a[1]];
      else if (k === 'V') v = [a[0], v[0] + (rel ? a[1] : 0)];
      else if (k === 'A') { if (rel) { v[5] += a[0]; v[6] += a[1]; } }
      else if (rel) v = v.map(function (z, i) { return z + a[i % 2]; });
      if (k === 'M') { at = start = v; continue; }
      if (k === 'L' || k === 'H' || k === 'V') { out.push(segment(a, v)); at = v; continue; }
      if (k === 'A') { out.push(arcPoints(a, v)); at = [v[5], v[6]]; continue; }
      for (var i = 0; i <= 100; i++) {
        var u = i / 100, w = 1 - u;
        q.push([0, 1].map(function (z) { return k === 'Q' ? w * w * a[z] + 2 * u * w * v[z] + u * u * v[2 + z] : w * w * w * a[z] + 3 * u * w * w * v[z] + 3 * u * u * w * v[2 + z] + u * u * u * v[4 + z]; }));
      }
      out.push(q); at = v.slice(-2);
    }
  });
  return out;
}
function arcPoints(a, v) {
  var r = v[0], b = [v[5], v[6]], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
  assert.equal(v[0], v[1], 'only round arcs are measured');
  r = Math.max(r, d / 2);
  var h = Math.sqrt(r * r - d * d / 4) * (v[3] === v[4] ? -1 : 1), c = [(a[0] + b[0]) / 2 - h * dy / d, (a[1] + b[1]) / 2 + h * dx / d];
  var s = Math.atan2(a[1] - c[1], a[0] - c[0]), e = Math.atan2(b[1] - c[1], b[0] - c[0]);
  if (v[4] && e < s) e += 2 * Math.PI; if (!v[4] && e > s) e -= 2 * Math.PI;
  return Array.from({ length: 101 }, function (_, i) { var t = s + (e - s) * i / 100; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; });
}
function outline(kind, tag) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    var x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    var c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap(function (a, i) { return segment(a, c[(i + 1) % 4]); });
  }
  if (kind === 'path') return pathPoints(attr(tag, 'd')).flat();
  if (kind === 'circle' || kind === 'ellipse') {
    var rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, function (_, i) { return [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]; });
  }
  var p = pts(tag);
  return p.flatMap(function (a, i) { return i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]; });
}
function checkRule91Svg(svg, where) {
  var vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  var W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;/, where + ': broken or unmeasured markup');
  assert.doesNotMatch(svg, /<tspan[^>]*\s(?:x|y|dx|dy|font-size)=/, where + ': moved or resized tspan is not measured');
  svg = svg.replace(/<\/?tspan[^>]*>/g, '');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  /** m = [a, b, c, d, e, f] as in SVG matrix(); k = size factor */
  function shift(top, tag) {
    var m = top.m;
    function mul(p, q) { return [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], p[0] * q[4] + p[2] * q[5] + p[4], p[1] * q[4] + p[3] * q[5] + p[5]]; }
    Array.from((attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)).forEach(function (t) {
      var v = t[2].trim().split(/[\s,]+/).map(Number);
      assert.ok(v.every(Number.isFinite), where + ': ' + t[0]);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') { var g = v[0] * Math.PI / 180, x = v[1] || 0, y = v[2] || 0; m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [Math.cos(g), Math.sin(g), -Math.sin(g), Math.cos(g), 0, 0]), [1, 0, 0, 1, -x, -y]); }
      else assert.fail(where + ': ' + t[0] + ' is not measured');
    });
    return { m: m, k: Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) };
  }
  function place(t, q) { return [t.m[0] * q[0] + t.m[2] * q[1] + t.m[4], t.m[1] * q[0] + t.m[3] * q[1] + t.m[5]]; }
  var shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], k: 1, bi: 0 }], biId = 0, order = 0;
  Array.from(svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)).forEach(function (tok) {
    var top = stack[stack.length - 1], t;
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); return; }
    if (tok[1] !== undefined) {
      t = shift(top, tok[1]);
      t.bi = (attr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi;
      stack.push(t); return;
    }
    if (tok[2]) {
      t = shift(top, tok[3]);
      var p = outline(tok[2], tok[3]).map(function (q) { return place(t, q); });
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; }), fill = attr(tok[3], 'fill');
      shapes.push({ order: order, kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.k * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    assert.ok(t.m[0] * t.m[3] - t.m[1] * t.m[2] > 0, where + ': mirrored label');
    var u = size / t.k, x = num(tok[4], 'x', 0), y0 = num(tok[4], 'y', 0), wu = w / t.k, anchor = attr(tok[4], 'text-anchor') || 'start';
    var l = anchor === 'middle' ? x - wu / 2 : anchor === 'end' ? x - wu : x, y = place(t, [x, y0])[1];
    var box = [[l, y0 - 0.76 * u], [l + wu, y0 - 0.76 * u], [l + wu, y0 + 0.2 * u], [l, y0 + 0.2 * u]].map(function (q) { return place(t, q); });
    var bx = box.map(function (q) { return q[0]; }), by = box.map(function (q) { return q[1]; });
    texts.push({ txt: txt, y: y, fs: size, l: Math.min.apply(null, bx), r: Math.max.apply(null, bx), t: Math.min.apply(null, by), b: Math.max.apply(null, by), vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  });
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (var id = 1; id <= biId; id++) {
    var mine = texts.filter(function (t) { return t.bi === id; }), v = mine.find(function (t) { return t.vi; }), e = mine.find(function (t) { return t.en; });
    if (mine.length === 1 && !v && !e) continue;   // the same text in both languages: one line without a class, always visible
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 0.98 * v.fs, where + ': VI-EN gap "' + e.txt + '"');
  }
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else { var same = t.txt.replace(/\b(km|ha|dm|cm|Lan|Mai|Nam)(?![a-z])/g, ''); assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { return s.order > back && s.p.some(function (q) { return q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
  });
  var modes = { vi: function (t) { return !t.en; }, en: function (t) { return !t.vi; }, both: function () { return true; } };
  Object.keys(modes).forEach(function (m) {
    var on = texts.filter(modes[m]);
    on.forEach(function (a, i) {
      on.slice(i + 1).forEach(function (b) {
        assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
      });
    });
  });
  return texts;
}
function rule91Negatives() {
  function svg(inner, w) { return '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>'; }
  function text(x, y, s, extra, size) { return '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 21) + '">' + s + '</text>'; }
  function pair(enSize, enY, viSize, vi, en) {
    return '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 21) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base side') + '</text></g>';
  }
  function bad(s, re) { assert.throws(function () { checkRule91Svg(s, 'neg'); }, re); }
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(385, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(15, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(200, 14, 'ABCD')), /vertical overflow/);
  bad(svg(text(200, 117, 'ABCD')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, 'ABCD', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'AB') + '</g>'), /font-size/);
  bad(svg(text(200, 56, 'AB', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  bad(svg(text(200, 56, 'AB') + text(210, 62, 'CD')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, 'AB')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="21">Đường cao</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Height</text></g>'), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'AB') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<polyline points="180,20 200,50 180,90"/>' + text(200, 56, 'AB')), /over a drawn polyline/);
  bad(svg('<path d="M180,50 H230 V90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg('<path d="m180 50 h50 v40"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M180,50 a20,20 0 0 1 40,0" fill="none"/>' + text(200, 46, 'AB')), /over a drawn path/);
  bad(svg('<g transform="translate(220 50) scale(-1 1) rotate(90)"><line x1="0" y1="-20" x2="0" y2="60"/></g>' + text(200, 56, 'AB')), /over a drawn line/);
  bad(svg('<g transform="translate(200 50) scale(-1 1)">' + text(0, 0, 'AB') + '</g>'), /mirrored/);
  bad(svg(text(200, 56, '1,2 N')), /no vi\/en class/);
  bad(svg(pair(18, 65, 21, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 21, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 21, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
  checkRule91Svg(svg('<g transform="rotate(-90 60 60)">' + text(60, 67, '1 km') + '</g>'), 'turned');
  bad(svg('<g transform="rotate(-90 8 60)">' + text(8, 67, '1 km') + '</g>'), /canvas overflow/);
  bad(svg('<g transform="rotate(-90 60 20)">' + text(60, 27, '1 km') + '</g>'), /vertical overflow/);
  bad(svg('<g transform="rotate(-90 60 60)">' + text(60, 67, '1 km') + '</g><path d="M40,50 H90"/>'), /over a drawn path/);
  checkRule91Svg(svg('<text x="200" y="56" text-anchor="middle" font-size="21">2<tspan fill="red">0</tspan></text>'), 'tspan');
  bad(svg('<text x="200" y="56" font-size="21">2<tspan dy="9">0</tspan></text>'), /tspan is not measured/);
}
function allSvgs(root) {
  var figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach(function (k) {
      if (typeof v[k] === 'string' && v[k].indexOf('<svg') === 0) figs.push([trail + '.' + k, v[k]]);
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root, 'steps');
  return figs;
}

/* ================= The widget with the app's own KL.ui (js/components.js listens to addEventListener(k.slice(2))) on a small DOM ===== */
/** The svg of a mounted widget as text (fake DOM -> markup), so the same checker measures it. */
function serialize(n) {
  if (n.tag === '#text') return n.value;
  return '<' + n.tag + Object.keys(n.attrs).map(function (k) { return ' ' + k + '="' + n.attrs[k] + '"'; }).join('') +
    (n.children.length || n._html || n.tag === 'text' || n.tag === 'g' || n.tag === 'svg' ? '>' + n._html + n.children.map(serialize).join('') + '</' + n.tag + '>' : '/>');
}

test('rule 91: the checker finds every kind of defect', rule91Negatives);

test('rule 91: all figures of the lesson', () => {
  const figs = allSvgs(steps);
  assert.equal(figs.length, 25);
  for (const [where, svg] of figs) checkRule91Svg(svg, where);
});

test('rule 91: the widget in its main states (every level, every guess case, the pitch, every pair of units before and after)', () => {
  const w = mount();
  checkRule91Svg(w.svg(0), 'side question');
  for (const v of [10, 100, 100]) { w.zoomGuess(v); checkRule91Svg(w.svg(0), 'after ' + v); w.click('zoom-next'); checkRule91Svg(w.svg(0), 'next'); }
  const z = mount();
  z.goTo(1);
  checkRule91Svg(z.svg(0), '1 ha');
  z.click('pitch'); checkRule91Svg(z.svg(0), 'pitch'); z.click('pitch');
  z.click('zoom-in'); checkRule91Svg(z.svg(0), '10 m');
  z.click('zoom-in'); checkRule91Svg(z.svg(0), '1 m, asked'); z.zoomGuess(1000000);
  z.click('zoom-in'); checkRule91Svg(z.svg(0), '1 dm');
  z.press('view', 'convert');
  for (const a of UNITS) for (const b of UNITS) {
    z.choose(25, a, b); checkRule91Svg(z.svg(1), a + '>' + b + ' asked');
    if (a !== b) { z.right(); checkRule91Svg(z.svg(1), a + '>' + b); }
  }
});

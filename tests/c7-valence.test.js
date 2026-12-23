/* [Opus-D] Model behind the "hands" widget (lessons/c7-valence/widgets.js): valence rule, simplest formulas,
 * finding a valence from a formula, molecular mass and percentage by mass with the rounded school masses.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-valence'] });
const m = KL.widgets['c7-valence/hands'].model;
const close = (a, b, eps) => assert.ok(Math.abs(a - b) < (eps || 0.05), a + ' should be close to ' + b);

test('rounded atomic masses match the usual school table', () => {
  const table = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64 };
  assert.deepEqual(JSON.parse(JSON.stringify(m.MASS)), table);
});

test('simplest subscripts from two valences (valence rule a.x = b.y, reduced)', () => {
  const cases = [
    [1, 1, 1, 1],   // HCl
    [1, 2, 2, 1],   // H2O  (H first)
    [3, 1, 1, 3],   // NH3
    [4, 1, 1, 4],   // CH4
    [4, 2, 1, 2],   // CO2, not C2O4
    [3, 2, 2, 3],   // Al2O3
    [2, 2, 1, 1],   // FeO, MgO
    [6, 2, 1, 3],   // SO3
    [2, 1, 1, 2]    // CaCl2
  ];
  cases.forEach(([va, vb, x, y]) => {
    const r = m.indices(va, vb);
    assert.equal(r.x, x, va + '/' + vb); assert.equal(r.y, y, va + '/' + vb);
    assert.equal(va * r.x, vb * r.y, 'rule holds');
    assert.equal(m.gcd(r.x, r.y), 1, 'reduced');
  });
});

test('hands bookkeeping: free hands, balance and multiples', () => {
  let k = m.hands(1, 1, 2, 1);                 // H + O: one O hand free
  assert.equal(k.balanced, false); assert.equal(k.freeB, 1); assert.equal(k.freeA, 0);
  k = m.hands(1, 2, 2, 1);                     // H2O
  assert.equal(k.balanced, true); assert.equal(k.minimal, true); assert.equal(k.a, 2);
  k = m.hands(4, 2, 2, 4);                     // C2O4 = 2 x CO2
  assert.equal(k.balanced, true); assert.equal(k.minimal, false); assert.equal(k.multiple, 2);
  k = m.hands(3, 1, 2, 1);                     // AlO: not balanced
  assert.equal(k.balanced, false); assert.equal(k.freeA, 1);
  k = m.hands(3, 2, 2, 3);
  assert.ok(k.minimal); assert.equal(k.a, 6);
});

test('every widget case can reach a balanced, minimal compound within the 1..6 atom limit', () => {
  m.CASES.forEach((c) => c.a.v.forEach((va) => {
    const r = m.indices(va, c.b.v[0]);
    assert.ok(r.x <= m.MAX && r.y <= m.MAX, c.id);
    assert.ok(m.hands(va, r.x, c.b.v[0], r.y).minimal, c.id);
  }));
});

test('formula strings use subscripts and omit 1', () => {
  assert.equal(m.formula('H', 2, 'O', 1), 'H₂O');
  assert.equal(m.formula('Al', 2, 'O', 3), 'Al₂O₃');
  assert.equal(m.formula('C', 1, 'O', 2), 'CO₂');
  assert.equal(m.formula('N', 1, 'H', 3), 'NH₃');
  assert.equal(m.roman(4), 'IV'); assert.equal(m.roman(3), 'III');
});

test('valence from a formula', () => {
  assert.equal(m.valenceFrom(2, 3, 2), 3);  // Fe in Fe2O3
  assert.equal(m.valenceFrom(2, 1, 1), 2);  // Fe in FeO
  assert.equal(m.valenceFrom(2, 1, 2), 1);  // Cu in Cu2O
  assert.equal(m.valenceFrom(2, 2, 1), 4);  // C in CO2
  assert.equal(m.valenceFrom(1, 3, 1), 3);  // P in PH3
  assert.equal(m.valenceFrom(1, 4, 1), 4);  // Si in SiH4
});

test('molecular mass and percentage by mass (numbers used in the lesson)', () => {
  assert.equal(m.mass([{ sym: 'C', n: 1 }, { sym: 'O', n: 2 }]), 44);
  assert.equal(m.mass([{ sym: 'Fe', n: 2 }, { sym: 'O', n: 3 }]), 160);
  const urea = [{ sym: 'C', n: 1 }, { sym: 'O', n: 1 }, { sym: 'N', n: 2 }, { sym: 'H', n: 4 }];
  assert.equal(m.mass(urea), 60);
  close(m.percent(urea, 'N'), 46.7);
  close(m.percent(urea, 'N') / 100 * 50, 23.3);                         // 50 kg bag -> about 23 kg N
  close(m.percent([{ sym: 'H', n: 2 }, { sym: 'O', n: 1 }], 'O'), 88.9);
  close(m.percent([{ sym: 'H', n: 2 }, { sym: 'O', n: 1 }], 'H'), 11.1);
  close(m.percent([{ sym: 'N', n: 1 }, { sym: 'H', n: 3 }], 'N'), 82.4);
  close(m.percent([{ sym: 'N', n: 1 }, { sym: 'H', n: 3 }], 'H'), 17.6);
  close(m.percent([{ sym: 'C', n: 1 }, { sym: 'O', n: 2 }], 'C'), 27.3);
  close(m.percent([{ sym: 'C', n: 1 }, { sym: 'O', n: 2 }], 'O'), 72.7);
  assert.equal(m.percent([{ sym: 'Fe', n: 2 }, { sym: 'O', n: 3 }], 'Fe'), 70);   // hematite -> 700 kg per tonne
  assert.equal(m.percent([{ sym: 'Mg', n: 1 }, { sym: 'O', n: 1 }], 'Mg'), 60);   // a-percent-steps-order: 24 / 40
  assert.equal(m.percent([{ sym: 'C', n: 1 }, { sym: 'H', n: 4 }], 'C'), 75);     // a-own: methane 12 / 16
  { const r = m.indices(6, 2); assert.equal(r.x, 1); assert.equal(r.y, 3); }                       // p-cross-error: S(VI) + O(II) -> SO3, not S2O6
  { const r = m.indices(2, 2); assert.equal(r.x, 1); assert.equal(r.y, 1); }                       // p-iron-ii: Fe(II) + S(II) -> FeS
  close(14 / 15 * 100, 93.3);   // distractor in p-percent: molecular mass taken as 15
  // the distractor 350 kg in the lesson = one Fe over the real molar mass
  close(56 / m.mass([{ sym: 'Fe', n: 2 }, { sym: 'O', n: 3 }]) * 1000, 350);
});

/* Nguồn mở đợt 3 nhóm F (11/12/2026): tự soạn theo ý "móc nối hoá trị". */
test('nguồn mở đợt 3: CaCl2 -> NaCl when Ca (II) is swapped for Na (I); picture shows 2 joins and 2 free hands', () => {
  const lesson = KL.lessons['c7-valence'], s = lesson.steps;
  assert.equal(lesson.version, 7);
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  const P = s.practice.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-iron-ii') + 1], 'c7-val-whatif-ca-to-na');
  assert.ok(P.length <= 8);
  assert.ok(s.practice.questions.filter((q) => q.kind === 'compute').length <= 2);
  const q = s.practice.questions.find((x) => x.id === 'c7-val-whatif-ca-to-na');
  assert.equal(q.kind, 'what-if');
  const right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1); assert.equal(right[0].text.en, 'NaCl');
  const ca = m.indices(2, 1), na = m.indices(1, 1);
  assert.equal(m.formula('Ca', ca.x, 'Cl', ca.y), 'CaCl₂'); assert.equal(m.formula('Na', na.x, 'Cl', na.y), 'NaCl');
  assert.equal(m.hands(1, 1, 1, 2).balanced, false, 'NaCl2: 1 ≠ 2');
  assert.equal(m.hands(1, 2, 1, 1).balanced, false, 'Na2Cl: 2 ≠ 1');
  const svg = q.figure.svg;
  assert.match(svg, />CaCl₂</); assert.match(svg, />Na</); assert.match(svg, />\?</);
  assert.doesNotMatch(svg, />NaCl</, 'the answer is not drawn');
  assert.equal((svg.match(/>Cl</g) || []).length, 2 + 1);
  assert.equal((svg.match(/stroke="#16a34a"/g) || []).length, 2, 'Ca joins 2 Cl');
  assert.equal((svg.match(/<circle [^>]*r="5"/g) || []).length, 2, 'Na and Cl each show 1 free hand');
  [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((f) => assert.ok(+f[1] >= 18));
});

test('SVG (luật 91): mọi chữ trong khung đều gọn hơn khung và không hạ cỡ dưới 18', () => {
  function checkSvgTextFitsBoxes(svg, label) {
    const rects = [...svg.matchAll(/<rect([^>]*)>/g)].map((m) => {
      const a = m[1], g = (k) => { const r = a.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      return { x: g('x') || 0, y: g('y') || 0, w: g('width') || 0, h: g('height') || 0 };
    }).filter((r) => r.w > 0 && r.h > 0);
    for (const m of svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)) {
      const a = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const g = (k) => { const r = a.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      const x = g('x'), y = g('y'), fs = g('font-size') || 18;
      const isEn = /class="[^"]*\ben\b/.test(a);
      if (!isEn) assert.ok(fs >= 18, label + ': font-size < 18: ' + txt);
            if (x == null || y == null) continue;
      const boxes = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h && r.w < 395);
      if (!boxes.length) continue;
      const inner = boxes.reduce((a, b) => (a.w * a.h < b.w * b.h ? a : b));
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      assert.ok(est < inner.w - 16, label + ': "' + txt + '" (' + est.toFixed(1) + ') >= box ' + inner.w + '-16');
    }
  }
  const svgs = [];
  (function walk(v, p) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push([p, v.svg]);
    for (const [k, val] of Object.entries(v)) walk(val, p + '.' + k);
  })(KL.lessons["c7-valence"], "c7-valence");
  assert.ok(svgs.length > 0);
  svgs.forEach(([p, s]) => checkSvgTextFitsBoxes(s, p));
  svgs.forEach(([p, s]) => assert.doesNotMatch(s, />undefined</, p + ': undefined label'));
  assert.throws(() => checkSvgTextFitsBoxes(
    '<svg viewBox="0 0 200 100"><rect x="20" y="20" width="80" height="40"/><text x="60" y="45" font-size="18">Chữ siêu dài chắc chắn tràn khung</text></svg>',
    'negative-self-test'
  ));
});

/* [Opus-D] Model behind the bonding bench (lessons/c7-molecules/widgets.js): electron counting, octet/duplet rule,
 * who gives / who shares, number of shared pairs per molecule, ion charges and molecular masses.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-molecules'] });
const m = KL.widgets['c7-molecules/bond-bench'].model;

test('element data: 2-8-8 shells match the proton number and group A outer electrons', () => {
  const groupA = { H: 1, C: 4, N: 5, O: 6, Ne: 8, Na: 1, Mg: 2, Cl: 7 };
  Object.keys(m.EL).forEach((s) => {
    const e = m.EL[s];
    assert.equal(e.shells.reduce((a, b) => a + b, 0), e.Z, s + ' neutral atom: electrons = protons');
    assert.equal(e.shells[e.shells.length - 1], groupA[s], s + ' outer electrons');
    e.shells.forEach((n, k) => assert.ok(n <= (k === 0 ? 2 : 8), s + ' shell capacity'));
  });
  assert.deepEqual({ H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Cl: 35.5 }, Object.fromEntries(['H', 'C', 'N', 'O', 'Na', 'Mg', 'Cl'].map((s) => [s, m.EL[s].mass])));
});

test('noble gas neon is stable from the start and takes part in nothing', () => {
  const st = m.create('ne');
  assert.ok(m.isStable(st, 0) && m.isStable(st, 1));
  assert.equal(m.likeNoble(st, 0), 'Ne');
  assert.equal(m.canTransfer(st, 0, 1).reason, 'noble');
  assert.equal(m.canShare(st, 0, 1).reason, 'noble');
  assert.equal(m.status(st).done, false, 'no compound is formed');
});

test('NaCl: one electron moves from Na to Cl, giving Na+ (like Ne) and Cl- (like Ar)', () => {
  let st = m.create('nacl');
  assert.equal(m.isStable(st, 0), false); assert.equal(m.isStable(st, 1), false);
  assert.equal(m.canTransfer(st, 1, 0).reason, 'wrongway', 'electrons never go from non-metal to metal');
  assert.equal(m.canShare(st, 0, 1).reason, 'metal', 'a metal gives, it does not share');
  st = m.transfer(st, 0, 1);
  assert.equal(m.charge(st, 0), 1); assert.equal(m.charge(st, 1), -1);
  assert.deepEqual([...st.atoms[0].shells], [2, 8]); assert.deepEqual([...st.atoms[1].shells], [2, 8, 8]);
  assert.equal(m.likeNoble(st, 0), 'Ne'); assert.equal(m.likeNoble(st, 1), 'Ar');
  assert.equal(m.EL[st.atoms[0].sym].Z, 11, 'proton number unchanged: still sodium');
  const s = m.status(st);
  assert.equal(s.done, true); assert.equal(s.kind, 'ionic'); assert.equal(s.chargeSum, 0);
  assert.equal(m.canTransfer(st, 0, 1).ok, false, 'Na+ will not give a second electron');
  assert.equal(m.mass('nacl'), 58.5);
});

test('MgO needs two electrons: Mg2+ and O2-, one electron is not enough', () => {
  let st = m.transfer(m.create('mgo'), 0, 1);
  assert.equal(m.status(st).done, false);
  assert.equal(m.counted(st, 1), 7);
  st = m.transfer(st, 0, 1);
  assert.equal(m.charge(st, 0), 2); assert.equal(m.charge(st, 1), -2);
  assert.equal(m.status(st).done, true);
  assert.equal(m.mass('mgo'), 40);
});

test('two non-metals refuse to give electrons and must share', () => {
  ['h2', 'cl2', 'h2o', 'o2', 'n2', 'co2', 'nh3'].forEach((id) => {
    const st = m.create(id);
    assert.equal(m.canTransfer(st, 0, 1).reason, 'nonmetals', id);
    assert.equal(m.canShare(st, 0, 1).ok, true, id);
  });
});

test('shared pairs per bond are chemically right (octet for each atom, duplet for H)', () => {
  const expected = { h2: [1], cl2: [1], o2: [2], n2: [3], h2o: [1, 1], nh3: [1, 1, 1], co2: [2, 2] };
  Object.keys(expected).forEach((id) => {
    const { state } = m.solve(id);
    assert.deepEqual([...state.pairs], expected[id], id);
    const s = m.status(state);
    assert.equal(s.done, true, id); assert.equal(s.kind, 'covalent', id);
    state.atoms.forEach((a, i) => {
      assert.equal(m.counted(state, i), a.sym === 'H' ? 2 : 8, id + ' atom ' + i);
      assert.equal(m.charge(state, i), 0, 'no ions in covalent ' + id);
    });
  });
  assert.equal(m.likeNoble(m.solve('h2o').state, 0), 'Ne');
  assert.equal(m.likeNoble(m.solve('h2o').state, 1), 'He');
  assert.equal(m.likeNoble(m.solve('cl2').state, 0), 'Ar');
});

test('cannot overfill: an extra pair is refused once an atom is full', () => {
  const h2 = m.solve('h2').state;
  assert.equal(m.canShare(h2, 0, 1).reason, 'full');
  const o2 = m.solve('o2').state;
  assert.equal(m.canShare(o2, 0, 1).ok, false);
  // C in CO2 can't give both its pairs to one O: after 2 pairs O(left) is full
  let co2 = m.share(m.share(m.create('co2'), 0, 1), 0, 1);
  assert.equal(m.canShare(co2, 0, 1).reason, 'full');
  assert.equal(m.counted(co2, 0), 6, 'carbon still needs 2 more, from the other O');
});

test('molecular masses (amu) follow the rounded school values', () => {
  assert.equal(m.mass('h2o'), 18); assert.equal(m.mass('co2'), 44); assert.equal(m.mass('nh3'), 17);
  assert.equal(m.mass('n2'), 28); assert.equal(m.mass('o2'), 32); assert.equal(m.mass('cl2'), 71); assert.equal(m.mass('h2'), 2);
});

test('the model never mutates the state passed in', () => {
  const st = m.create('nacl');
  const before = JSON.stringify(st);
  m.transfer(st, 0, 1); m.share(m.create('h2'), 0, 1);
  assert.equal(JSON.stringify(st), before);
});

/* Ideas added 08/12/2026 (PhET Build a Molecule, idea only; see docs/spec-lop7/c7-molecules.md). */
const lesson = KL.lessons['c7-molecules'];
const S = lesson.steps;
const VI_MARKS = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

test('open-source ideas (08/12/2026): placed right, within limits, old ids kept', () => {
  assert.equal(lesson.version, 6);   // 10/12: ảnh AI
  assert.equal(S.why.blocks.length, 14);
  assert.deepEqual(Array.from(S.practice.questions.map((q) => q.id)), ['p-sort-substances', 'p-ion-error', 'p-na2o', 'c7-mol-whatif-o2-o3', 'p-fluorine', 'p-bond-type', 'p-mass', 'p-conduct']);
  assert.deepEqual(Array.from(S.apply.questions.map((q) => q.id)), ['a-salt-field', 'a-wet-hands', 'a-bulb', 'a-gas-label', 'c7-mol-apply-ch4-co2', 'a-own']);
});

test('new questions: one right answer, bilingual, pictures count the atoms, no H2O2 or CO', () => {
  const o = S.practice.questions.find((q) => q.id === 'c7-mol-whatif-o2-o3');
  const c = S.apply.questions.find((q) => q.id === 'c7-mol-apply-ch4-co2');
  [o, c].forEach((q) => {
    assert.equal(q.options.filter((x) => x.correct).length, 1, q.id);
    assert.match(q.figure.svg, /Minh hoạ/);
    assert.ok([...q.figure.svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)].every((m) => +m[1] >= 18));
    q.options.forEach((x) => assert.ok(!VI_MARKS.test(x.text.en) && !VI_MARKS.test(x.feedback.en)));
    assert.ok(!/H₂O₂|\bCO\b(?!₂)/.test(JSON.stringify(q).replace(q.figure.svg, '')), q.id);
  });
  const count = (svg, sym) => (svg.match(new RegExp('>' + sym + '</text>', 'g')) || []).length;
  assert.equal(count(o.figure.svg, 'O'), 5, 'O2 + O3 = 5 oxygen balls');
  assert.equal(count(c.figure.svg, 'H'), 4); assert.equal(count(c.figure.svg, 'C'), 2); assert.equal(count(c.figure.svg, 'O'), 2);
  assert.equal(1 * 12 + 4 * 1, 16); assert.equal(12 + 2 * 16, 44); assert.equal(2 * 16, 32); assert.equal(3 * 16, 48);
});


function checkSvgTextFit(svg) {
  const num = (tag, attr) => {
    const m = tag.match(new RegExp(attr + '="([\\d.]+)"'));
    return m ? parseFloat(m[1]) : NaN;
  };
  const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((m) => ({
    x: num(m[0], 'x'), y: num(m[0], 'y'), w: num(m[0], 'width'), h: num(m[0], 'height')
  })).filter((r) => !Number.isNaN(r.w) && r.w < 380);
  const overflows = [];
  for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const attrs = m[1];
    const txt = m[2].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) continue;
    const x = num(attrs, 'x'), y = num(attrs, 'y'), fs = num(attrs, 'font-size') || 16;
    const isEn = /class="[^"]*\ben\b/.test(attrs);
    const box = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (!box) continue;
    const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
    if (est >= box.w - 16) overflows.push({ txt, est: Math.round(est), avail: box.w - 16 });
  }
  return overflows;
}

test('c7-molecules: Rule 91 SVG text fits inside boxes (+ negative self-test)', () => {
  const synthetic = '<svg><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="20">CHU QUA DAI</text></svg>';
  assert.ok(checkSvgTextFit(synthetic).length > 0, 'negative self-test must detect overflow');

  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push(o.svg);
    for (const v of Object.values(o)) walk(v);
  })(KL.lessons['c7-molecules']);
  assert.ok(svgs.length > 0);
  for (const s of svgs) {
    assert.deepEqual(checkSvgTextFit(s), []);
  }
});

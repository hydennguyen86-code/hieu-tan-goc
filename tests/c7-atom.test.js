/* [Opus-C] Pure model of the atom workshop (lessons/c7-atom/widgets.js), incl. scientific correctness. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-atom'] });
const m = KL.widgets['c7-atom/builder'].model;

test('the proton number alone decides the element', () => {
  assert.equal(m.element(6).symbol, 'C');
  assert.equal(m.element(8).vi, 'oxygen');
  assert.equal(m.element(11).en, 'sodium');
  assert.equal(m.element(19).symbol, 'K');
  assert.equal(m.element(0), null);
  // adding neutrons or electrons never changes the element
  let a = { p: 6, n: 6, e: 6 };
  a = m.change(a, 'n', +1); assert.equal(m.element(a.p).symbol, 'C');
  a = m.change(a, 'e', +1); assert.equal(m.element(a.p).symbol, 'C');
  a = m.change(a, 'p', +1); assert.equal(m.element(a.p).symbol, 'N');
});

test('charge = protons - electrons; neutral when equal; neutrons do not matter', () => {
  assert.equal(m.charge({ p: 8, n: 8, e: 8 }), 0);
  assert.equal(m.neutral({ p: 8, n: 8, e: 8 }), true);
  assert.equal(m.charge({ p: 8, n: 8, e: 9 }), -1);
  assert.equal(m.charge({ p: 11, n: 12, e: 10 }), 1);
  assert.equal(m.charge({ p: 6, n: 0, e: 6 }), m.charge({ p: 6, n: 20, e: 6 }));
});

test('mass in amu is about protons + neutrons; electrons are negligible and the nucleus holds >99.9%', () => {
  assert.equal(m.massRounded({ p: 6, n: 6, e: 6 }), 12);
  assert.equal(m.massRounded({ p: 8, n: 8, e: 8 }), 16);
  assert.equal(m.massRounded({ p: 1, n: 0, e: 1 }), 1);
  assert.ok(m.E_MASS > 1 / 2000 && m.E_MASS < 1 / 1800);
  assert.ok(Math.abs(m.mass({ p: 8, n: 8, e: 8 }) - 16) < 0.01);
  assert.ok(m.nucleusShare({ p: 1, n: 0, e: 1 }) > 0.999);
});

test('shells fill 2, 8, 8, 2 for the first 20 electrons', () => {
  const expect = { 1: [1], 2: [2], 3: [2, 1], 6: [2, 4], 10: [2, 8], 11: [2, 8, 1], 13: [2, 8, 3], 17: [2, 8, 7], 18: [2, 8, 8], 19: [2, 8, 8, 1], 20: [2, 8, 8, 2] };
  Object.keys(expect).forEach((e) => assert.deepEqual(Array.from(m.shells(+e)), expect[e], 'e=' + e));
  assert.deepEqual(Array.from(m.shells(0)), []);
  for (let e = 0; e <= 20; e++) {
    const s = m.shells(e);
    assert.equal(s.reduce((a, b) => a + b, 0), e);
    s.forEach((k, i) => assert.ok(k <= m.SHELL_CAP[i]));
  }
});

test('common neutron numbers: hydrogen has none, neutrons often differ from protons', () => {
  assert.equal(m.element(1).commonN, 0);
  assert.equal(m.element(6).commonN, 6);
  assert.equal(m.element(11).commonN, 12);
  assert.equal(m.element(17).commonN, 18);
  // mass numbers of the most common atoms
  const A = [1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40, 39, 40];
  for (let z = 1; z <= 20; z++) assert.equal(z + m.element(z).commonN, A[z - 1], 'Z=' + z);
});

test('changes are clamped to the workshop range', () => {
  assert.equal(JSON.stringify(m.change({ p: 0, n: 0, e: 0 }, 'p', -1)), JSON.stringify({ p: 0, n: 0, e: 0 }));
  assert.equal(m.change({ p: 20, n: 0, e: 0 }, 'p', +1).p, 20);
  assert.equal(m.change({ p: 0, n: 24, e: 0 }, 'n', +1).n, 24);
});

/* Ideas added 08/12/2026 (PhET Build an Atom, OpenSciEd 7.1, idea only; see docs/spec-lop7/c7-atom.md). */
const lesson = KL.lessons['c7-atom'];
const S = lesson.steps;
const VI_MARKS = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

test('open-source ideas (08/12/2026): placed right, counts within limits, old ids kept', () => {
  assert.equal(lesson.version, 5);   // 10/12: ảnh AI
  assert.ok(S.why.blocks.length <= 14);
  const bi = S.why.blocks.findIndex((b) => b.type === 'figure' && /Nặng thêm/.test(b.svg));
  assert.ok(bi > 0 && S.why.blocks[bi - 1].type === 'chain');
  assert.equal(S.why.blocks[bi + 1].question.id, 'c-count');
  const p = S.practice.questions.map((q) => q.id);
  assert.deepEqual(Array.from(p), ['p-neutral', 'p-error', 'c7-at-err-neutron-element', 'p-neutron', 'c7-at-whatif-add-proton', 'p-aluminium', 'p-mass', 'p-sort']);
  assert.deepEqual(Array.from(S.apply.questions.map((q) => q.id)), ['a-balloon', 'a-microscope', 'a-carbon', 'a-atom-shell-sort', 'a-own']);
});

test('new questions: one right answer, bilingual, pictures marked and counted, no out-of-grade words', () => {
  ['c7-at-err-neutron-element', 'c7-at-whatif-add-proton'].forEach((id) => {
    const q = S.practice.questions.find((x) => x.id === id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, id);
    const txt = JSON.stringify(q);
    assert.ok(!/\bion\b|đồng vị|isotope/i.test(txt.replace(q.figure.svg, '')), id);
    assert.match(q.figure.svg, /Minh hoạ/);
    assert.ok([...q.figure.svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)].every((m) => +m[1] >= 18));
    q.options.forEach((o) => { assert.ok(!VI_MARKS.test(o.text.en) && !VI_MARKS.test(o.feedback.en)); });
  });
  const err = S.practice.questions.find((x) => x.id === 'c7-at-err-neutron-element').figure.svg;
  assert.equal((err.match(/fill="#dc2626" stroke="#fff"/g) || []).length, 12, '6 + 6 protons drawn');
  assert.equal((err.match(/fill="#94a3b8" stroke="#fff"/g) || []).length, 13, '6 + 7 neutrons drawn');
  const add = S.practice.questions.find((x) => x.id === 'c7-at-whatif-add-proton').figure.svg;
  assert.match(add, />6\+</); assert.match(add, />7\+</);
});

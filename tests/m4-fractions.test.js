/* Pure model and picture counts for the m4-fractions lesson. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m4-fractions'] });
const m = KL.widgets['m4-fractions/fraction-lab'].model;
const steps = KL.lessons['m4-fractions'].steps;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);

test('fraction names are correct in Vietnamese and English', () => {
  const examples = [
    [3, 4, 'ba phần tư', 'three quarters'],
    [1, 2, 'một phần hai', 'one half'],
    [5, 8, 'năm phần tám', 'five eighths'],
    [2, 5, 'hai phần năm', 'two fifths'],
    [4, 4, 'bốn phần tư', 'four quarters']
  ];
  for (const [a, b, vi, en] of examples) {
    assert.deepEqual({ ...m.read(a, b) }, { vi, en }, `${a}/${b}`);
  }
  for (const b of m.DENS) {
    for (let a = 0; a <= b; a++) {
      const { vi, en } = m.read(a, b);
      assert.doesNotMatch(vi, /undefined/, `Vietnamese name for ${a}/${b}`);
      assert.doesNotMatch(en, /undefined/, `English name for ${a}/${b}`);
    }
  }
});

test('fraction text and flags agree with the numerator and denominator', () => {
  const maxNumerator = Math.max(...m.DENS);
  for (const b of m.DENS) {
    for (let a = 0; a <= maxNumerator; a++) {
      const f = m.fraction(a, b);
      const text = `${a}/${b}`;
      assert.equal(f.text, text);
      assert.equal(f.whole, a === b, `${text} equals one`);
      assert.equal(f.lessThanOne, a < b, `${text} is less than one`);
    }
  }
});

test('toggling pieces is reversible and keeps the selection sorted and unique', () => {
  for (const n of m.DENS) {
    let on = [];
    // Add pieces in reverse order so each insertion must go before earlier selections.
    for (let i = n - 1; i >= 0; i--) {
      const before = [...on];
      on = m.toggle(on, i);
      assert.deepEqual([...on], [i, ...before], `add piece ${i} of ${n}`);
      assert.deepEqual([...m.toggle(on, i)], before, `toggle piece ${i} of ${n} twice`);
    }
    assert.equal(on.length, n, `all ${n} pieces selected`);
    for (let i = 0; i < n; i++) {
      const without = [...on].filter((piece) => piece !== i);
      assert.deepEqual([...m.toggle(on, i)], without, `remove piece ${i} of ${n}`);
    }
  }
});

test('sharing gives each friend one piece of every cake', () => {
  for (const cakes of m.CAKES) {
    for (const friends of m.FRIENDS) {
      const share = m.share(cakes, friends);
      const label = `${cakes} cakes for ${friends} friends`;
      assert.equal(share.piecesPerCake, friends, label);
      assert.equal(share.totalPieces, cakes * friends, label);
      assert.equal(share.piecesEach.length, friends, label);
      assert.ok(share.piecesEach.every((count) => count === cakes), label);
      assert.equal(share.owners.length, cakes, label);
      const friendIds = Array.from({ length: friends }, (_, i) => i);
      share.owners.forEach((owners, c) => {
        assert.deepEqual([...owners].sort((a, b) => a - b), friendIds, `${label}, cake ${c + 1}`);
      });
      assert.deepEqual({ ...share.each }, { ...m.fraction(cakes, friends) }, label);
      assert.equal(share.piecesEach.reduce((sum, count) => sum + count, 0), share.totalPieces, label);
    }
  }
});

test('the worked sharing examples of the lesson', () => {
  assert.equal(m.share(3, 4).each.text, '3/4');
  assert.equal(m.share(2, 5).each.text, '2/5');
  assert.equal(m.share(4, 4).each.whole, true);
});

test('fractions with the same denominator are compared by numerator', () => {
  for (let a = 0; a <= 8; a++) {
    for (let b = 0; b <= 8; b++) {
      assert.equal(m.sameDenBigger(a, b), a === b ? 'same' : a > b ? 'a' : 'b', `${a} vs ${b}`);
    }
  }
});

test('the p-order practice question lists fractions from smallest to largest', () => {
  const { items } = practiceOf('p-order');
  assert.ok(items.length >= 2, 'p-order has fractions to compare');
  const values = items.map(({ text: { vi } }) => {
    assert.match(vi, /^\d+\/[1-9]\d*$/, `p-order fraction ${vi}`);
    const [a, b] = vi.split('/').map(Number);
    return a / b;
  });
  for (let i = 1; i < values.length; i++) {
    assert.ok(values[i - 1] < values[i], `${items[i - 1].text.vi} should be smaller than ${items[i].text.vi}`);
  }
});

/* The SVG class markers distinguish cut pieces, whole cakes, and friends. */
test('pictures draw exactly the objects their words count', () => {
  const blocks = steps.why.blocks;
  const chainOf = (title) => blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(title)).items;
  const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question.figure;
  const markers = {
    pieces: /class="pc[ "]/g,
    coloured: /class="pc on"/g,
    cakes: /class="cake"/g,
    kids: /<circle class="kid"/g,
    'pieces for A': /class="pc f0"/g,
    'pieces for B': /class="pc f1"/g,
    'pieces for C': /class="pc f2"/g,
    'pieces for D': /class="pc f3"/g,
    'squares A holds': /class="got"/g
  };
  function assertCounts(figure, name, expected) {
    assert.equal(typeof figure?.svg, 'string', `${name} has an SVG`);
    for (const [object, count] of Object.entries(expected)) {
      assert.equal((figure.svg.match(markers[object]) || []).length, count, `${name} counts ${object}`);
    }
  }

  const [denominator, numerator, notation] = chainOf('Đọc phân số 3/4');
  assertCounts(denominator, 'Reading 3/4, denominator', { pieces: 4, coloured: 0 });
  assertCounts(numerator, 'Reading 3/4, numerator', { pieces: 4, coloured: 3 });
  assertCounts(notation, 'Reading 3/4, notation', { pieces: 0 });
  assertCounts(checkOf('c-five'), 'c-five', { pieces: 5, coloured: 2 });
  assertCounts(blocks.find((b) => b.type === 'figure'), 'Why figure for 2/5', { pieces: 5, coloured: 2 });

  const [almost, whole] = chainOf('Khi nào phân số bằng 1');
  assertCounts(almost, 'Less than one whole cake', { pieces: 4, coloured: 3 });
  assertCounts(whole, 'One whole cake', { pieces: 4, coloured: 4 });

  const [uncut, cut, shared, equation] = chainOf('Vì sao 3 : 4');
  assertCounts(uncut, 'Sharing 3 cakes, before cutting', { cakes: 3, kids: 4, pieces: 0 });
  assertCounts(cut, 'Sharing 3 cakes, after cutting', { pieces: 12, coloured: 0 });
  assertCounts(shared, 'Sharing 3 cakes, pieces handed out', {
    pieces: 12, 'pieces for A': 3, 'pieces for B': 3, 'pieces for C': 3, 'pieces for D': 3,
    kids: 1, 'squares A holds': 3
  });
  assertCounts(equation, 'Sharing 3 cakes, equation', { pieces: 0 });
  assertCounts(checkOf('c-share'), 'c-share', { cakes: 2, kids: 5 });
  assertCounts(steps.hook.figure, 'Hook', { cakes: 3, kids: 4 });

  assertCounts(steps.summary.figure, 'Summary map', { coloured: 3 + 2 + 4 + 3, pieces: 4 + 5 + 4 + 12, kids: 1 });
  assertCounts(practiceOf('p-read').figure, 'p-read', { pieces: 8, coloured: 5 });
  assertCounts(practiceOf('p-error').figure, 'p-error', { pieces: 5, coloured: 2 });
  // In the chocolate bar, pc on marks an eaten square.
  assertCounts(steps.apply.figure, 'Apply chocolate bar', { pieces: 8, coloured: 3 });
});

test('the hook answer gives each friend 3/4 of a cake', () => {
  const { answer, options } = steps.hook;
  assert.match(options[answer].text.vi, /3\/4/);
});

test('the sharing lab stops at fractions up to 1: never more cakes than friends', () => {
  for (const cakes of m.CAKES) for (const friends of m.FRIENDS) {
    assert.equal(m.fits(cakes, friends), cakes <= friends, cakes + ' cakes, ' + friends + ' friends');
    if (m.fits(cakes, friends)) assert.ok(!m.share(cakes, friends).each.lessThanOne === (cakes === friends));
  }
});

/* Đợt nguồn mở 3 (Illustrative Mathematics K–5, Grade 4 Unit 2 "Fraction Equivalence and Comparison", CC BY 4.0, chỉ lấy ý):
 * m4-fr-whatif-den (bước 5) đổi mẫu số của c-five (2/5 → 2/8), so bằng hai thanh dài bằng nhau chưa tô. */
test('nguồn mở đợt 3: 2 of 8 equal parts is less than 2 of 5 equal parts', () => {
  assert.equal(KL.lessons['m4-fractions'].version, 5);
  const q = practiceOf('m4-fr-whatif-den');
  assert.equal(q.kind, 'what-if');
  const pr = steps.practice.questions;
  assert.equal(pr.indexOf(q), pr.findIndex((x) => x.id === 'p-connect') + 1, 'after p-connect');
  assert.ok(pr.length <= 8);
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.match(q.options[0].text.vi, /^Ít hơn/);
  assert.ok(2 / 8 < 2 / 5);
  const bars = [...q.figure.svg.matchAll(/<rect class="pc" x="([\d.]+)" y="(\d+)" width="([\d.]+)"/g)]
    .map((r) => ({ x: +r[1], y: +r[2], w: +r[3] }));
  const top = bars.filter((b) => b.y === 44), bottom = bars.filter((b) => b.y === 124);
  assert.equal(top.length, 5); assert.equal(bottom.length, 8);
  const total = (row) => row.reduce((s, b) => s + b.w, 0);
  assert.ok(Math.abs(total(top) - 240) < 0.5 && Math.abs(total(bottom) - 240) < 0.5, 'the two bars are the same length');
  assert.ok(Math.abs(top[0].w - 48) < 0.1 && Math.abs(bottom[0].w - 30) < 0.1);
  assert.ok(2 * bottom[0].w < 2 * top[0].w, 'two eighths are shorter than two fifths');
  assert.doesNotMatch(q.figure.svg, /class="pc on"/, 'nothing is coloured');
  [...q.figure.svg.matchAll(/<text([^>]*)>/g)].filter((t) => !/class="en"/.test(t[1]))
    .forEach((t) => assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]));
});

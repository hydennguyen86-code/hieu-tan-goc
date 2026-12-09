'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m3-data-tables'] });
const model = KL.widgets['m3-data-tables/fruit-table'].model;

test('reads the intersection of one fruit row and one time column', () => {
  assert.equal(model.read('apple', 0), 4);
  assert.equal(model.read('apple', 1), 2);
  assert.equal(model.read('banana', 0), 2);
  assert.equal(model.read('banana', 1), 5);
});

test('adds each fruit once within the selected time column', () => {
  assert.equal(model.total(0), 9);
  assert.equal(model.total(1), 10);
});

test('preserves equal numbers in different cells and independent totals', () => {
  assert.equal(model.read('apple', 1), model.read('banana', 0));
  assert.equal(model.read('orange', 0), model.read('orange', 1));
  assert.notEqual(model.total(0), model.total(1));
});

test('tally trays repeat the table columns, so counting by tally gives the same numbers', () => {
  const fruits = ['apple', 'banana', 'orange'];
  for (const time of [0, 1]) {
    fruits.forEach((f) => assert.equal(model.trayCount(time, f), model.read(f, time)));
    assert.equal(model.TRAYS[time].length, model.total(time));
  }
});

test('tally marks: four bars and a crossing mark make a group of five', () => {
  assert.deepEqual({ ...model.tallyMarks(4) }, { fives: 0, ones: 4 });
  assert.deepEqual({ ...model.tallyMarks(5) }, { fives: 1, ones: 0 });
  assert.deepEqual({ ...model.tallyMarks(7) }, { fives: 1, ones: 2 });
  assert.deepEqual({ ...model.tallyMarks(17) }, { fives: 3, ones: 2 });
});

test('the whole afternoon has more fruit than the morning although apples are fewer', () => {
  assert.ok(model.read('apple', 0) > model.read('apple', 1));
  assert.ok(model.total(1) > model.total(0));
});

/* Ideas added 08/12/2026 (IM K-5 grade 3, idea only; see docs/spec-lop3/m3-data-tables.md). */
test('open-source batch 2: new poll row', () => {
  const L = KL.lessons['m3-data-tables'];
  assert.equal(L.version, 8);
  assert.equal(L.steps.practice.questions.length, 8);
  const a = L.steps.apply.questions.map((x) => x.id);
  assert.equal(a.length, 6);   // + the own-words question (type 'open') added last
  assert.equal(a[5], 'a-own');
  assert.equal(a[a.indexOf('m3-dt-whatif-new-row') - 1], 'a-pick');
  ['a-pick', 'a-diff', 'a-total', 'a-limit'].forEach((id) => assert.ok(a.includes(id), id));
  const q = L.steps.apply.questions.find((x) => x.id === 'm3-dt-whatif-new-row');
  assert.equal(q.kind, 'what-if');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.match(q.options.find((o) => o.correct).text.vi, /^Xôi/);
  const votes = [7, 5, 3, 5, 8];
  assert.equal(Math.max(...votes), 8);
  const svg = q.figure.svg;
  [['Phở', 7], ['Cơm tấm', 5], ['Bún riêu', 3], ['Hủ tiếu', 5], ['Xôi', 8]].forEach(([n, v]) => {
    assert.ok(svg.includes('>' + n + '<'), n);
  });
  assert.equal((svg.match(/>(\d)</g) || []).map((x) => +x[1]).join(','), votes.join(','));
  const sizes = [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].map((x) => +x[1]);
  assert.ok(sizes.length >= 12 && sizes.every((s) => s >= 22), 'sizes ' + sizes);
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m8-pythagoras'] });
const m = KL.widgets['m8-pythagoras/triangle-lab'].model;

test('right-triangle sides and the converse distinguish all three example families', () => {
  assert.equal(m.hypotenuse(36, 48), 60);
  assert.equal(m.hypotenuse(1.5, 2), 2.5);
  assert.equal(m.isRight(5, 3, 4), true);
  assert.equal(m.isRight(4, 5, 6), false);
  assert.equal(m.isRight(0, 4, 4), false);
});

test('the diagram fits a 3-4-5 triangle and its three square areas', () => {
  const s = KL.lessons['m8-pythagoras'].steps;
  const square = s.why.blocks[0].items[1].svg;
  assert.match(square, /width="36" height="36"/);
  assert.match(square, /width="48" height="48"/);
  assert.match(square, /l48 36 l36 -48/);
  for (const area of [3 ** 2, 4 ** 2, 5 ** 2]) assert.ok(square.includes('>' + area + '</text>'));
  const answers = ['The side opposite the right angle', 'Add the two squared lengths', 'The hypotenuse also doubles',
    'Square of the longest side and sum of the other two squares', Math.hypot(1.5, 2) + ' m', Math.hypot(36, 48) + ' cm'];
  [...s.practice.questions, ...s.apply.questions].forEach((q, i) => {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, answers[i], q.id);
  });
});

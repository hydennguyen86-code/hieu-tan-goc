'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-fuels';

test('c9-fuels: widget model fraction() returns qualitative distillation fractions', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['c9-fuels/distillation-tower'];
  assert.ok(w && w.model && typeof w.model.fraction === 'function');
  assert.equal(w.model.fraction(1).level, 1);
  assert.equal(w.model.fraction(3).level, 3);
  assert.equal(w.model.fraction(5).level, 5);
  assert.equal(w.model.fraction(30).level, 1);
  assert.equal(w.model.fraction(380).level, 5);
});

test('c9-fuels: hook figure depicts 3 distinct layers of an oil deposit', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  const svg = lesson.steps.hook.figure.svg;
  const rects = (svg.match(/<rect /g) || []).length;
  assert.equal(rects, 4);
  assert.notEqual(svg, lesson.steps.why.blocks[0].items[0].svg);
});

test('c9-fuels: non-open question count and review cards meet minimum', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  const nonOpen = 1 + lesson.steps.practice.questions.length +
    lesson.steps.apply.questions.filter((q) => q.type !== 'open').length;
  assert.ok(nonOpen >= 9);
  assert.ok(lesson.steps.review.cards.length >= 5);
});

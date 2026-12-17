'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p9-lenses';
const WIDGET = ID + '/drag-object';

test(ID + ': schema valid and has >= 9 non-open questions', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  assert.ok(lesson, 'lesson registered');

  const errs = KL.validate.lesson(lesson);
  assert.deepEqual(Array.from(errs), [], 'validate errors: ' + errs.join('; '));

  const qs = [
    ...lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...lesson.steps.practice.questions,
    ...lesson.steps.apply.questions
  ];
  const nonOpen = qs.filter((q) => q.type !== 'open');
  assert.ok(nonOpen.length >= 9, 'expected >= 9 non-open questions, got ' + nonOpen.length);
  assert.ok(lesson.steps.review.cards.length >= 5, 'expected >= 5 review cards');
});

test(ID + ': drag-object model computes converging, diverging, G, and Silbermann accurately', () => {
  const { KL } = load({ lessons: [ID] });
  const m = KL.widgets[WIDGET].model;
  assert.ok(m, 'widget model registered');

  // Converging d > 2f -> real, inverted, smaller
  const r1 = m.imageOf(25, 10, 'converging');
  assert.equal(r1.kind, 'real');
  assert.equal(r1.orientation, 'inverted');
  assert.equal(r1.size, 'smaller');

  // Converging d = 2f -> real, inverted, equal
  const r2 = m.imageOf(20, 10, 'converging');
  assert.equal(r2.kind, 'real');
  assert.equal(r2.size, 'equal');

  // Converging d < f -> virtual, upright, larger
  const r3 = m.imageOf(6, 10, 'converging');
  assert.equal(r3.kind, 'virtual');
  assert.equal(r3.orientation, 'upright');
  assert.equal(r3.size, 'larger');

  // Converging d = f -> infinity
  assert.equal(m.imageOf(10, 10, 'converging').kind, 'infinity');

  // Diverging -> always virtual, upright, smaller
  const d1 = m.imageOf(18, 10, 'diverging');
  assert.equal(d1.kind, 'virtual');
  assert.equal(d1.orientation, 'upright');
  assert.equal(d1.size, 'smaller');

  // Magnifier G = 25 / f and Silbermann f = (d + d') / 4
  assert.equal(m.magnifierG(5), 5);
  assert.equal(m.silbermannF(24, 24), 12);
});

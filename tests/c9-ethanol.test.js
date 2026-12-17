'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-ethanol';

test('c9-ethanol: widget model degree() matches textbook definition', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['c9-ethanol/alcohol-degree'];
  assert.ok(w && w.model && typeof w.model.degree === 'function');
  assert.equal(w.model.degree(70, 100), 70);
  assert.equal(w.model.degree(60, 200), 30);
  assert.equal(w.model.degree(35, 50), 70);
  assert.equal(w.model.degree(0, 100), 0);
  assert.equal(w.model.isAntiseptic(70), true);
  assert.equal(w.model.isAntiseptic(40), false);
});

test('c9-ethanol: numeric answers match model and stoichiometry', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['c9-ethanol/alcohol-degree'];
  const lesson = KL.lessons[ID];
  const p2 = lesson.steps.practice.questions.find((q) => q.id === 'c9et-p2');
  const p5 = lesson.steps.practice.questions.find((q) => q.id === 'c9et-p5');
  assert.equal(p2.answer, w.model.degree(60, 200));
  assert.equal(p5.answer, 4 / 2);
});

test('c9-ethanol: non-open question count, SVG distinction, and review cards', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  assert.notEqual(lesson.steps.hook.figure.svg, lesson.steps.why.blocks[0].items[0].svg);
  const nonOpen = 1 + lesson.steps.practice.questions.length +
    lesson.steps.apply.questions.filter((q) => q.type !== 'open').length;
  assert.ok(nonOpen >= 9);
  assert.ok(lesson.steps.review.cards.length >= 5);
});

'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-alkenes';

test('c9-alkenes: widget model decolorises() distinguishes alkanes and alkenes', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['c9-alkenes/bromine-test'];
  assert.ok(w && w.model && typeof w.model.decolorises === 'function');
  assert.equal(w.model.decolorises('methane'), false);
  assert.equal(w.model.decolorises('ethane'), false);
  assert.equal(w.model.decolorises('ethylene'), true);
  assert.equal(w.model.decolorises('propylene'), true);
});

test('c9-alkenes: numeric answers match alkene formula and combustion stoichiometry', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  const p4 = lesson.steps.practice.questions.find((q) => q.id === 'c9al-p4');
  const p5 = lesson.steps.practice.questions.find((q) => q.id === 'c9al-p5');
  assert.equal(p4.answer, 2 * 4);
  assert.equal(p5.answer, 5 * 3);
});

test('c9-alkenes: lesson structure and SVG figures are valid', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  assert.ok(lesson.steps.hook.figure.svg.includes('<svg'));
  assert.notEqual(lesson.steps.hook.figure.svg, lesson.steps.why.blocks[0].items[0].svg);
  const nonOpen = 1 + lesson.steps.practice.questions.length +
    lesson.steps.apply.questions.filter((q) => q.type !== 'open').length;
  assert.ok(nonOpen >= 9);
  assert.ok(lesson.steps.review.cards.length >= 5);
});

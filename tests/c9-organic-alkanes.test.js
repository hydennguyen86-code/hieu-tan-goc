'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-organic-alkanes';
const { KL } = load({ lessons: [ID, 'c9-nonmetals'] });

test(ID + ': schema valid and has >= 9 non-open questions', () => {
  const lesson = KL.lessons[ID];
  assert.ok(lesson, 'lesson registered');
  const errs = Array.from(KL.validate.lesson(lesson));
  assert.deepEqual(errs, [], 'validate errors: ' + errs.join('; '));
  const nonOpen = [
    ...lesson.steps.why.blocks.filter(b => b.type === 'check').map(b => b.question),
    ...lesson.steps.practice.questions,
    ...lesson.steps.apply.questions
  ].filter(q => q.type !== 'open');
  assert.ok(nonOpen.length >= 9, 'expected >= 9 non-open questions, got ' + nonOpen.length);
});

test(ID + ': widget model computes C_n H_{2n+2} and names accurately', () => {
  const w = KL.widgets[ID + '/alkane-builder'];
  assert.ok(w && w.model, 'widget and model exist');
  assert.equal(w.model.formula(1).ascii, 'CH4');
  assert.equal(w.model.formula(1).name, 'Methane');
  assert.equal(w.model.formula(2).ascii, 'C2H6');
  assert.equal(w.model.formula(3).ascii, 'C3H8');
  assert.equal(w.model.formula(4).ascii, 'C4H10');
  assert.equal(w.model.formula(4).singleBonds, 13);
});

test(ID + ': numeric answers recomputed from alkane model and stoichiometry', () => {
  const w = KL.widgets[ID + '/alkane-builder'];
  const lesson = KL.lessons[ID];
  const q2 = lesson.steps.practice.questions.find(q => q.id === 'c9oa-p2');
  const q5 = lesson.steps.practice.questions.find(q => q.id === 'c9oa-p5');
  assert.equal(q2.answer, w.model.formula(5).h);
  assert.equal(q5.answer, 2 * 3);
});

test(ID + ': figAlkaneSeries SVG draws 4 alkane cards', () => {
  const lesson = KL.lessons[ID];
  const chain = lesson.steps.why.blocks.find(b => b.type === 'chain');
  const rects = chain.items[1].svg.match(/<rect\b/g) || [];
  assert.equal(rects.length, 5, 'expected 1 outer + 4 alkane cards');
});

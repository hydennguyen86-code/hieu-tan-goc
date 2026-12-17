'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p6-magnifier-microscope';
const WIDGET = ID + '/microscope-steps';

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

test(ID + ': microscope-steps model validates exact 5-step SGK order', () => {
  const { KL } = load({ lessons: [ID] });
  const m = KL.widgets[WIDGET].model;
  assert.ok(m, 'widget model registered');

  const order = Array.from(m.stepsOrder());
  assert.deepEqual(order, [
    'select-lens',
    'turn-light',
    'place-lower',
    'raise-coarse',
    'fine-focus'
  ]);
  const okRes = m.checkOrder(order);
  assert.equal(okRes.ok, true);
  assert.equal(okRes.firstWrong, -1);

  const badRes = m.checkOrder(['turn-light', 'select-lens', 'place-lower', 'raise-coarse', 'fine-focus']);
  assert.equal(badRes.ok, false);
  assert.equal(badRes.firstWrong, 0);
  assert.equal(m.checkOrder(['select-lens']).ok, false);
});

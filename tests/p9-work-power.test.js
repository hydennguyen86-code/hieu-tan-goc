'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p9-work-power';
const WIDGET = ID + '/lift-crate';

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

test(ID + ': lift-crate model matches numeric answers and SGK examples', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  const m = KL.widgets[WIDGET].model;
  assert.ok(m, 'widget model registered');

  const p2 = lesson.steps.practice.questions.find((q) => q.id === 'p9wp-p2');
  const p4 = lesson.steps.practice.questions.find((q) => q.id === 'p9wp-p4');
  assert.equal(p2.answer, m.work(300, 4));
  assert.equal(p4.answer, m.power(2400, 8));

  assert.ok(m.power(500, 10) > m.power(700, 15));
  assert.equal(m.power(600, 12), 50);
  assert.equal(m.power(400, 5), 80);
  assert.equal(m.power(100, 0), 0);
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p9-electric-power';
const WIDGET = ID + '/mini-bill';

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

test(ID + ': mini-bill model verifies P = UI, W = UIt, and kWh conversions', () => {
  const { KL } = load({ lessons: [ID] });
  const m = KL.widgets[WIDGET].model;
  assert.ok(m, 'widget model registered');

  // Practice p2: 12 V * 0.5 A = 6 W
  assert.equal(m.powerUI(12, 0.5), 6);
  // Practice p3: 1000 W * 2 h = 2 kWh
  assert.equal(m.energyKWh(1000, 2), 2);
  // Apply a2: 60 W * 5 h = 0.3 kWh
  assert.ok(Math.abs(m.energyKWh(60, 5) - 0.3) < 1e-9);
  // 1 kWh = 3.6e6 J
  assert.equal(m.kwhToJoule(1), 3600000);
  // SGK p. 64: 12 V * 0.5 A * 1800 s = 10800 J
  assert.equal(m.energyJoule(12, 0.5, 1800), 10800);
});

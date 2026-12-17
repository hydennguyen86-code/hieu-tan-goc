'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p9-ohm';
const WIDGET = ID + '/two-resistors';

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

test(ID + ': two-resistors model verifies Ohm law, series, parallel, and wire resistance', () => {
  const { KL } = load({ lessons: [ID] });
  const m = KL.widgets[WIDGET].model;
  assert.ok(m, 'widget model registered');

  // Series example in practice: R1 = 4, R2 = 8, U = 24 -> R_eq = 12, I = 2 A
  const rs = m.rSeries(4, 8);
  assert.equal(rs, 12);
  assert.equal(m.current(24, rs), 2);

  // Parallel example in practice: R1 = 15, R2 = 30 -> R_eq = 10 Ohm
  const rp = m.rParallel(15, 30);
  assert.equal(rp, 10);
  assert.ok(rp < 15 && rp < 30, 'parallel R_eq must be smaller than each resistor');

  // Wire resistance: copper 1.7e-8 * 150 / 2e-6 = 1.275 Ohm (SGK p. 57)
  assert.ok(Math.abs(m.wireResistance(1.7e-8, 150, 2e-6) - 1.275) < 1e-9);
});

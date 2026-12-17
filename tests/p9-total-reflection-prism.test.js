'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p9-total-reflection-prism';
const WIDGET = ID + '/critical-angle';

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

test(ID + ': critical-angle model computes Snell refraction and TIR accurately', () => {
  const { KL } = load({ lessons: [ID] });
  const m = KL.widgets[WIDGET].model;
  assert.ok(m, 'widget model registered');

  const critGlass = m.criticalAngle(1.5, 1.0);
  assert.ok(Math.abs(critGlass - 41.81) < 0.05, 'glass critical angle ~41.81 deg');

  const critWater = m.criticalAngle(1.333, 1.0);
  assert.ok(Math.abs(critWater - 48.61) < 0.05, 'water critical angle ~48.61 deg');

  const r30 = m.refractAngle(30, 1.333, 1.0);
  assert.equal(r30.tir, false);
  assert.ok(Math.abs(r30.r - 41.8) < 0.1, 'r at 30 deg ~41.8 deg');

  const r60 = m.refractAngle(60, 1.333, 1.0);
  assert.equal(r60.tir, true);
  assert.equal(r60.r, null);

  assert.equal(m.criticalAngle(1.0, 1.333), null);
  const airToWater = m.refractAngle(85, 1.0, 1.333);
  assert.equal(airToWater.tir, false);
  assert.ok(airToWater.r < 85);
});

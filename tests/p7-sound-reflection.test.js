'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p7-sound-reflection'] });
const model = KL.widgets['p7-sound-reflection/echo-lab'].model;

test('echo travel has two legs for a source beside the listener', () => {
  const result = model.measure(6, 'hard');
  assert.equal(result.path, 12);
  assert.equal(result.delayMs, 12000 / 343);
});

test('distance changes arrival time independently from the wall reflection fraction', () => {
  const near = model.measure(6, 'hard');
  const far = model.measure(30, 'hard');

  assert.ok(Math.abs(far.delayMs - 5 * near.delayMs) < 1e-9);
  assert.equal(near.returnFraction, far.returnFraction);
  assert.ok(near.delayMs < 60 && far.delayMs > 60);
});

test('a panel weakens the modeled return without changing the path or delay', () => {
  const hard = model.measure(30, 'hard');
  const panel = model.measure(30, 'panel');

  assert.equal(panel.path, hard.path);
  assert.equal(panel.delayMs, hard.delayMs);
  assert.ok(panel.returnFraction > 0 && panel.returnFraction < hard.returnFraction && hard.returnFraction < 1);
});

test('the lesson includes the model comparisons and enough practice and review', () => {
  const steps = KL.lessons['p7-sound-reflection'].steps;
  const scoredQuestions = [...steps.practice.questions, ...steps.apply.questions];

  assert.equal(scoredQuestions.length, 10);
  assert.equal(steps.review.cards.length, 8);
  assert.deepEqual(Array.from(steps.explore.tasks, (task) => task.id), ['compare-distance', 'compare-panel']);
});

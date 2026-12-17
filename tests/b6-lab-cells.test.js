'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b6-lab-cells';

test('b6-lab-cells: model.slideSteps returns 5 textbook steps in order', () => {
  const KL = load({ lessons: [ID] }).KL;
  const widget = KL.widgets['b6-lab-cells/slide-steps'];
  assert.ok(widget && widget.model, 'widget model must exist');

  const steps = Array.from(widget.model.slideSteps());
  assert.equal(steps.length, 5);
  assert.deepEqual(steps.map(s => s.id), ['peel', 'mount', 'cover', 'blot', 'focus']);
});

test('b6-lab-cells: evaluateOrder and swapOrder work deterministically', () => {
  const KL = load({ lessons: [ID] }).KL;
  const m = KL.widgets['b6-lab-cells/slide-steps'].model;

  const canonical = Array.from(m.slideSteps()).map(s => s.id);
  const full = m.evaluateOrder(canonical);
  assert.equal(full.correctCount, 5);
  assert.equal(full.allCorrect, true);

  const swapped = Array.from(m.swapOrder(canonical, 0, 1));
  assert.equal(swapped[0], 'mount');
  assert.equal(swapped[1], 'peel');
  assert.equal(m.evaluateOrder(swapped).correctCount, 3);
  assert.equal(m.evaluateOrder(Array.from(m.DEFAULT_SHUFFLED)).allCorrect, false);
});

test('b6-lab-cells: lesson structure, connect figure, safety warning, and non-open count >= 9', () => {
  const KL = load({ lessons: [ID] }).KL;
  const lesson = KL.lessons[ID];
  assert.ok(lesson && lesson.steps);

  const warnings = lesson.steps.why.blocks.filter(b => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warnings.length >= 1, 'must include lab safety warning');

  const whyChecks = lesson.steps.why.blocks.filter(b => b.type === 'check');
  const prac = lesson.steps.practice.questions;
  const appNonOpen = lesson.steps.apply.questions.filter(q => q.type !== 'open');
  assert.ok(whyChecks.length + prac.length + appNonOpen.length >= 9, 'must have at least 9 non-open questions');

  const conn = prac.find(q => q.kind === 'connect');
  assert.ok(conn && conn.figure && conn.figure.svg.includes('<svg'), 'must have connect question with SVG');
  assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'p6-magnifier-microscope'));
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b6-lab-field';

test('b6-lab-field: model.classify maps dichotomous answers to all 4 plant groups', () => {
  const KL = load({ lessons: [ID] }).KL;
  const w = KL.widgets['b6-lab-field/plant-key'];
  assert.ok(w && w.model && typeof w.model.classify === 'function');

  assert.equal(w.model.classify({ hasVascular: false }).group, 'moss');
  assert.equal(w.model.classify({ hasVascular: true, hasSeeds: false }).group, 'fern');
  assert.equal(w.model.classify({ hasVascular: true, hasSeeds: true, hasFlowerFruit: false }).group, 'gymnosperm');
  assert.equal(w.model.classify({ hasVascular: true, hasSeeds: true, hasFlowerFruit: true }).group, 'angiosperm');
  assert.equal(w.model.classify({}).group, 'pending');
});

test('b6-lab-field: lesson structure, safety callout, connect figure, and non-open count >= 9', () => {
  const KL = load({ lessons: [ID] }).KL;
  const lesson = KL.lessons[ID];
  assert.ok(lesson && lesson.steps);

  const warnings = lesson.steps.why.blocks.filter(b => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warnings.length >= 1, 'must include field safety warning');

  const whyChecks = lesson.steps.why.blocks.filter(b => b.type === 'check');
  const prac = lesson.steps.practice.questions;
  const appNonOpen = lesson.steps.apply.questions.filter(q => q.type !== 'open');
  assert.ok(whyChecks.length + prac.length + appNonOpen.length >= 9, 'must have >= 9 non-open questions');

  const conn = prac.find(q => q.kind === 'connect');
  assert.ok(conn && conn.figure && conn.figure.svg.includes('<svg'), 'must have connect question with SVG');
  assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-plants'));
  assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-animals'));
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b6-lab-microbes';

test('b6-lab-microbes: model.yoghurt classifies temperature and incubation time accurately', () => {
  const KL = load({ lessons: [ID] }).KL;
  const w = KL.widgets['b6-lab-microbes/yoghurt-lab'];
  assert.ok(w && w.model && typeof w.model.yoghurt === 'function');

  assert.equal(w.model.yoghurt(50, 11).status, 'good');
  assert.equal(w.model.yoghurt(50, 10).status, 'good');
  assert.equal(w.model.yoghurt(50, 12).status, 'good');
  assert.equal(w.model.yoghurt(80, 10).status, 'killed');
  assert.equal(w.model.yoghurt(30, 11).status, 'cold');
  assert.equal(w.model.yoghurt(50, 6).status, 'short');
  assert.equal(w.model.yoghurt(50, 18).status, 'sour');
});

test('b6-lab-microbes: lesson structure, safety callout, connect figure, and non-open count >= 9', () => {
  const KL = load({ lessons: [ID] }).KL;
  const lesson = KL.lessons[ID];
  assert.ok(lesson && lesson.steps);

  const warnings = lesson.steps.why.blocks.filter(b => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warnings.length >= 1, 'must include hot-water and mold safety warning');

  const whyChecks = lesson.steps.why.blocks.filter(b => b.type === 'check');
  const prac = lesson.steps.practice.questions;
  const appNonOpen = lesson.steps.apply.questions.filter(q => q.type !== 'open');
  assert.ok(whyChecks.length + prac.length + appNonOpen.length >= 9, 'must have >= 9 non-open questions');

  const conn = prac.find(q => q.kind === 'connect');
  assert.ok(conn && conn.figure && conn.figure.svg.includes('<svg'), 'must have connect question with SVG');
  assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-bacteria'));
  assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-protists-fungi'));
});

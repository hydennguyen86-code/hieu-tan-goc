/* Unit tests for Grade 8 Biology Cluster 1: b8-excretion and b8-nerves-senses. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function setup() {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  ['js/skill-map.js', 'js/today.js'].forEach(env.run);
  return env;
}

test('b8-excretion model: pathway order, filtration rules and hydration risk', () => {
  const { KL } = setup();
  const M = KL.widgets['b8-excretion/kidney-lab'].model;
  assert.deepEqual([...M.pathOrder()], ['kidney', 'ureter', 'bladder', 'urethra']);
  assert.equal(M.passesFilter('rbc'), false);
  assert.equal(M.passesFilter('protein'), false);
  assert.equal(M.passesFilter('water'), true);
  assert.equal(M.passesFilter('glucose'), true);
  assert.equal(M.passesFilter('urea'), true);
  assert.equal(M.passesFilter('salt'), true);
  assert.equal(M.hydration('low').risk, 'high');
  assert.equal(M.hydration('enough').risk, 'low');
  assert.ok(M.hydration('low').crystals > M.hydration('enough').crystals);
});

test('b8-nerves-senses model: signal path, ear path and eye focus positions', () => {
  const { KL } = setup();
  const M = KL.widgets['b8-nerves-senses/signal-lab'].model;
  assert.deepEqual([...M.signalOrder()], ['receptor', 'sensory', 'cns', 'motor', 'effector']);
  assert.deepEqual([...M.earOrder()], ['outer', 'middle', 'inner', 'brain']);
  assert.ok(M.eyeState('myopia').focusX < M.eyeState('normal').focusX);
  assert.equal(M.eyeState('myopia_fix').focusX, M.eyeState('normal').focusX);
  assert.equal(M.eyeState('myopia_fix').lens, 'concave');
  assert.equal(M.eyeState('hyperopia_fix').lens, 'convex');
});

test('Cluster 1 lessons: every question belongs to one sinhhoc8 skill and has a separate re-check question', () => {
  const { KL } = setup();
  const T = KL.today;
  const skills = T.SKILLS.filter((s) => s.course === 'sinhhoc8');
  for (const id of ['b8-excretion', 'b8-nerves-senses']) {
    const { why, practice, apply } = KL.lessons[id].steps;
    const expected = why.blocks.filter((b) => b.question).map((b) => b.question.id)
      .concat(practice.questions.concat(apply.questions).map((q) => q.id));
    const actual = skills.filter((s) => s.lesson === id).flatMap((s) => s.qs);
    assert.deepEqual(actual.sort(), expected.sort(), id);
  }
  for (const sk of skills) {
    assert.ok(T.poolOf(sk).length >= 3, sk.id + ' needs >= 3 questions');
    assert.ok(T.poolOf(sk).length > T.practiceCount(sk), sk.id + ' needs a separate re-check question');
  }
  const p8 = { grade: 8, lessons: {}, mistakes: [], cards: {} };
  assert.deepEqual([...T.coursesOf(p8)], ['toan8', 'hoahoc8', 'vatly8', 'sinhhoc8']);
  assert.ok(T.placementPlan('sinhhoc8').length >= 4);
});

/* Unit tests for Grade 8 Biology Cluster 3: b8-populations-communities and b8-environment. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function setup() {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  ['js/skill-map.js', 'js/today.js'].forEach(env.run);
  return env;
}

test('b8-populations-communities model: density math, scenario classification and biome diversity order', () => {
  const { KL } = setup();
  const M = KL.widgets['b8-populations-communities/ecology-lab'].model;
  assert.equal(M.density(3000, 750), 4);
  assert.equal(M.density(11250, 15), 750);
  assert.equal(M.classifyScenario('lotus'), 'population');
  assert.equal(M.classifyScenario('pond_fish'), 'community');
  assert.equal(M.classifyScenario('cabbage'), 'population');
  assert.equal(M.classifyScenario('forest'), 'community');
  assert.deepEqual([...M.diversityOrder()], ['tropical', 'temperate', 'grassland', 'desert']);
});

test('b8-environment model: biological control states, impact chains and best protection actions', () => {
  const { KL } = setup();
  const M = KL.widgets['b8-environment/balance-lab'].model;
  assert.equal(M.controlState('balanced').stable, true);
  assert.equal(M.controlState('no_predator').stable, false);
  assert.equal(M.controlState('no_predator').harePeak, 'outbreak_then_crash');
  assert.ok(M.impactOf('forest'));
  assert.ok(M.impactOf('water'));
  assert.ok(M.impactOf('air'));
  assert.equal(M.bestAction('river'), 'treat');
  assert.equal(M.bestAction('energy'), 'solar');
  assert.equal(M.bestAction('wildlife'), 'protect');
});

test('Cluster 3 lessons: every question belongs to one sinhhoc8 skill and persists wrong->right progress on reload', () => {
  const env = setup();
  const { KL } = env;
  const T = KL.today;
  const skills = T.SKILLS.filter((s) => s.course === 'sinhhoc8');
  for (const id of ['b8-populations-communities', 'b8-environment']) {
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
  // Verify wrong attempt -> retry right -> save -> reload persistence via KL.store
  const p = KL.store.createProfile('Binh', 8);
  KL.store.setActive(p.id);
  const rec = KL.store.lessonRec(p, 'b8-environment');
  rec.answers['b8-en-p1'] = { ok: false, tries: 1 };
  p.mistakes.push({ lesson: 'b8-environment', q: 'b8-en-p1', t: KL.now().toISOString() });
  rec.answers['b8-en-p1'] = { ok: true, tries: 2 };
  rec.stepsDone = ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'];
  rec.passed = true;
  KL.store.save();
  KL.store.load();
  const reloaded = KL.store.profile(p.id);
  assert.equal(reloaded.lessons['b8-environment'].passed, true);
  assert.equal(reloaded.lessons['b8-environment'].answers['b8-en-p1'].ok, true);
  assert.equal(reloaded.mistakes.length, 1);
});

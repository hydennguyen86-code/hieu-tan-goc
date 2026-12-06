/* Unit tests for Grade 8 Biology Cluster 2: b8-hormones and b8-skin-temperature. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function setup() {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  ['js/skill-map.js', 'js/today.js'].forEach(env.run);
  return env;
}

test('b8-hormones model: 5 glands, nervous vs hormonal traits and glucose balance', () => {
  const { KL } = setup();
  const M = KL.widgets['b8-hormones/endocrine-lab'].model;
  assert.deepEqual([...M.glandIds()], ['pituitary', 'thyroid', 'adrenal', 'pancreas', 'gonads']);
  assert.equal(M.signalInfo('nervous').speed, 'fast');
  assert.equal(M.signalInfo('hormonal').path, 'blood');
  assert.equal(M.signalInfo('hormonal').duration, 'long');
  assert.equal(M.glucoseState('high').hormone, 'insulin');
  assert.equal(M.glucoseState('high').liverAction, 'store_glycogen');
  assert.equal(M.glucoseState('low').hormone, 'glucagon');
  assert.equal(M.glucoseState('low').liverAction, 'release_glucose');
});

test('b8-skin-temperature model: 3 layers, hot vs cold reflexes and clean skin defense', () => {
  const { KL } = setup();
  const M = KL.widgets['b8-skin-temperature/thermo-lab'].model;
  assert.deepEqual([...M.layerOrder()], ['epidermis', 'dermis', 'fat']);
  assert.equal(M.thermoState('hot').capillaries, 'dilated');
  assert.equal(M.thermoState('hot').sweat, true);
  assert.equal(M.thermoState('cold').capillaries, 'constricted');
  assert.equal(M.thermoState('cold').shiver, true);
  assert.ok(M.cleanliness('clean').bacteriaKilledPct > M.cleanliness('dirty').bacteriaKilledPct);
});

test('Cluster 2 lessons: every question belongs to one sinhhoc8 skill and persists wrong->right progress on reload', () => {
  const env = setup();
  const { KL } = env;
  const T = KL.today;
  const skills = T.SKILLS.filter((s) => s.course === 'sinhhoc8');
  for (const id of ['b8-hormones', 'b8-skin-temperature']) {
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
  const p = KL.store.createProfile('An', 8);
  KL.store.setActive(p.id);
  const rec = KL.store.lessonRec(p, 'b8-hormones');
  rec.answers['b8-hm-p1'] = { ok: false, tries: 1 };
  p.mistakes.push({ lesson: 'b8-hormones', q: 'b8-hm-p1', t: KL.now().toISOString() });
  rec.answers['b8-hm-p1'] = { ok: true, tries: 2 };
  rec.stepsDone = ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'];
  rec.passed = true;
  KL.store.save();
  KL.store.load();
  const reloaded = KL.store.profile(p.id);
  assert.equal(reloaded.lessons['b8-hormones'].passed, true);
  assert.equal(reloaded.lessons['b8-hormones'].answers['b8-hm-p1'].ok, true);
  assert.equal(reloaded.mistakes.length, 1);
});

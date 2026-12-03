'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function setup() {
  const env = load({ lessons: ['m3-mul-div'], now: '2026-12-02T10:00:00' });
  env.run('js/quick-gold.js');
  const { KL } = env;
  const profile = KL.store.createProfile('Bé', 3);
  const awards = [];
  KL.quickGold.onAward((info) => awards.push(info));
  return { KL, profile, awards };
}

function anyQuestion(KL) {
  return KL.mastery.scoredQuestions(KL.lessons['m3-mul-div']);
}

test('quick gold: each finished question gives one medal right away, once', () => {
  const { KL, profile, awards } = setup();
  const [q] = anyQuestion(KL);
  KL.mastery.recordAnswer(profile, 'm3-mul-div', 'answers', q.id, { first: false, tries: 1, done: false });
  assert.equal(awards.length, 0, 'a wrong try gives nothing');
  KL.mastery.recordAnswer(profile, 'm3-mul-div', 'answers', q.id, { first: false, tries: 2, done: true });
  assert.equal(awards.length, 1);
  KL.mastery.recordAnswer(profile, 'm3-mul-div', 'answers', q.id, { first: false, tries: 3, done: true });
  assert.equal(awards.length, 1, 'no second medal for the same question');
  assert.equal(KL.quickGold.today(profile), 1);
});

test('quick gold: why-step checks and finished steps give medals', () => {
  const { KL, profile, awards } = setup();
  KL.mastery.recordAnswer(profile, 'm3-mul-div', 'checks', 'w1', { first: true, tries: 1, done: true });
  KL.mastery.stepDone(profile, 'm3-mul-div', 'hook');
  KL.mastery.stepDone(profile, 'm3-mul-div', 'hook');
  assert.deepEqual(awards.map((a) => a.kind), ['question', 'step']);
  assert.equal(awards[0].why, true);
  assert.equal(KL.quickGold.forLesson(profile, 'm3-mul-div'), 2);
});

test('quick gold: redo only pays for answers right on the first try', () => {
  const { KL, profile, awards } = setup();
  const [q1, q2] = anyQuestion(KL);
  KL.mastery.recordAnswer(profile, 'm3-mul-div', 'answers', q1.id, { first: true, tries: 1, done: true });
  KL.mastery.recordAnswer(profile, 'm3-mul-div', 'answers', q2.id, { first: true, tries: 1, done: true });
  KL.mastery.redoQuestions(profile, 'm3-mul-div');
  awards.length = 0;
  KL.mastery.recordAnswer(profile, 'm3-mul-div', 'answers', q1.id, { first: true, tries: 1, done: true });
  KL.mastery.recordAnswer(profile, 'm3-mul-div', 'answers', q2.id, { first: false, tries: 2, done: true });
  assert.equal(awards.length, 1);
  assert.equal(KL.quickGold.forLesson(profile, 'm3-mul-div'), 2, 'redo medals do not inflate the lesson counter');
  assert.equal(KL.quickGold.today(profile), 3);
});

test('quick gold: medals survive save and reload, and possible() counts steps and questions', () => {
  const { KL, profile } = setup();
  KL.mastery.stepDone(profile, 'm3-mul-div', 'hook');
  KL.store.save();
  KL.store.load();
  const again = KL.store.profiles().find((x) => x.id === profile.id);
  assert.equal(KL.quickGold.forLesson(again, 'm3-mul-div'), 1);
  const lesson = KL.lessons['m3-mul-div'];
  const checks = lesson.steps.why.blocks.filter((b) => b.type === 'check').length;
  assert.equal(KL.quickGold.possible('m3-mul-div'), 7 + checks + KL.mastery.scoredQuestions(lesson).length);
});

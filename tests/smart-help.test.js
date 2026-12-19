/* [AD · C2] Unit tests for KL.smartHelp (js/smart-help.js):
 * deterministic skill-matched figure, lab, step-by-step hints, non-spoiling similar question, and verified-first video order.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function setup() {
  const env = load({ lessons: ['m3-mul-div', 'm3-perimeter-area', 'm7-proportional', 'm7-rational', 'p7-friction'] });
  pathScripts().forEach(env.run);
  env.run('js/smart-help.js');
  return env;
}

test('C2: smartHelp returns structured in-app help for Toán 3 & Toán 7 pilot questions without spoiling answers', () => {
  const { KL } = setup();
  const p3 = KL.store.profile('p3');
  const q3 = KL.lessons['m3-mul-div'].steps.practice.questions[0];
  const pl3 = KL.smartHelp.plan(q3, { track: { profile: p3, lessonId: 'm3-mul-div' } });
  assert.ok(pl3 && pl3.skill && pl3.skill.course === 'toan3');
  assert.ok(pl3.figure, 'Toán 3 question resolves a relevant explanation/summary figure');
  assert.ok(pl3.hints.length > 0, 'Toán 3 question resolves step-by-step hints');
  assert.ok(pl3.similar && pl3.similar.q && pl3.similar.q.id !== q3.id, 'similar question differs from current question');
  // Must not spoil an unanswered scored question of the same lesson
  const scored3 = new Set(KL.mastery.scoredQuestions(KL.lessons['m3-mul-div']).map((x) => x.id));
  if (pl3.similar.lessonId === 'm3-mul-div' && !pl3.similar.generated) {
    assert.equal(scored3.has(pl3.similar.q.id), false, 'never spoils an unanswered scored practice/apply question');
  }

  // Toán 7 question prefers generated similar question (KL.gen) when available
  const p7 = KL.store.profile('p7');
  const q7 = KL.lessons['m7-rational'].steps.practice.questions[0];
  const pl7 = KL.smartHelp.plan(q7, { track: { profile: p7, lessonId: 'm7-rational' } });
  assert.ok(pl7 && pl7.skill && pl7.skill.course === 'toan7');
  assert.ok(pl7.similar && pl7.similar.q, 'Toán 7 question resolves a similar practice question');
});

test('C2: smartHelp returns null for non-pilot subjects and never attaches a random lab', () => {
  const { KL } = setup();
  const p7 = KL.store.profile('p7');
  const qPhys = KL.lessons['p7-friction'].steps.practice.questions[0];
  assert.equal(KL.smartHelp.plan(qPhys, { track: { profile: p7, lessonId: 'p7-friction' } }), null);

  // When KL.labs exists with an unrelated lab, pickLab must NOT pick it
  KL.labs = { all: () => [{ id: 'm7-parallel', lesson: 'm7-parallel', skill: 'par-test' }] };
  const qProp = KL.lessons['m7-proportional'].steps.practice.questions[0];
  const plProp = KL.smartHelp.plan(qProp, { track: { profile: p7, lessonId: 'm7-proportional' } });
  assert.ok(plProp);
  assert.equal(plProp.lab, null, 'unrelated lab in same subject is never attached');
});

test('C2: sortVideos puts verified Vietnamese videos ahead of search links', () => {
  const { KL } = setup();
  const sorted = KL.smartHelp.sortVideos([
    { kind: 'search', lang: 'vi', url: 'https://www.youtube.com/results?search_query=a' },
    { kind: 'video', lang: 'en', verified: '2026-12-16', url: 'https://www.youtube.com/watch?v=12345678901' },
    { kind: 'video', lang: 'vi', verified: '2026-12-16', url: 'https://www.youtube.com/watch?v=abcdefghijk' }
  ]);
  assert.equal(sorted[0].kind, 'video');
  assert.equal(sorted[0].lang, 'vi');
  assert.equal(sorted[1].kind, 'video');
  assert.equal(sorted[2].kind, 'search');
});

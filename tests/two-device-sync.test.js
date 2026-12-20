'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function loadWithSync() {
  const env = load({ lessons: false });
  const c = env.ctx;
  c.window = c;
  c.location = { protocol: 'file:', origin: 'null', hash: '#/' };
  c.localStorage = env.KL.store.backend;
  c.addEventListener = function () {};
  c.setInterval = function () { return 0; };
  c.clearTimeout = function () {};
  c.setTimeout = function () { return 0; };
  c.document = {
    hidden: false, addEventListener: function () {},
    querySelector: function () { return null; }, querySelectorAll: function () { return []; },
    body: { appendChild: function () {} }
  };
  c.KL.ui = { h: function () { return {}; }, bi: function () { return {}; }, clear: function () { return { appendChild: function () {} }; }, icon: function () { return {}; } };
  c.KL.views = { home: function () {}, lesson: function () {}, parent: function () {} };
  env.run('js/gold-sync.js');
  return env;
}

function makeProfile(KL) {
  const s = KL.store.defaultState();
  return JSON.parse(JSON.stringify(s.profiles.p3));
}

test('D6.2: mergeProgress auto-merges different today.labs, lessons, cards, mistakes, days (no double-count), and badges', () => {
  const { KL } = loadWithSync();

  const base = makeProfile(KL);
  base.days['2026-12-20'] = { steps: 1, lessons: 0, reviews: 0 };
  base.log = [{ t: '2026-12-20T08:00:00.000Z', type: 'step', lesson: 'm3-mul-div' }];

  const dev1 = JSON.parse(JSON.stringify(base));
  dev1.lessons['m3-mul-div'] = { status: 'done', passed: true, best: 1, stepsDone: ['hook'], checks: {}, answers: { q1: { first: true, tries: 1, done: true } }, history: {}, tasks: {} };
  dev1.today = { labs: { 'm3-measure': { done: true, first: true } } };
  dev1.cards['m3-mul-div:c1'] = { lessonId: 'm3-mul-div', seen: 1, fsrs: { due: '2026-12-23T00:00:00Z' } };
  dev1.days['2026-12-20'].steps = 2;
  dev1.log.push({ t: '2026-12-20T08:05:00.000Z', type: 'step', lesson: 'm3-mul-div' });
  dev1.badges = { streak3: '2026-12-20' };

  const dev2 = JSON.parse(JSON.stringify(base));
  dev2.lessons['m3-clock'] = { status: 'in_progress', passed: false, best: 0, stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {} };
  dev2.today = { labs: { 'tc-m3-measure': { done: true, first: true } } };
  dev2.mistakes.push({ lesson: 'm3-clock', q: 'q2', t: '2026-12-20T08:06:00.000Z' });
  dev2.days['2026-12-20'].steps = 3;
  dev2.log.push({ t: '2026-12-20T08:06:00.000Z', type: 'step', lesson: 'm3-clock' });

  const merged = JSON.parse(JSON.stringify(KL.goldSync.mergeProgress(base, dev1, dev2)));
  assert.ok(merged, 'disjoint changes across lessons, today.labs, cards, mistakes, days, badges must auto-merge');
  assert.equal(merged.lessons['m3-mul-div'].passed, true);
  assert.equal(merged.lessons['m3-clock'].status, 'in_progress');
  assert.equal(merged.today.labs['m3-measure'].done, true);
  assert.equal(merged.today.labs['tc-m3-measure'].done, true);
  assert.ok(merged.cards['m3-mul-div:c1']);
  assert.equal(merged.mistakes.length, 1);
  assert.equal(merged.days['2026-12-20'].steps, 4, 'days.steps = 1 + (2-1) + (3-1) = 4, no double-count');
  assert.equal(merged.badges.streak3, '2026-12-20');
});

test('D6.2: mergeProgress returns null (conflict -> keep both) when both devices edit same lab or same lesson differently', () => {
  const { KL } = loadWithSync();

  const base = makeProfile(KL);
  const d1 = JSON.parse(JSON.stringify(base));
  const d2 = JSON.parse(JSON.stringify(base));
  d1.today = { labs: { 'm3-measure': { done: true, tries: 1 } } };
  d2.today = { labs: { 'm3-measure': { done: false, tries: 2 } } };
  assert.equal(KL.goldSync.mergeProgress(base, d1, d2), null, 'same labId edited differently must conflict, not overwrite');

  const l1 = JSON.parse(JSON.stringify(base));
  const l2 = JSON.parse(JSON.stringify(base));
  l1.lessons['m3-mul-div'] = { status: 'done', passed: true, best: 1, stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {} };
  l2.lessons['m3-mul-div'] = { status: 'in_progress', passed: false, best: 0.5, stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {} };
  assert.equal(KL.goldSync.mergeProgress(base, l1, l2), null, 'same lesson edited differently must conflict');
});

test('D6.2: intentional resetLesson on one device is NOT resurrected when other device did not touch that lesson', () => {
  const { KL } = loadWithSync();

  const base = makeProfile(KL);
  base.lessons['m3-mul-div'] = { status: 'done', passed: true, best: 1, stepsDone: ['hook'], checks: {}, answers: { q1: { first: true, done: true, tries: 1 } }, history: {}, tasks: {} };

  const devReset = JSON.parse(JSON.stringify(base));
  delete devReset.lessons['m3-mul-div'];

  const devOther = JSON.parse(JSON.stringify(base));
  devOther.lessons['m3-clock'] = { status: 'in_progress', passed: false, best: 0, stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {} };

  const merged = JSON.parse(JSON.stringify(KL.goldSync.mergeProgress(base, devOther, devReset)));
  assert.ok(merged, 'resetLesson on untouched lesson must merge cleanly');
  assert.equal(merged.lessons['m3-mul-div'], undefined, 'reset lesson must stay deleted (never resurrected)');
  assert.ok(merged.lessons['m3-clock'], 'other lesson progress must be preserved');
});

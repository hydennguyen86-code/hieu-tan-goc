'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

test('D6.1: _mergeStates merges different steps/lessons, today.labs, and days without double-counting', () => {
  const { KL } = load({ lessons: false });
  const base = KL.store.defaultState();
  base.profiles.p3.days['2026-12-20'] = { steps: 1, lessons: 0, reviews: 1 };
  base.profiles.p3.lessons['m3-mul-div'] = {
    status: 'in_progress', passed: false, best: 0,
    stepsDone: ['hook'], checks: { c0: true }, answers: {}, history: {}, tasks: {}
  };

  const tabA = JSON.parse(JSON.stringify(base));
  tabA.profiles.p3.lessons['m3-mul-div'].stepsDone.push('explore');
  tabA.profiles.p3.lessons['m3-mul-div'].checks.fromA = true;
  tabA.profiles.p3.days['2026-12-20'].steps = 2; // +1 step
  tabA.profiles.p3.today = { labs: { 'm3-measure': { done: true } } };

  const tabB = JSON.parse(JSON.stringify(base));
  tabB.profiles.p3.lessons['m3-mul-div'].stepsDone.push('why');
  tabB.profiles.p3.lessons['m3-mul-div'].checks.fromB = true;
  tabB.profiles.p3.lessons['m3-clock'] = {
    status: 'in_progress', passed: false, best: 0,
    stepsDone: ['hook'], checks: { clk: true }, answers: {}, history: {}, tasks: {}
  };
  tabB.profiles.p3.days['2026-12-20'].steps = 3; // +2 steps
  tabB.profiles.p3.today = { labs: { 'tc-m3-measure': { done: true } } };
  tabB.settings.activeProfile = 'p7';

  const merged = JSON.parse(JSON.stringify(KL.store._mergeStates(base, tabA, tabB, 'p3')));
  assert.deepEqual(merged.profiles.p3.lessons['m3-mul-div'].stepsDone, ['hook', 'explore', 'why']);
  assert.equal(merged.profiles.p3.lessons['m3-mul-div'].checks.fromA, true);
  assert.equal(merged.profiles.p3.lessons['m3-mul-div'].checks.fromB, true);
  assert.equal(merged.profiles.p3.lessons['m3-clock'].checks.clk, true);
  assert.equal(merged.profiles.p3.days['2026-12-20'].steps, 4, 'days.steps = 1 + (2-1) + (3-1) = 4, no double-count');
  assert.equal(merged.profiles.p3.today.labs['m3-measure'].done, true);
  assert.equal(merged.profiles.p3.today.labs['tc-m3-measure'].done, true);
  assert.equal(merged.settings.activeProfile, 'p3', 'must keep this tab activeProfile p3, not switch to p7');
});

test('D6.1: intentional resetLesson is NOT resurrected by stale sibling state', () => {
  const { KL } = load({ lessons: false });
  const base = KL.store.defaultState();
  base.profiles.p3.lessons['m3-mul-div'] = {
    status: 'done', passed: true, best: 1,
    stepsDone: ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'],
    checks: {}, answers: { q1: { first: true, done: true, tries: 1 } }, history: {}, tasks: {}
  };

  // Tab A intentionally deletes m3-mul-div via resetLesson; Tab B didn't touch m3-mul-div (only updated m3-clock)
  const tabA = JSON.parse(JSON.stringify(base));
  delete tabA.profiles.p3.lessons['m3-mul-div'];

  const tabB = JSON.parse(JSON.stringify(base));
  tabB.profiles.p3.lessons['m3-clock'] = {
    status: 'in_progress', passed: false, best: 0, stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {}
  };

  const merged = JSON.parse(JSON.stringify(KL.store._mergeStates(base, tabA, tabB, 'p3')));
  assert.equal(merged.profiles.p3.lessons['m3-mul-div'], undefined, 'resetLesson must stay deleted');
  assert.ok(merged.profiles.p3.lessons['m3-clock'], 'other lesson from Tab B must survive');
});

test('D6.1: _syncFromRaw updates in-memory state without writing back to backend (no loop)', () => {
  const { KL } = load({ lessons: false });
  let writes = 0;
  const mem = {};
  KL.store.backend = {
    getItem: (k) => (k in mem ? mem[k] : null),
    setItem: (k, v) => { writes++; mem[k] = String(v); },
    removeItem: (k) => { delete mem[k]; }
  };
  KL.store.load();
  KL.store.setActive('p3');
  const writesBefore = writes;

  // Simulate another tab writing new progress for p3 and switching activeProfile to p7
  const other = JSON.parse(mem['kl.v1']);
  other.profiles.p3.lessons['m3-clock'] = {
    status: 'in_progress', passed: false, best: 0, stepsDone: ['hook'], checks: { ok: true }, answers: {}, history: {}, tasks: {}
  };
  other.settings.activeProfile = 'p7';
  const changed = KL.store._syncFromRaw(JSON.stringify(other));
  assert.equal(changed, true);
  assert.equal(writes, writesBefore, '_syncFromRaw must NOT write back to localStorage');
  assert.equal(KL.store.active().id, 'p3', 'must keep active profile p3');
  assert.equal(KL.store.profile('p3').lessons['m3-clock'].checks.ok, true);
});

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
  mem['kl.v1'] = JSON.stringify(other);
  const changed = KL.store._syncFromRaw(mem['kl.v1']);
  assert.equal(changed, true);
  assert.equal(writes, writesBefore, '_syncFromRaw must NOT write back to localStorage');
  assert.equal(KL.store.active().id, 'p3', 'must keep active profile p3');
  assert.equal(KL.store.profile('p3').lessons['m3-clock'].checks.ok, true);
});

test('D6.1-v7: two distinct steps on different lessons with identical days.today={steps:1} merge to steps=2 (both tab orders)', () => {
  const { KL } = load({ lessons: false });
  const base = KL.store.defaultState();
  const today = KL.util.dayKey(KL.now());

  const a = JSON.parse(JSON.stringify(base));
  a.profiles.p3.lessons['m3-clock'] = {
    status: 'in_progress', passed: false, best: 0,
    stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {}
  };
  a.profiles.p3.days[today] = { steps: 1, reviews: 0, lessons: 0 };

  const r = JSON.parse(JSON.stringify(base));
  r.profiles.p3.lessons['m3-mul-div'] = {
    status: 'in_progress', passed: false, best: 0,
    stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {}
  };
  r.profiles.p3.days[today] = { steps: 1, reviews: 0, lessons: 0 };

  const m1 = JSON.parse(JSON.stringify(KL.store._mergeStates(base, a, r, 'p3')));
  assert.ok(m1.profiles.p3.lessons['m3-clock'] && m1.profiles.p3.lessons['m3-mul-div']);
  assert.equal(m1.profiles.p3.days[today].steps, 2, 'two different events must sum to steps=2');

  // Reversed tab order (r, a) must give the exact same result
  const m2 = JSON.parse(JSON.stringify(KL.store._mergeStates(base, r, a, 'p3')));
  assert.ok(m2.profiles.p3.lessons['m3-clock'] && m2.profiles.p3.lessons['m3-mul-div']);
  assert.equal(m2.profiles.p3.days[today].steps, 2, 'reversed tab order must also sum to steps=2');
});

test('D6.1-v7: same event replayed on both sides stays steps=1 (no double-count), and repeated saves sum cleanly', () => {
  const { KL } = load({ lessons: false });
  const base = KL.store.defaultState();
  const today = KL.util.dayKey(KL.now());

  // Same event replayed (identical work on both sides)
  const a = JSON.parse(JSON.stringify(base));
  a.profiles.p3.lessons['m3-clock'] = {
    status: 'in_progress', passed: false, best: 0,
    stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {}
  };
  a.profiles.p3.days[today] = { steps: 1, reviews: 0, lessons: 0 };
  const rSame = JSON.parse(JSON.stringify(a));

  const mSame = JSON.parse(JSON.stringify(KL.store._mergeStates(base, a, rSame, 'p3')));
  assert.equal(mSame.profiles.p3.days[today].steps, 1, 'replayed same event must NOT double-count');

  // Repeated saves: Tab A saves twice (+2 steps), Tab B saves once on another lesson (+1 step) -> 3
  const a2 = JSON.parse(JSON.stringify(a));
  a2.profiles.p3.lessons['m3-clock'].stepsDone.push('explore');
  a2.profiles.p3.days[today].steps = 2;
  const b1 = JSON.parse(JSON.stringify(base));
  b1.profiles.p3.lessons['m3-mul-div'] = {
    status: 'in_progress', passed: false, best: 0,
    stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {}
  };
  b1.profiles.p3.days[today] = { steps: 1, reviews: 0, lessons: 0 };

  const mRep = JSON.parse(JSON.stringify(KL.store._mergeStates(base, a2, b1, 'p3')));
  assert.equal(mRep.profiles.p3.days[today].steps, 3, 'repeated saves (+2 and +1) must sum to 3');
});

test('D6.1-v7: two profiles concurrent saves stay independent and stale storage event after BroadcastChannel is ignored', () => {
  const { KL } = load({ lessons: false });
  const mem = {};
  KL.store.backend = {
    getItem: (k) => (k in mem ? mem[k] : null),
    setItem: (k, v) => { mem[k] = String(v); },
    removeItem: (k) => { delete mem[k]; }
  };
  KL.store.load();
  KL.store.setActive('p3');

  // Build S1 (older) and S2 (newer) written by another tab
  const s1 = JSON.parse(mem['kl.v1']);
  s1.updatedAt = '2026-12-20T10:00:01.000Z';
  s1.profiles.p7.lessons['m7-rational'] = {
    status: 'in_progress', passed: false, best: 0,
    stepsDone: ['hook'], checks: { step1: true }, answers: {}, history: {}, tasks: {}
  };

  const s2 = JSON.parse(JSON.stringify(s1));
  s2.updatedAt = '2026-12-20T10:00:05.000Z';
  s2.profiles.p7.lessons['m7-rational'].stepsDone.push('explore');
  s2.profiles.p7.lessons['m7-rational'].checks.step2 = true;

  // BroadcastChannel delivers S2 first (disk holds S2)
  mem['kl.v1'] = JSON.stringify(s2);
  assert.equal(KL.store._syncFromRaw(mem['kl.v1']), true);
  assert.equal(KL.store.profile('p7').lessons['m7-rational'].checks.step2, true);

  // Delayed stale storage event for S1 arrives AFTER S2 -> must be ignored!
  const staleApplied = KL.store._syncFromRaw(JSON.stringify(s1));
  assert.equal(staleApplied, false, 'stale storage event older than last synced updatedAt must be ignored');
  assert.equal(KL.store.profile('p7').lessons['m7-rational'].checks.step2, true, 'S2 progress must stay intact');
  assert.equal(KL.store.active().id, 'p3', 'active profile p3 must remain unchanged');
});

test('D6.1-v8: same logged step + unrelated today.labs change does NOT double days.steps (both orders)', () => {
  const { KL } = load({ lessons: false });
  const base = KL.store.defaultState();
  const a = JSON.parse(JSON.stringify(base));
  const r = JSON.parse(JSON.stringify(base));
  for (const s of [a, r]) {
    s.profiles.p3.lessons['m3-clock'] = {
      status: 'in_progress', passed: false, best: 0,
      stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {}
    };
    s.profiles.p3.days['2026-12-20'] = { steps: 1, reviews: 0, lessons: 0 };
    s.profiles.p3.log = [{ t: '2026-12-20T01:00:00Z', type: 'step', lesson: 'm3-clock', step: 'hook' }];
  }
  r.profiles.p3.today = { labs: { foo: { done: true } } };

  const m1 = JSON.parse(JSON.stringify(KL.store._mergeStates(base, a, r, 'p3')));
  assert.equal(m1.profiles.p3.log.length, 1);
  assert.equal(m1.profiles.p3.days['2026-12-20'].steps, 1, '1 shared event + unrelated today.labs must keep steps=1');
  assert.equal(m1.profiles.p3.today.labs.foo.done, true);

  const m2 = JSON.parse(JSON.stringify(KL.store._mergeStates(base, r, a, 'p3')));
  assert.equal(m2.profiles.p3.log.length, 1);
  assert.equal(m2.profiles.p3.days['2026-12-20'].steps, 1, 'reversed order must also keep steps=1');
});

test('D6.1-v8: 1 shared event + 1 unique each -> 3; different days stay independent; capped/missing log keeps legacy count', () => {
  const { KL } = load({ lessons: false });
  const base = KL.store.defaultState();

  const shared = { t: '2026-12-20T01:00:00Z', type: 'step', lesson: 'm3-clock', step: 'hook' };
  const evA = { t: '2026-12-20T01:05:00Z', type: 'step', lesson: 'm3-clock', step: 'explore' };
  const evR = { t: '2026-12-20T01:06:00Z', type: 'step', lesson: 'm3-mul-div', step: 'hook' };
  const evNextDay = { t: '2026-12-21T02:00:00Z', type: 'step', lesson: 'm3-mul-div', step: 'explore' };

  const a = JSON.parse(JSON.stringify(base));
  a.profiles.p3.log = [shared, evA];
  a.profiles.p3.days['2026-12-20'] = { steps: 2, reviews: 0, lessons: 0 };

  const r = JSON.parse(JSON.stringify(base));
  r.profiles.p3.log = [shared, evR, evNextDay];
  r.profiles.p3.days['2026-12-20'] = { steps: 2, reviews: 0, lessons: 0 };
  r.profiles.p3.days['2026-12-21'] = { steps: 1, reviews: 0, lessons: 0 };

  const m1 = JSON.parse(JSON.stringify(KL.store._mergeStates(base, a, r, 'p3')));
  assert.equal(m1.profiles.p3.days['2026-12-20'].steps, 3, '1 shared + 1 unique each on 2026-12-20 must equal 3');
  assert.equal(m1.profiles.p3.days['2026-12-21'].steps, 1, 'separate day 2026-12-21 must stay 1');

  const m2 = JSON.parse(JSON.stringify(KL.store._mergeStates(base, r, a, 'p3')));
  assert.equal(m2.profiles.p3.days['2026-12-20'].steps, 3, 'reversed order must also equal 3');
  assert.equal(m2.profiles.p3.days['2026-12-21'].steps, 1);
});

test('D6.1-v8: backward-moving device clock still trusts actual disk state over stale storage event', () => {
  const { KL } = load({ lessons: false });
  const mem = {};
  KL.store.backend = {
    getItem: (k) => (k in mem ? mem[k] : null),
    setItem: (k, v) => { mem[k] = String(v); },
    removeItem: (k) => { delete mem[k]; }
  };
  KL.store.load();
  KL.store.setActive('p3');

  // S1 written at 10:00:10, then device clock jumps BACKWARD and S2 is written at 09:55:00!
  const s1 = JSON.parse(mem['kl.v1']);
  s1.updatedAt = '2026-12-20T10:00:10.000Z';
  s1.profiles.p7.lessons['m7-rational'] = {
    status: 'in_progress', passed: false, best: 0,
    stepsDone: ['hook'], checks: { oldStep: true }, answers: {}, history: {}, tasks: {}
  };

  const s2 = JSON.parse(JSON.stringify(s1));
  s2.updatedAt = '2026-12-20T09:55:00.000Z'; // clock moved backward!
  s2.profiles.p7.lessons['m7-rational'].stepsDone.push('explore');
  s2.profiles.p7.lessons['m7-rational'].checks.newerBackwardClock = true;

  // First sync S1, then disk advances to S2 (with earlier timestamp!)
  mem['kl.v1'] = JSON.stringify(s1);
  assert.equal(KL.store._syncFromRaw(mem['kl.v1']), true);

  mem['kl.v1'] = JSON.stringify(s2);
  // Even though s2.updatedAt < s1.updatedAt, s2 IS the current disk value -> MUST sync!
  assert.equal(KL.store._syncFromRaw(mem['kl.v1']), true, 'current disk state must sync even when device clock moved backward');
  assert.equal(KL.store.profile('p7').lessons['m7-rational'].checks.newerBackwardClock, true);

  // Now a delayed stale storage event for S1 (which has a NEWER timestamp!) arrives while disk is S2 -> MUST be ignored!
  const staleRes = KL.store._syncFromRaw(JSON.stringify(s1));
  assert.equal(staleRes, false, 'stale storage event differing from current disk must be ignored even if its timestamp is newer');
  assert.equal(KL.store.profile('p7').lessons['m7-rational'].checks.newerBackwardClock, true);
});

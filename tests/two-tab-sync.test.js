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

test('D6.1-claude: receiving tab keeps disk updatedAt, notifies listeners, and preserves unchanged object identity', () => {
  const { KL } = load({ lessons: false });
  const mem = {};
  KL.store.backend = {
    getItem: (k) => (k in mem ? mem[k] : null),
    setItem: (k, v) => { mem[k] = String(v); },
    removeItem: (k) => { delete mem[k]; }
  };
  KL.store.load();
  KL.store.setActive('p3');
  const p3Ref = KL.store.profile('p3');
  const recKeep = KL.store.lessonRec(p3Ref, 'm3-clock');
  recKeep.stepsDone.push('hook');
  KL.store.save();
  const p7Ref = KL.store.profile('p7');

  let notified = 0, lastMeta = null;
  KL.store.onChange((_, meta) => { notified++; lastMeta = meta; });

  // Other tab updates ONLY p3's m3-mul-div (leaves p7 and p3's m3-clock untouched)
  const other = JSON.parse(mem['kl.v1']);
  other.updatedAt = '2026-12-20T12:34:56.789Z';
  other.profiles.p3.lessons['m3-mul-div'] = {
    status: 'started', passed: false, best: 0,
    stepsDone: ['hook'], checks: { x: true }, answers: {}, history: {}, tasks: {}
  };
  mem['kl.v1'] = JSON.stringify(other);

  assert.equal(KL.store._syncFromRaw(mem['kl.v1']), true);
  assert.equal(KL.store.state.updatedAt, '2026-12-20T12:34:56.789Z', 'receiving tab updatedAt must match disk (no false gold-sync conflict)');
  assert.equal(notified, 1, '_syncFromRaw must notify listeners');
  assert.equal(lastMeta && lastMeta.remoteTab, true, '_syncFromRaw must pass { remoteTab: true } so gold-sync skips duplicate PUT');
  assert.equal(KL.store.profile('p7'), p7Ref, 'unchanged profile p7 must keep object identity');
  assert.equal(KL.store.profile('p3').lessons['m3-clock'], recKeep, 'unchanged lesson m3-clock must keep object identity');
});

test('D6.1-claude: store.adopt updates baseline so subsequent save does not merge stale data', () => {
  const { KL } = load({ lessons: false });
  const mem = {};
  KL.store.backend = {
    getItem: (k) => (k in mem ? mem[k] : null),
    setItem: (k, v) => { mem[k] = String(v); },
    removeItem: (k) => { delete mem[k]; }
  };
  KL.store.load();
  KL.store.setActive('p3');
  KL.store.lessonRec(KL.store.active(), 'm3-old').stepsDone.push('hook');
  KL.store.save();

  // Simulate gold-sync replacing kl.v1 directly (removing m3-old) and calling store.adopt()
  const next = JSON.parse(mem['kl.v1']);
  delete next.profiles.p3.lessons['m3-old'];
  next.updatedAt = '2026-12-20T13:00:00.000Z';
  const raw = JSON.stringify(next);
  mem['kl.v1'] = raw;
  KL.store.adopt(raw, next);

  // Subsequent save in this tab must NOT resurrect m3-old from stale baseline
  KL.store.lessonRec(KL.store.active(), 'm3-new').stepsDone.push('hook');
  KL.store.save();
  const disk = JSON.parse(mem['kl.v1']);
  assert.equal(disk.profiles.p3.lessons['m3-old'], undefined, 'adopted removal must not be resurrected');
  assert.ok(disk.profiles.p3.lessons['m3-new'], 'new lesson saved cleanly');
});

test('D6.1-claude: mistakes.fixed in-place mutation merges without duplicates; completed lesson preserves runs & completedAt', () => {
  const { KL } = load({ lessons: false });
  const base = KL.store.defaultState();
  base.profiles.p3.mistakes = [
    { t: '2026-12-20T01:00:00Z', lesson: 'm3-clock', q: 'q1', fixed: false }
  ];
  base.profiles.p3.lessons['m3-clock'] = {
    status: 'started', passed: false, best: 0, runs: 1,
    stepsDone: ['hook'], checks: {}, answers: {}, history: {}, tasks: {}
  };

  // Tab A marks mistake fixed in-place and completes lesson
  const tabA = JSON.parse(JSON.stringify(base));
  tabA.profiles.p3.mistakes[0].fixed = true;
  tabA.profiles.p3.mistakes[0].fixedAt = '2026-12-20T01:10:00Z';
  tabA.profiles.p3.lessons['m3-clock'].status = 'done';
  tabA.profiles.p3.lessons['m3-clock'].passed = true;
  tabA.profiles.p3.lessons['m3-clock'].best = 0.95;
  tabA.profiles.p3.lessons['m3-clock'].runs = 2;
  tabA.profiles.p3.lessons['m3-clock'].completedAt = '2026-12-20T01:12:00Z';

  // Tab B still has unfixed mistake and adds another answer + another mistake
  const tabB = JSON.parse(JSON.stringify(base));
  tabB.profiles.p3.mistakes.push({ t: '2026-12-20T01:11:00Z', lesson: 'm3-clock', q: 'q2', fixed: false });
  tabB.profiles.p3.lessons['m3-clock'].answers.q2 = { first: true, tries: 1, done: true };

  // Test both orders (A,B) and (B,A)
  for (const [x, y] of [[tabA, tabB], [tabB, tabA]]) {
    const m = JSON.parse(JSON.stringify(KL.store._mergeStates(base, x, y, 'p3')));
    assert.equal(m.profiles.p3.mistakes.length, 2, 'must not duplicate fixed vs unfixed mistake');
    assert.equal(m.profiles.p3.mistakes[0].fixed, true, 'fixed version must win over unfixed');
    assert.equal(m.profiles.p3.mistakes[0].fixedAt, '2026-12-20T01:10:00Z');
    const L = m.profiles.p3.lessons['m3-clock'];
    assert.equal(L.status, 'done');
    assert.equal(L.passed, true);
    assert.equal(L.best, 0.95);
    assert.equal(L.runs, 2);
    assert.equal(L.completedAt, '2026-12-20T01:12:00Z');
    assert.equal(L.answers.q2.first, true);
  }
});

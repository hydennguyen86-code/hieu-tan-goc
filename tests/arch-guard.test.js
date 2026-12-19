/* [AD · A1] Architecture & Data Compatibility Guard Suite.
 * Protects all 15 learner data/state invariants, 3-way mergeProgress rules on today.labs,
 * rollback compatibility, storage refusal resilience, and manifest-driven anti-false-green test scope.
 * Uses 100% synthetic fixtures (FAKE learners only, never touches real user data).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load, memoryStorage, pathScripts, ROOT } = require('./helpers');

const T0 = '2026-12-01T08:00:00.000Z';
const dayPlus = (n) => new Date(new Date(T0).getTime() + n * 864e5).toISOString();

/** Load core + learning path + mock exams + goldSync (for pure mergeProgress unit checks). */
function loadFull(opts) {
  opts = opts || {};
  const env = load({
    storage: opts.storage,
    aiStorage: opts.aiStorage,
    pinStorage: opts.pinStorage,
    now: opts.now || T0,
    lessons: opts.lessons || ['m3-mul-div', 'm3-fractions', 'm3-measure', 'm3-perimeter-area', 'm7-rational', 'm7-proportional', 'p7-friction', 'p7-sound'],
    exams: opts.exams || ['toan3-t1', 'toan7-t1']
  });
  pathScripts().forEach(env.run);
  env.run('js/skill-graph.js');
  // Stub minimal browser globals so js/gold-sync.js registers KL.goldSync.mergeProgress in VM without network/timers firing.
  const c = env.ctx;
  c.window = c;
  c.location = { protocol: 'file:', origin: 'null', hash: '#/' };
  c.localStorage = env.KL.store.backend;
  c.addEventListener = function () {};
  c.setInterval = function () { return 0; };
  c.document = {
    hidden: false,
    addEventListener: function () {},
    querySelector: function () { return null; },
    querySelectorAll: function () { return []; },
    body: { appendChild: function () {} }
  };
  c.KL.ui = { h: function () { return {}; }, bi: function () { return {}; }, clear: function () { return { appendChild: function () {} }; }, icon: function () { return {}; } };
  c.KL.views = { home: function () {}, lesson: function () {}, parent: function () {} };
  c.KL.gold = { snapshot: function () { return { today: '2026-12-01', profiles: [] }; } };
  env.run('js/gold-sync.js');
  return env;
}

function emptySyncProfile(overrides) {
  return Object.assign({
    unlockAll: false,
    lessons: {},
    cards: {},
    days: {},
    log: [],
    guard: {},
    mistakes: [],
    badges: {},
    pending: {},
    drill: {},
    mock: {},
    today: {}
  }, overrides || {});
}

/* ---------- 1 & 2. Legacy kl.v1 schema v1 + profiles missing newer fields ---------- */
test('A1.1–2: legacy schema v1 kl.v1 and sparse profiles normalize cleanly without data loss', () => {
  const legacyV1 = {
    app: 'kid-learning',
    schema: 1,
    createdAt: '2026-11-28T01:00:00.000Z',
    updatedAt: '2026-11-29T01:00:00.000Z',
    settings: { lang: 'vi', activeProfile: 'p3' },
    profiles: {
      p7: {
        id: 'p7', name: 'Anh Hai', grade: 7,
        lessons: {
          'p7-friction': { status: 'started', stepsDone: ['hook', 'explore'], answers: { 'p-dir': { first: true, tries: 1, done: true } } },
          'corrupt-rec': 'not-an-object'
        },
        cards: {
          'p7-friction:what': { lessonId: 'p7-friction', fsrs: { due: T0, stability: 3, difficulty: 5, state: 2 }, seen: 1, wrongStreak: 0, again: 0 },
          'p7-friction:bad': { lessonId: 'p7-friction', fsrs: { due: 'not-a-date' }, seen: 1 }
        }
        // deliberately missing: days, log, guard, mistakes, badges, pending, drill, mock, today
      },
      p3: {
        id: 'p3', name: 'Be Gia Ba', grade: 3,
        lessons: {}
      }
    }
  };
  const storage = memoryStorage({ 'kl.v1': JSON.stringify(legacyV1) });
  const { KL } = load({ storage, now: T0, lessons: ['p7-friction', 'm3-mul-div'] });

  assert.equal(KL.store.state.schema, 2, 'migrated from schema 1 to schema 2');
  assert.equal(KL.store.state.settings.lang, 'vi');
  assert.equal(KL.store.state.settings.activeProfile, 'p3');

  const p7 = KL.store.profile('p7');
  assert.equal(p7.name, 'Kali', 'old default name "Anh Hai" replaced by current default');
  assert.equal(KL.store.profile('p3').name, 'Be Gia Ba', 'custom child name preserved');

  // Every required profile container exists even when omitted in v1
  for (const field of ['lessons', 'cards', 'days', 'badges', 'guard', 'pending', 'drill', 'mock', 'today']) {
    assert.equal(typeof p7[field], 'object', 'missing object field created: ' + field);
    assert.equal(Array.isArray(p7[field]), false);
  }
  assert.ok(Array.isArray(p7.log) && Array.isArray(p7.mistakes));

  // Partial lesson record backfilled with defaults; corrupt record & corrupt card dropped safely
  const rec = p7.lessons['p7-friction'];
  assert.deepEqual(Array.from(rec.stepsDone), ['hook', 'explore']);
  assert.equal(rec.answers['p-dir'].first, true);
  assert.equal(rec.runs, 0);
  assert.equal(rec.passed, false);
  assert.equal(typeof rec.checks, 'object');
  assert.equal(p7.lessons['corrupt-rec'], undefined);
  assert.ok(p7.cards['p7-friction:what']);
  assert.equal(p7.cards['p7-friction:bad'], undefined);
});

/* ---------- 3, 4, 5. Mid-lesson 7-step progress, locked wrong answer, guard & pending across reload ---------- */
test('A1.3–5: in-progress 7-step lesson, locked wrong answer, guard stats & pending survive save/reload', () => {
  const storage = memoryStorage();
  const a = load({ storage, now: T0, lessons: ['m3-mul-div'] });
  const p = a.KL.store.profile('p3');
  const lid = 'm3-mul-div';
  const qs = a.KL.mastery.scoredQuestions(a.KL.lessons[lid]);
  const q0 = qs[0], q1 = qs[1];

  // Complete first 3 steps ('hook', 'explore', 'why') and summary -> child is mid-practice (step index 4)
  const rec = a.KL.mastery.start(p, lid);
  rec.hook = { choice: 1 };
  rec.tasks = { t1: true, t2: true };
  ['hook', 'explore', 'why', 'summary'].forEach((s) => a.KL.mastery.stepDone(p, lid, s));
  a.KL.mastery.recordAnswer(p, lid, 'answers', q0.id, { first: true, tries: 1, done: true });

  // Child clicks blindly twice (triggers confidence tier), then picks wrong answer on q1 and stays locked waiting on gate
  a.KL.guard.noteFast(p);
  a.KL.guard.noteFast(p);
  assert.equal(a.KL.guard.needConfidence(p), true, '2 fast blind clicks activate confidence check');
  a.KL.guard.noteAnswer(p, false);
  a.KL.guard.logMistake(p, { lesson: lid, step: 'practice', q: q1.id, opt: 0, type: q1.type, variant: 1 });
  a.KL.mastery.recordAnswer(p, lid, 'answers', q1.id, { first: false, tries: 1, done: false });
  const pkey = a.KL.guard.pendingKey('L', lid, q1.id);
  a.KL.guard.setPending(p, pkey, { type: 'mcq', opt: 0, variant: 1 });
  assert.equal(a.KL.store.save(), true);

  // Reload into a brand-new VM instance from serialized localStorage
  const b = load({ storage, now: T0, lessons: ['m3-mul-div'] });
  const pReload = b.KL.store.profile('p3');
  assert.equal(b.KL.mastery.state(pReload, lid), 'started');
  assert.equal(b.KL.mastery.firstOpenStep(pReload, lid), 4, 'resumes directly at practice (step 5 of 7)');
  assert.equal(pReload.lessons[lid].hook.choice, 1);
  assert.equal(pReload.lessons[lid].answers[q0.id].done, true);
  assert.equal(pReload.lessons[lid].answers[q1.id].done, false);
  assert.deepEqual(JSON.parse(JSON.stringify(b.KL.guard.getPending(pReload, pkey))), { type: 'mcq', opt: 0, variant: 1 });
  assert.equal(b.KL.guard.stats(pReload).fast, 2);
  assert.equal(b.KL.guard.stats(pReload).wrong, 1);
  assert.equal(pReload.mistakes.length, 1);
  assert.equal(pReload.mistakes[0].variant, 1);
});

/* ---------- 6, 7, 8. FSRS cards, mock exam history & scores, repeated mistakes & skill evidence ---------- */
test('A1.6–8: FSRS long-term mastery, mock exam history/medals, and skill evidence (solo/hint/re-ok) persist', () => {
  const storage = memoryStorage();
  const a = loadFull({ storage, now: T0 });
  const p = a.KL.store.profile('p3');
  const lid = 'm3-mul-div';
  const lesson = a.KL.lessons[lid];

  // Pass lesson, rate all cards twice across scheduled intervals so stability >= 7 -> 'mastered'
  a.KL.mastery.scoredQuestions(lesson).forEach((q) => {
    a.KL.mastery.recordAnswer(p, lid, 'answers', q.id, { first: true, tries: 1, done: true });
  });
  KL_STEPS: for (const s of a.KL.STEPS) a.KL.mastery.stepDone(p, lid, s);
  lesson.steps.review.cards.forEach((c) => {
    const gid = a.KL.srs.gid(lid, c.id);
    a.KL.srs.ensure(p, lid, c.id, new Date(T0));
    const r1 = a.KL.srs.rate(p, gid, 'good', new Date(T0));
    a.KL.srs.rate(p, gid, 'easy', new Date(dayPlus(r1.fsrs.scheduled_days)));
  });
  const fin = a.KL.mastery.finish(p, lid);
  assert.equal(fin.passed, true);
  assert.equal(a.KL.mastery.state(p, lid), 'mastered');

  // Mock exam history & quickGold idempotency
  p.mock['toan3-t1'] = { attempts: 1, best: 9, total: 10, lastAt: T0, answers: { q1: 0, q2: 1 } };
  assert.equal(a.KL.quickGold.award(p, 'exam:toan3-t1|q|q1', { kind: 'question', lessonId: 'exam:toan3-t1', silent: true }), true);
  assert.equal(a.KL.quickGold.award(p, 'exam:toan3-t1|q|q1', { kind: 'question', lessonId: 'exam:toan3-t1', silent: true }), false, 'never double-awards');

  // Repeated mistakes on 2 distinct questions of a skill + evidence transitions (unknown -> needs -> hint -> solid -> retained)
  const sk = a.KL.today.skill('md-rem');
  assert.ok(sk);
  assert.equal(a.KL.today.skillStatus(p, 'md-rem').status, 'unknown', '0 evidence -> unknown (cần kiểm tra thêm)');
  a.KL.today.addEvidence(p, 'md-rem', { r: 'miss', q: sk.qs[0], lesson: sk.lesson, src: 'lesson', at: T0 });
  assert.equal(a.KL.today.skillStatus(p, 'md-rem').status, 'needs');
  a.KL.today.addEvidence(p, 'md-rem', { r: 'hint', q: sk.qs[1], lesson: sk.lesson, src: 'skill', at: dayPlus(1) });
  assert.equal(a.KL.today.skillStatus(p, 'md-rem').status, 'hint', 'right after hint is NOT solid');
  a.KL.today.addEvidence(p, 'md-rem', { r: 'solo', q: sk.qs[2], lesson: sk.lesson, src: 'skill', at: dayPlus(2) });
  a.KL.today.addEvidence(p, 'md-rem', { r: 're-ok', q: sk.qs[3], lesson: sk.lesson, src: 'recheck', at: dayPlus(6) });
  assert.equal(a.KL.today.skillStatus(p, 'md-rem').status, 'solid');
  assert.equal(a.KL.skillGraph.trace(p, 'md-rem').kind, 'retained');

  a.KL.store.save();

  // Reload and assert every piece survived untouched
  const b = loadFull({ storage, now: dayPlus(6) });
  const p2 = b.KL.store.profile('p3');
  assert.equal(b.KL.mastery.state(p2, lid), 'mastered');
  assert.equal(p2.mock['toan3-t1'].best, 9);
  assert.equal(b.KL.quickGold.has(p2, 'exam:toan3-t1|q|q1'), true);
  assert.equal(b.KL.skillGraph.trace(p2, 'md-rem').kind, 'retained');
});

/* ---------- 9 & 10. today + today.labs (distinct labId vs lessonId) + multi-child isolation ---------- */
test('A1.9–10: today.labs keeps normal lab and teacher lab distinct on same lesson, and isolates multiple children', () => {
  const storage = memoryStorage();
  const a = loadFull({ storage, now: T0 });
  const kid3 = a.KL.store.profile('p3');
  const kid7 = a.KL.store.profile('p7');
  const kid4 = a.KL.store.createProfile('Be Thu Tu', 4);
  assert.ok(kid4);

  // Two distinct activities on the SAME lesson ('m3-measure' and 'tc-m3-measure') must never collide
  kid3.today = {
    buddy: { kind: 'dragon' },
    where: { course: 'toan3', at: T0, answers: [{ skill: 'md-rem', q: 'p1', ok: true }] },
    labs: {
      'm3-measure': { predict: 1, tried: true, shown: false, found: false, values: { tool: 'ruler' }, answers: { 'xp-ms-1': { first: true, tries: 1, done: true } }, recorded: T0 },
      'tc-m3-measure': { predict: 0, tried: true, shown: false, found: true, values: { start: 2 }, answers: {}, recorded: null }
    }
  };
  kid7.today = {
    buddy: { shirt: 'purple' },
    labs: {
      'm7-proportional': { predict: 2, tried: false, shown: false, found: false, values: {}, answers: {}, recorded: null }
    }
  };
  a.KL.store.setActive(kid3.id); a.KL.store.setLang('vi');
  a.KL.store.setActive(kid7.id); a.KL.store.setLang('en');
  a.KL.store.setSound(kid3, false);
  a.KL.store.save();

  const b = loadFull({ storage, now: T0 });
  const r3 = b.KL.store.profile('p3'), r7 = b.KL.store.profile('p7'), r4 = b.KL.store.profile(kid4.id);
  assert.equal(r3.today.labs['m3-measure'].recorded, T0);
  assert.equal(r3.today.labs['tc-m3-measure'].found, true);
  assert.equal(r3.today.labs['tc-m3-measure'].recorded, null, 'sibling lab on same lesson not overwritten');
  assert.equal(r7.today.labs['m3-measure'], undefined, 'no cross-learner leak');
  assert.equal(r4.grade, 4);
  assert.equal(b.KL.store.langFor(r3), 'vi');
  assert.equal(b.KL.store.langFor(r7), 'en');
  assert.equal(b.KL.store.soundOn(r3), false);
  assert.equal(b.KL.store.soundOn(r7), true);

  // Resetting p7 never touches p3 or kid4
  b.KL.store.resetProfile('p7');
  assert.deepEqual(JSON.parse(JSON.stringify(b.KL.store.profile('p7').today)), {});
  assert.equal(b.KL.store.profile('p3').today.labs['m3-measure'].predict, 1);
});

/* ---------- 11 & today.labs mergeProgress matrix (all 4 required scenarios) ---------- */
test('A1.11: mergeProgress handles today.labs across 4 multi-device scenarios safely without silent data loss', () => {
  const { KL } = loadFull({ now: T0 });
  const merge = KL.goldSync.mergeProgress;
  assert.equal(typeof merge, 'function');

  // Scenario 1: One device partially updates today.labs while the other device studies a lesson / updates today.buddy
  // -> Expected: MERGES SUCCESSFULLY (today.labs only changed on local; remote changed lessons + today.buddy).
  {
    const base = emptySyncProfile({
      today: {
        buddy: { kind: 'cat' },
        labs: { 'm3-measure': { predict: 0, tried: false, answers: {} } }
      }
    });
    const devA = JSON.parse(JSON.stringify(base));
    devA.today.labs['m3-measure'].tried = true;
    devA.today.labs['m3-measure'].answers = { 'xp-1': { first: true, tries: 1, done: true } };

    const devB = JSON.parse(JSON.stringify(base));
    devB.today.buddy = { kind: 'dragon' };
    devB.lessons['m3-fractions'] = { status: 'started', stepsDone: ['hook'] };

    const merged = merge(base, devA, devB);
    assert.ok(merged, 'partial today.labs change on one device + other fields on second device must merge');
    assert.equal(merged.today.labs['m3-measure'].tried, true);
    assert.equal(merged.today.buddy.kind, 'dragon');
    assert.deepEqual(Array.from(merged.lessons['m3-fractions'].stepsDone), ['hook']);
  }

  // Scenario 2: One device runs an OLDER version (no today.labs support) while the other runs HTG 2.0
  // 2a: base had no labs; new device adds today.labs; old device adds today.where -> MERGES SUCCESSFULLY.
  {
    const base = emptySyncProfile({ today: { buddy: { kind: 'panda' } } });
    const newDev = JSON.parse(JSON.stringify(base));
    newDev.today.labs = { 'm3-perimeter-area': { predict: 1, tried: true, answers: {} } };

    const oldDev = JSON.parse(JSON.stringify(base));
    oldDev.today.where = { course: 'toan3', skipped: true };

    const merged = merge(base, newDev, oldDev);
    assert.ok(merged, 'new device adding today.labs + old device editing today.where must merge cleanly');
    assert.equal(merged.today.labs['m3-perimeter-area'].predict, 1);
    assert.equal(merged.today.where.skipped, true);
  }
  // 2b: base already had today.labs; old device preserved unknown today.labs key untouched while doing FSRS cards;
  //     new device advanced today.labs -> MERGES SUCCESSFULLY.
  {
    const base = emptySyncProfile({
      today: { labs: { 'm3-perimeter-area': { predict: 0, tried: false, answers: {} } } }
    });
    const newDev = JSON.parse(JSON.stringify(base));
    newDev.today.labs['m3-perimeter-area'].tried = true;

    const oldDev = JSON.parse(JSON.stringify(base));
    oldDev.cards['m3-mul-div:c1'] = { lessonId: 'm3-mul-div', seen: 1, fsrs: { due: T0 } };

    const merged = merge(base, newDev, oldDev);
    assert.ok(merged, 'old device preserving today.labs + new device advancing it must merge');
    assert.equal(merged.today.labs['m3-perimeter-area'].tried, true);
    assert.equal(merged.cards['m3-mul-div:c1'].seen, 1);
  }
  // 2c: old or faulty client strips/modifies today.labs while new device also modifies today.labs
  //     -> MUST REPORT CONFLICT (null), never silently overwrite!
  {
    const base = emptySyncProfile({
      today: { labs: { 'm3-perimeter-area': { predict: 0, tried: false, answers: {} } } }
    });
    const newDev = JSON.parse(JSON.stringify(base));
    newDev.today.labs['m3-perimeter-area'].tried = true;

    const strippedOldDev = emptySyncProfile({ today: {} }); // lost labs!
    assert.equal(merge(base, newDev, strippedOldDev), null, 'must report conflict instead of losing labs progress');
  }

  // Scenario 3: Two devices concurrently modify the SAME activity ('m3-perimeter-area')
  // -> Expected: MUST REPORT CONFLICT (null) to keep each attempt atomic and preserve both copies.
  {
    const base = emptySyncProfile({
      today: { labs: { 'm3-perimeter-area': { predict: null, tried: false, answers: {} } } }
    });
    const devA = JSON.parse(JSON.stringify(base));
    devA.today.labs['m3-perimeter-area'] = { predict: 0, tried: true, answers: { q1: { first: true, done: true } } };

    const devB = JSON.parse(JSON.stringify(base));
    devB.today.labs['m3-perimeter-area'] = { predict: 1, tried: false, shown: true, answers: {} };

    assert.equal(merge(base, devA, devB), null, 'concurrent edits to the same lab must return null (conflict)');
  }

  // Scenario 4: Two devices concurrently modify TWO DIFFERENT activities inside today.labs ('m3-measure' vs 'tc-m3-measure')
  // -> Documented current behavior: combine() merges `profile.today` at 1st-level keys (`today.labs` is one key),
  //    so concurrent edits inside `today.labs` conservatively return `null` (conflict: keeps BOTH copies on device,
  //    never auto-picks newest and never drops either lab's work).
  {
    const base = emptySyncProfile({ today: { labs: {} } });
    const devA = JSON.parse(JSON.stringify(base));
    devA.today.labs['m3-measure'] = { predict: 1, tried: true, answers: {} };

    const devB = JSON.parse(JSON.stringify(base));
    devB.today.labs['tc-m3-measure'] = { predict: 0, found: true, answers: {} };

    const res = merge(base, devA, devB);
    assert.equal(res, null, 'current 1-level today combine fails closed (conflict) rather than risking partial overwrite');
  }
});

/* ---------- 13, 14, 15. Backup/restore, storage refusal, and forward/backward version rollback ---------- */
test('A1.13–15: backup/restore, storage write refusal, and version rollback preserve progress safely', () => {
  // 14. Storage write refusal mid-session (e.g. Safari QuotaExceededError)
  let denyWrites = false;
  const backing = {};
  const quotaStorage = {
    getItem: (k) => (k in backing ? backing[k] : null),
    setItem: (k, v) => {
      if (denyWrites) { const err = new Error('QuotaExceededError'); err.name = 'QuotaExceededError'; throw err; }
      backing[k] = String(v);
    },
    removeItem: (k) => { delete backing[k]; }
  };
  const a = loadFull({ storage: quotaStorage, now: T0 });
  const p3 = a.KL.store.profile('p3');
  a.KL.mastery.stepDone(p3, 'm3-mul-div', 'hook');
  p3.today.labs = { 'm3-mul-div': { predict: 1, tried: true, answers: {} } };
  // Simulate future v2.x extra nested fields inside today & lessonRec
  p3.today.futureV2Field = { keepMe: true };
  p3.lessons['m3-mul-div'].futureLessonField = 'preserved-on-rollback';
  assert.equal(a.KL.store.save(), true);
  assert.equal(a.KL.store.persistent, true);

  denyWrites = true;
  a.KL.mastery.stepDone(p3, 'm3-mul-div', 'explore');
  assert.equal(a.KL.store.save(), false, 'save() reports false instead of throwing on QuotaExceededError');
  assert.equal(a.KL.store.persistent, false, 'persistent flag drops to false so parent UI warns');
  assert.deepEqual(Array.from(p3.lessons['m3-mul-div'].stepsDone), ['hook', 'explore'], 'in-memory session continues uninterrupted');

  // 13 & 15. Export backup and import into an "older" baseline store -> progress & nested today fields survive rollback
  const exported = a.KL.store.exportJSON();
  const older = load({ now: T0, lessons: ['m3-mul-div'] });
  const pv = older.KL.store.previewImport(exported);
  assert.equal(pv.lessons, 1);
  older.KL.store.importJSON(exported);
  const restored = older.KL.store.profile('p3');
  assert.deepEqual(Array.from(restored.lessons['m3-mul-div'].stepsDone), ['hook', 'explore']);
  assert.equal(restored.lessons['m3-mul-div'].futureLessonField, 'preserved-on-rollback');
  assert.equal(restored.today.labs['m3-mul-div'].tried, true);
  assert.equal(restored.today.futureV2Field.keepMe, true);
});

/* ---------- Anti-false-green guard for future lazy loading ---------- */
test('A1.lazy-guard: manifest matches disk 1-to-1 and global test suites enumerate KL.nodeOrder, not Object.keys(KL.lessons)', () => {
  const { KL } = load(); // note: lessons NOT loaded here!
  assert.equal(Object.keys(KL.lessons).length, 0, 'without eager load, KL.lessons starts empty');
  assert.ok(KL.nodeOrder.length >= 331, 'manifest holds full curriculum (' + KL.nodeOrder.length + ' lessons)');

  // Every lesson directory on disk with lesson.js must be in manifest, and every manifest entry on disk
  const diskDirs = fs.readdirSync(path.join(ROOT, 'lessons'))
    .filter((d) => fs.existsSync(path.join(ROOT, 'lessons', d, 'lesson.js')))
    .sort();
  assert.deepEqual(Array.from(KL.nodeOrder).slice().sort(), diskDirs, 'manifest and lessons/*/lesson.js match 1-to-1');

  // Critical global quality gates must derive scope from KL.nodeOrder, never Object.keys(KL.lessons) / Object.keys(window.KL.lessons)
  const guardedFiles = [
    'tests/lessons.test.js',
    'tests/visual-first.test.js',
    'tests/guard.test.js',
    'tests/lesson-images.test.js',
    'tests/skill-map.test.js',
    'tests/e2e/fig-font.js'
  ];
  for (const rel of guardedFiles) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '');
    assert.ok(!/Object\.keys\(\s*(?:window\.)?KL\.lessons\s*\)/.test(src),
      rel + ' must iterate KL.nodeOrder (manifest), not Object.keys(KL.lessons), to prevent lazy-load false greens');
    assert.ok(/nodeOrder/.test(src), rel + ' must reference KL.nodeOrder');
  }

  // Verify lessons.test.js never silently skips unloaded manifest nodes when lessons exist on disk
  const lessonsTestSrc = fs.readFileSync(path.join(ROOT, 'tests/lessons.test.js'), 'utf8');
  assert.ok(/missing loaded lesson for manifest node/.test(lessonsTestSrc));
});

/* [Fable] Unit tests for the DOM-free core: registry, store, FSRS scheduling, mastery/unlock rules. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, memoryStorage } = require('./helpers');

const T0 = '2026-11-28T08:00:00';
const days = (n) => new Date(new Date(T0).getTime() + n * 864e5);

test('manifest is valid and acyclic', () => {
  const { KL } = load();
  assert.deepEqual(Array.from(KL.validate.manifest()), []);
  assert.ok(KL.graph.forGrade(7).length >= 8);
  assert.ok(KL.graph.forGrade(3).length >= 4);
  assert.deepEqual(Array.from(KL.graph.leadsTo('p7-friction')), ['p7-braking']);
  assert.equal(KL.graph.depth('c7-valence'), 3);
});

test('every manifest row has both lesson files on disk', () => {
  const fs = require('fs'); const path = require('path');
  const { KL, ROOT } = load();
  KL.nodeOrder.forEach((id) => ['widgets.js', 'lesson.js'].forEach((f) => assert.ok(fs.existsSync(path.join(ROOT, 'lessons', id, f)), id + '/' + f)));
});

test('registry rejects unknown and duplicate lessons', () => {
  const { KL } = load();
  KL.registerLesson({ id: 'nope' });
  KL.registerLesson({ id: 'p7-speed' }); KL.registerLesson({ id: 'p7-speed' });
  assert.equal(Object.keys(KL.lessons).length, 1);
  assert.equal(KL.errors.length, 2);
});

test('store: defaults, save/load round trip, storage failure falls back to memory', () => {
  const storage = memoryStorage();
  let a = load({ storage, now: T0 });
  assert.deepEqual(Object.keys(a.KL.store.state.profiles), ['p7', 'p3']);
  a.KL.store.profile('p7').name = 'Bin';
  assert.equal(a.KL.store.save(), true);
  let b = load({ storage, now: T0 });
  assert.equal(b.KL.store.profile('p7').name, 'Bin');
  const broken = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); } };
  let c = load({ storage: broken, now: T0 });
  assert.equal(c.KL.store.save(), false);
  assert.equal(c.KL.store.persistent, false);
  assert.equal(c.KL.store.profile('p3').grade, 3);
});

test('store: corrupt data is set aside, not crashed on', () => {
  const storage = memoryStorage({ 'kl.v1': '{not json' });
  const { KL } = load({ storage, now: T0 });
  assert.equal(KL.store.profile('p7').grade, 7);
  const kept = Object.keys(storage.data).filter((k) => k.startsWith('kl.v1.corrupt.'));
  assert.equal(kept.length, 1); assert.equal(storage.data[kept[0]], '{not json');
  assert.equal(KL.store.recovered, true, 'the parent page is told that defaults were loaded');
});

test('store: export/import round trip and rejection of foreign files', () => {
  const a = load({ now: T0, lessons: ['p7-friction'] });
  const p = a.KL.store.profile('p7');
  a.KL.srs.ensure(p, 'p7-friction', 'what'); a.KL.srs.rate(p, 'p7-friction:what', 'good');
  a.KL.mastery.stepDone(p, 'p7-friction', 'hook');
  const json = a.KL.store.exportJSON();
  const b = load({ now: T0 });
  b.KL.store.importJSON(json);
  assert.equal(b.KL.store.profile('p7').cards['p7-friction:what'].seen, 1);
  assert.deepEqual(Array.from(b.KL.store.profile('p7').lessons['p7-friction'].stepsDone), ['hook']);
  assert.throws(() => b.KL.store.importJSON('{"hello":1}'), /not a kid-learning backup/);
  assert.throws(() => b.KL.store.importJSON('nope'), /not valid JSON/);
  assert.throws(() => b.KL.store.importJSON(JSON.stringify({ app: 'kid-learning', schema: 99, profiles: {} })), /unsupported schema/);
  assert.equal(b.KL.store.profile('p7').cards['p7-friction:what'].seen, 1, 'failed import leaves state intact');
});

test('srs: good answers space out, forgetting brings the card back soon and flags a video after 2 misses', () => {
  const { KL } = load({ now: T0, lessons: ['p7-friction'] });
  const p = KL.store.profile('p7'), gid = 'p7-friction:what';
  KL.srs.ensure(p, 'p7-friction', 'what', new Date(T0));
  assert.equal(KL.srs.due(p, new Date(T0)).length, 0, 'unseen cards are not in the daily queue');
  let rec = KL.srs.rate(p, gid, 'good', new Date(T0));
  const first = rec.fsrs.scheduled_days;
  assert.ok(first >= 1);
  assert.equal(KL.srs.isDue(rec, new Date(T0)), false);
  assert.equal(KL.srs.isDue(rec, days(first)), true);
  rec = KL.srs.rate(p, gid, 'good', days(first));
  assert.ok(rec.fsrs.scheduled_days > first, 'interval grows');
  assert.equal(KL.srs.isLongTerm(rec), true);
  const t2 = days(first + rec.fsrs.scheduled_days);
  const before = rec.fsrs.scheduled_days;
  rec = KL.srs.rate(p, gid, 'again', t2);
  assert.ok(rec.fsrs.scheduled_days <= 3 && rec.fsrs.scheduled_days < before, 'a forgotten card comes back within days');
  assert.equal(rec.fsrs.lapses, 1);
  assert.equal(KL.srs.needsVideo(rec), false);
  rec = KL.srs.rate(p, gid, 'again', t2);
  assert.equal(KL.srs.needsVideo(rec), true);
  rec = KL.srs.rate(p, gid, 'good', t2);
  assert.equal(KL.srs.needsVideo(rec), false);
  const pv = KL.srs.preview(rec, t2);
  assert.ok(pv.again <= pv.hard && pv.hard <= pv.good && pv.good <= pv.easy);
});

test('srs: interleave never puts two cards of the same lesson together when avoidable', () => {
  const { KL } = load();
  const items = ['a1', 'a2', 'a3', 'b1', 'b2', 'c1'];
  const out = Array.from(KL.srs.interleave(items, (x) => x[0]));
  assert.equal(out.length, 6);
  assert.deepEqual(out.slice().sort(), items);
  for (let i = 1; i < out.length; i++) assert.notEqual(out[i][0], out[i - 1][0]);
});

function finishLesson(KL, p, id, firstRightRatio) {
  const lesson = KL.lessons[id];
  const qs = KL.mastery.scoredQuestions(lesson);
  const nRight = Math.round(qs.length * firstRightRatio);
  qs.forEach((q, i) => KL.mastery.recordAnswer(p, id, 'answers', q.id, { first: i < nRight, tries: i < nRight ? 1 : 2, done: true }));
  lesson.steps.review.cards.forEach((c) => { KL.srs.ensure(p, id, c.id); KL.srs.rate(p, KL.srs.gid(id, c.id), 'good'); });
  KL.STEPS.forEach((s) => KL.mastery.stepDone(p, id, s));
  return KL.mastery.finish(p, id);
}

test('mastery: score, pass mark, unlocking, redo, parent unlock', () => {
  const { KL } = load({ now: T0, lessons: ['p7-friction'] });
  // give the dependent lessons fake content so their state is not "soon"
  const fake = (id) => { KL.lessons[id] = JSON.parse(JSON.stringify(KL.lessons['p7-friction'])); KL.lessons[id].id = id; };
  fake('p7-speed'); fake('p7-braking');
  const p = KL.store.profile('p7'), M = KL.mastery;
  assert.equal(M.state(p, 'p7-friction'), 'available');
  assert.equal(M.state(p, 'p7-braking'), 'locked');
  assert.deepEqual(Array.from(M.missingPrereqs(p, 'p7-braking')), ['p7-speed', 'p7-friction']);
  assert.equal(M.state(p, 'c7-atom'), 'soon');

  M.stepDone(p, 'p7-friction', 'hook');
  assert.equal(M.state(p, 'p7-friction'), 'started');
  assert.equal(M.firstOpenStep(p, 'p7-friction'), 1);
  assert.equal(M.recommended(p), 'p7-friction');

  let res = finishLesson(KL, p, 'p7-friction', 0.5);
  assert.equal(res.passed, false);
  assert.equal(M.state(p, 'p7-friction'), 'needs-work');
  assert.equal(M.isUnlocked(p, 'p7-braking'), false);

  M.redoQuestions(p, 'p7-friction');
  assert.equal(M.firstOpenStep(p, 'p7-friction'), KL.STEPS.indexOf('practice'));
  res = finishLesson(KL, p, 'p7-friction', 0.8);
  assert.equal(res.passed, true);
  assert.equal(M.state(p, 'p7-friction'), 'passed');
  assert.equal(M.isUnlocked(p, 'p7-braking'), false, 'still needs p7-speed');
  res = finishLesson(KL, p, 'p7-speed', 1);
  assert.deepEqual(Array.from(res.newlyUnlocked), ['p7-braking']);
  assert.equal(M.state(p, 'p7-braking'), 'available');

  // first-try rule: a later correct retry does not turn a miss into a hit
  const a = M.recordAnswer(p, 'p7-braking', 'answers', 'q', { first: false, tries: 1, done: false });
  M.recordAnswer(p, 'p7-braking', 'answers', 'q', { first: true, tries: 2, done: true });
  assert.equal(a.first, false); assert.equal(a.done, true);

  // parent unlock and unlock-all
  const p3 = KL.store.profile('p3');
  assert.equal(M.isUnlocked(p3, 'm3-fractions'), false);
  KL.store.lessonRec(p3, 'm3-fractions').parentUnlocked = true;
  assert.equal(M.isUnlocked(p3, 'm3-fractions'), true);
  assert.equal(M.isUnlocked(p3, 'm3-perimeter-area'), false);
  p3.unlockAll = true;
  assert.equal(M.isUnlocked(p3, 'm3-perimeter-area'), true);
});

test('mastery: "mastered" needs every card long-term in FSRS', () => {
  const { KL } = load({ now: T0, lessons: ['p7-friction'] });
  const p = KL.store.profile('p7');
  finishLesson(KL, p, 'p7-friction', 1);
  assert.equal(KL.mastery.state(p, 'p7-friction'), 'passed');
  Object.keys(p.cards).forEach((gid) => KL.srs.rate(p, gid, 'good', days(3)));
  assert.equal(KL.mastery.state(p, 'p7-friction'), 'mastered');
  assert.equal(KL.srs.due(p, days(3)).length, 0);
});

test('i18n: every UI string is bilingual and t() fills variables', () => {
  const { KL } = load();
  Object.keys(KL.i18n.strings).forEach((k) => assert.ok(KL.util.isBi(KL.i18n.strings[k]), k));
  assert.equal(KL.t('grade', { n: 7 }).en, 'Grade 7');
  assert.equal(KL.t('missing-key').vi, 'missing-key');
  assert.equal(KL.i18n.strip('a **b** *c*'), 'a b c');
});

test('validator catches the mistakes authors actually make', () => {
  const { KL } = load({ lessons: ['p7-friction'] });
  const base = () => JSON.parse(JSON.stringify(KL.lessons['p7-friction']));
  const errs = (mutate) => { const l = base(); mutate(l); return Array.from(KL.validate.lesson(l)).join('\n'); };
  assert.equal(errs(() => {}), '');
  assert.match(errs((l) => { delete l.steps.practice.questions[0].options[1].feedback; }), /feedback/);
  assert.match(errs((l) => { l.steps.practice.questions[0].options.forEach((o) => { o.correct = true; }); }), /exactly one correct/);
  assert.match(errs((l) => { l.steps.hook.prompt.en = ''; }), /hook\.prompt/);
  assert.match(errs((l) => { l.steps.hook.prompt.en = l.steps.hook.prompt.vi; }), /copy of the Vietnamese/);
  assert.match(errs((l) => { l.videos[1].url = 'https://www.youtube.com/watch?v=short'; }), /videos\[1\]\.url/);
  assert.match(errs((l) => { delete l.videos[1].verified; }), /verified/);
  assert.match(errs((l) => { l.steps.explore.widget = 'p7-friction/missing'; }), /not registered/);
  assert.match(errs((l) => { l.steps.explore.widget = 'other/pull-lab'; }), /must be named/);
  assert.match(errs((l) => { l.steps.summary.figure.svg = '<svg viewBox="0 0 1 1"><script>1</script></svg>'; }), /no scripts/);
  assert.match(errs((l) => { l.steps.review.cards[1].id = l.steps.review.cards[0].id; }), /duplicate id/);
  assert.match(errs((l) => { l.steps.practice.questions = l.steps.practice.questions.filter((q) => q.kind !== 'find-error'); }), /find-error/);
  assert.match(errs((l) => { l.steps.why.blocks = l.steps.why.blocks.filter((b) => b.type !== 'chain'); }), /chain/);
  assert.match(errs((l) => { delete l.steps.apply; }), /steps\.apply: missing/);
});

test('local learner profiles retain class and progress through reload, backup and reset', () => {
  const storage = memoryStorage();
  const { KL } = load({ storage });
  assert.equal(KL.store.createProfile('  ', 3), null);
  assert.equal(KL.store.createProfile('Minh', 0), null);
  assert.equal(KL.store.createProfile('Minh', 13), null);
  assert.equal(KL.store.createProfile('Minh', '4'), null);
  const p = KL.store.createProfile('  Minh  ', 3);
  const older = KL.store.createProfile('Minh', 7);
  assert.notEqual(p.id, older.id);
  KL.store.lessonRec(p, 'm3-fractions').status = 'started';
  KL.store.setActive(p.id);

  const { KL: fresh } = load({ storage });
  const loaded = fresh.store.active();
  assert.equal(loaded.id, p.id);
  assert.equal(loaded.name, 'Minh');
  assert.equal(loaded.grade, 3);
  assert.equal(loaded.lessons['m3-fractions'].status, 'started');
  assert.equal(fresh.store.profile(older.id).grade, 7);
  assert.equal(fresh.store.previewImport(fresh.store.exportJSON()).state.profiles[p.id].grade, 3);
  fresh.store.resetProfile(p.id);
  assert.equal(fresh.store.profile(p.id).name, 'Minh');
  assert.deepEqual(Object.keys(fresh.store.profile(p.id).lessons), []);
  assert.ok(fresh.store.profile('p7'));

  fresh.store.roster = [{ id: 'p7', name: 'Hosted learner', grade: 7 }];
  fresh.store.rosterNames = true;
  fresh.store.load();
  assert.equal(fresh.store.createProfile('Local only', 3), null);
  assert.equal(fresh.store.profile(p.id), null);
});

test('grades 1 to 12 are open: primary grades (<= 5) look and read like grade 3, the others like grade 7', () => {
  const { KL } = load();
  assert.deepEqual([...KL.GRADES], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  [1, 2, 3, 4, 5].forEach((g) => { assert.equal(KL.gradeTone(g), 'p3'); assert.equal(KL.gradeAvatar(g), 'star'); assert.ok(KL.isPrimary(g)); });
  [1, 2].forEach((g) => assert.ok(KL.isEarly(g), 'grade ' + g + ' is an early grade (read-aloud, big buttons)'));
  [3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach((g) => assert.ok(!KL.isEarly(g)));
  [6, 7, 8, 9, 10, 11, 12].forEach((g) => { assert.equal(KL.gradeTone(g), 'p7'); assert.equal(KL.gradeAvatar(g), 'rocket'); assert.ok(!KL.isPrimary(g)); });
  KL.GRADES.forEach((g) => { const p = KL.store.createProfile('Lop ' + g, g); assert.ok(p, 'grade ' + g); assert.equal(p.grade, g); });
  const four = KL.store.createProfile('Tu', 4);
  KL.store.lessonRec(four, 'm4-fractions').status = 'started';
  const { KL: again } = load({ storage: KL.store.backend });
  assert.equal(again.store.profile(four.id).grade, 4, 'a grade-4 learner survives reload');
  assert.equal(again.store.profile('p3').grade, 3);
  assert.equal(again.store.profile('p7').grade, 7);
});

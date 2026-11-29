const assert = require('node:assert/strict');
const { beforeEach, test } = require('node:test');

for (const script of ['kl', 'store', 'mastery', 'guard', 'gold']) {
  require('../js/' + script + '.js');
}
const app = globalThis.KL;
const { gold, guard, mastery, store } = app;
const lessonId = 'm3-test';

app.defineManifest({ lessons: [{ id: lessonId, grade: 3, subject: 'math' }] });
app.registerLesson({
  id: lessonId,
  steps: {
    practice: { questions: Array.from({ length: 10 }, (_, i) => ({ id: 'q' + i })) },
    apply: { questions: [] }
  }
});

function onDay(date) {
  app.now = () => new Date(date + 'T12:00:00');
}

function answerLesson(profile, correct) {
  const questions = mastery.scoredQuestions(app.lessons[lessonId]);
  questions.forEach((question, index) => {
    const first = index < correct;
    guard.noteAnswer(profile, first);
    mastery.recordAnswer(profile, lessonId, 'answers', question.id, { first, tries: 1, done: true });
  });
}

function complete(profile) {
  app.STEPS.forEach(step => mastery.stepDone(profile, lessonId, step));
  return mastery.finish(profile, lessonId);
}

function snapshot(id) {
  return gold.snapshot().profiles.find(profile => profile.id === id);
}

beforeEach(() => {
  let saved;
  store.backend = {
    getItem: () => saved || null,
    setItem: (_, data) => { saved = data; }
  };
  onDay('2026-11-28');
  store.load();
});

test('gives gold once when all seven steps and the first-answer threshold are met', () => {
  const kid = store.profile('p3');
  answerLesson(kid, 6);
  assert.equal(complete(kid).passed, false);
  assert.equal(gold.hasMedal(kid, lessonId), false);
  assert.equal(snapshot('p3').days['2026-11-28'].answers, 10);
  assert.deepEqual(snapshot('p3').days['2026-11-28'].medals, []);

  onDay('2026-11-29');
  mastery.redoQuestions(kid, lessonId);
  answerLesson(kid, 7);
  assert.equal(complete(kid).passed, true);
  store.save();
  assert.deepEqual(snapshot('p3').days['2026-11-29'].medals, [lessonId]);

  store.load();
  assert.equal(gold.hasMedal(store.profile('p3'), lessonId), true);
  onDay('2026-11-30');
  store.resetLesson(store.profile('p3'), lessonId);
  answerLesson(store.profile('p3'), 10);
  complete(store.profile('p3'));
  store.save();
  assert.deepEqual(snapshot('p3').days['2026-11-30'].medals, []);
  assert.deepEqual(snapshot('p3').days['2026-11-29'].medals, [lessonId]);
});

test('perfect answers alone are not a gold medal', () => {
  const kid = store.profile('p3');
  answerLesson(kid, 10);
  assert.equal(mastery.finish(kid, lessonId).passed, false);
  assert.equal(gold.hasMedal(kid, lessonId), false);
});

test('keeps a separate 3 or 5 goal and backup per child', () => {
  assert.equal(snapshot('p3').target, 3);
  gold.setTarget(store.profile('p3'), 5);
  assert.equal(snapshot('p3').target, 5);
  assert.equal(snapshot('p7').target, 3);
  gold.setTarget(store.profile('p3'), 7);
  assert.equal(snapshot('p3').target, 5);
  const backup = store.exportJSON();
  store.resetProfile('p3');
  assert.equal(snapshot('p3').target, 3);
  store.importJSON(backup);
  assert.equal(snapshot('p3').target, 5);
  assert.equal(snapshot('p7').target, 3);
  assert.equal('name' in snapshot('p3'), false);
});

test('legacy timestamps recover first completions and leave uncertain dates out of daily totals', () => {
  const old = store.defaultState();
  old.profiles.p3.lessons[lessonId] = {
    runs: 0, status: 'done', passed: true, best: .7,
    completedAt: new Date('2026-11-23T12:00:00').toISOString()
  };
  store.importJSON(JSON.stringify(old));
  assert.deepEqual(snapshot('p3').days['2026-11-23'].medals, [lessonId]);

  old.profiles.p3.lessons[lessonId].runs = 1;
  store.importJSON(JSON.stringify(old));
  assert.equal(gold.hasMedal(store.profile('p3'), lessonId), true);
  assert.deepEqual(snapshot('p3').days, {});
});

test('limits network history to the latest 366 nonfuture entries and keeps local details', () => {
  const kid = store.profile('p3');
  const day = new Date('2026-11-28T12:00:00');
  for (let i = 0; i < 400; i++) {
    kid.days[app.util.dayKey(day)] = { steps: 1 };
    day.setDate(day.getDate() - 1);
  }
  kid.days['2030-01-01'] = { steps: 1 };
  const entries = snapshot('p3').days;
  assert.equal(Object.keys(entries).length, 366);
  assert.deepEqual(entries['2026-11-28'], { medals: [], steps: 1, reviews: 0, lessons: 0, answers: 0 });
  assert.equal(Object.keys(kid.days).length, 401);
});

/* Type 'open' questions: the child answers in their own words (or says it aloud), then ticks the key points they had. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const PILOT = ['m3-mul-div', 's3-heat', 'm7-proportional', 'b7-photosynthesis'];
const { KL } = load({ lessons: true });
const B = (vi, en) => ({ vi, en });

test('the pilot lessons each end their apply step with one own-words question', () => {
  for (const id of PILOT) {
    const qs = KL.lessons[id].steps.apply.questions, open = qs.filter((q) => q.type === 'open');
    assert.equal(open.length, 1, id);
    assert.equal(qs[qs.length - 1].type, 'open', id + ': the own-words question comes last');
    assert.equal(KL.validate.lesson(KL.lessons[id]).join('\n'), '', id);
  }
});

test('every open question has 2–3 short key points, a model answer and an explain', () => {
  let n = 0;
  for (const id of KL.nodeOrder) {
    const l = KL.lessons[id]; if (!l) continue;
    l.steps.practice.questions.concat(l.steps.apply.questions).filter((q) => q.type === 'open').forEach((q) => {
      n++;
      assert.ok(q.points.length >= 2 && q.points.length <= 3, id + '/' + q.id);
      q.points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en, id + '/' + q.id + ' point'));
      assert.ok(q.model.vi.length <= 280 && q.model.en, id + '/' + q.id + ' model');
      assert.ok(q.explain && q.explain.vi && q.explain.en, id + '/' + q.id + ' explain');
    });
  }
  assert.ok(n >= PILOT.length);
});

test('apply: 5 questions plus one own-words question is allowed, two own-words questions are not', () => {
  const l = JSON.parse(JSON.stringify(KL.lessons['m7-proportional']));
  assert.equal(l.steps.apply.questions.length, 6);
  assert.equal(KL.validate.lesson(l).join('\n'), '');
  l.steps.apply.questions.push(Object.assign({}, l.steps.apply.questions[5], { id: 'a-own-2' }));
  assert.match(KL.validate.lesson(l).join('\n'), /at most one own-words question/);
});

test('the validator rejects an open question without key points or model answer', () => {
  const l = JSON.parse(JSON.stringify(KL.lessons['m3-mul-div']));
  const q = l.steps.apply.questions.find((x) => x.type === 'open');
  q.points = [B('Một ý', 'One point')];
  delete q.model;
  const errs = KL.validate.lesson(l).join('\n');
  assert.match(errs, /points/);
  assert.match(errs, /model/);
});

test('recordAnswer keeps what the child wrote; the parent page lists it, newest first', () => {
  const p = { grade: 3, lessons: {}, mistakes: [], cards: {} };
  KL.mastery.recordAnswer(p, 's3-heat', 'answers', 'a-own', { first: false, tries: 1, done: true, open: { text: 'Nhiệt đi từ cốc sang tay.', said: false, got: 2, n: 3 } });
  KL.mastery.recordAnswer(p, 'm3-mul-div', 'answers', 'a-own', { first: true, tries: 1, done: true, open: { text: '', said: true, got: 3, n: 3 } });
  const a = p.lessons['s3-heat'].answers['a-own'];
  assert.equal(a.open.text, 'Nhiệt đi từ cốc sang tay.');
  assert.equal(a.open.got, 2);
  assert.equal(a.first, false, 'not every key point ticked: not counted right');
  const list = KL.mastery.openAnswers(p, 5);
  assert.equal(list.length, 2);
  assert.ok(list.every((x) => x.q.type === 'open'));
});

test('own-words questions are not re-asked by "Hôm nay học gì?" (they are self-checked)', () => {
  const env = load({ lessons: true });
  ['js/skill-map.js', 'js/today.js'].forEach(env.run);
  const src = require('fs').readFileSync(require('path').join(env.ROOT, 'js/today.js'), 'utf8');
  assert.match(src, /hit\.q\.type !== 'open'/, 'poolOf leaves open questions out');
});

/* [Fable] Anti-guessing guard, mistake log, radar scores, schema-2 migration. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, memoryStorage } = require('./helpers');
const T0 = '2026-11-28T08:00:00';
const plain = (x) => JSON.parse(JSON.stringify(x));

test('reading time and blind-click threshold scale with text length and stay within bounds', () => {
  const { KL } = load({ lessons: ['p7-friction'] });
  const G = KL.guard, c = G.config;
  assert.equal(G.readTime({ vi: 'ngắn', en: 'short' }), c.readMin);
  assert.equal(G.readTime({ vi: 'x'.repeat(1000), en: 'x' }), c.readMax);
  assert.ok(G.readTime({ vi: 'x'.repeat(120), en: 'x' }) > c.readMin);
  const q = KL.lessons['p7-friction'].steps.practice.questions[0];
  const th = G.fastThreshold(q);
  assert.ok(th >= c.fastMin && th <= c.fastMax);
  assert.ok(th < G.readTime(q.options[1].feedback) * 3, 'the blind-click threshold is far below normal reading time');
  c.timeScale = 0.01;
  assert.ok(G.fastThreshold(q) <= 60);
});

test('gate: generated gate echoes the feedback, authored gate asks instead of echoing', () => {
  const { KL } = load({ lessons: true });
  let checked = 0, authored = 0;
  KL.nodeOrder.filter((id) => KL.lessons[id]).forEach((id) => {   // placeholders (lesson being written) are skipped
    KL.mastery.scoredQuestions(KL.lessons[id]).filter((q) => q.type === 'mcq').forEach((q) => {
      const right = q.options.find((o) => o.correct);
      q.options.forEach((o, i) => {
        if (o.correct) return;
        const g = KL.guard.buildGate(q, i, KL.util.rng(i + 1));
        assert.ok(g.options.length >= 2 && g.options.length <= 3, id + '/' + q.id);
        assert.equal(g.options.filter((x) => x.correct).length, 1, id + '/' + q.id);
        /* The analysis block (js/components.js:334) prints o.feedback verbatim right above the gate, so the
         * generated gate is a reading check and must match it word for word. An authored gate exists to ask
         * something the child has to work out (a value, a rule, a unit), so it must NOT be that line. */
        if (g.authored) {
          assert.notEqual(g.options.find((x) => x.correct).text.vi, o.feedback.vi,
            'authored gate just repeats the analysis: ' + id + '/' + q.id);
          assert.ok(g.prompt && g.prompt.vi && g.prompt.en && g.prompt.vi !== o.feedback.vi, id + '/' + q.id);
          authored++;
        } else {
          assert.equal(g.options.find((x) => x.correct).text.vi, o.feedback.vi, id + '/' + q.id);
        }
        assert.ok(!g.options.some((x) => x.text.vi === right.feedback.vi), 'gate must not leak the right answer: ' + id + '/' + q.id);
        const texts = g.options.map((x) => x.text.vi);
        assert.equal(new Set(texts).size, texts.length, 'gate options must differ: ' + id + '/' + q.id);
        checked++;
      });
    });
  });
  assert.ok(checked > 150);
  assert.ok(authored >= 20, 'đợt 11 mở đầu cho gate tự soạn, phải có hiện chứng: ' + authored);
});

test('authored gate overrides the generated one', () => {
  const { KL } = load({ lessons: ['p7-friction'] });
  const q = plain(KL.lessons['p7-friction'].steps.practice.questions[0]);
  q.options[1].gate = { prompt: { vi: 'Vì sao?', en: 'Why?' }, options: [{ text: { vi: 'a', en: 'a' }, correct: true }, { text: { vi: 'b', en: 'b' } }] };
  const g = KL.guard.buildGate(q, 1);
  assert.equal(g.authored, true); assert.equal(g.prompt.vi, 'Vì sao?');
});

test('blind clicks: two in a row switch on the confidence tier for the next answers', () => {
  const { KL } = load({ now: T0 });
  const p = KL.store.profile('p7'), G = KL.guard;
  G.noteFast(p); assert.equal(G.needConfidence(p), false);
  G.noteAnswer(p, true);                       // a real answer resets the streak
  G.noteFast(p); assert.equal(G.needConfidence(p), false);
  G.noteFast(p); assert.equal(G.needConfidence(p), true);
  for (let i = 0; i < G.config.confidenceFor; i++) G.noteAnswer(p, true);
  assert.equal(G.needConfidence(p), false);
  assert.equal(p.guard.fast, 3); assert.equal(p.guard.answers, 4);
});

test('mistake log: grouping, ranking, fixing, review cards, cap', () => {
  const { KL } = load({ now: T0, lessons: ['p7-friction'] });
  const p = KL.store.profile('p7'), G = KL.guard;
  const day = (n) => { const d = new Date(new Date(T0).getTime() + n * 864e5); KL.now = () => new Date(d.getTime()); };
  day(-20); G.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-area', opt: 1 });
  day(-1); G.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-error', opt: 2 });
  day(0); G.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-error', opt: 2 });
  G.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-error', opt: null, fast: true });
  G.logMistake(p, { lesson: 'gone-lesson', step: 'practice', q: 'x', opt: 0 });
  let gs = plain(G.groups(p));
  assert.deepEqual(gs.map((g) => g.q), ['p-error', 'p-area'], 'frequent + recent first; unknown lessons dropped');
  assert.equal(gs[0].count, 2); assert.equal(gs[0].fast, 1); assert.deepEqual(gs[0].opts, { 2: 2 }); assert.equal(gs[0].open, 2);
  assert.equal(G.markFixed(p, 'p7-friction', 'p-error'), 2);
  assert.equal(p.guard.fixed, 1);
  gs = plain(G.groups(p));
  assert.equal(gs.find((g) => g.q === 'p-error').open, 0);
  assert.equal(plain(G.byLesson(p))[0].count, 3);
  // review cards
  KL.srs.ensure(p, 'p7-friction', 'what'); KL.srs.rate(p, 'p7-friction:what', 'again');
  assert.equal(p.mistakes[p.mistakes.length - 1].step, 'review');
  KL.srs.rate(p, 'p7-friction:what', 'good');
  assert.equal(p.mistakes[p.mistakes.length - 1].fixed, true);
  for (let i = 0; i < 900; i++) G.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-area', opt: 1 });
  assert.equal(p.mistakes.length, 800);
});

test('skills: derived tags, radar needs enough samples, care axis reflects behaviour', () => {
  // the lesson as authored: skip the generated picture blocks (tools/hinh-tro-choi.js, tools/anh-ai.js), so the derived tags stay the ones below
  const { KL, run } = load({ now: T0 });
  KL.extendLesson = () => {};
  KL.photoLesson = () => {};
  run('lessons/p7-friction/widgets.js'); run('lessons/p7-friction/lesson.js');
  const p = KL.store.profile('p7'), G = KL.guard, l = KL.lessons['p7-friction'];
  const q = (id) => KL.mastery.scoredQuestions(l).find((x) => x.id === id);
  assert.deepEqual(plain(G.skillsOf(q('p-number'), 'practice')), ['compute']);
  assert.deepEqual(plain(G.skillsOf(q('p-error'), 'practice')), ['reason']);
  assert.deepEqual(plain(G.skillsOf(q('a-rain'), 'apply')), ['apply']);
  assert.deepEqual(plain(G.skillsOf(q('a-lock'), 'apply')), ['reason', 'apply']);
  assert.deepEqual(plain(G.skillsOf({ kind: 'explain', type: 'mcq', figure: {} }, 'practice')), ['visual', 'reason']);
  assert.deepEqual(plain(G.skillsOf({ kind: 'explain', type: 'mcq', skills: ['concept'] }, 'practice')), ['concept']);
  let r = plain(G.radar(p));
  G.SKILLS.forEach((s) => assert.equal(r[s.id].score, null, s.id + ' has no data yet'));
  KL.mastery.scoredQuestions(l).forEach((x, i) => KL.mastery.recordAnswer(p, 'p7-friction', 'answers', x.id, { first: i % 2 === 0, tries: 1, done: true }));
  r = plain(G.radar(p));
  assert.ok(r.reason.n >= 5 && r.reason.score > 0 && r.reason.score < 1);
  assert.equal(r.visual.score, null, 'too few samples stays "not enough data", never a made-up number');
  assert.equal(r.care.score, null);
  for (let i = 0; i < 6; i++) G.noteAnswer(p, true);
  G.noteGate(p, true); G.noteGate(p, true); G.noteGate(p, false);
  r = plain(G.radar(p));
  const careful = r.care.score;
  assert.ok(careful > 0.7);
  for (let i = 0; i < 6; i++) G.noteFast(p);
  assert.ok(plain(G.radar(p)).care.score < careful, 'blind clicking lowers the care axis');
  assert.ok(['concept', 'reason', 'apply', 'compute', 'care'].includes(G.weakest(G.radar(p))));
});

test('schema 2: v1 data migrates without losing progress; guard data survives export/import', () => {
  const v1 = { app: 'kid-learning', schema: 1, settings: { lang: 'vi', activeProfile: 'p7' },
    profiles: { p7: { name: 'Bin', lessons: { 'p7-friction': { status: 'done', stepsDone: ['hook'], passed: true, best: 0.9, answers: { 'p-error': { first: true, tries: 1, done: true } } } },
      cards: { 'p7-friction:what': { lessonId: 'p7-friction', seen: 2, fsrs: { due: '2026-12-01T00:00:00.000Z', stability: 3, state: 2 } } } } } };
  const storage = memoryStorage({ 'kl.v1': JSON.stringify(v1) });
  const { KL } = load({ storage, now: T0, lessons: ['p7-friction'] });
  const p = KL.store.profile('p7');
  assert.equal(KL.store.state.schema, 2);
  assert.equal(p.name, 'Bin'); assert.equal(p.lessons['p7-friction'].passed, true); assert.equal(p.cards['p7-friction:what'].seen, 2);
  assert.deepEqual(plain(p.mistakes), []);
  KL.guard.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-error', opt: 1 }); KL.guard.noteFast(p);
  const json = KL.store.exportJSON();
  const b = load({ now: T0, lessons: ['p7-friction'] });
  b.KL.store.importJSON(json);
  assert.equal(b.KL.store.profile('p7').mistakes.length, 1);
  assert.equal(b.KL.store.profile('p7').guard.fast, 1);
  assert.equal(b.KL.store.previewImport(json).lessons, 1);
  assert.equal(b.KL.store.previewImport('{"app":"kid-learning","schema":1,"profiles":{}}').lessons, 0);
});

/* ---------- phase 6 (audit) ---------- */
test('number input: Vietnamese and English notation; ambiguous forms give both readings', () => {
  const { KL } = load();
  const P = (s) => Array.from(KL.util.parseNumber(s));
  assert.deepEqual(P('1020'), [1020]);
  assert.deepEqual(P('1 020'), [1020]);
  assert.deepEqual(P('1.020'), [1020, 1.02], 'vi thousands OR en decimal: caller accepts either / asks');
  assert.deepEqual(P('1,020'), [1020, 1.02]);
  assert.deepEqual(P('1,5'), [1.5]);
  assert.deepEqual(P('1.5'), [1.5]);
  assert.deepEqual(P('0,125'), [0.125]);
  assert.deepEqual(P('1.020.000'), [1020000]);
  assert.deepEqual(P('1.020,5'), [1020.5]);
  assert.deepEqual(P('1,020.5'), [1020.5]);
  assert.deepEqual(P('-3,5'), [-3.5]);
  assert.deepEqual(P(' 54 '), [54]);
  ['', 'abc', '1,2,3', '1..2', '12,34,5', '5 m', '1.5.'].forEach((s) => assert.deepEqual(P(s), [], JSON.stringify(s)));
  // every numeric answer in the app is reachable in both notations
  const all = load({ lessons: true }).KL;
  all.nodeOrder.filter((id) => all.lessons[id]).forEach((id) => all.mastery.scoredQuestions(all.lessons[id]).filter((q) => q.type === 'numeric').forEach((q) => {
    const vi = String(q.answer).replace('.', ','), viGrouped = q.answer >= 1000 && Number.isInteger(q.answer) ? String(q.answer).replace(/\B(?=(\d{3})+$)/g, '.') : vi;
    [vi, String(q.answer), viGrouped, viGrouped.replace(/\./g, ',')].forEach((typed) => {
      assert.ok(Array.from(all.util.parseNumber(typed)).some((v) => Math.abs(v - q.answer) <= (q.tolerance || 0) + 1e-9), id + '/' + q.id + ' typed as ' + typed);
    });
  }));
});

test('pending lock and drill session survive save/load; radar history survives "redo"', () => {
  const storage = memoryStorage();
  const a = load({ storage, now: T0, lessons: ['p7-friction'] });
  const p = a.KL.store.profile('p7'), G = a.KL.guard;
  const key = G.pendingKey('L', 'p7-friction', 'p-error');
  G.setPending(p, key, { type: 'mcq', opt: 1, variant: 0 });
  p.drill = { 'p7-friction': { 'p-area': { first: false, tries: 1, done: false } } };
  a.KL.mastery.scoredQuestions(a.KL.lessons['p7-friction']).forEach((q, i) => a.KL.mastery.recordAnswer(p, 'p7-friction', 'answers', q.id, { first: i % 3 !== 0, tries: 1, done: true }));
  const before = JSON.stringify(G.radar(p));
  a.KL.mastery.redoQuestions(p, 'p7-friction');
  assert.equal(JSON.stringify(G.radar(p)), before, 'redoing the questions does not empty the radar');
  a.KL.store.save();
  const b = load({ storage, now: T0, lessons: ['p7-friction'] });
  const p2 = b.KL.store.profile('p7');
  assert.deepEqual(plain(b.KL.guard.getPending(p2, key)), { type: 'mcq', opt: 1, variant: 0 });
  assert.equal(p2.drill['p7-friction']['p-area'].first, false);
  b.KL.guard.clearPending(p2, key);
  assert.equal(b.KL.guard.getPending(p2, key), null);
});

test('skill tip needs at least two measured axes and a real weakness', () => {
  const { KL } = load();
  const mk = (o) => { const r = {}; KL.guard.SKILLS.forEach((s) => { r[s.id] = { n: 9, score: o[s.id] === undefined ? null : o[s.id] }; }); return r; };
  assert.equal(KL.guard.weakest(mk({ care: 0.5 })), null, 'the only axis with data is not "the weakest"');
  assert.equal(KL.guard.weakest(mk({ care: 0.9, reason: 0.8 })), null, 'nothing below 70%');
  assert.equal(KL.guard.weakest(mk({ care: 0.9, reason: 0.55 })), 'reason');
});

test('parent PIN: stored hashed, wrong tries lock out, recovery by the parents\' own answer', () => {
  const pinStorage = memoryStorage();
  const { KL } = load({ now: T0, pinStorage });
  const P = KL.pin;
  assert.equal(P.isSet(), false);
  assert.throws(() => P.setup('12', 'Cau hoi bi mat?', 'tra loi'), /pin/);
  assert.throws(() => P.setup('1234', 'abc', 'tra loi'), /question/);
  assert.throws(() => P.setup('1234', 'Cau hoi bi mat?', 'a'), /answer/);
  P.setup('4821', 'Thành phố bố mẹ gặp nhau?', 'Cần Thơ');
  assert.equal(P.isSet(), true);
  const raw = pinStorage.data['kl.parent'];
  assert.ok(!raw.includes('4821') && !/cần thơ/i.test(raw), 'neither the PIN nor the answer is stored raw');
  assert.equal(P.verify('4820'), false); assert.equal(P.verify('4821'), true);
  assert.equal(P.verifyAnswer('  cần   THƠ '), true, 'answer is case and space tolerant');
  assert.equal(P.verifyAnswer('hà nội'), false);
  P.changePin('9999'); assert.equal(P.verify('4821'), false); assert.equal(P.verify('9999'), true);
  for (let i = 0; i < P.MAX_TRIES; i++) P.verify('0000');
  assert.ok(P.lockedFor() > 0);
  assert.equal(P.verify('9999'), false, 'even the right PIN waits during the lockout');
  KL.now = () => new Date(new Date(T0).getTime() + P.LOCK_MS + 1000);
  assert.equal(P.verify('9999'), true);
  KL.store.save();
  assert.ok(!KL.store.exportJSON().includes('answerHash'), 'the PIN record is not in backups');
});

test('a mistake on a retry wording (variants) keeps which wording it was, and optionOf names the option the child saw', () => {
  const { KL } = load({ now: T0, lessons: ['m3-numbers-10000', 'm3-numbers-100000'] });
  const p = KL.store.profile('p3'), G = KL.guard, id = 'm3-numbers-100000';
  const q = KL.lessons[id].steps.practice.questions.find((x) => x.id === 'p-expand');
  assert.ok(q.variants && q.variants.length, 'p-expand has a retry wording');
  G.logMistake(p, { lesson: id, step: 'practice', q: 'p-expand', opt: 1, variant: 0 });
  G.logMistake(p, { lesson: id, step: 'practice', q: 'p-expand', opt: 1, variant: 1 });
  assert.equal(p.mistakes[0].variant, undefined, 'the first wording stores no variant (old entries look the same)');
  assert.equal(p.mistakes[1].variant, 1);
  const g = plain(G.groups(p)).find((x) => x.q === 'p-expand');
  assert.deepEqual(g.opts, { 1: 1, '1:1': 1 });
  assert.equal(G.optionOf(q, '1').text.vi, q.options[1].text.vi);
  assert.equal(G.optionOf(q, '1:1').text.vi, q.variants[0].options[1].text.vi);
  assert.notEqual(G.optionOf(q, '1').text.vi, G.optionOf(q, '1:1').text.vi);
  assert.equal(G.optionOf(q, '9'), null); assert.equal(G.optionOf(q, '5:0'), null); assert.equal(G.optionOf(null, '0'), null);
});

test('findQuestion: a question wins over a review card that reuses its id; the card is still found when no question has it', () => {
  const KL = load({ lessons: true }).KL;
  let clashes = 0;
  KL.nodeOrder.forEach((id) => {
    assert.ok(KL.lessons[id], 'missing loaded lesson for manifest node ' + id);
    const st = KL.lessons[id].steps;
    const qs = st.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(st.practice.questions, st.apply.questions);
    (st.review.cards || []).forEach((c) => {
      const q = qs.find((x) => x.id === c.id);
      const hit = KL.guard.findQuestion(id, c.id);
      if (q) { clashes++; assert.ok(hit && hit.q && hit.q.id === c.id && !hit.card, id + '/' + c.id + ' resolves to the question'); }
      else assert.ok(hit && hit.card && hit.step === 'review', id + '/' + c.id + ' resolves to the card');
    });
  });
  assert.ok(clashes > 0, 'the app still has lessons that reuse an id (m5-speed, m7-data…): keep this test meaningful');
});

test('mistake states: right after misses turns yellow (not counted), next day it is due, a first try then fixes it', () => {
  const { KL } = load({ now: T0, lessons: ['p7-friction'] });
  const p = KL.store.profile('p7'), G = KL.guard;
  const day = (n) => { const d = new Date(new Date(T0).getTime() + n * 864e5); KL.now = () => new Date(d.getTime()); };
  day(0);
  for (let i = 0; i < 8; i++) G.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-error', opt: 2 });
  G.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-area', opt: 1 });
  let gs = plain(G.groups(p));
  assert.equal(gs.length, 2, 'eight misses of one question are one group');
  assert.equal(gs.find((g) => g.q === 'p-error').count, 8, 'with the number of tries kept');
  assert.equal(gs.filter(G.isTodo).length, 2);
  assert.equal(G.noteResult(p, 'p7-friction', 'p-error', { done: false, first: false }), 0, 'not done: nothing changes');
  assert.equal(G.noteResult(p, 'p7-friction', 'p-error', { done: true, first: false }), 8);
  gs = plain(G.groups(p));
  assert.equal(gs.find((g) => g.q === 'p-error').state, 'yellow');
  assert.equal(gs.filter(G.isTodo).length, 1, 'yellow does not count on the menu badge');
  assert.equal(plain(G.byLesson(p))[0].todo, 1);
  day(1);
  gs = plain(G.groups(p));
  assert.equal(gs.find((g) => g.q === 'p-error').state, 'due', 'understood yesterday: ask again today');
  assert.equal(gs.filter(G.isTodo).length, 2);
  G.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-error', opt: 2 });
  assert.equal(plain(G.groups(p)).find((g) => g.q === 'p-error').state, 'red', 'a new miss turns it red again');
  G.noteResult(p, 'p7-friction', 'p-error', { done: true, first: true });
  assert.equal(plain(G.groups(p)).find((g) => g.q === 'p-error').state, 'fixed', 'right on the first try clears every old miss');
});

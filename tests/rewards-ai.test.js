/* [Fable] Badges, fair weekly contest, achievement codes, and the optional Claude API layer (mock fetch only: no real API call). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, memoryStorage } = require('./helpers');
const NOW = '2026-11-25T10:00:00';            // a Wednesday
const plain = (x) => JSON.parse(JSON.stringify(x));
const at = (KL, iso) => { const d = new Date(iso); KL.now = () => new Date(d.getTime()); };

function study(KL, p, iso, what) { at(KL, iso); KL.store.logEvent(p, what || 'step', {}); }

test('week starts on Monday; streak counts back from today or yesterday', () => {
  const { KL } = load({ now: NOW });
  const R = KL.rewards, p = KL.store.profile('p7');
  assert.equal(R.weekKey(new Date(NOW)), '2026-11-23');
  assert.equal(R.weekKey(new Date('2026-11-29T23:00:00')), '2026-11-23');
  assert.equal(R.weekKey(new Date('2026-11-30T00:10:00')), '2026-11-30');
  ['2026-11-22T09:00:00', '2026-11-23T09:00:00', '2026-11-24T09:00:00'].forEach((d) => study(KL, p, d));
  assert.equal(R.streak(p, new Date(NOW)), 3, 'today not studied yet does not break the streak');
  assert.equal(R.streak(p, new Date('2026-11-27T09:00:00')), 0);
});

test('contest is effort-based and fair across grades; blind clicks cost points', () => {
  const { KL } = load({ now: NOW, lessons: ['p7-friction'] });
  const R = KL.rewards, big = KL.store.profile('p7'), small = KL.store.profile('p3');
  // same effort pattern for both: 3 study days, 5 reviews, 1 mistake understood + fixed
  [big, small].forEach((p) => {
    ['2026-11-23T09:00:00', '2026-11-24T09:00:00', '2026-11-25T09:00:00'].forEach((d) => study(KL, p, d));
    for (let i = 0; i < 5; i++) study(KL, p, '2026-11-25T09:30:00', 'review');
    const m = KL.guard.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-error', opt: 1 }); m.gate = 'pass';
    KL.guard.markFixed(p, 'p7-friction', 'p-error');
  });
  // the grade-7 child ALSO answered 200 more questions: must not matter
  for (let i = 0; i < 200; i++) KL.guard.noteAnswer(big, true);
  at(KL, NOW);
  const a = R.week(big), b = R.week(small);
  assert.equal(a.total, b.total, 'equal effort gives equal points whatever the grade or the number of questions');
  assert.deepEqual(plain(a.raw), { days: 3, solid: 0, reviews: 5, fixed: 1, understood: 1, blind: 0 });
  assert.equal(a.total, 30 + 5 + 8 + 2);
  for (let i = 0; i < 4; i++) KL.guard.logMistake(small, { lesson: 'p7-friction', step: 'practice', q: 'p-area', opt: null, fast: true });
  assert.equal(R.week(small).total, b.total - 8);
  // last week's work does not count this week
  at(KL, '2026-12-02T10:00:00');
  assert.equal(R.week(big).total, 0);
});

test('weekly challenges give a bonus when done', () => {
  const { KL } = load({ now: NOW, lessons: ['p7-friction'] });
  const R = KL.rewards, p = KL.store.profile('p7');
  ['23', '24', '25', '26', '27'].forEach((d) => study(KL, p, '2026-11-' + d + 'T09:00:00'));
  at(KL, '2026-11-27T12:00:00');
  const w = R.week(p);
  assert.equal(w.challenges.find((c) => c.id === 'days5').done, true);
  assert.equal(w.parts.challenges, 20);
  assert.equal(w.total, 50 + 20);
});

test('achievement code: round trip, typo detection, wrong week, own code, never touches progress', () => {
  const a = load({ now: NOW, lessons: ['p7-friction'] });        // big brother's computer
  const p7 = a.KL.store.profile('p7');
  ['2026-11-23T09:00:00', '2026-11-24T09:00:00'].forEach((d) => study(a.KL, p7, d)); at(a.KL, NOW);
  const code = a.KL.rewards.makeCode(p7);
  assert.match(code, /^KL-[0-9a-z.]+-[0-9a-z]{3}$/);
  assert.ok(code.length < 60);
  assert.ok(!code.includes(p7.name));
  const b = load({ now: NOW, lessons: ['p7-friction'] });        // little brother's computer
  const st = b.KL.store.state, before = JSON.stringify(st.profiles);
  const read = b.KL.rewards.importCode(st, 'p3', code);
  assert.equal(read.total, 20); assert.equal(read.profileId, 'p7');
  assert.equal(JSON.stringify(st.profiles), before, 'importing a code changes no progress');
  const board = plain(b.KL.rewards.board(st));
  assert.deepEqual(board.map((r) => [r.id, r.total, r.source]), [['p7', 20, 'code'], ['p3', 0, 'local']]);
  assert.throws(() => b.KL.rewards.importCode(st, 'p7', code), /own/);
  assert.throws(() => b.KL.rewards.readCode(code.replace(/\.20\./, '.90.')), /checksum/);
  assert.throws(() => b.KL.rewards.readCode('hello'), /format/);
  at(b.KL, '2026-12-03T10:00:00');
  assert.throws(() => b.KL.rewards.importCode(st, 'p3', code), /week/);
  assert.equal(plain(b.KL.rewards.board(st)).find((r) => r.id === 'p7').source, 'local', 'an old code is ignored the following week');
  // survives save/load, and export contains it but no API key
  b.KL.store.save(); b.KL.store.importJSON(b.KL.store.exportJSON());
  assert.equal(b.KL.store.state.rivals.p7.total, 20);
});

test('badges: earned from understanding and persistence, recorded once, never removed', () => {
  const { KL } = load({ now: NOW, lessons: ['p7-friction'] });
  const R = KL.rewards, p = KL.store.profile('p7');
  assert.deepEqual(plain(R.sync(p)), []);
  KL.store.lessonRec(p, 'p7-friction').passed = true;
  const m = KL.guard.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-error', opt: 1 });
  KL.guard.markFixed(p, 'p7-friction', 'p-error');
  const fresh = R.sync(p).map((b) => b.id);
  assert.deepEqual(plain(fresh).sort(), ['first-solid', 'fixer-1']);
  assert.deepEqual(plain(R.sync(p)), [], 'not awarded twice');
  KL.store.lessonRec(p, 'p7-friction').passed = false;
  assert.ok(R.badges(p).find((b) => b.badge.id === 'first-solid').earned, 'badges are kept');
  // 100 fast blind answers must not earn the "no guessing" badge
  for (let i = 0; i < 40; i++) { KL.guard.noteAnswer(p, true); KL.guard.noteFast(p); }
  assert.equal(R.badges(p).find((b) => b.badge.id === 'careful').have < 30, true);
  void m;
  R.BADGES.forEach((b) => assert.ok(b.vi && b.en && b.dvi && b.den, b.id));
});

/* ---------- AI ---------- */
function mockFetch(reply, log) {
  return (url, init) => { log.push({ url, init }); return typeof reply === 'function' ? reply(url, init) : Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({ content: [{ type: 'text', text: reply }] }) }); };
}
const GOOD = JSON.stringify({ rootCauses: ['Nhầm ma sát nghỉ luôn lớn hơn lực đẩy.'], actions: ['Việc 1', 'Việc 2', 'Việc 3'], reviewLessons: ['Lực ma sát'], child: 'Con làm tốt lắm.' });

test('AI: off by default, key lives only in its own storage, never in the export', async () => {
  const aiStorage = memoryStorage();
  const { KL } = load({ now: NOW, lessons: ['p7-friction'], aiStorage });
  assert.equal(KL.ai.configured(), false);
  await assert.rejects(KL.ai.call({ system: 's', user: 'u' }), (e) => e.code === 'nokey');
  KL.ai.save({ key: 'sk-ant-SECRET-1234567890' });
  assert.equal(KL.ai.configured(), true);
  assert.equal(KL.ai.maskedKey().includes('SECRET'), false);
  KL.store.save();
  assert.ok(!KL.store.exportJSON().includes('SECRET'));
  assert.ok(!JSON.stringify(KL.store.backend.data).includes('SECRET'));
  assert.ok(!KL.rewards.makeCode(KL.store.profile('p7')).includes('SECRET'));
  KL.ai.clearKey();
  assert.equal(KL.ai.configured(), false);
  assert.ok(!JSON.stringify(aiStorage.data).includes('SECRET'));
});

test('AI: request shape matches the documented Messages API and carries no learner name', async () => {
  const { KL } = load({ now: NOW, lessons: ['p7-friction'] });
  const p = KL.store.profile('p7'); p.name = 'TênRấtRiêng';
  KL.guard.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-error', opt: 1 });
  KL.ai.save({ key: 'sk-ant-test' });
  const log = []; KL.ai.fetch = mockFetch(GOOD, log);
  const res = await KL.ai.analyze(p);
  assert.equal(res.source, 'ai'); assert.equal(res.parent.actions.length, 3); assert.equal(res.child, 'Con làm tốt lắm.');
  assert.equal(log.length, 1);
  assert.equal(log[0].url, 'https://api.anthropic.com/v1/messages');
  const h = log[0].init.headers, body = JSON.parse(log[0].init.body);
  assert.equal(log[0].init.method, 'POST');
  assert.equal(h['x-api-key'], 'sk-ant-test'); assert.equal(h['anthropic-version'], '2023-06-01'); assert.equal(h['content-type'], 'application/json');
  assert.equal(h['anthropic-dangerous-direct-browser-access'], 'true');
  assert.equal(body.model, 'claude-sonnet-5-5'); assert.ok(body.max_tokens > 0); assert.equal(body.messages[0].role, 'user');
  assert.ok(!log[0].init.body.includes('TênRấtRiêng'), 'no name is sent');
  assert.ok(!log[0].init.body.includes('sk-ant-test'), 'the key is only in the header');
  const sent = JSON.parse(body.messages[0].content);
  assert.equal(sent.grade, 7); assert.equal(sent.mistakes[0].lessonId, 'p7-friction'); assert.ok(sent.mistakes[0].wrongChoices.length === 1);
  await KL.ai.analyze(p);
  assert.equal(log.length, 1, 'same data is answered from the cache');
  KL.ai.save({ model: 'claude-other' }); KL.guard.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-area', opt: 1 });
  await KL.ai.analyze(p);
  assert.equal(JSON.parse(log[1].init.body).model, 'claude-other', 'model id is configurable');
});

test('AI: falls back to the local analysis on network failure, bad JSON, bad key; daily limit holds', async () => {
  const { KL } = load({ now: NOW, lessons: ['p7-friction'] });
  const p = KL.store.profile('p7');
  KL.guard.logMistake(p, { lesson: 'p7-friction', step: 'practice', q: 'p-error', opt: 1 });
  const local = KL.ai.localAnalysis(p);
  assert.equal(local.source, 'local'); assert.equal(local.parent.actions.length, 3);
  assert.equal(plain(await KL.ai.analyze(p)).source, 'local', 'no key: local, no call');
  KL.ai.save({ key: 'k', dailyLimit: 3 });
  let log = [];
  KL.ai.fetch = mockFetch(() => Promise.reject(new TypeError('Failed to fetch')), log);
  let r = await KL.ai.analyze(p);
  assert.equal(r.source, 'local'); assert.match(r.error.vi, /start\.command/);
  KL.ai.fetch = mockFetch('xin lỗi, không phải JSON', log);
  r = await KL.ai.analyze(p); assert.equal(r.source, 'local'); assert.ok(r.error);
  KL.ai.fetch = mockFetch(() => Promise.resolve({ ok: false, status: 401, json: () => Promise.resolve({ error: { message: 'invalid x-api-key' } }) }), log);
  await assert.rejects(KL.ai.testConnection(), (e) => e.code === 'auth' && /key/.test(e.bi.en));
  await assert.rejects(KL.ai.testConnection(), (e) => e.code === 'limit', 'fourth call today is refused before any request');
  assert.equal(log.length, 3);
  KL.now = () => new Date('2026-11-26T10:00:00');
  KL.ai.fetch = mockFetch('OK', log);
  assert.equal(await KL.ai.testConnection(), 'OK', 'the limit resets the next day');
});

test('AI never decides the radar numbers', async () => {
  const { KL } = load({ now: NOW, lessons: ['p7-friction'] });
  const p = KL.store.profile('p7');
  const before = JSON.stringify(KL.guard.radar(p));
  KL.ai.save({ key: 'k' });
  KL.ai.fetch = mockFetch(JSON.stringify({ rootCauses: ['x'], actions: ['a', 'b', 'c'], reviewLessons: [], child: 'c', skillsPercent: { concept: 100 } }), []);
  const r = await KL.ai.analyze(p);
  assert.equal(r.skillsPercent, undefined);
  assert.equal(JSON.stringify(KL.guard.radar(p)), before);
});

test('achievement code works for every learner id the app makes, not only Kali and Soda', () => {
  const a = load({ now: NOW, lessons: ['p7-friction'] });
  const p7 = a.KL.store.profile('p7');
  ['2026-11-23T09:00:00'].forEach((d) => study(a.KL, p7, d)); at(a.KL, NOW);
  for (const id of ['u1', 'u12', 'learnerm4k2abcd1234']) {
    const code = a.KL.rewards.makeCode(Object.assign({}, p7, { id }));
    assert.equal(a.KL.rewards.readCode(code).profileId, id, id + ' round-trips');
  }
  for (const id of ['P7', '1abc', 'u-1', '', 'a'.repeat(33)]) assert.equal(a.KL.rewards.codeId(id), false, JSON.stringify(id) + ' is not a learner id');
});

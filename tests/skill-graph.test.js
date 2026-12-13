/* Skill prerequisites (js/skill-graph.js): every link is real, the root-cause search, the evidence kinds, the live map targets
 * and the parents' five answers. Fake profiles only (p3, p7 of tests/helpers.js). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const same = (a, b, m) => assert.equal(JSON.stringify(a), JSON.stringify(b), m);   // values from the app sandbox: compare as JSON

const NOW = '2027-01-10T09:00:00';
function setup() {
  const env = load({ lessons: true, exams: true, now: NOW });
  ['js/skill-map.js', 'js/skill-map-sinh7.js', 'js/gen.js', 'js/gen-toan3.js', 'js/today.js', 'js/skill-graph.js'].forEach(env.run);
  const KL = env.KL;
  return { KL, T: KL.today, G: KL.skillGraph, p3: KL.store.profile('p3'), p7: KL.store.profile('p7') };
}
const day = (n) => new Date(new Date(NOW).getTime() + n * 864e5).toISOString();
function adder(T, p) {
  let t = 0;
  return (skill, q, r = 'miss', src = 'skill') => T.addEvidence(p, skill, { q, r, src, lesson: T.skill(skill).lesson, at: day(t++ / 10) });
}
function notesOf(KL, lesson) { return ((KL.lessons[lesson] && KL.lessons[lesson].steps.summary.links) || []).map((l) => l.note); }

test('every edge resolves, its explanation is a note the lessons already show (or a rule written in both lessons)', () => {
  const { KL, G } = setup();
  assert.equal(G.edges().length, G.EDGES.length, 'unresolved: ' + G.EDGES.filter((e) => !G.resolve(e)).map((e) => e.to + '<-' + e.from).join(', '));
  const seen = new Set();
  G.edges().forEach((e) => {
    const id = e.to + '<-' + e.from;
    assert.ok(!seen.has(id), 'duplicate ' + id); seen.add(id);
    assert.notEqual(e.to, e.from);
    assert.ok(e.why.vi && e.why.en && !/[ăâđêôơư]/i.test(e.why.en), id + ' bilingual why');
    if (e.source.proof) {
      e.source.proof.forEach(([lesson, text]) => assert.ok(require('fs').readFileSync(require('path').join(__dirname, '..', 'lessons', lesson, 'lesson.js'), 'utf8').includes(text), id + ': ' + lesson + ' states ' + text));
    } else {
      const a = e.source.lesson, b = e.source.link;
      assert.ok(notesOf(KL, a).includes(e.why) || notesOf(KL, b).includes(e.why), id + ': the note is in the summary links of ' + a + ' or ' + b);
    }
  });
});

test('kind follows the manifest: "needs" only for a real prerequisite chain (or the same lesson), else "link"', () => {
  const { KL, G } = setup();
  G.edges().forEach((e) => {
    const a = e.toSkill.lesson, b = e.fromSkill.lesson;
    const up = new Set(), stack = [a];
    while (stack.length) (KL.nodes[stack.pop()].prerequisites || []).forEach((x) => { if (!up.has(x)) { up.add(x); stack.push(x); } });
    assert.equal(e.kind, a === b || up.has(b) ? 'needs' : 'link', e.to + '<-' + e.from);
  });
  assert.equal(G.edges().find((e) => e.to === 'pq-direct' && e.from === 'prop-cross').kind, 'needs');
  assert.equal(G.edges().find((e) => e.to === 'prop-cross' && e.from === 'm6-fr-cmp').kind, 'link');
});

test('the graph has no loop', () => {
  const { G } = setup();
  const state = {};
  function visit(id, trail) {
    if (state[id] === 'done') return;
    assert.notEqual(state[id], 'open', 'loop: ' + trail.concat(id).join(' <- '));
    state[id] = 'open';
    G.into(id).forEach((e) => visit(e.from, trail.concat(id)));
    state[id] = 'done';
  }
  G.edges().forEach((e) => visit(e.to, []));
});

test('chains of three or more steps: Toán 3 and Toán 7, and tỉ lệ thuận → tỉ lệ thức → phân số bằng nhau', () => {
  const { G, T } = setup();
  const g3 = G.longestChain('ex-order');
  assert.ok(g3.length >= 3 && g3.every((id) => T.skill(id).course === 'toan3'), g3.join(' <- '));
  const g7 = G.longestChain('pq-direct');
  assert.ok(g7.length >= 3, g7.join(' <- '));
  assert.ok(G.into('pq-direct').some((e) => e.from === 'prop-cross'));
  assert.ok(G.into('prop-cross').some((e) => e.from === 'm6-fr-cmp' && e.crossGrade));
  assert.ok(G.into('prop-cross').some((e) => e.from === 'r-frac' && !e.crossGrade));
  const cov = G.coverage(['toan3', 'toan7']);
  assert.ok(cov.toan3.withBase >= 20 && cov.toan7.withBase >= 25, JSON.stringify(cov));
  assert.ok(cov.toan7.crossGrade >= 3 && cov.toan7.crossSubject >= 1 && cov.toan3.crossSubject >= 1);
});

test('evidence kinds: none, blank, once, same, two, hint, solo-once, solo, retained', () => {
  const { T, G, p7 } = setup();
  const add = adder(T, p7), kind = (id) => G.trace(p7, id).kind;
  assert.equal(kind('pq-direct'), 'none');
  add('pq-direct', 'a'); assert.equal(kind('pq-direct'), 'once');
  add('pq-direct', 'a'); assert.equal(kind('pq-direct'), 'same', 'the same question twice is not two mistakes');
  add('pq-direct', 'b'); assert.equal(kind('pq-direct'), 'two');
  add('pq-direct', 'c', 'hint'); assert.equal(kind('pq-direct'), 'hint');
  add('prop-share', 'x', 'solo'); assert.equal(kind('prop-share'), 'solo-once');
  add('prop-share', 'y', 'solo'); assert.equal(kind('prop-share'), 'solo');
  add('prop-share', 'z', 're-ok'); assert.equal(kind('prop-share'), 'retained');
  assert.equal(G.VERDICT['solo-once'], 'check', 'right once is not enough');
  assert.equal(G.VERDICT.hint, 'hint', 'right after a hint is not "solid"');
});

test('a blank mock-exam answer is recorded apart from a wrong one and never counted as wrong', () => {
  const { KL, T, G, p7 } = setup();
  const exam = KL.mockExams.get('toan7-t2');
  const tagged = KL.mockExams.items(exam).map((it) => ({ it, s: it.lesson ? T.skillOf(it.lesson, it.ref) : T.skillOf('exam:' + exam.id, it.key) })).filter((x) => !x.s.fallback);
  const [w, b] = [tagged[0], tagged.find((x) => x.s.id !== tagged[0].s.id)];
  T.noteExam(p7, exam, { wrong: [{ key: w.it.key, opt: 1 }, { key: b.it.key, opt: null }] }, day(0));
  const r = (x) => T.evidence(p7)[x.s.id].filter((e) => e.q === (x.it.ref || x.it.key)).map((e) => e.r);
  same(r(w), ['miss']);
  same(r(b), ['blank']);
  if (T.evidence(p7)[b.s.id].every((e) => e.r === 'blank')) {
    assert.equal(T.skillStatus(p7, b.s.id).status, 'unknown', 'a blank says nothing');
    assert.equal(G.trace(p7, b.s.id).kind, 'blank');
  }
});

test('root cause: starts only after two different wrong questions, never infers a weak base from the later skill', () => {
  const { T, G, p7 } = setup();
  const add = adder(T, p7);
  add('pq-direct', 'a'); add('pq-direct', 'a');
  assert.equal(G.rootCause(p7, 'pq-direct').active, false, 'same question twice');
  add('pq-direct', 'b');
  const rc = G.rootCause(p7, 'pq-direct');
  assert.equal(rc.active, true);
  assert.equal(rc.state, 'check');
  assert.equal(rc.next.action, 'check');
  assert.equal(rc.next.skill.id, 'prop-cross', 'the first earlier step, by its own (missing) evidence');
  assert.equal(G.trace(p7, 'prop-cross').kind, 'none', 'nothing written on the base skill');
  assert.ok(rc.tree.every((n) => n.verdict === 'check' && !n.children.length), 'no data on a base: stop there, do not go deeper');
  assert.ok(rc.tree.some((n) => n.skill.id === 'prop-share'), 'every branch is listed');
  assert.ok(rc.path[0].edge.why.vi.length > 10);
});

test('root cause: several levels down, then back up step by step to the first skill', () => {
  const { T, G, p7 } = setup();
  const add = adder(T, p7);
  add('pq-direct', 'a'); add('pq-direct', 'b');
  add('prop-cross', 'c'); add('prop-cross', 'd');           // the base is wrong on two of ITS OWN questions
  let rc = G.rootCause(p7, 'pq-direct');
  assert.equal(rc.path.map((n) => n.skill.id).join('>'), 'prop-cross>r-frac', 'one level deeper: check r-frac');
  assert.equal(rc.next.action, 'check');
  assert.equal(rc.path[1].depth, 2);
  add('r-frac', 'e', 'solo'); add('r-frac', 'f', 'solo');
  rc = G.rootCause(p7, 'pq-direct');
  assert.equal(rc.next.skill.id, 'm6-fr-cmp', 'the second branch under prop-cross (Toán 6: phân số bằng nhau)');
  assert.equal(rc.next.mode, 'practise', 'a grade-6 skill reached from Toán 7 can be practised');
  add('m6-fr-cmp', 'g', 'solo'); add('m6-fr-cmp', 'h', 'solo');
  rc = G.rootCause(p7, 'pq-direct');
  assert.equal(rc.state, 'review');
  same([rc.next.skill.id, rc.next.action], ['prop-cross', 'practise']);
  assert.equal(G.returnTo(p7, 'prop-cross').skill.id, 'pq-direct', 'after the base: back to the first skill');
  add('prop-cross', 'i', 'solo'); add('prop-cross', 'j', 'solo');
  rc = G.rootCause(p7, 'pq-direct');
  same([rc.next.skill.id, rc.next.action, rc.state], ['prop-share', 'check', 'check'], 'the other branch of pq-direct still has no data');
  add('prop-share', 'k', 'solo'); add('prop-share', 'l', 'solo');
  rc = G.rootCause(p7, 'pq-direct');
  same([rc.state, rc.next.action, rc.next.skill.id], ['ready', 'retry', 'pq-direct']);
  add('pq-direct', 'm', 're-ok');
  assert.equal(G.rootCause(p7, 'pq-direct').active, false);
});

test('root cause: no loop even if a loop is added, a shared base is visited once, profiles stay apart', () => {
  const { T, G, p7, p3 } = setup();
  G.EDGES.push({ to: 'r-frac', from: 'pq-direct' }); G.reset();
  try {
    const add = adder(T, p7);
    ['pq-direct', 'prop-cross', 'r-frac'].forEach((s) => { add(s, s + '1'); add(s, s + '2'); });
    const rc = G.rootCause(p7, 'pq-direct');
    const ids = [];
    (function walk(list) { list.forEach((n) => { ids.push(n.skill.id); walk(n.children); }); })(rc.tree);
    assert.equal(new Set(ids).size, ids.length, 'each skill once: ' + ids.join(','));
    assert.ok(!ids.includes('pq-direct'));
  } finally { G.EDGES.pop(); G.reset(); }
  assert.equal(G.rootCause(p3, 'pq-direct').active, false, 'the other child has no evidence');
  assert.equal(G.reachable(p3, 'pq-direct'), false, 'a grade-3 child cannot open a Toán 7 practice set');
});

test('grade 3: chia số có năm chữ số traces to its own earlier steps', () => {
  const { T, G, p3 } = setup();
  const add = adder(T, p3);
  add('m5-div', 'a'); add('m5-div', 'b');
  const rc = G.rootCause(p3, 'm5-div');
  same(rc.tree.map((n) => n.skill.id).sort(), ['md-rem', 'o4-muldiv']);
  assert.equal(rc.tree.find((n) => n.skill.id === 'md-rem').edge.kind, 'link');
  assert.equal(rc.tree.find((n) => n.skill.id === 'o4-muldiv').edge.kind, 'needs');
});

test('live map targets respect lesson locks', () => {
  const { KL, G, p7 } = setup();
  p7.unlockAll = false;
  assert.equal(KL.mastery.state(p7, 'm7-proportional'), 'locked');
  same(G.target(p7, 'pq-direct'), { href: '#/lesson/m7-proportional', mode: 'unlock' });
  assert.equal(G.target(p7, 'prop-cross').mode, 'practise');
  assert.equal(G.target(p7, 'm6-fr-cmp').href, '#/today/skill/m6-fr-cmp');
});

test("parents' five answers: evidence and dates, blanks apart, redo is not long-term memory, one action with a question", () => {
  const { T, G, p7, p3 } = setup();
  let r = G.parentInsight(p7, 'toan7');
  assert.equal(r.seen, 0);
  assert.equal(r.understood.length + r.stuck.length + r.causes.length, 0);
  assert.ok(r.action.href && r.action.ask.vi && r.action.ask.en);
  const add = adder(T, p7);
  add('pq-direct', 'a'); add('pq-direct', 'b');
  add('prop-share', 'x', 'solo'); add('prop-share', 'y', 'solo'); add('prop-share', 'z', 're-ok');
  add('r-sign', 's'); T.evidence(p7)['r-sign'].at(-1).r = 'hint';
  T.addEvidence(p7, 'pow-sign', { q: 'q1', r: 'blank', src: 'exam', lesson: 'm7-powers' });
  r = G.parentInsight(p7, 'toan7');
  same(r.understood.map((x) => x.skill.id), ['prop-share']);
  assert.equal(r.understood[0].certainty, 'high');
  same(r.stuck.map((x) => x.skill.id), ['pq-direct', 'r-sign']);
  same(r.blanks.map((x) => x.skill.id), ['pow-sign']);
  assert.equal(r.causes[0].target.id, 'pq-direct');
  assert.equal(r.retention.rechecks.length, 1);
  assert.equal(r.retention.rechecks[0].ok, true);
  assert.equal(r.retention.redo, 1, 'right after a hint is counted as a redo');
  assert.equal(r.action.kind, 'check');
  assert.equal(r.action.skill.id, 'prop-cross');
  assert.match(r.action.ask.vi, /bước nào/);
  assert.equal(G.parentInsight(p3, 'toan3').seen, 0, 'the other child is untouched');
});

test('docs/DO-THI-KY-NANG.md is generated from the current graph', () => {
  const fs = require('fs'), path = require('path');
  assert.equal(fs.readFileSync(path.join(__dirname, '..', 'docs', 'DO-THI-KY-NANG.md'), 'utf8'), require('../tools/skill-graph-report.js').table());
});

test("parents' action: old wrong answers left in the log do not contradict a skill done right since", () => {
  const { KL, T, G, p7 } = setup();
  T.skipWhere(p7, 'toan7');
  const add = adder(T, p7);
  KL.guard.logMistake(p7, { lesson: 'm7-proportional', step: 'practice', q: 'p-swap', opt: 0, type: 'mcq' });
  add('pq-direct', 'p-swap'); add('pq-direct', 'c-coef', 'solo'); add('pq-direct', 'p-connect', 'solo'); add('pq-direct', 'p-share', 're-ok');
  const r = G.parentInsight(p7, 'toan7');
  assert.equal(r.action.kind, 'drill');
  assert.match(r.action.what.vi, /đã tự làm đúng .* câu sai cũ/);
});

test('a locked lesson stays locked on the map, unless the child already answered that skill (a test): then it can be practised', () => {
  const { T, G, p3 } = setup();
  p3.unlockAll = false;
  assert.equal(G.target(p3, 'm5-div').mode, 'unlock');
  T.addEvidence(p3, 'm5-div', { q: 'p-rem', r: 'miss', src: 'exam', lesson: 'm3-muldiv-100000' });
  assert.equal(G.target(p3, 'm5-div').mode, 'practise');
  T.addEvidence(p3, 'o4-muldiv', { q: 'p-zero', r: 'blank', src: 'exam', lesson: 'm3-ops-10000' });
  assert.equal(G.target(p3, 'o4-muldiv').mode, 'unlock', 'a blank is no answer');
});

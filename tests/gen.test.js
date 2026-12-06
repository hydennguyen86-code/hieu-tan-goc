/* Câu hỏi sinh theo tham số (js/gen.js + js/gen-toan3.js) and how the learning path uses them; yêu cầu cần đạt of Toán 3.
 * Fake profiles only. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const NOW = '2027-01-10T09:00:00';
const SEEDS = 600;
function setup() {
  const env = load({ lessons: true, exams: true, now: NOW });
  ['js/skill-map.js', 'js/gen.js', 'js/gen-toan3.js', 'js/today.js'].forEach(env.run);
  const KL = env.KL, p3 = KL.store.profile('p3');
  KL.today.skipWhere(p3, 'toan3');
  return { KL, G: KL.gen, T: KL.today, p3 };
}
const numbersIn = (s) => (s.match(/\d[\d\u00a0]*/g) || []).map((x) => Number(x.replace(/\u00a0/g, '')));

test('every template: many seeds, right maths, numbers within 100 000, distinct common errors, bilingual text', () => {
  const { KL, G } = setup();
  const all = G.templates();
  assert.ok(all.length >= 8, 'eight pilot templates');
  all.forEach((t) => {
    assert.ok(KL.lessons[t.lesson], t.id + ': lesson');
    const answers = new Set(), prompts = new Set();
    for (let seed = 1; seed <= SEEDS; seed++) {
      const id = G.idOf(t.id, seed), q = G.question(t.lesson, id);
      assert.ok(q, id + ' builds');
      assert.equal(q.id, id);
      assert.equal(q.type, 'numeric'); assert.equal(q.tolerance, 0);
      assert.ok(Number.isInteger(q.answer) && q.answer > 0 && q.answer <= 100000, id + ' answer ' + q.answer);
      numbersIn(q.prompt.vi).forEach((n) => assert.ok(n <= 100000, id + ' number ' + n));
      assert.deepEqual(numbersIn(q.prompt.vi), numbersIn(q.prompt.en), id + ' same numbers vi/en');
      assert.ok(q.commonErrors.length >= 1, id + ' has a common error');
      const vals = q.commonErrors.map((e) => e.value);
      assert.equal(new Set(vals).size, vals.length, id + ' distinct errors');
      vals.forEach((v) => { assert.notEqual(v, q.answer, id + ' error equals answer'); assert.ok(Number.isInteger(v) && v >= 0, id + ' error ' + v); });
      q.commonErrors.forEach((e) => assert.ok(e.code && e.feedback.vi && e.feedback.en, id + ' error text'));
      ['prompt', 'wrongFeedback', 'explain'].forEach((k) => assert.ok(q[k].vi && q[k].en && !/[ăâđêôơư]/i.test(q[k].en), id + ' ' + k));
      assert.ok(q.explain.vi.endsWith(KL.gen.fmt(q.answer) + '.'), id + ' explanation ends on the answer');
      answers.add(q.answer); prompts.add(q.prompt.vi);
    }
    assert.ok(prompts.size >= 60 && answers.size >= 12, t.id + ' gives many different questions (' + prompts.size + ' prompts, ' + answers.size + ' answers)');
  });
});

test('the explanation really computes the answer (the steps in the text add up)', () => {
  const { G } = setup();
  G.templates().forEach((t) => {
    for (let seed = 1; seed <= 200; seed++) {
      const q = G.question(t.lesson, G.idOf(t.id, seed));
      const expr = q.prompt.en.replace(/^Work out the value: /, '').replace(/\.$/, '').replace(/\u00a0/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
      assert.match(expr, /^[\d()+\-*/ ]+$/, expr);
      assert.equal(Function('return ' + expr)(), q.answer, t.id + '#' + seed + ': ' + expr);   // the template's answer = ordinary precedence
    }
  });
});

test('ids: same id, same question; bad ids and a wrong lesson give null; findQuestion knows generated ids', () => {
  const { KL, G } = setup();
  const id = G.idOf('ex3-add-mul', 42);
  assert.deepEqual(G.question('m3-expressions', id), G.question('m3-expressions', id));
  assert.equal(G.question('m3-roman', id), null);
  ['gen.ex3-add-mul', 'gen.ex3-add-mul.0', 'gen.ex3-add-mul.1.5', 'gen.nope.3', 'gen.ex3-add-mul.999999', 'p-mixed'].forEach((bad) => assert.equal(G.question('m3-expressions', bad), null, bad));
  const hit = KL.guard.findQuestion('m3-expressions', id);
  assert.equal(hit.step, 'practice'); assert.equal(hit.q.id, id);
  assert.equal(KL.guard.findQuestion('m3-expressions', 'p-mixed').q.id, 'p-mixed', 'normal questions unchanged');
});

test('forSkill: round robin over templates, different children get different numbers, used ids are skipped', () => {
  const { G } = setup();
  const a = G.forSkill('ex-order', 8, null, 'child-a'), b = G.forSkill('ex-order', 8, null, 'child-b');
  assert.equal(a.length, 8); assert.equal(new Set(a).size, 8);
  assert.deepEqual(new Set(a.map((x) => G.skillOf(x))), new Set(['ex-order']));
  assert.equal(new Set(a.map((x) => x.split('.')[1])).size, 4, 'all four ex-order templates');
  assert.notDeepEqual(a, b);
  const next = G.forSkill('ex-order', 4, a.slice(0, 4), 'child-a');
  next.forEach((x) => assert.ok(!a.slice(0, 4).includes(x)));
  assert.equal(G.forSkill('no-such-skill', 3).length, 0);
});

test('learning path: generated questions join the pool, count as evidence of their skill, and fill the re-check', () => {
  const { KL, T, p3 } = setup();
  const skill = T.skill('ex-order');
  const pool = T.poolOf(skill, p3), gen = pool.filter((x) => x.src === 'gen');
  assert.ok(gen.length >= 4, 'generated questions in the pool');
  assert.equal(pool.filter((x) => x.src === 'lesson').length, skill.qs.length, 'lesson questions first, unchanged');
  assert.equal(T.skillOf('m3-expressions', gen[0].q).id, 'ex-order');
  assert.ok(T.skillOf('m3-roman', gen[0].q).fallback, 'a generated id under another lesson is not this skill');

  // the child has done every lesson question of the skill: practice and re-check move on to generated ones
  skill.qs.forEach((q) => T.addEvidence(p3, 'ex-order', { r: 'solo', q, lesson: 'm3-expressions', src: 'skill', at: '2027-01-09T09:00:00' }));
  const picked = T.chooseQuestions(p3, skill, 3);
  assert.ok(picked.every((x) => x.src === 'gen'), JSON.stringify(picked.map((x) => x.q)));
  picked.forEach((x) => T.addEvidence(p3, 'ex-order', { r: 'solo', q: x.q, lesson: x.lesson, src: 'skill' }));
  const f = T.afterSession(p3, 'ex-order', picked.map((x) => x.q));
  assert.ok(f && KL.gen.isId(f.q) && !picked.some((x) => x.q === f.q), 're-check with another generated question: ' + JSON.stringify(f));
  assert.ok(KL.guard.findQuestion(f.lesson, f.q).q, 'the re-check question opens');
  const again = T.chooseQuestions(p3, skill, 3).map((x) => x.q);
  picked.forEach((x) => assert.ok(!again.includes(x.q), 'a generated question already answered is not handed out again first'));
});

test('drill repair: when every lesson question of the skill was missed once, the later re-check uses a generated question', () => {
  const { KL, T, p3 } = setup();
  const skill = T.skill('ex-order');
  skill.qs.forEach((q) => KL.guard.logMistake(p3, { lesson: 'm3-expressions', step: 'practice', q, opt: 0, type: 'mcq' }));
  const f = T.noteFixed(p3, 'm3-expressions', skill.qs[0]);
  assert.ok(f && KL.gen.isId(f.q), JSON.stringify(f));
  assert.equal(f.skill, 'ex-order');
});

test('a wrong answer to a generated question goes to the mistake log and can be found again (drill, parent page)', () => {
  const { KL, T, p3 } = setup();
  const id = T.poolOf(T.skill('ex-left'), p3).find((x) => x.src === 'gen').q;
  KL.guard.logMistake(p3, { lesson: 'm3-expressions', step: 'practice', q: id, opt: 0, type: 'numeric' });
  const g = KL.guard.groups(p3).find((x) => x.q === id);
  assert.ok(g, 'grouped with the other mistakes');
  assert.equal(KL.guard.findQuestion(g.lesson, g.q).q.id, id);
  assert.ok(!T.poolOf(T.skill('ex-left'), p3).some((x) => x.q === id), 'not handed out again as a fresh question');
});

test('yêu cầu cần đạt Toán 3: ids unique, every link points at a real requirement, almost every Toán 3 skill has one', () => {
  const { KL, T } = setup();
  const list = KL.skillMap.yccd.toan3, ids = list.map((y) => y.id);
  assert.equal(new Set(ids).size, ids.length);
  list.forEach((y) => assert.ok(y.strand && y.content && y.vi.length >= 1 && y.vi.every((b) => /^[A-ZĐÁÀẢÃẠÂÊÔƠƯ]/.test(b) && /[.)]$/.test(b)) && y.checked === true, y.id));
  assert.equal(list.length, 18, 'one code per "nội dung" cell of the grade-3 table');
  const skills = T.SKILLS.filter((s) => s.course === 'toan3');
  skills.forEach((s) => { if (s.yccd) assert.ok(ids.includes(s.yccd), s.id + ' -> ' + s.yccd); });
  assert.equal(skills.filter((s) => !s.yccd).map((s) => s.id).join(), 'sy-axis', 'only the symmetry skill is left open: it is not in the grade-3 requirements');
  KL.gen.templates().forEach((t) => assert.equal(t.yccd, T.skill(t.skill).yccd, t.id + ': same requirement as its skill'));
});

/* c7-formula-write: questions added from nguồn mở đợt 3 nhóm F (11/12/2026), self-written "valence hooks" idea.
 * Answers are checked against the valence model of c7-valence (lessons/c7-valence/widgets.js). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-valence', 'c7-formula-write'] });
const m = KL.widgets['c7-valence/hands'].model;
const lesson = KL.lessons['c7-formula-write'], s = lesson.steps;
const q = (id) => s.practice.questions.find((x) => x.id === id);
const right = (id) => q(id).options.filter((o) => o.correct);
const big = (svg) => [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].every((f) => +f[1] >= 18);

test('nguồn mở đợt 3: placed after their anchors, within the step limits', () => {
  assert.equal(lesson.version, 3);
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  const P = s.practice.questions.map((x) => x.id);
  assert.equal(P[P.indexOf('p-iron') + 1], 'c7-fw-whatif-cu-valency');
  assert.equal(P[P.indexOf('p-magnesium') + 1], 'c7-fw-err-reverse-ph3');
  assert.ok(P.length <= 8);
  assert.equal(q('c7-fw-whatif-cu-valency').kind, 'what-if');
  assert.equal(q('c7-fw-err-reverse-ph3').kind, 'find-error');
});

test('nguồn mở đợt 3: Cu (I) + O (II) = Cu2O, P (III) + H (I) = PH3; hooks drawn match the valencies', () => {
  assert.equal(right('c7-fw-whatif-cu-valency').length, 1); assert.equal(right('c7-fw-err-reverse-ph3').length, 1);
  const cu = m.indices(1, 2), ph = m.indices(3, 1);
  assert.equal(right('c7-fw-whatif-cu-valency')[0].text.en, m.formula('Cu', cu.x, 'O', cu.y));
  assert.equal(m.formula('Cu', cu.x, 'O', cu.y), 'Cu₂O');
  assert.equal(m.formula('Cu', m.indices(2, 2).x, 'O', m.indices(2, 2).y), 'CuO');
  assert.equal(m.hands(1, 1, 2, 2).balanced, false, 'CuO2: 1 ≠ 4');
  assert.equal(right('c7-fw-err-reverse-ph3')[0].text.en, m.formula('P', ph.x, 'H', ph.y));
  assert.equal(m.formula('P', ph.x, 'H', ph.y), 'PH₃');
  assert.equal(3 * 3, 9); assert.equal(m.hands(3, 3, 1, 1).balanced, false, 'P3H: 9 ≠ 1');
  assert.equal(m.hands(3, 1, 1, 1).balanced, false, 'PH: 3 ≠ 1');
  const c = q('c7-fw-whatif-cu-valency').figure.svg, p = q('c7-fw-err-reverse-ph3').figure.svg;
  assert.equal((c.match(/class="join"/g) || []).length, 2, 'CuO: 2 hooks meet 2 hooks');
  assert.equal((c.match(/class="hook"/g) || []).length, 1 + 2, 'Cu (I) has 1 free hook, O (II) has 2');
  assert.match(c, />CuO</); assert.match(c, />\?</); assert.doesNotMatch(c, /Cu₂O/);
  assert.equal((c.match(/>Cu \(I\)</g) || []).length, 1, 'only one Cu card: the answer is not drawn');
  assert.equal((p.match(/class="hook"/g) || []).length, 3 + 1, 'P (III) 3 hooks, one sample H (I) 1 hook');
  assert.match(p, />P₃H \?</); assert.doesNotMatch(p, /PH₃/);
  [c, p].forEach((svg) => assert.ok(big(svg)));
});

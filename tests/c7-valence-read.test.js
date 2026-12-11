/* c7-valence-read: questions added from nguồn mở đợt 3 nhóm F (11/12/2026), self-written "valence hooks" idea.
 * Answers are checked against the valence model of c7-valence (lessons/c7-valence/widgets.js). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-valence', 'c7-valence-read'] });
const m = KL.widgets['c7-valence/hands'].model;
const lesson = KL.lessons['c7-valence-read'], s = lesson.steps;
const all = s.practice.questions.concat(s.apply.questions);
const q = (id) => all.find((x) => x.id === id);
const right = (id) => q(id).options.filter((o) => o.correct);
const big = (svg) => [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].every((f) => +f[1] >= 18);

test('nguồn mở đợt 3: placed after their anchors, within the step limits', () => {
  assert.equal(lesson.version, 3);
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  const P = s.practice.questions.map((x) => x.id), A = s.apply.questions.map((x) => x.id);
  assert.equal(P[P.indexOf('p-copper-change') + 1], 'c7-vr-whatif-mgcl2-to-alcl3');
  assert.equal(P[P.indexOf('p-sulfur') + 1], 'c7-vr-err-mgcl2-sub');
  assert.equal(A[A.indexOf('a-smoke') + 1], 'c7-vr-apply-k2o');
  assert.ok(P.length <= 8 && s.apply.questions.filter((x) => x.type !== 'open').length <= 5);
  assert.equal(A[A.length - 1], 'a-own', 'the own-words question stays last');
  assert.equal(q('c7-vr-whatif-mgcl2-to-alcl3').kind, 'what-if');
  assert.equal(q('c7-vr-err-mgcl2-sub').kind, 'find-error');
  assert.equal(q('c7-vr-apply-k2o').kind, 'real-world');
});

test('nguồn mở đợt 3: Al (III) in AlCl3, Cl stays I in MgCl2, K (I) in K2O; pictures do not give the answer', () => {
  ['c7-vr-whatif-mgcl2-to-alcl3', 'c7-vr-err-mgcl2-sub', 'c7-vr-apply-k2o'].forEach((id) => assert.equal(right(id).length, 1, id));
  assert.equal(right('c7-vr-whatif-mgcl2-to-alcl3')[0].text.en, 'III');
  assert.equal(m.valenceFrom(1, 2, 1), 2, 'Mg in MgCl2');
  assert.equal(m.valenceFrom(1, 3, 1), 3, 'Al in AlCl3');
  assert.equal(right('c7-vr-err-mgcl2-sub')[0].text.en, 'The 2 only counts 2 Cl atoms; the valency of Cl is still I');
  assert.equal(m.valenceFrom(2, 1, 2), 1, 'two Cl balance one Mg (II): each Cl is I');
  assert.equal(right('c7-vr-apply-k2o')[0].text.en, 'I');
  assert.equal(m.valenceFrom(2, 1, 2), 1, 'K in K2O');
  const a = q('c7-vr-whatif-mgcl2-to-alcl3').figure.svg, e = q('c7-vr-err-mgcl2-sub').figure.svg, k = q('c7-vr-apply-k2o').figure.svg;
  // MgCl2: 2 joined hooks to 2 Cl; AlCl3: 3 Cl cards with 1 free hook each, Al not drawn with hooks
  assert.equal((a.match(/class="join"/g) || []).length, 2);
  assert.equal((a.match(/>Cl \(I\)</g) || []).length, 2 + 3);
  assert.equal((a.match(/class="hook"/g) || []).length, 3);
  assert.match(a, />Al \(\?\)</); assert.doesNotMatch(a, /III/);
  assert.match(e, />MgCl</); assert.match(e, /class="sub"[^>]*>2</); assert.equal((e.match(/>Cl \(\?\)</g) || []).length, 2);
  assert.equal((e.match(/class="join"/g) || []).length, 2); assert.doesNotMatch(e, />Cl \(I\)</);
  assert.equal((k.match(/>K \(\?\)</g) || []).length, 2); assert.equal((k.match(/class="hook"/g) || []).length, 2);
  assert.match(k, />O \(II\)</); assert.doesNotMatch(k, />K \(I\)</);
  [a, e, k].forEach((svg) => assert.ok(big(svg)));
});

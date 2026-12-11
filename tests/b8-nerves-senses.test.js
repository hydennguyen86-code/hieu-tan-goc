/* b8-nerves-senses: câu nguồn mở đợt 3 nhóm H (11/12/2026). OpenSciEd MS v2.0 unit 6.6, CC BY-NC 4.0, chỉ lấy ý.
 * Checks the answer of the new question, what the picture draws, that it does not name the organ,
 * and the font size floor (grade 8: >= 18 in a 400-wide frame). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-nerves-senses'] });
const lesson = KL.lessons['b8-nerves-senses'];
const P = lesson.steps.practice.questions;
const q = P.find((x) => x.id === 'b8-ns-whatif-blind-bag');

test('nguồn mở đợt 3: the blind-bag question follows p-whatif; hand skin plus the brain is the answer', () => {
  assert.equal(lesson.version, 4);
  const ids = P.map((x) => x.id);
  assert.equal(ids[ids.indexOf('p-whatif') + 1], 'b8-ns-whatif-blind-bag');
  assert.ok(P.length >= 4 && P.length <= 8);
  assert.equal(q.kind, 'what-if');
  const r = q.options.filter((o) => o.correct);
  assert.equal(r.length, 1);
  assert.equal(r[0].text.en, 'Hand skin senses shape and smoothness, then signals the brain');
  /* one organ only: no smell in the right answer */
  assert.doesNotMatch(r[0].text.vi + r[0].feedback.vi + q.explain.vi, /mùi|khứu/);
});

test('nguồn mở đợt 3: bag picture: closed eyes, a hand in the bag, marble and comb as guesses, the organ only asked', () => {
  const svg = q.figure.svg;
  ['arm', 'bag', 'guess', 'marble', 'closed-eyes'].forEach((c) => assert.match(svg, new RegExp('class="' + c + '"'), c));
  assert.match(svg, />Cơ quan nào\?</);
  assert.doesNotMatch(svg, /\bda\b|skin|xúc giác|touch|tai|ear/i, 'the picture does not name the organ');
  [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18));
});

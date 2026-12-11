/* b8-movement: câu nguồn mở đợt 3 nhóm H (11/12/2026). OpenSciEd MS v2.0 unit 6.6, CC BY-NC 4.0, chỉ lấy ý.
 * Checks the answer of the new question, the right angle drawn at the elbow (re-measured from coordinates),
 * that the picture does not show the answer, and the font size floor (grade 8: >= 18 in a 400-wide frame). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-movement'] });
const lesson = KL.lessons['b8-movement'];
const P = lesson.steps.practice.questions;
const q = P.find((x) => x.id === 'b8-mv-whatif-cast-joint');

test('nguồn mở đợt 3: the cast question sits after b8-mv-p4 and the joint locked is the answer', () => {
  assert.equal(lesson.version, 3);
  const ids = P.map((x) => x.id);
  assert.equal(ids[ids.indexOf('b8-mv-p4') + 1], 'b8-mv-whatif-cast-joint');
  assert.ok(P.length >= 4 && P.length <= 8);
  assert.equal(q.kind, 'what-if');
  const r = q.options.filter((o) => o.correct);
  assert.equal(r.length, 1);
  assert.equal(r[0].text.en, 'Cannot bend or straighten at the elbow because the joint pivot is locked');
  /* the child is told it is temporary */
  assert.match(q.explain.vi, /tháo bột thì tập lại được/);
});

test('nguồn mở đợt 3: the arm is drawn at a right angle at the elbow, with a cast and free fingers; only "?"', () => {
  const svg = q.figure.svg;
  const d = svg.match(/class="arm" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"/).slice(1).map(Number);
  const [sx, sy, ex, ey, wx, wy] = d;
  const dot = (sx - ex) * (wx - ex) + (sy - ey) * (wy - ey);
  assert.equal(dot, 0, 'upper arm and forearm meet at 90°');
  assert.match(svg, /class="cast"/); assert.match(svg, /class="lock"/); assert.match(svg, /class="hand"/);
  assert.match(svg, />Gập duỗi\?</);
  assert.doesNotMatch(svg, /Không|không thể|cannot|chậm|slow/i);
  assert.doesNotMatch(svg, /#dc2626|máu|blood/i, 'no wound, no blood');
  [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18));
});

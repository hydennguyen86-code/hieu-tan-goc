/* b8-populations-communities: câu nguồn mở đợt 3 nhóm H (11/12/2026). OpenSciEd MS v2.0 unit 7.5, CC BY-NC 4.0, chỉ lấy ý.
 * Checks the answer of each new question, the numbers drawn in the pictures (re-measured from coordinates),
 * that question pictures do not show the answer, and the font size floor (grade 8: >= 18 in a 400-wide frame). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-populations-communities'] });
const lesson = KL.lessons['b8-populations-communities'];
const s = lesson.steps;
const checks = s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const all = checks.concat(s.practice.questions, s.apply.questions);
const find = (id) => all.find((x) => x.id === id);
const rightEn = (q) => { const r = q.options.filter((o) => o.correct); assert.equal(r.length, 1, q.id); return r[0].text.en; };
const fontsOk = (svg) => [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18, 'font ' + m[1]));

test('nguồn mở đợt 3: places, kinds, step sizes and answers', () => {
  assert.equal(lesson.version, 4);
  const B = s.why.blocks, P = s.practice.questions.map((x) => x.id), A = s.apply.questions.map((x) => x.id);
  const c1 = B.findIndex((b) => b.type === 'check' && b.question.id === 'b8-pc-c1');
  assert.equal(B[c1 + 1].question.id, 'b8-pc-chk-rabbit-table');
  assert.equal(P[P.indexOf('b8-pc-p2') + 1], 'b8-pc-whatif-cabbage-area');
  assert.equal(A[A.indexOf('b8-pc-a4') + 1], 'b8-pc-apply-fish-season');
  assert.ok(B.length <= 14 && P.length >= 4 && P.length <= 8 && A.length >= 2 && A.length <= 5);
  assert.equal(find('b8-pc-whatif-cabbage-area').kind, 'what-if');
  assert.equal(find('b8-pc-apply-fish-season').kind, 'real-world');
  assert.equal(rightEn(find('b8-pc-chk-rabbit-table')), 'Population size rises and falls over time rather than staying fixed');
  assert.equal(rightEn(find('b8-pc-whatif-cabbage-area')), '2 plants/m²');
  assert.equal(3000 / 1500, 2); assert.equal(3000 / 750, 4); assert.equal(1500 / 3000, 0.5);
  assert.deepEqual(Array.from(find('b8-pc-whatif-cabbage-area').options, (o) => o.text.vi), ['2 cây/m²', '4 cây/m²', '0,5 cây/m²']);
  assert.equal(rightEn(find('b8-pc-apply-fish-season')), 'Keeps adult fish to produce offspring and avoid sharp population decline');
});

test('nguồn mở đợt 3: rabbit bars are 0.5 px per rabbit on one baseline and carry the right numbers', () => {
  const svg = find('b8-pc-chk-rabbit-table').figure.svg;
  const bars = [...svg.matchAll(/<rect class="bar" x="([\d.]+)" y="([\d.]+)" width="50" height="([\d.]+)"/g)].map((m) => ({ y: +m[2], h: +m[3] }));
  assert.deepEqual(Array.from(bars, (b) => b.h / 0.5), [120, 180, 240, 150]);
  bars.forEach((b) => assert.equal(b.y + b.h, 190));
  ['120', '180', '240', '150'].forEach((n) => assert.match(svg, new RegExp('>' + n + '<')));
  assert.match(svg, /minh hoạ/);
  fontsOk(svg);
});

test('nguồn mở đợt 3: the 1 500 m² field is drawn twice as large; the new density is only "?"', () => {
  const svg = find('b8-pc-whatif-cabbage-area').figure.svg;
  const f = [...svg.matchAll(/<rect class="field" x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"/g)].map((m) => +m[1] * +m[2]);
  assert.equal(f.length, 2); assert.equal(f[1] / f[0], 1500 / 750);
  assert.equal((svg.match(/>3 000 cây</g) || []).length, 2);
  assert.match(svg, />\? cây\/m²</); assert.doesNotMatch(svg, />2 cây\/m²</);
  fontsOk(svg);
});

test('nguồn mở đợt 3: the river picture asks, it does not answer', () => {
  const svg = find('b8-pc-apply-fish-season').figure.svg;
  assert.equal((svg.match(/class="fish"/g) || []).length, 4);
  assert.match(svg, /minh hoạ/); assert.match(svg, /Tạm ngừng đánh bắt\?/);
  assert.doesNotMatch(svg, /cá bố mẹ|suy giảm|offspring|decline/);
  fontsOk(svg);
});

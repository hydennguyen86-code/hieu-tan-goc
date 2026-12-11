/* b8-hormones: câu nguồn mở đợt 3 nhóm H (11/12/2026). OpenSciEd MS v2.0 unit 6.6, CC BY-NC 4.0, chỉ lấy ý.
 * Checks the answer of each new question, what the pictures draw, that question pictures do not show the answer,
 * and the font size floor (grade 8: >= 18 in a 400-wide frame). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-hormones'] });
const lesson = KL.lessons['b8-hormones'];
const s = lesson.steps;
const all = s.practice.questions.concat(s.apply.questions);
const find = (id) => all.find((x) => x.id === id);
const rightEn = (q) => { const r = q.options.filter((o) => o.correct); assert.equal(r.length, 1, q.id); return r[0].text.en; };
const fontsOk = (svg) => [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18, 'font ' + m[1]));

test('nguồn mở đợt 3: places, kinds, step sizes and answers', () => {
  assert.equal(lesson.version, 4);
  const P = s.practice.questions.map((x) => x.id), A = s.apply.questions.map((x) => x.id);
  assert.equal(P[P.indexOf('b8-hm-p2') + 1], 'b8-hm-whatif-calm-reading');
  assert.equal(A[A.indexOf('b8-hm-a4') + 1], 'b8-hm-apply-stage-adrenaline');
  assert.ok(P.length >= 4 && P.length <= 8 && A.length >= 2 && A.length <= 5);
  assert.equal(find('b8-hm-whatif-calm-reading').kind, 'what-if');
  assert.equal(find('b8-hm-apply-stage-adrenaline').kind, 'real-world');
  assert.equal(rightEn(find('b8-hm-whatif-calm-reading')), 'Adrenaline stays lower and the heart beats calmly and more slowly');
  assert.equal(rightEn(find('b8-hm-apply-stage-adrenaline')), 'Adrenaline already in the bloodstream keeps acting for several minutes before fading');
  /* the original 100 m question still says adrenaline raises the heart rate */
  assert.equal(rightEn(find('b8-hm-p2')), 'Raises heart rate, widens airways and raises blood sugar');
});

test('nguồn mở đợt 3: calm-reading picture shows the two scenes and only asks', () => {
  const svg = find('b8-hm-whatif-calm-reading').figure.svg;
  assert.equal((svg.match(/class="kid kid-start"/g) || []).length, 1);
  assert.equal((svg.match(/class="kid kid-read"/g) || []).length, 1);
  assert.match(svg, />Adrenaline\? Nhịp tim\?</);
  assert.doesNotMatch(svg, /thấp|chậm|cao|nhanh|low|slow|high|fast/i);
  fontsOk(svg);
});

test('nguồn mở đợt 3: heart-rate graph is an illustration with no numbers and a slow fall after sitting down', () => {
  const svg = find('b8-hm-apply-stage-adrenaline').figure.svg;
  assert.match(svg, /minh hoạ/);
  assert.doesNotMatch(svg.replace(/<[^>]*>/g, ' '), /\d/, 'no heart-rate numbers drawn');
  assert.doesNotMatch(svg, /adrenaline|hormone|thần kinh|nerve/i, 'the reason is not in the picture');
  const d = svg.match(/class="hr-curve" d="([^"]+)"/)[1];
  const nums = d.match(/-?\d+(\.\d+)?/g).map(Number), ys = nums.filter((_, i) => i % 2 === 1);
  assert.equal(ys[ys.length - 1], ys[0], 'back to the resting level at the end');
  assert.ok(Math.min(...ys) < ys[0], 'rises on stage');
  const xEnd = nums[nums.length - 2], xSit = 228;
  assert.ok(xEnd - xSit >= 120, 'falls back over a long stretch after sitting down');
  fontsOk(svg);
});

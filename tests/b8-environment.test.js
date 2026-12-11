/* b8-environment: câu nguồn mở đợt 3 nhóm H (11/12/2026). OpenSciEd MS v2.0 units 7.5 and 7.6, CC BY-NC 4.0, chỉ lấy ý.
 * Checks the answer of each new question, what the pictures draw, that question pictures do not show the answer,
 * and the font size floor (grade 8: >= 18 in a 400-wide frame). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-environment'] });
const lesson = KL.lessons['b8-environment'];
const s = lesson.steps;
const P = s.practice.questions;
const find = (id) => P.find((x) => x.id === id);
const rightEn = (q) => { const r = q.options.filter((o) => o.correct); assert.equal(r.length, 1, q.id); return r[0].text.en; };
const fontsOk = (svg) => [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18, 'font ' + m[1]));
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;

test('nguồn mở đợt 3: places, kinds, step size and answers', () => {
  assert.equal(lesson.version, 4);
  const ids = P.map((x) => x.id);
  assert.deepEqual(Array.from(ids.slice(ids.indexOf('b8-en-p2'), ids.indexOf('b8-en-p2') + 3)), ['b8-en-p2', 'b8-en-whatif-duck-snails', 'b8-en-err-instant-recovery']);
  assert.ok(P.length >= 4 && P.length <= 8);
  assert.equal(find('b8-en-whatif-duck-snails').kind, 'what-if');
  assert.equal(find('b8-en-err-instant-recovery').kind, 'find-error');
  assert.equal(rightEn(find('b8-en-whatif-duck-snails')), 'Snails drop sharply as ducks eat them, so rice suffers less damage');
  assert.equal(rightEn(find('b8-en-err-instant-recovery')), 'Forests and their communities take many years to rebuild natural balance');
  /* the explain speaks in words, never with an internal question id */
  P.forEach((q) => assert.doesNotMatch(q.explain.vi + q.explain.en, /b8-en-/));
});

test('nguồn mở đợt 3: duck picture: 6 snails before, 1 duck after, snails and rice only asked', () => {
  const svg = find('b8-en-whatif-duck-snails').figure.svg;
  assert.equal(count(svg, 'snail'), 6); assert.equal(count(svg, 'duck'), 1); assert.equal(count(svg, 'rice'), 5);
  assert.match(svg, />Ốc\? Lúa\?</); assert.match(svg, /minh hoạ/);
  assert.doesNotMatch(svg, /giảm|tăng|drop|rise|less/);
  fontsOk(svg);
});

test('nguồn mở đợt 3: recovery picture marks "Minh hoạ" and leaves the time as "?"', () => {
  const svg = find('b8-en-err-instant-recovery').figure.svg;
  assert.equal(count(svg, 'tree'), 3); assert.equal(count(svg, 'stump'), 2); assert.equal(count(svg, 'sprout'), 3);
  assert.match(svg, /Minh hoạ/); assert.match(svg, />Bao lâu\?</);
  assert.doesNotMatch(svg, /năm|year|chục|decade/i, 'no time span drawn');
  fontsOk(svg);
});

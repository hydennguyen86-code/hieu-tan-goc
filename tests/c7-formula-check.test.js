/* c7-formula-check: question added from nguồn mở đợt 3 nhóm F (11/12/2026), self-written "valence hooks" idea. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-valence', 'c7-formula-check'] });
const m = KL.widgets['c7-valence/hands'].model;
const lesson = KL.lessons['c7-formula-check'], s = lesson.steps;

test('nguồn mở đợt 3: SiO3 breaks the balance (Si 1 × 4 = 4, O 3 × 2 = 6); picture leaves both new products as ?', () => {
  assert.equal(lesson.version, 3);
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  const P = s.practice.questions.map((x) => x.id);
  assert.equal(P[P.indexOf('p-prefix') + 1], 'c7-fc-whatif-change-sub-sio2');
  assert.ok(P.length <= 8);
  const q = s.practice.questions.find((x) => x.id === 'c7-fc-whatif-change-sub-sio2');
  assert.equal(q.kind, 'what-if');
  const right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.en, 'Si stays 4 while O rises to 6, so the two products no longer match');
  assert.equal(1 * 4, 2 * 2); assert.notEqual(1 * 4, 3 * 2);
  assert.ok(m.hands(4, 1, 2, 2).balanced, 'SiO2'); assert.equal(m.hands(4, 1, 2, 3).balanced, false, 'SiO3');
  const svg = q.figure.svg;
  ['>SiO₂<', '>1 × IV = 4<', '>2 × II = 4<', '>SiO₃<', '>1 × IV = ?<', '>3 × II = ?<'].forEach((t) => assert.ok(svg.includes(t), t));
  assert.doesNotMatch(svg, /= 6/, 'the new product 6 is not drawn');
  assert.ok([...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].every((f) => +f[1] >= 18));
});

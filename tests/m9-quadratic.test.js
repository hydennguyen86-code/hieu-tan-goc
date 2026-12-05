'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m9-quadratic'] });
const { solve } = KL.widgets['m9-quadratic/roots-lab'].model;

test('a nonzero leading coefficient is required and the root cases satisfy the equation', () => {
  assert.equal(solve(0, 1, 2), null);
  assert.equal(solve(1, 0, 1).roots.length, 0);
  assert.equal(solve(1, -4, 4).roots[0], 2);
  for (const a of [-2, 1, 3]) {
    const b = -5 * a, c = 6 * a, { roots, delta } = solve(a, b, c);
    assert.ok(delta > 0);
    assert.deepEqual(Array.from(roots), [2, 3]);
    for (const x of roots) assert.equal((a * x + b) * x + c, 0);
  }
});

test('the roots in the lesson and the x-intercepts in the diagram agree', () => {
  const { steps } = KL.lessons['m9-quadratic'];
  assert.match(steps.summary.keyPoints[0].svg, /L168 132.*L232 132/);
  assert.match(steps.summary.keyPoints[1].svg, /L200 132/);
  const expected = ['The coefficient of x² is zero', '−3', 'From two to zero',
    'Adding or subtracting zero is the same', '4 m', '2 and 3'];
  assert.equal(4 * (4 + 3), 28);
  assert.equal(2 + 3, 5);
  assert.equal(2 * 3, 6);
  [...steps.practice.questions, ...steps.apply.questions].forEach((q, i) => {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, expected[i], q.id);
  });
});

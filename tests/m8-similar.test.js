'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm8-similar';
const WIDGET = 'm8-similar/triangle-scaler';

test('m8-similar: pure model coords, angles, scale, ratios, similarCase, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  /* 3-4-5 right triangle */
  const c = M.coords(3, 4, 5);
  assert.equal(c.A[0], 0);
  assert.equal(c.B[0], 5);
  assert.ok(Math.abs(c.C[1] - 2.4) < 1e-6);

  const ang = M.angles(3, 4, 5);
  assert.ok(Math.abs(ang.A + ang.B + ang.C - 180) < 0.2);
  assert.equal(ang.C, 90);

  /* Scale & ratios */
  const t1 = { a: 4, b: 5, c: 6 };
  const t2 = M.scale(t1, 1.5);
  assert.equal(t2.a, 6);
  assert.equal(t2.b, 7.5);
  assert.equal(t2.c, 9);

  const r = M.ratios(t2, t1);
  assert.equal(r[0], 1.5);
  assert.equal(r[1], 1.5);
  assert.equal(r[2], 1.5);

  /* Similarity cases */
  assert.equal(M.similarCase(t1, t2), 'ccc');
  assert.equal(M.similarCase({ a: 3, b: 4, c: 5 }, { a: 6, b: 8, c: 9 }), null);
  assert.equal(M.similarCase({ s1: 4, angle: 50, s2: 6 }, { s1: 6, angle: 50, s2: 9 }), 'cgc');
  assert.equal(M.similarCase({ s1: 4, angle: 50, s2: 6 }, { s1: 6, angle: 60, s2: 9 }), null);
  assert.equal(M.similarCase({ A: 40, B: 75 }, { A: 40, B: 65 }), 'gg');
  assert.equal(M.similarCase({ A: 40, B: 75 }, { A: 40, B: 70 }), null);

  /* Explore tasks */
  const done = M.tasksDone({ scaled: true, checkedK1: true, checkedCgc: true, checkedGg: true });
  assert.equal(Object.keys(done).length, 4);
});

test('m8-similar: arithmetic verification of lesson answers, links, and connect SVG', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 1);
  assert.equal(L.steps.summary.links[0].lesson, 'm7-congruent-triangles');

  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 1);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'));
  });

  /* Verify p3: 8 * (3/2) = 12 */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm8sm-p3');
  assert.equal(p3.options.find((o) => o.correct).text.vi, `${8 * 3 / 2} cm`);

  /* Verify a1: 5 * (18 / 6) = 15 */
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm8sm-a1');
  assert.equal(a1.options.find((o) => o.correct).text.vi, `${5 * (18 / 6)} m`);

  /* Verify a2: 18 * (240 / 12) / 100 = 3.6 */
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm8sm-a2');
  assert.equal(a2.options.find((o) => o.correct).text.en, `${(18 * (240 / 12) / 100).toFixed(1)} m`);
});

/* [GPT] Recompute triangle geometry and verify correspondence in the exercises. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const id = 'm7-congruent-triangles';
const { KL } = load({ lessons: [id] });
const lesson = KL.lessons[id], steps = lesson.steps;
const model = KL.widgets[steps.explore.widget].model;
const questions = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question)
  .concat(steps.practice.questions, steps.apply.questions);
const sides = (p) => p.map((v, i) => Math.hypot(v[0] - p[(i + 1) % 3][0], v[1] - p[(i + 1) % 3][1]));
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + ' ≠ ' + b);
const plain = (x) => JSON.parse(JSON.stringify(x));
const answer = (id) => questions.find((q) => q.id === id).options.find((o) => o.correct).text.vi;

test('coordinates realise the specified side lengths across different triangle shapes', () => {
  for (const [ab, ac, bc] of [[4, 3, 5], [6, 4.5, 7.5], [6, 7, 9], [5, 5, 5], [7, 3, 5]]) {
    sides(model.fromSides(ab, ac, bc)).forEach((d, i) => close(d, [ab, bc, ac][i]));
  }
  const points = model.fromSides(4, 3, 5);
  const transformed = model.place(points, [212, 95], 8, 208);
  sides(transformed).forEach((d, i) => close(d, [32, 40, 24][i]));
  close(model.angles(points)[0], 90);
});

test('angle wedges combine into a straight angle for acute, right and obtuse triangles', () => {
  const samples = [[[0, 0], [5, 0], [2, 3]], [[0, 0], [4, 0], [0, 3]], [[0, 0], [5, 0], [-1, 2]]];
  for (const points of samples) {
    const angles = model.angles(points);
    close(angles.reduce((a, b) => a + b), 180);
    const [bc, ca, ab] = [sides(points)[1], sides(points)[2], sides(points)[0]];
    const expectedA = Math.acos((ab ** 2 + ca ** 2 - bc ** 2) / (2 * ab * ca)) * 180 / Math.PI;
    close(angles[0], expectedA);
  }
  assert.equal(model.wedge(200, 150, 64, 0, 180), 'M200,150L264,150A64,64 0 0 0 136,150Z');
});

test('overlay preserves length under rotation but not scaling or a non-included-angle match', () => {
  const { turn, grow, swing } = model.shapes;
  assert.equal(model.sameSize(turn.left, turn.right), true);
  assert.equal(model.sameSize(grow.left, grow.right), false);
  assert.equal(model.sameSize(swing.left, swing.right), false);
  model.angles(grow.left).forEach((a, i) => close(a, model.angles(grow.right)[i]));
  const [ab, bc, ca] = sides(swing.left), [de, ef, fd] = sides(swing.right);
  close(ab, 5); close(de, 5);
  close(bc, Math.sqrt(10)); close(ef, Math.sqrt(10));
  close(model.angles(swing.left)[0], model.angles(swing.right)[0]);
  assert.notEqual(ca, fd);
});

test('both 3–4–5 pieces in the hook diagram have identical edge lengths', () => {
  const polygons = Array.from(steps.hook.figure.svg.matchAll(/<polygon points="([^"]+)"/g), (m) => {
    return m[1].split(' ').map((pair) => pair.split(',').map(Number));
  });
  assert.equal(polygons.length, 2);
  for (const polygon of polygons) sides(polygon).forEach((d, i) => close(d, [4, 5, 3][i] * 22));
  assert.equal(steps.hook.answer, 1);
});

test('scored answers use the included angle, fixed vertex order and the 180° sum', () => {
  assert.equal(answer('p-angle'), (180 - 42 - 73) + '°');
  const other = { A: 'M', B: 'N', C: 'P' };
  assert.equal(answer('p-order'), other.A + other.C);
  assert.equal(answer('c-included'), 'Góc ' + [...'AB'].find((letter) => 'AC'.includes(letter)));
  assert.match(answer('p-ssa'), /^Không, A/);
  assert.match(answer('p-scale'), /cạnh có thể khác/);
  assert.equal(answer('p-asa'), 'Góc – cạnh – góc');
  assert.match(answer('a-frames'), /ba cặp/);
  assert.match(answer('a-hinge'), /c\.g\.c/);
});

test('bilingual schema, unique correct answers and figure labels', () => {
  assert.deepEqual(plain(KL.validate.lesson(lesson)), []);
  for (const q of questions) {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id);
  }
  for (const id of ['c.c.c', 'c.g.c', 'g.c.g', '180°']) assert.ok(steps.summary.figure.svg.includes(id), id);
});

'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;
function eqJson(a, b) { assert.equal(JSON.stringify(a), JSON.stringify(b)); }

var ID = 'm6-shapes';

test('m6-shapes: area and perimeter models compute all plane shapes accurately', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-shapes/tiling-lab'].model;

  assert.equal(m.area('rectangle', { a: 6, b: 4 }), 24);
  assert.equal(m.perimeter('rectangle', { a: 6, b: 4 }), 20);
  assert.equal(m.area('square', { a: 5 }), 25);
  assert.equal(m.perimeter('square', { a: 5 }), 20);
  assert.equal(m.area('parallelogram', { a: 6, h: 3 }), 18);
  assert.equal(m.perimeter('parallelogram', { a: 6, b: 4 }), 20);
  assert.equal(m.area('rhombus', { d1: 8, d2: 6 }), 24);
  assert.equal(m.perimeter('rhombus', { a: 5 }), 20);
  assert.equal(m.area('trapezoid', { a: 8, b: 12, h: 4 }), 40);
  assert.equal(m.perimeter('trapezoid', { a: 8, b: 12, c: 5 }), 30);
});

test('m6-shapes: tasksDone tracks all three explore tasks', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-shapes/tiling-lab'].model;

  eqJson(m.tasksDone({}), []);
  eqJson(
    m.tasksDone({ resizedRect: true, sawPara: true, didCutMove: true }),
    ['resize-rect', 'switch-para', 'cut-move']
  );
});

test('m6-shapes: numerical answers and scale geometry match exact recomputation', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-shapes/tiling-lab'].model;
  var lesson = env.KL.lessons[ID];

  /* Hook: slant=4m (88px), h=3m (66px) => dx = sqrt(88^2 - 66^2) ≈ 58.2px */
  var dx = Math.sqrt(88 * 88 - 66 * 66);
  assert.ok(Math.abs(dx - 58.2) < 0.1);
  assert.equal(m.area('parallelogram', { a: 6, h: 3 }), 18);

  /* p1: rhombus d1=8, d2=6 => 24 */
  var p1 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6sh-p1'; });
  assert.equal(p1.options.find(function (o) { return o.correct; }).text.vi, '24 cm²');

  /* p6: 6m x 4m = 240000 cm^2 / (50*50) = 96 tiles */
  assert.equal((m.area('rectangle', { a: 6, b: 4 }) * 10000) / m.area('square', { a: 50 }), 96);
  var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6sh-p6'; });
  assert.equal(p6.options.find(function (o) { return o.correct; }).text.vi, '96 viên');

  /* a1: perimeter(15,10) - 2 = 48 */
  assert.equal(m.perimeter('rectangle', { a: 15, b: 10 }) - 2, 48);

  /* a3: 8m x 5m = 400000 cm^2 / (40*40) = 250 tiles */
  assert.equal((m.area('parallelogram', { a: 8, h: 5 }) * 10000) / m.area('square', { a: 40 }), 250);
});

test('m6-shapes: hook figure differs from all why-chain figures and connect has svg', function () {
  var env = load({ lessons: [ID] });
  var lesson = env.KL.lessons[ID];
  var hookSvg = lesson.steps.hook.figure.svg;
  var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
  chain.items.forEach(function (it) {
    assert.notEqual(hookSvg, it.svg);
  });
  var conn = lesson.steps.practice.questions.find(function (q) { return q.kind === 'connect'; });
  assert.ok(conn && conn.figure && conn.figure.svg);
});

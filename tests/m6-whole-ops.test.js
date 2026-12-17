'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;
function eqJson(a, b) { assert.equal(JSON.stringify(a), JSON.stringify(b)); }

var ID = 'm6-whole-ops';

test('m6-whole-ops: divmod model computes exact q, r and rejects b <= 0', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-whole-ops/divmod-lab'].model;

  assert.equal(m.divmod(25, 0), null);
  assert.equal(m.divmod(25, -3), null);

  var r1 = m.divmod(45, 16);
  assert.equal(r1.q, 2);
  assert.equal(r1.r, 13);
  assert.equal(r1.exact, false);
  assert.equal(r1.b * r1.q + r1.r, 45);

  var r2 = m.divmod(24, 6);
  assert.equal(r2.q, 4);
  assert.equal(r2.r, 0);
  assert.equal(r2.exact, true);

  var r3 = m.divmod(140, 12);
  assert.equal(r3.q, 11);
  assert.equal(r3.r, 8);

  var r4 = m.divmod(200000, 12000);
  assert.equal(r4.q, 16);
  assert.equal(r4.r, 8000);
});

test('m6-whole-ops: tasksDone tracks all three explore tasks', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-whole-ops/divmod-lab'].model;

  eqJson(m.tasksDone({}), []);
  eqJson(
    m.tasksDone({ sawExact: true, sawRem: true, changedB: true }),
    ['exact', 'remainder', 'change-divisor']
  );
});

test('m6-whole-ops: numerical answers in lesson match recomputation', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-whole-ops/divmod-lab'].model;
  var lesson = env.KL.lessons[ID];

  /* p1: 37*64 + 37*36 = 3700 */
  assert.equal(37 * 64 + 37 * 36, 3700);
  var p1 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6wo-p1'; });
  assert.equal(p1.options.find(function (o) { return o.correct; }).text.vi, '3 700');

  /* p2: 53 / 6 => q=8, r=5 */
  var d53 = m.divmod(53, 6);
  assert.equal(d53.q, 8);
  assert.equal(d53.r, 5);

  /* p5: 25*17*4 = 1700 */
  assert.equal(25 * 17 * 4, 1700);
  var p5 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6wo-p5'; });
  assert.equal(p5.options.find(function (o) { return o.correct; }).text.vi, '1 700');

  /* a2: 8*25 + 8*15 = 320 */
  assert.equal(8 * 25 + 8 * 15, 320);
  var a2 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm6wo-a2'; });
  assert.equal(a2.options.find(function (o) { return o.correct; }).text.vi, '320 quyển');
});

test('m6-whole-ops: hook figure differs from all why-chain figures and connect has svg', function () {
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

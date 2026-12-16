'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;
function eqJson(a, b) { assert.equal(JSON.stringify(a), JSON.stringify(b)); }

var ID = 'm6-integer-ops';

test('m6-integer-ops: removeBrackets flips signs after minus and keeps signs after plus', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-integer-ops/bracket-lab'].model;

  /* 20 - (15 - 8 + 3) = 20 - 15 + 8 - 3 = 10 */
  var r1 = m.removeBrackets({
    lead: 20,
    outsideSign: '-',
    terms: [
      { sign: '+', value: 15 },
      { sign: '-', value: 8 },
      { sign: '+', value: 3 }
    ]
  });
  eqJson(r1.terms.map(function (t) { return t.sign; }), ['-', '+', '-']);
  assert.equal(r1.sum, 10);

  /* 50 - (18 - 12) = 44 */
  var r2 = m.removeBrackets({
    lead: 50,
    outsideSign: '-',
    terms: [
      { sign: '+', value: 18 },
      { sign: '-', value: 12 }
    ]
  });
  assert.equal(r2.sum, 44);

  /* 14 + (9 - 6 + 2) = 19 */
  var r3 = m.removeBrackets(m.EXAMPLES[2]);
  eqJson(r3.terms.map(function (t) { return t.sign; }), ['+', '-', '+']);
  assert.equal(r3.sum, 19);
});

test('m6-integer-ops: divisors returns all positive and negative integer divisors', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-integer-ops/bracket-lab'].model;

  eqJson(m.divisors(0), []);
  eqJson(m.divisors(4), [-4, -2, -1, 1, 2, 4]);
  eqJson(m.divisors(-6), [-6, -3, -2, -1, 1, 2, 3, 6]);
  assert.equal(m.divisors(-6).length, 8);
});

test('m6-integer-ops: tasksDone tracks all three explore tasks', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-integer-ops/bracket-lab'].model;

  eqJson(m.tasksDone({}), []);
  eqJson(
    m.tasksDone({ solvedMinus: true, solvedPlus: true, sawDivisors: true }),
    ['minus-bracket', 'plus-bracket', 'divisors']
  );
});

test('m6-integer-ops: numerical answers in lesson match recomputation', function () {
  var env = load({ lessons: [ID] });
  var lesson = env.KL.lessons[ID];

  /* Hook: (-4) * (-5) = 20 */
  assert.equal((-4) * (-5), 20);
  /* p1: (-125) * 7 * (-8) = 7000 */
  assert.equal((-125) * 7 * (-8), 7000);
  var p1 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6io-p1'; });
  assert.equal(p1.options.find(function (o) { return o.correct; }).text.vi, '7 000');
  /* p5: (-48)/6 + (-3)*(-5) = 7 */
  assert.equal((-48) / 6 + (-3) * (-5), 7);
  var p5 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6io-p5'; });
  assert.equal(p5.options.find(function (o) { return o.correct; }).text.vi, '7');
  /* a1: 6 * (-3) = -18 */
  assert.equal(6 * (-3), -18);
  /* a2: 5*6 + 7*(-4) = 2 */
  assert.equal(5 * 6 + 7 * (-4), 2);
});

test('m6-integer-ops: hook figure differs from all why-chain figures and connect has svg', function () {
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

'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var path = require('node:path');
var fs = require('node:fs');
var load = require('./helpers').load;
function eqJson(a, b) { assert.equal(JSON.stringify(a), JSON.stringify(b)); }

var ID = 'm6-sets';
var LESSON_FILE = path.join(__dirname, '..', 'lessons', ID, 'lesson.js');

test('m6-sets: placeValue and decompose models compute exact decimal values', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-sets/place-value'].model;

  eqJson(m.placeValue(4508, 0), { pos: 0, digit: 8, multiplier: 1, value: 8 });
  eqJson(m.placeValue(4508, 1), { pos: 1, digit: 0, multiplier: 10, value: 0 });
  eqJson(m.placeValue(4508, 2), { pos: 2, digit: 5, multiplier: 100, value: 500 });
  eqJson(m.placeValue(4508, 3), { pos: 3, digit: 4, multiplier: 1000, value: 4000 });

  assert.equal(m.placeValue(27405, 3).value, 7000);
  var sum = m.decompose(5307).reduce(function (acc, item) { return acc + item.value; }, 0);
  assert.equal(sum, 5307);
});

test('m6-sets: toRoman handles 1..30 accurately and rejects 0 or >30', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-sets/place-value'].model;

  assert.equal(m.toRoman(0), null);
  assert.equal(m.toRoman(31), null);
  assert.equal(m.toRoman(4), 'IV');
  assert.equal(m.toRoman(9), 'IX');
  assert.equal(m.toRoman(14), 'XIV');
  assert.equal(m.toRoman(19), 'XIX');
  assert.equal(m.toRoman(20), 'XX');
  assert.equal(m.toRoman(24), 'XXIV');
  assert.equal(m.toRoman(29), 'XXIX');
  assert.equal(m.toRoman(30), 'XXX');
});

test('m6-sets: tasksDone tracks all three explore tasks', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-sets/place-value'].model;

  eqJson(m.tasksDone({}), []);
  eqJson(
    m.tasksDone({ inspected: true, changedDigit: true, sawRoman: true }),
    ['inspect', 'change-digit', 'roman']
  );
});

test('m6-sets: numerical answers in lesson match exact recomputation', function () {
  var env = load({ lessons: [ID] });
  var m = env.KL.widgets['m6-sets/place-value'].model;
  var lesson = env.KL.lessons[ID];

  /* Hook: 502 - 205 = 297 */
  assert.equal(502 - 205, 297);
  /* p3: digit 7 in 27405 = 7000 */
  var p3 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6st-p3'; });
  assert.equal(p3.options.find(function (o) { return o.correct; }).text.vi.indexOf('7 000') !== -1, true);
  assert.equal(m.placeValue(27405, 3).value, 7000);
  /* p4: 8413 - 3418 = 4995 */
  assert.equal(8413 - 3418, 4995);
  var p4 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6st-p4'; });
  assert.equal(p4.options.find(function (o) { return o.correct; }).text.vi.indexOf('4 995') !== -1, true);
  /* a1: after XIX (19) is XX (20) */
  assert.equal(m.toRoman(19), 'XIX');
  assert.equal(m.toRoman(20), 'XX');
  /* a3: max 8520, min 2058 from {0,2,5,8} */
  assert.equal(lesson.steps.apply.questions[2].model.vi.indexOf('8 520') !== -1, true);
  assert.equal(lesson.steps.apply.questions[2].model.vi.indexOf('2 058') !== -1, true);
});

test('m6-sets: hook figure differs from all why-chain figures and has connect with svg', function () {
  var env = load({ lessons: [ID] });
  var lesson = env.KL.lessons[ID];
  var hookSvg = lesson.steps.hook.figure.svg;
  var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
  chain.items.forEach(function (it) {
    assert.notEqual(hookSvg, it.svg);
  });
  var conn = lesson.steps.practice.questions.find(function (q) { return q.kind === 'connect'; });
  assert.ok(conn && conn.figure && conn.figure.svg);
  assert.ok(fs.readFileSync(LESSON_FILE, 'utf8').length > 2000);
});

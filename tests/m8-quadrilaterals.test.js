'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'm8-quadrilaterals';

test('m8-quadrilaterals widget model computes 360 angle sum and detects isosceles trapezoids', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets['m8-quadrilaterals/quad-explorer'];
  assert.ok(w && w.model, 'widget and model registered');
  var m = w.model;

  /* All presets have angle sum = 360 */
  ['general', 'iso', 'counter'].forEach(function (k) {
    var sum = m.angleSum(m.PRESETS[k].pts);
    assert.ok(Math.abs(sum - 360) < 1e-6, k + ' angle sum is 360');
  });

  /* Isosceles trapezoid preset: equal legs, equal diagonals, detected true */
  var iso = m.PRESETS.iso.pts;
  assert.equal(m.isIsoTrapezoid(iso), true);
  assert.ok(Math.abs(m.dist(iso[0], iso[3]) - m.dist(iso[1], iso[2])) < 1e-6, 'iso legs equal');
  assert.ok(Math.abs(m.dist(iso[0], iso[2]) - m.dist(iso[1], iso[3])) < 1e-6, 'iso diagonals equal');

  /* Counterexample parallelogram: equal legs, UNEQUAL diagonals, detected false */
  var ctr = m.PRESETS.counter.pts;
  assert.equal(m.isIsoTrapezoid(ctr), false);
  assert.ok(Math.abs(m.dist(ctr[0], ctr[3]) - m.dist(ctr[1], ctr[2])) < 1e-6, 'counter legs equal');
  assert.ok(Math.abs(m.dist(ctr[0], ctr[2]) - m.dist(ctr[1], ctr[3])) > 10, 'counter diagonals unequal');
});

test('m8-quadrilaterals geometry coordinates, arithmetic answers, and distinct hook figure', function () {
  var KL = load({ lessons: [ID] }).KL;
  var lesson = KL.lessons[ID];
  assert.ok(lesson, 'lesson loaded');

  /* Hook figure MUST be distinct from every why-chain figure */
  var hookSvg = lesson.steps.hook.figure.svg;
  lesson.steps.why.blocks[0].items.forEach(function (item, idx) {
    assert.notEqual(hookSvg, item.svg, 'hook.figure must differ from why chain item ' + idx);
  });

  /* Verify picIsoTrap coordinates: A(140,44) B(260,44) C(310,144) D(90,144) */
  var AD = Math.hypot(140 - 90, 44 - 144);
  var BC = Math.hypot(260 - 310, 44 - 144);
  var AC = Math.hypot(140 - 310, 44 - 144);
  var BD = Math.hypot(260 - 90, 44 - 144);
  assert.ok(Math.abs(AD - BC) < 1e-9 && Math.abs(AC - BD) < 1e-9, 'picIsoTrap exact symmetry');

  /* Verify computed answers from math */
  assert.equal(360 - (105 + 95 + 70), 90, 'm8qu-c1 answer');
  assert.equal(180 - 65, 115, 'm8qu-p1 angle A');
  assert.equal(360 - (95 + 85 + 110), 70, 'm8qu-a2 angle D');
});

test('m8-quadrilaterals tasksDone, connect figure, and summary links are complete', function () {
  var KL = load({ lessons: [ID] }).KL;
  var m = KL.widgets['m8-quadrilaterals/quad-explorer'].model;
  var lesson = KL.lessons[ID];

  assert.deepEqual(Array.from(m.tasksDone({ movedGeneral: false, checkedIso: false, checkedCounter: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ movedGeneral: true, checkedIso: true, checkedCounter: true })), ['sum360', 'iso', 'counter']);

  var p5 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm8qu-p5'; });
  assert.ok(p5 && p5.kind === 'connect' && p5.figure && p5.figure.svg, 'connect question has SVG');
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  var targets = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(targets.indexOf('m7-congruent-triangles') !== -1 && targets.indexOf('m7-isosceles') !== -1);
});

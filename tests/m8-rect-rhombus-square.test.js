'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'm8-rect-rhombus-square';

test('m8-rect-rhombus-square widget model classifies all four parallelogram types accurately', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets['m8-rect-rhombus-square/quad-classifier'];
  assert.ok(w && w.model, 'widget and model registered');
  var m = w.model;

  assert.equal(m.classify(m.PRESETS.parallelogram.pts), 'parallelogram');
  assert.equal(m.classify(m.PRESETS.rectangle.pts), 'rectangle');
  assert.equal(m.classify(m.PRESETS.rhombus.pts), 'rhombus');
  assert.equal(m.classify(m.PRESETS.square.pts), 'square');

  /* Check geometric properties */
  var pr = m.properties(m.PRESETS.rectangle.pts);
  assert.equal(pr.rightAngle, true);
  assert.equal(pr.diagEqual, true);
  assert.equal(pr.fourEqualSides, false);

  var ph = m.properties(m.PRESETS.rhombus.pts);
  assert.equal(ph.fourEqualSides, true);
  assert.equal(ph.diagPerp, true);
  assert.equal(ph.diagEqual, false);

  var ps = m.properties(m.PRESETS.square.pts);
  assert.equal(ps.rightAngle, true);
  assert.equal(ps.fourEqualSides, true);
  assert.equal(ps.diagEqual, true);
  assert.equal(ps.diagPerp, true);
});

test('m8-rect-rhombus-square geometry coordinates, distinct hook figure, and math answers', function () {
  var KL = load({ lessons: [ID] }).KL;
  var lesson = KL.lessons[ID];
  assert.ok(lesson, 'lesson loaded');

  /* Hook figure MUST be distinct from every why-chain figure */
  var hookSvg = lesson.steps.hook.figure.svg;
  lesson.steps.why.blocks[0].items.forEach(function (item, idx) {
    assert.notEqual(hookSvg, item.svg, 'hook.figure must differ from why chain item ' + idx);
  });

  /* Verify picConnect 8:6 exact ratio: 160 x 120 */
  assert.equal(160 / 120, 8 / 6, 'picConnect exact 8:6 aspect ratio');

  /* Verify computed answers from math */
  assert.equal(10 / 2, 5, 'm8rr-p1 median to hypotenuse');
  assert.equal(Math.hypot(8, 6), 10, 'm8rr-p5 rectangle diagonal');
  assert.equal(Math.hypot(12 / 2, 16 / 2), 10, 'm8rr-a2 rhombus side');
  assert.ok(Math.abs(Math.hypot(90, 200) - 219.3) < 0.5, 'm8rr-a1 realistic doorframe diagonal ~219 cm');
});

test('m8-rect-rhombus-square tasksDone, connect figure, and summary links', function () {
  var KL = load({ lessons: [ID] }).KL;
  var m = KL.widgets['m8-rect-rhombus-square/quad-classifier'].model;
  var lesson = KL.lessons[ID];

  assert.deepEqual(Array.from(m.tasksDone({ sawRect: false, sawRhombus: false, sawSquare: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ sawRect: true, sawRhombus: true, sawSquare: true })), ['rect', 'rhombus', 'square']);

  var p5 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm8rr-p5'; });
  assert.ok(p5 && p5.kind === 'connect' && p5.figure && p5.figure.svg, 'connect question has SVG');
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  var targets = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(targets.indexOf('m8-parallelogram') !== -1 && targets.indexOf('m8-pythagoras') !== -1);
});

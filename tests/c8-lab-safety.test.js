'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'c8-lab-safety';

test('c8-lab-safety widget model validates safety rules and chemical labels', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets['c8-lab-safety/lab-check'];
  assert.ok(w && w.model, 'widget and model registered');
  var m = w.model;

  assert.equal(m.RULES.length, 6);
  assert.equal(m.isSafe('pour-label-up'), true);
  assert.equal(m.isSafe('heat-away'), true);
  assert.equal(m.isSafe('dc-led-resistor'), true);
  assert.equal(m.isSafe('return-leftover'), false);
  assert.equal(m.isSafe('sniff-direct'), false);
  assert.equal(m.isSafe('wet-hands-plug'), false);
  assert.equal(m.isSafe('nonexistent'), null);

  assert.equal(m.LABELS.length, 3);
  assert.equal(m.readLabel('naoh').formula, 'NaOH');
  assert.equal(m.readLabel('hcl').formula, 'HCl 37%');
  assert.equal(m.readLabel('o2').name, 'Oxygen');
  assert.equal(m.readLabel('unknown'), null);
});

test('c8-lab-safety SVG figures match exact counted items and include DC source', function () {
  var KL = load({ lessons: [ID] }).KL;
  var lesson = KL.lessons[ID];
  assert.ok(lesson, 'lesson loaded');

  /* Count 3 hazard diamonds in why chain 2 */
  var hazardSvg = lesson.steps.why.blocks[0].items[1].svg;
  var hazards = hazardSvg.match(/data-hazard="/g) || [];
  assert.equal(hazards.length, 3, 'picHazards draws exactly 3 hazard diamonds');

  /* Count 4 lab tools on bench in why chain 3 */
  var benchSvg = lesson.steps.why.blocks[0].items[2].svg;
  var tools = benchSvg.match(/data-tool="/g) || [];
  assert.equal(tools.length, 4, 'picBench draws exactly 4 lab tools');

  /* Verify connect question c8ls-p5 has SVG with DC power supply (+ and -) */
  var p5 = lesson.steps.practice.questions.find(function (q) { return q.id === 'c8ls-p5'; });
  assert.ok(p5 && p5.kind === 'connect' && p5.figure && p5.figure.svg, 'c8ls-p5 is connect with SVG');
  assert.ok(p5.figure.svg.indexOf('DC 6 V') !== -1, 'circuit diagram includes DC 6 V power source');
  assert.ok(p5.figure.svg.indexOf('>+<') !== -1 && p5.figure.svg.indexOf('>–<') !== -1, 'DC power source marks + and – poles');

  /* Verify 4 x 1.5 V = 6 V arithmetic matches c8ls-p6 */
  assert.equal(6 / 1.5, 4);
  var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'c8ls-p6'; });
  var correctOpt = p6.options.find(function (o) { return o.correct; });
  assert.ok(correctOpt.text.vi.indexOf('4 viên pin 1,5 V') !== -1, 'c8ls-p6 correct option matches 6 / 1.5 = 4 cells');
});

test('c8-lab-safety tasksDone, warning callout, and summary links are complete', function () {
  var KL = load({ lessons: [ID] }).KL;
  var m = KL.widgets['c8-lab-safety/lab-check'].model;
  var lesson = KL.lessons[ID];

  assert.deepEqual(Array.from(m.tasksDone({ checkedChem: 0, checkedElec: 0, correctCount: 0 })), []);
  assert.deepEqual(Array.from(m.tasksDone({ checkedChem: 1, checkedElec: 0, correctCount: 1 })), ['chemical']);
  assert.deepEqual(Array.from(m.tasksDone({ checkedChem: 2, checkedElec: 2, correctCount: 4 })), ['chemical', 'electric', 'four']);

  var hasWarning = lesson.steps.why.blocks.some(function (b) { return b.type === 'callout' && b.kind === 'warning'; });
  assert.equal(hasWarning, true, 'lesson includes safety warning callout');

  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140, 'summary within 140 chars');
  assert.ok(lesson.steps.summary.links.length >= 2, 'summary.links connects to related lessons');
  var targets = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(targets.indexOf('c8-reactions') !== -1 && targets.indexOf('p8-circuits') !== -1);
});

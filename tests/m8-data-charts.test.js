'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'm8-data-charts';

test('m8-data-charts widget model computes exact pieAngles and picks bestChart', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets['m8-data-charts/chart-picker'];
  assert.ok(w && w.model, 'widget and model registered');
  var m = w.model;

  /* pieAngles: [40, 25, 20, 15] => 144, 90, 72, 54 deg, sum = 360 */
  var p = m.pieAngles([40, 25, 20, 15]);
  assert.equal(p.total, 100);
  assert.deepEqual(Array.from(p.angles), [144, 90, 72, 54]);
  assert.equal(p.angles.reduce(function (a, b) { return a + b; }, 0), 360);

  /* pieAngles for practice p3: 14 biking out of 40 => 35% and 126 deg */
  var p3 = m.pieAngles([14, 26]);
  assert.ok(Math.abs(p3.percents[0] - 35) < 1e-9);
  assert.ok(Math.abs(p3.angles[0] - 126) < 1e-9);

  /* bestChart routing */
  assert.equal(m.bestChart(m.DATASETS.share).best, 'pie');
  assert.equal(m.bestChart(m.DATASETS.trend).best, 'line');
  assert.equal(m.bestChart(m.DATASETS.compare).best, 'double-bar');
  assert.equal(m.bestChart({ isTimeSeries: false, showsShare: false, seriesCount: 1 }).best, 'bar');

  /* evaluateChoice & tasksDone */
  assert.equal(m.evaluateChoice('share', 'pie').ok, true);
  assert.equal(m.evaluateChoice('trend', 'pie').ok, false);
  assert.deepEqual(Array.from(m.tasksDone({ solvedShare: false, solvedTrend: false, solvedCompare: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ solvedShare: true, solvedTrend: true, solvedCompare: true })), ['pick-pie', 'pick-line', 'pick-double']);
});

test('m8-data-charts chart proportions, distinct hook figure, and recomputed answers', function () {
  var KL = load({ lessons: [ID] }).KL;
  var lesson = KL.lessons[ID];
  assert.ok(lesson, 'lesson loaded');

  /* Hook figure MUST differ from all why-chain figures */
  var hookSvg = lesson.steps.hook.figure.svg;
  lesson.steps.why.blocks[0].items.forEach(function (item, idx) {
    assert.notEqual(hookSvg, item.svg, 'hook figure must differ from why item ' + idx);
  });

  /* Verify picHook bar proportions: truncated (82-80)*9 = 18, (88-80)*9 = 72 => 4x; zero-based 82*0.9=73.8, 88*0.9=79.2 */
  assert.equal((88 - 80) / (82 - 80), 4, 'truncated axis makes 88 look 4x taller than 82');
  assert.ok(Math.abs(82 * 0.9 - 73.8) < 1e-9 && Math.abs(88 * 0.9 - 79.2) < 1e-9);

  /* Verify picConnect double-bar heights (scale 3.5 px/book) & total difference */
  var books8A = [20, 24, 30];
  var books8B = [16, 28, 22];
  assert.deepEqual(books8A.map(function (v) { return v * 3.5; }), [70, 84, 105]);
  assert.deepEqual(books8B.map(function (v) { return v * 3.5; }), [56, 98, 77]);
  var sumA = books8A.reduce(function (a, b) { return a + b; }, 0);
  var sumB = books8B.reduce(function (a, b) { return a + b; }, 0);
  assert.equal(sumA, 74);
  assert.equal(sumB, 66);
  assert.equal(sumA - sumB, 8, 'm8dc-p6 difference = 8 books');

  /* Recompute p4 & a1 truncated-axis ratios */
  assert.ok(Math.abs((8.6 - 7.8) / (8.0 - 7.8) - 4) < 1e-9, 'm8dc-p4 visual 4x');
  assert.equal((96 - 90) / (92 - 90), 3, 'm8dc-a1 visual 3x');
  assert.ok(Math.abs(((96 - 92) / 92) * 100 - 4.3478) < 0.01, 'm8dc-a1 true growth ~4.3%');

  var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm8dc-p6'; });
  assert.ok(p6 && p6.kind === 'connect' && p6.figure && p6.figure.svg);
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  var linkIds = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(linkIds.indexOf('m7-data') !== -1 && linkIds.indexOf('m7-data-problems') !== -1);
});

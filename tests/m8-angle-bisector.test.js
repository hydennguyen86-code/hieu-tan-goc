'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'm8-angle-bisector';

test('m8-angle-bisector widget model satisfies DB/DC = AB/AC for any vertex A', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets['m8-angle-bisector/bisector-drag'];
  assert.ok(w && w.model, 'widget and model registered');
  var m = w.model;

  var samples = [
    { x: 100, y: 34 },
    { x: 140, y: 50 },
    { x: 200, y: 34 },
    { x: 290, y: 40 }
  ];
  samples.forEach(function (A) {
    var r = m.bisectorMetrics(A, m.BASE.B, m.BASE.C);
    assert.ok(Math.abs(r.dbOverDc - r.abOverAc) < 1e-9, 'DB/DC === AB/AC at A(' + A.x + ',' + A.y + ')');
  });

  /* Isosceles case: AB = AC => D coincides with midpoint M */
  var rIso = m.bisectorMetrics({ x: 200, y: 34 }, m.BASE.B, m.BASE.C);
  assert.equal(rIso.isIsosceles, true);
  assert.ok(Math.abs(rIso.D.x - rIso.M.x) < 1e-9);

  /* Asymmetric case: AB < AC => D closer to B than M */
  var rLeft = m.bisectorMetrics({ x: 100, y: 34 }, m.BASE.B, m.BASE.C);
  assert.equal(rLeft.isIsosceles, false);
  assert.ok(rLeft.db < rLeft.dc && rLeft.D.x < rLeft.M.x);

  assert.deepEqual(Array.from(m.tasksDone({ draggedLeft: false, hitIso: false, draggedRight: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ draggedLeft: true, hitIso: true, draggedRight: true })), ['left', 'iso', 'right']);
});

test('m8-angle-bisector geometry coordinates, distinct hook figure, and recomputed answers', function () {
  var KL = load({ lessons: [ID] }).KL;
  var lesson = KL.lessons[ID];
  var m = KL.widgets['m8-angle-bisector/bisector-drag'].model;
  assert.ok(lesson, 'lesson loaded');

  /* Hook figure MUST differ from all why-chain figures */
  var hookSvg = lesson.steps.hook.figure.svg;
  lesson.steps.why.blocks[0].items.forEach(function (item, idx) {
    assert.notEqual(hookSvg, item.svg, 'hook figure must differ from why item ' + idx);
  });

  /* Verify picHook exact coords: AB=6m, AC=9m, BC=10m (1m = 26px) => DB=4m, DC=6m */
  var hA = { x: 141.5, y: 29.4 }, hB = { x: 70, y: 168 }, hC = { x: 330, y: 168 };
  var hR = m.bisectorMetrics(hA, hB, hC);
  assert.ok(Math.abs(hR.ab / 26 - 6) < 0.02, 'hook AB = 6 m');
  assert.ok(Math.abs(hR.ac / 26 - 9) < 0.02, 'hook AC = 9 m');
  assert.ok(Math.abs(hR.D.x - 174) < 0.2, 'hook D at x = 174');

  /* Verify picProof AE = AB and BE // AD */
  var pA = { x: 196, y: 86 }, pB = { x: 124, y: 162 }, pC = { x: 346, y: 162 }, pE = { x: 102.6, y: 38.7 };
  var pD = m.bisectorPoint(pA, pB, pC);
  assert.ok(Math.abs(pD.x - 209.2) < 0.2, 'picProof D.x ≈ 209.2');
  assert.ok(Math.abs(m.dist(pA, pE) - m.dist(pA, pB)) < 0.2, 'picProof AE = AB');

  /* Recompute all numerical lesson answers */
  assert.equal(10 * 6 / (6 + 9), 4, 'hook DB = 4 m');
  assert.equal(10 * 9 / (6 + 9), 6, 'hook DC = 6 m');
  assert.equal(4 * 12 / 8, 6, 'm8ab-p1 DC = 6 cm');
  assert.equal(4 * 9 / 6, 6, 'm8ab-p2 true DC = 6 cm');
  assert.equal(8 * 6 / (6 + 10), 3, 'm8ab-p3 DB = 3 cm');
  assert.ok(Math.abs(4 / 6 - 8 / 12) < 1e-9, 'm8ab-p5 converse ratio = 2/3');
  assert.equal(50 * 30 / (30 + 45), 20, 'm8ab-a1 park DB = 20 m');
  assert.equal(6 + 6 * 25 / 15, 16, 'm8ab-a2 kite BC = 16 cm');
  assert.equal(15 * 12 / (12 + 18), 6, 'm8ab-a3 cardboard DB = 6 cm');

  var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm8ab-p6'; });
  assert.ok(p6 && p6.kind === 'connect' && p6.figure && p6.figure.svg);
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  var linkIds = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(linkIds.indexOf('m8-thales') !== -1 && linkIds.indexOf('m7-triangle-medians-bisectors') !== -1);
});

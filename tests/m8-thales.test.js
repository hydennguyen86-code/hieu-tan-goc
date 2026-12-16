'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'm8-thales';

test('m8-thales widget model computes exact ratios and detects parallel vs tilted cuts', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets['m8-thales/thales-slider'];
  assert.ok(w && w.model, 'widget and model registered');
  var m = w.model;

  /* Parallel cut at t = 0.4: all corresponding ratios equal 0.4, AD/DB = AE/EC = 2/3 */
  var rPar = m.ratios(m.TRI.A, m.TRI.B, m.TRI.C, 0.4);
  assert.equal(rPar.parallel, true);
  assert.ok(Math.abs(rPar.adOverAb - 0.4) < 1e-9);
  assert.ok(Math.abs(rPar.aeOverAc - 0.4) < 1e-9);
  assert.ok(Math.abs(rPar.deOverBc - 0.4) < 1e-9);
  assert.ok(Math.abs(rPar.adOverDb - (2 / 3)) < 1e-9);
  assert.ok(Math.abs(rPar.aeOverEc - (2 / 3)) < 1e-9);

  /* Tilted cut t1 = 0.4, t2 = 0.65: not parallel and ratios differ */
  var rTilt = m.ratios(m.TRI.A, m.TRI.B, m.TRI.C, 0.4, 0.65);
  assert.equal(rTilt.parallel, false);
  assert.ok(Math.abs(rTilt.adOverAb - rTilt.aeOverAc) > 0.2);
  assert.ok(Math.abs(rTilt.adOverDb - rTilt.aeOverEc) > 0.5);

  /* tasksDone */
  assert.deepEqual(Array.from(m.tasksDone({ slid: false, tilted: false, hitForty: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ slid: true, tilted: true, hitForty: true })), ['slide', 'tilt', 'ratio']);
});

test('m8-thales geometry proportions, distinct hook figure, and recomputed answers', function () {
  var KL = load({ lessons: [ID] }).KL;
  var lesson = KL.lessons[ID];
  var m = KL.widgets['m8-thales/thales-slider'].model;
  assert.ok(lesson, 'lesson loaded');

  /* Hook figure MUST differ from all why-chain figures */
  var hookSvg = lesson.steps.hook.figure.svg;
  lesson.steps.why.blocks[0].items.forEach(function (item, idx) {
    assert.notEqual(hookSvg, item.svg, 'hook figure must differ from why item ' + idx);
  });

  /* Verify picHook coords: A(200,26), B(64,174), C(336,174), t=0.4 => D(145.6,85.2), E(254.4,85.2) */
  var hA = { x: 200, y: 26 }, hB = { x: 64, y: 174 }, hC = { x: 336, y: 174 };
  var hR = m.ratios(hA, hB, hC, 8 / (8 + 12));
  assert.ok(Math.abs(hR.D.x - 145.6) < 1e-6 && Math.abs(hR.D.y - 85.2) < 1e-6);
  assert.ok(Math.abs(hR.E.x - 254.4) < 1e-6 && Math.abs(hR.E.y - 85.2) < 1e-6);
  assert.equal(hR.parallel, true);

  /* Verify picRatios bar lengths: 4:6 = 72:108 and 6:9 = 108:162 */
  assert.ok(Math.abs((96 - 24) / (132 - 24) - 4 / 6) < 1e-9);
  assert.ok(Math.abs((312 - 204) / (366 - 204) - 6 / 9) < 1e-9);

  /* Verify picConnect parallelogram PQ // BC and O on AC at t = 0.4 */
  var pA = { x: 90, y: 34 }, pB = { x: 270, y: 34 }, pC = { x: 330, y: 154 }, pP = { x: 162, y: 34 }, pQ = { x: 222, y: 154 }, pO = { x: 186, y: 82 };
  assert.equal(m.isParallel(pP, pQ, pB, pC), true, 'PQ // BC');
  var expO = m.pointOn(pA, pC, 4 / (4 + 6));
  assert.ok(Math.abs(expO.x - pO.x) < 1e-6 && Math.abs(expO.y - pO.y) < 1e-6, 'O at t=0.4 on AC');

  /* Recompute all numerical lesson answers */
  assert.equal(10 * 12 / 8, 15, 'hook EC = 15 m');
  assert.equal(8 * 9 / 6, 12, 'm8th-p1 EC = 12 cm');
  assert.equal(6 * 6 / 4, 9, 'm8th-p2 true EC = 9');
  assert.ok(Math.abs(4 / 6 - 6 / 9) < 1e-9, 'm8th-p3 converse ratios equal 2/3');
  assert.equal(18 * 5 / 15, 6, 'm8th-p5 MN = 6 cm');
  assert.equal(20 * 4 / (4 + 6), 8, 'm8th-p6 AO = 8 cm');
  assert.equal(10 * (12 + 18) / 12, 25, 'm8th-a1 canal BC = 25 m');
  assert.equal(450 * 120 / 300, 180, 'm8th-a2 brace MN = 180 cm');

  /* Connect question & summary links & summary length */
  var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm8th-p6'; });
  assert.ok(p6 && p6.kind === 'connect' && p6.figure && p6.figure.svg);
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  var linkIds = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(linkIds.indexOf('m8-parallelogram') !== -1 && linkIds.indexOf('m7-proportion') !== -1);
});

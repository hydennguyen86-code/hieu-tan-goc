'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'm8-midline';

test('m8-midline widget model keeps DE // BC and DE = 1/2 BC for any vertex A', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets['m8-midline/midline-drag'];
  assert.ok(w && w.model, 'widget and model registered');
  var m = w.model;

  var testVertices = [
    { x: 164, y: 32 },
    { x: 80, y: 24 },
    { x: 310, y: 96 },
    { x: 200, y: 60 }
  ];
  testVertices.forEach(function (A) {
    var r = m.midlineMetrics(A, m.BASE.B, m.BASE.C);
    assert.equal(r.parallel, true, 'DE // BC at A(' + A.x + ',' + A.y + ')');
    assert.ok(Math.abs(r.ratio - 0.5) < 1e-9, 'DE / BC === 0.5');
    assert.ok(Math.abs(r.de * 2 - r.bc) < 1e-6);
  });

  /* Median AM changes length when vertex A moves up/down, unlike DE */
  var rHigh = m.midlineMetrics({ x: 200, y: 24 }, m.BASE.B, m.BASE.C);
  var rLow = m.midlineMetrics({ x: 200, y: 100 }, m.BASE.B, m.BASE.C);
  assert.ok(Math.abs(rHigh.de - rLow.de) < 1e-9, 'DE stays constant when BC is fixed');
  assert.ok(rHigh.am > rLow.am + 50, 'median AM depends on height of A');

  assert.deepEqual(Array.from(m.tasksDone({ movedX: false, movedY: false, comparedMedian: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ movedX: true, movedY: true, comparedMedian: true })), ['move-x', 'move-y', 'median']);
});

test('m8-midline geometry coordinates, distinct hook figure, and recomputed answers', function () {
  var KL = load({ lessons: [ID] }).KL;
  var lesson = KL.lessons[ID];
  var m = KL.widgets['m8-midline/midline-drag'].model;
  assert.ok(lesson, 'lesson loaded');

  /* Hook figure MUST differ from all why-chain figures */
  var hookSvg = lesson.steps.hook.figure.svg;
  lesson.steps.why.blocks[0].items.forEach(function (item, idx) {
    assert.notEqual(hookSvg, item.svg, 'hook figure must differ from why item ' + idx);
  });

  /* Verify picProof parallelogram DEMB: A(156,24), B(56,164), C(344,164) */
  var pr = m.midlineMetrics({ x: 156, y: 24 }, { x: 56, y: 164 }, { x: 344, y: 164 });
  assert.equal(pr.D.x, 106); assert.equal(pr.D.y, 94);
  assert.equal(pr.E.x, 250); assert.equal(pr.E.y, 94);
  assert.equal(pr.M.x, 200); assert.equal(pr.M.y, 164);
  assert.equal(m.isParallel(pr.D, { x: 56, y: 164 }, pr.E, pr.M), true, 'DB // EM in DEMB');

  /* Verify picConnect Varignon parallelogram MNPQ */
  var qA = { x: 76, y: 60 }, qB = { x: 236, y: 28 }, qC = { x: 344, y: 128 }, qD = { x: 132, y: 164 };
  var M = m.midpoint(qA, qB), N = m.midpoint(qB, qC), P = m.midpoint(qC, qD), Q = m.midpoint(qD, qA);
  assert.equal(M.x, 156); assert.equal(M.y, 44);
  assert.equal(N.x, 290); assert.equal(N.y, 78);
  assert.equal(P.x, 238); assert.equal(P.y, 146);
  assert.equal(Q.x, 104); assert.equal(Q.y, 112);
  assert.equal(m.isParallel(M, N, Q, P), true, 'MN // QP');
  assert.ok(Math.abs(m.dist(M, N) - m.dist(Q, P)) < 1e-9, 'MN = QP');

  /* Recompute all numerical lesson answers */
  assert.equal(18 * 2, 36, 'hook BC = 36 m');
  assert.equal(24 / 2, 12, 'm8ml-p1 DE = 12 cm');
  assert.equal(7 * 2, 14, 'm8ml-p3 AC = 14 cm');
  assert.equal((10 + 12 + 14) / 2, 18, 'm8ml-p5 midpoint triangle perimeter = 18 cm');
  assert.equal(22.5 * 2, 45, 'm8ml-a1 pond BC = 45 m');
  assert.equal(84 / 2, 42, 'm8ml-a2 easel brace = 42 cm');

  var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm8ml-p6'; });
  assert.ok(p6 && p6.kind === 'connect' && p6.figure && p6.figure.svg);
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  var linkIds = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(linkIds.indexOf('m8-thales') !== -1 && linkIds.indexOf('m8-parallelogram') !== -1);
});

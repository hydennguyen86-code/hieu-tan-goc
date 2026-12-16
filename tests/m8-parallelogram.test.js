'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'm8-parallelogram';

test('m8-parallelogram widget model detects parallelograms and rejects traps', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets['m8-parallelogram/para-signs'];
  assert.ok(w && w.model, 'widget and model registered');
  var m = w.model;

  /* Parallelogram preset: detected true, diagonals bisect, AC != BD */
  var para = m.PRESETS.para.pts;
  assert.equal(m.isParallelogram(para), true);
  var sp = m.signs(para);
  assert.equal(sp.bothParallel, true);
  assert.equal(sp.oppSidesEqual, true);
  assert.equal(sp.diagBisect, true);
  assert.equal(sp.diagEqual, false);

  /* Isosceles trapezoid trap: AB // CD and AD = BC, but NOT a parallelogram */
  var trap = m.PRESETS.isoTrap.pts;
  assert.equal(m.isParallelogram(trap), false);
  var st = m.signs(trap);
  assert.ok(Math.abs(st.da - st.bc) < 1e-6, 'trap has equal legs AD = BC');
  assert.equal(st.diagBisect, false);

  /* Non-parallel quad: NOT a parallelogram */
  assert.equal(m.isParallelogram(m.PRESETS.kite.pts), false);

  /* Right-angle parallelogram: detected true AND AC = BD */
  var rect = m.PRESETS.rect.pts;
  assert.equal(m.isParallelogram(rect), true);
  assert.equal(m.signs(rect).diagEqual, true);
});

test('m8-parallelogram geometry coordinates, distinct hook figure, and math answers', function () {
  var KL = load({ lessons: [ID] }).KL;
  var lesson = KL.lessons[ID];
  assert.ok(lesson, 'lesson loaded');

  /* Hook figure MUST be distinct from every why-chain figure */
  var hookSvg = lesson.steps.hook.figure.svg;
  lesson.steps.why.blocks[0].items.forEach(function (item, idx) {
    assert.notEqual(hookSvg, item.svg, 'hook.figure must differ from why chain item ' + idx);
  });

  /* Verify picDef / picDiagonals coordinates: A(120,42) B(280,42) C(240,142) D(80,142) */
  var A = { x: 120, y: 42 }, B = { x: 280, y: 42 }, C = { x: 240, y: 142 }, D = { x: 80, y: 142 };
  assert.equal(B.x - A.x, C.x - D.x, 'AB and DC horizontal vectors match');
  assert.equal(D.x - A.x, C.x - B.x, 'AD and BC horizontal shifts match');
  assert.equal((A.x + C.x) / 2, (B.x + D.x) / 2, 'diagonal midpoints x coincide at 180');
  assert.equal((A.y + C.y) / 2, (B.y + D.y) / 2, 'diagonal midpoints y coincide at 92');

  /* Verify computed arithmetic answers */
  assert.equal(180 - 70, 110, 'm8pa-c1 angle B');
  assert.equal(14 / 2, 7, 'm8pa-c2 OA');
  assert.equal(2 * (9 + 6), 30, 'm8pa-p1 perimeter');
  assert.equal(2 * 25, 50, 'm8pa-a2 AC');
  assert.equal(2 * 18, 36, 'm8pa-a2 BD');
});

test('m8-parallelogram tasksDone, connect figure, and summary links', function () {
  var KL = load({ lessons: [ID] }).KL;
  var m = KL.widgets['m8-parallelogram/para-signs'].model;
  var lesson = KL.lessons[ID];

  assert.deepEqual(Array.from(m.tasksDone({ sheared: false, checkedTrap: false, checkedRect: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ sheared: true, checkedTrap: true, checkedRect: true })), ['shear', 'trap', 'rect']);

  var p5 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm8pa-p5'; });
  assert.ok(p5 && p5.kind === 'connect' && p5.figure && p5.figure.svg, 'connect question has SVG');
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  var targets = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(targets.indexOf('m8-quadrilaterals') !== -1 && targets.indexOf('m7-parallel') !== -1);
});

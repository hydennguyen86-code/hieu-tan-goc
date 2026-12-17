'use strict';
var assert = require('assert');
var { load } = require('./helpers');

var ID = 'm9-two-circles';
var { KL } = load({ lessons: [ID] });
var lesson = KL.lessons[ID];
var widget = KL.widgets['m9-two-circles/drag-center'];
var M = widget.model;

/* 1. Pure model: twoCircles(d, R, r) */
assert.strictEqual(M.twoCircles(10, 5, 3).kind, 'external-disjoint');
assert.strictEqual(M.twoCircles(10, 5, 3).intersections, 0);

assert.strictEqual(M.twoCircles(8, 5, 3).kind, 'external-tangent');
assert.strictEqual(M.twoCircles(8, 5, 3).intersections, 1);

assert.strictEqual(M.twoCircles(5, 5, 3).kind, 'intersecting');
assert.strictEqual(M.twoCircles(5, 5, 3).intersections, 2);

assert.strictEqual(M.twoCircles(2, 5, 3).kind, 'internal-tangent');
assert.strictEqual(M.twoCircles(2, 5, 3).intersections, 1);

assert.strictEqual(M.twoCircles(1, 5, 3).kind, 'containing');
assert.strictEqual(M.twoCircles(1, 5, 3).intersections, 0);

assert.strictEqual(M.twoCircles(0, 5, 3).kind, 'concentric');
assert.strictEqual(M.twoCircles(0, 5, 5).kind, 'coincident');

/* 2. Pure model: tasksDone(state) */
assert.deepEqual(M.tasksDone({ seen: ['intersecting'] }), { hitExt: false, hitInt: false });
assert.deepEqual(M.tasksDone({ seen: ['external-tangent', 'internal-tangent'] }), { hitExt: true, hitInt: true });

/* 3. Hook figure differs from all why-chain figures */
var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
var hookSvg = lesson.steps.hook.figure.svg;
chain.items.forEach(function (item, idx) {
  assert.notStrictEqual(hookSvg, item.svg, 'hook figure must differ from why step ' + idx);
});

/* 4. Verify math answers & connect figure */
function correctOpt(q) { return q.options.find(function (o) { return o.correct; }); }
var p2 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9tc-p2'; });
assert.strictEqual(p2.kind, 'connect');
assert(p2.figure && p2.figure.svg, 'connect question m9tc-p2 must have figure.svg');
assert.strictEqual(8 - 3, 5);
assert.strictEqual(correctOpt(p2).text.vi, '5 cm');

var p5 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9tc-p5'; });
assert.strictEqual(11 - 3, 8);
assert.strictEqual(correctOpt(p5).text.vi, '8 cm');

var a2 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9tc-a2'; });
assert.strictEqual(correctOpt(a2).text.vi.indexOf('3 giá trị') >= 0, true);

console.log('m9-two-circles.test.js PASS');

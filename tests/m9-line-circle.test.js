'use strict';
var assert = require('assert');
var { load } = require('./helpers');

var ID = 'm9-line-circle';
var { KL } = load({ lessons: [ID] });
var lesson = KL.lessons[ID];
var widget = KL.widgets['m9-line-circle/move-line'];
var M = widget.model;

/* 1. Pure model: relation(d, R) */
var sec = M.relation(3, 5);
assert.strictEqual(sec.kind, 'secant');
assert.strictEqual(sec.intersections, 2);
assert.strictEqual(sec.chord, 8);

var tan = M.relation(5, 5);
assert.strictEqual(tan.kind, 'tangent');
assert.strictEqual(tan.intersections, 1);
assert.strictEqual(tan.chord, 0);

var disj = M.relation(7, 5);
assert.strictEqual(disj.kind, 'disjoint');
assert.strictEqual(disj.intersections, 0);

assert.strictEqual(M.relation(-1, 5).kind, 'invalid');

/* 2. Pure model: tasksDone(state) */
assert.deepEqual(M.tasksDone({ seen: ['secant'] }), { hitTan: false, hitOut: false });
assert.deepEqual(M.tasksDone({ seen: ['secant', 'tangent', 'disjoint'] }), { hitTan: true, hitOut: true });

/* 3. Hook figure differs from all why-chain figures */
var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
var hookSvg = lesson.steps.hook.figure.svg;
chain.items.forEach(function (item, idx) {
  assert.notStrictEqual(hookSvg, item.svg, 'hook figure must differ from why step ' + idx);
});

/* 4. Verify math answers & connect figure */
function correctOpt(q) { return q.options.find(function (o) { return o.correct; }); }
var p1 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9lc-p1'; });
assert.strictEqual(2 * Math.sqrt(5 * 5 - 3 * 3), 8);
assert.strictEqual(correctOpt(p1).text.vi, '8 cm');

var p2 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9lc-p2'; });
assert.strictEqual(p2.kind, 'connect');
assert(p2.figure && p2.figure.svg, 'connect question m9lc-p2 must have figure.svg');
assert.strictEqual(Math.sqrt(10 * 10 - 6 * 6), 8);
assert.strictEqual(correctOpt(p2).text.vi, '8 cm');

var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9lc-p6'; });
assert.strictEqual(correctOpt(p6).text.vi, '14 cm');

var a1 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9lc-a1'; });
assert(Math.abs(10 * Math.sin(Math.PI / 6) - 5) < 1e-9);
assert.strictEqual(correctOpt(a1).text.vi, '5 cm');

console.log('m9-line-circle.test.js PASS');

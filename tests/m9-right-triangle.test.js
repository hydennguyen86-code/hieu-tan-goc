'use strict';
var assert = require('assert');
var { load } = require('./helpers');

var ID = 'm9-right-triangle';
var { KL } = load({ lessons: [ID] });
var lesson = KL.lessons[ID];
var widget = KL.widgets['m9-right-triangle/tree-height'];
var M = widget.model;

/* 1. Pure model: height(d, angleDeg, eye) */
assert.strictEqual(M.height(10, 45, 1.5), 11.5);
assert.strictEqual(M.height(20, 45, 1.5), 21.5);
assert.strictEqual(M.height(12, 38, 0), 9.38);
assert(Math.abs(M.height(15, 60, 0) / M.height(15, 30, 0) - 3) < 0.01, 'tan 60 / tan 30 = 3');

/* 2. Pure model: tasksDone(state) */
assert.deepEqual(M.tasksDone({ saw45: false, changedDist: false }), { tried45: false, triedDist: false });
assert.deepEqual(M.tasksDone({ saw45: true, changedDist: true }), { tried45: true, triedDist: true });

/* 3. Hook figure differs from all why-chain figures */
var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
var hookSvg = lesson.steps.hook.figure.svg;
chain.items.forEach(function (item, idx) {
  assert.notStrictEqual(hookSvg, item.svg, 'hook figure must differ from why step ' + idx);
});

/* 4. Verify math answers & rounding */
function correctOpt(q) { return q.options.find(function (o) { return o.correct; }); }
var p2 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9rt-p2'; });
assert.strictEqual(correctOpt(p2).text.vi, '5 cm');
var p3 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9rt-p3'; });
assert.strictEqual(Math.round(8 * Math.tan(35 * Math.PI / 180) * 10) / 10, 5.6);
assert.strictEqual(correctOpt(p3).text.vi, '5,6 cm');
var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9rt-p6'; });
assert.strictEqual(p6.kind, 'connect');
assert(p6.figure && p6.figure.svg, 'connect question m9rt-p6 must have figure.svg');
var a1 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9rt-a1'; });
assert.strictEqual(Math.round(12 * Math.tan(38 * Math.PI / 180) * 10) / 10, 9.4);
assert.strictEqual(correctOpt(a1).text.vi, '9,4 m');
var a2 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9rt-a2'; });
assert.strictEqual(Math.round(300 * Math.sin(20 * Math.PI / 180)), 103);
assert.strictEqual(correctOpt(a2).text.vi, '103 m');

console.log('m9-right-triangle.test.js PASS');

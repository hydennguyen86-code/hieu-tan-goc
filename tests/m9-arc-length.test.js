'use strict';
var assert = require('assert');
var { load } = require('./helpers');

var ID = 'm9-arc-length';
var { KL } = load({ lessons: [ID] });
var lesson = KL.lessons[ID];
var widget = KL.widgets['m9-arc-length/paper-fan'];
var M = widget.model;

/* 1. Pure model: arcLen(R, n), sectorArea(R, n), annulus(R, r) */
assert(Math.abs(M.arcLen(6, 60) - 2 * Math.PI) < 1e-9);
assert(Math.abs(M.sectorArea(6, 90) - 9 * Math.PI) < 1e-9);
assert(Math.abs(M.sectorArea(8, 67.5) - M.arcLen(8, 67.5) * 8 / 2) < 1e-9, 'S = l*R/2 identity');
assert(Math.abs(M.annulus(7, 4) - 33 * Math.PI) < 1e-9);
assert(Math.abs(M.annulus(5, 4) - 9 * Math.PI) < 1e-9);

/* 2. Scaling check: doubling R doubles l and quadruples S */
assert(Math.abs(M.arcLen(12, 60) / M.arcLen(6, 60) - 2) < 1e-9);
assert(Math.abs(M.sectorArea(12, 60) / M.sectorArea(6, 60) - 4) < 1e-9);

/* 3. Pure model: tasksDone(state) */
assert.deepEqual(M.tasksDone({ saw120: false, changedR: false }), { tried120: false, changedR: false });
assert.deepEqual(M.tasksDone({ saw120: true, changedR: true }), { tried120: true, changedR: true });

/* 4. Hook figure differs from all why-chain figures */
var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
var hookSvg = lesson.steps.hook.figure.svg;
chain.items.forEach(function (item, idx) {
  assert.notStrictEqual(hookSvg, item.svg, 'hook figure must differ from why step ' + idx);
});

/* 5. Verify math answers & connect figure */
function correctOpt(q) { return q.options.find(function (o) { return o.correct; }); }
var p2 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9al-p2'; });
assert.strictEqual(correctOpt(p2).text.vi, '9π cm²');
var p3 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9al-p3'; });
assert.strictEqual(correctOpt(p3).text.vi, '33π cm²');
var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9al-p6'; });
assert.strictEqual(p6.kind, 'connect');
assert(p6.figure && p6.figure.svg, 'connect question m9al-p6 must have figure.svg');
var a1 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9al-a1'; });
assert.strictEqual(Math.round(3.14 * (25 - 16) * 100) / 100, 28.26);
assert.strictEqual(correctOpt(a1).text.vi, '28,26 m²');
var a2 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9al-a2'; });
assert.strictEqual(Math.round(3.14 * 0.6 * 25 * 10) / 10, 47.1);
assert.strictEqual(correctOpt(a2).text.vi, '47,1 m');

console.log('m9-arc-length.test.js PASS');

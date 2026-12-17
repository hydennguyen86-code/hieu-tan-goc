'use strict';
var assert = require('assert');
var { load } = require('./helpers');

var ID = 'm9-inequalities';
var { KL } = load({ lessons: [ID] });
var lesson = KL.lessons[ID];
var widget = KL.widgets['m9-inequalities/ineq-ray'];
var M = widget.model;

/* 1. Pure model: solveLinearIneq(a, b, sign) */
var sPos = M.solveLinearIneq(2, -6, '<');
assert.deepEqual(sPos, {
  a: 2, b: -6, sign: '<', outSign: '<', flipped: false, bound: 3, strict: true, dir: 'left'
});
var sNeg = M.solveLinearIneq(-3, 12, '<=');
assert.deepEqual(sNeg, {
  a: -3, b: 12, sign: '<=', outSign: '>=', flipped: true, bound: 4, strict: false, dir: 'right'
});
var sNegGt = M.solveLinearIneq(-2, -8, '>');
assert.deepEqual(sNegGt, {
  a: -2, b: -8, sign: '>', outSign: '<', flipped: true, bound: -4, strict: true, dir: 'left'
});

/* 2. Pure model: tasksDone(state) */
assert.deepEqual(M.tasksDone({ sawNeg: false, intPick: null }), { triedNeg: false, pickedInt: false });
assert.deepEqual(M.tasksDone({ sawNeg: true, intPick: 3 }), { triedNeg: true, pickedInt: true });

/* 3. Hook figure differs from all why-chain figures */
var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
var hookSvg = lesson.steps.hook.figure.svg;
chain.items.forEach(function (item, idx) {
  assert.notStrictEqual(hookSvg, item.svg, 'hook figure must differ from why step ' + idx);
});

/* 4. Verify math answers & connect figure */
function correctOpt(q) { return q.options.find(function (o) { return o.correct; }); }
var p2 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9in-p2'; });
assert.strictEqual(correctOpt(p2).text.vi, 'x ≥ 4');
var p3 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9in-p3'; });
assert.strictEqual(correctOpt(p3).text.vi, 'x < 4');
var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9in-p6'; });
assert.strictEqual(p6.kind, 'connect');
assert(p6.figure && p6.figure.svg, 'connect question m9in-p6 must have figure.svg');
var a1 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9in-a1'; });
assert.strictEqual(Math.floor((180 - 15) / 12), 13);
assert.strictEqual(correctOpt(a1).text.vi, '13 km');
var a2 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9in-a2'; });
assert.strictEqual(Math.ceil(35 / 0.06), 584);
assert.strictEqual(correctOpt(a2).text.vi, '584 triệu đồng');

console.log('m9-inequalities.test.js PASS');

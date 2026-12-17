'use strict';
var assert = require('assert');
var { load } = require('./helpers');

var ID = 'm9-reducible-eq';
var { KL } = load({ lessons: [ID] });
var lesson = KL.lessons[ID];
var widget = KL.widgets['m9-reducible-eq/root-check'];
var M = widget.model;

/* 1. Pure model: solveProduct(a, b, c, d) */
assert.deepEqual(M.solveProduct(1, -3, 2, 5), [-2.5, 3]);
assert.deepEqual(M.solveProduct(2, -6, 3, 12), [-4, 3]);
assert.deepEqual(M.solveProduct(1, -2, 1, -2), [2], 'duplicate roots deduplicated');
assert.deepEqual(M.solveProduct(1, 0, 1, -5), [0, 5]);

/* 2. Pure model: isValid(x) and evalEq(x) */
assert.strictEqual(M.isValid(-4), true);
assert.strictEqual(M.isValid(2), false);
assert.strictEqual(M.isValid(-2), false);
assert.strictEqual(M.isValid(0), true);
assert.strictEqual(M.isValid(5, [5, -1]), false);

var rGood = M.evalEq(-4);
assert.strictEqual(rGood.valid, true);
assert.strictEqual(rGood.satisfies, true);
var rBad = M.evalEq(2);
assert.strictEqual(rBad.valid, false);
assert.strictEqual(rBad.satisfies, false);
var rZero = M.evalEq(0);
assert.strictEqual(rZero.valid, true);
assert.strictEqual(rZero.satisfies, false);

/* 3. Pure model: tasksDone(state) */
assert.deepEqual(M.tasksDone({ tested: [0] }), { sawZeroDenom: false, foundRoot: false });
assert.deepEqual(M.tasksDone({ tested: [2] }), { sawZeroDenom: true, foundRoot: false });
assert.deepEqual(M.tasksDone({ tested: [2, -4] }), { sawZeroDenom: true, foundRoot: true });

/* 4. Hook figure differs from all why-chain figures */
var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
var hookSvg = lesson.steps.hook.figure.svg;
chain.items.forEach(function (item, idx) {
  assert.notStrictEqual(hookSvg, item.svg, 'hook figure must differ from why step ' + idx);
});

/* 5. Verify math answers & connect figure */
function correctOpt(q) { return q.options.find(function (o) { return o.correct; }); }
var p2 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9re-p2'; });
assert.strictEqual(correctOpt(p2).text.vi, 'x = 3 hoặc x = −4');
var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9re-p6'; });
assert.strictEqual(p6.kind, 'connect');
assert(p6.figure && p6.figure.svg, 'connect question m9re-p6 must have figure.svg');
var a1 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9re-a1'; });
assert.strictEqual(36 / (15 + 3), 24 / (15 - 3));
assert.strictEqual(correctOpt(a1).text.vi, '15 km/h');
var a2 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9re-a2'; });
assert.strictEqual(40 * 80 / (100 - 80), 160);
assert.strictEqual(correctOpt(a2).text.vi, '80%');

console.log('m9-reducible-eq.test.js PASS');

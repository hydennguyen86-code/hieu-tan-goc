'use strict';
var assert = require('assert');
var { load } = require('./helpers');

var ID = 'm6-chance';
var { KL } = load({ lessons: [ID] });
var lesson = KL.lessons[ID];
var widget = KL.widgets['m6-chance/coin-lab'];
var M = widget.model;

/* 1. Pure model: experimentalP(hits, n) */
assert.strictEqual(M.experimentalP(0, 0), 0);
assert.strictEqual(M.experimentalP(18, 50), 0.36);
assert.strictEqual(M.experimentalP(28, 40), 0.7);
assert.strictEqual(M.experimentalP(194, 200), 0.97);
assert.strictEqual(M.experimentalP(31, 40), 0.775);

/* 2. Seeded PRNG determinism (no Math.random in model) */
var runA = M.tossCoins(100, 20261217);
var runB = M.tossCoins(100, 20261217);
assert.deepEqual(runA, runB, 'same seed must yield identical toss sequence');
assert.strictEqual(runA.heads + runA.tails, 100);
assert(Math.abs(runA.pHeads - 0.5) < 0.2, '100 fair tosses should be reasonably near 0.5');

var runBig = M.tossCoins(1000, 20261217);
assert.strictEqual(runBig.heads + runBig.tails, 1000);
assert(Math.abs(runBig.pHeads - 0.5) < 0.06, '1000 fair tosses should settle near 0.5');

/* 3. tasksDone(state) */
assert.deepEqual(M.tasksDone({ total: 0 }), { tossed10: false, tossed100: false });
assert.deepEqual(M.tasksDone({ total: 10 }), { tossed10: true, tossed100: false });
assert.deepEqual(M.tasksDone({ total: 100 }), { tossed10: true, tossed100: true });

/* 4. Hook figure must differ from every why-chain figure */
var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
var hookSvg = lesson.steps.hook.figure.svg;
chain.items.forEach(function (item, idx) {
  assert.notStrictEqual(hookSvg, item.svg, 'hook figure must differ from why step ' + idx);
});

/* 5. Question math & connect verification */
function correctOpt(q) { return q.options.find(function (o) { return o.correct; }); }
var p3 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6ch-p3'; });
assert.strictEqual(correctOpt(p3).text.vi, '0,36');
var p4 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6ch-p4'; });
assert.strictEqual(correctOpt(p4).text.vi, '0,70');
var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6ch-p6'; });
assert.strictEqual(p6.kind, 'connect');
assert(p6.figure && p6.figure.svg, 'connect question m6ch-p6 must have figure.svg');
assert.strictEqual(98 / 200, 0.49);
assert.strictEqual(correctOpt(p6).text.vi, '0,49');
var a1 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm6ch-a1'; });
assert.strictEqual(194 / 200, 0.97);
assert.strictEqual(correctOpt(a1).text.vi, '0,97');
var a2 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm6ch-a2'; });
assert.strictEqual(31 / 40, 0.775);
assert.strictEqual(correctOpt(a2).text.vi, '0,775');

console.log('m6-chance.test.js PASS');

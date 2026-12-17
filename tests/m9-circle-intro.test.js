'use strict';
var assert = require('assert');
var { load } = require('./helpers');

var ID = 'm9-circle-intro';
var { KL } = load({ lessons: [ID] });
var lesson = KL.lessons[ID];
var widget = KL.widgets['m9-circle-intro/point-pos'];
var M = widget.model;

/* 1. Pure model: position(OM, R) and dist(x, y) */
assert.strictEqual(M.position(3, 5), 'in');
assert.strictEqual(M.position(5, 5), 'on');
assert.strictEqual(M.position(6, 5), 'out');
assert.strictEqual(M.position(M.dist(3, 4), 5), 'on');
assert.strictEqual(M.position(M.dist(8, 9), 12), 'out');

/* 2. Pure model: tasksDone(state) */
assert.deepEqual(M.tasksDone({ seen: ['in'] }), { hitOn: false, hitOut: false });
assert.deepEqual(M.tasksDone({ seen: ['in', 'on', 'out'] }), { hitOn: true, hitOut: true });

/* 3. Hook figure differs from all why-chain figures */
var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
var hookSvg = lesson.steps.hook.figure.svg;
chain.items.forEach(function (item, idx) {
  assert.notStrictEqual(hookSvg, item.svg, 'hook figure must differ from why step ' + idx);
});

/* 4. Verify math answers & connect figure */
function correctOpt(q) { return q.options.find(function (o) { return o.correct; }); }
var p2 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9ci-p2'; });
assert.strictEqual(Math.hypot(6, 8) / 2, 5);
assert.strictEqual(correctOpt(p2).text.vi, '5 cm');
var p3 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9ci-p3'; });
assert.strictEqual(2 * 7, 14);
assert.strictEqual(correctOpt(p3).text.vi, '14 cm');
var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9ci-p6'; });
assert.strictEqual(p6.kind, 'connect');
assert(p6.figure && p6.figure.svg, 'connect question m9ci-p6 must have figure.svg');
var a1 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9ci-a1'; });
assert(Math.hypot(8, 9) > 12);
assert(correctOpt(a1).text.vi.indexOf('√145') >= 0);

console.log('m9-circle-intro.test.js PASS');

'use strict';
var assert = require('assert');
var { load } = require('./helpers');

var ID = 'm6-data';
var { KL } = load({ lessons: [ID] });
var lesson = KL.lessons[ID];
var widget = KL.widgets['m6-data/bar-chart-lab'];
var M = widget.model;

/* 1. Pure model: barHeights(data, scale) */
assert.deepEqual(M.barHeights([12, 20, 16, 8], 5), [60, 100, 80, 40]);
assert.deepEqual(M.barHeights([0, 10, 25], 2.5), [0, 25, 62.5]);
assert.deepEqual(M.barHeights([-4, 6], 4), [0, 24], 'negative values clamp to 0');

/* 2. Pure model: tasksDone(state) */
assert.deepEqual(M.tasksDone({ values: [4, 4, 4, 4], checked: false, diffPick: null }), {
  matchChart: false,
  pickDiff: false
});
assert.deepEqual(M.tasksDone({ values: [12, 20, 16, 8], checked: false, diffPick: 1 }), {
  matchChart: false,
  pickDiff: true
});
assert.deepEqual(M.tasksDone({ values: [12, 20, 16, 8], checked: true, diffPick: 1 }), {
  matchChart: true,
  pickDiff: true
});

/* 3. Exact-scale SVG bar height verification */
var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
var barSvg = chain.items[2].svg;
var bars = [];
barSvg.replace(/<rect class="bar" data-v="(\d+)"[^>]*height="([\d.]+)"/g, function (_, v, h) {
  bars.push({ v: Number(v), h: Number(h) });
});
assert.strictEqual(bars.length, 4, 'why-3 bar chart must have 4 bars');
var ratio0 = bars[0].h / bars[0].v;
bars.forEach(function (b) {
  assert(Math.abs(b.h / b.v - ratio0) < 0.02, 'bar height must be proportional to value: ' + JSON.stringify(b));
});

/* 4. Hook figure must differ from every why-chain figure */
var hookSvg = lesson.steps.hook.figure.svg;
chain.items.forEach(function (item, idx) {
  assert.notStrictEqual(hookSvg, item.svg, 'hook figure must differ from why step ' + idx);
});

/* 5. Question math & connect check */
function correctOpt(q) { return q.options.find(function (o) { return o.correct; }); }
var p2 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6da-p2'; });
assert.strictEqual(correctOpt(p2).text.vi, '10 bông');
var p3 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6da-p3'; });
assert.strictEqual(60 + 90 + 45 + 75, 270);
assert.strictEqual(correctOpt(p3).text.vi, '270 phút');
var p4 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6da-p4'; });
assert.strictEqual(14 + 10 + 2, 26);
assert.strictEqual(correctOpt(p4).text.vi, '26 bạn');
var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm6da-p6'; });
assert.strictEqual(p6.kind, 'connect');
assert(p6.figure && p6.figure.svg, 'connect question m6da-p6 must have figure.svg');
var a1 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm6da-a1'; });
assert.strictEqual(60 - 25, 35);
assert(correctOpt(a1).text.vi.indexOf('35 quyển') >= 0);
var a2 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm6da-a2'; });
assert.strictEqual(Math.abs(14 - 8), 6);
assert(correctOpt(a2).text.vi.indexOf('6B') >= 0);

console.log('m6-data.test.js PASS');

'use strict';
var assert = require('assert');
var { load } = require('./helpers');

var ID = 'm9-trig-ratios';
var { KL } = load({ lessons: [ID] });
var lesson = KL.lessons[ID];
var widget = KL.widgets['m9-trig-ratios/scale-triangle'];
var M = widget.model;

/* 1. Pure model: ratios(angleDeg) */
var r30 = M.ratios(30);
assert.strictEqual(r30.sin, 0.5);
assert(Math.abs(r30.cos - Math.sqrt(3) / 2) < 0.0002);
assert(Math.abs(r30.tan - Math.sqrt(3) / 3) < 0.0002);
assert(Math.abs(r30.cot - Math.sqrt(3)) < 0.0002);

var r45 = M.ratios(45);
assert.strictEqual(r45.tan, 1);
assert.strictEqual(r45.cot, 1);
assert(Math.abs(r45.sin - Math.SQRT1_2) < 0.0002);

var r60 = M.ratios(60);
assert.strictEqual(r60.cos, 0.5);
assert(Math.abs(r60.sin - r30.cos) < 1e-6, 'complementary angles sin 60 = cos 30');

/* 2. Exact-scale coordinate verification on SVG triangles */
function verifyExactTri(svg, expectedRatioOppAdj, label) {
  var m = svg.match(/data-ax="([\d.]+)" data-ay="([\d.]+)" data-bx="([\d.]+)" data-by="([\d.]+)" data-cx="([\d.]+)" data-cy="([\d.]+)"/);
  assert(m, label + ' must expose exact triangle coordinates');
  var ax = Number(m[1]), ay = Number(m[2]);
  var bx = Number(m[3]), by = Number(m[4]);
  var cx = Number(m[5]), cy = Number(m[6]);
  var abx = bx - ax, aby = by - ay;
  var acx = cx - ax, acy = cy - ay;
  assert(Math.abs(abx * acx + aby * acy) < 1e-3, label + ' must be right-angled at A');
  var adj = Math.hypot(abx, aby);
  var opp = Math.hypot(acx, acy);
  assert(Math.abs(opp / adj - expectedRatioOppAdj) < 0.01, label + ' tan ratio mismatch: ' + (opp / adj));
}

var chain = lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; });
verifyExactTri(chain.items[0].svg, 3 / 4, 'why-1 3-4-5 triangle');
verifyExactTri(chain.items[1].svg, 1 / Math.sqrt(3), 'why-2 30-60-90 triangle');
verifyExactTri(lesson.steps.apply.figure.svg, 0.5 / 5, 'apply ramp triangle');

/* 3. Hook figure differs from all why-chain figures */
var hookSvg = lesson.steps.hook.figure.svg;
chain.items.forEach(function (item, idx) {
  assert.notStrictEqual(hookSvg, item.svg, 'hook figure must differ from why step ' + idx);
});

/* 4. Verify math answers & connect figure */
function correctOpt(q) { return q.options.find(function (o) { return o.correct; }); }
var p2 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9tr-p2'; });
assert.strictEqual(Math.hypot(5, 12), 13);
assert.strictEqual(correctOpt(p2).text.vi, '5/13');
var p3 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9tr-p3'; });
assert.strictEqual(correctOpt(p3).text.vi, '2');
var p6 = lesson.steps.practice.questions.find(function (q) { return q.id === 'm9tr-p6'; });
assert.strictEqual(p6.kind, 'connect');
assert(p6.figure && p6.figure.svg, 'connect question m9tr-p6 must have figure.svg');
var a2 = lesson.steps.apply.questions.find(function (q) { return q.id === 'm9tr-a2'; });
assert.strictEqual(correctOpt(a2).text.vi, '60°');

console.log('m9-trig-ratios.test.js PASS');

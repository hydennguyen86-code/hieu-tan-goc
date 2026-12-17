'use strict';

var assert = require('assert');
var { load } = require('./helpers');
var { KL } = load({ lessons: ['m9-parabola'] });

var widget = KL.widgets['m9-parabola/drag-a'];
assert.ok(widget && widget.model, 'widget m9-parabola/drag-a must expose model');

var model = widget.model;

// Exact value checks for y(a, x) = a * x^2
assert.strictEqual(model.y(1, 0), 0);
assert.strictEqual(model.y(1, 2), 4);
assert.strictEqual(model.y(1, -2), 4);
assert.strictEqual(model.y(-2, 3), -18);
assert.strictEqual(model.y(-2, -3), -18);
assert.strictEqual(model.y(0.5, -4), 8);
assert.strictEqual(model.y(4.9, 3), 44.1);

// Symmetry property: y(a, -x) === y(a, x)
[-2, -0.5, 0.5, 2].forEach(function (a) {
  [1, 2, 3].forEach(function (x) {
    assert.strictEqual(model.y(a, -x), model.y(a, x));
  });
});

// Table values check
var tbl = model.tableValues(2, [-2, -1, 0, 1, 2]);
assert.deepEqual(tbl, [
  { x: -2, y: 8 },
  { x: -1, y: 2 },
  { x: 0, y: 0 },
  { x: 1, y: 2 },
  { x: 2, y: 8 }
]);

// Verify parabola SVG coordinates in lesson.js are plotted accurately
var lesson = KL.lessons['m9-parabola'];
assert.ok(lesson, 'lesson m9-parabola must be registered');
var chainSvg = lesson.steps.why.blocks[0].items[1].svg;
assert.ok(chainSvg.indexOf('<polyline') !== -1, 'parabola figure must plot curve polyline');
assert.ok(chainSvg.indexOf('180.0,184.0') !== -1 || chainSvg.indexOf('cx="180" cy="184"') !== -1, 'vertex O(0;0) must be plotted');
assert.ok(chainSvg.indexOf('cx="84" cy="56"') !== -1 && chainSvg.indexOf('cx="276" cy="56"') !== -1, 'symmetric points (-2;4) and (2;4) must be plotted');

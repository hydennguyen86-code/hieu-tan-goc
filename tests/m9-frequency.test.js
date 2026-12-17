'use strict';

var assert = require('assert');
var { load } = require('./helpers');
var { KL } = load({ lessons: ['m9-frequency'] });

var widget = KL.widgets['m9-frequency/group-data'];
assert.ok(widget && widget.model, 'widget m9-frequency/group-data must expose model');

var model = widget.model;
var data = model.SAMPLE_DATA;
assert.strictEqual(data.length, 20);

// Width = 5: [10;15), [15;20), [20;25), [25;30)
var b5 = model.groupCounts(data, 10, 5);
assert.strictEqual(b5.length, 4);
assert.deepEqual(b5.map(function (b) { return b.count; }), [4, 6, 6, 4]);
assert.deepEqual(b5.map(function (b) { return b.relFreq; }), [20, 30, 30, 20]);
var sum5 = b5.reduce(function (acc, b) { return acc + b.relFreq; }, 0);
assert.strictEqual(sum5, 100);

// Width = 4: 5 bins summing to 20 and 100%
var b4 = model.groupCounts(data, 10, 4);
assert.strictEqual(b4.length, 5);
assert.deepEqual(b4.map(function (b) { return b.count; }), [3, 5, 5, 4, 3]);
assert.strictEqual(b4.reduce(function (acc, b) { return acc + b.relFreq; }, 0), 100);

// Boundary rule check: value 15 belongs strictly to [15; 20), not [10; 15)
var boundary = model.groupCounts([10, 15, 15, 19], 10, 5);
assert.deepEqual(boundary.map(function (b) { return b.count; }), [1, 3]);
assert.deepEqual(boundary.map(function (b) { return b.relFreq; }), [25, 75]);

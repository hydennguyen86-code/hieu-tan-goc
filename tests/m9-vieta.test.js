'use strict';

var assert = require('assert');
var { load } = require('./helpers');
var { KL } = load({ lessons: ['m9-vieta'] });

var widget = KL.widgets['m9-vieta/two-numbers'];
assert.ok(widget && widget.model, 'widget m9-vieta/two-numbers must expose model');

var model = widget.model;

// Distinct roots: S = 7, P = 12 => 3 and 4
var r1 = model.twoNumbers(7, 12);
assert.strictEqual(r1.exists, true);
assert.strictEqual(r1.disc, 1);
assert.deepEqual(r1.roots, [3, 4]);

// Double root: S = 6, P = 9 => 3 and 3
var r2 = model.twoNumbers(6, 9);
assert.strictEqual(r2.exists, true);
assert.strictEqual(r2.disc, 0);
assert.deepEqual(r2.roots, [3, 3]);

// No real roots: S = 4, P = 5 => S^2 - 4P = -4 < 0
var r3 = model.twoNumbers(4, 5);
assert.strictEqual(r3.exists, false);
assert.strictEqual(r3.disc, -4);
assert.deepEqual(r3.roots, []);

// Negative sum: S = -5, P = 6 => -3 and -2
var r4 = model.twoNumbers(-5, 6);
assert.strictEqual(r4.exists, true);
assert.deepEqual(r4.roots, [-3, -2]);

// Garden example: S = 13, P = 40 => 5 and 8
var r5 = model.twoNumbers(13, 40);
assert.strictEqual(r5.exists, true);
assert.deepEqual(r5.roots, [5, 8]);

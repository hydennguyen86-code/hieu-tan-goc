'use strict';

var assert = require('assert');
var { load } = require('./helpers');
var { KL } = load({ lessons: ['m9-quadratic-problems'] });

var widget = KL.widgets['m9-quadratic-problems/garden'];
assert.ok(widget && widget.model, 'widget m9-quadratic-problems/garden must expose model');

var model = widget.model;

// Area checks for width x and length x + 4
assert.strictEqual(model.area(6), 60);
assert.strictEqual(model.area(4), 32);
assert.strictEqual(model.area(5), 45);
assert.strictEqual(model.area(0), 0);
assert.strictEqual(model.area(-3), 0);

// Custom diff check: x(x + 5) = 36 => x = 4
assert.strictEqual(model.area(4, 5), 36);

// Solver check: x(x + 4) = 60 => valid = 6, rejected = -10, length = 10
var sol = model.solveGarden(60, 4);
assert.strictEqual(sol.valid, 6);
assert.strictEqual(sol.rejected, -10);
assert.strictEqual(sol.length, 10);

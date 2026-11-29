'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, run } = load();
run('lessons/p7-magnet/widgets.js');
const model = KL.widgets['p7-magnet/lab'].model;

test('magnet force arrows are equal and opposite and distinguish attraction from repulsion', () => {
  const attracted = model.forcePair(false, 126);
  const repelled = model.forcePair(true, 126);
  assert.ok(attracted.left > 0);
  assert.ok(repelled.left < 0);
  assert.equal(attracted.right, -attracted.left);
  assert.equal(repelled.right, -repelled.left);
});

test('bringing either pair of facing poles closer increases the displayed force', () => {
  for (const same of [true, false]) {
    assert.ok(Math.abs(model.forcePair(same, 60).left) > Math.abs(model.forcePair(same, 126).left));
  }
});

test('bar field changes direction between an axial point and a point above the centre', () => {
  const east = model.fieldAt(505, 160, false);
  const above = model.fieldAt(320, 68, false);
  assert.ok(east.x > 0);
  assert.ok(above.x < 0);
  assert.ok(Math.abs(east.y) < 1e-12 && Math.abs(above.y) < 1e-12);
});

test('reversing the magnet reverses both components of its field', () => {
  for (const [x, y] of [[135, 160], [320, 68], [430, 245]]) {
    const before = model.fieldAt(x, y, false);
    const after = model.fieldAt(x, y, true);
    assert.ok(Math.abs(before.x + after.x) < 1e-12);
    assert.ok(Math.abs(before.y + after.y) < 1e-12);
  }
});

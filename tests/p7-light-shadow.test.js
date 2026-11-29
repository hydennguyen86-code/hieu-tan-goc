'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'p7-light-shadow';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/shadow-lab'].model;

test('point source gives a sharp shadow edge in geometrical optics', () => {
  for (const screen of [420, 555]) {
    const edges = model.shadow(0, screen);
    assert.ok(edges.outer > 0);
    assert.equal(edges.outer, edges.inner);
  }
});

test('wider source produces an inner umbra and an outer partial shadow on each side', () => {
  const broad = model.shadow(40, 555);
  const sharp = model.shadow(0, 555);
  assert.ok(broad.inner > 0 && broad.inner < sharp.inner);
  assert.ok(broad.outer > sharp.outer);
  assert.equal(model.project(-40, 32, 555), broad.outer);
  assert.equal(model.project(40, 32, 555), broad.inner);
});

test('partial-shadow band widens as the screen moves away from the blocker', () => {
  const near = model.shadow(40, 420);
  const far = model.shadow(40, 555);
  assert.ok(far.outer - far.inner > near.outer - near.inner);
  assert.ok(far.inner < near.inner, 'the umbra shrinks for a source wider than the blocker');
});

test('a sufficiently wide source can leave no umbra at a distant screen', () => {
  const modelResult = model.shadow(90, 555);
  assert.equal(modelResult.inner, 0);
  assert.ok(modelResult.outer > 0);
});

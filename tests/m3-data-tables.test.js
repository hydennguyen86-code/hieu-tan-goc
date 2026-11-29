'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m3-data-tables'] });
const model = KL.widgets['m3-data-tables/fruit-table'].model;

test('reads the intersection of one fruit row and one time column', () => {
  assert.equal(model.read('apple', 0), 4);
  assert.equal(model.read('apple', 1), 2);
  assert.equal(model.read('banana', 0), 2);
  assert.equal(model.read('banana', 1), 5);
});

test('adds each fruit once within the selected time column', () => {
  assert.equal(model.total(0), 9);
  assert.equal(model.total(1), 10);
});

test('preserves equal numbers in different cells and independent totals', () => {
  assert.equal(model.read('apple', 1), model.read('banana', 0));
  assert.equal(model.read('orange', 0), model.read('orange', 1));
  assert.notEqual(model.total(0), model.total(1));
});

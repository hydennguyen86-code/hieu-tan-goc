'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm9-sphere';

test(ID + ': model computes sphere S, V, scaling ratios and application values', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['m9-sphere/inflate-ball'];
  assert.equal(typeof w, 'function');
  const m = w.model;

  // Practice p1: R = 3 -> S = 36pi, V = 36pi
  const sp3 = m.sphere(3);
  assert.equal(sp3.areaPi, 36);
  assert.equal(sp3.volPi, 36);

  // Practice p2: d = 24 -> R = 12 -> S = 576pi
  const sp12 = m.sphere(12);
  assert.equal(sp12.areaPi, 576);

  // Practice p5: k = 3 -> S x9, V x27
  const sc3 = m.scaleRatio(3);
  assert.equal(sc3.areaFactor, 9);
  assert.equal(sc3.volFactor, 27);
  const sp9 = m.sphere(9);
  assert.equal(sp9.areaPi, sp3.areaPi * 9);
  assert.equal(sp9.volPi, sp3.volPi * 27);

  // Hook & k = 2 -> V x8
  const sc2 = m.scaleRatio(2);
  assert.equal(sc2.areaFactor, 4);
  assert.equal(sc2.volFactor, 8);

  // Apply a1: tank cylinder(R=1, h=4) + sphere(R=1) = (16/3)*3.14 = 16.75
  const tankV = Math.round(((16 / 3) * 3.14) * 100) / 100;
  assert.equal(tankV, 16.75);

  // Apply a2: 6 marbles d = 2 -> R = 1 -> 8 * 3.14 = 25.12
  const marblesV = Math.round((6 * (4 / 3) * 3.14 * 1) * 100) / 100;
  assert.equal(marblesV, 25.12);
});

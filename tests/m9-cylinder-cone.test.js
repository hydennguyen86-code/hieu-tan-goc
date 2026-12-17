'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm9-cylinder-cone';

test(ID + ': model computes cylinder & cone formulas and V_cone = V_cyl / 3', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['m9-cylinder-cone/spin-shape'];
  assert.equal(typeof w, 'function');
  const m = w.model;

  // r = 3, h = 4 -> l = 5
  const cyl34 = m.cylinder(3, 4);
  const cone34 = m.cone(3, 4);
  assert.equal(cone34.l, 5);
  assert.equal(cyl34.sLatPi, 24);
  assert.equal(cyl34.volPi, 36);
  assert.equal(cone34.sLatPi, 15);
  assert.equal(cone34.volPi, 12);
  assert.ok(Math.abs(cyl34.vol / cone34.vol - 3) < 0.01);

  // Practice p1: cylinder r = 4, h = 7 -> S_lat = 56pi, V = 112pi
  const cyl47 = m.cylinder(4, 7);
  assert.equal(cyl47.sLatPi, 56);
  assert.equal(cyl47.volPi, 112);

  // Practice p2: cone r = 6, l = 10 -> h = 8 -> S_lat = 60pi, V = 96pi
  const h68 = Math.sqrt(10 * 10 - 6 * 6);
  assert.equal(h68, 8);
  const cone68 = m.cone(6, h68);
  assert.equal(cone68.l, 10);
  assert.equal(cone68.sLatPi, 60);
  assert.equal(cone68.volPi, 96);

  // Practice p4: cone r = 5, h = 12 -> l = 13 -> S_lat = 65pi
  const cone512 = m.cone(5, 12);
  assert.equal(cone512.l, 13);
  assert.equal(cone512.sLatPi, 65);

  // Practice p5: doubling r quadruples cylinder volume
  const cylDoubled = m.cylinder(6, 4);
  assert.equal(cylDoubled.volPi, cyl34.volPi * 4);

  // Apply a1: tank r = 0.5 m, h = 2 m -> 0.5*pi m^3 ~ 1570 L (with pi = 3.14)
  const tankLiters = Math.round(0.5 * 0.5 * 2 * 3.14 * 1000);
  assert.equal(tankLiters, 1570);

  // Apply a2: party hat r = 15, l = 25 -> 375 * 3.14 = 1177.5
  assert.equal(15 * 25 * 3.14, 1177.5);
});

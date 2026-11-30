'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, run } = load();
run('lessons/p7-magnet/widgets.js');
const model = KL.widgets['p7-magnet/lab'].model;
const earth = KL.widgets['p7-magnet/earth'].model;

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
    assert.ok(Math.abs(model.forcePair(same, 126).left) > Math.abs(model.forcePair(same, 170).left));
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

test('compass N end: away from the bar beyond N, towards S above the middle (Earth ignored)', () => {
  assert.ok(Math.abs(model.needleAngle(505, 160, false, false)) < 1e-6);            // pointing right
  assert.ok(Math.abs(Math.abs(model.needleAngle(320, 68, false, false)) - 180) < 1e-6); // pointing left
  assert.ok(Math.abs(model.needleAngle(505, 160, true, false) - 180) < 1e-6 || Math.abs(model.needleAngle(505, 160, true, false) + 180) < 1e-6);
});

test('far from the bar the needle goes back to north (up the page) once Earth\'s field is on', () => {
  const near = model.needleAngle(430, 160, false, true);
  const far = model.needleAngle(600, 30, false, true);
  assert.ok(Math.abs(far + 90) < 20, 'far needle within 20 degrees of north: ' + far);
  assert.ok(Math.abs(near + 90) > 60, 'near the pole the bar wins: ' + near);
  assert.ok(model.barStrength(600, 30) < model.barStrength(430, 160));
});

test('field lines leave the N pole and finish at the S pole or leave the picture; none start inside the bar', () => {
  const lines = model.fieldLines(false);
  assert.ok(lines.length >= 8);
  let closed = 0;
  for (const pts of lines) {
    const first = pts[0], last = pts[pts.length - 1];
    assert.ok(Math.hypot(first.x - 390, first.y - 160) < 8 || first.x <= 4 || first.y <= 4 || first.x >= 636 || first.y >= 316);
    if (Math.hypot(last.x - 250, last.y - 160) < 8) closed++;
    pts.forEach((p) => assert.ok(!(p.x > 258 && p.x < 382 && p.y > 140 && p.y < 180), 'line enters the bar'));
  }
  assert.ok(closed >= 4, 'at least four lines close on the S pole');
});

test('flipping the magnet makes the lines leave the other end', () => {
  const lines = model.fieldLines(true);
  const ends = lines.filter((p) => Math.hypot(p[0].x - 250, p[0].y - 160) < 8);
  assert.ok(ends.length >= 5);
});

test('lines are denser near a pole: the field index falls with distance', () => {
  assert.ok(model.barStrength(420, 160) > model.barStrength(505, 160));
  assert.ok(model.barStrength(505, 160) > model.barStrength(600, 160));
});

test('iron filings: random, rough, then aligned with the field', () => {
  const field = Math.atan2(model.fieldAt(430, 100, false).y, model.fieldAt(430, 100, false).x) * 180 / Math.PI;
  assert.equal(model.filingAngle(430, 100, false, 2, 5), field);
  assert.ok(Math.abs(model.filingAngle(430, 100, false, 1, 5) - field) <= 35 + 1e-9);
  assert.notEqual(model.filingAngle(430, 100, false, 0, 5), model.filingAngle(430, 100, false, 0, 6));
});

test('heading words cover the compass directions', () => {
  assert.equal(model.headingWord(0).vi, 'sang phải');
  assert.equal(model.headingWord(180).vi, 'sang trái');
  assert.equal(model.headingWord(-90).vi, 'lên trên');
  assert.equal(model.headingWord(90).vi, 'xuống dưới');
});

test('materials: steel and iron things are attracted, aluminium, copper, plastic and wood are not', () => {
  const mat = KL.widgets['p7-magnet/materials'].model.objects;
  const by = Object.fromEntries(mat.map((o) => [o.id, o.magnetic]));
  assert.equal(by.clip, true); assert.equal(by.nail, true); assert.equal(by['can-food'], true);
  assert.equal(by['can-soda'], false); assert.equal(by.foil, false); assert.equal(by.wire, false); assert.equal(by.ruler, false); assert.equal(by.stick, false);
});

test('Earth as a dipole: N end points north at the equator, into the ground in the north, out of it in the south', () => {
  const eq = earth.dipoleNeedle(0);
  assert.ok(Math.abs(eq.x) < 1e-9 && eq.y > 0.999);
  const outward = (lat) => { const a = lat * Math.PI / 180, d = earth.dipoleNeedle(lat); return d.x * Math.cos(a) + d.y * Math.sin(a); };
  assert.ok(outward(80) < -0.5);                                 // north: needle dives into the ground
  assert.ok(outward(-60) > 0.5);                                 // south: needle rises out of the ground
  assert.ok(Math.abs(outward(0)) < 1e-9);
  assert.equal(earth.dip(0), 0);
  assert.ok(earth.dip(80) > 60);
  assert.ok(earth.dip(-40) < 0);
});

test('lesson validates and keeps the review-set question ids as mcq', () => {
  const r = load({ lessons: ['p7-magnet'] });
  const lesson = r.KL.lessons['p7-magnet'];
  assert.equal(JSON.stringify(r.KL.validate.lesson(lesson)), '[]');
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  for (const id of ['p-two-s', 'p-distance', 'p-compass-end']) {
    const q = all.find((x) => x.id === id);
    assert.ok(q, id + ' exists');
    assert.equal(q.type, 'mcq');
  }
  const ids = lesson.steps.explore.tasks.map((t) => t.id).sort();
  assert.equal(JSON.stringify(ids), JSON.stringify(['distance', 'far', 'filings', 'poles', 'probe']));
});

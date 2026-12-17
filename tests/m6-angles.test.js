/* Lesson tests: m6-angles */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const eqJson = (a, b) => assert.equal(JSON.stringify(a), JSON.stringify(b));

test('m6-angles: model angleKind and rayEnd verify all lesson angles', () => {
  const { KL } = load({ lessons: ['m6-angles'] });
  const m = KL.widgets['m6-angles/protractor-lab'].model;

  assert.equal(m.angleKind(0), 'zero');
  assert.equal(m.angleKind(45), 'acute');
  assert.equal(m.angleKind(63), 'acute');
  assert.equal(m.angleKind(75), 'acute');
  assert.equal(m.angleKind(89), 'acute');
  assert.equal(m.angleKind(90), 'right');
  assert.equal(m.angleKind(92), 'obtuse');
  assert.equal(m.angleKind(100), 'obtuse');
  assert.equal(m.angleKind(105), 'obtuse');
  assert.equal(m.angleKind(120), 'obtuse');
  assert.equal(m.angleKind(135), 'obtuse');
  assert.equal(m.angleKind(180), 'straight');

  // Clock hand angles: 3:00 = 90, 4:00 = 120, 6:00 = 180
  assert.equal(m.angleKind(3 * 30), 'right');
  assert.equal(m.angleKind(4 * 30), 'obtuse');
  assert.equal(m.angleKind(6 * 30), 'straight');

  // Connect p6: 180 - 60 = 120
  assert.equal(180 - 60, 120);
  // Apply a3: 40 + 65 = 105 (obtuse)
  assert.equal(m.angleKind(40 + 65), 'obtuse');

  // Ray endpoint trig check for 90 deg and 180 deg
  const p90 = m.rayEnd(200, 148, 100, 90);
  assert.equal(p90.x, 200);
  assert.equal(p90.y, 48);
  const p180 = m.rayEnd(200, 148, 100, 180);
  assert.equal(p180.x, 100);
  assert.equal(p180.y, 148);

  eqJson(m.tasksDone({ triedRight: true, triedObtuse: true, triedStraight: true }), ['make-right', 'make-obtuse', 'make-straight']);
});

test('m6-angles: hook figure has exact 45-deg rays (2x ratio) and differs from why-chain', () => {
  const { KL } = load({ lessons: ['m6-angles'] });
  const L = KL.lessons['m6-angles'];
  const m = KL.widgets['m6-angles/protractor-lab'].model;
  const hookSvg = L.steps.hook.figure.svg;

  const h1 = m.rayEnd(48, 128, 58, 45);
  const h2 = m.rayEnd(214, 128, 116, 45);
  assert.ok(hookSvg.includes(`x2="${h1.x}" y2="${h1.y}"`), 'Left 45-deg ray must match trig endpoint');
  assert.ok(hookSvg.includes(`x2="${h2.x}" y2="${h2.y}"`), 'Right 45-deg ray must match trig endpoint (2x length)');

  const chainSvgs = L.steps.why.blocks
    .filter((b) => b.type === 'chain')
    .flatMap((b) => b.items.map((it) => it.svg));
  assert.ok(!chainSvgs.includes(hookSvg), 'hook.figure must differ from all why-chain figures');
});

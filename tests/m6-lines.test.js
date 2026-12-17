/* Lesson tests: m6-lines */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const eqJson = (a, b) => assert.equal(JSON.stringify(a), JSON.stringify(b));

test('m6-lines: model isBetween and isMidpoint verify hook and practice facts', () => {
  const { KL } = load({ lessons: ['m6-lines'] });
  const m = KL.widgets['m6-lines/midpoint-lab'].model;

  // Hook: A(140,128), B(260,128), M(200,48) => MA = MB = 100 px (5 cm) but NOT between!
  const A = { x: 140, y: 128 };
  const B = { x: 260, y: 128 };
  const Mhook = { x: 200, y: 48 };
  assert.equal(m.dist(A, B), 120);
  assert.equal(m.dist(A, Mhook), 100);
  assert.equal(m.dist(B, Mhook), 100);
  assert.equal(m.isBetween(A, Mhook, B), false);
  assert.equal(m.isMidpoint(A, B, Mhook), false);

  // True midpoint of AB: (200, 128)
  const Mtrue = { x: 200, y: 128 };
  assert.equal(m.isBetween(A, Mtrue, B), true);
  assert.equal(m.isMidpoint(A, B, Mtrue), true);

  // Practice 1: AB = 10, M mid AB (5), N mid MB (7.5) => NB = 2.5
  assert.equal(m.dist({ x: 7.5, y: 0 }, { x: 10, y: 0 }), 2.5);
  assert.equal(m.isMidpoint({ x: 5, y: 0 }, { x: 10, y: 0 }, { x: 7.5, y: 0 }), true);

  // Practice 4: AC = 12, B moves from 4 to 6 => midpoint
  assert.equal(m.isMidpoint({ x: 0, y: 0 }, { x: 12, y: 0 }, { x: 6, y: 0 }), true);

  // Practice 5: broken ruler 11.5 - 3 = 8.5
  assert.equal(m.dist({ x: 3, y: 0 }, { x: 11.5, y: 0 }), 8.5);

  // Connect p6: -4 and +4 have midpoint 0
  assert.equal(m.isMidpoint({ x: -4, y: 0 }, { x: 4, y: 0 }, { x: 0, y: 0 }), true);

  // Apply a2 & a3: 3.6 / 2 = 1.8; 1200 / 2 = 600
  assert.equal(3.6 / 2, 1.8);
  assert.equal(1200 / 2, 600);

  eqJson(m.tasksDone({ triedOnSeg: true, triedMid: true, triedOff: true }), ['on-segment', 'find-midpoint', 'off-line']);
});

test('m6-lines: hook figure coordinates match exact scale and differ from why-chain', () => {
  const { KL } = load({ lessons: ['m6-lines'] });
  const L = KL.lessons['m6-lines'];
  const hookSvg = L.steps.hook.figure.svg;

  assert.ok(hookSvg.includes('cx="200" cy="48"'), 'M must sit at (200, 48) for exact 5 cm legs');
  assert.ok(hookSvg.includes('cx="140" cy="128"'), 'A must sit at (140, 128)');
  assert.ok(hookSvg.includes('cx="260" cy="128"'), 'B must sit at (260, 128)');

  const chainSvgs = L.steps.why.blocks
    .filter((b) => b.type === 'chain')
    .flatMap((b) => b.items.map((it) => it.svg));
  assert.ok(!chainSvgs.includes(hookSvg), 'hook.figure must differ from all why-chain figures');
});

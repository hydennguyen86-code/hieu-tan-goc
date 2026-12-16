'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm8-pyramids';
const WIDGET = 'm8-pyramids/pyramid-builder';

test('m8-pyramids: pure model faces, baseArea, slant, lateralArea, volume, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  /* Topology */
  const fTri = M.faces('tri');
  assert.equal(fTri.baseSides, 3);
  assert.equal(fTri.totalFaces, 4);
  assert.equal(fTri.vertices, 4);
  assert.equal(fTri.edges, 6);

  const fSq = M.faces('sq');
  assert.equal(fSq.baseSides, 4);
  assert.equal(fSq.totalFaces, 5);
  assert.equal(fSq.vertices, 5);
  assert.equal(fSq.edges, 8);

  /* Square pyramid a = 6, h = 4 => d = 5, S_base = 36, S_lat = 60, V = 48 */
  assert.equal(M.baseArea('sq', 6), 36);
  assert.equal(M.slant('sq', 6, 4), 5);
  assert.equal(M.lateralArea('sq', 6, 5), 60);
  assert.equal(M.volume('sq', 6, 4), 48);

  /* Camping tent a = 3, d = 2.5 => S_lat = 15 */
  assert.equal(M.lateralArea('sq', 3, 2.5), 15);

  /* Triangular pyramid sanity: d > h */
  const dTri = M.slant('tri', 6, 4);
  assert.ok(dTri > 4);
  assert.ok(Math.abs(M.baseArea('tri', 6) - 9 * Math.sqrt(3)) < 1e-3);

  /* Tasks */
  const done = M.tasksDone({ switchedKind: true, changedEdge: true, changedHeight: true, toggledNet: true });
  assert.equal(Object.keys(done).length, 4);
});

test('m8-pyramids: arithmetic verification of lesson answers, links, and connect SVG', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const linkIds = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(linkIds.includes('m7-prisms'));
  assert.ok(linkIds.includes('m8-pythagoras'));

  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 1);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'));
  });

  /* Verify p1: sqrt(4^2 + 3^2) = 5 */
  const p1 = L.steps.practice.questions.find((q) => q.id === 'm8py-p1');
  assert.equal(p1.options.find((o) => o.correct).text.vi, `${Math.hypot(4, 3)} cm`);

  /* Verify p3: (1/3) * 36 * 4 = 48 */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm8py-p3');
  assert.equal(p3.options.find((o) => o.correct).text.vi, `${(1 / 3) * 36 * 4} cm³`);

  /* Verify a1: 6 * 2.5 = 15 */
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm8py-a1');
  assert.equal(a1.options.find((o) => o.correct).text.vi, `${6 * 2.5} m²`);

  /* Verify a2: (1/3) * 30 * 6 = 60 */
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm8py-a2');
  assert.equal(a2.options.find((o) => o.correct).text.vi, `${(1 / 3) * 30 * 6} cm³`);
});

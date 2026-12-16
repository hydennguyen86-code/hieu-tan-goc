'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm8-similar-right';
const WIDGET = 'm8-similar-right/shadow-homothety';

test('m8-similar-right: pure model shadow height, right similarity cases, homothety, rectSimilar', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  /* Shadow & mirror indirect heights */
  assert.equal(M.heightFromShadow(1.5, 1.0, 6.0), 9);
  assert.equal(M.heightFromShadow(1.5, 1.6, 8.0), 7.5);

  /* 3 right-triangle similarity cases */
  assert.equal(M.isSimilarRight({ acute: 35 }, { acute: 35 }), 'acute');
  assert.equal(M.isSimilarRight({ acute: 35 }, { acute: 55 }), 'acute');
  assert.equal(M.isSimilarRight({ acute: 35 }, { acute: 40 }), null);

  assert.equal(M.isSimilarRight({ leg1: 3, leg2: 4 }, { leg1: 6, leg2: 8 }), 'legs');
  assert.equal(M.isSimilarRight({ leg1: 3, leg2: 4 }, { leg1: 6, leg2: 9 }), null);

  assert.equal(M.isSimilarRight({ hyp: 5, leg: 3 }, { hyp: 10, leg: 6 }), 'hyp-leg');
  assert.equal(M.isSimilarRight({ hyp: 5, leg: 3 }, { hyp: 10, leg: 7 }), null);

  /* Homothety */
  const pts = M.homothety([[10, 20], [30, 20]], [0, 0], 1.5);
  assert.equal(pts[0][0], 15);
  assert.equal(pts[0][1], 30);
  assert.equal(pts[1][0], 45);
  assert.equal(pts[1][1], 30);

  /* Rectangles */
  assert.equal(M.rectSimilar(10, 15, 24, 36), true);
  assert.equal(M.rectSimilar(2, 3, 4, 5), false);

  /* Tasks */
  const done = M.tasksDone({ changedShadow: true, switchedHomo: true, triedShrink: true, triedEnlarge: true });
  assert.equal(Object.keys(done).length, 4);
});

test('m8-similar-right: arithmetic verification of lesson answers, links, and connect SVG', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const linkIds = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(linkIds.includes('m8-similar'));
  assert.ok(linkIds.includes('m8-pythagoras'));

  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 1);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'));
  });

  /* Verify p3: 6 * (5/2) = 15 */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm8sr-p3');
  assert.equal(p3.options.find((o) => o.correct).text.vi, `${6 * 5 / 2} cm`);

  /* Verify a1: 1.5 * (8 / 1.6) = 7.5 */
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm8sr-a1');
  assert.equal(a1.options.find((o) => o.correct).text.en, `${(1.5 * (8 / 1.6)).toFixed(1)} m`);

  /* Verify a2: 15 * (24 / 10) = 36 */
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm8sr-a2');
  assert.equal(a2.options.find((o) => o.correct).text.vi, `${15 * (24 / 10)} cm`);
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m8-pythagoras'] });
const m = KL.widgets['m8-pythagoras/triangle-lab'].model;

test('right-triangle sides and the converse distinguish all three example families', () => {
  assert.equal(m.hypotenuse(36, 48), 60);
  assert.equal(m.hypotenuse(1.5, 2), 2.5);
  assert.equal(m.isRight(5, 3, 4), true);
  assert.equal(m.isRight(4, 5, 6), false);
  assert.equal(m.isRight(0, 4, 4), false);
});

test('the diagram fits a 3-4-5 triangle and its three square areas', () => {
  const s = KL.lessons['m8-pythagoras'].steps;
  const square = s.why.blocks[0].items[1].svg;
  assert.match(square, /width="36" height="36"/);
  assert.match(square, /width="48" height="48"/);
  assert.match(square, /l48 36 l36 -48/);
  for (const area of [3 ** 2, 4 ** 2, 5 ** 2]) assert.ok(square.includes('>' + area + '</text>'));
  const answers = ['The side opposite the right angle', 'Add the two squared lengths', 'The hypotenuse also doubles',
    'Square of the longest side and sum of the other two squares', Math.hypot(48, 20) + ' cm',
    Math.hypot(1.5, 2) + ' m', Math.hypot(36, 48) + ' cm', 'Yes, the right angle is opposite the 130 cm strip'];
  [...s.practice.questions, ...s.apply.questions].forEach((q, i) => {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, answers[i], q.id);
  });
});

/* ================= nguồn mở đợt 3 (nhóm N) ================= */
const L8 = KL.lessons['m8-pythagoras'];
const bigFonts = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: m8-py-whatif-screen-20 — 48 x 20 cm screen: diagonal 52 cm; rectangle at 4 px/cm, diagonal left as "? cm"', () => {
  assert.ok(L8.version >= 6);
  const pq = L8.steps.practice.questions;
  const q = pq.find((x) => x.id === 'm8-py-whatif-screen-20');
  assert.ok(q && q.kind === 'what-if');
  assert.equal(pq.indexOf(q), pq.findIndex((x) => x.id === 'converse') + 1);
  assert.equal(m.hypotenuse(36, 48), 60, 'the screen question it changes');
  assert.equal(m.hypotenuse(20, 48), 52);
  assert.equal(48 * 48 + 20 * 20, 2704);
  // both wrong options are impossible for a hypotenuse: 68 = 48 + 20 (not shorter than the two legs), 44 < 48
  assert.equal(48 + 20, 68); assert.ok(44 < 48);
  const svg = q.figure.svg;
  const r = svg.match(/class="screen" data-w="48" data-h="20" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/).slice(1).map(Number);
  assert.equal(r[2] / 48, 4); assert.equal(r[3] / 20, 4, 'same scale both ways');
  const d = svg.match(/class="diag" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/).slice(1).map(Number);
  assert.deepEqual(d, [r[0], r[1] + r[3], r[0] + r[2], r[1]], 'corner to corner');
  assert.match(svg, />\? cm</);
  assert.doesNotMatch(svg, />52/, 'the answer is not written');
  bigFonts(svg);
});

test('nguồn mở đợt 3: m8-py-apply-carpenter-frame — 50² + 120² = 130²; the frame is drawn to scale (1.6 px/cm) with no right-angle mark', () => {
  const aq = L8.steps.apply.questions;
  const q = aq.find((x) => x.id === 'm8-py-apply-carpenter-frame');
  assert.ok(q && q.kind === 'real-world');
  assert.equal(aq.indexOf(q), aq.findIndex((x) => x.id === 'screen') + 1);
  assert.ok(aq.length <= 5);
  assert.equal(m.isRight(130, 50, 120), true);
  assert.equal(50 * 50 + 120 * 120, 130 * 130);
  const svg = q.figure.svg;
  const seg = (c) => svg.match(new RegExp('class="' + c + '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"')).slice(1).map(Number);
  const len = (s) => Math.hypot(s[2] - s[0], s[3] - s[1]);
  [['s50', 50], ['s120', 120], ['s130', 130]].forEach(([c, cm]) => assert.ok(Math.abs(len(seg(c)) - cm * 1.6) < 0.3, c + ': ' + len(seg(c))));
  const base = seg('s130');
  assert.equal(base[1], base[3], 'the 130 cm strip lies flat, so the legs are not along the edges of the card');
  assert.doesNotMatch(svg, /<path d="M[\d.,]+ h\d+ v\d+"|<rect[^>]*width="1[0-4]"/, 'no right-angle square');
  ['50 cm', '120 cm', '130 cm', '?'].forEach((t) => assert.ok(svg.includes('>' + t + '<'), t));
  bigFonts(svg);
});

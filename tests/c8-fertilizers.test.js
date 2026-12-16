'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c8-fertilizers';
const WIDGET = 'c8-fertilizers/npk-reader';

test('c8-fertilizers/npk-reader: nutrientKg, bagBreakdown & tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.nutrientKg(50, 16), 8);
  assert.equal(M.nutrientKg(50, 8), 4);
  assert.equal(M.nutrientKg(50, 20), 10);
  assert.equal(M.nutrientKg(25, 16), 4);

  assert.deepEqual({ ...M.bagBreakdown(50, 16, 16, 8) }, {
    nKg: 8,
    pKg: 8,
    kKg: 4,
    otherKg: 30
  });
  assert.deepEqual({ ...M.bagBreakdown(50, 20, 20, 15) }, {
    nKg: 10,
    pKg: 10,
    kKg: 7.5,
    otherKg: 22.5
  });

  const done = M.tasksDone({ seen: { '16-16-8:50': true, '15-5-20:50': true, '16-16-8:25': true } });
  assert.deepEqual(Array.from(Object.keys(done)).sort(), ['t-16168', 't-25kg', 't-highk']);
});

test('c8-fertilizers lesson: proportional 16:16:8 bars, 4 plant pots, safety callout, connect SVG & links', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  const hookSvg = L.steps.hook.figure.svg;
  const widths = Array.from(hookSvg.matchAll(/class="npk-bar"[^>]*width="(\d+)"/g)).map((x) => Number(x[1]));
  assert.deepEqual(widths, [128, 128, 64]);

  const plantSvg = L.steps.why.blocks[0].items[0].svg;
  assert.equal((plantSvg.match(/class="plant-pot"/g) || []).length, 4);

  const connectQ = L.steps.practice.questions.find((q) => q.kind === 'connect');
  assert.ok(connectQ && connectQ.figure && connectQ.figure.svg.includes('Ca₃(PO₄)₂'));

  assert.equal(L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning'), true);

  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-salts'));
  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-solutions'));
});

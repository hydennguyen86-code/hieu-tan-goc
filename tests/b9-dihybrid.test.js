'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b9-dihybrid';

test('b9-dihybrid: model.punnett computes exact 9:3:3:1 for AaBb x AaBb', () => {
  const KL = load({ lessons: [ID] }).KL;
  const m = KL.widgets['b9-dihybrid/punnett-4x4'].model;

  const res = m.punnett('AaBb', 'AaBb');
  assert.equal(res.total, 16);
  assert.equal(res.uniqueGenotypes, 9);
  assert.deepEqual(
    { YR: res.counts.YR, YW: res.counts.YW, GR: res.counts.GR, GW: res.counts.GW },
    { YR: 9, YW: 3, GR: 3, GW: 1 }
  );
  assert.deepEqual(
    { YR: res.ratio.YR, YW: res.ratio.YW, GR: res.ratio.GR, GW: res.ratio.GW },
    { YR: 9, YW: 3, GR: 3, GW: 1 }
  );
});

test('b9-dihybrid: model.punnett computes 1:1:1:1 for testcross AaBb x aabb and 100% YR for AABB x aabb', () => {
  const KL = load({ lessons: [ID] }).KL;
  const m = KL.widgets['b9-dihybrid/punnett-4x4'].model;

  const tc = m.punnett('AaBb', 'aabb');
  assert.deepEqual(
    { YR: tc.ratio.YR, YW: tc.ratio.YW, GR: tc.ratio.GR, GW: tc.ratio.GW },
    { YR: 1, YW: 1, GR: 1, GW: 1 }
  );

  const f1 = m.punnett('AABB', 'aabb');
  assert.equal(f1.counts.YR, 16);
  assert.equal(f1.counts.YW, 0);
  assert.equal(f1.counts.GR, 0);
  assert.equal(f1.counts.GW, 0);
  assert.equal(f1.uniqueGenotypes, 1);
});

test('b9-dihybrid: numerical answers match Mendel F2 math and model counts', () => {
  const KL = load({ lessons: [ID] }).KL;
  const lesson = KL.lessons[ID];
  const m = KL.widgets['b9-dihybrid/punnett-4x4'].model;

  assert.equal(315 + 108 + 101 + 32, 556);
  const yellowTotal = 315 + 108;
  const c1 = lesson.steps.why.blocks.find(b => b.type === 'check' && b.question.id === 'b9dh-c1').question;
  assert.ok(c1.options.find(o => o.correct).text.vi.includes(String(yellowTotal)));

  const f2 = m.punnett('AaBb', 'AaBb');
  const p4 = lesson.steps.practice.questions.find(q => q.id === 'b9dh-p4');
  assert.ok(p4.options.find(o => o.correct).text.vi.includes(String(f2.counts.GW) + '/16'));

  const expected90 = (f2.counts.YR / f2.total) * 160;
  const a2 = lesson.steps.apply.questions.find(q => q.id === 'b9dh-a2');
  assert.ok(a2.options.find(o => o.correct).text.vi.includes(String(expected90)));

  const nonOpen = lesson.steps.why.blocks.filter(b => b.type === 'check').length
    + lesson.steps.practice.questions.filter(q => q.type !== 'open').length
    + lesson.steps.apply.questions.filter(q => q.type !== 'open').length;
  assert.ok(nonOpen >= 9, 'at least 9 non-open questions');
  assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b9-mendel'));
  assert.ok(lesson.steps.practice.questions.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
});

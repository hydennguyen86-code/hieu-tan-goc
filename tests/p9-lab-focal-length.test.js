'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p9-lab-focal-length';

test('p9-lab-focal-length: model.focal computes symmetry, sharpness, and thin-lens f', () => {
  const KL = load({ lessons: [ID] }).KL;
  const widget = KL.widgets['p9-lab-focal-length/optical-bench'];
  assert.ok(widget && widget.model, 'widget model must exist');

  const sym = widget.model.focal(200, 200);
  assert.equal(sym.symF, 100);
  assert.equal(sym.f, 100);
  assert.equal(sym.isSharp, true);
  assert.equal(sym.isSymmetrical, true);
  assert.equal(sym.magnification, 1);

  const blurry = widget.model.focal(200, 240);
  assert.equal(blurry.isSharp, false);
  assert.equal(blurry.isSymmetrical, false);

  const asym = widget.model.focal(150, 300);
  assert.equal(asym.isSharp, true);
  assert.equal(asym.isSymmetrical, false);
  assert.equal(asym.f, 100);
});

test('p9-lab-focal-length: model.meanFocal averages 3 trials accurately', () => {
  const KL = load({ lessons: [ID] }).KL;
  const m = KL.widgets['p9-lab-focal-length/optical-bench'].model;

  const avg = m.meanFocal([
    { d: 198, d2: 202 },
    { d: 200, d2: 200 },
    { d: 202, d2: 198 }
  ]);
  assert.equal(avg.count, 3);
  assert.equal(avg.meanD, 200);
  assert.equal(avg.meanD2, 200);
  assert.equal(avg.meanF, 100);
});

test('p9-lab-focal-length: lesson structure, connect figure, safety warning, and non-open count >= 9', () => {
  const KL = load({ lessons: [ID] }).KL;
  const lesson = KL.lessons[ID];
  assert.ok(lesson && lesson.steps);

  const warnings = lesson.steps.why.blocks.filter(b => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warnings.length >= 1, 'must include optics lab safety warning');

  const whyChecks = lesson.steps.why.blocks.filter(b => b.type === 'check');
  const prac = lesson.steps.practice.questions;
  const appNonOpen = lesson.steps.apply.questions.filter(q => q.type !== 'open');
  assert.ok(whyChecks.length + prac.length + appNonOpen.length >= 9, 'must have at least 9 non-open questions');

  const conn = prac.find(q => q.kind === 'connect');
  assert.ok(conn && conn.figure && conn.figure.svg.includes('<svg'), 'must have connect question with SVG');
  assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'p9-lenses'));
});

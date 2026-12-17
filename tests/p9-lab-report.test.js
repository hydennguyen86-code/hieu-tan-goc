'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p9-lab-report';

test('p9-lab-report: model.reportOrder returns 8 textbook sections in order', () => {
  const KL = load({ lessons: [ID] }).KL;
  const widget = KL.widgets['p9-lab-report/report-order'];
  assert.ok(widget && widget.model, 'widget model must exist');

  const order = Array.from(widget.model.reportOrder());
  assert.equal(order.length, 8);
  assert.deepEqual(
    order.map(s => s.id),
    ['title', 'abstract', 'intro', 'methods', 'results', 'discuss', 'conclude', 'refs']
  );
  assert.equal(order[0].vi, 'Tiêu đề');
  assert.equal(order[3].vi, 'Phương pháp');
  assert.equal(order[4].vi, 'Kết quả');
  assert.equal(order[7].vi, 'Tài liệu tham khảo');
});

test('p9-lab-report: evaluateOrder and swapOrder work deterministically', () => {
  const KL = load({ lessons: [ID] }).KL;
  const m = KL.widgets['p9-lab-report/report-order'].model;

  const canonical = Array.from(m.reportOrder()).map(s => s.id);
  const full = m.evaluateOrder(canonical);
  assert.equal(full.correctCount, 8);
  assert.equal(full.allCorrect, true);

  const swapped = Array.from(m.swapOrder(canonical, 3, 4));
  assert.equal(swapped[3], 'results');
  assert.equal(swapped[4], 'methods');

  const partial = m.evaluateOrder(swapped);
  assert.equal(partial.correctCount, 6);
  assert.equal(partial.allCorrect, false);

  const initEval = m.evaluateOrder(Array.from(m.DEFAULT_SHUFFLED));
  assert.equal(initEval.allCorrect, false);
});

test('p9-lab-report: lesson structure, warning callout, and question counts', () => {
  const KL = load({ lessons: [ID] }).KL;
  const lesson = KL.lessons[ID];
  assert.ok(lesson && lesson.steps, 'lesson registered');

  const warnings = lesson.steps.why.blocks.filter(b => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warnings.length >= 1, 'must include lab safety warning callout');

  const whyChecks = lesson.steps.why.blocks.filter(b => b.type === 'check');
  const practiceNonOpen = lesson.steps.practice.questions.filter(q => q.type !== 'open');
  const applyNonOpen = lesson.steps.apply.questions.filter(q => q.type !== 'open');
  assert.ok(whyChecks.length + practiceNonOpen.length + applyNonOpen.length >= 9, 'at least 9 non-open questions');
  assert.ok(lesson.steps.apply.questions.some(q => q.kind === 'real-world'), 'must include real-world apply question');

  const p6 = lesson.steps.practice.questions.find(q => q.id === 'p9lr-p6');
  const expectedAfterMethods = Array.from(KL.widgets['p9-lab-report/report-order'].model.reportOrder())
    .slice(4, 6)
    .map(s => s.vi);
  const correctOpt = p6.options.find(o => o.correct);
  assert.ok(correctOpt.text.vi.includes(expectedAfterMethods[0]) && correctOpt.text.vi.includes(expectedAfterMethods[1]));

  const k1 = lesson.steps.practice.questions.find(q => q.id === 'p9lr-k1');
  assert.ok(k1 && k1.kind === 'connect' && k1.figure && k1.figure.svg.includes('<svg'), 'must include connect question p9lr-k1 with SVG figure');
});

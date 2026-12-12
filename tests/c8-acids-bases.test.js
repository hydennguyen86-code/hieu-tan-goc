'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c8-acids-bases'] });
const lesson = KL.lessons['c8-acids-bases'];
const model = KL.widgets['c8-acids-bases/ph-lab'].model;

test('pH classification changes at 7 and preserves decimal pH values', () => {
  for (const ph of [0, 2, 5, 6.999]) assert.equal(model.classify(ph), 'acid');
  assert.equal(model.classify(7), 'neutral');
  for (const ph of [7.001, 8, 10, 14]) assert.equal(model.classify(ph), 'base');
  assert.equal(model.classify(NaN), null);
});

test('litmus is red in noticeably acidic solutions and blue in noticeably basic ones', () => {
  assert.equal(model.litmus(3), 'red');
  assert.equal(model.litmus(7), 'purple');
  assert.equal(model.litmus(6.8), 'purple', 'purple does not by itself prove an exact pH of 7');
  assert.equal(model.litmus(10), 'blue');
});

test('ruler has one equally spaced interval of colour per integer pH from 0 to 14', () => {
  const entries = [...lesson.steps.summary.figure.svg.matchAll(/data-ph="(\d+)" x="(\d+)"/g)];
  assert.deepEqual(entries.map((entry) => Number(entry[1])), Array.from({ length: 15 }, (_, i) => i));
  assert.ok(entries.slice(1).every((entry, i) => Number(entry[2]) - Number(entries[i][2]) === 24));
});

test('bilingual schema, safety and correct choices', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.ok(lesson.steps.why.blocks.some((block) => block.kind === 'warning' && /làm cùng bố mẹ hoặc thầy cô/.test(block.text.vi)));
  assert.equal(lesson.steps.hook.options[lesson.steps.hook.answer].text.en, 'Red');
  const expected = {
    'check-ph': 'Acidic', 'p-ph-order': 'pH 3 is more acidic', 'p-base': 'Towards blue',
    'p-ions': 'OH⁻ ion', 'p-neutralise': 'Salt and water', 'a-garden': 'It is acidic',
    'a-paper': 'pH paper and its colour chart', 'c8-ab-whatif-pure-water': 'Stays purple',
    'c8-ab-apply-unlabeled': 'Cup 1 is soap water, cup 2 is vinegar'
  };
  const check = lesson.steps.why.blocks.find((block) => block.type === 'check').question;
  const questions = [check, ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
  assert.equal(questions.length, Object.keys(expected).length);
  for (const question of questions) {
    const correct = question.options.filter((option) => option.correct);
    assert.equal(correct.length, 1, question.id);
    assert.equal(correct[0].text.en, expected[question.id], question.id);
  }
});

/* Nguồn mở đợt 3 nhóm O (12/12/2026): OpenSciEd MS v2.0 (CC BY-NC 4.0), chỉ lấy ý. */
const viFontsAtLeast18 = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: pure water keeps litmus purple; blue cup is soap water, red cup is vinegar; no tasting choice', () => {
  assert.equal(lesson.version, 8);
  const s = lesson.steps;
  const P = s.practice.questions.map((q) => q.id), A = s.apply.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-neutralise') + 1], 'c8-ab-whatif-pure-water');
  assert.equal(A[A.indexOf('a-paper') + 1], 'c8-ab-apply-unlabeled');
  const w = s.practice.questions.find((q) => q.id === 'c8-ab-whatif-pure-water');
  const a = s.apply.questions.find((q) => q.id === 'c8-ab-apply-unlabeled');
  assert.equal(w.kind, 'what-if'); assert.equal(a.kind, 'real-world');
  // the lab model agrees: pH 7 purple, soap water basic (blue), vinegar acidic (red)
  assert.equal(model.litmus(7), 'purple'); assert.equal(model.classify(7), 'neutral');
  assert.equal(model.litmus(10), 'blue'); assert.equal(model.litmus(3), 'red');
  // safety: tasting is never an option, the explain says never taste, the lab has a teacher
  [w, a].forEach((q) => q.options.forEach((o) => assert.doesNotMatch(o.text.vi, /nếm/)));
  assert.match(a.explain.vi, /không bao giờ nếm/); assert.match(a.prompt.vi, /thầy cô/);
  assert.doesNotMatch(JSON.stringify(w), /nước cất/);
  // pictures: the dry strip is only purple (no result colour) with "?"; cups carry "?" not names, wet ends blue / red
  const sw = w.figure.svg, sa = a.figure.svg;
  assert.doesNotMatch(sw, /#2563eb|#ef4444|#b91c1c"\/>/);
  assert.match(sw, />Quỳ tím: \?</); assert.match(sw, /pH = 7/);
  assert.match(sa, /fill="#2563eb"/); assert.match(sa, /fill="#ef4444"/);
  assert.doesNotMatch(sa, /giấm|xà phòng/);
  assert.equal((sa.match(/>\?</g) || []).length, 2);
  [sw, sa].forEach(viFontsAtLeast18);
});

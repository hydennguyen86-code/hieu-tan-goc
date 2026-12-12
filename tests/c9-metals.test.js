'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c9-metals'] });
const lesson = KL.lessons['c9-metals'];
const model = KL.widgets['c9-metals/metal-lab'].model;
const series = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au'];

test('series displays the textbook order with H as a reference point', () => {
  series.forEach((symbol, i) => assert.equal(model.rank(symbol), i));
  assert.equal(model.rank('Cl'), -1);
  assert.equal(model.compare('Fe', 'Cu'), 1);
  assert.equal(model.compare('Cu', 'Fe'), -1);
  assert.equal(model.compare('Ag', 'Ag'), 0);
  assert.equal(model.compare('Zn', 'N'), null);
  const svgOrder = [...lesson.steps.summary.figure.svg.matchAll(/data-series="([A-Za-z]+)"/g)].map((match) => match[1]);
  assert.deepEqual(svgOrder, series);
});

test('HCl examples and salt substitution predictions use different reference points', () => {
  assert.equal(model.predictsHydrogen('Zn'), true);
  for (const metal of ['H', 'Cu', 'Ag', 'Au']) assert.equal(model.predictsHydrogen(metal), false);
  assert.equal(model.predictsDisplacement('Fe', 'Cu'), true);
  assert.equal(model.predictsDisplacement('Cu', 'Fe'), false);
  assert.equal(model.predictsDisplacement('Cu', 'Ag'), true);
  for (const metal of ['K', 'Na', 'Ca']) assert.equal(model.predictsDisplacement(metal, 'Cu'), false);
});

test('oxygen equation is balanced and hydrogen bubbles appear only on the zinc side', () => {
  const points = lesson.steps.summary.keyPoints;
  assert.match(points[1].svg, /2Cu \+ O₂ → 2CuO/);
  const positions = [...points[2].svg.matchAll(/class="hydrogen-bubble" cx="(\d+)"/g)].map((m) => Number(m[1]));
  assert.ok(positions.length > 0 && positions.every((x) => x < 200));
});

test('bilingual schema, safety and correct choices', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.ok(lesson.steps.why.blocks.some((block) => block.kind === 'warning' && /làm cùng bố mẹ hoặc thầy cô/.test(block.text.vi)));
  assert.equal(lesson.steps.hook.options[lesson.steps.hook.answer].text.en, 'Copper');
  const expected = {
    'check-salt': 'Copper', 'p-series': 'Iron, Fe', 'p-mistake': 'Conductivity and chemical reactivity',
    'p-replace': 'They do not appear', 'p-oxide': 'Copper(II) oxide', 'a-wire': 'Good electrical conductivity',
    'a-copper': 'Copper metal', 'c9-met-whatif-zinc-salt': 'A reddish-brown copper layer coats the zinc'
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

/* Nguồn mở đợt 3 (ý từ OpenSciEd, CC BY-NC 4.0, chỉ lấy ý): hình ba đồ dùng – ba tính chất; câu đổi Fe thành Zn trong CuSO₄. */
const viFontsAtLeast18 = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: three everyday uses (heat, lustre, malleability) and Zn displacing Cu', () => {
  assert.ok(lesson.version >= 7);
  const fig = lesson.steps.why.blocks.find((b) => b.type === 'figure' && /use-spoon/.test(b.svg || ''));
  assert.ok(fig && fig.caption);
  ['Dẫn nhiệt', 'Ánh kim', 'Tính dẻo', 'Nồi nhôm', 'Thìa inox', 'Giấy nhôm'].forEach((t) => assert.ok(fig.svg.includes('>' + t + '<'), t));
  assert.ok(!/Dây đồng|Dẫn điện|giấy bạc/i.test(fig.svg), 'copper wire / conductivity is already in the lesson; foil is aluminium, not silver');
  const q = lesson.steps.practice.questions.find((x) => x.id === 'c9-met-whatif-zinc-salt');
  assert.equal(q.kind, 'what-if');
  assert.equal(model.predictsDisplacement('Zn', 'Cu'), true);
  assert.ok(model.rank('Zn') < model.rank('Fe') && model.rank('Fe') < model.rank('Cu'));
  assert.ok(!/hydrogen-bubble/.test(q.figure.svg), 'no bubbles drawn');
  assert.match(q.figure.svg, /Zn \+ CuSO₄: \?/);
  [fig.svg, q.figure.svg].forEach(viFontsAtLeast18);
});

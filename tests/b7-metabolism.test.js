/* Unit tests for b7-metabolism: structure, bilingual rules, pure model (CARDS, CHAINS, check, checkChain, draw), figures, questions. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b7-metabolism'] });
const W = KL.widgets['b7-metabolism/exchange-lab'];
const M = W.model;
const lesson = KL.lessons['b7-metabolism'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;

const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const textsEn = (s) => [...s.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
const textsVi = (s) => [...s.matchAll(/<text class="vi"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);

const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

test('lesson validates and has expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b7-metabolism');
  assert.equal(typeof W, 'function');
  assert.equal(steps.explore.widget, 'b7-metabolism/exchange-lab');
  assert.ok(blocks.length <= 14);
  assert.equal(chains.length, 1);
  assert.equal(chains[0].items.length, 4);
  assert.equal(checks.length, 1);
  assert.equal(practice.length, 5);
  assert.equal(apply.length, 4, '2 authored + classify + order games + own-words');
  assert.equal(steps.summary.keyPoints.length, 3);
  assert.equal(steps.review.cards.length, 5);
});

test('every {vi, en} pair is valid and follows language rules', () => {
  let pairs = 0;
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') {
      pairs++;
      assert.ok(o.vi.trim().length > 0, where + ' vi empty');
      assert.ok(o.en.trim().length > 0, where + ' en empty');
      assert.ok(!VN.test(o.en), where + ' en has Vietnamese: ' + o.en);
      assert.ok(!/\d\.\d/.test(o.vi), where + ' vi decimal point: ' + o.vi);
      assert.ok(!/\d,\d/.test(o.en), where + ' en decimal comma: ' + o.en);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(pairs >= 50);
});

test('figures have bilingual alt and paired vi/en text', () => {
  assert.ok(figures.length >= 6);
  figures.forEach(({ where, fig }) => {
    assert.ok(fig.alt && fig.alt.vi.trim() && fig.alt.en.trim(), where + ' alt');
    assert.ok(fig.svg.startsWith('<svg') && fig.svg.endsWith('</svg>'), where + ' svg');
    assert.equal(textsVi(fig.svg).length, textsEn(fig.svg).length, where + ' vi/en count');
    assert.ok(!textsEn(fig.svg).some((t) => VN.test(t)), where + ' en in svg');
  });
});

test('model: cardsFor and check for human and plant', () => {
  const humanCards = M.cardsFor('human');
  const plantCards = M.cardsFor('plant');
  assert.equal(humanCards.length, 6);
  assert.equal(plantCards.length, 6);

  const humanOk = {};
  humanCards.forEach((c) => { humanOk[c.id] = c.dir.human; });
  same(M.check('human', humanOk), { ok: true, wrong: [], missing: 0, total: 6 });

  const plantOk = {};
  plantCards.forEach((c) => { plantOk[c.id] = c.dir.plant; });
  same(M.check('plant', plantOk), { ok: true, wrong: [], missing: 0, total: 6 });

  // swapping O2 and CO2 between human and plant fails
  const wrongHuman = Object.assign({}, humanOk, { o2: 'out', co2: 'in' });
  const r = M.check('human', wrongHuman);
  assert.equal(r.ok, false);
  same(r.wrong, ['o2', 'co2']);
  assert.equal(r.missing, 0);

  // partial placement
  const part = M.check('human', { food: 'in' });
  assert.equal(part.ok, false);
  assert.equal(part.missing, 5);
});

test('model: checkChain validates energy chains', () => {
  same(M.checkChain('runner', ['sun', 'leaf', 'food', 'run']), { ok: true, firstWrong: -1 });
  same(M.checkChain('potato', ['sun2', 'sugar', 'tuber']), { ok: true, firstWrong: -1 });
  same(M.checkChain('runner', ['sun', 'food', 'leaf', 'run']), { ok: false, firstWrong: 1 });
  same(M.checkChain('runner', ['sun']), { ok: false, firstWrong: 1 });
  same(M.checkChain('unknown', ['sun']), { ok: false, firstWrong: 0 });
});

test('model: draw.scene renders SVG content for human and plant', () => {
  const hSvg = M.draw.scene('human', { food: 'in', co2: 'out' });
  const pSvg = M.draw.scene('plant', { water: 'in', o2: 'out' });
  assert.ok(hSvg.includes('Cơ thể người') && hSvg.includes('Thức ăn'));
  assert.ok(pSvg.includes('Cây xanh') && pSvg.includes('Nước'));
});

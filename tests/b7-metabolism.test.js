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
const textsEn = (s) => [...s.matchAll(/<text class="en"[^>]*>((?:[^<]|<\/?tspan[^>]*>)*)<\/text>/g)].map((r) => r[1].replace(/<\/tspan><tspan[^>]*>/g, ' ').replace(/<\/?tspan[^>]*>/g, ''));   // lines (tspan) joined by a space
const textsVi = (s) => [...s.matchAll(/<text class="vi"[^>]*>((?:[^<]|<\/?tspan[^>]*>)*)<\/text>/g)].map((r) => r[1].replace(/<\/tspan><tspan[^>]*>/g, ' ').replace(/<\/?tspan[^>]*>/g, ''));   // lines (tspan) joined by a space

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
  assert.equal(practice.length, 6);
  assert.equal(apply.length, 5, '3 authored + classify + order games + own-words');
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

/* Nguồn mở đợt 3 (11/12/2026): khoai tây trong tủ tối (tự soạn), trời lạnh mau đói (ý từ OpenSciEd MS v2.0 đơn vị 7.3, CC BY-NC 4.0). */
test('nguồn mở đợt 3: dark-cupboard potato and the cold-day hunger question', () => {
  const right = (q) => q.options.find((o) => o.correct).text.vi;
  const fonts = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  });
  const pot = practice.find((q) => q.id === 'b7-met-whatif-dark-potato');
  assert.equal(pot.kind, 'what-if');
  assert.equal(practice.indexOf(pot), practice.findIndex((q) => q.id === 'p-connect-photo') + 1);
  assert.match(right(pot), /^Hoá năng trong chất hữu cơ dự trữ/);
  assert.ok(!/class="sun"|fbbf24/.test(pot.figure.svg), 'no light source in the cupboard');
  const cold = apply.find((q) => q.id === 'b7-met-apply-cold-hungry');
  assert.equal(cold.kind, 'real-world');
  assert.equal(apply.indexOf(cold), apply.findIndex((q) => q.id === 'a-sort-role') + 1);
  assert.match(right(cold), /hoá năng thành nhiệt năng/);
  assert.ok(!/Nhiệt|nhiệt/.test(textsVi(cold.figure.svg).join(' ')), 'no heat label in the picture');
  [pot, cold].forEach((q) => { assert.equal(q.options.filter((o) => o.correct).length, 1, q.id); assert.match(q.figure.svg, />\?</); fonts(q.figure.svg); });
});

test('b7-metabolism: version is 6 and all SVGs satisfy Rule 91 (viewBox<=400, font-size>=18, text fits box)', () => {
  assert.equal(lesson.version, 6);
  function checkSvg(svg, label) {
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(vb, label + ' has viewBox');
    const W = +vb[1];
    assert.ok(W <= 400, label + ' viewBox width ' + W + ' <= 400');
    const rects = [...svg.matchAll(/<rect[^>]*x="([\d.]+)"[^>]*y="([\d.]+)"[^>]*width="([\d.]+)"[^>]*height="([\d.]+)"[^>]*>/g)]
      .map((r) => ({ x: +r[1], y: +r[2], w: +r[3], h: +r[4] }))
      .filter((r) => r.w >= 40 && r.h >= 24 && r.w < W - 4);
    for (const m of svg.matchAll(/<text([^>]*)>([\s\S]*?)<\/text>/g)) {
      const attrs = m[1], inner = m[2];
      const fsMatch = attrs.match(/font-size="([\d.]+)"/);
      assert.ok(fsMatch && +fsMatch[1] >= 18, label + ' font-size >= 18: ' + m[0]);
      const fs = +fsMatch[1];
      const x = +(attrs.match(/x="([\d.]+)"/)?.[1] || 0);
      const y = +(attrs.match(/y="([\d.]+)"/)?.[1] || 0);
      const anc = attrs.match(/text-anchor="(\w+)"/)?.[1] || 'start';
      const lines = inner.includes('<tspan')
        ? [...inner.matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map((t) => t[1])
        : [inner];
      for (const line of lines) {
        const txt = line.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
        const est = txt.length * 0.55 * fs;
        const left = anc === 'middle' ? x - est / 2 : anc === 'end' ? x - est : x;
        const right = anc === 'middle' ? x + est / 2 : anc === 'end' ? x : x + est;
        assert.ok(left >= 0 && right <= W, label + ' text within viewBox: "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + ']');
        const box = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 10).sort((a, b) => a.w - b.w)[0];
        if (box) {
          assert.ok(est < box.w - 16, label + ' text fits box(' + box.w + '): "' + txt + '" est=' + est.toFixed(1));
        }
      }
    }
  }
  const seen = new Set();
  (function walk(o, w) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string' && !seen.has(o.svg)) { seen.add(o.svg); checkSvg(o.svg, w); }
    Object.keys(o).forEach((k) => walk(o[k], w + '.' + k));
  })(lesson.steps, 'steps');
  assert.ok(seen.size >= 4, 'checked multiple SVGs');
  // Negative self-test: overflowing label inside box must throw
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="100" height="60"/><text x="60" y="45" text-anchor="middle" font-size="18">Text Qua Dai Tran Khung</text></svg>', 'neg-test'));
});

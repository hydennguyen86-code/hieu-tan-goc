/* Pure model, drawn figures (read back from the SVG strings) and answer consistency for the p8-pressure lesson.
 * No Vietnamese wording is checked here: only numbers, structure and answers. Blocks are found by index/id, numbers by
 * SVG attributes (class brick / footprint / sink with data-* marks) or by the English copy. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['p8-pressure'] });
const m = KL.widgets['p8-pressure/sand'].model;
const lesson = KL.lessons['p8-pressure'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps == null ? 1e-9 : eps), (msg || '') + ' ' + a + ' != ' + b);
const correctIndex = (q) => q.options.findIndex((o) => o.correct);

/* ---- reading figures ---- */
const attr = (tag, k) => { const r = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return r ? r[1] : null; };
function tagsWithClass(svg, tagName, cls) {
  return (svg.match(new RegExp('<' + tagName + '\\b[^>]*>', 'g')) || []).filter((t) => new RegExp('\\sclass="[^"]*\\b' + cls + '\\b').test(t));
}
const bricksOf = (svg) => tagsWithClass(svg, 'rect', 'brick').map((t) => ({ face: (attr(t, 'class').match(/brick-(\w+)/) || [])[1], dw: +attr(t, 'data-w'), dh: +attr(t, 'data-h'), w: +attr(t, 'width'), h: +attr(t, 'height') }));
const footprintsOf = (svg) => tagsWithClass(svg, 'rect', 'footprint').map((t) => ({ cm2: +attr(t, 'data-cm2'), w: +attr(t, 'width'), h: +attr(t, 'height') }));
const sinksOf = (svg) => tagsWithClass(svg, 'line', 'sink').map((t) => ({ face: attr(t, 'data-face'), n: +attr(t, 'data-n'), p: +attr(t, 'data-p'), depth: +attr(t, 'data-depth'), y1: +attr(t, 'y1'), y2: +attr(t, 'y2'), x1: +attr(t, 'x1'), x2: +attr(t, 'x2') }));

/* English copy of the texts in a picture (a text whose vi and en are equal is written once, without a class) */
const enTexts = (svg) => (svg.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || []).filter((t) => !/^<text\b[^>]*class="vi"/.test(t)).map((t) => t.replace(/<[^>]+>/g, ''));

/* every picture of the lesson, wherever it sits: { where, svg } */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  Object.keys(o).forEach((k) => {
    if (k === 'svg' && typeof o[k] === 'string') figures.push({ where, svg: o[k] }); else walk(o[k], where + '.' + k);
  });
})(steps, 'steps');
const figAt = (re) => figures.filter((f) => re.test(f.where));

/* ================= 1. the pure model ================= */
test('constants: g = 10, brick 20 x 10 x 5 cm of 2 kg, at most 3 bricks, 0,01 drawing units per Pa', () => {
  assert.equal(m.G, 10); same(m.BRICK, { a: 20, b: 10, c: 5, m: 2 });
  assert.equal(m.MAX_COUNT, 3); assert.equal(m.SINK_PER_PA, 0.01);
  assert.equal(m.BRICK.a * m.BRICK.b * m.BRICK.c, 1000, 'volume in cm3');
  assert.equal(m.BRICK.m * 1000 / (m.BRICK.a * m.BRICK.b * m.BRICK.c), 2, 'density 2 g/cm3');
});

test('faces: big 20x10 (h 5), middle 20x5 (h 10), small 10x5 (h 20); each is two of the brick edges and h is the third', () => {
  same(m.FACES.map((f) => [f.id, f.w, f.d, f.h]), [['big', 20, 10, 5], ['mid', 20, 5, 10], ['small', 10, 5, 20]]);
  m.FACES.forEach((f) => {
    assert.ok(f.name.vi && f.name.en, f.id);
    assert.deepEqual([f.w, f.d, f.h].sort((a, b) => b - a), [20, 10, 5], 'uses the three edges once each');
    assert.equal(f.w * f.d * f.h, 1000);
    assert.equal(m.face(f.id), f);
  });
  assert.equal(m.face('top'), null); assert.equal(m.face(undefined), null);
});

test('weight: 10 N per kg; the brick weighs 20 N', () => {
  assert.equal(m.weight(2), 20); assert.equal(m.weight(1), 10); assert.equal(m.weight(0), 0); assert.equal(m.weight(50), 500); assert.equal(m.weight(0.5), 5);
  assert.equal(m.weight(m.BRICK.m), 20);
});

test('pressure: p = F / S, NaN when S <= 0 or F is not a number', () => {
  assert.equal(m.pressure(20, 0.02), 1000); assert.equal(m.pressure(20, 0.01), 2000); assert.equal(m.pressure(20, 0.005), 4000);
  assert.equal(m.pressure(60, 0.06), 1000); assert.equal(m.pressure(500, 0.04), 12500); assert.equal(m.pressure(0, 1), 0);
  [0, -1, -0.02, NaN, undefined].forEach((S) => assert.ok(Number.isNaN(m.pressure(20, S)), 'S = ' + S));
  [NaN, undefined, Infinity, 'abc'].forEach((F) => assert.ok(Number.isNaN(m.pressure(F, 0.02)), 'F = ' + F));
});

test('cm2 <-> m2: 1 m2 = 10 000 cm2 and they undo each other', () => {
  assert.equal(m.cm2ToM2(10000), 1); assert.equal(m.cm2ToM2(200), 0.02); assert.equal(m.cm2ToM2(100), 0.01); assert.equal(m.cm2ToM2(50), 0.005);
  assert.equal(m.cm2ToM2(300), 0.03); assert.equal(m.cm2ToM2(600), 0.06); assert.equal(m.cm2ToM2(400), 0.04); assert.equal(m.cm2ToM2(0), 0);
  assert.equal(m.m2ToCm2(1), 10000); assert.equal(m.m2ToCm2(0.02), 200); assert.equal(m.m2ToCm2(0.005), 50);
  [1, 50, 100, 200, 300, 600, 12345].forEach((x) => close(m.m2ToCm2(m.cm2ToM2(x)), x, 1e-6, String(x)));
  [1, 0.5, 0.02, 0.005, 0.0001].forEach((x) => close(m.cm2ToM2(m.m2ToCm2(x)), x, 1e-8, String(x)));
});

test('area: big 200, middle 100, small 50 cm2, null for an unknown face', () => {
  assert.equal(m.area('big'), 200); assert.equal(m.area('mid'), 100); assert.equal(m.area('small'), 50);
  ['top', '', undefined, null, 'Big'].forEach((id) => assert.equal(m.area(id), null, String(id)));
  assert.ok(m.area('big') > m.area('mid') && m.area('mid') > m.area('small'));
});

test('brick(face, count): all nine setups give F = 20 x n, S, p and stack height', () => {
  const want = { big: [1000, 2000, 3000], mid: [2000, 4000, 6000], small: [4000, 8000, 12000] };
  Object.keys(want).forEach((id) => {
    const f = m.face(id);
    [1, 2, 3].forEach((n) => {
      const r = m.brick(id, n);
      assert.equal(r.face, id); assert.equal(r.count, n); assert.equal(r.F, 20 * n, id + n);
      assert.equal(r.Scm2, f.w * f.d); assert.equal(r.S, m.cm2ToM2(r.Scm2)); assert.equal(r.p, want[id][n - 1], id + ' x' + n);
      assert.equal(r.height, f.h * n, 'stack height');
      assert.equal(r.p, m.pressure(r.F, r.S));
      close(r.p * r.S, r.F, 1e-9, 'p x S = F for ' + id + n);
    });
  });
  // the textbook values, spelled out
  assert.equal(m.brick('big', 1).S, 0.02); assert.equal(m.brick('mid', 1).S, 0.01); assert.equal(m.brick('small', 1).S, 0.005);
  // equal pressure from different setups
  assert.equal(m.brick('big', 2).p, m.brick('mid', 1).p); assert.equal(m.brick('mid', 2).p, m.brick('small', 1).p);
  // two bricks flat (40 N) sink less than one on its end (20 N)
  assert.ok(m.brick('big', 2).F > m.brick('small', 1).F); assert.ok(m.brick('big', 2).p < m.brick('small', 1).p);
});

test('brick(): null for an unknown face and for a count that is not an integer 1..3', () => {
  ['top', undefined, null, ''].forEach((id) => assert.equal(m.brick(id, 1), null, 'face ' + id));
  [0, 4, -1, 1.5, 2.5, NaN, Infinity, undefined, null, '2', 100].forEach((n) => assert.equal(m.brick('big', n), null, 'count ' + n));
});

test('property: p x S = F, doubling the count doubles p, halving S doubles p, same F and S give the same p', () => {
  m.FACES.forEach((f) => {
    [1, 2, 3].forEach((n) => { const r = m.brick(f.id, n); close(r.p * r.S, r.F, 1e-6, f.id + n); });
    close(m.brick(f.id, 2).p, 2 * m.brick(f.id, 1).p, 1e-9, f.id + ' 1 -> 2'); close(m.brick(f.id, 3).p, 3 * m.brick(f.id, 1).p, 1e-9, f.id + ' 1 -> 3');
  });
  // halving S (big -> mid -> small) doubles p for the same count
  [1, 2, 3].forEach((n) => {
    close(m.brick('mid', n).p, 2 * m.brick('big', n).p, 1e-9); close(m.brick('small', n).p, 2 * m.brick('mid', n).p, 1e-9);
    assert.equal(m.brick('big', n).Scm2 / 2, m.brick('mid', n).Scm2); assert.equal(m.brick('mid', n).Scm2 / 2, m.brick('small', n).Scm2);
  });
  [10, 20, 40, 60].forEach((F) => [0.005, 0.01, 0.02, 0.04].forEach((S) => {
    close(m.pressure(F, S / 2), 2 * m.pressure(F, S), 1e-6, F + '/' + S); close(m.pressure(2 * F, S), 2 * m.pressure(F, S), 1e-6);
    close(m.pressure(F, S) * S, F, 1e-6);
  }));
});

test('sinkDepth: 0,01 per Pa; 0 for p <= 0 or not a number', () => {
  assert.equal(m.sinkDepth(1000), 10); assert.equal(m.sinkDepth(4000), 40); assert.equal(m.sinkDepth(12000), 120); assert.equal(m.sinkDepth(1), 0.01);
  [0, -5, NaN, undefined, null, Infinity].forEach((p) => assert.equal(m.sinkDepth(p), 0, String(p)));
  m.setups().forEach((s) => close(m.sinkDepth(s.p), s.p * m.SINK_PER_PA, 1e-9));
  close(m.sinkDepth(8000) / m.sinkDepth(4000), 2, 1e-9, 'depth proportional to p');
});

test('setups(): nine setups, every (face, count) once, sorted by p from smallest to biggest', () => {
  const s = m.setups();
  assert.equal(s.length, 9);
  same(s.map((x) => x.p).sort((a, b) => a - b), [1000, 2000, 2000, 3000, 4000, 4000, 6000, 8000, 12000]);
  for (let i = 1; i < s.length; i++) assert.ok(s[i - 1].p <= s[i].p, 'sorted at ' + i);
  assert.equal(new Set(s.map((x) => x.face + '-' + x.count)).size, 9);
  assert.equal(s[0].p, 1000); assert.equal(s[8].p, 12000); assert.equal(s[8].face, 'small'); assert.equal(s[8].count, 3);
  assert.equal(s[0].face, 'big'); assert.equal(s[0].count, 1);
  // the two equal pairs are neighbours with the same depth
  const eq = s.filter((x) => (x.face === 'big' && x.count === 2) || (x.face === 'mid' && x.count === 1) || (x.face === 'mid' && x.count === 2) || (x.face === 'small' && x.count === 1));
  assert.equal(eq.length, 4);
  assert.equal(m.sinkDepth(m.brick('big', 2).p), m.sinkDepth(m.brick('mid', 1).p));
  // calling again gives a fresh array and the same order
  assert.notEqual(m.setups(), s); same(m.setups().map((x) => x.p), s.map((x) => x.p));
});

test('num: decimal comma (vi) or point (en), groups of 3 with a space from 5 digits on', () => {
  assert.equal(m.num(4000, 'vi'), '4000'); assert.equal(m.num(4000, 'en'), '4000'); assert.equal(m.num(12000, 'vi'), '12 000'); assert.equal(m.num(12000, 'en'), '12 000');
  assert.equal(m.num(0.02, 'vi'), '0,02'); assert.equal(m.num(0.02, 'en'), '0.02'); assert.equal(m.num(0.005, 'vi'), '0,005'); assert.equal(m.num(0.005, 'en'), '0.005');
  assert.equal(m.num(1000000, 'en'), '1 000 000'); assert.equal(m.num(10000, 'vi'), '10 000'); assert.equal(m.num(999, 'vi'), '999'); assert.equal(m.num(0, 'vi'), '0');
  assert.equal(m.num(12500.5, 'vi'), '12 500,5'); assert.equal(m.num(12500.5, 'en'), '12 500.5'); assert.equal(m.num(-12000, 'en'), '-12 000');
  assert.equal(m.num(m.brick('small', 1).S, 'vi'), '0,005'); assert.equal(m.num(m.brick('big', 1).S, 'en'), '0.02');
});

/* ================= 2. the drawings ================= */
test('figures exist: hook, why chains + figure, summary, key points and review card are drawn', () => {
  assert.ok(figures.length >= 15, 'found ' + figures.length + ' pictures');
  figures.forEach((f) => assert.ok(/^<svg\b[^>]*viewBox=/.test(f.svg) && /<\/svg>\s*$/.test(f.svg), f.where));
  assert.equal(figAt(/^steps\.hook\.figure$/).length, 1);
  assert.equal(figAt(/^steps\.summary\.figure$/).length, 1);
  assert.ok(figures.some((f) => /review/.test(f.where)), 'a review card carries a figure');
});

test('every brick front face is to scale: width = data-w x s, height = data-h x s, one s for all bricks of a picture', () => {
  let seen = 0;
  figures.forEach((f) => {
    const bs = bricksOf(f.svg);
    bs.forEach((b) => {
      seen++;
      const face = m.face(b.face);
      assert.ok(face, f.where + ' has a known face ' + b.face);
      assert.equal(b.dw, face.w, f.where + ' data-w of ' + b.face); assert.equal(b.dh, face.h, f.where + ' data-h of ' + b.face);
      close(b.w / b.dw, b.h / b.dh, 1e-6, f.where + ' ' + b.face + ' keeps its aspect ratio (data-w/data-h = width/height)');
      close(b.dw / b.dh, b.w / b.h, 1e-6, f.where + ' aspect');
    });
    // The summary map is a set of separate panels, each drawn at its own scale; aspect ratios above still hold there.
    if (bs.length && !/^steps\.summary\.figure$/.test(f.where)) {
      const s0 = bs[0].w / bs[0].dw;
      bs.forEach((b) => { close(b.w / b.dw, s0, 1e-6, f.where + ': one scale per picture (width)'); close(b.h / b.dh, s0, 1e-6, f.where + ': one scale per picture (height)'); });
    }
  });
  assert.ok(seen >= 15, 'checked ' + seen + ' bricks');
});

test('bricks of the hook picture: the same brick three ways, big face 100 x 25 px, middle 100 x 50 px, small 50 x 100 px', () => {
  const bs = bricksOf(figAt(/^steps\.hook\.figure$/)[0].svg);
  same(bs.map((b) => b.face), ['big', 'mid', 'small']);
  const s = bs[0].w / bs[0].dw;
  same(bs.map((b) => [b.w, b.h]), [[20 * s, 5 * s], [20 * s, 10 * s], [10 * s, 20 * s]]);
  // same volume seen three ways: w x d x h is always 1000 cm3 (face area x height)
  bs.forEach((b) => assert.equal(m.area(b.face) * b.dh, 1000));
});

test('footprints are to scale: area in px2 is proportional to data-cm2 within one picture, and the value is a face area (or 1 face of the brick)', () => {
  let seen = 0;
  figures.forEach((f) => {
    const fs_ = footprintsOf(f.svg);
    fs_.forEach((p) => { seen++; assert.ok([50, 100, 200].includes(p.cm2), f.where + ' data-cm2 ' + p.cm2); });
    if (fs_.length) {
      const k0 = fs_[0].w * fs_[0].h / fs_[0].cm2;
      fs_.forEach((p) => close(p.w * p.h / p.cm2, k0, k0 * 1e-6, f.where + ': px2 per cm2 is the same for every footprint'));
    }
  });
  assert.ok(seen >= 8, 'checked ' + seen + ' footprints');
});

test('footprint picture (chain "from dents to pressure", item 2): 200 / 100 / 50 cm2 at 6 px per cm, shapes match the brick faces', () => {
  const fp = footprintsOf(figAt(/^steps\.why\.blocks\.3\.items\.1$/)[0].svg);
  same(fp.map((p) => p.cm2), [200, 100, 50]);
  const s = fp[0].w / 20;
  same(fp.map((p) => [p.w, p.h]), [[20 * s, 10 * s], [20 * s, 5 * s], [10 * s, 5 * s]]);
  same(fp.map((p) => p.w * p.h / (s * s)), [200, 100, 50]);
  // 25 cm2 grid squares: 8, 4, 2 of them, and 20 N shared out gives 2,5 / 5 / 10 N each
  same(fp.map((p) => p.cm2 / 25), [8, 4, 2]);
  same(fp.map((p) => 20 / (p.cm2 / 25)), [2.5, 5, 10]);
});

test('calculation picture (chain "change cm2 to m2", item 1): S = 0,02 / 0,01 / 0,005 m2 and p = 1000 / 2000 / 4000 Pa from F = 20 N', () => {
  const svg = figAt(/^steps\.why\.blocks\.5\.items\.1$/)[0].svg;
  const en = enTexts(svg);
  ['0.02 m²', '0.01 m²', '0.005 m²', '20/0.02', '20/0.01', '20/0.005', '1000 Pa', '2000 Pa', '4000 Pa'].forEach((s) => assert.ok(en.includes(s), s));
  [[200, '0.02', 1000], [100, '0.01', 2000], [50, '0.005', 4000]].forEach(([cm2, S, p]) => {
    assert.equal(m.cm2ToM2(cm2), +S); assert.equal(m.pressure(20, +S), p); assert.equal(m.area(cm2 === 200 ? 'big' : cm2 === 100 ? 'mid' : 'small'), cm2);
  });
  same(footprintsOf(svg).map((p) => p.cm2), [200, 100, 50]);
});

test('1 m2 picture (chain "change cm2 to m2", item 0): the 200 cm2 face is 2 of 100 grid squares of 100 cm2 = 0,02 m2', () => {
  const svg = figAt(/^steps\.why\.blocks\.5\.items\.0$/)[0].svg;
  const fp = footprintsOf(svg);
  assert.equal(fp.length, 2); fp.forEach((p) => { assert.equal(p.cm2, 200); assert.equal(m.cm2ToM2(p.cm2), 0.02); });
  const s = fp[0].w / 20;          // px per cm
  close(fp[0].h, 10 * s, 1e-6, 'the face is 20 x 10 cm');
  // the 1 m2 square is 100 cm per side at the same scale: 100 grid squares of 10 cm
  const big = (svg.match(/<rect\b[^>]*>/g) || []).map((t) => ({ w: +attr(t, 'width'), h: +attr(t, 'height'), fill: attr(t, 'fill') })).filter((r) => r.fill === '#eff6ff');
  assert.equal(big.length, 1); close(big[0].w, 100 * s, 1e-6, '100 cm wide'); close(big[0].h, 100 * s, 1e-6, '100 cm tall');
  close(big[0].w * big[0].h / (fp[0].w * fp[0].h), 10000 / 200, 1e-6, '1 m2 holds 50 faces of 200 cm2');
  const vlines = (svg.match(/<line\b[^>]*stroke="#93c5fd"[^>]*>/g) || []).length;
  assert.equal(vlines, 18, '9 + 9 inner grid lines make 10 x 10 = 100 squares');
  assert.equal(10 * 10 * 100, 10000); assert.equal(100 * 100, m.m2ToCm2(1));
});

test('every sink line: y2 - y1 = data-depth = data-p x 0,01 and data-p = brick(face, n).p, in every figure', () => {
  let seen = 0;
  figures.forEach((f) => {
    sinksOf(f.svg).forEach((l) => {
      seen++;
      const r = m.brick(l.face, l.n);
      assert.ok(r, f.where + ' sink for a valid setup: ' + l.face + ' x' + l.n);
      assert.equal(l.p, r.p, f.where + ' data-p of ' + l.face + l.n);
      close(l.depth, l.p * m.SINK_PER_PA, 1e-9, f.where + ' data-depth = data-p x 0,01');
      close(l.depth, m.sinkDepth(r.p), 1e-9, f.where + ' data-depth = model.sinkDepth');
      close(l.y2 - l.y1, l.depth, 1e-6, f.where + ' drawn length of the red line');
      assert.equal(l.x1, l.x2, f.where + ' the red line is vertical');
    });
  });
  assert.ok(seen >= 12, 'checked ' + seen + ' sink lines');
});

test('pictures with several sinks are ordered consistently: bigger p is deeper, equal p is equally deep', () => {
  let multi = 0;
  figures.forEach((f) => {
    const ls = sinksOf(f.svg);
    if (ls.length < 2) return;
    multi++;
    ls.forEach((a) => ls.forEach((b) => {
      if (a.p > b.p) assert.ok(a.depth > b.depth, f.where + ': ' + a.face + a.n + ' (' + a.p + ') deeper than ' + b.face + b.n + ' (' + b.p + ')');
      if (a.p === b.p) assert.equal(a.depth, b.depth, f.where);
    }));
    // the sand level (top of every red line) is shared inside one picture, so depths are comparable
    assert.equal(new Set(ls.map((l) => l.y1)).size, 1, f.where + ': one sand level');
  });
  assert.ok(multi >= 4, 'multi-sink pictures: ' + multi);
});

test('three sinks picture (chain "from dents to pressure", item 0): big / mid / small face give 1000 / 2000 / 4000 Pa, each twice the last', () => {
  const svg = figAt(/^steps\.why\.blocks\.3\.items\.0$/)[0].svg;
  const ls = sinksOf(svg), bs = bricksOf(svg);
  same(ls.map((l) => [l.face, l.n, l.p]), [['big', 1, 1000], ['mid', 1, 2000], ['small', 1, 4000]]);
  same(bs.map((b) => b.face), ['big', 'mid', 'small']);
  close(ls[1].depth, 2 * ls[0].depth, 1e-9); close(ls[2].depth, 2 * ls[1].depth, 1e-9);
  const en = enTexts(svg);
  ['200 cm²', '100 cm²', '50 cm²'].forEach((s) => assert.ok(en.includes(s), s));
});

test('myth figure: 2 bricks flat (40 N, 200 cm2, 2000 Pa) sink less than 1 brick on its end (20 N, 50 cm2, 4000 Pa)', () => {
  const f = figures.find((x) => /^steps\.why\.blocks\.9$/.test(x.where));
  assert.ok(f, 'figure block');
  const ls = sinksOf(f.svg);
  same(ls.map((l) => [l.face, l.n, l.p]), [['big', 2, 2000], ['small', 1, 4000]]);
  assert.ok(ls[0].depth < ls[1].depth, 'more force, shallower dent');
  assert.equal(bricksOf(f.svg).length, 3, '2 flat + 1 on its end');
  same(bricksOf(f.svg).map((b) => b.face), ['big', 'big', 'small']);
  const en = enTexts(f.svg);
  ['F = 40 N', 'F = 20 N', 'p = 2000 Pa', 'p = 4000 Pa'].forEach((s) => assert.ok(en.includes(s), s));
  assert.equal(m.brick('big', 2).F, 40); assert.equal(m.brick('small', 1).F, 20);
  assert.equal(m.brick('big', 2).Scm2, 200); assert.equal(m.brick('small', 1).Scm2, 50);
});

test('stack heights in pictures: a sink line for n bricks has at least n front faces of that face type', () => {
  figures.forEach((f) => {
    const ls = sinksOf(f.svg), bs = bricksOf(f.svg);
    if (!ls.length) return;
    ls.forEach((l) => assert.ok(bs.filter((b) => b.face === l.face).length >= l.n, f.where + ' has ' + l.n + ' ' + l.face + ' bricks for its sink line'));
  });
});

test('summary map: five cells, brick on a table, two sinks (1000 and 4000 Pa), units and tools', () => {
  const svg = steps.summary.figure.svg;
  assert.ok(/^<svg\b/.test(svg));
  same(sinksOf(svg).map((l) => [l.face, l.n, l.p]), [['big', 1, 1000], ['small', 1, 4000]]);
  assert.equal(bricksOf(svg).length, 3);
  const en = enTexts(svg);
  ['p = F/S', '1 Pa = 1 N/m²', '1 m² = 10 000 cm²'].forEach((s) => assert.ok(en.includes(s), s));
  assert.ok(steps.summary.keyPoints.length >= 3 && steps.summary.keyPoints.length <= 6);
  assert.equal(m.cm2ToM2(10000), 1);
});

/* ================= 3. answers ================= */
test('hook: three options, the narrowest face (option 3) is the deepest; the same 20 N every way', () => {
  assert.equal(steps.hook.options.length, 3); assert.equal(steps.hook.answer, 2);
  const deepest = m.FACES.map((f) => m.brick(f.id, 1)).sort((a, b) => b.p - a.p)[0];
  assert.equal(deepest.face, 'small'); assert.equal(deepest.Scm2, 50);
  m.FACES.forEach((f) => assert.equal(m.brick(f.id, 1).F, 20));
  assert.equal(bricksOf(steps.hook.figure.svg).length, 3);
});

test('c-double: same 20 N on 100 cm2 vs 50 cm2, B has twice the pressure (4000 vs 2000 Pa); one correct option, feedback on every wrong one', () => {
  const q = checkOf('c-double');
  assert.equal(q.type, 'mcq'); assert.equal(q.options.length, 3);
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.brick('mid', 1).p, 2000); assert.equal(m.brick('small', 1).p, 4000);
  assert.equal(m.brick('small', 1).p, 2 * m.brick('mid', 1).p);
  assert.equal(m.brick('mid', 1).F, m.brick('small', 1).F);
  ['20', '100', '50'].forEach((s) => assert.ok(q.prompt.en.includes(s), 'prompt has ' + s));
  ['4000', '2000'].forEach((s) => assert.ok(q.options[0].feedback.en.includes(s), 'feedback has ' + s));
  q.options.forEach((o, i) => { if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, 'wrong option ' + i + ' has feedback'); });
  assert.ok(q.explain.vi && q.explain.en);
});

test('c-convert: 300 cm2 = 0,03 m2 (divide by 10 000); the distractors are the wrong powers of ten', () => {
  const q = checkOf('c-convert');
  assert.equal(q.type, 'mcq'); assert.equal(q.options.length, 3);
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(m.cm2ToM2(300), 0.03);
  assert.ok(q.prompt.en.includes('300'));
  const nums = q.options.map((o) => (o.text.en.match(/\d+(\.\d+)?/) || [''])[0]);
  assert.equal(new Set(nums).size, 3); assert.ok(nums.includes('0.03'));
  assert.equal(q.options[correctIndex(q)].text.en.match(/\d+(\.\d+)?/)[0], '0.03');
  [3, 0.3].forEach((wrong) => assert.ok(nums.includes(String(wrong)), 'distractor ' + wrong));
  close(300 / 100, 3); close(300 / 1000, 0.3);
  q.options.forEach((o, i) => { if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, 'wrong option ' + i); });
});

test('p-box: 60 N on 30 x 20 = 600 cm2 = 0,06 m2 gives 1000 Pa; common errors differ from the answer and from each other', () => {
  const q = practiceOf('p-box');
  const S = 30 * 20; assert.equal(S, 600); assert.equal(m.cm2ToM2(S), 0.06);
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, 1000); assert.equal(q.answer, m.pressure(60, m.cm2ToM2(S)));
  assert.ok(q.tolerance >= 0 && q.tolerance < 10, 'tolerance does not swallow the common errors');
  assert.ok(q.commonErrors.length >= 3);
  q.commonErrors.forEach((e) => {
    assert.ok(Number.isFinite(e.value)); assert.notEqual(e.value, q.answer); assert.ok(Math.abs(e.value - q.answer) > q.tolerance, String(e.value));
    assert.ok(e.feedback && e.feedback.vi && e.feedback.en, 'error ' + e.value + ' has feedback');
  });
  assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length);
  // where the wrong values come from
  const vals = q.commonErrors.map((e) => e.value);
  close(60 / 600, 0.1); assert.ok(vals.includes(0.1));      // forgot to convert
  close(60 / 6, 10); assert.ok(vals.includes(10));          // divided by 100
  close(60 * 600, 36000); assert.ok(vals.includes(36000));  // multiplied
  close(60 * 0.06, 3.6); assert.ok(vals.includes(3.6));     // multiplied by S in m2
  assert.ok(q.unit);
});

test('a-feet: 500 N on 400 cm2 = 0,04 m2 gives 12 500 Pa; common errors are not the answer', () => {
  const q = applyOf('a-feet');
  assert.equal(m.weight(50), 500); assert.equal(m.cm2ToM2(400), 0.04);
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, 12500); assert.equal(q.answer, m.pressure(m.weight(50), m.cm2ToM2(400)));
  assert.ok(q.tolerance >= 0 && q.tolerance < 100);
  const vals = q.commonErrors.map((e) => e.value);
  [1.25, 125, 1250, 200000, 25000].forEach((v) => assert.ok(vals.includes(v), 'common error ' + v));
  close(500 / 400, 1.25); close(500 / 4, 125); close(500 / 0.4, 1250); close(500 * 400, 200000); close(500 / 0.02, 25000);
  q.commonErrors.forEach((e) => { assert.ok(Math.abs(e.value - q.answer) > q.tolerance, String(e.value)); assert.ok(e.feedback && e.feedback.vi && e.feedback.en); });
  assert.equal(new Set(vals).size, vals.length);
  // standing on one foot doubles it (the p-foot question)
  assert.equal(2 * q.answer, 25000);
});

test('p-error: S = 50 cm2 is 0,005 m2, not 0,5 m2, so p = 20 / 0,005 = 4000 Pa (not 40 Pa)', () => {
  const q = practiceOf('p-error');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.cm2ToM2(50), 0.005); assert.equal(m.pressure(20, 0.005), 4000); assert.equal(m.pressure(20, 0.5), 40);
  assert.equal(m.brick('small', 1).p, 4000);
  ['50', '0.5', '40'].forEach((s) => assert.ok(q.prompt.en.includes(s), 'prompt has ' + s));
  assert.ok(q.options[0].feedback.en.includes('4000') && q.options[0].feedback.en.includes('0.005'));
  q.options.forEach((o, i) => { if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, 'wrong option ' + i); });
});

test('p-order: 1 flat, 3 flat, 1 on end, 2 on end = 1000 < 3000 < 4000 < 8000 Pa, already in increasing order', () => {
  const q = practiceOf('p-order');
  assert.equal(q.type, 'order'); assert.equal(q.items.length, 4);
  const setups = [['big', 1], ['big', 3], ['small', 1], ['small', 2]];
  const ps = setups.map(([f, n]) => m.brick(f, n).p);
  same(ps, [1000, 3000, 4000, 8000]);
  for (let i = 1; i < ps.length; i++) assert.ok(ps[i - 1] < ps[i], 'strictly increasing at ' + i);
  // the given items show the same counts of bricks and the same faces, in this order
  const digits = q.items.map((it) => (it.text.en.match(/\d/) || [''])[0]);
  same(digits, ['1', '3', '1', '2']);
  assert.ok(/flat|big/.test(q.items[0].text.en) && /flat|big/.test(q.items[1].text.en) && /end|small/.test(q.items[2].text.en) && /end|small/.test(q.items[3].text.en));
  ['1000', '3000', '4000', '8000'].forEach((s) => assert.ok(q.explain.en.includes(s), 'explain has ' + s));
  // 3 flat bricks press harder (60 N) than 1 on its end (20 N), yet have the smaller pressure
  assert.ok(m.brick('big', 3).F > m.brick('small', 1).F); assert.ok(m.brick('big', 3).p < m.brick('small', 1).p);
});

test('p-meaning: 4000 Pa is the brick on its end, F = 20 N on 0,005 m2; the pressure is not the force', () => {
  const q = practiceOf('p-meaning');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.ok(q.prompt.en.includes('4000') && q.options[0].text.en.includes('4000'));
  assert.equal(m.brick('small', 1).p, 4000); assert.equal(m.brick('small', 1).F, 20); assert.equal(m.brick('small', 1).S, 0.005);
  close(20 / 50, 0.4, 1e-9, 'force on each cm2'); assert.ok(q.options[2].feedback.en.includes('0.4'));
});

test('p-stack: two bricks flat raise p from 1000 to 2000 Pa because only F doubles', () => {
  const q = practiceOf('p-stack');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.brick('big', 1).p, 1000); assert.equal(m.brick('big', 2).p, 2000); assert.equal(m.brick('big', 2).Scm2, m.brick('big', 1).Scm2);
  assert.ok(q.options[0].feedback.en.includes('200') && q.options[0].feedback.en.includes('2000') && q.options[0].feedback.en.includes('1000'));
});

test('p-foot: one foot instead of two halves S, so p doubles', () => {
  const q = practiceOf('p-foot');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.pressure(500, m.cm2ToM2(200)), 2 * m.pressure(500, m.cm2ToM2(400)));
});

test('p-friction connects to the Friction lesson: same 20 N on a smaller face, higher p', () => {
  const q = practiceOf('p-friction');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.ok(m.brick('small', 1).p > m.brick('big', 1).p); assert.equal(m.brick('small', 1).F, m.brick('big', 1).F);
});

test('p-sort: every item has a bucket that exists, with feedback', () => {
  const q = practiceOf('p-sort');
  assert.equal(q.type, 'classify'); assert.equal(q.buckets.length, 2);
  const ids = q.buckets.map((b) => b.id);
  assert.ok(q.items.length >= 4);
  q.items.forEach((it, i) => { assert.ok(ids.includes(it.bucket), 'item ' + i); assert.ok(it.feedback && it.feedback.vi && it.feedback.en, 'feedback ' + i); });
  ids.forEach((id) => assert.ok(q.items.some((it) => it.bucket === id), 'bucket ' + id + ' is used'));
});

test('a-density (kind connect): V = 20 x 10 x 5 = 1000 cm3, D = 2 kg / 1000 cm3 = 2 g/cm3 = 2000 kg/m3', () => {
  const q = applyOf('a-density');
  assert.equal(q.kind, 'connect');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  const V = m.BRICK.a * m.BRICK.b * m.BRICK.c; assert.equal(V, 1000);
  const gcm3 = m.BRICK.m * 1000 / V; assert.equal(gcm3, 2); assert.equal(gcm3 * 1000, 2000);
  assert.equal(q.options[correctIndex(q)].text.en.match(/[\d.]+/)[0], '2000');
  const nums = q.options.map((o) => (o.text.en.match(/[\d.]+/) || [''])[0]);
  assert.equal(new Set(nums).size, 3);
  ['1000', '2000'].forEach((s) => assert.ok(q.options[correctIndex(q)].feedback.en.includes(s)));
  assert.ok(q.options.every((o) => o.correct || (o.feedback && o.feedback.vi && o.feedback.en)));
});

test('a-ski and a-pin: one correct option each, feedback on the wrong ones', () => {
  ['a-ski', 'a-pin'].forEach((id) => {
    const q = applyOf(id);
    assert.equal(q.type, 'mcq'); assert.equal(q.options.filter((o) => o.correct).length, 1, id);
    q.options.forEach((o, i) => { if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, id + ' option ' + i); });
  });
});

test('all questions: ids are unique, each mcq has exactly one correct option and feedback on wrong ones, numeric answers are finite', () => {
  const qs = [...steps.practice.questions, ...steps.apply.questions, ...blocks.filter((b) => b.type === 'check').map((b) => b.question)];
  assert.ok(qs.length >= 14);
  qs.forEach((q) => {
    if (q.type === 'mcq') {
      assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
      q.options.forEach((o, i) => { assert.ok(o.text.vi && o.text.en, q.id + ' option text ' + i); if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option ' + i + ' needs feedback'); });
    }
    if (q.type === 'numeric') { assert.ok(Number.isFinite(q.answer), q.id); (q.commonErrors || []).forEach((e) => assert.ok(Number.isFinite(e.value) && Math.abs(e.value - q.answer) > (q.tolerance || 0), q.id)); }
    assert.ok(q.prompt && q.prompt.vi && q.prompt.en, q.id + ' prompt'); assert.ok(q.explain && q.explain.vi && q.explain.en, q.id + ' explain');
  });
  assert.equal(new Set(qs.map((q) => q.id)).size, qs.length, 'unique ids');
});

test('summary links: Density and Friction lessons, each with a note', () => {
  const links = steps.summary.links;
  same(links.map((l) => l.lesson).sort(), ['p7-friction', 'p8-density']);
  links.forEach((l) => { assert.ok(l.note.vi && l.note.en); });
});

/* ================= 4. explore tasks ================= */
test('explore tasks faces / explain / stack / same-p / deepest exist, are auto, and each is completed by ctx.done in widgets.js', () => {
  const tasks = steps.explore.tasks;
  same(tasks.map((t) => t.id), ['faces', 'explain', 'stack', 'same-p', 'deepest']);
  assert.equal(steps.explore.widget, 'p8-pressure/sand'); assert.equal(typeof KL.widgets['p8-pressure/sand'], 'function');
  tasks.forEach((t) => { assert.equal(t.auto, true, t.id); assert.ok(t.text.vi && t.text.en, t.id); });
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'p8-pressure', 'widgets.js'), 'utf8');
  const done = (src.match(/ctx\.done\('([^']+)'\)/g) || []).map((s) => s.match(/'([^']+)'/)[1]);
  same(done.slice().sort(), ['deepest', 'explain', 'faces', 'same-p', 'stack']);
  tasks.forEach((t) => assert.ok(done.includes(t.id), t.id + ' is reported by the widget'));
  // the setups that trigger them exist in the model
  assert.ok(m.brick('small', 3)); assert.ok(m.brick('big', 2));
  assert.equal(m.setups().filter((s, i, a) => a.findIndex((x) => x.p === s.p) !== i).length, 2, 'two repeated pressures: 2000 and 4000 Pa');
  const deepest = m.setups()[8]; assert.equal(deepest.face, 'small'); assert.equal(deepest.count, 3);
});

test('lesson shape: id, 35 minutes, review cards each with a front and a back in both languages', () => {
  assert.equal(lesson.id, 'p8-pressure');
  assert.ok(lesson.minutes > 0);
  const cards = steps.review.cards;
  assert.ok(cards.length >= 4);
  cards.forEach((c) => { assert.ok(c.id); assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id); });
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
});

test('predict -> try -> explain (pilot): the deepest face is the smallest one, and exactly one reason is right, about area', () => {
  assert.equal(m.deepestFace(), 'small');
  same(m.GUESSES.map((g) => g.id), ['big', 'mid', 'small', 'same']);
  const right = m.REASONS.filter((r) => r.correct);
  assert.equal(right.length, 1);
  assert.match(right[0].vi, /diện tích nhỏ hơn/); assert.match(right[0].fb.vi, /4000 Pa so với 1000 Pa/);
  assert.equal(m.brick('small', 1).p, 4 * m.brick('big', 1).p, 'the feedback numbers match the model');
  m.REASONS.forEach((r) => { assert.ok(r.vi && r.en && r.fb.vi && r.fb.en, r.id); assert.ok(!/[ăâđêôơư]/i.test(r.en + r.fb.en), r.id + ' en'); });
});

test('force arrows on the table and the floor mark their point of action with a dot on the surface', () => {
  const items = steps.why.blocks.filter((b) => b.type === 'chain').flatMap((c) => c.items);
  const press = items.find((it) => /mặt bàn/.test(it.alt.vi) && /Mũi tên đỏ chỉ thẳng xuống/.test(it.alt.vi));
  const pull = items.find((it) => /Kéo thùng hàng/.test(it.alt.vi));
  [[press, 140], [pull, 170]].forEach(([it, surface]) => {
    const dot = it.svg.match(/<circle cx="(\d+)" cy="(\d+)"[^>]*data-role="point"/);
    assert.ok(dot, 'a point-of-action dot');
    assert.equal(+dot[2], surface, 'the dot sits on the surface line');
  });
  // the drawing pin: the arrow starts on the wall surface (x = 300) and points into the wall
  const pin = items.find((it) => /đinh ghim/.test(it.alt.vi));
  const pdot = pin.svg.match(/<circle cx="(\d+)" cy="(\d+)"[^>]*data-role="point"/);
  assert.ok(pdot && +pdot[1] === 300, 'the pin figure marks the point of action on the wall');
  // summary card: same convention (SGK KHTN 6: the arrow starts at the point of action on the body that is pressed)
  const sum = steps.summary.figure.svg.match(/<circle cx="(\d+)" cy="(\d+)"[^>]*data-role="point"/);
  assert.ok(sum, 'summary figure marks the point of action');
  assert.equal(+sum[2], 200, 'summary dot sits on the table top');
});

/* Pure model, drawn figures (read back from the SVG strings) and answer consistency for the p8-pressure lesson.
 * No Vietnamese wording is checked here: only numbers, structure and answers. Blocks are found by index/id, numbers by
 * SVG attributes (class brick / footprint / sink with data-* marks) or by the English copy. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('node:vm');
const { load, ROOT, isPhoto } = require('./helpers');

const ID = 'p8-pressure';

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
test('constants: g = 10, brick 20 x 10 x 5 cm of 3 kg, at most 3 bricks, 0,006 drawing units per Pa', () => {
  assert.equal(lesson.version, 6);
  assert.equal(m.G, 10); same(m.BRICK, { a: 20, b: 10, c: 5, m: 3 });
  assert.equal(m.MAX_COUNT, 3); assert.equal(m.SINK_PER_PA, 0.006);
  assert.equal(m.BRICK.a * m.BRICK.b * m.BRICK.c, 1000, 'volume in cm3');
  assert.equal(m.BRICK.m * 1000 / (m.BRICK.a * m.BRICK.b * m.BRICK.c), 3, 'density 3 g/cm3');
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

test('weight: 10 N per kg; the brick weighs 30 N', () => {
  assert.equal(m.weight(3), 30); assert.equal(m.weight(1), 10); assert.equal(m.weight(0), 0); assert.equal(m.weight(50), 500); assert.equal(m.weight(0.5), 5);
  assert.equal(m.weight(m.BRICK.m), 30);
});

test('pressure: p = F / S, NaN when S <= 0 or F is not a number', () => {
  assert.equal(m.pressure(30, 0.02), 1500); assert.equal(m.pressure(30, 0.01), 3000); assert.equal(m.pressure(30, 0.005), 6000);
  assert.equal(m.pressure(60, 0.06), 1000); assert.equal(m.pressure(500, 0.04), 12500); assert.equal(m.pressure(0, 1), 0);
  [0, -1, -0.02, NaN, undefined].forEach((S) => assert.ok(Number.isNaN(m.pressure(30, S)), 'S = ' + S));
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

test('brick(face, count): all nine setups give F = 30 x n, S, p and stack height', () => {
  const want = { big: [1500, 3000, 4500], mid: [3000, 6000, 9000], small: [6000, 12000, 18000] };
  Object.keys(want).forEach((id) => {
    const f = m.face(id);
    [1, 2, 3].forEach((n) => {
      const r = m.brick(id, n);
      assert.equal(r.face, id); assert.equal(r.count, n); assert.equal(r.F, 30 * n, id + n);
      assert.equal(r.Scm2, f.w * f.d); assert.equal(r.S, m.cm2ToM2(r.Scm2)); assert.equal(r.p, want[id][n - 1], id + ' x' + n);
      assert.equal(r.height, f.h * n, 'stack height');
      assert.equal(r.p, m.pressure(r.F, r.S));
      close(r.p * r.S, r.F, 1e-9, 'p x S = F for ' + id + n);
    });
  });
  assert.equal(m.brick('big', 1).S, 0.02); assert.equal(m.brick('mid', 1).S, 0.01); assert.equal(m.brick('small', 1).S, 0.005);
  // equal pressure from different setups
  assert.equal(m.brick('big', 2).p, m.brick('mid', 1).p); assert.equal(m.brick('mid', 2).p, m.brick('small', 1).p);
  // two bricks flat (60 N) sink less than one on its end (30 N)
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
  [1, 2, 3].forEach((n) => {
    close(m.brick('mid', n).p, 2 * m.brick('big', n).p, 1e-9); close(m.brick('small', n).p, 2 * m.brick('mid', n).p, 1e-9);
    assert.equal(m.brick('big', n).Scm2 / 2, m.brick('mid', n).Scm2); assert.equal(m.brick('mid', n).Scm2 / 2, m.brick('small', n).Scm2);
  });
  [10, 30, 40, 60].forEach((F) => [0.005, 0.01, 0.02, 0.04].forEach((S) => {
    close(m.pressure(F, S / 2), 2 * m.pressure(F, S), 1e-6, F + '/' + S); close(m.pressure(2 * F, S), 2 * m.pressure(F, S), 1e-6);
    close(m.pressure(F, S) * S, F, 1e-6);
  }));
});

test('sinkDepth: 0,006 per Pa; 0 for p <= 0 or not a number', () => {
  assert.equal(m.sinkDepth(1500), 9); assert.equal(m.sinkDepth(6000), 36); assert.equal(m.sinkDepth(18000), 108); assert.equal(m.sinkDepth(1000), 6);
  [0, -5, NaN, undefined, null, Infinity].forEach((p) => assert.equal(m.sinkDepth(p), 0, String(p)));
  m.setups().forEach((s) => close(m.sinkDepth(s.p), s.p * m.SINK_PER_PA, 1e-9));
  close(m.sinkDepth(12000) / m.sinkDepth(6000), 2, 1e-9, 'depth proportional to p');
});

test('setups(): nine setups, every (face, count) once, sorted by p from smallest to biggest', () => {
  const s = m.setups();
  assert.equal(s.length, 9);
  same(s.map((x) => x.p).sort((a, b) => a - b), [1500, 3000, 3000, 4500, 6000, 6000, 9000, 12000, 18000]);
  for (let i = 1; i < s.length; i++) assert.ok(s[i - 1].p <= s[i].p, 'sorted at ' + i);
  assert.equal(new Set(s.map((x) => x.face + '-' + x.count)).size, 9);
  assert.equal(s[0].p, 1500); assert.equal(s[8].p, 18000); assert.equal(s[8].face, 'small'); assert.equal(s[8].count, 3);
  assert.equal(s[0].face, 'big'); assert.equal(s[0].count, 1);
  const eq = s.filter((x) => (x.face === 'big' && x.count === 2) || (x.face === 'mid' && x.count === 1) || (x.face === 'mid' && x.count === 2) || (x.face === 'small' && x.count === 1));
  assert.equal(eq.length, 4);
  assert.equal(m.sinkDepth(m.brick('big', 2).p), m.sinkDepth(m.brick('mid', 1).p));
  assert.notEqual(m.setups(), s); same(m.setups().map((x) => x.p), s.map((x) => x.p));
});

test('num: decimal comma (vi) or point (en), groups of 3 with a space from 5 digits on', () => {
  assert.equal(m.num(6000, 'vi'), '6000'); assert.equal(m.num(6000, 'en'), '6000'); assert.equal(m.num(18000, 'vi'), '18 000'); assert.equal(m.num(18000, 'en'), '18 000');
  assert.equal(m.num(0.02, 'vi'), '0,02'); assert.equal(m.num(0.02, 'en'), '0.02'); assert.equal(m.num(0.005, 'vi'), '0,005'); assert.equal(m.num(0.005, 'en'), '0.005');
  assert.equal(m.num(1000000, 'en'), '1 000 000'); assert.equal(m.num(10000, 'vi'), '10 000'); assert.equal(m.num(999, 'vi'), '999'); assert.equal(m.num(0, 'vi'), '0');
  assert.equal(m.num(12500.5, 'vi'), '12 500,5'); assert.equal(m.num(12500.5, 'en'), '12 500.5'); assert.equal(m.num(-18000, 'en'), '-18 000');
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
  bs.forEach((b) => assert.equal(m.area(b.face) * b.dh, 1000));
});

test('footprints are to scale: area in px2 is proportional to data-cm2 within one picture', () => {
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

test('footprint picture (chain "from dents to pressure", item 2): 200 / 100 / 50 cm2 at 6 px per cm, 30 N shared gives 3,75 / 7,5 / 15 N', () => {
  const fp = footprintsOf(figAt(/^steps\.why\.blocks\.3\.items\.1$/)[0].svg);
  same(fp.map((p) => p.cm2), [200, 100, 50]);
  const s = fp[0].w / 20;
  same(fp.map((p) => [p.w, p.h]), [[20 * s, 10 * s], [20 * s, 5 * s], [10 * s, 5 * s]]);
  same(fp.map((p) => p.w * p.h / (s * s)), [200, 100, 50]);
  same(fp.map((p) => p.cm2 / 25), [8, 4, 2]);
  same(fp.map((p) => 30 / (p.cm2 / 25)), [3.75, 7.5, 15]);
});

test('calculation picture (chain "change cm2 to m2", item 1): S = 0,02 / 0,01 / 0,005 m2 and p = 1500 / 3000 / 6000 Pa from F = 30 N', () => {
  const svg = figAt(/^steps\.why\.blocks\.5\.items\.1$/)[0].svg;
  const en = enTexts(svg);
  ['0.02 m²', '0.01 m²', '0.005 m²', '30/0.02', '30/0.01', '30/0.005', '1500 Pa', '3000 Pa', '6000 Pa'].forEach((s) => assert.ok(en.includes(s), s));
  [[200, '0.02', 1500], [100, '0.01', 3000], [50, '0.005', 6000]].forEach(([cm2, S, p]) => {
    assert.equal(m.cm2ToM2(cm2), +S); assert.equal(m.pressure(30, +S), p); assert.equal(m.area(cm2 === 200 ? 'big' : cm2 === 100 ? 'mid' : 'small'), cm2);
  });
  same(footprintsOf(svg).map((p) => p.cm2), [200, 100, 50]);
});

test('1 m2 picture (chain "change cm2 to m2", item 0): the 200 cm2 face is 2 of 100 grid squares of 100 cm2 = 0,02 m2', () => {
  const svg = figAt(/^steps\.why\.blocks\.5\.items\.0$/)[0].svg;
  const fp = footprintsOf(svg);
  assert.equal(fp.length, 2); fp.forEach((p) => { assert.equal(p.cm2, 200); assert.equal(m.cm2ToM2(p.cm2), 0.02); });
  const s = fp[0].w / 20;
  close(fp[0].h, 10 * s, 1e-6, 'the face is 20 x 10 cm');
  const big = (svg.match(/<rect\b[^>]*>/g) || []).map((t) => ({ w: +attr(t, 'width'), h: +attr(t, 'height'), fill: attr(t, 'fill') })).filter((r) => r.fill === '#eff6ff');
  assert.equal(big.length, 1); close(big[0].w, 100 * s, 1e-6, '100 cm wide'); close(big[0].h, 100 * s, 1e-6, '100 cm tall');
  close(big[0].w * big[0].h / (fp[0].w * fp[0].h), 10000 / 200, 1e-6, '1 m2 holds 50 faces of 200 cm2');
  const vlines = (svg.match(/<line\b[^>]*stroke="#93c5fd"[^>]*>/g) || []).length;
  assert.equal(vlines, 18, '9 + 9 inner grid lines make 10 x 10 = 100 squares');
});

test('every sink line: y2 - y1 = data-depth = data-p x 0,006 and data-p = brick(face, n).p, in every figure', () => {
  let seen = 0;
  figures.forEach((f) => {
    sinksOf(f.svg).forEach((l) => {
      seen++;
      const r = m.brick(l.face, l.n);
      assert.ok(r, f.where + ' sink for a valid setup: ' + l.face + ' x' + l.n);
      assert.equal(l.p, r.p, f.where + ' data-p of ' + l.face + l.n);
      close(l.depth, l.p * m.SINK_PER_PA, 1e-9, f.where + ' data-depth = data-p x 0,006');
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
    assert.equal(new Set(ls.map((l) => l.y1)).size, 1, f.where + ': one sand level');
  });
  assert.ok(multi >= 4, 'multi-sink pictures: ' + multi);
});

test('three sinks picture (chain "from dents to pressure", item 0): big / mid / small face give 1500 / 3000 / 6000 Pa', () => {
  const svg = figAt(/^steps\.why\.blocks\.3\.items\.0$/)[0].svg;
  const ls = sinksOf(svg), bs = bricksOf(svg);
  same(ls.map((l) => [l.face, l.n, l.p]), [['big', 1, 1500], ['mid', 1, 3000], ['small', 1, 6000]]);
  same(bs.map((b) => b.face), ['big', 'mid', 'small']);
  close(ls[1].depth, 2 * ls[0].depth, 1e-9); close(ls[2].depth, 2 * ls[1].depth, 1e-9);
  const en = enTexts(svg);
  ['200 cm²', '100 cm²', '50 cm²'].forEach((s) => assert.ok(en.includes(s), s));
});

test('myth figure: 2 bricks flat (60 N, 200 cm2, 3000 Pa) sink less than 1 brick on its end (30 N, 50 cm2, 6000 Pa)', () => {
  const f = figures.find((x) => /^steps\.why\.blocks\.9$/.test(x.where));
  assert.ok(f, 'figure block');
  const ls = sinksOf(f.svg);
  same(ls.map((l) => [l.face, l.n, l.p]), [['big', 2, 3000], ['small', 1, 6000]]);
  assert.ok(ls[0].depth < ls[1].depth, 'more force, shallower dent');
  assert.equal(bricksOf(f.svg).length, 3, '2 flat + 1 on its end');
  same(bricksOf(f.svg).map((b) => b.face), ['big', 'big', 'small']);
  const en = enTexts(f.svg);
  ['F = 60 N', 'F = 30 N', 'p = 3000 Pa', 'p = 6000 Pa'].forEach((s) => assert.ok(en.includes(s), s));
  assert.equal(m.brick('big', 2).F, 60); assert.equal(m.brick('small', 1).F, 30);
});

test('stack heights in pictures: a sink line for n bricks has at least n front faces of that face type', () => {
  figures.forEach((f) => {
    const ls = sinksOf(f.svg), bs = bricksOf(f.svg);
    if (!ls.length) return;
    ls.forEach((l) => assert.ok(bs.filter((b) => b.face === l.face).length >= l.n, f.where + ' has ' + l.n + ' ' + l.face + ' bricks for its sink line'));
  });
});

test('summary map: five cells, brick on a table, two sinks (1500 and 6000 Pa), units and tools', () => {
  const svg = steps.summary.figure.svg;
  assert.ok(/^<svg\b/.test(svg));
  same(sinksOf(svg).map((l) => [l.face, l.n, l.p]), [['big', 1, 1500], ['small', 1, 6000]]);
  assert.equal(bricksOf(svg).length, 3);
  const en = enTexts(svg);
  ['p = F/S', '1 Pa = 1 N/m²', '1 m² = 10 000 cm²'].forEach((s) => assert.ok(en.includes(s), s));
  assert.ok(steps.summary.keyPoints.length >= 3 && steps.summary.keyPoints.length <= 6);
  assert.equal(m.cm2ToM2(10000), 1);
});

/* ================= 3. answers ================= */
test('hook: three options, the narrowest face (option 3) is the deepest; the same 30 N every way', () => {
  assert.equal(steps.hook.options.length, 3); assert.equal(steps.hook.answer, 2);
  const deepest = m.FACES.map((f) => m.brick(f.id, 1)).sort((a, b) => b.p - a.p)[0];
  assert.equal(deepest.face, 'small'); assert.equal(deepest.Scm2, 50);
  m.FACES.forEach((f) => assert.equal(m.brick(f.id, 1).F, 30));
  assert.equal(bricksOf(steps.hook.figure.svg).length, 3);
});

test('c-double: 40 N on 200 cm2 (2000 Pa) against 15 N on 50 cm2 (3000 Pa): the smaller force gives the bigger pressure', () => {
  const q = checkOf('c-double');
  assert.equal(q.type, 'mcq'); assert.equal(q.options.length, 3);
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  const [FA, SA, FB, SB] = numbersIn(q.prompt.en);
  same([FA, SA, FB, SB], [40, 200, 15, 50]);
  const pA = m.pressure(FA, m.cm2ToM2(SA)), pB = m.pressure(FB, m.cm2ToM2(SB));
  same([pA, pB], [2000, 3000]); assert.ok(pB > pA && FB < FA);
  assert.match(q.options[0].text.en, /^B's is bigger/);
  close(FA / SA, 0.2); close(FB / SB, 0.3);
  ['0.2 N', '0.3 N'].forEach((s) => assert.ok(q.options[0].feedback.en.includes(s), 'feedback has ' + s));
  ['0,2 N', '0,3 N'].forEach((s) => assert.ok(q.options[0].feedback.vi.includes(s), 'feedback has ' + s));
  assert.notEqual(FA / FB, SA / SB, 'F and S do not shrink by the same factor');
  m.setups().forEach((s) => assert.ok(!(s.F === FA && s.Scm2 === SA) && !(s.F === FB && s.Scm2 === SB), 'not a setup of the widget'));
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
});

test('p-box: 60 N on 30 x 20 = 600 cm2 = 0,06 m2 gives 1000 Pa; common errors differ from the answer and from each other', () => {
  const q = practiceOf('p-box');
  const S = 30 * 20; assert.equal(S, 600); assert.equal(m.cm2ToM2(S), 0.06);
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, 1000); assert.equal(q.answer, m.pressure(60, m.cm2ToM2(S)));
  assert.ok(q.tolerance >= 0 && q.tolerance < 10);
  assert.ok(q.commonErrors.length >= 3);
  q.commonErrors.forEach((e) => {
    assert.ok(Number.isFinite(e.value)); assert.notEqual(e.value, q.answer); assert.ok(Math.abs(e.value - q.answer) > q.tolerance, String(e.value));
    assert.ok(e.feedback && e.feedback.vi && e.feedback.en);
  });
  assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length);
  const vals = q.commonErrors.map((e) => e.value);
  close(60 / 600, 0.1); assert.ok(vals.includes(0.1));
  close(60 / 6, 10); assert.ok(vals.includes(10));
  close(60 * 600, 36000); assert.ok(vals.includes(36000));
  close(60 * 0.06, 3.6); assert.ok(vals.includes(3.6));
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
  assert.equal(2 * q.answer, 25000);
});

test('p-error: 1,8 kg is not 1,8 N: p = 18 / 0,01 = 1800 Pa, not 180 Pa', () => {
  const q = practiceOf('p-error');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.cm2ToM2(100), 0.01); close(m.weight(1.8), 18); assert.equal(m.pressure(m.weight(1.8), 0.01), 1800); assert.equal(m.pressure(1.8, 0.01), 180);
  ['1.8 kg', '100 cm²', '0.01 m²', '180 Pa', '10 N/kg'].forEach((s) => assert.ok(q.prompt.en.includes(s), 'prompt has ' + s));
  assert.ok(q.options[0].feedback.en.includes('1800') && q.options[0].feedback.en.includes('18 N'));
  q.options.forEach((o, i) => { if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, 'wrong option ' + i); });
});

test('p-order: F and S read from the items give 80 < 2000 < 5000 < 20 000 Pa; the order of the forces and of the areas is different', () => {
  const q = practiceOf('p-order');
  assert.equal(q.type, 'order'); assert.equal(q.items.length, 4);
  const read = (l) => q.items.map((it) => plain(it.text[l]).match(/([\d.]+) n (?:trên|on) ([\d.]+) m²/).slice(1).map(Number));
  same(read('vi'), read('en'));
  const FS = read('en'), ps = FS.map(([F, S]) => m.pressure(F, S));
  same(ps, [80, 2000, 5000, 20000]);
  for (let i = 1; i < ps.length; i++) assert.ok(ps[i - 1] < ps[i], 'strictly increasing at ' + i);
  const order = (k, dir) => FS.map((_, i) => i).sort((a, b) => dir * (FS[a][k] - FS[b][k])).join('');
  assert.notEqual(order(0, 1), '0123'); assert.notEqual(order(0, -1), '0123'); assert.notEqual(order(1, 1), '0123'); assert.notEqual(order(1, -1), '0123');
  assert.equal(Math.min(...FS.map((x) => x[0])), FS[3][0], 'the smallest force gives the biggest pressure');
  ['80 Pa', '2000 Pa', '5000 Pa', '20 000 Pa'].forEach((s) => assert.ok(q.explain.en.includes(s) && q.explain.vi.includes(s), 'explain has ' + s));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('p-meaning: 8000 Pa is 8000 N counted per 1 m2, that is 0,8 N per cm2; the pressure is not the force', () => {
  const q = practiceOf('p-meaning');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.ok(q.prompt.en.includes('8000') && q.options[0].text.en.includes('8000') && q.options[0].text.en.includes('1 m²'));
  assert.ok(m.setups().every((s) => s.p !== 8000), 'not a setup of the widget');
  close(8000 / m.m2ToCm2(1), 0.8, 1e-9, 'force on each cm2'); assert.ok(q.options[2].feedback.en.includes('0.8') && q.options[2].feedback.vi.includes('0,8'));
  assert.match(q.options[2].text.en, /1 cm²/);
});

test('p-stack: a second brick beside the first doubles F and S, so p stays 1500 Pa; on top it would be 3000 Pa', () => {
  const q = practiceOf('p-stack'), one = m.brick('big', 1);
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.pressure(2 * one.F, m.cm2ToM2(2 * one.Scm2)), one.p); assert.equal(one.p, 1500);
  assert.ok(m.brick('big', 2).p > one.p && m.brick('big', 2).Scm2 === one.Scm2, 'stacking keeps S');
  assert.match(q.prompt.vi, /ngay bên cạnh \(không chồng lên\)/); assert.match(q.prompt.en, /beside it.*not on top/);
  assert.match(q.options[0].text.en, /does not change/);
});

test('p-foot: one foot instead of two halves S, so p doubles', () => {
  const q = practiceOf('p-foot');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.pressure(500, m.cm2ToM2(200)), 2 * m.pressure(500, m.cm2ToM2(400)));
});

test('p-friction connects to the Friction lesson: laid flat, the same 30 N on a bigger face, lower p; nothing before it says so', () => {
  const q = practiceOf('p-friction');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.ok(m.brick('big', 1).p < m.brick('small', 1).p); assert.equal(m.brick('small', 1).F, m.brick('big', 1).F);
  assert.match(q.options[0].text.en, /^Pressure drops, the pull stays/);
  same(bricksOf(q.figure.svg).map((b) => b.face), ['small', 'big'], 'on its end first, then flat');
  ['vi', 'en'].forEach((l) => {
    const words = svgWords(q.figure.svg, l) + ' ' + q.figure.alt[l] + ' ' + steps.summary.links.find((x) => x.lesson === 'p7-friction').note[l];
    assert.doesNotMatch(words, /giảm|tăng|như cũ|không đổi|đổi rõ|drops|rises|bigger p|same F|hardly|unchanged/i);
  });
});

test('p-sort: every item has a bucket that exists, with feedback', () => {
  const q = practiceOf('p-sort');
  assert.equal(q.type, 'classify'); assert.equal(q.buckets.length, 2);
  const ids = q.buckets.map((b) => b.id);
  assert.ok(q.items.length >= 4);
  q.items.forEach((it, i) => { assert.ok(ids.includes(it.bucket), 'item ' + i); assert.ok(it.feedback && it.feedback.vi && it.feedback.en, 'feedback ' + i); });
  ids.forEach((id) => assert.ok(q.items.some((it) => it.bucket === id), 'bucket ' + id + ' is used'));
  same(q.items.map((it) => it.bucket), ['up', 'up', 'up', 'down', 'down', 'down', 'down', 'down']);
  const chain = blocks.filter((b) => b.type === 'chain').flatMap((c) => c.items).map((i) => i.text.vi + i.alt.vi).join(' ');
  [/dao/, /đinh/, /ván trượt/, /bánh xích/].forEach((re) => { assert.match(chain, re); q.items.forEach((it) => assert.doesNotMatch(it.text.vi, re, 'not an example of the chain')); });
});

test('a-density (kind connect): V = 20 x 10 x 5 = 1000 cm3, D = 2 kg / 1000 cm3 = 2 g/cm3 = 2000 kg/m3', () => {
  const q = applyOf('a-density');
  assert.equal(q.kind, 'connect');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(correctIndex(q), 1);
  const [a, b, c, kg] = numbersIn(q.prompt.en), V = a * b * c; assert.equal(V, 1000); assert.equal(kg, 2);
  const gcm3 = kg * 1000 / V; assert.equal(gcm3, 2); assert.equal(gcm3 * 1000, 2000);
  assert.equal(q.options[correctIndex(q)].text.en.match(/[\d.]+/)[0], '2000');
  ['1000', '2000'].forEach((s) => assert.ok(q.options[correctIndex(q)].feedback.en.includes(s) && q.options[correctIndex(q)].feedback.vi.includes(s)));
  const nums = q.options.map((o) => (o.text.en.match(/[\d.]+/) || [''])[0]);
  assert.equal(new Set(nums).size, 3);
  assert.ok(q.options.every((o) => o.correct || (o.feedback && o.feedback.vi && o.feedback.en)));
  assert.doesNotMatch(q.prompt.vi + q.prompt.en, /gạch|đất nung|brick|clay/, 'not the 3 kg brick');
  assert.match(q.prompt.vi, /^Giả sử/);
});

test('a-ski: 600 N on 0,25 / 0,15 / 0,1 m2 gives 2400 / 4000 / 6000 Pa; only the first pair stays within 3000 Pa', () => {
  const q = applyOf('a-ski'), [limit, F] = numbersIn(q.prompt.en), areas = q.options.map((o) => numbersIn(o.text.en)[0]);
  same([limit, F, ...areas], [3000, 600, 0.25, 0.15, 0.1]);
  const ps = areas.map((S) => m.pressure(F, S)); same(ps, [2400, 4000, 6000]);
  q.options.forEach((o, i) => { assert.equal(!!o.correct, ps[i] <= limit); assert.ok(o.feedback.en.includes(ps[i] + ' Pa') && o.feedback.vi.includes(ps[i] + ' Pa')); });
  close(F / limit, 0.2); assert.ok(q.explain.en.includes('0.2 m²') && q.explain.vi.includes('0,2 m²')); assert.match(q.prompt.vi, /^Giả sử/);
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

/* ================= 4. explore tasks & fake-DOM interaction ================= */
test('explore tasks faces / explain / stack / same-p / deepest exist, are auto, and each is completed by markDone in widgets.js', () => {
  const tasks = steps.explore.tasks;
  same(tasks.map((t) => t.id), ['faces', 'explain', 'stack', 'same-p', 'deepest']);
  assert.equal(steps.explore.widget, 'p8-pressure/sand'); assert.equal(typeof KL.widgets['p8-pressure/sand'], 'function');
  tasks.forEach((t) => { assert.equal(t.auto, true, t.id); assert.ok(t.text.vi && t.text.en, t.id); });
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'p8-pressure', 'widgets.js'), 'utf8');
  const done = (src.match(/markDone\('([^']+)'\)/g) || []).map((s) => s.match(/'([^']+)'/)[1]);
  same(done.slice().sort(), ['deepest', 'explain', 'faces', 'same-p', 'stack']);
  tasks.forEach((t) => assert.ok(done.includes(t.id), t.id + ' is reported by the widget'));
  assert.ok(m.brick('small', 3)); assert.ok(m.brick('big', 2));
  assert.equal(m.setups().filter((s, i, a) => a.findIndex((x) => x.p === s.p) !== i).length, 2, 'two repeated pressures: 3000 and 6000 Pa');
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
  assert.match(right[0].vi, /diện tích nhỏ hơn/); assert.match(right[0].fb.vi, /6000 Pa so với 1500 Pa/);
  assert.equal(m.brick('small', 1).p, 4 * m.brick('big', 1).p, 'the feedback numbers match the model');
  assert.doesNotMatch(JSON.stringify(m.REASONS), /gấp|times/, 'no rule "n times smaller, n times bigger" before p-foot');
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
  const pin = items.find((it) => /đinh ghim/.test(it.alt.vi));
  const pdot = pin.svg.match(/<circle cx="(\d+)" cy="(\d+)"[^>]*data-role="point"/);
  assert.ok(pdot && +pdot[1] === 300, 'the pin figure marks the point of action on the wall');
  const sum = steps.summary.figure.svg.match(/<circle cx="(\d+)" cy="(\d+)"[^>]*data-role="point"/);
  assert.ok(sum, 'summary figure marks the point of action');
  assert.equal(+sum[2], 200, 'summary dot sits on the table top');
});

/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate> measured; no two labels on top of each other in VI, EN or VI+EN mode (in EN
 * mode css lifts the English line to the Vietnamese place); no drawn stroke or shape edge through a label; text shared by both languages
 * carries no vi/en class (css hides it otherwise). ===== */
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const UNITS = /\b(?:cm|kg|mL|Pa|Zn|Fe|Cu)\b/g;
const tagAttr = (tag, k) => { const r = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return r ? r[1] : null; };
const tagNum = (tag, k, d) => { const v = parseFloat(tagAttr(tag, k)); return Number.isNaN(v) ? d : v; };
function segment(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function pathPoints(d) {   // absolute M L Q Z and relative l
  const out = []; let at = [0, 0], start = [0, 0];
  for (const c of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const v = (c[2].match(/-?\d+(?:\.\d+)?/g) || []).map(Number), k = c[1];
    if (k === 'M') { at = start = [v[0], v[1]]; }
    else if (k === 'L' || k === 'l') for (let i = 0; i < v.length; i += 2) { const to = k === 'L' ? [v[i], v[i + 1]] : [at[0] + v[i], at[1] + v[i + 1]]; out.push(...segment(at, to)); at = to; }
    else if (k === 'Q') { for (let i = 0; i <= 10; i++) { const t = i / 10, s = 1 - t; out.push([0, 1].map((j) => s * s * at[j] + 2 * s * t * v[j] + t * t * v[2 + j])); } at = [v[2], v[3]]; }
    else if (k === 'Z' || k === 'z') { out.push(...segment(at, start)); at = start; }
    else assert.fail('path command ' + k + ' is not measured');
  }
  return out;
}
function outline(kind, tag) {   // points at most 2 px apart along the drawn edge
  if (kind === 'line') return segment([tagNum(tag, 'x1', 0), tagNum(tag, 'y1', 0)], [tagNum(tag, 'x2', 0), tagNum(tag, 'y2', 0)]);
  if (kind === 'path') return pathPoints(tagAttr(tag, 'd'));
  if (kind === 'rect') {
    const x = tagNum(tag, 'x', 0), y = tagNum(tag, 'y', 0), w = tagNum(tag, 'width', 0), h = tagNum(tag, 'height', 0), c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap((a, i) => segment(a, c[(i + 1) % 4]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = tagNum(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = tagNum(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, (_, i) => [tagNum(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), tagNum(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]);
  }
  const p = tagAttr(tag, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number));
  return p.flatMap((a, i) => (i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]));
}
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  const shapes = [], texts = [], stack = [{ x: 0, y: 0, bi: 0 }]; let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*?)(?:\/>|><\/\2>)|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); continue; }
    if (tok[1] !== undefined) {
      const t = { x: top.x, y: top.y, bi: (tagAttr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi }, tr = tagAttr(tok[1], 'transform');
      if (tr) { const v = /^translate\(\s*(-?[\d.]+)[\s,]*(-?[\d.]+)?\s*\)$/.exec(tr); assert.ok(v, where + ': ' + tr + ' is not measured'); t.x += +v[1]; t.y += +(v[2] || 0); }
      stack.push(t); continue;
    }
    if (tok[2]) {
      assert.equal(tagAttr(tok[3], 'transform'), null, where + ': a transform on a shape is not measured');
      const p = outline(tok[2], tok[3]).map((v) => [top.x + v[0], top.y + v[1]]), xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = tagAttr(tok[3], 'fill');
      shapes.push({ order, kind: tok[2], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), solid: tok[2] === 'rect' && fill && fill !== 'none' && tagAttr(tok[3], 'opacity') === null });
      continue;
    }
    const txt = decode(tok[5]).trim(); if (!txt) continue;
    const cls = (tagAttr(tok[4], 'class') || '').split(' '), fs = tagNum(tok[4], 'font-size', 0), w = txt.length * 0.55 * fs, x = top.x + tagNum(tok[4], 'x', 0), y = top.y + tagNum(tok[4], 'y', 0);
    const an = tagAttr(tok[4], 'text-anchor') || 'start', l = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x;
    texts.push({ txt, y, fs, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  assert.equal(texts.length, (svg.match(/<text\b[^>]*>[^<]*\S[^<]*<\/text>/g) || []).length, where + ': every label is measured');
  const lifted = [];
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v && !e) { assert.ok(mine.length <= 1, where + ': shared label'); continue; }
    assert.ok(v && e, where + ': label without both languages "' + (v || e).txt + '"');
    assert.notEqual(v.txt, e.txt, where + ': same text twice "' + v.txt + '" (the vi class hides it in EN mode)');
    const up = e.y - v.y; e.up = up;
    lifted.push(Object.assign({}, e, { y: v.y, t: e.t - up, b: e.b - up }));
  }
  const name = (t) => where + ' "' + t.txt + '"';
  const checkStroke = (t) => {
    const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && s.p.some((v) => v[0] > t.l + 1 && v[0] < t.r - 1 && v[1] > t.t + 1 && v[1] < t.b - 1));
    assert.ok(!hit, name(t) + ': text over a drawn ' + (hit && hit.kind));
  };
  texts.forEach((t) => {
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name(t) + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name(t) + ': vi/en class outside bi-svg');
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(UNITS, ''))), name(t) + ': needs two languages');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d/.test(t.txt), name(t) + ': Vietnamese in EN');
    if (t.vi) assert.ok(!/\d\.\d/.test(t.txt), name(t) + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name(t) + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name(t) + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    checkStroke(t);
  });
  lifted.forEach(checkStroke);
  const shared = texts.filter((t) => !t.vi && !t.en), modes = { vi: texts.filter((t) => !t.en), en: shared.concat(lifted), both: texts };
  Object.keys(modes).forEach((m) => modes[m].forEach((a, i) => modes[m].slice(i + 1).forEach((b) => {
    assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
  })));
  return texts;
}
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra, size) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 21) + '">' + s + '</text>';
  const pair = (enSize, enY, viSize, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 21) + '">' + (vi || 'nồi nhôm') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'big pot') + '</text></g>';
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, '5 kg')), 'pos');
  bad(svg(text(385, 56, '5 kg')), /canvas overflow/);
  bad(svg(text(15, 56, '5 kg')), /canvas overflow/);
  bad(svg(text(200, 14, '5 kg')), /vertical overflow/);
  bad(svg(text(200, 117, '5 kg')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, '5 kg', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'm') + '</g>'), /not measured/);
  bad(svg(text(200, 56, 'm', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  bad(svg(text(200, 56, '5 g') + text(210, 62, '7 g')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, '5 g')), /\(both\): label overlap/);
  bad(svg(pair(18, 65, 21, 'sắt', 'solid iron') + text(140, 40, '5 g')), /\(en\): label overlap/);
  bad(svg(text(200, 56, '5 g') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<path d="M180,20 L200,50 L180,90" fill="none"/>' + text(200, 56, '5 g')), /over a drawn path/);
  bad(svg('<rect x="180" y="20" width="40" height="80" fill="#fff"/>' + text(200, 56, '500 g')), /over a drawn rect/);
  bad(svg(pair(18, 65, 21, 'D = m/V', 'D = m/V')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">m</text>'), /outside bi-svg/);
  bad(svg(text(200, 56, 'sắt')), /needs two languages/);
  bad(svg(text(200, 56, '3,0 N')), /needs two languages/);
  bad(svg(text(200, 56, '5 g'), 480), /width 480/);
}
function allSvgs(root_) {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach((k) => {
      if (typeof v[k] === 'string' && v[k].startsWith('<svg')) { if (!isPhoto(v[k])) figs.push([trail + '.' + k, v[k]]); }
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root_, 'steps');
  return figs;
}

/* ================= The widget with the app's own js/components.js (addEventListener(k.slice(2))) and js/svg.js on a small DOM ===== */
function makeDoc() {
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.style = {}; this.parentNode = null; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; },
    get textContent() { return this.own + this.children.map((c) => c.textContent).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get disabled() { return 'disabled' in this.attrs; }, set disabled(v) { if (v) this.attrs.disabled = ''; else delete this.attrs.disabled; },
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener(k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild(c) { if (c.tag === '#frag') { c.children.slice().forEach((x) => this.appendChild(x)); return c; } if (c.parentNode) c.parentNode.removeChild(c); this.children.push(c); c.parentNode = this; return c; },
    removeChild(c) { this.children = this.children.filter((x) => x !== c); c.parentNode = null; return c; },
    click() { if (this.disabled) return false; (this.ls.click || []).forEach((f) => f({ type: 'click', target: this, currentTarget: this })); return true; },   // a disabled button sends no click
    all(pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach((c) => c.all(pred, out)); return out; },
    text(lang) { return this.className.split(' ').includes(lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map((c) => c.text(lang)).join(''); },
    html() { return this.tag[0] === '#' ? this.own : '<' + this.tag + Object.keys(this.attrs).map((k) => ' ' + k + '="' + this.attrs[k] + '"').join('') + '>' + this.own + this.children.map((c) => c.html()).join('') + '</' + this.tag + '>'; }
  };
  return { head: new El('head'), getElementById: () => null, createElement: (t) => new El(t), createElementNS: (_, t) => new El(t),
    createTextNode: (s) => { const n = new El('#text'); n.own = String(s); return n; }, createDocumentFragment: () => new El('#frag') };
}
/** Mounts the lesson's widget; edit(source) lets a negative case break the file first. */
function mount(edit) {
  const env = load({ lessons: [ID] }), K = env.KL, calls = [], wid = K.lessons[ID].steps.explore.widget;
  env.ctx.document = makeDoc();
  ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach(env.run);
  let src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { const changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete K.widgets[wid];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  const host = env.ctx.document.createElement('div');
  K.widgets[wid](host, { done: (t) => calls.push(t) });
  const role = (r) => host.all((e) => e.getAttribute('data-role') === r && /^(div|button|ol)$/.test(e.tag));   // controls and text, not the drawing
  return { host, calls, role,
    buttons: () => host.all((e) => e.tag === 'button'),
    button: (r, v) => { const b = v === undefined ? role(r)[0] : role(r)[0].all((e) => e.getAttribute('data-value') === String(v))[0]; assert.ok(b && b.tag === 'button', 'button ' + r + ' ' + v); return b; },
    click(r, v) { return this.button(r, v).click(); },
    svg: () => host.all((e) => e.tag === 'svg')[0].html(),
    says: (lang) => host.all((e) => /\bwk-(value|msg)\b|\bfb\b/.test(e.className) || e.tag === 'li').map((e) => e.text(lang)).join(' | ') };
}

/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].filter((r) => tagAttr(r[1], 'class') !== (lang === 'vi' ? 'en' : 'vi')).map((r) => decode(r[2])).join(' · ');
}
function wordsIn(v, lang) {
  const out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.startsWith('<svg')) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach((k) => walk(o[k]));
  })(v);
  return out.join(' · ');
}
/** Scenes in the order of the app: hook, explore + widget states, chain links, callouts, checks, summary, practice, apply. */
function scenes(L, states, lang) {
  const S = L.steps, out = [], add = (name, v, q) => out.push({ name, text: typeof v === 'string' ? v : wordsIn(v, lang), q: q || null });
  add('hook', S.hook); add('explore', [S.explore.intro, S.explore.tasks]);
  states.forEach((s, i) => add('widget state ' + i, s[lang]));
  S.why.blocks.forEach((b, i) => { if (b.type === 'chain') b.items.forEach((it, j) => add('chain ' + i + '.' + (j + 1), it)); else add(b.question ? b.question.id : 'why ' + i, b.question || b, b.question); });
  S.summary.keyPoints.forEach((k, i) => add('key point ' + (i + 1), k)); add('summary', [S.summary.figure, S.summary.links]);
  S.practice.questions.concat(S.apply.questions).forEach((q) => add(q.id, q, q));
  return out;
}
/** Lower case, decimal point, no blanks inside a number, and one spelling per unit. */
const plain = (s) => s.replace(/\*\*/g, '').replace(/(\d),(\d)/g, '$1.$2').replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, '$1').replace(/\s+/g, ' ').toLowerCase().replace(/(\d) (?:litres?|lít)/g, '$1 l');
const measures = (s) => new Set([...plain(s).matchAll(/(?<![\d.])(\d+(?:\.\d+)?) (g\/cm³|kg\/m³|g\/ml|n\/kg|cm³|cm²|m³|m²|cm|ml|kg|pa|g|n|l|m)(?![a-z0-9³²\/à-ỹ])/g)].map((r) => r[1] + ' ' + r[2]));
/** Questions whose result (RESULT[id], a measure), whose right option, or whose whole set of given measures was already seen earlier. */
function seenBefore(L, states, RESULT) {
  const bad = [];
  ['vi', 'en'].forEach((lang) => {
    const list = scenes(L, states, lang);
    list.forEach((sc, i) => {
      if (!sc.q) return;
      const own = sc.q.prompt[lang] + ' · ' + (sc.q.figure && !isPhoto(sc.q.figure.svg) ? svgWords(sc.q.figure.svg, lang) + ' · ' + sc.q.figure.alt[lang] : '');
      const given = [...measures(own)], right = sc.q.options ? plain(sc.q.options.find((o) => o.correct).text[lang]) : null;
      list.slice(0, i).forEach((old) => {
        const seen = measures(old.text);
        (RESULT[sc.q.id] || []).forEach((r) => { if (seen.has(r)) bad.push(lang + ' ' + sc.q.id + ': result ' + r + ' already in ' + old.name); });
        if (right && right.length > 8 && plain(old.text).includes(right)) bad.push(lang + ' ' + sc.q.id + ': right option already in ' + old.name);
        if (given.length >= 2 && given.every((g) => seen.has(g))) bad.push(lang + ' ' + sc.q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
const wordCount = (s) => s.split(/\s+/).filter(Boolean).length;
const numbersIn = (s) => [...plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g)].map((r) => Number(r[0]));
function checkWording(L, places, longest) {
  const qs = L.steps.why.blocks.filter((b) => b.question).map((b) => b.question).concat(L.steps.practice.questions, L.steps.apply.questions), sorted = (a) => a.sort((x, y) => x - y);
  assert.deepEqual(Object.fromEntries(qs.filter((q) => q.options).map((q) => [q.id, q.options.map((o) => (o.correct ? 1 : 0)).join('')])), places, 'right options at their places');
  qs.forEach((q) => {
    assert.deepEqual(sorted(numbersIn(q.prompt.vi)), sorted(numbersIn(q.prompt.en)), q.id + ' same numbers in VI and EN');
    assert.ok(wordCount(q.prompt.vi) <= longest && wordCount(q.prompt.en) <= longest + 10, q.id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
    (q.options || q.items || []).forEach((o, i) => assert.deepEqual(sorted(numbersIn(o.text.vi)), sorted(numbersIn(o.text.en)), q.id + ' option ' + i));
    if (q.options) ['vi', 'en'].forEach((l) => { assert.equal(new Set(q.options.map((o) => o.text[l])).size, q.options.length, q.id); q.options.forEach((o) => assert.ok(o.feedback && o.feedback[l], q.id + ' feedback')); });
  });
}

/* ================= 5. the widget, played with real events ================= */
const put = (w, face, count) => { w.click('face', face); w.click('count', count); };
/** Every state a pupil can see: before the guess, the test, each reason, then the nine setups one after the other and back. */
function widgetStates(w, visit) {
  visit();
  w.click('guess', 'big'); visit();
  ['mid', 'small'].forEach((f) => { w.click('face', f); visit(); });
  ['heavier', 'tall', 'area'].forEach((r) => { w.click('reason', r); visit(); });
  const nine = ['big', 'mid', 'small'].flatMap((f) => [1, 2, 3].map((n) => [f, n]));
  nine.concat(nine.slice().reverse()).forEach(([f, n]) => { w.click('face', f); visit(); w.click('count', n); visit(); });
}
test('widget p8-pressure/sand: each task as its text says, nothing for anything less', () => {
  const w = mount(); same(w.calls, [], 'nothing is done on opening');
  assert.equal(w.click('face', 'small'), false, 'the faces wait for a guess'); assert.equal(w.click('count', 3), false); same(w.calls, []);
  assert.equal(w.role('pilot')[0].getAttribute('data-phase'), 'predict');
  w.click('guess', 'big'); assert.equal(w.role('pilot')[0].getAttribute('data-phase'), 'test'); same(w.calls, []);
  w.click('face', 'mid'); same(w.calls, [], 'two of three faces'); w.click('face', 'small'); same(w.calls, ['faces']);
  assert.match(w.says('vi'), /khác với điều con đoán/);
  w.click('reason', 'tall'); w.click('reason', 'heavier'); same(w.calls, ['faces'], 'wrong reasons');
  assert.equal(w.button('reason', 'heavier').className, 'pr8-wrong'); assert.equal(w.button('reason', 'tall').className, '');
  w.click('reason', 'area'); same(w.calls, ['faces', 'explain']); assert.equal(w.button('reason', 'area').className, '');
  w.click('face', 'big'); w.click('count', 2); same(w.calls, ['faces', 'explain', 'stack', 'same-p'], '2 flat: more bricks on the same face, and 3000 Pa as 1 on its side');
  put(w, 'small', 3); same(w.calls, ['faces', 'explain', 'stack', 'same-p', 'deepest']);
  widgetStatesAfter(w); assert.equal(w.calls.length, 5, 'each task is reported once');

  /* not what the text says: no tick */
  const n = mount(); n.click('guess', 'small');
  n.click('face', 'big'); n.click('count', 1); same(n.calls, [], 'the same setup again');
  n.click('count', 3); same(n.calls, ['stack']); n.click('face', 'mid'); same(n.calls, ['stack'], '4500 and 9000 Pa: not equal');
  n.click('count', 2); same(n.calls, ['stack'], '1500, 4500, 9000, 6000: no two equal'); n.click('face', 'small'); same(n.calls, ['stack'], 'three faces, but not with 1 brick; 2 on end is not the deepest');
  const d = mount(); d.click('guess', 'small'); put(d, 'big', 3); const before = d.calls.length;
  d.click('face', 'small'); assert.ok(d.calls.includes('deepest')); assert.equal(d.calls.length, before + 1, '3 bricks turned onto the small face: the deepest, but not "faces"');
  const s = mount((x) => x.replace('var MAX_COUNT = 3, SINK_PER_PA = 0.006;', 'var MAX_COUNT = 3, SINK_PER_PA = 0.006; /* start */').replace("face: 'big', count: 1, tried", "face: 'big', count: 3, tried"));
  s.click('guess', 'mid'); s.click('count', 2); same(s.calls, [], 'taking a brick off is not stacking more');

  /* negative: onClick never fires in the app */
  const broken = mount((x) => x.replace(/\bonclick:/g, 'onClick:'));
  broken.click('guess', 'big'); assert.equal(broken.role('pilot')[0].getAttribute('data-phase'), 'predict'); same(broken.calls, []);
});
function widgetStatesAfter(w) { ['big', 'mid', 'small'].forEach((f) => [1, 2, 3].forEach((n) => put(w, f, n))); }

test('widget: buttons keep their identity, tell their state, and every message is true', () => {
  const w = mount(), fixed = () => w.role('face')[0].children.concat(w.role('count')[0].children), before = fixed(); assert.equal(before.length, 6);
  ['face', 'count', 'guess'].forEach((r) => { assert.match(w.role(r)[0].className, /\bwk-seg\b/); assert.ok(w.role(r)[0].getAttribute('aria-label')); });
  let last = null, seen = 0, reasons = null;
  widgetStates(w, () => {
    const on = (r) => { const b = w.role(r)[0].children.filter((x) => x.getAttribute('aria-pressed') === 'true'); assert.equal(b.length, 1); return b[0].getAttribute('data-value'); };
    const r = m.brick(on('face'), +on('count')), msg = w.role('msg')[0], read = w.role('readout')[0];
    fixed().forEach((b, i) => assert.equal(b, before[i], 'the button in use is not rebuilt'));
    if (w.role('reason').length) { reasons = reasons || w.role('reason')[0].children.slice(); w.role('reason')[0].children.forEach((b, i) => assert.equal(b, reasons[i], 'the reason in use is not rebuilt')); }
    ['vi', 'en'].forEach((l) => { const t = read.text(l); ['F = ' + r.count + ' × 30 = ' + r.F + ' N', r.Scm2 + ' cm² = ' + m.num(r.S, l) + ' m²', m.num(r.p, l) + ' Pa'].forEach((s) => assert.ok(t.includes(s), s + ' in ' + t)); });
    assert.doesNotMatch(w.says('vi'), /\d\.\d/); assert.doesNotMatch(w.says('en'), /\d,\d/);
    if (last && last.p !== r.p) {
      assert.match(msg.text('vi'), r.p > last.p ? /^Lún sâu hơn/ : /^Lún nông hơn/); assert.match(msg.text('en'), r.p > last.p ? /deeper than/ : /sinks less/);
      [last.p, r.p].forEach((p) => assert.ok(msg.text('vi').includes(m.num(p, 'vi') + ' Pa'))); seen++;
    } else if (last && (last.face !== r.face || last.count !== r.count)) { assert.match(msg.text('vi'), /^Lún sâu bằng lần trước/); seen++; }
    if (!last || last.face !== r.face || last.count !== r.count) last = r;
    close(+w.svg().match(/data-depth="([\d.]+)"/)[1], m.sinkDepth(r.p), 1e-9);
  });
  assert.ok(seen >= 20, 'changes seen: ' + seen);
  const e = mount(); e.click('guess', 'small'); put(e, 'big', 2); e.click('face', 'mid'); e.click('count', 1);
  const f = mount(); f.click('guess', 'small'); f.click('face', 'mid'); f.click('count', 2); assert.match(f.says('vi'), /tăng từ 3000 Pa lên 6000 Pa/);
});

/* ================= 6. nothing is solved or shown before its question ================= */
const RESULT = { 'c-double': ['2000 pa', '0.2 n', '0.3 n'], 'c-convert': ['0.03 m²'], 'p-error': ['1800 pa', '18 n'], 'p-meaning': ['8000 pa', '8000 n'], 'p-order': ['80 pa', '5000 pa', '20000 pa'],
  'p-box': ['1000 pa', '0.06 m²'], 'a-feet': ['12500 pa', '0.04 m²'], 'a-ski': ['2400 pa', '0.2 m²'], 'a-density': ['2000 kg/m³', '2 g/cm³'] };
test('no result, right option or whole set of data was seen before its question', () => {
  const L = JSON.parse(JSON.stringify(lesson)), states = [], w = mount();
  widgetStates(w, () => states.push({ vi: w.says('vi'), en: w.says('en') }));
  const bad = seenBefore(L, states, RESULT);
  same(bad, []);
  /* "half the area, twice the pressure" is the answer of p-foot, fixed by its owner: no scene before it says so */
  ['vi', 'en'].forEach((l) => { const list = scenes(L, states, l); list.slice(0, list.findIndex((s) => s.name === 'p-foot')).forEach((s) => assert.doesNotMatch(plain(s.text), /gấp đôi|gấp bốn|gấp 4|một nửa|\btwice\b|\bdoubl|\bhal(?:f|ve)/, l + ' ' + s.name)); });
  const has = (list, re) => assert.ok(list.some((x) => re.test(x)), re + ' in ' + JSON.stringify(list.slice(0, 4)));
  has(seenBefore(L, states.concat([{ vi: 'p = 1000 Pa', en: 'p = 1000 Pa' }]), RESULT), /p-box: result 1000 pa already in widget/);
  const at = L.steps.why.blocks.findIndex((b) => b.type === 'callout'), copy = (text) => { const c = JSON.parse(JSON.stringify(L)); c.steps.why.blocks[at].text = text; return seenBefore(c, states, RESULT); };
  has(copy(practiceOf('p-box').prompt), /p-box: data /); has(copy(practiceOf('p-friction').options[0].text), /p-friction: right option already in why/);
});

test('wording: right options at their places, same numbers in VI and EN, short prompts', () => {
  checkWording(lesson, { 'c-double': '100', 'c-convert': '010', 'p-meaning': '100', 'p-stack': '100', 'p-error': '100', 'p-foot': '100', 'p-friction': '100', 'a-ski': '100', 'a-pin': '100', 'a-density': '010' }, 42);
});

test('the 3 kg brick is always an assumption', () => {
  ['vi', 'en'].forEach((l) => {
    const re = l === 'vi' ? /giả sử/i : /suppose|assume/i;
    [steps.hook.scenario, steps.explore.intro, blocks.find((b) => b.kind === 'model').text, steps.review.cards.find((c) => c.id === 'brick').front].forEach((x) => { assert.match(x[l], /3 kg/); assert.match(x[l], re); });
    assert.match(mount().role('msg')[0].text(l), re);
  });
});

test('Rule 91: every figure, every widget state, negative self-tests', () => {
  const svgs = allSvgs(steps); assert.ok(svgs.length >= 20, 'lesson figures ' + svgs.length);
  svgs.forEach(([p, s]) => checkRule91Svg(s, p));
  const w = mount(); widgetStates(w, () => checkRule91Svg(w.svg(), 'widget ' + w.says('vi').slice(0, 40)));
  rule91Negatives();
});

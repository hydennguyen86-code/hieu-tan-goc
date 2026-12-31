/* [Qoder] Model + answer cross-checks for the rational-numbers lab (lessons/m7-rational). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m7-rational'] });
const m = KL.widgets['m7-rational/line'].model;
const L = KL.lessons['m7-rational'];
const close = (a, b, eps) => assert.ok(Math.abs(a - b) < (eps || 1e-9), a + ' != ' + b);
const plain = (x) => JSON.parse(JSON.stringify(x));
const step = (n, d) => (n * 6) / d;           // value n/d expressed in sixths

test('model: frac reduces step/6 to lowest terms and fracStr drops /1', () => {
  assert.deepEqual(plain(m.frac(-9)), { n: -3, d: 2 });       // -9/6 = -3/2
  assert.equal(m.fracStr(-9), '-3/2');
  assert.equal(m.fracStr(12), '2');                    // 12/6 = 2
  assert.equal(m.fracStr(3), '1/2');
  assert.equal(m.fracStr(2), '1/3');
  assert.equal(m.fracStr(5), '5/6');
});

test('model: decText is exact for halves/integers, approximated otherwise', () => {
  assert.equal(m.decText(-12).vi, '-2');               // -2 exact
  assert.equal(m.decText(3).vi, '0,5');                // 1/2 exact
  assert.equal(m.decText(3).en, '0.5');
  assert.equal(m.decText(2).vi, '~ 0,33');             // 1/3 approx
  assert.equal(m.decText(-9).vi, '-1,5');
});

test('model: cmp, opposite, add/sub and the mirror invariant', () => {
  assert.equal(m.cmp(-9, -12), 1);                     // -3/2 > -2
  assert.equal(m.cmp(3, 2), 1);                        // 1/2 > 1/3
  assert.equal(m.cmp(6, 6), 0);
  assert.equal(m.opposite(-9), 9);
  assert.equal(m.add(-12, 30), 18);                    // -2 + 5 = 3
  assert.equal(m.sub(18, 30), -12);
  for (let s = -30; s <= 30; s++) {
    assert.equal(m.add(s, m.opposite(s)), 0);          // a + (-a) = 0
    assert.equal(m.dec(m.opposite(s)), -m.dec(s));     // same distance to 0
  }
});

test('model: walkable bounds and the addition equation in sixths', () => {
  assert.ok(m.walkable(-12, 30));                      // lands at 3 (18 steps)
  assert.ok(!m.walkable(24, 12));                      // 6 > 5
  const eq = m.equation(3, 2);                         // 1/2 + 1/3
  assert.equal(eq.a, '1/2'); assert.equal(eq.b, '1/3');
  assert.equal(eq.a6, '3/6'); assert.equal(eq.b6, '2/6');
  assert.equal(eq.c, '5/6');
});

/* ---- cross-check every answer number in the lesson ---- */
const P = {}; L.steps.practice.questions.forEach((q) => { P[q.id] = q; });
const A = {}; L.steps.apply.questions.forEach((q) => { A[q.id] = q; });
const C = {}; L.steps.why.blocks.forEach((b) => { if (b.type === 'check') C[b.question.id] = b.question; });
const correct = (q) => q.options.findIndex((o) => o.correct);

test('hook: -2 + 5 = 3 (answer index 1)', () => {
  close(m.dec(m.add(-12, 30)), 3);
  assert.equal(L.steps.hook.answer, 1);
});

test('check c-place: -3/2 sits between -2 and -1', () => {
  const v = m.dec(step(-3, 2));
  assert.ok(v > -2 && v < -1);
  assert.equal(correct(C['c-place']), 0);
});

test('check c-compare: -2/3 > -3/4 via -8/12 > -9/12', () => {
  assert.ok(step(-2, 3) > step(-3, 4));                // -8 > -9 in twelfths
  assert.equal(correct(C['c-compare']), 0);
});

test('check c-mult: 1/2 x 1/3 = 1/6 (1 cell of 6)', () => {
  close((1 / 2) * (1 / 3), 1 / 6);
  assert.equal(correct(C['c-mult']), 0);
});

test('practice p-temp: -3 + 5 = 2; common errors are -8, -2 and 8', () => {
  close(m.dec(m.add(step(-3, 1), step(5, 1))), 2);
  assert.equal(P['p-temp'].answer, 2);
  assert.deepEqual(plain(P['p-temp'].commonErrors.map((e) => e.value)).sort((a, b) => a - b), [-8, -2, 8]);
});

test('practice p-water: -1.25 + 3/4 = -1/2 -> 0.5 below the mark', () => {
  close(m.dec(m.add(step(-5, 4), step(3, 4))), -0.5);
  close(-1.25 + 0.75, -0.5);
  assert.equal(P['p-water'].answer, 0.5);
  assert.deepEqual(plain(P['p-water'].commonErrors.map((e) => e.value)).sort((a, b) => a - b), [-0.5, 2]);
});

test('apply a-mixed: -1 1/2 = -(1 + 1/2) = -3/2, between -2 and -1', () => {
  const v = -(1 + 1 / 2);
  close(v, -3 / 2);
  assert.ok(v > -2 && v < -1);
  assert.equal(correct(A['a-mixed']), 0);
});

test('practice p-sign: (-2/3) x (-3/4) = +1/2 (positive)', () => {
  close((-2 / 3) * (-3 / 4), 1 / 2);
  assert.equal(correct(P['p-sign']), 0);
});

test('practice p-div: 3/4 : 2/3 = 9/8 > 3/4 (grows)', () => {
  const r = (3 / 4) / (2 / 3);
  close(r, 9 / 8); assert.ok(r > 3 / 4);
  assert.equal(correct(P['p-div']), 0);
});

test('practice p-error: 1/2 + 1/3 = 5/6, not 2/5', () => {
  close(1 / 2 + 1 / 3, 5 / 6);
  assert.ok(2 / 5 < 1 / 2);                            // the absurd-method check
  assert.equal(correct(P['p-error']), 0);
});

test('practice p-whatif: -1/2 + a negative lands left of -1/2', () => {
  assert.ok(m.dec(m.add(step(-1, 2), step(-1, 4))) < -0.5);
  assert.equal(correct(P['p-whatif']), 0);
});

test('practice p-order: written smallest to largest is strictly increasing', () => {
  const vals = [-3 / 2, -5 / 6, 0, 1 / 4, 2 / 3];
  for (let i = 1; i < vals.length; i++) assert.ok(vals[i - 1] < vals[i]);
  assert.equal(P['p-order'].items.length, vals.length);
});

test('practice p-classify: every item lands in its declared bucket', () => {
  const items = { '-5/4': -5 / 4, '-2/3': -2 / 3, '0.3': 0.3, '-0.9': -0.9, '7/2': 7 / 2, '-3/2': -3 / 2 };
  const bucketOf = (v) => (v < -1 ? 'lt' : v <= 0 ? 'mid' : 'gt');
  P['p-classify'].items.forEach((it) => {
    const v = items[it.text.en.replace('−', '-')];
    assert.equal(it.bucket, bucketOf(v), it.text.en + ' = ' + v);
  });
});

test('apply a-bank: 200 - 250 = -50', () => {
  assert.equal(200 - 250, -50);
  assert.equal(correct(A['a-bank']), 0);
});

test('apply a-flood: -1/2 + 3/4 = +1/4 (above the mark)', () => {
  close(-1 / 2 + 3 / 4, 1 / 4);
  assert.equal(correct(A['a-flood']), 0);
});

test('apply a-temp: -4 < -1 < 12, Mau Son coldest', () => {
  assert.ok(-4 < -1 && -1 < 12);
  assert.equal(correct(A['a-temp']), 0);
});

test('apply a-cups: (3/2) : (1/4) = 6; common errors 0.375 and 1.25', () => {
  close((3 / 2) / (1 / 4), 6);
  assert.equal(A['a-cups'].answer, 6);
  assert.deepEqual(plain(A['a-cups'].commonErrors.map((e) => e.value)).sort((a, b) => a - b), [0.375, 1.25]);
});

test('mission numbers: 4 - (-18) = 22 and -18 - 3 = -21', () => {
  assert.equal(4 - (-18), 22);
  assert.equal(-18 - 3, -21);
});
/* ---- open-source ideas, batch 1 (07/12/2026): adding is joining arrows on the number line ---- */
const blocks = L.steps.why.blocks;
const arrowFig = blocks.find((b) => b.type === 'figure' && b.id === 'm7-rat-arrow-add');
const resultX = (svg) => { const m = svg.match(/<circle class="result" data-v="([^"]+)" cx="([^"]+)"/); assert.ok(m, 'result point missing'); return { v: +m[1], x: +m[2] }; };

test('new ids exist: m7-rat-arrow-add (figure), m7-rat-whatif-neg and m7-rat-err-negfrac (checks)', () => {
  assert.ok(arrowFig, 'figure m7-rat-arrow-add');
  assert.ok(C['m7-rat-whatif-neg'] && C['m7-rat-err-negfrac']);
  assert.equal(C['m7-rat-whatif-neg'].kind, 'what-if');
  assert.equal(C['m7-rat-err-negfrac'].kind, 'find-error');
  assert.ok(blocks.length <= 14, 'why step has ' + blocks.length + ' blocks');
});

test('new mcqs have exactly one correct option (the first)', () => {
  ['m7-rat-whatif-neg', 'm7-rat-err-negfrac'].forEach((id) => {
    assert.equal(C[id].options.filter((o) => o.correct).length, 1, id);
    assert.equal(correct(C[id]), 0, id);
  });
});

test('independent arithmetic behind the new items', () => {
  assert.equal(-2 + 5, 3);
  assert.equal(-2 + (-5), -7);
  close(-1 / 2 + 1 / 3, -1 / 6);
  assert.ok(-1 / 2 + 1 / 3 > -1 && -1 / 2 + 1 / 3 < 0);       // between -1 and 0
  close(-3 / 4 + 1 / 2, -1 / 4);
  close(-3 / 4 + 2 / 4, -1 / 4);                              // common denominator 4
  close((-3 + 1) / (4 + 2), -1 / 3);                          // Minh's -2/6 is a different number
  assert.ok(Math.abs((-3 + 1) / (4 + 2) - (-1 / 4)) > 0.05);
  // the widget model agrees (sixths): -2 + 5 and -2 + (-5)
  close(m.dec(m.add(step(-2, 1), step(5, 1))), 3);
  close(m.dec(m.add(step(-2, 1), step(-5, 1))), -7);
});

test('result points in the new pictures sit at the right x on their number lines', () => {
  const a = resultX(arrowFig.svg);                            // -4..5 from x=40 to 364: 36 px per unit, 0 at 184
  assert.equal(a.v, 3); close(a.x, 184 + 36 * 3, 0.06);
  assert.ok(/−2 \+ 5 = 3/.test(arrowFig.svg));
  const n = resultX(C['m7-rat-whatif-neg'].figure.svg);       // -8..2 from x=68 to 368: 30 px per unit, 0 at 308
  assert.equal(n.v, -7); close(n.x, 98, 0.06);
  assert.ok(!/>−7</.test(C['m7-rat-whatif-neg'].figure.svg), '-7 must stay unlabelled for the child to predict');
  const f = resultX(C['m7-rat-err-negfrac'].figure.svg);      // -1..0 from x=56 to 344: 72 px per quarter
  close(f.v, -1 / 4); close(f.x, 272, 0.06);
  assert.ok(/−3\/4 \+ 1\/2 ≠ −2\/6/.test(C['m7-rat-err-negfrac'].figure.svg));
});

test('luật 91: chữ trong khung SVG vừa bề rộng ô và cỡ chữ >= 18', () => {
  assert.equal(L.version, 6);
  const svgs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push({ path: p, svg: o.svg });
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '.' + k); });
  })(L.steps, 'steps');
  const attr = (tag, k) => { const mm = tag.match(new RegExp('\\b' + k + '="([^"]+)"')); return mm ? mm[1] : null; };
  const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  svgs.forEach(({ path: p, svg }) => {
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((r) => ({
      x: Number(attr(r[0], 'x')), y: Number(attr(r[0], 'y')),
      w: Number(attr(r[0], 'width')), h: Number(attr(r[0], 'height'))
    })).filter((r) => Number.isFinite(r.x) && Number.isFinite(r.y) && r.w >= 80 && r.w < 395 && r.h >= 36);
    for (const tm of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = tm[1], txt = decode(tm[2]).trim();
      if (!txt) continue;
      const fs = Number(attr(attrs, 'font-size'));
      const x = Number(attr(attrs, 'x')), y = Number(attr(attrs, 'y'));
      const isEn = /\bclass="[^"]*\ben\b/.test(attrs);
      if (!isEn && Number.isFinite(fs)) assert.ok(fs >= 18, p + ' font-size ' + fs + ' < 18: ' + txt);
      if (!Number.isFinite(fs) || !Number.isFinite(x) || !Number.isFinite(y)) continue;
      const host = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
        .sort((a, b) => a.w - b.w)[0];
      if (!host) continue;
      const est = txt.length * 0.55 * fs;
      assert.ok(est < host.w - 16, p + ': "' + txt + '" (' + est.toFixed(1) + 'px) tràn khung rộng ' + host.w + 'px');
    }
  });
});

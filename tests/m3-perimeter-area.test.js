/* [Sonnet-B] Pure model of the m3-perimeter-area rect-lab widget. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m3-mul-div', 'm3-perimeter-area'] });
const m = KL.widgets['m3-perimeter-area/rect-lab'].model;

test('perimeter and area for every size 1..10', () => {
  for (let w = 1; w <= 10; w++) for (let h = 1; h <= 10; h++) {
    assert.equal(m.perimeter(w, h), 2 * w + 2 * h);
    assert.equal(m.perimeter(w, h), m.borderEdges(w, h));
    assert.equal(m.area(w, h), w * h);
    assert.equal(m.cells(w, h).length, m.area(w, h), 'counting the squares gives the area');
    assert.equal(m.perimeter(w, h), m.perimeter(h, w));
    assert.equal(m.area(w, h), m.area(h, w));
  }
});

test('a square is a rectangle: perimeter 4s and area s x s', () => {
  for (let s = 1; s <= 10; s++) { assert.ok(m.isSquare(s, s)); assert.equal(m.perimeter(s, s), 4 * s); assert.equal(m.area(s, s), s * s); }
  assert.equal(m.isSquare(4, 3), false);
});

test('the 12 cm rope: same perimeter, different areas, the square is biggest', () => {
  const shapes = m.sameBorder(12);
  assert.equal(JSON.stringify(shapes.map((s) => [s.w, s.h, s.area])), JSON.stringify([[1, 5, 5], [2, 4, 8], [3, 3, 9]]));
  shapes.forEach((s) => assert.equal(m.perimeter(s.w, s.h), 12));
  assert.equal(new Set(shapes.map((s) => s.area)).size, shapes.length);
  assert.equal(JSON.stringify(m.ropeWidths()), '[1,2,3,4,5]');
  // for every even perimeter the squarest shape has the largest area
  for (let P = 4; P <= 20; P += 2) {
    const sh = m.sameBorder(P), best = sh.reduce((a, b) => (b.area > a.area ? b : a));
    assert.ok(Math.abs(best.w - best.h) <= 1, 'P=' + P);
  }
});

test('the reverse misconception: a bigger perimeter does not always mean a bigger area', () => {
  assert.ok(m.perimeter(1, 7) > m.perimeter(3, 3));
  assert.ok(m.area(1, 7) < m.area(3, 3));
});

test('same area, different perimeter', () => {
  const s = m.sameArea(12);
  assert.ok(s.length >= 2);
  s.forEach((x) => assert.equal(m.area(x.w, x.h), 12));
  assert.ok(new Set(s.map((x) => x.perimeter)).size > 1);
});

test('lesson worked numbers', () => {
  assert.equal(m.perimeter(4, 3), 14); assert.equal(m.area(4, 3), 12);
  assert.equal(m.perimeter(8, 3), 22); assert.equal(m.area(8, 3), 24);
  assert.equal(m.perimeter(6, 6), 24); assert.equal(m.area(6, 6), 36);
  assert.equal(m.perimeter(5, 2), 14); assert.equal(m.perimeter(7, 3), 20); assert.equal(m.perimeter(20, 10), 60);
  assert.equal(m.area(6, 2), 12); assert.equal(m.area(3, 2) * 2, m.area(6, 2));
});

/* Ideas added 08/12/2026 (IM K-5 grade 3, idea only; see docs/spec-lop3/m3-perimeter-area.md). */
const lesson = KL.lessons['m3-perimeter-area'];
const S = lesson.steps;
const VI_MARKS = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

test('open-source batch 2: version, places, caps', () => {
  assert.equal(lesson.version, 10);
  const b = S.why.blocks;
  assert.ok(b.length <= 14);
  const i = b.findIndex((x) => x.id === 'm3-pa-same-area-diff-peri');
  assert.ok(i > 0 && b[i].type === 'figure');
  assert.equal(b[i - 1].type, 'chain');
  assert.match(b[i + 1].text.vi, /12 cm²/);
  assert.equal(S.practice.questions.length, 8);
  const a = S.apply.questions.map((q) => q.id);
  assert.equal(a.length, 6);   // + the own-words question (type 'open') added last
  assert.equal(a[5], 'a-own');
  assert.equal(a[a.indexOf('m3-pa-apply-cardboard') - 1], 'a-garden');
  ['a-garden', 'a-fence', 'a-tiles', 'a-units'].forEach((id) => assert.ok(a.includes(id), id));
});

test('open-source batch 2: numbers match, one right answer, labels big', () => {
  assert.equal(m.area(2, 6), 12); assert.equal(m.area(3, 4), 12);
  assert.equal(m.perimeter(2, 6), 16); assert.equal(m.perimeter(3, 4), 14);
  const q = S.apply.questions.find((x) => x.id === 'm3-pa-apply-cardboard');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.match(q.options.find((o) => o.correct).text.vi, /Tấm B/);
  assert.ok(!/m²/.test(q.prompt.vi.replace(/cm²/g, '')), 'grade 3: cm² only');
  const fig = S.why.blocks.find((x) => x.id === 'm3-pa-same-area-diff-peri');
  [fig.svg, q.figure.svg].forEach((svg) => {
    const sizes = [...svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)].map((x) => +x[1]);
    assert.ok(sizes.length >= 2 && sizes.every((s) => s >= 22), 'sizes ' + sizes);
    assert.equal((svg.match(/width="22" height="22"|width="26" height="26"/g) || []).length, 24, '12 + 12 squares');
  });
  [fig.alt.en, fig.caption.en, q.prompt.en, q.figure.alt.en].concat(q.options.map((o) => o.feedback.en)).forEach((e) => assert.ok(!VI_MARKS.test(e), e));
});

test('luật 91: mọi chữ nằm trong ô chữ nhật SVG đều vừa bề rộng ô', () => {
  const svgs = [];
  (function walk(v, p) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push({ p, svg: v.svg });
    Object.keys(v).forEach((k) => walk(v[k], p + '.' + k));
  })(lesson, 'lesson');
  assert.ok(svgs.length > 0);
  const num = (tag, k) => { const mm = tag.match(new RegExp(k + '="([\\d.]+)"')); return mm ? +mm[1] : null; };
  const bad = [];
  svgs.forEach(({ p, svg }) => {
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((x) => ({
      x: num(x[0], 'x') || 0, y: num(x[0], 'y') || 0, w: num(x[0], 'width') || 0, h: num(x[0], 'height') || 0,
      fill: (x[0].match(/fill="([^"]+)"/) || [])[1] || ''
    })).filter((r) => r.w > 0 && r.h > 0 && r.w < 380 && r.fill !== 'none');
    [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].forEach((x) => {
      const attrs = x[1], txt = x[2].trim();
      if (!txt) return;
      const tx = num(attrs, 'x'), ty = num(attrs, 'y'), fs = num(attrs, 'font-size');
      if (tx === null || ty === null || fs === null) return;
      const isEn = /\bclass="[^"]*\ben\b/.test(attrs);
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h)
        .sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if (!box) return;
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= box.w - 16) bad.push(p + ': "' + txt + '" est=' + est.toFixed(1) + ' >= ' + (box.w - 16));
    });
  });
  assert.deepEqual(bad, [], bad.join('\n'));
});

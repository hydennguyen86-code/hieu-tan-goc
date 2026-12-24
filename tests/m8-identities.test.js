/* Pure model, drawn-to-scale figures and answer consistency for the m8-identities lesson.
 * No Vietnamese wording is checked here: only numbers, structure and answers. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m8-identities'] });
const m = KL.widgets['m8-identities/square-lab'].model;
const lesson = KL.lessons['m8-identities'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const chains = () => blocks.filter((b) => b.type === 'chain');
/* arrays made inside the vm context are from another realm: compare them as plain JSON */
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const MINUS = '−';

/* ---- tiny polynomial algebra in x: array of coefficients, index = power ---- */
const padd = (p, q) => Array.from({ length: Math.max(p.length, q.length) }, (_, i) => (p[i] || 0) + (q[i] || 0));
const pmul = (p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => { r[i + j] += a * b; })); return r; };
const trim = (p) => { const r = p.slice(); while (r.length > 1 && r[r.length - 1] === 0) r.pop(); return r; };
const peval = (p, x) => p.reduce((t, c, i) => t + c * Math.pow(x, i), 0);
/** Read an answer text like "x² − 6x + 9" or "4x² − 4x + 1" into coefficients (null if it is not of that shape). */
function parsePoly(text) {
  const s = text.replace(/\s+/g, '').replace(new RegExp(MINUS, 'g'), '-');
  const terms = s.match(/[+-]?[^+-]+/g);
  if (!terms || terms.join('') !== s) return null;
  const p = [0, 0, 0];
  for (const t of terms) {
    const mm = t.match(/^([+-]?)(\d*)(?:x(²)?)?$/);
    if (!mm || t === '+' || t === '-') return null;
    const sign = mm[1] === '-' ? -1 : 1;
    const hasX = /x/.test(t);
    const coef = mm[2] === '' ? 1 : parseInt(mm[2], 10);
    const pow = !hasX ? 0 : mm[3] ? 2 : 1;
    p[pow] += sign * coef;
  }
  return p;
}
const correctOption = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has exactly one correct option'); return c[0]; };
const polyOf = (opt) => parsePoly(opt.text.en);

/* ================= 1. the pure model ================= */
test('check: both sides are equal for a in -6..9, b in -5..5, for plus, minus and diff', () => {
  for (let a = -6; a <= 9; a++) for (let b = -5; b <= 5; b++) {
    for (const kind of ['plus', 'minus', 'diff']) {
      const c = m.check(a, b, kind);
      assert.equal(c.equal, true, kind + ' ' + a + ',' + b);
      assert.ok(c.left === c.right, kind + ' ' + a + ',' + b);
      assert.equal(c.kind, kind);
    }
    assert.equal(m.check(a, b, 'plus').left, (a + b) * (a + b));
    assert.equal(m.check(a, b, 'minus').left, (a - b) * (a - b));
    assert.equal(m.check(a, b, 'diff').left, a * a - b * b);
    assert.equal(m.check(a, b).kind, 'plus', 'default kind is plus');
  }
});

test('check: the wrong version differs from the right one whenever a and b are not 0', () => {
  for (let a = -6; a <= 9; a++) for (let b = -5; b <= 5; b++) {
    if (a === 0 || b === 0) continue;
    for (const kind of ['plus', 'minus']) {
      if (kind === 'minus' && a === b) continue;   // (a - a)^2 = 0 = a^2 - a^2 is a true coincidence, not a bug
      const c = m.check(a, b, kind);
      // (a ± b)^2 and a^2 ± b^2 differ by exactly the middle term 2ab (with its sign)
      assert.notEqual(c.naive, c.left, kind + ' ' + a + ',' + b);
      assert.equal(c.naiveEqual, false, kind + ' ' + a + ',' + b);
    }
    // for the difference of squares the usual mix-up is (a - b)^2; it equals a^2 - b^2 only when 2b(b - a) = 0, i.e. never for a, b != 0 and a != b
    const d = m.check(a, b, 'diff');
    if (a !== b) assert.notEqual(d.naive, d.left, 'diff ' + a + ',' + b);
  }
  assert.equal(m.check(5, 2, 'plus').naive, 29);
  assert.equal(m.check(5, 2, 'minus').naive, 21);
  assert.equal(m.check(0, 3, 'plus').naiveEqual, true, 'with a = 0 the wrong version happens to match');
});

test('squareParts: four pieces tile the (a + b) square and sum to (a + b)^2', () => {
  for (let a = 1; a <= 9; a++) for (let b = 1; b <= 5; b++) {
    const sp = m.squareParts(a, b);
    assert.equal(sp.sum, (a + b) * (a + b), a + ',' + b);
    assert.equal(sp.total, (a + b) * (a + b));
    assert.equal(sp.side, a + b);
    assert.equal(sp.parts.length, 4);
    const areas = sp.parts.map((p) => p.area).sort((x, y) => x - y);
    same(areas, [a * a, a * b, a * b, b * b].sort((x, y) => x - y));
    // pieces lie inside the big square, are w x h, and cover each cell once
    const cover = Array.from({ length: a + b }, () => Array(a + b).fill(0));
    sp.parts.forEach((p) => {
      assert.equal(p.area, p.w * p.h);
      assert.ok(p.x >= 0 && p.y >= 0 && p.x + p.w <= a + b && p.y + p.h <= a + b);
      for (let i = 0; i < p.h; i++) for (let j = 0; j < p.w; j++) cover[p.y + i][p.x + j]++;
    });
    assert.ok(cover.every((r) => r.every((v) => v === 1)), 'no gaps or overlaps ' + a + ',' + b);
  }
  const sp = m.squareParts(5, 2);
  same(sp.parts.map((p) => p.area), [25, 10, 10, 4]);
  assert.equal(sp.sum, 49);
});

test('minusParts: pieces sum to a^2 and big - removed + addBack = (a - b)^2', () => {
  for (let a = 2; a <= 9; a++) for (let b = 1; b < a && b <= 5; b++) {
    const mp = m.minusParts(a, b);
    assert.equal(mp.sum, a * a, a + ',' + b);
    assert.equal(mp.big, a * a);
    assert.equal(mp.big - mp.removed + mp.addBack, (a - b) * (a - b), a + ',' + b);
    assert.equal(mp.removed, 2 * a * b);
    assert.equal(mp.addBack, b * b);
    assert.equal(mp.total, (a - b) * (a - b));
    assert.equal(mp.result, (a - b) * (a - b));
    assert.equal(mp.inner, a - b);
    assert.equal(mp.strips.length, 2);
    mp.strips.forEach((s) => assert.equal(s.area, a * b));
    // the two strips overlap exactly on the b x b corner
    const corner = mp.parts.find((p) => p.id === 'corner');
    assert.equal(corner.area, b * b);
    assert.equal(mp.strips[0].area + mp.strips[1].area - corner.area + (a - b) * (a - b), a * a);
  }
  const mp = m.minusParts(5, 2);
  assert.equal(mp.total, 9); assert.equal(mp.big, 25); assert.equal(mp.removed, 20); assert.equal(mp.addBack, 4);
});

test('diffParts: the L and the rebuilt rectangle both have area a^2 - b^2 = (a + b)(a - b)', () => {
  for (let a = 2; a <= 9; a++) for (let b = 1; b < a && b <= 5; b++) {
    const d = m.diffParts(a, b);
    const sum = (list) => list.reduce((t, p) => t + p.area, 0);
    assert.equal(sum(d.before), a * a - b * b, 'before ' + a + ',' + b);
    assert.equal(sum(d.after), a * a - b * b, 'after ' + a + ',' + b);
    assert.equal(d.area, a * a - b * b);
    assert.equal(sum(d.before), sum(d.after));
    assert.equal(d.area, (a + b) * (a - b));
    assert.equal(d.rect.area, (a + b) * (a - b));
    assert.equal(d.rect.w, a + b); assert.equal(d.rect.h, a - b);
    assert.equal(d.cut.area, b * b);
    // the turned piece keeps its area and sits to the right of the top piece, filling the rectangle
    const top = d.after.find((p) => p.id === 'top'), low = d.after.find((p) => p.id === 'low');
    assert.equal(top.w + low.w, a + b); assert.equal(top.h, a - b); assert.equal(low.h, a - b);
    const lowBefore = d.before.find((p) => p.id === 'low');
    assert.equal(low.area, lowBefore.area);
    assert.equal(low.w, lowBefore.h); assert.equal(low.h, lowBefore.w, 'turned a quarter turn');
  }
  const d = m.diffParts(5, 2);
  assert.equal(d.area, 21); assert.equal(d.rect.w, 7); assert.equal(d.rect.h, 3);
});

test('mentalSquare: 101, 99, 102, 98 and every n from 11 to 199', () => {
  assert.equal(m.mentalSquare(101).total, 10201);
  assert.equal(m.mentalSquare(99).total, 9801);
  assert.equal(m.mentalSquare(102).total, 10404);
  assert.equal(m.mentalSquare(98).total, 9604);
  same(m.mentalSquare(101).parts, [10000, 200, 1]);
  same(m.mentalSquare(99).parts, [10000, -200, 1]);
  same(m.mentalSquare(98).parts, [10000, -400, 4]);
  for (let n = 11; n <= 199; n++) {
    const r = m.mentalSquare(n);
    assert.equal(r.total, n * n, String(n));
    assert.equal(r.sum, n * n, String(n));
    assert.equal(r.base + r.d, n);
    assert.equal(r.base % 10, 0);
    assert.ok(Math.abs(r.d) <= 5);
  }
});

test('mentalProduct: 49 x 51 = 2499; every product of two numbers around a middle is m^2 - d^2', () => {
  const r = m.mentalProduct(49, 51);
  assert.equal(r.value, 2499); assert.equal(r.total, 2499); assert.equal(r.mid, 50); assert.equal(r.d, 1);
  same(r.parts, [2500, 1]);
  assert.equal(m.mentalProduct(99, 101).value, 9999);
  assert.equal(m.mentalProduct(28, 32).value, 896);
  for (let x = 1; x <= 60; x++) for (let y = 1; y <= 60; y++) {
    const p = m.mentalProduct(x, y);
    if ((x + y) % 2) assert.equal(p, null, 'odd sum ' + x + ',' + y);
    else { assert.equal(p.value, x * y, x + ',' + y); assert.equal(p.value, p.total); assert.equal(p.parts[0] - p.parts[1], x * y); }
  }
  m.MENTAL.forEach((e) => {
    if (e.kind === 'square') assert.equal(m.mentalSquare(e.n).total, e.n * e.n);
    else assert.ok(m.mentalProduct(e.x, e.y), e.x + ' and ' + e.y + ' have an even sum');
  });
  same(m.MENTAL.map((e) => (e.kind === 'square' ? e.n : [e.x, e.y])), [101, 97, 103, 96, 31, 29, [39, 41], [99, 101], [28, 32]]);
  assert.equal(m.mentalSquare(31).total, 961); assert.equal(m.mentalSquare(29).total, 841);
  /* the lab never works out a calculation that a question asks for: 99² (p-99), 98² (c-mental), 102² (p-order), 49 · 51 (a-books), 21² (a-plot) */
  m.MENTAL.forEach((e) => assert.ok(![9801, 9604, 10404, 2499, 441].includes(e.kind === 'square' ? e.n * e.n : e.x * e.y)));
});

test('fmt: groups of three digits with a space, true minus sign U+2212', () => {
  assert.equal(m.fmt(10201), '10 201');
  assert.equal(m.fmt(-200), MINUS + '200');
  assert.equal(m.fmt(-200).charCodeAt(0), 0x2212);
  assert.equal(m.fmt(2499), '2 499'); assert.equal(m.fmt(999), '999'); assert.equal(m.fmt(1000), '1 000');
  assert.equal(m.fmt(0), '0'); assert.equal(m.fmt(1234567), '1 234 567'); assert.equal(m.fmt(-10201), MINUS + '10 201');
  assert.equal(m.fmt(25), '25');
});

test('fitsB: plus always fits; minus and diff need b < a', () => {
  for (let a = 2; a <= 9; a++) for (let b = 1; b <= 5; b++) {
    assert.equal(m.fitsB(a, b, 'plus'), true);
    assert.equal(m.fitsB(a, b, 'minus'), b < a, 'minus ' + a + ',' + b);
    assert.equal(m.fitsB(a, b, 'diff'), b < a, 'diff ' + a + ',' + b);
  }
  // the buttons the widget offers always have at least b = 1 that fits
  m.A_VALUES.forEach((a) => assert.ok(m.B_VALUES.some((b) => m.fitsB(a, b, 'minus'))));
});

/* ================= 2. figures drawn to scale ================= */
const svgs = [];
(function walk(node, where) {
  if (!node || typeof node !== 'object') return;
  if (typeof node.svg === 'string') svgs.push({ where, svg: node.svg });
  for (const k of Object.keys(node)) if (node[k] && typeof node[k] === 'object') walk(node[k], where + '.' + k);
})(lesson.steps, 'steps');
const attrs = (tag) => { const o = {}; tag.replace(/([\w-]+)="([^"]*)"/g, (_, k, v) => { o[k] = v; }); return o; };
const tagsOf = (svg, cls) => (svg.match(new RegExp('<rect class="' + cls + '"[^>]*>', 'g')) || []).map(attrs);
const pcs = (svg) => tagsOf(svg, 'pc').map((a) => ({ k: a['data-k'], w: +a['data-w'], h: +a['data-h'], x: +a.x, y: +a.y, W: +a.width, H: +a.height }));
const figure = (...path) => path.reduce((o, k) => o[k], steps);
const chainSvg = (ci, i) => chains()[ci].items[i].svg;

test('every area piece (.pc) has data-w, data-h and pixel size data-w * u by data-h * u with one u per figure', () => {
  const withPieces = svgs.filter((f) => /class="pc"/.test(f.svg));
  assert.ok(withPieces.length >= 12, 'many area figures: ' + withPieces.length);
  for (const f of withPieces) {
    const list = pcs(f.svg);
    list.forEach((p) => assert.ok(p.w > 0 && p.h > 0 && Number.isFinite(p.W) && Number.isFinite(p.H), f.where + ' piece has data-w/data-h'));
    const u = list[0].W / list[0].w;
    assert.ok(u >= 3, f.where + ' u=' + u);
    // the concept map (steps.summary.figure) holds several separate drawings, each with its own unit: there each piece must still be to scale across and down
    const multi = f.where === 'steps.summary.figure';
    list.forEach((p) => {
      if (multi) {
        assert.ok(Math.abs(p.W / p.w - p.H / p.h) < 0.05, f.where + ' piece ' + p.w + 'x' + p.h + ' is not to scale');
        return;
      }
      assert.ok(Math.abs(p.W - p.w * u) < 0.15, f.where + ' width ' + p.W + ' vs ' + p.w + '*' + u);
      assert.ok(Math.abs(p.H - p.h * u) < 0.15, f.where + ' height ' + p.H + ' vs ' + p.h + '*' + u + ' (same unit across and down)');
    });
  }
});

test('overlay marks (.strip, .cut, .pond) match their data-w and data-h at the same scale', () => {
  let seen = 0;
  for (const f of svgs) {
    const list = pcs(f.svg);
    if (!list.length) continue;
    // each mark uses the unit of the nearest area piece drawn before it
    const marks = (f.svg.match(/<rect class="(pc|strip|cut|pond)"[^>]*>/g) || []).map((t) => ({ cls: t.match(/class="(\w+)"/)[1], a: attrs(t) }));
    let u = list[0].W / list[0].w;
    for (const { cls, a } of marks) {
      if (cls === 'pc') { u = +a.width / +a['data-w']; continue; }
      {
        seen++;
        // strips and cuts are drawn a few pixels inside their cells so the outline stays visible
        assert.ok(Math.abs(+a.width - a['data-w'] * u) <= 10, f.where + ' ' + cls + ' width ' + a.width + ' vs ' + a['data-w'] * u);
        assert.ok(Math.abs(+a.height - a['data-h'] * u) <= 10, f.where + ' ' + cls + ' height ' + a.height + ' vs ' + a['data-h'] * u);
      }
    }
  }
  assert.ok(seen >= 5, 'strips, cuts and the pond are drawn: ' + seen);
});

test('hook: a 5 x 5 garden inside a 7 x 7 frame, and the answer is the 49 m2 option', () => {
  const h = steps.hook;
  const p = pcs(h.figure.svg);
  assert.equal(p.length, 1);
  assert.equal(p[0].w, 5); assert.equal(p[0].h, 5);
  const u = p[0].W / 5;
  const frame = (h.figure.svg.match(/<rect x="\d+" y="\d+" width="\d+" height="\d+" fill="none"[^>]*>/g) || []).map(attrs).find((a) => +a.width > p[0].W);
  assert.ok(frame, 'dashed frame');
  assert.ok(Math.abs(+frame.width - 7 * u) < 0.15 && Math.abs(+frame.height - 7 * u) < 0.15, 'frame is 7 x 7 units');
  assert.equal(+frame.x, p[0].x); assert.equal(+frame.y, p[0].y, 'frame shares the garden corner');
  // the chosen answer is 7^2 = 49, and the tempting wrong ones are 5^2 + 2^2 = 29 and 5 * 7 = 35
  assert.ok(typeof h.answer === 'number' && h.options[h.answer], 'answer index');
  const text = (o) => (o.en || (o.text && o.text.en) || '');
  assert.match(text(h.options[h.answer]), /^49\b/);
  assert.equal(h.options.filter((o) => /^49\b/.test(text(o))).length, 1);
  assert.ok(h.options.some((o) => /^29\b/.test(text(o))) && h.options.some((o) => /^35\b/.test(text(o))));
});

test('(a + b)^2 with a = 5, b = 2: pieces 25, 10, 10, 4; total 49; the wrong a^2 + b^2 is 29', () => {
  for (const [ci, ii] of [[0, 0], [0, 1], [0, 2], [0, 3]]) {
    const p = pcs(chainSvg(ci, ii));
    if (!p.length) continue;
    assert.ok(p.length === 4 || p.length === 2, 'figure ' + ci + '.' + ii);
  }
  const p = pcs(chainSvg(0, 1));
  assert.equal(p.length, 4);
  const byK = (k) => p.filter((q) => q.k === k);
  same(p.map((q) => q.w * q.h), [25, 10, 10, 4]);
  assert.equal(byK('a2').length, 1); assert.equal(byK('ab').length, 2); assert.equal(byK('b2').length, 1);
  assert.equal(p.reduce((t, q) => t + q.w * q.h, 0), 49);
  // together the pieces fill a 7 x 7 square exactly
  const x0 = Math.min(...p.map((q) => q.x)), y0 = Math.min(...p.map((q) => q.y));
  const x1 = Math.max(...p.map((q) => q.x + q.W)), y1 = Math.max(...p.map((q) => q.y + q.H));
  const u = p[0].W / p[0].w;
  assert.ok(Math.abs((x1 - x0) - 7 * u) < 0.3 && Math.abs((y1 - y0) - 7 * u) < 0.3, 'outline is 7 x 7');
  assert.equal(25 + 4, 29); assert.notEqual(25 + 4, 49);
  assert.equal(m.check(5, 2, 'plus').left, 49); assert.equal(m.check(5, 2, 'plus').naive, 29);
  // the figure shows the numbers 25, 10, 10, 4, 49 and the crossed-out 29
  const labels = (chainSvg(0, 1).match(/>([^<>]+)</g) || []).map((s) => s.slice(1, -1));
  ['25', '4', '49'].forEach((n) => assert.ok(labels.some((t) => t.includes(n)), 'label ' + n));
  assert.ok(labels.filter((t) => t === '10').length >= 2, 'two 10s');
  assert.ok(labels.some((t) => /29/.test(t)), 'the wrong 29 is shown');
  // the first picture of the chain is the same square with a, b labels: same piece sizes
  same(pcs(chainSvg(0, 0)).map((q) => [q.w, q.h]), p.map((q) => [q.w, q.h]));
});

test('(a - b)^2 with a = 5, b = 2: 3 x 3 square = 9, two 5 x 2 strips, 2 x 2 corner, 25 - 20 + 4 = 9', () => {
  const svg = chainSvg(1, 2);
  const p = pcs(svg);
  const inner = p.find((q) => q.k === 'inner');
  assert.equal(inner.w, 3); assert.equal(inner.h, 3);
  assert.equal(inner.w * inner.h, 9);
  const corner = p.find((q) => q.k === 'b2');
  assert.equal(corner.w, 2); assert.equal(corner.h, 2);
  assert.equal(p.reduce((t, q) => t + q.w * q.h, 0), 25, 'pieces tile the 5 x 5 square');
  const strips = tagsOf(svg, 'strip');
  assert.equal(strips.length, 2);
  same(strips.map((s) => [+s['data-w'], +s['data-h']]).sort(), [[2, 5], [5, 2]].sort());
  strips.forEach((s) => assert.equal(s['data-w'] * s['data-h'], 10));
  assert.equal(25 - 2 * 10 + 4, 9);
  const mp = m.minusParts(5, 2);
  assert.equal(mp.big - mp.removed + mp.addBack, 9);
  const labels = (svg.match(/>([^<>]+)</g) || []).map((s) => s.slice(1, -1));
  assert.ok(labels.some((t) => /3²\s*=\s*9/.test(t)), 'shows 3² = 9');
  assert.ok(labels.some((t) => /25/.test(t)) && labels.some((t) => /20/.test(t)));
  assert.ok(labels.some((t) => /25\s*[−-]\s*4\s*=\s*21/.test(t)), 'shows the crossed-out 25 − 4 = 21');
  // the other pictures of the chain use the same 3 / 2 split
  [chainSvg(1, 0), chainSvg(1, 1)].forEach((s) => {
    const q = pcs(s);
    assert.equal(q.find((r) => r.k === 'inner').w, 3);
    assert.equal(q.find((r) => r.k === 'b2' || r.k === 'grey' ? r.w === 2 : false).w, 2);
  });
});

test('a^2 - b^2 with a = 5, b = 2: the L is 5 x 3 plus 3 x 2 = 21 and rebuilds into a 7 x 3 rectangle', () => {
  const l = pcs(chainSvg(2, 0)), cut = tagsOf(chainSvg(2, 0), 'cut');
  same(l.map((q) => [q.w, q.h]), [[5, 3], [3, 2]]);
  assert.equal(l.reduce((t, q) => t + q.w * q.h, 0), 21);
  assert.equal(cut.length, 1); assert.equal(cut[0]['data-w'], '2'); assert.equal(cut[0]['data-h'], '2');
  assert.equal(25 - 4, 21);
  const split = pcs(chainSvg(2, 1));
  same(split.map((q) => [q.w, q.h]), [[5, 3], [3, 2]]);
  const rect = pcs(chainSvg(2, 2));
  assert.equal(rect.length, 2);
  const top = rect.find((q) => q.k === 'a2'), side = rect.find((q) => q.k === 'low');
  assert.equal(top.w, 5); assert.equal(top.h, 3);
  assert.equal(side.w, 2); assert.equal(side.h, 3, 'the lower 3 x 2 piece turned into 2 x 3');
  assert.equal(top.w + side.w, 7);
  assert.equal((top.w + side.w) * top.h, 21, '7 x 3 = 21');
  assert.equal(side.x, top.x + top.W, 'the moved piece touches the right side');
  assert.equal(side.y, top.y);
  assert.equal(top.W + side.W, 7 * (top.W / 5));
  assert.equal(m.diffParts(5, 2).rect.area, 21);
});

test('summary keypoint figures also keep their scale and the 5, 2 numbers', () => {
  const kp = steps.summary.keyPoints.map((k) => k.svg).filter((s) => s && /class="pc"/.test(s));
  assert.ok(kp.length >= 3, 'plus, minus and diff pictures');
  const first = pcs(kp[0]);
  same(first.map((q) => q.w * q.h), [25, 10, 10, 4]);
  const second = pcs(kp[1]);
  assert.equal(second.reduce((t, q) => t + q.w * q.h, 0), 25);
});

test('apply figures: plot 20 -> 21 grows by 41, yard 12 with pond 8 leaves 80', () => {
  const p = pcs(steps.apply.figure.svg);
  same(p.map((q) => [q.w, q.h]), [[20, 20], [1, 20], [20, 1], [1, 1]]);
  assert.equal(p.reduce((t, q) => t + q.w * q.h, 0), 441, '21 x 21');
  assert.equal(441 - 400, 41);
  assert.equal(p[1].w * p[1].h + p[2].w * p[2].h + p[3].w * p[3].h, 41);
  const u = p[0].W / 20;
  assert.ok(Math.abs(p[1].W - u) < 0.15 && Math.abs(p[2].H - u) < 0.15 && Math.abs(p[3].W - u) < 0.15);

  const pondFig = applyOf('a-pond').figure.svg;
  const yard = pcs(pondFig), pond = tagsOf(pondFig, 'pond');
  assert.equal(yard.length, 1); assert.equal(yard[0].w, 12); assert.equal(yard[0].h, 12);
  assert.equal(pond.length, 1); assert.equal(pond[0]['data-w'], '8'); assert.equal(pond[0]['data-h'], '8');
  const uy = yard[0].W / 12;
  assert.ok(Math.abs(+pond[0].width - 8 * uy) < 0.15 && Math.abs(+pond[0].height - 8 * uy) < 0.15, 'pond to scale');
  // the pond is centred: a 2 unit path all round
  assert.ok(Math.abs((+pond[0].x - yard[0].x) - 2 * uy) < 0.15 && Math.abs((+pond[0].y - yard[0].y) - 2 * uy) < 0.15, 'path 2 wide on the left and top');
  assert.ok(Math.abs((yard[0].x + yard[0].W) - (+pond[0].x + +pond[0].width) - 2 * uy) < 0.15, 'path 2 wide on the right');
  assert.equal(12 * 12 - 8 * 8, 80);
});

/* ================= 3. answers against the marked answers ================= */
const P = (...c) => c;                                     // coefficients, lowest power first: [const, x, x^2]
test('c-plus: the marked answer is (x + 5)^2 = x^2 + 10x + 25', () => {
  const ok = correctOption(checkOf('c-plus'));
  same(trim(polyOf(ok)), trim(pmul(P(5, 1), P(5, 1))));
  same(trim(polyOf(ok)), [25, 10, 1]);
  // none of the wrong ones is the square: they all fail at x = 1 (and do not equal it as polynomials)
  checkOf('c-plus').options.filter((o) => !o.correct).forEach((o) => assert.notEqual(peval(polyOf(o), 1), 36, o.text.en));
});

test('c-minus: the marked answer is (x - 3)^2 = x^2 - 6x + 9', () => {
  const ok = correctOption(checkOf('c-minus'));
  same(trim(polyOf(ok)), trim(pmul(P(-3, 1), P(-3, 1))));
  same(trim(polyOf(ok)), [9, -6, 1]);
  checkOf('c-minus').options.filter((o) => !o.correct).forEach((o) => {
    const p = polyOf(o);
    assert.ok([0, 1, 2, 5, -4].some((x) => peval(p, x) !== (x - 3) * (x - 3)), 'wrong option differs somewhere: ' + o.text.en);
  });
});

test('c-mental: 98^2 splits as 10 000 - 400 + 4 (= 9 604)', () => {
  const q = checkOf('c-mental');
  const ok = correctOption(q);
  const nums = ok.text.en.replace(/\s+/g, '').match(/^(\d+)−(\d+)\+(\d+)$/);
  assert.ok(nums, ok.text.en);
  const [, a2, twoab, b2] = nums.map(Number);
  assert.equal(a2, 100 * 100); assert.equal(twoab, 2 * 100 * 2); assert.equal(b2, 2 * 2);
  assert.equal(a2 - twoab + b2, 98 * 98);
  assert.equal(m.mentalSquare(98).total, 9604);
  same(q.options.map((o) => o.text.vi), q.options.map((o) => o.text.en));
  q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.ok(!/9 \d{3}/.test(o.feedback[l]), 'the feedback on a wrong choice does not give the result')));
  // every wrong option really gives a different number
  const evalNum = (s) => Function('return (' + s.replace(/\s+/g, '').replace(/−/g, '-') + ')')();
  q.options.filter((o) => !o.correct).forEach((o) => {
    assert.notEqual(evalNum(o.text.en), 9604, o.text.en);
  });
});

test('p-forget: in 3x^2 + 12x + 4 only the first term of (3x + 2)^2 is wrong, and the options name the three written terms', () => {
  const q = practiceOf('p-forget'), right = trim(pmul(P(2, 3), P(2, 3)));
  same(right, [4, 12, 9]);
  for (const lang of ['vi', 'en']) {
    const g = q.prompt[lang].match(/\(3x \+ 2\)² = ([^.]*)\./); assert.ok(g, lang);
    const lan = parsePoly(g[1]);
    same(lan, [4, 12, 3]);
    same(right.map((c, i) => c === lan[i]), [true, true, false], 'only the x² term differs');
    const named = q.options.map((o) => (o.text[lang].match(/(3x²|12x|4)$/) || [null])[0]);
    same(named, ['3x²', null, '12x', '4']);
    q.options.forEach((o) => { const n = (o.text[lang].match(/(3x²|12x|4)$/) || [])[0]; if (n) { const p = parsePoly(n), i = p.findIndex((c) => c); assert.equal(!!o.correct, p[i] !== right[i], n); } });
    q.options.forEach((o) => assert.ok(!/9x²/.test(o.text[lang]) && (o.correct || !/9x²/.test(o.feedback[lang])), 'neither the options nor the feedback on wrong ones correct the term'));
    assert.ok(q.explain[lang].includes('9x² + 12x + 4'));
  }
  assert.equal(q.options[0].correct, true); correctOption(q);
  assert.equal(peval([4, 12, 3], 1), 19); assert.equal(peval(right, 1), 25);
});

test('p-minus: (2x - 1)^2 = 4x^2 - 4x + 1', () => {
  const q = practiceOf('p-minus');
  const ok = correctOption(q);
  same(trim(polyOf(ok)), trim(pmul(P(-1, 2), P(-1, 2))));
  same(trim(polyOf(ok)), [1, -4, 4]);
  for (const x of [-2, 0, 1, 3]) assert.equal(peval(polyOf(ok), x), (2 * x - 1) * (2 * x - 1));
  same(q.options.slice(1).map((o) => trim(polyOf(o))), [[-1, 0, 4], [-1, -4, 4], [1, -2, 4]], 'a² − b²; −b²; ab taken once');
  assert.equal(2 * 2 * 1, 4); assert.equal(2 * 1, 2);
  q.options.filter((o) => !o.correct).forEach((o) => {
    const p = polyOf(o);
    assert.ok(p, o.text.en);
    assert.ok([-2, 0, 1, 3].some((x) => peval(p, x) !== (2 * x - 1) * (2 * x - 1)), 'wrong option differs somewhere: ' + o.text.en);
  });
});

test('p-99: numeric answer 9801 = 99^2, wrong values are real slips', () => {
  const q = practiceOf('p-99');
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 9801); assert.equal(q.answer, 99 * 99); assert.equal(q.answer, m.mentalSquare(99).total);
  assert.equal(q.tolerance || 0, 0);
  assert.equal(q.answer, 10000 - 200 + 1);
  const wrong = q.commonErrors.map((e) => e.value);
  assert.ok(!wrong.includes(9801));
  assert.ok(wrong.includes(9999) && wrong.includes(10201), 'a^2 - b^2 slip and the 101^2 slip');
  assert.equal(10000 - 1, 9999); assert.equal(m.mentalSquare(101).total, 10201);
  q.commonErrors.forEach((e) => ['vi', 'en'].forEach((l) => assert.ok(!/9 ?801|− 200 \+ 1/.test(e.feedback[l]), e.value + ': the feedback does not give the result')));
});

test('p-order: the steps are in order and end at 102^2 = 10 404', () => {
  const q = practiceOf('p-order');
  assert.equal(q.items.length, 4);
  const en = q.items.map((i) => i.text.en);
  assert.match(en[0], /102\s*=\s*100\s*\+\s*2/);
  assert.match(en[1], /100²\s*\+\s*2\s*·\s*100\s*·\s*2\s*\+\s*2²/);
  assert.match(en[2], /10 000\s*\+\s*400\s*\+\s*4/);
  assert.match(en[3], /10 404/);
  assert.equal(100 * 100 + 2 * 100 * 2 + 2 * 2, 10404);
  assert.equal(102 * 102, 10404);
  assert.equal(10000 + 400 + 4, 10404);
  assert.equal(m.mentalSquare(102).total, 10404);
  assert.equal(m.fmt(10404), '10 404');
});

test('p-negative: (a - b)^2 with a = 3, b = 7 is 16; each wrong number is its own slip', () => {
  const q = practiceOf('p-negative'), num = (t) => +t.replace(/−/g, '-');
  ['vi', 'en'].forEach((l) => assert.ok(q.prompt[l].includes('a = 3') && q.prompt[l].includes('b = 7'), l));
  same(q.options.map((o) => num(o.text.en)).map((v) => (Number.isNaN(v) ? null : v)), [(3 - 7) ** 2, -((3 - 7) ** 2), null, 7 * 7 - 3 * 3]);
  assert.equal(correctOption(q), q.options[0]);
  assert.equal(num(q.options[0].text.en), m.check(3, 7, 'minus').left);
  assert.equal(m.check(3, 7, 'minus').right, 16);
  assert.equal(9 - 42 + 49, 16); assert.equal(2 * 3 * 7, 42);
  assert.equal(m.check(3, 7, 'minus').equal, true, 'the identity holds even when b > a');
  /* the lab cannot show it (it needs b < a), and the chain works with 9 and 21, not 16 */
  assert.equal(m.fitsB(3, 7, 'minus'), false);
  chains().forEach((c) => c.items.forEach((i) => assert.ok(!/(^|[^\d ])16($|[^\d ])/.test(i.text.en))));
});

test('p-sort: every expression sits in the bucket of the identity it equals', () => {
  const q = practiceOf('p-sort');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['plus', 'minus', 'diff']);
  assert.equal(q.items.length, 6);
  // numeric spot checks with a, b of mixed signs
  const f = {
    'a² + 2ab + b²': (a, b) => (a + b) ** 2, '(b + a)²': (a, b) => (a + b) ** 2,
    'a² - 2ab + b²': (a, b) => (a - b) ** 2, '(b - a)²': (a, b) => (a - b) ** 2,
    '(a + b)(a - b)': (a, b) => a * a - b * b, '(a - b)(b + a)': (a, b) => a * a - b * b
  };
  const target = { plus: (a, b) => (a + b) ** 2, minus: (a, b) => (a - b) ** 2, diff: (a, b) => a * a - b * b };
  q.items.forEach((it) => {
    const fn = f[it.text.en.replace(/−/g, '-')];
    assert.ok(fn, 'known expression ' + it.text.en);
    for (const [a, b] of [[5, 2], [7, 3], [-4, 6], [3, -2]]) assert.equal(fn(a, b), target[it.bucket](a, b), it.text.en + ' ' + a + ',' + b);
  });
  ['plus', 'minus', 'diff'].forEach((k) => assert.equal(q.items.filter((i) => i.bucket === k).length, 2, k));
});

test('p-like (connect): 9x² + 3xy + 3yx + y² combines to 9x² + 6xy + y²; every wrong option is a different polynomial', () => {
  const q = practiceOf('p-like');
  assert.equal(q.kind, 'connect');
  const val = (t, x, y) => {
    let v = 0;
    const body = t.replace(/\s/g, '');
    assert.match(body, /^(\d*(x²?|y²?)*\+)*\d*(x²?|y²?)*$/, 'a sum of monomials: ' + t);
    body.split('+').forEach((mo) => { const g = mo.match(/^(\d*)(.*)$/); v += (g[1] === '' ? 1 : +g[1]) * [...g[2].matchAll(/([xy])(²?)/g)].reduce((p, u) => p * (u[1] === 'x' ? x : y) ** (u[2] ? 2 : 1), 1); });
    return v;
  };
  const pts = [[2, 3], [-1, 4], [5, 5], [1, -2]];
  for (const lang of ['vi', 'en']) {
    const given = q.prompt[lang].match(/9x² \+ 3xy \+ 3yx \+ y²/); assert.ok(given, lang);
    pts.forEach(([x, y]) => { assert.equal(val(given[0], x, y), (3 * x + y) ** 2); assert.equal(val(correctOption(q).text[lang], x, y), (3 * x + y) ** 2); });
    [q.options[1], q.options[3]].forEach((o) => assert.ok(pts.some(([x, y]) => val(o.text[lang], x, y) !== (3 * x + y) ** 2), o.text[lang]));
  }
  assert.equal(correctOption(q), q.options[0]);
  assert.equal(q.options[1].text.en, '9x² + ' + 3 * 3 + 'xy + y²', 'multiplied the coefficients');
  assert.ok(q.explain && q.explain.en);
  /* the picture: 3x by y and y by 3x, the same two rectangles, one scale, the sum left open */
  const svg = q.figure.svg, p = pcs(svg);
  assert.equal(p.length, 2);
  same([p[1].w, p[1].h], [p[0].h, p[0].w], 'the second is the first turned');
  assert.equal(p[0].W, p[1].H); assert.equal(p[0].H, p[1].W);
  assert.equal(p[0].w, 3 * p[0].h, 'drawn for x = y, so 3x is three times y');
  const lab = (svg.match(/>([^<>]+)</g) || []).map((t) => t.slice(1, -1));
  same(lab.slice().sort(), ['3xy', '3yx', '3x', '3x', 'y', 'y', '+', '?'].sort());
  assert.ok(!/6xy|9xy|2ab/.test(svg + q.figure.alt.vi + q.figure.alt.en));
});

test('a-plot: growing a 20 m square by 1 m adds 41 m2 = 2ab + b^2', () => {
  const q = applyOf('a-plot');
  assert.equal(q.answer, 41); assert.equal(q.tolerance || 0, 0);
  assert.equal(q.answer, 21 * 21 - 20 * 20);
  assert.equal(q.answer, 2 * 20 * 1 + 1 * 1);
  assert.equal(q.answer, m.check(20, 1, 'plus').left - 400);
  const wrong = q.commonErrors.map((e) => e.value);
  assert.ok(!wrong.includes(41));
  [[1, '1 m2: only the corner'], [40, 'two strips only'], [21, 'one strip and the corner'], [441, 'the whole new plot']].forEach(([v]) => assert.ok(wrong.includes(v), 'common error ' + v));
  /* 41 is not said before the question: not in the practice, not in the lab's list, not in the picture, not in the feedback on a wrong number */
  const seen = JSON.stringify([steps.hook, steps.practice, steps.apply.figure, steps.apply.intro, q.prompt, q.commonErrors.map((e) => e.feedback)]);
  assert.ok(!/(^|[^\d.])41 ?m²|441 − 400/.test(seen));
});

test('a-pond: the yard around the pond is (12 + 8)(12 - 8) (= 80 m2)', () => {
  const q = applyOf('a-pond');
  const ok = correctOption(q);
  assert.equal(ok.text.en, '(12 + 8)(12 − 8)');
  assert.equal((12 + 8) * (12 - 8), 80);
  assert.equal(12 * 12 - 8 * 8, 80);
  assert.equal(m.check(12, 8, 'diff').left, 80); assert.equal(m.check(12, 8, 'diff').right, 80);
  const evalExpr = (s) => Function('return (' + s.replace(/−/g, '-').replace(/·/g, '*').replace(/²/g, '**2').replace(/\)\(/g, ')*(') + ')')();
  q.options.filter((o) => !o.correct).forEach((o) => {
    const v = evalExpr(o.text.en);
    assert.ok(Number.isFinite(v) && v !== 80, o.text.en);
  });
  assert.equal((12 - 8) ** 2, 16); assert.equal(12 * 12 + 8 * 8, 208); assert.equal(4 * 12 * 2, 96);
});

test('a-books: 49 x 51 = 2499 thousand dong', () => {
  const q = applyOf('a-books');
  assert.equal(q.answer, 2499); assert.equal(q.answer, 49 * 51); assert.equal(q.answer, 50 * 50 - 1);
  assert.equal(q.answer, m.mentalProduct(49, 51).value);
  assert.equal(q.tolerance || 0, 0);
  const wrong = q.commonErrors.map((e) => e.value);
  assert.ok(wrong.includes(2501) && wrong.includes(2500) && !wrong.includes(2499));
});

test('question answers are unique and every mcq has one correct option', () => {
  const all = [...steps.practice.questions, ...steps.apply.questions, ...blocks.filter((b) => b.type === 'check').map((b) => b.question)];
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'unique ids');
  all.filter((q) => q.type === 'mcq').forEach((q) => correctOption(q));
  all.filter((q) => q.type === 'numeric').forEach((q) => assert.ok(Number.isFinite(q.answer), q.id));
});

/* ================= 4. links to the polynomial lesson ================= */
test('summary.links point at m8-polynomials and a connect question exists', () => {
  const links = steps.summary.links;
  assert.ok(Array.isArray(links) && links.length >= 1);
  assert.ok(links.some((l) => l.lesson === 'm8-polynomials'), 'links m8-polynomials');
  links.forEach((l) => assert.ok(KL.nodes[l.lesson] || KL.nodeOrder.includes(l.lesson), 'link target exists in the manifest: ' + l.lesson));
  const connects = steps.practice.questions.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 1);
  assert.ok(connects.some((q) => q.id === 'p-like'));
  const node = KL.nodes && KL.nodes['m8-identities'];
  if (node) assert.ok((node.prerequisites || []).includes('m8-polynomials'), 'prerequisite in the manifest');
});

/* ================= nguồn mở đợt 3 (nhóm N) ================= */
const bigFonts = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: m8-id-whatif-plot-2m: 3 m more against 6 m more on a 10 m plot; only the corner is 4 times as large; drawn to scale, no area shown', () => {
  assert.equal(lesson.version, 6);
  const q = practiceOf('m8-id-whatif-plot-2m');
  assert.ok(q && q.kind === 'what-if');
  const pq = steps.practice.questions;
  assert.equal(pq.indexOf(q), pq.findIndex((x) => x.id === 'p-order') + 1);
  assert.ok(pq.length <= 8);
  /* the numbers of the words, in both languages */
  for (const l of ['vi', 'en']) same((q.prompt[l].match(/\d+(?= m\b)/g) || []).map(Number), [10, 3, 6], l);
  /* each option as an area before (b = 3) and after (b = 6): the corner, the two strips, everything added */
  const area = { corner: (b) => b * b, strips: (b) => 2 * 10 * b, all: (b) => 2 * 10 * b + b * b };
  same([area.corner(3), area.corner(6), area.strips(3), area.strips(6), area.all(3), area.all(6)], [9, 36, 60, 120, 69, 156]);
  assert.equal(area.all(3), 13 * 13 - 100); assert.equal(area.all(6), 16 * 16 - 100);
  const parts = [['corner', /corner/, /góc/], ['strips', /strips/, /dải/], ['all', /whole added/, /Toàn bộ phần nới thêm/]];
  assert.equal(q.options.length, 3);
  parts.forEach(([k, en, vi], i) => {
    assert.match(q.options[i].text.en, en); assert.match(q.options[i].text.vi, vi);
    assert.equal(!!q.options[i].correct, area[k](6) === 4 * area[k](3), k);
  });
  assert.equal(area.strips(6), 2 * area.strips(3));
  ['vi', 'en'].forEach((l) => {
    assert.ok(q.explain[l].includes('60 → 120') && q.explain[l].includes('9 → 36'));
    q.options.slice(1).forEach((o) => assert.ok(!/\b(9|36|60|120|69|156)\b/.test(o.feedback[l]), 'the feedback on a wrong part gives no area'));
  });
  /* the picture */
  const svg = q.figure.svg, p = pcs(svg), u = p[0].W / 10, more = tagsOf(svg, 'more');
  same(p.map((x) => [x.w, x.h]), [[10, 10], [3, 10], [10, 3], [3, 3]]);
  p.forEach((x) => assert.ok(Math.abs(x.W - x.w * u) < 0.15 && Math.abs(x.H - x.h * u) < 0.15, 'piece ' + x.w + ' x ' + x.h + ' to scale'));
  assert.equal(more.length, 1); assert.equal(+more[0].width, 16 * u); assert.equal(+more[0].height, 16 * u);
  assert.equal(+more[0].x, p[0].x); assert.equal(+more[0].y, p[0].y); assert.ok(more[0]['stroke-dasharray']);
  const lab = (svg.match(/>([^<>]+)</g) || []).map((t) => t.slice(1, -1));
  same(lab.slice().sort(), ['10 m', '10 m', 'thêm 3 m', '3 m more', 'thêm 6 m', '6 m more'].sort(), 'no other label');
  assert.ok(!/41|m²/.test(q.prompt.vi + q.prompt.en + lab.join(' ') + q.figure.alt.vi + q.figure.alt.en), 'no area and no 41 (the answer of a-plot)');
  bigFonts(svg);
});

test('nguồn mở đợt 3: m8-id-apply-tarp-area — 10 m square becomes 12 m by 8 m: 96 = 100 − 4; drawn to scale, area left as "?"', () => {
  const q = applyOf('m8-id-apply-tarp-area');
  assert.ok(q && q.kind === 'real-world');
  const aq = steps.apply.questions;
  assert.equal(aq.indexOf(q), aq.findIndex((x) => x.id === 'a-books') + 1);
  assert.ok(aq.filter((x) => x.type !== 'open').length <= 5);
  assert.equal((10 + 2) * (10 - 2), 10 * 10 - 2 * 2); assert.equal(100 - 12 * 8, 4);
  assert.equal(correctOption(q).text.en, 'Decreases by 4 m²');
  assert.equal(2 * (12 + 8), 2 * (10 + 10), 'the perimeter really stays 40 m (the tempting wrong idea)');
  const p = pcs(q.figure.svg);
  same(p.map((x) => [x.w, x.h]), [[10, 10], [12, 8]]);
  const u = p[0].W / 10;
  assert.ok(Math.abs(p[1].W - 12 * u) < 0.15 && Math.abs(p[1].H - 8 * u) < 0.15, 'same scale for both');
  ['10 m', '12 m', '8 m', '? m²'].forEach((l) => assert.ok(q.figure.svg.includes('>' + l + '<'), l));
  assert.doesNotMatch(q.figure.svg, />[^<]*(96|100)[^<]*</, 'no area written');
  bigFonts(q.figure.svg);
});

/* ================= Luật 91: đo MỌI hình của bài và các trạng thái chính của thí nghiệm, ở ba chế độ VI, EN, VI + EN =================
 * Chữ rộng 0,55 x cỡ x số kí tự (hoặc textLength); khung rộng <= 400; chữ VI >= 21, chữ EN và chữ dùng chung >= 18; cách bốn mép 2 px;
 * <g transform> được cộng độ dời; chữ giống nhau ở hai tiếng không được mang lớp vi / en; hai nhãn không đè nhau; không nét vẽ hay
 * cạnh khung nào chạy qua chữ (trừ chữ có viền trắng). Ở chế độ EN dòng tiếng Anh nhảy lên chỗ dòng tiếng Việt, đúng như js/svg.js. */
const mul91 = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
function points91(d) {   // M L H V Q C Z, absolute and relative, a point every 2 px
  const out = [], tk = d.match(/[a-zA-Z]|-?\d*\.?\d+/g) || [];
  let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, sub = [];
  const n = () => { const v = +tk[i++]; assert.ok(Number.isFinite(v), 'path number in ' + d); return v; };
  const go = (f, len) => { const k = Math.max(2, Math.ceil(len / 2)); for (let j = 1; j <= k; j++) sub.push(f(j / k)); };
  const lineTo = (a, b) => { const p = x, q = y; go((t) => [p + (a - p) * t, q + (b - q) * t], Math.hypot(a - p, b - q)); x = a; y = b; };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) c = tk[i++];
    const rel = c === c.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = c.toUpperCase();
    if (C === 'M') { if (sub.length > 1) out.push(sub); x = ox + n(); y = oy + n(); sx = x; sy = y; sub = [[x, y]]; c = rel ? 'l' : 'L'; }
    else if (C === 'L') lineTo(ox + n(), oy + n());
    else if (C === 'H') lineTo(ox + n(), y);
    else if (C === 'V') lineTo(x, oy + n());
    else if (C === 'Z') { lineTo(sx, sy); c = ''; }
    else if (C === 'Q' || C === 'C') {
      const p = [[x, y]]; for (let j = 0; j < (C === 'Q' ? 2 : 3); j++) p.push([ox + n(), oy + n()]);
      const at = (t) => { let r = p; while (r.length > 1) r = r.slice(1).map((b, j) => [r[j][0] + (b[0] - r[j][0]) * t, r[j][1] + (b[1] - r[j][1]) * t]); return r[0]; };
      go(at, p.slice(1).reduce((s, b, j) => s + Math.hypot(b[0] - p[j][0], b[1] - p[j][1]), 0)); [x, y] = p[p.length - 1];
    } else assert.fail('path command ' + c + ' is not measured: ' + d);
  }
  if (sub.length > 1) out.push(sub);
  return out;
}
const inside91 = (p, poly) => { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) on = !on; } return on; };
const attr91 = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
function checkSvgRule91(svg, label) {
  const errs = [], bad = (s) => { const e = label + ': ' + s; if (!errs.includes(e)) errs.push(e); };
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) return [label + ': missing viewBox'];
  const W = +vb[1], H = +vb[2];
  if (W > 400) bad('viewBox width ' + W + ' > 400');
  const num = (tag, k, d) => { const v = parseFloat(attr91(tag, k)); return Number.isNaN(v) ? d : v; };
  const shift = (m, tag) => {
    for (const t of (attr91(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number), a = v[0] * Math.PI / 180;
      if (t[1] === 'translate') m = mul91(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul91(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') m = mul91(mul91(mul91(m, [1, 0, 0, 1, v[1] || 0, v[2] || 0]), [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]);
      else bad('transform ' + t[0] + ' is not measured');
    }
    return m;
  };
  const texts = [], shapes = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>|<(rect|circle|ellipse|line|path|polygon|polyline)\b([^>]*?)\/?>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { stack.pop(); if (!stack.length) return errs.concat(label + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: shift(top.m, tok[1]), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[4] !== undefined) {
      const a = tok[5], m = shift(top.m, a), g = (k, d) => num(a, k, d || 0), stroke = attr91(a, 'stroke');
      let subs;
      if (tok[4] === 'rect') {
        const x = g('x'), y = g('y'), w = g('width'), h = g('height');
        if (w >= W - 1 && h >= H - 1) continue;   // the card itself
        subs = points91('M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' Z');
      } else if (tok[4] === 'line') subs = points91('M' + g('x1') + ',' + g('y1') + ' L' + g('x2') + ',' + g('y2'));
      else if (tok[4] === 'path') subs = points91(attr91(a, 'd'));
      else if (tok[4] === 'polygon' || tok[4] === 'polyline') subs = points91('M' + attr91(a, 'points').trim() + (tok[4] === 'polygon' ? ' Z' : ''));
      else { const rx = g('rx', g('r')), ry = g('ry', g('r')); subs = [Array.from({ length: 145 }, (_, i) => [g('cx') + rx * Math.cos(i * Math.PI / 72), g('cy') + ry * Math.sin(i * Math.PI / 72)])]; }
      subs = subs.map((s) => s.map((p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]));
      const off = subs.flat().find((p) => p[0] < -1 || p[0] > W + 1 || p[1] < -1 || p[1] > H + 1);
      if (off) bad('drawing leaves the canvas at ' + off.map(Math.round));
      const fill = attr91(a, 'fill') || (tok[4] === 'line' ? 'none' : '#000000');
      const poly = subs.map((s) => [Math.min(...s.map((p) => p[0])), Math.max(...s.map((p) => p[0])), Math.min(...s.map((p) => p[1])), Math.max(...s.map((p) => p[1]))]);
      shapes.push({ order, subs, poly, drawn: (stroke && stroke !== 'none') || fill !== 'none', solid: fill !== 'none' && num(a, 'opacity', 1) === 1 && num(a, 'fill-opacity', 1) === 1 });
    } else {
      const a = tok[2], m = shift(top.m, a), k = m[0], txt = tok[3].replace(/<tspan(?![^>]*(?:\s(?:x|y|dx|dy|font-size)=))[^>]*>|<\/tspan>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      if (/<tspan/.test(txt)) { bad('tspan that moves is not measured "' + txt + '"'); continue; }
      if (Math.abs(m[1]) > 1e-9 || Math.abs(m[2]) > 1e-9 || !(k > 0) || Math.abs(k - m[3]) > 1e-9) { bad('text in a turned group "' + txt + '"'); continue; }
      const cls = (attr91(a, 'class') || '').split(' '), fs = k * num(a, 'font-size', 0), w = k * num(a, 'textLength', txt.length * 0.55 * fs / k);
      const x = m[4] + k * num(a, 'x', 0), anchor = attr91(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ order, txt, fs, l, r: l + w, y: m[5] + k * num(a, 'y', 0), vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, rim: /paint-order="stroke"/.test(a), struck: num(a, 'opacity', 1) === 0.6 });   // 0.6 = a removed tile, crossed out on purpose
    }
  }
  if (stack.length !== 1) bad('missing </g>');
  for (let id = 1; id <= biId; id++) {
    const all = texts.filter((t) => t.bi === id), v = all.filter((t) => t.vi).pop(), e = all.find((t) => t.en);
    if (!all.length) continue;
    if (!(v && e) && all.some((t) => t.vi || t.en)) bad('one language is missing for "' + all[0].txt + '"');
    if (v && e && v.txt === e.txt) bad('same words, needs no class "' + v.txt + '"');
    if (v && e) { e.enY = v.y; if (e.y - v.y < v.fs * 1.15 - 0.1) bad('VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"'); }
  }
  texts.forEach((t) => {
    if (t.fs < (t.vi ? 21 : 18) - 1e-6) bad('font-size ' + t.fs + ' "' + t.txt + '"');
    if ((t.vi || t.en) && !t.bi) bad('vi/en class outside bi-svg "' + t.txt + '"');
    if (!t.vi && !t.en && /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]|[a-z]{3}|\d,\d/i.test(t.txt)) bad('words without vi/en class "' + t.txt + '"');
  });
  for (const mode of ['vi', 'en', 'both']) {
    const on = texts.filter((t) => mode === 'both' || (mode === 'vi' ? !t.en : !t.vi)).map((t) => {
      const y = mode === 'en' && t.enY !== undefined ? t.enY : t.y;
      return Object.assign({}, t, { y, t: y - 0.78 * t.fs, b: y + 0.2 * t.fs });
    });
    on.forEach((t, i) => {
      const name = ' (' + mode + ') "' + t.txt + '"';
      if (t.l < 2) bad('left edge' + name); if (t.r > W - 2) bad('right edge' + name);
      if (t.t < 2) bad('top edge' + name); if (t.b > H - 2) bad('bottom edge' + name);
      on.slice(i + 1).forEach((u) => { if (Math.min(t.r, u.r) - Math.max(t.l, u.l) > 1 && Math.min(t.b, u.b) - Math.max(t.t, u.t) > 1) bad('labels overlap' + name + ' x "' + u.txt + '"'); });
      if (!t.rim && !t.struck) shapes.forEach((s) => { if (s.drawn) s.subs.forEach((sub, si) => {
        const q = s.poly[si]; if (q[0] > t.r || q[1] < t.l || q[2] > t.b || q[3] < t.t) return;
        const hit = sub.find((p) => p[0] > t.l + 0.5 && p[0] < t.r - 0.5 && p[1] > t.y - 0.72 * t.fs && p[1] < t.y + 0.05 * t.fs &&
          !shapes.some((c) => c.order > s.order && c.order < t.order && c.solid && c.subs.some((z) => inside91(p, z))));
        if (hit) bad('a stroke runs through' + name + ' at ' + hit.map(Math.round));
      }); });
    });
  }
  return errs;
}
/** One failing picture per kind of defect, and good pictures that must pass. */
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en, viSize) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 21) + '">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  const good = (s) => assert.deepEqual(checkSvgRule91(s, 'pos'), []);
  good(svg('<rect x="10" y="12" width="190" height="95" fill="#fff" stroke="#000"/><g transform="translate(0 10)">' + pair(18, 65) + '</g>'));
  good(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '18', 'text-anchor="middle" paint-order="stroke"')));
  good(svg('<g transform="translate(300 0)">' + text(20, 56, '3x²') + '</g><g class="bi-svg">' + text(200, 56, '95%') + '</g>'));
  const bad = (s, re) => { const e = checkSvgRule91(s, 'neg'); assert.ok(e.some((x) => re.test(x)), re + ' not caught, got ' + JSON.stringify(e)); };
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(390, 56, '1234')), /right edge/);
  bad(svg(text(12, 56, '1234')), /left edge/);
  bad(svg(text(200, 14, '1234')), /top edge/);
  bad(svg(text(200, 117, '1234')), /bottom edge/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /right edge/);
  bad(svg('<g transform="translate(0 -40)">' + text(200, 50, '1234') + '</g>'), /top edge/);
  bad(svg(pair(18, 65, 0, 'A very long English label that cannot fit')), /left edge \(en\)/);
  bad(svg(pair(18, 65, 0, 0, 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">95%</text></g>'), /one language is missing/);
  bad(svg(pair(18, 65, '95%', '95%')), /same words/);
  bad(svg(text(200, 56, 'Mưa')), /words without vi\/en class/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /labels overlap \(vi\)/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="110" y="66" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /labels overlap \(both\)/);
  bad(svg('<line x1="10" y1="50" x2="390" y2="50" stroke="#000"/>' + text(200, 56, '1234')), /stroke runs through/);
  bad(svg('<rect x="190" y="20" width="100" height="60" fill="none" stroke="#000"/>' + text(200, 56, '1234')), /stroke runs through/);
  bad(svg('<circle cx="200" cy="80" r="30" fill="#ffffff" stroke="#000"/>' + text(200, 56, '1234')), /stroke runs through/);
  bad(svg('<circle cx="390" cy="60" r="30" fill="#fff"/>'), /leaves the canvas/);
}

/* ================= a small DOM, enough to mount the real widget and press its real buttons ================= */
function mountWidget(name, lessonId) {
  function Node(tag) { this.tag = tag; this.childNodes = []; this.attrs = {}; this.on = {}; this.style = {}; this.className = ''; this.hidden = false; this.raw = null; }
  Node.prototype = {
    get firstChild() { return this.childNodes[0] || null; },
    get textContent() { return this.childNodes.map((c) => (typeof c === 'string' ? c : c.textContent)).join(''); },
    set textContent(v) { this.childNodes = [String(v)]; },
    get innerHTML() { return this.raw === null ? this.childNodes.map((c) => (typeof c === 'string' ? c.replace(/&/g, '&amp;').replace(/</g, '&lt;') : c.html())).join('') : this.raw; },
    set innerHTML(v) { this.raw = String(v); },
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'disabled') this.disabled = true; }, getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }, removeAttribute(k) { delete this.attrs[k]; },
    appendChild(c) { this.childNodes.push(c); return c; }, removeChild(c) { this.childNodes.splice(this.childNodes.indexOf(c), 1); return c; },
    addEventListener(e, f) { (this.on[e] = this.on[e] || []).push(f); },
    html() { return '<' + this.tag + Object.keys(this.attrs).map((k) => ' ' + k + '="' + this.attrs[k].replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"').join('') + '>' + this.innerHTML + '</' + this.tag + '>'; },
    all(f, out = []) { if (f(this)) out.push(this); this.childNodes.forEach((c) => { if (c.all) c.all(f, out); }); return out; }
  };
  const doc = { createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t), createTextNode: (s) => String(s) };
  const e = load({ lessons: [lessonId] });
  e.ctx.document = doc; e.run('js/svg.js');
  const add = (n, kids) => { [].concat(kids === undefined || kids === null ? [] : kids).forEach((c) => { if (Array.isArray(c)) add(n, c); else if (c !== null && c !== undefined && c !== false) n.appendChild(c); }); return n; };
  e.KL.ui = {
    h: (spec, attrs, kids) => {
      const parts = spec.split('.'), n = new Node(parts[0] || 'div'); n.className = parts.slice(1).join(' ');
      Object.entries(attrs || {}).forEach(([k, v]) => {
        if (v === null || v === undefined || v === false) return;
        if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v); else if (k === 'text') n.textContent = v; else n.setAttribute(k, v === true ? '' : v);
      });
      return add(n, kids);
    },
    bi: (b, tag, cls) => {
      const n = new Node(tag || 'span'); n.className = cls || '';
      ['vi', 'en'].forEach((l) => { const s = new Node('span'); s.lang = l; s.textContent = typeof b === 'string' ? b : b[l]; n.appendChild(s); });
      return n;
    },
    clear: (n) => { n.childNodes = []; return n; }, addStyle: () => {}
  };
  const host = new Node('div'), calls = [];
  e.KL.widgets[name](host, { done: (id) => calls.push(id) });
  const role = (r) => host.all((n) => n.attrs['data-role'] === r);
  const press = (n, what) => { assert.ok(n, 'button ' + what); assert.ok(!n.disabled, what + ' is switched on'); assert.ok(!n.hidden, what + ' is visible'); n.on.click.forEach((f) => f({})); };
  return {
    calls, host, role,
    tap: (r, times) => { for (let i = 0; i < (times || 1); i++) press(role(r)[0], r); },
    pick: (r, v) => press(role(r)[0].all((n) => n.attrs['data-value'] === String(v))[0], r + ' = ' + v),
    press: (f, what) => press(host.all((n) => n.on.click && f(n))[0], what),
    text: (r, lang) => role(r)[0].all((n) => n.lang === lang).map((n) => n.textContent).join(' | '),
    svgs: () => host.all((n) => n.tag === 'svg' && n.style.display !== 'none').map((n) => n.html())
  };
}

test('Luật 91: mọi hình của bài đạt khung, cỡ chữ, bốn mép, không đè chữ, không đè nét', () => {
  const seen = new Set(), errs = [];
  svgs.forEach((f) => { if (!seen.has(f.svg)) { seen.add(f.svg); errs.push(...checkSvgRule91(f.svg, f.where)); } });
  assert.ok(seen.size >= 27, 'figures measured: ' + seen.size);
  assert.deepEqual(errs, []);
});
test('Luật 91: bộ đo bắt được từng loại lỗi', rule91Negatives);

/* ================= 6. the lab: every task can be done by following its own words, and only so ================= */
const NAME = 'm8-identities/square-lab', TASKS = ['plus-pieces', 'minus-corner', 'cut-move', 'mental'];
const open = () => mountWidget(NAME, 'm8-identities');
const task = (id, lang) => steps.explore.tasks.find((t) => t.id === id).text[lang];
test('lab: nothing is done on opening, and only looking at each identity once does nothing', () => {
  same(steps.explore.tasks.map((t) => t.id), TASKS);
  const w = open();
  assert.deepEqual(w.calls, []);
  ['minus', 'diff', 'mental', 'plus'].forEach((md) => w.pick('mode', md));
  assert.deepEqual(w.calls, []);
});
for (const lang of ['vi', 'en']) test('lab: following the ' + lang + ' task text reaches each task exactly once', () => {
  const w = open(), names = { 'plus-pieces': '(a + b)²', 'minus-corner': '(a − b)²', 'cut-move': 'a² − b²', mental: lang === 'vi' ? 'Tính nhẩm' : 'Mental maths' };
  const enter = (id) => {
    assert.ok(task(id, lang).includes(names[id]), 'the task names the tab');
    w.press((b) => b.attrs['data-value'] && b.all((n) => n.lang === lang && n.textContent === names[id]).length > 0, names[id]);
  };
  enter('plus-pieces');
  const times = +task('plus-pieces', lang).match(/(\d) (?:lần|times)/)[1]; assert.equal(times, 3);
  w.pick('a', 6); assert.deepEqual(w.calls, []);
  w.pick('b', 3); w.pick('a', 4); assert.deepEqual(w.calls, ['plus-pieces']);
  assert.ok(w.text('msg', lang).includes(String(2 * 4 * 3)), 'the missing cells are told');
  enter('minus-corner');
  assert.equal(+task('minus-corner', lang).match(/(\d) (?:cặp|pairs)/)[1], 2);
  assert.equal(w.calls.length, 1, 'one pair is not enough');
  w.pick('b', 2); assert.deepEqual(w.calls, TASKS.slice(0, 2));
  enter('cut-move'); assert.equal(w.calls.length, 2, 'the L alone is not enough');
  w.tap('move'); assert.deepEqual(w.calls, TASKS.slice(0, 3));
  assert.ok(w.text('out', lang).includes('(a + b)(a − b) = ' + (4 + 2) + ' · ' + (4 - 2)));
  enter('mental');
  const asked = task('mental', lang).match(/(\d+)² \D*(\d+) · (\d+)/); assert.ok(asked);
  const at = (f) => { const i = m.MENTAL.findIndex(f); assert.ok(i >= 0, 'the lab offers it'); return i; };
  w.pick('mental', at((e) => e.n === +asked[1])); assert.equal(w.calls.length, 3, 'a square alone');
  assert.ok(w.text('out', lang).includes(m.fmt((+asked[1]) ** 2)));
  w.pick('mental', at((e) => e.x === +asked[2] && e.y === +asked[3])); assert.deepEqual(w.calls, TASKS);
  assert.ok(w.text('out', lang).includes(m.fmt(asked[2] * asked[3])));
  w.pick('mode', 'diff'); w.tap('move', 3); w.pick('mode', 'plus'); w.pick('a', 7); w.pick('a', 8); w.pick('mode', 'minus'); w.pick('a', 9);
  assert.deepEqual(w.calls, TASKS, 'each task is reported once');
});
test('lab: the wrong work does not finish a task', () => {
  const run = (f) => { const w = open(); f(w); return w.calls; };
  assert.deepEqual(run((w) => { w.pick('a', 6); w.pick('a', 5); w.pick('a', 6); }), [], 'two pairs, however often');
  assert.deepEqual(run((w) => { w.pick('mode', 'minus'); w.pick('a', 5); w.pick('b', 2); }), [], 'the same pair again');
  assert.deepEqual(run((w) => { w.pick('mode', 'diff'); w.pick('a', 7); w.pick('b', 3); }), [], 'without cutting');
  assert.deepEqual(run((w) => { w.pick('mode', 'mental'); m.MENTAL.forEach((e, i) => { if (e.kind === 'square') w.pick('mental', i); }); }), [], 'squares only, no product');
});
test('lab: Luật 91 for every a and b in every picture', () => {
  const w = open(), errs = [];
  let seen = 0;
  const look = (n) => { const l = w.svgs(); assert.equal(l.length, 1, n); seen++; errs.push(...checkSvgRule91(l[0], n)); };
  for (const md of ['plus', 'minus', 'diff']) {
    w.pick('mode', md);
    for (const a of m.A_VALUES) { w.pick('a', a); for (const b of m.B_VALUES) {
      if (!m.fitsB(a, b, md)) continue;
      w.pick('b', b); look(md + ' ' + a + ',' + b);
      if (md === 'diff') { w.tap('move'); look('diff moved ' + a + ',' + b); w.tap('move'); }
    } }
  }
  w.pick('mode', 'mental'); assert.equal(w.svgs().length, 0, 'mental maths has no picture');
  assert.ok(seen > 100, 'pictures measured: ' + seen);
  assert.deepEqual([...new Set(errs)], []);
});

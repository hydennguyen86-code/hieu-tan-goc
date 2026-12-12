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

test('c-mental: 98^2 = 10 000 - 400 + 4 = 9 604', () => {
  const q = checkOf('c-mental');
  const ok = correctOption(q);
  const nums = ok.text.en.replace(/\s+/g, '').match(/^(\d+)−(\d+)\+(\d+)=(\d+)$/);
  assert.ok(nums, ok.text.en);
  const [, a2, twoab, b2, res] = nums.map(Number);
  assert.equal(a2, 100 * 100); assert.equal(twoab, 2 * 100 * 2); assert.equal(b2, 2 * 2);
  assert.equal(a2 - twoab + b2, 98 * 98); assert.equal(res, 9604);
  assert.equal(m.mentalSquare(98).total, res);
  // every wrong option really gives a different number
  q.options.filter((o) => !o.correct).forEach((o) => {
    const r = Number(o.text.en.replace(/\s+/g, '').split('=').pop());
    assert.notEqual(r, 9604, o.text.en);
  });
});

test('p-forget: (x + 3)^2 = x^2 + 6x + 9 (and not x^2 + 9)', () => {
  const ok = correctOption(practiceOf('p-forget'));
  const poly = parsePoly(ok.text.en.replace(/^.*it is\s*/, ''));
  same(trim(poly), trim(pmul(P(3, 1), P(3, 1))));
  same(trim(poly), [9, 6, 1]);
  assert.notEqual(peval([9, 0, 1], 2), peval(poly, 2), 'x^2 + 9 is not the square');
});

test('p-minus: (2x - 1)^2 = 4x^2 - 4x + 1', () => {
  const q = practiceOf('p-minus');
  const ok = correctOption(q);
  same(trim(polyOf(ok)), trim(pmul(P(-1, 2), P(-1, 2))));
  same(trim(polyOf(ok)), [1, -4, 4]);
  for (const x of [-2, 0, 1, 3]) assert.equal(peval(polyOf(ok), x), (2 * x - 1) * (2 * x - 1));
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

test('p-negative: (a - b)^2 with a = 2, b = 5 is 9', () => {
  const ok = correctOption(practiceOf('p-negative'));
  assert.match(ok.text.en, /^9\b/);
  assert.equal((2 - 5) * (2 - 5), 9);
  assert.equal(m.check(2, 5, 'minus').left, 9);
  assert.equal(m.check(2, 5, 'minus').right, 9);
  assert.equal(4 - 20 + 25, 9);
  assert.equal(m.check(2, 5, 'minus').equal, true, 'the identity holds even when b > a');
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

test('p-like (connect): xy and yx are like terms, so (x + y)^2 = x^2 + 2xy + y^2', () => {
  const q = practiceOf('p-like');
  assert.equal(q.kind, 'connect');
  const ok = correctOption(q);
  assert.match(ok.text.en, /xy/); assert.match(ok.text.en, /yx/); assert.match(ok.text.en, /like terms/);
  assert.equal(q.options.filter((o) => /like terms/.test(o.text.en) && o.correct).length, 1);
  // xy = yx for numbers, and (x + y)(x + y) = x^2 + 2xy + y^2
  for (const [x, y] of [[2, 3], [-1, 4], [5, 5], [0, 7]]) {
    assert.equal(x * y, y * x);
    assert.equal((x + y) * (x + y), x * x + x * y + y * x + y * y);
    assert.equal((x + y) * (x + y), x * x + 2 * x * y + y * y);
  }
  assert.ok(q.explain && q.explain.en);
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
});

test('a-pond: the yard around the pond is (12 + 8)(12 - 8) = 80 m2', () => {
  const q = applyOf('a-pond');
  const ok = correctOption(q);
  assert.match(ok.text.en, /\(12 \+ 8\)\(12 − 8\)\s*=\s*80/);
  assert.equal((12 + 8) * (12 - 8), 80);
  assert.equal(12 * 12 - 8 * 8, 80);
  assert.equal(m.check(12, 8, 'diff').left, 80); assert.equal(m.check(12, 8, 'diff').right, 80);
  q.options.filter((o) => !o.correct).forEach((o) => {
    const v = Number((o.text.en.match(/=\s*(\d+)\s*m/) || [])[1]);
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
test('nguồn mở đợt 3: m8-id-whatif-plot-2m — the 20 m plot grows 2 m a side: 22² − 20² = 84; drawn to scale, no 84 shown', () => {
  assert.ok(lesson.version >= 5);
  const q = practiceOf('m8-id-whatif-plot-2m');
  assert.ok(q && q.kind === 'what-if');
  const pq = steps.practice.questions;
  assert.equal(pq.indexOf(q), pq.findIndex((x) => x.id === 'p-order') + 1);
  assert.ok(pq.length <= 8);
  assert.equal(22 * 22 - 20 * 20, 84); assert.equal(2 * 20 * 2 + 2 * 2, 84);
  assert.equal(correctOption(q).text.en, '84 m²');
  same(q.options.filter((o) => !o.correct).map((o) => o.text.en), ['80 m²', '44 m²']);
  assert.equal(2 * 20 * 2, 80, 'forgot the corner'); assert.equal(20 * 2 + 2 * 2, 44, 'only one strip');
  const p = pcs(q.figure.svg);
  same(p.map((x) => [x.w, x.h]), [[20, 20], [2, 20], [20, 2], [2, 2]]);
  const u = p[0].W / 20;
  p.forEach((x) => assert.ok(Math.abs(x.W - x.w * u) < 0.15 && Math.abs(x.H - x.h * u) < 0.15, 'piece ' + x.w + ' x ' + x.h + ' to scale'));
  assert.equal(p.reduce((t, x) => t + x.w * x.h, 0) - 400, 84);
  assert.doesNotMatch(q.figure.svg, />[^<]*84[^<]*</, 'the answer is not written');
  assert.match(q.figure.svg, />Tăng thêm: \? m²</);
  bigFonts(q.figure.svg);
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

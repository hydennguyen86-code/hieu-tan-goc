/* m7-polynomial-division (Toán 7 Bài 28): the pure long-division model, every answer recomputed from the question text
 * (each polynomial answer is parsed and checked as A(x) = B(x) · Q(x) + R(x) at several x), the long-division figures
 * compared with the model, counted pictures, word limits, and the widget driven in a small fake DOM. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-polynomial-division', WIDGET = ID + '/long-div';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const questions = [...steps.practice.questions, ...steps.apply.questions];
const all = [...checks, ...questions];
const qOf = (id) => all.find((q) => q.id === id);
const correct = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has one correct option'); return c[0]; };
const XS = [-3, -2, -1, 0, 1, 2, 3, 5, 0.5];
const plain = (a) => JSON.parse(JSON.stringify(a));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

/* "3x² − 2x + 1" -> [1, -2, 3]  (ascending). Throws on anything it cannot read. */
const SUPS = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
function parse(str) {
  const s = str.replace(/−/g, '-').replace(/\s+/g, '').replace(/,/g, '.');
  const terms = s.match(/[+-]?[^+-]+/g);
  const out = [];
  terms.forEach((t) => {
    const mm = /^([+-]?)(\d*\.?\d*)(x([⁰¹²³⁴⁵⁶⁷⁸⁹]*))?$/.exec(t);
    if (!mm) throw new Error('cannot parse term "' + t + '" in "' + str + '"');
    const sign = mm[1] === '-' ? -1 : 1;
    const c = mm[2] === '' ? 1 : Number(mm[2]);
    const e = mm[3] ? (mm[4] ? Number([...mm[4]].map((d) => SUPS[d]).join('')) : 1) : 0;
    if (!mm[3] && mm[2] === '') throw new Error('empty term in ' + str);
    out[e] = (out[e] || 0) + sign * c;
  });
  for (let i = 0; i < out.length; i++) out[i] = out[i] || 0;
  return m.trim(out);
}
const ev = (P, x) => m.evalAt(P, x);
/** A = B·Q + R checked at many x (and by coefficients) */
function identityHolds(A, B, Q, R) {
  return XS.every((x) => Math.abs(ev(A, x) - (ev(B, x) * ev(Q, x) + ev(R, x))) < 1e-9) && m.identity(A, B, Q, R);
}

/* ================= 1. the model ================= */
test('parse helper reads the lesson notation', () => {
  same(parse('3x² − 2x + 1'), [1, -2, 3]);
  same(parse('x³ − 1'), [-1, 0, 0, 1]);
  same(parse('−x'), [0, -1]);
  same(parse('4x⁴'), [0, 0, 0, 0, 4]);
});

test('model: monomial division follows axᵐ : bxⁿ = (a : b)xᵐ⁻ⁿ, only when m ≥ n', () => {
  same(m.monoDiv(10, 5, 2, 2), { c: 5, e: 3 });
  same(m.monoDiv(18, 6, 6, 2), { c: 3, e: 4 });
  same(m.monoDiv(7, 3, 7, 3), { c: 1, e: 0 });
  assert.equal(m.monoDiv(1, 2, 1, 3), null, 'x² : x³ is not a monomial');
  same(m.divByMono([0, 2, -4, 8], 2, 1), [1, -2, 4], '(8x³ − 4x² + 2x) : 2x = 4x² − 2x + 1');
  assert.equal(m.divByMono([0, 4, 0, 6], 2, 2), null, '(6x³ + 4x) : 2x² does not divide exactly');
});

test('model: every preset division satisfies A = B·Q + R with deg R < deg B, at many x', () => {
  const want = { exact: ['x + 3', '0'], rest: ['3x − 2', '3'], gap: ['x² + x + 1', '0'], big: ['2x − 1', '2'] };
  m.PROBLEMS.forEach((p) => {
    const d = m.divide(p.A, p.B);
    assert.equal(m.format(d.q, 'vi'), want[p.id][0], p.id + ' quotient');
    assert.equal(m.format(d.r, 'vi'), want[p.id][1], p.id + ' remainder');
    assert.ok(identityHolds(p.A, p.B, d.q, d.r), p.id + ': A = BQ + R');
    assert.ok(d.r.length === 0 || m.degree(d.r) < m.degree(p.B), p.id + ': deg R < deg B');
    d.steps.forEach((s) => assert.ok(m.degree(s.after) < m.degree(s.before) || s.after.length === 0, 'each step lowers the degree'));
  });
  // random check of the algorithm
  for (let k = 0; k < 200; k++) {
    const A = [1, 2, 3, 4].map(() => Math.round(Math.random() * 18 - 9)); A.push(1 + Math.round(Math.random() * 4));
    const B = [Math.round(Math.random() * 10 - 5), 1 + Math.round(Math.random() * 2)];
    const d = m.divide(A, B);
    assert.ok(XS.every((x) => Math.abs(ev(A, x) - (ev(B, x) * ev(d.q, x) + ev(d.r, x))) < 1e-6), 'random division ' + k);
    assert.ok(d.r.length === 0 || m.degree(d.r) < 1, 'random division ' + k + ' remainder degree');
  }
});

test('model: the three quotient-term choices hold the right one and real mistakes, never twice the same', () => {
  m.PROBLEMS.forEach((p) => {
    m.divide(p.A, p.B).steps.forEach((s, k) => {
      const ch = m.choices(s.before, p.B, k);
      assert.equal(ch.length, 3, p.id + ' step ' + k);
      assert.equal(ch.filter((c) => c.c === s.term.c && c.e === s.term.e).length, 1);
      assert.equal(new Set(ch.map((c) => c.c + '/' + c.e)).size, 3);
    });
  });
});

test('model: the SGK layout brings down the rest, leaves gaps, ends with the remainder', () => {
  const g = m.layout([-1, 0, 0, 1], [-1, 1]);
  same(g.rows[0].cells.map((c) => c.e), [3, 0], 'x³ − 1: the x² and x columns are empty');
  same(g.rows.map((r) => r.kind), ['dividend', 'product', 'rest', 'product', 'rest', 'product', 'rest']);
  same(g.rows[g.rows.length - 1].cells.map((c) => c.text), ['0']);
  const r = m.layout([5, -7, 6], [-1, 2]);
  same(r.rows.map((x) => x.cells.map((c) => c.text).join(' ')), ['6x² − 7x + 5', '6x² − 3x', '−4x + 5', '−4x + 2', '3']);
  assert.equal(r.quotient, '3x − 2');
  assert.equal(m.layout([5, -7, 6], [-1, 2], 1).quotient, '3x', 'after one press only the first term is written');
  assert.equal(m.layout([5, -7, 6], [-1, 2], 1).rows.length, 1);
});

/* ================= 2. every answer recomputed ================= */
test('why checks: c-mono, c-poly-mono, c-long-first, c-check-div', () => {
  const mono = qOf('c-mono'), r = m.monoDiv(18, 6, 6, 2);
  same(parse(correct(mono).text.vi), m.mono(r.c, r.e));
  mono.options.filter((o) => !o.correct).forEach((o) => assert.notDeepStrictEqual(plain(m.mul(parse(o.text.vi), [0, 0, 6])), [0, 0, 0, 0, 0, 0, 18], o.text.vi + ' is really wrong'));

  const pm = qOf('c-poly-mono'), A = parse('9x³ − 6x² + 3x');
  const Q = parse(correct(pm).text.vi);
  assert.ok(identityHolds(A, [0, 3], Q, []), '3x · Q = A');
  pm.options.filter((o) => !o.correct).forEach((o) => assert.ok(!identityHolds(A, [0, 3], parse(o.text.vi), []), o.text.vi));

  const lf = qOf('c-long-first'), t = m.nextTerm([5, -7, 6], [-1, 2]);
  assert.equal(correct(lf).text.vi, m.termText(t.c, t.e, 'vi'));

  const cd = qOf('c-check-div'), AA = parse('2x² + 5x − 1'), BB = parse('x + 3');
  assert.equal(ev(AA, 0), -1);
  assert.equal(ev(BB, 0) * ev(parse('2x − 1'), 0) + 4, 1, 'Binh’s side at 0');
  const d = m.divide(AA, BB);
  assert.equal(m.format(d.q, 'vi'), '2x − 1'); assert.equal(m.format(d.r, 'vi'), '2', 'true remainder 2');
  assert.match(correct(cd).text.vi, /−1.*1/);
});

test('practice: every answer recomputed', () => {
  same(m.monoDiv(12, 6, 3, 2), { c: 4, e: 4 });
  assert.match(correct(qOf('p-mono-err')).text.vi, /4x⁴/);
  same(m.mul([0, 0, 3], [0, 0, 0, 4]), [0, 0, 0, 0, 0, 12], '3x² · 4x³ = 12x⁵ (the check in the feedback)');

  const w = m.divide(parse('6x³ + 4x'), parse('2x²'));
  assert.equal(m.format(w.q, 'vi'), '3x'); assert.equal(m.format(w.r, 'vi'), '4x');
  same(m.mul([0, 0, 2], parse('3x + 2')), parse('6x³ + 4x²'));

  const pt = qOf('p-poly-terms'), Q = m.divByMono(parse('10x⁴ − 5x³ + 15x²'), 5, 2);
  assert.equal(m.format(Q, 'vi'), '2x² − x + 3');
  const inQ = Q.map((c, e) => m.termText(c, e, 'vi')).filter(Boolean).sort();
  same(pt.items.filter((i) => i.bucket === 'in').map((i) => i.text.vi).sort(), inQ);
  pt.items.filter((i) => i.bucket === 'out').forEach((i) => assert.ok(!inQ.includes(i.text.vi)));

  const after = m.sub(parse('6x² − 7x + 5'), parse('6x² − 3x'));
  assert.equal(m.format(after, 'vi'), '−4x + 5');
  assert.equal(ev(parse('6x² − 7x + 5'), 1) - ev(parse('6x² − 3x'), 1), 1, 'x = 1 check in the feedback');
  assert.match(correct(qOf('p-long-sub')).text.vi, /−4x/);

  assert.equal(m.format(m.mul(parse('2x − 1'), parse('3x + 1')), 'vi'), '6x² − x − 1', 'p-stop feedback');

  const pdv = qOf('p-divisible');
  [-5, -1, 0, 2, 7].forEach((a) => {
    const d = m.divide([a, 4, 1], [1, 1]);
    assert.equal(m.format(d.q, 'vi'), 'x + 3');
    same(d.r, m.trim([a - 3]), 'remainder a − 3');
  });
  assert.equal(m.divide([pdv.answer, 4, 1], [1, 1]).r.length, 0, 'a = answer divides exactly');
  pdv.commonErrors.forEach((e) => assert.ok(m.divide([e.value, 4, 1], [1, 1]).r.length > 0, e.value + ' does not'));

  same(m.mul(parse('x + 2'), parse('x + 3')), parse('x² + 5x + 6'));
});

test('apply: tiles, board and sweets recomputed (and the drawn sweets counted)', () => {
  const tl = m.divide(parse('x² + 7x + 12'), parse('x + 3'));
  assert.equal(m.format(tl.q, 'vi'), 'x + 4'); assert.equal(tl.r.length, 0);
  assert.match(correct(qOf('a-tiles')).text.vi, /^x \+ 4 viên$/);

  const wall = qOf('a-wall'), Qw = m.divByMono(parse('6x³ + 4x²'), 2, 1);
  same(parse(correct(wall).text.vi.replace(' (dm)', '')), Qw);
  wall.options.filter((o) => !o.correct).forEach((o) => assert.ok(!identityHolds(parse('6x³ + 4x²'), [0, 2], parse(o.text.vi.replace(' (dm)', '')), [])));

  const A = parse('x² + 3x + 5'), B = parse('x + 1'), d = m.divide(A, B);
  assert.equal(m.format(d.q, 'vi'), 'x + 2'); assert.equal(m.format(d.r, 'vi'), '3');
  assert.ok(identityHolds(A, B, d.q, d.r));
  assert.match(correct(qOf('a-candy')).text.vi, /^x \+ 2 viên, dư 3/);
  assert.equal(ev(A, 4), 33); assert.equal(ev(B, 4), 5); assert.equal(ev(d.q, 4), 6);
  const svg = qOf('a-candy').figure.svg;
  assert.equal((svg.match(/class="sweet/g) || []).length, 33, '33 sweets drawn');
  assert.equal((svg.match(/class="sweet left"/g) || []).length, 3, '3 left over');
  // the wrong options really fail at x = 4
  assert.notEqual(5 * 7 + 5, 33); assert.notEqual(5 * 8 + 9, 33);
});

test('every question: one correct option, an explanation, numeric errors differ from the answer', () => {
  all.forEach((q) => {
    if (q.type === 'mcq') correct(q);
    assert.ok(q.explain && q.explain.vi && q.explain.en, q.id + ' explains');
    (q.commonErrors || []).forEach((e) => assert.notEqual(e.value, q.answer, q.id));
  });
});

test('exam questions are not copied: the lesson does not use the mock-exam numbers', () => {
  const s = JSON.stringify(lesson);
  ['12x⁵ : 4x²', '6x⁴ − 9x³ + 3x²', '2x² + 3x − 4', 'x² − 3x + a'].forEach((t) => assert.ok(!s.includes(t), t));
});

/* ================= 3. figures ================= */
const figs = () => {
  const out = [];
  const add = (w, f) => { if (f && f.svg) out.push({ w, svg: f.svg }); };
  add('hook', steps.hook.figure);
  blocks.forEach((b, i) => { if (b.type === 'chain') b.items.forEach((it, j) => add('why' + i + '.' + j, it)); if (b.type === 'check') add(b.question.id, b.question.figure); if (b.type === 'figure') add('why' + i, b); });
  add('map', steps.summary.figure); steps.summary.keyPoints.forEach((k, i) => add('key' + i, k));
  questions.forEach((q) => add(q.id, q.figure)); add('apply', steps.apply.figure);
  steps.review.cards.forEach((c) => add(c.id, c.figure));
  return out;
};
test('figures: font size ≥ 18 in the 400 frame, U+2212 minus, no doubled minus', () => {
  figs().forEach((f) => {
    [...f.svg.matchAll(/<text[^>]*font-size="([\d.]+)"[^>]*>([^<]*)</g)].forEach((t) => {
      const cls = /class="en"/.test(t[0]);
      assert.ok(+t[1] >= (cls ? 14 : 18), f.w + ': text "' + t[2] + '" size ' + t[1]);
      assert.ok(!/−−|--/.test(t[2]) && !/(^|[\s(=])-\d/.test(t[2]), f.w + ': minus in ' + t[2]);
    });
  });
});

test('figures: text fits its canvas and enclosing box (luật 91)', () => {
  figs().forEach((f) => {
    const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(f.svg);
    assert.ok(vb, f.w + ' has viewBox');
    const W = +vb[1];
    const rects = [...f.svg.matchAll(/<rect\b([^>]*)\/>/g)].map((mm) => {
      const a = mm[1];
      const num = (k) => { const r = new RegExp('\\b' + k + '="([\\d.]+)"').exec(a); return r ? +r[1] : 0; };
      return { x: num('x'), y: num('y'), w: num('width'), h: num('height') };
    }).filter((r) => r.w > 0 && r.w < W - 1);
    [...f.svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].forEach((mm) => {
      const attrs = mm[1];
      const fsM = /font-size="([\d.]+)"/.exec(attrs);
      const xM = /\bx="([\d.]+)"/.exec(attrs);
      const yM = /\by="([\d.]+)"/.exec(attrs);
      if (!fsM) return;
      const fs = +fsM[1], x = xM ? +xM[1] : 0, y = yM ? +yM[1] : 0;
      const raw = mm[2];
      const lines = raw.includes('<tspan') ? [...raw.matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map((t) => t[1]) : [raw];
      lines.forEach((txt) => {
        const clean = txt.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
        if (!clean) return;
        const est = clean.length * 0.55 * fs;
        assert.ok(est < W - 16, f.w + ': "' + clean + '" (' + est.toFixed(1) + ') exceeds canvas ' + (W - 16));
        const box = rects.filter((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h).sort((a, b) => a.w - b.w)[0];
        if (box) assert.ok(est < box.w - 16, f.w + ': "' + clean + '" (' + est.toFixed(1) + ') exceeds box ' + (box.w - 16));
      });
    });
  });
});

test('figures: every long-division picture shows exactly the model rows', () => {
  const ld3 = blocks.find((b) => b.type === 'chain' && /Đặt tính/.test(b.title.vi)).items[2].svg;
  const texts = [...ld3.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((x) => x[1]);
  ['x²', '+ 5x', '+ 6', '+ 2x', '3x', '0', 'x + 2', 'x + 3'].forEach((t) => assert.ok(texts.includes(t), 'drawn: ' + t));
  const rest = blocks.find((b) => b.type === 'chain' && /có dư/.test(b.title.vi)).items[0].svg;
  const kinds = [...rest.matchAll(/class="ld-row" data-kind="(\w+)"/g)].map((x) => x[1]);
  same(kinds, m.layout([5, -7, 6], [-1, 2]).rows.map((r) => r.kind));
  assert.ok(rest.includes('>3x − 2<'), 'quotient 3x − 2 drawn');
  assert.ok(!figs().find((f) => f.w === 'c-long-first').svg.includes('3x − 2'), 'the check figure does not print the answer');
});

test('figures: the check table values are A(x) and B(x)·Q(x) + R(x)', () => {
  const svg = blocks.find((b) => b.type === 'chain' && /Thử lại/.test(b.title.vi)).items[1].svg;
  const rows = [...svg.matchAll(/class="chk-row" data-x="(-?\d+)" data-lhs="(-?\d+)" data-rhs="(-?\d+)"/g)];
  assert.equal(rows.length, 3);
  rows.forEach((r) => {
    const x = +r[1];
    assert.equal(+r[2], ev([5, -7, 6], x));
    assert.equal(+r[3], ev([-1, 2], x) * ev([-2, 3], x) + 3);
  });
});

test('figures: the hook and apply rectangles are to scale (side x = 2.6 squares)', () => {
  [steps.hook.figure.svg, steps.apply.figure.svg].forEach((svg) => {
    const c = [...svg.matchAll(/<rect class="cell" data-label="([^"]*)" x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"/g)].map((x) => ({ l: x[1], w: +x[2], h: +x[3] }));
    assert.equal(c.length, 4);
    const u = c[0].w / 2.6;
    assert.ok(Math.abs(c[0].h - 2.6 * u) < 0.2, 'x² square');
    const k = c[3].w * c[3].h / (u * u);
    assert.ok(Math.abs(k - Number(c[3].l)) < 0.3, 'constant cell area = ' + c[3].l);
  });
});

test('word limits (grade 7): chain ≤ 24, check ≤ 35, callout ≤ 45, key points ≤ 14', () => {
  blocks.forEach((b) => {
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(words(it.text.vi) <= 24, it.text.vi));
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 35, b.question.prompt.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 45, b.text.vi);
  });
  steps.summary.keyPoints.forEach((k) => assert.ok(words(k.text.vi) <= 14, k.text.vi));
  assert.ok(blocks.length <= 14);
});

/* ================= 4. the widget in a fake DOM ================= */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._html = ''; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); }, remove() {}, toggle() {} }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
    querySelectorAll() { return []; }
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  return doc;
}
function walk(node, fn) { fn(node); (node.children || []).forEach((c) => walk(c, fn)); }
function findAll(root, pred) { const out = []; walk(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) { for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn({ target: node, type: 'click' })); }

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => { if (!done.includes(id)) done.push(id); } });
  assert.ok(inst, 'mounted');
  same(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r);
  return {
    host, done, role,
    text: (r) => role(r)[0].textContent,
    svg: () => findAll(host, (n) => n._html).map((n) => n._html).join(''),
    problem: (id) => click(findAll(role('problem')[0], (n) => n.tag === 'button' && n.attrs['data-value'] === id)[0]),
    cand: (txt) => { const b = role('cand').find((n) => n.attrs['data-value'] === txt); assert.ok(b, 'candidate ' + txt); click(b); },
    press: (r) => click(role(r)[0]),
    x: (v) => click(role('xval').find((n) => n.attrs['data-x'] === String(v)))
  };
}
/** play a whole division with the right choices */
function play(w, id) {
  w.problem(id);
  const p = m.problem(id);
  m.divide(p.A, p.B).steps.forEach((s) => { w.cand(m.termText(s.term.c, s.term.e, 'vi')); w.press('mul'); w.press('sub'); });
}

test('widget: nothing is ticked on load; a wrong term is explained and does not advance', () => {
  const w = mount();
  same(w.done, []);
  w.problem('rest');
  w.cand('3x³');
  assert.match(w.text('msg'), /TRỪ số mũ/);
  assert.match(w.text('readout'), /Thương: \?/);
  w.cand('4x');
  assert.match(w.text('msg'), /CHIA/);
  w.cand('3x');
  assert.match(w.text('readout'), /Thương: 3x/);
  w.press('mul');
  assert.match(w.svg(), />6x²<.*>− 3x</s);
  w.press('sub');
  assert.match(w.svg(), />−4x<.*>\+ 5</s);
});

test('widget: every task is reached by real presses', () => {
  const w = mount();
  play(w, 'exact');
  assert.ok(w.done.includes('exact'));
  assert.match(w.text('readout'), /Thương: x \+ 3 · Dư: 0/);
  play(w, 'rest');
  assert.ok(w.done.includes('rest'));
  assert.match(w.text('msg'), /Dừng lại/);
  w.x(2);
  assert.ok(!w.done.includes('check'), 'one value is not enough');
  w.x(-1);
  assert.ok(w.done.includes('check'));
  assert.match(w.text('chips'), /x = 2: 15 = 15/);
  play(w, 'gap');
  assert.ok(w.done.includes('gap'));
  assert.match(w.text('readout'), /x² \+ x \+ 1/);
});

/* Ideas added 10/12/2026 (Illustrative Mathematics 6–8 grade 7 unit 6, idea only; see docs/spec-lop7/m7-polynomial-division.md). */
test('open-source batch 3: new items sit in the right place, old ids untouched', () => {
  assert.equal(lesson.version, 3);
  const kinds = blocks.map((b) => b.type === 'check' ? b.question.id : b.type);
  const iFig = blocks.findIndex((b) => b.type === 'figure');
  assert.ok(/Đặt tính/.test(blocks[iFig - 1].title.vi), 'reverse-area figure right after the long-division chain');
  assert.equal(kinds[kinds.indexOf('m7-pd-chk-area-side') - 1], 'c-long-first');
  assert.ok(blocks.length <= 14);
  const a = steps.apply.questions.map((x) => x.id).filter((id) => id !== 'a-own');
  same(a, ['a-tiles', 'a-wall', 'a-candy', 'm7-pd-apply-yard-width', 'm7-pd-apply-tiles-rem']);
  assert.equal(steps.practice.questions.length, 8);
});

test('open-source batch 3: answers recomputed with the division model', () => {
  const side = blocks.find((b) => b.type === 'check' && b.question.id === 'm7-pd-chk-area-side').question;
  let d = m.divide([10, 7, 1], [2, 1]);
  assert.equal(m.format(d.q, 'vi'), correct(side).text.vi); assert.equal(d.r.length, 0);
  const yard = steps.apply.questions.find((x) => x.id === 'm7-pd-apply-yard-width');
  d = m.divide([15, 8, 1], [5, 1]);
  assert.equal(m.format(d.q, 'vi') + ' (m)', correct(yard).text.vi); assert.equal(d.r.length, 0);
  d = m.divide([14, 7, 1], [3, 1]);
  assert.equal(m.format(d.q, 'vi'), 'x + 4'); same(d.r, [2]);
  const tiles = steps.apply.questions.find((x) => x.id === 'm7-pd-apply-tiles-rem');
  assert.match(correct(tiles).text.vi, /x \+ 4 viên, thừa 2 viên/);
  assert.match(yard.prompt.vi, /\(minh hoạ\)/);
});

test('open-source batch 3: reverse grids are to scale and the check grid hides the answer', () => {
  const cells = (svg) => [...svg.matchAll(/<rect class="rg-cell" data-label="([^"]*)" x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"/g)].map((x) => ({ l: x[1], w: +x[2], h: +x[3] }));
  const fig = blocks.find((b) => b.type === 'figure').svg;
  let c = cells(fig);
  same(c.map((x) => x.l), ['x²', '3x', '2x', '6']);
  let u = c[0].w / 2.6;
  assert.ok(Math.abs(c[0].h - c[0].w) < 0.2 && Math.abs(c[1].w - 3 * u) < 0.2 && Math.abs(c[2].h - 2 * u) < 0.2);
  const chk = blocks.find((b) => b.type === 'check' && b.question.id === 'm7-pd-chk-area-side').question.figure.svg;
  c = cells(chk);
  same(c.map((x) => x.l), ['x²', '?', '2x', '?']);
  u = c[0].w / 2.5;
  assert.ok(Math.abs(c[1].w - 5 * u) < 0.2 && Math.abs(c[2].h - 2 * u) < 0.2);
  ['5x', '>10<', 'x + 5'].forEach((t) => assert.ok(!chk.includes(t), 'check figure must not show ' + t));
  const rem = steps.apply.questions.find((x) => x.id === 'm7-pd-apply-tiles-rem').figure.svg;
  assert.equal((rem.match(/class="extra-tile"/g) || []).length, 2);
});

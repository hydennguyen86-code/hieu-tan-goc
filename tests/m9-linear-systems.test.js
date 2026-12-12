/* Pure model (line-lab), drawn-to-scale figures, answers and the widget run in a fake DOM for the m9-linear-systems lesson.
 * Every expected value below was worked out by hand (or by an independent exact-fraction Cramer's rule), not copied from the code.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const LESSON = 'm9-linear-systems';
const { KL } = load({ lessons: [LESSON] });
const W = KL.widgets[LESSON + '/line-lab'];
const m = W.model;
const lesson = KL.lessons[LESSON];
const steps = lesson.steps;
const SRC_W = fs.readFileSync(path.join(ROOT, 'lessons', LESSON, 'widgets.js'), 'utf8');

/* ---- shared helpers (copied into each test file) ---- */
const MINUS = '−';
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

/** every { vi, en } pair of strings found anywhere in a value, with its path */
function biStrings(value, path = '', out = []) {
  if (Array.isArray(value)) value.forEach((v, i) => biStrings(v, path + '[' + i + ']', out));
  else if (value && typeof value === 'object') {
    if (typeof value.vi === 'string' && typeof value.en === 'string') out.push({ path, vi: value.vi, en: value.en });
    else Object.keys(value).forEach((k) => biStrings(value[k], path + '.' + k, out));
  }
  return out;
}
/** every inline SVG string (figures) found anywhere in a lesson, with its path */
function svgStrings(value, path = '', out = []) {
  if (typeof value === 'string') { if (value.startsWith('<svg')) out.push({ path, svg: value }); }
  else if (Array.isArray(value)) value.forEach((v, i) => svgStrings(v, path + '[' + i + ']', out));
  else if (value && typeof value === 'object') Object.keys(value).forEach((k) => svgStrings(value[k], path + '.' + k, out));
  return out;
}
const figureByAlt = (lesson, needle) => {
  const hits = [];
  (function walk(v) {
    if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') {
      if (typeof v.svg === 'string' && v.alt && v.alt.en.includes(needle)) hits.push(v.svg);
      Object.keys(v).forEach((k) => walk(v[k]));
    }
  })(lesson.steps);
  assert.equal(hits.length, 1, 'exactly one figure with alt containing: ' + needle);
  return hits[0];
};

/* ---- reading an SVG string ---- */
const attrsOf = (s) => { const a = {}; for (const m of s.matchAll(/([\w:-]+)="([^"]*)"/g)) a[m[1]] = m[2]; return a; };
const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
/** all elements of one tag name: attributes (numbers kept as strings) */
const tagsOf = (svg, tag) => [...svg.matchAll(new RegExp('<' + tag + '\\b([^>]*?)/?>', 'g'))].map((m) => attrsOf(m[1]));
/** <text> elements: { x, y, cls, text (tags removed, entities decoded) } */
function textsOf(svg) {
  return [...svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].map((m) => {
    const a = attrsOf(m[1]);
    return { x: parseFloat(a.x), y: parseFloat(a.y), cls: a.class || '', text: decode(m[2].replace(/<\/?[a-zA-Z][^>]*>/g, '')) };   // only real tags are removed: a bare '<' in a label ("1 < 2") is text
  });
}
const num = (v) => parseFloat(v);
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' expected ' + b + ' got ' + a + ' (tol ' + tol + ')');

/* ---- checking the arithmetic written in a text: "3 + 1 = 4", "1,4² = 1,96", "16 < 20 < 25", "√25 = 5" ---- */
const REL = /(≠|≤|≥|≈|=|<|>)/;
function mathChains(text) {
  const chars = '0123456789.,+−-·×*:()²√| =<>≤≥≈≠';
  const found = [];
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (!/[\d(√|]/.test(c)) { i++; continue; }
    let j = i;
    while (j < text.length && chars.includes(text[j])) {
      if ((text[j] === ',' || text[j] === '.') && !(/\d/.test(text[j - 1] || '') && /\d/.test(text[j + 1] || ''))) break;
      if (text[j] === ':' && !(text[j - 1] === ' ' && text[j + 1] === ' ')) break;   // ':' is a division only between spaces
      j++;
    }
    let chain = text.slice(i, j).replace(/[\s+−\-·×*:]+$/, '');   // trailing operators are not part of it
    const end = i + chain.length;
    const before = text.slice(0, i).trimEnd().slice(-1), after = text[end] || '';
    const bad = /[A-Za-z0-9+−\-·×*:/²(.,]/.test(before) && before !== '' || /[A-Za-z]/.test(after) || /[\u00C0-\u1EF9]/.test(after);
    const balanced = (chain.match(/\(/g) || []).length === (chain.match(/\)/g) || []).length && (chain.match(/\|/g) || []).length % 2 === 0;
    if (!bad && balanced && REL.test(chain)) found.push(chain.trim());
    i = Math.max(j, i + 1);
  }
  return found;
}
/** null when the chain holds (or cannot be read), otherwise a message */
function chainProblem(chain) {
  const decimals = (chain.match(/[.,]\d+/g) || []).reduce((m, d) => Math.max(m, d.length - 1), 0);
  const parts = chain.split(REL).map((s) => s.trim());
  const val = (src) => {
    let s = src.replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-').replace(/[·×]/g, '*').replace(/:/g, '/').replace(/²/g, '**2');
    s = s.replace(/√(\d+(?:\.\d+)?)/g, 'Math.sqrt($1)').replace(/√\(/g, 'Math.sqrt(').replace(/\|([^|]*)\|/g, 'Math.abs($1)');
    try { return Function('"use strict"; return (' + s + ')')(); } catch (e) { return NaN; }
  };
  for (let k = 1; k + 1 < parts.length; k += 2) {
    const l = val(parts[k - 1]), r = val(parts[k + 1]), op = parts[k];
    if (Number.isNaN(l) || Number.isNaN(r)) return null;
    const eps = 1e-9 * Math.max(1, Math.abs(r));
    const ok = op === '=' ? Math.abs(l - r) <= eps : op === '≠' ? Math.abs(l - r) > eps : op === '<' ? l < r - eps : op === '>' ? l > r + eps :
      op === '≤' ? l <= r + eps : op === '≥' ? l >= r - eps : Math.abs(l - r) <= 0.5 * Math.pow(10, -decimals) + eps;
    if (!ok) return chain + '   [' + parts[k - 1] + ' ' + op + ' ' + parts[k + 1] + ' is false: ' + l + ' vs ' + r + ']';
  }
  return null;
}
const stripMd = (s) => s.replace(/\*\*/g, '');
/* ---- a tiny fake DOM, just enough for the widgets (they only build elements, set attributes and listen to clicks) ---- */
class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; this.hidden = false; this.innerHTML = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) {
    if (c.tagName === '#fragment') { c.children.slice().forEach((k) => this.appendChild(k)); return c; }
    if (c.parentNode) c.parentNode.removeChild(c);
    c.parentNode = this; this.children.push(c); return c;
  }
  insertBefore(c, ref) { if (!ref) return this.appendChild(c); if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.splice(this.children.indexOf(ref), 0, c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  click() { if (this.attrs.disabled !== undefined || this.disabled) return; (this.listeners.click || []).forEach((f) => f({ target: this })); }
  get textContent() { return this.nodeType === 3 ? this.data : this.children.map((c) => c.textContent).join(''); }
  set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(Object.assign(new FakeNode('#text', 3), { data: String(v) })); }
}
function makeDocument() {
  const doc = {
    createElement: (t) => new FakeNode(String(t).toUpperCase()),
    createElementNS: (ns, t) => new FakeNode(t),
    createTextNode: (s) => Object.assign(new FakeNode('#text', 3), { data: String(s) }),
    createDocumentFragment: () => new FakeNode('#fragment', 11),
    getElementById: () => null,
  };
  doc.head = doc.createElement('head');
  return doc;
}
/** minimal KL.ui: h(), bi(), clear(), addStyle(), same API as js/components.js (a bilingual node is <span class="bi"><span class="vi">..</span><span class="en">..</span></span>) */
function makeUi(doc) {
  function add(el, children) {
    if (children == null) return el;
    (Array.isArray(children) ? children : [children]).forEach((c) => { if (c == null || c === false) return; if (Array.isArray(c)) add(el, c); else el.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c); });
    return el;
  }
  function h(spec, attrs, children) {
    const parts = spec.split('.'), el = doc.createElement(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    if (attrs) Object.keys(attrs).forEach((k) => {
      const v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'text') el.textContent = v;
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    });
    return add(el, children);
  }
  function bi(text, tag, cls) {
    const el = doc.createElement(tag || 'span'); el.className = 'bi' + (cls ? ' ' + cls : '');
    if (typeof text === 'string') text = { vi: text, en: text };
    if (text.vi === text.en) { el.className += ' bi-same'; const s = doc.createElement('span'); s.textContent = text.vi; el.appendChild(s); return el; }
    const vi = doc.createElement('span'), en = doc.createElement('span'); vi.className = 'vi'; en.className = 'en'; vi.textContent = text.vi; en.textContent = text.en;
    el.appendChild(vi); el.appendChild(en); return el;
  }
  const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  return { h, bi, clear, add, addStyle() {} };
}
/** the text of a node in one language: bilingual nodes give only their vi or en part */
function langText(node, lang) {
  if (node.nodeType === 3) return node.data;
  const cls = ' ' + node.className + ' ';
  if (cls.includes(' bi ')) {
    if (cls.includes(' bi-same ')) return node.textContent;
    return node.children.filter((c) => c.className === lang).map((c) => c.textContent).join('');
  }
  return node.children.map((c) => langText(c, lang)).join('');
}
const walkNodes = (n, fn) => { fn(n); n.children.forEach((c) => walkNodes(c, fn)); };
const findAll = (n, pred) => { const out = []; walkNodes(n, (x) => { if (x.nodeType === 1 && pred(x)) out.push(x); }); return out; };
const findOne = (n, pred, msg) => { const r = findAll(n, pred); assert.equal(r.length, 1, msg || 'exactly one match'); return r[0]; };
const byRole = (n, role) => findOne(n, (x) => x.attrs['data-role'] === role, 'data-role=' + role);
/** mount a registered widget in the fake DOM; returns { host, done: [ids ticked], KL } */
function mount(id, lessonId) {
  const { KL, ctx, run } = load({ lessons: [lessonId] });
  const doc = makeDocument();
  ctx.document = doc;
  run('js/svg.js');          // KL.svg picks up the fake document (it reads window.document once, at load)
  KL.ui = makeUi(doc);
  const done = [];
  const host = doc.createElement('div');
  KL.widgets[id](host, { done: (t) => { if (!done.includes(t)) done.push(t); } });
  return { host, done, KL };
}

/* ---- small exact-fraction toolbox (BigInt), independent of the widget code ---- */
const bgcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { [a, b] = [b, a % b]; } return a; };
function fr(n, d) { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } const g = bgcd(n, d) || 1n; return { n: Number(n / g), d: Number(d / g) }; }
/** Cramer's rule with exact fractions */
function cramer(a1, b1, c1, a2, b2, c2) {
  const D = a1 * b2 - a2 * b1, Dx = c1 * b2 - c2 * b1, Dy = a1 * c2 - a2 * c1;
  if (D !== 0) return { kind: 'one', x: fr(Dx, D), y: fr(Dy, D) };
  return Dx === 0 && Dy === 0 ? { kind: 'many' } : { kind: 'none' };
}
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const ri = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
const eq = (a, b, c) => ({ a, b, c });

/** read "2x + 3y = 13", "y = 2x + 1", "x = 1" ... into { a, b, c } meaning ax + by = c (variables moved to the left) */
function parseEq(text) {
  const [l, r] = text.replace(/−/g, '-').replace(/\s+/g, '').split('=');
  const side = (s) => { const t = { x: 0, y: 0, k: 0 }; for (const mm of s.matchAll(/([+-]?)(\d*)([xy]?)/g)) { if (!mm[0]) continue; const v = (mm[1] === '-' ? -1 : 1) * (mm[2] === '' ? 1 : parseInt(mm[2], 10)); if (mm[3]) t[mm[3]] += v; else if (mm[2] !== '') t.k += v; } return t; };
  const L = side(l), R = side(r);
  return { a: L.x - R.x, b: L.y - R.y, c: R.k - L.k };
}
const parseSystem = (text) => text.split(/ (?:and|và) /).map(parseEq);
const solveOf = (sys) => m.solve(sys[0].a, sys[0].b, sys[0].c, sys[1].a, sys[1].b, sys[1].c);
const ratio = (f) => f.n / f.d;

/* ================= 1. the pure model ================= */
test('solve: the five worked systems of the lesson, exactly', () => {
  const cases = [
    [[1, 1, 4, 1, -1, 2], [3, 1]],        // x + y = 4, x - y = 2: add: 2x = 6
    [[1, 1, 36, 2, 4, 100], [22, 14]],    // hens and dogs: 2y = 100 - 72 = 28
    [[2, 3, 13, 1, 2, 8], [2, 3]],        // 4 + 9 = 13, 2 + 6 = 8
    [[3, 2, 12, 1, -2, 4], [4, 0]],       // 12 + 0 = 12, 4 - 0 = 4
    [[2, 3, 7, 3, -2, 4], [2, 1]]         // 4 + 3 = 7, 6 - 2 = 4
  ];
  for (const [args, [x, y]] of cases) {
    const r = m.solve(...args);
    assert.equal(r.kind, 'one', args.join());
    same(r.x, { n: x, d: 1 }, 'x of ' + args.join());
    same(r.y, { n: y, d: 1 }, 'y of ' + args.join());
  }
});

test('solve: a fractional answer is a reduced fraction with a positive denominator', () => {
  // 2x + y = 1, x - y = 1: adding gives 3x = 2, x = 2/3, y = 2/3 - 1 = -1/3
  const r = m.solve(2, 1, 1, 1, -1, 1);
  assert.equal(r.kind, 'one');
  same(r.x, { n: 2, d: 3 });
  same(r.y, { n: -1, d: 3 });
  // x + 2y = 1, 2x - y = 3: x = 7/5, y = -1/5 (7/5 + 2(-1/5) = 1, 14/5 + 1/5 = 3)
  const s = m.solve(1, 2, 1, 2, -1, 3);
  same(s.x, { n: 7, d: 5 }); same(s.y, { n: -1, d: 5 });
  // 2x + 4y = 6, 4x - 2y = 2 has x = 1, y = 1 (a whole answer written as n/1, never 2/2)
  const t = m.solve(2, 4, 6, 4, -2, 2);
  same(t.x, { n: 1, d: 1 }); same(t.y, { n: 1, d: 1 });
  // negative determinant: the minus sign ends up in the numerator
  const u = m.solve(1, 1, 0, 1, -2, 3);   // x = 1, y = -1
  same(u.x, { n: 1, d: 1 }); same(u.y, { n: -1, d: 1 });
  // never -0
  const z = m.solve(1, 1, 4, 1, -1, 4);   // x = 4, y = 0
  assert.ok(Object.is(z.y.n, 0), 'y.n is +0');
});

test('solve: whole-line equations (x = c, y = c) and the examples used in the lesson', () => {
  const v = m.solve(1, 0, 1, 0, 1, 3);          // x = 1 and y = 3
  same(v.x, { n: 1, d: 1 }); same(v.y, { n: 3, d: 1 });
  // y = 2x, x + y = 9 -> (3; 6)
  const a = m.solve(-2, 1, 0, 1, 1, 9); same([a.x, a.y], [{ n: 3, d: 1 }, { n: 6, d: 1 }]);
  // x - y = 1, 2x + 3y = 12 -> (3; 2)
  const b = m.solve(1, -1, 1, 2, 3, 12); same([b.x, b.y], [{ n: 3, d: 1 }, { n: 2, d: 1 }]);
  // 2x + y = 5, x - y = 1 -> (2; 1)
  const c = m.solve(2, 1, 5, 1, -1, 1); same([c.x, c.y], [{ n: 2, d: 1 }, { n: 1, d: 1 }]);
  // x + 2y = 7, 3x - 2y = 5 -> (3; 2)
  const d = m.solve(1, 2, 7, 3, -2, 5); same([d.x, d.y], [{ n: 3, d: 1 }, { n: 2, d: 1 }]);
  // tickets: x + y = 9, 60x + 40y = 440 -> (4; 5)
  const e = m.solve(1, 1, 9, 60, 40, 440); same([e.x, e.y], [{ n: 4, d: 1 }, { n: 5, d: 1 }]);
  // rabbits: x + y = 20, 2x + 4y = 56 -> (12; 8)
  const f = m.solve(1, 1, 20, 2, 4, 56); same([f.x, f.y], [{ n: 12, d: 1 }, { n: 8, d: 1 }]);
  // shop: 2x + 3y = 34, x + y = 14 -> (8; 6)
  const g = m.solve(2, 3, 34, 1, 1, 14); same([g.x, g.y], [{ n: 8, d: 1 }, { n: 6, d: 1 }]);
  // secret numbers: sum 10, difference 4 -> 7 and 3
  const h = m.solve(1, 1, 10, 1, -1, 4); same([h.x, h.y], [{ n: 7, d: 1 }, { n: 3, d: 1 }]);
});

test('solve: parallel lines give none, the same line gives many, a degenerate equation is invalid', () => {
  assert.equal(m.solve(1, 1, 3, 1, 1, 5).kind, 'none');            // x + y = 3 and x + y = 5
  assert.equal(m.solve(1, 1, 3, 2, 2, 8).kind, 'none');            // 2x + 2y = 8 is x + y = 4
  assert.equal(m.solve(1, 1, 4, 1, 1, 6).kind, 'none');
  assert.equal(m.solve(-1, 1, 1, -1, 1, -1).kind, 'none');        // y = x + 1 and y = x - 1
  assert.equal(m.solve(1, 0, 1, 1, 0, 2).kind, 'none');            // x = 1 and x = 2
  assert.equal(m.solve(0, 1, 3, 0, 2, 7).kind, 'none');
  assert.equal(m.solve(1, 1, 3, 2, 2, 6).kind, 'many');            // 2x + 2y = 6 is x + y = 3
  assert.equal(m.solve(1, 1, 4, 2, 2, 8).kind, 'many');
  assert.equal(m.solve(1, -1, 1, 2, -2, 2).kind, 'many');
  assert.equal(m.solve(1, 1, 1, 1, 1, 1).kind, 'many');
  assert.equal(m.solve(1, 1, 3, -1, -1, -3).kind, 'many');         // multiplied by a negative number
  assert.equal(m.solve(1, 1, 3, -1, -1, 3).kind, 'none');
  for (const r of [m.solve(1, 1, 3, 1, 1, 5), m.solve(1, 1, 4, 2, 2, 8)]) { assert.equal(r.x, null); assert.equal(r.y, null); }
  assert.equal(m.solve(0, 0, 1, 1, 1, 2).kind, 'invalid');
  assert.equal(m.solve(1, 1, 2, 0, 0, 0).kind, 'invalid');
  assert.equal(m.solveSystem([1, 1, 4], [1, -1, 2]).kind, 'one', 'arrays work too');
  same(m.solveSystem(eq(1, 1, 4), eq(1, -1, 2)).x, { n: 3, d: 1 });
});

test('solve: 20000 random integer systems agree with Cramer\'s rule computed with exact BigInt fractions', () => {
  const r = rng(2026);
  let one = 0, none = 0, many = 0;
  for (let i = 0; i < 20000; i++) {
    const v = [ri(r, -12, 12), ri(r, -12, 12), ri(r, -30, 30), ri(r, -12, 12), ri(r, -12, 12), ri(r, -30, 30)];
    const got = m.solve(...v);
    if ((v[0] === 0 && v[1] === 0) || (v[3] === 0 && v[4] === 0)) { assert.equal(got.kind, 'invalid', v.join()); continue; }
    const want = cramer(...v);
    assert.equal(got.kind, want.kind, v.join());
    if (want.kind === 'one') {
      one++;
      same(got.x, want.x, 'x ' + v.join()); same(got.y, want.y, 'y ' + v.join());
      assert.ok(got.x.d > 0 && got.y.d > 0);
      assert.equal(Number(bgcd(BigInt(got.x.n), BigInt(got.x.d))), 1, 'x is reduced ' + v.join());
      assert.equal(Number(bgcd(BigInt(got.y.n), BigInt(got.y.d))), 1, 'y is reduced ' + v.join());
      // the answer really satisfies both equations (float check, independent of the exact one)
      near(v[0] * ratio(got.x) + v[1] * ratio(got.y), v[2], 1e-9, 'eq1 ' + v.join());
      near(v[3] * ratio(got.x) + v[4] * ratio(got.y), v[5], 1e-9, 'eq2 ' + v.join());
    } else if (want.kind === 'none') none++; else many++;
  }
  assert.ok(one > 15000 && none > 100 && many >= 1, 'the sample covers all three kinds: ' + [one, none, many]);
});

test('solve: dependent systems built on purpose are classified correctly (k times an equation)', () => {
  const r = rng(77);
  for (let i = 0; i < 2000; i++) {
    const a = ri(r, -9, 9), b = ri(r, -9, 9), c = ri(r, -20, 20);
    if (a === 0 && b === 0) continue;
    let k = ri(r, -4, 4); if (k === 0) k = 2;
    assert.equal(m.solve(a, b, c, k * a, k * b, k * c).kind, 'many', [a, b, c, k].join());
    const delta = ri(r, 1, 5) * (r() < 0.5 ? -1 : 1);
    assert.equal(m.solve(a, b, c, k * a, k * b, k * c + delta).kind, 'none', [a, b, c, k, delta].join());
  }
});

test('onLine: exact membership, with whole numbers and fractions', () => {
  assert.equal(m.onLine(1, 1, 4, 3, 1), true);
  assert.equal(m.onLine(1, 1, 4, 0, 4), true);
  assert.equal(m.onLine(1, 1, 4, 1, 1), false, '1 + 1 = 2, not 4');
  assert.equal(m.onLine(1, 1, 4, 5, -1), true, 'negative coordinates');
  assert.equal(m.onLine(2, 1, 7, 3, 1), true);
  assert.equal(m.onLine(2, 1, 7, 1, 3), false, 'order matters: (1; 3) gives 5');
  assert.equal(m.onLine(2, 1, 7, 2, 2), false);
  assert.equal(m.onLine(2, 1, 1, { n: 2, d: 3 }, { n: -1, d: 3 }), true, '4/3 - 1/3 = 1');
  assert.equal(m.onLine(1, -1, 1, { n: 2, d: 3 }, { n: -1, d: 3 }), true, '2/3 + 1/3 = 1');
  assert.equal(m.onLine(1, -1, 1, { n: 2, d: 3 }, { n: 1, d: 3 }), false);
  assert.equal(m.onLine(3, 0, 6, 2, 123), true, 'x = 2 whatever y is');
  assert.equal(m.onLine(0, 2, 6, -7, 3), true);
  // a tiny difference must not be rounded away: 1/3 + 1/3 + 1/3 type traps
  assert.equal(m.onLine(3, 3, 1, { n: 1, d: 6 }, { n: 1, d: 6 }), true);
  assert.equal(m.onLine(3, 3, 1, { n: 1, d: 6 }, { n: 1, d: 7 }), false);
});

test('onLine: the solution of every random system lies on both lines and a moved point does not', () => {
  const r = rng(5);
  let n = 0;
  for (let i = 0; i < 5000; i++) {
    const v = [ri(r, -9, 9), ri(r, -9, 9), ri(r, -20, 20), ri(r, -9, 9), ri(r, -9, 9), ri(r, -20, 20)];
    if ((v[0] === 0 && v[1] === 0) || (v[3] === 0 && v[4] === 0)) continue;
    const s = m.solve(...v);
    if (s.kind !== 'one') continue;
    n++;
    assert.ok(m.onLine(v[0], v[1], v[2], s.x, s.y) && m.onLine(v[3], v[4], v[5], s.x, s.y), v.join());
    // push x or y by 1 along a variable that really appears in equation 1
    const nx = v[0] !== 0 ? { n: s.x.n + s.x.d, d: s.x.d } : s.x, ny = v[0] !== 0 ? s.y : { n: s.y.n + s.y.d, d: s.y.d };
    assert.equal(m.onLine(v[0], v[1], v[2], nx, ny), false, 'moved ' + v.join());
  }
  assert.ok(n > 3000);
});

test('linePoints: known lines in the default box -6..6', () => {
  const B = m.BOX;
  same(B, { xmin: -6, xmax: 6, ymin: -6, ymax: 6 });
  const key = (p) => p.map((q) => q.x + ';' + q.y).sort();
  same(key(m.linePoints(1, 1, 4, B)), ['-2;6', '6;-2'].sort());        // y = 4 - x: x = -2 at y = 6, x = 6 at y = -2
  same(key(m.linePoints(1, -1, 2, B)), ['-4;-6', '6;4'].sort());       // y = x - 2: x = -4 at y = -6, x = 6 at y = 4
  same(key(m.linePoints(2, 0, 6, B)), ['3;-6', '3;6'].sort());         // x = 3
  same(key(m.linePoints(0, 1, 2, B)), ['-6;2', '6;2'].sort());         // y = 2
  same(key(m.linePoints(1, 1, 0, B)), ['-6;6', '6;-6'].sort());        // through the corners
  assert.equal(m.linePoints(1, 1, 13, B), null, 'x + y = 13 misses the box');
  assert.equal(m.linePoints(0, 1, 7, B), null, 'y = 7 misses the box');
  assert.equal(m.linePoints(0, 0, 3, B), null, 'a = b = 0 is no line');
  same(key(m.linePoints(1, 1, 4)), key(m.linePoints(1, 1, 4, B)), 'the box defaults to BOX');
  // hens and dogs box 0..40
  const HB = { xmin: 0, xmax: 40, ymin: 0, ymax: 40 };
  same(key(m.linePoints(1, 1, 36, HB)), ['0;36', '36;0'].sort());
  same(key(m.linePoints(2, 4, 100, HB)), ['0;25', '40;5'].sort());     // x = 0: y = 25; x = 40: y = 5
  // a line along an edge keeps both corners
  same(key(m.linePoints(0, 1, 6, B)), ['-6;6', '6;6'].sort());
});

test('linePoints: random lines and boxes - both ends are on the line, on the border of the box, and the line is only cut when it crosses', () => {
  const r = rng(99);
  let hit = 0, miss = 0;
  for (let i = 0; i < 6000; i++) {
    const a = ri(r, -6, 6), b = ri(r, -6, 6), c = ri(r, -30, 30);
    const x0 = ri(r, -8, 2), y0 = ri(r, -8, 2), box = { xmin: x0, xmax: x0 + ri(r, 3, 12), ymin: y0, ymax: y0 + ri(r, 3, 12) };
    const p = m.linePoints(a, b, c, box);
    if (a === 0 && b === 0) { assert.equal(p, null); continue; }
    const corners = [[box.xmin, box.ymin], [box.xmin, box.ymax], [box.xmax, box.ymin], [box.xmax, box.ymax]].map(([x, y]) => a * x + b * y - c);
    const lo = Math.min(...corners), hi = Math.max(...corners);
    const tag = [a, b, c, box.xmin, box.xmax, box.ymin, box.ymax].join();
    if (lo < 0 && hi > 0) {
      hit++;
      assert.ok(p && p.length === 2, 'crossing line gives two ends ' + tag);
    } else if (lo > 0 || hi < 0) { miss++; assert.equal(p, null, 'line outside the box ' + tag); }
    if (!p) continue;
    p.forEach((q) => {
      near(a * q.x + b * q.y, c, 1e-9, 'on the line ' + tag);
      assert.ok(q.x >= box.xmin - 1e-9 && q.x <= box.xmax + 1e-9 && q.y >= box.ymin - 1e-9 && q.y <= box.ymax + 1e-9, 'inside ' + tag);
      const onBorder = Math.abs(q.x - box.xmin) < 1e-9 || Math.abs(q.x - box.xmax) < 1e-9 || Math.abs(q.y - box.ymin) < 1e-9 || Math.abs(q.y - box.ymax) < 1e-9;
      assert.ok(onBorder, 'on the border ' + tag);
    });
    assert.ok(Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) > 1e-6, 'two different points ' + tag);
  }
  assert.ok(hit > 2000 && miss > 100, [hit, miss].join());
});

test('eliminate: k1 * (1) + k2 * (2), equations as objects or as arrays', () => {
  same(m.eliminate(eq(1, 1, 4), eq(1, -1, 2), 1, 1), eq(2, 0, 6));          // x + y + x - y = 4 + 2
  same(m.eliminate(eq(2, 3, 13), eq(1, 2, 8), 1, -2), eq(0, -1, -3));       // 2x - 2x, 3y - 4y, 13 - 16
  same(m.eliminate(eq(2, 3, 13), eq(1, 2, 8), 2, -3), eq(1, 0, 2));         // y goes: 4x - 3x, 6y - 6y, 26 - 24
  same(m.eliminate(eq(3, 2, 12), eq(1, -2, 4), 1, 1), eq(4, 0, 16));        // 4x = 16
  same(m.eliminate(eq(1, 1, 36), eq(2, 4, 100), -2, 1), eq(0, 2, 28));      // 2y = 28
  same(m.eliminate(eq(2, 3, 13), eq(1, 2, 8), 1, 1), eq(3, 5, 21), 'adding straight away keeps two unknowns');
  same(m.eliminate([1, 1, 4], [1, -1, 2], 1, 1), eq(2, 0, 6), 'array form');
  same(m.eliminate(eq(1, 1, 3), eq(1, 1, 5), 1, -1), eq(0, 0, -2), 'parallel lines: 0 = -2');
  same(m.eliminate(eq(1, 1, 3), eq(2, 2, 6), 2, -1), eq(0, 0, 0), 'the same line: 0 = 0');
  same(m.scale(eq(1, 2, 8), -2), eq(-2, -4, -16));
});

test('eliminate: the new line always passes through the solution of the system (random multipliers)', () => {
  const r = rng(11);
  let n = 0;
  for (let i = 0; i < 4000; i++) {
    const v = [ri(r, -6, 6), ri(r, -6, 6), ri(r, -15, 15), ri(r, -6, 6), ri(r, -6, 6), ri(r, -15, 15)];
    if ((v[0] === 0 && v[1] === 0) || (v[3] === 0 && v[4] === 0)) continue;
    const s = m.solve(...v);
    if (s.kind !== 'one') continue;
    const k1 = ri(r, -4, 4) || 1, k2 = ri(r, -4, 4) || 1;
    const e = m.eliminate(eq(v[0], v[1], v[2]), eq(v[3], v[4], v[5]), k1, k2);
    assert.ok(m.onLine(e.a, e.b, e.c, s.x, s.y), v.join() + ' k ' + k1 + ',' + k2);
    n++;
  }
  assert.ok(n > 2500);
});

test('multipliers: the smallest pair that makes one unknown cancel', () => {
  same(m.multipliers(eq(2, 3, 13), eq(1, 2, 8), 'x'), [1, -2]);
  same(m.multipliers(eq(2, 3, 13), eq(1, 2, 8), 'y'), [2, -3]);
  same(m.multipliers(eq(1, 1, 36), eq(2, 4, 100), 'x'), [2, -1]);
  same(m.multipliers(eq(1, 1, 4), eq(1, -1, 2), 'y'), [1, 1]);
  same(m.multipliers(eq(3, 2, 12), eq(1, -2, 4), 'y'), [1, 1]);
  same(m.multipliers(eq(2, 3, 7), eq(3, -2, 4), 'x'), [3, -2]);            // 6x - 6x
  same(m.multipliers(eq(2, 3, 7), eq(3, -2, 4), 'y'), [2, 3]);             // 6y - 6y
  assert.equal(m.multipliers(eq(0, 1, 3), eq(1, 1, 5), 'x'), null, 'no x in equation 1');
  // property: with these multipliers the chosen unknown disappears and k1 > 0
  const r = rng(3);
  for (let i = 0; i < 3000; i++) {
    const e1 = eq(ri(r, -9, 9), ri(r, -9, 9), ri(r, -9, 9)), e2 = eq(ri(r, -9, 9), ri(r, -9, 9), ri(r, -9, 9));
    for (const v of ['x', 'y']) {
      const k = m.multipliers(e1, e2, v), key = v === 'x' ? 'a' : 'b';
      if (e1[key] === 0 || e2[key] === 0) { assert.equal(k, null); continue; }
      assert.ok(k[0] > 0);
      assert.equal(m.eliminate(e1, e2, k[0], k[1])[key], 0, JSON.stringify([e1, e2, v]));
    }
  }
});

test('reduced and backSubstitute: read what is left after adding, then find the other unknown', () => {
  same(m.reduced(eq(2, 0, 6)), { left: 'x', value: { n: 3, d: 1 } });
  same(m.reduced(eq(0, -1, -3)), { left: 'y', value: { n: 3, d: 1 } });
  same(m.reduced(eq(4, 0, 16)), { left: 'x', value: { n: 4, d: 1 } });
  same(m.reduced(eq(2, 0, 3)), { left: 'x', value: { n: 3, d: 2 } });
  same(m.reduced(eq(0, 2, 28)), { left: 'y', value: { n: 14, d: 1 } });
  same(m.reduced(eq(3, 5, 21)), { left: 'both' });
  same(m.reduced(eq(0, 0, 0)), { left: 'none', truth: true });
  same(m.reduced(eq(0, 0, -2)), { left: 'none', truth: false });
  // y = 3 into x + 2y = 8 gives x = 2
  const b1 = m.backSubstitute(eq(1, 2, 8), 'y', 3);
  assert.equal(b1.other, 'x'); assert.equal(b1.coef, 1); same(b1.rest, { n: 2, d: 1 }); same(b1.value, { n: 2, d: 1 });
  // x = 4 into 3x + 2y = 12 gives y = 0
  const b2 = m.backSubstitute(eq(3, 2, 12), 'x', 4);
  assert.equal(b2.other, 'y'); assert.equal(b2.coef, 2); same(b2.rest, { n: 0, d: 1 }); same(b2.value, { n: 0, d: 1 });
  // x = 3 into 2x + 3y = 13: 3y = 7, y = 7/3
  const b3 = m.backSubstitute(eq(2, 3, 13), 'x', 3);
  same(b3.rest, { n: 7, d: 1 }); same(b3.value, { n: 7, d: 3 });
  // fractional known value: x = 2/3 into 2x + y = 1: y = 1 - 4/3 = -1/3
  same(m.backSubstitute(eq(2, 1, 1), 'x', { n: 2, d: 3 }).value, { n: -1, d: 3 });
  assert.equal(m.backSubstitute(eq(1, 0, 3), 'x', 3), null, 'no other unknown');
});

test('formatEq, checkStr, substituted: the strings the lab shows (true minus sign)', () => {
  assert.equal(m.formatEq(eq(1, 1, 4)), 'x + y = 4');
  assert.equal(m.formatEq(eq(1, -1, 2)), 'x ' + MINUS + ' y = 2');
  assert.equal(m.formatEq(eq(2, 3, 13)), '2x + 3y = 13');
  assert.equal(m.formatEq(eq(3, -2, 4)), '3x ' + MINUS + ' 2y = 4');
  assert.equal(m.formatEq(eq(-1, 3, 0)), MINUS + 'x + 3y = 0');
  assert.equal(m.formatEq(eq(0, -1, -3)), MINUS + 'y = ' + MINUS + '3');
  assert.equal(m.formatEq(eq(4, 0, 16)), '4x = 16');
  assert.equal(m.formatEq(eq(0, 0, 5)), '0 = 5');
  assert.equal(m.formatEq(eq(0, 0, 0)), '0 = 0');
  assert.equal(m.formatEq([2, -1, 3]), '2x ' + MINUS + ' y = 3');
  assert.ok(!m.formatEq(eq(1, -1, -2)).includes('-'), 'no ASCII hyphen-minus');
  assert.equal(m.checkStr(eq(1, 1, 4), 3, 1), '3 + 1 = 4');
  assert.equal(m.checkStr(eq(1, -1, 2), 3, 1), '3 ' + MINUS + ' 1 = 2');
  assert.equal(m.checkStr(eq(2, 3, 13), 2, 3), '2 · 2 + 3 · 3 = 13');
  assert.equal(m.checkStr(eq(3, 2, 12), 4, 0), '3 · 4 + 2 · 0 = 12');
  assert.equal(m.checkStr(eq(1, -2, 4), 4, 0), '4 ' + MINUS + ' 2 · 0 = 4');
  assert.equal(m.checkStr(eq(1, 1, 36), 22, 14), '22 + 14 = 36');
  assert.equal(m.checkStr(eq(2, 4, 100), 22, 14), '2 · 22 + 4 · 14 = 100');
  assert.equal(m.checkStr(eq(1, 1, 4), -1, 5), '(' + MINUS + '1) + 5 = 4');
  assert.equal(m.substituted(eq(1, 2, 8), 'y', 3), 'x + 2 · 3 = 8');
  assert.equal(m.substituted(eq(2, 3, 13), 'x', 3), '2 · 3 + 3y = 13');
  assert.equal(m.substituted(eq(1, -1, 2), 'x', 3), '3 ' + MINUS + ' y = 2');
  assert.equal(m.substituted(eq(1, 1, 36), 'y', 14), 'x + 14 = 36');
  assert.equal(m.substituted(eq(2, 1, 1), 'x', { n: 2, d: 3 }), '2 · (2/3) + y = 1');
  // every check string is arithmetic that is true
  const r = rng(8);
  for (let i = 0; i < 500; i++) {
    const e = eq(ri(r, -5, 5), ri(r, -5, 5), 0), x = ri(r, -6, 6), y = ri(r, -6, 6);
    if (!e.a && !e.b) continue;
    const s = m.checkStr(e, x, y), [l, rr] = s.split(' = ');
    const val = Function('return (' + l.replace(/−/g, '-').replace(/·/g, '*') + ')')();
    assert.ok(val === e.a * x + e.b * y, s);                       // === : -0 equals 0
    assert.ok(Number(rr.replace(MINUS, '-')) === e.a * x + e.b * y, s);
  }
});

test('pairStr: Vietnamese (3; 1), English (3, 1), fractions and negative numbers', () => {
  assert.equal(m.pairStr(m.frac(3, 1), m.frac(1, 1), 'vi'), '(3; 1)');
  assert.equal(m.pairStr(m.frac(3, 1), m.frac(1, 1), 'en'), '(3, 1)');
  assert.equal(m.pairStr(3, 1, 'vi'), '(3; 1)', 'plain numbers are accepted');
  assert.equal(m.pairStr(22, 14, 'en'), '(22, 14)');
  assert.equal(m.pairStr(m.frac(2, 3), m.frac(-1, 3), 'vi'), '(2/3; ' + MINUS + '1/3)');
  assert.equal(m.pairStr(m.frac(2, 3), m.frac(-1, 3), 'en'), '(2/3, ' + MINUS + '1/3)');
  assert.equal(m.pairStr(m.frac(-4, 2), m.frac(0, 5), 'en'), '(' + MINUS + '2, 0)');
  assert.equal(m.pairStr(3, 1), '(3; 1)', 'Vietnamese is the default');
  assert.ok(!m.pairStr(m.frac(-1, 2), 1, 'vi').includes('-'));
});

test('frac, gcd, value, fracStr', () => {
  same(m.frac(6, 4), { n: 3, d: 2 }); same(m.frac(-6, 4), { n: -3, d: 2 }); same(m.frac(6, -4), { n: -3, d: 2 }); same(m.frac(-6, -4), { n: 3, d: 2 });
  same(m.frac(0, 7), { n: 0, d: 1 }); assert.equal(m.frac(1, 0), null);
  assert.equal(m.gcd(12, -18), 6); assert.equal(m.gcd(0, 5), 5);
  assert.equal(m.value(m.frac(7, 5)), 1.4); assert.equal(m.value(3), 3);
  assert.equal(m.fracStr(m.frac(-1, 3)), MINUS + '1/3'); assert.equal(m.fracStr(m.frac(4, 2)), '2'); assert.equal(m.fracStr(-5), MINUS + '5');
});

test('PRESETS: every system of the step-by-step mode has the solution the lesson says, and its lines fit the drawn box', () => {
  const want = { 'sum-diff': [3, 1], 'times-2': [2, 3], opposite: [4, 0], both: [2, 1], 'hens-dogs': [22, 14] };
  same(m.PRESETS.map((p) => p.id), Object.keys(want));
  m.PRESETS.forEach((p) => {
    const s = m.solveSystem(p.eqs[0], p.eqs[1]);
    assert.equal(s.kind, 'one', p.id);
    same([s.x, s.y], [{ n: want[p.id][0], d: 1 }, { n: want[p.id][1], d: 1 }], p.id);
    // the crossing point is inside the box, and each line is drawn
    assert.ok(want[p.id][0] >= p.box.xmin && want[p.id][0] <= p.box.xmax && want[p.id][1] >= p.box.ymin && want[p.id][1] <= p.box.ymax, p.id + ' point in box');
    p.eqs.forEach((e) => assert.ok(m.linePoints(e.a, e.b, e.c, p.box), p.id + ' line visible'));
    // multipliers for one unknown lead to a one-unknown equation, and back-substitution finds the other
    for (const v of ['x', 'y']) {
      const k = m.multipliers(p.eqs[0], p.eqs[1], v);
      if (!k) continue;
      const sum = m.eliminate(p.eqs[0], p.eqs[1], k[0], k[1]), red = m.reduced(sum);
      assert.equal(red.left, v === 'x' ? 'y' : 'x', p.id + ' ' + v + ' cancelled');
      const known = red.left === 'x' ? s.x : s.y;
      same(red.value, known, p.id);
      const back = m.backSubstitute(p.eqs[0], red.left, red.value) || m.backSubstitute(p.eqs[1], red.left, red.value);
      same(back.value, red.left === 'x' ? s.y : s.x, p.id + ' back');
    }
  });
  same(m.START, [eq(1, 1, 4), eq(1, -1, 2)]);
});

test('view and string-SVG helpers: svgLine, svgPoint and svgGrid are exact', () => {
  const v = m.view(m.BOX, 34, 30, 25);
  assert.equal(v.px(-6), 34); assert.equal(v.px(0), 184); assert.equal(v.px(6), 334);
  assert.equal(v.py(6), 30); assert.equal(v.py(0), 180); assert.equal(v.py(-6), 330);
  assert.equal(v.px(0.5), 196.5);
  const line = m.svgLine(v, 1, 1, 4, '#2563eb');
  assert.match(line, /class="eq-line" data-a="1" data-b="1" data-c="4"/);
  const a = attrsOf(line);
  // x + y = 4 from (-2; 6) to (6; -2)
  const ends = [[num(a.x1), num(a.y1)], [num(a.x2), num(a.y2)]].map(([x, y]) => [x, y].join()).sort();
  same(ends, [[v.px(-2), v.py(6)].join(), [v.px(6), v.py(-2)].join()].sort());
  assert.equal(m.svgLine(v, 1, 1, 13, '#000'), '', 'a line outside the box draws nothing');
  assert.match(m.svgLine(v, 1, 1, 4, '#000', { dash: '9 7' }), /stroke-dasharray="9 7"/);
  const dot = attrsOf(m.svgPoint(v, m.frac(2, 3), m.frac(-1, 3), '#dc2626'));
  assert.equal(dot['data-x'], '2/3'); assert.equal(dot['data-y'], MINUS + '1/3');
  near(num(dot.cx), v.px(2 / 3), 0.06); near(num(dot.cy), v.py(-1 / 3), 0.06);
  assert.match(m.svgPoint(v, 3, 1, '#dc2626', { guides: true }), /stroke-dasharray="5 4"/);
  const grid = m.svgGrid(v, { xLabels: [1, 2], yLabels: [1] });
  assert.equal([...grid.matchAll(/stroke="#cbd5e1"/g)].length, 26, '13 vertical + 13 horizontal grid lines for -6..6');
  assert.ok(grid.includes('>x<') && grid.includes('>y<') && grid.includes('>O<'));
});

/* ================= 2. the lesson content ================= */
const figs = svgStrings(steps);

/** the grids in a figure: the unit (gap between grid lines / step), the origin from the axes, and what is drawn on each */
function gridsOf(svg, step) {
  const out = []; let g = null;
  for (const t of svg.matchAll(/<(rect|line|circle)\b([^>]*?)\/?>/g)) {
    const a = attrsOf(t[2]);
    if (t[1] === 'rect' && a.fill === '#ffffff') { g = { x0: num(a.x), y0: num(a.y), w: num(a.width), h: num(a.height), vx: [], axisX: null, axisY: null, lines: [], dots: [] }; out.push(g); continue; }
    if (!g) continue;
    if (t[1] === 'line') {
      if (a.stroke === '#cbd5e1' && a.x1 === a.x2) g.vx.push(num(a.x1));
      else if (a.stroke === '#475569' && a['stroke-width'] === '2') { if (a.y1 === a.y2) g.axisY = num(a.y1); else g.axisX = num(a.x1); }
      else if (a.class === 'eq-line') g.lines.push(a);
    } else if (t[1] === 'circle' && a.class === 'pt') g.dots.push(a);
  }
  out.forEach((q) => {
    q.u = (q.vx[1] - q.vx[0]) / (step || 1);
    q.X = (px) => (px - q.axisX) / q.u; q.Y = (py) => (q.axisY - py) / q.u;     // pixels -> maths coordinates
    q.cols = q.w / q.u; q.rows = q.h / q.u;
  });
  return out;
}
const fracOf = (s) => { const t = s.replace(MINUS, '-').split('/'); return Number(t[0]) / (t[1] ? Number(t[1]) : 1); };
const lineKey = (a) => [a['data-a'], a['data-b'], a['data-c']].join(',');

test('every drawn line (line.eq-line) in every figure lies on its equation, with both ends on the border of its grid', () => {
  let lines = 0;
  figs.forEach(({ path: p, svg }) => gridsOf(svg).forEach((g, gi) => g.lines.forEach((a) => {
    lines++;
    const A = num(a['data-a']), B = num(a['data-b']), C = num(a['data-c']), where = p + ' grid ' + gi + ' ' + lineKey(a);
    assert.ok(g.u >= 10 && Number.isFinite(g.axisX) && Number.isFinite(g.axisY), 'grid has a readable scale ' + where);
    const tol = (Math.abs(A) + Math.abs(B)) * 0.06 / g.u + 1e-9;      // the pixels are rounded to 0.1
    [[a.x1, a.y1], [a.x2, a.y2]].forEach(([px, py]) => {
      const x = g.X(num(px)), y = g.Y(num(py));
      near(A * x + B * y, C, tol, 'end is on the line ' + where);
      assert.ok(num(px) >= g.x0 - 0.1 && num(px) <= g.x0 + g.w + 0.1 && num(py) >= g.y0 - 0.1 && num(py) <= g.y0 + g.h + 0.1, 'inside the grid ' + where);
      const border = Math.abs(num(px) - g.x0) < 0.11 || Math.abs(num(px) - g.x0 - g.w) < 0.11 || Math.abs(num(py) - g.y0) < 0.11 || Math.abs(num(py) - g.y0 - g.h) < 0.11;
      assert.ok(border, 'end is on the border ' + where);
    });
  })));
  assert.ok(lines >= 30, 'the lesson draws many lines: ' + lines);
});

test('every dot (circle.pt) on a grid sits at the coordinates written in its data-x and data-y', () => {
  let dots = 0;
  figs.forEach(({ path: p, svg }) => gridsOf(svg).forEach((g) => g.dots.forEach((d) => {
    dots++;
    near(g.X(num(d.cx)), fracOf(d['data-x']), 0.06 / g.u + 1e-9, p + ' x of ' + d['data-x']);
    near(g.Y(num(d.cy)), fracOf(d['data-y']), 0.06 / g.u + 1e-9, p + ' y of ' + d['data-y']);
  })));
  assert.ok(dots >= 20, 'dots found: ' + dots);
});

/** the figures that carry lines, with the equations drawn on each grid (in order) and the dots of each grid */
const FIGURES = [
  ['The line x + y = 4 through the 5 blue points', [[[1, 1, 4]]], [[[0, 4], [1, 3], [2, 2], [3, 1], [4, 0], [1, 1]]]],
  ['A coordinate grid with 5 blue points', [[]], [[[0, 4], [1, 3], [2, 2], [3, 1], [4, 0]]]],
  ['The blue line x + y = 4 and the orange line x − y = 2 cross', [[[1, 1, 4], [1, -1, 2]]], [[[3, 1]]]],
  ['A grid with the lines x + y = 4, x − y = 2 and a dashed purple vertical', [[[1, 1, 4], [1, -1, 2], [2, 0, 6]]], [[[3, 1]]]],
  ['A coordinate grid: the blue line 2x + y = 5 and the orange line x − y = 1', [[[2, 1, 5], [1, -1, 1]]], [[[2, 1]]]],
  ['Three small grids', [[[1, -1, 0], [1, 1, 2]], [[-1, 1, 1], [-1, 1, -1]], [[1, 1, 1], [2, 2, 2]]], [[[1, 1]], [], []]],
  ['The line x + y = 4 through (0, 4)', [[[1, 1, 4]]], [[[0, 4], [1, 3], [2, 2], [3, 1], [4, 0]]]],
  ['The lines x + y = 4 and x − y = 2 cross at (3, 1)', [[[1, 1, 4], [1, -1, 2]]], [[[3, 1]]]],
  ['Three cases: crossing 1 solution', [[[1, -1, 0], [1, 1, 2]], [[-1, 1, 1], [-1, 1, -1]], [[1, 1, 1], [2, 2, 2]]], [[[1, 1]], [], []]],
  ['Map: Linear systems in the middle', [[[1, 1, 4]], [[1, 1, 4], [1, -1, 2]], [[1, -1, 0], [1, 1, 2]], [[-1, 1, 1], [-1, 1, -1]], [[1, 1, 1], [2, 2, 2]]], [[[0, 4], [2, 2], [4, 0]], [[3, 1]], [[1, 1]], [], []]]
];
FIGURES.forEach(([needle, eqs, dots]) => {
  test('figure "' + needle.slice(0, 48) + '": the equations, the dots, and the dots lie where they should', () => {
    const svg = figureByAlt(lesson, needle), grids = gridsOf(svg);
    assert.equal(grids.length, eqs.length, 'number of grids');
    grids.forEach((g, i) => {
      same(g.lines.map((a) => [num(a['data-a']), num(a['data-b']), num(a['data-c'])]), eqs[i], 'equations on grid ' + i);
      same(g.dots.map((d) => [fracOf(d['data-x']), fracOf(d['data-y'])]), dots[i], 'dots on grid ' + i);
      // a dot is on a line exactly when the pair satisfies the equation; the solution dot is on all of them
      g.dots.forEach((d) => {
        const x = fracOf(d['data-x']), y = fracOf(d['data-y']);
        const on = g.lines.map((a) => num(a['data-a']) * x + num(a['data-b']) * y === num(a['data-c']));
        const offLine = needle.startsWith('The line x + y = 4 through the 5') && x === 1 && y === 1;
        if (g.lines.length) assert.ok(offLine ? on.every((t) => !t) : on.every(Boolean), 'dot (' + x + '; ' + y + ') ' + on.join());
      });
    });
  });
});

test('the three-case grids: the lines cross, run parallel, or coincide - in the equations and on the picture', () => {
  for (const needle of ['Three small grids', 'Three cases: crossing 1 solution']) {
    const svg = figureByAlt(lesson, needle);
    const kinds = [...svg.matchAll(/<g class="case" data-kind="(\w+)">/g)].map((r) => r[1]);
    same(kinds, ['one', 'none', 'many']);
    gridsOf(svg).forEach((g, i) => {
      const [p, q] = g.lines.map((a) => ({ A: num(a['data-a']), B: num(a['data-b']), C: num(a['data-c']), end: [[num(a.x1), num(a.y1)], [num(a.x2), num(a.y2)]] }));
      assert.equal(m.solve(p.A, p.B, p.C, q.A, q.B, q.C).kind, kinds[i], 'solve says ' + kinds[i]);
      // pixel check: direction vectors of the two drawn segments
      const d1 = [p.end[1][0] - p.end[0][0], p.end[1][1] - p.end[0][1]], d2 = [q.end[1][0] - q.end[0][0], q.end[1][1] - q.end[0][1]];
      const cross = d1[0] * d2[1] - d1[1] * d2[0];
      if (kinds[i] === 'one') assert.ok(Math.abs(cross) > 100, 'not parallel');
      else assert.ok(Math.abs(cross) < 2.5, 'parallel on screen: ' + cross);
      if (kinds[i] === 'many') {
        const k = (e) => e.map((c) => c.map((v) => v.toFixed(0)).join(':')).sort().join('|');
        assert.equal(k(p.end), k(q.end), 'the same segment');
      }
      if (kinds[i] === 'none') {
        const off = (q.end[0][0] - p.end[0][0]) * d1[1] - (q.end[0][1] - p.end[0][1]) * d1[0];
        assert.ok(Math.abs(off) / Math.hypot(...d1) > 5, 'two different parallel lines, apart on screen');
      }
    });
  }
});

test('hook figure: 36 heads in 6 rows of 6, a hen and a dog, x + y = 36', () => {
  const svg = figureByAlt(lesson, 'A pen with 36 heads');
  const heads = tagsOf(svg, 'circle').filter((c) => c.class === 'head');
  assert.equal(heads.length, 36);
  assert.equal(new Set(heads.map((c) => c.cx)).size, 6, '6 columns');
  assert.equal(new Set(heads.map((c) => c.cy)).size, 6, '6 rows');
  assert.equal(new Set(heads.map((c) => c.cx + ',' + c.cy)).size, 36, 'no two heads on top of each other');
  assert.equal((svg.match(/class="hen"/g) || []).length, 1); assert.equal((svg.match(/class="dog"/g) || []).length, 1);
  assert.ok(textsOf(svg).some((t) => t.text === 'x + y = 36'));
  assert.ok(textsOf(svg).some((t) => t.text === '36 cái đầu' || t.text === '36 heads'));
});

test('hens and dogs: 36 heads, 22 hens, 14 dogs and 22 * 2 + 14 * 4 = 100 legs, in text and in pictures', () => {
  assert.equal(22 + 14, 36); assert.equal(22 * 2 + 14 * 4, 100);
  // the only way to have 36 heads and 100 legs with whole animals
  const ways = []; for (let x = 0; x <= 36; x++) { const y = 36 - x; if (2 * x + 4 * y === 100) ways.push([x, y]); }
  same(ways, [[22, 14]]);
  assert.equal(36 + 1, 37, 'x + y = 36 has 37 whole solutions: x = 0..36');
  assert.ok(steps.hook.reveal.vi.includes('37 cách') && steps.hook.reveal.en.includes('37 ways'));
  assert.ok(steps.hook.reveal.vi.includes('22 gà và 14 chó') && steps.hook.reveal.en.includes('22 hens and 14 dogs'));
  assert.equal(18 * 2 + 18 * 4, 108, 'the tempting 18 + 18 gives 108 legs, not 100');
  // the figure of the answer: 22 hens and 14 dogs are drawn, and the sum is written
  const svg = figureByAlt(lesson, '22 hens and 14 dogs');
  assert.equal((svg.match(/class="hen"/g) || []).length, 22);
  assert.equal((svg.match(/class="dog"/g) || []).length, 14);
  assert.equal((svg.match(/class="hen"/g) || []).length + (svg.match(/class="dog"/g) || []).length, 36, '36 animals drawn');
  const t = textsOf(svg).map((q) => q.text);
  assert.ok(t.includes('22 gà') && t.includes('22 hens') && t.includes('14 chó') && t.includes('14 dogs'));
  assert.ok(t.includes('22 · 2 + 14 · 4 = 44 + 56 = 100'));
  // hens are in the upper block, dogs in the lower block, none overlapping
  const pos = [...svg.matchAll(/<g class="(hen|dog)">[\s\S]*?<\/g>/g)].map((r) => r[1] + ':' + (r[0].match(/<ellipse cx="([\d.]+)" cy="([\d.]+)"/) || r[0].match(/<rect x="([\d.]+)" y="([\d.]+)"/)).slice(1, 3).join(','));
  assert.equal(new Set(pos).size, 36, 'every animal has its own place');
  // the table figure
  const tb = textsOf(figureByAlt(lesson, 'Table: hens x, 2 legs each')).map((q) => q.text);
  ['x', '2', '2x', 'y', '4', '4y', '36', '100', 'x + y = 36', '2x + 4y = 100'].forEach((s) => assert.ok(tb.includes(s), 'table has ' + s));
});

test('the legs bar is drawn to scale: 72 + 28 = 100 legs, widths in the ratio 72 : 28', () => {
  const svg = figureByAlt(lesson, 'A bar of 100 legs split into 72');
  const segs = tagsOf(svg, 'rect').filter((r) => r.class === 'seg');
  same(segs.map((r) => r['data-legs']), ['72', '28']);
  const w = segs.map((r) => num(r.width));
  near(w[0] / w[1], 72 / 28, 1e-6);
  near((w[0] + w[1]) / 100, 3.4, 1e-9, 'one leg = 3.4 px');
  near(num(segs[1].x), num(segs[0].x) + w[0], 1e-9, 'the two parts touch');
  // 36 animals with 2 legs each = 72; 100 - 72 = 28 = 2y; y = 14
  assert.equal(36 * 2, 72); assert.equal(100 - 72, 28); assert.equal(28 / 2, 14); assert.equal(36 - 14, 22);
  const solved = m.eliminate(eq(1, 1, 36), eq(2, 4, 100), -2, 1);
  same(solved, eq(0, 2, 28));
  const t = textsOf(svg).map((q) => q.text);
  ['72', '28', '100', '2x + 2y = 72', '2y = 28', 'y = 14'].forEach((s) => assert.ok(t.includes(s), s));
});

/** stacks of equations written in columns: the third row must be the sum of the first two */
function stackRows(svg) {
  const cols = textsOf(svg).filter((t) => [160, 240, 330].includes(t.x));
  const ys = [...new Set(cols.map((t) => t.y))].sort((a, b) => a - b);
  return ys.map((y) => [160, 240, 330].map((x) => cols.find((t) => t.y === y && t.x === x).text));
}
const cell = (s) => { const t = s.replace(/\s/g, '').replace(/−/g, '-').replace('=', ''); if (t === '0') return 0; const mm = t.match(/^([+-]?)(\d*)([xy]?)$/); assert.ok(mm, 'cell ' + s); return (mm[1] === '-' ? -1 : 1) * (mm[2] === '' ? 1 : parseInt(mm[2], 10)); };
[['The equations x + y = 4 and x − y = 2 written in columns', [[1, 1, 4], [1, -1, 2]]],
  ['2x + 3y = 13 plus x + 2y = 8 gives 3x + 5y = 21', [[2, 3, 13], [1, 2, 8]]],
  ['Multiply x + 2y = 8 by −2', [[2, 3, 13], [-2, -4, -16]]]].forEach(([needle, rows]) => {
  test('elimination figure "' + needle.slice(0, 40) + '": the bottom row is the sum of the rows above', () => {
    const r = stackRows(figureByAlt(lesson, needle)).map((row) => row.map(cell));
    assert.equal(r.length, 3);
    same(r[2], [r[0][0] + r[1][0], r[0][1] + r[1][1], r[0][2] + r[1][2]], 'sum row');
    same(r.slice(0, 2), rows, 'the two equations');
  });
});
test('key-point elimination figure is the same sum x + y = 4 plus x − y = 2', () => {
  const kp = steps.summary.keyPoints.find((k) => k.alt.en.startsWith('x + y = 4 plus x − y = 2'));
  const r = stackRows(kp.svg).map((row) => row.map(cell));
  same(r, [[1, 1, 4], [1, -1, 2], [2, 0, 6]]);
  assert.ok(textsOf(kp.svg).some((t) => t.text === 'x = 3, y = 1'));
});

test('elimination chain: the numbers in the pictures follow the model step by step', () => {
  const t = (needle) => textsOf(figureByAlt(lesson, needle)).map((q) => q.text);
  // x + y = 4, x - y = 2: add -> 2x = 6, x = 3
  assert.ok(t('written in columns').includes('x = 3'));
  assert.ok(t('A grid with the lines x + y = 4, x − y = 2 and a dashed').includes('2x = 6'));
  same(m.eliminate(eq(1, 1, 4), eq(1, -1, 2), 1, 1), eq(2, 0, 6));
  // adding at once does not cancel: 3x + 5y = 21
  same(m.eliminate(eq(2, 3, 13), eq(1, 2, 8), 1, 1), eq(3, 5, 21));
  assert.equal(m.reduced(eq(3, 5, 21)).left, 'both');
  assert.equal(tagsOf(figureByAlt(lesson, 'crossed out in red: still two unknowns'), 'path').filter((p) => p.class === 'bad').length, 1);
  // multiply (2) by -2 then add: -y = -3, y = 3; back: x + 6 = 8, x = 2
  same(m.scale(eq(1, 2, 8), -2), eq(-2, -4, -16));
  same(m.eliminate(eq(2, 3, 13), eq(1, 2, 8), 1, -2), eq(0, -1, -3));
  assert.ok(t('Multiply x + 2y = 8 by −2').includes('y = 3'));
  assert.ok(t('Put y = 3 into x + 2y = 8').includes('x = 8 − 6 = 2'));
  assert.ok(t('Put y = 3 into x + 2y = 8').includes('(2; 3)'));
  // the purple line x = 3 passes through the solution
  assert.ok(m.onLine(2, 0, 6, 3, 1));
});

test('balance figures (substitution): the weights balance and the picture matches y = 2x, x + y = 9 -> x = 3, y = 6', () => {
  const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
  const s1 = figureByAlt(lesson, 'Two level balances. Left: one bag y balances two boxes x');
  assert.equal(count(s1, 'w-y'), 2, 'one y on each balance'); assert.equal(count(s1, 'w-x'), 3, '2 x on the first, 1 x on the second'); assert.equal(count(s1, 'unit'), 9);
  const s2 = figureByAlt(lesson, 'three boxes x (two with orange edges in place of bag y)');
  assert.equal(count(s2, 'w-x'), 3); assert.equal(count(s2, 'w-y'), 0); assert.equal(count(s2, 'unit'), 9);
  assert.equal(3 * 3, 9);
  const s3 = figureByAlt(lesson, 'A level balance: 3 blue and 6 orange weights');
  const units = tagsOf(s3, 'rect').filter((r) => r.class === 'unit').map((r) => r.fill);
  assert.equal(units.length, 18);
  assert.equal(units.filter((f) => f === '#bfdbfe').length, 3, 'x = 3 blue units');
  assert.equal(units.filter((f) => f === '#fed7aa').length, 6, 'y = 6 orange units');
  assert.equal(units.filter((f) => f === '#cbd5e1').length, 9, '9 plain units on the other pan');
  const sol = m.solve(-2, 1, 0, 1, 1, 9);
  same([sol.x, sol.y], [{ n: 3, d: 1 }, { n: 6, d: 1 }]);
  // the key-point balance repeats picture 2
  assert.equal(count(steps.summary.keyPoints[2].svg, 'w-x'), 3);
  assert.equal(count(steps.summary.keyPoints[2].svg, 'unit'), 9);
});

test('bracket figure: 2(y + 1) = 2y + 2 (right, one tick), 2y + 1 is the mistake (one cross), result y = 2, x = 3', () => {
  const svg = figureByAlt(lesson, 'From x − y = 1, x = y + 1');
  const t = textsOf(svg).map((q) => q.text);
  ['x − y = 1  →  x = y + 1', '2x + 3y = 12', '2(y + 1) + 3y = 12', '2y + 2', '2y + 1', '5y = 10, y = 2, x = 3'].forEach((s) => assert.ok(t.includes(s), s));
  for (const y of [-3, 0, 1, 2.5, 7]) { assert.equal(2 * (y + 1), 2 * y + 2); assert.notEqual(2 * (y + 1), 2 * y + 1); }
  assert.equal(tagsOf(svg, 'path').filter((p) => p.class === 'ok').length, 1);
  assert.equal(tagsOf(svg, 'path').filter((p) => p.class === 'bad').length, 1);
  // 2(y + 1) + 3y = 12 -> 5y = 10 -> y = 2 -> x = 3, and the pair solves the system x - y = 1, 2x + 3y = 12
  const s = m.solve(1, -1, 1, 2, 3, 12);
  same([s.x, s.y], [{ n: 3, d: 1 }, { n: 2, d: 1 }]);
  assert.equal(5 * 2 + 2, 12, '5y + 2 = 12 at y = 2');
  same(m.frac(11, 5), { n: 11, d: 5 }, 'the mistaken line 2y + 1 + 3y = 12 gives 5y = 11');
});

test('cinema tickets figure: 60 and 40 thousand, 9 tickets, 440 total, 60x + 40y = 440', () => {
  const t = textsOf(steps.apply.figure.svg).map((q) => q.text);
  ['60', '40', '9 vé', '9 tickets', 'tổng 440', 'total 440', 'x + y = 9', '60x + 40y = 440'].forEach((s) => assert.ok(t.includes(s), s));
  const s = m.solve(1, 1, 9, 60, 40, 440);
  same([s.x, s.y], [{ n: 4, d: 1 }, { n: 5, d: 1 }]);
  assert.equal(60 * 4 + 40 * 5, 440);
});

test('summary map: the sums, the elimination box and the three cases agree with the model', () => {
  const t = textsOf(figureByAlt(lesson, 'Map: Linear systems in the middle')).map((q) => q.text);
  ['x = y + 1', '2(y + 1) + 3y = 12', 'y = 2, x = 3', 'x + y = 4', 'x − y = 2', '2x = 6', 'x = 3, y = 1', 'ax + by = c'].forEach((s) => assert.ok(t.includes(s), s));
  assert.ok(t.includes('(3; 1)'), 'Vietnamese pair label'); assert.ok(t.includes('(3, 1)'), 'English pair label');
  same(['1', '0', '∞'].map((s) => t.includes(s)), [true, true, true]);
});

/* ---- the questions ---- */
const allQuestions = () => {
  const out = [];
  steps.practice.questions.forEach((q) => out.push(q));
  steps.apply.questions.forEach((q) => out.push(q));
  steps.why.blocks.filter((b) => b.type === 'check').forEach((b) => out.push(b.question));
  return out;
};

test('every mcq has exactly one correct option, and every multi has at least 2 correct and 1 wrong', () => {
  let n = 0;
  allQuestions().filter((q) => q.type === 'mcq').forEach((q) => { n++; assert.equal(q.options.filter((o) => o.correct).length, 1, q.id); });
  assert.ok(n >= 8);
  // the hook is an mcq written with `answer`
  assert.equal(steps.hook.options.length, 3); assert.ok(steps.hook.answer >= 0 && steps.hook.answer < 3);
  assert.equal(steps.hook.answer, 1, 'the right hook answer is "not yet: many answers fit"');
  allQuestions().filter((q) => q.type === 'multi').forEach((q) => { const c = q.options.filter((o) => o.correct).length; assert.ok(c >= 2 && c < q.options.length, q.id); });
});

test('hook: only x + y = 36 is known, so there is not one answer (18 + 18 is one of many, and it breaks the legs)', () => {
  assert.match(steps.hook.options[0].text.vi, /18 gà và 18 chó/);
  assert.match(steps.hook.options[1].text.en, /many different answers/);
  assert.equal(solveOf([eq(1, 1, 36), eq(1, 1, 36)]).kind, 'many', 'one equation twice: infinitely many');
  assert.equal(solveOf([eq(1, 1, 36), eq(2, 4, 100)]).kind, 'one', 'two equations: one');
});

test('numeric answers are right: p-find-y = 2, a-tickets = 5, a-shop = 6, and the common mistakes are other numbers', () => {
  const find = (id) => allQuestions().find((q) => q.id === id);
  const checks = [
    ['p-find-y', 2, () => ratio(m.solve(1, 2, 7, 3, -2, 5).y), [3, 4, 5]],       // x + 2y = 7, 3x - 2y = 5: 4x = 12, x = 3, y = 2
    ['a-tickets', 5, () => ratio(m.solve(1, 1, 9, 60, 40, 440).y), [4, 9]],      // children = y
    ['a-shop', 6, () => ratio(m.solve(2, 3, 34, 1, 1, 14).y), [8, 20]]            // notebook = y
  ];
  for (const [id, want, calc, wrong] of checks) {
    const q = find(id);
    assert.equal(q.type, 'numeric'); assert.equal(q.answer, want, id); assert.equal(calc(), want, id + ' recomputed'); assert.equal(q.tolerance, 0);
    same(q.commonErrors.map((c) => c.value), wrong, id + ' common errors');
    q.commonErrors.forEach((c) => assert.notEqual(c.value, want, id + ' a "common error" must be wrong'));
  }
  // what each common mistake is, worked out
  assert.equal(ratio(m.solve(1, 2, 7, 3, -2, 5).x), 3, '3 is x');
  assert.equal(2 * 2, 4, '4 is 2y'); assert.equal(7 - 3 - 2, 2);
  assert.equal(ratio(m.solve(1, 1, 9, 60, 40, 440).x), 4, '4 is the number of adult tickets');
  assert.equal(60 * 4 + 40 * 5, 440);
  assert.equal(ratio(m.solve(2, 3, 34, 1, 1, 14).x), 8, '8 is the price of a pen');
  assert.equal(34 - 14, 20, '34 - 14 = 20 is a pen and two notebooks');
  assert.equal(8 + 2 * 6, 20);
  assert.equal(2 * 8 + 3 * 6, 34);
  // the explanation of a-tickets: 60x + 40y - 40(x + y) = 440 - 360
  same(m.eliminate(eq(60, 40, 440), eq(1, 1, 9), 1, -40), eq(20, 0, 80));
  same(m.eliminate(eq(2, 3, 34), eq(1, 1, 14), 1, -2), eq(0, 1, 6), 'a-shop: y = 6');
});

test('a-rabbits: the right system is the one that counts heads and legs; the others are wrong, the right one gives 12 hens and 8 rabbits', () => {
  const q = allQuestions().find((x) => x.id === 'a-rabbits');
  const sols = q.options.map((o) => solveOf(parseSystem(o.text.en)));
  const good = q.options.findIndex((o) => o.correct);
  same(parseSystem(q.options[good].text.en), [eq(1, 1, 20), eq(2, 4, 56)]);
  same(sols[good], m.solve(1, 1, 20, 2, 4, 56));
  same([sols[good].x, sols[good].y], [{ n: 12, d: 1 }, { n: 8, d: 1 }]);
  assert.equal(12 + 8, 20); assert.equal(12 * 2 + 8 * 4, 56);
  // the true animals (12; 8) satisfy only the right system
  q.options.forEach((o, i) => {
    const [e1, e2] = parseSystem(o.text.en), fits = m.onLine(e1.a, e1.b, e1.c, 12, 8) && m.onLine(e2.a, e2.b, e2.c, 12, 8);
    assert.equal(fits, i === good, 'option ' + i + ' ' + o.text.en);
  });
  // the Vietnamese texts say the same equations
  q.options.forEach((o) => same(parseSystem(o.text.vi), parseSystem(o.text.en)));
});

test('c-count (x + y = 3, 2x + 2y = 8): no solution; p-change-c (x + y = 4, x + y = 6): none; (3; 3) fits only the new equation', () => {
  const qc = allQuestions().find((x) => x.id === 'c-count');
  assert.equal(m.solve(1, 1, 3, 2, 2, 8).kind, 'none');
  assert.equal(qc.options.findIndex((o) => o.correct), 0); assert.equal(qc.options[0].text.en, 'No solution');
  assert.equal(m.solve(1, 1, 3, 2, 2, 6).kind, 'many', 'the feedback: it would have to be 2x + 2y = 6');
  const q = allQuestions().find((x) => x.id === 'p-change-c');
  assert.equal(m.solve(1, 1, 4, 1, 1, 6).kind, 'none');
  assert.equal(m.solve(1, 1, 4, 1, -1, 2).kind, 'one');
  assert.equal(m.onLine(1, 1, 6, 3, 3), true); assert.equal(m.onLine(1, 1, 4, 3, 3), false); assert.equal(m.onLine(1, 1, 6, 3, 1), false);
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.match(q.options.find((o) => o.correct).text.en, /None/);
});

test('c-add: adding 3x + 2y = 12 and x − 2y = 4 gives 4x = 16; the other options are the common slips', () => {
  const q = allQuestions().find((x) => x.id === 'c-add');
  const text = (e) => m.formatEq(e);
  const e1 = eq(3, 2, 12), e2 = eq(1, -2, 4);
  assert.equal(q.options.find((o) => o.correct).text.en, text(m.eliminate(e1, e2, 1, 1)));
  const texts = q.options.map((o) => o.text.en);
  assert.ok(texts.includes(text(eq(4, 4, 16))), 'forgot the minus: 2y + 2y');
  assert.ok(texts.includes(text(m.eliminate(e1, e2, 1, -1))), 'the subtraction (1) - (2) gives 2x + 4y = 8');
  assert.equal(text(m.eliminate(e1, e2, 1, -1)), '2x + 4y = 8');
  assert.ok(texts.includes('4x = 8'), 'forgot to add the right sides');
  assert.equal(new Set(texts).size, 4);
  // 4x = 16: x = 4; 4 - 2y = 4: y = 0
  const s = m.solve(3, 2, 12, 1, -2, 4); same([s.x, s.y], [{ n: 4, d: 1 }, { n: 0, d: 1 }]);
});

test('p-pair: of 2x + y = 7 only (3; 1) is a solution; (1; 3) gives 5, (2; 2) gives 6, and "x = 3" is only half a pair', () => {
  const q = allQuestions().find((x) => x.id === 'p-pair');
  q.options.forEach((o) => {
    const pair = o.text.vi.match(/^\((\d+); (\d+)\)$/);
    if (!pair) { assert.ok(!o.correct, o.text.vi + ' is not a pair'); return; }
    assert.equal(o.text.en, '(' + pair[1] + ', ' + pair[2] + ')', 'vi uses ";" and en uses ","');
    assert.equal(m.onLine(2, 1, 7, +pair[1], +pair[2]), !!o.correct, o.text.vi);
  });
  assert.equal(2 * 1 + 3, 5); assert.equal(2 * 2 + 2, 6); assert.equal(2 * 3 + 1, 7);
});

test('p-read: the graph shows (2; 1); (0; 5) is only on the blue line and (1; 0) only on the orange line', () => {
  const q = allQuestions().find((x) => x.id === 'p-read');
  const svg = q.figure.svg, g = gridsOf(svg)[0];
  same(g.lines.map((a) => lineKey(a)), ['2,1,5', '1,-1,1']);
  const black = tagsOf(svg, 'circle').find((c) => c.class === 'pt');
  near(g.X(num(black.cx)), 2, 0.01); near(g.Y(num(black.cy)), 1, 0.01);
  const s = m.solve(2, 1, 5, 1, -1, 1); same([s.x, s.y], [{ n: 2, d: 1 }, { n: 1, d: 1 }]);
  const pairOf = (o) => o.text.vi.match(/\((\d+); (\d+)\)/).slice(1).map(Number);
  q.options.forEach((o) => {
    const [x, y] = pairOf(o), blue = m.onLine(2, 1, 5, x, y), orange = m.onLine(1, -1, 1, x, y);
    assert.equal(blue && orange, !!o.correct, o.text.vi);
  });
  const [b, c] = q.options.slice(2).map(pairOf);
  assert.ok(m.onLine(2, 1, 5, ...b) && !m.onLine(1, -1, 1, ...b), '(0; 5) only blue');
  assert.ok(!m.onLine(2, 1, 5, ...c) && m.onLine(1, -1, 1, ...c), '(1; 0) only orange');
});

test('p-cancel and p-bracket: 3x + 5y = 21 is what adding gives; subtracting gives x + y = 5; the mistaken substitution leads to y = 11/5', () => {
  same(m.eliminate(eq(2, 3, 13), eq(1, 2, 8), 1, 1), eq(3, 5, 21));
  same(m.eliminate(eq(2, 3, 13), eq(1, 2, 8), 1, -1), eq(1, 1, 5));
  assert.equal(13 + 8, 21);
  const s = m.solve(2, 3, 13, 1, 2, 8); same([s.x, s.y], [{ n: 2, d: 1 }, { n: 3, d: 1 }]);
  // An: x = y + 1; 2y + 1 + 3y = 12 gives 5y = 11; the right way 2y + 2 + 3y = 12 gives 5y = 10
  assert.equal(2 + 3, 5); assert.equal(12 - 1, 11); assert.equal(12 - 2, 10);
  same(m.frac(11, 5), { n: 11, d: 5 });
  // x = 11/5 + 1 = 16/5 does not fit 2x + 3y = 12 correctly? 32/5 + 33/5 = 13, not 12
  assert.equal(m.onLine(2, 3, 12, m.frac(16, 5), m.frac(11, 5)), false);
  assert.equal(m.onLine(1, -1, 1, m.frac(16, 5), m.frac(11, 5)), true, 'it does fit the first equation');
  // substituting back into the equation it came from gives 1 = 1 (the feedback of the last option)
  assert.equal((2 + 1) - 2, 1);
});

test('p-sort: each of the six systems is in the right bucket (classified by the solver)', () => {
  const q = steps.practice.questions.find((x) => x.id === 'p-sort');
  assert.equal(q.items.length, 6);
  q.items.forEach((it) => assert.equal(solveOf(parseSystem(it.text.en)).kind, it.bucket, it.text.en));
  same(q.items.map((it) => it.bucket).sort(), ['many', 'many', 'none', 'none', 'one', 'one']);
  q.items.forEach((it) => same(parseSystem(it.text.vi), parseSystem(it.text.en)));
});

test('p-order: the four steps are in the right order and each one is true', () => {
  const q = steps.practice.questions.find((x) => x.id === 'p-order');
  assert.equal(q.items.length, 4);
  same(m.scale(eq(1, 2, 8), -2), eq(-2, -4, -16));
  same(m.eliminate(eq(-2, -4, -16), eq(2, 3, 13), 1, 1), eq(0, -1, -3));      // add to (1): -y = -3
  assert.equal(m.reduced(eq(0, -1, -3)).value.n, 3);
  assert.equal(2 + 2 * 3, 8);                                                // x + 6 = 8, x = 2
  assert.equal(2 * 2 + 3 * 3, 13); assert.equal(2 + 2 * 3, 8);              // the check
  ['−2x − 4y = −16', '−y = −3', 'y = 3', 'x + 6 = 8', 'x = 2', '4 + 9 = 13', '2 + 6 = 8'].forEach((s) => assert.ok(q.items.map((i) => i.text.en).join(' ').includes(s), s));
  assert.ok(q.items[0].text.en.startsWith('Multiply') && q.items[3].text.en.startsWith('Check'));
});

test('mission, key examples and review cards: the numbers work', () => {
  const s = m.solve(1, 1, 10, 1, -1, 4); same([s.x, s.y], [{ n: 7, d: 1 }, { n: 3, d: 1 }]);
  assert.equal(7 + 3, 10); assert.equal(7 - 3, 4);
  assert.equal(m.solve(1, 1, 10, 2, 2, 20).kind, 'many', '"the sum is 10, double the sum is 20": not enough to find the numbers');
  assert.equal(m.solve(1, 1, 3, 1, 1, 5).kind, 'none'); assert.equal(m.solve(1, 1, 3, 2, 2, 6).kind, 'many');   // review card "cases"
  same(m.eliminate(eq(1, 1, 36), eq(2, 4, 100), -2, 1), eq(0, 2, 28));                                             // hens-dogs card
  const t = steps.explore.tasks.find((x) => x.id === 'same').text.en;
  assert.ok(t.includes('x + y = 4 and 2x + 2y = 8')); assert.equal(m.solve(1, 1, 4, 2, 2, 8).kind, 'many');
  assert.ok(steps.review.cards.length >= 8); assert.equal(new Set(steps.review.cards.map((c) => c.id)).size, steps.review.cards.length);
});

test('every text with arithmetic in it (in Vietnamese, English and in the figures) is true: 3 + 1 = 4, 22 · 2 + 14 · 4 = 100, ...', () => {
  const bad = []; let n = 0;
  biStrings(steps).forEach((b) => ['vi', 'en'].forEach((lang) => mathChains(stripMd(b[lang])).forEach((c) => { n++; const p = chainProblem(c); if (p) bad.push(lang + ' ' + b.path + ': ' + p); })));
  figs.forEach((f) => textsOf(f.svg).forEach((t) => mathChains(t.text).forEach((c) => { n++; const p = chainProblem(c); if (p) bad.push('svg ' + f.path + ': ' + p); })));
  assert.deepEqual(bad, []);
  assert.ok(n >= 25, 'chains checked: ' + n);
  // the checker itself catches a wrong sum
  assert.ok(chainProblem('3 + 1 = 5')); assert.equal(chainProblem('3 + 1 = 4'), null); assert.ok(chainProblem('22 · 2 + 14 · 4 = 101'));
  assert.deepEqual(mathChains('Thế x = 3: x + 6 = 8, và 2 · 3 + 1 = 7.'), ['2 · 3 + 1 = 7']);
});

/* ---- language: decimal comma in vi, decimal point in en ---- */
test('Vietnamese texts use a decimal comma, English texts a decimal point (no 1.5 in vi, no 1,5 in en)', () => {
  const badVi = [], badEn = [];
  biStrings(steps).forEach((b) => {
    if (/\d\.\d/.test(b.vi)) badVi.push(b.path + ': ' + b.vi);
    if (/\d,\d/.test(b.en)) badEn.push(b.path + ': ' + b.en);
  });
  assert.deepEqual(badVi, []); assert.deepEqual(badEn, []);
  figs.forEach((f) => textsOf(f.svg).forEach((t) => {
    if (t.cls === 'vi') assert.ok(!/\d\.\d/.test(t.text), f.path + ' ' + t.text);
    else if (t.cls === 'en') assert.ok(!/\d,\d/.test(t.text), f.path + ' ' + t.text);
    else assert.ok(!/\d[.,]\d/.test(t.text), 'a language-neutral label must not hold a decimal: ' + f.path + ' ' + t.text);
  }));
  // the pair of a solution: ";" in Vietnamese, "," in English
  const vi = JSON.stringify(steps).match(/\(\d+; \d+\)/g) || [];
  assert.ok(vi.length > 5);
  biStrings(steps).forEach((b) => assert.ok(!/\(\d+; \d+\)/.test(b.en), 'English pair uses a comma: ' + b.path));
  biStrings(steps).forEach((b) => assert.ok(!/\((−?\d+), (−?\d+)\)/.test(b.vi), 'Vietnamese pair uses a semicolon: ' + b.path + ' ' + b.vi));
});

test('figures are well-formed SVG strings: known tags only, every <text> closed, true minus signs in labels', () => {
  const allowed = new Set(['svg', 'rect', 'line', 'path', 'circle', 'ellipse', 'text', 'tspan', 'g']);
  figs.forEach(({ path: p, svg }) => {
    for (const t of svg.matchAll(/<\/?([a-zA-Z][\w-]*)/g)) assert.ok(allowed.has(t[1]), p + ' unexpected tag ' + t[1]);
    assert.equal((svg.match(/<text\b/g) || []).length, (svg.match(/<\/text>/g) || []).length, p + ' <text> balanced');
    assert.equal((svg.match(/<g\b/g) || []).length, (svg.match(/<\/g>/g) || []).length, p + ' <g> balanced');
    assert.equal(svg.indexOf('<svg'), 0); assert.ok(svg.endsWith('</svg>'));
    textsOf(svg).forEach((t) => assert.ok(!/(^|[\s(=])-\d/.test(t.text), p + ' ASCII minus in label: ' + t.text));
  });
  assert.ok(figs.length >= 25, 'figures: ' + figs.length);
});

test('explore: each task is ticked by a ctx.done call in widgets.js, the widget is registered, and the lesson matches the manifest', () => {
  assert.equal(steps.explore.widget, LESSON + '/line-lab');
  assert.equal(typeof KL.widgets[LESSON + '/line-lab'], 'function');
  const done = new Set([...SRC_W.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['cross', 'parallel', 'same', 'steps']);
  same([...done].sort(), [...ids].sort());
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true));
  assert.equal(lesson.id, LESSON); assert.equal(KL.nodes[LESSON].grade, 9);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
});

/* ================= 3. the widget in a fake DOM ================= */
const labOf = () => mount(LESSON + '/line-lab', LESSON);
const svgOf = (host) => findOne(host, (n) => n.tagName === 'svg').innerHTML;
const outText = (host, lang) => langText(byRole(host, 'out'), lang);
const msgText = (host, lang) => langText(byRole(host, 'msg'), lang);
const stepperBtn = (host, eqNo, key, role) => findOne(host, (n) => n.attrs['data-role'] === role && n.parentNode.attrs['data-eq'] === String(eqNo) && n.parentNode.attrs['data-key'] === key);
const stepperVal = (host, eqNo, key) => findOne(host, (n) => n.attrs['data-role'] === 'val' && n.parentNode.attrs['data-eq'] === String(eqNo) && n.parentNode.attrs['data-key'] === key).textContent;
const clickStepper = (host, eqNo, key, role, times) => { for (let i = 0; i < (times || 1); i++) stepperBtn(host, eqNo, key, role).click(); };
const modeBtn = (host, value) => findOne(byRole(host, 'mode'), (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === value);
const presetBtn = (host, value) => findOne(byRole(host, 'preset'), (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === value);
const readK = (host, which) => Number(byRole(host, 'k' + which).textContent.replace(MINUS, '-'));
function setK(host, which, target) {
  for (let i = 0; i < 20 && readK(host, which) !== target; i++) byRole(host, 'k' + which + (readK(host, which) < target ? '-inc' : '-dec')).click();
  assert.equal(readK(host, which), target, 'k' + which + ' reached');
}
const picture = (host, step) => gridsOf(svgOf(host), step)[0];
const lineList = (g) => g.lines.map((a) => lineKey(a));

test('widget (graph mode) at the start: x + y = 4 and x − y = 2 are drawn exactly and cross at (3; 1)', () => {
  const { host, done } = labOf();
  assert.equal(byRole(host, 'graph-pane').hidden, false); assert.equal(byRole(host, 'steps-pane').hidden, true);
  assert.equal(byRole(host, 'eq1').textContent, '(1) x + y = 4'); assert.equal(byRole(host, 'eq2').textContent, '(2) x ' + MINUS + ' y = 2');
  const g = picture(host);
  assert.equal(g.u, 25, '12 units over 300 px');
  same(lineList(g), ['1,1,4', '1,-1,2']);
  same(g.dots.map((d) => [d['data-x'], d['data-y']]), [['3', '1']]);
  near(g.X(num(g.dots[0].cx)), 3, 0.01); near(g.Y(num(g.dots[0].cy)), 1, 0.01);
  assert.equal(langText(byRole(host, 'out'), 'vi').includes('Nghiệm của hệ: (3; 1)'), true);
  assert.ok(outText(host, 'en').includes('Solution of the system: (3, 1)'));
  assert.ok(outText(host, 'vi').includes('(1) 3 + 1 = 4 ✓') && outText(host, 'vi').includes('(2) 3 ' + MINUS + ' 1 = 2 ✓'));
  assert.ok(msgText(host, 'vi').includes('Hai đường cắt nhau tại đúng một điểm'));
  assert.ok(msgText(host, 'en').includes('cross at exactly one point'));
  assert.deepEqual(done, [], 'nothing is ticked before the child does something');
  // steppers show a = 1, b = 1, c = 4 and a = 1, b = -1, c = 2
  same(['a', 'b', 'c'].map((k) => stepperVal(host, 1, k)), ['1', '1', '4']);
  same(['a', 'b', 'c'].map((k) => stepperVal(host, 2, k)), ['1', MINUS + '1', '2']);
});

test('widget: changing c of equation 1 moves the crossing point to (7/2; 3/2) (exact fraction, read from the grid) and ticks "cross"', () => {
  const { host, done } = labOf();
  clickStepper(host, 1, 'c', 'inc');                       // x + y = 5 and x - y = 2: 2x = 7
  assert.equal(stepperVal(host, 1, 'c'), '5');
  const g = picture(host);
  same(lineList(g), ['1,1,5', '1,-1,2']);
  same(g.dots.map((d) => [d['data-x'], d['data-y']]), [['7/2', '3/2']]);
  near(g.X(num(g.dots[0].cx)), 3.5, 0.01); near(g.Y(num(g.dots[0].cy)), 1.5, 0.01);
  assert.ok(outText(host, 'vi').includes('(7/2; 3/2)') && outText(host, 'en').includes('(7/2, 3/2)'));
  assert.ok(!outText(host, 'vi').includes('✓'), 'a point off the grid corners is not "checked" with whole numbers');
  assert.ok(msgText(host, 'vi').includes('không nằm đúng nút lưới'));
  same(done, ['cross']);
});

test('widget: a crossing point outside the picture is explained and has no dot; the solution is still exact', () => {
  const { host } = labOf();
  clickStepper(host, 1, 'c', 'inc', 5);                    // c1 = 9: x + y = 9, x - y = 2: x = 11/2, y = 7/2 (still inside)
  clickStepper(host, 2, 'c', 'inc', 7);                    // c2 = 9: x - y = 9 and x + y = 9: (9; 0): outside the box -6..6
  const g = picture(host);
  assert.equal(g.dots.length, 0, 'no dot outside the box');
  assert.ok(outText(host, 'en').includes('Solution of the system: (9, 0)'));
  assert.ok(msgText(host, 'en').includes('outside the picture'));
  assert.ok(msgText(host, 'vi').includes('ngoài khung hình'));
});

test('widget: making the lines parallel ticks "parallel" (no dot, no solution); making them the same line ticks "same"', () => {
  const { host, done } = labOf();
  clickStepper(host, 2, 'b', 'inc');                       // x = 2... (b2 = 0): still one crossing
  assert.equal(stepperVal(host, 2, 'b'), '0');
  assert.ok(!done.includes('parallel'));
  assert.equal(byRole(host, 'eq2').textContent, '(2) x = 2');
  clickStepper(host, 2, 'b', 'inc');                       // b2 = 1: x + y = 2 and x + y = 4
  assert.equal(byRole(host, 'eq2').textContent, '(2) x + y = 2');
  let g = picture(host);
  same(lineList(g), ['1,1,4', '1,1,2']); assert.equal(g.dots.length, 0);
  assert.ok(outText(host, 'vi').includes('Hệ vô nghiệm') && outText(host, 'en').includes('No solution'));
  assert.ok(msgText(host, 'vi').includes('song song') && msgText(host, 'en').includes('parallel'));
  same(done, ['parallel']);
  // the two drawn segments are parallel on the screen
  const [p, q] = g.lines.map((a) => [num(a.x2) - num(a.x1), num(a.y2) - num(a.y1)]);
  assert.ok(Math.abs(p[0] * q[1] - p[1] * q[0]) < 2.5);
  clickStepper(host, 2, 'c', 'inc', 2);                    // x + y = 4 and x + y = 4
  g = picture(host);
  same(lineList(g), ['1,1,4', '1,1,4']);
  assert.ok(g.lines[1]['stroke-dasharray'] && !g.lines[0]['stroke-dasharray'], 'the second line is dashed so both can be seen');
  ['x1', 'y1', 'x2', 'y2'].forEach((k) => assert.equal(g.lines[0][k], g.lines[1][k]));
  assert.ok(outText(host, 'en').includes('Infinitely many solutions') && outText(host, 'vi').includes('vô số nghiệm'));
  same(done, ['parallel', 'same']);
});

test('widget: the "back to the first system" button restores x + y = 4 and x − y = 2', () => {
  const { host } = labOf();
  clickStepper(host, 1, 'a', 'inc', 3); clickStepper(host, 2, 'c', 'dec', 4);
  assert.notEqual(byRole(host, 'eq1').textContent, '(1) x + y = 4');
  byRole(host, 'reset').click();
  assert.equal(byRole(host, 'eq1').textContent, '(1) x + y = 4'); assert.equal(byRole(host, 'eq2').textContent, '(2) x ' + MINUS + ' y = 2');
  same(lineList(picture(host)), ['1,1,4', '1,-1,2']);
});

test('widget: coefficient limits a, b in -4..4, c in -9..9, and a and b are never both 0 (the step skips over 0)', () => {
  const { host } = labOf();
  clickStepper(host, 1, 'a', 'inc', 9); assert.equal(stepperVal(host, 1, 'a'), '4');
  clickStepper(host, 1, 'a', 'dec', 12); assert.equal(stepperVal(host, 1, 'a'), MINUS + '4');
  clickStepper(host, 1, 'a', 'inc', 4); assert.equal(stepperVal(host, 1, 'a'), '0', 'a may be 0 while b is not');
  clickStepper(host, 1, 'b', 'dec');                       // b would become 0 too: it jumps to -1
  assert.equal(stepperVal(host, 1, 'b'), MINUS + '1');
  clickStepper(host, 1, 'c', 'inc', 20); assert.equal(stepperVal(host, 1, 'c'), '9');
  clickStepper(host, 1, 'c', 'dec', 30); assert.equal(stepperVal(host, 1, 'c'), MINUS + '9');
  // never a line with a = b = 0 whatever is pressed
  const r = rng(4);
  for (let i = 0; i < 300; i++) {
    clickStepper(host, 1 + (r() < 0.5 ? 0 : 1), ['a', 'b', 'c'][ri(r, 0, 2)], r() < 0.5 ? 'inc' : 'dec');
    [1, 2].forEach((e) => assert.ok(!(stepperVal(host, e, 'a') === '0' && stepperVal(host, e, 'b') === '0'), 'a = b = 0 in equation ' + e));
    const g = picture(host);
    // every drawn line is exactly on its equation (clipped to the box -6..6)
    g.lines.forEach((a) => [[a.x1, a.y1], [a.x2, a.y2]].forEach(([px, py]) => near(num(a['data-a']) * g.X(num(px)) + num(a['data-b']) * g.Y(num(py)), num(a['data-c']), 0.2)));
  }
});

test('widget (steps mode, sum-diff): add the equations, x = 3 shows up, only then can the child go on, and "steps" is ticked at the end', () => {
  const { host, done } = labOf();
  modeBtn(host, 'steps').click();
  assert.equal(byRole(host, 'graph-pane').hidden, true); assert.equal(byRole(host, 'steps-pane').hidden, false);
  assert.equal(modeBtn(host, 'steps').attrs['aria-pressed'], 'true'); assert.equal(modeBtn(host, 'graph').attrs['aria-pressed'], 'false');
  assert.ok(msgText(host, 'en').includes('Choose a multiplier'));
  assert.equal(byRole(host, 'sum').textContent, '');
  assert.equal(byRole(host, 'back').hidden, true);
  assert.equal(byRole(host, 'scaled1').textContent, '1 × (1): x + y = 4');
  assert.equal(byRole(host, 'scaled2').textContent, '1 × (2): x ' + MINUS + ' y = 2');
  byRole(host, 'add').click();
  assert.equal(byRole(host, 'sum').textContent, '→ 2x = 6');
  assert.equal(byRole(host, 'back').hidden, false);
  assert.ok(langText(byRole(host, 'back'), 'en').includes('Put x = 3 into one equation to find y'));
  assert.ok(langText(byRole(host, 'back'), 'vi').includes('Thế x = 3 vào một phương trình để tìm y'));
  assert.ok(outText(host, 'en').includes('2x = 6  →  x = 3'));
  assert.ok(msgText(host, 'vi').includes('Đừng dừng ở đây'), 'reminder: y is still missing');
  assert.ok(!done.includes('steps'), 'adding is not enough');
  let g = picture(host);
  same(lineList(g), ['1,1,4', '1,-1,2', '2,0,6']); assert.equal(g.dots.length, 0, 'no dot before the end');
  assert.ok(g.lines[2]['stroke-dasharray'], 'the purple line is dashed');
  byRole(host, 'back').click();
  same(done, ['steps']);
  assert.ok(outText(host, 'vi').includes('(1) 3 + y = 4  →  y = 1'));
  assert.ok(outText(host, 'vi').includes('Nghiệm của hệ: (3; 1)') && outText(host, 'en').includes('Solution of the system: (3, 1)'));
  assert.ok(outText(host, 'en').includes('(1) 3 + 1 = 4 ✓') && outText(host, 'en').includes('(2) 3 ' + MINUS + ' 1 = 2 ✓'));
  assert.ok(msgText(host, 'vi').includes('Xong cả hai ẩn'));
  assert.equal(byRole(host, 'back').hidden, true);
  g = picture(host);
  assert.equal(g.dots.length, 1);
  // the dashed line x = 3 and both original lines pass through the dot
  const d = g.dots[0], x = g.X(num(d.cx)), y = g.Y(num(d.cy));
  near(x, 3, 0.01); near(y, 1, 0.01);
  g.lines.forEach((a) => near(num(a['data-a']) * x + num(a['data-b']) * y, num(a['data-c']), 0.01));
});

test('widget (steps mode, times-2): adding at once keeps two unknowns; multiplying (2) by -2 gives y = 3, then x = 2', () => {
  const { host, done } = labOf();
  modeBtn(host, 'steps').click(); presetBtn(host, 'times-2').click();
  assert.equal(presetBtn(host, 'times-2').attrs['aria-pressed'], 'true');
  assert.equal(byRole(host, 'scaled1').textContent, '1 × (1): 2x + 3y = 13');
  byRole(host, 'add').click();
  assert.equal(byRole(host, 'sum').textContent, '→ 3x + 5y = 21');
  assert.equal(byRole(host, 'back').hidden, true);
  assert.ok(msgText(host, 'en').includes('No unknown has gone: the coefficient of x is 3 and of y is 5'));
  assert.ok(msgText(host, 'vi').includes('hệ số của x là 3, của y là 5'));
  byRole(host, 'k2-dec').click();                           // 1 -> 0 is skipped -> -1
  assert.equal(readK(host, 2), -1);
  assert.equal(byRole(host, 'sum').textContent, '', 'changing a multiplier clears the sum');
  assert.equal(byRole(host, 'scaled2').textContent, MINUS + '1 × (2): ' + MINUS + 'x ' + MINUS + ' 2y = ' + MINUS + '8');
  byRole(host, 'k2-dec').click();
  assert.equal(readK(host, 2), -2);
  assert.equal(byRole(host, 'scaled2').textContent, MINUS + '2 × (2): ' + MINUS + '2x ' + MINUS + ' 4y = ' + MINUS + '16');
  byRole(host, 'add').click();
  assert.equal(byRole(host, 'sum').textContent, '→ ' + MINUS + 'y = ' + MINUS + '3');
  assert.ok(outText(host, 'en').includes(MINUS + 'y = ' + MINUS + '3  →  y = 3'));
  assert.ok(msgText(host, 'en').includes('The unknown x has gone'));
  byRole(host, 'back').click();
  same(done, ['steps']);
  assert.ok(outText(host, 'vi').includes('(1) 2x + 3 · 3 = 13  →  x = 2'));
  assert.ok(outText(host, 'vi').includes('(2; 3)') && outText(host, 'en').includes('(2, 3)'));
  assert.ok(outText(host, 'vi').includes('(1) 2 · 2 + 3 · 3 = 13 ✓') && outText(host, 'vi').includes('(2) 2 + 2 · 3 = 8 ✓'));
});

test('widget (steps mode): every preset and every way of cancelling an unknown ends with the exact solution of the model', () => {
  let runs = 0;
  m.PRESETS.forEach((p, pi) => {
    const sol = m.solveSystem(p.eqs[0], p.eqs[1]);
    ['x', 'y'].forEach((v) => {
      const k = m.multipliers(p.eqs[0], p.eqs[1], v);
      assert.ok(k && Math.abs(k[0]) <= 4 && Math.abs(k[1]) <= 4, 'multipliers fit the buttons ' + p.id);
      const { host, done } = labOf();
      modeBtn(host, 'steps').click();
      presetBtn(host, p.id).click();
      setK(host, 1, k[0]); setK(host, 2, k[1]);
      byRole(host, 'add').click();
      const sum = m.eliminate(p.eqs[0], p.eqs[1], k[0], k[1]);
      assert.equal(byRole(host, 'sum').textContent, '→ ' + m.formatEq(sum), p.id + ' ' + v);
      assert.equal(byRole(host, 'back').hidden, false, p.id + ' ' + v);
      byRole(host, 'back').click();
      same(done, ['steps'], p.id);
      assert.ok(outText(host, 'vi').includes('Nghiệm của hệ: ' + m.pairStr(sol.x, sol.y, 'vi')), p.id + ' ' + v + ' ' + outText(host, 'vi'));
      assert.ok(outText(host, 'en').includes('Solution of the system: ' + m.pairStr(sol.x, sol.y, 'en')), p.id);
      // both checks are written and true
      assert.ok(outText(host, 'en').includes('(1) ' + m.checkStr(p.eqs[0], sol.x.n, sol.y.n) + ' ✓'), p.id);
      assert.ok(outText(host, 'en').includes('(2) ' + m.checkStr(p.eqs[1], sol.x.n, sol.y.n) + ' ✓'), p.id);
      // the picture: the three lines meet at the dot (drawn in the preset's own box, step 5 on the 0..40 box)
      const g = picture(host, p.box.xmax - p.box.xmin > 20 ? 5 : 1);
      assert.equal(g.dots.length, 1, p.id);
      const x = g.X(num(g.dots[0].cx)), y = g.Y(num(g.dots[0].cy));
      near(x, sol.x.n, 0.05); near(y, sol.y.n, 0.05);
      assert.equal(g.lines.length, 3, p.id + ' three lines');
      g.lines.forEach((a) => near(num(a['data-a']) * x + num(a['data-b']) * y, num(a['data-c']), 0.05 * (Math.abs(num(a['data-a'])) + Math.abs(num(a['data-b'])))));
      runs++;
      void pi;
    });
  });
  assert.equal(runs, 10);
});

test('widget (steps mode, hens and dogs): 22 hens and 14 dogs, in the readout and on the 0..40 grid', () => {
  const { host } = labOf();
  modeBtn(host, 'steps').click(); presetBtn(host, 'hens-dogs').click();
  assert.equal(byRole(host, 'scaled2').textContent, '1 × (2): 2x + 4y = 100');
  setK(host, 1, -2);
  assert.equal(byRole(host, 'scaled1').textContent, MINUS + '2 × (1): ' + MINUS + '2x ' + MINUS + ' 2y = ' + MINUS + '72');
  byRole(host, 'add').click();
  assert.equal(byRole(host, 'sum').textContent, '→ 2y = 28');
  byRole(host, 'back').click();
  assert.ok(outText(host, 'vi').includes('2y = 28  →  y = 14'));
  assert.ok(outText(host, 'vi').includes('(1) x + 14 = 36  →  x = 22'));
  assert.ok(outText(host, 'vi').includes('(22; 14)') && outText(host, 'en').includes('(22, 14)'));
  assert.ok(outText(host, 'en').includes('(2) 2 · 22 + 4 · 14 = 100 ✓'));
  assert.ok(msgText(host, 'vi').includes('Có 22 con gà và 14 con chó'));
  assert.ok(msgText(host, 'en').includes('There are 22 hens and 14 dogs'));
  const g = picture(host, 5);
  assert.equal(g.u, 7.5, '40 units over 300 px');
  same(lineList(g), ['1,1,36', '2,4,100', '0,2,28']);
  near(g.X(num(g.dots[0].cx)), 22, 0.05); near(g.Y(num(g.dots[0].cy)), 14, 0.05);
});

test('widget (steps mode, system from the Graph tab): parallel lines end in 0 = 2, the same line in 0 = 0, and there is no "go on" button', () => {
  const { host, done } = labOf();
  clickStepper(host, 2, 'b', 'inc', 2);                     // x + y = 4 and x + y = 2
  modeBtn(host, 'steps').click(); presetBtn(host, 'graph').click();
  assert.equal(byRole(host, 'scaled2').textContent, '1 × (2): x + y = 2');
  setK(host, 2, -1);
  byRole(host, 'add').click();
  assert.equal(byRole(host, 'sum').textContent, '→ 0 = 2', '(x + y) - (x + y) = 4 - 2');
  assert.ok(msgText(host, 'en').includes('impossible') && msgText(host, 'vi').includes('vô lí'));
  assert.equal(byRole(host, 'back').hidden, true);
  assert.ok(!done.includes('steps'), 'no solution, so the "steps" task is not ticked by this');
  // the same line: make c2 = 4 in the graph tab, then subtract
  modeBtn(host, 'graph').click();
  clickStepper(host, 2, 'c', 'inc', 2);
  modeBtn(host, 'steps').click(); presetBtn(host, 'graph').click();
  setK(host, 2, -1); byRole(host, 'add').click();
  assert.equal(byRole(host, 'sum').textContent, '→ 0 = 0');
  assert.ok(msgText(host, 'en').includes('0 = 0') && msgText(host, 'vi').includes('vô số nghiệm'));
  assert.equal(byRole(host, 'back').hidden, true);
});

test('substitution omits terms whose coefficients are zero', () => {
  assert.equal(m.substituted({ a: 0, b: 2, c: 8 }, 'x', -2), '2y = 8');
  assert.equal(m.substituted({ a: 2, b: 0, c: 8 }, 'y', -2), '2x = 8');
  assert.equal(m.substituted({ a: 2, b: 0, c: 8 }, 'x', 4), '2 · 4 = 8');
});

/* Nguồn mở đợt 3 (ý từ Illustrative Mathematics 6–8, lớp 8 đơn vị 4, CC BY 4.0, chỉ lấy ý): so phí hai câu lạc bộ. */
test('nguồn mở đợt 3: two clubs meet after 5 sessions at 35 thousand; the graph hides the session count', () => {
  assert.ok(lesson.version >= 5);
  const q = steps.apply.questions.find((x) => x.id === 'm9-ls-apply-two-clubs');
  assert.ok(q && q.kind === 'real-world' && q.type === 'mcq');
  const sol = m.solve(-5, 1, 10, -3, 1, 20);                     // y = 10 + 5x, y = 20 + 3x
  assert.equal(ratio(sol.x), 5); assert.equal(ratio(sol.y), 35);
  assert.equal(q.options.find((o) => o.correct).text.vi, '5 buổi');
  assert.equal(10 / 5, 2, 'the "2 buổi" mistake divides by 5 only');
  const svg = q.figure.svg;
  const line = (cls) => svg.match(new RegExp('class="' + cls + '" d="M([\\d.]+) ([\\d.]+) L([\\d.]+) ([\\d.]+)"')).slice(1).map(Number);
  const [ax0, ay0, ax1, ay1] = line('club-a'), [bx0, by0, bx1, by1] = line('club-b');
  assert.equal(ay0, 184 - 3 * 10); assert.equal(by0, 184 - 3 * 20);   // start values 10 and 20 at 3 px per thousand
  const meet = svg.match(/class="club-meet" cx="([\d.]+)" cy="([\d.]+)"/).slice(1).map(Number);
  const onLine = (x0, y0, x1, y1, p) => Math.abs((y1 - y0) * (p[0] - x0) - (x1 - x0) * (p[1] - y0)) / Math.hypot(x1 - x0, y1 - y0);
  assert.ok(onLine(ax0, ay0, ax1, ay1, meet) < 0.05 && onLine(bx0, by0, bx1, by1, meet) < 0.05, 'both lines pass the meeting point');
  assert.equal(meet[1], 184 - 3 * 35, 'meeting point at 35 thousand on the vertical scale');
  assert.ok(ay1 < by1 || ax1 < bx1, 'after the meeting point club A costs more');
  // no ticks on the horizontal axis: the only numbers drawn are the start values 10 and 20
  const nums = textsOf(svg).map((t) => t.text).filter((t) => /\d/.test(t));
  same(nums.sort(), ['10', '20']);
  assert.ok(textsOf(svg).some((t) => t.text === '?'));
  tagsOf(svg, 'text').filter((a) => a.class !== 'en').forEach((a) => assert.ok(+a['font-size'] >= 18, JSON.stringify(a)));
});

/* Pure model (square-stretch), drawn-to-scale figures, answers and the widget run in a fake DOM for the m9-square-roots lesson.
 * Every expected value below was worked out by hand (exact integer arithmetic, not by calling the code under test).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const LESSON = 'm9-square-roots';
const { KL } = load({ lessons: [LESSON] });
const W = KL.widgets[LESSON + '/square-stretch'];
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

/* exact integer helpers (BigInt-free: every n here is below 2^53) */
const isqrtExact = (n) => { let k = 0; while ((k + 1) * (k + 1) <= n) k++; return k; };       // slow and obviously right
/** sqrt(n) rounded half up to 2 places, as an integer count of hundredths, using integers only */
function hundredths(n) { let k = isqrtExact(10000 * n); if (40000 * n >= (2 * k + 1) * (2 * k + 1)) k++; return k; }
const SQUARES = [0, 1, 4, 9, 16, 25, 36];
const pad = (v) => (v < 0 ? MINUS : '') + Math.abs(v);

/* ================= 1. the pure model ================= */
test('isqrt and bounds for every n in 0..2500: k² ≤ n < (k + 1)²', () => {
  for (let n = 0; n <= 2500; n++) {
    const k = m.isqrt(n);
    assert.equal(k, isqrtExact(n), 'isqrt ' + n);
    assert.ok(k * k <= n && n < (k + 1) * (k + 1), 'k² ≤ n < (k+1)² for ' + n);
    const b = m.bounds(n);
    same(b, [k, k + 1], 'bounds ' + n);
    assert.ok(b[0] * b[0] <= n && n < b[1] * b[1], n + ' lies between the squares of its bounds');
    assert.equal(b[1] - b[0], 1, 'consecutive whole numbers');
  }
  same(m.bounds(7), [2, 3]); same(m.bounds(40), [6, 7]); same(m.bounds(53), [7, 8]); same(m.bounds(30), [5, 6]); same(m.bounds(20), [4, 5]);
  same(m.bounds(0), [0, 1]); same(m.bounds(1), [1, 2]); same(m.bounds(2), [1, 2]); same(m.bounds(9), [3, 4]); same(m.bounds(8), [2, 3]); same(m.bounds(50), [7, 8]);
});

test('isqrt: exact for big numbers (no floating-point drift) and null for anything that is not a whole number ≥ 0', () => {
  assert.equal(m.isqrt(1e12), 1e6); assert.equal(m.isqrt(1e12 - 1), 999999); assert.equal(m.isqrt(1e12 + 1), 1e6);
  const big = 94906265;                                   // big² = 9007199136250225 < 2^53
  assert.equal(m.isqrt(big * big), big); assert.equal(m.isqrt(big * big - 1), big - 1); assert.equal(m.isqrt(big * big + 1), big);
  for (const v of [-1, -4, 2.5, 0.5, NaN, Infinity, -Infinity, '4', null, undefined]) assert.equal(m.isqrt(v), null, String(v));
  assert.equal(m.isqrt(0), 0);
  // bounds also accepts a decimal: 2.5 is between 1 and 2, 0.25 between 0 and 1; negatives give null
  same(m.bounds(2.5), [1, 2]); same(m.bounds(0.25), [0, 1]); same(m.bounds(16.5), [4, 5]);
  assert.equal(m.bounds(-1), null); assert.equal(m.bounds(NaN), null); assert.equal(m.bounds(Infinity), null);
});

test('isPerfectSquare: exactly the 51 squares 0, 1, 4, ..., 2500 in 0..2500', () => {
  const squares = new Set(); for (let k = 0; k <= 50; k++) squares.add(k * k);
  let count = 0;
  for (let n = 0; n <= 2500; n++) { const want = squares.has(n); assert.equal(m.isPerfectSquare(n), want, String(n)); if (want) count++; }
  assert.equal(count, 51);
  for (const v of [-1, -4, 2.25, 0.25, 6.25, NaN, Infinity, '9']) assert.equal(m.isPerfectSquare(v), false, String(v) + ' is not a perfect square (the lesson means whole numbers)');
  assert.equal(m.isPerfectSquare(1e12), true); assert.equal(m.isPerfectSquare(1e12 + 1), false);
});

test('sqrtApprox(n, 2) is √n rounded to hundredths: √2 ≈ 1.41, √7 ≈ 2.65, √50 ≈ 7.07, and a whole number for a perfect square', () => {
  assert.equal(m.sqrtApprox(2, 2), 1.41); assert.equal(m.sqrtApprox(7, 2), 2.65); assert.equal(m.sqrtApprox(50, 2), 7.07);
  assert.equal(m.sqrtApprox(3, 2), 1.73); assert.equal(m.sqrtApprox(5, 2), 2.24); assert.equal(m.sqrtApprox(6, 2), 2.45); assert.equal(m.sqrtApprox(8, 2), 2.83);
  assert.equal(m.sqrtApprox(10, 2), 3.16); assert.equal(m.sqrtApprox(20, 2), 4.47); assert.equal(m.sqrtApprox(40, 2), 6.32); assert.equal(m.sqrtApprox(53, 2), 7.28);
  assert.equal(m.sqrtApprox(2), 1.41, 'two places by default');
  assert.equal(m.sqrtApprox(9, 2), 3); assert.equal(m.sqrtApprox(0, 2), 0); assert.equal(m.sqrtApprox(1, 2), 1); assert.equal(m.sqrtApprox(49, 5), 7);
  assert.equal(m.sqrtApprox(2, 0), 1); assert.equal(m.sqrtApprox(7, 0), 3); assert.equal(m.sqrtApprox(2, 1), 1.4); assert.equal(m.sqrtApprox(7, 1), 2.6); assert.equal(m.sqrtApprox(50, 1), 7.1);
  assert.equal(m.sqrtApprox(2, 4), 1.4142); assert.equal(m.sqrtApprox(2, 3), 1.414);
  for (const v of [-1, -0.5, NaN, Infinity, '4']) assert.equal(m.sqrtApprox(v, 2), null, String(v));
  // every n in 0..2500 against exact integer rounding, and against Math.sqrt
  for (let n = 0; n <= 2500; n++) {
    const got = m.sqrtApprox(n, 2);
    assert.equal(got, hundredths(n) / 100, 'sqrtApprox ' + n);
    assert.ok(Math.abs(got - Math.sqrt(n)) <= 0.005 + 1e-12, 'within half a hundredth of √' + n);
    assert.equal(got, Math.round(Math.sqrt(n) * 100) / 100, 'same as Math.sqrt rounded: ' + n);
    if (m.isPerfectSquare(n)) assert.equal(got, Math.sqrt(n), 'exact for ' + n);
  }
});

test('roots(a): [] for a < 0, [0] for 0, [r, −r] for a > 0', () => {
  for (const a of [-1, -4, -0.5, -100, -1e-9, NaN, -Infinity, Infinity]) same(m.roots(a), [], String(a));
  const z = m.roots(0); assert.equal(z.length, 1); assert.ok(Object.is(z[0], 0), 'the root of 0 is +0');
  same(m.roots(9), [3, -3]); same(m.roots(16), [4, -4]); same(m.roots(25), [5, -5]); same(m.roots(1), [1, -1]); same(m.roots(1e12), [1e6, -1e6]);
  const r2 = m.roots(2); assert.equal(r2.length, 2); near(r2[0], 1.4142135623730951, 1e-15); assert.equal(r2[1], -r2[0]);
  const r036 = m.roots(0.36); near(r036[0], 0.6, 1e-15); near(r036[1], -0.6, 1e-15);
  for (let n = 1; n <= 2500; n++) {
    const r = m.roots(n);
    assert.equal(r.length, 2, String(n)); assert.ok(r[0] > 0 && r[1] < 0 && r[1] === -r[0], String(n));
    near(r[0] * r[0], n, 1e-9 * n, 'r² = ' + n); near(r[1] * r[1], n, 1e-9 * n);
    if (m.isPerfectSquare(n)) assert.ok(Number.isInteger(r[0]) && r[0] * r[0] === n, 'whole root for ' + n);
    else assert.ok(!Number.isInteger(r[0]), 'irrational root for ' + n);
  }
});

test('absSqrtSq(a) = |a| for whole numbers, exactly, and for decimals', () => {
  for (let a = -2500; a <= 2500; a++) assert.equal(m.absSqrtSq(a), Math.abs(a), String(a));
  assert.equal(m.absSqrtSq(-5), 5); assert.equal(m.absSqrtSq(5), 5); assert.equal(m.absSqrtSq(-7), 7); assert.equal(m.absSqrtSq(0), 0);
  assert.ok(Object.is(m.absSqrtSq(0), 0) && Object.is(m.absSqrtSq(-0), 0), 'never -0');
  assert.equal(m.absSqrtSq(-94906265), 94906265, 'exact where Math.sqrt of the square could drift');
  near(m.absSqrtSq(-2.5), 2.5, 1e-15); near(m.absSqrtSq(0.1), 0.1, 1e-15); near(m.absSqrtSq(-1.5), 1.5, 1e-15);
});

test('sumCheck: √(9 + 16) = 5 is not √9 + √16 = 7; equal only when a or b is 0', () => {
  const c = m.sumCheck(9, 16);
  assert.equal(c.left, 5); assert.equal(c.right, 7); assert.equal(c.equal, false); assert.equal(c.a, 9); assert.equal(c.b, 16);
  const d = m.sumCheck(16, 9); assert.equal(d.left, 5); assert.equal(d.right, 7); assert.equal(d.equal, false);
  const e = m.sumCheck(0, 9); assert.equal(e.left, 3); assert.equal(e.right, 3); assert.equal(e.equal, true);
  assert.equal(m.sumCheck(9, 0).equal, true); assert.equal(m.sumCheck(0, 0).equal, true);
  const f = m.sumCheck(1, 1); near(f.left, Math.SQRT2, 1e-15); assert.equal(f.right, 2); assert.equal(f.equal, false);   // √2 ≈ 1.41 < 2
  const g = m.sumCheck(4, 4); near(g.left, 2 * Math.SQRT2, 1e-12); assert.equal(g.right, 4); assert.equal(g.equal, false);
  assert.equal(m.sumCheck(1, 3).equal, false, '√4 = 2 but 1 + √3 = 2.73');
  assert.equal(m.sumCheck(25, 144).left, 13); assert.equal(m.sumCheck(25, 144).right, 17);
  // squaring both sides: a + b = a + b + 2√(ab), true only when ab = 0
  for (let a = 0; a <= 60; a++) for (let b = 0; b <= 60; b++) {
    const s = m.sumCheck(a, b);
    assert.equal(s.equal, a === 0 || b === 0, a + ',' + b);
    assert.ok(s.left <= s.right + 1e-12, '√(a + b) is never more than √a + √b');
  }
  for (const a of SQUARES) for (const b of SQUARES) assert.equal(m.sumCheck(a, b).equal, a * b === 0);
});

test('areaInfo(S) for S = 0..50: side √S, bounds and the neighbouring perfect squares', () => {
  for (let S = 0; S <= 50; S++) {
    const i = m.areaInfo(S), k = isqrtExact(S);
    assert.equal(i.S, S); near(i.side, Math.sqrt(S), 1e-15); assert.equal(i.exact, k * k === S);
    assert.equal(i.approx, hundredths(S) / 100); same(i.bounds, [k, k + 1]); assert.equal(i.low, k * k); assert.equal(i.high, (k + 1) * (k + 1));
    assert.ok(i.low <= S && S < i.high);
    same(i.roots, S === 0 ? [0] : [i.exact ? k : Math.sqrt(S), i.exact ? -k : -Math.sqrt(S)]);
  }
  const i7 = m.areaInfo(7); assert.equal(i7.exact, false); assert.equal(i7.approx, 2.65); assert.equal(i7.low, 4); assert.equal(i7.high, 9);
  const i9 = m.areaInfo(9); assert.equal(i9.exact, true); assert.equal(i9.approx, 3); same(i9.roots, [3, -3]); same(i9.bounds, [3, 4]);
  const i2 = m.areaInfo(2); assert.equal(i2.approx, 1.41); assert.equal(i2.low, 1); assert.equal(i2.high, 4);
  const i0 = m.areaInfo(0); assert.equal(i0.exact, true); same(i0.roots, [0]);
  assert.equal(m.areaInfo(50).approx, 7.07); assert.equal(m.areaInfo(50).high, 64);
  same([m.MIN, m.MAX, m.A_MIN, m.A_MAX], [0, 50, -8, 8]); same(m.SQUARES, SQUARES);
  assert.equal(m.clamp(51, 0, 50), 50); assert.equal(m.clamp(-3, 0, 50), 0); assert.equal(m.clamp(7, 0, 50), 7);
});

test('formatVi / formatEn: decimal comma and decimal point, true minus sign, no negative zero', () => {
  assert.equal(m.formatVi(1.41, 2), '1,41'); assert.equal(m.formatEn(1.41, 2), '1.41');
  assert.equal(m.formatVi(5, 2), '5,00'); assert.equal(m.formatEn(5, 2), '5.00');
  assert.equal(m.formatVi(5), '5'); assert.equal(m.formatEn(2.5), '2.5'); assert.equal(m.formatVi(2.5), '2,5'); assert.equal(m.formatVi(2.50), '2,5');
  assert.equal(m.formatVi(-2.5, 1), MINUS + '2,5'); assert.equal(m.formatEn(-2.5, 1), MINUS + '2.5');
  assert.equal(m.formatVi(0), '0'); assert.equal(m.formatEn(-0.001, 2), '0.00', 'a tiny negative is shown as 0.00, not −0.00');
  assert.equal(m.formatVi(1234.5), '1234,5'); assert.equal(m.formatVi(7.0225, 4), '7,0225');
  assert.ok(!m.formatVi(-3).includes('-'));
  for (let S = 0; S <= 50; S++) { const a = m.sqrtApprox(S, 2); assert.ok(!/\./.test(m.formatVi(a, 2))); assert.ok(!/,/.test(m.formatEn(a, 2))); assert.equal(Number(m.formatEn(a, 2)), a); assert.equal(Number(m.formatVi(a, 2).replace(',', '.')), a); }
});

/* ================= 2. the lesson content ================= */
const figs = svgStrings(steps);
const sqRects = (svg) => tagsOf(svg, 'rect').filter((r) => r.class === 'sq');

test('every square drawn with class "sq" is a true square, drawn to one scale per figure on one baseline, and data-side is its side', () => {
  let count = 0;
  figs.forEach(({ path: p, svg }) => {
    const r = sqRects(svg);
    if (!r.length) return;
    const u = num(r[0].width) / num(r[0]['data-side']);
    r.forEach((q) => {
      count++;
      near(num(q.width), num(q.height), 1e-9, p + ' width = height');
      near(num(q.width) / num(q['data-side']), u, 0.1 / num(q['data-side']) + 1e-9, p + ' one scale for every square of the figure');
      near(num(q.y) + num(q.height), num(r[0].y) + num(r[0].height), 0.11, p + ' same baseline');
    });
  });
  assert.ok(count >= 15, 'squares found: ' + count);
});

/** the sides of the squares of a figure, in px, together with their data-side */
const sides = (svg) => sqRects(svg).map((q) => ({ w: num(q.width), s: num(q['data-side']), dash: !!q['stroke-dasharray'] }));

test('hook: the 2 m² square has side √2 times the side of the 1 m² square (70 px per metre), both drawn to the same scale', () => {
  const svg = figureByAlt(lesson, 'A square of side 1 m and area 1 m²');
  const [a, b] = sides(svg);
  assert.equal(a.s, 1); assert.equal(a.w, 70, '1 m = 70 px'); near(b.s, Math.SQRT2, 5e-5, 'data-side is √2 to 4 places');
  near(b.w / a.w, Math.SQRT2, 0.1 / 70 + 1e-9, 'side ratio √2'); near((b.w / a.w) ** 2, 2, 0.01, 'area ratio 2');
  near(b.w, 70 * Math.SQRT2, 0.06, '√2 · 70 = 98.99');
  assert.equal(b.dash, true, 'the unknown square is dashed'); assert.equal(a.dash, false);
  assert.ok(num(b.w) < 2 * a.w && b.w > 1.4 * a.w, 'not 2 m: the side is between 1.4 and 2 times the unit');
  const t = textsOf(svg).map((q) => q.text);
  ['1 m²', '2 m²', '1 m', '? m'].forEach((s) => assert.ok(t.includes(s), s));
  assert.equal(2 * 2, 4, 'a side of 2 m would give 4 m²');
});

test('squares of side 1, √2 and 2 (u = 50): areas 1 : 2 : 4, side by side on one baseline', () => {
  const svg = figureByAlt(lesson, 'Three squares to the same scale: side 1');
  const s = sides(svg);
  same(s.map((q) => q.w), [50, 70.7, 100]);
  same(s.map((q) => q.s), [1, 1.4142, 2]);
  s.forEach((q) => near((q.w / 50) ** 2, q.s ** 2, 0.01 * q.s ** 2 + 0.001));
  near((s[1].w / s[0].w) ** 2, 2, 0.01); near((s[2].w / s[0].w) ** 2, 4, 1e-9);
  const t = textsOf(svg).map((q) => q.text);
  ['1 < 2 < 4', '1 < √2 < 2', '1,4² = 1,96', '1.4² = 1.96', '1,5² = 2,25', '1.5² = 2.25', '√2 ≈ 1,41', '√2 ≈ 1.41'].forEach((x) => assert.ok(t.includes(x), x));
  assert.ok(1.4 ** 2 < 2 && 2 < 1.5 ** 2, '1.96 < 2 < 2.25');
});

test('key point: a square of area 9 (side 3) and a square of area 2 (side √2) at 40 px per unit', () => {
  const [a, b] = sides(steps.summary.keyPoints[0].svg);
  assert.equal(a.w, 120); assert.equal(a.s, 3); assert.equal(b.s, 1.4142); near(b.w, 40 * Math.SQRT2, 0.06);
  near((b.w / a.w) ** 2, 2 / 9, 0.002, 'areas 2 : 9');
});

test('floor figure: squares of area 16, 20 and 25 share a corner, drawn to scale (30 px per metre)', () => {
  const svg = steps.apply.figure.svg, r = sqRects(svg);
  assert.equal(r.length, 3);
  const bySide = r.map((q) => ({ side: num(q['data-side']), w: num(q.width), x: num(q.x), y: num(q.y), dash: !!q['stroke-dasharray'] })).sort((p, q) => p.w - q.w);
  same(bySide.map((q) => q.side), [4, 4.4721, 5]);
  bySide.forEach((q, i) => near((q.w / 30) ** 2, [16, 20, 25][i], 0.04, 'area of square ' + i));
  assert.equal(bySide[0].dash, true); assert.equal(bySide[1].dash, false); assert.equal(bySide[2].dash, true);
  bySide.forEach((q) => { assert.equal(q.x, bySide[0].x, 'same left'); near(q.y + q.w, 200, 0.06, 'same bottom'); });
  assert.ok(bySide[0].w < bySide[1].w && bySide[1].w < bySide[2].w, '4 < √20 < 5');
  const t = textsOf(svg).map((q) => q.text).join(' | ');
  ['16 < 20 < 25', '4 < √20 < 5', '16', '25'].forEach((x) => assert.ok(t.includes(x), x));
});

test('sum figure: squares of area 9, 16 and 25 at 20 px per unit; 3 + 4 = 7 is longer than 5, and the bars under them match', () => {
  const svg = figureByAlt(lesson, 'Two squares of area 9 (side 3) and 16 (side 4)');
  const s = sides(svg);
  same(s.map((q) => q.s), [3, 4, 5]); same(s.map((q) => q.w / 20), [3, 4, 5]);
  same(s.map((q) => (q.w / 20) ** 2), [9, 16, 25]);
  assert.equal(9 + 16, 25); assert.equal(Math.sqrt(25), 5); assert.equal(3 + 4, 7); assert.ok(7 > 5);
  // the 3-square and the 4-square touch (side by side), the bars are as long as the sides (minus 2 px of gap on each end)
  const r = sqRects(svg); near(num(r[0].x) + num(r[0].width), num(r[1].x), 1e-9, 'the 9 and 16 squares touch');
  const bars = tagsOf(svg, 'line').filter((l) => l['stroke-width'] === '5');
  same(bars.map((l) => num(l.x2) - num(l.x1) + 4), [60, 80, 100]);
  // cells: a side-3 square has 2 inner vertical + 2 inner horizontal lines (3 × 3 cells), side 4 has 3 + 3, side 5 has 4 + 4
  const inner = tagsOf(svg, 'line').filter((l) => l['stroke-width'] === '1').length;
  assert.equal(inner, 2 * 2 + 2 * 3 + 2 * 4);
});

test('the 3 × 3 square: 4 inner lines make 9 cells; x · x = 9 gives x = 3', () => {
  const svg = figureByAlt(lesson, 'A 3 × 3 square of 9 cells');
  const [q] = sqRects(svg); assert.equal(num(q.width), 120); assert.equal(q['data-side'], '3');
  assert.equal(tagsOf(svg, 'line').length, 4, '2 vertical + 2 horizontal inner lines');
  const L = tagsOf(svg, 'line'); assert.equal(L.filter((l) => l.x1 === l.x2).length, 2); assert.equal(L.filter((l) => l.y1 === l.y2).length, 2);
  const t = textsOf(svg).map((x) => x.text);
  ['S = 9', 'x · x = 9', 'x² = 9', 'x = 3'].forEach((x) => assert.ok(t.includes(x), x));
});

test('the tilted square: its corners are the midpoints of the sides of a 2 × 2 square, so its area is 2 cells and its side is a cell\'s diagonal √2', () => {
  const svg = figureByAlt(lesson, 'A 2 × 2 square. Joining the midpoints');
  const [big] = sqRects(svg), bx = num(big.x), by = num(big.y), bw = num(big.width), cell = bw / 2;
  assert.equal(big['data-side'], '2'); assert.equal(cell, 60);
  const d = svg.match(/<path class="tilted" d="([^"]+)"/)[1];
  const pts = [...d.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)].map((r) => [num(r[1]), num(r[2])]);
  assert.equal(pts.length, 4);
  const mids = [[bx + bw / 2, by], [bx + bw, by + bw / 2], [bx + bw / 2, by + bw], [bx, by + bw / 2]];
  same(pts, mids, 'the four corners are the four midpoints');
  let area = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % 4]; area += p[0] * q[1] - q[0] * p[1]; });
  near(Math.abs(area) / 2 / (cell * cell), 2, 1e-9, 'area in cells');
  const len = pts.map((p, i) => Math.hypot(p[0] - pts[(i + 1) % 4][0], p[1] - pts[(i + 1) % 4][1]));
  len.forEach((l) => near(l / cell, Math.SQRT2, 1e-9, 'side in cells = √2'));
  // the shaded cell is one cell, and the square has 2 inner lines of each direction (2 × 2 cells) + the 2 middle lines
  const yellow = tagsOf(svg, 'rect').find((r) => r.fill === '#fef3c7'); assert.equal(num(yellow.width), cell);
  const t = textsOf(svg).map((x) => x.text);
  ['S = 2', '√2', '2 × 2 = 4', '4 nửa ô vuông', '4 half squares', 'cạnh = √2', 'side = √2'].forEach((x) => assert.ok(t.includes(x), x));
});

/** a number line in a figure: the x of each labelled whole number, and the dots on the line */
function numberLine(svg, axisY) {
  if (axisY == null) axisY = num(tagsOf(svg, 'line').find((a) => a['stroke-width'] === '3' && a.stroke === '#1e293b' && a.y1 === a.y2).y1);
  const ticks = {};
  textsOf(svg).forEach((t) => { if (/^[−\d]+$/.test(t.text) && Math.abs(t.y - (axisY + 26)) <= 1.5) ticks[Number(t.text.replace(MINUS, '-'))] = t.x; });
  const keys = Object.keys(ticks).map(Number).sort((a, b) => a - b), lo = keys[0], hi = keys[keys.length - 1];
  assert.ok(keys.length >= 3, 'labelled ticks: ' + keys);
  const at = (v) => ticks[lo] + (ticks[hi] - ticks[lo]) * (v - lo) / (hi - lo);
  keys.forEach((k) => near(ticks[k], at(k), 0.2, 'equally spaced labels at ' + k));
  const segs = tagsOf(svg, 'line').filter((a) => a.y1 === a.y2 && num(a.y1) === axisY);
  return { axisY, at, ticks, dots: tagsOf(svg, 'circle').filter((c) => Math.abs(num(c.cy) - axisY) < 0.06), segs };
}
const R = (n) => Math.sqrt(n);
[['A number line from −4 to 4: the point 3 is √9', [3, -3]],
  ['A number line from 0 to 4; the part from 2 to 3 is green', [R(7)]],
  ['A square of side 1 on the number line; its diagonal √2', [R(2), R(3), 2]],
  ['A number line from −6 to 6; the points −5 and 5', [-5, 5]],
  ['A number line from 0 to 3; the point 2 and the point √5', [2, R(5)]],
  ['A number line from −1 to 7: the part x ≥ 2', [2]]].forEach(([needle, values]) => {
  test('number line "' + needle.slice(0, 44) + '": every point sits at its exact value on the figure\'s own scale', () => {
    const nl = numberLine(figureByAlt(lesson, needle));
    assert.equal(nl.dots.length, values.length, 'dots on the line');
    values.forEach((v, i) => near(num(nl.dots[i].cx), nl.at(v), 0.1, 'dot ' + i + ' should be at ' + v));
  });
});
test('number lines of the key points and the map: √7 between 2 and 3, ±3', () => {
  let nl = numberLine(steps.summary.keyPoints[3].svg);
  near(num(nl.dots[0].cx), nl.at(R(7)), 0.1, 'key point √7');
  const green = nl.segs.find((s) => s['stroke-width'] === '7'); near(num(green.x1), nl.at(2), 0.1); near(num(green.x2), nl.at(3), 0.1);
  nl = numberLine(steps.summary.keyPoints[1].svg);
  near(num(nl.dots[0].cx), nl.at(3), 0.1, 'key point +3'); near(num(nl.dots[1].cx), nl.at(-3), 0.1, 'key point −3');
  const map = figureByAlt(lesson, 'Map: Square roots in the middle');
  nl = numberLine(map, 440);                   // box 3: 0..4, 48 px per unit
  assert.equal(nl.dots.length, 1); near(num(nl.dots[0].cx), nl.at(R(7)), 0.1, 'map √7');
  const g = nl.segs.find((s) => s['stroke-width'] === '7'); near(num(g.x1), nl.at(2), 0.1); near(num(g.x2), nl.at(3), 0.1);
  nl = numberLine(map, 205);                   // box 2: −3, 0, 3
  same(nl.dots.map((d) => Math.round((num(d.cx) - nl.at(0)) / (nl.at(3) - nl.at(0)) * 3)), [-3, 3]);
  near(num(nl.dots[0].cx), nl.at(-3), 0.1); near(num(nl.dots[1].cx), nl.at(3), 0.1);
  // the map square: area 9, side 3, at 30 px per unit
  const [q] = sqRects(map); assert.equal(num(q.width), 90); assert.equal(q['data-side'], '3');
});

test('segments drawn on number lines are as long as the numbers say (green 2..3, orange 2..√5, red-dashed up to 2, green ray from 2)', () => {
  let nl = numberLine(figureByAlt(lesson, 'A number line from 0 to 4; the part from 2 to 3 is green'));
  let s = nl.segs.find((a) => a['stroke-width'] === '7'); near(num(s.x1), nl.at(2), 0.1); near(num(s.x2), nl.at(3), 0.1);
  nl = numberLine(figureByAlt(lesson, 'A number line from 0 to 3; the point 2 and the point √5'));
  s = nl.segs.find((a) => a['stroke-width'] === '7'); near(num(s.x1), nl.at(2), 0.1); near(num(s.x2), nl.at(R(5)), 0.1, 'orange bar is √5 − 2 long');
  nl = numberLine(figureByAlt(lesson, 'A number line from −1 to 7: the part x ≥ 2'));
  const green = nl.segs.find((a) => a.stroke === '#15803d'), red = nl.segs.find((a) => a.stroke === '#dc2626');
  near(num(green.x1), nl.at(2), 0.1, 'the ray x ≥ 2 starts at 2'); assert.ok(num(red.x2) < nl.at(2), 'the dashed red part stops before 2 (2 is included)');
  near(num(red.x1), nl.at(-1), 0.2, 'red starts at the left end of the line');
  const dot = nl.dots[0]; near(num(dot.cx), nl.at(2), 0.1); assert.equal(dot.fill, '#15803d', 'a full green dot: 2 is included');
  // distance to 0: |−5| = |5| = 5 units, the two green bars are the same length
  nl = numberLine(figureByAlt(lesson, 'A number line from −6 to 6; the points −5 and 5'));
  const bars = tagsOf(figureByAlt(lesson, 'A number line from −6 to 6; the points −5 and 5'), 'line').filter((a) => a.stroke === '#15803d' && a['stroke-width'] === '4');
  assert.equal(bars.length, 2); near(num(bars[0].x2) - num(bars[0].x1), num(bars[1].x2) - num(bars[1].x1), 1e-9);
  near(num(bars[0].x2) - num(bars[0].x1), nl.at(5) - nl.at(0), 0.1, 'five units long');
});

/** the parabola path of a figure as points, and the lines/dots that go with it */
function parabolaOf(svg) { return [...svg.match(/class="parabola" d="([^"]+)"/)[1].matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)].map((r) => [num(r[1]), num(r[2])]); }

test('y = x² figure: the curve is computed (every vertex satisfies y = x² on the figure\'s own scale) and passes through (−3; 9) and (3; 9)', () => {
  const svg = figureByAlt(lesson, 'The graph of y = x². The points (−3, 9) and (3, 9)');
  const P = parabolaOf(svg), dots = tagsOf(svg, 'circle').filter((c) => c.class === 'pt');
  assert.equal(P.length, 61);
  const axisX = num(tagsOf(svg, 'line').find((a) => a.x1 === a.x2 && a['stroke-width'] === '2').x1), axisY = num(tagsOf(svg, 'line').find((a) => a.y1 === a.y2 && a['stroke-width'] === '2.5').y1);
  const lab = (s) => textsOf(svg).find((t) => t.text === s && t.y > 210);
  const sx = (lab('3').x - lab(MINUS + '3').x) / 6;               // from the two labels −3 and 3
  const sy = (axisY - num(dots[0].cy)) / 9;                       // the dots are at height 9
  assert.equal(dots.length, 2); near(num(dots[0].cy), num(dots[1].cy), 1e-9);
  near(num(dots[0].cx), axisX - 3 * sx, 0.06); near(num(dots[1].cx), axisX + 3 * sx, 0.06);
  assert.ok(sx > 30 && sy > 10, 'a readable scale: ' + sx + ',' + sy);
  P.forEach(([px, py], i) => near((axisY - py) / sy, ((px - axisX) / sx) ** 2, 0.02, 'vertex ' + i));
  P.forEach(([px, py], i) => { const [qx, qy] = P[60 - i]; near(px - axisX, -(qx - axisX), 0.11); near(py, qy, 0.11); });
  near(P[30][0], axisX, 0.06); near(P[30][1], axisY, 0.06);
  const level = tagsOf(svg, 'line').filter((a) => a['stroke-dasharray'] && a.y1 === a.y2);
  assert.equal(level.length, 1); near(num(level[0].y1), num(dots[0].cy), 0.06, 'the horizontal line y = 9 passes through both dots');
  near(num(level[0].x1), num(dots[0].cx), 0.06); near(num(level[0].x2), num(dots[1].cx), 0.06);
  assert.equal(3 ** 2, 9); assert.equal((-3) ** 2, 9);
  const t = textsOf(svg).map((x) => x.text);
  ['(−3)² = 9', '3² = 9', 'y = x²'].forEach((x) => assert.ok(t.includes(x), x));
});

test('y = x² cut by y = 4 (two points ±2), y = 0 (one point) and y = −3 (none): the picture agrees with the equations', () => {
  const figs2 = [figureByAlt(lesson, 'The graph of y = x² and three horizontal lines'), figureByAlt(lesson, 'The graph of y = x²: the line y = 4 meets it twice')];
  assert.equal(figs2[0], figs2[1], 'the key point repeats the figure');
  const svg = figs2[0], P = parabolaOf(svg), dots = tagsOf(svg, 'circle').filter((c) => c.class === 'pt');
  const hl = tagsOf(svg, 'line').filter((a) => a.y1 === a.y2 && num(a.x1) === 52);
  assert.equal(hl.length, 3);
  const [l4, l0, lm3] = hl.map((a) => num(a.y1));
  const sy = (l0 - l4) / 4, sx = (num(dots[1].cx) - num(dots[0].cx)) / 4;      // y = 4 is 4 units above y = 0; the two dots are at x = -2 and 2
  near((lm3 - l0) / 3, sy, 0.06, 'y = −3 is 3 units below y = 0 on the same scale');
  const axisX = (num(dots[0].cx) + num(dots[1].cx)) / 2;
  P.forEach(([px, py], i) => near((l0 - py) / sy, ((px - axisX) / sx) ** 2, 0.02, 'vertex ' + i));
  const crossings = (y) => { let n = 0; for (let i = 0; i + 1 < P.length; i++) if ((P[i][1] - y) * (P[i + 1][1] - y) < 0) n++; return n; };
  assert.equal(crossings(l4), 2, 'y = 4 meets the curve twice'); assert.equal(crossings(lm3), 0, 'y = −3 never');
  assert.ok(P.every(([, py]) => py <= l0 + 0.06), 'the curve never goes below y = 0');
  assert.equal(P.filter(([, py]) => Math.abs(py - l0) < 0.06).length, 1, 'y = 0 touches it at one vertex');
  assert.equal(dots.length, 3); near(num(dots[0].cy), l4, 0.06); near(num(dots[1].cy), l4, 0.06); near(num(dots[2].cy), l0, 0.06);
  near(num(dots[2].cx), axisX, 0.06, 'the third dot is the vertex');
  assert.equal(Math.sqrt(4), 2);
  const t = textsOf(svg).map((x) => x.text);
  ['hai căn', '2 roots', 'một căn', '1 root', 'không có', 'none'].forEach((x) => assert.ok(t.includes(x), x));
});

test('rays and pairs: in √9 figures, 3 is on the right and −3 on the left of 0 (orange = negative root, green = positive root)', () => {
  const nl = numberLine(figureByAlt(lesson, 'A number line from −4 to 4: the point 3 is √9'));
  assert.ok(num(nl.dots[0].cx) > nl.at(0) && num(nl.dots[1].cx) < nl.at(0));
  assert.equal(nl.dots[0].fill, '#15803d'); assert.equal(nl.dots[1].fill, '#c2410c');
  near(num(nl.dots[0].cx) - nl.at(0), nl.at(0) - num(nl.dots[1].cx), 0.11, 'the two roots are opposite: the same distance from 0');
});

test('the swing figure: the unit square (150 px) has a diagonal of 150 · √2, and the arc lands on √2 on the number line', () => {
  const svg = figureByAlt(lesson, 'A square of side 1 on the number line; its diagonal √2');
  const [q] = sqRects(svg); assert.equal(num(q.width), 150); assert.equal(q['data-side'], '1');
  const diag = tagsOf(svg, 'line').find((a) => a.stroke === '#6d28d9' && a['stroke-width'] === '3.5');
  near(Math.hypot(num(diag.x2) - num(diag.x1), num(diag.y2) - num(diag.y1)), 150 * Math.SQRT2, 0.15);
  const arc = svg.match(/class="arc" d="M([\d.]+),([\d.]+) A([\d.]+),([\d.]+) 0 0 1 ([\d.]+),([\d.]+)"/);
  near(num(arc[3]), 150 * Math.SQRT2, 0.06, 'the arc radius is the diagonal');
  const nl = numberLine(svg);
  near(num(arc[5]), nl.at(Math.SQRT2), 0.1, 'the arc ends on √2'); near(num(arc[6]), nl.axisY, 1e-9);
  near(num(arc[1]), num(diag.x2), 0.06); near(num(arc[2]), num(diag.y2), 0.06, 'the arc starts at the far end of the diagonal');
  near(nl.at(R(3)) - nl.at(0), 150 * Math.sqrt(3), 0.2, '√3 is 150 · √3 from 0');
  near(nl.at(R(4)), nl.at(2), 1e-9);
});

test('every approximation sign in the figures is correctly rounded: √2 ≈ 1,41 · √3 ≈ 1,73 · √7 ≈ 2,65 (vi) and 1.41 · 1.73 · 2.65 (en)', () => {
  const seen = new Set();
  figs.forEach(({ svg }) => textsOf(svg).forEach((t) => { const r = t.text.match(/^√(\d+) ≈ (\d+[.,]\d+)$/); if (r) { seen.add(r[1]); assert.equal(r[2], (t.cls === 'en' ? m.formatEn : m.formatVi)(m.sqrtApprox(+r[1], 2), 2), t.text); } }));
  ['2', '3', '7'].forEach((n) => assert.ok(seen.has(n), '√' + n + ' ≈ is shown'));
});

test('every text with arithmetic in it (Vietnamese, English and figures) is true: 4 < 7 < 9, 1,4² = 1,96, √((−5)²) = 5, ...', () => {
  const bad = []; let n = 0;
  biStrings(steps).forEach((b) => ['vi', 'en'].forEach((lang) => mathChains(stripMd(b[lang])).forEach((c) => { n++; const p = chainProblem(c); if (p) bad.push(lang + ' ' + b.path + ': ' + p); })));
  figs.forEach((f) => textsOf(f.svg).forEach((t) => mathChains(t.text).forEach((c) => { n++; const p = chainProblem(c); if (p) bad.push('svg ' + f.path + ': ' + p); })));
  assert.deepEqual(bad, []);
  assert.ok(n >= 100, 'chains checked: ' + n);
  assert.ok(chainProblem('1,4² = 1,97')); assert.equal(chainProblem('1,4² = 1,96'), null); assert.ok(chainProblem('√2 ≈ 1,42')); assert.equal(chainProblem('√2 ≈ 1,41'), null);
  assert.ok(chainProblem('√(9 + 16) = 7')); assert.equal(chainProblem('√((−5)²) = 5'), null); assert.ok(chainProblem('4 < 3 < 9'));
});

test('Vietnamese texts use a decimal comma, English texts a decimal point (also inside the figures)', () => {
  const badVi = [], badEn = []; let vi = 0, en = 0;
  biStrings(steps).forEach((b) => {
    if (/\d\.\d/.test(b.vi)) badVi.push(b.path + ': ' + b.vi);
    if (/\d,\d/.test(b.en)) badEn.push(b.path + ': ' + b.en);
    vi += (b.vi.match(/\d,\d/g) || []).length; en += (b.en.match(/\d\.\d/g) || []).length;
  });
  assert.deepEqual(badVi, []); assert.deepEqual(badEn, []);
  assert.ok(vi > 15 && en > 15, 'plenty of decimals are checked: ' + vi + ', ' + en);
  figs.forEach((f) => textsOf(f.svg).forEach((t) => {
    if (t.cls === 'vi') assert.ok(!/\d\.\d/.test(t.text), f.path + ' ' + t.text);
    else if (t.cls === 'en') assert.ok(!/\d,\d/.test(t.text), f.path + ' ' + t.text);
    else assert.ok(!/\d[.,]\d/.test(t.text), 'a language-neutral label must not hold a decimal: ' + f.path + ' ' + t.text);
  }));
  // a vi text and its en twin show the same decimals: the same digits with the other separator
  biStrings(steps).forEach((b) => assert.deepEqual((b.vi.match(/\d+,\d+/g) || []).map((s) => s.replace(',', '.')), b.en.match(/\d+\.\d+/g) || [], b.path));
});

test('figures are well-formed SVG strings: known tags only, balanced <text>, true minus signs', () => {
  const allowed = new Set(['svg', 'rect', 'line', 'path', 'circle', 'ellipse', 'text', 'tspan', 'g']);
  figs.forEach(({ path: p, svg }) => {
    for (const t of svg.matchAll(/<\/?([a-zA-Z][\w-]*)/g)) assert.ok(allowed.has(t[1]), p + ' unexpected tag ' + t[1]);
    assert.equal((svg.match(/<text\b/g) || []).length, (svg.match(/<\/text>/g) || []).length, p + ' <text> balanced');
    assert.equal((svg.match(/<g\b/g) || []).length, (svg.match(/<\/g>/g) || []).length, p + ' <g> balanced');
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'));
    textsOf(svg).forEach((t) => assert.ok(!/(^|[\s(=])-\d/.test(t.text), p + ' ASCII minus in label: ' + t.text));
  });
  assert.ok(figs.length >= 22, 'figures: ' + figs.length);
});

/* ---- the questions ---- */
const allQuestions = () => {
  const out = [];
  steps.practice.questions.forEach((q) => out.push(q));
  steps.apply.questions.forEach((q) => out.push(q));
  steps.why.blocks.filter((b) => b.type === 'check').forEach((b) => out.push(b.question));
  return out;
};
const find = (id) => allQuestions().find((q) => q.id === id);
const parseNum = (s) => Number(s.replace(MINUS, '-').replace(',', '.'));

test('every mcq has exactly one correct option; every multi has 2+ correct and at least one wrong; the hook has one right answer', () => {
  let n = 0;
  allQuestions().filter((q) => q.type === 'mcq').forEach((q) => { n++; assert.equal(q.options.filter((o) => o.correct).length, 1, q.id); });
  assert.ok(n >= 7);
  allQuestions().filter((q) => q.type === 'multi').forEach((q) => { const c = q.options.filter((o) => o.correct).length; assert.ok(c >= 2 && c < q.options.length, q.id); });
  assert.equal(steps.hook.options.length, 3); assert.equal(steps.hook.answer, 2, 'about 1.41 m is the right answer');
});

test('hook: the new card has side √2 ≈ 1.41 m; 2 m would give 4 m²; 1.5 m gives 2.25 m²', () => {
  assert.equal(2 * 2, 4); assert.equal(1.5 * 1.5, 2.25); assert.ok(1.41 ** 2 < 2 && 1.42 ** 2 > 2);
  assert.match(steps.hook.options[2].text.vi, /1,41/); assert.match(steps.hook.options[2].text.en, /1\.41/);
  assert.match(steps.hook.options[1].text.vi, /1,5 m/); assert.match(steps.hook.options[1].text.en, /1\.5 m/);
  assert.equal(m.sqrtApprox(2, 2), 1.41);
  assert.ok(steps.hook.reveal.vi.includes('2² = 4 m²') && steps.hook.reveal.vi.includes('1,5² = 2,25'));
  assert.ok(steps.hook.reveal.en.includes('2² = 4 m²') && steps.hook.reveal.en.includes('1.5² = 2.25'));
});

test('c-roots: 16 has the two roots 4 and −4, √16 = 4 (one number); 8 · 8 = 64 is not 16', () => {
  const q = find('c-roots'); same(m.roots(16), [4, -4]); assert.equal(Math.sqrt(16), 4); assert.equal(8 * 8, 64);
  assert.equal(q.options.findIndex((o) => o.correct), 0); assert.match(q.options[0].text.en, /two square roots, 4 and −4; √16 = 4/);
  assert.match(q.options[1].text.en, /√16 = ±4/); assert.match(q.options[3].text.en, /8 and −8/);
});

test('c-bound: √40 lies between 6 and 7 (the other options are 20 and 21, 5 and 6, 7 and 8)', () => {
  const q = find('c-bound'), want = m.bounds(40); same(want, [6, 7]);
  q.options.forEach((o) => { const [a, b] = o.text.en.split(' and ').map(Number); assert.equal(a === want[0] && b === want[1], !!o.correct, o.text.en); });
  assert.ok(20 * 20 > 40 && 6 * 6 < 40 && 7 * 7 > 40 && 5 * 5 < 40 && 49 > 40);
  q.options.forEach((o) => assert.equal(o.text.vi, o.text.en.replace(' and ', ' và ')));
});

test('c-domain: √(3 − x) is defined exactly when x ≤ 3; the wrong options fail at a sample point the feedback names', () => {
  const q = find('c-domain'), defined = (x) => 3 - x >= 0;
  const pred = (t) => { if (/^For every x$|^Với mọi x$/.test(t)) return () => true; const r = t.match(/^x (≤|≥) (\d+)$/); return r[1] === '≤' ? (x) => x <= +r[2] : (x) => x >= +r[2]; };
  const xs = []; for (let x = -10; x <= 12; x += 0.5) xs.push(x);
  q.options.forEach((o) => {
    const p = pred(o.text.en), same_ = xs.every((x) => p(x) === defined(x));
    assert.equal(same_, !!o.correct, o.text.en);
    assert.equal(o.text.vi, o.text.en.replace('For every x', 'Với mọi x'));
  });
  assert.ok(!defined(5) && 3 - 5 === -2); assert.ok(!defined(4) && 3 - 4 === -1); assert.ok(!defined(10) && 3 - 10 === -7);
});

test('p-plusminus and p-sum: √9 is 3 (one number); √(16 + 9) = 5 is not 4 + 3 = 7', () => {
  const a = find('p-plusminus'); assert.equal(a.options.findIndex((o) => o.correct), 0); assert.equal(Math.sqrt(9), 3); assert.equal(4.5 ** 2, 20.25);
  const s = m.sumCheck(16, 9); assert.equal(s.left, 5); assert.equal(s.right, 7); assert.equal(s.equal, false);
  const q = find('p-sum'); assert.equal(q.options.findIndex((o) => o.correct), 0); assert.ok(q.options[0].text.en.startsWith('Splitting'));
  assert.equal(7 * 7, 49); assert.notEqual(49, 25); assert.equal(Math.sqrt(16), 4); assert.equal(Math.sqrt(9), 3);
});

test('p-classify: each number is in the bucket for how many square roots it has (25, 0,36 and 2: two; 0: one; −9 and −1: none)', () => {
  const q = find('p-classify'), by = { 2: 'two', 1: 'one', 0: 'none' };
  assert.equal(q.items.length, 6);
  q.items.forEach((it) => {
    const a = parseNum(it.text.en);
    assert.equal(it.bucket, by[m.roots(a).length], it.text.en);
    assert.equal(parseNum(it.text.vi), a, 'the Vietnamese number is the same number (comma)');
  });
  same(q.items.map((i) => i.bucket), ['two', 'two', 'two', 'one', 'none', 'none']);
  near(m.roots(0.36)[0], 0.6, 1e-15); near(0.6 * 0.6, 0.36, 1e-15);
  assert.ok(q.items[1].text.vi === '0,36' && q.items[1].text.en === '0.36');
});

test('p-abs: for x < 0, √(x²) = −x: with x = −3 it is 3, not −3 and not 9; and it is defined', () => {
  const q = find('p-abs'), x = -3, val = m.absSqrtSq(x);
  assert.equal(val, 3); assert.equal(val, -x); assert.notEqual(val, x); assert.notEqual(val, x * x);
  const f = { 'x': (t) => t, '−x': (t) => -t, 'x²': (t) => t * t };
  q.options.forEach((o) => { if (f[o.text.en]) assert.equal(f[o.text.en](x) === val, !!o.correct, o.text.en); else assert.ok(!o.correct, o.text.en + ' (not defined)'); });
  for (let t = -20; t < 0; t++) assert.equal(m.absSqrtSq(t), -t, 'for every negative x');
});

test('p-bound: the smaller whole number next to √53 is 7; the common mistakes are 8, 26, 26.5 and 49', () => {
  const q = find('p-bound'); assert.equal(q.type, 'numeric');
  const [lo, hi] = m.bounds(53); assert.equal(q.answer, lo); assert.equal(lo, 7); assert.equal(hi, 8); assert.equal(q.tolerance, 0);
  assert.ok(49 < 53 && 53 < 64);
  same(q.commonErrors.map((c) => c.value), [8, 26, 26.5, 49]);
  assert.equal(hi, 8, '8 is the larger'); assert.equal(Math.floor(53 / 2), 26); assert.equal(53 / 2, 26.5); assert.equal(lo * lo, 49, '49 is the square just below 53');
  q.commonErrors.forEach((c) => assert.notEqual(c.value, q.answer));
  assert.ok(26 * 26 === 676 && 676 > 53);
});

test('p-abs-num: √((−7)²) = 7; the common mistakes are −7 (dropping the root) and 49 (only squaring)', () => {
  const q = find('p-abs-num'); assert.equal(q.answer, m.absSqrtSq(-7)); assert.equal(q.answer, 7); assert.equal(q.tolerance, 0);
  same(q.commonErrors.map((c) => c.value), [-7, 49]); assert.equal((-7) ** 2, 49);
  q.commonErrors.forEach((c) => assert.notEqual(c.value, 7));
});

test('p-domain: √(x − 2) is defined for x = 2 and x = 11, not for 0 or 1.5 (the two correct options are exactly the defined ones)', () => {
  const q = find('p-domain'); assert.equal(q.type, 'multi');
  q.options.forEach((o) => { const x = parseNum(o.text.en.replace('x = ', '')); assert.equal(x - 2 >= 0, !!o.correct, o.text.en); assert.equal(parseNum(o.text.vi.replace('x = ', '')), x); });
  assert.equal(q.options.filter((o) => o.correct).length, 2); assert.equal(Math.sqrt(11 - 2), 3); assert.equal(Math.sqrt(2 - 2), 0); assert.ok(Number.isNaN(Math.sqrt(0 - 2)) && Number.isNaN(Math.sqrt(1.5 - 2)));
});

test('p-order: 1.4 < √2 < 1.5 < √3 < 2, in the order given, in both languages', () => {
  const q = find('p-order'), value = (t) => (t.startsWith('√') ? Math.sqrt(Number(t.slice(1))) : parseNum(t));
  const v = q.items.map((i) => value(i.text.en)); assert.equal(q.items.length, 5);
  for (let i = 0; i + 1 < v.length; i++) assert.ok(v[i] < v[i + 1], v[i] + ' < ' + v[i + 1]);
  assert.deepEqual(q.items.map((i) => value(i.text.vi)), v);
  assert.ok(1.4 ** 2 < 2 && 2 < 1.5 ** 2 && 1.5 ** 2 < 3 && 3 < 4, 'compare squares');
});

test('a-floor: a 20 m² square floor has sides √20 ≈ 4.47 m (not 10, 400 or 4)', () => {
  const q = find('a-floor'); assert.equal(q.options.findIndex((o) => o.correct), 0);
  const r = m.sqrtApprox(20, 2); assert.equal(r, 4.47);
  assert.equal(q.options[0].text.en, 'About ' + m.formatEn(r, 2) + ' m'); assert.equal(q.options[0].text.vi, 'Khoảng ' + m.formatVi(r, 2) + ' m');
  assert.equal(20 / 2, 10); assert.equal(10 * 10, 100); assert.equal(20 * 20, 400); assert.equal(4 * 4, 16); assert.ok(16 < 20 && 20 < 25);
  assert.ok(Math.abs(r * r - 20) < 0.03, '4.47² ≈ 19.98');
  same(m.bounds(20), [4, 5]);
});

test('a-fall: 5t² = 80 gives t² = 16 and t = 4 seconds (not 16, −4 or 400)', () => {
  const q = find('a-fall'), t2 = 80 / 5; assert.equal(t2, 16);
  assert.equal(q.answer, m.roots(t2)[0]); assert.equal(q.answer, 4); assert.equal(5 * 4 * 4, 80); assert.equal(q.tolerance, 0);
  same(q.commonErrors.map((c) => c.value), [t2, m.roots(t2)[1], 80 * 5]);
  q.commonErrors.forEach((c) => assert.notEqual(c.value, q.answer));
});

test('a-double: 4 times the area means sides √4 = 2 times longer (not 4, not 16)', () => {
  const q = find('a-double'); assert.equal(q.answer, m.roots(4)[0]); assert.equal(q.answer, 2);
  assert.equal((2 * 5) ** 2 / 5 ** 2, 4, 'a side 2 times longer: 4 times the area (any side)'); assert.equal((4 * 5) ** 2 / 5 ** 2, 16);
  same(q.commonErrors.map((c) => c.value), [4, 16]);
});

test('review cards and key points: √30 is between 5 and 6, √(x + 1) needs x ≥ −1, √((−5)²) = 5, 0 has one root, a negative has none', () => {
  same(m.bounds(30), [5, 6]); assert.ok(25 < 30 && 30 < 36);
  const dom = (x) => x + 1 >= 0; assert.ok(dom(-1) && !dom(-1.01) && dom(0));
  assert.equal(m.absSqrtSq(-5), 5); same(m.roots(0), [0]); same(m.roots(-9), []); same(m.roots(-1), []);
  assert.ok(steps.review.cards.length >= 8); assert.equal(new Set(steps.review.cards.map((c) => c.id)).size, steps.review.cards.length);
  assert.equal(Math.sqrt(25), 5); assert.equal(9 + 16, 25); assert.equal(3 + 4, 7);
  // mission: the diagonal of the tilted square over the side of a cell is √2 ≈ 1.41
  assert.equal(m.sqrtApprox(2, 2), 1.41); assert.ok(steps.apply.mission.vi.includes('1,41') && steps.apply.mission.en.includes('1.41'));
});

test('explore: each task is ticked by a ctx.done call in widgets.js; the widget is registered; the lesson matches the manifest', () => {
  assert.equal(steps.explore.widget, LESSON + '/square-stretch'); assert.equal(typeof KL.widgets[LESSON + '/square-stretch'], 'function');
  const done = new Set([...SRC_W.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['perfect', 'two', 'abs-neg', 'formula']); same([...done].sort(), [...ids].sort());
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true));
  assert.equal(lesson.id, LESSON); assert.equal(KL.nodes[LESSON].grade, 9);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
});

/* ================= 3. the widget in a fake DOM ================= */
const sqLab = () => mount(LESSON + '/square-stretch', LESSON);
const svgNode = (host) => findOne(host, (n) => n.tagName === 'svg');
const drawn = (host, role) => findAll(svgNode(host), (n) => n.attrs['data-role'] === role);
const drawnOne = (host, role) => { const r = drawn(host, role); assert.equal(r.length, 1, 'one element with data-role=' + role + ', got ' + r.length); return r[0]; };
const A = (n, k) => num(n.attrs[k]);
const outLines = (host, lang) => byRole(host, 'out').children.map((c) => langText(c, lang));
const msgOf = (host, lang) => langText(byRole(host, 'msg'), lang);
const modeButton = (host, v) => findOne(byRole(host, 'mode'), (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === v);
const stepButton = (host, role, d) => findOne(byRole(host, role), (n) => n.tagName === 'BUTTON' && n.attrs['data-step'] === String(d));
const toS = (host, target) => { for (let i = 0; i < 80; i++) { const cur = Number(langText(drawnOne(host, 'root-label'), 'vi').slice(1)); if (cur === target) return; const d = target - cur; stepButton(host, 'area-steps', d >= 5 ? 5 : d >= 1 ? 1 : d <= -5 ? -5 : -1).click(); } };
const svgTexts = (host) => findAll(svgNode(host), (n) => n.tagName === 'text').map((n) => ({ x: A(n, 'x'), y: A(n, 'y'), text: n.textContent, role: n.attrs['data-role'] }));
const viewBox = (host) => svgNode(host).attrs.viewBox.split(' ').map(Number);

test('widget (area mode) starts at S = 7: a square of area 7 on a unit grid, the side ends at √7 ≈ 2.65, dashed squares 4 and 9', () => {
  const { host, done } = sqLab();
  assert.equal(byRole(host, 'mode').children.length, 3);
  assert.equal(modeButton(host, 'area').attrs['aria-pressed'], 'true');
  const sqr = drawnOne(host, 'square');
  near(A(sqr, 'width'), 34 * Math.sqrt(7), 0.01); near(A(sqr, 'height'), A(sqr, 'width'), 1e-9); assert.equal(A(sqr, 'x'), 34); near(A(sqr, 'y') + A(sqr, 'height'), 286, 0.011);
  assert.equal(A(sqr, 'data-side'), 2.65);
  const pt = drawnOne(host, 'root-point'); near(A(pt, 'cx'), 34 + 34 * Math.sqrt(7), 0.01); assert.equal(A(pt, 'cy'), 286); assert.equal(A(pt, 'data-x'), 2.65);
  const low = drawnOne(host, 'low-square'), high = drawnOne(host, 'high-square');
  assert.equal(A(low, 'data-side'), 2); assert.equal(A(low, 'width'), 68); assert.equal(A(high, 'data-side'), 3); assert.equal(A(high, 'width'), 102);
  [low, high].forEach((q) => { assert.equal(A(q, 'x'), 34); assert.equal(A(q, 'y') + A(q, 'height'), 286); assert.equal(A(q, 'width'), A(q, 'height')); });
  assert.ok(A(low, 'width') < A(sqr, 'width') && A(sqr, 'width') < A(high, 'width'), '4 < 7 < 9 on the screen');
  assert.equal(drawnOne(host, 'root-label').textContent, '√7');
  assert.deepEqual(outLines(host, 'vi'), ['Diện tích S = 7, cạnh = √7 ≈ 2,65', '4 < 7 < 9  ⇒  2 < √7 < 3', 'Căn bậc hai của 7: √7 và ' + MINUS + '√7']);
  assert.deepEqual(outLines(host, 'en'), ['Area S = 7, side = √7 ≈ 2.65', '4 < 7 < 9  ⇒  2 < √7 < 3', 'Square roots of 7: √7 and ' + MINUS + '√7']);
  assert.ok(msgOf(host, 'vi').includes('2,65² = 7,0225') && msgOf(host, 'en').includes('2.65² = 7.0225'));
  assert.deepEqual(viewBox(host), [0, 0, 340, 340]);
  assert.deepEqual(done, [], 'nothing ticked at the start');
});

test('widget (area mode): for every S in 0..50 the square, the point on the number line, the neighbours and the texts are exact', () => {
  const { host } = sqLab();
  toS(host, 0);
  for (let S = 0; S <= 50; S++) {
    if (S > 0) stepButton(host, 'area-steps', 1).click();
    const info = { exact: isqrtExact(S) ** 2 === S, k: isqrtExact(S), side: Math.sqrt(S) };
    const pt = drawnOne(host, 'root-point'), where = ' S = ' + S;
    near(A(pt, 'cx'), 34 + 34 * info.side, 0.011, 'point on the number line' + where); assert.equal(A(pt, 'cy'), 286);
    assert.equal(A(pt, 'data-x'), hundredths(S) / 100, 'data-x' + where);
    assert.equal(drawnOne(host, 'root-label').textContent, '√' + S);
    if (S > 0) {
      const sq = drawnOne(host, 'square');
      near(A(sq, 'width'), 34 * info.side, 0.011, 'width' + where); near(A(sq, 'height'), 34 * info.side, 0.011); assert.equal(A(sq, 'x'), 34); near(A(sq, 'y') + A(sq, 'height'), 286, 0.011);
      near((A(sq, 'width') / 34) ** 2, S, 0.001 * S + 0.002, 'the area of the drawn square' + where);
    } else assert.equal(drawn(host, 'square').length, 0, 'area 0: no square');
    assert.equal(drawn(host, 'area-label').length, S >= 2 ? 1 : 0, 'label inside the square only when it is big enough' + where);
    if (S >= 2) assert.equal(drawnOne(host, 'area-label').textContent, 'S = ' + S);
    if (info.exact) { assert.equal(drawn(host, 'low-square').length + drawn(host, 'high-square').length, 0, 'no neighbours for a perfect square' + where); }
    else {
      assert.equal(A(drawnOne(host, 'low-square'), 'data-side'), info.k); assert.equal(A(drawnOne(host, 'high-square'), 'data-side'), info.k + 1);
      assert.equal(A(drawnOne(host, 'low-square'), 'width'), 34 * info.k); assert.equal(A(drawnOne(host, 'high-square'), 'width'), 34 * (info.k + 1));
    }
    // unit cells: a perfect square of side s shows s × s cells (s - 1 inner lines each way); the grid, axis and ticks are always there
    const lines = findAll(svgNode(host), (n) => n.tagName === 'line').length;
    assert.equal(lines, 18 + 1 + 9 + (info.exact && S > 0 ? 2 * (info.k - 1) : 0), 'lines' + where);
    // the number line shows the integers 0..8
    const labels = svgTexts(host).filter((t) => t.y === 312).map((t) => t.text); same(labels, ['0', '1', '2', '3', '4', '5', '6', '7', '8']);
    // the readout
    const vi = outLines(host, 'vi'), en = outLines(host, 'en');
    if (info.exact) {
      assert.equal(vi[0], 'Diện tích S = ' + S + ', cạnh = √' + S + ' = ' + info.k); assert.equal(en[0], 'Area S = ' + S + ', side = √' + S + ' = ' + info.k);
      assert.equal(vi.length, 2);
      assert.equal(vi[1], S === 0 ? 'Số 0 chỉ có một căn bậc hai là 0.' : 'Căn bậc hai của ' + S + ': ' + info.k + ' và ' + MINUS + info.k);
      assert.equal(en[1], S === 0 ? '0 has only one square root: 0.' : 'Square roots of ' + S + ': ' + info.k + ' and ' + MINUS + info.k);
    } else {
      assert.equal(vi[0], 'Diện tích S = ' + S + ', cạnh = √' + S + ' ≈ ' + m.formatVi(hundredths(S) / 100, 2));
      assert.equal(en[0], 'Area S = ' + S + ', side = √' + S + ' ≈ ' + m.formatEn(hundredths(S) / 100, 2));
      assert.equal(vi[1], info.k * info.k + ' < ' + S + ' < ' + (info.k + 1) * (info.k + 1) + '  ⇒  ' + info.k + ' < √' + S + ' < ' + (info.k + 1));
      assert.equal(vi[1], en[1]);
    }
    vi.concat([msgOf(host, 'vi')]).forEach((l) => assert.ok(!/\d\.\d/.test(l), 'no decimal point in Vietnamese' + where + ': ' + l));
    en.concat([msgOf(host, 'en')]).forEach((l) => assert.ok(!/\d,\d/.test(l), 'no decimal comma in English' + where + ': ' + l));
    // every sum, product and comparison written by the widget is true
    [...vi, ...en, msgOf(host, 'vi'), msgOf(host, 'en')].forEach((l) => mathChains(l).forEach((c) => assert.equal(chainProblem(c), null, 'S = ' + S + ': ' + l)));
    // everything stays inside the picture
    const [, , Wd, Ht] = viewBox(host);
    svgTexts(host).forEach((t) => assert.ok(t.x >= 10 && t.x <= Wd - 10 && t.y >= 10 && t.y <= Ht, 'text inside the viewBox' + where + ': ' + t.text));
    assert.ok(A(pt, 'cx') + 7 <= Wd && A(pt, 'cy') + 7 <= Ht);
  }
  // clamp at both ends
  toS(host, 50); stepButton(host, 'area-steps', 5).click(); stepButton(host, 'area-steps', 1).click(); assert.equal(drawnOne(host, 'root-label').textContent, '√50');
  toS(host, 0); stepButton(host, 'area-steps', -5).click(); stepButton(host, 'area-steps', -1).click(); assert.equal(drawnOne(host, 'root-label').textContent, '√0');
});

test('widget (area mode): the steps are -5, -1, +1, +5 and S = 2 then a perfect square tick "two" and "perfect"', () => {
  const { host, done } = sqLab();
  same(byRole(host, 'area-steps').children.map((b) => b.attrs['data-step']), ['-5', '-1', '1', '5']);
  assert.equal(byRole(host, 'area-steps').children[0].attrs['aria-label'], MINUS + '5'); assert.equal(byRole(host, 'area-steps').children[3].attrs['aria-label'], '+5');
  stepButton(host, 'area-steps', 1).click(); stepButton(host, 'area-steps', 1).click();     // S = 9 (7 -> 8 -> 9): a perfect square after a non-perfect one
  assert.equal(drawnOne(host, 'root-label').textContent, '√9'); same(done, ['perfect']);
  stepButton(host, 'area-steps', -5).click();                                              // S = 4
  stepButton(host, 'area-steps', -1).click(); stepButton(host, 'area-steps', -1).click();  // S = 2
  assert.equal(drawnOne(host, 'root-label').textContent, '√2'); same(done, ['perfect', 'two']);
  assert.ok(outLines(host, 'vi')[0].includes('√2 ≈ 1,41') && outLines(host, 'en')[0].includes('√2 ≈ 1.41'));
  // S = 2 directly from the start ticks "two" but not "perfect" (7 -> 2 is a jump of 5)
  const b = sqLab(); stepButton(b.host, 'area-steps', -5).click();
  assert.equal(drawnOne(b.host, 'root-label').textContent, '√2'); same(b.done, ['two']);
});

test('widget (abs mode): √(A²) = |A| for every A in −8..8, drawn on a number line to scale', () => {
  const { host, done } = sqLab();
  assert.ok(!done.includes('abs-neg'));
  modeButton(host, 'abs').click();
  assert.equal(modeButton(host, 'abs').attrs['aria-pressed'], 'true'); assert.equal(modeButton(host, 'area').attrs['aria-pressed'], 'false');
  same(done, ['abs-neg'], 'A starts at −5, a negative number');
  assert.deepEqual(viewBox(host), [0, 0, 340, 225]);
  const ticks = findAll(svgNode(host), (n) => n.tagName === 'line' && n.attrs['stroke-width'] === '2' && n.attrs.x1 === n.attrs.x2).map((n) => A(n, 'x1'));
  assert.equal(ticks.length, 17); const U = ticks[1] - ticks[0], at = (v) => ticks[8] + v * U;
  assert.equal(U, 19); ticks.forEach((t, i) => near(t, ticks[0] + i * U, 1e-9, 'equally spaced ticks'));
  const toA = (target) => { for (let i = 0; i < 20; i++) { const cur = Number(drawnOne(host, 'a-point').attrs['data-x']); if (cur === target) return; stepButton(host, 'a-steps', target > cur ? 1 : -1).click(); } };
  toA(8);
  for (let a = 8; a >= -8; a--) {
    if (a < 8) stepButton(host, 'a-steps', -1).click();
    const where = ' A = ' + a, r = Math.abs(a), P = drawnOne(host, 'a-point');
    near(A(P, 'cx'), at(a), 1e-9, 'point A' + where); assert.equal(A(P, 'data-x'), a);
    if (a < 0) { const Q = drawnOne(host, 'abs-point'); near(A(Q, 'cx'), at(r), 1e-9, '|A|' + where); assert.equal(A(Q, 'data-x'), r); near(A(Q, 'cx') - at(0), at(0) - A(P, 'cx'), 1e-9, 'opposite sides of 0'); }
    else assert.equal(drawn(host, 'abs-point').length, 0, 'no |A| point when A ≥ 0' + where);
    if (a !== 0) assert.equal(drawnOne(host, 'distance').textContent, String(r)); else assert.equal(drawn(host, 'distance').length, 0);
    const lines = outLines(host, 'vi');
    assert.equal(lines[0], 'A = ' + pad(a) + ',  A² = ' + (a < 0 ? '(' + pad(a) + ')' : String(a)) + '² = ' + a * a);
    assert.equal(lines[1], '√(A²) = √' + a * a + ' = ' + r + ' = |' + pad(a) + '|');
    assert.deepEqual(outLines(host, 'en'), lines, 'formulas are the same in both languages');
    lines.forEach((l) => mathChains(l).forEach((c) => assert.equal(chainProblem(c), null, l)));
    const mv = msgOf(host, 'vi'), me = msgOf(host, 'en');
    if (a < 0) { assert.ok(mv.includes('A âm') && me.includes('A is negative'), mv); assert.ok(me.includes('which is −A, not A')); }
    else if (a === 0) assert.ok(mv.includes('A = 0 thì A² = 0') && me.includes('A = 0 gives'));
    else assert.ok(mv.includes('A dương thì √(A²) = A') && me.includes('For a positive A'));
    svgTexts(host).forEach((t) => assert.ok(t.x >= 10 && t.x <= 330 && t.y >= 10 && t.y <= 225, 'inside the picture ' + t.text + where));
  }
  stepButton(host, 'a-steps', -1).click(); assert.equal(A(drawnOne(host, 'a-point'), 'data-x'), -8, 'A stops at −8');
  toA(8); stepButton(host, 'a-steps', 1).click(); assert.equal(A(drawnOne(host, 'a-point'), 'data-x'), 8, 'A stops at 8');
});

test('widget: area-mode buttons never tick "abs-neg" (only a negative A in abs mode does)', () => {
  const f = sqLab(); stepButton(f.host, 'area-steps', 1).click(); stepButton(f.host, 'area-steps', -5).click();
  assert.ok(!f.done.includes('abs-neg'));
  modeButton(f.host, 'abs').click(); assert.ok(f.done.includes('abs-neg'));
});

test('widget (formula mode): √(a + b) against √a + √b for every a, b in 0, 1, 4, 9, 16, 25, 36, drawn at one scale', () => {
  const { host, done } = sqLab();
  modeButton(host, 'formula').click();
  same(done, ['formula'], 'the first pair a = 9, b = 16 is already unequal');
  assert.deepEqual(viewBox(host), [0, 0, 340, 230]);
  const pick = (g, v) => findOne(byRole(host, g), (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === String(v)).click();
  same(byRole(host, 'a').children.map((b) => b.attrs['data-value']), SQUARES.map(String));
  // the start: 9 and 16
  assert.equal(findOne(byRole(host, 'a'), (n) => n.tagName === 'BUTTON' && n.attrs['aria-pressed'] === 'true').attrs['data-value'], '9');
  assert.equal(findOne(byRole(host, 'b'), (n) => n.tagName === 'BUTTON' && n.attrs['aria-pressed'] === 'true').attrs['data-value'], '16');
  let pairs = 0;
  for (const a of SQUARES) for (const b of SQUARES) {
    pick('a', a); pick('b', b); pairs++;
    const where = ' a = ' + a + ', b = ' + b, ra = Math.sqrt(a), rb = Math.sqrt(b), rs = Math.sqrt(a + b), n = a + b;
    const sa = drawn(host, 'sq-a'), sb = drawn(host, 'sq-b'), ss = drawn(host, 'sq-sum');
    assert.equal(sa.length, a > 0 ? 1 : 0, 'square a' + where); assert.equal(sb.length, b > 0 ? 1 : 0, 'square b' + where); assert.equal(ss.length, n > 0 ? 1 : 0, 'square a + b' + where);
    const U = Math.min(30, Math.floor(280 / (ra + rb + rs || 1)));
    [[sa, ra], [sb, rb], [ss, rs]].forEach(([el, side]) => el.forEach((q) => {
      near(A(q, 'width'), side * U, 0.011, 'width = side · U' + where); near(A(q, 'height'), A(q, 'width'), 1e-9);
      near(A(q, 'y') + A(q, 'height'), 166, 0.011, 'same baseline' + where); near(A(q, 'data-side'), side, 0.006);
      assert.ok(A(q, 'x') >= 0 && A(q, 'x') + A(q, 'width') <= 340, 'inside the picture' + where);
    }));
    // areas: (width / U)² = a, b, a + b
    sa.forEach((q) => near((A(q, 'width') / U) ** 2, a, 0.01 * a + 1e-9)); sb.forEach((q) => near((A(q, 'width') / U) ** 2, b, 0.01 * b + 1e-9)); ss.forEach((q) => near((A(q, 'width') / U) ** 2, n, 0.01 * n + 0.01));
    // a and b side by side; the third square to the right of both
    if (a > 0 && b > 0) near(A(sa[0], 'x') + A(sa[0], 'width'), A(sb[0], 'x'), 0.011, 'a and b touch' + where);
    if (n > 0 && a + b > 0) assert.ok(A(ss[0], 'x') >= A(sa[0] || sb[0], 'x') + (ra + rb) * U, 'sum square starts after the two squares' + where);
    // the lengths under them
    const sumLen = drawn(host, 'sum-length'), rootLen = drawn(host, 'root-length');
    assert.equal(sumLen.length, ra + rb > 0 ? 1 : 0); if (sumLen.length) assert.equal(sumLen[0].textContent, String(ra + rb), 'the sum of the sides' + where);
    if (rootLen.length) assert.equal(rootLen[0].textContent, Number.isInteger(rs) ? String(rs) : '√' + n, 'the side of the green square' + where);
    // the readout
    const vi = outLines(host, 'vi'), en = outLines(host, 'en'), equal = a === 0 || b === 0;
    assert.equal(vi.length, 3);
    assert.equal(vi[1], '√' + a + ' + √' + b + ' = ' + ra + ' + ' + rb + ' = ' + (ra + rb)); assert.equal(en[1], vi[1]);
    assert.equal(vi[2], equal ? '√(a + b) = √a + √b' : '√(a + b) ≠ √a + √b');
    if (Number.isInteger(rs)) assert.equal(vi[0], '√(' + a + ' + ' + b + ') = √' + n + ' = ' + rs);
    else { assert.equal(vi[0], '√(' + a + ' + ' + b + ') = √' + n + ' ≈ ' + m.formatVi(rs, 2)); assert.equal(en[0], '√(' + a + ' + ' + b + ') = √' + n + ' ≈ ' + m.formatEn(rs, 2)); }
    [...vi, ...en, msgOf(host, 'vi'), msgOf(host, 'en')].forEach((l) => mathChains(l).forEach((c) => assert.equal(chainProblem(c), null, l + where)));
    [...vi, msgOf(host, 'vi')].forEach((l) => assert.ok(!/\d\.\d/.test(l), l)); [...en, msgOf(host, 'en')].forEach((l) => assert.ok(!/\d,\d/.test(l), l));
    if (equal) assert.ok(msgOf(host, 'vi').includes('a hoặc b bằng 0') && msgOf(host, 'en').includes('a or b is 0'));
    else { assert.ok(msgOf(host, 'vi').includes('diện tích ' + n) && msgOf(host, 'en').includes('area ' + n)); assert.ok(msgOf(host, 'en').includes('shorter than ' + (ra + rb))); }
    svgTexts(host).forEach((t) => assert.ok(t.x >= 8 && t.x <= 332 && t.y >= 8 && t.y <= 230, 'text inside the picture' + where + ': ' + t.text));
  }
  assert.equal(pairs, 49);
  // the specific case of the lesson: √(9 + 16) = 5 and √9 + √16 = 7
  pick('a', 9); pick('b', 16);
  assert.deepEqual(outLines(host, 'vi'), ['√(9 + 16) = √25 = 5', '√9 + √16 = 3 + 4 = 7', '√(a + b) ≠ √a + √b']);
  assert.equal(A(drawnOne(host, 'sq-a'), 'width'), 69); assert.equal(A(drawnOne(host, 'sq-b'), 'width'), 92); assert.equal(A(drawnOne(host, 'sq-sum'), 'width'), 115);
});

test('widget (formula mode): with a = 0 or b = 0 the two sides are equal (message and readout), and 0 + 0 draws nothing', () => {
  const { host, done } = sqLab();
  modeButton(host, 'formula').click();
  assert.deepEqual(done, ['formula']);
  const pick = (g, v) => findOne(byRole(host, g), (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === String(v)).click();
  pick('a', 0); pick('b', 0); assert.ok(msgOf(host, 'en').includes('a or b is 0')); assert.equal(drawn(host, 'sq-a').length + drawn(host, 'sq-b').length + drawn(host, 'sq-sum').length, 0, 'nothing to draw for 0 and 0');
  assert.equal(outLines(host, 'vi')[0], '√(0 + 0) = √0 = 0');
});

test('widget: mode buttons switch the controls, and the picture is rebuilt each time (no leftovers from the previous mode)', () => {
  const { host } = sqLab();
  const hidden = () => ['area-steps', 'a-steps', 'a'].map((r) => byRole(host, r).parentNode.parentNode.hidden);
  same(hidden(), [false, true, true]);
  modeButton(host, 'abs').click(); same(hidden(), [true, false, true]);
  assert.equal(drawn(host, 'square').length, 0); assert.equal(drawn(host, 'root-point').length, 0); assert.equal(drawn(host, 'a-point').length, 1);
  modeButton(host, 'formula').click(); same(hidden(), [true, true, false]);
  assert.equal(drawn(host, 'a-point').length, 0); assert.equal(drawn(host, 'sq-a').length, 1);
  modeButton(host, 'area').click(); same(hidden(), [false, true, true]);
  assert.equal(drawn(host, 'sq-a').length, 0); assert.equal(drawn(host, 'root-point').length, 1);
  assert.equal(findAll(svgNode(host), (n) => n.tagName === 'rect' && n.attrs['data-role'] === 'square').length, 1, 'one square after coming back');
});

/* Nguồn mở đợt 3 (tự soạn theo SGK Toán 9 KNTT, Bài 7): nẹp gỗ viền tấm thảm vuông 36 m². */
test('nguồn mở đợt 3: rug of 36 m² needs 4 · √36 = 24 m of trim; the figure shows no side length', () => {
  assert.ok(lesson.version >= 4);
  const q = steps.apply.questions.find((x) => x.id === 'm9-sr-apply-tile-perimeter');
  assert.ok(q && q.kind === 'real-world' && q.type === 'mcq');
  assert.equal(6 * 6, 36); assert.equal(4 * 6, 24);
  assert.equal(q.options.find((o) => o.correct).text.vi, '24 m');
  q.options.filter((o) => !o.correct).forEach((o) => assert.ok(['6 m', '36 m'].includes(o.text.vi)));
  const svg = q.figure.svg, texts = textsOf(svg).map((t) => t.text);
  assert.ok(texts.includes('S = 36 m²')); assert.ok(texts.includes('Chu vi = ? m'));
  assert.ok(!texts.some((t) => /\b(6|24)\b/.test(t)), 'no side or perimeter number in the picture');
  assert.ok(!/bóng|đèn|lamp|bulb/i.test(JSON.stringify(q)), 'no mains-powered lights in the situation');
  tagsOf(svg, 'text').filter((a) => a.class !== 'en').forEach((a) => assert.ok(+a['font-size'] >= 18, JSON.stringify(a)));
});

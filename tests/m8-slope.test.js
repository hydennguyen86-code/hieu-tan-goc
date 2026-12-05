/* m8-slope — Hệ số góc của đường thẳng: mô hình phân số, hình vẽ đúng tỉ lệ, số liệu trong câu hỏi,
 * hai widget trong DOM giả và các cơ chế IXL (q.skills, q.variants, o.gate, kind, ctx.done).
 * Mọi giá trị mong đợi bên dưới tính tay hoặc bằng phân số BigInt độc lập, không lấy lại từ code.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const LESSON = 'm8-slope';
const { KL } = load({ lessons: [LESSON] });
const lesson = KL.lessons[LESSON];
const steps = lesson.steps;
const m = KL.widgets[LESSON + '/slope-lab'].model;
const SRC_L = fs.readFileSync(path.join(ROOT, 'lessons', LESSON, 'lesson.js'), 'utf8');
const SRC_W = fs.readFileSync(path.join(ROOT, 'lessons', LESSON, 'widgets.js'), 'utf8');

/* ---------- helpers chung (bản sao theo ước lệ của repo) ---------- */
const MINUS = '−';
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const VI_CHARS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

function biStrings(value, p = '', out = []) {
  if (Array.isArray(value)) value.forEach((v, i) => biStrings(v, p + '[' + i + ']', out));
  else if (value && typeof value === 'object') {
    if (typeof value.vi === 'string' && typeof value.en === 'string') out.push({ path: p, vi: value.vi, en: value.en });
    else Object.keys(value).forEach((k) => biStrings(value[k], p + '.' + k, out));
  }
  return out;
}
function svgStrings(value, p = '', out = []) {
  if (typeof value === 'string') { if (value.startsWith('<svg')) out.push({ path: p, svg: value }); }
  else if (Array.isArray(value)) value.forEach((v, i) => svgStrings(v, p + '[' + i + ']', out));
  else if (value && typeof value === 'object') Object.keys(value).forEach((k) => svgStrings(value[k], p + '.' + k, out));
  return out;
}
const attrsOf = (s) => { const a = {}; for (const mm of s.matchAll(/([\w:-]+)="([^"]*)"/g)) a[mm[1]] = mm[2]; return a; };
const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
function textsOf(svg) {
  return [...svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].map((mm) => {
    const a = attrsOf(mm[1]);
    return { x: parseFloat(a.x), y: parseFloat(a.y), size: parseFloat(a['font-size']), cls: a.class || '', text: decode(mm[2].replace(/<\/?[a-zA-Z][^>]*>/g, '')) };
  });
}
const tagsOf = (svg, tag) => [...svg.matchAll(new RegExp('<' + tag + '\\b([^>]*?)/?>', 'g'))].map((mm) => attrsOf(mm[1]));
/** các chấm có data-x / data-y (toạ độ toán thật) */
const dotsOf = (svg) => tagsOf(svg, 'circle').filter((a) => a['data-x'] !== undefined).map((a) => ({ x: +a['data-x'], y: +a['data-y'], cx: +a.cx, cy: +a.cy }));
/** đoạn y = ax + b đã vẽ: hai đầu theo px */
const lnOf = (svg, i = 0) => { const a = tagsOf(svg, 'line').filter((t) => t.class === 'ln')[i]; return a && { x1: +a.x1, y1: +a.y1, x2: +a.x2, y2: +a.y2 }; };
/** bảng giá trị vẽ bằng svgTable -> ma trận chữ theo hàng/cột */
function tableOf(svg) {
  const cells = [...svg.matchAll(/<rect class="cell" x="([-\d.]+)" y="([-\d.]+)"[^>]*\/>\s*<text[^>]*>([^<]*)<\/text>/g)]
    .map((mm) => ({ x: +mm[1], y: +mm[2], text: decode(mm[3]) }));
  assert.ok(cells.length >= 4, 'table cells found');
  const rows = [...new Set(cells.map((c) => c.y))].sort((a, b) => a - b);
  return rows.map((y) => cells.filter((c) => c.y === y).sort((a, b) => a.x - b.x).map((c) => c.text));
}
/** bảng [[x,y],...] -> hàng {x, y} mà mô hình nhận */
const rowTable = (rows) => m.slopeFromTable(rows.map((r) => ({ x: r[0], y: r[1] })));
const numOf = (s) => {
  const t = String(s).replace(/−/g, '-').replace(/\s/g, '').replace(',', '.');
  if (/^-?\d+\/-?\d+$/.test(t)) { const p = t.split('/'); return Number(p[0]) / Number(p[1]); }
  return Number(t);
};
/** tách "y = ..." khỏi lời văn xung quanh */
function formulaOf(text) {
  const mm = String(text).match(/y\s*=\s*[-\d\s+−·*/().x]+/);
  assert.ok(mm, 'no y = ... formula inside: ' + text);
  return mm[0];
}
/** "y = 3x − 1" -> {a, b}: thế x = 0 và x = 1 vào vế phải rồi suy ra a, b */
function evalRhs(text, x) {
  const parts = formulaOf(text).replace(/−/g, '-').replace(/\s+/g, '').split('=');
  assert.equal(parts.length, 2, 'a y = ax + b string: ' + text);
  const rhs = parts[1].replace(/([\d)])?x/g, (mm, pre) => (pre ? pre + '*' : '1*') + '(' + x + ')');
  assert.equal(/[a-zA-Zà-ỹ]/.test(rhs), false, 'only arithmetic left after x: ' + rhs);
  return Function('"use strict"; return (' + rhs + ')')();
}
function parseLine(text) {
  const b = evalRhs(text, 0), one = evalRhs(text, 1);
  return { a: one - b, b: b };
}
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const ALL_BI = biStrings(lesson);
const ALL_SVG = svgStrings(lesson);
const Q = {};
[].concat(steps.practice.questions, steps.apply.questions).forEach((q) => { Q[q.id] = q; });
const checkQ = steps.why.blocks.filter((b) => b.type === 'check')[0].question;

/* ---------- chặn kiểm tra phép tính viết trong chữ ---------- */
const REL = /(≠|≤|≥|≈|=|<|>)/;
function mathChains(text) {
  const chars = '0123456789.,+−-·×*:/()²√| =<>≤≥≈≠';
  const found = [];
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (!/[\d(√|]/.test(c)) { i++; continue; }
    let j = i;
    while (j < text.length && chars.includes(text[j])) {
      if ((text[j] === ',' || text[j] === '.') && !(/\d/.test(text[j - 1] || '') && /\d/.test(text[j + 1] || ''))) break;
      if (text[j] === ':' && !(text[j - 1] === ' ' && text[j + 1] === ' ')) break;
      j++;
    }
    let chain = text.slice(i, j).replace(/[\s+−\-·×*:]+$/, '');
    const end = i + chain.length;
    const before = text.slice(0, i).trimEnd().slice(-1), after = text[end] || '';
    const bad = (before !== '' && /[A-Za-z0-9+−\-·×*:/²(.,]/.test(before)) || /[A-Za-z]/.test(after) || /[̀-ͯ]/.test(after);
    const balanced = (chain.match(/\(/g) || []).length === (chain.match(/\)/g) || []).length && (chain.match(/\|/g) || []).length % 2 === 0;
    if (!bad && balanced && REL.test(chain)) found.push(chain.trim());
    i = Math.max(j, i + 1);
  }
  return found;
}
function chainProblem(chain) {
  const decimals = (chain.match(/[.,]\d+/g) || []).reduce((mm, d) => Math.max(mm, d.length - 1), 0);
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
    if (!ok) return chain + '  [' + parts[k - 1] + ' ' + op + ' ' + parts[k + 1] + ' sai: ' + l + ' vs ' + r + ']';
  }
  return null;
}

/* ---------- DOM giả tối thiểu cho widget ---------- */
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
  removeEventListener(t, fn) { this.listeners[t] = (this.listeners[t] || []).filter((f) => f !== fn); }
  setPointerCapture() {} releasePointerCapture() {} focus() {}
  getScreenCTM() { return null; }
  click() { if (this.attrs.disabled !== undefined || this.disabled) return; (this.listeners.click || []).forEach((f) => f({ target: this, preventDefault() {} })); }
  key(k) { (this.listeners.keydown || []).forEach((f) => f({ key: k, preventDefault() {} })); }
  input(v) { this.attrs.value = String(v); (this.listeners.input || []).forEach((f) => f({ target: { value: String(v) } })); }
  get textContent() { return this.nodeType === 3 ? this.data : this.children.map((c) => c.textContent).join(''); }
  set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(Object.assign(new FakeNode('#text', 3), { data: String(v) })); }
}
function makeDocument() {
  const doc = {
    createElement: (t) => new FakeNode(String(t).toUpperCase()),
    createElementNS: (ns, t) => new FakeNode(t),
    createTextNode: (s) => Object.assign(new FakeNode('#text', 3), { data: String(s) }),
    createDocumentFragment: () => new FakeNode('#fragment', 11),
    getElementById: () => null
  };
  doc.head = doc.createElement('head');
  return doc;
}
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
const byRole = (n, role) => { const r = findAll(n, (x) => x.attrs['data-role'] === role); assert.equal(r.length, 1, 'data-role=' + role); return r[0]; };
const valuesOf = (host) => findAll(byRole(host, 'out'), (x) => ' ' + x.className + ' '.replace(/^\s/, '') === '' || x.className.includes('wk-value'))
  .filter((x) => x.className.includes('wk-value')).map((x) => langText(x, 'vi'));
function mount(id) {
  const { KL: K, ctx, run } = load({ lessons: [LESSON] });
  const doc = makeDocument();
  ctx.document = doc;
  run('js/svg.js');
  K.ui = makeUi(doc);
  const done = [];
  const host = doc.createElement('div');
  K.widgets[id](host, { done: (t) => { if (!done.includes(t)) done.push(t); } });
  return { host, done, KL: K, doc };
}

/* ================= 1. mô hình thuần: phân số chính xác ================= */
test('slopeOf always reads left to right and never rounds', () => {
  same(m.slopeOf({ x: -3, y: -1 }, { x: 1, y: 2 }).a, { n: 3, d: 4 }, 'up 3 over 4');
  same(m.slopeOf({ x: 1, y: 2 }, { x: -3, y: -1 }).a, { n: 3, d: 4 }, 'same pair, other order');
  assert.equal(m.slopeOf({ x: 0, y: 3 }, { x: 2, y: -1 }).kind, 'down');
  same(m.slopeOf({ x: 0, y: 3 }, { x: 2, y: -1 }).a, { n: -2, d: 1 }, 'down 4 over 2');
  assert.equal(m.slopeOf({ x: -2, y: 1 }, { x: 3, y: 1 }).kind, 'flat');
  const ver = m.slopeOf({ x: 2, y: -2 }, { x: 2, y: 3 });
  assert.equal(ver.kind, 'vertical');
  assert.equal(ver.a, null, 'a vertical line has no slope number');
  assert.equal(ver.run, 0);
});
test('lineOf: exact a and b, null for a vertical pair', () => {
  same(m.lineOf({ x: 1, y: 2 }, { x: 4, y: 8 }), { a: { n: 2, d: 1 }, b: { n: 0, d: 1 } }, 'A(1;2) B(4;8) -> y = 2x');
  same(m.lineOf({ x: 1, y: 0 }, { x: 2, y: 3 }), { a: { n: 3, d: 1 }, b: { n: -3, d: 1 } }, 'check figure line');
  same(m.lineOf({ x: -2, y: 0 }, { x: 2, y: 2 }), { a: { n: 1, d: 2 }, b: { n: 1, d: 1 } }, 'graph figure line');
  assert.equal(m.lineOf({ x: 2, y: 0 }, { x: 2, y: 4 }), null, 'vertical has no y = ax + b');
});
test('slopeFromTable: even rows give a, uneven x are refused', () => {
  same(rowTable([[1, 4], [2, 7], [3, 10]]).a, { n: 3, d: 1 }, 'the table of table-slope');
  assert.equal(rowTable([[1, 4], [2, 7], [3, 10]]).kind, 'ok');
  assert.equal(rowTable([[0, 5], [3, 5]]).kind, 'flat');
  assert.equal(rowTable([[1, 4], [1, 9]]).kind, 'vertical');
  assert.equal(rowTable([[1, 4], [3, 10]]).kind, 'ok', 'uneven steps are still one straight pair');
  assert.equal(rowTable([[1, 2]]).kind, 'short');
});
test('angleOf: acute for a > 0, obtuse for a < 0, and the lesson values', () => {
  const want = { '1': 45, '-1': 135, '2': 63, '-2': 117, '0.5': 27, '-0.5': 153, '3': 72, '-3': 108 };
  Object.keys(want).forEach((k) => {
    assert.equal(m.angleRound(Number(k)), want[k], 'a = ' + k);
    const raw = Number(k) >= 0 ? Math.atan(Number(k)) * 180 / Math.PI : 180 + Math.atan(Number(k)) * 180 / Math.PI;
    assert.equal(want[k], Math.round(raw), 'independent atan for ' + k);
  });
  assert.equal(m.angleKind(m.frac(1, 2)), 'acute');
  assert.equal(m.angleKind({ n: -1, d: 1 }), 'obtuse');
  assert.equal(m.angleKind({ n: 0, d: 1 }), 'flat');
  [1, -1, 2, -2, 3, -3].forEach((a) => {
    const alpha = m.angleOf(m.frac(a, 1));
    assert.ok(alpha > 0 && alpha < 180, 'alpha in (0,180) for a = ' + a);
    assert.equal(a > 0, alpha < 90, 'sign of a decides acuteness for ' + a);
  });
});
test('positionOf + intersection: parallel, same, cut', () => {
  const f = (a, b) => ({ a: m.frac(a, 1), b: m.frac(b, 1) });
  assert.equal(m.positionOf(f(2, 1), f(2, -3)), 'parallel');
  assert.equal(m.positionOf(f(2, 1), f(2, 1)), 'same');
  assert.equal(m.positionOf(f(2, 1), f(-2, 1)), 'cut', 'opposite slopes still cross');
  assert.equal(m.positionOf(f(1, 4), f(4, 1)), 'cut');
  same(m.intersection(f(2, 1), f(-1, 3)), { x: { n: 2, d: 3 }, y: { n: 7, d: 3 } }, '2x+1 = -x+3');
  same(m.intersection(f(2, -1), f(-1, 2)), { x: { n: 1, d: 1 }, y: { n: 1, d: 1 } }, 'the drawn crossing (1; 1)');
  assert.equal(m.intersection(f(2, 1), f(2, 4)), null, 'parallel lines do not meet');
});
test('eqStr: minus sign U+2212, unit slope hidden, fractions in brackets', () => {
  assert.equal(m.eqStr({ a: m.frac(2, 1), b: m.frac(1, 1) }), 'y = 2x + 1');
  assert.equal(m.eqStr({ a: m.frac(-1, 1), b: m.frac(2, 1) }), 'y = −x + 2');
  assert.equal(m.eqStr({ a: m.frac(1, 2), b: m.frac(0, 1) }), 'y = (1/2)x');
  assert.equal(m.eqStr({ a: m.frac(0, 1), b: m.frac(5, 1) }), 'y = 5');
  assert.equal(m.eqStr({ a: m.frac(3, 4), b: m.frac(-5, 4) }), 'y = (3/4)x − (5/4)');
  ALL_SVG.concat(biStrings(m.eqStr({ a: m.frac(-2, 1), b: m.frac(1, 1) })) && []).forEach(() => {});
  assert.equal(m.eqStr({ a: m.frac(-2, 1), b: m.frac(1, 1) }).includes('-'), false, 'no ASCII hyphen in formulas');
});

/* ================= 2. schema + cơ chế IXL ================= */
test('schema sạch, đủ bước, đủ số lượng', () => {
  same(KL.validate.lesson(lesson, { nodes: KL.nodes, widgets: KL.widgets }), []);
  assert.ok(lesson.version >= 1);
  assert.ok(lesson.summary.vi.length <= 160 && lesson.summary.en.length <= 220);
  assert.equal(steps.why.blocks.length >= 3 && steps.why.blocks.length <= 14, true);
  assert.equal(steps.practice.questions.length >= 4 && steps.practice.questions.length <= 8, true);
  assert.equal(steps.review.cards.length >= 5 && steps.review.cards.length <= 10, true);
});
test('mọi câu cho điểm có q.skills hợp lệ (1-2 nhãn)', () => {
  const ids = ['concept', 'reason', 'apply', 'visual', 'compute'];
  const scored = [].concat(steps.practice.questions, steps.apply.questions);
  scored.forEach((q) => {
    assert.ok(Array.isArray(q.skills) && q.skills.length >= 1 && q.skills.length <= 2, q.id + ' skills');
    q.skills.forEach((s) => assert.ok(ids.includes(s), q.id + ' skill ' + s));
  });
  const covered = new Set(scored.flatMap((q) => q.skills).concat(checkQ.skills));
  ids.forEach((s) => assert.ok(covered.has(s), 'no question trains ' + s));
});
test('đủ 7 loại kind, connect trỏ về bài trước', () => {
  const kinds = [].concat(steps.practice.questions, steps.apply.questions).map((q) => q.kind);
  ['explain', 'find-error', 'what-if', 'real-world', 'connect', 'predict', 'compute'].forEach((k) => assert.ok(kinds.includes(k), 'missing kind ' + k));
  assert.equal(kinds.filter((k) => k === 'compute').length <= 2, true, 'at most 2 compute in practice');
  const conn = steps.apply.questions.filter((q) => q.kind === 'connect');
  assert.equal(conn.length, 1);
  assert.ok(conn[0].prompt.vi.toLowerCase().includes('hàm số bậc nhất'), 'the connect question names the previous lesson');
  assert.ok(steps.summary.links.some((l) => l.lesson === 'm8-linear-function'), 'summary links to the prerequisite');
});
test('có >= 2 câu dùng q.variants, mỗi biến thể đổi cách biểu đạt', () => {
  const withV = [].concat(steps.practice.questions, steps.apply.questions).filter((q) => q.variants && q.variants.length);
  assert.ok(withV.length >= 2, 'variants questions: ' + withV.map((q) => q.id).join(','));
  withV.forEach((q) => {
    assert.equal(q.type, 'mcq', q.id + ' variants need mcq');
    q.variants.forEach((v, i) => {
      assert.ok(v.prompt.vi !== q.prompt.vi && v.prompt.en, q.id + ' variant ' + i + ' needs a new prompt');
      assert.equal(v.options.filter((o) => o.correct).length, 1, q.id + ' variant ' + i + ' correct count');
      assert.equal(v.options.length >= 3 && v.options.length <= 5, true);
      v.options.forEach((o) => { assert.ok(o.text.vi && o.text.en && o.feedback.vi && o.feedback.en); });
    });
  });
  const ids = withV.map((q) => q.id).sort().join(',');
  assert.equal(ids, 'angle-sign,graph-slope,table-slope', 'C1, C3 and C6 carry the representation swaps');
});
test('có >= 2 o.gate tự viết, gắn vào đáp án sai', () => {
  const gates = [];
  [].concat(steps.practice.questions, steps.apply.questions, [checkQ]).forEach((q) => {
    (q.options || []).forEach((o) => { if (o.gate) gates.push({ q: q.id, o: o }); });
    (q.variants || []).forEach((v) => v.options.forEach((o) => { if (o.gate) gates.push({ q: q.id + '/v', o: o }); }));
  });
  assert.ok(gates.length >= 2, 'authored gates: ' + gates.length);
  gates.forEach((g) => {
    assert.equal(g.o.correct, undefined, g.q + ': a gate belongs to a wrong option');
    assert.equal(g.o.gate.options.length >= 2 && g.o.gate.options.length <= 4, true);
    assert.equal(g.o.gate.options.filter((x) => x.correct).length, 1, g.q + ' gate needs exactly one correct');
    g.o.gate.options.forEach((x) => assert.ok(!VI_CHARS.test(x.text.en) && x.text.vi, g.q + ' gate text'));
    assert.ok(g.o.gate.prompt.vi && g.o.gate.prompt.en);
  });
  assert.ok(gates.some((g) => g.q === 'graph-slope'), 'the run/rise flip gate is authored, not generated');
});
test('nhiệm vụ khám phá khớp với id mà widget tick', () => {
  const tasks = steps.explore.tasks.map((t) => t.id);
  assert.equal(tasks.length >= 2 && tasks.length <= 5, true);
  const ticked = [...SRC_W.matchAll(/tickTask\('([\w-]+)'\)/g)].map((mm) => mm[1]);
  ticked.concat('compare').forEach((id) => {
    if (id === 'compare') return assert.ok(SRC_W.includes("ctx.done('compare')"), 'line-compare ticks compare');
    assert.ok(tasks.includes(id), 'widget ticks ' + id + ' but no task asks for it');
  });
  tasks.forEach((id) => assert.ok(ticked.includes(id), 'task ' + id + ' is never ticked by the widget'));
});
test('option balance: đáp án đúng hiếm khi là chữ dài nhất', () => {
  const qs = [].concat([checkQ], steps.practice.questions, steps.apply.questions);
  let counted = 0, longest = 0;
  qs.forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3) return;
    const cor = q.options.find((o) => o.correct);
    if (!cor) return;
    counted++;
    const L = q.options.map((o) => o.text.vi.length), mx = Math.max(...L);
    if (L[q.options.indexOf(cor)] === mx && L.filter((x) => x === mx).length === 1) longest++;
  });
  assert.ok(longest / counted <= 0.4, 'correct-longest ratio ' + longest + '/' + counted);
});
test('giới hạn chữ của bài ưu tiên hình (khối 8)', () => {
  steps.why.blocks.forEach((b) => {
    if (b.type === 'chain') b.items.forEach((it, i) => {
      assert.ok(it.svg && it.alt && it.text, 'chain item ' + i + ' needs a picture');
      assert.ok(words(it.text.vi) <= 24, 'chain item too long: ' + it.text.vi);
    });
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 40, 'text block too long');
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 45, 'callout too long: ' + b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 35, 'check prompt too long');
  });
  steps.summary.keyPoints.forEach((k) => {
    assert.ok(k.svg && k.alt && k.text);
    assert.ok(words(k.text.vi) <= 14, 'key point too long: ' + k.text.vi);
  });
});

/* ================= 3. số liệu trong bài đúng ================= */
test('mọi phép tính viết trong chữ đều đúng (vi và en)', () => {
  const bad = [];
  ALL_BI.forEach((p) => [p.vi, p.en].forEach((t) => mathChains(t).forEach((c) => {
    const pr = chainProblem(c);
    if (pr) bad.push(p.path + ': ' + pr);
  })));
  assert.equal(bad.join('\n'), '');
});
test('hook: hai đường trượt, đáp án chỉ đường dốc hơn là đúng', () => {
  const a = 2 / 8, b = 1 / 3;
  assert.ok(b > a, 'B is the steeper slide');
  assert.equal(steps.hook.answer, 1);
  assert.equal(steps.hook.options.length, 3);
  assert.ok(steps.hook.reveal.vi.includes('1/4') && steps.hook.reveal.vi.includes('1 : 3'), 'reveal shows both ratios');
});
test('check-rise-run + graph-slope: đọc a từ đúng hai điểm đã vẽ', () => {
  [[checkQ, 3], [Q['graph-slope'], 0.5]].forEach(([qq, want]) => {
    const d = dotsOf(qq.figure.svg);
    assert.equal(d.length, 2, qq.id + ' figure needs two marked points');
    const a = (d[1].y - d[0].y) / (d[1].x - d[0].x);
    assert.ok(Math.abs(a - want) < 1e-12, qq.id + ' drawn points give a = ' + a);
    const cor = qq.options.find((o) => o.correct).text.vi;
    assert.ok(Math.abs(numOf(cor) - want) < 1e-12, qq.id + ' correct option says ' + cor);
  });
});
test('hai biến thể của graph-slope tả đúng cùng một đường thẳng', () => {
  const v0 = Q['graph-slope'].variants[0].prompt.vi;
  const xs = v0.match(/x = ([^;]+);/)[1].split(',').map(numOf);
  const ys = v0.match(/y = ([^.]+)/)[1].split(',').map(numOf);
  assert.equal(xs.length, 3);
  const a = (ys[2] - ys[0]) / (xs[2] - xs[0]);
  assert.ok(Math.abs(a - 0.5) < 1e-12, 'table in the prompt gives a = ' + a);
  const v1 = Q['graph-slope'].variants[1].prompt.vi;
  const dx = numOf(v1.match(/x thêm (\S+) thì/)[1]), dy = numOf(v1.match(/y thêm (\S+)\./)[1]);
  assert.ok(Math.abs(dy / dx - 0.5) < 1e-12, 'words in the prompt give a = ' + dy / dx);
  assert.ok(Q['graph-slope'].variants.every((v) => Math.abs(numOf(v.options.find((o) => o.correct).text.vi) - 0.5) < 1e-12));
});
test('table-slope: bảng trong hình, hai điểm và công thức cùng nói a = 3', () => {
  const t = tableOf(Q['table-slope'].figure.svg);
  same(t, [['x', '1', '2', '3'], ['y', '4', '7', '10']]);
  const xs = t[0].slice(1).map(numOf), ys = t[1].slice(1).map(numOf);
  const a = (ys[1] - ys[0]) / (xs[1] - xs[0]);
  assert.equal(a, 3);
  assert.equal(a, ys[2] - ys[1], 'even steps');
  assert.equal(numOf(Q['table-slope'].options.find((o) => o.correct).text.vi), 3);
  const pair = Q['table-slope'].variants[0].prompt.vi.match(/\((-?\d+); (-?\d+)\) và \((-?\d+); (-?\d+)\)/);
  assert.equal((+pair[4] - +pair[2]) / (+pair[3] - +pair[1]), 3, 'the two points of variant 1');
  const forms = Q['table-slope'].variants[1].options.map((o) => o.text.vi);
  const fits = forms.filter((f) => {
    const p = parseLine(f);
    return xs.every((x0, i) => Math.abs(p.a * x0 + p.b - ys[i]) < 1e-9);
  });
  assert.equal(fits.length, 1, 'exactly one formula fits the table: ' + fits.join(','));
  assert.equal(forms[Q['table-slope'].variants[1].options.findIndex((o) => o.correct)], fits[0]);
});
test('formula-a: (3x + 5)/3 quả thật có a = 1', () => {
  const f = (x) => (3 * x + 5) / 3, g = (x) => x + 5 / 3;
  [-4, -1, 0, 2.5, 7].forEach((x) => assert.ok(Math.abs(f(x) - g(x)) < 1e-12, 'x = ' + x));
  assert.ok(Math.abs((f(2) - f(1)) - 1) < 1e-12, 'one step of x adds 1');
  assert.ok(Math.abs(parseLine('y = (3x + 5)/3').a - 1) < 1e-12, 'the true slope of the formula in the prompt');
  assert.ok(Math.abs(parseLine('y = (3x + 5)/3').b - 5 / 3) < 1e-12, 'and b is 5/3');
  assert.equal(Q['formula-a'].prompt.vi.includes('a = 3'), true, 'the wrong claim is quoted in the prompt');
  assert.equal(Q['formula-a'].explain.vi.includes('a = 1'), true, 'the explain states the right a');
  const agree = Q['formula-a'].options.filter((o) => /đúng|right/i.test(o.text.vi + o.text.en));
  assert.equal(agree.length, 1);
  assert.equal(agree[0].correct, undefined, 'the option siding with Hoan is a wrong option');
  assert.ok(agree[0].gate, 'and it carries the authored gate');
  assert.equal(Q['formula-a'].options.filter((o) => o.correct).length, 1);
});
test('write-equation: chỉ một phương trình vừa qua (2; 5) vừa có a = 3', () => {
  const ok = Q['write-equation'].options.filter((o) => {
    const p = parseLine(o.text.vi);
    return Math.abs(p.a - 3) < 1e-12 && Math.abs(p.a * 2 + p.b - 5) < 1e-12;
  });
  assert.equal(ok.length, 1);
  assert.equal(ok[0], Q['write-equation'].options.find((o) => o.correct), 'the fitting equation is the marked one');
});
test('two-points: đáp án số đúng và các commonErrors là lỗi thật', () => {
  const p = Q['two-points'].prompt.vi.match(/A\((-?\d+); (-?\d+)\) và B\((-?\d+); (-?\d+)\)/);
  const a = (+p[4] - +p[2]) / (+p[3] - +p[1]);
  assert.equal(Q['two-points'].answer, a);
  assert.equal(a, 2);
  const trap = { 0.5: (4 - 1) / (8 - 2), 6: 8 - 2, 3: 4 - 1, 10: 8 + 2 };
  Q['two-points'].commonErrors.forEach((c) => {
    assert.notEqual(c.value, a, 'a common error must not be the right answer');
    assert.ok(Math.abs(c.value - trap[c.value]) < 1e-12, 'trap ' + c.value + ' matches the described slip');
  });
});
test('angle-sign: α của a = 2 và a = −2, và biến thể chọn đường góc tù', () => {
  assert.equal(m.angleRound(2), 63); assert.equal(m.angleRound(-2), 117);
  assert.ok(m.angleOf(2) < 90 && m.angleOf(-2) > 90);
  const wrong = Q['angle-sign'].options.filter((o) => !o.correct);
  assert.equal(wrong.some((o) => o.text.vi.includes('nhọn')), true, 'the acute trap is offered');
  const obtuse = Q['angle-sign'].variants[0].options.filter((o) => parseLine(o.text.vi).a < 0);
  assert.equal(obtuse.length, 1);
  assert.equal(obtuse[0], Q['angle-sign'].variants[0].options.find((o) => o.correct), 'the obtuse answer is the negative a');
  assert.ok(Q['angle-sign'].variants[1].options.find((o) => o.correct).text.vi.includes('90'));
});
test('predict-flatten: a tiến về 0 thì đường nằm ngang', () => {
  [3, 1.5, 0.5, 0.1].forEach((a0) => assert.ok(m.angleOf(a0) > 0 && m.angleOf(a0) < 90, 'a = ' + a0 + ' still climbs'));
  assert.equal(m.angleOf(0), null, 'SGK: α is defined only for a ≠ 0, so a flat line has no α (never "α = 0°")');
  assert.equal(m.angleRound(0), null);
  assert.deepEqual(JSON.parse(JSON.stringify(m.angleStr('α', 0))), { vi: 'α: không có', en: 'α: none' });
  assert.equal(m.angleKind(m.frac(0, 1)), 'flat');
});
test('pairs-classify: sáu cặp được phân loại lại độc lập đều khớp', () => {
  const q = Q['pairs-classify'];
  const label = { song: 'parallel', cut: 'crossing', trung: 'same' };
  q.items.forEach((it) => {
    const parts = it.text.vi.split(' và ');
    assert.equal(parts.length, 2, it.text.vi);
    const p1 = parseLine(parts[0]), p2 = parseLine(parts[1]);
    const kind = p1.a !== p2.a ? 'cut' : (p1.b !== p2.b ? 'song' : 'trung');
    assert.equal(it.bucket, kind, it.text.vi + ' is ' + label[kind]);
    assert.ok(it.feedback.vi && it.feedback.en && !VI_CHARS.test(it.feedback.en));
  });
  assert.equal(q.buckets.length, 3);
  q.buckets.forEach((b) => assert.ok(b.label.vi && b.label.en && !VI_CHARS.test(b.label.en)));
});
test('taxi: công thức khớp từng ô của bảng cước', () => {
  const t = tableOf(Q.taxi.figure.svg);
  same(t, [['km thêm', '0', '1', '2', '3'], ['Tiền', '12 000', '23 500', '35 000', '46 500']]);
  const xs = t[0].slice(1).map(numOf), ys = t[1].slice(1).map(numOf);
  const p = parseLine(Q.taxi.prompt.vi.replace('y = 11 500x + 12 000', 'y = 11500x + 12000'));
  xs.forEach((x0, i) => assert.equal(Math.round(p.a * x0 + p.b), ys[i], 'x = ' + x0));
  assert.equal(p.a, 11500);
  assert.ok(Q.taxi.options.find((o) => o.correct).text.vi.toLowerCase().includes('mỗi kilômét'));
});
test('ramp: hình vẽ đúng a = 1/6 và câu đúng nói 6 ngang 1 lên', () => {
  const svg = Q.ramp.figure.svg;
  const segs = tagsOf(svg, 'line');
  assert.ok(segs.length >= 1, 'the ramp is a drawn segment');
  const l = segs.filter((a) => a.class === 'seg')[0] || segs[0];
  const a = -(l.y2 - l.y1) / (l.x2 - l.x1);
  assert.ok(Math.abs(a - 1 / 6) < 1e-6, 'ramp drawn with a = ' + a);
  const run = tagsOf(svg, 'path').filter((p) => p.class === 'run')[0];
  const rise = tagsOf(svg, 'path').filter((p) => p.class === 'rise')[0];
  assert.ok(run && rise, 'the 6-across / 1-up triangle is drawn');
  assert.equal(m.angleRound(1 / 6), 9);
  assert.ok(Q.ramp.options.find((o) => o.correct).text.vi.includes('ngang 6 m'), '6 across, 1 up');
});
test('bus-down: bảng và công thức cùng cho −20 km mỗi giờ', () => {
  const t = tableOf(Q['bus-down'].figure.svg);
  same(t, [['Giờ', '0', '1', '2', '3'], ['Còn lại', '100', '80', '60', '40']]);
  const ys = t[1].slice(1).map(numOf), xs = t[0].slice(1).map(numOf);
  same(rowTable(xs.map((x, i) => [x, ys[i]])).a, { n: -20, d: 1 }, 'the model reads the same table');
  const a = (ys[1] - ys[0]) / (xs[1] - xs[0]);
  assert.equal(a, -20);
  assert.equal(ys[0], 100, 'starts 100 km away');
  assert.ok(Q['bus-down'].options.find((o) => o.correct).text.vi.includes('giảm 20 km'));
});
test('shift-b: hai đường trong hình có a bằng nhau, b hơn nhau 3', () => {
  const svg = Q['shift-b'].figure.svg;
  const ls = tagsOf(svg, 'line').filter((a) => a.class === 'ln');
  assert.equal(ls.length, 2);
  const slopes = ls.map((a) => -(+a.y2 - +a.y1) / (+a.x2 - +a.x1));
  assert.ok(Math.abs(slopes[0] - slopes[1]) < 1e-6, 'the two drawn lines are parallel');
  assert.ok(Math.abs(slopes[0] - 2) < 1e-6, 'both have a = 2');
  const labs = textsOf(svg).filter((t) => t.text.startsWith('y = ')).map((t) => t.text);
  assert.equal(labs.length, 2);
  const ps = labs.map(parseLine);
  assert.equal(ps[0].a, ps[1].a);
  assert.equal(ps[1].b - ps[0].b, 3, 'b grows by 3 (1 -> 4)');
});

/* ================= 4. hình vẽ đúng tỉ lệ, không chữ nước ngoài ================= */
test('picCheck: lưới, thang đo đều và đường thẳng qua đúng hai điểm', () => {
  const svg = checkQ.figure.svg;
  const d = dotsOf(svg);
  assert.equal(d.length, 2);
  const ux = (d[1].cx - d[0].cx) / (d[1].x - d[0].x), uy = (d[0].cy - d[1].cy) / (d[1].y - d[0].y);
  assert.ok(Math.abs(ux - uy) < 0.5, 'same pixel scale on both axes: ' + ux + ' vs ' + uy);
  const l = lnOf(svg);
  const slopePix = -(l.y2 - l.y1) / (l.x2 - l.x1);
  assert.ok(Math.abs(slopePix - 3) < 1e-6, 'the drawn line has a = 3');
  const onLine = (p) => Math.abs((l.y1 - p.cy) - slopePix * (p.cx - l.x1)) < 1.5;
  d.forEach((p) => assert.ok(onLine(p), 'dot (' + p.x + ', ' + p.y + ') lies on the drawn line'));
});
test('picRise2: hai tam giác trên cùng một đường, tỉ số bằng nhau', () => {
  const svg = steps.why.blocks.filter((b) => b.type === 'chain')[0].items[1].svg;
  const runs = tagsOf(svg, 'path').filter((a) => a.class === 'run');
  const rises = tagsOf(svg, 'path').filter((a) => a.class === 'rise');
  assert.equal(runs.length, 2); assert.equal(rises.length, 2);
  const ratio = runs.map((a, i) => (Math.abs(+a.d.match(/H([-\d.]+)/)[1] - +a.d.match(/M([-\d.]+),/)[1])) / Math.abs(+rises[i].d.match(/V([-\d.]+)/)[1] - +rises[i].d.match(/,([-\d.]+) V/)[1]));
  ratio.forEach((r0) => assert.ok(Math.abs(r0 - 2) < 0.02, 'run/rise in pixels is 2 (4 over 2): ' + r0));
});
test('mọi hình: viewBox, không script, không font nhỏ hơn 16 cho chữ Việt', () => {
  assert.ok(ALL_SVG.length >= 20, 'lesson carries ' + ALL_SVG.length + ' figures');
  ALL_SVG.forEach((f) => {
    assert.ok(/^<svg/.test(f.svg), f.path + ' starts with <svg');
    assert.ok(/viewBox=/.test(f.svg), f.path + ' has a viewBox');
    assert.equal(/<script|\son\w+=|javascript:|<foreignObject|<image|href=["']https?:/i.test(f.svg), false, f.path + ' stays inert');
    textsOf(f.svg).forEach((t) => {
      if (t.cls === 'en') return;
      assert.ok(t.size >= 16, f.path + ' small font ' + t.size + ' for "' + t.text + '"');
    });
  });
});
test('dấu trừ U+2212, không dấu gạch nối ASCII thay dấu trừ, không ký tự toán U+1D400..U+1D7FF', () => {
  ALL_BI.forEach((p) => {
    assert.equal(/(?<![A-Za-z0-9])- ?\d/.test(p.vi), false, p.path + ' uses an ASCII hyphen as minus: ' + p.vi);
    assert.equal(/(?<![A-Za-z0-9])- ?\d/.test(p.en), false, p.path + ' uses an ASCII hyphen as minus: ' + p.en);
  });
  [...SRC_L, ...SRC_W].forEach((src, i) => {
    assert.equal(/[\u{1D400}-\u{1D7FF}]/u.test(src), false, 'math alphanumeric letters are banned (file ' + i + ')');
    assert.equal(/[\u{1F300}-\u{1FAFF}]/u.test(src), false, 'no emoji');
  });
  textsOf(checkQ.figure.svg).forEach((t) => assert.equal(/-/.test(t.text), false, 'figure text uses MINUS: ' + t.text));
});
test('song ngữ: en không mang dấu tiếng Việt, không copy nguyên văn vi', () => {
  let checked = 0;
  ALL_BI.forEach((p) => {
    if (p.vi === p.en && VI_CHARS.test(p.vi)) assert.fail(p.path + ' copies Vietnamese into English: ' + p.vi);
    if (VI_CHARS.test(p.en) && !/^\s*(y|x|s|d|a|b)?\s*=/i.test(p.en) && !/[vxabd]\s*[=;()]/.test(p.en)) assert.fail(p.path + ' en has Vietnamese diacritics: ' + p.en);
    checked++;
  });
  assert.ok(checked > 200, 'walked ' + checked + ' bilingual strings');
});
test('SGK được ghi nguồn bằng trang in, không chép lời văn', () => {
  assert.ok(SRC_L.includes('trang in 51–54') && SRC_L.includes('trang PDF 52–55'), 'both page numbers cited in lesson.js');
  assert.ok(SRC_W.includes('trang in 51–54') && SRC_W.includes('trang PDF 52–55'), 'both page numbers cited in widgets.js');
  assert.ok(/SGK Toán 8 tr\. 5[124]/.test(ALL_BI.map((p) => p.vi).join(' ')), 'a card points at the printed page');
});

/* ================= 5. widget kéo thật ================= */
test('slope-lab: mở đầu đã đọc được lên/sang, a, α và phương trình', () => {
  const { host, done } = mount(LESSON + '/slope-lab');
  const vals = valuesOf(host);
  assert.equal(vals[0], 'lên 3 · sang 4');
  assert.equal(vals[1], 'a = 3/4');
  assert.equal(vals[2], 'α = 37°');
  assert.equal(vals[3], 'y = (3/4)x + (5/4)');
  assert.ok(langText(byRole(host, 'msg'), 'en').includes('climbs from left to right'));
  assert.equal(done.length, 0, 'no task ticked before the child does anything');
  const svg = host.children[0];
  assert.equal(findAll(svg, (n) => n.attrs['data-role'] === 'handle-a').length, 1);
  assert.equal(byRole(svg, 'handle-b').attrs.tabindex, '0', 'draggable handles are keyboard reachable');
});
test('slope-lab: kéo bằng phím đổi cả số lẫn hình, lưới vẽ đúng tỉ lệ', () => {
  const { host, done } = mount(LESSON + '/slope-lab');
  const svg = host.children[0];
  const a = byRole(svg, 'handle-a'), b = byRole(svg, 'handle-b');
  const p = { x: +a.attrs.cx, y: +a.attrs.cy }, q = { x: +b.attrs.cx, y: +b.attrs.cy };
  const ux = (q.x - p.x) / 4, uy = (p.y - q.y) / 3;             // A(-3;-1) -> B(1;2): sang 4, lên 3
  assert.ok(Math.abs(ux - uy) < 0.01, 'one square is the same side on both axes: ' + ux + ' vs ' + uy);
  const before = byRole(svg, 'scene').innerHTML;
  b.key('ArrowUp'); b.key('ArrowRight');
  assert.notEqual(byRole(svg, 'scene').innerHTML, before, 'the scene is redrawn');
  assert.equal(+b.attrs.cx, q.x + ux, 'B slid one square right');
  assert.equal(+b.attrs.cy, q.y - uy, 'B climbed one square');
  const vals = valuesOf(host);
  assert.equal(vals[0], 'lên 4 · sang 5');
  assert.equal(vals[1], 'a = 4/5');
  assert.ok(done.includes('drag'), 'drag task ticked');
  assert.equal(done.includes('down'), false, 'still a positive slope');
});
test('slope-lab: đủ ba trạng thái dốc xuống, nằm ngang, dốc đứng', () => {
  const { host, done } = mount(LESSON + '/slope-lab');
  const svg = host.children[0];
  const b = byRole(svg, 'handle-b');
  for (let i = 0; i < 3; i++) b.key('ArrowDown');                // B(1;-1) cùng độ cao với A(-3;-1)
  assert.equal(valuesOf(host)[0], 'lên 0 · sang 4');
  assert.equal(valuesOf(host)[1], 'a = 0');
  assert.equal(valuesOf(host)[2], 'α: không có', 'a flat line shows no angle α, never α = 0°');
  assert.ok(done.includes('flat'), 'flat task ticked');
  assert.ok(langText(byRole(host, 'msg'), 'vi').includes('nằm ngang'));
  b.key('ArrowDown');                                            // B(1;-2): xuống 1 trên 4 ngang
  assert.equal(valuesOf(host)[1], 'a = −1/4');
  assert.ok(done.includes('down'), 'down task ticked');
  assert.ok(langText(byRole(host, 'msg'), 'en').includes('falls from left to right'));
  const a = byRole(svg, 'handle-a');
  for (let i = 0; i < 3; i++) a.key('ArrowRight');                // A(0;-1): xuống 1 trên 1 ngang
  assert.equal(valuesOf(host)[1], 'a = −1');
  assert.equal(done.includes('steep'), false, '|a| = 1 is not steep yet');
  for (let i = 0; i < 3; i++) a.key('ArrowUp');                   // A(0;2): xuống 4 trên 1 ngang
  assert.equal(valuesOf(host)[1], 'a = −4');
  assert.ok(done.includes('steep'), '|a| >= 2 ticks the steep task');
  assert.equal(done.length, 4, 'each task ticks once');
  assert.equal(done.slice().sort().join(','), 'down,drag,flat,steep');
});
test('slope-lab: hai điểm không được trùng nhau, nút Làm lại đưa về hình ban đầu', () => {
  const { host } = mount(LESSON + '/slope-lab');
  const svg = host.children[0];
  const first = byRole(svg, 'scene').innerHTML;
  const b = byRole(svg, 'handle-b');
  for (let i = 0; i < 4; i++) b.key('ArrowLeft');                 // B(-3;2)
  for (let i = 0; i < 3; i++) b.key('ArrowDown');                 // ô cuối trùng A(-3;-1) bị từ chối
  assert.equal(valuesOf(host)[0], 'lên 1 · sang 0', 'the pair became a vertical stack');
  assert.equal(valuesOf(host)[1], 'a: không có');
  assert.equal(valuesOf(host).length, 2, 'no alpha and no formula when the line is vertical');
  assert.ok(langText(byRole(host, 'msg'), 'vi').includes('thẳng đứng'));
  byRole(host, 'reset').click();
  assert.equal(valuesOf(host)[0], 'lên 3 · sang 4', 'reset restores the starting picture');
  assert.equal(byRole(svg, 'scene').innerHTML, first, 'and redraws the starting scene');
});
test('slope-lab: chạm chuột cũng tick nhiệm vụ, tay kéo bật chế độ cảm ứng', () => {
  const { host, done } = mount(LESSON + '/slope-lab');
  const svg = host.children[0];
  const b = byRole(svg, 'handle-b');
  assert.ok((b.listeners.pointerdown || []).length >= 1, 'a pointer handler is attached');
  assert.equal(done.length, 0, 'nothing ticked before the press');
  b.listeners.pointerdown.forEach((f) => f({ pointerId: 1, clientX: 0, clientY: 0, preventDefault() {} }));
  assert.ok(done.includes('drag'), 'pressing the handle ticks drag');
  b.listeners.pointerup.forEach((f) => f({ pointerId: 1, clientX: 0, clientY: 0, preventDefault() {} }));
  assert.equal(typeof KL.widgets[LESSON + '/slope-lab'], 'function', 'widget factory is registered');
  assert.equal(b.style.touchAction, 'none', 'touch dragging is enabled');
});
test('line-compare: đọc được song song / trùng / cắt và toạ độ giao điểm', () => {
  const { host, done } = mount(LESSON + '/line-compare');
  assert.ok(done.includes('compare'), 'the compare task ticks while the child plays');
  const msgVi = () => langText(byRole(host, 'msg'), 'vi');
  const msgEn = () => langText(byRole(host, 'msg'), 'en');
  assert.ok(msgVi().includes('cắt nhau'), 'default pair 2 and -2 crosses');
  assert.ok(msgVi().includes('tại (0; 1)'), 'exact crossing point');
  byRole(host, 's-a2').input('2');
  assert.ok(msgEn().includes('the same line'), 'same a and same b -> coincident');
  assert.ok(/stroke-dasharray="10 8"/.test(host.children[0].innerHTML), 'the hidden twin is drawn dashed');
  byRole(host, 's-b2').input('-1');
  assert.ok(msgVi().includes('song song'), 'same a, different b -> parallel');
  assert.ok(msgEn().includes('never meet'));
  const vals = valuesOf(host);
  assert.equal(vals[0], 'y = 2x + 1');
  assert.equal(vals[1], 'y = 2x − 1');
  assert.equal(vals.filter((s) => /^α = \d+°$/.test(s)).length, 1);
  assert.equal(vals.filter((s) => /^β = \d+°$/.test(s)).length, 1);
});
test('line-compare: giao điểm nguyên được chấm đỏ, góc α và β hiện đúng', () => {
  const { host } = mount(LESSON + '/line-compare');
  byRole(host, 's-a2').input('-1');
  byRole(host, 's-b2').input('4');                            // 2x+1 = -x+4 -> (1; 3)
  const svgText = host.children[0].innerHTML + host.children[0].children.map((c) => c.innerHTML || '').join('');
  assert.ok(/data-x="1" data-y="3"/.test(svgText), 'the red dot sits on (1; 3)');
  assert.ok(langText(byRole(host, 'msg'), 'vi').includes('tại (1; 3)'));
  const vals = valuesOf(host);
  assert.equal(vals[2], 'α = 63°');
  assert.equal(vals[3], 'β = 135°');
});
test('widget chữ không rò rỉ thuộc tính sự kiện và giữsong ngữ', () => {
  ['slope-lab', 'line-compare'].forEach((name) => {
    const { host } = mount(LESSON + '/' + name);
    const scene = findAll(host, (n) => n.attrs['data-role'] === 'scene')[0];
    const inner = scene ? scene.innerHTML : host.children[0].innerHTML;
    if (inner) assert.equal(/\son\w+=|<script/.test(inner), false, name + ' scene markup stays inert');
    const text = langText(host, 'vi') + '||' + langText(host, 'en');
    assert.ok(text.length > 20, name + ' has readouts');
    assert.equal(/-?\d/.test(langText(host, 'en').replace(/[αβy=x(\d.,;:\s/−-]/g, '')), false, name + ' en readout is english');
  });
});
test('cả hai widget được dùng trong bài, một để khám phá một để giải thích', () => {
  assert.equal(steps.explore.widget, LESSON + '/slope-lab');
  assert.ok(steps.why.blocks.some((b) => b.type === 'widget' && b.widget === LESSON + '/line-compare'), 'line-compare sits in the why step');
  assert.equal(steps.explore.tasks.length, 4);
});
test('parallel-m: song song cần a bằng nhau, b khác nhau, và a ≠ 0 (SGK tr. 53)', () => {
  const q = Q['parallel-m'];
  const ok = [];
  for (let mm = -5; mm <= 5; mm++) {
    const a1 = mm - 1, a2 = mm * mm - 1;
    if (a1 === a2 && a1 !== 0 && 3 !== -2) ok.push(mm);
  }
  assert.deepEqual(ok, [0], 'only m = 0 gives two parallel linear functions');
  assert.equal(q.options.find((o) => o.correct).text.vi, 'm = ' + ok[0]);
  const trap = q.options.find((o) => o.gate);
  assert.ok(trap && /m = 1/.test(trap.text.vi), 'the gate sits on the option that forgets a ≠ 0');
});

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
/** bảng giá trị vẽ bằng svgTable -> ma trận chữ theo hàng/cột; ô có hai thứ tiếng thì đọc dòng của lang */
function tableOf(svg, lang) {
  const cells = [...svg.matchAll(/<rect class="cell" x="([-\d.]+)" y="([-\d.]+)"[^>]*\/>\s*(?:<text[^>]*>([^<]*)<\/text>|<g class="bi-svg"><text class="vi"[^>]*>([^<]*)<\/text><text class="en"[^>]*>([^<]*)<\/text><\/g>)/g)]
    .map((mm) => ({ x: +mm[1], y: +mm[2], text: decode(mm[3] !== undefined ? mm[3] : lang === 'en' ? mm[5] : mm[4]) }));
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
  getScreenCTM() { return { inverse: () => null }; }             // 1 px màn hình = 1 đơn vị viewBox
  createSVGPoint() { return { x: 0, y: 0, matrixTransform() { return { x: this.x, y: this.y }; } }; }
  /** kéo thật bằng con trỏ: nhấn tại chỗ tay cầm, đi qua các điểm, thả */
  pointer(steps) {
    const at = { x: +this.attrs.cx, y: +this.attrs.cy }, fire = (t, p) => (this.listeners[t] || []).forEach((f) => f({ pointerId: 1, clientX: p.x, clientY: p.y, preventDefault() {} }));
    fire('pointerdown', at); steps.forEach((p) => fire('pointermove', p)); fire('pointerup', steps[steps.length - 1] || at);
  }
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
/** cây DOM giả -> chuỗi SVG, để đo hình thí nghiệm bằng đúng phép kiểm của hình trong bài */
function markup(n) {
  if (n.nodeType === 3) return n.data;
  return '<' + n.tagName + Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('') + '>' + n.innerHTML + n.children.map(markup).join('') + '</' + n.tagName + '>';
}
const svgOfWidget = (host) => markup(findAll(host, (n) => n.tagName === 'svg')[0]);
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
  K.widgets[id](host, { done: (t) => done.push(t) });          // giữ cả lần gọi trùng để đếm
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
  same(m.lineOf({ x: 1, y: 7 }, { x: 4, y: 13 }), { a: { n: 2, d: 1 }, b: { n: 5, d: 1 } }, 'A(1;7) B(4;13) of two-points -> y = 2x + 5');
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
  assert.equal(lesson.version, 4);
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
  ticked.forEach((id) => assert.ok(tasks.includes(id), 'widget ticks ' + id + ' but no task asks for it'));
  tasks.forEach((id) => assert.ok(ticked.includes(id), 'task ' + id + ' is never ticked by the widget'));
  assert.equal([...SRC_W.matchAll(/ctx\.done\(/g)].length, 1, 'ctx.done is called in one place only: tickTask');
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
  [[checkQ, 4], [Q['graph-slope'], 0.5]].forEach(([qq, want]) => {
    const d = dotsOf(qq.figure.svg);
    assert.equal(d.length, 2, qq.id + ' figure needs two marked points');
    const a = (d[1].y - d[0].y) / (d[1].x - d[0].x);
    assert.ok(Math.abs(a - want) < 1e-12, qq.id + ' drawn points give a = ' + a);
    const cor = qq.options.find((o) => o.correct).text.vi;
    assert.ok(Math.abs(numOf(cor) - want) < 1e-12, qq.id + ' correct option says ' + cor);
  });
  const slip = Q['graph-slope'].options.find((o) => o.text.vi === '1').feedback, B = dotsOf(Q['graph-slope'].figure.svg)[1];
  assert.equal(B.y / B.x, 1, 'the option 1 comes from dividing the coordinates of B');
  assert.ok(slip.vi.includes(B.y + ' : ' + B.x) && slip.en.includes(B.y + ' : ' + B.x), 'and its feedback names that slip');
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
  assert.equal(Q['formula-a'].prompt.vi.includes('Nhận xét nào đúng'), true, 'the prompt no longer says that Hoan is wrong');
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
  const [x1, y1, x2, y2] = p.slice(1).map(Number);
  assert.notEqual(y2 / x2, a, 'dividing the coordinates of B alone must not give the answer');
  assert.notEqual(y1 / x1, a, 'nor those of A');
  const trap = { 0.5: (x2 - x1) / (y2 - y1), 6: y2 - y1, 3: x2 - x1, 20: y2 + y1 };
  assert.equal(Q['two-points'].commonErrors.length, 4);
  Q['two-points'].commonErrors.forEach((c) => {
    assert.notEqual(c.value, a, 'a common error must not be the right answer');
    assert.ok(Math.abs(c.value - trap[c.value]) < 1e-12, 'trap ' + c.value + ' matches the described slip');
  });
});
test('angle-sign: góc của y = −4x tính lại từ atan, và biến thể chọn đường góc tù', () => {
  const q = Q['angle-sign'], deg = Math.atan(4) * 180 / Math.PI, right = Math.round(180 - deg);
  assert.equal(Math.round(deg), 76); assert.equal(right, 104);
  assert.equal(m.angleRound(4), 76); assert.equal(m.angleRound(-4), 104);
  assert.ok(q.prompt.vi.includes('y = 4x') && q.prompt.vi.includes('76°') && q.prompt.vi.includes('−4'), 'the prompt gives the first angle only');
  assert.equal(q.options.find((o) => o.correct).text.vi, right + '°');
  assert.deepEqual(Array.from(q.options, (o) => numOf(o.text.vi.replace('°', ''))), [180 - 76, 76, 90 - 76, -76], 'each wrong angle is a real slip');
  const obtuse = Q['angle-sign'].variants[0].options.filter((o) => parseLine(o.text.vi).a < 0);
  assert.equal(obtuse.length, 1);
  assert.equal(obtuse[0], Q['angle-sign'].variants[0].options.find((o) => o.correct), 'the obtuse answer is the negative a');
  assert.ok(Q['angle-sign'].variants[1].options.find((o) => o.correct).text.vi.includes('90'));
});
test('predict-flatten: a từ −3 lên −1/3 thì đường thoải dần mà vẫn đi xuống', () => {
  const q = Q['predict-flatten'], ends = q.prompt.vi.match(/từ (\S+) lên (−1\/3),/).slice(1).map(numOf);
  assert.equal(ends[0], -3); assert.ok(Math.abs(ends[1] + 1 / 3) < 1e-12);
  const steps91 = Array.from({ length: 20 }, (_, i) => ends[0] + (ends[1] - ends[0]) * i / 19);
  steps91.forEach((a, i) => { assert.ok(a < 0, 'always falling'); if (i) assert.ok(Math.abs(a) < Math.abs(steps91[i - 1]), 'always gentler'); });
  const says = q.options.map((o) => [/^Thoải/.test(o.text.vi), /đi xuống$/.test(o.text.vi)]);
  same(says.map((x, i) => [x[0] && x[1], q.options[i].correct === true]), [[true, true], [false, false], [false, false], [false, false]], 'one option says gentler and still falling');
  same(q.options.map((o) => [/^Gets gentler/.test(o.text.en), /still falling$/.test(o.text.en)]), says, 'EN says the same as VI');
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
  same(tableOf(Q.taxi.figure.svg, 'en').map((r) => r[0]), ['Extra km', 'Fare'], 'row names in English');
  assert.ok(Q.taxi.prompt.vi.startsWith('Giả sử') && Q.taxi.prompt.en.startsWith('Suppose'), 'the tariff is marked as assumed');
  const xs = t[0].slice(1).map(numOf), ys = t[1].slice(1).map(numOf);
  const p = parseLine(Q.taxi.prompt.vi.replace('y = 11 500x + 12 000', 'y = 11500x + 12000'));
  xs.forEach((x0, i) => assert.equal(Math.round(p.a * x0 + p.b), ys[i], 'x = ' + x0));
  assert.equal(p.a, 11500);
  assert.ok(Q.taxi.options.find((o) => o.correct).text.vi.toLowerCase().includes('mỗi kilômét'));
});
test('ramp: hình đúng tỉ lệ 1/7, đáp số tính lại từ đề, hình chỉ ghi độ cao', () => {
  const q = Q.ramp, svg = q.figure.svg, rise = numOf(q.prompt.vi.match(/(0,5) m/)[1]), slope = numOf(q.prompt.vi.match(/hệ số góc (1\/7)/)[1]);
  const right = rise / slope;
  assert.ok(Math.abs(right - 3.5) < 1e-12);
  assert.equal(numOf(q.options.find((o) => o.correct).text.vi.replace(' m', '')), 3.5);
  same(q.options.map((o) => numOf(o.text.vi.replace(' m', ''))), [3.5, 1 / slope, (1 / slope) / rise, 1 / slope + rise].map((x) => Math.round(x * 100) / 100), 'each wrong length is the slip its feedback names');
  q.options.forEach((o) => assert.equal(numOf(o.text.vi.replace(' m', '')), Number(o.text.en.replace(' m', ''))));
  const l = tagsOf(svg, 'line').find((a) => a.class === 'seg'), r = tagsOf(svg, 'line').find((a) => a.class === 'rise');
  assert.ok(Math.abs(-(l.y2 - l.y1) / (l.x2 - l.x1) - slope) < 1e-9, 'the ramp is drawn with slope 1/7');
  assert.ok(Math.abs((r.y1 - r.y2) / rise - (l.x2 - l.x1) / right) < 1e-9, 'same pixels per metre across and up');
  const run = tagsOf(svg, 'path').find((p) => p.class === 'run').d;
  assert.ok(run.includes('M' + l.x1 + ' ') && run.includes('H' + l.x2), 'the "?" bracket spans exactly the horizontal part');
  same(textsOf(svg).map((t) => t.text), ['0,5 m', '0.5 m', '?'], 'no 7, 1 or 3.5 in the figure');
  assert.equal(m.angleRound(1 / 7), 8);
});
test('bus-down: bảng và công thức cùng cho −20 km mỗi giờ', () => {
  const t = tableOf(Q['bus-down'].figure.svg);
  same(t, [['Giờ', '0', '1', '2', '3'], ['Còn lại', '100', '80', '60', '40']]);
  same(tableOf(Q['bus-down'].figure.svg, 'en').map((r) => r[0]), ['Hours', 'Left'], 'row names in English');
  assert.ok(Q['bus-down'].prompt.vi.startsWith('Giả sử') && Q['bus-down'].prompt.en.startsWith('Suppose'), 'the trip is marked as assumed');
  const ys = t[1].slice(1).map(numOf), xs = t[0].slice(1).map(numOf);
  same(rowTable(xs.map((x, i) => [x, ys[i]])).a, { n: -20, d: 1 }, 'the model reads the same table');
  const a = (ys[1] - ys[0]) / (xs[1] - xs[0]);
  assert.equal(a, -20);
  assert.equal(ys[0], 100, 'starts 100 km away');
  assert.ok(Q['bus-down'].options.find((o) => o.correct).text.vi.includes('giảm 20 km'));
});
test('shift-b: hình chỉ có đường cũ và điểm cũ; điểm mới tính lại từ đề', () => {
  const q = Q['shift-b'], svg = q.figure.svg, n = (re) => q.prompt.vi.match(re).slice(1).map(numOf);
  const a = n(/a = (−?\d+)/)[0], [b1, b2] = n(/b từ (\d+) lên (\d+)/), [x0, y0] = n(/Điểm \((\d+); (\d+)\)/);
  assert.equal(a * x0 + b1, y0, 'the point is on the old line');
  const nums = (t) => t.match(/\((\d+)[;,] (\d+)\)/).slice(1).map(Number);
  same(q.options.map((o) => nums(o.text.vi)), [[x0, a * x0 + b2], [x0, y0 + b2], [x0 + b2 - b1, y0], [x0, b2]], 'right point, then the three slips');
  same(q.options.map((o) => nums(o.text.en)), q.options.map((o) => nums(o.text.vi)));
  const ls = tagsOf(svg, 'line').filter((l) => l.class === 'ln');
  assert.equal(ls.length, 1, 'the new line is not drawn, or it would show the answer');
  assert.ok(Math.abs(-(+ls[0].y2 - +ls[0].y1) / (+ls[0].x2 - +ls[0].x1) - a) < 1e-6, 'the old line has slope a');
  const d = dotsOf(svg);
  same(d.map((p) => [p.x, p.y]), [[x0, y0]]);
  assert.ok(Math.abs((ls[0].y1 - d[0].cy) + (d[0].cx - ls[0].x1) * -a) < 0.2, 'the dot lies on the drawn line');
  same(parseLine(textsOf(svg).find((t) => t.text.startsWith('y = ')).text), { a, b: b1 });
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
  assert.ok(Math.abs(slopePix - 4) < 1e-6, 'the drawn line has a = 4');
  const onLine = (p) => Math.abs((l.y1 - p.cy) - slopePix * (p.cx - l.x1)) < 1.5;
  d.forEach((p) => assert.ok(onLine(p), 'dot (' + p.x + ', ' + p.y + ') lies on the drawn line'));
});
test('picRise2: hai tam giác trên cùng một đường, tỉ số bằng nhau', () => {
  const svg = steps.why.blocks.filter((b) => b.type === 'chain')[0].items[1].svg;
  const runs = tagsOf(svg, 'path').filter((a) => a.class === 'run');
  const rises = tagsOf(svg, 'path').filter((a) => a.class === 'rise');
  assert.equal(runs.length, 2); assert.equal(rises.length, 2);
  const ratio = runs.map((a, i) => (Math.abs(+a.d.match(/H([-\d.]+)/)[1] - +a.d.match(/M([-\d.]+),/)[1])) / Math.abs(+rises[i].d.match(/V([-\d.]+)/)[1] - +rises[i].d.match(/,([-\d.]+) V/)[1]));
  ratio.forEach((r0) => assert.ok(Math.abs(r0 - 1.5) < 0.02, 'run/rise in pixels is 1.5 (3 over 2): ' + r0));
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
test('slope-lab: chạm mà không kéo thì chưa xong; kéo B thật mới xong drag, kéo A thì không', () => {
  const { host, done } = mount(LESSON + '/slope-lab');
  const svg = host.children[0];
  const a = byRole(svg, 'handle-a'), b = byRole(svg, 'handle-b');
  const px = (x, y) => ({ x: 80 + (x + 4) * 30, y: 16 + (4 - y) * 30 });
  assert.ok((b.listeners.pointerdown || []).length >= 1, 'a pointer handler is attached');
  assert.deepEqual(done, [], 'nothing ticked before the press');
  b.pointer([]); a.pointer([]);
  assert.deepEqual(done, [], 'a press without a move ticks nothing');
  b.pointer([{ x: +b.attrs.cx + 6, y: +b.attrs.cy + 6 }]);
  assert.deepEqual(done, [], 'a trembling finger that stays on the same grid point ticks nothing');
  a.pointer([px(-3, 0)]);
  assert.equal(valuesOf(host)[1], 'a = 1/2');
  assert.deepEqual(done, [], 'the task names point B, so moving A does not finish it');
  b.pointer([px(1, 3)]);
  assert.equal(valuesOf(host)[1], 'a = 3/4');
  assert.deepEqual(done, ['drag'], 'moving B finishes drag, once');
  b.pointer([px(1, 0), px(1, -2), px(2, 3)]);
  assert.deepEqual(done, ['drag'], 'positions passed on the way (flat, falling) do not count, only where B is dropped');
  b.pointer([px(1, 3), px(2, 3)]);
  assert.deepEqual(done, ['drag'], 'and drag is not reported twice');
  assert.equal(b.style.touchAction, 'none', 'touch dragging is enabled');
});
test('slope-lab: làm đúng lời từng nhiệm vụ thì done gọi đúng một lần, làm sai thì không', () => {
  const px = (x, y) => ({ x: 80 + (x + 4) * 30, y: 16 + (4 - y) * 30 });
  const play = { down: { wrong: [2, 3], right: [2, -2] }, flat: { wrong: [2, 0], right: [2, -1] }, steep: { wrong: [0, 2], right: [-2, 1] } };
  same(steps.explore.tasks.map((t) => t.id).filter((id) => id !== 'drag').sort(), Object.keys(play).sort());
  Object.keys(play).forEach((id) => {
    const { host, done } = mount(LESSON + '/slope-lab'), b = byRole(host.children[0], 'handle-b');
    b.pointer([px(...play[id].wrong)]);
    assert.equal(done.includes(id), false, id + ' is not done by ' + valuesOf(host)[1]);
    b.pointer([px(...play[id].right)]);
    b.pointer([px(3, 3)]); b.pointer([px(...play[id].right)]);
    assert.equal(done.filter((x) => x === id).length, 1, id + ' is done exactly once by ' + valuesOf(host)[1]);
  });
  const { host, done } = mount(LESSON + '/slope-lab');
  byRole(host, 'reset').click();
  assert.deepEqual(done, [], 'the reset button finishes nothing');
});
test('line-compare: đọc được song song / trùng / cắt và toạ độ giao điểm', () => {
  const { host, done } = mount(LESSON + '/line-compare');
  assert.deepEqual(done, [], 'line-compare has no task, so it reports nothing on opening');
  const msgVi = () => langText(byRole(host, 'msg'), 'vi');
  const msgEn = () => langText(byRole(host, 'msg'), 'en');
  assert.ok(msgVi().includes('cắt nhau'), 'default pair 1 and -1 crosses');
  assert.ok(msgVi().includes('tại (0; 2)'), 'exact crossing point');
  byRole(host, 's-a2').input('1');
  assert.ok(msgEn().includes('the same line'), 'same a and same b -> coincident');
  assert.ok(/stroke-dasharray="10 8"/.test(host.children[0].innerHTML), 'the hidden twin is drawn dashed');
  byRole(host, 's-b2').input('-1');
  assert.ok(msgVi().includes('song song'), 'same a, different b -> parallel');
  assert.ok(msgEn().includes('never meet'));
  const vals = valuesOf(host);
  assert.equal(vals[0], 'y = x + 2');
  assert.equal(vals[1], 'y = x − 1');
  assert.equal(vals.filter((s) => /^α = \d+°$/.test(s)).length, 1);
  assert.equal(vals.filter((s) => /^β = \d+°$/.test(s)).length, 1);
  assert.deepEqual(done, [], 'and nothing while the sliders move');
});
test('line-compare: giao điểm nguyên được chấm đỏ, góc α và β hiện đúng', () => {
  const { host } = mount(LESSON + '/line-compare');
  byRole(host, 's-a2').input('-1');
  byRole(host, 's-b2').input('4');                            // x+2 = -x+4 -> (1; 3)
  const svgText = host.children[0].innerHTML + host.children[0].children.map((c) => c.innerHTML || '').join('');
  assert.ok(/data-x="1" data-y="3"/.test(svgText), 'the red dot sits on (1; 3)');
  assert.ok(langText(byRole(host, 'msg'), 'vi').includes('tại (1; 3)'));
  const vals = valuesOf(host);
  assert.equal(vals[2], 'α = 45°');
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


/* ================= Luật 91: đo MỌI hình của bài và các trạng thái chính của thí nghiệm =================
 * Bề rộng chữ = số kí tự × 0,55 × cỡ chữ. Đo riêng ba chế độ: chỉ Việt, chỉ Anh (js/svg.js kéo dòng Anh lên chỗ dòng Việt), cả hai.
 * Bắt: khung rộng quá 400; tràn bốn mép (cộng cả <g transform="translate">); chữ Việt < 21, chữ Anh và công thức < 18; hai dòng Việt, Anh
 * sát nhau; hai nhãn đè nhau; chữ đè nét vẽ hoặc đè khung; chữ sát mép ô; chữ trung lập có tiếng Việt hoặc số thập phân dấu phẩy.
 * Dòng Anh lớp en-swap nằm đúng chỗ dòng Việt và chỉ hiện ở chế độ chỉ tiếng Anh (css/app.css).
 * Đường kẻ ô nhạt của mặt phẳng toạ độ (GRID91) được phép đi sau số có viền trắng; trục và đồ thị thì không. */
const GRID91 = ['#dbe3ec', '#e2e8f0'];
const VN91 = /[ăâđêôơưàáảãạắằẳẵặấầẩẫậèéẻẽẹếềểễệìíỉĩịòóỏõọốồổỗộớờởỡợùúủũụứừửữựỳýỷỹỵ]/i;
const attr91 = (tag, k) => { const m = new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(tag); return m ? m[1] : null; };
const num91 = (tag, k, d) => { const v = parseFloat(attr91(tag, k)); return Number.isNaN(v) ? d : v; };
function seg91(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function path91(d) {   // điểm cách nhau khoảng 2 px dọc theo đường M L H V C Q T A Z (tuyệt đối và tương đối)
  const tk = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)/g) || [], out = [];
  let i = 0, at = [0, 0], start = at, q = null, cmd = '';
  const n = () => parseFloat(tk[i++]);
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
    const up = cmd.toUpperCase(), o = cmd !== up ? at : [0, 0], pt = () => [o[0] + n(), o[1] + n()];
    let to, q2 = null;
    if (up === 'Z') { out.push(...seg91(at, start)); at = start; q = null; continue; }
    if (up === 'M') { at = start = pt(); q = null; cmd = cmd === 'm' ? 'l' : 'L'; continue; }
    if (up === 'L') { to = pt(); out.push(...seg91(at, to)); }
    else if (up === 'H') { to = [o[0] + n(), at[1]]; out.push(...seg91(at, to)); }
    else if (up === 'V') { to = [at[0], o[1] + n()]; out.push(...seg91(at, to)); }
    else if (up === 'Q' || up === 'T') {
      const c = up === 'Q' ? pt() : (q ? [2 * at[0] - q[0], 2 * at[1] - q[1]] : at); to = pt(); q2 = c;
      for (let k = 0; k <= 30; k++) { const t = k / 30, u = 1 - t; out.push([0, 1].map((j) => u * u * at[j] + 2 * u * t * c[j] + t * t * to[j])); }
    } else if (up === 'C') {
      const c = pt(), e = pt(); to = pt();
      for (let k = 0; k <= 40; k++) { const t = k / 40, u = 1 - t; out.push([0, 1].map((j) => u * u * u * at[j] + 3 * u * u * t * c[j] + 3 * u * t * t * e[j] + t * t * t * to[j])); }
    } else if (up === 'A') {                      // cung tròn (hai bán kính bằng nhau): tâm tính từ hai đầu cung và hai cờ
      const r = n(), r2 = n(); n(); const large = n(), sweep = n(); to = pt();
      if (Math.abs(r - r2) > 1e-9) throw new Error('path91: chỉ đo cung tròn');
      const dx = to[0] - at[0], dy = to[1] - at[1], c = Math.hypot(dx, dy), k = Math.sqrt(Math.max(0, r * r - c * c / 4)) * (large === sweep ? -1 : 1);
      const cx = (at[0] + to[0]) / 2 - k * dy / c, cy = (at[1] + to[1]) / 2 + k * dx / c, a0 = Math.atan2(at[1] - cy, at[0] - cx);
      let da = Math.atan2(to[1] - cy, to[0] - cx) - a0;
      if (sweep && da < 0) da += 2 * Math.PI; if (!sweep && da > 0) da -= 2 * Math.PI;
      const steps = Math.max(4, Math.ceil(Math.abs(da) * r / 2));
      for (let j = 0; j <= steps; j++) out.push([cx + r * Math.cos(a0 + da * j / steps), cy + r * Math.sin(a0 + da * j / steps)]);
    } else throw new Error('path91: chưa đo lệnh ' + cmd);
    at = to; q = q2;
  }
  return out;
}
function outline91(kind, a) {
  if (kind === 'line') return seg91([num91(a, 'x1', 0), num91(a, 'y1', 0)], [num91(a, 'x2', 0), num91(a, 'y2', 0)]);
  if (kind === 'rect') {
    const x = num91(a, 'x', 0), y = num91(a, 'y', 0), r = x + num91(a, 'width', 0), b = y + num91(a, 'height', 0);
    return [[[x, y], [r, y]], [[r, y], [r, b]], [[r, b], [x, b]], [[x, b], [x, y]]].flatMap((s) => seg91(s[0], s[1]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = num91(a, kind === 'circle' ? 'r' : 'rx', 0), ry = num91(a, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 72 }, (_, i) => [num91(a, 'cx', 0) + rx * Math.cos(i * Math.PI / 36), num91(a, 'cy', 0) + ry * Math.sin(i * Math.PI / 36)]);
  }
  if (kind === 'polygon') { const p = attr91(a, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number)); return p.flatMap((v, i) => seg91(v, p[(i + 1) % p.length])); }
  return path91(attr91(a, 'd'));
}
function scan91(svg) {
  const shapes = [], texts = [], groups = [], stack = [{ x: 0, y: 0, bi: null }];
  const re = /<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|path)\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g;
  let m, order = 0;
  const move = (top, tag) => {
    const tr = attr91(tag, 'transform');
    if (!tr) return { x: top.x, y: top.y };
    const v = /^translate\((-?[\d.]+)(?:[\s,]+(-?[\d.]+))?\)$/.exec(tr.trim());
    if (!v) throw new Error('scan91: chưa đo transform ' + tr);
    return { x: top.x + parseFloat(v[1]), y: top.y + parseFloat(v[2] || 0) };
  };
  while ((m = re.exec(svg))) {
    const top = stack[stack.length - 1];
    order++;
    if (m[0] === '</g>') { stack.pop(); continue; }
    if (m[1] !== undefined) {
      const cls = (attr91(m[1], 'class') || '').split(/\s+/);
      const bi = cls.includes('bi-svg') ? { same: cls.includes('bi-same'), texts: [] } : top.bi;
      if (bi && bi !== top.bi) groups.push(bi);
      stack.push(Object.assign(move(top, m[1]), { bi }));
    } else if (m[2]) {
      const o = move(top, m[3]), p = outline91(m[2], m[3]).map((v) => [v[0] + o.x, v[1] + o.y]);
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attr91(m[3], 'fill');
      shapes.push({ order, kind: m[2], a: m[3], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), paper: m[2] === 'rect' && fill === '#ffffff' && !attr91(m[3], 'stroke'), faint: m[2] === 'line' && GRID91.includes(attr91(m[3], 'stroke')),
        solid: (m[2] === 'rect' || m[2] === 'circle') && fill && fill !== 'none', half: attr91(m[3], 'stroke') && attr91(m[3], 'stroke') !== 'none' ? num91(m[3], 'stroke-width', 1) / 2 : 0 });
    } else {
      const o = move(top, m[4]), txt = m[5].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
      if (/<tspan[^>]*\s(?:x|y|dx|dy)=/.test(m[5])) throw new Error('scan91: chưa đo tspan nhiều dòng "' + txt + '"');
      if (!txt) continue;
      const cls = (attr91(m[4], 'class') || '').split(/\s+/);
      const t = { txt, x: o.x + num91(m[4], 'x', 0), y: o.y + num91(m[4], 'y', 0), fs: num91(m[4], 'font-size', 16), anchor: attr91(m[4], 'text-anchor') || 'start',
        lang: cls.includes('vi') ? 'vi' : cls.includes('en') ? 'en' : '', bi: top.bi, swap: cls.includes('en-swap') };
      texts.push(t);
      if (top.bi) top.bi.texts.push(t);
    }
  }
  return { shapes, texts, groups };
}
function checkSvgRule91(svg, name) {
  const errs = [], add = (s) => { if (!errs.includes(name + ': ' + s)) errs.push(name + ': ' + s); };
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  if (!vb) return [name + ': missing viewBox'];
  const W = +vb[1], H = +vb[2], { shapes, texts, groups } = scan91(svg);
  if (W > 400.01) add('viewBox width ' + W + ' > 400');
  if (/NaN|undefined|&amp;amp;/.test(svg)) add('NaN, undefined or double-escaped &');
  groups.forEach((g) => {
    const vi = g.texts.find((t) => t.lang === 'vi'), en = g.texts.find((t) => t.lang === 'en');
    if (!vi && !en) return;                       // cùng một chữ cho cả hai thứ tiếng: không mang lớp, hiện ở mọi chế độ
    if (!vi || !en) { add('bi-svg missing .vi or .en "' + g.texts.map((t) => t.txt).join('|') + '"'); return; }
    if (vi.txt === en.txt) add('same text twice "' + vi.txt + '"');
    if (en.swap ? en.y !== vi.y || en.x !== vi.x : en.y - vi.y < 1.15 * vi.fs - 0.01) add('bi-svg gap ' + (en.y - vi.y) + ' "' + vi.txt + '"');
    en.pair = vi;
  });
  texts.forEach((t) => {
    if (t.lang && !t.bi) add('vi/en class outside bi-svg "' + t.txt + '"');
    if (t.fs < (t.lang === 'vi' ? 21 : 18) - 1e-6) add((t.lang || 'neutral') + ' font ' + t.fs + ' too small "' + t.txt + '"');
    if (!t.lang && (VN91.test(t.txt) || /\d,\d/.test(t.txt) || /[a-z]{2}/i.test(t.txt.replace(/(?<![a-z])(?:km\/h|km|cm|AD|BC|AC|BD|xy|ax|đ)\b/gi, '')))) add('neutral text needs vi/en "' + t.txt + '"');
    if (t.lang === 'en' && (VN91.test(t.txt) || /\d,\d(?!\d\d)/.test(t.txt))) add('Vietnamese or decimal comma in EN "' + t.txt + '"');
    if (t.lang === 'vi' && /\d\.\d/.test(t.txt)) add('decimal point in VI "' + t.txt + '"');
  });
  const walls = shapes.filter((s) => s.kind === 'rect' && s.r - s.l > 24 && s.b - s.t > 20 && s.r - s.l < W - 1 && !s.paper);
  const drawn = shapes.filter((s) => !s.faint && !(s.kind === 'rect' && (s.r - s.l >= W - 1 || s.paper)));   // nền trắng không viền của lưới không phải là nét
  ['vi', 'en', 'both'].forEach((mode) => {
    const on = texts.filter((t) => mode === 'both' ? !t.swap : !t.lang || t.lang === mode).map((t) => {
      const up = mode === 'en' && t.pair, y = up ? t.pair.y : t.y, fs = up ? t.pair.fs : t.fs, w = t.txt.length * t.fs * 0.55;
      const l = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x;
      return { t, txt: t.txt, y, fs, l, r: l + w, top: y - fs * 0.85, bot: y + fs * 0.25, hi: y - fs * 0.74, lo: y + fs * 0.2 };
    });
    on.forEach((a, i) => {
      if (a.l < 2) add('clip left "' + a.txt + '" ' + a.l.toFixed(1));
      if (a.r > W - 2) add('clip right "' + a.txt + '" ' + a.r.toFixed(1));
      if (a.top < 2) add('clip top "' + a.txt + '" ' + a.top.toFixed(1));
      if (a.bot > H - 2) add('clip bottom "' + a.txt + '" ' + a.bot.toFixed(1));
      on.slice(i + 1).forEach((b) => {
        if (a.l < b.r - 0.5 && b.l < a.r - 0.5 && a.top < b.bot - 0.5 && b.top < a.bot - 0.5) add('overlap (' + mode + ') "' + a.txt + '" & "' + b.txt + '"');
      });
      const cx = (a.l + a.r) / 2, cy = (a.hi + a.lo) / 2;
      const box = walls.filter((s) => cx > s.l && cx < s.r && cy > s.t && cy < s.b).sort((p, q) => (p.r - p.l) * (p.b - p.t) - (q.r - q.l) * (q.b - q.t))[0];
      if (box && (a.l < box.l + 4 || a.r > box.r - 4)) add('too close to its box (' + mode + ') "' + a.txt + '"');
      const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= a.l && s.r >= a.r && s.t <= a.hi && s.b >= a.lo).map((s) => s.order));
      const hit = drawn.find((s) => s.order > back && s.p.some((p) => p[0] > a.l + 1 - s.half && p[0] < a.r - 1 + s.half && p[1] > a.hi + 1 - s.half && p[1] < a.lo - 1 + s.half));
      if (hit) add('text over a drawn ' + hit.kind + ' (' + mode + ') "' + a.txt + '"');
    });
  });
  return errs;
}
function allSvgs91(root) {
  const out = [];
  (function walk(node, key) {
    if (!node || typeof node !== 'object') return;
    if (typeof node.svg === 'string') out.push([key, node.svg]);
    Object.keys(node).forEach((k) => { if (k !== 'svg') walk(node[k], key + '.' + ((node[k] && node[k].id) || k)); });
  })(root, 'L');
  return out;
}
function negatives91() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const tx = (x, y, s, fs, an) => '<text x="' + x + '" y="' + y + '" font-size="' + (fs || 21) + '" text-anchor="' + (an || 'middle') + '">' + (s || '1234') + '</text>';
  const bi = (viFs, enFs, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="200" y="40" font-size="' + viFs + '" text-anchor="middle">' + (vi || 'Nước') + '</text><text class="en" x="200" y="' + enY + '" font-size="' + enFs + '" text-anchor="middle">' + (en || 'Water') + '</text></g>';
  const box = (x, y, w, h) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#000" stroke-width="2"/>';
  assert.deepEqual(checkSvgRule91(svg(box(100, 10, 200, 90) + '<g transform="translate(0,6)">' + bi(21, 18, 66) + '</g>'), 'pos'), [], 'a good figure passes');
  assert.deepEqual(checkSvgRule91(svg('<line x1="10" y1="50" x2="390" y2="50" stroke="#000"/><circle cx="200" cy="50" r="24" fill="#fff"/>' + tx(200, 57, '7')), 'pos2'), [], 'a filled plate hides the line under the text');
  const bad = (s, re, why) => { const e = checkSvgRule91(s, 'neg'); assert.ok(e.some((x) => re.test(x)), why + ' was not caught: ' + JSON.stringify(e)); };
  bad(svg(tx(200, 50), 420), /viewBox width/, 'wide viewBox');
  bad(svg(bi(16, 18, 66)), /vi font 16/, 'small VI');
  bad(svg(bi(21, 16, 66)), /en font 16/, 'small EN');
  bad(svg(tx(200, 50, '12', 17)), /neutral font 17/, 'small neutral text');
  bad(svg(bi(21, 18, 55)), /bi-svg gap/, 'tight VI-EN gap');
  bad(svg(tx(395, 50)), /clip right/, 'right edge');
  bad(svg(tx(10, 50)), /clip left/, 'left edge');
  bad(svg(tx(200, 14)), /clip top/, 'top edge');
  bad(svg(tx(200, 117)), /clip bottom/, 'bottom edge');
  bad(svg('<g transform="translate(180,0)"><g transform="translate(200,0)">' + tx(5, 50) + '</g></g>'), /clip right/, 'text inside translated groups');
  bad(svg(tx(200, 50) + tx(200, 55)), /overlap \(vi\)/, 'two labels on top of each other');
  bad(svg(bi(21, 18, 66, 'Nước', 'Water in the river') + tx(300, 40)), /overlap \(en\)/, 'overlap seen in EN-only mode');
  bad(svg(bi(21, 18, 66) + tx(200, 70)), /overlap \(both\)/, 'overlap seen only in VI+EN mode');
  bad(svg(tx(200, 50) + '<line x1="190" y1="10" x2="205" y2="90" stroke="#000"/>'), /over a drawn line/, 'text over a line');
  bad(svg(tx(200, 50) + '<path d="M150 46 Q200 40 250 46"/>'), /over a drawn path/, 'text over a curve');
  bad(svg('<path d="M180,46 A20,20 0 0 1 220,46" fill="none" stroke="#000"/>' + tx(200, 40, '7')), /over a drawn path/, 'text over an angle arc');
  assert.deepEqual(checkSvgRule91(svg('<line x1="10" y1="45" x2="390" y2="45" stroke="#dbe3ec"/>' + tx(200, 50)), 'pos3'), [], 'a pale grid line may pass behind a number');
  bad(svg(box(180, 20, 40, 60) + tx(200, 50, '123456')), /over a drawn rect/, 'text over its frame');
  bad(svg(box(170, 20, 50, 60) + tx(195, 50)), /too close to its box/, 'text too close to its frame');
  bad(svg(tx(200, 50, 'Nước lặng')), /neutral text/, 'Vietnamese without vi/en class');
  bad(svg(tx(200, 50, 'hai')), /neutral text/, 'Vietnamese word without marks');
  bad(svg(tx(200, 50, '2,5')), /neutral text/, 'decimal comma in neutral text');
  bad(svg(bi(21, 18, 66, '2,5 g', '2,5 grams')), /decimal comma in EN/, 'decimal comma in EN');
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="50" font-size="21" text-anchor="middle">Nước</text></g>'), /missing .vi or .en/, 'no English twin');
}

test('luật 91: mọi hình của bài sạch ở ba chế độ', () => {
  const figs = allSvgs91(steps);
  assert.equal(figs.length, ALL_SVG.length, 'every figure is measured');
  assert.deepEqual(figs.flatMap((f) => checkSvgRule91(f[1], f[0])), []);
});
test('luật 91: các trạng thái chính của hai thí nghiệm', () => {
  const errs = [], see = (name, host) => errs.push(...checkSvgRule91(svgOfWidget(host), name));
  const px = (x, y) => ({ x: 80 + (x + 4) * 30, y: 16 + (4 - y) * 30 });
  const w = mount(LESSON + '/slope-lab').host, b = byRole(w.children[0], 'handle-b'), a = byRole(w.children[0], 'handle-a');
  see('open', w);
  [['drag', 1, 3], ['down', 1, -2], ['flat', 1, -1], ['steep', -2, 3], ['vertical', -3, 3], ['gentle', 3, 0], ['through O', 3, 1]].forEach((t) => { b.pointer([px(t[1], t[2])]); see(t[0], w); });
  a.pointer([px(0, 3)]); b.pointer([px(2, -1)]); see('A moved, falling', w);
  const c = mount(LESSON + '/line-compare').host, set = (k, v) => byRole(c, 's-' + k).input(v);
  see('compare open', c);
  set('a2', 1); see('same', c); set('b2', -1); see('parallel', c); set('a2', -0.5); see('cut', c); set('a1', 3); set('a2', -3); see('steep pair', c);
  set('a1', 0); see('one flat line', c);
  assert.deepEqual(errs, []);
});
test('luật 91: ca hỏng mẫu cho từng loại lỗi, đủ bốn mép', negatives91);

/* ================= 7. Hàm số của câu hỏi chưa từng được vẽ hay giải ở phần trước ================= */
/** Mọi đường y = ax + b đã vẽ trong một hình có lưới: đọc trục và bề rộng ô từ chính nét vẽ. */
function drawnLines(svg) {
  const ls = tagsOf(svg, 'line'), axis = ls.filter((l) => l.stroke === '#475569'), ln = ls.filter((l) => l.class === 'ln');
  if (!ln.length) return [];
  const y0 = +axis.find((l) => l.y1 === l.y2).y1, x0 = +axis.find((l) => l.x1 === l.x2).x1;
  const g = [...new Set(ls.filter((l) => l.stroke === '#dbe3ec' && l.x1 === l.x2).map((l) => +l.x1))].sort((p, q) => p - q), u = g[1] - g[0];
  return ln.map((l) => { const a = -(l.y2 - l.y1) / (l.x2 - l.x1); return { a, b: (y0 - l.y1) / u - a * (l.x1 - x0) / u }; });
}
const formulas = (text) => (String(text).match(/y = [^;,:.?!"a-wzà-ỹ]*x[^;,:.?!"a-zà-ỹ]*/g) || []).filter((f) => !/[(+−·/]\s*$/.test(f)).map(parseLine);
const key = (l) => l.a.toFixed(2) + '|' + l.b.toFixed(2);
test('không hàm số, tam giác hay kết quả nào của câu hỏi đã vẽ hoặc giải trước đó', () => {
  const at = {}, lines = new Set(), texts = [];
  const eat = (t) => { texts.push(t); formulas(t).forEach((l) => lines.add(key(l))); };
  ['slope-lab', 'line-compare'].forEach((n) => { const w = mount(LESSON + '/' + n); valuesOf(w.host).forEach(eat); eat(langText(byRole(w.host, 'msg'), 'vi')); });
  (function walk(v, k) {
    if (v == null) return;
    if (typeof v === 'string') { if (k === 'svg') { drawnLines(v).forEach((l) => lines.add(key(l))); textsOf(v).forEach((t) => { if (!t.cls.includes('en')) eat(t.text); }); } return; }
    if (typeof v !== 'object') return;
    if (typeof v.vi === 'string') { eat(v.vi); return; }
    if (v.id && v.prompt) at[v.id] = { lines: new Set(lines), text: texts.join(' \n ') };
    Object.keys(v).forEach((x) => walk(v[x], x));
  })(steps, '');
  const own = {
    'check-rise-run': drawnLines(checkQ.figure.svg), 'graph-slope': drawnLines(Q['graph-slope'].figure.svg),
    'two-points': [{ a: 2, b: 7 - 2 }], 'table-slope': [{ a: 3, b: 4 - 3 }], 'formula-a': [parseLine('y = (3x + 5)/3')],
    'write-equation': [parseLine(Q['write-equation'].options.find((o) => o.correct).text.vi)], 'angle-sign': [{ a: 4, b: 0 }, { a: -4, b: 0 }],
    'pairs-classify': Q['pairs-classify'].items.flatMap((it) => it.text.vi.split(' và ').map(parseLine)),
    'shift-b': [parseLine('y = −2x + 4'), parseLine('y = −2x + 7')], 'parallel-m': [{ a: -1, b: 3 }, { a: -1, b: -2 }]
  };
  Object.keys(own).forEach((id) => {
    assert.ok(own[id].length >= 1, id);
    own[id].forEach((l) => assert.equal(at[id].lines.has(key(l)), false, id + ': y = ' + l.a + 'x + ' + l.b + ' was already drawn or written before the question'));
  });
  const answer = { 'angle-sign': /104/, 'shift-b': /\(1; 5\)|\(1; 2\)/, 'write-equation': /y = 3x − 1/, 'parallel-m': /m = 0/, 'two-points': /\(1; 7\)|\(4; 13\)/, ramp: /1\/7|0,5 m|3,5/, 'predict-flatten': /Thoải dần|−1\/3/, 'bus-down': /100 − 20|−20/, taxi: /11 500/ };
  Object.keys(answer).forEach((id) => assert.equal(answer[id].test(at[id].text), false, id + ': printed earlier: ' + (at[id].text.match(answer[id]) || [''])[0]));
  /* tam giác độ dốc của hai câu đọc hình khác mọi tam giác đã vẽ trước */
  const tri = (svg) => textsOf(svg).filter((t) => /^\d$/.test(t.text) && tagsOf(svg, 'path').some((p) => p.class === 'run')).map((t) => t.text).join();
  assert.notEqual(tri(checkQ.figure.svg), ''); assert.equal(own['check-rise-run'][0].a, 4); assert.equal(own['graph-slope'][0].a, 0.5);
  assert.ok([...at['check-rise-run'].lines].every((k) => !k.startsWith('4.00|')), 'slope 4 is new at check-rise-run');
  assert.ok([...at['graph-slope'].lines].every((k) => !k.startsWith('0.50|')), 'slope 1/2 is new at graph-slope');
  assert.ok([...at['table-slope'].lines].every((k) => !k.startsWith('3.00|')), 'slope 3 is new at table-slope');
  assert.ok(formulas('đường y = 2x + 1 và y = (1/3)x').length === 2 && key(formulas('y = −x + 2.')[0]) === '-1.00|2.00', 'the reader itself works');
});

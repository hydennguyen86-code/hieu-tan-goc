'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-trip-expression';
const W = ID + '/trip-stages';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  click() { (this.listeners.click || []).forEach((f) => f({ target: this })); }
  get textContent() { return this.nodeType === 3 ? this.data : this.children.map((c) => c.textContent).join(''); }
  set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(Object.assign(new FakeNode('#text', 3), { data: String(v) })); }
}
function makeDoc() {
  const doc = {
    createElement: (t) => new FakeNode(String(t).toUpperCase()),
    createElementNS: (ns, t) => new FakeNode(t),
    createTextNode: (s) => Object.assign(new FakeNode('#text', 3), { data: String(s) }),
    getElementById: () => null
  };
  doc.head = doc.createElement('head');
  return doc;
}
function makeUi(doc) {
  function add(el, ch) {
    if (ch == null) return el;
    (Array.isArray(ch) ? ch : [ch]).forEach((c) => { if (c == null || c === false) return; if (Array.isArray(c)) add(el, c); else el.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c); });
    return el;
  }
  function h(spec, attrs, ch) {
    const parts = spec.split('.'), el = doc.createElement(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    if (attrs) Object.keys(attrs).forEach((k) => {
      const v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'text') el.textContent = v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    return add(el, ch);
  }
  function bi(text, tag, cls) {
    const el = doc.createElement(tag || 'span'); el.className = 'bi' + (cls ? ' ' + cls : '');
    if (typeof text === 'string') text = { vi: text, en: text };
    const vi = doc.createElement('span'), en = doc.createElement('span');
    vi.className = 'vi'; en.className = 'en'; vi.textContent = text.vi; en.textContent = text.en;
    el.appendChild(vi); el.appendChild(en); return el;
  }
  const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  return { h, bi, clear, add, addStyle() {} };
}
function findAll(n, pred, out = []) {
  if (n.nodeType === 1 && pred(n)) out.push(n);
  (n.children || []).forEach((c) => findAll(c, pred, out));
  return out;
}

test('p7-trip-expression: pure model dist, total, avgSpeed and check', () => {
  assert.equal(m.dist(12, 0.8), 9.6);
  assert.equal(m.dist(5, 0.2), 1);
  const tot = m.total([{ v: 12, t: 0.8 }, { v: 5, t: 0.2 }]); assert.equal(tot.s, 10.6); assert.equal(tot.t, 1);
  assert.equal(m.avgSpeed([{ v: 12, t: 0.8 }, { v: 5, t: 0.2 }]), 10.6);
  assert.equal(m.avgSpeed([{ v: 40, t: 1.5 }, { v: 12, t: 0.5 }]), 33);
  assert.equal(m.check({ kind: 'eval', v: 18, t: 0.5 }, 10), true);
  assert.equal(m.check({ kind: 'eval', v: 18, t: 0.5 }, 9), false);
  assert.equal(m.check({ kind: 'avg', v: 12, t: 0.8 }, 10.6), true);
  assert.equal(m.check({ kind: 'avg', v: 12, t: 0.8 }, 8.5), false);
});

test('p7-trip-expression: recompute numeric answers, figure numbers and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'p7te-p2').answer, m.total([{ v: 16, t: 0.75 }, { v: 10, t: 0.3 }]).s);
  assert.equal(pq.find((q) => q.id === 'p7te-p4').answer, m.total([{ v: 15, t: 0.5 }, { v: 15, t: 0.7 }]).s);
  assert.equal(aq.find((q) => q.id === 'p7te-a1').answer, m.total([{ v: 40, t: 1.5 }, { v: 12, t: 0.5 }]).s);
  assert.equal(aq.find((q) => q.id === 'p7te-a2').answer, m.avgSpeed([{ v: 40, t: 1.5 }, { v: 12, t: 0.5 }]));
  // Average speed is only total distance / total moving time under the stated no-waiting assumption
  assert.match(aq.find((q) => q.id === 'p7te-a2').prompt.vi, /không có thời gian chờ/);
  assert.match(aq.find((q) => q.id === 'p7te-a2').prompt.en, /no waiting time/);

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('15 km/h') && hookSvg.includes('0,8 h') && hookSvg.includes('5 km/h') && hookSvg.includes('12 phút'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('40 km/h') && applySvg.includes('1 h 30 ph') && applySvg.includes('w km/h') && applySvg.includes('30 phút'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p7-speed'));
  assert.ok(linked.includes('m7-algebraic-expressions'));
});

test('p7-trip-expression: widget runs in fake DOM, hides answers at start, SVG font >= 18, ticks all 4 tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 4);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, 'widget SVG font-size >= 18'));

  // Rule 31 & 34: initial readout must not leak 10 km or 10.6 km/h
  const readout = findAll(host, (n) => n.className === 'p7te-card')[0];
  assert.ok(!readout.textContent.includes('10 km'), 'must not leak 10 km before check-eval');
  assert.ok(!readout.textContent.includes('10,6'), 'must not leak 10,6 km/h before check-avg');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-v'] === '18')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-t'] === '0.5')[0].click();
  assert.ok(!readout.textContent.includes('10 km'), 'must still hide 10 km at (18, 0.5) before solving Task 1');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-v'] === '12')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-t'] === '0.8')[0].click();
  assert.ok(!readout.textContent.includes('10,6'), 'must still hide 10,6 at (12, 0.8) before solving Task 2');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '10')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === '10.6')[0].click();

  assert.equal(done['try-v'], true);
  assert.equal(done['try-t'], true);
  assert.equal(done['check-eval'], true);
  assert.equal(done['check-avg'], true);
});

/* ================= Luật 91: MỌI hình SVG của bài. Khung <= 400; chữ VI >= 21, EN >= 18, ô rộng 200 >= 28; hệ số rộng 0,55; chữ nằm trong 2..W-2,
 * trong 0..H, trong ô chứa nó ít nhất 6; không hai nhãn nào đè nhau ở chế độ VI, EN, VI + EN; đo cả <g transform> lồng nhau và tspan; chữ tiếng Việt và
 * số có dấu phẩy phải có lớp "vi" cùng bản "en" trong <g class="bi-svg">. ================= */
function readSvg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  assert.doesNotMatch(svg, /&amp;/, where + ': &amp;');
  const attr = (tag, k) => { const m = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[4], m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const rects = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a)), p = at(m, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(m, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: p[0], y: p[1], w: r[0] - p[0], h: r[1] - p[1] });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a)), k = m[0], base = numOf(a, 'font-size', 0), cls = (attr(a, 'class') || '').split(/\s+/);
      const lang = cls.includes('en') ? 'en' : cls.includes('vi') ? 'vi' : '';
      // từng khúc chữ: chữ trần và tspan; tspan có x là dòng mới, không có x thì nối tiếp
      const lines = [];
      let dy = numOf(a, 'y', 0);
      for (const p of tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>|([^<]+)/g)) {
        const sa = p[1] || '', txt = p[3] !== undefined ? p[3] : p[2], fs = numOf(sa, 'font-size', base);
        dy += numOf(sa, 'dy', 0);
        const x = attr(sa, 'x');
        if (!lines.length || x !== null) lines.push({ x: x === null ? numOf(a, 'x', 0) : +x, parts: [] });
        lines[lines.length - 1].parts.push({ txt, fs, y: dy });
      }
      lines.forEach((l) => {
        const txt = plain(l.parts.map((q) => q.txt).join(''));
        if (!txt) return;
        const w = l.parts.reduce((s, q) => s + (l.parts.length > 1 ? q.txt : txt).length * 0.55 * q.fs, 0) * k, x = at(m, l.x, 0)[0], anchor = attr(a, 'text-anchor') || 'start';
        const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
        const ys = l.parts.filter((q) => q.txt.trim());
        texts.push({ txt, x, y: at(m, 0, l.parts[0].y)[1], fs: base * k, small: Math.min(...ys.map((q) => q.fs)) * k, left, right: left + w,
          top: Math.min(...ys.map((q) => at(m, 0, q.y - 0.8 * q.fs)[1])), bottom: Math.max(...ys.map((q) => at(m, 0, q.y + 0.25 * q.fs)[1])), lang, bi: top.bi });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  return { W: +vb[1], H: +vb[2], rects, texts };
}
const VI_MARK = /[ăâđêôơưàáạảãấầẩẫậắằẳẵặèéẹẻẽếềểễệìíịỉĩòóọỏõốồổỗộớờởỡợùúụủũứừửữựỳýỵỷỹ]/i;
const seen = (texts, mode) => texts.filter((t) => mode === 'both' || !t.lang || t.lang === mode);
function checkSvgText(svg, where) {
  const { W, H, rects, texts } = readSvg(svg, where);
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);
  const pairs = {};
  texts.forEach((t) => { if (t.bi) (pairs[t.bi] = pairs[t.bi] || []).push(t); });
  texts.forEach((t) => {
    const at = where + ' "' + t.txt + '" ', group = t.bi ? pairs[t.bi] : [];
    const min = W < 400 ? 28 : t.lang === 'en' ? 18 : 21;
    assert.ok(t.fs >= min && t.small >= Math.min(min, 21), at + 'font-size ' + t.fs + '/' + t.small + ' < ' + min);
    assert.ok(t.left >= 2 && t.right <= W - 2, at + 'canvas overflow [' + t.left.toFixed(1) + ',' + t.right.toFixed(1) + '] W=' + W);
    assert.ok(t.top >= 0 && t.bottom <= H, at + 'vertical overflow [' + t.top.toFixed(1) + ',' + t.bottom.toFixed(1) + '] H=' + H);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h + 4).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) assert.ok(t.left >= box.x + 6 && t.right <= box.x + box.w - 6 && t.top >= box.y && t.bottom <= box.y + box.h, at + 'box overflow');
    if (t.lang) assert.ok(group.some((o) => o.lang === (t.lang === 'vi' ? 'en' : 'vi')), at + 'missing language pair');
    if (t.lang !== 'vi') assert.ok(!VI_MARK.test(t.txt) && !/\d,\d/.test(t.txt), at + 'missing class vi');
    if (t.lang === 'vi') assert.ok(!/\d\.\d/.test(t.txt), at + 'decimal point in Vietnamese');
    if (t.lang === 'en') { const v = group.filter((o) => o.lang === 'vi').pop(); assert.ok(t.y - v.y >= 1.1 * v.fs - 1e-6, at + 'VI/EN gap ' + (t.y - v.y)); }
  });
  for (const mode of ['vi', 'en', 'both']) {
    const T = seen(texts, mode);
    T.forEach((a, i) => T.slice(i + 1).forEach((b) => assert.ok(a.right <= b.left + 1 || b.right <= a.left + 1 || a.bottom <= b.top + 1 || b.bottom <= a.top + 1, where + ' ' + mode + ' overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts.length;
}
const labels = (svg, mode) => seen(readSvg(svg, 'labels').texts, mode).map((t) => t.txt);
function allSvgs(L) {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) if (k === 'svg' && typeof c === 'string') figs.push([trail, c]); else walk(c, trail + '.' + ((c && c.id) || k));
  })(L.steps, 'steps');
  return figs;
}
test('luật 91: các ca phủ định của phép đo', () => {
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">Rừng</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Forest</text></g>';
  checkSvgText(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgText(svg(w, inner), 'neg'), re);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="21">Too far</text>', /canvas overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="21">Off left edge</text>', /canvas overflow/);
  bad(400, '<text x="60" y="56" text-anchor="end" font-size="21">End anchor</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="21">Nested</text></g></g>', /canvas overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60"/><text x="200" y="56" text-anchor="middle" font-size="21">In the box</text>', /box overflow/);
  bad(400, '<text x="200" y="119" text-anchor="middle" font-size="21">Low</text>', /vertical overflow/);
  bad(400, '<text x="200" y="12" text-anchor="middle" font-size="21">High</text>', /vertical overflow/);
  bad(400, '<text x="200" y="50" text-anchor="middle" font-size="21">One</text><text x="210" y="60" text-anchor="middle" font-size="21">Two</text>', /overlap/);
  bad(400, '<text x="200" y="50" text-anchor="middle" font-size="21">Rừng</text>', /missing class vi/);
  bad(400, '<text x="200" y="50" text-anchor="middle" font-size="21">0,5v</text>', /missing class vi/);
  bad(400, '<g class="bi-svg"><text class="vi" x="200" y="50" text-anchor="middle" font-size="21">Rừng</text></g>', /missing language pair/);
  bad(400, pair(14, 65), /font-size 14/);
  bad(400, pair(18, 60), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.8)"><text x="200" y="56" font-size="22">Low</text></g>', /font-size 17/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="22">AB</text>', /font-size 22/);
  bad(480, '<text x="240" y="56" text-anchor="middle" font-size="22">AB</text>', /width 480/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="21">A &amp;amp; B</text>', /amp/);
});
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const balanced = (q) => ['vi', 'en'].forEach((lg) => { const n = q.options.map((o) => o.text[lg].length); assert.ok(Math.max(...n) <= 1.22 * Math.min(...n), q.id + ' ' + lg + ' ' + n); });

const all = [...lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
const byId = (id) => all.find((q) => q.id === id);
const num = (s) => +s.replace(',', '.');
const nums = (s) => s.match(/\d+(?:,\d+)?/g).map(num);
const fmt = (n) => String(Math.round(n * 1000) / 1000).replace('.', ',');

test('p7-trip-expression: version 2, luật 91 và chuyển ngôn ngữ ở mọi hình', () => {
  assert.equal(lesson.version, 2);
  const figs = allSvgs(lesson);
  assert.equal(figs.length, 10);
  figs.forEach(([where, svg]) => assert.ok(checkSvgText(svg, where) > 0, where));
});

test('p7-trip-expression: số câu hỏi cần có đủ khi chỉ bật tiếng Việt hoặc tiếng Anh', () => {
  const need = (svg, vi, en) => { [['vi', vi], ['en', en]].forEach(([mode, list]) => { const s = labels(svg, mode).join(' | '); list.forEach((x) => assert.ok(s.includes(x), mode + ' thiếu ' + x + ' trong ' + s)); }); };
  need(lesson.steps.hook.figure.svg, ['15 km/h', '0,8 h', '5 km/h', '12 phút', 'Đi bộ'], ['15 km/h', '0.8 h', '5 km/h', '12 min']);
  need(byId('p7te-p1').figure.svg, ['v km/h', '4v km/h', '0,6 h', '0,4 h'], ['v km/h', '4v km/h', '0.6 h', '0.4 h']);
  need(lesson.steps.apply.figure.svg, ['40 km/h', '1 h 30 ph', 'w km/h', '30 phút'], ['40 km/h', '1 h 30 min', 'w km/h', '30 min']);
  need(lesson.steps.summary.figure.svg, ['12 ph = 0,2 h', '30 ph = 0,5 h', '= 0,8v'], ['12 min = 0.2 h', '30 min = 0.5 h', '= 0.8v']);
  assert.ok(!labels(byId('p7te-p1').figure.svg, 'both').join(' ').includes('2,2'), 'hình không in đáp án');
});

test('p7-trip-expression: đáp án các câu chọn được tính lại từ số trong đề và hình', () => {
  const right = (id) => { const q = byId(id); assert.deepEqual(Array.from(q.options, (o) => o.correct === true), [true, false, false, false], id); return q.options[0].text; };
  const c2 = nums(byId('p7te-c2').prompt.vi); assert.deepEqual(c2, [0.7, 1.5]);
  assert.equal(right('p7te-c2').vi, fmt(2 * c2[0]) + 'v − ' + fmt(c2[1]));
  const L = labels(byId('p7te-p1').figure.svg, 'vi').join(' '), [t1, t2] = [...L.matchAll(/trong (\d,\d) h/g)].map((x) => num(x[1])), k = +L.match(/(\d)v km\/h/)[1];
  assert.deepEqual([t1, t2, k, nums(byId('p7te-p1').prompt.vi)[0]], [0.6, 0.4, 4, 4]);
  assert.deepEqual(Array.from(byId('p7te-p1').options, (o) => o.text.vi), [fmt(t1 + k * t2) + 'v', fmt(k * (t1 + t2)) + ',0v', fmt(t1 + t2) + ',0v', fmt(t1 * k * t2) + 'v']);
  // p3: 0,5v + 0,6(v − 4) so với biểu thức của Khoa, ở vài giá trị v
  const [a, slow, b] = nums(byId('p7te-p3').prompt.vi); assert.deepEqual([a, slow, b], [0.5, 4, 0.6]);
  assert.match(byId('p7te-p3').explain.vi, new RegExp(fmt(a + b) + 'v − ' + fmt(b * slow)));
  [10, 12, 20].forEach((v) => assert.ok(Math.abs((a * v + b * (v - slow)) - ((a + b) * v - b * slow)) < 1e-9 && Math.abs(a * v + b * v - slow - (a * v + b * (v - slow))) > 1));
  assert.equal(right('p7te-p3').vi, 'Quên nhân ' + slow + ' với ' + fmt(b) + ' h của chặng sau');
  // p5: phần tăng thêm của từng cách, không phụ thuộc v, w
  const [cv, cw, up] = nums(byId('p7te-p5').prompt.vi); assert.deepEqual([cv, cw, up], [0.5, 0.3, 2]);
  assert.ok(cv * up > cw * up); assert.match(right('p7te-p5').vi, /^Tăng v/);
  assert.match(byId('p7te-p5').options[0].feedback.vi, new RegExp('= ' + fmt(cv * up) + ' km.*= ' + fmt(cw * up) + ' km'));
  const m3 = nums(byId('p7te-a3').prompt.vi); assert.deepEqual(m3, [30, 42, 60]);
  assert.equal(right('p7te-a3').vi, m.dist(40, 1.5) + ' + ' + fmt(m3[1] / 60) + 'w');
  assert.deepEqual(nums(byId('p7te-p2').prompt.vi), [14, 45, 18, 16, 10]);
  assert.equal(byId('p7te-p2').answer - 14, 1, 'đường vòng dài hơn đường tắt 1 km');
  assert.equal(byId('p7te-a2').answer * 2, byId('p7te-a1').answer);
  all.filter((q) => q.type === 'mcq').forEach((q) => q.options.forEach((o) => assert.equal(o.text.vi.replace(/chặng \d/, '').replace(/(\d),(\d)/g, '$1.$2').match(/[\d.]+/g)?.join(' '), o.text.en.replace(/stage \d/, '').match(/\d[\d.]*/g)?.join(' '), q.id)));
});

test('p7-trip-expression: gợi ý, lỗi hay gặp không in đáp số; đề đủ ngắn; phương án cân', () => {
  all.filter((q) => q.type === 'numeric').forEach((q) => ['vi', 'en'].forEach((lg) => [q.wrongFeedback, ...q.commonErrors.map((e) => e.feedback)].forEach((f) =>
    assert.ok(!new RegExp('(^|[^\\d.,])' + q.answer + '(?![\\d]|[.,]\\d)').test(f[lg]) && !/1[.,]2/.test(f[lg]), q.id + ': ' + f[lg]))));
  all.forEach((q) => assert.ok(words(q.prompt.vi) <= (q.id === 'p7te-p2' ? 46 : 35), q.id + ' ' + words(q.prompt.vi)));
  ['p7te-p3', 'p7te-p5'].forEach((id) => balanced(byId(id)));
  // hạng tử thu gọn của p4 (1,2v) không được xuất hiện trước câu đó
  const before = JSON.stringify([lesson.steps.hook, lesson.steps.explore, lesson.steps.why, lesson.steps.summary, ...lesson.steps.practice.questions.slice(0, 3)]);
  assert.doesNotMatch(before, /1[.,]2v/);
});

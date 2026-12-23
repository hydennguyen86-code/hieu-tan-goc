'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-leaf-area';
const W = ID + '/leaf-grid';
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

function countFromGrid(grid) {
  let full = 0, halfPlus = 0, underHalf = 0, minC = Infinity, maxC = -1;
  grid.forEach((row) => row.forEach((v, c) => {
    if (v === 2) full++;
    else if (v === 1) halfPlus++;
    else if (v === 0) underHalf++;
    if (v >= 0) { if (c < minC) minC = c; if (c > maxC) maxC = c; }
  }));
  return { full, halfPlus, underHalf, total: full + halfPlus, spanCols: maxC >= minC ? maxC - minC + 1 : 0 };
}

test('s3-leaf-area: model computes grid areas and grid arrays match counts (Rule 42)', () => {
  const mitC = countFromGrid(m.LEAVES.mit.grid);
  assert.equal(mitC.full, m.LEAVES.mit.full);
  assert.equal(mitC.halfPlus, m.LEAVES.mit.halfPlus);
  assert.equal(mitC.underHalf, m.LEAVES.mit.underHalf);
  assert.equal(mitC.total, 16);
  const muongC = countFromGrid(m.LEAVES.muong.grid);
  assert.equal(muongC.full, m.LEAVES.muong.full);
  assert.equal(muongC.halfPlus, m.LEAVES.muong.halfPlus);
  assert.equal(muongC.underHalf, m.LEAVES.muong.underHalf);
  assert.equal(muongC.total, 10);
  assert.equal(muongC.spanCols, 7, 'water spinach leaf (7 cm) spans 7 grid columns');

  assert.equal(m.countCells(m.LEAVES.mit), 16);
  assert.equal(m.countCells(m.LEAVES.muong), 10);
  assert.equal(m.compare(m.LEAVES.mit, m.LEAVES.muong), 'mit');
  assert.equal(m.check('check-count', 16), true);
  assert.equal(m.check('check-count', 20), false);
  assert.equal(m.check('check-compare', 'mit'), true);
});

test('s3-leaf-area: widget hides answers initially (Rule 31), uncolored cells before tap, font >= 18, completes tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 3);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= (t.attrs.class === 'en' ? 18 : 22), 'widget SVG font size: VI 22, EN 18'));
  const ys = texts.map((t) => Number(t.attrs.y)).sort((a, b) => a - b);
  ys.slice(1).forEach((y, i) => assert.ok(y - ys[i] >= 1.1 * 22, 'widget text lines do not touch'));
  assert.ok(!texts.some((t) => /Ô tô/.test(t.textContent)), 'no "Ô tô" (reads as a car)');
  assert.ok(!texts.some((t) => t.textContent.includes('≥') || t.textContent.includes('<')), 'no >= or < symbols in Grade 3 widget');

  const initCells = findAll(host, (n) => n.tagName === 'rect' && n.listeners.click);
  assert.equal(initCells.length, 35, '7x5 grid has 35 interactive cells');
  initCells.forEach((c) => {
    assert.ok(c.attrs.fill === 'none' || /^rgba\(255, 255, 255, 0\.0\d\)$/.test(c.attrs.fill), 'grid cells start uncolored until tapped');
    assert.equal(c.attrs.role, 'button', 'grid cell has role=button (Rule 46)');
    assert.equal(c.attrs.tabindex, '0', 'grid cell has tabindex=0 (Rule 46)');
    assert.ok(c.attrs['aria-label'] && c.attrs['aria-label'].includes('Ô hàng') && c.attrs['aria-label'].includes('Square row'), 'grid cell has bilingual aria-label (Rule 46)');
    assert.ok(c.listeners.keydown && c.listeners.keydown.length > 0, 'grid cell has keydown listener (Rule 46)');
  });

  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  assert.ok(!readout.textContent.includes('16 cm²'), 'initial state must not leak 16 cm²');
  assert.ok(!readout.textContent.includes('6 ô trọn'), 'initial state must not leak full square count (Rule 46)');
  assert.ok(!readout.textContent.includes('10 ô che nửa'), 'initial state must not leak half+ count (Rule 46)');

  const btns = findAll(host, (n) => n.tagName === 'BUTTON');
  btns[1].click(); // switch to muong
  const cells = findAll(host, (n) => n.tagName === 'rect' && n.listeners.click);
  cells[0].click();
  cells[1].listeners.keydown.forEach((fn) => fn({ key: 'Enter', preventDefault() {} }));
  cells[2].listeners.keydown.forEach((fn) => fn({ key: ' ', preventDefault() {} }));
  btns.find((b) => b.textContent.includes('16 cm²')).click();
  btns.find((b) => b.textContent.includes('Jackfruit') && !b.textContent.includes('leaf')).click();

  assert.equal(done['tap-leaf'], true);
  assert.equal(done['mark-cells'], true);
  assert.equal(done['check-count'], true);
  assert.equal(done['check-compare'], true);
});

test('s3-leaf-area: every numeric answer matches formula and links exist', () => {
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  const c1 = lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).find((q) => q.id === 's3la-c1');
  assert.equal(c1.options.find((o) => o.correct).text.vi, (14 - 9) + ' ô');
  assert.match(c1.prompt.vi, /14 cm².*9 ô trọn.*3 ô dưới nửa/);
  assert.equal(byId['s3la-p1'].options.find((o) => o.correct).text.vi, '18 cm²');
  assert.ok(14 + 5 >= 18 && 12 + 3 < 18, 'p2: only the guava leaf reaches 18 cm²');
  const p2table = byId['s3la-p2'].figure.svg.match(/>\d+</g).map((s) => Number(s.slice(1, -1)));
  assert.deepEqual(Array.from(p2table), [14, 12, 5, 3, 4, 10], 'p2 table shows guava | plum per row');
  assert.ok(byId['s3la-p2'].prompt.vi.split(/\s+/).length <= 40, 'p2 prompt has at most 40 words');
  assert.equal(byId['s3la-p2'].answer, 14 + 5);
  assert.equal(byId['s3la-p4'].answer, 42 - 25);
  assert.equal(byId['s3la-a1'].answer, 36 + 19);
  assert.equal(byId['s3la-a2'].answer, 36 - 15);
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-plant-parts'));
  assert.ok(linked.includes('m3-perimeter-area'));
});

test('s3-leaf-area: p5 compares with the counting rule (no claim about true area); a3 uses two concrete assumed measurements', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  const p5 = pq.find((q) => q.id === 's3la-p5');
  const right5 = p5.options.find((o) => o.correct);
  assert.match(right5.text.vi, /Tăng thêm 6 ô so với quy tắc đếm/);
  assert.match(right5.text.en, /6 more squares than the counting rule/);
  const p5raw = JSON.stringify(p5);
  assert.ok(!/diện tích thật|thực tế|real leaf area|overestimat|too high/.test(p5raw), 'p5 must not assert the true area is exceeded');

  const a3 = aq.find((q) => q.id === 's3la-a3');
  assert.match(a3.prompt.vi, /34 cm²/);
  assert.match(a3.prompt.vi, /21 cm²/);
  assert.match(a3.prompt.vi, /giả sử/);
  const right3 = a3.options.find((o) => o.correct);
  assert.match(right3.text.vi, /13 ô/);
  assert.equal(34 - 21, 13);
  const overgen = a3.options.find((o) => /Mọi lá/.test(o.text.vi));
  assert.ok(overgen && !overgen.correct, 'overgeneralisation "every shade leaf" must be a distractor');
  assert.match(a3.explain.vi, /phải đo nhiều lá/);

  const raw = JSON.stringify(lesson);
  assert.ok(!/Lá bóng râm to để hứng nắng/.test(raw), 'key point must not claim every shade leaf is big');
  const r4 = lesson.steps.review.cards.find((c) => c.id === 's3la-r4');
  assert.match(r4.back.vi, /không phải lá nào cũng vậy/);
});

/* ---- Outline against colours: sample the drawn path, never the numbers it came from ---- */
function polygonOf(d) {   // absolute M / C / Z only
  const n = d.match(/-?[\d.]+/g).map(Number);
  assert.match(d.replace(/-?[\d.]+/g, '').replace(/\s+/g, ''), /^MC+Z$/, 'outline uses one M, then C curves, then Z');
  const pts = [[n[0], n[1]]];
  for (let i = 2; i < n.length; i += 6) {
    const a = pts[pts.length - 1];
    for (let j = 1; j <= 60; j++) {
      const t = j / 60, u = 1 - t, k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
      pts.push([0, 1].map((e) => k[0] * a[e] + k[1] * n[i + e] + k[2] * n[i + 2 + e] + k[3] * n[i + 4 + e]));
    }
  }
  return pts;
}
function coverage(pts, x, y, k) {   // share of the square (x, y, k) inside the outline, 50 x 50 samples
  let hit = 0;
  for (let i = 0; i < 50; i++) for (let j = 0; j < 50; j++) {
    const px = x + (i + 0.5) * k / 50, py = y + (j + 0.5) * k / 50;
    let inside = false;
    for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
      if ((pts[a][1] > py) !== (pts[b][1] > py) && px < (pts[b][0] - pts[a][0]) * (py - pts[a][1]) / (pts[b][1] - pts[a][1]) + pts[a][0]) inside = !inside;
    }
    if (inside) hit++;
  }
  return hit / 2500;
}
function checkOutline(name, d, cells) {   // cells: [{ x, y, k, v }]
  const pts = polygonOf(d);
  const x0 = Math.min(...cells.map((c) => c.x)), y0 = Math.min(...cells.map((c) => c.y));
  const x1 = Math.max(...cells.map((c) => c.x + c.k)), y1 = Math.max(...cells.map((c) => c.y + c.k));
  pts.forEach((p) => assert.ok(p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1, name + ': the blade leaves the grid'));
  cells.forEach((c) => {
    const s = coverage(pts, c.x, c.y, c.k), at = name + ' square ' + (c.x - x0) / c.k + ',' + (c.y - y0) / c.k + ' covered ' + Math.round(s * 100) + ' of 100, coloured ' + c.v;
    if (c.v === 2) assert.ok(s >= 0.97, at);
    else if (c.v === 1) assert.ok(s >= 0.6 && s <= 0.95, at);
    else if (c.v === 0) assert.ok(s >= 0.05 && s <= 0.4, at);
    else assert.ok(s <= 0.02, at);
  });
}
function figureCells(svg) {
  const num = (a, k) => Number(a.match(new RegExp('\\s' + k + '="([^"]*)"'))[1]);
  return [...svg.matchAll(/<rect data-cell="(-?\d)"([^>]*)\/>/g)].map((m) => {
    const fill = m[2].match(/\sfill="([^"]*)"/)[1];
    assert.equal(fill, { 2: '#86efac', 1: '#93c5fd', 0: '#fde68a', '-1': '#ffffff' }[m[1]], 'the colour is the class of the square');
    return { x: num(m[2], 'x'), y: num(m[2], 'y'), k: num(m[2], 'width'), v: Number(m[1]) };
  });
}
const tally = (cells) => [2, 1, 0].map((v) => cells.filter((c) => c.v === v).length).join('/');

test('s3-leaf-area: every grid leaf is coloured exactly as its drawn outline covers the squares', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done() {} });
  const seen = {};
  ['mit', 'muong'].forEach((id, i) => {
    findAll(host, (n) => n.tagName === 'BUTTON')[i].click();
    const paths = findAll(host, (n) => n.tagName === 'path' && n.attrs['data-outline']);
    assert.equal(paths.length, 1);
    assert.equal(paths[0].attrs['data-outline'], id);
    const cells = findAll(host, (n) => n.tagName === 'rect' && n.listeners.click)
      .map((c, k) => ({ x: Number(c.attrs.x), y: Number(c.attrs.y), k: Number(c.attrs.width), v: m.LEAVES[id].grid[Math.floor(k / 7)][k % 7] }));
    checkOutline('widget ' + id, paths[0].attrs.d, cells);
    seen[id] = tally(cells);
    if (id === 'mit') {   // negative cases: the leaf drawn half a square off, and the old ellipse
      const moved = cells.map((c) => Object.assign({}, c, { x: c.x + 20 }));
      assert.throws(() => checkOutline('moved', paths[0].attrs.d, moved));
      const E = 'M92 148 C92 114 134 86 186 86 C238 86 280 114 280 148 C280 182 238 210 186 210 C134 210 92 182 92 148 Z';
      assert.throws(() => checkOutline('old ellipse', E, cells), /covered/);
    }
  });
  const figs = { rule: lesson.steps.why.blocks[1].items[0].svg, pothos: lesson.steps.practice.questions[0].figure.svg };
  Object.keys(figs).forEach((name) => {
    const d = figs[name].match(new RegExp('<path data-outline="' + name + '" d="([^"]+)"'))[1], cells = figureCells(figs[name]);
    assert.ok(cells.length >= 20, name + ' grid');
    checkOutline(name, d, cells);
    seen[name] = tally(cells);
  });
  assert.deepEqual(seen, { mit: '6/10/4', muong: '6/4/10', rule: '4/8/6', pothos: '10/8/4' });
  const all = Object.values(seen).concat(['14/5/4', '12/3/10', '9/5/3']);
  assert.equal(new Set(all).size, all.length, 'no question repeats the three counts of a widget leaf or an example');
});

test('s3-leaf-area: figures do not print the answer to their question', () => {
  const plain = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)</g)].map((t) => t[1]).join(' | ');
  assert.doesNotMatch(plain(lesson.steps.hook.figure.svg) + lesson.steps.hook.scenario.vi + lesson.steps.hook.figure.alt.vi, /\d/, 'hook: no numbers before the guess');
  const p1 = lesson.steps.practice.questions[0];
  assert.doesNotMatch(plain(p1.figure.svg), /\d/, 'p1: the child counts the squares');
  assert.doesNotMatch(p1.figure.alt.vi + p1.figure.alt.en, /\b(18|10 ô|8 ô)\b/);
  assert.doesNotMatch(plain(lesson.steps.practice.questions[1].figure.svg), /\b(19|15|18)\b/);
});

function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': &amp;amp; hiện thành chữ &amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const m = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {   // translate / scale / rotate, theo thứ tự viết
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [];
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a));
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;   // khung xoay không phải khung chữ
      const p = at(m, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(m, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a));
      const k = Math.hypot(m[0], m[1]), fs = numOf(a, 'font-size', 18), isEn = /\bclass="[^"]*\ben\b/.test(a);
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = numOf(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y += numOf(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, numOf(s.a, 'x', numOf(a, 'x', 0)), y);
        texts.push({ txt, x: p[0], y: p[1], fs: fs * k, isEn, bi: top.bi, anchor: attr(a, 'text-anchor') || 'start' });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);   // chỉ bỏ nền phủ hết khung
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && !t.isEn), ens = texts.filter((t) => t.bi === id && t.isEn);
    if (!vis.length || !ens.length) continue;
    const v = vis[vis.length - 1], e = ens[0];
    if (Math.abs(v.x - e.x) < 40) assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ' VI/EN gap ' + (e.y - v.y) + ' < 1.1 x ' + v.fs + ' "' + e.txt + '"');
  }
  texts.forEach(({ txt, x, y, fs, anchor, isEn }) => {
    const min = isEn ? 18 : W < 400 ? 28 : 22;   // EN >= 18; VI >= 22 ở khung 400, >= 28 trong ô 200
    assert.ok(fs >= min - 1e-6, where + ' font-size ' + fs + ' < ' + min + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    assert.ok(y - 0.8 * fs >= 2 && y + 0.25 * fs <= +vb[2] - 2, where + ' canvas overflow (vertical) "' + txt + '" y=' + y.toFixed(1) + ' H=' + vb[2]);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 8 && right <= box.x + box.w - 8,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
      assert.ok(y + 0.25 * fs <= box.y + box.h - 2, where + ' box bottom "' + txt + '" y=' + y.toFixed(1) + ' in box to ' + (box.y + box.h));
    }
  });
}

test('s3-leaf-area: version 2 and Grade 3 Rule 91 SVG (width, sizes, edges, boxes, VI/EN gap) + negative self-tests', () => {
  assert.equal(lesson.version, 2);
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') { figs.push([trail, v.svg]); assert.ok(v.alt && v.alt.vi && v.alt.en, trail + ' alt'); }
    Object.keys(v).forEach((k) => { if (k !== 'svg') walk(v[k], trail + '.' + k); });
  })(lesson.steps, '');
  assert.equal(figs.length, 11);
  figs.forEach(([name, svg]) => checkSvgTextBounds(svg, name));
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="22">Rừng</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Forest</text></g>';
  // nhãn hợp lệ phải qua, để biết các ca dưới trượt đúng vì lỗi đã cài
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgTextBounds(svg(w, inner), 'neg'), re);
  bad(400, '<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="22">Chuỗi chữ rất dài</text>', /box overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="190" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /box overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="22">Tràn mép</text>', /canvas overflow/);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="22">Rừng xanh</text></g></g>', /canvas overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="130" y="78" text-anchor="middle" font-size="22">Chạm đáy</text>', /box bottom/);
  bad(400, '<text x="200" y="117" text-anchor="middle" font-size="22">Chạm đáy</text>', /vertical/);
  bad(400, pair(17, 65), /font-size 17 < 18/);
  bad(400, pair(18, 63), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="22">Rừng</text></g>', /font-size 11 < 22/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="22">Rừng</text>', /font-size 22 < 28/);
  bad(480, '<text x="200" y="56" text-anchor="middle" font-size="22">Rừng</text>', /width 480/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="22">Cơm &amp;amp; rau</text>', /amp/);
});

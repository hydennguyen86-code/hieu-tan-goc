'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-electromagnet-turns';
const W = ID + '/coil-lab';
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

test('p7-electromagnet-turns: deterministic model clips, ratio and check', () => {
  assert.equal(m.clips(20), 4);
  assert.equal(m.clips(40), 8);
  assert.equal(m.clips(60), 12);
  assert.equal(m.clips(80), 14); // saturation below 16
  assert.equal(m.ratio(20, 4), 0.2);
  assert.equal(m.ratio(40, 8), 0.2);
  assert.equal(m.ratio(60, 12), 0.2);
  assert.ok(m.ratio(80, 14) < 0.2);
  assert.equal(m.check({ kind: 'ratio', turns: 40 }, 0.2), true);
  assert.equal(m.check({ kind: 'clips', turns: 35 }, 7), true);
  assert.equal(m.check({ kind: 'compare', a: 20, b: 40 }, 'same'), true);
  assert.equal(m.check({ kind: 'compare', a: 20, b: 40 }, 'double'), false);
});

test('p7-electromagnet-turns: recompute numeric answers, safety callout and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'p7et-p2').answer, 0.2 * 50);
  assert.equal(pq.find((q) => q.id === 'p7et-p4').answer, 6 / 0.2);
  assert.equal(aq.find((q) => q.id === 'p7et-a1').answer, 0.4 * 60);
  assert.equal(aq.find((q) => q.id === 'p7et-a2').answer, 10 / 0.4);

  const warn = lesson.steps.why.blocks.find((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn && /pin/i.test(warn.text.vi) && /ổ cắm/i.test(warn.text.vi));
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p7-electromagnet'));
  assert.ok(linked.includes('m7-proportional'));
});

test('p7-electromagnet-turns: widget runs in fake DOM and ticks all 4 explore tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-turns'] === '40')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-turns'] === '80')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-k'] === 'same')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-c35'] === '7')[0].click();

  assert.equal(done['try-linear'], true);
  assert.equal(done['try-sat'], true);
  assert.equal(done['check-k'], true);
  assert.equal(done['check-50'], true);
});

test('p7-electromagnet-turns: version bumped, no OLM.VN tag in titles, and Rule 91 SVG box-fit', () => {
  assert.equal(lesson.version, 2);
  lesson.videos.forEach((v) => {
    assert.doesNotMatch(v.title.vi + ' ' + v.title.en, /OLM\.VN/i);
  });

  function checkBoxFit(svg) {
    const rects = [], bad = [];
    const num = (s, k) => { const m2 = s.match(new RegExp(k + '="([\\d.]+)"')); return m2 ? +m2[1] : NaN; };
    for (const r of svg.matchAll(/<rect\b([^>]*?)\/?>/g)) {
      const x = num(r[1], 'x'), y = num(r[1], 'y'), w = num(r[1], 'width'), h = num(r[1], 'height');
      if (!isNaN(w) && !isNaN(h) && w < 395 && h < 240) rects.push({ x: isNaN(x) ? 0 : x, y: isNaN(y) ? 0 : y, w, h });
    }
    for (const t of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = t[1], txt = t[2].replace(/<[^>]+>/g, '').trim();
      const x = num(a, 'x'), y = num(a, 'y'), fs = num(a, 'font-size');
      const isEn = /class="[^"]*\ben\b/.test(a);
      if (!txt || isNaN(x) || isNaN(y) || isNaN(fs)) continue;
      if (!isEn) assert.ok(fs >= 18, 'font-size < 18: ' + txt);
      const boxes = rects.filter((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h + 4);
      if (!boxes.length) continue;
      const box = boxes.sort((u, v) => u.w * u.h - v.w * v.h)[0];
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= box.w - 16) bad.push({ txt, est, lim: box.w - 16 });
    }
    return bad;
  }

  const svgs = [];
  (function walk(o) {
    if (typeof o === 'string') { if (o.startsWith('<svg')) svgs.push(o); return; }
    if (Array.isArray(o)) { o.forEach(walk); return; }
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k]));
  })(lesson);
  assert.ok(svgs.length >= 8);
  svgs.forEach((svg, i) => assert.deepEqual(checkBoxFit(svg), [], 'SVG overflow at index ' + i));

  // Negative self-test: synthetic overflowing box must be caught
  const synthetic = '<svg viewBox="0 0 400 200"><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="20">Overflowing label</text></svg>';
  assert.ok(checkBoxFit(synthetic).length > 0, 'negative self-test must catch overflowing SVG text');
});

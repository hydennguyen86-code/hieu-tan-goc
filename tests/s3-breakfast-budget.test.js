'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-breakfast-budget';
const W = 's3-breakfast-budget/tray-shop';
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

test('s3-breakfast-budget: model computes totals, change, and 3 nutrient groups', () => {
  assert.equal(m.total(['xoi', 'sua', 'chuoi']), 25000);
  assert.equal(m.change(30000, ['xoi', 'sua', 'chuoi']), 5000);
  assert.equal(m.groupsCovered(['xoi', 'sua', 'chuoi']).balanced, true);
  assert.equal(m.groupsCovered(['nuoc-ngot', 'bim-bim']).balanced, false);
  assert.equal(m.total(['xoi', 'banh-mi', 'sua', 'chuoi']), 39000);
  assert.equal(m.change(30000, ['xoi', 'banh-mi', 'sua', 'chuoi']), -9000);
  assert.equal(m.check('check-total', 25000), true);
  assert.equal(m.check('check-change', 5000), true);
});

test('s3-breakfast-budget: numeric step answers and cross-subject links match', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3bb-p2').answer, 15000 + 8000 + 5000);
  assert.equal(pq.find((q) => q.id === 's3bb-p4').answer, 30000 - (15000 + 8000));
  assert.equal(aq.find((q) => q.id === 's3bb-a1').answer, 18000 + 6000 + 5000);
  assert.equal(aq.find((q) => q.id === 's3bb-a2').answer, 50000 - 29000);
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-digestion'));
  assert.ok(linked.includes('m3-money'));
});

test('s3-breakfast-budget: widget unlocks all 4 tasks via DOM clicks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const host = doc.createElement('div');
  const done = {};
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const clickAttr = (attr, val) => {
    const btn = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs[attr] === val)[0];
    assert.ok(btn, `button ${attr}=${val} should exist`);
    btn.click();
  };

  clickAttr('data-item', 'sua');
  clickAttr('data-item', 'chuoi');
  assert.equal(done['pick-balanced'], true);

  clickAttr('data-item', 'banh-mi');
  assert.equal(done['try-over'], true);

  clickAttr('data-q1', '25000');
  assert.equal(done['check-total'], true);

  clickAttr('data-q2', '5000');
  assert.equal(done['check-change'], true);
});

test('s3-breakfast-budget: version >= 2 and Rule 91 SVG text fits boxes', () => {
  assert.equal(lesson.version, 2);
  function checkSvg(svg) {
    const num = (s, k) => {
      const m = s.match(new RegExp(k + '="([\\d.]+)"'));
      return m ? +m[1] : null;
    };
    const rects = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => ({
      x: num(m[1], 'x') || 0, y: num(m[1], 'y') || 0,
      w: num(m[1], 'width') || 0, h: num(m[1], 'height') || 0
    })).filter((r) => r.w > 0 && r.w < 380 && r.h > 10);
    const bad = [];
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const x = num(m[1], 'x'), y = num(m[1], 'y');
      const fs = num(m[1], 'font-size') || 16;
      const isEn = /class="[^"]*\ben\b/.test(m[1]) || /<tspan[^>]*class="[^"]*\ben\b/.test(m[2]);
      const raw = m[2].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (x == null || y == null || !raw) continue;
      const boxes = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 8)
        .sort((a, b) => a.w * a.h - b.w * b.h);
      if (!boxes.length) continue;
      const est = raw.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= boxes[0].w - 16) bad.push({ raw, fs, w: boxes[0].w, est });
    }
    return bad;
  }
  const badSynth = checkSvg('<svg viewBox="0 0 400 200"><rect x="10" y="10" width="80" height="40"/><text x="50" y="36" font-size="20">Nhãn quá dài tràn khung</text></svg>');
  assert.ok(badSynth.length > 0, 'negative self-test must catch overflowing box');
  const svgs = [];
  (function walk(o) {
    if (!o) return;
    if (typeof o === 'string') { if (o.includes('<svg')) svgs.push(o); return; }
    if (Array.isArray(o)) o.forEach(walk);
    else if (typeof o === 'object') Object.values(o).forEach(walk);
  })(lesson);
  assert.ok(svgs.length > 0);
  for (const s of svgs) assert.deepEqual(checkSvg(s), []);
});

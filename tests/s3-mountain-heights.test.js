'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-mountain-heights';
const W = 's3-mountain-heights/height-ruler';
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

test('s3-mountain-heights: model returns real heights, ordering, and rounding', () => {
  assert.equal(m.heightOf('hill'), 140);
  assert.equal(m.heightOf('baden'), 986);
  assert.equal(m.heightOf('bavi'), 1296);
  assert.equal(m.heightOf('fansipan'), 3147);
  assert.deepEqual(m.order(['fansipan', 'hill', 'bavi', 'baden']), ['hill', 'baden', 'bavi', 'fansipan']);
  assert.equal(m.round100(986), 1000);
  assert.equal(m.round100(3147), 3100);
  assert.equal(m.check('check-order', 'fansipan,bavi,baden,hill'), true);
  assert.equal(m.check('check-order', 'fansipan,baden,bavi,hill'), false);
  assert.equal(m.check('check-round', 1000), true);
});

test('s3-mountain-heights: numeric step answers and cross-subject links match', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3mh-p2').answer, m.round100(3147));
  assert.equal(pq.find((q) => q.id === 's3mh-p4').answer, 1296 - 986);
  assert.equal(aq.find((q) => q.id === 's3mh-a1').answer, 2985 - 837);
  assert.equal(aq.find((q) => q.id === 's3mh-a2').answer, m.round100(2985));
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-landforms'));
  assert.ok(linked.includes('m3-numbers-100000'));
});

test('s3-mountain-heights: widget unlocks all 4 tasks via DOM clicks', () => {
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

  clickAttr('data-place', 'hill');
  assert.equal(done['place-hill'], true);

  clickAttr('data-place', 'fansipan');
  assert.equal(done['place-peak'], true);

  clickAttr('data-q1', 'fansipan,bavi,baden,hill');
  assert.equal(done['check-order'], true);

  clickAttr('data-q2', '1000');
  assert.equal(done['check-round'], true);
});

test('s3-mountain-heights: version >= 2 and SVG text fits enclosing boxes (Rule 91)', () => {
  assert.ok(lesson.version >= 2, 'version should be bumped to >= 2');
  function attr(tag, k) {
    const m = tag.match(new RegExp(k + '="([\\d.]+)"'));
    return m ? Number(m[1]) : null;
  }
  function checkSvg(svg) {
    const rects = [];
    const rr = /<rect\b[^>]*>/g;
    let rm;
    while ((rm = rr.exec(svg))) {
      const x = attr(rm[0], 'x') || 0, y = attr(rm[0], 'y') || 0;
      const w = attr(rm[0], 'width'), h = attr(rm[0], 'height');
      if (w && h) rects.push({ x, y, w, h });
    }
    const overflows = [];
    const tr = /<text\b([^>]*)>([\s\S]*?)<\/text>/g;
    let tm;
    while ((tm = tr.exec(svg))) {
      const attrs = tm[1];
      const txt = tm[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
      if (!txt) continue;
      const x = attr(attrs, 'x'), y = attr(attrs, 'y'), fs = attr(attrs, 'font-size') || 18;
      const isEn = /class="[^"]*\ben\b/.test(attrs);
      if (x == null || y == null) continue;
      const enc = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h && r.w < 395);
      if (!enc.length) continue;
      enc.sort((a, b) => (a.w * a.h) - (b.w * b.h));
      const box = enc[0];
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= box.w - 16) overflows.push({ txt, est, lim: box.w - 16 });
    }
    return overflows;
  }
  const synth = '<svg viewBox="0 0 400 200"><rect x="10" y="10" width="80" height="60"/><text x="50" y="45" font-size="20">Overflowing label</text></svg>';
  assert.ok(checkSvg(synth).length > 0, 'negative self-test must catch overflowing SVG text');

  const svgs = [];
  (function walk(v) {
    if (!v) return;
    if (typeof v === 'string' && v.includes('<svg')) svgs.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k]));
  })(lesson);
  for (const s of svgs) {
    const bad = checkSvg(s);
    assert.deepEqual(bad, [], 'SVG text overflow detected: ' + JSON.stringify(bad));
  }
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b7-fish-tank';
const W = ID + '/tank-lab';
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

test('b7-fish-tank: pure model volumeL, surfaceDm2, maxFish and check', () => {
  assert.equal(m.volumeL(5, 3, 3), 45);
  assert.equal(m.volumeL(6, 3, 3), 54);
  assert.equal(m.volumeL(8, 5, 3.5), 140);
  assert.equal(m.surfaceDm2(5, 3), 15);
  assert.equal(m.surfaceDm2(8, 5), 40);
  assert.equal(m.maxFish(45), 9);
  assert.equal(m.check({ kind: 'volume', l: 5, w: 3, h: 3 }, 45), true);
  assert.equal(m.check({ kind: 'wider', a: { l: 6, w: 3 }, b: { l: 3, w: 3 } }, 'a'), true);
});

test('b7-fish-tank: recompute numeric answers, figure numbers and cross-subject links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'b7ft-p2').answer, m.volumeL(6, 3, 3));
  assert.equal(pq.find((q) => q.id === 'b7ft-p4').answer, m.maxFish(45));
  assert.equal(aq.find((q) => q.id === 'b7ft-a1').answer, m.volumeL(8, 5, 3.5));
  assert.equal(aq.find((q) => q.id === 'b7ft-a2').answer, m.surfaceDm2(8, 5));

  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('80 × 50 cm') && applySvg.includes('45 cm') && applySvg.includes('35 cm'));
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b7-animal-exchange'));
  assert.ok(linked.includes('m7-prisms'));
});

test('b7-fish-tank: widget runs in fake DOM and ticks all 4 explore tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-dim'] === 'l-5')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-dim'] === 'l-6')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-vol'] === '45')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-surf'] === 'a')[0].click();

  assert.equal(done['set-45l'], true);
  assert.equal(done['widen-surface'], true);
  assert.equal(done['check-vol'], true);
  assert.equal(done['check-surf'], true);
});

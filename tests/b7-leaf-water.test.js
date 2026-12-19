'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b7-leaf-water';
const W = 'b7-leaf-water/leaf-bag';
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

test('b7-leaf-water: model computes transpiration volume and proportion', () => {
  assert.equal(m.waterMl(10, true), 5);
  assert.equal(m.waterMl(20, true), 10);
  assert.equal(m.waterMl(10, false), 2);
  assert.equal(m.solveProportion(5, 10, 24), 12);
  assert.equal(m.solveProportion(10, 5, 18), 36);
  assert.equal(m.solveProportion(9, 15, 35), 21);
  assert.equal(m.check('check-prop', 12), true);
  assert.equal(m.check('check-limit', 'shade'), true);
});

test('b7-leaf-water: numeric step answers and cross-subject links match', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'b7lw-p2').answer, (5 * 24) / 10);
  assert.equal(pq.find((q) => q.id === 'b7lw-p4').answer, (10 * 18) / 5);
  assert.equal(aq.find((q) => q.id === 'b7lw-a1').answer, (9 * 35) / 15);
  assert.equal(aq.find((q) => q.id === 'b7lw-a2').answer, (9 * 35) / 15 - 7);
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b7-plant-transport'));
  assert.ok(linked.includes('m7-proportion'));
});

test('b7-leaf-water: widget unlocks all 4 tasks via DOM clicks', () => {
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

  clickAttr('data-leaves', '20');
  assert.equal(done['try-sunny'], true);

  clickAttr('data-env', 'toggle');
  assert.equal(done['try-shade'], true);

  clickAttr('data-q1', '12');
  assert.equal(done['check-prop'], true);

  clickAttr('data-q2', 'shade');
  assert.equal(done['check-limit'], true);
});

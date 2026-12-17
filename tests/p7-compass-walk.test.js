'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-compass-walk';
const W = 'p7-compass-walk/trail-map';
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

test('p7-compass-walk: model checks triangle inequality, path length, and compass interference', () => {
  assert.equal(m.isTriangle(400, 350, 520), true);
  assert.equal(m.isTriangle(200, 300, 600), false);
  assert.equal(m.isTriangle(200, 300, 500), false);
  assert.equal(m.pathLength([400, 350]), 750);
  assert.equal(m.needleOk(false), true);
  assert.equal(m.needleOk(true), false);
  assert.equal(m.check('check-tri', 'no'), true);
  assert.equal(m.check('check-short', 'shorter'), true);
});

test('p7-compass-walk: numeric step answers and cross-subject links match', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'p7cw-p2').answer, 400 + 350 - 520);
  assert.equal(pq.find((q) => q.id === 'p7cw-p4').answer, 450 - 300);
  assert.equal(aq.find((q) => q.id === 'p7cw-a1').answer, 600 + 450);
  assert.equal(aq.find((q) => q.id === 'p7cw-a2').answer, 600 + 450 - 800);
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p7-magnet'));
  assert.ok(linked.includes('m7-triangle-sides'));
});

test('p7-compass-walk: widget unlocks all 4 tasks via DOM clicks', () => {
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

  clickAttr('data-iron', 'toggle');
  assert.equal(done['test-iron'], true);

  clickAttr('data-route', 'r2');
  assert.equal(done['compare-path'], true);

  clickAttr('data-q1', 'no');
  assert.equal(done['check-tri'], true);

  clickAttr('data-q2', 'shorter');
  assert.equal(done['check-short'], true);
});

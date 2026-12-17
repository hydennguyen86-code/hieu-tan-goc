'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm9-cube-roots';
const W = ID + '/cube-builder';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; this.hidden = false; }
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
function mountWidget() {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });
  return { host, done };
}

test('m9-cube-roots: pure model cube, cbrt, isPerfectCube, check', () => {
  assert.equal(m.cube(3), 27);
  assert.equal(m.cube(-4), -64);
  assert.equal(m.cbrt(27), 3);
  assert.equal(m.cbrt(-8), -2);
  assert.equal(m.cbrt(-64), -4);
  assert.equal(m.cbrt(0), 0);
  assert.equal(m.isPerfectCube(125), true);
  assert.equal(m.isPerfectCube(-27), true);
  assert.equal(m.isPerfectCube(20), false);
  assert.equal(m.check(-27).root, -3);
  assert.equal(m.check(-27).ok, true);
  assert.equal(m.check(20).exact, false);
  assert.equal(m.check(20).ok, true);
});

test('m9-cube-roots: independently recompute lesson answers', () => {
  assert.equal(Math.cbrt(27), 3);
  assert.equal(lesson.steps.hook.answer, 0);

  const pq = lesson.steps.practice.questions;
  const p2 = pq.find((q) => q.id === 'm9cr-p2');
  assert.equal(Math.cbrt(125) + Math.cbrt(-8), p2.answer);

  const p4 = pq.find((q) => q.id === 'm9cr-p4');
  assert.equal(Math.cbrt(2 * (-9) - 9), p4.answer);

  const aq = lesson.steps.apply.questions;
  const a1 = aq.find((q) => q.id === 'm9cr-a1');
  assert.equal(Math.cbrt(64), a1.answer);
  assert.equal(Math.cbrt(216) / Math.cbrt(27), 2);
  assert.ok(7 ** 3 < 500 && 500 < 8 ** 3);
});

test('m9-cube-roots: SVG number-line coordinates for −2 and 2', () => {
  const chain1 = lesson.steps.why.blocks.find((b) => b.type === 'chain');
  const nlSvg = chain1.items[1].svg;
  /* x0 = 40, u = 40, v = -4..4 -> -2 at 40 + 2*40 = 120, +2 at 40 + 6*40 = 280 */
  assert.ok(nlSvg.includes('cx="120"'), '∛(−8) = −2 dot at x=120');
  assert.ok(nlSvg.includes('cx="280"'), '∛8 = 2 dot at x=280');
});

test('m9-cube-roots: widget runs in fake DOM and ticks all explore tasks', () => {
  const { host, done } = mountWidget();
  assert.equal(done['build-3'], true);

  const btn4 = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === '4')[0];
  btn4.click();
  assert.equal(done['build-other'], true);

  const btnFind = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === 'find')[0];
  btnFind.click();
  const btnNeg = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === '-8')[0];
  btnNeg.click();
  assert.equal(done['find-neg'], true);

  const btn20 = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === '20')[0];
  btn20.click();
  assert.equal(done['find-noncube'], true);
});

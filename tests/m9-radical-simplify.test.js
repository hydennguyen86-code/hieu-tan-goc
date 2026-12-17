'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm9-radical-simplify';
const W = ID + '/step-simplifier';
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

test('m9-radical-simplify: pure model functions', () => {
  assert.equal(m.largestSquareFactor(12), 2);
  assert.equal(m.largestSquareFactor(72), 6);
  assert.equal(m.largestSquareFactor(75), 5);
  assert.equal(m.largestSquareFactor(7), 1);
  assert.equal(m.largestSquareFactor(-4), null);

  const o12 = m.outside(12);
  assert.equal(o12.out, 2);
  assert.equal(o12.inside, 3);
  assert.ok(Math.abs(o12.value - 2 * Math.sqrt(3)) < 1e-9);

  const r1 = m.rationalize(1, 2, 0);
  assert.equal(r1.denom, 2);
  assert.ok(Math.abs(r1.valueBefore - r1.valueAfter) < 1e-9);

  const r3 = m.rationalize(1, 3, -1);
  assert.equal(r3.denom, 2);
  assert.ok(Math.abs(r3.valueBefore - r3.valueAfter) < 1e-9);

  assert.equal(m.check({ type: 'outside', n: 48 }).ok, true);
  assert.equal(m.check({ type: 'rat', num: 2, a: 5, b: 1 }).ok, true);
});

test('m9-radical-simplify: independently recompute lesson answers', () => {
  /* Hook: 3√2 = √18 > √12 = 2√3 */
  assert.ok(3 * Math.sqrt(2) > 2 * Math.sqrt(3));
  assert.equal(lesson.steps.hook.answer, 0);

  /* Practice numeric */
  const pq = lesson.steps.practice.questions;
  const p2 = pq.find((q) => q.id === 'm9rs-p2');
  assert.ok(Math.abs(Math.sqrt(75) - p2.answer * Math.sqrt(3)) < 1e-9);

  const p4 = pq.find((q) => q.id === 'm9rs-p4');
  assert.ok(Math.abs(Math.sqrt(20) + Math.sqrt(45) - Math.sqrt(5) - p4.answer * Math.sqrt(5)) < 1e-9);

  /* Connect: 1/(√5 - 2) = √5 + 2 */
  assert.ok(Math.abs(1 / (Math.sqrt(5) - 2) - (Math.sqrt(5) + 2)) < 1e-9);

  /* Apply: √18 + √8 = 5√2; 4√50 - 4√32 = 4√2; 10/√2 = 5√2 */
  assert.ok(Math.abs(Math.sqrt(18) + Math.sqrt(8) - 5 * Math.sqrt(2)) < 1e-9);
  assert.ok(Math.abs(4 * Math.sqrt(50) - 4 * Math.sqrt(32) - 4 * Math.sqrt(2)) < 1e-9);
  assert.ok(Math.abs(10 / Math.sqrt(2) - 5 * Math.sqrt(2)) < 1e-9);
});

test('m9-radical-simplify: SVG number-line coordinates', () => {
  const chain1 = lesson.steps.why.blocks.find((b) => b.type === 'chain');
  const nlSvg = chain1.items[1].svg;
  const x12 = Math.round((40 + 64 * Math.sqrt(12)) * 10) / 10;
  const x18 = Math.round((40 + 64 * Math.sqrt(18)) * 10) / 10;
  assert.ok(nlSvg.includes('cx="' + x12 + '"'), '2√3 = √12 at exact x');
  assert.ok(nlSvg.includes('cx="' + x18 + '"'), '3√2 = √18 at exact x');
});

test('m9-radical-simplify: widget runs in fake DOM and ticks all explore tasks', () => {
  const { host, done } = mountWidget();
  const nextBtn = () => findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-role'] === 'next-step')[0];
  nextBtn().click();
  nextBtn().click();
  assert.equal(done['out-step'], true);

  const btn45 = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === '45')[0];
  btn45.click();
  nextBtn().click();
  nextBtn().click();
  assert.equal(done['out-second'], true);

  const btnRat = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === 'rat')[0];
  btnRat.click();
  nextBtn().click();
  nextBtn().click();
  assert.equal(done['rat-simple'], true);

  const btnConj = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === 'r3')[0];
  btnConj.click();
  nextBtn().click();
  nextBtn().click();
  assert.equal(done['rat-conj'], true);
});

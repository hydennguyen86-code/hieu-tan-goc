'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm9-sqrt-mul-div';
const W = ID + '/root-calc';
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

test('m9-sqrt-mul-div: pure model math and domain checks', () => {
  assert.equal(m.sqrt(36), 6);
  assert.equal(m.sqrt(-4), null);

  const p1 = m.productRule(4, 9);
  assert.equal(p1.lhs, 6);
  assert.equal(p1.rhs, 6);
  assert.equal(p1.equal, true);
  assert.equal(p1.defined.both, true);

  const p2 = m.productRule(2, 8);
  assert.equal(p2.lhs, 4);
  assert.equal(p2.equal, true);

  const pNeg = m.productRule(-4, -9);
  assert.equal(pNeg.lhs, 6);
  assert.equal(pNeg.rhs, null);
  assert.equal(pNeg.defined.lhs, true);
  assert.equal(pNeg.defined.rhs, false);
  assert.equal(pNeg.equal, false);

  const q1 = m.quotientRule(50, 2);
  assert.equal(q1.lhs, 5);
  assert.equal(q1.rhs, 5);
  assert.equal(q1.equal, true);

  const qZero = m.quotientRule(9, 0);
  assert.equal(qZero.defined.lhs, false);
  assert.equal(qZero.defined.rhs, false);
  assert.equal(qZero.equal, false);

  const qNeg = m.quotientRule(-16, -4);
  assert.equal(qNeg.lhs, 2);
  assert.equal(qNeg.rhs, null);
  assert.equal(qNeg.defined.lhs, true);
  assert.equal(qNeg.defined.rhs, false);
});

test('m9-sqrt-mul-div: independently recompute every lesson answer', () => {
  assert.equal(Math.sqrt(4 * 9), 6);
  assert.equal(lesson.steps.hook.answer, 0);

  const checks = lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  const c1 = checks.find((q) => q.id === 'm9sm-c1');
  assert.equal(Math.sqrt(2 * 18), 6);
  assert.equal(c1.options.find((o) => o.correct).text.vi, '6');

  const pq = lesson.steps.practice.questions;
  const p2 = pq.find((q) => q.id === 'm9sm-p2');
  assert.equal(Math.sqrt(0.25 * 64), p2.answer);
  const p4 = pq.find((q) => q.id === 'm9sm-p4');
  assert.equal(Math.sqrt(72 / 2), p4.answer);
  const p6 = pq.find((q) => q.id === 'm9sm-p6');
  assert.equal(0.5 * Math.sqrt(6 * 24), 6);
  assert.equal(p6.options.find((o) => o.correct).text.vi, '6 cm²');

  const aq = lesson.steps.apply.questions;
  assert.equal(Math.sqrt(16 * 25), 20);
  const a2 = aq.find((q) => q.id === 'm9sm-a2');
  assert.equal(Math.sqrt(144 / 9), a2.answer);
  assert.equal(Math.sqrt(50 / 2), 5);
});

test('m9-sqrt-mul-div: SVG geometry and number-line coordinates', () => {
  const hookSvg = lesson.steps.hook.figure.svg;
  assert.match(hookSvg, /width="126" height="56"/);
  assert.match(hookSvg, /width="84" height="84"/);

  const chain1 = lesson.steps.why.blocks.find((b) => b.type === 'chain');
  const nlSvg = chain1.items[1].svg;
  const expectedR2 = Math.round((40 + 64 * Math.SQRT2) * 10) / 10;
  const expectedR8 = Math.round((40 + 64 * Math.sqrt(8)) * 10) / 10;
  assert.ok(nlSvg.includes('cx="' + expectedR2 + '"'), '√2 dot at exact x');
  assert.ok(nlSvg.includes('cx="' + expectedR8 + '"'), '√8 dot at exact x');
  assert.ok(nlSvg.includes('cx="296"'), '√16 = 4 dot at exact x');
});

test('m9-sqrt-mul-div: widget runs in fake DOM and ticks all explore tasks', () => {
  const { host, done } = mountWidget();
  assert.equal(done['mul-split'], true);

  const btnA2 = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === '2')[0];
  const btnB8 = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === '8')[1];
  btnA2.click();
  btnB8.click();
  assert.equal(done['mul-join'], true);

  const btnDiv = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === 'div')[0];
  btnDiv.click();
  assert.equal(done['div-rule'], true);

  const btnNeg = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-role'] === 'try-neg')[0];
  btnNeg.click();
  assert.equal(done['neg-trap'], true);
});

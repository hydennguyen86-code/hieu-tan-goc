'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-trip-expression';
const W = ID + '/trip-stages';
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

test('p7-trip-expression: pure model dist, total, avgSpeed and check', () => {
  assert.equal(m.dist(12, 0.8), 9.6);
  assert.equal(m.dist(5, 0.2), 1);
  const tot = m.total([{ v: 12, t: 0.8 }, { v: 5, t: 0.2 }]); assert.equal(tot.s, 10.6); assert.equal(tot.t, 1);
  assert.equal(m.avgSpeed([{ v: 12, t: 0.8 }, { v: 5, t: 0.2 }]), 10.6);
  assert.equal(m.avgSpeed([{ v: 40, t: 1.5 }, { v: 12, t: 0.5 }]), 33);
  assert.equal(m.check({ kind: 'eval', v: 18, t: 0.5 }, 10), true);
  assert.equal(m.check({ kind: 'eval', v: 18, t: 0.5 }, 9), false);
  assert.equal(m.check({ kind: 'avg', v: 12, t: 0.8 }, 10.6), true);
  assert.equal(m.check({ kind: 'avg', v: 12, t: 0.8 }, 8.5), false);
});

test('p7-trip-expression: recompute numeric answers, figure numbers and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'p7te-p2').answer, m.total([{ v: 16, t: 0.75 }, { v: 10, t: 0.3 }]).s);
  assert.equal(pq.find((q) => q.id === 'p7te-p4').answer, m.total([{ v: 15, t: 0.5 }, { v: 15, t: 0.7 }]).s);
  assert.equal(aq.find((q) => q.id === 'p7te-a1').answer, m.total([{ v: 40, t: 1.5 }, { v: 12, t: 0.5 }]).s);
  assert.equal(aq.find((q) => q.id === 'p7te-a2').answer, m.avgSpeed([{ v: 40, t: 1.5 }, { v: 12, t: 0.5 }]));
  // Average speed is only total distance / total moving time under the stated no-waiting assumption
  assert.match(aq.find((q) => q.id === 'p7te-a2').prompt.vi, /không có thời gian chờ/);
  assert.match(aq.find((q) => q.id === 'p7te-a2').prompt.en, /no waiting time/);

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('15 km/h') && hookSvg.includes('0,8 h') && hookSvg.includes('5 km/h') && hookSvg.includes('12 phút'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('40 km/h') && applySvg.includes('1 h 30 ph') && applySvg.includes('w km/h') && applySvg.includes('30 phút'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p7-speed'));
  assert.ok(linked.includes('m7-algebraic-expressions'));
});

test('p7-trip-expression: widget runs in fake DOM, hides answers at start, SVG font >= 18, ticks all 4 tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 4);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, 'widget SVG font-size >= 18'));

  // Rule 31 & 34: initial readout must not leak 10 km or 10.6 km/h
  const readout = findAll(host, (n) => n.className === 'p7te-card')[0];
  assert.ok(!readout.textContent.includes('10 km'), 'must not leak 10 km before check-eval');
  assert.ok(!readout.textContent.includes('10,6'), 'must not leak 10,6 km/h before check-avg');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-v'] === '18')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-t'] === '0.5')[0].click();
  assert.ok(!readout.textContent.includes('10 km'), 'must still hide 10 km at (18, 0.5) before solving Task 1');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-v'] === '12')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-t'] === '0.8')[0].click();
  assert.ok(!readout.textContent.includes('10,6'), 'must still hide 10,6 at (12, 0.8) before solving Task 2');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '10')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === '10.6')[0].click();

  assert.equal(done['try-v'], true);
  assert.equal(done['try-t'], true);
  assert.equal(done['check-eval'], true);
  assert.equal(done['check-avg'], true);
});

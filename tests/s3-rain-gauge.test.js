'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-rain-gauge';
const W = ID + '/rain-gauge';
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
  keydown(key) { (this.listeners.keydown || []).forEach((f) => f({ key, target: this, preventDefault() {} })); }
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

test('s3-rain-gauge: pure model weekTotal, wettest, diff and check', () => {
  assert.equal(m.weekTotal(m.days), 70);
  assert.equal(m.wettest(m.days).id, 'T6');
  assert.equal(m.wettest(m.days).mm, 25);
  assert.equal(m.diff(25, 18), 7);
  assert.equal(m.check({ kind: 'wettest' }, 'T6'), true);
  assert.equal(m.check({ kind: 'wettest' }, 'T4'), false);
  assert.equal(m.check({ kind: 'sum3', days: ['T4', 'T5', 'T6'] }, 55), true);
  assert.equal(m.check({ kind: 'sum3', days: ['T4', 'T5', 'T6'] }, 45), false);
});

test('s3-rain-gauge: recompute numeric answers, verify SVG water heights (Rule 45) and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3rg-p2').answer, 13 + 24);
  assert.equal(pq.find((q) => q.id === 's3rg-p4').answer, m.diff(36, 19));
  const week2 = [8, 14, 0, 22, 10, 6, 0].map((mm) => ({ mm }));
  assert.equal(aq.find((q) => q.id === 's3rg-a1').answer, m.weekTotal(week2));
  assert.equal(aq.find((q) => q.id === 's3rg-a2').answer, m.diff(22, 8));

  // figHook shows the jars before the rain (rule 51)
  const hookSvg = lesson.steps.hook.figure.svg;
  const waters = [...hookSvg.matchAll(/<rect x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="([\d.]+)" fill="#38bdf8"/g)];
  assert.equal(waters.length, 0, 'hook draws empty jars: the equal levels are the answer, shown only in the reveal (rule 51)');

  // Verify picConnect water level aligns with 20 mm tick (y=120)
  const p1Svg = pq.find((q) => q.id === 's3rg-p1').figure.svg;
  assert.ok(p1Svg.includes('y="120" width="80" height="72" fill="#38bdf8"'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-climate-temps'));
  assert.ok(linked.includes('m3-measure'));
});

test('s3-rain-gauge: widget meets Rule 44/46, hides 55 mm before solve, ticks all 4 tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const svg = findAll(host, (n) => n.tagName === 'svg')[0];
  assert.equal(svg.attrs.role, 'group');
  const vbW = Number(svg.attrs.viewBox.split(/\s+/)[2]);
  const minFont = (14 * vbW) / 340;
  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 6);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= minFont, `font ${t.attrs['font-size']} >= ${minFont.toFixed(1)}`));

  // Rule 46: 7 interactive SVG day hit targets with transparent fill & keyboard support
  const bars = findAll(host, (n) => n.tagName === 'rect' && n.attrs.role === 'button');
  assert.equal(bars.length, 7);
  bars.forEach((b) => {
    assert.equal(b.attrs.tabindex, '0');
    assert.equal(b.attrs.fill, 'rgba(255,255,255,0.01)');
    assert.ok(b.attrs['aria-label'] && b.attrs['aria-label'].includes('/'));
  });

  const readout = findAll(host, (n) => n.className === 's3rg-card')[0];
  assert.ok(!readout.textContent.includes('55'), 'must hide 55 mm before solve');

  bars.find((b) => b.attrs['data-bar-day'] === 'T3').keydown('Enter');
  bars.find((b) => b.attrs['data-bar-day'] === 'T5').keydown(' ');
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === 'T6')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === '55')[0].click();

  assert.equal(done['try-dry'], true);
  assert.equal(done['try-wet'], true);
  assert.equal(done['check-wettest'], true);
  assert.equal(done['check-total'], true);
});

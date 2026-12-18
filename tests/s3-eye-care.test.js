'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-eye-care';
const W = ID + '/eye-desk';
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

test('s3-eye-care: pure model checks distanceOk, breaksNeeded, check', () => {
  assert.equal(m.distanceOk(15), false);
  assert.equal(m.distanceOk(25), true);
  assert.equal(m.distanceOk(28), true);
  assert.equal(m.distanceOk(30), true);
  assert.equal(m.distanceOk(42), true);
  assert.equal(m.breaksNeeded(40, 20), 1);
  assert.equal(m.breaksNeeded(60, 20), 2);
  assert.equal(m.breaksNeeded(80, 20), 3);
  assert.equal(m.check('check-dist', 28), true);
  assert.equal(m.check('check-dist', 42), true);
  assert.equal(m.check('check-dist', 15), false);
  assert.equal(m.check('check-lamp', 'left'), true);
  assert.equal(m.check('check-lamp', 'glare'), false);
});

test('s3-eye-care: widget is accessible, proportional, font >= 18, tasks independent', () => {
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
  const distBtns = findAll(svg, (n) => n.attrs['data-dist'] != null);
  assert.equal(distBtns.length, 3);
  distBtns.forEach((b) => {
    assert.equal(b.attrs.role, 'button');
    assert.equal(b.attrs.tabindex, '0');
    assert.ok(b.attrs['aria-label']);
  });
  findAll(svg, (n) => n.tagName === 'text').forEach((t) => {
    assert.ok(Number(t.attrs['font-size']) >= 18);
  });

  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  assert.ok(readout.textContent.includes('Cự li đã chọn: ?'));
  assert.ok(readout.textContent.includes('Đèn bàn đã chọn: ?'));

  // Solve lamp task FIRST: must NOT leak distance task answer (Rule 53)
  const lampBtns = findAll(host, (n) => n.attrs['data-lamp'] === 'left');
  lampBtns[0].click();
  assert.equal(done['check-lamp'], true);
  assert.ok(readout.textContent.includes('Cự li đã chọn: ?'));

  // Now solve distance task (28 cm or 42 cm both safe — Rule 60)
  distBtns.find((b) => b.attrs['data-dist'] === '28').click();
  assert.equal(done['check-dist'], true);
  assert.ok(readout.textContent.includes('Cự li đã chọn: Đạt'));
});

test('s3-eye-care: Grade-3 constraints (Rule 43), proportional why bars (Rule 42/57), links', () => {
  const raw = JSON.stringify({ summary: lesson.summary, terms: lesson.terms, steps: lesson.steps });
  assert.ok(!/[%≥≤≠]/.test(raw), 'Grade 3 must not use %, >=, <=, !=');
  const textOnly = raw.replace(/<[^>]+>/g, " ");
  assert.ok(!/\d[.,]\d/.test(textOnly), 'Grade 3 must not use decimal numbers');

  const chain = lesson.steps.why.blocks.find((b) => b.type === 'chain');
  const svg1 = chain.items[0].svg;
  const w15 = Number(svg1.match(/width="(\d+)"[^>]*data-bar="15"/)[1]);
  const w28 = Number(svg1.match(/width="(\d+)"[^>]*data-bar="28"/)[1]);
  assert.equal(w15 / 15, 8);
  assert.equal(w28 / 28, 8);

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-nervous'));
  assert.ok(linked.includes('s3-sleep-hours'));
});

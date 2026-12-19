'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b7-cutting-roots';
const W = ID + '/cutting-trays';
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

test('b7-cutting-roots: pure model rootedPct, bestTray and check', () => {
  assert.equal(m.rootedPct(17, 20), 85);
  assert.equal(m.rootedPct(11, 20), 55);
  assert.equal(m.rootedPct(7, 20), 35);
  assert.equal(m.rootedPct(2, 20), 10);
  assert.equal(m.rootedPct(18, 25), 72);
  assert.equal(m.rootedPct(20, 40), 50);
  assert.equal(m.bestTray(m.TRAYS).id, 'T1');
  assert.equal(m.bestTray([{ id: 'A', rooted: 14, total: 20 }, { id: 'B', rooted: 25, total: 50 }]).id, 'A');
  assert.equal(m.check({ kind: 'pct', rooted: 11, total: 20 }, 55), true);
  assert.equal(m.check({ kind: 'pct', rooted: 11, total: 20 }, 11), false);
});

test('b7-cutting-roots: recompute numeric answers, figure numbers and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'b7cr-p2').answer, m.rootedPct(17, 25));
  assert.equal(pq.find((q) => q.id === 'b7cr-p4').answer, m.rootedPct(17, 20) - m.rootedPct(7, 20));
  assert.equal(aq.find((q) => q.id === 'b7cr-a1').answer, m.rootedPct(18, 25));
  assert.equal(aq.find((q) => q.id === 'b7cr-a2').answer, m.rootedPct(18, 25) - m.rootedPct(20, 40));
  // Differences of two percentages are percentage points, not %
  assert.equal(pq.find((q) => q.id === 'b7cr-p4').unit.vi, 'điểm phần trăm');
  assert.equal(aq.find((q) => q.id === 'b7cr-a2').unit.en, 'percentage points');

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('17/20 (85%)') && hookSvg.includes('7/20 (35%)'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('18 / 25') && applySvg.includes('20 / 40'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b7-reproduction'));
  assert.ok(linked.includes('m7-data-problems'));
});

test('b7-cutting-roots: widget runs in fake DOM, SVG font-size >= 18, ticks all 4 explore tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 10);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, 'widget font-size >= 18'));
  assert.ok(!texts.some((t) => t.textContent.includes('55%')), 'must hide K2 55% before solving check-pct');
  const q2Btns = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2']);
  q2Btns.forEach((b) => assert.ok(!b.textContent.includes('%'), 'must not leak % on check-uneven buttons'));

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-tray'] === 'T1')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-tray'] === 'T3')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '55')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === 'A')[0].click();

  assert.equal(done['inspect-t1'], true);
  assert.equal(done['inspect-t3'], true);
  assert.equal(done['check-pct'], true);
  assert.equal(done['check-uneven'], true);
});

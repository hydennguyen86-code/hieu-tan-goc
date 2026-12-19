'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-tap-water';
const W = ID + '/water-bucket';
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

test('s3-tap-water: pure model perBrush, family, saved, fmtVol (no decimals) and check', () => {
  assert.equal(m.perBrush('tap'), 12000);
  assert.equal(m.perBrush('cup'), 250);
  assert.equal(m.family('cup', 4, 1).litres, 2);
  assert.equal(m.family('tap', 4, 1).litres, 96);
  assert.equal(m.saved(4, 1).litres, 94);
  assert.equal(m.saved(4, 7).litres, 658);
  assert.equal(m.fmtVol(500, 'vi'), '500 ml');
  assert.equal(m.fmtVol(1500, 'vi'), '1 lít 500 ml');
  assert.equal(m.fmtVol(1500, 'en'), '1 L 500 ml');
  assert.equal(m.fmtVol(2000, 'vi'), '2 lít');
  assert.equal(m.check({ kind: 'day-cup', people: 4, days: 1 }, 2), true);
  assert.equal(m.check({ kind: 'day-cup', people: 4, days: 1 }, 4), false);
  assert.equal(m.check({ kind: 'saved', people: 4, days: 1 }, 94), true);
  assert.equal(m.check({ kind: 'saved', people: 4, days: 1 }, 84), false);
});

test('s3-tap-water: recompute numeric answers, unified 6 L/min flow rate and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3tw-p2').answer, m.family('cup', 5, 1).ml);
  assert.equal(pq.find((q) => q.id === 's3tw-p4').answer, 6 * 3 - 5);
  assert.equal(aq.find((q) => q.id === 's3tw-a1').answer, 48 - 1);
  assert.equal(aq.find((q) => q.id === 's3tw-a2').answer, (48 - 1) * 5);

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('6 l/phút') && hookSvg.includes('6 L/min') && hookSvg.includes('250 ml'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('48 lít') && applySvg.includes('1 lít'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-home-hygiene'));
  assert.ok(linked.includes('m3-measure'));
});

test('s3-tap-water: widget runs in fake DOM, no decimals (W1), Rule 44 font size, hides answers, ticks all 4 tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const svg = findAll(host, (n) => n.tagName === 'svg')[0];
  const vbW = Number(svg.attrs.viewBox.split(/\s+/)[2]);
  const minFont = (14 * vbW) / 340;
  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 6);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= minFont, 'Rule 44: font-size >= ' + minFont));

  const readout = findAll(host, (n) => n.className === 's3tw-card')[0];
  assert.ok(!/0[.,]5/.test(readout.textContent), 'W1: no decimal 0.5/0,5 in Grade 3 readout');
  assert.ok(!readout.textContent.includes('94 lít'), 'must not leak 94 L before check-saved');

  // Test 1 person 3 days = 1500 ml -> "1 lít 500 ml" (no "1,5" or "1.5")
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-days'] === '3')[0].click();
  assert.ok(readout.textContent.includes('1 lít 500 ml') && !/1[.,]5/.test(readout.textContent), 'W1: 1500 ml shown as 1 lít 500 ml');
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-days'] === '1')[0].click();

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-people'] === '4')[0].click();
  assert.ok(!readout.textContent.includes('2 lít'), 'must hide 2 L at 4 people before check-day');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-way'] === 'tap')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '2')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === '94')[0].click();

  assert.equal(done['try-way'], true);
  assert.equal(done['try-family'], true);
  assert.equal(done['check-day'], true);
  assert.equal(done['check-saved'], true);
});

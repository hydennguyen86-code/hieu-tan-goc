'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-sleep-hours';
const W = ID + '/sleep-clock';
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

test('s3-sleep-hours: pure model hoursBetween, enough and check', () => {
  assert.equal(m.hoursBetween(21, 6), 9);
  assert.equal(m.hoursBetween(20, 6), 10);
  assert.equal(m.hoursBetween(22, 6), 8);
  assert.equal(m.hoursBetween(22.5, 6), 7.5);
  assert.equal(m.enough(9), true);
  assert.equal(m.enough(10), true);
  assert.equal(m.enough(8), false);
  assert.equal(m.check({ kind: 'hours', bed: 21, wake: 6 }, 9), true);
  assert.equal(m.check({ kind: 'hours', bed: 21, wake: 6 }, 15), false);
  assert.equal(m.check({ kind: 'enough', bed: 22, wake: 6 }, false), true);
});

test('s3-sleep-hours: recompute numeric answers, figure numbers and cross-subject links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3sh-p2').answer, m.hoursBetween(20, 6));
  assert.equal(pq.find((q) => q.id === 's3sh-p4').answer, 10 - 8);
  assert.equal(aq.find((q) => q.id === 's3sh-a1').answer, m.hoursBetween(20, 6));
  assert.equal(aq.find((q) => q.id === 's3sh-a2').answer, 10 - 8);

  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('21:00') && applySvg.includes('20:00') && applySvg.includes('22:00'));
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-nervous'));
  assert.ok(linked.includes('m3-clock'));
});

test('s3-sleep-hours: widget runs in fake DOM and ticks all 4 explore tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-bed'] === '20')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-bed'] === '22')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '11')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === 'no')[0].click();

  assert.equal(done['try-enough'], true);
  assert.equal(done['try-short'], true);
  assert.equal(done['check-9h'], true);
  assert.equal(done['check-enough'], true);
});

test('s3-sleep-hours: luật 91 chữ trong khung SVG vừa ô và cỡ chữ VI >= 18', () => {
  assert.equal(lesson.version, 2);
  const num = (s, k) => {
    const mm = s.match(new RegExp(k + '="([\\d.]+)"'));
    return mm ? +mm[1] : NaN;
  };
  const svgs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push({ p, svg: o.svg });
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '.' + k); });
  })(lesson.steps, 'steps');
  assert.ok(svgs.length > 0);
  svgs.forEach(({ p, svg }) => {
    const boxes = [...svg.matchAll(/<rect\b[^>]*>/g)]
      .map((r) => ({ x: num(r[0], 'x'), y: num(r[0], 'y'), w: num(r[0], 'width'), h: num(r[0], 'height') }))
      .filter((b) => b.w >= 80 && b.w < 395 && b.h >= 36);
    for (const tm of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const attrs = tm[1], txt = tm[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const isEn = /\bclass="[^"]*\ben\b/.test(attrs);
      const fs = num(attrs, 'font-size');
      if (!isEn && Number.isFinite(fs)) assert.ok(fs >= 18, p + ' fs ' + fs + ' < 18: ' + txt);
      const x = num(attrs, 'x'), y = num(attrs, 'y');
      const host = boxes.filter((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h + 6)
        .sort((a, b) => a.w - b.w)[0];
      if (!host) continue;
      const mult = isEn ? 0.55 * 0.8 : 0.55;
      const est = txt.length * mult * (fs || 18);
      assert.ok(est < host.w - 16, p + ': "' + txt + '" (' + est.toFixed(1) + ') >= ' + (host.w - 16));
    }
  });
});

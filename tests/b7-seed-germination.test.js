'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b7-seed-germination';
const W = ID + '/seed-lab';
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

test('b7-seed-germination: deterministic model sprouted, ratio, eventType and check', () => {
  assert.equal(m.sprouted('moist'), 18);
  assert.equal(m.sprouted('dry'), 0);
  assert.equal(m.sprouted('flooded'), 2);
  assert.equal(m.sprouted('cold'), 3);
  assert.equal(m.sprouted('boiled'), 0);

  assert.equal(m.ratio('moist'), 0.9);
  assert.equal(m.ratio('cold'), 0.15);
  assert.equal(m.ratio('flooded'), 0.1);
  assert.equal(m.ratio('dry'), 0);

  assert.equal(m.eventType('moist'), 'random');
  assert.equal(m.eventType('boiled'), 'impossible');
  assert.equal(m.eventType('lte20'), 'certain');

  assert.equal(m.check({ kind: 'rank' }, 'moist'), true);
  assert.equal(m.check({ kind: 'rank' }, 'flooded'), false);
  assert.equal(m.check({ kind: 'eventType', cup: 'boiled' }, 'impossible'), true);
  assert.equal(m.check({ kind: 'ratioPct', cup: 'moist' }, 90), true);
});

test('b7-seed-germination: independently recompute numeric answers and cross-subject links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'b7sg-p2').answer, (18 / 20) * 100);
  assert.equal(pq.find((q) => q.id === 'b7sg-p4').answer, 90 - 15);
  assert.equal(aq.find((q) => q.id === 'b7sg-a1').answer, (22 / 25) * 100);
  assert.equal(aq.find((q) => q.id === 'b7sg-a2').answer, (4 / 25) * 100);

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b7-growth'));
  assert.ok(linked.includes('m7-probability'));
});

test('b7-seed-germination: widget runs in fake DOM and ticks all 4 explore tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-cup'] === 'moist')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-cup'] === 'flooded')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-rank'] === 'moist')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-ev'] === 'impossible')[0].click();

  assert.equal(done['test-moist'], true);
  assert.equal(done['test-flood'], true);
  assert.equal(done['check-rank'], true);
  assert.equal(done['check-event'], true);
});

test('b7-seed-germination: figures satisfy font size and text-in-frame rules (luật 21, 91)', () => {
  const s = lesson.steps;
  const figs = [];
  const add = (w, f) => { if (f && f.svg) figs.push({ w, svg: f.svg }); };
  add('hook', s.hook.figure);
  s.why.blocks.forEach((b, i) => {
    if (b.type === 'chain') b.items.forEach((it, j) => add('why' + i + '.' + j, it));
    if (b.type === 'figure') add('why' + i, b);
    if (b.type === 'check') add(b.question.id, b.question.figure);
  });
  add('map', s.summary.figure);
  s.summary.keyPoints.forEach((k, i) => add('kp' + i, k));
  s.practice.questions.forEach((q) => add(q.id, q.figure));
  add('apply', s.apply.figure);
  s.apply.questions.forEach((q) => add(q.id, q.figure));

  assert.ok(figs.length >= 9);
  figs.forEach((f) => {
    const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(f.svg);
    assert.ok(vb, f.w + ' has viewBox');
    const W = +vb[1];
    const rects = [...f.svg.matchAll(/<rect\b([^>]*)\/>/g)].map((mm) => {
      const a = mm[1];
      const num = (k) => { const r = new RegExp('\\b' + k + '="([\\d.]+)"').exec(a); return r ? +r[1] : 0; };
      return { x: num('x'), y: num('y'), w: num('width'), h: num('height') };
    }).filter((r) => r.w > 0 && r.w < W - 1);
    [...f.svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].forEach((mm) => {
      const attrs = mm[1];
      const fsM = /font-size="([\d.]+)"/.exec(attrs);
      const xM = /\bx="([\d.]+)"/.exec(attrs);
      const yM = /\by="([\d.]+)"/.exec(attrs);
      if (!fsM) return;
      const fs = +fsM[1], x = xM ? +xM[1] : 0, y = yM ? +yM[1] : 0;
      const isEn = /class="[^"]*\ben\b/.test(attrs);
      assert.ok(fs >= (isEn ? 14 : 18), f.w + ': font-size ' + fs + ' too small');
      const raw = mm[2];
      const lines = raw.includes('<tspan') ? [...raw.matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map((t) => t[1]) : [raw];
      lines.forEach((txt) => {
        const clean = txt.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
        if (!clean) return;
        const est = clean.length * 0.55 * fs;
        assert.ok(est < W - 16, f.w + ': "' + clean + '" (' + est.toFixed(1) + ') exceeds canvas ' + (W - 16));
        const box = rects.filter((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h).sort((a, b) => a.w - b.w)[0];
        if (box) assert.ok(est < box.w - 16, f.w + ': "' + clean + '" (' + est.toFixed(1) + ') exceeds box ' + (box.w - 16));
      });
    });
  });
});

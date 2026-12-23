'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-compass-walk';
const W = 'p7-compass-walk/trail-map';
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

test('p7-compass-walk: model checks triangle inequality, path length, and compass interference', () => {
  assert.equal(m.isTriangle(400, 350, 520), true);
  assert.equal(m.isTriangle(210, 320, 600), false);
  assert.equal(m.isTriangle(200, 300, 500), false);
  assert.equal(m.pathLength([400, 350]), 750);
  assert.equal(m.needleOk(false), true);
  assert.equal(m.needleOk(true), false);
  assert.equal(m.check('check-tri', 'no'), true);
  assert.equal(m.check('check-short', 'shorter'), true);
});

test('p7-compass-walk: numeric step answers and cross-subject links match', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'p7cw-p2').answer, 420 + 270 - 560);
  assert.equal(pq.find((q) => q.id === 'p7cw-p4').answer, 450 - 300);
  assert.equal(aq.find((q) => q.id === 'p7cw-a1').answer, 600 + 450);
  assert.equal(aq.find((q) => q.id === 'p7cw-a2').answer, 600 + 450 - 800);
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p7-magnet'));
  assert.ok(linked.includes('m7-triangle-sides'));
});

test('p7-compass-walk: widget unlocks all 4 tasks via DOM clicks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const host = doc.createElement('div');
  const done = {};
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const clickAttr = (attr, val) => {
    const btn = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs[attr] === val)[0];
    assert.ok(btn, `button ${attr}=${val} should exist`);
    btn.click();
  };

  clickAttr('data-iron', 'toggle');
  assert.equal(done['test-iron'], true);

  clickAttr('data-route', 'r2');
  assert.equal(done['compare-path'], true);

  clickAttr('data-q1', 'no');
  assert.equal(done['check-tri'], true);

  clickAttr('data-q2', 'shorter');
  assert.equal(done['check-short'], true);
});

test('version bump and Rule 91 SVG layout (viewBox <= 400, font >= 18, no text overflow)', () => {
  const L = KL.lessons['p7-compass-walk'];
  assert.equal(L.version, 2);
  function checkSvg(svg, label) {
    const vb = svg.match(/viewBox="([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)"/);
    assert.ok(vb, label + ': missing viewBox');
    const vbW = +vb[3];
    assert.ok(vbW <= 400, label + ': viewBox width ' + vbW + ' > 400');
    const rects = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => {
      const a = m[1];
      return {
        x: +(a.match(/\bx="([\d.-]+)"/)?.[1] || 0),
        y: +(a.match(/\by="([\d.-]+)"/)?.[1] || 0),
        w: +(a.match(/\bwidth="([\d.-]+)"/)?.[1] || 0),
        h: +(a.match(/\bheight="([\d.-]+)"/)?.[1] || 0)
      };
    }).filter((r) => r.w > 0 && r.h > 0 && !(r.x === 0 && r.y === 0 && r.w >= vbW - 2));
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const fs = +(a.match(/font-size="([\d.]+)"/)?.[1] || 0);
      assert.ok(fs >= 18, label + ': font-size ' + fs + ' < 18 on "' + txt + '"');
      const x = +(a.match(/\bx="([\d.-]+)"/)?.[1] || 0);
      const y = +(a.match(/\by="([\d.-]+)"/)?.[1] || 0);
      const enc = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + fs * 0.5)
        .sort((p, q) => p.w * p.h - q.w * q.h)[0];
      const box = enc || { x: 0, w: vbW };
      const boxW = box.w;
      const est = txt.length * 0.55 * fs;
      assert.ok(est < boxW - 16, label + ': text overflow est=' + est.toFixed(1) + ' >= ' + (boxW - 16) + ' "' + txt + '"');
      const anchor = a.match(/text-anchor="(start|middle|end)"/)?.[1] || 'start';
      const L = anchor === 'middle' ? x - est / 2 : anchor === 'end' ? x - est : x;
      const R = L + est;
      assert.ok(L >= box.x + 8 && R <= box.x + box.w - 8, label + ': text off its box L=' + L.toFixed(1) + ' R=' + R.toFixed(1) + ' allowed [' + (box.x + 8) + ', ' + (box.x + box.w - 8) + '] "' + txt + '"');
    }
  }
  const svgs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push({ p, svg: o.svg });
    for (const [k, v] of Object.entries(o)) if (k !== 'svg') walk(v, p ? p + '.' + k : k);
  })(L, '');
  assert.ok(svgs.length > 0, 'lesson must have SVGs');
  svgs.forEach(({ p, svg }) => checkSvg(svg, p));
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="120" height="60"/><text x="70" y="45" font-size="18">Text qua dai cho hop 120 px</text></svg>', 'neg'));
  // off-centre middle-anchored line: narrow enough for the box, but its right end sticks out of it
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="200" height="60"/><text x="190" y="45" text-anchor="middle" font-size="18">Off centre line</text></svg>', 'neg-offcentre'));
  assert.doesNotThrow(() => checkSvg('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="200" height="60"/><text x="110" y="45" text-anchor="middle" font-size="18">Off centre line</text></svg>', 'pos-centred'));
  // no box: the viewBox is the box, so an end-anchored line too close to the left edge fails
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 100"><text x="100" y="45" text-anchor="end" font-size="18">Too far left line</text></svg>', 'neg-vb'));
});

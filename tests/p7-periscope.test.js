'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-periscope';
const W = ID + '/periscope-lab';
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
function degFromAttrs(el) {
  const x1 = Number(el.attrs.x1), y1 = Number(el.attrs.y1), x2 = Number(el.attrs.x2), y2 = Number(el.attrs.y2);
  return (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
}
function degFromSvgStr(svgStr, dataAttr) {
  const re = new RegExp(`<line[^>]*x1="([^"]+)"[^>]*y1="([^"]+)"[^>]*x2="([^"]+)"[^>]*y2="([^"]+)"[^>]*${dataAttr}="1"`);
  const hit = svgStr.match(re);
  assert.ok(hit, `line with ${dataAttr}="1" found in SVG`);
  return (Math.atan2(Number(hit[4]) - Number(hit[2]), Number(hit[3]) - Number(hit[1])) * 180) / Math.PI;
}

test('p7-periscope: pure model physics & geometry', () => {
  assert.equal(m.reflect(0, 45), 90);
  assert.equal(m.reflect(0, 30), 60);
  assert.equal(m.reflect(0, 35), 70);
  assert.equal(m.exitDeviation(45, 45), 0);
  assert.equal(m.exitDeviation(45, 41), -8);
  assert.equal(m.exitDeviation(45, 48), 6);
  assert.equal(m.exitDeviation(45, 50), 10);
  assert.equal(m.exitDeviation(45, 55), 20);
  assert.equal(m.exitsParallel(45, 45), true);
  assert.equal(m.exitsParallel(45, 50), false);
  assert.equal(m.check({ kind: 'deviation', m1: 45, m2: 55 }, '20'), true);
  assert.equal(m.check({ kind: 'deviation', m1: 45, m2: 55 }, '10'), false);
  assert.equal(m.check({ kind: 'parallel' }, 'both45'), true);
});

test('p7-periscope: recompute numeric answers and Rule 45 exact angles (<= 1 deg)', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'p7ps-p2').answer, Math.abs(m.exitDeviation(45, 39)));
  assert.equal(pq.find((q) => q.id === 'p7ps-p4').answer, Math.abs(m.exitDeviation(45, 54)));
  assert.equal(aq.find((q) => q.id === 'p7ps-a1').answer, m.reflect(0, 35));
  assert.equal(aq.find((q) => q.id === 'p7ps-a2').answer, Math.abs(m.exitDeviation(45, 50)));

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(Math.abs(degFromSvgStr(hookSvg, 'data-hook-m30') - 30) <= 1, 'm30 angle ~30°');
  assert.ok(!/data-hook-ref30|data-hook-ref45/.test(hookSvg), 'hook draws no reflected ray: the result is in the reveal (rule 51)');
  assert.ok(Math.abs(degFromSvgStr(hookSvg, 'data-hook-m45') - 45) <= 1, 'm45 angle ~45°');

  // picConnect: 49° mirror -> reflected ray at 98° -> interior angle with incoming ray = 180° - 98° = 82°
  const connSvg = pq.find((q) => q.id === 'p7ps-p1').figure.svg;
  assert.ok(Math.abs(degFromSvgStr(connSvg, 'data-conn-mid') - 98) <= 1, 'picConnect mid ray ~98° (interior 82°)');

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.deepStrictEqual(Array.from(linked), ['p7-reflection', 'm7-parallel']);   // Array.from: the vm array has another realm's prototype
});

test('p7-periscope: widget meets Rule 44/45/46/49, hides answers, ticks all 4 tasks', () => {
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
  assert.ok(texts.length >= 3);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= minFont, `font ${t.attrs['font-size']} >= ${minFont.toFixed(1)}`));

  const mirrors = findAll(host, (n) => n.tagName === 'line' && n.attrs.role === 'button');
  assert.equal(mirrors.length, 2);
  mirrors.forEach((el) => {
    assert.equal(el.attrs.tabindex, '0');
    assert.ok(el.attrs['aria-label'] && el.attrs['aria-label'].includes('/'));
  });

  const readout = findAll(host, (n) => n.className === 'p7ps-card')[0];
  assert.ok(!readout.textContent.includes('20°'), 'must hide 20° before solve');

  findAll(host, (n) => n.attrs['data-mirror'] === 'm1')[0].keydown('Enter');
  findAll(host, (n) => n.attrs['data-mirror'] === 'm1')[0].keydown(' ');

  const midRay = findAll(host, (n) => n.attrs['data-ray'] === 'mid')[0];
  const outRay = findAll(host, (n) => n.attrs['data-ray'] === 'out')[0];
  assert.ok(midRay && outRay, 'aligned rays drawn');
  assert.ok(Math.abs(degFromAttrs(midRay) - 90) <= 1, 'midRay goes straight down 90°');
  assert.ok(Math.abs(degFromAttrs(outRay) - 0) <= 1, 'outRay exits horizontally 0°');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '20')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === 'both45')[0].click();

  assert.equal(done['try-m1'], true);
  assert.equal(done['try-align'], true);
  assert.equal(done['check-inc'], true);
  assert.equal(done['check-par'], true);
});

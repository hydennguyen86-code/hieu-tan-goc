'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-ruler-catch';
const W = ID + '/ruler-drop';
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

test('s3-ruler-catch: pure model readMm, best, diffMm and check', () => {
  assert.equal(m.readMm(13, 5), 135);
  assert.equal(m.readMm(20, 8), 208);
  assert.equal(m.best(m.trials), 135);
  assert.equal(m.diffMm(208, 142), 66);
  assert.equal(m.check({ kind: 'read', cm: 13, mm: 5 }, 135), true);
  assert.equal(m.check({ kind: 'read', cm: 13, mm: 5 }, 18), false);
  assert.equal(m.check({ kind: 'best', list: m.trials }, 135), true);
  assert.equal(m.check({ kind: 'diff', a: 186, b: 124 }, 62), true);
  assert.equal(m.check({ kind: 'faster', expected: 'alert' }, 'alert'), true);
});

test('s3-ruler-catch: recompute numeric answers, figure numbers and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3rc-p2').answer, m.readMm(17, 6));
  assert.equal(pq.find((q) => q.id === 's3rc-p4').answer, m.diffMm(165, 128));
  assert.equal(aq.find((q) => q.id === 's3rc-a1').answer, m.diffMm(186, 124));
  assert.equal(aq.find((q) => q.id === 's3rc-a2').answer, 124 - 12 * 10);

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('13 cm') && hookSvg.includes('22 cm'));
  // to scale: ruler 0 cm at y = 208, 4 px per cm, so 13 cm at y = 156 and 22 cm at y = 120
  assert.match(hookSvg, /y1="156" x2="130" y2="156"/);
  assert.match(hookSvg, /y1="120" x2="326" y2="120"/);
  assert.equal(208 - 13 * 4, 156); assert.equal(208 - 22 * 4, 120);
  // zoomed ruler: 11 cm at x = 80, 12 cm at x = 320, a mm tick every 24 px, the catch mark (11 cm 3 mm) on a tick
  const p1Svg = pq.find((q) => q.id === 's3rc-p1').figure.svg;
  for (let k = 1; k <= 9; k++) assert.ok(p1Svg.includes('x1="' + (80 + k * 24) + '" y1="94"'), 'mm tick ' + k);
  assert.match(p1Svg, /x1="152" y1="82" x2="152"/);
  assert.equal(80 + 3 * 24, 152);
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('132 mm') && applySvg.includes('124 mm') && applySvg.includes('178 mm') && applySvg.includes('186 mm'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-nervous'));
  assert.ok(linked.includes('m3-measure'));
});

test('s3-ruler-catch: widget runs in fake DOM, hides answers at start, SVG font >= 18, ticks all 4 tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 6);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, 'widget SVG font-size >= 18'));

  // Rule 31: initial state must not leak 135 mm or 66 mm
  const readout = findAll(host, (n) => n.className === 's3rc-card')[0];
  assert.ok(!readout.textContent.includes('135'), 'must not leak 135 mm before check-read');
  assert.ok(!readout.textContent.includes('66'), 'must not leak 66 mm before check-faster');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-catch'] === '1')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-trial'] === '3')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-catch'] === '1')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-mode'] === 'tired')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-catch'] === '1')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '135')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === 'alert')[0].click();

  assert.equal(done['try-alert'], true);
  assert.equal(done['try-tired'], true);
  assert.equal(done['check-read'], true);
  assert.equal(done['check-faster'], true);
});

test('s3-ruler-catch: version 2 and Rule 91 SVG text fits inside boxes (+ negative self-test)', () => {
  assert.equal(lesson.version, 2);
  function findOverflows(svg) {
    const vbM = svg.match(/viewBox="([\d.\s-]+)"/);
    const vbW = vbM ? +vbM[1].trim().split(/\s+/)[2] : 400;
    const rects = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => {
      const a = m[1];
      const g = (k) => { const r = a.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      return { x: g('x') || 0, y: g('y') || 0, w: g('width'), h: g('height') };
    }).filter((r) => r.w && r.h);
    const bad = [];
    for (const tm of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = tm[1];
      const raw = tm[2].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!raw) continue;
      const g = (k) => { const r = a.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      const x = g('x'), y = g('y'), fs = g('font-size') || 18;
      const isEn = /class="[^"]*\ben\b/.test(a);
      if (!isEn && fs * (400 / vbW) < 18) bad.push(`font<18: ${raw} (${fs} in ${vbW})`);
      if (x == null || y == null) continue;
      const enc = rects.filter((r) => r.w < vbW - 2 && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 10)
        .sort((p, q) => (p.w * p.h) - (q.w * q.h))[0];
      if (!enc) continue;
      const est = raw.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= enc.w - 16) bad.push(`overflow: "${raw}" (${est.toFixed(1)} >= ${enc.w - 16})`);
    }
    return bad;
  }
  const fakeOverflow = '<svg viewBox="0 0 400 100"><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="20">Quá dài vượt hộp</text></svg>';
  assert.ok(findOverflows(fakeOverflow).length > 0, 'negative self-test must catch overflowing text');

  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push(o.svg);
    Object.values(o).forEach(walk);
  })(lesson.steps);
  assert.ok(svgs.length >= 6);
  svgs.forEach((svg) => assert.deepEqual(findOverflows(svg), []));
});

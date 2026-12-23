'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-pet-food';
const W = ID + '/pet-scale';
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

test('s3-pet-food: lesson version', () => {
  assert.equal(lesson.version, 2);
});

test('s3-pet-food: pure model weekGrams, daysFromBag, eats and check', () => {
  assert.equal(m.weekGrams(80), 560);
  assert.equal(m.weekGrams(120), 840);
  assert.equal(m.daysFromBag(1000, 80), 12);
  assert.equal(m.daysFromBag(1000, 120), 8);
  assert.equal(m.eats('cat', 'fish'), true);
  assert.equal(m.eats('cat', 'chocolate'), false);
  assert.equal(m.eats('rabbit', 'hay'), true);
  assert.equal(m.eats('rabbit', 'meat'), false);
  assert.equal(m.check({ kind: 'week', perDay: 80 }, 560), true);
  assert.equal(m.check({ kind: 'week', perDay: 80 }, 87), false);
  assert.equal(m.check({ kind: 'safe', animal: 'cat', food: 'chocolate' }, false), true);
});

test('s3-pet-food: recompute numeric answers, figure numbers and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  const p2 = pq.find((q) => q.id === 's3pf-p2');
  assert.equal(p2.answer, m.weekGrams(80) - m.weekGrams(30));
  assert.deepEqual([...p2.commonErrors.map((e) => e.value)], [80 - 30, m.weekGrams(80) + m.weekGrams(30)]);
  const p1 = pq.find((q) => q.id === 's3pf-p1');
  assert.equal(p1.options.find((o) => o.correct).text.vi, (1000 - 120 * 3) + ' g');
  assert.ok(p1.figure.svg.includes('120 × 3 = 360 g'));
  assert.equal(pq.find((q) => q.id === 's3pf-p4').answer, 1000 / 5);
  assert.equal(aq.find((q) => q.id === 's3pf-a1').answer, (80 + 120) * 6);
  assert.equal(aq.find((q) => q.id === 's3pf-a2').answer, 250 / 50);

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('1 kg') && hookSvg.includes('80 g'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('80 g') && applySvg.includes('120 g') && applySvg.includes('30 g'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-animal-parts'));
  assert.ok(linked.includes('m3-measure'));
});

test('s3-pet-food: widget runs in fake DOM, SVG font-size >= 18, ticks all 4 explore tasks', () => {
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
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, 'widget font-size >= 18'));
  const readout = findAll(host, (n) => n.className === 's3pf-card')[0];
  assert.ok(!readout.textContent.includes('560'), 'must not leak 560 g at start');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-days'] === '7')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-g'] === '80')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-g'] === '120')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '560')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === 'no')[0].click();

  assert.equal(done['try-cat-week'], true);
  assert.equal(done['try-rabbit-week'], true);
  assert.equal(done['check-week'], true);
  assert.equal(done['check-safe'], true);
});

test('s3-pet-food: SVG text fits enclosing rect (Rule 91)', () => {
  function checkSvgTextInBox(svg) {
    const num = (s, k) => +(s.match(new RegExp('\\b' + k + '="([\\d.]+)"')) || [])[1];
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)]
      .map((m) => ({ x: num(m[0], 'x') || 0, y: num(m[0], 'y') || 0, w: num(m[0], 'width'), h: num(m[0], 'height') }))
      .filter((r) => r.w && r.h);
    const errs = [];
    let viFs = 0;   // size of the last VI (non-en) line; KL.svg.t draws its EN line right after it at 0.8x
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]+)<\/text>/g)) {
      const a = m[1], tx = num(a, 'x'), ty = num(a, 'y'), fs = num(a, 'font-size') || 18, txt = m[2].trim();
      const isEn = /\bclass="[^"]*\ben\b/.test(a);
      // A class="en" line already drawn smaller than its VI line has its real size in font-size: no extra factor.
      // Only a full-size en-swap label (EN as big as its VI line) gets 0.8 for the narrower English letters.
      const factor = isEn && fs >= viFs - 0.5 ? 0.8 : 1;
      if (!isEn) viFs = fs;
      if (!txt || Number.isNaN(tx) || Number.isNaN(ty)) continue;
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h)
        .sort((p, q) => p.w * p.h - q.w * q.h)[0];
      if (!box) continue;
      const est = txt.length * 0.55 * fs * factor;
      if (est >= box.w - 16) errs.push(`"${txt}" est=${est.toFixed(1)} >= boxW-16=${box.w - 16}`);
    }
    return errs;
  }
  const bad = '<svg viewBox="0 0 400 100"><rect x="10" y="10" width="80" height="50"/><text x="50" y="40" font-size="20">CHỮ RẤT DÀI TRÀN KHUNG</text></svg>';
  assert.ok(checkSvgTextInBox(bad).length > 0, 'negative self-test must catch overflowing text');
  const svgs = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push(v.svg);
    Object.values(v).forEach(walk);
  })(lesson);
  assert.ok(svgs.length > 0);
  svgs.forEach((s, i) => [...s.matchAll(/<text\b([^>]*)>/g)].filter((m) => !/\bclass="[^"]*\ben\b/.test(m[1])).forEach((m) => {
    const f = +(m[1].match(/\bfont-size="([\d.]+)"/) || [])[1];
    assert.ok(f >= 18, 'svg #' + i + ': VI figure text must be >= 18: ' + m[0]);
  }));
  svgs.forEach((s, i) => assert.deepEqual(checkSvgTextInBox(s), [], 'svg #' + i));
});


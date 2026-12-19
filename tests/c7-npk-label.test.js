'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c7-npk-label';
const W = ID + '/npk-bag';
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

test('c7-npk-label: pure model kgOf, compare and check', () => {
  assert.equal(m.kgOf(16, 50), 8);
  assert.equal(m.kgOf(20, 25), 5);
  assert.equal(m.kgOf(5, 50), 2.5);
  assert.equal(m.compare('16-16-8', '15-5-20', 'P'), 11);
  assert.equal(m.check({ label: '16-16-8', part: 'N', bagKg: 50 }, 8), true);
  assert.equal(m.check({ label: '16-16-8', part: 'N', bagKg: 50 }, 16), false);
  assert.equal(m.check({ label: '15-5-20', part: 'K', bagKg: 25 }, 5), true);
  assert.equal(m.check({ label: '15-5-20', part: 'K', bagKg: 25 }, 20), false);
});

test('c7-npk-label: recompute numeric answers, figure numbers and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'c7npk-p2').answer, m.kgOf(20, 45));
  assert.equal(pq.find((q) => q.id === 'c7npk-p4').answer, (6 * 100) / 15);
  assert.equal(aq.find((q) => q.id === 'c7npk-a1').answer, m.kgOf(20, 50));
  assert.equal(aq.find((q) => q.id === 'c7npk-a2').answer, m.kgOf(16, 50) - m.kgOf(5, 50));

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('16 - 16 - 8') && hookSvg.includes('50 kg'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('16-16-8') && applySvg.includes('15-5-20'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('c7-elements'));
  assert.ok(linked.includes('m7-proportion'));
});

test('c7-npk-label: widget meets Rule 44/45/46, hides 8 kg & 5 kg before solve, ticks all 4 tasks', () => {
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
  assert.ok(texts.length >= 5);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= minFont, `font ${t.attrs['font-size']} >= ${minFont.toFixed(1)}`));

  // Rule 45: stacked bar segment widths match 16%, 16%, 8% of 320 px
  const segs = findAll(host, (n) => n.tagName === 'rect' && n.attrs.role === 'button');
  assert.equal(segs.length, 3);
  assert.equal(Number(segs[0].attrs.width), 16 * 3.2);
  assert.equal(Number(segs[1].attrs.width), 16 * 3.2);
  assert.equal(Number(segs[2].attrs.width), 8 * 3.2);

  // Rule 46: keyboard Enter on SVG segment displays role
  segs.forEach((s) => {
    assert.equal(s.attrs.tabindex, '0');
    assert.ok(s.attrs['aria-label'] && s.attrs['aria-label'].includes('/'));
  });
  const readout = findAll(host, (n) => n.className === 'c7npk-card')[0];
  assert.ok(!readout.textContent.includes('8 kg'), 'must hide 8 kg before solve');
  segs[0].keydown('Enter');
  assert.ok(readout.textContent.includes('Nitrogen'));

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-label'] === '20-20-15')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-kg'] === '25')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '8')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === '5')[0].click();

  assert.equal(done['try-label'], true);
  assert.equal(done['try-bag'], true);
  assert.equal(done['check-n'], true);
  assert.equal(done['check-k'], true);
});

test('c7-npk-label: 16-16-8 alone cannot tell what the other 60% is; P, K are equivalents; no counterfeit or filler claims', () => {
  const src = JSON.stringify(lesson);
  ['chất mang', 'chất độn,', 'hàng giả', 'fake', 'counterfeit', 'phụ gia tạo hạt', 'Carriers, moisture', 'filler;', 'it is carrier']
    .forEach((bad) => assert.ok(!src.includes(bad), 'no stated-as-fact claim about the rest of the bag: ' + bad));
  const c2 = lesson.steps.why.blocks.find((b) => b.question && b.question.id === 'c7npk-c2').question;
  const c2ok = c2.options.filter((o) => o.correct);
  assert.equal(c2ok.length, 1);
  assert.match(c2ok[0].text.vi, /Không đủ thông tin/);
  assert.match(c2ok[0].text.en, /Not enough information/);
  assert.match(c2.explain.vi, /P₂O₅ quy đổi/);
  assert.match(c2.explain.vi, /K₂O quy đổi/);
  const p3 = lesson.steps.practice.questions.find((q) => q.id === 'c7npk-p3');
  assert.match(p3.prompt.vi, /có kết luận được bao thiếu 60% hay biết 60% đó gồm gì không/);
  const p3ok = p3.options.filter((o) => o.correct);
  assert.equal(p3ok.length, 1);
  assert.match(p3ok[0].text.vi, /không đủ thông tin/);
  assert.match(p3.explain.vi, /không đủ thông tin/);
  const r3 = lesson.steps.review.cards.find((c) => c.id === 'c7npk-r3');
  assert.match(r3.back.vi, /Không đủ thông tin/);
  // the % reading and the 5.5 kg P2O5 (equivalent) example stay
  const a2 = lesson.steps.apply.questions.find((q) => q.id === 'c7npk-a2');
  assert.equal(a2.answer, 0.16 * 50 - 0.05 * 50);
  assert.match(a2.prompt.vi, /quy đổi theo P₂O₅/);
});

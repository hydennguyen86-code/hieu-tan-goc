'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b7-height-chart';
const W = ID + '/height-line';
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

test('b7-height-chart: model computes gains and fastestYear directly from ROWS (Rule 42)', () => {
  assert.equal(m.ROWS.length, 6);
  assert.equal(m.gain(10, 15), 170 - 138);
  assert.equal(m.gain(12, 13), 159 - 149);
  const best = m.fastestYear(m.ROWS);
  assert.equal(best.from, 12);
  assert.equal(best.to, 13);
  assert.equal(best.gain, 10);
  assert.equal(m.check('check-steepest', '12-13'), true);
  assert.equal(m.check('check-gain', 10), true);
});

test('b7-height-chart: widget plots all 6 points, hides gain initially (Rule 31), font >= 18, completes tasks', () => {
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

  const dots = findAll(host, (n) => n.attrs['data-point'] != null);
  assert.equal(dots.length, m.ROWS.length, 'widget plots exact count of ROWS points');

  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  assert.ok(readout.textContent.includes('? cm'), 'initial readout hides max yearly gain');
  assert.ok(!readout.textContent.includes('+10 cm'), 'must not leak +10 cm before check');

  const plusBtn = () => findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('+2 cm'))[0];
  plusBtn().click(); // 155
  plusBtn().click(); // 157
  plusBtn().click(); // 159
  findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('12 → 13'))[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('10 cm'))[0].click();

  assert.equal(done['plot-point'], true);
  assert.equal(done['check-steepest'], true);
  assert.equal(done['check-gain'], true);
});

test('b7-height-chart: picConnect dot count (5 An + 5 Chi), numeric answers & links valid', () => {
  const p1Svg = lesson.steps.practice.questions[0].figure.svg;
  const anDots = (p1Svg.match(/data-dot="an"/g) || []).length;
  const chiDots = (p1Svg.match(/data-dot="chi"/g) || []).length;
  assert.equal(anDots, 5);
  assert.equal(chiDots, 5);

  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['b7hc-p2'].answer, 163 - 136);
  assert.equal(byId['b7hc-p4'].answer, (146 - 138) - (156 - 154));
  assert.equal(byId['b7hc-a1'].answer, 156 - 147);
  assert.equal(byId['b7hc-a2'].answer, 169 - 141);

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b7-growth'));
  assert.ok(linked.includes('m7-data'));
});

test('b7-height-chart: highest dot = greatest height measured; fastest growth = steepest segment; 27, 6, 9, 28 recomputed', () => {
  const src = JSON.stringify(lesson);
  ['tổng chiều cao', 'cộng dồn', 'total height', 'only total height'].forEach((bad) => assert.ok(!src.includes(bad), 'no "total height" wording: ' + bad));
  const hook = lesson.steps.hook;
  assert.match(hook.options[hook.answer].text.vi, /chiều cao lớn nhất đã đo/);
  assert.match(hook.options[hook.answer].text.en, /greatest height measured/);
  assert.match(hook.reveal.vi, /chiều cao lớn nhất đã đo/);
  assert.match(hook.reveal.vi, /đoạn dốc nhất/);
  const r1 = lesson.steps.review.cards.find((c) => c.id === 'b7hc-r1');
  assert.match(r1.back.vi, /chiều cao lớn nhất đã đo/);
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  const An = [136, 163], Chi = [138, 146, 151, 154, 156], Khoi = [141, 147, 156, 162, 169];
  const gains = (a) => a.slice(1).map((v, i) => v - a[i]);
  assert.equal(byId['b7hc-p2'].answer, An[1] - An[0]);
  assert.equal(byId['b7hc-p4'].answer, Math.max(...gains(Chi)) - Math.min(...gains(Chi)));
  assert.equal(byId['b7hc-a1'].answer, Math.max(...gains(Khoi)));
  assert.equal(byId['b7hc-a2'].answer, Khoi[4] - Khoi[0]);
  assert.deepEqual([27, 6, 9, 28], [byId['b7hc-p2'].answer, byId['b7hc-p4'].answer, byId['b7hc-a1'].answer, byId['b7hc-a2'].answer]);
});

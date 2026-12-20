'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p9-power-bank';
const W = ID + '/power-bank-check';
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

test('p9-power-bank: pure model calculations & thresholds', () => {
  assert.equal(m.calcWh(16000, 3.7), 59.2);
  assert.equal(m.calcWh(16000, 7.4), 118.4);
  assert.equal(m.calcWh(30000, 3.7), 111);
  assert.equal(m.calcWh(15000, 3.7), 55.5);
  assert.equal(m.calcWh(25000, 3.7), 92.5);
  assert.equal(m.calcWh(25000, 7.4), 185);
  assert.equal(m.zoneOf(59.2), 'ok');
  assert.equal(m.zoneOf(111), 'approve');
  assert.equal(m.zoneOf(185), 'ban');
  assert.equal(m.maxWholeThousandMah(3.7, 100), 27000);
  assert.ok(m.VOLTAGES.includes(3.2) && !m.VOLTAGES.includes(5.0));
  assert.equal(m.check('predict-label', 'approve'), true);
  assert.equal(m.check('predict-label', 'ok'), false);
  assert.equal(m.check('predict-max-mah', 27000), true);
  assert.equal(m.check('predict-max-mah', 30000), false);
});

test('p9-power-bank: widget prediction gate (Rule 41/60), independent tasks (Rule 53), accessible SVG', () => {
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
  findAll(svg, (n) => n.tagName === 'text').forEach((t) => {
    assert.ok(Number(t.attrs['font-size']) >= 18);
  });

  // Wrong Task 1 guess keeps gauge locked
  findAll(host, (n) => n.attrs['data-zone'] === 'ok')[0].click();
  assert.equal(done['predict-label'], undefined);
  assert.equal(findAll(host, (n) => n.attrs['data-gauge-zone'] != null).length, 0);

  // Solving Task 2 first does NOT unlock Task 1 gauge
  findAll(host, (n) => n.attrs['data-max'] === '27000')[0].click();
  assert.equal(done['predict-max-mah'], true);
  assert.equal(findAll(host, (n) => n.attrs['data-gauge-zone'] != null).length, 0);

  // Solving Task 1 unlocks 3 gauge zones + pointer at 111 Wh
  findAll(host, (n) => n.attrs['data-zone'] === 'approve')[0].click();
  assert.equal(done['predict-label'], true);
  assert.equal(findAll(host, (n) => n.attrs['data-gauge-zone'] != null).length, 3);
  assert.equal(findAll(host, (n) => n.attrs['data-pointer'] === '111').length, 1);
});

test('p9-power-bank: numeric answers, hook index, SVG scale, and related links', () => {
  assert.equal(lesson.steps.hook.answer, 1);
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['p9pb-p1'].answer, (15000 * 3.7) / 1000);
  assert.equal(byId['p9pb-p2'].answer, (100 * 1000) / 3.2);

  const whySvg = lesson.steps.why.blocks[0].items[1].svg;
  assert.ok(whySvg.includes('data-zone="ok"'));
  assert.ok(whySvg.includes('data-zone="approve"'));
  assert.ok(whySvg.includes('data-zone="ban"'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p9-electric-power'));
  assert.ok(linked.includes('m9-inequalities'));
});

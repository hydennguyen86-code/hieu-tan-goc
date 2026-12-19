'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-fish-sauce-grade';
const W = ID + '/blend-grade-lab';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; this.disabled = false; this.value = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'disabled') this.disabled = true; if (k === 'value') this.value = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  click() { (this.listeners.click || []).forEach((f) => f({ target: this })); }
  fire(t) { (this.listeners[t] || []).forEach((f) => f({ target: this })); }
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

test('c9-fish-sauce-grade: pure model checks blending grade and nitrogen conservation', () => {
  assert.equal(m.HIGH_N, 40);
  assert.equal(m.LOW_N, 15);
  assert.equal(m.blendedGrade(0.6), 30);
  assert.equal(m.blendedGrade(0.4), 25);
  assert.equal(m.blendedGrade(0.5), 27.5);
  assert.equal(m.totalNitrogenG(0.4), 25);
  assert.equal(m.checkPredict(0.6), true);
  assert.equal(m.checkPredict(0.5), false);
});

test('c9-fish-sauce-grade: widget locks pour slider until correct prediction (Rule 31/41/60)', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const svg0 = findAll(host, (n) => n.tagName === 'svg')[0];
  assert.equal(svg0.attrs.role, 'group');
  findAll(svg0, (n) => n.tagName === 'text').forEach((t) => {
    assert.ok(Number(t.attrs['font-size']) >= 18);
  });

  const slider = findAll(host, (n) => n.attrs['data-role'] === 'pour-slider')[0];
  assert.equal(slider.disabled, true);

  /* Wrong guess keeps slider locked */
  findAll(host, (n) => n.attrs['data-guess'] === '0.4')[0].click();
  assert.equal(slider.disabled, true);
  assert.equal(done['predict-blend'], undefined);

  /* Correct guess (0.6 L) unlocks slider */
  findAll(host, (n) => n.attrs['data-guess'] === '0.6')[0].click();
  assert.equal(slider.disabled, false);
  assert.equal(done['predict-blend'], true);

  /* Adjusting slider to 0.4 L reaches 25°N and completes pour-target */
  slider.value = '0.4';
  slider.fire('input');
  assert.equal(done['pour-target'], true);
});

test('c9-fish-sauce-grade: numeric answers and related links verified', () => {
  assert.equal(lesson.steps.hook.answer, 0);
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));

  assert.equal(byId['c9fs-p2'].answer, ((21 - 15) / (35 - 15)) * 1000);
  assert.equal(byId['c9fs-p5'].answer, (150 * 40) / 15 - 150);
  assert.equal(byId['c9fs-a1'].answer, 32 * 0.5);

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('c9-starch-protein'));
  assert.ok(linked.includes('m9-linear-systems'));
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b8-fish-count';
const W = ID + '/pond-capture-lab';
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

test('b8-fish-count: pure model checks Lincoln-Petersen estimate, Rule 62 true total != estimate, ratio, check', () => {
  assert.equal(m.estimate(40, 50, 8), 250);
  assert.equal(m.TRUE_TOTAL, 262);
  assert.notEqual(m.TRUE_TOTAL, m.estimate(40, 50, 8));
  assert.equal(m.estimate(60, 80, 12), 400);
  assert.equal(m.estimate(40, 50, 4), 500);
  assert.equal(m.sampleRatio(8, 50), 0.16);
  assert.equal(m.check('cast-net', true), true);
  assert.equal(m.check('predict-total', 250), true);
  assert.equal(m.check('predict-total', 90), false);
});

test('b8-fish-count: widget hides true total until correct estimate (Rule 41/60), exact 8 marked of 50 dots, accessible (Rule 44/46)', () => {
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

  // Cast net (Task 1): draws exact 8 marked + 42 unmarked = 50 dots; true total still hidden
  findAll(host, (n) => n.attrs['data-action'] === 'cast-net')[0].click();
  assert.equal(done['cast-net'], true);
  assert.equal(findAll(host, (n) => n.attrs['data-marked'] === 'true').length, 8);
  assert.equal(findAll(host, (n) => n.attrs['data-marked'] === 'false').length, 42);
  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  assert.ok(readout.textContent.includes('Số cá thật trong ao: ?'));

  // Wrong estimate must NOT reveal 250 (Rule 41 & 60)
  findAll(host, (n) => n.attrs['data-guess'] === '90')[0].click();
  assert.equal(done['predict-total'], undefined);
  assert.ok(readout.textContent.includes('Số cá thật trong ao: ?'));

  // Correct estimate 250 unlocks true total 262 (Rule 62: estimate differs slightly from true count)
  findAll(host, (n) => n.attrs['data-guess'] === '250')[0].click();
  assert.equal(done['predict-total'], true);
  assert.ok(readout.textContent.includes('262'));
});

test('b8-fish-count: numeric answers verified, links both related lessons', () => {
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['b8fc-p2'].answer, (30 * 60) / 10);
  assert.equal(byId['b8fc-a1'].answer, (60 * 80) / 12);

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b8-populations-communities'));
  assert.ok(linked.includes('m8-probability'));
});

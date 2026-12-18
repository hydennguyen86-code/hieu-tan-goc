'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-plant-needs';
const W = ID + '/bean-pots';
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

test('s3-plant-needs: pure model heightAt, grew, fairTest and check', () => {
  assert.equal(m.heightAt('A', 3), 4);
  assert.equal(m.heightAt('A', 9), 19);
  assert.equal(m.heightAt('B', 9), 5);
  assert.equal(m.heightAt('C', 9), 22);
  assert.equal(m.heightAt('D', 9), 12);
  assert.equal(m.grew('A', 3, 9), 15);
  assert.equal(m.grew('B', 3, 9), 3);
  assert.equal(m.grew('C', 3, 9), 17);
  assert.equal(m.grew('D', 3, 9), 8);
  assert.equal(m.fairTest(1), true);
  assert.equal(m.fairTest(2), false);
  assert.equal(m.check({ kind: 'grew', pot: 'A', d1: 3, d2: 9 }, 15), true);
  assert.equal(m.check({ kind: 'grew', pot: 'A', d1: 3, d2: 9 }, 23), false);
  assert.equal(m.check({ kind: 'fair', changes: 1 }, true), true);
});

test('s3-plant-needs: recompute numeric answers, figure numbers and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3pn-p2').answer, m.grew('A', 3, 9));
  assert.equal(pq.find((q) => q.id === 's3pn-p4').answer, m.heightAt('C', 6) - m.heightAt('D', 6));
  assert.equal(aq.find((q) => q.id === 's3pn-a1').answer, 18 - 7);

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('19 cm') && hookSvg.includes('22 cm'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('18 cm') && applySvg.includes('7 cm') && applySvg.includes('13 cm'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-plant-parts'));
  assert.ok(linked.includes('m3-data-tables'));
});

test('s3-plant-needs: widget runs in fake DOM, SVG font-size >= 18, ticks all 4 explore tasks', () => {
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
  const readout = findAll(host, (n) => n.className === 's3pn-card')[0];
  assert.ok(!readout.textContent.includes('15 cm'), 'must not leak 15 cm before solving check-grow');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-pot'] === 'A')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-pot'] === 'C')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '15')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === 'one')[0].click();

  assert.equal(done['try-pot-a'], true);
  assert.equal(done['try-pot-c'], true);
  assert.equal(done['check-grow'], true);
  assert.equal(done['check-fair'], true);
});

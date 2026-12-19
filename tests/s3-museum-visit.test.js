'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-museum-visit';
const W = ID + '/visit-planner';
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

test('s3-museum-visit: model computes arrival, opening status, and ticket totals', () => {
  const a1 = m.arrive(7, 30, 45);
  assert.equal(a1.h, 8); assert.equal(a1.m, 15);
  const a2 = m.arrive(10, 55, 45);
  assert.equal(a2.h, 11); assert.equal(a2.m, 40);
  const a3 = m.arrive(13, 15, 45);
  assert.equal(a3.h, 14); assert.equal(a3.m, 0);
  assert.equal(m.isOpen(8, 15), true);
  assert.equal(m.isOpen(11, 40), false);
  assert.equal(m.isOpen(14, 0), true);
  assert.equal(m.ticketTotal(2, 2), 90000);
  assert.equal(m.ticketTotal(1, 3), 75000);
  assert.equal(m.check('check-arrive', '8:15'), true);
  assert.equal(m.check('check-lunch', 'closed'), true);
  assert.equal(m.ticketTotal(1, 2), 60000);
  assert.equal(m.check('check-cost', 60000), true);
  assert.equal(m.check('check-cost', 90000), false, 'widget must not pre-solve s3mv-p2 (2 adults + 2 children)');
});

test('s3-museum-visit: widget hides arrival & total initially (Rule 31), font >= 18, no Grade-3 banned symbols (Rule 43)', () => {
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
  texts.forEach((t) => {
    assert.ok(Number(t.attrs['font-size']) >= 18, 'widget SVG font-size >= 18');
    assert.ok(!/[%≥≤]/.test(t.textContent), 'no Grade 3 banned symbol in widget SVG');
  });

  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  assert.ok(readout.textContent.includes('? giờ ? phút'), 'initial readout hides arrival');
  assert.ok(readout.textContent.includes('? đồng'), 'initial readout hides total cost');
  assert.ok(!readout.textContent.includes('8:15'), 'must not leak 8:15 initially');
  assert.ok(!readout.textContent.includes('60 000'), 'must not leak 60,000 initially');

  const btns = findAll(host, (n) => n.tagName === 'BUTTON');
  btns[1].click(); // 10:55
  btns.find((b) => b.textContent.includes('8 giờ 15')).click();
  btns.find((b) => b.textContent.includes('Trúng giờ nghỉ trưa')).click();
  btns.find((b) => b.textContent.includes('60 000')).click();

  assert.equal(done['try-plan'], true);
  assert.equal(done['check-arrive'], true);
  assert.equal(done['check-lunch'], true);
  assert.equal(done['check-cost'], true);
});

test('s3-museum-visit: numeric answers match formulas, no Grade-3 banned symbols, links exist', () => {
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['s3mv-p2'].answer, 2 * 30000 + 2 * 15000);
  assert.equal(byId['s3mv-p2'].answer, 90000);
  assert.match(byId['s3mv-p2'].prompt.vi, /Văn Miếu, giá vé giả sử/);
  assert.match(byId['s3mv-a1'].prompt.vi, /Hoa Lư, giá vé giả sử/);
  all.filter((q) => q.type === 'numeric').forEach((q) => {
    assert.ok(q.answer <= 100000, q.id + ' answer must stay within 100 000 (Toán 3)');
    (q.commonErrors || []).forEach((e) => assert.ok(e.value <= 100000, q.id + ' distractor within 100 000'));
  });
  assert.ok(!/105 000|105,000/.test(JSON.stringify(lesson)), 'no 105 000 left');
  assert.equal(byId['s3mv-p4'].answer, 100000 - (2 * 30000 + 5000));
  assert.equal(byId['s3mv-a1'].answer, 2 * 20000 + 3 * 10000);
  assert.equal(byId['s3mv-a2'].answer, (10 * 60 + 10) - (8 * 60 + 15));
  const raw = JSON.stringify({ summary: lesson.summary, terms: lesson.terms, steps: lesson.steps });
  assert.ok(!/[%≥≤]/.test(raw), 'Grade 3 lesson must not contain %, >=, <=');
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-landmarks'));
  assert.ok(linked.includes('m3-clock'));
});

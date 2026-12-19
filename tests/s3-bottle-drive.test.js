'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-bottle-drive';
const W = ID + '/bottle-chart';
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

test('s3-bottle-drive: model sums classes, differences, pictograms directly from DATA (Rule 42)', () => {
  assert.equal(m.total('3A'), m.DATA['3A'].reduce((a, b) => a + b, 0));
  assert.equal(m.total('3B'), m.DATA['3B'].reduce((a, b) => a + b, 0));
  assert.equal(m.total('3C'), m.DATA['3C'].reduce((a, b) => a + b, 0));
  assert.equal(m.total('3A'), 160);
  assert.equal(m.total('3B'), 140);
  assert.equal(m.total('3C'), 120);
  assert.equal(m.more('3A', '3C'), 40);
  assert.equal(m.pictogram(50, 10), 5);
  assert.equal(m.check('check-3a', 160), true);
  assert.equal(m.check('check-winner', '3A'), true);
});

test('s3-bottle-drive: widget starts empty, hides total (Rule 31), draws exact tapped bottles (Rule 42), font >= 18', () => {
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
  assert.ok(readout.textContent.includes('? chai'), 'initial readout hides class total');
  assert.equal(findAll(host, (n) => n.attrs['data-bottle'] === '1').length, 0, 'starts with 0 icons placed');

  const addT1 = () => findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('+1 hình T1'))[0];
  addT1().click();
  addT1().click();
  addT1().click();
  assert.equal(findAll(host, (n) => n.attrs['data-bottle'] === '1').length, 3, '3 taps draw 3 bottle icons');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('160 chai'))[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('Lớp 3A')).slice(-1)[0].click();

  assert.equal(done['add-icons'], true);
  assert.equal(done['check-3a'], true);
  assert.equal(done['check-winner'], true);
});

test('s3-bottle-drive: picConnect bottle count matches 5+3+4=12 (Rule 42), numeric answers & links valid', () => {
  const p1Svg = lesson.steps.practice.questions[0].figure.svg;
  const drawn = (p1Svg.match(/data-bottle="1"/g) || []).length;
  assert.equal(drawn, 5 + 3 + 4, 'picConnect must draw exactly 12 bottle icons');

  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['s3bd-p2'].answer, (5 - 3) * 10);
  assert.equal(byId['s3bd-p4'].answer, 175 - 120);
  assert.equal(byId['s3bd-a1'].answer, 80 / 20);
  assert.equal(byId['s3bd-a2'].answer, 80 + 100);

  const raw = JSON.stringify({ summary: lesson.summary, terms: lesson.terms, steps: lesson.steps });
  assert.ok(!/[%≥≤]/.test(raw), 'Grade 3 lesson must not contain %, >=, <=');
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-community-action'));
  assert.ok(linked.includes('m3-data-compare'));
});

test('s3-bottle-drive: p4 (other round, 3A 175) and p5 (Explore round, 3A 160) keep consistent data', () => {
  const qs = lesson.steps.practice.questions;
  const p4 = qs.find((q) => q.id === 's3bd-p4');
  const p5 = qs.find((q) => q.id === 's3bd-p5');
  assert.match(p4.prompt.vi, /đợt gom KHÁC/);
  assert.match(p4.prompt.en, /DIFFERENT drive/);
  assert.match(p5.prompt.vi, /Khám phá/);
  assert.match(p5.prompt.vi, /3A gom 160/);
  assert.ok(!/175/.test(p5.prompt.vi + p5.prompt.en), 'p5 must not use the next-month 175 figure');
  const right = p5.options.find((o) => o.correct);
  assert.match(right.text.vi, /3B dẫn đầu với 170/);
  // 170 leads only if 3A has 160 (from the Explore widget data)
  assert.equal(m.total('3A'), 160);
  assert.equal(m.total('3B'), 140);
  assert.ok(m.total('3B') + 30 > m.total('3A'), '170 leads only against 160');
  assert.ok(!(m.total('3B') + 30 > 175), '170 would not lead against 175');
  assert.match(p5.explain.vi, /chỉ dẫn đầu khi so với 160/);
});

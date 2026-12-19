'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b7-light-bend';
const W = ID + '/phototropism-angle';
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

test('b7-light-bend: pure model angleAt, complement, supplement and check', () => {
  assert.equal(m.angleAt(2, 'right').deg, 12);
  assert.equal(m.angleAt(4, 'right').deg, 24);
  assert.equal(m.angleAt(6, 'left').deg, 35);
  assert.equal(m.complement(24), 66);
  assert.equal(m.supplement(55), 125);
  assert.equal(m.check({ kind: 'comp', day: 4 }, 66), true);
  assert.equal(m.check({ kind: 'comp', day: 4 }, 24), false);
  assert.equal(m.check({ kind: 'supp', day: 6 }, 125), true);
  assert.equal(m.check({ kind: 'supp', day: 6 }, 35), false);
});

test('b7-light-bend: unified dataset, exact SVG stem angles <= 1 deg (Rule 45), and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'b7lb-p2').answer, m.angleAt(6).deg - m.angleAt(2).deg);
  assert.equal(pq.find((q) => q.id === 'b7lb-p4').answer, m.supplement(63));
  assert.equal(aq.find((q) => q.id === 'b7lb-a1').answer, m.complement(m.angleAt(2).deg));
  assert.equal(aq.find((q) => q.id === 'b7lb-a2').answer, m.supplement(m.complement(m.angleAt(4).deg)));

  // Check figHook stem angle matches 35 deg within <= 1 deg
  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('35°') && hookSvg.includes('55°'));
  const hookStem = hookSvg.match(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#15803d"/);
  assert.ok(hookStem, 'figHook green stem present');
  const hookDeg = (Math.atan2(Math.abs(Number(hookStem[3]) - Number(hookStem[1])), Number(hookStem[2]) - Number(hookStem[4])) * 180) / Math.PI;
  assert.ok(Math.abs(hookDeg - 35) <= 1, `figHook angle ${hookDeg.toFixed(2)}° within 1° of 35°`);

  // Check picConnect stem angle matches 34 deg within <= 1 deg
  const p1Svg = pq.find((q) => q.id === 'b7lb-p1').figure.svg;
  const p1Stem = p1Svg.match(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#15803d"/);
  assert.ok(p1Stem, 'picConnect green stem present');
  const p1Deg = (Math.atan2(Math.abs(Number(p1Stem[3]) - Number(p1Stem[1])), Number(p1Stem[2]) - Number(p1Stem[4])) * 180) / Math.PI;
  assert.ok(Math.abs(p1Deg - 34) <= 1, `picConnect angle ${p1Deg.toFixed(2)}° within 1° of 34°`);

  // Check unified table values in applySvg
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('12°') && applySvg.includes('24°') && applySvg.includes('35°'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b7-responses'));
  assert.ok(linked.includes('m7-angles'));
});

test('b7-light-bend: widget meets Rule 44, hides 66° and 125° before solve, ticks all 4 tasks', () => {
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
  assert.ok(texts.length >= 4);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= minFont, `font ${t.attrs['font-size']} >= ${minFont.toFixed(1)}`));

  const readout = findAll(host, (n) => n.className === 'b7lb-card')[0];
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-day'] === '4')[0].click();
  assert.ok(!readout.textContent.includes('66°'), 'must hide 66° before check-comp');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-day'] === '6')[0].click();
  assert.ok(!readout.textContent.includes('125°'), 'must hide 125° before check-supp');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-side'] === 'left')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '66')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === '125')[0].click();

  assert.equal(done['try-side'], true);
  assert.equal(done['try-days'], true);
  assert.equal(done['check-comp'], true);
  assert.equal(done['check-supp'], true);
});

test('b7-light-bend: level ground and same-side lean are stated; "two angles summing to 90°" wording; 23, 117, 78, 114', () => {
  const pq = lesson.steps.practice.questions, aq = lesson.steps.apply.questions;
  const p2 = pq.find((q) => q.id === 'b7lb-p2');
  assert.match(p2.prompt.vi, /nền nằm ngang/);
  assert.match(p2.prompt.vi, /cùng một phía/);
  assert.match(p2.prompt.en, /level ground/);
  assert.match(p2.prompt.en, /same side/);
  assert.match(lesson.steps.apply.intro.vi, /nền nằm ngang/);
  assert.match(lesson.steps.apply.intro.vi, /cùng một phía/);
  assert.match(lesson.steps.hook.scenario.vi, /nền nằm ngang/);
  ['b7lb-p3', 'b7lb-p4', 'b7lb-p5'].forEach((id) => assert.match(pq.find((q) => q.id === id).prompt.vi, /nền (vẫn )?nằm ngang|Nền vẫn nằm ngang/i, id));
  // "phụ nhau" only appears together with the "tổng 90°" explanation
  const src = JSON.stringify(lesson.steps);
  const term = lesson.terms.find((t) => t.vi === 'hai góc phụ nhau');
  assert.match(term.note.vi, /tổng số đo bằng 90°/);
  for (let i = src.indexOf('phụ nhau'); i >= 0; i = src.indexOf('phụ nhau', i + 1)) {
    const near = src.slice(Math.max(0, i - 900), i + 200);
    assert.match(near, /tổng (số đo bằng )?90°/, near);
  }
  assert.ok(!/góc phụ(?! nhau)/.test(src), 'use "hai góc có tổng 90°" instead of "góc phụ"');
  const hook = lesson.steps.hook;
  assert.match(hook.options[hook.answer].text.vi, /có tổng 90°/);
  // figures show the level ground
  assert.ok(hook.figure.svg.includes('Nền nằm ngang'));
  assert.ok(pq.find((q) => q.id === 'b7lb-p1').figure.svg.includes('Nền nằm ngang'));
  assert.equal(pq.find((q) => q.id === 'b7lb-p2').answer, 35 - 12);
  assert.equal(pq.find((q) => q.id === 'b7lb-p4').answer, 180 - 63);
  assert.equal(aq.find((q) => q.id === 'b7lb-a1').answer, 90 - 12);
  assert.equal(aq.find((q) => q.id === 'b7lb-a2').answer, 180 - (90 - 24));
  assert.deepEqual([23, 117, 78, 114], ['b7lb-p2', 'b7lb-p4'].map((id) => pq.find((q) => q.id === id).answer).concat(['b7lb-a1', 'b7lb-a2'].map((id) => aq.find((q) => q.id === id).answer)));
});

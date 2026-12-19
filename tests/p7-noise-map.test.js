'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-noise-map';
const W = ID + '/noise-line';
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

test('p7-noise-map: model returns series, peak and quietest place', () => {
  const ys = m.series('yard');
  assert.equal(ys.length, 4);
  const pk = m.peak('yard');
  assert.equal(pk.hour, 10);
  assert.equal(pk.db, 84);
  assert.equal(m.quietest(10), 'library');
  assert.equal(m.quietest(7), 'library');
  assert.equal(m.check('check-peak', 10), true);
  assert.equal(m.check('check-corner', 'library'), true);
});

test('p7-noise-map: widget hides peak and recommendation initially (Rule 31), font >= 18, completes tasks', () => {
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
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, 'widget SVG font-size >= 18'));

  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  assert.ok(!readout.textContent.includes('Đỉnh ồn: 10h'), 'initial state must not leak peak hour');
  assert.ok(!readout.textContent.includes('Chọn góc đọc sách!'), 'initial state must not leak reading corner');

  const btns = findAll(host, (n) => n.tagName === 'BUTTON');
  btns[0].click(); // gate
  btns[3].click(); // library
  btns.find((b) => b.textContent === '10h').click();
  btns.filter((b) => b.textContent.includes('Thư viện')).pop().click();

  assert.equal(done['try-places'], true);
  assert.equal(done['check-peak'], true);
  assert.equal(done['check-corner'], true);
});

test('p7-noise-map: every numeric answer matches formula and links exist', () => {
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['p7nm-p2'].answer, 79 - 62);
  assert.equal(byId['p7nm-p4'].answer, 79 - 48);
  assert.equal(byId['p7nm-a1'].answer, 76 - 49);
  assert.equal(byId['p7nm-a2'].answer, 49 - 41);
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p7-sound'));
  assert.ok(linked.includes('m7-data'));
});

test('p7-noise-map: 70 dB is only a comparison mark; level and listening time both matter; no all-day overclaim', () => {
  const src = JSON.stringify(lesson);
  ['ngưỡng an toàn', 'vượt ngưỡng', 'ngưỡng 70', 'safety threshold', '70 dB guideline', '70 dB threshold', 'harms ears', 'well below 70 dB all day']
    .forEach((bad) => assert.ok(!src.includes(bad), 'must not frame 70 dB as a safety threshold: ' + bad));
  const term = lesson.terms.find((t) => /70 dB/.test(t.vi));
  assert.match(term.vi, /mốc so sánh 70 dB/);
  assert.match(term.note.vi, /không phải ranh giới an toàn/);
  assert.match(term.note.vi, /thời gian nghe/);
  const callout = lesson.steps.why.blocks.find((b) => b.type === 'callout');
  assert.match(callout.text.vi, /chỉ để so sánh/);
  assert.match(callout.text.vi, /cả mức âm và thời gian nghe/);
  assert.match(callout.text.en, /both sound level and listening time/);
  assert.match(lesson.steps.hook.reveal.vi, /mốc 70 dB dùng để so sánh trong bài/);
  assert.ok(!/ngưỡng/.test(lesson.steps.hook.reveal.vi));
  const c1 = lesson.steps.why.blocks.find((b) => b.question && b.question.id === 'p7nm-c1').question;
  assert.match(c1.prompt.vi, /mốc 70 dB dùng để so sánh trong bài/);
  const a3 = lesson.steps.apply.questions.find((q) => q.id === 'p7nm-a3');
  assert.ok(!/cả ngày|suốt/.test(a3.prompt.vi) && !/all-day|all day/.test(a3.prompt.en));
  assert.match(a3.prompt.vi, /4 mốc giờ đã đo/);
  assert.match(a3.explain.vi, /chỉ đúng tại 4 mốc này/);
  assert.match(a3.explain.en, /only for these 4 readings/);
  const r1 = lesson.steps.review.cards.find((c) => c.id === 'p7nm-r1');
  assert.match(r1.back.vi, /thời gian nghe/);
  assert.match(r1.back.vi, /chỉ để so sánh/);
});

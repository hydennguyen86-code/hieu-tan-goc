'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-weather-chance';
const W = ID + '/weather-tally';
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

test('s3-weather-chance: pure model tally, classify and check', () => {
  assert.equal(m.days.length, 30);
  assert.equal(m.tally(m.days, 'rain'), 16);
  assert.equal(m.tally(m.days, 'cloud'), 9);
  assert.equal(m.tally(m.days, 'sun'), 5);
  assert.equal(m.tally(m.days, 'rain') + m.tally(m.days, 'cloud') + m.tally(m.days, 'sun'), 30);
  assert.equal(m.classify('rain-tomorrow'), 'possible');
  assert.equal(m.classify('snow-card'), 'impossible');
  assert.equal(m.classify('any-card'), 'certain');
  assert.equal(JSON.stringify(m.box), JSON.stringify(['sun', 'rain', 'cloud']));
  assert.ok(!m.box.includes('snow'), 'the closed box has no snow card');
  assert.equal(m.classify('snow-hcm'), null, 'no event claims snow in a real tropical city is impossible');
  assert.equal(m.classify('sun-east'), 'certain');
  assert.equal(m.check({ kind: 'tally', weather: 'rain' }, 16), true);
  assert.equal(m.check({ kind: 'tally', weather: 'rain' }, 14), false);
  assert.equal(m.check({ kind: 'classify', eventId: 'snow-card' }, 'impossible'), true);
  assert.equal(m.check({ kind: 'classify', eventId: 'snow-card' }, 'possible'), false);
});

test('s3-weather-chance: recompute numeric answers, figure numbers and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3wc-p2').answer, 14 - 7);
  assert.equal(pq.find((q) => q.id === 's3wc-p4').answer, 4 * 5 + 3);
  assert.equal(aq.find((q) => q.id === 's3wc-a1').answer, 19 + 8);
  assert.equal(aq.find((q) => q.id === 's3wc-a2').answer, 19 - 4);

  const connectSvg = pq.find((q) => q.id === 's3wc-p1').figure.svg;
  assert.ok(connectSvg.includes('14') && connectSvg.includes('9') && connectSvg.includes('7'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('19 ngày') && applySvg.includes('8 ngày') && applySvg.includes('4 ngày'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-climate-zones'));
  assert.ok(linked.includes('m3-chance'));
});

test('s3-weather-chance: widget runs in fake DOM, hides 16 at start, SVG font >= 18, ticks all 4 tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 30);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, 'widget SVG font-size >= 18'));

  // Rule 31: initial readout must not leak 16 rainy days
  const readout = findAll(host, (n) => n.className === 's3wc-card')[0];
  assert.ok(!readout.textContent.includes('16'), 'must not leak 16 before check-rain');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-filter'] === 'rain')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '16')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === 'impossible')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q3'] === 'possible')[0].click();

  assert.equal(done['filter-rain'], true);
  assert.equal(done['check-rain'], true);
  assert.equal(done['check-snow'], true);
  assert.equal(done['check-tomorrow'], true);
});

test('s3-weather-chance: no claim that tropical places can never get snow; impossible uses a closed card box', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const src = ['lesson.js', 'widgets.js'].map((f) => fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, f), 'utf8')).join('\n');
  [/nhiệt đới không có tuyết/i, /không thể có tuyết/i, /tropical[^'"\n]{0,40}no snow/i, /snow cannot fall/i,
    /tuyết[^'"\n]{0,30}(Hồ Chí Minh|HCM|Cần Thơ)/i, /(Ho Chi Minh|HCM|Can Tho)[^'"\n]{0,40}snow/i, /snow[^'"\n]{0,30}(Ho Chi Minh|HCM|Can Tho)/i]
    .forEach((re) => assert.ok(!re.test(src), 'overclaim still present: ' + re));

  const blocks = lesson.steps.why.blocks;
  const c2 = blocks.find((b) => b.type === 'check' && b.question.id === 's3wc-c2').question;
  assert.match(c2.prompt.vi, /Nắng, Mưa, Mây/);
  assert.match(c2.prompt.vi, /thẻ Tuyết/);
  assert.match(c2.prompt.en, /Snow card/);
  const right = c2.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.vi, 'Không thể');
  assert.match(c2.explain.vi, /chắc chắn/);

  const task = lesson.steps.explore.tasks.find((t) => t.id === 'check-snow');
  assert.match(task.text.vi, /thẻ tuyết/);

  const kp = lesson.steps.summary.keyPoints.map((k) => k.text.vi).join(' ');
  assert.match(kp, /thẻ tuyết/);
  const r4 = lesson.steps.review.cards.find((c) => c.id === 's3wc-r4');
  assert.match(r4.front.vi, /Nắng, Mưa, Mây/);
  assert.match(r4.back.vi, /chắc chắn/);

  const a3 = lesson.steps.apply.questions.find((q) => q.id === 's3wc-a3');
  assert.ok(a3.options.some((o) => /thẻ Tuyết/.test(o.text.vi) && !o.correct));
});

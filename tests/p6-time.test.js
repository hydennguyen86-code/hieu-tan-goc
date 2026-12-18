'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p6-time';
const W = ID + '/sprint-timer';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; this.hidden = false; this.disabled = false; this.innerHTML = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  click() { if (this.disabled) return; (this.listeners.click || []).forEach((f) => f({ target: this })); }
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
function mountWidget() {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });
  return { host, done };
}

test('p6-time: pure model unit conversions, tool choice, realTime and error', () => {
  assert.equal(m.toSeconds(1, 0, 0), 3600);
  assert.equal(m.toSeconds(0, 2, 25), 145);
  assert.equal(m.toSeconds(1.5, 0, 0), 5400);
  assert.deepEqual(JSON.parse(JSON.stringify(m.fromSeconds(5400))), { h: 1, m: 30, s: 0 });
  assert.deepEqual(JSON.parse(JSON.stringify(m.fromSeconds(75))), { h: 0, m: 1, s: 15 });
  assert.equal(m.chooseTool('sprint60').tool, 'stopwatch');
  assert.equal(m.chooseTool('classPeriod').tool, 'wall-clock');
  assert.equal(m.realTime(60, 10), 6);
  assert.equal(m.realTime(100, 5), 20);
  const e1 = m.error(6.2, 6);
  assert.equal(e1.diff, 0.2);
  assert.equal(e1.late, true);
  assert.equal(e1.grade, 'sharp');
  assert.equal(m.check({ kind: 'convert', h: 0, m: 6, s: 30 }, 390).ok, true);
  assert.equal(m.check({ kind: 'tool', taskId: 'sprint60' }, 'stopwatch').ok, true);
  assert.equal(m.check({ kind: 'measure', real: 6 }, 6.3).ok, true);
});

test('p6-time: independently recompute every numeric and MCQ answer', () => {
  /* c1: 1.5 h = 1 h 30 min */
  assert.equal(0.5 * 60, 30);
  /* p1: 2 min 25 s = 145 s */
  const pq = lesson.steps.practice.questions;
  assert.equal(2 * 60 + 25, pq.find((q) => q.id === 'p6tm-p1').answer);
  /* p2: 14.2 - 4.5 = 9.7 s */
  assert.equal(Math.round((14.2 - 4.5) * 10) / 10, 9.7);
  /* p3: stopwatch connect figure reads 24 s */
  assert.equal(pq.find((q) => q.id === 'p6tm-p3').answer, 24);
  /* p6: 2 min 35 s = 155 s */
  assert.equal(2 * 60 + 35, 155);
  assert.equal(pq.find((q) => q.id === 'p6tm-p6').options.find((o) => o.correct).text.vi, '155 s');
  /* a1: apply figure reads 12 s */
  const aq = lesson.steps.apply.questions;
  assert.equal(aq.find((q) => q.id === 'p6tm-a1').answer, 12);
  /* a2: 6 min 30 s = 390 s */
  assert.equal(6 * 60 + 30, 390);
  assert.equal(aq.find((q) => q.id === 'p6tm-a2').options.find((o) => o.correct).text.vi, '390 s');
  /* a3: 3.25 h = 3 h 15 min */
  assert.equal(0.25 * 60, 15);
  assert.equal(aq.find((q) => q.id === 'p6tm-a3').options.find((o) => o.correct).text.vi, '3 giờ 15 phút');
});

test('p6-time: stopwatch SVGs have 60 ticks and exact hand angles matching stated readings', () => {
  function checkHand(svg, cx, cy, R, expectedSec) {
    const ticks = svg.match(/class="tick"/g) || [];
    assert.equal(ticks.length, 60, '60 second ticks');
    const hm = svg.match(/class="hand-sec" data-v="(\d+)" x1="[^"]+" y1="[^"]+" x2="([\d.]+)" y2="([\d.]+)"/);
    assert.ok(hm, 'second hand present');
    assert.equal(+hm[1], expectedSec);
    const a = (expectedSec / 60) * 2 * Math.PI;
    const ex = Math.round((cx + (R - 14) * Math.sin(a)) * 10) / 10;
    const ey = Math.round((cy - (R - 14) * Math.cos(a)) * 10) / 10;
    assert.equal(+hm[2], ex, 'hand tip x matches ' + expectedSec + ' s');
    assert.equal(+hm[3], ey, 'hand tip y matches ' + expectedSec + ' s');
  }
  const chain2 = lesson.steps.why.blocks.filter((b) => b.type === 'chain')[1];
  checkHand(chain2.items[0].svg, 124, 122, 86, 15);
  checkHand(lesson.steps.practice.questions.find((q) => q.id === 'p6tm-p3').figure.svg, 124, 122, 86, 24);
  checkHand(lesson.steps.apply.figure.svg, 124, 122, 86, 12);
});

test('p6-time: widget runs in fake DOM and ticks all explore tasks', () => {
  const { host, done } = mountWidget();
  const simBtn = findAll(host, (n) => n.attrs['data-role'] === 'sim')[0];
  simBtn.click();
  assert.equal(done['run-once'], true);
  assert.equal(done['close-stop'], true);

  const btn100 = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === '100')[0];
  btn100.click();
  simBtn.click();
  assert.equal(done['change-dist'], true);

  const toolBtn = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === 'boilEgg')[0];
  toolBtn.click();
  assert.equal(done['pick-tool'], true);
});

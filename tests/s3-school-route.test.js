'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-school-route';
const W = ID + '/street-map';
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
  keydown(key) { (this.listeners.keydown || []).forEach((f) => f({ key, target: this, preventDefault() {} })); }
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

test('s3-school-route: pure model geometry is consistent (Rule 45), dirOf, routeLength, isSafe and check', () => {
  assert.equal(m.dirOf('home', 'market'), 'N');
  assert.equal(m.dirOf('market', 'school'), 'E');
  assert.equal(m.dirOf('home', 'park'), 'E');
  assert.equal(m.dirOf('park', 'corner'), 'N');
  assert.equal(m.dirOf('corner', 'school'), 'W');
  assert.equal(m.routeLength(m.routes.market.segments), 750);
  assert.equal(m.routeLength(m.routes.park.segments), 950);
  // Verify every segment's Euclidean length matches its labelled m
  Object.values(m.routes).forEach((r) => {
    r.segments.forEach((s) => {
      const a = m.nodes[s.from], b = m.nodes[s.to];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      assert.equal(dist, s.m, `Segment ${s.from}->${s.to} must match geometry`);
    });
  });
  assert.equal(m.isSafe('park'), true);
  assert.equal(m.isSafe('market'), false);
  assert.equal(m.check({ kind: 'length', routeId: 'park' }, 950), true);
  assert.equal(m.check({ kind: 'length', routeId: 'park' }, 750), false);
  assert.equal(m.check({ kind: 'safe' }, 'park'), true);
  assert.equal(m.check({ kind: 'safe' }, 'market'), false);
});

test('s3-school-route: recompute numeric answers, picConnect scale ratio (Rule 45), and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3sr-p2').answer, 1150 - 920);
  assert.equal(pq.find((q) => q.id === 's3sr-p4').answer, m.routeLength([{ m: 340 }, { m: 470 }]));
  assert.equal(aq.find((q) => q.id === 's3sr-a1').answer, m.routeLength([{ m: 620 }, { m: 500 }]));
  assert.equal(aq.find((q) => q.id === 's3sr-a2').answer, m.routeLength([{ m: 620 }, { m: 500 }]) - m.routeLength([{ m: 480 }, { m: 460 }]));

  // Verify picConnect 380 m vertical leg is drawn proportionally longer than 260 m horizontal leg
  const p1Svg = pq.find((q) => q.id === 's3sr-p1').figure.svg;
  const lines = [...p1Svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)];
  assert.ok(lines.length >= 2);
  const lenH = Math.hypot(Number(lines[0][3]) - Number(lines[0][1]), Number(lines[0][4]) - Number(lines[0][2]));
  const lenV = Math.hypot(Number(lines[1][3]) - Number(lines[1][1]), Number(lines[1][4]) - Number(lines[1][2]));
  assert.ok(lenV > lenH, '380 m leg must be drawn longer than 260 m leg');
  assert.ok(Math.abs(lenV / lenH - 380 / 260) < 0.02, 'picConnect scale ratio matches 380/260');

  // The "Trường/School" label must clear the English title line "Map (↑ North · assumed)" (reviewer: labels touched)
  const enTitleY = Number(p1Svg.match(/<text class="en"[^>]*y="(\d+)"[^>]*>Map \(/)[1]);
  const schoolViY = Number(p1Svg.match(/<text class="vi"[^>]*y="(\d+)"[^>]*>Trường</)[1]);
  assert.ok(schoolViY - 18 - enTitleY >= 24, 'at least 24 px between EN title baseline and top of "Trường" label');
  const vb = Number(p1Svg.match(/viewBox="0 0 400 (\d+)"/)[1]);
  const maxY = Math.max(...[...p1Svg.matchAll(/ y="(\d+)"/g)].map((x) => Number(x[1])));
  assert.ok(maxY < vb - 6, 'all labels stay inside the card');

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('250 + 350 m') && hookSvg.includes('300 + 400 m'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('480 m + 460 m') && applySvg.includes('620 m + 500 m'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-directions'));
  assert.ok(linked.includes('m3-km'));
});

test('s3-school-route: widget meets Rule 44/46, hides 950 m before solve, no spoiler labels in Task 2 buttons, ticks all 4 tasks', () => {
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
  assert.ok(texts.length >= 6);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= minFont, `font ${t.attrs['font-size']} >= ${minFont.toFixed(1)}`));

  // Rule 46: interactive SVG segments support role="button", tabindex="0", aria-label, and Enter key
  const segBtns = findAll(host, (n) => n.tagName === 'line' && n.attrs.role === 'button');
  assert.ok(segBtns.length === 5, '5 clickable route segments');
  segBtns.forEach((s) => {
    assert.equal(s.attrs.tabindex, '0');
    assert.ok(s.attrs['aria-label'] && s.attrs['aria-label'].includes('/'));
  });

  // Task 2 buttons must not contain sidewalk/traffic light spoilers
  const q2Btns = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2']);
  q2Btns.forEach((b) => assert.ok(!/vỉa hè|sidewalk/i.test(b.textContent), 'Task 2 buttons must not spoil safety answer'));

  const readout = findAll(host, (n) => n.className === 's3sr-card')[0];
  // Trigger park via keyboard Enter on SVG segment
  segBtns.find((s) => s.attrs['data-seg-route'] === 'park').keydown('Enter');
  assert.ok(!readout.textContent.includes('950'), 'must hide 950 m before check-len');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-route'] === 'market')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '950')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === 'park')[0].click();

  assert.equal(done['try-route1'], true);
  assert.equal(done['try-route2'], true);
  assert.equal(done['check-len'], true);
  assert.equal(done['check-safe'], true);
});

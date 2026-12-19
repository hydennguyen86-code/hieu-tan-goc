'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b8-uv-index';
const W = ID + '/uv-shadow-lab';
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
  keydown(key) { (this.listeners.keydown || []).forEach((f) => f({ key, preventDefault() {} })); }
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

test('b8-uv-index: pure model checks WHO bands, symmetric shadows (Rule 45/57), shortestShadowHour', () => {
  assert.equal(m.bandOf(2).id, 'low');
  assert.equal(m.bandOf(4).id, 'mod');
  assert.equal(m.bandOf(7).id, 'high');
  assert.equal(m.bandOf(9).id, 'vhigh');
  assert.equal(m.bandOf(11).id, 'ext');
  // Symmetry around solar noon 12:00
  assert.equal(m.DATA[0].shadowM, m.DATA[4].shadowM);
  assert.equal(m.DATA[1].shadowM, m.DATA[3].shadowM);
  assert.equal(m.shortestShadowHour(), 12);
  assert.equal(m.check('pick-shadow-warn', 12), true);
  assert.equal(m.check('pick-shadow-warn', 8), false);
  assert.equal(m.check('pick-cover', 'shade-full'), true);
  assert.equal(m.check('pick-cover', 'none'), false);
  assert.equal(m.personPx(), 48);
  assert.equal(m.shadowPx(2.4), 72);
  assert.equal(m.shadowPx(1.0), 30);
  assert.equal(m.shadowPx(0.4), 12);
});

test('b8-uv-index: widget hides WHO bands on wrong guess (Rule 41/60), independent tasks (Rule 53), accessible (Rule 44/46)', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const svg = findAll(host, (n) => n.tagName === 'svg')[0];
  assert.equal(svg.attrs.role, 'group');
  const hourBtns = findAll(svg, (n) => n.attrs['data-hour'] != null);
  assert.equal(hourBtns.length, 5);
  hourBtns.forEach((b) => {
    assert.equal(b.attrs.role, 'button');
    assert.equal(b.attrs.tabindex, '0');
    assert.ok(b.attrs['aria-label']);
  });
  findAll(svg, (n) => n.tagName === 'text').forEach((t) => {
    assert.ok(Number(t.attrs['font-size']) >= 18);
  });

  // Wrong hour click must NOT reveal WHO color bands (Rule 41 & 60)
  hourBtns.find((b) => b.attrs['data-hour'] === '8').click();
  assert.equal(done['pick-shadow-warn'], undefined);
  assert.equal(findAll(host, (n) => n.attrs['data-band'] != null).length, 0);

  // Solve Task 2 first: must NOT leak Task 1 (Rule 53)
  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  findAll(host, (n) => n.attrs['data-cover'] === 'shade-full')[0].click();
  assert.equal(done['pick-cover'], true);
  assert.ok(readout.textContent.includes('Giờ bóng ngắn nhất: ?'));

  // Solve Task 1 via keyboard Enter: reveals WHO bands & updates proportional shadow to 12px (0.4 m)
  findAll(host, (n) => n.attrs['data-hour'] === '12')[0].keydown('Enter');
  assert.equal(done['pick-shadow-warn'], true);
  assert.equal(findAll(host, (n) => n.attrs['data-band'] != null).length, 4);
  const shadowLine = findAll(host, (n) => n.attrs['data-shadow-px'] != null)[0];
  assert.equal(Number(shadowLine.attrs['data-shadow-px']), 12);
});

test('b8-uv-index: Band-based questions verified (Rule 61), connect SVG dots exact, links both related', () => {
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['b8uv-p2'].type, 'mcq');
  assert.equal(byId['b8uv-p3'].type, 'mcq');
  assert.equal(byId['b8uv-a1'].type, 'mcq');

  const p1Svg = byId['b8uv-p1'].figure.svg;
  assert.equal((p1Svg.match(/data-uv="/g) || []).length, 6);

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b8-skin-temperature'));
  assert.ok(linked.includes('m8-functions-graphs'));
});

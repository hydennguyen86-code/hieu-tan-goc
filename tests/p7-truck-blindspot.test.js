'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-truck-blindspot';
const W = ID + '/mirror-fov-lab';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; this.disabled = false; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'disabled') this.disabled = true; }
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

test('p7-truck-blindspot: driver eye is inside cab, mirror ahead of eye, exact reflection law', () => {
  /* Eye strictly inside cab (y in 44..92) and mirror ahead of eye (MIRROR_Y < EYE.y) */
  assert.ok(m.EYE.x > m.CAB.x && m.EYE.x < m.CAB.x + m.CAB.w);
  assert.ok(m.EYE.y > m.CAB.y && m.EYE.y < m.CAB.y + m.CAB.h);
  assert.ok(m.MIRROR_Y < m.EYE.y);

  assert.equal(m.EYE_IMG.x, m.EYE.x);
  assert.equal(m.MIRROR_Y - m.EYE_IMG.y, m.EYE.y - m.MIRROR_Y);

  assert.ok(Math.abs(m.incidentAngleDeg(m.MIRROR_X1) - m.reflectedAngleDeg(m.MIRROR_X1)) < 0.01);
  assert.ok(Math.abs(m.incidentAngleDeg(m.MIRROR_X2) - m.reflectedAngleDeg(m.MIRROR_X2)) < 0.01);

  const byId = Object.fromEntries(m.POSITIONS.map((p) => [p.id, p]));
  assert.equal(m.inMirrorCone(byId.front.x, byId.front.y), false);
  assert.equal(m.inMirrorCone(byId.beside.x, byId.beside.y), false);
  assert.equal(m.inMirrorCone(byId.rear.x, byId.rear.y), false);
  assert.equal(m.inMirrorCone(byId.safe.x, byId.safe.y), true);
  assert.equal(m.checkVisibleSpot('safe'), true);
  assert.equal(m.checkVisibleSpot('beside'), false);
});

test('p7-truck-blindspot: clickable SVG map locks cone until visible spot found (Rule 31/41/46/60)', () => {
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

  /* Accessible SVG buttons exist */
  const spotBeside = findAll(host, (n) => n.attrs['data-spot'] === 'beside')[0];
  assert.equal(spotBeside.attrs.role, 'button');
  assert.equal(spotBeside.attrs.tabindex, '0');

  /* Wrong spot keeps cone hidden */
  spotBeside.click();
  assert.equal(done['find-visible'], undefined);
  assert.equal(findAll(host, (n) => n.attrs['data-cone'] === '1').length, 0);

  /* Correct spot (safe) reveals cone and completes Task 1 */
  findAll(host, (n) => n.attrs['data-spot'] === 'safe')[0].click();
  assert.equal(done['find-visible'], true);
  assert.equal(findAll(host, (n) => n.attrs['data-cone'] === '1').length, 1);

  /* Clicking 2 more spots completes inspect-zones */
  findAll(host, (n) => n.attrs['data-spot'] === 'front')[0].click();
  findAll(host, (n) => n.attrs['data-spot'] === 'beside')[0].click();
  assert.equal(done['inspect-zones'], true);
});

test('p7-truck-blindspot: exact SVG geometry, numeric answers, and related links', () => {
  assert.equal(lesson.steps.hook.answer, 2);
  const whyItems = lesson.steps.why.blocks[1].items;
  assert.ok(whyItems[0].svg.includes('176,92 232,92 380,159 380,192 256,192'));
  assert.ok(whyItems[1].svg.includes('144,104 144,196 340,196'));

  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['p7tb-p2'].answer, 20 * 440 / 40);
  assert.equal(byId['p7tb-a1'].answer, 53 - 18);

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p7-reflection'));
  assert.ok(linked.includes('m7-angles'));
});

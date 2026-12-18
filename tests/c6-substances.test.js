'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c6-substances';
const W = ID + '/sort-lab';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; this.hidden = false; this.disabled = false; }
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

test('c6-substances: pure model classifications for objects and properties', () => {
  assert.equal(m.cards('origin').length, 5);
  assert.equal(m.cards('props').length, 5);
  assert.deepEqual(JSON.parse(JSON.stringify(m.kindOf('bamboo'))), { origin: 'natural', living: 'living' });
  assert.deepEqual(JSON.parse(JSON.stringify(m.kindOf('pebble'))), { origin: 'natural', living: 'nonliving' });
  assert.deepEqual(JSON.parse(JSON.stringify(m.kindOf('glass-cup'))), { origin: 'manmade', living: 'nonliving' });
  assert.equal(m.propertyType('sugar-dissolve'), 'physical');
  assert.equal(m.propertyType('sugar-burn'), 'chemical');
  assert.equal(m.propertyType('water-boil'), 'physical');
  assert.equal(m.propertyType('iron-rust'), 'chemical');
  assert.equal(m.check({ mode: 'origin', id: 'glass-cup', bucket: 'manmade' }).ok, true);
  assert.equal(m.check({ mode: 'living', id: 'bamboo', bucket: 'nonliving' }).ok, false);
  assert.equal(m.check({ mode: 'props', id: 'water-boil', bucket: 'physical' }).ok, true);
});

test('c6-substances: verify all lesson classify buckets, MCQs and safety callout', () => {
  const pq = lesson.steps.practice.questions;
  const p2 = pq.find((q) => q.id === 'c6sb-p2');
  assert.deepEqual(Array.from(p2.items.map((i) => i.bucket)), ['object', 'substance', 'object', 'substance', 'substance', 'object']);

  const p4 = pq.find((q) => q.id === 'c6sb-p4');
  assert.deepEqual(Array.from(p4.items.map((i) => i.bucket)), ['physical', 'physical', 'chemical', 'chemical', 'chemical', 'physical']);

  /* Safety warning in step 3 and safe home mission */
  const warn = lesson.steps.why.blocks.find((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn, 'warning callout present in why step');
  assert.match(warn.text.vi, /bố mẹ hoặc thầy cô/);
  assert.match(warn.text.vi, /không nếm/i);
  assert.doesNotMatch(lesson.steps.apply.mission.vi, /đốt|đèn cồn|lửa|đun/);
});

test('c6-substances: key figures contain expected scientific classifications', () => {
  const chains = lesson.steps.why.blocks.filter((b) => b.type === 'chain');
  const objSvg = chains[0].items[0].svg;
  assert.ok(objSvg.includes('Vật thể tự nhiên') && objSvg.includes('Vật thể nhân tạo'));
  assert.ok(objSvg.includes('Vật sống') && objSvg.includes('Vật không sống'));
  const sugarSvg = chains[1].items[0].svg;
  assert.ok(sugarSvg.includes('Đường tan') && sugarSvg.includes('Đường cháy') && sugarSvg.includes('Ra than đen'));
});

test('c6-substances: widget runs in fake DOM and ticks all explore tasks', () => {
  const { host, done } = mountWidget();
  const clickPick = (cardId, bucket) => {
    const btn = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-card'] === cardId && n.attrs['data-bucket'] === bucket)[0];
    assert.ok(btn, 'pick button ' + cardId + ' -> ' + bucket);
    btn.click();
  };
  clickPick('bamboo', 'natural');
  clickPick('pebble', 'natural');
  clickPick('glass-cup', 'manmade');
  clickPick('fish', 'natural');
  clickPick('bowl', 'manmade');
  assert.equal(done['sort-origin'], true);
  assert.equal(done['full-board'], true);

  const tabLiving = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === 'living')[0];
  tabLiving.click();
  clickPick('bamboo', 'living');
  clickPick('pebble', 'nonliving');
  assert.equal(done['sort-living'], true);

  const tabProps = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === 'props')[0];
  tabProps.click();
  clickPick('sugar-dissolve', 'physical');
  clickPick('sugar-burn', 'chemical');
  assert.equal(done['sort-props'], true);
});

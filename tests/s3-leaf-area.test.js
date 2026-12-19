'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-leaf-area';
const W = ID + '/leaf-grid';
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

function countFromGrid(grid) {
  let full = 0, halfPlus = 0, underHalf = 0, minC = Infinity, maxC = -1;
  grid.forEach((row) => row.forEach((v, c) => {
    if (v === 2) full++;
    else if (v === 1) halfPlus++;
    else if (v === 0) underHalf++;
    if (v >= 0) { if (c < minC) minC = c; if (c > maxC) maxC = c; }
  }));
  return { full, halfPlus, underHalf, total: full + halfPlus, spanCols: maxC >= minC ? maxC - minC + 1 : 0 };
}

test('s3-leaf-area: model computes grid areas and grid arrays match counts (Rule 42)', () => {
  const mitC = countFromGrid(m.LEAVES.mit.grid);
  assert.equal(mitC.full, m.LEAVES.mit.full);
  assert.equal(mitC.halfPlus, m.LEAVES.mit.halfPlus);
  assert.equal(mitC.underHalf, m.LEAVES.mit.underHalf);
  assert.equal(mitC.total, 16);
  const muongC = countFromGrid(m.LEAVES.muong.grid);
  assert.equal(muongC.full, m.LEAVES.muong.full);
  assert.equal(muongC.halfPlus, m.LEAVES.muong.halfPlus);
  assert.equal(muongC.underHalf, m.LEAVES.muong.underHalf);
  assert.equal(muongC.total, 10);
  assert.equal(muongC.spanCols, 7, 'water spinach leaf (7 cm) spans 7 grid columns');

  assert.equal(m.countCells(m.LEAVES.mit), 16);
  assert.equal(m.countCells(m.LEAVES.muong), 10);
  assert.equal(m.compare(m.LEAVES.mit, m.LEAVES.muong), 'mit');
  assert.equal(m.check('check-count', 16), true);
  assert.equal(m.check('check-count', 20), false);
  assert.equal(m.check('check-compare', 'mit'), true);
});

test('s3-leaf-area: widget hides answers initially (Rule 31), uncolored cells before tap, font >= 18, completes tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 3);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, 'widget SVG font-size >= 18'));
  assert.ok(!texts.some((t) => t.textContent.includes('≥') || t.textContent.includes('<')), 'no >= or < symbols in Grade 3 widget');

  const initCells = findAll(host, (n) => n.tagName === 'rect' && n.listeners.click);
  assert.equal(initCells.length, 35, '7x5 grid has 35 interactive cells');
  initCells.forEach((c) => {
    assert.ok(c.attrs.fill === 'none' || /^rgba\(255, 255, 255, 0\.0\d\)$/.test(c.attrs.fill), 'grid cells start uncolored until tapped');
    assert.equal(c.attrs.role, 'button', 'grid cell has role=button (Rule 46)');
    assert.equal(c.attrs.tabindex, '0', 'grid cell has tabindex=0 (Rule 46)');
    assert.ok(c.attrs['aria-label'] && c.attrs['aria-label'].includes('Ô hàng') && c.attrs['aria-label'].includes('Square row'), 'grid cell has bilingual aria-label (Rule 46)');
    assert.ok(c.listeners.keydown && c.listeners.keydown.length > 0, 'grid cell has keydown listener (Rule 46)');
  });

  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  assert.ok(!readout.textContent.includes('16 cm²'), 'initial state must not leak 16 cm²');
  assert.ok(!readout.textContent.includes('10 ô trọn'), 'initial state must not leak full square count (Rule 46)');
  assert.ok(!readout.textContent.includes('6 ô che nửa'), 'initial state must not leak half+ count (Rule 46)');

  const btns = findAll(host, (n) => n.tagName === 'BUTTON');
  btns[1].click(); // switch to muong
  const cells = findAll(host, (n) => n.tagName === 'rect' && n.listeners.click);
  cells[0].click();
  cells[1].listeners.keydown.forEach((fn) => fn({ key: 'Enter', preventDefault() {} }));
  cells[2].listeners.keydown.forEach((fn) => fn({ key: ' ', preventDefault() {} }));
  btns.find((b) => b.textContent.includes('16 cm²')).click();
  btns.find((b) => b.textContent.includes('Jackfruit') && !b.textContent.includes('leaf')).click();

  assert.equal(done['tap-leaf'], true);
  assert.equal(done['mark-cells'], true);
  assert.equal(done['check-count'], true);
  assert.equal(done['check-compare'], true);
});

test('s3-leaf-area: every numeric answer matches formula and links exist', () => {
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['s3la-p2'].answer, 14 + 5);
  assert.equal(byId['s3la-p4'].answer, 42 - 25);
  assert.equal(byId['s3la-a1'].answer, 36 + 19);
  assert.equal(byId['s3la-a2'].answer, 36 - 15);
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-plant-parts'));
  assert.ok(linked.includes('m3-perimeter-area'));
});

test('s3-leaf-area: p5 compares with the counting rule (no claim about true area); a3 uses two concrete assumed measurements', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  const p5 = pq.find((q) => q.id === 's3la-p5');
  const right5 = p5.options.find((o) => o.correct);
  assert.match(right5.text.vi, /Tăng thêm 6 ô so với quy tắc đếm/);
  assert.match(right5.text.en, /6 more squares than the counting rule/);
  const p5raw = JSON.stringify(p5);
  assert.ok(!/diện tích thật|thực tế|real leaf area|overestimat|too high/.test(p5raw), 'p5 must not assert the true area is exceeded');

  const a3 = aq.find((q) => q.id === 's3la-a3');
  assert.match(a3.prompt.vi, /34 cm²/);
  assert.match(a3.prompt.vi, /21 cm²/);
  assert.match(a3.prompt.vi, /giả sử/);
  const right3 = a3.options.find((o) => o.correct);
  assert.match(right3.text.vi, /13 ô/);
  assert.equal(34 - 21, 13);
  const overgen = a3.options.find((o) => /Mọi lá/.test(o.text.vi));
  assert.ok(overgen && !overgen.correct, 'overgeneralisation "every shade leaf" must be a distractor');
  assert.match(a3.explain.vi, /phải đo nhiều lá/);

  const raw = JSON.stringify(lesson);
  assert.ok(!/Lá bóng râm to để hứng nắng/.test(raw), 'key point must not claim every shade leaf is big');
  const r4 = lesson.steps.review.cards.find((c) => c.id === 's3la-r4');
  assert.match(r4.back.vi, /không phải lá nào cũng vậy/);
});

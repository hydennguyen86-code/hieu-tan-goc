'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-mirror-angles';
const W = ID + '/kaleidoscope-lab';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; this.value = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  click() { (this.listeners.click || []).forEach((f) => f({ target: this })); }
  fire(t) { (this.listeners[t] || []).forEach((f) => f({ target: this })); }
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

function assertLabelsFitRects(svgStr, label) {
  const rects = [];
  const rRe = /<rect\b([^>]*)\/>/g;
  let rm;
  while ((rm = rRe.exec(svgStr))) {
    const a = rm[1];
    const x = Number((a.match(/\bx="([\d.-]+)"/) || [])[1] || 0);
    const y = Number((a.match(/\by="([\d.-]+)"/) || [])[1] || 0);
    const w = Number((a.match(/\bwidth="([\d.-]+)"/) || [])[1] || 0);
    const h = Number((a.match(/\bheight="([\d.-]+)"/) || [])[1] || 0);
    if (w > 40 && h > 25 && !(x === 0 && y === 0)) rects.push({ x, y, w, h });
  }
  const tRe = /<text\b([^>]*)>([^<]+)<\/text>/g;
  let tm;
  while ((tm = tRe.exec(svgStr))) {
    const a = tm[1], txt = tm[2].trim();
    const x = Number((a.match(/\bx="([\d.-]+)"/) || [])[1] || 0);
    const y = Number((a.match(/\by="([\d.-]+)"/) || [])[1] || 0);
    const fs = Number((a.match(/\bfont-size="([\d.-]+)"/) || [])[1] || 16);
    const enclosing = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
    if (enclosing.length) {
      const box = enclosing.sort((a, b) => a.w * a.h - b.w * b.h)[0];
      const estW = txt.length * 0.55 * fs;
      assert.ok(estW <= box.w - 16, `${label}: "${txt}" (est ${estW.toFixed(1)}) overflows box width ${box.w}`);
    }
  }
}

function assertMinViFontSize(svgStr, minSize, label) {
  const tRe = /<text\b([^>]*)>([^<]+)<\/text>/g;
  let tm;
  while ((tm = tRe.exec(svgStr))) {
    const a = tm[1];
    if (/class="[^"]*\ben\b/.test(a)) continue;
    const fs = Number((a.match(/\bfont-size="([\d.-]+)"/) || [])[1] || 0);
    assert.ok(fs >= minSize, `${label}: font-size ${fs} < ${minSize} on "${tm[2]}"`);
  }
}

test('p7-mirror-angles: pure model enforces even 360/theta angles, Rule 70 exact reflection geometry, and counts', () => {
  m.ANGLES.forEach((theta) => {
    assert.equal((360 / theta) % 2, 0, `angle ${theta} does not have even 360/theta`);
  });
  assert.equal(m.imageCount(90), 3);
  assert.equal(m.imageCount(60), 5);
  assert.equal(m.imageCount(45), 7);
  assert.equal(m.imageCount(30), 11);

  [90, 60, 45, 30].forEach((theta) => {
    const pts = m.computeReflections(220, 188, 88, theta);
    assert.equal(pts.length, 360 / theta);
    pts.forEach((p) => {
      const dist = Math.hypot(p.x - 220, p.y - 188);
      assert.ok(Math.abs(dist - 88) < 0.3, `point at ${theta} deg off circle: ${dist}`);
    });
  });

  const pts90 = m.computeReflections(220, 188, 88, 90);
  const evenImages = pts90.filter((p) => !p.isObject && p.flips % 2 === 0);
  assert.equal(evenImages.length, 1);

  assert.equal(m.check('predict-images', 5), true);
  assert.equal(m.check('predict-images', 6), false);
  assert.equal(m.check('compare-angles', 3), true);
  assert.equal(m.check('compare-angles', 2), false);
});

test('p7-mirror-angles: widget hides images until prediction, unlocks, compares 3+ even angles, accessible SVG', () => {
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
  findAll(svg, (n) => n.tagName === 'text').forEach((t) => {
    assert.ok(Number(t.attrs['font-size']) >= 18);
  });
  assert.ok(svg.textContent.includes('Số ảnh: ?'));

  findAll(host, (n) => n.attrs['data-pred-images'] === '6')[0].click();
  assert.equal(done['predict-images'], undefined);

  findAll(host, (n) => n.attrs['data-pred-images'] === '5')[0].click();
  assert.equal(done['predict-images'], true);
  const svgAfter = findAll(host, (n) => n.tagName === 'svg')[0];
  assert.ok(svgAfter.textContent.includes('Số ảnh: 5'));

  findAll(host, (n) => n.attrs['data-angle'] === '90')[0].click();
  findAll(host, (n) => n.attrs['data-angle'] === '30')[0].click();
  assert.equal(done['compare-angles'], true);
  const svg30 = findAll(host, (n) => n.tagName === 'svg')[0];
  assert.ok(svg30.textContent.includes('Số ảnh: 11'));
});

test('p7-mirror-angles: Rule 70 figConnect coordinates AND odd/even colors, Rule 73/76 font & box-fit', () => {
  assert.equal(lesson.steps.hook.answer, 0);
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['p7ma-p1'].answer, 360 / 30 - 1);
  assert.equal(byId['p7ma-p2'].answer, 360 / (9 + 1));

  // Rule 70 & 75: verify all 6 points in figConnect match exact reflections AND odd/even color parity
  const connectSvg = byId['p7ma-p4'].figure.svg;
  assert.ok(!connectSvg.includes('Còn lại: 5 ảnh'), 'figConnect must not leak answer');
  const found = [];
  const cRe = /<circle[^>]*cx="([\d.-]+)"[^>]*cy="([\d.-]+)"[^>]*fill="([^"]+)"[^>]*data-mirror-pt="([^"]+)"/g;
  let cm;
  while ((cm = cRe.exec(connectSvg))) {
    found.push({ x: Number(cm[1]), y: Number(cm[2]), fill: cm[3], tag: cm[4] });
  }
  assert.equal(found.length, 6);
  const expected = m.computeReflections(280, 126, 58, 60, 24);
  expected.forEach((exp) => {
    const match = found.find((f) => Math.hypot(f.x - exp.x, f.y - exp.y) < 0.4);
    assert.ok(match, `figConnect missing true reflected image near (${exp.x}, ${exp.y})`);
    const expectedColor = exp.isObject ? '#dc2626' : (exp.flips % 2 === 1 ? '#2563eb' : '#15803d');
    assert.equal(match.fill, expectedColor, `figConnect point ${match.tag} (flips=${exp.flips}) expected ${expectedColor}, got ${match.fill}`);
  });

  // Rule 52: figWhyBounce must not leak p5/p6/a4 answers
  const why1Svg = lesson.steps.why.blocks[0].items[1].svg;
  assert.ok(!why1Svg.includes('đảo trái–phải'), 'figWhyBounce must not leak p5/a4');
  assert.ok(!why1Svg.includes('hấp thụ'), 'figWhyBounce must not leak p6');

  const svgs = [
    ['hook', lesson.steps.hook.figure.svg],
    ['why-0', lesson.steps.why.blocks[0].items[0].svg],
    ['why-1', why1Svg],
    ['summary', lesson.steps.summary.figure.svg],
    ['connect-p4', connectSvg]
  ];
  lesson.steps.summary.keyPoints.forEach((kp, idx) => svgs.push(['kp-' + idx, kp.svg]));
  svgs.forEach(([name, svg]) => {
    assertLabelsFitRects(svg, name);
    assertMinViFontSize(svg, 18, name);
  });

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p7-reflection'));
  assert.ok(linked.includes('m6-symmetry'));
});

test('p7-mirror-angles: Rule 77 phone-real font size >= 17.5 in why figures and widget SVG', () => {
  function checkRealSize(svgStr, label) {
    const vb = svgStr.match(/viewBox="0 0 ([\d.]+)/);
    assert.ok(vb, `${label}: missing viewBox`);
    const vbW = Number(vb[1]);
    const tRe = /<text\b([^>]*)>([^<]+)<\/text>/g;
    let tm;
    while ((tm = tRe.exec(svgStr))) {
      if (/class="[^"]*\ben\b/.test(tm[1])) continue;
      const fs = Number((tm[1].match(/\bfont-size="([\d.-]+)"/) || [])[1] || 0);
      assert.ok((fs * 340) / vbW >= 17.5, `${label}: real px ${(fs * 340 / vbW).toFixed(2)} < 17.5 on "${tm[2]}"`);
    }
  }
  lesson.steps.why.blocks[0].items.forEach((it, i) => checkRealSize(it.svg, 'why-' + i));
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: () => {} });
  const wSvg = findAll(host, (n) => n.tagName === 'svg')[0];
  const vbW = Number(wSvg.attrs.viewBox.split(/\s+/)[2]);
  findAll(wSvg, (n) => n.tagName === 'text').forEach((t) => {
    const fs = Number(t.attrs['font-size']);
    assert.ok((fs * 340) / vbW >= 17.5, `widget: real px ${(fs * 340 / vbW).toFixed(2)} < 17.5 on "${t.textContent}"`);
  });
});

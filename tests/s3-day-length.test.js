'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-day-length';
const W = ID + '/day-clock';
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

test('s3-day-length: model computes daylight minutes and h:m', () => {
  const jun = m.minutesBetween(5, 15, 18, 40);
  const dec = m.minutesBetween(6, 30, 17, 20);
  assert.equal(jun, 805);
  assert.equal(dec, 650);
  const jhm = m.toHM(jun);
  const dhm = m.toHM(dec);
  assert.equal(jhm.h, 13);
  assert.equal(jhm.m, 25);
  assert.equal(dhm.h, 10);
  assert.equal(dhm.m, 50);
  assert.equal(m.check('check-june', '13:25'), true);
  assert.equal(m.check('check-dec', '10:50'), true);
});

test('s3-day-length: widget hides daylight duration initially (Rule 31), font >= 18, completes tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 2);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, 'widget SVG font-size >= 18'));

  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  assert.ok(readout.textContent.includes('? giờ ? phút'), 'initial readout must hide day length');
  assert.ok(!readout.textContent.includes('13 giờ 25 phút'), 'must not leak 13h 25m before check');

  const btns = findAll(host, (n) => n.tagName === 'BUTTON');
  btns[1].click(); // Dec 21
  btns.find((b) => b.textContent.includes('13 giờ 25 phút')).click();
  btns.find((b) => b.textContent.includes('10 giờ 50 phút')).click();

  assert.equal(done['try-seasons'], true);
  assert.equal(done['check-june'], true);
  assert.equal(done['check-dec'], true);
});

test('s3-day-length: every numeric answer matches formula and links exist', () => {
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['s3dl-p2'].answer, 18 - 5);
  assert.equal(byId['s3dl-p4'].answer, 2 * 60 + 10);
  const p3 = m.toHM(m.minutesBetween(6, 40, 17, 25));
  assert.ok(byId['s3dl-p3'].prompt.vi.includes('6 giờ 40 phút đến 17 giờ 25 phút'));
  assert.ok(byId['s3dl-p3'].explain.vi.includes(`${p3.h} giờ ${p3.m} phút`));
  const c1 = lesson.steps.why.blocks.map((b) => b.question).find((q) => q && q.id === 's3dl-c1');
  const c1hm = m.toHM(m.minutesBetween(5, 20, 17, 55));
  assert.ok(c1.prompt.vi.includes('5 giờ 20 phút') && c1.prompt.vi.includes('17 giờ 55 phút'));
  assert.equal(c1.options.find((o) => o.correct).text.vi, `${c1hm.h} giờ ${c1hm.m} phút`);
  const r4 = lesson.steps.review.cards.find((c) => c.id === 's3dl-r4');
  assert.ok(r4.back.vi.endsWith(`được ${m.minutesBetween(12, 55, 13, 10)} phút.`));
  assert.equal(byId['s3dl-a1'].answer, (18 * 60 + 15) - (5 * 60 + 25) - 12 * 60);
  assert.equal(byId['s3dl-a2'].answer, (17 * 60 + 35) - (6 * 60 + 15) - 11 * 60);
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-day-night'));
  assert.ok(linked.includes('m3-clock'));
});

test('s3-day-length: version is 2 and Rule 91 SVG text fits boxes using text-anchor edges (with negative self-tests)', () => {
  const L = KL.lessons['s3-day-length'];
  assert.equal(L.version, 2);

  function checkSvgRule91(svg, label) {
    const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    const vbw = vb ? Number(vb[1]) : 400;
    const vbh = vb ? Number(vb[2]) : 220;
    const rects = [{ x: 0, y: 0, w: vbw, h: vbh }];
    const rectRe = /<rect\b([^>]*?)\/?>/g;
    let rm;
    while ((rm = rectRe.exec(svg)) !== null) {
      const attrs = rm[1];
      const get = (k) => { const mm = attrs.match(new RegExp('\\s' + k + '="([\\d.-]+)"')); return mm ? Number(mm[1]) : null; };
      const rx = get('x') || 0, ry = get('y') || 0, rw = get('width'), rh = get('height');
      if (rw && rh && rw >= 60 && rh >= 24) rects.push({ x: rx, y: ry, w: rw, h: rh });
    }
    const textRe = /<text\b([^>]*)>([^<]*)<\/text>/g;
    let tm;
    const errs = [];
    while ((tm = textRe.exec(svg)) !== null) {
      const attrs = tm[1], txt = tm[2].trim();
      if (!txt) continue;
      const getNum = (k) => { const mm = attrs.match(new RegExp('\\s' + k + '="([\\d.-]+)"')); return mm ? Number(mm[1]) : null; };
      const getStr = (k) => { const mm = attrs.match(new RegExp('\\s' + k + '="([^"]+)"')); return mm ? mm[1] : ''; };
      const x = getNum('x'), y = getNum('y'), fs = getNum('font-size');
      if (x == null || y == null || fs == null) continue;
      const anchor = getStr('text-anchor') || 'start';
      if (fs < 18) errs.push(label + ': font-size ' + fs + ' < 18 for "' + txt + '"');
      const factor = 1; // EN font-size in the SVG is already reduced
      const estW = txt.length * 0.55 * fs * factor;
      let left = x, right = x + estW;
      if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
      else if (anchor === 'end') { left = x - estW; right = x; }
      // Find smallest enclosing rect containing (x, y)
      let box = rects[0];
      for (const r of rects) {
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 12) {
          if (r.w * r.h < box.w * box.h) box = r;
        }
      }
      if (left < box.x + 8 || right > box.x + box.w - 8) {
        errs.push(label + ': "' + txt + '" (' + anchor + ', fs=' + fs + ', estW=' + estW.toFixed(1) + ') edges [' + left.toFixed(1) + ', ' + right.toFixed(1) + '] outside [' + (box.x + 8) + ', ' + (box.x + box.w - 8) + ']');
      }
    }
    return errs;
  }

  // Negative self-test 1: overflowing width
  const badWide = '<svg viewBox="0 0 400 120"><rect x="10" y="10" width="120" height="80"/><text x="70" y="55" text-anchor="middle" font-size="22">Chữ rất dài tràn khung</text></svg>';
  assert.ok(checkSvgRule91(badWide, 'badWide').length > 0, 'must catch overflowing text');

  // Negative self-test 2: off-center middle-anchored text that fits box width but overflows left edge
  const badOffCenter = '<svg viewBox="0 0 400 120"><rect x="10" y="10" width="220" height="80"/><text x="42" y="55" text-anchor="middle" font-size="22">Lệch trái rồi</text></svg>';
  assert.ok(checkSvgRule91(badOffCenter, 'badOffCenter').length > 0, 'must catch off-center middle-anchored text');

  // Walk all SVGs in lesson
  const allErrs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') allErrs.push(...checkSvgRule91(v.svg, trail));
    for (const [k, ch] of Object.entries(v)) walk(ch, trail + '.' + k);
  })(L, 's3-day-length');
  assert.deepEqual(allErrs, [], allErrs.join('\n'));
});

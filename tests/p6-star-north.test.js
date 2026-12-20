'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p6-star-north';
const W = ID + '/north-star-lab';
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

/* Rule 73 & 76 helpers */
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

/* Rule 77: rendered VI font size on 390px phone (~340px card) must be >= 17.5px */
function assertPhoneViFontSize(svgStr, label) {
  const vb = svgStr.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, `${label}: missing viewBox`);
  const vbW = Number(vb[1]);
  const tRe = /<text\b([^>]*)>([^<]+)<\/text>/g;
  let tm;
  while ((tm = tRe.exec(svgStr))) {
    const a = tm[1];
    if (/class="[^"]*\ben\b/.test(a)) continue;
    const fs = Number((a.match(/\bfont-size="([\d.-]+)"/) || [])[1] || 0);
    const rendered = (fs * 340) / vbW;
    assert.ok(rendered >= 17.5, `${label}: rendered VI font ${rendered.toFixed(2)}px < 17.5px (fs=${fs}, vbW=${vbW}) on "${tm[2]}"`);
  }
}

function getStar(svgStr, name) {
  const mStar = svgStr.match(new RegExp(`<circle[^>]*cx="([\\d.-]+)"[^>]*cy="([\\d.-]+)"[^>]*data-star="${name}"`));
  assert.ok(mStar, `missing data-star="${name}"`);
  return { x: Number(mStar[1]), y: Number(mStar[2]) };
}

function getRayAngleDeg(svgStr, city) {
  const re = new RegExp(`<line[^>]*x1="([\\d.-]+)"[^>]*y1="([\\d.-]+)"[^>]*x2="([\\d.-]+)"[^>]*y2="([\\d.-]+)"[^>]*data-city-ray="${city}"`);
  const hit = svgStr.match(re);
  assert.ok(hit, `missing data-city-ray="${city}"`);
  const dx = Number(hit[3]) - Number(hit[1]);
  const dy = Number(hit[2]) - Number(hit[4]);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

function assertFiveTimesCollinear(merak, dubhe, polaris, label) {
  const dGap = Math.hypot(dubhe.x - merak.x, dubhe.y - merak.y);
  const dPol = Math.hypot(polaris.x - dubhe.x, polaris.y - dubhe.y);
  const ratio = dPol / dGap;
  assert.ok(ratio >= 4.7 && ratio <= 5.3, `${label}: expected ~5x ratio, got ${ratio.toFixed(2)}`);
  const dx = polaris.x - merak.x, dy = polaris.y - merak.y;
  const distLine = Math.abs(dy * dubhe.x - dx * dubhe.y + polaris.x * merak.y - polaris.y * merak.x) / Math.hypot(dx, dy);
  assert.ok(distLine < 0.5, `${label}: Dubhe off pointer line by ${distLine.toFixed(2)} px`);
}

test('p6-star-north: pure model checks fist conversion, exact 5x pointer collinearity, and tasks', () => {
  assert.equal(m.fistsForLat(21), 2);
  assert.equal(m.fistsForLat(11), 1);
  assert.equal(m.fistsForLat(9), 1);

  [0, 3, 6].forEach((hr) => {
    const pts = m.starPositions(200, 150, hr);
    assert.equal(pts.length, 7);
    assertFiveTimesCollinear(pts[1], pts[0], { x: 200, y: 150 }, `widget hr=${hr}`);
  });

  assert.equal(m.check('predict-fists', 2), true);
  assert.equal(m.check('predict-fists', 5), false);
  assert.equal(m.check('rotate-sky', 4), true);
  assert.equal(m.check('rotate-sky', 2), false);
});

test('p6-star-north: widget hides altitude until prediction, rotates Big Dipper, accessible SVG', () => {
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
  const vbW = Number(String(svg.attrs.viewBox || '').split(/\s+/)[2] || 640);
  findAll(svg, (n) => n.tagName === 'text').forEach((t) => {
    const fs = Number(t.attrs['font-size']);
    assert.ok(fs >= 18);
    if (!/\ben\b/.test(t.className || '')) {
      assert.ok((fs * 340) / vbW >= 17.5, `widget SVG rendered VI font ${((fs * 340) / vbW).toFixed(2)}px < 17.5px`);
    }
  });
  assert.ok(svg.textContent.includes('Độ cao: ?'));

  findAll(host, (n) => n.attrs['data-pred-fists'] === '5')[0].click();
  assert.equal(done['predict-fists'], undefined);

  findAll(host, (n) => n.attrs['data-pred-fists'] === '2')[0].click();
  assert.equal(done['predict-fists'], true);
  findAll(host, (n) => n.attrs['data-city'] === 'camau')[0].click();
  const svgCamau = findAll(host, (n) => n.tagName === 'svg')[0];
  assert.ok(svgCamau.textContent.includes('9°'));

  const slider = findAll(host, (n) => n.attrs['data-role'] === 'night-hours')[0];
  slider.value = '5';
  slider.fire('input');
  assert.equal(done['rotate-sky'], true);
});

test('p6-star-north: Rule 70 5x scale, Rule 75 exact 21/11 deg in figConnect, Rule 73/76/77 font & box-fit', () => {
  assert.equal(lesson.steps.hook.answer, 1);
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['p6sn-p1'].answer, 3 * 10);
  assert.equal(byId['p6sn-p2'].answer, 21 - 9);

  // Rule 70: check 5x collinear scale in figHook and figFindPolaris
  const hookSvg = lesson.steps.hook.figure.svg;
  assertFiveTimesCollinear(getStar(hookSvg, 'merak'), getStar(hookSvg, 'dubhe'), getStar(hookSvg, 'polaris'), 'figHook');
  const why0Svg = lesson.steps.why.blocks[0].items[0].svg;
  assertFiveTimesCollinear(getStar(why0Svg, 'merak'), getStar(why0Svg, 'dubhe'), getStar(why0Svg, 'polaris'), 'figFindPolaris');

  // Rule 75: exact 21 deg (Ha Noi) and 11 deg (HCMC) in figConnect
  const connectSvg = byId['p6sn-p4'].figure.svg;
  const hanoiDeg = getRayAngleDeg(connectSvg, 'hanoi');
  const hcmDeg = getRayAngleDeg(connectSvg, 'hcm');
  assert.ok(Math.abs(hanoiDeg - 21) < 0.5, `Ha Noi ray expected ~21°, got ${hanoiDeg.toFixed(2)}°`);
  assert.ok(Math.abs(hcmDeg - 11) < 0.5, `HCMC ray expected ~11°, got ${hcmDeg.toFixed(2)}°`);

  // Rule 52: no answer leaks in figFindPolaris / figFistAngle / summary keyPoints
  assert.ok(!why0Svg.includes('5 lần'), 'figFindPolaris must not leak 5x answer');
  assert.ok(!why0Svg.includes('trục quay'), 'figFindPolaris must not leak spin axis answer');

  const svgs = [
    ['hook', hookSvg],
    ['why-0', why0Svg],
    ['why-1', lesson.steps.why.blocks[0].items[1].svg],
    ['summary', lesson.steps.summary.figure.svg],
    ['connect-p4', connectSvg]
  ];
  lesson.steps.summary.keyPoints.forEach((kp, idx) => svgs.push(['kp-' + idx, kp.svg]));
  svgs.forEach(([name, svg]) => {
    assertLabelsFitRects(svg, name);
    assertMinViFontSize(svg, 18, name);
  });

  // Rule 77: Why figures must keep rendered VI font >= 17.5px at 340px width
  assertPhoneViFontSize(why0Svg, 'why-0');
  assertPhoneViFontSize(lesson.steps.why.blocks[0].items[1].svg, 'why-1');

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p6-sun-solar-system'));
  assert.ok(linked.includes('m6-angles'));
});

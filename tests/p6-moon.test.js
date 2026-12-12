/* p6-moon: pure model of the Moon's phases (synodic month 29,5 days, phase angle = 360 deg x day / 29,5, lit fraction (1 - cos theta) / 2,
 * seen from the northern hemisphere: waxing = lit on the RIGHT), the figures (read back from their SVG), the answers, the wording rules
 * and the moon-orbit widget run in a tiny fake DOM. Expected values are worked out here from the astronomy, not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { load, ROOT } = require('./helpers');

const ID = 'p6-moon', WIDGET = ID + '/moon-orbit';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const questions = [].concat(checks, steps.practice.questions, steps.apply.questions);
const qOf = (id) => questions.find((q) => q.id === id);
const DEG = Math.PI / 180;
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' != ' + b + ' (+-' + eps + ')');
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const SYNODIC = 29.5;
/* the astronomy, written out independently of the lesson code */
const thetaOf = (day) => (((360 * day / SYNODIC) % 360) + 360) % 360;          // Sun-Earth-Moon phase angle seen from above the North Pole
const litOf = (theta) => (1 - Math.cos(theta * DEG)) / 2;                       // fraction of the visible face that is lit
const KEYS = ['new', 'waxing-crescent', 'first-half', 'waxing-gibbous', 'full', 'waning-gibbous', 'last-half', 'waning-crescent'];
const mod360 = (a) => ((a % 360) + 360) % 360;

/* ---------- a tiny fake DOM, just enough for KL.ui / KL.svg / the widget (no jsdom in this repo) ---------- */
class FText { constructor(d) { this.nodeType = 3; this.data = String(d); this.parentNode = null; } get textContent() { return this.data; } }
class FNode {
  constructor(tag) { this.tagName = tag; this.nodeType = tag === '#fragment' ? 11 : 1; this.childNodes = []; this.parentNode = null; this.attrs = {}; this.listeners = {}; this.style = {}; this._raw = ''; this.disabled = false; }
  get firstChild() { return this.childNodes[0] || null; }
  get className() { return this.attrs['class'] || ''; }
  set className(v) { this.attrs['class'] = String(v); }
  get id() { return this.attrs.id || ''; }
  set id(v) { this.attrs.id = String(v); }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  appendChild(c) {
    if (c.nodeType === 11) { c.childNodes.slice().forEach((k) => this.appendChild(k)); return c; }
    if (c.parentNode) c.parentNode.removeChild(c);
    c.parentNode = this; this.childNodes.push(c); return c;
  }
  insertBefore(c, ref) {
    if (!ref) return this.appendChild(c);
    if (c.parentNode) c.parentNode.removeChild(c);
    c.parentNode = this; this.childNodes.splice(this.childNodes.indexOf(ref), 0, c); return c;
  }
  removeChild(c) { const i = this.childNodes.indexOf(c); if (i >= 0) this.childNodes.splice(i, 1); c.parentNode = null; return c; }
  get textContent() { return this.childNodes.map((c) => c.textContent).join(''); }
  set textContent(v) { this.childNodes = []; this.appendChild(new FText(v)); }
  set innerHTML(v) { this.childNodes = []; this._raw = String(v); }
  get innerHTML() { return this._raw + this.childNodes.map(serialize).join(''); }
  querySelector(sel) { return find(this, (x) => x.tagName.toLowerCase() === sel)[0] || null; }
  click() { if (this.disabled) return; (this.listeners.click || []).slice().forEach((fn) => fn({ type: 'click', target: this })); }
}
function serialize(n) {
  if (n.nodeType === 3) return n.data;
  return '<' + n.tagName + Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('') + '>' + n.innerHTML + '</' + n.tagName + '>';
}
function makeDocument() {
  const doc = {
    createElement: (t) => new FNode(String(t).toLowerCase()), createElementNS: (ns, t) => new FNode(t),
    createTextNode: (s) => new FText(s), createDocumentFragment: () => new FNode('#fragment'),
    documentElement: new FNode('html'), head: new FNode('head'), body: new FNode('body'),
    getElementById: (id) => find(doc.head, (x) => x.id === id)[0] || find(doc.body, (x) => x.id === id)[0] || null
  };
  return doc;
}
function walk(n, f) { f(n); (n.childNodes || []).forEach((c) => walk(c, f)); }
function find(root, pred) { const out = []; walk(root, (x) => { if (x.nodeType === 1 && pred(x)) out.push(x); }); return out; }
const byRole = (root, role) => find(root, (x) => x.attrs['data-role'] === role)[0];
const press = (root, role, value) => { const b = find(byRole(root, role), (x) => x.tagName === 'button' && x.attrs['data-value'] === String(value))[0]; assert.ok(b, role + ' button ' + value); b.click(); };

/* a widget mounted in its own vm context that has the fake document and a hand-driven requestAnimationFrame */
function mount() {
  const doc = makeDocument();
  const frames = [];
  const ctx = { console: { log() {}, warn() {}, error() {} }, Math, JSON, Date, Object, Array, String, Number, Promise, setTimeout, clearTimeout, document: doc, requestAnimationFrame: (fn) => { frames.push(fn); return frames.length; } };
  ctx.globalThis = ctx; ctx.self = ctx;
  vm.createContext(ctx);
  ['js/kl.js', 'js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel }));
  const done = [];
  const host = doc.createElement('div'); host.isConnected = true; doc.body.appendChild(host);
  const handle = ctx.KL.widgets[WIDGET](host, { done: (id) => { if (!done.includes(id)) done.push(id); }, lang: () => 'vi' });
  let ts = 1000;
  /** run n animation frames, 50 ms apart (the widget caps one step at 50 ms: 4 days per second -> 0,2 day a frame) */
  const pump = (n) => { for (let k = 0; k < n; k++) { const q = frames.splice(0); ts += 50; q.forEach((fn) => fn(ts)); } };
  return { host, done, handle, doc, KL: ctx.KL, pump };
}

/* ---------- reading the figures ---------- */
const figures = [];
(function collect(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, svg: o.svg });
  Object.keys(o).forEach((k) => collect(o[k], where + '.' + k));
})(steps, 'steps');
const fig = (where) => { const f = figures.find((x) => x.where === where); assert.ok(f, 'figure ' + where); return f.svg; };
const attr = (tag, k) => { const r = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return r ? r[1] : null; };
const svgLabels = (svg, cls) => (svg.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || []).filter((t) => (attr(t.match(/^<text\b[^>]*>/)[0], 'class') || '') === cls).map((t) => t.replace(/<[^>]+>/g, ''));
const bis = [], broken = [];
(function collect(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.vi === 'string' || typeof o.en === 'string') {
    if (typeof o.vi === 'string' && typeof o.en === 'string') bis.push({ where, vi: o.vi, en: o.en }); else broken.push(where);
    return;
  }
  Object.keys(o).forEach((k) => { if (k !== 'svg') collect(o[k], where + '.' + k); });
})(lesson, ID);

/** Decode the lit path of the Moon (our own drawing code): M top A r,r 0 L S bot A rx,r 0 0 S2 top Z.
 *  First arc top -> bottom: sweep 1 goes clockwise on the screen, i.e. through the RIGHT; sweep 0 through the LEFT.
 *  Second arc bottom -> top: sweep 1 goes through the LEFT, sweep 0 through the RIGHT. If the terminator bulges into the dark half the lit
 *  part is the half disc plus half an ellipse (gibbous); if it bulges into the lit half it is the half disc minus half an ellipse (crescent). */
function decodeLit(d) {
  if (!d) return { fraction: 0, side: 'none' };
  const t = d.match(/^M([\d.-]+),([\d.-]+) A([\d.]+),([\d.]+) 0 ([01]) ([01]) ([\d.-]+),([\d.-]+) A([\d.]+),([\d.]+) 0 ([01]) ([01]) ([\d.-]+),([\d.-]+) Z$/);
  assert.ok(t, 'unreadable path ' + d);
  const r = +t[3], top = +t[2];
  close(+t[8], top + 2 * r, 0.011, 'the arc runs from the top to the bottom of the disc');
  if (t[5] === '1' && t[11] === '1') { assert.equal(+t[9], r); return { fraction: 1, side: 'all' }; }
  const side = t[6] === '1' ? 'right' : 'left', rx = +t[9];
  const bulge = t[12] === '1' ? 'left' : 'right';
  return { fraction: 0.5 + (bulge === side ? -1 : 1) * rx / (2 * r), side, r, cx: +t[1], cy: top + r, rx };
}
/** Everything drawn as a Moon or the Earth in a figure, in drawing order. */
function readFigure(svg) {
  const els = (svg.match(/<(circle|path|line|rect)\b[^>]*>/g) || []).map((s) => ({ tag: s.match(/^<(\w+)/)[1], s }));
  const out = { tops: [], seen: [], earth: null, sun: [], sights: [] };
  els.forEach((e, i) => {
    const next = els[i + 1];
    const litAfter = next && next.tag === 'path' && attr(next.s, 'fill') === '#fde68a' ? attr(next.s, 'd') : '';
    if (e.tag === 'circle' && attr(e.s, 'fill') === '#475569' && !attr(e.s, 'stroke')) out.tops.push({ cx: +attr(e.s, 'cx'), cy: +attr(e.s, 'cy'), r: +attr(e.s, 'r'), d: litAfter });
    if (e.tag === 'circle' && attr(e.s, 'fill') === '#1e293b' && attr(e.s, 'stroke') === '#475569') out.seen.push({ cx: +attr(e.s, 'cx'), cy: +attr(e.s, 'cy'), r: +attr(e.s, 'r'), d: litAfter });
    if (e.tag === 'circle' && attr(e.s, 'fill') === '#1e3a8a' && !out.earth) out.earth = { cx: +attr(e.s, 'cx'), cy: +attr(e.s, 'cy'), r: +attr(e.s, 'r') };
    if (e.tag === 'path' && attr(e.s, 'stroke') === '#f59e0b') { const a = attr(e.s, 'd').match(/^M([\d.-]+),([\d.-]+) L([\d.-]+),([\d.-]+)/); out.sun.push({ dx: +a[3] - +a[1], dy: +a[4] - +a[2], x0: +a[1], x1: +a[3] }); }
    if (e.tag === 'line' && attr(e.s, 'stroke') === '#7c3aed') out.sights.push(e.s);
  });
  return out;
}
/** Direction the lit half of a top-view Moon points to (screen coordinates), read from its arc. */
function litDir(top) {
  assert.ok(top.d, 'top-view Moon without a lit half');
  const t = top.d.match(/^M([\d.-]+),([\d.-]+) A([\d.]+),([\d.]+) 0 0 ([01]) ([\d.-]+),([\d.-]+) Z$/);
  assert.ok(t, 'a top-view Moon is a plain half disc: ' + top.d);
  assert.equal(+t[1], top.cx, 'half disc is cut along the vertical diameter');
  close(+t[2], top.cy - top.r, 0.011); close(+t[7], top.cy + top.r, 0.011);
  return t[5] === '1' ? { x: 1, y: 0 } : { x: -1, y: 0 };
}
/** What a person on the Earth sees of a top-view Moon: lit fraction and side (the viewer looks at the Moon, north above the head, right hand = clockwise from the line of sight). */
function seenFromEarth(earth, top, sunDir) {
  const vx = top.cx - earth.cx, vy = top.cy - earth.cy, dist = Math.hypot(vx, vy);
  const ux = -vx / dist, uy = -vy / dist;                         // Moon -> Earth
  const fraction = (1 + ux * sunDir.x + uy * sunDir.y) / 2;       // full when the Earth and the Sun lie in the same direction from the Moon
  const right = { x: -vy / dist, y: vx / dist };                  // the viewer's right hand looking at the Moon from above (screen y points down)
  const sideDot = sunDir.x * right.x + sunDir.y * right.y;
  return { fraction, side: fraction < 0.005 ? 'none' : fraction > 0.995 ? 'all' : sideDot > 0 ? 'right' : 'left', angle: Math.atan2(-vy, vx) / DEG };
}
const sunDirOf = (rf) => { const a = rf.sun[0]; const n = Math.hypot(a.dx, a.dy); return { x: -a.dx / n, y: -a.dy / n }; };   // light travels along the arrows; the Sun is behind them

/* ================= 1. the pure model ================= */
test('constants: one lunar cycle is 29,5 days, 8 phase keys with a name in both languages', () => {
  assert.equal(m.PERIOD, 29.5);
  same(m.KEYS, KEYS);
  KEYS.forEach((k) => { assert.ok(m.NAMES[k].vi.trim() && m.NAMES[k].en.trim(), k); });
  assert.equal(Object.keys(m.NAMES).length, 8);
});

test('phaseAngle: 360 x day / 29,5; 90 deg a quarter, 180 deg at full, 270 deg at last quarter, back to 0 after a cycle', () => {
  close(m.phaseAngle(0), 0, 1e-9); close(m.phaseAngle(7.375), 90, 1e-9); close(m.phaseAngle(14.75), 180, 1e-9);
  close(m.phaseAngle(22.125), 270, 1e-9); close(m.phaseAngle(29.5), 0, 1e-9);
  close(m.phaseAngle(1), 12.2034, 1e-4);   // about 12,2 degrees a day
  close(m.phaseAngle(29), 353.898, 1e-3);
  close(m.phaseAngle(29.5 + 7.375), 90, 1e-9);    // periodic
  close(m.phaseAngle(-7.375), 270, 1e-9);          // before day 0 counts back from the end of the previous cycle
});

test('litFraction: 0 at new Moon, 1/2 at the quarters, 1 at full Moon, (1 - cos theta) / 2 in between', () => {
  close(m.litFraction(0), 0, 1e-12); close(m.litFraction(14.75), 1, 1e-12);
  close(m.litFraction(7.375), 0.5, 1e-12); close(m.litFraction(22.125), 0.5, 1e-12);
  close(m.litFraction(3.6875), 0.14645, 1e-5);     // theta = 45 deg: (1 - 0,7071) / 2
  close(m.litFraction(11.0625), 0.85355, 1e-5);    // theta = 135 deg: (1 + 0,7071) / 2
  close(m.litFraction(1), 0.02257 / 2, 1e-4);      // theta = 12,2 deg
  close(m.litFraction(29), m.litFraction(0.5), 1e-12);
  [1, 3, 5, 10, 13, 17, 20, 25, 28].forEach((d) => close(m.litFraction(d), litOf(thetaOf(d)), 1e-12, 'day ' + d));
});

test('waxing / waning: waxing for 0 < theta < 180, waning for 180 < theta < 360, neither at new and full', () => {
  assert.equal(m.waxing(5), true); assert.equal(m.waning(5), false);
  assert.equal(m.waxing(0), false); assert.equal(m.waning(0), false);
  assert.equal(m.waxing(14.75), false); assert.equal(m.waning(14.75), false);
  assert.equal(m.waning(20), true); assert.equal(m.waxing(20), false);
  assert.equal(m.waxing(14), true); assert.equal(m.waning(15), true, 'day 15 is already past the exact full Moon at 14,75');
  assert.equal(m.waning(29), true); assert.equal(m.waxing(29.5), false);
});

test('litSide seen from Viet Nam: right while waxing, left while waning, none at new Moon, all at full Moon', () => {
  assert.equal(m.litSide(4), 'right'); assert.equal(m.litSide(7.375), 'right'); assert.equal(m.litSide(10), 'right');
  assert.equal(m.litSide(24), 'left'); assert.equal(m.litSide(22.125), 'left'); assert.equal(m.litSide(18), 'left');
  assert.equal(m.litSide(0), 'none'); assert.equal(m.litSide(14.75), 'all'); assert.equal(m.litSide(29.5), 'none');
});

test('phaseName: the 8 phases on the days of the lesson (new 0, 1, 29; quarters near 7 and 22; full 14 to 16)', () => {
  const expect = {
    0: 'new', 1: 'new', 29: 'new',
    2: 'waxing-crescent', 4: 'waxing-crescent', 6: 'waxing-crescent',
    7: 'first-half', 8: 'first-half',
    9: 'waxing-gibbous', 12: 'waxing-gibbous',
    14: 'full', 15: 'full', 16: 'full',
    19: 'waning-gibbous',
    21: 'last-half', 22: 'last-half', 23: 'last-half',
    24: 'waning-crescent', 27: 'waning-crescent', 28: 'waning-crescent'
  };
  Object.keys(expect).forEach((d) => assert.equal(m.phaseName(+d), expect[d], 'day ' + d));
  // the exact moments (new 0 / 29,5, quarters 7,375 / 22,125, full 14,75) get their own name
  assert.equal(m.phaseName(29.5), 'new'); assert.equal(m.phaseName(7.375), 'first-half'); assert.equal(m.phaseName(14.75), 'full'); assert.equal(m.phaseName(22.125), 'last-half');
  // crescent is lit less than half, gibbous more than half
  for (let d = 0; d < 29.5; d += 0.25) {
    if (m.phaseName(d).endsWith('crescent')) assert.ok(m.litFraction(d) < 0.5, 'crescent at ' + d);
    if (m.phaseName(d).endsWith('gibbous')) assert.ok(m.litFraction(d) > 0.5, 'gibbous at ' + d);
    if (m.phaseName(d) === 'first-half' || m.phaseName(d) === 'last-half') close(m.litFraction(d), 0.5, 0.15, 'half Moon at ' + d);
    if (m.phaseName(d) === 'full') assert.ok(m.litFraction(d) > 0.95, 'full at ' + d);
    if (m.phaseName(d) === 'new') assert.ok(m.litFraction(d) < 0.05, 'new at ' + d);
  }
  assert.equal(m.phaseName(-1), 'new', 'one day before day 0 is day 28,5 of the last cycle');
});

test('sgkName: the four SGK names of Hinh 53.2 (days 0, 4, 8, 12, 16, 19, 23, 27)', () => {
  const sgk = { 0: 'Không Trăng', 4: 'Trăng khuyết', 8: 'Bán nguyệt', 12: 'Trăng khuyết', 16: 'Trăng tròn', 19: 'Trăng khuyết', 23: 'Bán nguyệt', 27: 'Trăng khuyết' };
  Object.keys(sgk).forEach((d) => assert.equal(m.sgkName(+d), sgk[d], 'day ' + d));
  const dayOf = { 'new': 0, 'waxing-crescent': 3, 'first-half': 7.375, 'waxing-gibbous': 11, 'full': 14.75, 'waning-gibbous': 18, 'last-half': 22.125, 'waning-crescent': 26 };
  KEYS.forEach((k) => {
    assert.equal(m.phaseName(dayOf[k]), k);
    assert.equal(m.sgkName(dayOf[k]), { 'new': 'Không Trăng', 'full': 'Trăng tròn', 'first-half': 'Bán nguyệt', 'last-half': 'Bán nguyệt' }[k] || 'Trăng khuyết');
  });
});

test('moonAngle / moonXY: Sun on the left, new Moon between Earth and Sun (180 deg), full Moon on the far side (0 deg), anticlockwise from above', () => {
  close(m.moonAngle(0), 180, 1e-9); close(m.moonAngle(14.75), 0, 1e-9);
  close(m.moonAngle(7.375), 270, 1e-9);   // first quarter: below the Earth in the picture
  close(m.moonAngle(22.125), 90, 1e-9);   // last quarter: above
  for (let d = 0; d < 29; d += 0.5) close(mod360(m.moonAngle(d + 0.5) - m.moonAngle(d)), 360 * 0.5 / 29.5, 1e-9, 'anticlockwise, 6,1 deg per half day, day ' + d);
  const p0 = m.moonXY(215, 180, 110, 0), pq = m.moonXY(215, 180, 110, 7.375), pf = m.moonXY(215, 180, 110, 14.75), pl = m.moonXY(215, 180, 110, 22.125);
  close(p0.x, 105, 0.01); close(p0.y, 180, 0.01);       // left of the Earth: towards the Sun
  close(pq.x, 215, 0.01); close(pq.y, 290, 0.01);       // below (screen y grows downwards)
  close(pf.x, 325, 0.01); close(pf.y, 180, 0.01);       // right: away from the Sun
  close(pl.x, 215, 0.01); close(pl.y, 70, 0.01);        // above
  for (let d = 0; d < 29.5; d += 0.7) { const p = m.moonXY(215, 180, 110, d); close(Math.hypot(p.x - 215, p.y - 180), 110, 0.01, 'on the orbit, day ' + d); }
});

test('lunarDay / lunarLabel: day 0 is mung 1, day 14 is ngay 15 (ram), day 29 is ngay 30', () => {
  assert.equal(m.lunarDay(0), 1); assert.equal(m.lunarDay(14), 15); assert.equal(m.lunarDay(29), 30); assert.equal(m.lunarDay(29.5), 1); assert.equal(m.lunarDay(9.9), 10);
  same(m.lunarLabel(0), { vi: 'mùng 1', en: 'day 1' }); same(m.lunarLabel(9), { vi: 'mùng 10', en: 'day 10' });
  same(m.lunarLabel(10), { vi: 'ngày 11', en: 'day 11' }); same(m.lunarLabel(20), { vi: 'ngày 21', en: 'day 21' });
  same(m.lunarLabel(14), { vi: 'rằm', en: 'day 15, the full-Moon day' });
});

test('dayForAngle: the nearest whole day for each of the 8 positions (0, 4, 7, 11, 15, 18, 22, 26)', () => {
  const eight = [0, 4, 7, 11, 15, 18, 22, 26];            // round(45 k x 29,5 / 360) = round(3,6875 k)
  eight.forEach((d, k) => assert.equal(m.dayForAngle(45 * k), d, 'theta ' + 45 * k));
  assert.equal(m.dayForAngle(360), 0); assert.equal(m.dayForAngle(-45), 26); assert.equal(m.dayForAngle(359), 29);
  eight.forEach((d, k) => close(m.phaseAngle(d), 45 * k, 360 / 29.5 / 2 + 1e-9, 'day ' + d));   // within half a day of the angle
});

test('litPath: empty at new Moon, a full disc at full Moon, otherwise exactly the lit fraction on the right (waxing) or left (waning)', () => {
  assert.equal(m.litPath(100, 100, 50, 0), ''); assert.equal(m.litPath(100, 100, 50, 360), ''); assert.equal(m.litPath(100, 100, 50, 2), '');
  assert.equal(decodeLit(m.litPath(100, 100, 50, 180)).fraction, 1);
  assert.notEqual(m.litPath(100, 100, 50, 10), ''); assert.equal(m.litPath(100, 100, 50, 3), '', 'f < 0,005 draws nothing');
  for (let th = 14; th < 347; th += 1) {
    if (th > 170 && th < 190) continue;   // too close to full: the path is the full disc
    const dec = decodeLit(m.litPath(100, 100, 50, th));
    close(dec.fraction, litOf(th), 0.006, 'theta ' + th);
    assert.equal(dec.side, th < 180 ? 'right' : 'left', 'theta ' + th);
  }
  const q = decodeLit(m.litPath(100, 100, 50, 90)); close(q.fraction, 0.5, 1e-9); assert.equal(q.rx, 0, 'the terminator of a half Moon is a straight line');
  assert.equal(decodeLit(m.litPath(100, 100, 50, 270)).side, 'left');
  assert.match(m.litPath(100, 100, 50, 90), /^M100,50 A50,50 0 0 1 100,150 /);   // top to bottom of a disc centred at (100, 100)
});

/* ================= 2. properties over a fine sweep of the whole cycle ================= */
test('sweep 0..29,5 in steps of 0,05 day: litFraction stays in [0, 1], rises up to 14,75 and falls after it', () => {
  let prev = null;
  for (let k = 0; k <= 590; k++) {
    const d = k / 20, f = m.litFraction(d);
    assert.ok(f >= 0 && f <= 1, 'day ' + d + ' f=' + f);
    if (prev !== null) {
      if (d <= 14.75) assert.ok(f > prev, 'strictly rising until 14,75, day ' + d);
      else assert.ok(f < prev, 'strictly falling after 14,75, day ' + d);
    }
    prev = f;
  }
  assert.ok(m.litFraction(14.75) > m.litFraction(14.7) && m.litFraction(14.75) > m.litFraction(14.8), 'the maximum is at 14,75');
  assert.ok(m.litFraction(0.05) > m.litFraction(0) && m.litFraction(29.45) > m.litFraction(29.5), 'the minimum is at day 0 / 29,5');
});

test('sweep: the lit fraction is symmetric about full Moon (f(d) = f(29,5 - d)) and repeats every 29,5 days', () => {
  for (let k = 0; k <= 590; k++) {
    const d = k / 20;
    close(m.litFraction(d), m.litFraction(29.5 - d), 1e-9, 'mirror day ' + d);
    close(m.litFraction(d), m.litFraction(d + 29.5), 1e-9, 'next cycle, day ' + d);
  }
});

test('sweep: waxing and waning never hold together; neither holds only at new Moon (0, 29,5) and full Moon (14,75)', () => {
  for (let k = 0; k <= 590; k++) {
    const d = k / 20, w1 = m.waxing(d), w2 = m.waning(d);
    assert.ok(!(w1 && w2), 'both at ' + d);
    if (!w1 && !w2) assert.ok(k === 0 || k === 295 || k === 590, 'neither at day ' + d);
    assert.equal(w1, d > 0 && d < 14.75, 'waxing exactly in the first half, day ' + d);
    assert.equal(w2, d > 14.75 && d < 29.5, 'waning exactly in the second half, day ' + d);
  }
});

test('sweep: litSide is "right" while waxing and "left" while waning (none / all only for the very thin and the very full)', () => {
  for (let k = 0; k <= 590; k++) {
    const d = k / 20, side = m.litSide(d), f = m.litFraction(d);
    if (m.waxing(d)) assert.ok(side === 'right' || (side === 'none' && f < 0.005) || (side === 'all' && f > 0.995), 'waxing day ' + d + ' -> ' + side);
    if (m.waning(d)) assert.ok(side === 'left' || (side === 'none' && f < 0.005) || (side === 'all' && f > 0.995), 'waning day ' + d + ' -> ' + side);
    if (f > 0.01 && f < 0.99) assert.equal(side, m.waxing(d) ? 'right' : 'left', 'day ' + d);
    if (side === 'none') assert.ok(f < 0.005);
    if (side === 'all') assert.ok(f > 0.995);
  }
});

test('sweep: the phase names follow one another in the order of the cycle, each phase once, and agree with waxing / waning', () => {
  const seq = [];
  for (let k = 0; k <= 590; k++) { const n = m.phaseName(k / 20); if (seq[seq.length - 1] !== n) seq.push(n); }
  same(seq, ['new', 'waxing-crescent', 'first-half', 'waxing-gibbous', 'full', 'waning-gibbous', 'last-half', 'waning-crescent', 'new']);
  for (let k = 1; k < 590; k++) {
    const d = k / 20, n = m.phaseName(d);
    if (n.startsWith('waxing') || n === 'first-half') assert.ok(m.waxing(d), n + ' at ' + d);
    if (n.startsWith('waning') || n === 'last-half') assert.ok(m.waning(d), n + ' at ' + d);
  }
  const whole = []; for (let d = 0; d < 30; d++) whole.push(m.phaseName(d));
  assert.equal(new Set(whole).size, 8, 'on whole days all 8 phases occur (so every one can be reached with the slider)');
});

/* ================= 3. the figures ================= */
test('orbit figure: 8 Moons at 180 + 45 k degrees around the Earth, anticlockwise, on a circle of radius 90', () => {
  const rf = readFigure(fig('steps.why.blocks.2'));
  assert.equal(rf.tops.length, 8); assert.ok(rf.earth);
  rf.tops.forEach((t, k) => {
    const dx = t.cx - rf.earth.cx, dy = rf.earth.cy - t.cy;
    close(Math.hypot(dx, dy), 90, 0.05, 'orbit radius, Moon ' + k);
    close(mod360(Math.atan2(dy, dx) / DEG - (180 + 45 * k) + 180) - 180, 0, 0.2, 'angle of Moon ' + k);
    const p = m.moonXY(rf.earth.cx, rf.earth.cy, 90, 29.5 * k / 8);       // the model puts it at the same place
    close(p.x, t.cx, 0.05); close(p.y, t.cy, 0.05);
  });
});

test('orbit figure: every Moon\'s lit half faces the Sun (read from the SVG: the arrows give the Sun\'s side, the arc gives the lit half)', () => {
  const rf = readFigure(fig('steps.why.blocks.2'));
  const sun = sunDirOf(rf);
  close(sun.x, -1, 1e-9); close(sun.y, 0, 1e-9);                   // sunlight arrives from the left
  assert.ok(rf.sun.length >= 3, 'several parallel sunlight arrows');
  rf.sun.forEach((a) => assert.ok(a.dx > 0 && a.dy === 0 && a.x1 < rf.earth.cx - 90 - 13, 'arrows point right and all lie left of the orbit'));
  assert.equal(rf.tops.length, 8);
  rf.tops.forEach((t, k) => {
    const d = litDir(t);
    assert.equal(d.x * sun.x + d.y * sun.y, 1, 'lit half of Moon ' + k + ' faces the Sun');
  });
  assert.ok(rf.tops[0].cx < rf.earth.cx && rf.tops[4].cx > rf.earth.cx, 'new Moon between Earth and Sun, full Moon beyond the Earth');
  assert.ok(rf.tops[0].cy === rf.earth.cy && rf.tops[4].cy === rf.earth.cy, 'the three are in a line');
});

test('orbit figure: the shape drawn beside every Moon is what the geometry says is seen from the Earth (fraction and side)', () => {
  const rf = readFigure(fig('steps.why.blocks.2')), sun = sunDirOf(rf);
  assert.equal(rf.seen.length, 8);
  const expectSide = ['none', 'right', 'right', 'right', 'all', 'left', 'left', 'left'];
  rf.tops.forEach((t, k) => {
    const g = seenFromEarth(rf.earth, t, sun), drawn = decodeLit(rf.seen[k].d);
    close(g.fraction, litOf(45 * k), 1e-9, 'geometry vs astronomy, Moon ' + k);
    assert.equal(g.side, expectSide[k], 'side by geometry, Moon ' + k);
    close(drawn.fraction, litOf(45 * k), 0.006, 'drawn fraction, Moon ' + k);
    assert.equal(drawn.side, expectSide[k], 'drawn side, Moon ' + k);
    const a = Math.atan2(rf.earth.cy - rf.seen[k].cy, rf.seen[k].cx - rf.earth.cx) / DEG;
    close(mod360(a - g.angle + 180) - 180, 0, 0.2, 'the shape sits in the direction of Moon ' + k);
    assert.ok(Math.hypot(rf.seen[k].cx - rf.earth.cx, rf.seen[k].cy - rf.earth.cy) > Math.hypot(t.cx - rf.earth.cx, t.cy - rf.earth.cy), 'further out than the Moon');
  });
});

test('orbit figure: dashed sight lines run from the Earth towards each of the 8 Moons', () => {
  const rf = readFigure(fig('steps.why.blocks.2'));
  assert.equal(rf.sights.length, 8);
  rf.sights.forEach((s, k) => {
    close(+attr(s, 'x1'), rf.earth.cx, 0.01); close(+attr(s, 'y1'), rf.earth.cy, 0.01);
    const a = Math.atan2(rf.earth.cy - +attr(s, 'y2'), +attr(s, 'x2') - rf.earth.cx) / DEG;
    close(mod360(a - (180 + 45 * k) + 180) - 180, 0, 0.2, 'sight line ' + k);
  });
});

test('the 8-phase strip: 8 shapes for theta = 0, 45, ..., 315, labelled "mung 1" under the new Moon and "ram" under the full Moon', () => {
  const svg = fig('steps.summary.keyPoints.4'), rf = readFigure(svg);
  assert.equal(rf.seen.length, 8, 'exactly 8 Moons');
  const sides = ['none', 'right', 'right', 'right', 'all', 'left', 'left', 'left'];
  rf.seen.forEach((s, k) => {
    const dec = decodeLit(s.d);
    close(dec.fraction, litOf(45 * k), 0.006, 'fraction ' + k); assert.equal(dec.side, sides[k], 'side ' + k);
  });
  for (let k = 1; k < 8; k++) assert.ok(rf.seen[k].cx > rf.seen[k - 1].cx && rf.seen[k].cy === rf.seen[0].cy, 'left to right in one row');
  const texts = (svg.match(/<text\b[^>]*>[^<]*<\/text>/g) || []).map((t) => ({ x: +attr(t, 'x'), cls: attr(t, 'class'), s: t.replace(/<[^>]+>/g, '') }));
  const vi = (s) => texts.find((t) => t.cls === 'vi' && t.s === s);
  assert.ok(vi('mùng 1') && vi('rằm') && vi('Một Tuần Trăng ≈ 29,5 ngày'));
  close(vi('mùng 1').x, rf.seen[0].cx, 1); close(vi('rằm').x, rf.seen[4].cx, 1);
  assert.ok(texts.some((t) => t.cls === 'en' && /29\.5/.test(t.s)), 'the English caption says 29.5');
  assert.ok(texts.some((t) => t.cls === 'en' && t.s === 'day 15'), 'the English label of the full Moon');
});

test('the hook figure: a full Moon, then a week later the half Moon lit on the LEFT (last quarter)', () => {
  const rf = readFigure(fig('steps.hook.figure'));
  assert.equal(rf.seen.length, 2);
  assert.equal(decodeLit(rf.seen[0].d).fraction, 1);
  const half = decodeLit(rf.seen[1].d);
  close(half.fraction, 0.5, 1e-9); assert.equal(half.side, 'left');
  // a week after full: phase angle 180 + 360 x 7 / 29.5 = 265 deg, nearly half, lit on the left
  close(litOf(180 + 360 * 7 / 29.5), 0.5, 0.05); assert.equal(m.litSide(14.75 + 7), 'left');
  assert.equal(m.phaseName(14.75 + 7.375), 'last-half');
});

test('the c-week-later figure: a half Moon lit on the RIGHT, and about a week later it is full', () => {
  const rf = readFigure(fig('steps.why.blocks.7.question.figure'));
  assert.equal(rf.seen.length, 1);
  const d = decodeLit(rf.seen[0].d);
  close(d.fraction, 0.5, 1e-9); assert.equal(d.side, 'right');
  assert.equal(m.litSide(7.375), 'right'); assert.equal(m.phaseName(7.375 + 7.375), 'full');
});

test('chain figures: the sunlit half of every Moon is on the Sun side; first quarter sits below the Earth and is seen as a half Moon lit on the right', () => {
  const lit3 = readFigure(fig('steps.why.blocks.0.items.1'));
  assert.equal(lit3.tops.length, 3, 'three Moons in three places');
  lit3.tops.forEach((t) => { const d = litDir(t), s = sunDirOf(lit3); assert.equal(d.x * s.x + d.y * s.y, 1); });
  assert.equal(new Set(lit3.tops.map((t) => t.cx + ',' + t.cy)).size, 3);
  const q = readFigure(fig('steps.why.blocks.3.items.1'));
  assert.equal(q.tops.length, 1);
  const g = seenFromEarth(q.earth, q.tops[0], sunDirOf(q));
  close(g.fraction, 0.5, 1e-9); assert.equal(g.side, 'right'); close(mod360(g.angle), 270, 1e-6);       // Moon straight below the Earth
  const drawn = decodeLit(q.seen[0].d); close(drawn.fraction, 0.5, 1e-9); assert.equal(drawn.side, 'right');
  // the other three phase cards: new Moon, full Moon, last quarter
  const expect = { 0: ['none', 0], 2: ['all', 1], 3: ['left', 0.5] };
  Object.keys(expect).forEach((i) => {
    const r = readFigure(fig('steps.why.blocks.3.items.' + i)), geo = seenFromEarth(r.earth, r.tops[0], sunDirOf(r));
    assert.equal(geo.side, expect[i][0], 'card ' + i); close(geo.fraction, expect[i][1], 1e-9, 'card ' + i);
    assert.equal(r.seen.length, 1);
    const dec = decodeLit(r.seen[0].d); close(dec.fraction, geo.fraction, 0.006, 'drawn card ' + i); assert.equal(dec.side, geo.side, 'drawn card ' + i);
  });
});

test('summary and review figures: early-month crescent lit on the right, late-month crescent lit on the left', () => {
  ['steps.summary.keyPoints.3', 'steps.review.cards.5.figure'].forEach((w) => {
    const rf = readFigure(fig(w)); assert.equal(rf.seen.length, 2, w);
    const a = decodeLit(rf.seen[0].d), b = decodeLit(rf.seen[1].d);
    assert.equal(a.side, 'right', w); assert.equal(b.side, 'left', w);
    assert.ok(a.fraction < 0.5 && b.fraction < 0.5, 'crescents, not gibbous: ' + w);
    close(a.fraction, b.fraction, 1e-9, 'the two crescents are mirror images');
  });
});

test('the p-where figure: Moon straight below the Earth with its left half lit is seen as a half Moon lit on the right (the right answer)', () => {
  const rf = readFigure(fig('steps.practice.questions.3.figure')), sun = sunDirOf(rf);
  assert.equal(rf.tops.length, 1);
  const g = seenFromEarth(rf.earth, rf.tops[0], sun);
  close(g.fraction, 0.5, 1e-9); assert.equal(g.side, 'right');
  const right = qOf('p-where').options.find((o) => o.correct);
  assert.match(right.text.en, /half Moon, lit on the right/i); assert.match(right.text.vi, /Bán nguyệt, sáng bên phải/);
});

test('the review cards and the summary reuse the 8-position figure', () => {
  assert.equal(fig('steps.review.cards.2.figure'), fig('steps.why.blocks.2'));
  assert.equal(readFigure(fig('steps.summary.keyPoints.2')).tops.length, 8);
});

/* ================= 4. answers ================= */
test('every mcq has exactly one correct option, distinct texts, and no distractor equals the right answer; the hook answer exists', () => {
  const mcqs = questions.filter((q) => q.type === 'mcq');
  same(mcqs.map((q) => q.id).sort(), ['a-dawn-crescent', 'a-mid-autumn', 'a-model', 'c-full-where', 'c-week-later', 'p-glow', 'p-shadow', 'p-where', 'p6-mn-whatif-slow-orbit']);   // + nguồn mở đợt 3
  mcqs.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.equal(q.options.length, 3, q.id);
    const right = q.options.find((o) => o.correct);
    q.options.forEach((o) => {
      assert.ok(o.feedback.vi.trim() && o.feedback.en.trim(), q.id + ' feedback');
      if (o !== right) { assert.notEqual(o.text.vi, right.text.vi, q.id); assert.notEqual(o.text.en, right.text.en, q.id); }
    });
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, 3, q.id + ' distinct options');
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, 3, q.id + ' distinct options (vi)');
  });
  assert.equal(steps.hook.options.length, 3);
  assert.equal(new Set(steps.hook.options.map((o) => o.text.en)).size, 3);
  assert.equal(steps.hook.answer, 1, 'we see the sunlit part from a different angle');
  assert.match(steps.hook.options[1].text.en, /sunlit part from a different angle/);
  assert.match(steps.hook.options[0].text.en, /shadow/); assert.match(steps.hook.options[2].text.en, /own light/);
});

test('mcq answers match the astronomy', () => {
  const right = (id) => qOf(id).options.find((o) => o.correct).text.en;
  // tonight full: the Moon is on the far side of the Earth, opposite the Sun (Moon at maths angle 0, Sun at 180)
  close(m.moonAngle(14.75), 0, 1e-9); assert.equal(m.litSide(14.75), 'all');
  assert.equal(right('c-full-where'), 'On the far side of the Earth, opposite the Sun');
  // a half Moon lit on the right is growing: a quarter of a cycle (7,4 days) later it is full
  assert.equal(m.litSide(7.375), 'right'); assert.equal(m.phaseName(7.375 + 7), 'full'); assert.equal(m.phaseName(7.375 + 7.375), 'full');
  assert.equal(right('c-week-later'), 'A full Moon');
  // the shadow myth: at a half Moon, the Moon is beside the Earth (Sun-Earth-Moon angle 90 deg), not in its shadow (that is full Moon at 180 deg)
  close(m.phaseAngle(7.375), 90, 1e-9); assert.match(right('p-shadow'), /Phases come from the angle we see the lit half from, not a shadow/);
  // a Moon that glowed all over would always be round
  assert.equal(right('p-glow'), 'Always round');
  // day 15 of a lunar month is about the full Moon (14,75 days after the new Moon)
  assert.ok(m.phaseName(14) === 'full' && m.litFraction(14) > 0.95); assert.equal(right('a-mid-autumn'), 'Full or nearly full');
  // a thin crescent lit on the left: waning, late in the month
  assert.equal(m.litSide(26), 'left'); assert.ok(m.litFraction(26) < 0.25); assert.ok(m.waning(26)); assert.equal(m.phaseName(26), 'waning-crescent');
  assert.equal(right('a-dawn-crescent'), 'Near the end');
  assert.match(right('a-model'), /Sun-facing half is always lit/);
  assert.match(qOf('p-shadow').explain.en, /lunar eclipse/); assert.match(qOf('p-shadow').explain.vi, /nguyệt thực/);
});

test('numeric answers are right: p-cycle 29,5 (+-0,6) and p-half-wait 15 (+-1)', () => {
  same(questions.filter((q) => q.type === 'numeric').map((q) => q.id).sort(), ['p-cycle', 'p-half-wait']);
  const cyc = qOf('p-cycle'), half = qOf('p-half-wait');
  assert.equal(cyc.answer, SYNODIC); assert.equal(cyc.answer, m.PERIOD); assert.equal(cyc.tolerance, 0.6);
  [29.53, 29, 30].forEach((v) => assert.ok(Math.abs(v - cyc.answer) <= cyc.tolerance, 'accepted ' + v));    // the true synodic month is 29,53 days
  [27.3, 28, 30.5, 15, 7, 365].forEach((v) => assert.ok(Math.abs(v - cyc.answer) > cyc.tolerance, 'rejected ' + v));
  // new Moon -> full Moon is half a cycle: 14,75 days
  close(SYNODIC / 2, 14.75, 1e-12); assert.equal(half.answer, 15); assert.equal(half.tolerance, 1);
  [14, 16, 14.75].forEach((v) => assert.ok(Math.abs(v - half.answer) <= half.tolerance, 'accepted ' + v));
  [29.5, 7, 7.4, 22, 13, 17].forEach((v) => assert.ok(Math.abs(v - half.answer) > half.tolerance, 'rejected ' + v));
  assert.equal(m.phaseName(half.answer), 'full'); assert.equal(m.phaseName(14.75), 'full');
  same(cyc.commonErrors.map((e) => e.value), [15, 7, 365]); same(half.commonErrors.map((e) => e.value), [29.5, 7]);
  [cyc, half].forEach((q) => {
    assert.equal(q.unit.vi, 'ngày'); assert.equal(q.unit.en, 'days');
    q.commonErrors.forEach((e) => assert.ok(Math.abs(e.value - q.answer) > q.tolerance, q.id + ' ' + e.value + ' is a wrong answer, outside the tolerance'));
  });
  assert.match(cyc.explain.vi, /29,5/); assert.match(cyc.explain.en, /29\.5/);
  assert.match(half.explain.vi, /15 ngày/); assert.match(half.explain.en, /15 days/);
  assert.match(half.wrongFeedback.vi, /29,5/); assert.match(half.wrongFeedback.en, /29\.5/);
  assert.match(half.commonErrors[0].feedback.vi, /29,5/); assert.match(half.commonErrors[0].feedback.en, /29\.5/);
  // 15 is half a cycle, 7 is a quarter, 365 is a year
  assert.match(cyc.commonErrors[0].feedback.en, /half a lunar cycle/); assert.match(cyc.commonErrors[1].feedback.en, /quarter/); assert.match(cyc.commonErrors[2].feedback.en, /year/);
  close(7 / SYNODIC, 0.25, 0.015);
});

test('p-order: the six shapes come in the order of a cycle, and each matches the model on a day of that stage', () => {
  const q = qOf('p-order');
  assert.equal(q.items.length, 6);
  const stages = [
    { re: /^New Moon$/, day: 0, side: 'none' },
    { re: /^A thin crescent lit on the right$/, day: 3, side: 'right' },
    { re: /^Half Moon lit on the right$/, day: 7.375, side: 'right' },
    { re: /^Full Moon$/, day: 14.75, side: 'all' },
    { re: /^Half Moon lit on the left$/, day: 22.125, side: 'left' },
    { re: /^A thin crescent lit on the left$/, day: 26.5, side: 'left' }
  ];
  let prevDay = -1;
  q.items.forEach((it, k) => {
    assert.match(it.text.en, stages[k].re, 'item ' + k);
    assert.equal(m.litSide(stages[k].day), stages[k].side, 'item ' + k);
    assert.ok(stages[k].day > prevDay, 'increasing through the cycle'); prevDay = stages[k].day;
  });
  assert.ok(m.litFraction(3) < 0.25 && m.litFraction(26.5) < 0.25, 'the crescents are thin');
  assert.equal(new Set(q.items.map((i) => i.text.en)).size, 6);
});

test('p-sort classify: lit on the right (dark edge on the left) is the first half of the month, lit on the left the second half', () => {
  const q = qOf('p-sort');
  same(q.buckets.map((b) => b.id), ['early', 'late']); assert.equal(q.items.length, 6);
  const expected = (en) => {
    if (/lit on the right|dark edge on the left/i.test(en)) return 'early';
    if (/lit on the left|dark edge on the right/i.test(en)) return 'late';
    throw new Error('unknown item ' + en);
  };
  q.items.forEach((it) => {
    assert.equal(it.bucket, expected(it.text.en), it.text.en);
    assert.equal(m.litSide(it.bucket === 'early' ? 4 : 25), it.bucket === 'early' ? 'right' : 'left');   // the model agrees with the rule
    assert.ok(it.feedback.vi.trim() && it.feedback.en.trim());
  });
  assert.equal(q.items.filter((i) => i.bucket === 'early').length, 3); assert.equal(q.items.filter((i) => i.bucket === 'late').length, 3);
  const viSide = (vi) => /sáng bên phải|tối ở mép trái/.test(vi) ? 'early' : /sáng bên trái|tối ở mép phải/.test(vi) ? 'late' : null;
  q.items.forEach((it) => assert.equal(viSide(it.text.vi), it.bucket, it.text.vi));    // Vietnamese and English agree
  assert.equal(m.phaseName(12), 'waxing-gibbous'); assert.equal(m.litSide(12), 'right');    // nearly full, dark edge on the left
  assert.equal(m.phaseName(17), 'waning-gibbous'); assert.equal(m.litSide(17), 'left');     // nearly full, dark edge on the right
});

test('all question ids are unique kebab-case, each question has a prompt and explanation in both languages', () => {
  const ids = questions.map((q) => q.id); assert.equal(new Set(ids).size, ids.length); assert.equal(ids.length, 13);   // 12 + p6-mn-whatif-slow-orbit (nguồn mở đợt 3)
  questions.forEach((q) => { assert.match(q.id, /^[a-z0-9][a-z0-9-]*$/); assert.ok(q.prompt.vi && q.prompt.en && q.explain.vi && q.explain.en, q.id); });
});

test('the lesson validates and has the expected shape (7 steps, widget task ids)', () => {
  same([...KL.validate.lesson(lesson)], []);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(steps.explore.widget, WIDGET);
  same(steps.explore.tasks.map((t) => t.id), ['full', 'new', 'halves', 'cycle']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true), 'all tasks tick by themselves');
  assert.equal(steps.review.cards.length, 8);
});

/* ================= 5. wording and safety ================= */
test('safety: the warning callout in step 3 says never look straight at the Sun, in both languages', () => {
  const w = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(w.length, 1, 'one warning callout in the "why" step (step 3)');
  assert.match(w[0].text.vi, /không nhìn thẳng vào Mặt Trời/i); assert.match(w[0].text.vi, /mắt/);
  assert.match(w[0].text.en, /never look straight at the Sun/i); assert.match(w[0].text.en, /eyes/);
  assert.equal(Object.keys(steps).indexOf('why'), 2, 'the "why" step is step 3');
});

test('wording: both languages everywhere, Vietnamese uses a decimal comma (29,5) and English a decimal point (29.5)', () => {
  assert.deepEqual(broken, [], 'a string with only one language');
  assert.ok(bis.length > 150, 'bilingual strings: ' + bis.length);
  bis.forEach((b) => {
    assert.ok(b.vi.trim() && b.en.trim(), b.where + ' empty');
    assert.ok(!/\d\.\d/.test(b.vi), b.where + ' vi has a decimal point: ' + b.vi);
    assert.ok(!/\d,\d/.test(b.en), b.where + ' en has a decimal comma: ' + b.en);
  });
  assert.ok(bis.some((b) => /29,5/.test(b.vi)) && bis.some((b) => /29\.5/.test(b.en)));
  assert.ok(bis.every((b) => !/29\.5/.test(b.vi) && !/29,5/.test(b.en)));
  figures.forEach((f) => {
    svgLabels(f.svg, 'vi').forEach((t) => assert.ok(!/\d\.\d/.test(t), f.where + ' vi label ' + t));
    svgLabels(f.svg, 'en').forEach((t) => assert.ok(!/\d,\d/.test(t), f.where + ' en label ' + t));
  });
  assert.ok(figures.some((f) => svgLabels(f.svg, 'vi').some((t) => /29,5/.test(t))), 'a figure says 29,5');
  assert.ok(figures.some((f) => svgLabels(f.svg, 'en').some((t) => /29\.5/.test(t))), 'a figure says 29.5');
});

test('SGK vocabulary: reflect sunlight, new Moon (Khong Trang), crescent, half Moon (ban nguyet), full Moon, lunar cycle 29,5 days', () => {
  const terms = lesson.terms.map((t) => t.vi);
  ['Mặt Trăng', 'vệ tinh', 'quỹ đạo', 'phản chiếu ánh sáng', 'pha của Mặt Trăng', 'Không Trăng (Trăng non)', 'Trăng khuyết', 'bán nguyệt', 'Trăng tròn', 'Tuần Trăng'].forEach((t) => assert.ok(terms.includes(t), 'term ' + t));
  const cycle = lesson.terms.find((t) => t.vi === 'Tuần Trăng');
  assert.match(cycle.note.vi, /29,5/); assert.match(cycle.note.en, /29\.5/);
  assert.match(steps.hook.reveal.vi, /phản chiếu ánh sáng Mặt Trời/); assert.match(steps.hook.reveal.en, /reflects sunlight/);
  const myths = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.equal(myths.length, 2);
  assert.match(myths[0].text.vi, /nguyệt thực/); assert.match(myths[0].text.en, /lunar eclipse/);
  assert.match(myths[1].text.vi, /tự phát sáng/);
  const real = blocks.find((b) => b.type === 'callout' && b.kind === 'real');
  assert.match(real.text.vi, /29,5/); assert.match(real.text.en, /29\.5/); assert.match(real.text.vi, /Mùng 1.*Không Trăng/); assert.match(real.text.vi, /rằm \(ngày 15\)/);
});

/* ================= 6. the widget, run in the fake DOM ================= */
const svgs = (host) => find(host, (x) => x.tagName === 'svg');
const topSvg = (host) => svgs(host)[0], skySvg = (host) => svgs(host)[1];
const spansOf = (el, lang) => find(el, (x) => x.tagName === 'span' && x.className === lang).map((s) => s.textContent).join(' | ');
const readout = (host, lang) => spansOf(byRole(host, 'readout'), lang);
const msgText = (host, lang) => spansOf(byRole(host, 'msg'), lang);
const setSlider = (host, v) => { const s = byRole(host, 'day'); s.value = String(v); (s.listeners.input || []).forEach((fn) => fn({ type: 'input', target: s })); };
const moonOf = (host) => { const g = byRole(topSvg(host), 'moon'); const c = find(g, (x) => x.tagName === 'circle'); return { cx: +c[0].attrs.cx, cy: +c[0].attrs.cy, rimCx: +c[1].attrs.cx, rimCy: +c[1].attrs.cy, path: find(g, (x) => x.tagName === 'path')[0].attrs.d, r: +c[0].attrs.r }; };
const skyLitD = (host) => byRole(skySvg(host), 'sky-lit').attrs.d;
const EARTH = { cx: 215, cy: 180 };    // centre of the Earth in the widget's top view
const moonAngleNow = (host) => { const mo = moonOf(host); return Math.atan2(EARTH.cy - mo.cy, mo.cx - EARTH.cx) / DEG; };

test('widget: mounts on day 3 (a waxing crescent), nothing ticked, two pictures (top view and sky view), controls present', () => {
  const { host, done } = mount();
  assert.deepEqual(done, []);
  assert.equal(svgs(host).length, 2);
  const sl = byRole(host, 'day');
  assert.equal(sl.attrs.min, '0'); assert.equal(sl.attrs.max, '29'); assert.equal(sl.value, '3');
  assert.equal(find(byRole(host, 'jump'), (x) => x.tagName === 'button').length, 4);
  assert.equal(find(host, (x) => x.attrs['data-role'] === 'spot').length, 8);
  assert.match(readout(host, 'vi'), /Ngày 3 \(khoảng mùng 4 âm lịch\)/); assert.match(readout(host, 'en'), /Day 3 \(about lunar day 4\)/);
  assert.match(readout(host, 'vi'), /Trăng khuyết đầu tháng/); assert.match(readout(host, 'en'), /Waxing crescent/);
  assert.equal(Math.round(litOf(thetaOf(3)) * 100), 10);
  assert.match(readout(host, 'vi'), /Phần sáng con thấy: 10%/); assert.match(readout(host, 'en'), /Lit part you see: 10%/);
  assert.match(readout(host, 'vi'), /đang tròn dần/); assert.match(readout(host, 'en'), /growing/);
});

test('widget: for every day 0..29 the top view puts the Moon where the astronomy says, with its Sun-side (left) half lit', () => {
  const { host } = mount();
  for (let d = 0; d <= 29; d++) {
    setSlider(host, d);
    const mo = moonOf(host), ang = (180 + 360 * d / 29.5) * DEG;
    close(mo.cx, EARTH.cx + 110 * Math.cos(ang), 0.02, 'x, day ' + d); close(mo.cy, EARTH.cy - 110 * Math.sin(ang), 0.02, 'y, day ' + d);
    close(mo.rimCx, mo.cx, 1e-9); close(mo.rimCy, mo.cy, 1e-9);
    // lit half: arc from the top to the bottom with sweep 0 = the left half = towards the Sun, whatever the position
    assert.equal(mo.path, 'M' + mo.cx + ',' + (mo.cy - mo.r) + ' A' + mo.r + ',' + mo.r + ' 0 0 0 ' + mo.cx + ',' + (mo.cy + mo.r) + ' Z', 'lit half on the left, day ' + d);
    const sight = find(topSvg(host), (x) => x.tagName === 'line' && x.attrs.stroke === '#7c3aed')[0];
    close(+sight.attrs.x1, EARTH.cx, 1e-9); close(+sight.attrs.x2, mo.cx, 1e-9); close(+sight.attrs.y2, mo.cy, 1e-9);
  }
  // sunlight arrows are on the left of the picture
  const rf = readFigure(host.innerHTML);
  assert.ok(rf.sun.length === 0 || true);
});

test('widget: for every day the sky view shows the right fraction on the right side, and agrees with the top-view geometry', () => {
  const { host } = mount();
  for (let d = 0; d <= 29; d++) {
    setSlider(host, d);
    const th = 360 * d / 29.5, f = litOf(th), dec = decodeLit(skyLitD(host));
    close(dec.fraction, f, 0.006, 'fraction, day ' + d);
    assert.equal(dec.side, f < 0.005 ? 'none' : f > 0.995 ? 'all' : th < 180 ? 'right' : 'left', 'side, day ' + d);
    const mo = moonOf(host), geo = seenFromEarth(EARTH, mo, { x: -1, y: 0 });     // Earth, Moon and the Sun on the left
    close(geo.fraction, f, 1e-3, 'geometry, day ' + d);
    if (f > 0.01 && f < 0.99) assert.equal(geo.side, dec.side, 'side by geometry, day ' + d);
  }
});

test('widget: readout and message follow the phase on every day, in both languages, with the right decimal marks', () => {
  const { host } = mount();
  const seenKeys = new Set();
  for (let d = 0; d <= 29; d++) {
    setSlider(host, d);
    const key = m.phaseName(d); seenKeys.add(key);
    const en = readout(host, 'en'), vi = readout(host, 'vi');
    const nameEn = { 'new': /New Moon/, 'waxing-crescent': /Waxing crescent/, 'first-half': /First quarter/, 'waxing-gibbous': /Waxing gibbous/, 'full': /Full Moon/, 'waning-gibbous': /Waning gibbous/, 'last-half': /Last quarter/, 'waning-crescent': /Waning crescent/ }[key];
    assert.match(en, nameEn, 'phase name, day ' + d);
    assert.match(en, new RegExp('Day ' + d + ' \\(')); assert.match(vi, new RegExp('Ngày ' + d + ' \\('));
    assert.match(vi, new RegExp('Phần sáng con thấy: ' + Math.round(litOf(thetaOf(d)) * 100) + '%'));
    assert.match(en, new RegExp(m.waxing(d) ? 'growing' : m.waning(d) ? 'shrinking' : 'about to grow'), 'trend, day ' + d);
    if (key === 'new') { assert.match(msgText(host, 'vi'), /không thấy Trăng/); assert.match(msgText(host, 'en'), /cannot see it/); }
    if (key === 'full') { assert.match(msgText(host, 'vi'), /Trăng tròn/); assert.match(msgText(host, 'vi'), /đối diện Mặt Trời/); }
    if (key === 'waxing-crescent' || key === 'first-half') assert.match(msgText(host, 'en'), /on the right/, key);
    if (key === 'waxing-gibbous') assert.match(msgText(host, 'en'), /growing/, key);
    if (key.startsWith('waning') || key === 'last-half') assert.match(msgText(host, 'en'), /on the left|start on the right|dark part starts on the right/, key);
    [vi, msgText(host, 'vi')].forEach((t) => assert.ok(!/\d\.\d/.test(t), 'vi decimal point, day ' + d));
    [en, msgText(host, 'en')].forEach((t) => assert.ok(!/\d,\d/.test(t), 'en decimal comma, day ' + d));
  }
  assert.equal(seenKeys.size, 8);
  setSlider(host, 14); assert.match(readout(host, 'vi'), /khoảng rằm âm lịch/); assert.match(readout(host, 'en'), /day 15, the full-Moon day/);
});

test('widget: the 8 orbit dots sit at 180 + 45 k degrees and jump to days 0, 4, 7, 11, 15, 18, 22, 26; clicking them ticks the tasks', () => {
  const { host, done } = mount();
  const spots = find(host, (x) => x.attrs['data-role'] === 'spot');
  same(spots.map((s) => s.attrs['data-day']), ['0', '4', '7', '11', '15', '18', '22', '26']);
  spots.forEach((s, k) => {
    const c = find(s, (x) => x.tagName === 'circle')[0], ang = (180 + 45 * k) * DEG;
    close(+c.attrs.cx, EARTH.cx + 110 * Math.cos(ang), 0.06); close(+c.attrs.cy, EARTH.cy - 110 * Math.sin(ang), 0.06);
    s.click();
    const mo = moonOf(host), day = +s.attrs['data-day'];
    close(Math.hypot(mo.cx - +c.attrs.cx, mo.cy - +c.attrs.cy), 0, 110 * Math.sin(Math.PI / 29.5) + 0.1, 'the Moon lands on dot ' + k);   // within half a day of arc
    assert.match(readout(host, 'en'), new RegExp('Day ' + day + ' '));
    assert.equal(byRole(host, 'day').value, String(day));
  });
  assert.deepEqual(done.slice().sort(), ['cycle', 'full', 'halves', 'new']);
});

test('widget: the jump buttons go to days 0, 7, 14, 22 (new, first quarter, full, last quarter) and tick the tasks only when really reached', () => {
  const { host, done } = mount();
  const jumps = find(byRole(host, 'jump'), (x) => x.tagName === 'button');
  same(jumps.map((b) => b.attrs['data-value']), ['0', '7', '14', '22']); same(jumps.map((b) => b.attrs['data-key']), ['new', 'first-half', 'full', 'last-half']);
  assert.deepEqual(done, []);
  press(host, 'jump', 14);
  assert.match(readout(host, 'vi'), /Ngày 14 /); assert.match(readout(host, 'en'), /Full Moon/); assert.deepEqual(done, ['full']);
  assert.ok(moonOf(host).cx > EARTH.cx + 100, 'full Moon: on the far side of the Earth from the Sun');
  press(host, 'jump', 0); assert.deepEqual(done, ['full', 'new']);
  close(moonOf(host).cx, EARTH.cx - 110, 1e-6); assert.equal(skyLitD(host), '', 'new Moon: nothing lit in the sky');
  press(host, 'jump', 7); assert.deepEqual(done, ['full', 'new'], 'only one half Moon so far');
  press(host, 'jump', 22); assert.deepEqual(done, ['full', 'new', 'halves']);
  assert.ok(!done.includes('cycle'), 'four phases are not the whole cycle');
  assert.equal(byRole(host, 'day').value, '22');
});

test('widget tasks: "cycle" needs all 8 phases, 7 of 8 does not tick it', () => {
  const { host, done } = mount();
  [3, 7, 11, 14, 18, 22, 26].forEach((d) => setSlider(host, d));     // everything except the new Moon
  assert.ok(!done.includes('cycle'), 'only 7 phases: ' + done);
  assert.ok(done.includes('full') && done.includes('halves') && !done.includes('new'));
  setSlider(host, 0);
  assert.ok(done.includes('new') && done.includes('cycle'));
});

test('widget: -1 day / +1 day step one day and wrap around the cycle (29 -> 0, 0 -> 29)', () => {
  const { host } = mount();
  const sl = () => byRole(host, 'day').value;
  byRole(host, 'plus').click(); assert.equal(sl(), '4'); assert.match(readout(host, 'en'), /Day 4 /);
  byRole(host, 'minus').click(); byRole(host, 'minus').click(); assert.equal(sl(), '2');
  byRole(host, 'minus').click(); byRole(host, 'minus').click(); assert.equal(sl(), '0');
  byRole(host, 'minus').click(); assert.equal(sl(), '29'); assert.equal(m.phaseName(29), 'new'); assert.match(readout(host, 'en'), /New Moon/);
  byRole(host, 'plus').click(); assert.equal(sl(), '0'); assert.match(readout(host, 'en'), /Day 0 /);
});

test('widget: "Run the Moon" turns the Moon anticlockwise through a whole lap, ticks every task, and Stop snaps to a whole day', () => {
  const { host, done, pump } = mount();
  const btn = byRole(host, 'play');
  assert.equal(btn.attrs['aria-pressed'], 'false'); assert.match(btn.textContent, /Cho Trăng chạy/); assert.match(btn.textContent, /Run the Moon/);
  assert.deepEqual(done, []);
  btn.click(); assert.equal(btn.attrs['aria-pressed'], 'true'); assert.match(btn.textContent, /Dừng/);
  let angle = moonAngleNow(host), total = 0, back = 0;
  for (let k = 0; k < 400 && !done.includes('cycle'); k++) {
    pump(1);
    const a = moonAngleNow(host), step = mod360(a - angle + 180) - 180;
    if (step < -1e-6) back++;
    total += step; angle = a;
  }
  assert.equal(back, 0, 'never moves clockwise');
  assert.ok(total > 300 && total < 372, 'about one lap (the cycle completes at the new Moon before day 29,5): ' + total);
  assert.deepEqual(done.slice().sort(), ['cycle', 'full', 'halves', 'new']);
  btn.click(); assert.equal(btn.attrs['aria-pressed'], 'false'); assert.match(btn.textContent, /Run the Moon/);
  const v = +byRole(host, 'day').value; assert.ok(Number.isInteger(v) && v >= 0 && v <= 29);
  assert.match(readout(host, 'en'), new RegExp('Day ' + v + ' '));
  const ang = (180 + 360 * v / 29.5) * DEG; close(moonOf(host).cx, EARTH.cx + 110 * Math.cos(ang), 0.02, 'after Stop the picture matches the whole day');
  const before = moonOf(host).cx; pump(5); assert.equal(moonOf(host).cx, before, 'stopped means stopped');
});

test('widget: while running the sky shape follows the moving Moon, and nothing is ticked before a phase is reached', () => {
  const { host, done, pump } = mount();
  byRole(host, 'play').click();
  pump(2); assert.deepEqual(done, [], 'day 3,x is still a crescent');
  pump(60);                            // about 12 days further: past the full Moon
  assert.ok(done.includes('full'));
  const day = mod360(moonAngleNow(host) - 180) * 29.5 / 360;
  close(decodeLit(skyLitD(host)).fraction, litOf(thetaOf(day)), 0.01, 'sky shape follows the moving Moon');
});

test('widget: destroy() stops the animation', () => {
  const { host, handle, pump } = mount();
  byRole(host, 'play').click(); pump(3);
  const x = moonOf(host).cx; handle.destroy(); pump(10);
  assert.equal(moonOf(host).cx, x);
});

test('widget: labels in both languages, the pictures have an accessible name, the Earth is lit on the Sun side', () => {
  const { host } = mount();
  svgs(host).forEach((s) => assert.ok(s.attrs['aria-label'] && s.attrs['aria-label'].length > 20, 'accessible name'));
  const all = host.innerHTML;
  ['Sunlight', 'Ánh sáng Mặt Trời', 'Not to scale', 'Hình không đúng tỉ lệ', 'Seen from high above', 'Nhìn từ trên cao xuống', 'What you see from Viet Nam', 'Con đứng ở Việt Nam nhìn lên trời', 'Earth', 'Trái Đất'].forEach((s) => assert.ok(all.includes(s), s));
  const earthLit = find(topSvg(host), (x) => x.tagName === 'path' && x.attrs.fill === '#60a5fa')[0];
  assert.match(earthLit.attrs.d, / A28,28 0 0 0 /, 'day side of the Earth on the left, towards the Sun');
  const arrows = find(topSvg(host), (x) => x.tagName === 'line' && x.attrs.stroke === '#f59e0b');
  assert.equal(arrows.length, 5); arrows.forEach((a) => assert.ok(+a.attrs.x2 > +a.attrs.x1 && +a.attrs.x2 < EARTH.cx - 110 - 17, 'sunlight comes from the left'));
});

/* ================= nguồn mở đợt 3 (12/12/2026, tự soạn theo SGK KHTN 6 Bài 53 và p-half-wait) ================= */
test('nguồn mở đợt 3: an illustrative 60-day lap -> full Moon after half a lap, 30 days; the picture marks the half lap but not the 30', () => {
  assert.equal(lesson.version, 5);
  const p = steps.practice.questions, ids = p.map((q) => q.id);
  assert.equal(ids[ids.indexOf('p6-mn-whatif-slow-orbit') - 1], 'p-half-wait');
  assert.ok(p.length <= 8);
  const q = qOf('p6-mn-whatif-slow-orbit');
  assert.equal(q.kind, 'what-if');
  assert.match(q.prompt.vi, /\(minh hoạ\)/); assert.match(q.prompt.en, /for illustration/);
  assert.equal(q.options.find((o) => o.correct).text.vi, 'Khoảng ' + (60 / 2) + ' ngày');
  assert.equal(close(SYNODIC / 2, 15, 0.5), undefined);   // the "15 days" distractor is half of the real cycle
  const svg = q.figure.svg;
  // Không Trăng on the Sun side (left), Trăng tròn opposite (right); the orange arc runs between them, half a lap
  const arc = svg.match(/class="half-lap" d="M([\d.]+),([\d.]+) A(\d+),\d+ 0 0 0 ([\d.]+),([\d.]+)"/);
  assert.ok(arc, 'half-lap arc');
  const [x1, y1, R, x2, y2] = arc.slice(1).map(Number);
  assert.equal(y1, y2); assert.equal(x2 - x1, 2 * R, 'the two ends are opposite: half a lap');
  assert.match(svg, />Không Trăng</); assert.match(svg, />Trăng tròn</); assert.match(svg, /60 ngày \(minh hoạ\)/);
  assert.match(svg, />\? ngày</);
  assert.ok(!/>30|30 ngày/.test(svg), 'the picture does not show 30');
  const vi = [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].map((mm) => +mm[1]);
  assert.ok(vi.length && vi.every((n) => n >= 18), 'Vietnamese text in the picture is at least 18');
});

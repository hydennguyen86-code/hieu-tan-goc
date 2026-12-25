/* p6-moon: pure model of the Moon's phases (synodic month 29,5 days, phase angle = 360 deg x day / 29,5, lit fraction (1 - cos theta) / 2,
 * seen from the northern hemisphere: waxing = lit on the RIGHT), the figures (read back from their SVG), the answers, the wording rules
 * and the moon-orbit widget run in a tiny fake DOM. Expected values are worked out here from the astronomy, not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { load, ROOT, isPhoto } = require('./helpers');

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

const H = (function () {
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters (0.62 for what stands side by side); VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise).
 * Lines with class "strike" cross a number out on purpose: they may run over a bare number, never over words. ===== */
var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function attr(tag, k) { var x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; }
function num(tag, k, d) { var v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; }
function segment(a, b) {
  var n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, function (_, i) { return [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; });
}
function pts(tag) { return attr(tag, 'points').trim().split(/\s+/).map(function (s) { return s.split(',').map(Number); }); }
/** Points along a path (M L H V Q C A Z, capital or small letters): one list for each stroke piece. Arcs are measured as circles. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQCAZmlhvqcaz]|-?[\d.]+|[\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], SIZE = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7 };
  Array.from(d.matchAll(/([MLHVQCAZ])([^MLHVQCAZ]*)/gi)).forEach(function (c) {
    var up = c[1].toUpperCase(), rel = c[1] !== up, all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (up === 'Z') { out.push(segment(at, start)); at = start; return; }
    assert.ok(all.length && all.length % SIZE[up] === 0, 'path numbers: ' + c[0]);
    for (var n = 0; n < all.length; n += SIZE[up]) {
      var v = all.slice(n, n + SIZE[up]), a = at, q = [], k = up === 'M' && n ? 'L' : up;
      if (k === 'H') v = [v[0] + (rel ? a[0] : 0), a[1]];
      else if (k === 'V') v = [a[0], v[0] + (rel ? a[1] : 0)];
      else if (k === 'A') { if (rel) { v[5] += a[0]; v[6] += a[1]; } }
      else if (rel) v = v.map(function (z, i) { return z + a[i % 2]; });
      if (k === 'M') { at = start = v; continue; }
      if (k === 'L' || k === 'H' || k === 'V') { out.push(segment(a, v)); at = v; continue; }
      if (k === 'A') { out.push(arcPoints(a, v)); at = [v[5], v[6]]; continue; }
      for (var i = 0; i <= 100; i++) {
        var u = i / 100, w = 1 - u;
        q.push([0, 1].map(function (z) { return k === 'Q' ? w * w * a[z] + 2 * u * w * v[z] + u * u * v[2 + z] : w * w * w * a[z] + 3 * u * w * w * v[z] + 3 * u * u * w * v[2 + z] + u * u * u * v[4 + z]; }));
      }
      out.push(q); at = v.slice(-2);
    }
  });
  return out;
}
function arcPoints(a, v) {
  var r = v[0], b = [v[5], v[6]], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
  if (v[0] !== v[1]) {   // the terminator of a phase: an upright ellipse arc, measured as a circle after stretching x
    if (v[0] < 1e-6) return segment(a, b);
    var k = v[1] / v[0];
    return arcPoints([a[0] * k, a[1]], [v[1], v[1], 0, v[3], v[4], b[0] * k, b[1]]).map(function (q) { return [q[0] / k, q[1]]; });
  }
  r = Math.max(r, d / 2);
  var h = Math.sqrt(r * r - d * d / 4) * (v[3] === v[4] ? -1 : 1), c = [(a[0] + b[0]) / 2 - h * dy / d, (a[1] + b[1]) / 2 + h * dx / d];
  var s = Math.atan2(a[1] - c[1], a[0] - c[0]), e = Math.atan2(b[1] - c[1], b[0] - c[0]);
  if (v[4] && e < s) e += 2 * Math.PI; if (!v[4] && e > s) e -= 2 * Math.PI;
  return Array.from({ length: 101 }, function (_, i) { var t = s + (e - s) * i / 100; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; });
}
function outline(kind, tag) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    var x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    var c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap(function (a, i) { return segment(a, c[(i + 1) % 4]); });
  }
  if (kind === 'path') return pathPoints(attr(tag, 'd')).flat();
  if (kind === 'circle' || kind === 'ellipse') {
    var rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, function (_, i) { return [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]; });
  }
  var p = pts(tag);
  return p.flatMap(function (a, i) { return i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]; });
}
function checkRule91Svg(svg, where) {
  var vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  var W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  /** m = [a, b, c, d, e, f] as in SVG matrix(); k = size factor */
  function shift(top, tag) {
    var m = top.m;
    function mul(p, q) { return [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], p[0] * q[4] + p[2] * q[5] + p[4], p[1] * q[4] + p[3] * q[5] + p[5]]; }
    Array.from((attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)).forEach(function (t) {
      var v = t[2].trim().split(/[\s,]+/).map(Number);
      assert.ok(v.every(Number.isFinite), where + ': ' + t[0]);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') { var g = v[0] * Math.PI / 180, x = v[1] || 0, y = v[2] || 0; m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [Math.cos(g), Math.sin(g), -Math.sin(g), Math.cos(g), 0, 0]), [1, 0, 0, 1, -x, -y]); }
      else assert.fail(where + ': ' + t[0] + ' is not measured');
    });
    return { m: m, k: Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) };
  }
  function place(t, q) { return [t.m[0] * q[0] + t.m[2] * q[1] + t.m[4], t.m[1] * q[0] + t.m[3] * q[1] + t.m[5]]; }
  var shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], k: 1, bi: 0 }], biId = 0, order = 0;
  Array.from(svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)).forEach(function (tok) {
    var top = stack[stack.length - 1], t;
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); return; }
    if (tok[1] !== undefined) {
      t = shift(top, tok[1]);
      t.bi = (attr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi;
      stack.push(t); return;
    }
    if (tok[2]) {
      t = shift(top, tok[3]);
      var p = outline(tok[2], tok[3]).map(function (q) { return place(t, q); });
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; }), fill = attr(tok[3], 'fill');
      shapes.push({ order: order, strike: attr(tok[3], 'class') === 'strike', kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.k * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    assert.ok(Math.abs(t.m[1]) < 1e-9 && t.m[0] > 0 && Math.abs(t.m[0] - t.m[3]) < 1e-9, where + ': turned or mirrored label');
    var xy = place(t, [num(tok[4], 'x', 0), num(tok[4], 'y', 0)]), x = xy[0], y = xy[1], anchor = attr(tok[4], 'text-anchor') || 'start';
    var l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    var w2 = txt.length * 0.62 * size, l2 = anchor === 'middle' ? x - w2 / 2 : anchor === 'end' ? x - w2 : x;   // the app's bold letters
    texts.push({ wl: l2, wr: l2 + w2, txt: txt, y: y, fs: size, l: l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  });
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (var id = 1; id <= biId; id++) {
    var mine = texts.filter(function (t) { return t.bi === id; }), v = mine.find(function (t) { return t.vi; }), e = mine.find(function (t) { return t.en; });
    if (mine.length === 1 && !v && !e) continue;   // the same text in both languages: one line without a class, always visible
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 0.98 * v.fs, where + ': VI-EN gap "' + e.txt + '"');
  }
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])[ck]?m(?![a-zà-ỹ])/g, '');   // cm, m, km are the same in both languages
      assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { return s.order > back && !(s.strike && /^\d+$/.test(t.txt)) && s.p.some(function (q) { return q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
  });
  var modes = { vi: function (t) { return !t.en; }, en: function (t) { return !t.vi; }, both: function () { return true; } };
  Object.keys(modes).forEach(function (m) {
    var on = texts.filter(modes[m]);
    on.forEach(function (a, i) {
      on.slice(i + 1).forEach(function (b) {
        assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
      });
    });
  });
  /* The app's bold letters are wider than 0.55: with 0.62 a character, 7 px stay free beside every label (next label, frame, stroke, canvas). */
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.wl >= 7 && t.wr <= W - 7, name + ': too close to the canvas edge [' + t.wl.toFixed(1) + ', ' + t.wr.toFixed(1) + ']');
    var hold = shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }), last = hold[hold.length - 1];
    if (last) assert.ok(t.wl - last.l >= 7 && last.r - t.wr >= 7, name + ': too close to its frame [' + (t.wl - last.l).toFixed(1) + ', ' + (last.r - t.wr).toFixed(1) + ']');
    if (last) assert.ok(t.t - last.t >= 3 && last.b - t.b >= 3, name + ': touches the top or bottom of its frame');
    var near = shapes.find(function (s) { return s.order > (last ? last.order : 0) && !s.strike && s.p.some(function (q) { return q[0] > t.wl - 7 && q[0] < t.wr + 7 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
    assert.ok(!near, name + ': too close to a drawn ' + (near && near.kind));
  });
  Object.keys(modes).forEach(function (m) {
    var on = texts.filter(modes[m]);
    on.forEach(function (a, i) {
      on.slice(i + 1).forEach(function (b) {
        if (a.b <= b.t + 1 || b.b <= a.t + 1) return;
        var gap = Math.max(b.wl - a.wr, a.wl - b.wr);
        assert.ok(gap >= 7, where + ' (' + m + '): labels run together "' + a.txt + '" "' + b.txt + '" ' + gap.toFixed(1));
      });
    });
  });
  return texts;
}
function rule91Negatives() {
  function svg(inner, w) { return '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>'; }
  function text(x, y, s, extra, size) { return '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 23) + '">' + s + '</text>'; }
  function pair(enSize, enY, viSize, vi, en) {
    return '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 23) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base side') + '</text></g>';
  }
  function bad(s, re) { assert.throws(function () { checkRule91Svg(s, 'neg'); }, re); }
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(385, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(15, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(200, 15, 'ABCD')), /vertical overflow/);
  bad(svg(text(200, 117, 'ABCD')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, 'ABCD', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'AB') + '</g>'), /font-size/);
  bad(svg(text(200, 56, 'AB', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  checkRule91Svg(svg(text(200, 56, '42') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), 'strike');
  bad(svg(text(200, 56, 'AB') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), /over a drawn line/);
  bad(svg(text(200, 56, 'AB') + text(210, 62, 'CD')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, 'AB')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="23">Đường cao</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Height</text></g>'), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'AB') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<polyline points="180,20 200,50 180,90"/>' + text(200, 56, 'AB')), /over a drawn polyline/);
  bad(svg('<path d="M180,50 H230 V90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg('<path d="m180 50 h50 v40"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M180,50 a20,20 0 0 1 40,0" fill="none"/>' + text(200, 46, 'AB')), /over a drawn path/);
  bad(svg('<g transform="translate(220 50) scale(-1 1) rotate(90)"><line x1="0" y1="-20" x2="0" y2="60"/></g>' + text(200, 56, 'AB')), /over a drawn line/);
  bad(svg('<g transform="translate(200 50) scale(-1 1)">' + text(0, 0, 'AB') + '</g>'), /mirrored/);
  bad(svg(text(200, 56, '1,2 N')), /no vi\/en class/);
  bad(svg(pair(18, 65, 23, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 23, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 23, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="23">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="23">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
  bad(svg(text(200, 56, '−2') + text(226, 56, '0')), /run together/);   // reads "−20" in the app
  bad(svg(text(20, 56, 'AB')), /canvas edge/);
  bad(svg('<rect x="153" y="20" width="94" height="60" fill="#fff"/>' + text(200, 56, 'ABCDEF')), /close to its frame/);
  bad(svg('<rect x="100" y="20" width="200" height="42" fill="#fff"/>' + text(200, 56, 'AB')), /top or bottom of its frame/);
  bad(svg(text(200, 56, 'ABCD') + '<line x1="232" y1="20" x2="232" y2="90"/>'), /close to a drawn line/);
}
function allSvgs(root) {
  var figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach(function (k) {
      if (typeof v[k] === 'string' && v[k].indexOf('<svg') === 0) figs.push([trail + '.' + k, v[k]]);
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root, 'steps');
  return figs;
}

/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'vi' ? 'en' : 'vi'); }).map(function (m) { return m[2]; }).join(' · ');
}
function wordsIn(v, lang) {
  var out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.indexOf('<svg') === 0) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach(function (k) { walk(o[k]); });
  })(v);
  return out.join(' · ');
}
/** Scenes in the order of the app: hook, explore + widget states, chain links, callout, check, summary, practice, apply. */
function scenes(lesson, states, lang) {
  var S = lesson.steps, out = [];
  function add(name, v, q) { out.push({ name: name, text: typeof v === 'string' ? v : wordsIn(v, lang), q: q || null }); }
  add('hook', S.hook);
  add('explore', [S.explore.intro, S.explore.tasks]);
  states.forEach(function (s, i) { add('widget state ' + i, s[lang]); });
  S.why.blocks.forEach(function (b, i) {
    if (b.type === 'chain') b.items.forEach(function (it, j) { add('chain ' + (j + 1), it); });
    else add(b.question ? b.question.id : 'why ' + i, b.question || b, b.question);
  });
  S.summary.keyPoints.forEach(function (k, i) { add('key point ' + (i + 1), k); });
  add('summary', [S.summary.figure, S.summary.links]);
  S.practice.questions.concat(S.apply.questions).forEach(function (q) { add(q.id, q, q); });
  return out;
}
function plain(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
function numbersIn(s) {   // "1 000" is a thousand in VI, "1,000" in EN; any other comma is the Vietnamese decimal comma
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function grams(s) { var w = plain(s).replace(/[.,:;?!“”"()]/g, ' ').split(/\s+/).filter(Boolean); return w.slice(2).map(function (_, i) { return w.slice(i, i + 3).join(' '); }); }
var UNIT = { vi: '%', en: '%' };
/** Lists every question whose result, or whose whole set of given numbers, was already seen earlier (a figure, a widget state, a chain
 *  line, a callout, another question with its feedback and explanation), or whose right option copies a sentence already read. */
function seenBefore(lesson, states, skipData) {   // skipData(scene, question): pairs whose shared numbers mean nothing
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      var q = sc.q; if (!q || !(q.type === 'mcq' || q.type === 'numeric')) return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + (q.unit || UNIT)[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
      function has(t) { return re ? re.test(t) : t.includes(ans); }
      if (has(own)) bad.push(lang + ' ' + q.id + ' prints its own answer');
      list.slice(0, i).forEach(function (old) {
        var t = plain(old.text), nums = numbersIn(old.text), og = grams(old.text);
        if (has(t)) bad.push(lang + ' ' + q.id + ': "' + ans + '" already in ' + old.name);
        else if (g.length >= 3 && g.filter(function (x) { return og.includes(x); }).length / g.length >= 0.6) bad.push(lang + ' ' + q.id + ': option copied from ' + old.name);
        if (!(skipData && skipData(old.name, q.id)) && given.length >= 2 && given.every(function (n) { return nums.includes(n); })) bad.push(lang + ' ' + q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
function checkSeenBefore(lesson, states, id, skipData, allowed) {
  assert.deepEqual(seenBefore(lesson, states, skipData).filter(function (m) { return !(allowed && allowed.test(m)); }), []);   // allowed: a named coincidence of numbers
  /* negative cases: a result in a widget line, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks.find(function (b) { return b.items; }).items[0].text = ans;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /already in chain 1/.test(m); }), 'negative: right option printed in the chain');
}

function questions(lesson) {
  var all = lesson.steps.why.blocks.filter(function (b) { return b.question; }).map(function (b) { return b.question; }).concat(lesson.steps.practice.questions, lesson.steps.apply.questions), by = {};
  all.forEach(function (q) { by[q.id] = q; });
  return by;
}
/** Sorted numbers of a text; "9 giờ" and "9:00", "10 giờ 17 phút" and "10:17" are the same time; "rằm" is day 15, midnight is 12. */
function clocks(s) { return numbersIn(s.replace(/rằm/g, '15').replace(/midnight/g, '12').replace(/thứ nhất/g, 'thứ 1').replace(/tháng Tám/g, 'tháng 8').replace(/(\d+):00/g, '$1').replace(/(\d+):(\d\d)/g, '$1 h $2')).sort(function (a, b) { return a - b; }); }
function wordCount(s) { return s.split(/\s+/).filter(Boolean).length; }
/** One correct option at its fixed place, options all different, numbers equal in VI and EN, prompts and lines short. */
function checkQuestions(lesson, places) {
  var Q = questions(lesson);
  Object.keys(places).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(q.options.map(function (o) { return !!o.correct; }), q.options.map(function (_, i) { return i === places[id]; }), id + ' correct place');
    ['vi', 'en'].forEach(function (l) { assert.equal(new Set(q.options.map(function (o) { return o.text[l]; })).size, q.options.length, id + ' options differ'); });
  });
  Object.keys(Q).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(clocks(q.prompt.vi), clocks(q.prompt.en), id + ' same numbers in VI and EN');
    (q.options || []).forEach(function (o, i) { assert.deepEqual(clocks(o.text.vi), clocks(o.text.en), id + ' option ' + i); });
    assert.ok(wordCount(q.prompt.vi) <= 45 && wordCount(q.prompt.en) <= 45, id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
  });
  lesson.steps.why.blocks.forEach(function (b) { (b.items || []).forEach(function (it) { assert.ok(wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 26, 'chain line: ' + it.text.vi); }); });
  return Q;
}
/** Correct option the only longest in at most half of the questions, the only shortest in at most a third, in each language. */
function checkBalance(lesson) {
  var Q = questions(lesson), qs = Object.keys(Q).map(function (k) { return Q[k]; }).filter(function (q) { return q.type === 'mcq'; });
  ['vi', 'en'].forEach(function (l) {
    var long = 0, short = 0;
    qs.forEach(function (q) {
      var len = right(q, l).length, rest = q.options.filter(function (o) { return !o.correct; }).map(function (o) { return o.text[l].length; });
      if (rest.every(function (r) { return r < len; })) long++;
      if (rest.every(function (r) { return r > len; })) short++;
    });
    assert.ok(long <= qs.length / 2 && short <= qs.length / 3, l + ' option lengths: longest ' + long + ', shortest ' + short + ' of ' + qs.length);
  });
}


  return { checkRule91Svg, rule91Negatives, checkSeenBefore, checkQuestions, checkBalance, wordCount, scenes, plainLesson: (l) => JSON.parse(JSON.stringify(l)) };
}());

/* ================= 3. the figures: every one is read back from its SVG ================= */
const drawn = figures.filter((f) => !isPhoto(f.svg));
/** Direction (degrees, 0 = right, 90 = up) a half disc or half arc faces, from its own numbers: sweep 0 = the side to the right of the way it is drawn. */
function facingOf(d) {
  const t = d.match(/^M([\d.-]+),([\d.-]+) A([\d.]+),([\d.]+) 0 0 ([01]) ([\d.-]+),([\d.-]+)(?: Z)?$/);
  assert.ok(t, 'a plain half circle: ' + d);
  const r = +t[3], dx = (+t[6] - +t[1]) / 2, dy = (+t[7] - +t[2]) / 2;
  close(Math.hypot(dx, dy), r, 0.02, 'cut along a diameter');
  const lit = t[5] === '0' ? [-dy, dx] : [dy, -dx];
  return { cx: (+t[1] + +t[6]) / 2, cy: (+t[2] + +t[7]) / 2, r, deg: mod360(Math.atan2(-lit[1], lit[0]) / DEG) };
}
const turn = (a, b) => Math.abs(mod360(a - b + 180) - 180);
const unit = (deg) => ({ x: Math.cos(deg * DEG), y: -Math.sin(deg * DEG) });
const sunDeg = (rf) => { const s = sunDirOf(rf); return mod360(Math.atan2(-s.y, s.x) / DEG); };
/** Checks one picture with sunlight arrows: all arrows parallel, every ball lit on the Sun's side, every shape seen as the geometry says. */
function checkGeometry(svg, where) {
  const rf = readFigure(svg);
  if (!rf.sun.length) return null;
  const s = sunDeg(rf);
  rf.sun.forEach((a) => close(turn(mod360(Math.atan2(a.dy, -a.dx) / DEG), s), 0, 1e-6, where + ' parallel light'));
  rf.tops.forEach((t) => { const f = facingOf(t.d); close(turn(f.deg, s), 0, 0.1, where + ' lit half faces the Sun'); close(f.cx, t.cx, 0.02); close(f.cy, t.cy, 0.02); });
  if (rf.earth) { const day = (svg.match(/<path d="([^"]+)" fill="#60a5fa"/) || [])[1]; close(turn(facingOf(day).deg, s), 0, 0.1, where + ' day half of the Earth'); }
  return { rf, s, sun: unit(s) };
}
function checkSeen(shape, geo, where) {
  const dec = decodeLit(shape.d);
  close(dec.fraction, geo.fraction, 0.012, where + ' fraction');
  assert.equal(dec.side, geo.side, where + ' side');
}

test('geometry kit: orbit anticlockwise from any Sun direction, half discs face the direction given, the shape depends only on Moon - Sun', () => {
  for (let sun = 0; sun < 360; sun += 30) {
    for (let th = 0; th < 360; th += 15) {
      const dir = m.moonDir(sun, th), p = m.at(200, 170, 100, dir);
      close(turn(m.thetaOf(sun, dir), th), 0, 1e-9);
      const t = { cx: p.x, cy: p.y, r: 17, d: m.halfPath(p.x, p.y, 17, sun) };
      close(turn(facingOf(t.d).deg, sun), 0, 0.1, 'lit half, sun ' + sun);
      close(turn(facingOf(m.halfArc(p.x, p.y, 23, dir + 180)).deg, dir + 180), 0, 0.1, 'Earth-facing half');
      const geo = seenFromEarth({ cx: 200, cy: 170 }, t, unit(sun)), dec = decodeLit(m.litPath(0, 0, 92, m.thetaOf(sun, dir)));
      close(dec.fraction, geo.fraction, 0.012); assert.equal(dec.side, geo.side, 'sun ' + sun + ' theta ' + th);
    }
  }
  assert.throws(() => assert.equal(seenFromEarth({ cx: 0, cy: 0 }, { cx: 0, cy: 50 }, unit(0)).side, 'right'), 'negative: the Moon below the Earth with the Sun on the right is NOT lit on the right');
});

test('every picture with sunlight: lit halves face the Sun; the negative case (a half turned round) is caught', () => {
  const n = drawn.filter((f) => checkGeometry(f.svg, f.where)).length;
  assert.ok(n >= 9, 'pictures with sunlight: ' + n);
  const bad = fig('steps.why.blocks.3.items.1').replace(/( A13,13 0 0 )0/, '$11');
  assert.notEqual(bad, fig('steps.why.blocks.3.items.1'));
  assert.throws(() => checkGeometry(bad, 'neg'), /faces the Sun/);
});

test('orbit figure: 8 places, 8 shapes, 8 lines of sight', () => {
  const { rf, s, sun } = checkGeometry(fig('steps.why.blocks.2'), 'orbit'), E = rf.earth;
  assert.equal(s, 180); assert.equal(rf.tops.length, 8); assert.equal(rf.seen.length, 8); assert.equal(rf.sights.length, 8);
  rf.tops.forEach((t, k) => {
    const geo = seenFromEarth(E, t, sun);
    close(turn(geo.angle, 180 + 45 * k), 0, 0.05, 'place ' + k); close(Math.hypot(t.cx - E.cx, t.cy - E.cy), 90, 0.02);
    const q = rf.seen[k]; close(turn(Math.atan2(E.cy - q.cy, q.cx - E.cx) / DEG, geo.angle), 0, 0.05, 'the shape stands on the same line');
    checkSeen(q, geo, 'place ' + k);
  });
});

test('orbit arrowheads in every picture point anticlockwise', () => {
  let n = 0;
  drawn.forEach((f) => {
    const rf = readFigure(f.svg);
    [...f.svg.matchAll(/class="way" d="M([\d.-]+),([\d.-]+) L([\d.-]+),([\d.-]+) L([\d.-]+),([\d.-]+) Z"/g)].forEach((a) => {
      const v = a.slice(1).map(Number), bx = (v[2] + v[4]) / 2, by = (v[3] + v[5]) / 2, E = rf.earth; n++;
      assert.ok((v[0] - bx) * -(by - E.cy) - -(v[1] - by) * (bx - E.cx) < 0, f.where + ' arrow');   // radius x way > 0 with y up
    });
  });
  assert.ok(n >= 20, 'arrowheads ' + n);
});

test('phase cards and the half-Moon card: the sky patch shows what the place on the orbit gives', () => {
  ['new', 'first-half', 'full', 'last-half'].forEach((key, k) => {
    const { rf, sun } = checkGeometry(fig('steps.why.blocks.3.items.' + k), key), geo = seenFromEarth(rf.earth, rf.tops[0], sun);
    close(turn(geo.angle, 180 + 90 * k), 0, 0.05, key); checkSeen(rf.seen[0], geo, key);
  });
  const svg = fig('steps.why.blocks.0.items.3'), g = checkGeometry(svg, 'half seen');
  checkSeen(g.rf.seen[0], seenFromEarth(g.rf.earth, g.rf.tops[0], g.sun), 'half seen');
  const rim = facingOf(svg.match(/<path d="([^"]+)" fill="none" stroke="#7c3aed"/)[1]);
  close(rim.deg, 90, 0.1, 'the purple rim is on the side of the Earth, above'); close(rim.cx, g.rf.tops[0].cx, 0.02);
});

test('p-where: sunlight from the top, Moon a quarter lap past the new-Moon place, seen lit on the right as the answer says', () => {
  const { rf, s, sun } = checkGeometry(qOf('p-where').figure.svg, 'p-where'), geo = seenFromEarth(rf.earth, rf.tops[0], sun);
  assert.equal(s, 90); close(turn(geo.angle, 180), 0, 0.05); close(geo.fraction, 0.5, 1e-6); assert.equal(geo.side, 'right');
  assert.equal(rf.seen.length, 0, 'the shape asked for is not drawn');
  assert.match(qOf('p-where').options[0].text.en, /lit on the right/); assert.ok(qOf('p-where').options[0].correct);
});

test('strips and sky patches: hook, tonight, month halves, eight shapes, summary, 60-day line', () => {
  const sides = (svg) => readFigure(svg).seen.map((q) => { const d = decodeLit(q.d); return d.side + Math.round(d.fraction * 100); });
  same(sides(steps.hook.figure.svg), ['all100', 'left50']);
  same(sides(qOf('c-week-later').figure.svg), ['right50']); same(sides(steps.apply.figure.svg), ['right50']);
  same(sides(steps.summary.keyPoints[3].svg), ['right25', 'left25']);
  same(sides(steps.summary.keyPoints[4].svg), ['none0', 'right15', 'right50', 'right85', 'all100', 'left85', 'left50', 'left15']);
  same(sides(steps.summary.figure.svg), ['none0', 'right50', 'all100', 'left50', 'none0']);
  same(sides(qOf('p6-mn-whatif-slow-orbit').figure.svg), ['none0', 'all100', 'none0']);
  // light path: from the Sun to the lit half, and from the lit half (not the dark one) to the Earth
  const shine = steps.why.blocks[0].items[0].svg, rf = readFigure(shine), moon = rf.tops[0];
  const back = shine.match(/stroke="#eab308"/) && [...shine.matchAll(/<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)[^>]*stroke="#eab308"/g)][0].slice(1).map(Number);
  assert.ok(back[0] < moon.cx, 'the reflected ray leaves the lit (left) half');
  assert.ok(Math.hypot(back[2] - rf.earth.cx, back[3] - rf.earth.cy) < Math.hypot(back[0] - rf.earth.cx, back[1] - rf.earth.cy));
  // the astronaut stands on the Sun's side of the ball, in the middle
  const real = checkGeometry(qOf('a-model').figure.svg, 'a-model'), ball = real.rf.tops[0], who = qOf('a-model').figure.svg.match(/<circle cx="(\d+)" cy="(\d+)" r="7"/).slice(1).map(Number);
  assert.ok(who[0] < ball.cx - ball.r); assert.equal(who[1], ball.cy);
});

test('rule 91: every drawn figure, and the measuring tool on its own bad examples', () => {
  H.rule91Negatives();
  assert.ok(drawn.length >= 18);
  drawn.forEach((f) => H.checkRule91Svg(f.svg, f.where));
});

/* ================= 4. the questions ================= */
const rightEn = (id) => qOf(id).options.find((o) => o.correct).text.en;
test('questions: ids, place of the right option, same numbers in both languages, option lengths balanced', () => {
  same(questions.map((q) => q.id), ['c-full-where', 'c-week-later', 'p-order', 'p-shadow', 'p-glow', 'p-where', 'p-sort', 'p-cycle', 'p-half-wait', 'p6-mn-whatif-slow-orbit', 'a-mid-autumn', 'a-dawn-crescent', 'a-model']);
  H.checkQuestions(H.plainLesson(lesson), { 'c-full-where': 1, 'c-week-later': 0, 'p-shadow': 0, 'p-glow': 0, 'p-where': 0, 'p6-mn-whatif-slow-orbit': 0, 'a-mid-autumn': 0, 'a-dawn-crescent': 0, 'a-model': 0 });
  H.checkBalance(H.plainLesson(lesson));
  assert.equal(steps.hook.answer, 1); assert.equal(steps.hook.options.length, 3);
});

test('answers agree with the astronomy', () => {
  assert.equal(rightEn('c-full-where'), 'About midnight');   // opposite the Sun, which is lowest at midnight
  assert.equal(m.phaseName(7.375 + 7), 'full'); assert.equal(rightEn('c-week-later'), 'In about one week');
  assert.match(rightEn('p-shadow'), /points east/);
  assert.equal(rightEn('a-mid-autumn'), 'About day 8 of month 8'); assert.equal(m.phaseName(8 - 1), 'first-half'); assert.equal(m.phaseName(22 - 1), 'last-half');
  assert.ok(m.waning(26) && m.litSide(26) === 'left'); assert.equal(rightEn('a-dawn-crescent'), 'Near the end of the lunar month');
  assert.match(rightEn('a-model'), /^Daytime/);
  assert.equal(rightEn('p6-mn-whatif-slow-orbit'), 'About ' + 60 / 2 + ' days');
});

test('numeric answers: 354 : 12 = 29.5 (+-0.6), half of it about 15 (+-1); wrong values get their own hint without the answer', () => {
  const cyc = qOf('p-cycle'), half = qOf('p-half-wait');
  assert.equal(cyc.answer, 354 / (13 - 1)); assert.equal(cyc.answer, m.PERIOD); assert.equal(cyc.tolerance, 0.6);
  close(354 / SYNODIC, 12, 1e-9);
  [29.53, 29, 30].forEach((v) => assert.ok(Math.abs(v - cyc.answer) <= cyc.tolerance)); [27.3, 28, 30.5].forEach((v) => assert.ok(Math.abs(v - cyc.answer) > cyc.tolerance));
  assert.equal(half.answer, 15); assert.equal(half.tolerance, 1); close(SYNODIC / 2, 15, 1);
  same(cyc.commonErrors.map((e) => e.value), [27.2, 15, 7, 365]); same(half.commonErrors.map((e) => e.value), [29.5, 7]);
  const e13 = cyc.commonErrors[0]; [354 / 13, 27, 27.2].forEach((v) => assert.ok(Math.abs(v - e13.value) <= e13.tolerance, 'the 13-gap slip as ' + v)); 
  [[cyc, /29[.,]5|\b30\b/], [half, /\b1[456]\b|14[.,]75/]].forEach(([q, re]) => [q.wrongFeedback].concat(q.commonErrors.map((e) => e.feedback)).forEach((t) => { assert.doesNotMatch(t.vi, re); assert.doesNotMatch(t.en, re); }));
});

test('p-order and p-sort follow the model', () => {
  const stage = [[3, 'right'], [7.375, 'right'], [11, 'right'], [14.75, 'all'], [18, 'left'], [22.125, 'left']];
  const re = [/crescent, lit on the right/, /Half Moon, lit on the right/, /Nearly full, left edge/, /all over/, /Nearly full, right edge/, /Half Moon, lit on the left/];
  qOf('p-order').items.forEach((it, k) => { assert.match(it.text.en, re[k]); assert.equal(m.litSide(stage[k][0]), stage[k][1]); });
  qOf('p-sort').items.forEach((it) => {
    const two = it.text.en.match(/(\d+)% lit one night, (\d+)%/), vi = it.text.vi.match(/sáng (\d+)%, đêm sau sáng (\d+)%/);
    const want = two ? (+two[2] > +two[1] ? 'early' : 'late') : /lit on the right|dark edge on the left/.test(it.text.en) ? 'early' : 'late';
    assert.equal(it.bucket, want, it.text.en);
    if (two) { same(vi.slice(1), two.slice(1)); } else assert.equal(/sáng bên phải|tối ở mép trái/.test(it.text.vi) ? 'early' : 'late', want);
    assert.match(it.feedback.vi, /\?|Con nhìn/); assert.doesNotMatch(it.feedback.vi + it.feedback.en, /nửa đầu|nửa cuối|first half|second half/i, 'a hint, not the group');
  });
  same(qOf('p-sort').items.map((i) => i.bucket), ['early', 'late', 'early', 'late', 'early', 'late']);
});

/* ================= 5. wording and safety ================= */
test('shape of the lesson, words of the textbook, safety', () => {
  same([...KL.validate.lesson(lesson)], []); assert.equal(lesson.version, 6);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  same(steps.explore.tasks.map((t) => [t.id, t.auto]), [['full', true], ['new', true], ['halves', true], ['cycle', true]]);
  same(steps.review.cards.map((c) => c.id), ['p6-moon-light', 'p6-moon-half', 'p6-moon-why', 'p6-moon-new', 'p6-moon-myth', 'p6-moon-side', 'p6-moon-cycle', 'p6-moon-daynight']);
  const terms = lesson.terms.map((t) => t.vi);
  ['Mặt Trăng', 'vệ tinh', 'quỹ đạo', 'phản chiếu ánh sáng', 'pha của Mặt Trăng', 'Không Trăng (Trăng non)', 'Trăng khuyết', 'bán nguyệt', 'Trăng tròn', 'Tuần Trăng'].forEach((t) => assert.ok(terms.includes(t), 'term ' + t));
  assert.match(steps.hook.reveal.vi, /phản chiếu ánh sáng Mặt Trời/); assert.match(steps.hook.reveal.en, /reflects sunlight/);
  const kinds = (k) => blocks.filter((b) => b.type === 'callout' && b.kind === k);
  assert.equal(kinds('myth').length, 2);
  const real = kinds('real')[0]; assert.match(real.text.vi, /hướng nam/); assert.match(real.text.vi, /có khi Trăng đi qua phía bắc/); assert.match(real.text.en, /sometimes passes north/); assert.match(real.text.vi, /thuyền/);
  const w = kinds('warning'); assert.equal(w.length, 1);
  assert.match(w[0].text.vi, /không nhìn thẳng vào Mặt Trời/); assert.match(w[0].text.en, /never look straight at the Sun/);
  [w[0].text, steps.apply.mission.text || steps.apply.mission].forEach((t) => { assert.match(t.vi, /đi cùng người lớn/); assert.match(t.en, /with an adult/); });
  assert.match(qOf('a-dawn-crescent').prompt.vi, /nhìn thẳng vào Mặt Trời/); assert.match(qOf('a-dawn-crescent').prompt.en, /never look straight at the Sun/);
  assert.match(qOf('p-shadow').explain.vi, /nguyệt thực.*5°/); assert.match(qOf('p-shadow').explain.en, /lunar eclipse.*5°/);
  [steps.explore.tasks, blocks].forEach((x) => assert.ok(JSON.stringify(x).length > 100));
});

test('both languages everywhere; decimal comma in Vietnamese, decimal point in English', () => {
  assert.deepEqual(broken, []); assert.ok(bis.length > 150);
  bis.forEach((b) => { assert.ok(b.vi.trim() && b.en.trim(), b.where); assert.ok(!/\d\.\d/.test(b.vi), b.where + b.vi); assert.ok(!/\d,\d/.test(b.en), b.where + b.en); });
  assert.match(qOf('p-cycle').explain.vi, /29,5/); assert.match(qOf('p-cycle').explain.en, /29\.5/);
  blocks.filter((b) => b.type === 'callout').forEach((b) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(b.text[l]) <= 45, l + ' ' + H.wordCount(b.text[l]) + ' ' + b.text[l])));
});

/* ================= 6. the widget, run in the fake DOM with the app's own js/components.js and js/svg.js ================= */
const svgs = (host) => find(host, (x) => x.tagName === 'svg');
const topSvg = (host) => svgs(host)[0], skySvg = (host) => svgs(host)[1];
/** display set by the widget wins over the style attribute it was made with, as in a browser */
const gone = (n) => ('display' in n.style ? n.style.display === 'none' : /display:\s*none/.test(n.attrs.style || ''));
const on = (n) => { for (let x = n; x && x.attrs; x = x.parentNode) if (gone(x)) return false; return true; };
/** visible text in one language */
const say = (n, lang) => n.nodeType === 3 ? n.data : gone(n) || n.attrs['class'] === (lang === 'vi' ? 'en' : 'vi') ? '' : n.childNodes.map((c) => say(c, lang)).join(' ');
const text = (host, role, lang) => { const n = byRole(host, role); return on(n) ? say(n, lang || 'vi').replace(/\s+/g, ' ').trim() : ''; };
const fire = (n, type) => (n.listeners[type] || []).forEach((fn) => fn({ type, target: n }));
const setSlider = (host, v) => { const s = byRole(host, 'day'); s.value = String(v); fire(s, 'input'); };
const spots = (host) => find(host, (x) => x.attrs['data-role'] === 'spot');
const skyLitD = (host) => byRole(host, 'sky-lit').attrs.d;
const covered = (host) => on(byRole(host, 'sky-veil'));
/** the top view read from its nodes: Earth, Moon (place + lit half + purple rim), Sun direction */
function topState(host) {
  const top = topSvg(host), g = byRole(top, 'moon'), c = find(g, (x) => x.tagName === 'circle')[0], ps = find(g, (x) => x.tagName === 'path');
  const L = find(byRole(top, 'sunlight'), (x) => x.tagName === 'line').map((l) => ['x1', 'y1', 'x2', 'y2'].map((k) => +l.attrs[k]));
  const E = find(top, (x) => x.tagName === 'circle' && x.attrs.fill === '#1e3a8a')[0];
  const sun = mod360(Math.atan2(L[0][3] - L[0][1], L[0][0] - L[0][2]) / DEG);
  return { sun, L, earth: { cx: +E.attrs.cx, cy: +E.attrs.cy }, moon: { cx: +c.attrs.cx, cy: +c.attrs.cy, r: +c.attrs.r }, lit: facingOf(ps[0].attrs.d), rim: facingOf(ps[1].attrs.d), dayHalf: facingOf(byRole(top, 'day-half').attrs.d) };
}
/** Everything that must hold in every state of the top view; returns what is seen from the Earth. */
function checkTop(host, sun, where) {
  const t = topState(host), at = mod360(Math.atan2(t.earth.cy - t.moon.cy, t.moon.cx - t.earth.cx) / DEG);
  assert.equal(t.sun, sun, where + ' sunlight'); assert.equal(t.L.length, 5);
  close(turn(t.lit.deg, sun), 0, 0.1, where + ' lit half'); close(turn(t.dayHalf.deg, sun), 0, 0.1, where + ' day half');
  close(turn(t.rim.deg, at + 180), 0, 0.2, where + ' purple rim faces the Earth');
  close(t.lit.cx, t.moon.cx, 0.02); close(t.rim.cy, t.moon.cy, 0.02); close(Math.hypot(t.moon.cx - t.earth.cx, t.moon.cy - t.earth.cy), 100, 0.02);
  return Object.assign(seenFromEarth(t.earth, t.moon, unit(sun)), { at, theta: mod360(at - sun) });
}
/** a widget node as clean markup, for the rule-91 measure */
function clean(n) {
  if (n.nodeType === 3) return n.data.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  if (gone(n) || n.attrs.d === '') return '';
  if (n.attrs.fill === 'transparent' || n.tagName === 'defs' || n.tagName === 'marker') return '';
  const a = Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join(''), inner = (n._raw || '') + n.childNodes.map(clean).join('');
  return '<' + n.tagName + a + (inner || n.tagName === 'g' ? '>' + inner + '</' + n.tagName + '>' : '/>');
}
const fit = (host, where) => svgs(host).forEach((s, i) => H.checkRule91Svg(clean(s).replace(/<text\b[^>]*>\?<\/text>/, ''), where + ' picture ' + i));

test('explore: starts on day 3, controls present, pictures named; every day 0..29 agrees with the astronomy in both pictures', () => {
  const { host, done } = mount(), slider = byRole(host, 'day');
  assert.equal(slider.value, '3'); assert.equal(svgs(host).length, 2); assert.ok(!on(byRole(host, 'challenge-box'))); assert.ok(on(byRole(host, 'jump-group')));
  const keys = new Set();
  for (let d = 0; d <= 29; d++) {
    setSlider(host, d);
    assert.equal(byRole(host, 'day'), slider, 'the slider stays the same node while it is dragged');
    const geo = checkTop(host, 180, 'day ' + d), dec = decodeLit(skyLitD(host)), th = thetaOf(d), key = m.phaseName(d);
    close(turn(geo.theta, th), 0, 0.02); close(geo.fraction, litOf(th), 1e-3); close(dec.fraction, litOf(th), 0.006);
    if (litOf(th) > 0.01 && litOf(th) < 0.99) { assert.equal(dec.side, geo.side); assert.equal(dec.side, th < 180 ? 'right' : 'left'); }
    keys.add(key);
    const vi = text(host, 'readout', 'vi'), en = text(host, 'readout', 'en');
    const nameEn = { 'new': /New Moon/, 'waxing-crescent': /Waxing crescent/, 'first-half': /First quarter/, 'waxing-gibbous': /Waxing gibbous/, 'full': /Full Moon/, 'waning-gibbous': /Waning gibbous/, 'last-half': /Last quarter/, 'waning-crescent': /Waning crescent/ }[key];
    assert.match(en, nameEn, 'day ' + d); assert.ok(vi.includes(m.NAMES[key].vi));
    if (d < 29) { assert.match(vi, new RegExp('Ngày ' + d + '\\b')); assert.match(en, new RegExp('Day ' + d + '\\b')); }
    assert.ok(vi.includes('Phần sáng con thấy: ' + Math.round(litOf(th) * 100) + '%'));
    assert.match(en, m.waxing(d) ? /growing/ : m.waning(d) ? /shrinking/ : /about to grow/);
    const mv = text(host, 'msg', 'vi'), me = text(host, 'msg', 'en');
    if (key === 'new') { assert.match(mv, /không thấy Trăng/); assert.match(me, /cannot see it/); }
    if (key === 'full') assert.match(mv, /Trái Đất ở giữa Mặt Trời và Mặt Trăng/);
    if (key === 'waxing-crescent' || key === 'first-half') assert.match(me, /on the right/);
    if (key.startsWith('waning') || key === 'last-half') assert.match(me, /on the left|from the right|starts on the right/, key);
    svgs(host).forEach((s) => assert.ok(s.attrs['aria-label'].length > 20));
    assert.ok(skySvg(host).attrs['aria-label'].includes(m.NAMES[key].vi), 'the picture name says the phase');
    assert.ok(slider.attrs['aria-valuetext'].length > 3);
  }
  assert.equal(keys.size, 8); assert.deepEqual(done, []);
});

test('explore: eight dots, jump buttons, one day back and forth, a whole lap by Play; nothing is ticked', () => {
  const { host, done, pump, handle } = mount();
  same(spots(host).map((s) => s.attrs['data-day']), ['0', '4', '7', '11', '15', '18', '22', '26']);
  spots(host).forEach((s, k) => {
    s.click(); const geo = checkTop(host, 180, 'dot ' + k); assert.ok(turn(geo.at, 180 + 45 * k) <= 6.2);
    const c = find(s, (x) => x.tagName === 'circle')[0]; close(turn(Math.atan2(168 - +c.attrs.cy, +c.attrs.cx - 200) / DEG, 180 + 45 * k), 0, 0.05);
    assert.equal(byRole(host, 'day').value, s.attrs['data-day']); assert.equal(m.spotOf(+s.attrs['data-day']), k);
  });
  [['0', 'New Moon'], ['7', 'First quarter'], ['14', 'Full Moon'], ['22', 'Last quarter']].forEach(([d, name]) => {
    press(host, 'jump', d); assert.equal(byRole(host, 'day').value, d); assert.ok(text(host, 'readout', 'en').includes(name));
    same(find(byRole(host, 'jump'), (x) => x.attrs['aria-pressed'] === 'true').map((x) => x.attrs['data-value']), [d]);
  });
  setSlider(host, 0); byRole(host, 'minus').click(); assert.equal(byRole(host, 'day').value, '29'); byRole(host, 'plus').click(); assert.equal(byRole(host, 'day').value, '0');
  byRole(host, 'reset').click(); assert.equal(byRole(host, 'day').value, '3');
  const play = byRole(host, 'play'); play.click(); assert.equal(play.attrs['aria-pressed'], 'true'); assert.match(play.textContent, /Dừng/);
  let last = checkTop(host, 180, 'run').at, total = 0;
  for (let k = 0; k < 400 && total < 365; k++) { pump(1); const a = checkTop(host, 180, 'run').at, step = mod360(a - last + 180) - 180; assert.ok(step > -1e-6, 'never clockwise'); total += step; last = a; close(decodeLit(skyLitD(host)).fraction, litOf(mod360(a - 180)), 0.012); }
  assert.ok(total >= 360, 'a whole lap: ' + total);
  play.click(); assert.equal(play.attrs['aria-pressed'], 'false'); const x = topState(host).moon.cx; pump(5); assert.equal(topState(host).moon.cx, x);
  assert.ok(Number.isInteger(+byRole(host, 'day').value));
  play.click(); pump(3); const y = topState(host).moon.cx; handle.destroy(); pump(10); assert.equal(topState(host).moon.cx, y, 'destroy stops the run');
  assert.deepEqual(done, []);
});

/* ---------- the challenge ---------- */
const DOT = { full: 4, 'new': 0, 'first-half': 2, 'last-half': 6 }, SHAPE = { full: 'all', 'new': 'none', 'first-half': 'right', 'last-half': 'left' };   // by hand from the astronomy
const IDS = ['full', 'new', 'first-half', 'last-half', 'cycle'];
const enter = () => { const w = mount(); press(w.host, 'mode', 'challenge'); return w; };
const pick = (w, id) => press(w.host, 'targets', id);
const check = (w) => byRole(w.host, 'check').click();
const fbOf = (w, l) => text(w.host, 'challenge-fb', l);
const place = (w, id, dot, shape) => { pick(w, id); if (dot !== null) spots(w.host)[dot].click(); press(w.host, 'pred-sky', shape); check(w); };
const lapAll = (w) => spots(w.host).forEach((s) => s.click());
const lap = (w, answer) => { pick(w, 'cycle'); lapAll(w); press(w.host, 'pred-cycle', answer); check(w); };
const good = (w, id) => (id === 'cycle' ? lap(w, 'varies') : place(w, id, DOT[id], SHAPE[id]));
const bad = (w, id) => (id === 'cycle' ? lap(w, 'lit') : place(w, id, (DOT[id] + 2) % 8, SHAPE[id]));
const all4 = ['cycle', 'full', 'halves', 'new'];
const sorted = (a) => a.slice().sort();

test('challenge: sunlight from the right, phases still come out right at all 30 places; sky, number and phase name stay hidden until Check', () => {
  const w = enter(), { host } = w;
  for (let v = 0; v <= 29; v++) {
    pick(w, 'full'); setSlider(host, v);
    let geo = checkTop(host, 0, 'place ' + v);
    assert.ok(covered(host)); assert.equal(skyLitD(host), ''); assert.equal(text(host, 'readout'), ''); assert.equal(text(host, 'msg'), '');
    const names = topSvg(host).attrs['aria-label'] + skySvg(host).attrs['aria-label'] + byRole(host, 'day').attrs['aria-valuetext'];
    assert.doesNotMatch(names, /Trăng tròn|Không Trăng|bán nguyệt|Trăng khuyết|\d/i, 'names for listeners give no phase, no number');
    const w2 = enter(); pick(w2, 'full'); setSlider(w2.host, v); press(w2.host, 'pred-sky', 'left'); check(w2);
    assert.ok(!covered(w2.host)); geo = checkTop(w2.host, 0, 'open ' + v);
    const dec = decodeLit(skyLitD(w2.host)); close(dec.fraction, geo.fraction, 0.012);
    if (geo.fraction > 0.01 && geo.fraction < 0.99) { assert.equal(dec.side, geo.side); assert.equal(dec.side, geo.theta < 180 ? 'right' : 'left'); }
  }
  assert.ok(!on(byRole(host, 'play')) && !on(byRole(host, 'jump-group')), 'no Play and no jump buttons in the challenge');
});

test('challenge: no case opens on its own answer, on a dot or where the last try stood; the slider place cannot be copied from Explore', () => {
  const w = mount(), exploreAt = {};
  spots(w.host).forEach((s, k) => { s.click(); exploreAt[k] = byRole(w.host, 'day').value; });
  press(w.host, 'mode', 'challenge');
  m.CASES.forEach((c) => {
    c.starts.forEach((d, i) => { assert.equal(m.spotOf(d), -1, c.id + ' start ' + d); if (c.phase) assert.notEqual(m.phaseName(d), c.phase); assert.notEqual(d, c.starts[(i + 1) % c.starts.length]); });
    pick(w, c.id); assert.equal(byRole(w.host, 'day').value, '15');
    if (c.kind === 'place') { spots(w.host)[DOT[c.id]].click(); assert.notEqual(byRole(w.host, 'day').value, exploreAt[DOT[c.id]], c.id); }
  });
});

test('challenge: each task played by its own text; the message of a right guess; reset, mode change and re-choosing keep the marks', () => {
  const w = enter();
  good(w, 'full'); assert.deepEqual(w.done, ['full']); assert.match(fbOf(w), /^Dự đoán của con đúng\./); assert.match(fbOf(w, 'en'), /^Your prediction is right\./);
  good(w, 'new'); assert.deepEqual(w.done, ['full', 'new']);
  good(w, 'first-half'); assert.deepEqual(w.done, ['full', 'new'], 'one half Moon is not both');
  good(w, 'last-half'); assert.deepEqual(w.done, ['full', 'new', 'halves']);
  pick(w, 'cycle'); assert.ok(!on(byRole(w.host, 'cycle-choice-wrap')), 'the question waits for eight places');
  spots(w.host).slice(0, 7).forEach((s) => s.click()); assert.ok(!on(byRole(w.host, 'cycle-choice-wrap'))); assert.match(text(w.host, 'visited'), /7 trong tám/);
  check(w); assert.equal(w.done.length, 3); assert.match(fbOf(w), /đủ tám chấm/);
  spots(w.host)[7].click(); assert.ok(on(byRole(w.host, 'cycle-choice-wrap'))); assert.match(text(w.host, 'visited'), /8 trong tám/);
  press(w.host, 'pred-cycle', 'varies'); check(w); assert.deepEqual(sorted(w.done), all4);
  const v = enter(); pick(v, 'cycle'); for (let k = 0; k < 30; k++) byRole(v.host, 'plus').click(); assert.ok(on(byRole(v.host, 'cycle-choice-wrap')), 'one day at a time also passes every dot');
});

test('challenge negatives: half-right answers, no prediction, locked case, reset and mode change do not tick anything', () => {
  [['full', 4, 'left'], ['full', 3, 'all'], ['full', 0, 'all'], ['new', 4, 'none'], ['first-half', 6, 'right'], ['first-half', 2, 'left'], ['last-half', 2, 'left']].forEach(([id, dot, shape]) => {
    const w = enter(); place(w, id, dot, shape); assert.deepEqual(w.done, [], id); assert.match(fbOf(w), /^Con đoán.*Con làm đúng một ca mới rồi hãy quay lại\.$/); assert.match(fbOf(w, 'en'), /^You predicted.*Get a new case right, then come back\.$/);
    ['reset', 'mode', 'pick'].forEach((how) => {
      if (how === 'reset') byRole(w.host, 'reset').click(); if (how === 'mode') { press(w.host, 'mode', 'explore'); press(w.host, 'mode', 'challenge'); }
      good(w, id); assert.deepEqual(w.done, [], id + ' stays locked after ' + how);
      assert.ok(covered(w.host), 'a locked case shows no result');
    });
    const other = id === 'new' ? 'full' : 'new'; good(w, other); assert.match(fbOf(w), /đã mở lại/); good(w, id);
    if (id === 'full' || id === 'new') assert.ok(w.done.includes(id), 'open again after another case');
  });
  const w = enter(); pick(w, 'full'); spots(w.host)[4].click(); check(w); assert.match(fbOf(w), /chọn dự đoán trước/); assert.ok(covered(w.host));
  press(w.host, 'pred-sky', 'all'); check(w); assert.deepEqual(w.done, ['full'], 'the empty Check used up nothing');
  good(w, 'full'); assert.ok(covered(w.host), 'a solved case is no peep-hole for the others');
  const s = enter(); bad(s, 'full'); good(s, 'new'); bad(s, 'first-half'); good(s, 'new'); good(s, 'first-half'); assert.ok(!s.done.includes('halves')); assert.deepEqual(s.done, ['new'], 'solving the same case again frees nothing');
});

test('challenge: the wrong message does not say where the right place is', () => {
  IDS.slice(0, 4).forEach((id) => { const w = enter(); bad(w, id); const t = fbOf(w) + fbOf(w, 'en'); assert.doesNotMatch(t, /đối diện|giữa Trái Đất|bên phải Trái Đất|opposite|between/); });
});

test('challenge: never stuck; all wrong opens everything again', () => {
  const orders = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => orders(a.slice(0, i).concat(a.slice(i + 1))).map((r) => [x].concat(r))));
  orders(IDS).filter((_, i) => i % 7 === 0).forEach((o) => {
    const w = enter(); o.forEach((id) => bad(w, id));
    assert.match(fbOf(w), /thử lại tất cả các ca/); assert.match(fbOf(w, 'en'), /try every unfinished case again/); assert.deepEqual(w.done, []);
    o.forEach((id) => good(w, id)); assert.deepEqual(sorted(w.done), all4, o.join());
  });
  // the last case left, wrong as often as you like, can still be solved
  const w = enter(); IDS.slice(0, 4).forEach((id) => good(w, id)); for (let k = 0; k < 4; k++) bad(w, 'cycle'); good(w, 'cycle'); assert.deepEqual(sorted(w.done), all4);
  // the rules alone: every pattern of right and wrong over ten turns leaves an open case until all are solved
  for (let mask = 0; mask < 1024; mask++) {
    const g = m.newGame(); for (let k = 0; k < 10; k++) { const open = IDS.filter((id) => g.status[id] === 'open'); if (!open.length) { assert.ok(IDS.every((id) => g.status[id] === 'solved')); break; } g.guess(open[k % open.length], !!(mask >> k & 1)); }
  }
});

test('challenge simulations: one fixed dot and one fixed button, whatever the order, never finish the four tasks', () => {
  const shapes = ['none', 'right', 'all', 'left'], answers = ['lit', 'dark', 'varies'];
  [IDS, IDS.slice().reverse(), ['cycle', 'full', 'last-half', 'new', 'first-half']].forEach((order) => {
    [null, 0, 1, 2, 3, 4, 5, 6, 7].forEach((dot) => shapes.forEach((shape, b) => {
      const w = enter();
      for (let r = 0; r < 4; r++) order.forEach((id) => (id === 'cycle' ? lap(w, answers[Math.min(b, 2)]) : place(w, id, dot, shape)));
      assert.ok(w.done.length < 4 && !w.done.includes('halves'), 'dot ' + dot + ' shape ' + shape + ' -> ' + w.done);
    }));
  });
});

test('widget pictures fit in every state (rule 91), with a broken label caught', () => {
  const w = mount();
  for (let d = 0; d <= 29; d++) { setSlider(w.host, d); fit(w.host, 'explore ' + d); }
  press(w.host, 'mode', 'challenge');
  for (let d = 0; d <= 29; d++) { setSlider(w.host, d); fit(w.host, 'challenge ' + d); }
  good(w, 'full'); fit(w.host, 'open');
  assert.throws(() => H.checkRule91Svg(clean(topSvg(w.host)).replace(/x="52"/g, 'x="36"'), 'neg'), /drawn circle/);
  assert.throws(() => H.checkRule91Svg(clean(topSvg(w.host)).replace(/y="30"/g, 'y="16"'), 'neg'), /vertical overflow/);
  const all = w.host.innerHTML;
  ['Hình không đúng tỉ lệ', 'Not to scale', 'Nhìn từ trên cao xuống', 'Seen from high above', 'Con ở Việt Nam, quay mặt về hướng nam', 'You are in Viet Nam, facing south', 'Ánh nắng', 'Sunlight'].forEach((s) => assert.ok(all.includes(s), s));
});

test('pressed buttons are readable: dark text on the pale background of this widget (contrast at least 4.5)', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  const rule = src.match(/\.mo-wrap \.mo-seg button\[aria-pressed="true"\]\{background:(#[0-9a-f]{6});color:(#[0-9a-f]{6})/); assert.ok(rule);
  const lum = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  assert.ok(ratio(rule[1], rule[2]) >= 4.5); assert.ok(ratio('#dbeafe', '#ffffff') < 4.5, 'white text there would fail');
  const { host } = mount(), pressed = find(byRole(host, 'mode'), (x) => x.attrs['aria-pressed'] === 'true')[0];
  assert.ok(/mo-seg/.test(pressed.parentNode.className) && /wk-seg/.test(pressed.parentNode.className)); let up = pressed; while (up && up.className !== 'mo-wrap') up = up.parentNode; assert.ok(up, 'the rule reaches the button');
});

/* ================= 7. what a pupil has read before each question ================= */
function widgetStates() {
  const out = [], snap = (w) => out.push({ vi: say(w.host, 'vi') + ' ' + svgs(w.host).map((s) => s.attrs['aria-label']).join(' ') + ' ' + byRole(w.host, 'day').attrs['aria-valuetext'], en: say(w.host, 'en') });
  const w = mount(); for (let d = 0; d <= 29; d++) { setSlider(w.host, d); snap(w); }
  press(w.host, 'mode', 'challenge'); snap(w);
  IDS.forEach((id) => { const a = enter(); good(a, id); snap(a); const b = enter(); bad(b, id); snap(b); pick(b, id); snap(b); });
  const z = enter(); IDS.forEach((id) => bad(z, id)); snap(z);
  return out;
}
test('nothing read earlier gives a question away', () => {
  H.checkSeenBefore(H.plainLesson(lesson), widgetStates(), 'p-where', null,
    /p-where: option copied|a-dawn-crescent: option copied from p-sort/);   // all three options there are plain names of shapes / parts of the month used all through the lesson
});
test('29, 30 and 29.5 appear nowhere before p-cycle: hook, widget states, chain, callouts, pictures, terms, earlier questions', () => {
  const RE = /(?<![\d.,])(?:29|30)(?:[.,]5)?(?![\d%]|[.,]\d)/;
  ['vi', 'en'].forEach((l) => {
    const list = H.scenes(H.plainLesson(lesson), widgetStates(), l), at = list.findIndex((s) => s.name === 'p-cycle'); assert.ok(at > 40);
    list.slice(0, at).forEach((s) => assert.doesNotMatch(s.text, RE, l + ' ' + s.name));
    assert.doesNotMatch(qOf('p-cycle').prompt[l], RE); assert.match(list[at].text, RE, 'negative: the pattern does see the explanation');
    assert.doesNotMatch(JSON.stringify(lesson.terms), RE);
  });
  assert.ok(!/>30|30 ngày|30 days/.test(JSON.stringify(qOf('p6-mn-whatif-slow-orbit').figure)), 'the 60-day line does not print 30');
});
test('the photo names say what the photos show', () => {
  assert.match(qOf('a-mid-autumn').figure.alt.vi, /gia đình.*đèn lồng/); assert.doesNotMatch(qOf('a-mid-autumn').figure.alt.vi + qOf('a-mid-autumn').figure.alt.en, /đèn ông sao|star lantern|Trăng|Moon/i);
});

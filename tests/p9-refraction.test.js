/* p9-refraction: pure model (Snell's law n1 sin i = n2 sin r), rays drawn in the figures (angles read back from the SVG strings),
 * answers, wording rules, and the ray-table widget run in a tiny fake DOM. Expected values are worked out here from the physics. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { load, ROOT } = require('./helpers');

const ID = 'p9-refraction', WIDGET = ID + '/ray-table';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const questions = [].concat(steps.practice.questions, steps.apply.questions, checks);
const qOf = (id) => questions.find((q) => q.id === id);
const DEG = Math.PI / 180, sin = (d) => Math.sin(d * DEG), asinDeg = (x) => Math.asin(x) / DEG;
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' != ' + b + ' (+-' + eps + ')');
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const N_WATER = 1.33, N_GLASS = 1.5;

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
const hasClass = (x, c) => x.className.split(/\s+/).includes(c);
const byRole = (root, role) => find(root, (x) => x.attrs['data-role'] === role)[0];
const press = (root, role, value) => { const b = find(byRole(root, role), (x) => x.tagName === 'button' && x.attrs['data-value'] === String(value))[0]; assert.ok(b, role + ' button ' + value); b.click(); };

/* a widget mounted in its own vm context that has the fake document */
function mount(lessonId, widgetName) {
  const doc = makeDocument();
  const ctx = { console: { log() {}, warn() {}, error() {} }, Math, JSON, Date, Object, Array, String, Number, Promise, setTimeout, clearTimeout, document: doc };
  ctx.globalThis = ctx; ctx.self = ctx;
  vm.createContext(ctx);
  ['js/kl.js', 'js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + lessonId + '/widgets.js'].forEach((rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel }));
  const done = [];
  const host = doc.createElement('div'); doc.body.appendChild(host);
  const handle = ctx.KL.widgets[widgetName](host, { done: (id) => { if (!done.includes(id)) done.push(id); }, lang: () => 'vi' });
  return { host, done, handle, doc, KL: ctx.KL };
}

/* ---------- reading the figures ---------- */
const figures = [];
(function collect(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, svg: o.svg });
  Object.keys(o).forEach((k) => collect(o[k], where + '.' + k));
})(steps, 'steps');
const attr = (tag, k) => { const r = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return r ? r[1] : null; };
const rays = (svg) => (svg.match(/<line\b[^>]*>/g) || []).filter((t) => /\sclass="ray"/.test(t)).map((t) => ({
  kind: attr(t, 'data-kind'), deg: +attr(t, 'data-deg'), n1: +attr(t, 'data-n1'), n2: +attr(t, 'data-n2'),
  x1: +attr(t, 'x1'), y1: +attr(t, 'y1'), x2: +attr(t, 'x2'), y2: +attr(t, 'y2')
}));
const fromVertical = (r) => Math.atan2(Math.abs(r.x2 - r.x1), Math.abs(r.y2 - r.y1)) / DEG;   // angle from the normal (vertical)
const pairsOf = (svg) => { const rs = rays(svg), out = []; for (let k = 0; k + 1 < rs.length; k += 2) out.push([rs[k], rs[k + 1]]); return out; };
const figAt = (where) => figures.find((f) => f.where === where).svg;
const svgLabels = (svg, cls) => (svg.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || []).filter((t) => (attr(t.match(/^<text\b[^>]*>/)[0], 'class') || '') === cls).map((t) => t.replace(/<[^>]+>/g, ''));
const bis = [];
(function collect(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.vi === 'string' && typeof o.en === 'string') { bis.push({ where, vi: o.vi, en: o.en }); return; }
  Object.keys(o).forEach((k) => { if (k !== 'svg') collect(o[k], where + '.' + k); });
})(lesson, ID);

/* ================= 1. the pure model ================= */
test('refract: Snell\'s law n1 sin i = n2 sin r, with the lesson\'s values', () => {
  close(m.refract(45, 1, N_WATER), 32.118, 0.001);       // asin(0,7071 / 1,33)
  close(m.refract(40, 1, N_WATER), 28.901, 0.001);       // asin(0,6428 / 1,33)
  close(m.refract(30, 1, N_GLASS), 19.4712, 0.0001);     // asin(1/3)
  close(m.refract(45, 1, N_GLASS), 28.126, 0.001);
  close(m.refract(60, 1, N_GLASS), 35.264, 0.001);
  close(m.refract(20, 1, N_WATER), 14.901, 0.001);
  close(m.refract(70, 1, N_WATER), 44.954, 0.001);
  close(m.refract(30, N_WATER, 1), 41.68, 0.01);         // out of water: asin(1,33 / 2)
  close(m.refract(20, N_GLASS, 1), 30.866, 0.001);         // out of glass: asin(1,5 sin 20)
  close(m.refract(40, N_WATER, N_GLASS), 34.74, 0.01);   // water into glass
  [[10, 1, 1.33], [33, 1, 1.5], [25, 1.5, 1.33], [60, 1.33, 1.5], [5, 1.33, 1]].forEach(([i, n1, n2]) => {
    const r = m.refract(i, n1, n2);
    close(n1 * sin(i), n2 * sin(r), 1e-12, 'n1 sin i = n2 sin r for ' + i + ', ' + n1 + ' -> ' + n2);
  });
});

test('refract: straight in goes straight on; the same material does not bend', () => {
  [[1, 1.33], [1, 1.5], [1.33, 1], [1.5, 1.33]].forEach(([n1, n2]) => assert.equal(m.refract(0, n1, n2), 0));
  [0, 10, 45, 80].forEach((i) => close(m.refract(i, 1.33, 1.33), i, 1e-9));
});

test('refract: air into a denser material gives r < i, out of it r > i', () => {
  for (let i = 5; i <= 85; i += 5) {
    assert.ok(m.refract(i, 1, N_WATER) < i, 'air -> water at ' + i);
    assert.ok(m.refract(i, 1, N_GLASS) < m.refract(i, 1, N_WATER), 'glass bends more than water at ' + i);
    const out = m.refract(i, N_WATER, 1);
    if (out !== null) assert.ok(out > i, 'water -> air at ' + i);
  }
});

test('refract: from air the angle never exceeds asin(1/n) (about 48,75 deg in water, 41,81 deg in glass)', () => {
  close(m.refract(89.999, 1, N_WATER), 48.7535, 0.01);
  close(m.refract(89.999, 1, N_GLASS), 41.8103, 0.01);
  assert.ok(Number.isNaN(m.refract(90, 1, N_WATER)));
});

test('refract: null beyond the critical angle (total internal reflection), a value just below it', () => {
  assert.equal(m.refract(48.8, N_WATER, 1), null);       // 1,33 sin 48,8 = 1,0012 > 1
  assert.equal(m.refract(49, N_WATER, 1), null);
  assert.equal(m.refract(85, N_WATER, 1), null);
  assert.ok(m.refract(48.7, N_WATER, 1) > 87, '1,33 sin 48,7 = 0,999: r is nearly 90');
  assert.equal(m.refract(41.9, N_GLASS, 1), null);
  assert.equal(m.refract(45, N_GLASS, 1), null);
  assert.ok(m.refract(41.7, N_GLASS, 1) > 86);
  assert.equal(m.refract(30, N_WATER, 1) === null, false);
  /* from the thinner material there is always a refracted ray */
  [1, 45, 89].forEach((i) => assert.notEqual(m.refract(i, 1, N_WATER), null));
  /* exactly at the critical angle the ray skims the surface: r = 90 */
  close(m.refract(asinDeg(1 / N_WATER), N_WATER, 1), 90, 1e-6);
});

test('refract: invalid angles or indices give NaN', () => {
  [-1, 90, 120, NaN, undefined, 'x'].forEach((i) => assert.ok(Number.isNaN(m.refract(i, 1, 1.33)), String(i)));
  [[0, 1], [1, 0], [-1, 1], [NaN, 1], [1, undefined]].forEach(([n1, n2]) => assert.ok(Number.isNaN(m.refract(30, n1, n2)), n1 + ' ' + n2));
});

test('criticalAngle: water to air about 48,75 deg, glass to air about 41,81 deg, none when n1 <= n2', () => {
  close(m.criticalAngle(N_WATER, 1), 48.7535, 0.001);    // asin(1 / 1,33)
  close(m.criticalAngle(N_GLASS, 1), 41.8103, 0.001);    // asin(1 / 1,5)
  close(m.criticalAngle(N_GLASS, N_WATER), 62.46, 0.01); // asin(1,33 / 1,5)
  close(m.criticalAngle(2, 1), 30, 1e-9);
  assert.equal(m.criticalAngle(1, N_WATER), null);
  assert.equal(m.criticalAngle(1, N_GLASS), null);
  assert.equal(m.criticalAngle(1.33, 1.33), null);
  assert.equal(m.criticalAngle(N_WATER, N_GLASS), null);
  assert.equal(m.criticalAngle(1.5, 0), null);
  /* the critical angle is where refract() stops giving a ray */
  const c = m.criticalAngle(N_WATER, 1);
  assert.notEqual(m.refract(c - 0.01, N_WATER, 1), null); assert.equal(m.refract(c + 0.01, N_WATER, 1), null);
});

test('bends: toward the normal into a slower material, away from it into a faster one, none at i = 0 or equal indices', () => {
  assert.equal(m.bends(45, 1, N_WATER), 'toward');
  assert.equal(m.bends(45, 1, N_GLASS), 'toward');
  assert.equal(m.bends(40, N_WATER, N_GLASS), 'toward');
  assert.equal(m.bends(30, N_WATER, 1), 'away');
  assert.equal(m.bends(20, N_GLASS, 1), 'away');
  assert.equal(m.bends(60, N_GLASS, N_WATER), 'away');
  assert.equal(m.bends(50, N_WATER, 1), 'away', 'also beyond the critical angle');
  assert.equal(m.bends(0, 1, N_WATER), 'none');
  assert.equal(m.bends(0, N_GLASS, 1), 'none');
  assert.equal(m.bends(30, 1.33, 1.33), 'none');
  /* agrees with the physics: r < i toward, r > i away */
  [[30, 1, 1.5], [30, 1.5, 1], [60, 1, 1.33], [20, 1.33, 1.5]].forEach(([i, n1, n2]) => {
    const r = m.refract(i, n1, n2), b = m.bends(i, n1, n2);
    assert.equal(b, r < i ? 'toward' : 'away', i + ' ' + n1 + ' ' + n2);
  });
});

test('reversibility: refract(refract(i, n1, n2), n2, n1) = i', () => {
  [[45, 1, 1.33], [40, 1, 1.33], [30, 1, 1.5], [10, 1.33, 1.5], [60, 1, 1.5], [75, 1, 1.33], [5, 1.5, 1.33], [0, 1, 1.5]].forEach(([i, n1, n2]) => {
    const r = m.refract(i, n1, n2);
    close(m.refract(r, n2, n1), i, 1e-9, i + ' deg ' + n1 + ' -> ' + n2);
  });
  /* the lesson's example: 45 deg in, 32 deg out, and coming back from 32,1 deg in the water leaves at 45 deg */
  close(m.refract(m.refract(45, 1, N_WATER), N_WATER, 1), 45, 1e-9);
});

test('apparentDepth(d, n) = d / n; index(c, v) = c / v; speed(n) = c / n', () => {
  close(m.apparentDepth(2, 1.33), 1.5038, 0.0001);
  assert.equal(m.apparentDepth(3, 1), 3);
  assert.equal(m.apparentDepth(3, 1.5), 2);
  assert.ok(m.apparentDepth(2, 1.33) < 2, 'looks shallower');
  assert.equal(m.C_KMS, 300000);
  assert.equal(m.index(300000, 200000), 1.5);
  close(m.index(300000, 225000), 1.3333, 0.0001);
  assert.equal(m.speed(1.5), 200000);
  close(m.speed(1.33), 225563.9, 0.1);
  assert.equal(m.speed(1), 300000);
  /* a bigger index means slower light */
  assert.ok(m.speed(1.5) < m.speed(1.33));
});

test('ratio(i, r) = sin i / sin r: about 1,33 for water at every angle, 1,5 for glass', () => {
  [10, 20, 45, 70, 85].forEach((i) => {
    close(m.ratio(i, m.refract(i, 1, N_WATER)), 1.33, 1e-9, 'water ' + i);
    close(m.ratio(i, m.refract(i, 1, N_GLASS)), 1.5, 1e-9, 'glass ' + i);
  });
  assert.ok(Number.isNaN(m.ratio(0, 0)));
  close(m.ratio(30, 19.4712), 1.5, 1e-4);
});

test('geometry helpers: rayPoint and angleFromVertical', () => {
  const p = m.rayPoint(200, 125, 100, 30, 'down', 'right');       // 100 along a ray 30 deg from the vertical, going down and right
  close(p.x, 250, 0.001); close(p.y, 125 + 86.603, 0.001);
  const q = m.rayPoint(200, 125, 100, 30, 'up', 'left');
  close(q.x, 150, 0.001); close(q.y, 125 - 86.603, 0.001);
  same(m.rayPoint(10, 10, 50, 0, 'down', 'left'), { x: 10, y: 60 });
  close(m.angleFromVertical({ x: 0, y: 0 }, { x: 1, y: 1 }), 45, 1e-9);
  close(m.angleFromVertical({ x: 0, y: 0 }, { x: 0, y: 5 }), 0, 1e-9);
  close(m.angleFromVertical({ x: 3, y: 3 }, { x: 0, y: 0 }), 45, 1e-9);
  [0, 17, 45, 80].forEach((d) => ['up', 'down'].forEach((side) => ['left', 'right'].forEach((h) => {
    const a = { x: 100, y: 100 }, b = m.rayPoint(100, 100, 80, d, side, h);
    close(m.angleFromVertical(a, b), d, 0.001, d + ' ' + side + ' ' + h);
  })));
});

test('surfacePoint and apparentPoint: the ray from an object under water into an eye obeys Snell and the image is higher', () => {
  const o = { x: 0, y: 200 }, e = { x: 150, y: 20 }, ys = 100;
  const P = m.surfacePoint(o, e, ys, N_WATER);
  assert.equal(P.y, ys);
  const sw = (P.x - o.x) / Math.hypot(P.x - o.x, o.y - ys), sa = (e.x - P.x) / Math.hypot(e.x - P.x, ys - e.y);
  close(N_WATER * sw, sa, 1e-9, 'n sin r(water) = sin i(air)');
  const A = m.apparentPoint(o, e, ys, N_WATER);
  assert.equal(A.x, o.x, 'the image is on the vertical through the object');
  const d = o.y - ys, rW = asinDeg(sw), iA = asinDeg(sa);
  close(A.y - ys, d * Math.tan(rW * DEG) / Math.tan(iA * DEG), 1e-6, 'depth of the image = d tan r / tan i');
  assert.ok(A.y < o.y && A.y > ys, 'higher than the object but still under water');
  /* looking straight down: depth d / n */
  const down = m.apparentPoint(o, { x: 0, y: 0 }, ys, N_WATER);
  close(down.y - ys, 100 / N_WATER, 1e-9);
  /* n = 1 (no water): nothing changes */
  close(m.apparentPoint(o, e, ys, 1).y, o.y, 1e-6);
});

test('state: everything the table shows for one setting', () => {
  const a = m.state(45, 'water', 'in');
  assert.equal(a.n1, 1); assert.equal(a.n2, 1.33); assert.equal(a.bends, 'toward'); assert.equal(a.critical, null); assert.equal(a.tir, false); assert.equal(a.dir, 'in');
  close(a.r, 32.118, 0.001);
  const g = m.state(30, 'glass', 'in');
  close(g.r, 19.4712, 0.0001); assert.equal(g.n2, 1.5);
  const o = m.state(30, 'water', 'out');
  assert.equal(o.n1, 1.33); assert.equal(o.n2, 1); assert.equal(o.bends, 'away'); close(o.critical, 48.7535, 0.001); close(o.r, 41.68, 0.01);
  const t = m.state(50, 'water', 'out');
  assert.equal(t.r, null); assert.equal(t.tir, true);
  assert.equal(m.state(42, 'glass', 'out').tir, true); assert.equal(m.state(41, 'glass', 'out').tir, false);
  assert.equal(m.state(0, 'glass', 'in').bends, 'none');
  assert.equal(m.state(10, 'nonsense', 'in').medium, 'water', 'unknown medium falls back to water');
  assert.equal(m.state(10, 'water', 'sideways').dir, 'in');
  assert.equal(m.MEDIA.air.n, 1); assert.equal(m.MEDIA.water.n, 1.33); assert.equal(m.MEDIA.glass.n, 1.5);
});

test('fmt / num: decimal comma in Vietnamese, point in English, space as thousands separator', () => {
  assert.equal(m.fmt(32.118, 'vi', 1), '32,1'); assert.equal(m.fmt(32.118, 'en', 1), '32.1');
  assert.equal(m.fmt(1.33, 'vi'), '1,33'); assert.equal(m.fmt(1.5, 'en'), '1.5');
  assert.equal(m.fmt(1.5, 'vi', 2, true), '1,50'); assert.equal(m.fmt(1.5, 'en', 2, true), '1.50');
  assert.equal(m.fmt(300000, 'vi'), '300 000'); assert.equal(m.fmt(225564, 'en'), '225 564');
  assert.equal(m.fmt(45, 'vi', 1), '45'); assert.equal(m.fmt(44.954, 'vi', 1), '45');
  same(m.num(32.118, 1), { vi: '32,1', en: '32.1' });
  same(m.num(14.901, 1), { vi: '14,9', en: '14.9' });
  same(m.num(1.33, 2, true), { vi: '1,33', en: '1.33' });
});

/* ================= 2. lesson content ================= */
test('the lesson validates and has the expected shape', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, ID);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(steps.explore.widget, WIDGET);
  assert.equal(typeof KL.widgets[WIDGET], 'function');
  same(steps.explore.tasks.map((t) => t.id), ['less', 'zero', 'glass', 'reverse', 'tir']);
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true, t.id));
  same(checks.map((q) => q.id), ['c-surface', 'c-glass']);
  assert.equal(steps.practice.questions.length, 8);
  assert.equal(steps.apply.questions.length, 3);
});

test('every drawn ray is at its stated angle from the vertical normal (within 0,5 deg)', () => {
  let n = 0;
  figures.forEach((f) => rays(f.svg).forEach((r) => {
    n++;
    assert.ok(['incident', 'refracted'].includes(r.kind), f.where + ' kind ' + r.kind);
    close(fromVertical(r), r.deg, 0.5, f.where + ' ' + r.kind + ' ray ' + r.deg + ' deg');
  }));
  assert.ok(n >= 40, 'rays checked: ' + n);
});

test('every incident / refracted pair in the figures satisfies Snell\'s law with its stated n', () => {
  let pairs = 0;
  figures.forEach((f) => {
    const rs = rays(f.svg);
    assert.equal(rs.length % 2, 0, f.where + ' rays come in pairs');
    pairsOf(f.svg).forEach(([inc, ref], k) => {
      pairs++;
      const tag = f.where + ' pair ' + k;
      assert.equal(inc.kind, 'incident', tag); assert.equal(ref.kind, 'refracted', tag);
      assert.ok(inc.n1 > 0 && inc.n2 > 0, tag);
      assert.equal(ref.n1, inc.n1, tag); assert.equal(ref.n2, inc.n2, tag);
      /* from the stated angles (rounded to 3 decimals in the file) */
      close(inc.n1 * sin(inc.deg), inc.n2 * sin(ref.deg), 1e-4, tag + ' n1 sin i = n2 sin r');
      close(ref.deg, m.refract(inc.deg, inc.n1, inc.n2), 0.001, tag + ' r from the model');
      /* and from the drawn lines themselves (coordinates rounded to 0,1) */
      close(inc.n1 * sin(fromVertical(inc)), inc.n2 * sin(fromVertical(ref)), 0.02, tag + ' Snell on the geometry');
      /* the bend goes the right way */
      if (inc.deg === 0) assert.equal(ref.deg, 0, tag + ' straight in'); else assert.equal(ref.deg < inc.deg, inc.n2 > inc.n1, tag + ' bend direction');
      /* the refracted ray starts at the point of incidence and carries on to the other side of the boundary and of the normal */
      close(ref.x1, inc.x2, 0.11, tag + ' x'); close(ref.y1, inc.y2, 0.11, tag + ' y');
      const down = inc.y2 > inc.y1;
      assert.equal(ref.y2 > ref.y1, down, tag + ' keeps its vertical direction');
      if (inc.deg > 0) assert.equal(Math.sign(ref.x2 - ref.x1), Math.sign(inc.x2 - inc.x1), tag + ' continues to the same side (left to right)');
    });
  });
  assert.ok(pairs >= 18, 'pairs checked: ' + pairs);
});

test('the figures show the lesson\'s three standard cases: 45 deg air -> water (32,1), 40 deg (28,9), and the reverse path', () => {
  const all = [].concat(...figures.map((f) => pairsOf(f.svg)));
  const has = (i, n1, n2, r) => all.some(([a, b]) => a.deg === i && a.n1 === n1 && a.n2 === n2 && Math.abs(b.deg - r) < 0.001);
  assert.ok(has(45, 1, 1.33, 32.118)); assert.ok(has(40, 1, 1.33, 28.901)); assert.ok(has(20, 1, 1.33, 14.901)); assert.ok(has(70, 1, 1.33, 44.954));
  assert.ok(has(0, 1, 1.33, 0));
  assert.ok(has(32.118, 1.33, 1, 45), 'the reverse of 45 deg: from the water at 32,118 deg the ray leaves at 45 deg');
  /* the reversed pair is the original pair swapped */
  const fwd = pairsOf(figAt('steps.why.blocks.3.items.0'))[0], back = pairsOf(figAt('steps.why.blocks.3.items.3'))[0];
  assert.equal(back[0].deg, fwd[1].deg); assert.equal(back[1].deg, fwd[0].deg);
  assert.equal(back[0].n1, fwd[0].n2); assert.equal(back[0].n2, fwd[0].n1);
});

test('figure of three angles: 20, 45 and 70 deg give 14,9, 32,1 and 45,0 deg, sin i / sin r = 1,33 every time', () => {
  const fig = figAt('steps.why.blocks.6.items.3') ? figAt('steps.why.blocks.6.items.3') : '';
  const table = (fig.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || []).map((t) => t.replace(/<[^>]+>/g, ''));
  [[20, '14,9', '14.9'], [45, '32,1', '32.1'], [70, '45,0', '45.0']].forEach(([i, vi, en]) => {
    const r = m.refract(i, 1, N_WATER);
    assert.equal(m.fmt(r, 'vi', 1, true), vi); assert.equal(m.fmt(r, 'en', 1, true), en);
    assert.ok(table.includes(vi + '°') && table.includes(en + '°'), 'table has ' + vi);
    close(m.ratio(i, +en), 1.33, 0.01, 'sin i / sin r at ' + i);
  });
  assert.ok(table.includes('1,33') && table.includes('1.33'));
  /* the three ray pairs of the other figure */
  const three = pairsOf(figAt('steps.why.blocks.3.items.2'));
  same(three.map(([a]) => a.deg), [20, 45, 70]);
  same(three.map(([, b]) => Math.round(b.deg)), [15, 32, 45]);
});

test('speed bars are drawn to scale: width = km/s x 0,0009, and the speeds are c / n', () => {
  const svg = figAt('steps.why.blocks.6.items.0');
  const bars = (svg.match(/<rect\b[^>]*>/g) || []).filter((t) => /class="speed-bar"/.test(t)).map((t) => ({ kms: +attr(t, 'data-kms'), w: +attr(t, 'width') }));
  same(bars.map((b) => b.kms), [300000, Math.round(300000 / 1.33), 300000 / 1.5]);
  bars.forEach((b) => close(b.w, b.kms * 0.0009, 0.5, b.kms + ' km/s'));
  close(bars[1].kms, m.speed(N_WATER), 1); close(bars[2].kms, m.speed(N_GLASS), 1e-9);
  assert.ok(bars[0].w > bars[1].w && bars[1].w > bars[2].w, 'faster = longer');
  /* the rounded speeds written in the lesson */
  assert.match(figures.find((f) => f.where === 'steps.why.blocks.6.items.0').svg, /225 000 km\/s/);
  assert.ok(Math.abs(m.speed(N_WATER) - 225000) < 1000);
  const card = steps.review.cards.find((c) => c.id === 'index').back;
  assert.match(card.en, /225,000 km\/s/); assert.match(card.vi, /225 000 km\/s/);
});

test('apparent depth figure: a 2 m pool seems 1,504 m deep, and the dashed line is drawn there', () => {
  [figAt('steps.why.blocks.9.items.3'), figAt('steps.apply.questions.0.figure')].forEach((svg) => {
    const t = svg.match(/<line\b[^>]*class="seen-bottom"[^>]*>/)[0];
    assert.equal(+attr(t, 'data-m'), 1.504); assert.equal(+attr(t, 'data-m'), Math.round(m.apparentDepth(2, N_WATER) * 1000) / 1000);
    const water = svg.match(/<rect\b[^>]*fill="#cfe8fc"[^>]*>/)[0];          // the pool: top y, height = 2 m
    const top = +attr(water, 'y'), perM = +attr(water, 'height') / 2;
    close(+attr(t, 'y1'), top + 1.504 * perM, 0.1, 'seen bottom y');
    assert.ok(+attr(t, 'y1') < top + 2 * perM, 'above the real bottom');
  });
});

/* ---------- answers ---------- */
test('every mcq has exactly one correct option (practice, apply, checks); the hook answer exists', () => {
  const mcqs = questions.filter((q) => q.type === 'mcq');
  assert.equal(mcqs.length, 10);
  mcqs.forEach((q) => assert.equal(q.options.filter((o) => o.correct).length, 1, q.id));
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 1, 'the coin comes into view when the bowl is filled');
});

test('numeric answers are right: p-index 1,5 and a-pool 1,5 m', () => {
  same(questions.filter((q) => q.type === 'numeric').map((q) => q.id), ['p-index', 'a-pool']);
  const idx = qOf('p-index');
  assert.equal(idx.answer, m.index(300000, 200000));
  assert.equal(idx.answer, 1.5);
  same(idx.commonErrors.map((e) => e.value), [0.67, 100000]);
  close(200000 / 300000, 0.67, 0.005); assert.equal(300000 - 200000, 100000);
  const pool = qOf('a-pool');
  assert.equal(pool.answer, Math.round(m.apparentDepth(2, N_WATER) * 10) / 10);    // 1,5038 rounded to 0,1 m
  close(m.apparentDepth(2, N_WATER), pool.answer, pool.tolerance, 'the exact value is accepted');
  assert.equal(pool.unit.en, 'm');
  same(pool.commonErrors.map((e) => e.value), [2.7, 2]);
  close(2 * N_WATER, 2.7, 0.05, 'multiplied instead of divided');
  [idx, pool].forEach((q) => {
    assert.ok(q.tolerance > 0, q.id);
    q.commonErrors.forEach((e) => assert.ok(Math.abs(e.value - q.answer) > q.tolerance, q.id + ' ' + e.value));
    assert.match(q.explain.en, /1\.5/); assert.match(q.explain.vi, /1,5/);
  });
  assert.match(idx.explain.en, /300,000 \/ 200,000 = 1\.5/);
  assert.match(pool.explain.en, /2 \/ 1\.33 ≈ 1\.5 m/); assert.match(pool.explain.vi, /2 : 1,33 ≈ 1,5 m|2 \/ 1,33 ≈ 1,5 m/);
});

test('mcq answers match the physics (angles measured from the normal)', () => {
  const right = (id) => qOf(id).options.find((o) => o.correct).text.en;
  /* p-measure: 58 deg from the surface = 32 deg from the normal, and that is what 45 deg gives in water */
  assert.equal(90 - 58, 32); assert.equal(Math.round(m.refract(45, 1, N_WATER)), 32);
  assert.match(right('p-measure'), /r = 90° − 58° = 32°/);
  /* c-surface: 50 deg with the surface = 40 deg from the normal; 29 is what 40 deg refracts to */
  assert.equal(right('c-surface'), 90 - 50 + '°');
  assert.ok(qOf('c-surface').options.some((o) => o.text.en === '≈ ' + Math.round(m.refract(40, 1, N_WATER)) + '°'));
  /* p-perp: straight in goes straight on */
  assert.equal(m.refract(0, 1, N_WATER), 0); assert.match(right('p-perp'), /Straight down/);
  /* p-glass: 28 deg in glass instead of 32 deg in water */
  assert.equal(Math.round(m.refract(45, 1, N_GLASS)), 28); assert.equal(Math.round(m.refract(45, 1, N_WATER)), 32);
  assert.match(right('p-glass'), /Smaller: about 28° instead of 32°/);
  /* c-glass: 30 deg in air into glass */
  assert.equal(right('c-glass'), Math.round(m.refract(30, 1, N_GLASS)) + '°');
  const glassTexts = qOf('c-glass').options.map((o) => o.text.en);
  assert.ok(glassTexts.includes('30°') && glassTexts.includes(Math.round(asinDeg(1.5 * sin(30))) + '°'), '30 = no bending, 49 = bent the wrong way (n sin i)');
  /* p-reverse: back along the old path, r = 45 */
  assert.equal(Math.round(m.refract(m.refract(45, 1, N_WATER), N_WATER, 1)), 45);
  assert.match(right('p-reverse'), /r ≈ 45°/);
  assert.ok(qOf('p-reverse').options.some((o) => o.text.en === 'Still towards the normal, r ≈ ' + Math.round(asinDeg(sin(32.118) / 1.33)) + '°'), 'the 24 deg distractor = dividing by n twice');
  /* a-pebble, a-legs, p-why: things under water look higher; light is slower in water */
  assert.ok(m.apparentDepth(1, N_WATER) < 1); assert.match(right('a-pebble'), /lower than where you see/);
  assert.match(right('a-legs'), /bends at the surface/); assert.match(right('p-why'), /more slowly in water/);
  assert.ok(m.speed(N_WATER) < m.speed(1));
});

test('classify: each case lands in the right bucket and the feedback quotes the right r', () => {
  const sort = qOf('p-sort');
  same(sort.buckets.map((b) => b.id), ['toward', 'away', 'none']);
  const cases = [[40, 1, 1.33], [60, 1, 1.5], [30, 1.33, 1], [20, 1.5, 1], [0, 1, 1.33], [40, 1.33, 1.5]];
  assert.equal(sort.items.length, cases.length);
  sort.items.forEach((it, k) => {
    const [i, n1, n2] = cases[k], r = m.refract(i, n1, n2);
    assert.ok(it.text.en.includes('i = ' + i + '°'), it.text.en);
    assert.equal(it.bucket, i === 0 ? 'none' : r < i ? 'toward' : 'away', it.text.en);
    assert.equal(it.bucket, m.bends(i, n1, n2), 'agrees with bends()');
    if (i > 0) assert.ok(it.feedback.en.includes('r ≈ ' + Math.round(r) + '°'), it.feedback.en + ' (r = ' + r + ')');
    else assert.ok(it.feedback.en.includes('r = 0°'));
  });
});

test('numbers quoted in the text: critical numbers, 1,33 and 1,5, and the reversed 45 deg', () => {
  const card = (id) => steps.review.cards.find((c) => c.id === id);
  assert.match(card('index').front.en, /1\.33/); assert.match(card('straight-in').back.en, /i = 0°, r = 0°/);
  assert.match(blocks.find((b) => b.type === 'callout' && b.kind === 'model').text.en, /water ≈ 1\.33, glass ≈ 1\.5/);
  assert.equal(m.MEDIA.water.n, 1.33); assert.equal(m.MEDIA.glass.n, 1.5);
  const reveal = steps.hook.reveal.en;
  assert.match(reveal, /lifted up/);
  /* the pool: 2 / 1,33 is about 1,5 in the chain text too */
  assert.match(blocks[9].items[3].text.en, /2 \/ 1\.33 ≈ 1\.5/);
});

test('safety: the callout in step 3 warns against laser pointers and eyes', () => {
  const w = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(w.length, 1, 'one warning callout in the "why" step (step 3)');
  assert.match(w[0].text.en, /laser pointer/i); assert.match(w[0].text.en, /torch/i); assert.match(w[0].text.en, /eyes/i); assert.match(w[0].text.en, /parent/i);
  assert.match(w[0].text.vi, /laser/i); assert.match(w[0].text.vi, /đèn pin/i); assert.match(w[0].text.vi, /mắt/); assert.match(w[0].text.vi, /bố mẹ/);
});

test('wording: Vietnamese uses a decimal comma, English a decimal point (an English thousands comma such as 300,000 is allowed)', () => {
  assert.ok(bis.length > 150, 'bilingual strings: ' + bis.length);
  bis.forEach((b) => {
    assert.ok(!/\d\.\d/.test(b.vi), b.where + ' vi has a decimal point: ' + b.vi);
    assert.ok(!/\d,(\d{1,2}|\d{4,})(?!\d)/.test(b.en), b.where + ' en has a decimal comma: ' + b.en);
  });
  assert.ok(bis.some((b) => /\d,\d/.test(b.vi)), 'there are decimal commas to check');
  assert.ok(bis.some((b) => /\d\.\d/.test(b.en)), 'there are decimal points to check');
  figures.forEach((f) => {
    svgLabels(f.svg, 'vi').forEach((t) => assert.ok(!/\d\.\d/.test(t), f.where + ' vi label ' + t));
    svgLabels(f.svg, 'en').forEach((t) => assert.ok(!/\d,\d/.test(t), f.where + ' en label ' + t));
  });
  assert.ok(figures.some((f) => svgLabels(f.svg, 'vi').some((t) => /\d,\d/.test(t))), 'figures have decimal commas');
  assert.ok(figures.some((f) => svgLabels(f.svg, 'en').some((t) => /\d\.\d/.test(t))), 'figures have decimal points');
  assert.ok(bis.every((b) => b.vi.trim() && b.en.trim()), 'no empty text');
});

/* ================= 3. the widget, run in the fake DOM ================= */
const svgHtml = (host) => find(host, (x) => x.tagName === 'svg')[0].innerHTML;
const rayOf = (host, role) => { const t = (svgHtml(host).match(/<line\b[^>]*>/g) || []).find((l) => l.includes('data-role="' + role + '"')); if (!t) return null;
  return { x1: +attr(t, 'x1'), y1: +attr(t, 'y1'), x2: +attr(t, 'x2'), y2: +attr(t, 'y2'), deg: attr(t, 'data-deg') === null ? null : +attr(t, 'data-deg') }; };
const text = (host, role, lang) => { const el = byRole(host, role); const spans = find(el, (x) => x.tagName === 'span' && x.className === lang); return spans.length ? spans.map((s) => s.textContent).join(' ') : el.textContent; };
const turn = (host, delta) => { const b = find(byRole(host, 'turn'), (x) => x.attrs['data-delta'] === String(delta))[0]; assert.ok(b, 'turn button ' + delta); b.click(); };
const readIn = (host) => find(byRole(host, 'readout'), (x) => hasClass(x, 'wk-value')).map((v) => v.textContent).join(' | ');

test('widget: mounts at i = 45 deg, air -> water, with the incident and refracted rays at 45 and 32,1 deg from the normal', () => {
  const { host, done } = mount(ID, WIDGET);
  assert.deepEqual(done, []);
  const inc = rayOf(host, 'incident'), ref = rayOf(host, 'refracted');
  assert.equal(inc.deg, 45); close(ref.deg, 32.118, 0.001);
  close(fromVertical(inc), 45, 0.5); close(fromVertical(ref), 32.118, 0.5);
  assert.equal(inc.y1 < inc.y2, true, 'incident ray comes from above'); assert.equal(ref.y2 > ref.y1, true, 'refracted ray goes down');
  assert.ok(rayOf(host, 'reflected'), 'a faint reflected ray is always drawn');
  assert.ok(find(host, (x) => x.tagName === 'svg').length === 1);
  const normal = svgHtml(host).match(/<line\b[^>]*stroke-dasharray="8 6"[^>]*>/)[0];
  assert.equal(attr(normal, 'x1'), attr(normal, 'x2'), 'the dashed normal is vertical');
  assert.match(text(host, 'r', 'vi'), /32,1°/); assert.match(text(host, 'r', 'en'), /32\.1°/);
  assert.match(readIn(host), /1,33|1\.33/);
  const pressed = (role) => find(byRole(host, role), (x) => x.attrs['aria-pressed'] === 'true').map((x) => x.attrs['data-value']);
  same([pressed('medium'), pressed('dir')], [['water'], ['in']]);
  assert.match(text(host, 'msg', 'en'), /towards the normal/);
});

test('widget: the angle buttons change i by -5, -1, +1, +5 and stop at 0 and 85', () => {
  const { host } = mount(ID, WIDGET);
  const i = () => rayOf(host, 'incident').deg;
  turn(host, 5); assert.equal(i(), 50); turn(host, 1); assert.equal(i(), 51); turn(host, -1); turn(host, -5); assert.equal(i(), 45);
  for (let k = 0; k < 12; k++) turn(host, 5);
  assert.equal(i(), 85, 'at most 85');
  close(rayOf(host, 'refracted').deg, m.refract(85, 1, N_WATER), 0.001);
  for (let k = 0; k < 20; k++) turn(host, -5);
  assert.equal(i(), 0, 'at least 0');
  const ref = rayOf(host, 'refracted');
  assert.equal(ref.deg, 0); assert.equal(ref.x1, ref.x2, 'straight on at i = 0');
  assert.match(text(host, 'msg', 'en'), /does not bend|without bending/);
});

test('widget: the drawn rays always follow the model for every angle, medium and direction', () => {
  const { host } = mount(ID, WIDGET);
  ['water', 'glass'].forEach((med) => ['in', 'out'].forEach((dir) => {
    press(host, 'medium', med); press(host, 'dir', dir);
    for (let k = 0; k < 40; k++) {
      const inc = rayOf(host, 'incident'), ref = rayOf(host, 'refracted');
      const n = med === 'water' ? N_WATER : N_GLASS, n1 = dir === 'in' ? 1 : n, n2 = dir === 'in' ? n : 1, tag = med + ' ' + dir + ' i = ' + inc.deg;
      close(fromVertical(inc), inc.deg, 0.5, tag);
      const r = m.refract(inc.deg, n1, n2);
      if (r === null) assert.equal(ref, null, tag + ': no refracted ray beyond the critical angle');
      else { close(ref.deg, r, 0.001, tag); close(fromVertical(ref), r, 0.5, tag); close(n1 * sin(inc.deg), n2 * sin(ref.deg), 1e-4, tag + ' Snell'); }
      assert.equal(inc.y1 < inc.y2, dir === 'in', tag + ': incident comes from above when going in');
      turn(host, k % 2 ? 5 : 1);
      if (inc.deg >= 85) for (let q = 0; q < 20; q++) turn(host, -5);
    }
  }));
});

test('widget: beyond the critical angle there is no refracted ray and the readout says so (water 48,8 deg, glass 41,8 deg)', () => {
  const { host } = mount(ID, WIDGET);
  press(host, 'dir', 'out');
  assert.ok(rayOf(host, 'refracted'), '45 deg out of water still refracts');
  for (let k = 0; k < 3; k++) turn(host, 1);                       // 48 deg: still below 48,75
  assert.equal(rayOf(host, 'incident').deg, 48); assert.ok(rayOf(host, 'refracted'), '48 deg: ray still leaves');
  turn(host, 1);                                                   // 49 deg
  assert.equal(rayOf(host, 'incident').deg, 49); assert.equal(rayOf(host, 'refracted'), null);
  assert.match(text(host, 'r', 'vi'), /Không có tia khúc xạ/); assert.match(text(host, 'r', 'en'), /No refracted ray/);
  assert.match(text(host, 'msg', 'vi'), /48,8°/); assert.match(text(host, 'msg', 'en'), /48\.8°/);
  assert.ok(rayOf(host, 'reflected'), 'the light is reflected instead');
  press(host, 'medium', 'glass');                                  // 49 deg out of glass: critical 41,8
  assert.equal(rayOf(host, 'refracted'), null);
  assert.match(text(host, 'msg', 'en'), /41\.8°/); assert.match(text(host, 'msg', 'vi'), /41,8°/);
  for (let k = 0; k < 20; k++) turn(host, -1);                     // 29 deg: well below
  assert.ok(rayOf(host, 'refracted'));
  close(rayOf(host, 'refracted').deg, m.refract(29, N_GLASS, 1), 0.001);
});

test('widget tasks: less / zero / glass / reverse / tir are ticked by the right buttons, and not before', () => {
  const { host, done } = mount(ID, WIDGET);
  assert.deepEqual(done, [], 'nothing at the start (45 deg is only one angle seen)');
  turn(host, -5);                                                  // 40 deg
  assert.deepEqual(done, [], 'two angles are not enough');
  turn(host, -5);                                                  // 35 deg: three different angles from air
  assert.deepEqual(done, ['less']);
  for (let k = 0; k < 7; k++) turn(host, -5);                      // down to 0
  assert.equal(rayOf(host, 'incident').deg, 0);
  assert.deepEqual(done, ['less', 'zero']);
  turn(host, 5);
  press(host, 'medium', 'glass');                                  // glass, from air, i > 0
  assert.deepEqual(done, ['less', 'zero', 'glass']);
  press(host, 'medium', 'water'); press(host, 'dir', 'out');       // from water, i = 5: leaves, r > i
  assert.deepEqual(done, ['less', 'zero', 'glass', 'reverse']);
  for (let k = 0; k < 9; k++) turn(host, 5);                       // 50 deg: beyond 48,75
  assert.deepEqual(done, ['less', 'zero', 'glass', 'reverse', 'tir']);
});

test('widget tasks: "zero" needs i = 0, "glass" needs glass AND air -> glass AND i > 0, "reverse" needs a ray that does get out, "tir" needs total reflection', () => {
  /* glass while going out is not the "glass" task; at 85 deg out of water or glass there is only total reflection, no "reverse" */
  const a = mount(ID, WIDGET);
  for (let k = 0; k < 8; k++) turn(a.host, 5);                     // 85 deg, air -> water
  press(a.host, 'dir', 'out'); press(a.host, 'medium', 'glass');
  assert.ok(!a.done.includes('glass'), 'glass, but light going out');
  assert.ok(!a.done.includes('reverse'), 'no ray gets out at 85 deg');
  assert.ok(a.done.includes('tir'));
  assert.ok(!a.done.includes('zero'));
  /* glass with i = 0 does not count */
  const b = mount(ID, WIDGET);
  for (let k = 0; k < 9; k++) turn(b.host, -5);
  press(b.host, 'medium', 'glass');
  assert.deepEqual(b.done, ['less', 'zero'], 'coming down from 45 deg passes 40 and 35 (less) and reaches 0 (zero); glass at i = 0 does not count');
  /* i = 0 going out: zero, but no reverse and no tir */
  const c = mount(ID, WIDGET);
  for (let k = 0; k < 9; k++) turn(c.host, -5);
  press(c.host, 'dir', 'out');
  assert.deepEqual(c.done, ['less', 'zero'], 'going out at i = 0: no reverse, no tir');
  /* the same three angles twice do not count as three */
  const d = mount(ID, WIDGET);
  turn(d.host, 5); turn(d.host, -5); turn(d.host, 5); turn(d.host, -5);
  assert.ok(!d.done.includes('less'), 'only 45 and 50 seen');
  turn(d.host, -1);
  assert.ok(d.done.includes('less'), '44 is the third angle');
});

/* Nguồn mở đợt 3 (ý từ PhET "Bending Light", CC BY-NC 4.0, chỉ lấy ý): tăng góc tới 30° lên 60° khi vào thuỷ tinh. */
test('nguồn mở đợt 3: i = 60° into glass gives r ≈ 35.3° (not 39°); the new refracted ray is not drawn', () => {
  assert.ok(lesson.version >= 5);
  const q = qOf('p9-ref-whatif-change-angle');
  assert.ok(q && q.kind === 'what-if');
  const r = m.refract(60, 1, N_GLASS);
  close(r, 35.264, 0.001);
  assert.ok(r > 19.5 && r < 60 && Math.abs(r - 39) > 3);
  assert.match(q.options.find((o) => o.correct).text.vi, /khoảng 35°/);
  const svg = q.figure.svg, rs = rays(svg);
  assert.equal(rs.length, 2, 'only the old pair carries class="ray"');
  close(rs[0].deg, 30, 1e-9); close(rs[1].deg, m.refract(30, 1, N_GLASS), 1e-3);
  const nw = svg.match(/<line\b[^>]*class="ray-new"[^>]*>/)[0];
  close(fromVertical({ x1: +attr(nw, 'x1'), y1: +attr(nw, 'y1'), x2: +attr(nw, 'x2'), y2: +attr(nw, 'y2') }), 60, 0.2);
  assert.ok(+attr(nw, 'y1') < 110 && +attr(nw, 'y2') === 110, 'the new ray stops at the glass');
  assert.ok(svgLabels(svg, 'vi').includes('Thuỷ tinh, n = 1,5'));
  assert.ok(!/35|39/.test(svg.replace(/<line[^>]*>/g, '').replace(/d="[^"]*"/g, '')), 'no answer number in the picture');
  (svg.match(/<text\b[^>]*>/g) || []).filter((t) => !/class="en"/.test(t)).forEach((t) => assert.ok(+attr(t, 'font-size') >= 18, t));
});

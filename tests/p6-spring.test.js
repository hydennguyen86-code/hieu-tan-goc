/* p6-spring (grade 6, KHTN 6 Bai 40-42): the hang-lab model, every drawn spring and force arrow (read back from the SVG strings),
 * every answer, wording (vi comma / en point, both languages everywhere) and the widget run in a tiny fake DOM.
 * Every expected value is worked out here from the physics, not copied from the code:
 *   spring: l0 = 8 cm, 50 g stretches it 2 cm (0,04 cm per g), so dl = 0,04 m and l = 8 + dl, good up to 300 g; a 7th mass (350 g) breaks it.
 *   arrow: length = newtons / (newtons per unit) x (drawing units per unit).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { load, ROOT } = require('./helpers');

const ID = 'p6-spring', WIDGET = ID + '/hang-lab';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const questions = [].concat(checks, steps.practice.questions, steps.apply.questions);
const qOf = (id) => questions.find((q) => q.id === id);
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' != ' + b + ' (+-' + eps + ')');
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const correctIdx = (q) => q.options.findIndex((o) => o.correct);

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
function mount() {
  const doc = makeDocument();
  const ctx = { console: { log() {}, warn() {}, error() {} }, Math, JSON, Date, Object, Array, String, Number, Promise, setTimeout, clearTimeout, document: doc };
  ctx.globalThis = ctx; ctx.self = ctx;
  vm.createContext(ctx);
  ['js/kl.js', 'js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel }));
  const done = [];
  const host = doc.createElement('div'); doc.body.appendChild(host);
  const handle = ctx.KL.widgets[WIDGET](host, { done: (id) => { if (!done.includes(id)) done.push(id); }, lang: () => 'vi' });
  return { host, done, handle, doc, KL: ctx.KL };
}

/* ---------- reading figures from the SVG strings ---------- */
const figures = [];
(function collect(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, svg: o.svg });
  Object.keys(o).forEach((k) => { if (k !== 'svg') collect(o[k], where + '.' + k); });
})(steps, 'steps');
const attr = (tag, k) => { const r = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return r ? r[1] : null; };
const tagsOf = (svg, name) => svg.match(new RegExp('<' + name + '\\b[^>]*>', 'g')) || [];
const withClass = (svg, name, cls) => tagsOf(svg, name).filter((t) => new RegExp('\\sclass="[^"]*\\b' + cls + '\\b').test(t));
const uniqueSvgs = [...new Set(figures.map((f) => f.svg))];
const forceGroups = (svg) => (svg.match(/<g class="force"[^>]*>[\s\S]*?<\/g>/g) || []).map((g) => {
  const head = g.match(/^<g[^>]*>/)[0];
  const tip = g.match(/<path d="M([\d.]+),([\d.]+) L/);
  const tails = tagsOf(g, 'circle');
  const lines = tagsOf(g, 'line').map((l) => ({ x1: +attr(l, 'x1'), x2: +attr(l, 'x2'), y1: +attr(l, 'y1'), y2: +attr(l, 'y2') }));
  return { n: +attr(head, 'data-n'), scale: +attr(head, 'data-scale'), unitPx: +attr(head, 'data-unit-px'), len: +attr(head, 'data-len'),
    tipX: +tip[1], tipY: +tip[2], tailX: +attr(tails[tails.length - 1], 'cx'), tailY: +attr(tails[tails.length - 1], 'cy'), ticks: lines.filter((l) => l.x1 === l.x2).length };
});
/* the y of the first and last point of a spring path "M x,y0 ... L x,y1" */
const springs = (svg) => withClass(svg, 'path', 'spring').map((t) => {
  const d = attr(t, 'd'), pts = d.match(/[ML]\s*[\d.]+,[\d.]+/g).map((p) => p.replace(/[ML]\s*/, '').split(',').map(Number));
  return { cm: +attr(t, 'data-len-cm'), px: +attr(t, 'data-len-px'), y0: pts[0][1], y1: pts[pts.length - 1][1], x: pts[0][0], reading: attr(t, 'data-reading'), t };
});
const texts = (svg) => (svg.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || []).map((t) => ({ cls: attr(t.match(/^<text\b[^>]*>/)[0], 'class') || '', s: t.replace(/<[^>]+>/g, '') }));
const textsOf = (svg, cls) => texts(svg).filter((t) => t.cls === cls).map((t) => t.s);
const allText = (svg) => texts(svg).map((t) => t.s);
const dashedYs = (svg) => tagsOf(svg, 'line').filter((l) => /stroke-dasharray/.test(l)).map((l) => +attr(l, 'y1'));
const verticals = (svg) => tagsOf(svg, 'line').map((l) => ({ x: +attr(l, 'x1'), x2: +attr(l, 'x2'), y1: +attr(l, 'y1'), y2: +attr(l, 'y2'), w: +attr(l, 'stroke-width') })).filter((l) => l.x === l.x2);
const massCount = (svg) => withClass(svg, 'rect', 'mass').length;
const figBy = (pred) => { const r = uniqueSvgs.filter(pred); assert.equal(r.length, 1, 'exactly one figure expected, found ' + r.length); return r[0]; };
const springKey = (svg) => JSON.stringify(springs(svg).map((s) => s.cm));

/* ================= 1. the pure model ================= */
test('constants: l0 = 8 cm, 50 g stretches 2 cm, limit 300 g (6 masses), the 7th (350 g) breaks it, 3 cm permanent set', () => {
  assert.equal(m.L0, 8); assert.equal(m.K, 0.04); assert.equal(m.STEP, 50); assert.equal(m.LIMIT, 300); assert.equal(m.MAX, 350); assert.equal(m.SET, 3);
  assert.equal(m.K * m.STEP, 2, '2 cm per 50 g');
  assert.equal(m.LIMIT / m.STEP, 6); assert.equal(m.MAX / m.STEP, 7, 'the 7th mass is the one that breaks it');
  same(m.FORCES, [10, 20, 30, 40, 50, 60]); same(m.SCALES, [5, 10, 20]);
});

test('stretch: dl = 0,04 m, proportional to the mass for every multiple of 50 g up to 300 g', () => {
  for (let n = 0; n <= 6; n++) {
    assert.equal(m.stretch(50 * n), 2 * n, n + ' masses');
    if (n > 0) { assert.equal(m.stretch(100 * n), 2 * m.stretch(50 * n), 'double the mass, double the extension'); assert.equal(m.stretch(50 * n) / (50 * n), 0.04, 'dl / m is constant'); }
  }
  assert.equal(m.stretch(150), 6); assert.equal(m.stretch(300), 12); assert.equal(m.stretch(0), 0);
  assert.equal(m.stretch(100, 0.03), 3, 'other spring: 0,03 cm per g'); assert.equal(m.stretch(180, 0.03), 5.4);
});

test('length: l = l0 + dl; the length is NOT proportional to the mass (doubling the mass does not double l)', () => {
  const want = [8, 10, 12, 14, 16, 18, 20];
  want.forEach((l, n) => { assert.equal(m.length(8, 50 * n), l, n + ' masses'); assert.equal(m.length(undefined, 50 * n), l, 'default l0'); });
  assert.equal(m.length(8, 150), 14); assert.equal(m.length(8, 0), 8);
  for (let n = 1; n <= 3; n++) {
    assert.equal(m.length(8, 100 * n), m.length(8, 50 * n) + m.stretch(50 * n), 'l(2m) = l(m) + dl(m)');
    assert.notEqual(m.length(8, 100 * n), 2 * m.length(8, 50 * n), 'l(2m) is not 2 l(m)');
  }
  assert.equal(m.length(10, 100, 0.03), 13); assert.equal(m.length(10, 200, 0.03), 16); assert.equal(m.length(10, 180, 0.03), 15.4);
  assert.equal(m.length(20, 150, 0.06), 29, 'p-three spring: 3 cm per mass');
});

test('withinLimit: 0..300 g spring back, 350 g does not', () => {
  [0, 50, 100, 150, 200, 250, 300].forEach((g) => assert.equal(m.withinLimit(g), true, String(g)));
  [301, 350, 400].forEach((g) => assert.equal(m.withinLimit(g), false, String(g)));
  assert.equal(m.withinLimit(-50), false);
});

test('arrowLength = newtons / (N per unit), for every force and scale of the widget', () => {
  assert.equal(m.arrowLength(30, 10), 3); assert.equal(m.arrowLength(20, 5), 4); assert.equal(m.arrowLength(60, 5), 12);
  assert.equal(m.arrowLength(10, 20), 0.5); assert.equal(m.arrowLength(50, 20), 2.5); assert.equal(m.arrowLength(45, 10), 4.5); assert.equal(m.arrowLength(35, 10), 3.5);
  m.FORCES.forEach((f) => m.SCALES.forEach((s) => close(m.arrowLength(f, s), f / s, 1e-9, f + '/' + s)));
  assert.ok(Number.isNaN(m.arrowLength(30, 0))); assert.ok(Number.isNaN(m.arrowLength(30, -5)));
  assert.equal(m.arrowLength(2 * 30, 10), 2 * m.arrowLength(30, 10), 'double the force, double the arrow');
  assert.equal(m.arrowLength(30, 5), 2 * m.arrowLength(30, 10), 'half the scale, double the arrow');
});

test('drawnLength: normal l0 + dl; broken spring has 3 cm more (25 cm at 350 g, 11 cm unloaded)', () => {
  assert.equal(m.drawnLength(0, false), 8); assert.equal(m.drawnLength(300, false), 20); assert.equal(m.drawnLength(350, false), 22);
  assert.equal(m.drawnLength(350, true), 25); assert.equal(m.drawnLength(0, true), 11); assert.equal(m.drawnLength(300, true), 23, '8 + 12 + 3');
  [0, 50, 100, 150, 200, 250, 300].forEach((g) => assert.equal(m.drawnLength(g, true) - m.drawnLength(g, false), 3));
});

test('row and table: m, l0, l, dl for 0..300 g (7 rows), l = 8,10,...,20 and dl = 0,2,...,12', () => {
  same(m.row(150), { m: 150, l0: 8, l: 14, dl: 6 });
  const t = m.table();
  assert.equal(t.length, 7);
  same(t.map((r) => r.m), [0, 50, 100, 150, 200, 250, 300]);
  same(t.map((r) => r.l), [8, 10, 12, 14, 16, 18, 20]);
  same(t.map((r) => r.dl), [0, 2, 4, 6, 8, 10, 12]);
  t.forEach((r) => { assert.equal(r.l0, 8); assert.equal(r.dl, r.l - r.l0, 'dl = l - l0'); });
  same(m.table(100).map((r) => r.m), [0, 50, 100]);
});

test('num: vi decimal comma, en decimal point, integers plain', () => {
  assert.equal(m.num(3.5, 'vi'), '3,5'); assert.equal(m.num(3.5, 'en'), '3.5');
  assert.equal(m.num(15.4, 'vi'), '15,4'); assert.equal(m.num(15.4, 'en'), '15.4');
  assert.equal(m.num(0.5, 'vi'), '0,5'); assert.equal(m.num(14, 'vi'), '14'); assert.equal(m.num(14, 'en'), '14'); assert.equal(m.num(0, 'en'), '0');
  assert.equal(m.num(2.0000001, 'vi'), '2');
});

/* ================= 2. drawn figures ================= */
test('every force arrow drawn to scale: tip - tail = newtons / (N per unit) x unit length (+-1), pointing right, with the right ticks', () => {
  const found = [];
  uniqueSvgs.forEach((svg) => {
    const gs = forceGroups(svg);
    gs.forEach((g) => {
      const want = g.n / g.scale * g.unitPx;
      close(g.tipX - g.tailX, want, 1, 'drawn length of ' + g.n + ' N');
      close(g.len, want, 1, 'data-len of ' + g.n + ' N');
      assert.ok(g.tipX > g.tailX, 'points to the right'); assert.equal(g.tipY, g.tailY, 'horizontal');
      assert.equal(g.ticks, g.n / g.scale - 1, 'one tick between every two units');
    });
    if (gs.length) found.push(gs.map((g) => [g.n, g.scale, g.unitPx, g.tipX - g.tailX]));
  });
  /* the four figures with scaled arrows: 30 N @ 10 N per 60 units, 20 + 50 N @ 10 N per 40 units, 30 N @ 10 N per 50 units, 30 N @ 10 N per 36 units */
  same(found.sort((a, b) => a[0][2] - b[0][2]), [[[30, 10, 36, 108]], [[20, 10, 40, 80], [50, 10, 40, 200]], [[30, 10, 50, 150]], [[30, 10, 60, 180]]]);
});

test('scale bars: the bar is one unit long and its label is the scale of the arrow in the same picture', () => {
  const point = figBy((s) => forceGroups(s).length === 1 && forceGroups(s)[0].unitPx === 60);
  const quiz = figBy((s) => forceGroups(s).length === 1 && forceGroups(s)[0].unitPx === 50);
  [[point, 60], [quiz, 50]].forEach(([svg, unit]) => {
    const bars = svg.match(/<g class="scale-bar"[^>]*>[\s\S]*?<\/g>/g);
    assert.equal(bars.length, 1);
    const ln = tagsOf(bars[0], 'line')[0];
    assert.equal(+attr(ln, 'x2') - +attr(ln, 'x1'), unit);
    assert.ok(allText(svg).includes('10 N'), 'bar label 10 N');
    });
  assert.ok(allText(point).includes('30 N'));
  /* 1 square = 10 N, 40 units: legend square, grid squares and arrows */
  const scale = figBy((s) => forceGroups(s).length === 2);
  assert.ok(textsOf(scale, 'vi').includes('1 ô ứng với 10 N')); assert.ok(textsOf(scale, 'en').includes('1 square = 10 N'));
  const squares = withClass(scale, 'rect', 'zzz').concat(tagsOf(scale, 'rect').filter((r) => +attr(r, 'width') === 40 && +attr(r, 'height') === 40));
  assert.equal(squares.length, 1 + 2 + 5, 'legend square + 2 squares under 20 N + 5 squares under 50 N');
  ['20 N', '50 N'].forEach((s) => assert.ok(allText(scale).includes(s), s));
  /* the summary map: 3 grid squares of 36 under the 30 N arrow (3 x 10 N) */
  const map = figBy((s) => forceGroups(s).length === 1 && forceGroups(s)[0].unitPx === 36);
  assert.equal(tagsOf(map, 'rect').filter((r) => +attr(r, 'width') === 36 && +attr(r, 'height') === 36).length, 3);
  assert.ok(allText(map).includes('30 N'));
});

test('the 30 N arrow of the quiz is 3 segments of 50 units (150), horizontal, tail on the box edge, head to the right: so "horizontal, left to right, 30 N"', () => {
  const quiz = figBy((s) => forceGroups(s).length === 1 && forceGroups(s)[0].unitPx === 50);
  const g = forceGroups(quiz)[0];
  assert.equal(g.tipX - g.tailX, 3 * 50); assert.equal(g.n, 30); assert.equal(g.n / 10, 3);
  const box = tagsOf(quiz, 'rect').find((r) => attr(r, 'fill') === '#fb923c');
  assert.equal(+attr(box, 'x') + +attr(box, 'width'), g.tailX, 'tail is on the right edge of the box');
  const q = qOf('p-read');
  assert.equal(q.figure.svg, quiz);
});

test('tug of war picture: the two arrows are on the same horizontal line, equal length, opposite directions', () => {
  const tug = figBy((s) => s.includes('cùng phương nằm ngang') || textsOf(s, 'vi').includes('cùng phương nằm ngang'));
  const heads = (tug.match(/<path d="M[\d.]+,[\d.]+ L[^"]* Z"/g) || []).map((d) => +d.match(/M([\d.]+)/)[1]);
  const shafts = tagsOf(tug, 'line').filter((l) => attr(l, 'stroke-width') === '6');
  assert.equal(shafts.length, 2); assert.equal(heads.length, 2);
  assert.equal(+attr(shafts[0], 'y1'), +attr(shafts[1], 'y1'), 'same line');
  assert.equal(+attr(shafts[0], 'y1'), +attr(shafts[0], 'y2'), 'horizontal');
  /* blue: tail 190 -> tip 70 (left); red: tail 210 -> tip 330 (right) */
  const tails = shafts.map((l) => +attr(l, 'x1'));
  assert.ok(heads[0] < tails[0] && heads[1] > tails[1], 'one left, one right');
  assert.equal(Math.abs(heads[0] - tails[0]), Math.abs(heads[1] - tails[1]), 'equal length: equal forces');
});

test('hook picture: 8 cm empty, 12 cm with 100 g at 10 units per cm, the ruler lines match, and 200 g -> 16 cm', () => {
  const hook = figBy((s) => textsOf(s, 'vi').includes('chưa treo') && springKey(s) === '[8,12]' && springs(s)[0].px === 80);
  const sp = springs(hook);
  same(sp.map((s) => s.cm), [8, 12]);
  sp.forEach((s) => { close(s.y1 - s.y0, s.cm * 10, 1, s.cm + ' cm drawn'); assert.equal(s.y0, 40, 'zero of the ruler is the top of the spring'); });
  same(dashedYs(hook).slice(0, 2), [40 + 8 * 10, 40 + 12 * 10]);
  sp.forEach((s, i) => assert.equal(s.y1, dashedYs(hook)[i], 'the dashed line is at the bottom of the spring'));
  ['8 cm', '12 cm', '100 g', '200 g'].forEach((t) => assert.ok(allText(hook).includes(t), t));
  const dl100 = 12 - 8;                      // 4 cm for 100 g
  const l200 = 8 + 2 * dl100;                // 16 cm: the extension doubles, the length does not
  assert.equal(l200, 16); assert.equal(m.length(8, 200), l200);
  assert.equal(steps.hook.options[steps.hook.answer].text.en, l200 + ' cm');
  assert.equal(steps.hook.answer, 1);
  same(steps.hook.options.map((o) => o.text.en), ['24 cm, double 12 cm', '16 cm', 'Still 12 cm']);
  assert.ok(steps.hook.reveal.en.includes('16 cm') && steps.hook.reveal.en.includes('8 cm') && steps.hook.reveal.en.includes('12 − 8 = 4 cm') && steps.hook.reveal.en.includes('not 24 cm'));
  assert.ok(steps.hook.reveal.vi.includes('16 cm') && steps.hook.reveal.vi.includes('không phải 24 cm'));
  assert.ok(steps.hook.scenario.en.includes('8 cm') && steps.hook.scenario.en.includes('100 g') && steps.hook.scenario.en.includes('12 cm'));
});

test('l0 / l / dl picture: 8 cm, 12 cm, dl = 4 cm, 14 units per cm, 2 masses of 50 g; the brackets have the right lengths', () => {
  const d = figBy((s) => springKey(s) === '[8,12]' && springs(s)[0].px === 112);
  const sp = springs(d);
  same(sp.map((s) => s.px), [8 * 14, 12 * 14]);
  sp.forEach((s) => close(s.y1 - s.y0, s.cm * 14, 1, s.cm + ' cm drawn'));
  assert.equal(massCount(d), 2, 'two masses of 50 g = 100 g'); assert.ok(allText(d).includes('100 g'));
  const br = verticals(d).filter((l) => l.w === 3 && l.y2 > l.y1).map((l) => [l.x, l.y2 - l.y1]).sort((a, b) => a[0] - b[0]);
  same(br, [[112, 8 * 14], [222, 4 * 14], [292, 12 * 14]]);     // l0 bracket, dl bracket, l bracket
  ['l₀ = 8 cm', 'l = 12 cm', 'Δl = 4 cm', 'Δl = l − l₀ = 12 − 8 = 4 cm'].forEach((t) => assert.ok(allText(d).includes(t), t));
  assert.equal(12 - 8, 4); assert.equal(m.row(100).dl, 4); assert.equal(m.row(100).l, 12);
});

test('four springs with 0, 1, 2, 3 masses: l = 8, 10, 12, 14 cm, dl = 0, 2, 4, 6 cm, masses drawn 0, 1, 2, 3 (10 units per cm)', () => {
  const four = figBy((s) => springKey(s) === '[8,10,12,14]');
  const sp = springs(four);
  sp.forEach((s, n) => {
    assert.equal(s.cm, 8 + 2 * n); assert.equal(s.cm, m.length(8, 50 * n));
    close(s.y1 - s.y0, s.cm * 10, 1, n + ' masses drawn length');
  });
  assert.equal(massCount(four), 0 + 1 + 2 + 3);
  same(textsOf(four, '').filter((t) => /^\d+ g$/.test(t)), ['0 g', '50 g', '100 g', '150 g']);
  const dls = texts(four).filter((t) => /^Δl = /.test(t.s)).map((t) => t.s);
  same([...new Set(dls)], ['Δl = 0', 'Δl = 2 cm', 'Δl = 4 cm', 'Δl = 6 cm']);
  const br = verticals(four).filter((l) => l.w === 3 && l.y2 > l.y1).map((l) => l.y2 - l.y1).sort((a, b) => a - b);
  same(br, [20, 40, 60].filter((v) => br.includes(v)), 'brackets of 2, 4, 6 cm at 10 units per cm');
  assert.ok([20, 40, 60].every((v) => br.includes(v)));
  /* the dashed zero line is at the end of the 8 cm spring */
  assert.equal(dashedYs(four)[0], 40 + 8 * 10);
});

test('over the limit: 350 g drawn 25 cm (22 + 3 cm set), unloaded it stays 11 cm, not 8 cm; 7 units per cm', () => {
  const lim = figBy((s) => springKey(s) === '[25,11]');
  const sp = springs(lim);
  same(sp.map((s) => s.px), [25 * 7, 11 * 7]);
  sp.forEach((s) => close(s.y1 - s.y0, s.cm * 7, 1, s.cm + ' cm drawn'));
  assert.equal(25, m.drawnLength(350, true)); assert.equal(11, m.drawnLength(0, true));
  assert.equal(m.length(8, 350), 22, 'an ideal spring would be 22 cm'); assert.equal(25 - m.length(8, 350), m.SET);
  /* ruler marks: 8 cm and 11 cm lines, 3 cm = 21 units apart; the right spring ends on the 11 cm line */
  const [y8, yR] = dashedYs(lim).slice(0, 2);
  assert.equal(yR - y8, 3 * 7); assert.equal(sp[1].y1, yR); assert.equal(sp[1].y1 - 36, 11 * 7); assert.equal(y8 - 36, 8 * 7);
  ['350 g', '8 cm', '11 cm'].forEach((t) => assert.ok(allText(lim).includes(t), t));
  assert.ok(350 > m.LIMIT);
});

test('force meter picture: reads 3 N, 28 units per newton, scale 0..5 N, spring ends at the 3 N mark', () => {
  const meter = figBy((s) => springs(s).some((x) => x.reading === '3'));
  const sp = springs(meter)[0];
  const ticks = verticals(meter).length;   // not used: ticks are horizontal short lines
  const marks = tagsOf(meter, 'line').filter((l) => +attr(l, 'x1') === 220 && +attr(l, 'x2') === 232).map((l) => +attr(l, 'y1'));
  same(marks, [0, 1, 2, 3, 4, 5].map((n) => 40 + 28 * n));
  assert.equal(sp.y1, marks[3], 'the spring (and the red pointer) end at the 3 N mark');
  const pointer = tagsOf(meter, 'line').find((l) => attr(l, 'stroke') === '#dc2626');
  assert.equal(+attr(pointer, 'y1'), marks[3]);
  assert.deepEqual(texts(meter).filter((t) => /^\d$/.test(t.s)).map((t) => +t.s), [0, 1, 2, 3, 4, 5]);
  assert.ok(textsOf(meter, 'vi').includes('chỉ 3 N') && textsOf(meter, 'en').includes('reads 3 N'));
  assert.ok(allText(meter).includes('N'));
  assert.ok(ticks >= 0);
});

test('homemade scale picture: 0 g at 10 cm, 100 g at 13 cm, 200 g at 16 cm, apple at 15,4 cm; the marks read 180 g (12 units per cm)', () => {
  const ap = figBy((s) => springKey(s) === '[15.4]');
  const sp = springs(ap)[0];
  close(sp.y1 - sp.y0, 15.4 * 12, 0.5, 'spring length'); assert.equal(sp.y0, 34, 'ruler zero at the top of the spring');
  const marks = tagsOf(ap, 'line').filter((l) => attr(l, 'stroke') === '#15803d' && +attr(l, 'x1') === 104).map((l) => +attr(l, 'y1'));
  same(marks, [34 + 10 * 12, 34 + 13 * 12, 34 + 16 * 12]);
  same(textsOf(ap, '').filter((t) => /^\d+ g$/.test(t)), ['0 g', '100 g', '200 g']);
  assert.equal(marks[1] - marks[0], 36, '100 g = 3 cm = 36 units'); assert.equal(marks[2] - marks[1], 36, 'evenly spaced');
  const grams = (sp.y1 - marks[0]) / (marks[1] - marks[0]) * 100;
  close(grams, 180, 1, 'the apple read off the marks');
  assert.ok(textsOf(ap, 'vi').includes('15,4 cm') && textsOf(ap, 'en').includes('15.4 cm'));
  const dash = dashedYs(ap).find((y) => Math.abs(y - sp.y1) < 0.5);
  assert.ok(dash !== undefined, 'the red dashed line is at the bottom of the spring');
});

test('summary map: three springs of 8, 10, 12 cm at 4 units per cm with 0, 1, 2 masses; 30 N is 3 squares', () => {
  const map = figBy((s) => springKey(s) === '[8,10,12]');
  const sp = springs(map);
  sp.forEach((s) => close(s.y1 - s.y0, s.cm * 4, 1, s.cm + ' cm drawn'));
  assert.equal(massCount(map), 0 + 1 + 2);
  const f = forceGroups(map)[0];
  assert.equal(f.tipX - f.tailX, 3 * 36);
  assert.ok(/viewBox="0 0 400 740"/.test(map));
  const svgHeight = 740, lastRowBottom = 96 + 4 * 128 + 112;
  assert.ok(lastRowBottom <= svgHeight, 'the last row fits in the picture');
});

test('every spring in every picture has data-len-cm consistent with its data-len-px (cm x units per cm)', () => {
  const perCm = { '[8,12]80': 10, '[8,12]112': 14, '[8,10,12,14]': 10, '[25,11]': 7, '[15.4]': 12, '[8,10,12]': 4 };
  let count = 0;
  uniqueSvgs.forEach((svg) => {
    const sp = springs(svg).filter((s) => s.cm);
    if (!sp.length) return;
    const k = springKey(svg), key = k === '[8,12]' ? k + sp[0].px : k;
    assert.ok(perCm[key], 'known figure ' + key);
    sp.forEach((s) => { close(s.px, s.cm * perCm[key], 1e-6, key); count++; });
  });
  assert.equal(count, 2 + 2 + 4 + 2 + 1 + 3);
});

/* ================= 3. answers and questions ================= */
test('single-choice questions: exactly one correct option, no option duplicates another, wrong ones have feedback, ids unique', () => {
  assert.equal(questions.length, 15, 'questions: ' + questions.length);
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  questions.filter((q) => q.type === 'mcq').forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    const texts_ = q.options.map((o) => o.text.en);
    assert.equal(new Set(texts_).size, texts_.length, q.id + ' duplicate options');
    q.options.forEach((o, i) => { assert.ok(o.text.vi && o.text.en, q.id + ' text ' + i); if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option ' + i + ' feedback'); });
    assert.ok(q.prompt.vi && q.prompt.en && q.explain.vi && q.explain.en, q.id);
  });
});

test('hook, c-scale: 20 N at 1 cm per 5 N is 20 / 5 = 4 cm; the wrong ones are the slips 20 and 2', () => {
  const q = qOf('c-scale');
  assert.equal(q.options.length, 3); assert.equal(correctIdx(q), 0);
  assert.equal(20 / 5, 4); assert.equal(m.arrowLength(20, 5), 4);
  same(q.options.map((o) => o.text.en), ['4 cm', '20 cm', '2 cm']);
  assert.equal(m.arrowLength(20, 10), 2, 'the 2 cm distractor is the length at 10 N per cm');
  assert.ok(q.prompt.en.includes('5 N') && q.prompt.en.includes('20 N') && q.explain.en.includes('20 ÷ 5 = 4 cm') && q.explain.vi.includes('20 : 5 = 4 cm'));
});

test('c-dl: 18 - 15 = 3 cm (not 18, not 15 + 18 = 33)', () => {
  const q = qOf('c-dl');
  assert.equal(q.options.length, 3); assert.equal(correctIdx(q), 0);
  assert.equal(18 - 15, 3); assert.equal(15 + 18, 33);
  same(q.options.map((o) => o.text.en), ['3 cm', '18 cm', '33 cm']);
  assert.ok(q.options[0].feedback.en.includes('18 − 15 = 3 cm'));
});

test('c-contact: the Earth pulling a falling apple is the only non-contact force; the foot and the kite string touch', () => {
  const q = qOf('c-contact');
  assert.equal(q.options.length, 3); assert.equal(correctIdx(q), 1);
  assert.ok(/Earth/.test(q.options[1].text.en) && /Trái Đất/.test(q.options[1].text.vi));
  assert.ok(/foot/.test(q.options[0].text.en) && /string/.test(q.options[2].text.en));
  assert.ok(/contact force/.test(q.options[0].feedback.en) && /contact force/.test(q.options[2].feedback.en) && /non-contact/.test(q.options[1].feedback.en));
});

test('p-effect: braking and starting = speed, knocking aside and the magnet curve = direction, rubber band and cushion = shape', () => {
  const q = qOf('p-effect');
  assert.equal(q.type, 'classify'); same(q.buckets.map((b) => b.id), ['speed', 'dir', 'shape']);
  const want = [['brake', 'speed'], ['push a toy car', 'speed'], ['knock it aside', 'dir'], ['magnet makes a rolling', 'dir'], ['stretch a rubber band', 'shape'], ['sit on a cushion', 'shape']];
  assert.equal(q.items.length, want.length);
  want.forEach(([k, b], i) => { assert.ok(q.items[i].text.en.includes(k), k); assert.equal(q.items[i].bucket, b, k); assert.ok(q.items[i].feedback.vi && q.items[i].feedback.en); });
  q.buckets.forEach((b) => assert.ok(q.items.some((it) => it.bucket === b.id), b.id + ' used'));
});

test('p-contact: door, wind on a sail, shuttlecock kick = contact; magnet at 1 cm and the Earth on a falling ball = non-contact', () => {
  const q = qOf('p-contact');
  assert.equal(q.type, 'classify'); same(q.buckets.map((b) => b.id), ['touch', 'far']);
  const want = [['door', 'touch'], ['sail', 'touch'], ['magnet', 'far'], ['Earth', 'far'], ['shuttlecock', 'touch']];
  assert.equal(q.items.length, want.length);
  want.forEach(([k, b], i) => { assert.ok(q.items[i].text.en.includes(k), k); assert.equal(q.items[i].bucket, b, k); assert.ok(q.items[i].feedback.vi && q.items[i].feedback.en); });
  assert.equal(q.items.filter((it) => it.bucket === 'touch').length, 3); assert.equal(q.items.filter((it) => it.bucket === 'far').length, 2);
});

test('p-error: 13 - 10 = 3 cm; adding (23) and using l0 (10) are wrong', () => {
  const q = qOf('p-error');
  assert.equal(q.options.length, 4); assert.equal(correctIdx(q), 0);
  assert.equal(13 - 10, 3); assert.equal(13 + 10, 23);
  assert.ok(q.options[0].text.en.includes('13 − 10 = 3 cm')); assert.ok(q.options[1].text.en.includes('23 cm'));
  assert.ok(q.options[2].text.en.includes('loaded length')); assert.ok(q.options[3].text.en.includes('10 cm'));
  assert.ok(q.prompt.en.includes('10 cm') && q.prompt.en.includes('13 cm'));
});

test('p-three: 20 + 3 x 3 = 29 cm (not 3 x 23 = 69, not the extension 9)', () => {
  const q = qOf('p-three');
  const dl1 = 23 - 20, answer = 20 + 3 * dl1;
  assert.equal(answer, 29); assert.equal(3 * 23, 69); assert.equal(3 * dl1, 9);
  assert.equal(q.options.length, 3); assert.equal(correctIdx(q), 0);
  same(q.options.map((o) => o.text.en), ['29 cm', '69 cm', '9 cm']);
  assert.ok(![69, 9].includes(answer));
  assert.equal(m.length(20, 150, dl1 / 50), 29, 'same answer from the model with k = 3 cm per 50 g');
});

test('p-read: 3 segments x 10 N = 30 N; horizontal line, left to right; line and direction are not swapped', () => {
  const q = qOf('p-read');
  assert.equal(q.options.length, 4); assert.equal(correctIdx(q), 0);
  assert.equal(3 * 10, 30);
  const en = q.options.map((o) => o.text.en);
  assert.ok(/Horizontal line, pointing left to right, 30 N/.test(en[0]));
  assert.ok(/right to left/.test(en[1]) && /30 N/.test(en[1]));
  assert.ok(/3 N/.test(en[2]) && !/30 N/.test(en[2]));
  assert.ok(/Line left to right, direction horizontal/.test(en[3]), 'line and direction swapped');
  assert.ok(q.figure && q.figure.alt.vi && q.figure.alt.en);
});

test('p-arrow: 4,5 cm x 10 N per cm = 45 N; the slips (4,5 and 0,45) are not the answer', () => {
  const q = qOf('p-arrow');
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, 4.5 * 10); assert.equal(q.answer, 45); assert.equal(q.tolerance, 0);
  assert.equal(q.unit.en, 'N'); assert.equal(q.unit.vi, 'N');
  same(q.commonErrors.map((e) => e.value), [4.5, 0.45]);
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  assert.equal(4.5 / 10, 0.45); assert.equal(m.arrowLength(45, 10), 4.5);
  assert.ok(q.prompt.vi.includes('4,5 cm') && q.prompt.en.includes('4.5 cm') && q.prompt.en.includes('10 N'));
  assert.ok(q.explain.vi.includes('4,5 × 10 = 45 N') && q.explain.en.includes('4.5 × 10 = 45 N'));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('p-limit: pulling about 50 N on a meter that stops at 5 N overstretches and ruins the spring', () => {
  const q = qOf('p-limit');
  assert.equal(q.options.length, 3); assert.equal(correctIdx(q), 0);
  assert.ok(50 > 5 && q.prompt.en.includes('5 N') && q.prompt.en.includes('50 N'));
  assert.ok(/ruined/.test(q.options[0].text.en)); assert.ok(/keeps stretching evenly/.test(q.options[1].text.en)); assert.ok(/stays fine/.test(q.options[2].text.en));
});

test('p-order: estimate, choose the meter, zero it, hook on and pull along the line, read - in this order', () => {
  const q = qOf('p-order');
  assert.equal(q.type, 'order'); assert.equal(q.items.length, 5);
  const keys = [/Estimate/, /Choose/, /0 mark/, /Hook the object/, /Read the scale/];
  keys.forEach((re, i) => assert.ok(re.test(q.items[i].text.en), 'step ' + (i + 1)));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('a-apple: (15,4 - 10) = 5,4 cm; 3 cm per 100 g so 5,4 / 3 x 100 = 180 g; the slips (154 and 5,4) are not the answer', () => {
  const q = qOf('a-apple');
  const dl = Math.round((15.4 - 10) * 10) / 10, perGram = 3 / 100;
  assert.equal(dl, 5.4);
  close(dl / perGram, 180, 1e-9);
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, 180); assert.equal(q.tolerance, 0);
  assert.equal(q.unit.en, 'g'); assert.equal(q.unit.vi, 'g');
  same(q.commonErrors.map((e) => e.value), [154, 5.4]);
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  /* the same numbers through the model: 0,03 cm per g, l0 = 10 */
  assert.equal(m.length(10, 180, 0.03), 15.4); assert.equal(m.length(10, 100, 0.03), 13);
  assert.ok(q.prompt.vi.includes('15,4 cm') && q.prompt.en.includes('15.4 cm'));
  assert.ok(q.explain.vi.includes('15,4 − 10 = 5,4 cm') && q.explain.vi.includes('180 g'));
  assert.ok(q.explain.en.includes('15.4 − 10 = 5.4 cm') && q.explain.en.includes('5.4 ÷ 3 × 100 = 180 g'));
});

test('a-marks: marks are evenly spaced because the EXTENSION (not the length) is proportional to the mass', () => {
  const q = qOf('a-marks');
  assert.equal(q.options.length, 3); assert.equal(correctIdx(q), 0);
  assert.ok(/extension is proportional/.test(q.options[0].text.en)); assert.ok(/length is proportional/.test(q.options[2].text.en));
  assert.equal(m.stretch(200) - m.stretch(100), m.stretch(300) - m.stretch(200), 'equal steps');
  assert.notEqual(m.length(8, 0) * 2, m.length(8, 0), 'length at 0 g is not 0');
});

test('a-overload: 25 kg on a 10 kg scale is far over the limit; the spring does not go back', () => {
  const q = qOf('a-overload');
  assert.equal(q.options.length, 3); assert.equal(correctIdx(q), 0);
  assert.ok(25 > 10 && q.prompt.en.includes('10 kg') && q.prompt.en.includes('25 kg'));
  assert.ok(/overstretches/.test(q.options[0].text.en)); assert.ok(/shorter/.test(q.options[2].text.en));
});

test('a-elastic: rubber band, rubber ball, pen spring come back; clay and crumpled paper do not', () => {
  const q = qOf('a-elastic');
  assert.equal(q.type, 'multi'); assert.equal(q.options.length, 5);
  same(q.options.map((o) => !!o.correct), [true, true, true, false, false]);
  ['rubber band', 'rubber ball', 'spring in a clicky pen'].forEach((k, i) => assert.ok(q.options[i].text.en.includes(k), k));
  assert.ok(/clay/.test(q.options[3].text.en) && /crumpled/.test(q.options[4].text.en));
  q.options.forEach((o) => assert.ok(o.feedback.vi && o.feedback.en));
});

test('review card scale: 35 N at 1 cm per 10 N is 3,5 cm (3.5 in English)', () => {
  const card = steps.review.cards.find((c) => c.id === 'scale');
  assert.equal(35 / 10, 3.5); assert.equal(m.arrowLength(35, 10), 3.5);
  assert.ok(card.back.vi.includes('3,5 cm') && card.back.vi.includes('35 : 10 = 3,5'));
  assert.ok(card.back.en.includes('3.5 cm') && card.back.en.includes('35 ÷ 10 = 3.5'));
  const cards = steps.review.cards;
  assert.ok(cards.length >= 8); assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  cards.forEach((c) => assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id));
  const dbl = cards.find((c) => c.id === 'double');
  assert.ok(/extension doubles/.test(dbl.back.en) && /does not/.test(dbl.back.en));
});

test('the "double the load" teaching is true: extension 4 -> 8 cm doubles, length 12 -> 16 cm does not', () => {
  const callouts = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.equal(callouts.length, 3);
  const dbl = callouts.find((c) => /Twice the load/.test(c.text.en));
  assert.ok(dbl.text.en.includes('from 4 cm to 8 cm') && dbl.text.en.includes('from 12 cm to 16 cm'));
  assert.equal(m.stretch(200), 2 * m.stretch(100)); assert.equal(m.stretch(100), 4); assert.equal(m.stretch(200), 8);
  assert.equal(m.length(8, 100), 12); assert.equal(m.length(8, 200), 16);
  const ext = callouts.find((c) => /length of the loaded spring/.test(c.text.en));
  assert.ok(ext.text.en.includes('12 − 8 = 4 cm') && ext.text.vi.includes('12 − 8 = 4 cm'));
  const model = blocks.find((b) => b.type === 'callout' && b.kind === 'model');
  assert.ok(/proportional to the mass/.test(model.text.en) && /not too heavy/.test(model.text.en));
});

test('chain texts agree with the pictures: 20 N = 2 squares, 50 N = 5 squares, force meter reads 3 N, 0/2/4/6 cm', () => {
  const alts = JSON.stringify(blocks);
  assert.ok(alts.includes('20 N arrow is exactly 2 squares') && alts.includes('50 N arrow is exactly 5 squares'));
  assert.ok(alts.includes('20 N force is 2 squares long; 50 N is 5 squares'));
  assert.ok(alts.includes('The extensions are 0, 2, 4 and 6 cm'));
  assert.ok(alts.includes('This one reads 3 N'));
  assert.ok(alts.includes('The empty spring is 8 cm. With 100 g it is 12 cm. The extra 4 cm'));
});

/* ================= 4. wording, units, both languages ================= */
const bis = [];
const strays = [];
(function collect(o, where) {
  if (!o || typeof o !== 'object') return;
  if ('vi' in o || 'en' in o) { bis.push({ where, vi: o.vi, en: o.en }); return; }
  Object.keys(o).forEach((k) => {
    const v = o[k];
    if (typeof v === 'string' && k !== 'svg' && !['id', 'type', 'kind', 'bucket', 'widget', 'lesson', 'url', 'lang', 'source', 'verified', 'version'].includes(k)) strays.push(where + '.' + k);
    collect(v, where + '.' + k);
  });
})(lesson, ID);

test('every text has both vi and en (non-empty strings), no stray single-language strings, validator passes', () => {
  assert.ok(bis.length > 200, 'bilingual strings: ' + bis.length);
  bis.forEach((b) => {
    assert.ok(typeof b.vi === 'string' && b.vi.trim(), b.where + ' vi');
    assert.ok(typeof b.en === 'string' && b.en.trim(), b.where + ' en');
    if (b.vi.length > 25) assert.notEqual(b.vi, b.en, b.where + ' not translated');
  });
  same(strays, [], 'strings outside {vi, en}');
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
});

test('en has no Vietnamese letters, vi sentences are Vietnamese', () => {
  const viOnly = /[ăâêôơưđĂÂÊÔƠƯĐàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/;
  bis.forEach((b) => {
    assert.ok(!viOnly.test(b.en), b.where + ' en has Vietnamese letters: ' + b.en);
    if (b.vi.length > 25) assert.ok(viOnly.test(b.vi), b.where + ' vi has no Vietnamese letters: ' + b.vi);
  });
});

test('wording: Vietnamese uses a decimal comma, English a decimal point (text and picture labels)', () => {
  bis.forEach((b) => {
    assert.ok(!/\d\.\d/.test(b.vi), b.where + ' vi has a decimal point: ' + b.vi);
    assert.ok(!/\d,\d/.test(b.en), b.where + ' en has a decimal comma: ' + b.en);
  });
  assert.ok(bis.some((b) => /\d,\d/.test(b.vi)), 'there are decimal commas to check');
  assert.ok(bis.some((b) => /\d\.\d/.test(b.en)), 'there are decimal points to check');
  uniqueSvgs.forEach((svg) => {
    textsOf(svg, 'vi').concat(textsOf(svg, '')).forEach((t) => assert.ok(!/\d\.\d/.test(t), 'vi label ' + t));
    textsOf(svg, 'en').concat(textsOf(svg, '')).forEach((t) => assert.ok(!/\d,\d/.test(t), 'en label ' + t));
  });
  assert.ok(uniqueSvgs.some((s) => textsOf(s, 'vi').includes('15,4 cm')) && uniqueSvgs.some((s) => textsOf(s, 'en').includes('15.4 cm')));
  /* a Vietnamese label has an English twin, and vice versa */
  uniqueSvgs.forEach((svg) => assert.equal(textsOf(svg, 'vi').length, textsOf(svg, 'en').length, 'vi and en labels pair up'));
});

test('units: N for forces and cm for lengths are written next to the numbers in the numeric answers, options and pictures', () => {
  ['c-scale', 'c-dl', 'p-three'].forEach((id) => qOf(id).options.forEach((o) => assert.ok(/ cm/.test(o.text.vi) && / cm/.test(o.text.en), id + ' ' + o.text.en)));
  assert.ok(/ N/.test(qOf('p-arrow').prompt.en) && /N/.test(qOf('p-arrow').unit.en));
  assert.ok(/ cm/.test(qOf('p-arrow').prompt.en) && /cm/.test(qOf('p-arrow').prompt.vi));
  assert.ok(/ cm/.test(qOf('a-apple').prompt.en)); assert.equal(qOf('a-apple').unit.en, 'g');
  qOf('p-read').options.slice(0, 3).forEach((o) => assert.ok(/\d+ N/.test(o.text.en) && /\d+ N/.test(o.text.vi)));
  /* the lesson says what the unit of force is, and calls it newton */
  assert.ok(lesson.terms.some((t) => t.vi === 'niutơn (N)' && t.en === 'newton (N)'));
  assert.ok(steps.summary.keyPoints.some((k) => /newtons \(N\)/.test(k.text.en)));
  assert.ok(uniqueSvgs.some((s) => allText(s).includes('30 N')) && uniqueSvgs.some((s) => allText(s).includes('12 cm')));
});

test('lesson shape: id, 35 minutes, steps, terms, 4 videos (2 vi, 2 en) and a link to the friction lesson', () => {
  assert.equal(lesson.id, ID); assert.equal(lesson.minutes, 35);
  assert.equal(lesson.terms.length, 12);
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6); same(lesson.videos.map((v) => v.lang), ['vi', 'vi', 'vi', 'en', 'en']);
  lesson.videos.forEach((v) => require('./helpers').assertVideo(v));
  same(steps.summary.links.map((l) => l.lesson), ['p7-friction']);
  assert.ok(KL.lessons['p7-friction'] === undefined || KL.lessons['p7-friction'].id === 'p7-friction');
  assert.equal(steps.summary.keyPoints.length, 6);
});

/* ================= 5. explore tasks and the widget run in the fake DOM ================= */
test('explore tasks hang / double / limit / scale exist, are auto, and each is reported by ctx.done in widgets.js', () => {
  const tasks = steps.explore.tasks;
  same(tasks.map((t) => t.id), ['hang', 'double', 'limit', 'scale']);
  assert.equal(steps.explore.widget, WIDGET); assert.equal(typeof KL.widgets[WIDGET], 'function');
  tasks.forEach((t) => { assert.equal(t.auto, true, t.id); assert.ok(t.text.vi && t.text.en, t.id); });
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  const done = (src.match(/ctx\.done\('([^']+)'\)/g) || []).map((s) => s.match(/'([^']+)'/)[1]);
  same([...new Set(done)].sort(), ['double', 'hang', 'limit', 'scale']);
  assert.ok(/7th mass/.test(tasks[2].text.en) && /7/.test(tasks[2].text.vi));
});

const readout = (host, lang) => find(byRole(host, 'readout'), (x) => hasClass(x, 'wk-value')).map((v) => {
  const spans = v.childNodes.filter((c) => c.nodeType === 1);
  return (spans.find((c) => c.className === lang) || spans[0]).textContent;
});
const msgText = (host, lang) => { const bi = byRole(host, 'msg').childNodes[0]; const spans = bi.childNodes.filter((c) => c.nodeType === 1); return (spans.find((c) => c.className === lang) || spans[0]).textContent; };
const springOf = (host) => find(host, (x) => x.attrs['data-role'] === 'spring')[0];
const add = (host, n) => { for (let i = 0; i < (n == null ? 1 : n); i++) byRole(host, 'add').click(); };
const remove = (host, n) => { for (let i = 0; i < (n == null ? 1 : n); i++) byRole(host, 'remove').click(); };
const tableRows = (host) => find(byRole(host, 'table'), (x) => x.tagName === 'tr' && x.attrs['data-m'] !== undefined).map((tr) => ({ m: +tr.attrs['data-m'], cells: find(tr, (x) => x.tagName === 'td').map((td) => td.textContent) }));
const dMaxY = (el) => { const pts = el.attrs.d.match(/[ML]\s*[\d.]+,[\d.]+/g).map((p) => +p.replace(/[ML]\s*/, '').split(',')[1]); return [pts[0], pts[pts.length - 1]]; };

test('widget: mounts in spring mode, 0 masses, spring 8 cm (64 units), no task ticked, add enabled, remove disabled, "new spring" hidden', () => {
  const { host, done } = mount();
  assert.deepEqual(done, []);
  const sp = springOf(host);
  assert.equal(+sp.attrs['data-len-cm'], 8); assert.equal(+sp.attrs['data-len-px'], 64);
  const [y0, y1] = dMaxY(sp); assert.equal(y1 - y0, 64); assert.equal(y0, 44, 'zero of the ruler is the top of the spring');
  assert.equal(find(host, (x) => hasClass(x, 'mass')).length, 0);
  assert.equal(byRole(host, 'add').disabled, false); assert.equal(byRole(host, 'remove').disabled, true); assert.equal(byRole(host, 'new').style.display, 'none');
  assert.ok(readout(host, 'vi').includes('m = 0 g') && readout(host, 'vi').includes('l₀ = 8 cm') && readout(host, 'vi').includes('l = 8 cm'));
  assert.ok(readout(host, 'vi').includes('Δl = 8 − 8 = 0 cm'));
  assert.deepEqual(tableRows(host).map((r) => r.m), [0]);
  assert.deepEqual(tableRows(host)[0].cells, ['0', '8', '8', '0']);
  assert.equal(find(byRole(host, 'mode'), (x) => x.tagName === 'button').length, 2);
  assert.equal(springOf(host).attrs['data-role'], 'spring');
  assert.ok(/8 cm/.test(msgText(host, 'vi')) && /8 cm/.test(msgText(host, 'en')));
});

test('widget: adding 1..6 masses draws l = 8 + 2n cm (8 units per cm), dl = 2n, n mass discs, readout and table rows follow the model', () => {
  const { host, done } = mount();
  for (let n = 1; n <= 6; n++) {
    add(host);
    const l = 8 + 2 * n, dl = 2 * n, sp = springOf(host);
    assert.equal(+sp.attrs['data-len-cm'], l, n + ' masses'); assert.equal(+sp.attrs['data-len-px'], l * 8);
    const [y0, y1] = dMaxY(sp); close(y1 - y0, l * 8, 1e-6);
    assert.equal(find(host, (x) => hasClass(x, 'mass')).length, n);
    const lLine = byRole(host, 'l-line'); assert.equal(+lLine.attrs.y1, 44 + l * 8, 'red dashed line at the bottom of the spring'); assert.equal(+lLine.attrs.y1, y1);
    assert.equal(+byRole(host, 'l0-line').attrs.y1, 44 + 8 * 8);
    const dlLine = byRole(host, 'dl'); assert.equal(+dlLine.attrs['data-dl'], dl); assert.equal(+dlLine.attrs.y2 - +dlLine.attrs.y1, dl * 8);
    ['vi', 'en'].forEach((lg) => { const r = readout(host, lg); assert.ok(r.includes('m = ' + 50 * n + ' g')); assert.ok(r.includes('l = ' + l + ' cm')); assert.ok(r.includes('Δl = ' + l + ' − 8 = ' + dl + ' cm')); });
    const rows = tableRows(host);
    assert.equal(rows.length, n + 1);
    same(rows.map((r) => r.m), Array.from({ length: n + 1 }, (_, i) => 50 * i));
    rows.forEach((r) => same(r.cells, [String(r.m), '8', String(8 + r.m / 25), String(r.m / 25)]));
    assert.equal(byRole(host, 'remove').disabled, false);
  }
  assert.equal(byRole(host, 'add').disabled, false, '300 g: one more allowed (the 7th breaks it)');
  assert.deepEqual(done, ['hang', 'double'], 'no limit yet at 300 g');
  assert.ok(readout(host, 'vi').includes('l = 20 cm'));
});

test('widget: messages say what doubles (extension) and what does not (length); other counts say 2 cm per mass', () => {
  const { host } = mount();
  add(host);
  assert.ok(/Mỗi quả 50 g làm lò xo dãn thêm 2 cm/.test(msgText(host, 'vi')) && /Δl = 1 × 2 = 2 cm/.test(msgText(host, 'vi')));
  add(host);   // 100 g: double 50 g
  const vi = msgText(host, 'vi'), en = msgText(host, 'en');
  assert.ok(vi.includes('gấp đôi 50 g') && vi.includes('độ dãn 4 cm cũng gấp đôi 2 cm') && vi.includes('chiều dài 12 cm không gấp đôi 10 cm'), vi);
  assert.ok(en.includes('double 50 g') && en.includes('extension 4 cm is also double 2 cm') && en.includes('length 12 cm is not double 10 cm'), en);
  add(host);   // 150 g: 75 g is not a mass of the set
  assert.ok(/Δl = 3 × 2 = 6 cm/.test(msgText(host, 'vi')) && /3 masses give Δl = 3 × 2 = 6 cm/.test(msgText(host, 'en')));
  add(host);   // 200 g: double 100 g, 16 not double 12
  assert.ok(msgText(host, 'en').includes('extension 8 cm is also double 4 cm') && msgText(host, 'en').includes('length 16 cm is not double 12 cm'));
  add(host, 2);   // 300 g: double 150 g, 20 not double 14
  assert.ok(msgText(host, 'en').includes('extension 12 cm is also double 6 cm') && msgText(host, 'en').includes('length 20 cm is not double 14 cm'));
});

test('widget: removing masses goes back to 8 cm (spring back within the limit) and the table keeps the rows already seen', () => {
  const { host } = mount();
  add(host, 3); remove(host, 3);
  const sp = springOf(host);
  assert.equal(+sp.attrs['data-len-cm'], 8); assert.equal(find(host, (x) => hasClass(x, 'mass')).length, 0);
  assert.equal(byRole(host, 'remove').disabled, true);
  assert.ok(readout(host, 'vi').includes('Δl = 8 − 8 = 0 cm'));
  same(tableRows(host).map((r) => r.m), [0, 50, 100, 150]);
  remove(host);   // disabled, nothing happens
  assert.equal(+springOf(host).attrs['data-len-cm'], 8);
  add(host, 2); remove(host);
  assert.equal(+springOf(host).attrs['data-len-cm'], 10);
});

test('widget tasks: hang after the 1st mass, double after the 2nd (50 and 100 g), limit only on the 7th', () => {
  const { host, done } = mount();
  assert.deepEqual(done, []);
  add(host); assert.deepEqual(done, ['hang']);
  add(host); assert.deepEqual(done, ['hang', 'double']);
  add(host, 4);   // 300 g
  assert.ok(!done.includes('limit'), '300 g is within the limit');
  assert.ok(!done.includes('scale'));
  add(host);      // 350 g
  assert.deepEqual(done, ['hang', 'double', 'limit']);
});

test('widget tasks: "double" needs the masses seen as m and 2m; removing and re-adding keeps what was seen', () => {
  const { host, done } = mount();
  add(host); remove(host); assert.deepEqual(done, ['hang']);
  add(host); assert.deepEqual(done, ['hang'], 'only 50 g seen so far');
  add(host); assert.ok(done.includes('double'));
});

test('widget: the 7th mass (350 g) breaks the spring: red, 25 cm, "limit" ticked, add disabled, "new spring" shown, message explains', () => {
  const { host, done } = mount();
  add(host, 6);
  add(host);
  assert.ok(done.includes('limit'));
  const sp = springOf(host);
  assert.equal(+sp.attrs['data-len-cm'], 25); assert.equal(+sp.attrs['data-len-px'], 25 * 8); assert.equal(sp.attrs.stroke, '#dc2626', 'broken spring is red');
  const [y0, y1] = dMaxY(sp); close(y1 - y0, 200, 1e-6);
  assert.equal(find(host, (x) => hasClass(x, 'mass')).length, 7);
  assert.equal(byRole(host, 'add').disabled, true); assert.equal(byRole(host, 'new').style.display, '');
  assert.equal(+byRole(host, 'dl').attrs['data-dl'], 17);
  assert.equal(+byRole(host, 'l-line').attrs.y1, 44 + 25 * 8);
  assert.ok(readout(host, 'vi').includes('l = 25 cm') && readout(host, 'vi').includes('Δl = 25 − 8 = 17 cm'));
  assert.ok(msgText(host, 'vi').includes('Quá giới hạn') && msgText(host, 'vi').includes('350 g') && msgText(host, 'vi').includes('300 g'));
  assert.ok(msgText(host, 'en').includes('Past the limit') && msgText(host, 'en').includes('350 g') && msgText(host, 'en').includes('300 g'));
  assert.ok(find(host, (x) => x.tagName === 'text' && x.attrs.text === 'HỎNG').length === 1 || host.innerHTML.includes('HỎNG'), 'BROKEN label drawn');
  same(tableRows(host).map((r) => r.m), [0, 50, 100, 150, 200, 250, 300], 'the 350 g row is not recorded');
  byRole(host, 'add').click();   // disabled: nothing happens
  assert.equal(+springOf(host).attrs['data-len-cm'], 25);
});

test('widget: broken spring, masses removed one by one: stays longer, 11 cm when unloaded (not 8), message says so', () => {
  const { host } = mount();
  add(host, 7);
  remove(host);   // 300 g, still broken
  let sp = springOf(host);
  assert.equal(+sp.attrs['data-len-cm'], 23, '300 g on the broken spring: 8 + 12 + 3');
  remove(host, 6);
  sp = springOf(host);
  assert.equal(+sp.attrs['data-len-cm'], 11); assert.equal(sp.attrs.stroke, '#dc2626');
  assert.ok(+sp.attrs['data-len-cm'] > 8, 'it does not go back to 8 cm');
  assert.equal(find(host, (x) => hasClass(x, 'mass')).length, 0);
  assert.equal(byRole(host, 'new').style.display, '', 'still needs a new spring');
  assert.ok(readout(host, 'vi').includes('l = 11 cm') && readout(host, 'vi').includes('Δl = 11 − 8 = 3 cm'));
  assert.ok(msgText(host, 'vi').includes('Lò xo đã hỏng') && msgText(host, 'vi').includes('8 cm'));
  assert.ok(msgText(host, 'en').includes('The spring is broken') && msgText(host, 'en').includes('New spring'));
  assert.equal(byRole(host, 'add').disabled, true, 'a broken spring takes no more masses');
});

test('widget: "New spring" resets to 8 cm, no mass, not red, add enabled; one mass then gives 10 cm; "limit" stays ticked', () => {
  const { host, done } = mount();
  add(host, 7); remove(host, 7);
  byRole(host, 'new').click();
  let sp = springOf(host);
  assert.equal(+sp.attrs['data-len-cm'], 8); assert.notEqual(sp.attrs.stroke, '#dc2626'); assert.equal(byRole(host, 'add').disabled, false);
  assert.equal(byRole(host, 'new').style.display, 'none');
  add(host);
  sp = springOf(host);
  assert.equal(+sp.attrs['data-len-cm'], 10); assert.equal(find(host, (x) => hasClass(x, 'mass')).length, 1);
  assert.ok(readout(host, 'vi').includes('Δl = 10 − 8 = 2 cm'));
  assert.ok(done.includes('limit') && done.includes('hang') && done.includes('double'));
});

test('widget: broken at 350 g, "New spring" pressed at once (without removing masses) also resets', () => {
  const { host } = mount();
  add(host, 7); byRole(host, 'new').click();
  assert.equal(+springOf(host).attrs['data-len-cm'], 8); assert.equal(find(host, (x) => hasClass(x, 'mass')).length, 0);
  assert.ok(readout(host, 'vi').includes('m = 0 g'));
});

test('widget: arrow mode draws force / scale squares x 24 units, tail on the cart, pointing right, for all 18 force and scale choices', () => {
  const { host } = mount();
  press(host, 'mode', 'arrow');
  assert.equal(byRole(host, 'add').parentNode.parentNode.style.display, 'none', 'spring controls hidden');
  m.FORCES.forEach((F) => {
    press(host, 'force', F);
    m.SCALES.forEach((S) => {
      press(host, 'scale', S);
      const a = byRole(host, 'arrow');
      const want = F / S * 24;
      assert.equal(+a.attrs['data-n'], F); assert.equal(+a.attrs['data-scale'], S);
      close(+a.attrs['data-units'], F / S, 1e-9); close(+a.attrs['data-len'], want, 1e-6, F + ' N at ' + S);
      close(+a.attrs.x2 - +a.attrs.x1, want, 1e-6);
      const tail = byRole(host, 'tail');
      const shaft = find(host, (x) => x.tagName === 'path' && /Z$/.test(x.attrs.d || ''))[0];
      const tipX = +shaft.attrs.d.match(/^M([\d.]+),/)[1];
      close(tipX - +tail.attrs.cx, want, 1, F + ' N at ' + S + ' N per square, tip - tail');
      assert.ok(tipX <= 400, 'the arrow stays inside the picture');
      assert.equal(+tail.attrs.cx, +a.attrs.x1, 'tail is the point of application');
      const r = readout(host, 'vi')[0], re = readout(host, 'en')[0];
      assert.ok(r.includes(F + ' : ' + S + ' = ' + m.num(F / S, 'vi') + ' ô'), r);
      assert.ok(re.includes(F + ' ÷ ' + S + ' = ' + m.num(F / S, 'en') + ' squares'), re);
    });
  });
  /* the biggest arrow: 60 N at 5 N per square = 12 squares = 288 units */
  press(host, 'force', 60); press(host, 'scale', 5);
  assert.equal(+byRole(host, 'arrow').attrs['data-len'], 288);
});

test('widget: arrow mode decimals: 50 N at 20 N per square is 2,5 squares (2.5 in English); 10 N at 20 is 0,5', () => {
  const { host } = mount();
  press(host, 'mode', 'arrow'); press(host, 'force', 50); press(host, 'scale', 20);
  assert.ok(readout(host, 'vi')[0].includes('= 2,5 ô')); assert.ok(readout(host, 'en')[0].includes('= 2.5 squares'));
  assert.equal(+byRole(host, 'arrow').attrs['data-len'], 60);
  press(host, 'force', 10);
  assert.ok(readout(host, 'vi')[0].includes('= 0,5 ô')); assert.ok(readout(host, 'en')[0].includes('= 0.5 squares'));
  assert.equal(+byRole(host, 'arrow').attrs['data-len'], 12);
  assert.ok(msgText(host, 'vi').includes('10 N') && msgText(host, 'en').includes('10 N'), 'the message repeats the force in N');
});

test('widget: arrow mode doubling the force doubles the arrow; halving the scale doubles it too', () => {
  const { host } = mount();
  press(host, 'mode', 'arrow');
  press(host, 'force', 20); press(host, 'scale', 10);
  const l20 = +byRole(host, 'arrow').attrs['data-len'];
  press(host, 'force', 40);
  assert.equal(+byRole(host, 'arrow').attrs['data-len'], 2 * l20);
  press(host, 'scale', 5);
  assert.equal(+byRole(host, 'arrow').attrs['data-len'], 4 * l20);
});

test('widget tasks: "scale" ticks only when the SAME force is drawn at two scales; changing only the force does not', () => {
  const a = mount();
  press(a.host, 'mode', 'arrow');
  press(a.host, 'force', 20); press(a.host, 'force', 40); press(a.host, 'force', 60);
  assert.deepEqual(a.done, [], 'only forces changed');
  press(a.host, 'scale', 10);    // 60 N at 10 (default 30 N at 10 was the first)
  assert.deepEqual(a.done, [], '60 N at 10 only');
  press(a.host, 'scale', 5);
  assert.deepEqual(a.done, ['scale']);

  const b = mount();
  press(b.host, 'mode', 'arrow');
  press(b.host, 'scale', 10);    // 30 N at 10 pressed again: still one scale
  assert.deepEqual(b.done, []);
  press(b.host, 'scale', 20);    // 30 N at 10 and 20
  assert.deepEqual(b.done, ['scale']);
});

test('widget tasks: the full run - 3 masses -> 14 cm; 7 -> broken 25 cm; unload -> 11 cm; new spring + 1 mass -> 10 cm; 60 N at 5 N/box -> 288 units', () => {
  const { host, done } = mount();
  add(host, 3);
  assert.equal(+springOf(host).attrs['data-len-cm'], 14);
  add(host, 4);
  assert.equal(+springOf(host).attrs['data-len-cm'], 25);
  remove(host, 7);
  assert.equal(+springOf(host).attrs['data-len-cm'], 11);
  byRole(host, 'new').click(); add(host);
  assert.equal(+springOf(host).attrs['data-len-cm'], 10);
  press(host, 'mode', 'arrow'); press(host, 'force', 60); press(host, 'scale', 5);
  assert.equal(+byRole(host, 'arrow').attrs['data-len'], 288);
  press(host, 'scale', 10);
  assert.deepEqual(done.slice().sort(), ['double', 'hang', 'limit', 'scale']);
  assert.equal(done.length, 4);
});

test('widget: switching back to spring mode shows the spring controls and keeps the state', () => {
  const { host } = mount();
  add(host, 2);
  press(host, 'mode', 'arrow'); press(host, 'mode', 'spring');
  assert.equal(+springOf(host).attrs['data-len-cm'], 12);
  assert.ok(readout(host, 'vi').includes('m = 100 g'));
  assert.notEqual(byRole(host, 'add').parentNode.parentNode.style.display, 'none');
});

/* p9-mechanical-energy: pure model (g = 10), drawn energy bars (read back from the SVG strings), answers, wording rules, and the
 * slide widget run in a tiny fake DOM. Every expected value is worked out here from the physics, not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { load, ROOT } = require('./helpers');

const ID = 'p9-mechanical-energy', WIDGET = ID + '/slide';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const chains = blocks.filter((b) => b.type === 'chain');
const questions = [].concat(steps.practice.questions, steps.apply.questions, checks);
const qOf = (id) => questions.find((q) => q.id === id);
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' != ' + b + ' (+-' + eps + ')');
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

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
const ebars = (svg) => (svg.match(/<rect\b[^>]*>/g) || []).filter((t) => /\sclass="ebar ebar-/.test(t)).map((t) => ({
  kind: attr(t, 'class').replace('ebar ebar-', ''), j: +attr(t, 'data-j'), scale: +attr(t, 'data-scale'), x: +attr(t, 'x'), y: +attr(t, 'y'), w: +attr(t, 'width')
}));
const figAt = (where) => figures.find((f) => f.where === where).svg;
const ballFigures = figures.filter((f) => ebars(f.svg).some((b) => b.scale === 6 || b.scale === 4.8));
const ballEnergyRows = (svg) => {   // bars of one figure at the same height (y) belong to one position of the ball
  const rows = {};
  ebars(svg).filter((b) => b.scale === 6 || b.scale === 4.8).forEach((b) => { (rows[b.y] = rows[b.y] || []).push(b); });
  return Object.keys(rows).map(Number).sort((a, b) => a - b).map((y) => rows[y]);
};
const sum = (bars) => bars.reduce((s, b) => s + b.j, 0);

/* every bilingual { vi, en } in the lesson, and the labels drawn in the figures */
const bis = [];
(function collect(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.vi === 'string' && typeof o.en === 'string') { bis.push({ where, vi: o.vi, en: o.en }); return; }
  Object.keys(o).forEach((k) => { if (k !== 'svg') collect(o[k], where + '.' + k); });
})(lesson, ID);
const svgLabels = (svg, cls) => (svg.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || []).filter((t) => (attr(t.match(/^<text\b[^>]*>/)[0], 'class') || '') === cls).map((t) => t.replace(/<[^>]+>/g, ''));

/* ================= 1. the pure model ================= */
test('constants: g = 10, four equal steps, drawing scales', () => {
  assert.equal(m.G, 10);
  assert.equal(m.STEPS, 4);
  same(m.MASSES, [20, 30, 40]);
  same(m.HEIGHTS, [1, 2, 3, 4]);
  assert.equal(m.PX_PER_J, 0.2);
});

test('kinetic(m, v) = 1/2 m v^2', () => {
  assert.equal(m.kinetic(2, 3), 9);
  assert.equal(m.kinetic(1000, 10), 50000);
  assert.equal(m.kinetic(2000, 10), 100000);
  assert.equal(m.kinetic(1000, 20), 200000);
  assert.equal(m.kinetic(0.06, 20), 12);
  assert.equal(m.kinetic(40, 1), 20);
  assert.equal(m.kinetic(40, 3), 180);
  assert.equal(m.kinetic(150, 10), 7500);
  assert.equal(m.kinetic(0.5, 6), 9);
  assert.equal(m.kinetic(50, 4), 400);
  assert.equal(m.kinetic(5, 0), 0);
  assert.equal(m.kinetic(0, 7), 0);
});

test('potential(m, h) = 10 m h and weight(m) = 10 m', () => {
  assert.equal(m.potential(20, 2), 400);
  assert.equal(m.potential(40, 2), 800);
  assert.equal(m.potential(0.5, 5), 25);
  assert.equal(m.potential(0.5, 1.8), 9);
  assert.equal(m.potential(0.5, 3.2), 16);
  assert.equal(m.potential(1, 0.8), 8);
  assert.equal(m.potential(1, 0.2), 2);
  assert.equal(m.potential(2, 8), 160);
  assert.equal(m.potential(30, 2), 600);
  assert.equal(m.potential(40, 4), 1600);
  assert.equal(m.potential(40, 0), 0);
  assert.equal(m.weight(20), 200);
  assert.equal(m.weight(0.5), 5);
  /* potential energy is weight times height */
  [[20, 1], [30, 3], [40, 2.5]].forEach(([mass, h]) => assert.equal(m.potential(mass, h), m.weight(mass) * h));
});

test('speedAt(h0, h) = sqrt(2 * 10 * (h0 - h)) without friction, and it does not depend on the mass', () => {
  close(m.speedAt(2, 0), Math.sqrt(40), 0.005);          // 6,32
  assert.equal(m.speedAt(2, 0), 6.32);
  assert.equal(m.speedAt(1, 0), 4.47);
  assert.equal(m.speedAt(4, 0), 8.94);
  assert.equal(m.speedAt(5, 0), 10);                     // ball dropped from 5 m
  assert.equal(m.speedAt(5, 1.8), 8);
  assert.equal(m.speedAt(5, 3.2), 6);
  assert.equal(m.speedAt(0.2, 0), 2);                    // pendulum: 0,2 m higher than the lowest point
  assert.equal(m.speedAt(8, 0), 12.65);                  // coconut
  assert.equal(m.speedAt(3, 3), 0);
  assert.equal(m.speedAt(2, 3), 0, 'never above the start: no speed');
  [[1, 0], [2, 0.5], [4, 1]].forEach(([h0, h]) => close(m.speedAt(h0, h), Math.sqrt(20 * (h0 - h)), 0.005));
});

test('speedAt with friction is slower: v = sqrt(1,5 * 10 * drop) (a quarter of the energy becomes heat)', () => {
  assert.equal(m.speedAt(4, 0, true), 7.75);             // sqrt(60)
  assert.equal(m.speedAt(2, 0, true), 5.48);             // sqrt(30)
  [1, 2, 3, 4].forEach((h0) => assert.ok(m.speedAt(h0, 0, true) < m.speedAt(h0, 0, false), 'h0 = ' + h0));
  close(m.speedAt(4, 0, true) / m.speedAt(4, 0, false), Math.sqrt(0.75), 0.002);
});

test('heightAt: four equal steps down, clamped to 0..STEPS', () => {
  same([0, 1, 2, 3, 4].map((k) => m.heightAt(4, k)), [4, 3, 2, 1, 0]);
  same([0, 1, 2, 3, 4].map((k) => m.heightAt(2, k)), [2, 1.5, 1, 0.5, 0]);
  same([0, 1, 2, 3, 4].map((k) => m.heightAt(1, k)), [1, 0.75, 0.5, 0.25, 0]);
  assert.equal(m.heightAt(3, 9), 0);
  assert.equal(m.heightAt(3, -2), 3);
});

test('state without friction: Wd + Wt = 10 m h0 at every step, nothing becomes heat', () => {
  m.MASSES.forEach((mass) => m.HEIGHTS.forEach((h0) => {
    const w0 = 10 * mass * h0;
    for (let k = 0; k <= 4; k++) {
      const h = h0 * (4 - k) / 4, r = m.state(mass, h0, h, false), tag = mass + ' kg, ' + h0 + ' m, step ' + k;
      assert.equal(r.heat, 0, tag);
      close(r.wd + r.wt, w0, 0.011, tag);
      close(r.w, w0, 0.011, tag);
      close(r.wt, 10 * mass * h, 0.011, tag + ' Wt');
      close(r.wd, 10 * mass * (h0 - h), 0.011, tag + ' Wd');
      close(r.v, Math.sqrt(20 * (h0 - h)), 0.0051, tag + ' v');
      close(m.kinetic(mass, r.v), r.wd, 0.005 * mass * r.v + 0.011, tag + ' Wd = 1/2 m v^2');
    }
  }));
});

test('state without friction: the cases of the lesson', () => {
  const a = m.state(20, 1, 0, false);                    // widget case: 20 kg from 1 m
  assert.equal(a.v, 4.47); assert.equal(a.wd, 200); assert.equal(a.wt, 0);
  const b = m.state(20, 2, 0, false);                    // hook: 20 kg and 40 kg from 2 m
  const c = m.state(40, 2, 0, false);
  assert.equal(b.wd, 400); assert.equal(c.wd, 800);
  assert.equal(b.v, 6.32); assert.equal(c.v, b.v, 'same speed whatever the mass');
  const top = m.state(20, 2, 2, false);
  assert.equal(top.wt, 400); assert.equal(top.wd, 0); assert.equal(top.v, 0); assert.equal(top.w, 400);
  const ball = m.state(0.5, 5, 1.8, false);              // 0,5 kg ball dropped from 5 m, at 1,8 m
  assert.equal(ball.wt, 9); assert.equal(ball.wd, 16); assert.equal(ball.w, 25); assert.equal(ball.v, 8);
});

test('state with friction: Wd + Wt + heat = 10 m h0, and the heat grows as the body goes down', () => {
  m.MASSES.forEach((mass) => m.HEIGHTS.forEach((h0) => {
    const w0 = 10 * mass * h0;
    let prevHeat = -1;
    for (let k = 0; k <= 4; k++) {
      const h = h0 * (4 - k) / 4, r = m.state(mass, h0, h, true), tag = mass + ' kg, ' + h0 + ' m, step ' + k;
      close(r.wd + r.wt + r.heat, w0, 0.02, tag);
      close(r.heat, 0.25 * 10 * mass * (h0 - h), 0.011, tag + ' heat = a quarter of the PE lost');
      close(r.w, r.wt + r.wd, 0.011, tag + ' W = Wt + Wd');
      if (k === 0) { assert.equal(r.heat, 0, tag); assert.equal(r.wd, 0, tag); } else assert.ok(r.heat > prevHeat, tag + ' heat grows');
      if (k > 0) assert.ok(r.w < w0, tag + ' mechanical energy has dropped');
      assert.ok(r.wd < 10 * mass * (h0 - h) + 1e-9 || k === 0, tag + ' less Wd than without friction');
      prevHeat = r.heat;
    }
  }));
});

test('state with friction: the widget case 40 kg from 4 m, and the lesson cases', () => {
  const r = m.state(40, 4, 0, true);
  assert.equal(r.wt, 0); assert.equal(r.wd, 1200); assert.equal(r.heat, 400); assert.equal(r.w, 1200); assert.equal(r.v, 7.75);
  close(Math.sqrt(2 * r.wd / 40), r.v, 0.005, 'v from Wd');
  const s = m.state(20, 2, 0, true);                     // lesson figure: 300 J + 100 J of heat
  assert.equal(s.wd, 300); assert.equal(s.heat, 100);
  const lan = m.state(30, 2, 0, true);                   // apply question a-slide: 450 J of KE, 150 J of heat
  assert.equal(lan.wd, 450); assert.equal(lan.heat, 150);
  const mid = m.state(40, 4, 2, true);                   // half way down: PE lost 800 J = 600 + 200
  assert.equal(mid.wt, 800); assert.equal(mid.wd, 600); assert.equal(mid.heat, 200);
});

test('state clamps the height to 0..h0', () => {
  same(m.state(20, 2, -1, false), m.state(20, 2, 0, false));
  same(m.state(20, 2, 5, false), m.state(20, 2, 2, false));
});

test('doubling the speed gives 4 times the kinetic energy; doubling the mass 2 times; tripling the speed 9 times', () => {
  [[20, 3], [1000, 10], [0.5, 4], [40, 1.5]].forEach(([mass, v]) => {
    close(m.kinetic(mass, 2 * v) / m.kinetic(mass, v), 4, 1e-9, mass + ' kg, ' + v);
    close(m.kinetic(2 * mass, v) / m.kinetic(mass, v), 2, 1e-9);
    close(m.kinetic(mass, 3 * v) / m.kinetic(mass, v), 9, 1e-9);
    close(m.kinetic(mass, v / 2) / m.kinetic(mass, v), 0.25, 1e-9);
  });
  assert.equal(m.kinetic(1000, 20) / m.kinetic(1000, 10), 4);
});

test('on the slide: 4 times the height gives double the speed and 4 times the kinetic energy at the bottom', () => {
  m.MASSES.forEach((mass) => {
    const lo = m.state(mass, 1, 0, false), hi = m.state(mass, 4, 0, false);
    close(hi.v / lo.v, 2, 0.01, mass + ' kg speed ratio');
    close(hi.wd / lo.wd, 4, 1e-9, mass + ' kg KE ratio');
    const flo = m.state(mass, 1, 0, true), fhi = m.state(mass, 4, 0, true);
    close(fhi.v / flo.v, 2, 0.01, 'with friction too');
  });
});

test('num: decimal comma in Vietnamese, point in English, groups of three from 5 digits', () => {
  assert.equal(m.num(6.32, 'vi'), '6,32'); assert.equal(m.num(6.32, 'en'), '6.32');
  assert.equal(m.num(50000, 'vi'), '50 000'); assert.equal(m.num(200000, 'en'), '200 000');
  assert.equal(m.num(1600, 'vi'), '1600');
  assert.equal(m.num(0, 'vi'), '0'); assert.equal(m.num(7.5, 'vi'), '7,5');
  assert.equal(m.num(-1.5, 'en'), '-1.5');
  assert.equal(m.round2(1.005 + 1e-9), 1.01); assert.equal(m.round2(2), 2);
});

/* ================= 2. lesson content ================= */
test('the lesson validates and has the expected shape', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, ID);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(steps.explore.widget, WIDGET);
  assert.equal(typeof KL.widgets[WIDGET], 'function');
  same(steps.explore.tasks.map((t) => t.id), ['bottom', 'mass', 'double', 'friction']);
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true, t.id));
  same(checks.map((q) => q.id), ['c-speed', 'c-ball']);
  assert.equal(steps.practice.questions.length, 7);
  assert.equal(steps.apply.questions.length, 5);
});

test('every energy bar is drawn with width = data-j x data-scale', () => {
  let n = 0;
  figures.forEach((f) => ebars(f.svg).forEach((b) => {
    n++;
    assert.ok(['wt', 'wd', 'heat'].includes(b.kind), f.where + ' kind ' + b.kind);
    assert.ok(b.scale > 0 && b.j > 0, f.where);
    close(b.w, b.j * b.scale, 0.011, f.where + ' bar of ' + b.j + ' J');
  }));
  assert.ok(n >= 40, 'many bars were checked: ' + n);
});

test('cars: kinetic energy bars follow 1/2 m v^2 and the ratios 2 and 4', () => {
  const [sameSpeed, doubleSpeed] = [chains[0].items[2].svg, chains[0].items[3].svg].map(ebars);
  same(sameSpeed.map((b) => b.j), [m.kinetic(1000, 10), m.kinetic(2000, 10)]);
  same(doubleSpeed.map((b) => b.j), [m.kinetic(1000, 10), m.kinetic(1000, 20)]);
  same([sameSpeed, doubleSpeed].map((bs) => bs.map((b) => b.kind)), [['wd', 'wd'], ['wd', 'wd']]);
  close(sameSpeed[1].w / sameSpeed[0].w, 2, 1e-9, 'twice the mass: bar twice as long');
  close(doubleSpeed[1].w / doubleSpeed[0].w, 4, 1e-9, 'twice the speed: bar four times as long');
});

test('falling ball (0,5 kg from 5 m): at 5 m, 1,8 m and 0 m the bars add up to the same 25 J', () => {
  assert.ok(ballFigures.length >= 4, 'ball figures: ' + ballFigures.length);
  const expected = [[5, 25, 0], [1.8, 9, 16], [0, 0, 25]].map(([h, wt, wd]) => {
    assert.equal(m.potential(0.5, h), wt); assert.equal(m.kinetic(0.5, m.speedAt(5, h)), wd);
    return [wt, wd];
  });
  ballFigures.forEach((f) => {
    const rows = ballEnergyRows(f.svg);
    assert.equal(rows.length, 3, f.where + ' three positions');
    rows.forEach((row, i) => {
      assert.equal(sum(row), 25, f.where + ' row ' + i + ' adds to 25 J');
      const wt = sum(row.filter((b) => b.kind === 'wt')), wd = sum(row.filter((b) => b.kind === 'wd'));
      same([wt, wd], expected[i], f.where + ' row ' + i);
      assert.equal(sum(row.map((b) => ({ j: b.w / b.scale }))), 25, f.where + ' drawn lengths add to 25 J');
    });
    /* Wt bar starts at the left edge, Wd bar continues exactly where Wt ends */
    rows.forEach((row) => { const wt = row.find((b) => b.kind === 'wt'), wd = row.find((b) => b.kind === 'wd'); if (wt && wd) close(wd.x, wt.x + wt.w, 0.011, f.where + ' Wd continues Wt'); });
  });
});

test('pendulum (1 kg, string 1 m, 0,2 m higher at the ends): 2 J of Wt at each end, 2 J of Wd at the bottom', () => {
  const rise = 1 - Math.cos(36.87 * Math.PI / 180);
  close(rise, 0.2, 0.0005);
  const bars = ebars(chains[2].items[1].svg);
  same(bars.map((b) => b.kind), ['wt', 'wd', 'wt']);
  same(bars.map((b) => b.j), [m.potential(1, 0.2), m.kinetic(1, m.speedAt(0.2, 0)), m.potential(1, 0.2)]);
  same(bars.map((b) => b.j), [2, 2, 2]);
  bars.forEach((b) => assert.equal(b.scale, 40));
  assert.equal(m.speedAt(0.2, 0), 2);
});

test('slide figures (20 kg from 2 m): 400 J at the top, 400 J of Wd without friction, 300 J + 100 J of heat with friction', () => {
  const bars = ebars(chains[3].items[0].svg);
  same(bars.map((b) => [b.kind, b.j]), [['wt', 400], ['wd', 400], ['wd', 300], ['heat', 100]]);
  assert.equal(bars[0].j, m.potential(20, 2));
  assert.equal(bars[1].j, m.state(20, 2, 0, false).wd);
  const f = m.state(20, 2, 0, true);
  assert.equal(bars[2].j, f.wd); assert.equal(bars[3].j, f.heat);
  assert.equal(bars[2].j + bars[3].j, bars[0].j, 'Wd + heat = W at the top');
  close(bars[3].x, bars[2].x + bars[2].w, 0.011, 'the heat bar continues the Wd bar');
  /* the summary picture shows the same friction slide */
  const sf = ebars(figAt('steps.summary.figure')).filter((b) => b.scale === 0.5);
  same(sf.map((b) => [b.kind, b.j]), [['wd', 300], ['heat', 100]]);
});

test('hook figure and reveal: same speed 6,32 m/s for 20 kg and 40 kg; Wt 400 J and 800 J', () => {
  assert.equal(steps.hook.answer, 2);
  assert.equal(steps.hook.options.length, 3);
  assert.equal(m.speedAt(2, 0), 6.32);
  assert.equal(m.potential(20, 2), 400); assert.equal(m.potential(40, 2), 800);
  assert.match(steps.hook.reveal.vi, /6,32 m\/s/); assert.match(steps.hook.reveal.en, /6\.32 m\/s/);
  assert.match(steps.hook.reveal.vi, /800 J so với 400 J/); assert.match(steps.hook.reveal.en, /800 J against 400 J/);
});

/* ---------- answers ---------- */
test('every mcq has exactly one correct option (practice, apply, checks)', () => {
  const mcqs = questions.filter((q) => q.type === 'mcq');
  assert.equal(mcqs.length, 10);
  mcqs.forEach((q) => assert.equal(q.options.filter((o) => o.correct).length, 1, q.id));
});

test('classify and order questions are consistent', () => {
  const sort = qOf('p-sort');
  const buckets = sort.buckets.map((b) => b.id);
  same(buckets, ['kinetic', 'potential', 'both', 'none']);
  sort.items.forEach((it) => assert.ok(buckets.includes(it.bucket), it.text.en));
  /* (moving?, above the ground?) -> bucket, from the physics */
  const moving = { 'A bike riding along a flat road': [1, 0], 'A ball rolling across the yard': [1, 0], 'An apple hanging on a branch': [0, 1], 'Still water in a lake up a mountain': [0, 1],
    'A plane in flight': [1, 1], 'A ball flying upwards': [1, 1], 'A book lying still on the floor': [0, 0] };
  sort.items.forEach((it) => {
    const [mv, hi] = moving[it.text.en];
    assert.equal(it.bucket, mv && hi ? 'both' : mv ? 'kinetic' : hi ? 'potential' : 'none', it.text.en);
  });
  assert.equal(sort.items.length, 7);
  /* order: smallest to biggest kinetic energy, as listed */
  const ord = qOf('p-order');
  const ke = [m.kinetic(0.06, 20), m.kinetic(40, 1), m.kinetic(40, 3), m.kinetic(150, 10)];
  same(ke, [12, 20, 180, 7500]);
  assert.ok(ke.every((x, i) => i === 0 || x > ke[i - 1]));
  assert.equal(ord.items.length, 4);
  assert.match(ord.items[0].text.en, /0\.06 kg ball.*20 m\/s/); assert.match(ord.items[1].text.en, /40 kg.*1 m\/s/);
  assert.match(ord.items[2].text.en, /40 kg.*3 m\/s/); assert.match(ord.items[3].text.en, /150 kg.*10 m\/s/);
  assert.match(ord.explain.en, /12 J < 20 J < 180 J < 7500 J/);
});

test('numeric answers are right: p-coconut 160 J, a-slide 150 J', () => {
  const nums = questions.filter((q) => q.type === 'numeric');
  same(nums.map((q) => q.id), ['p-coconut', 'a-slide']);
  const coconut = qOf('p-coconut');                      // 2 kg from 8 m: KE at the ground = Wt at the top, checked two ways
  assert.equal(coconut.answer, m.potential(2, 8));
  assert.equal(coconut.answer, 160);
  close(0.5 * 2 * Math.pow(Math.sqrt(2 * 10 * 8), 2), 160, 1e-9, 'via the speed');
  const slide = qOf('a-slide');                          // 30 kg, 2 m, 450 J left: heat = 600 - 450
  assert.equal(slide.answer, m.potential(30, 2) - 450);
  assert.equal(slide.answer, 150);
  assert.equal(slide.answer, m.state(30, 2, 0, true).heat, 'matches the widget model with friction');
  nums.forEach((q) => {
    assert.ok(q.tolerance > 0 && q.tolerance < 1, q.id);
    q.commonErrors.forEach((e) => assert.ok(Math.abs(e.value - q.answer) > q.tolerance, q.id + ' wrong value ' + e.value + ' is not accepted'));
    assert.match(q.explain.vi, new RegExp(String(q.answer) + ' J')); assert.match(q.explain.en, new RegExp(String(q.answer) + ' J'));
  });
  /* the wrong values the feedback explains */
  same(coconut.commonErrors.map((e) => e.value), [16, 80, 8, 0]);
  assert.equal(2 * 8, 16); assert.equal(10 * 8, 80);
  same(slide.commonErrors.map((e) => e.value), [600, 15, 1050, 0]);
  assert.equal(m.potential(30, 2), 600); assert.equal(600 + 450, 1050);
});

test('mcq answers match the physics', () => {
  const right = (id) => qOf(id).options.find((o) => o.correct).text.en;
  assert.equal(m.kinetic(1, 10) / m.kinetic(1, 20), 0.25);                         // p-slower: a quarter
  assert.match(right('p-slower'), /quarter/);
  assert.equal(m.kinetic(50, 4), 400);                                             // p-error: 400 J, he forgot to square
  assert.match(right('p-error'), /square v.*400 J/);
  assert.equal(m.kinetic(1, 30) / m.kinetic(1, 10), 9);                            // c-speed
  assert.equal(right('c-speed'), '9 times');
  const wt = m.potential(0.5, 3.2), wd = m.potential(0.5, 5) - wt;                 // c-ball: 16 J of Wt, so Wd = 25 - 16
  assert.equal(wt, 16); assert.equal(wd, 9);
  assert.equal(right('c-ball'), wd + ' J');
  assert.equal(m.kinetic(0.5, m.speedAt(5, 3.2)), wd, 'and the speed 6 m/s the feedback quotes');
  assert.match(qOf('c-ball').options.find((o) => o.correct).feedback.en, /6 m\/s/);
  const v = 36 / 3.6;                                                              // a-kmh
  assert.equal(v, 10);
  assert.equal(right('a-kmh'), m.num(m.kinetic(1000, v), 'en') + ' J');
  const texts = qOf('a-kmh').options.map((o) => o.text.en);
  assert.ok(texts.includes(m.num(m.kinetic(1000, 36), 'en') + ' J'), '648 000 J = forgetting to convert');
  assert.ok(texts.includes('18 000 J') && 0.5 * 1000 * 36 === 18000, '18 000 J = unit and square both forgotten');
  assert.match(right('a-brake'), /KE is four times/);                              // twice the speed, four times the energy
  assert.match(right('p-swing-up'), /As high as/);
});

test('numbers quoted in review cards and callouts', () => {
  const card = (id) => steps.review.cards.find((c) => c.id === id);
  assert.equal(m.potential(1, 0.8), 8);                                           // book: 8 J from the floor, 0 J from the table top
  assert.match(card('zero-level').front.en, /8 J or 0 J/);
  assert.match(card('zero-level').back.en, /h = 0\.8 m/);
  assert.match(card('speed-units').back.en, /36 km\/h = 10 m\/s/);
  assert.match(card('double-speed').back.en, /Four times.*2² = 4/);
  assert.match(blocks[blocks.length - 2].text.en, /1 J of every 4 J/);             // model callout: a quarter turns into heat
  assert.equal(m.LOSS, 0.25);
  const lost = m.potential(20, 2) - m.potential(20, 0);                          // 400 J of PE lost on the slide, 100 J of it heat
  assert.equal(m.state(20, 2, 0, true).heat * 4, lost);
});

test('safety: a warning callout about dropping balls at home', () => {
  const w = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(w.length, 1);
  assert.match(w[0].text.en, /soft ball/); assert.match(w[0].text.en, /parent/);
  assert.match(w[0].text.vi, /bóng mềm/); assert.match(w[0].text.vi, /bố mẹ/);
});

test('wording: Vietnamese uses a decimal comma, English a decimal point', () => {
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
  assert.ok(figures.some((f) => svgLabels(f.svg, 'vi').some((t) => /\d,\d/.test(t))), 'the ball figure says 1,8 m');
  assert.ok(figures.some((f) => svgLabels(f.svg, 'en').some((t) => /\d\.\d/.test(t))), 'and 1.8 m');
  assert.ok(bis.every((b) => b.vi.trim() && b.en.trim()), 'no empty text');
});

/* ================= 3. the widget, run in the fake DOM ================= */
const bars = (host) => find(host, (x) => x.tagName === 'rect' && hasClass(x, 'ebar')).map((x) => ({ kind: x.className.replace('ebar ebar-', ''), j: +x.attrs['data-j'], w: +x.attrs.width }));
const readout = (host, lang) => find(byRole(host, 'readout'), (x) => hasClass(x, 'wk-value')).map((v) => {   // text of one language (a text that is the same in both is a plain span)
  const spans = v.childNodes.filter((c) => c.nodeType === 1 && c.className !== 'me9-key');
  return (spans.find((c) => c.className === lang) || spans[0]).textContent;
});
const stepDown = (host, n) => { for (let i = 0; i < (n == null ? 4 : n); i++) byRole(host, 'step').click(); };

test('widget: mounts with 20 kg, 2 m, friction off, at the top; no task is done yet', () => {
  const { host, done } = mount(ID, WIDGET);
  assert.deepEqual(done, []);
  assert.equal(find(host, (x) => x.tagName === 'svg').length, 1);
  assert.equal(find(byRole(host, 'mass'), (x) => x.tagName === 'button').length, 3);
  assert.equal(find(byRole(host, 'height'), (x) => x.tagName === 'button').length, 4);
  assert.equal(find(byRole(host, 'friction'), (x) => x.tagName === 'button').length, 2);
  const pressed = (role) => find(byRole(host, role), (x) => x.attrs['aria-pressed'] === 'true').map((x) => x.attrs['data-value']);
  same([pressed('mass'), pressed('height'), pressed('friction')], [['20'], ['2'], ['false']]);
  /* at the top: Wt = 400 J, Wd = 0 (no bar), dashed frame = 400 J */
  assert.ok(readout(host, 'vi').includes('Wt = 10 · 20 · 2 = 400 J'));
  assert.ok(readout(host, 'en').includes('PE = 10 × 20 × 2 = 400 J'));
  assert.ok(readout(host, 'vi').includes('v = 0 m/s'));
  const frame = find(host, (x) => x.attrs['data-role'] === 'w0')[0];
  assert.equal(+frame.attrs['data-j'], 400);
  close(+frame.attrs.width, 400 * 0.2, 1e-9);
  assert.equal(byRole(host, 'step').disabled, false);
});

test('widget: stepping down without friction keeps Wd + Wt = 10 m h0; the bars are drawn at 0,2 per J', () => {
  const { host } = mount(ID, WIDGET);
  for (let k = 1; k <= 4; k++) {
    byRole(host, 'step').click();
    const h = 2 * (4 - k) / 4, wt = 10 * 20 * h, wd = 400 - wt;
    const bs = bars(host);
    bs.forEach((b) => close(b.w, b.j * 0.2, 0.011, 'step ' + k));
    /* four bars: Wt, Wd, and the W bar made of a Wt part and a Wd part (zero-length bars are still drawn, with data-j 0) */
    const get = (kind) => bs.filter((b) => b.kind === kind).map((b) => b.j);
    same(get('wt'), [wt], 'Wt bar at step ' + k); same(get('w-wt'), [wt], 'Wt part of W at step ' + k);
    same(get('wd'), [wd], 'Wd bar at step ' + k); same(get('w-wd'), [wd], 'Wd part of W at step ' + k);
    close(wt + wd, 400, 1e-9);
    assert.equal(get('heat').length, 0, 'no heat without friction');
    same(get('w-wt').concat(get('w-wd')).reduce((a, b) => a + b, 0), 400, 'W bar adds to 400 J');
    const dashed = find(host, (x) => x.attrs['data-role'] === 'w0')[0];
    assert.equal(+dashed.attrs['data-j'], 400, 'the dashed frame stays 400 J');
  }
  assert.equal(byRole(host, 'step').disabled, true, 'at the bottom the step button is disabled');
  assert.ok(readout(host, 'vi').includes('v = 6,32 m/s')); assert.ok(readout(host, 'en').includes('v = 6.32 m/s'));
  assert.ok(readout(host, 'vi').includes('Wđ = 400 J')); assert.ok(readout(host, 'en').includes('KE = 400 J'));
  byRole(host, 'reset').click();
  assert.equal(byRole(host, 'step').disabled, false);
  assert.ok(readout(host, 'vi').includes('v = 0 m/s'));
});

test('widget: 40 kg from 4 m with friction shows Wd 1200 J, heat 400 J, v 7,75 m/s at the bottom', () => {
  const { host } = mount(ID, WIDGET);
  press(host, 'mass', 40); press(host, 'height', 4); press(host, 'friction', true);
  stepDown(host);
  assert.ok(readout(host, 'vi').includes('Wđ = 1200 J')); assert.ok(readout(host, 'en').includes('KE = 1200 J'));
  assert.ok(readout(host, 'vi').includes('Nhiệt: 400 J')); assert.ok(readout(host, 'en').includes('Heat: 400 J'));
  assert.ok(readout(host, 'vi').includes('v = 7,75 m/s')); assert.ok(readout(host, 'en').includes('v = 7.75 m/s'));
  const wBar = bars(host).filter((b) => b.kind === 'w-wt' || b.kind === 'w-wd').reduce((a, b) => a + b.j, 0);
  assert.equal(wBar + 400, 1600, 'W bar (Wt + Wd) plus the heat = 1600 J');
  const heat = bars(host).filter((b) => b.kind === 'heat');
  same(heat.map((b) => b.j), [400]);
  close(heat[0].w, 80, 0.011);
  /* all of Wd + heat = 1600 J = the dashed frame */
  const frame = find(host, (x) => x.attrs['data-role'] === 'w0')[0];
  assert.equal(+frame.attrs['data-j'], 1600);
  /* heat grows down the slide */
  const heats = [];
  byRole(host, 'reset').click();
  for (let k = 1; k <= 4; k++) { byRole(host, 'step').click(); heats.push((bars(host).find((b) => b.kind === 'heat') || { j: 0 }).j); }
  same(heats, [100, 200, 300, 400]);
});

test('widget: pressing a setting button puts the child back at the top', () => {
  const { host } = mount(ID, WIDGET);
  stepDown(host, 2);
  assert.ok(!readout(host, 'vi').includes('v = 0 m/s'));
  press(host, 'mass', 30);
  assert.ok(readout(host, 'vi').includes('v = 0 m/s'));
  assert.ok(readout(host, 'vi').includes('Wt = 10 · 30 · 2 = 600 J'));
});

test('widget tasks: nothing is ticked before the bottom is reached, then bottom / mass / double / friction one by one', () => {
  const { host, done } = mount(ID, WIDGET);
  stepDown(host, 3);
  assert.deepEqual(done, [], 'three steps are not the bottom');
  stepDown(host, 1);
  assert.deepEqual(done, ['bottom']);                    // 20 kg, 2 m, no friction
  press(host, 'mass', 40); stepDown(host);
  assert.deepEqual(done, ['bottom', 'mass']);            // same height, other mass
  press(host, 'height', 1); stepDown(host);
  assert.ok(!done.includes('double'), '1 m and 2 m are not a factor of 4');
  press(host, 'height', 4); stepDown(host);
  assert.ok(done.includes('double'), '1 m and 4 m: speed doubles');
  assert.ok(!done.includes('friction'));
  press(host, 'friction', true); stepDown(host);
  assert.ok(done.includes('friction'));
  assert.equal(done.length, 4);
});

test('widget tasks: with friction on, only "friction" is ticked; a different mass at another height does not tick "mass"', () => {
  const a = mount(ID, WIDGET);
  press(a.host, 'friction', true); stepDown(a.host);
  assert.deepEqual(a.done, ['friction']);
  const b = mount(ID, WIDGET);
  stepDown(b.host);
  press(b.host, 'mass', 40); press(b.host, 'height', 3); stepDown(b.host);
  assert.deepEqual(b.done, ['bottom'], 'mass changed together with the height: not a fair test');
  /* friction on and off are different settings: no "mass" from mixing them */
  const c = mount(ID, WIDGET);
  stepDown(c.host);
  press(c.host, 'mass', 40); press(c.host, 'friction', true); stepDown(c.host);
  assert.deepEqual(c.done, ['bottom', 'friction']);
});

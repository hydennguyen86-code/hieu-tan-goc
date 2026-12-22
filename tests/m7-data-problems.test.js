/* m7-data-problems (T7-TK-3): the pure model, every chart measured from its SVG (bar heights against the axis start,
 * sector angles from the path, the 110% overlap), every answer recomputed from the question text, the SGK wording
 * (no "phải bắt đầu từ 0"), and the bench driven in a small fake DOM. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-data-problems', WIDGET = ID + '/data-check';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const questions = [...steps.practice.questions, ...steps.apply.questions];
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const qOf = (id) => questions.concat(checks).find((q) => q.id === id);
const plain = (a) => JSON.parse(JSON.stringify(a));
const correct = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id); return c[0]; };
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps || 0.05), (msg || '') + ': ' + a + ' vs ' + b);

function allFigures() {
  const out = [];
  const add = (where, f) => { if (f && typeof f.svg === 'string') out.push({ where, svg: f.svg }); };
  add('hook', steps.hook.figure);
  blocks.forEach((b, i) => {
    if (b.type === 'chain') b.items.forEach((it, j) => add('why' + i + '.' + j, it));
    if (b.type === 'figure') add('why' + i, b);
    if (b.type === 'check') add('why' + i + ' check', b.question.figure);
  });
  add('summary', steps.summary.figure);
  steps.summary.keyPoints.forEach((k, i) => add('key' + i, k));
  questions.forEach((q) => add(q.id, q.figure));
  return out;
}
const textsOf = (svg, cls) => [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].filter((x) => !cls || x[1].includes('class="' + cls + '"')).map((x) => x[2]);
function bars(svg) {
  return [...svg.matchAll(/<rect class="bar" data-v="([\d.]+)" data-from="([\d.]+)" x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="([\d.]+)"/g)]
    .map((x) => ({ v: +x[1], from: +x[2], y: +x[3], h: +x[4] }));
}
function bearing(cx, cy, x, y) { let a = Math.atan2(x - cx, cy - y) * 180 / Math.PI; if (a < 0) a += 360; return a; }
function sectors(svg, cls) {
  const re = new RegExp('<path class="' + (cls || 'slice') + '"[^>]* d="M([\\d.]+),([\\d.]+) L([\\d.]+),([\\d.]+) A([\\d.]+),[\\d.]+ 0 (\\d) 1 ([\\d.]+),([\\d.]+) Z"', 'g');
  return [...svg.matchAll(re)].map((x) => {
    const [cx, cy, x0, y0, r, large, x1, y1] = x.slice(1, 9).map(Number);
    let span = bearing(cx, cy, x1, y1) - bearing(cx, cy, x0, y0);
    if (span <= 0) span += 360;
    near(Math.hypot(x0 - cx, y0 - cy), r, 0.05, 'start on circle'); near(Math.hypot(x1 - cx, y1 - cy), r, 0.05, 'end on circle');
    assert.equal(large, span > 180 ? 1 : 0, 'large-arc flag');
    const pct = /data-pct="([\d.]+)"/.exec(x[0]);
    return { pct: pct ? +pct[1] : null, span, from: bearing(cx, cy, x0, y0) };
  });
}

test('model: numbers and data', () => {
  assert.equal(m.num(7.8), '7,8'); assert.equal(m.num(7.8, 'en'), '7.8'); assert.equal(m.num(-10), '−10');
  assert.equal(m.looks(98, 100, 96), 2); near(m.looks(98, 100, 0), 100 / 98, 1e-9);
  assert.equal(m.looks(7.8, 8, 7.6), 2); assert.equal(m.looks(95, 98, 94), 4); assert.equal(m.looks(52, 56, 50), 3);
  assert.deepEqual(plain(m.badCounts(m.DATA.loans.values)), [2]);
  assert.equal(m.sum(m.DATA.hobbies.pcts), 110);
  const sl = m.slices([35, 30, 25, 20], 'true');
  assert.equal(sl.over, 36, '10% too much = 36°');
  assert.equal(m.slices([40, 30, 25, 10], 'scaled').list.reduce((a, x) => a + x.deg, 0).toFixed(1), '360.0');
});

test('figures: every bar is (value − axis start) × unit tall and stands on the axis', () => {
  let n = 0;
  allFigures().forEach(({ where, svg }) => bars(svg).forEach((b, i, all) => {
    n++;
    const base = b.y + b.h;
    if (i) near(base, all[0].y + all[0].h, 0.02, where + ' same base');
    if (i) near(b.h / all[0].h, (b.v - b.from) / (all[0].v - all[0].from), 0.01, where + ' ratio');
  }));
  assert.ok(n >= 10, 'bars checked ' + n);
  const hook = bars(steps.hook.figure.svg);
  assert.deepEqual(hook.map((b) => [b.v, b.from]), [[98, 96], [100, 96]]);
  near(hook[1].h / hook[0].h, 2, 0.001, 'hook: T2 looks twice as tall');
  ['T1: 98', 'T2: 100'].forEach((t) => assert.ok(textsOf(steps.hook.figure.svg).includes(t), t));
  ['96', '98', '100'].forEach((t) => assert.ok(textsOf(steps.hook.figure.svg).includes(t), 'tick ' + t));
  const cut = bars(blocks[2].items[0].svg), zero = bars(blocks[2].items[1].svg);
  near(cut[1].h / cut[0].h, 2, 0.001, '7.6 axis: twice'); near(zero[1].h / zero[0].h, 8 / 7.8, 0.001, '0 axis: nearly equal');
  const axisQ = bars(qOf('p-axis-zero').figure.svg);
  assert.deepEqual(axisQ.map((b) => [b.v, b.from]), [[90, 85], [95, 85]]);
  near(axisQ[1].h / axisQ[0].h, 2, 0.001, 'p-axis-zero: Y looks twice as tall');
  const bat = bars(qOf('a-battery').figure.svg);
  near(bat[1].h / bat[0].h, 4, 0.001, 'battery: 4 times');
});

test('figures: sectors span pct × 3,6° (or pct : total × 360° for the scaled illustration); 110% overlap is 36°', () => {
  const hob = blocks[0].items[1].svg, sh = sectors(hob);
  assert.deepEqual(sh.map((s) => s.pct), [35, 30, 25, 20]);
  sh.slice(0, 3).forEach((s) => near(s.span, s.pct * 3.6, 0.1, 'hobbies ' + s.pct));
  near(sh[3].span, 360 - 324, 0.1, 'the last slice is cut at 360°');
  const over = sectors(hob, 'over');
  assert.equal(over.length, 1); near(over[0].span, 36, 0.1, 'overlap'); near(over[0].from, 0, 0.1);
  assert.ok(textsOf(hob).includes('Tổng 110% ≠ 100%'));
  const bus = sectors(qOf('p-walkers').figure.svg);
  assert.deepEqual(bus.map((s) => Math.round(s.span)), [180, 90, 90]);
  assert.ok(!qOf('p-walkers').figure.svg.includes('>10<') && !qOf('p-walkers').figure.svg.includes('Đi bộ 25%'), 'no answer in the picture');
  const sub = sectors(qOf('p-pie-105').figure.svg);
  sub.forEach((s) => near(s.span, s.pct / 105 * 360, 0.1, 'scaled ' + s.pct));
  assert.ok(!/105|Tổng/.test(qOf('p-pie-105').figure.svg), 'the illustration does not give the total');
  const valid = sectors(steps.summary.keyPoints[0].svg);
  near(valid.reduce((a, s) => a + s.span, 0), 360, 0.2); assert.ok(textsOf(steps.summary.keyPoints[0].svg).includes('Tổng 100% ✓'));
});

test('figures: line chart points and number format', () => {
  const svg = qOf('p-electric').figure.svg, g = m.frame({ from: 0, to: 350, ticks: [0, 100, 200, 300], h: 290, top: 80, base: 220 });
  const pts = [...svg.matchAll(/class="pt" data-v="(\d+)" data-i="(\d)" cx="[\d.]+" cy="([\d.]+)"/g)];
  assert.deepEqual(pts.map((p) => +p[1]), [180, 210, 260, 310]);
  pts.forEach((p) => near(g.base - +p[3], +p[1] * g.unit, 0.02, 'height'));
  allFigures().forEach(({ where, svg: s }) => {
    textsOf(s, 'en').forEach((t) => assert.doesNotMatch(t, /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i, where + ' en: ' + t));
    textsOf(s).forEach((t) => assert.doesNotMatch(t, /(^|\s)-\d/, where + ' hyphen minus: ' + t));
    [...s.matchAll(/font-size="(\d+)"/g)].forEach((f) => assert.ok(+f[1] >= 16, where + ' font ' + f[1]));
    assert.ok(!/NaN|undefined/.test(s), where);
  });
});

test('answers recomputed from the question text', () => {
  assert.equal(steps.hook.answer, 1); assert.match(steps.hook.options[1].text.vi, new RegExp(String(100 - 98) + ' triệu'));
  assert.match(correct(qOf('c-pie-total')).text.vi, new RegExp('^Tổng chỉ ' + (30 + 25 + 20 + 15) + '%'));
  assert.match(correct(qOf('p-pie-105')).text.vi, new RegExp((40 + 30 + 25 + 10) + '%'));
  assert.match(correct(qOf('p-walkers')).text.vi, new RegExp('^' + m.share(40, 100 - 25 - 50) + ' bạn'));
  assert.match(correct(qOf('p-negative')).text.vi, /^2,5/);
  assert.match(qOf('p-negative').prompt.vi, /Thứ Tư 2,5/);
  assert.match(correct(qOf('a-battery')).text.vi, new RegExp((98 - 95) + '%'));
  assert.match(correct(qOf('a-juice')).text.vi, new RegExp(String(Math.max(120, 95, 150, 40))));
  assert.match(correct(qOf('p-axis-zero')).text.vi, /gần cao bằng nhau/);
  assert.match(correct(qOf('p-electric')).text.vi, /tăng đều/);
  [180, 210, 260, 310].forEach((v, i, a) => { if (i) assert.ok(v > a[i - 1]); });
  questions.concat(checks).filter((q) => !['open', 'classify', 'order'].includes(q.type)).forEach((q) => q.options.forEach((o) => assert.ok(o.feedback.vi && o.feedback.en, q.id)));
});

test('scope: the SGK allows a cut axis; the lesson never says it must start at 0; reference still "cần kiểm"', () => {
  const all = JSON.stringify(lesson);
  assert.doesNotMatch(all, /phải bắt đầu từ 0/);
  assert.match(all, /Trục cắt vẫn được dùng/);
  assert.match(KL.nodes[ID].ref.vi, /cần kiểm SGK/);
  assert.doesNotMatch(all, /trục tung|trục hoành/);
});

/* ---------- the bench in a fake DOM ---------- */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._html = ''; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); }, remove() {}, toggle() {} }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
    querySelectorAll() { return []; }
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  return {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
}
function walk(node, fn) { fn(node); (node.children || []).forEach((c) => walk(c, fn)); }
function findAll(root, pred) { const out = []; walk(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function fire(node, type) { for (let n = node; n; n = n.parent) (n.listeners[type] || []).forEach((fn) => fn({ target: node, type })); }

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [], host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => { if (!done.includes(id)) done.push(id); } });
  assert.ok(inst, 'mounted');
  assert.deepEqual(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  return {
    done, role, text: (r) => role(r).textContent,
    svg: () => findAll(host, (n) => n._html).map((n) => n._html).join(''),
    press: (r, value) => { const b = findAll(host, (n) => n.tag === 'button' && n.attrs['data-role'] === r && n.attrs['data-value'] === String(value))[0]; assert.ok(b, r + '/' + value); fire(b, 'click'); },
    slide: (v) => { const s = role('axis-start'); s.value = String(v); fire(s, 'input'); }
  };
}

test('bench: nothing ticked on load; the axis slider redraws to scale and ticks only at 0', () => {
  const w = mount();
  assert.deepEqual(w.done, []);
  assert.match(w.text('readout'), /gấp 2 lần/);
  w.slide(48);
  assert.ok(!w.done.includes('axis-zero'));
  const b48 = bars(w.svg()); near(b48[1].h / b48[0].h, 52 / 50, 0.001);
  w.slide(0);
  assert.ok(w.done.includes('axis-zero'));
  assert.match(w.text('readout'), /1,02 lần/);
  assert.match(w.svg(), /class="tick" data-v="0"[^>]*fill="#dc2626"/);
});

test('bench: every task is reached by real presses', () => {
  const w = mount();
  w.slide(0);
  w.press('tab-btn', 'fix');
  w.press('cell', 0); assert.ok(!w.done.includes('bad-cell'));
  w.press('cell', 2); assert.ok(w.done.includes('bad-cell'));
  w.press('pct-up', 1); assert.match(w.text('msg'), /115%/); assert.ok(!w.done.includes('pie-100'));
  w.press('pct-down', 1); w.press('pct-down', 0);
  assert.match(w.text('msg'), /105%/);
  w.press('pct-down', 0);
  assert.ok(w.done.includes('pie-100'));
  assert.match(w.svg(), /data-total="100"/);
  assert.deepEqual([...w.done].sort(), plain(steps.explore.tasks.map((t) => t.id)).sort(), 'the bench ticks exactly the lesson tasks');
});

test('m7-data-problems: version and SVG text fits enclosing rect (Rule 91)', () => {
  assert.equal(lesson.version, 2);
  function checkSvgTextInBox(svg) {
    const num = (s, k) => +(s.match(new RegExp('\\b' + k + '="([\\d.]+)"')) || [])[1];
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)]
      .map((m) => ({ x: num(m[0], 'x') || 0, y: num(m[0], 'y') || 0, w: num(m[0], 'width'), h: num(m[0], 'height') }))
      .filter((r) => r.w && r.h);
    const errs = [];
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]+)<\/text>/g)) {
      const a = m[1], tx = num(a, 'x'), ty = num(a, 'y'), fs = num(a, 'font-size') || 18, txt = m[2].trim();
      if (!txt || Number.isNaN(tx) || Number.isNaN(ty)) continue;
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h)
        .sort((p, q) => p.w * p.h - q.w * q.h)[0];
      if (!box) continue;
      const est = txt.length * 0.55 * fs;
      if (est >= box.w - 16) errs.push(`"${txt}" est=${est.toFixed(1)} >= boxW-16=${box.w - 16}`);
    }
    return errs;
  }
  const bad = '<svg viewBox="0 0 400 100"><rect x="10" y="10" width="80" height="50"/><text x="50" y="40" font-size="20">CHỮ RẤT DÀI TRÀN KHUNG</text></svg>';
  assert.ok(checkSvgTextInBox(bad).length > 0, 'negative self-test must catch overflowing text');
  const svgs = [];
  (function walkSvg(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push(v.svg);
    for (const x of Object.values(v)) walkSvg(x);
  })(lesson);
  assert.ok(svgs.length > 0);
  svgs.forEach((s, i) => assert.deepEqual(checkSvgTextInBox(s), [], 'svg #' + i));
  const wide400 = svgs.filter((s) => /viewBox="0 0 400 /.test(s));
  assert.ok(wide400.length >= 10, '400-wide figures ' + wide400.length);
  wide400.forEach((s, i) => [...s.matchAll(/<text\b([^>]*)>([^<]+)<\/text>/g)].filter((x) => !/class="en"/.test(x[1]))
    .forEach((x) => assert.ok(+(/font-size="([\d.]+)"/.exec(x[1]) || [0, 18])[1] >= 18, 'VI font >= 18 in 400-wide svg #' + i + ': ' + x[2])));
});

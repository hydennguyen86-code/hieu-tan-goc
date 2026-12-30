/* m7-polynomial-operations (Toán 7 Bài 26–27): the pure model, every answer recomputed from the question text,
 * the drawn column layouts and area grids measured from the SVG strings, and the widget driven in a small fake DOM. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-polynomial-operations', WIDGET = ID + '/poly-ops';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const questions = [...steps.practice.questions, ...steps.apply.questions];
const qOf = (id) => questions.find((q) => q.id === id);
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const plain = (a) => JSON.parse(JSON.stringify(a));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);
const correct = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has one correct option'); return c[0]; };
const fmt = (P) => m.format(P, 'vi');

/* every SVG string of the lesson */
function allFigures() {
  const out = [];
  const add = (where, f) => { if (f && typeof f.svg === 'string') out.push({ where, svg: f.svg }); };
  add('hook', steps.hook.figure);
  blocks.forEach((b, i) => {
    if (b.type === 'chain') b.items.forEach((it, j) => add('why' + i + '.' + j, it));
    if (b.type === 'check') add('why' + i + ' check', b.question.figure);
  });
  add('summary', steps.summary.figure);
  steps.summary.keyPoints.forEach((k, i) => add('key' + i, k));
  questions.forEach((q) => add(q.id, q.figure));
  add('apply', steps.apply.figure);
  steps.review.cards.forEach((c) => add('card ' + c.id, c.figure));
  return out;
}
const texts = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((x) => x[1]);

/* ================= 1. the model ================= */
test('model: add / sub / neg / mul on coefficient arrays (ascending degree)', () => {
  same(m.add([5, 2], [-3, 1]), [2, 3], '(2x + 5) + (x − 3) = 3x + 2');
  same(m.sub([5, 2], [-3, 1]), [8, 1], '(2x + 5) − (x − 3) = x + 8');
  same(m.neg([4, 5, -1]), [-4, -5, 1], 'every sign flips');
  same(m.add([1, 3, 0, -2], [-4, 2, -1]), [-3, 5, -1, -2], 'E + S = −2x³ − x² + 5x − 3');
  same(m.add([-2, 3, 1], [4, 5, -1]), [2, 8], 'P + Q = 8x + 2 (x² cancels)');
  same(m.sub([-2, 3, 1], [4, 5, -1]), [-6, -2, 2], 'P − Q = 2x² − 2x − 6');
  same(m.mul([0, 3], [4, -5, 2]), [0, 12, -15, 6], '3x(2x² − 5x + 4) = 6x³ − 15x² + 12x');
  same(m.mul([2, 1], [3, 1]), [6, 5, 1], '(x + 2)(x + 3) = x² + 5x + 6');
  same(m.mul([2, 1], [-3, 1]), [-6, -1, 1], '(x + 2)(x − 3) = x² − x − 6');
  same(m.sub(m.mul([1, 1], [1, 1]), m.mul([-1, 1], [-1, 1])), [0, 4], '(x + 1)² − (x − 1)² = 4x');
  same(m.sub(m.mul([2, 1], [2, 1]), [0, 0, 1]), [4, 4], '(x + 2)² − x² = 4x + 4');
  same(m.dropCross([2, 1], [-3, 1]), [-6, 0, 1], 'the x² − 6 mistake');
  assert.equal(m.degree([2, 8]), 1);
  assert.equal(m.degree([]), null);
  assert.equal(m.evalAt([-6, -1, 1], 5), 14);
  assert.equal(m.evalAt([2, 1], 5) * m.evalAt([-3, 1], 5), 14);
});

test('model: format uses the real minus sign and SGK order (highest power first)', () => {
  assert.equal(fmt([1, 3, 0, -2]), '−2x³ + 3x + 1');
  assert.equal(fmt([-6, -1, 1]), 'x² − x − 6');
  assert.equal(fmt([]), '0');
  assert.equal(m.paren([-3, 1], 'vi'), '(x − 3)');
  assert.equal(m.paren([0, 3], 'vi'), '3x');
  assert.equal(m.format([0.5, -2.5], 'vi'), '−2,5x + 0,5');
  assert.equal(m.format([0.5, -2.5], 'en'), '−2.5x + 0.5');
});

test('model: every polynomial the widget offers exists (N = x − 3 was missing at handoff)', () => {
  ['A', 'B', 'P', 'Q', 'E', 'S', 'M', 'N', 'U', 'D', 'L', 'F', 'G', 'H', 'K'].forEach((id) => assert.ok(m.polyOf(id).length, id + ' is defined'));
  same(m.polyOf('N'), [-3, 1]);
  same(m.polyOf('M'), [2, 1]);
  same(m.polyOf('F'), [1, 5]);
  same(m.polyOf('G'), [-4, 2]);
  same(m.polyOf('H'), [5, 1]);
  same(m.polyOf('K'), [-1, 1]);
});

test('model: the area grid is to scale (side x = 2.6 squares, a number n = n squares)', () => {
  const g = m.grid([2, 1], [3, 1], 'vi');
  assert.equal(g.type, 'area');
  same(g.cells.map((r) => r.map((c) => c.label)), [['x²', '3x'], ['2x', '6']]);
  same(g.cells.map((r) => r.map((c) => [c.w, c.h])), [[[2.6, 2.6], [3, 2.6]], [[2.6, 2], [3, 2]]]);
  assert.equal(m.grid([2, 1], [4, -5, 2], 'vi').type, 'table', 'a degree-2 factor is a table, not areas');
});

/* ================= 2. every answer recomputed ================= */
test('why checks: the right option is the recomputed result, each wrong option is the named mistake', () => {
  const a = checkOf('c-add-like');
  assert.equal(correct(a).text.vi, fmt([0, 3, 2]));
  const s = checkOf('c-sub-sign');
  assert.equal(correct(s).text.vi, fmt(m.sub([5, 2], [-3, 1])));
  assert.ok(s.options.some((o) => o.text.vi === fmt([2, 1])), 'x + 2 = only the x flipped');
  assert.ok(s.options.some((o) => o.text.vi === fmt(m.add([5, 2], [3, 1]))), '3x + 8 = 2x + x instead of 2x − x');
  const ar = checkOf('c-area');
  assert.match(correct(ar).text.vi, /^4 ô/);
  const c = checkOf('c-check');
  assert.equal(m.evalAt([-6, -5, 1], 5), -6, 'Binh’s x² − 5x − 6 at 5');
  assert.match(correct(c).text.vi, /24.*−6/);
  assert.equal(m.evalAt([3, 1], 5) * m.evalAt([-2, 1], 5), 24, '(x + 3)(x − 2) at 5 = 8 · 3');
});

test('practice: p-sub-sign, p-degdrop, p-mul-missing, p-check-value, p-exp-rule, p-mono-dist', () => {
  const P = [-2, 3, 1], Q = [4, 5, -1];
  const hoa = m.add(P, [4, -5, 1]);            // she flipped −x² and 5x but kept +4
  assert.equal(fmt(hoa), '2x² − 2x + 2', 'Hoa’s working really gives this');
  assert.equal(fmt(m.sub(P, Q)), '2x² − 2x − 6');
  const ps = qOf('p-sub-sign');
  assert.match(correct(ps).text.vi, /hạng tử cuối.*−4/);
  assert.match(ps.prompt.vi, /= 2x² − 2x \+ 2/);
  assert.equal(m.evalAt(P, 0) - m.evalAt(Q, 0), -6, 'x = 0 check in the feedback');
  assert.match(ps.explain.vi, /cả ba hạng tử/, 'Q has three terms');

  assert.equal(m.degree(m.add(P, Q)), 1);
  assert.match(correct(qOf('p-degdrop')).text.vi, /^Bậc 1/);

  const pm = qOf('p-mul-missing');
  assert.equal(correct(pm).text.vi, fmt(m.mul([2, 1], [-3, 1])));
  assert.ok(pm.options.some((o) => o.text.vi === fmt(m.dropCross([2, 1], [-3, 1]))));
  assert.ok(pm.options.some((o) => o.text.vi === 'x² + x − 6'));
  assert.equal(m.evalAt([-6, 1, 1], 5), 24, 'the swapped-sign feedback: 25 + 5 − 6');
  assert.ok(!/x² − x − 6/.test(pm.figure.svg), 'the question figure must not print the answer');

  assert.match(correct(qOf('p-check-value')).text.vi, /14/);

  const pe = qOf('p-exp-rule');
  same(pe.options.filter((o) => o.correct).map((o) => o.text.vi), ['2x² + 3x² = 5x²', '2x² · 3x = 6x³']);

  const pd = qOf('p-mono-dist');
  const prod = m.termStrings(m.mul([0, 3], [4, -5, 2]), 'vi');
  same(pd.items.filter((i) => i.bucket === 'in').map((i) => i.text.vi).sort(), prod.slice().sort());
  pd.items.filter((i) => i.bucket === 'out').forEach((i) => assert.ok(!prod.includes(i.text.vi), i.text.vi + ' is not in the product'));

  const po = qOf('p-order');
  assert.ok(po.explain && po.explain.vi && po.explain.en, 'p-order has an explanation');
});

test('apply: money (self-written prices), path and age answers recomputed', () => {
  const total = m.add(m.add([0, 18000], m.mul([5, 1], [12000])), m.mul([3, 1], [15000]));
  same(total, [105000, 45000], '45 000x + 105 000');
  const money = qOf('a-money');
  assert.equal(money.answer, 105000);
  same(money.commonErrors.map((e) => e.value).sort((a, b) => a - b), [8, 45000, 60000]);
  money.commonErrors.forEach((e) => assert.notEqual(e.value, money.answer));
  assert.ok(!/21 500|12 500/.test(JSON.stringify(steps.apply)), 'SGK 7.16 prices are not copied');

  const path = qOf('a-path');
  assert.equal(correct(path).text.vi, fmt(m.sub(m.mul([2, 1], [2, 1]), [0, 0, 1])) + ' m²');
  assert.equal(m.evalAt([4, 4], 1), 8, 'x = 1: the path is 8');
  assert.ok(!/4x \+ 4/.test(path.figure.svg), 'the figure does not print the answer');

  const age = qOf('a-age');
  assert.equal(52 / 4, 13);
  assert.equal(14 * 14 - 12 * 12, 52);
  assert.equal(27 * 27 - 25 * 25, 104);
  assert.match(correct(age).text.vi, /^13/);
  assert.equal(13 * 13 - 11 * 11, 48, 'hook: 48 → 12');
});

test('every question: one correct option where there are options, an explanation, numeric errors differ from the answer', () => {
  [...questions, ...blocks.filter((b) => b.type === 'check').map((b) => b.question)].forEach((q) => {
    if (q.options && q.type === 'mcq') correct(q);
    assert.ok(q.explain && q.explain.vi && q.explain.en, q.id + ' explains');
    (q.commonErrors || []).forEach((e) => assert.notEqual(e.value, q.answer, q.id));
  });
});

test('scope: nothing about dividing polynomials (Bài 28 is not in this lesson)', () => {
  const all = JSON.stringify(lesson);
  assert.ok(!/chia đa thức|phép chia đa thức|divid(e|ing) (a )?polynomial|thương|dư\b/i.test(all));
});

/* ================= 3. the figures ================= */
test('figures: no doubled minus, no ASCII hyphen as a minus, every label written with U+2212', () => {
  allFigures().forEach((f) => {
    texts(f.svg).forEach((t) => {
      assert.ok(!/−−|--/.test(t), f.where + ': doubled minus in "' + t + '"');
      assert.ok(!/(^|[\s(=])-\d/.test(t), f.where + ': hyphen used as minus in "' + t + '"');
    });
  });
});

test('figures: the area grids are drawn to scale and labelled with the right products', () => {
  const cellsOf = (svg) => [...svg.matchAll(/<rect class="cell" data-label="([^"]*)" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)]
    .map((x) => ({ label: x[1], x: +x[2], y: +x[3], w: +x[4], h: +x[5] }));
  const pu = blocks.find((b) => b.type === 'chain' && /lưới/.test(b.title.vi)).items[0].svg;
  const c = cellsOf(pu);
  same(c.map((k) => k.label), ['x²', '3x', '2x', '6']);
  const u = c[0].w / 2.6;
  assert.ok(Math.abs(c[1].w - 3 * u) < 0.2, 'the "3" column is 3 squares wide');
  assert.ok(Math.abs(c[2].h - 2 * u) < 0.2, 'the "2" row is 2 squares tall');
  assert.ok(Math.abs(c[0].h - 2.6 * u) < 0.2, 'the x row is 2.6 squares tall');
  assert.ok(Math.abs(c[3].w * c[3].h - 6 * u * u) < 1, 'the 6 cell has area 6');
  const mn = cellsOf(qOf('p-mul-missing').figure.svg);
  same(mn.map((k) => k.label), ['x²', '−3x', '2x', '−6']);
  assert.ok(Math.abs(mn[1].w - 3 * u) < 0.2, 'the −3 column has length 3');
});

test('figures: the hook square is to scale: (x+1)² minus (x−1)² leaves strips 2 wide', () => {
  const rects = [...steps.hook.figure.svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)].map((x) => x.slice(1).map(Number));
  const [big, small, blue, green] = rects;   // the card background has no x attribute, so it is not matched
  const u = (big[2] - small[2]) / 2;                  // (x + 1) − (x − 1) = 2 units
  assert.ok(Math.abs(big[2] / u - 3.6) < 0.01 && Math.abs(small[2] / u - 1.6) < 0.01, 'x = 2.6: sides 3.6 and 1.6');
  assert.ok(Math.abs(blue[2] - 2 * u) < 0.01 && Math.abs(blue[3] - big[3]) < 0.01, 'blue strip: 2 by (x + 1)');
  assert.ok(Math.abs(green[2] - small[2]) < 0.01 && Math.abs(green[3] - 2 * u) < 0.01, 'green strip: (x − 1) by 2');
  const diff = big[2] * big[3] - small[2] * small[3];
  assert.ok(Math.abs(diff - (blue[2] * blue[3] + green[2] * green[3])) < 0.1, 'the two strips are exactly the difference');
  assert.ok(Math.abs(diff / (u * u) - 4 * 2.6) < 0.01, 'and equal 4x');
});

test('figures: column layouts put every term under its own power', () => {
  const sub = qOf('p-sub-sign').figure.svg;
  const t = texts(sub);
  /* Hoa's own rows: the last sign is not flipped, and the right row (−4, −6) is not shown */
  ['−4', '−6'].forEach((s) => assert.ok(!t.includes(s), s + ' would give the answer'));
  ['x²', '3x', '−2', '−5x', '4', '2x²', '−2x', '2'].forEach((s) => assert.ok(t.includes(s), sub.length && s + ' is drawn'));
  const gap = blocks[0].items[1].svg;
  const xCol = [...gap.matchAll(/<text[^>]*x="([\d.]+)"[^>]*>x²<\/text>/g)].map((x) => +x[1]);
  const negX2 = [...gap.matchAll(/<text[^>]*x="([\d.]+)"[^>]*>−x²<\/text>/g)].map((x) => +x[1]);
  assert.ok(xCol.length === 1 && negX2.length === 2, 'one x² head, −x² in S and in the sum');
  negX2.forEach((x) => assert.equal(x, xCol[0], '−x² sits in the x² column'));
});

/* ================= 4. the widget in a fake DOM ================= */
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
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  return doc;
}
function walk(node, fn) { fn(node); (node.children || []).forEach((c) => walk(c, fn)); }
function findAll(root, pred) { const out = []; walk(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) { for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn({ target: node, type: 'click' })); }

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => { if (!done.includes(id)) done.push(id); } });
  assert.ok(inst, 'mounted');
  assert.deepEqual(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  return {
    host, done, role,
    text: (r) => role(r).textContent,
    svg: () => findAll(host, (n) => n._html).map((n) => n._html).join(''),
    press: (r, value) => {
      const btn = findAll(role(r), (n) => n.tag === 'button' && n.attrs['data-value'] === String(value))[0];
      assert.ok(btn, r + '/' + value + ' exists'); click(btn);
    },
    cells: () => findAll(host, (n) => n.attrs['data-role'] === 'cell'),
    quick: (x) => click(findAll(host, (n) => n.attrs['data-role'] === 'quick' && n.attrs['data-x'] === String(x))[0])
  };
}

test('widget: nothing is ticked on load (the subtraction has to be chosen)', () => {
  const w = mount();
  same(w.done, []);
  assert.match(w.svg(), /\(5x \+ 1\) \+ \(2x − 4\)/, 'brackets around both polynomials');
});

test('widget: every task is reached by real presses', () => {
  const w = mount();
  w.press('op', 'sub');
  same(w.done, ['flip']);
  assert.match(w.text('readout'), /F − G = 3x \+ 5/);
  assert.match(w.svg(), />3x<\/text>.*>5<\/text>|>5<\/text>/s);
  w.press('op', 'add'); w.press('polyA', 'P'); w.press('polyB', 'Q');
  assert.ok(w.done.includes('drop'));
  assert.match(w.text('readout'), /P \+ Q = 8x \+ 2/);

  w.press('mode', 'mul');
  assert.match(w.text('readout'), /\(x \+ 5\) · \(x − 1\) = x² \+ 4x − 5/);
  const cells = w.cells();
  assert.equal(cells.length, 4);
  cells.slice(0, 3).forEach(click);
  assert.ok(!w.done.includes('cells'));
  click(w.cells()[3]);
  assert.ok(w.done.includes('cells'));

  w.press('mode', 'check');
  w.press('candidate', 'cross');
  w.quick(5);
  assert.equal(m.evalAt(m.dropCross([5, 1], [-1, 1]), 5), 20, 'x² − 5 at 5');
  assert.match(w.text('chips'), /x = 5: 40 ≠ 20/);
  assert.ok(!w.done.includes('match'));
  w.press('candidate', 'ok');
  w.quick(5);
  assert.ok(!w.done.includes('match'), 'one value is not enough, and the wrong-candidate tries were cleared');
  w.quick(-1);
  assert.ok(w.done.includes('match'));
  assert.match(w.text('chips'), /x = −1: −8 = −8/);
});

/* Đợt nguồn mở 3 (10/12/2026; IM 6–8 grade 7 unit 6, area model, idea only). */
test('nguồn mở đợt 3: new items in place, answers recomputed, old ids kept', () => {
  assert.equal(lesson.version, 7);
  const chk = blocks.filter((b) => b.type === 'check').map((b) => b.question);
  const ids = chk.map((x) => x.id);
  assert.equal(ids[ids.indexOf('c-area') + 1], 'm7-pop-chk-area-grid');
  assert.ok(blocks.length <= 14);
  const p = steps.practice.questions.map((x) => x.id), a = steps.apply.questions.map((x) => x.id);
  assert.equal(p[p.indexOf('p-mul-missing') + 1], 'm7-pop-whatif-sign');
  assert.ok(p.length <= 8 && a.filter((id) => id !== 'a-own').length <= 5);
  assert.equal(a.slice(a.indexOf('a-age') + 1, a.indexOf('a-age') + 3).join(), ['m7-pop-apply-bed-area', 'm7-pop-apply-path-2m'].join());
  const all = [...chk, ...questions];
  const want = { 'm7-pop-chk-area-grid': 'x² + 5x + 4', 'm7-pop-whatif-sign': 'x² − 5x + 6', 'm7-pop-apply-bed-area': 'x² + 6x + 5', 'm7-pop-apply-path-2m': '8x + 16 (m²)' };
  Object.keys(want).forEach((id) => {
    const qq = all.find((x) => x.id === id);
    assert.equal(correct(qq).text.vi, want[id], id);
    assert.doesNotMatch(qq.figure.svg, id === 'm7-pop-chk-area-grid' ? /5x/ : /x² \+|8x|\+6</, id + ' figure does not show the answer');
  });
  // numeric checks
  const ev = (P, x) => P.reduce((s, c, i) => s + c * x ** i, 0);
  assert.equal((2 + 4) * (2 + 1), ev([4, 5, 1], 2));
  assert.equal((5 - 2) * (5 - 3), ev([6, -5, 1], 5));
  assert.equal((2 + 1) * (2 + 5), ev([5, 6, 1], 2));
  assert.equal(7 * 7 - 9, 8 * 3 + 16);
  assert.equal(all.find((x) => x.id === 'm7-pop-whatif-sign').kind, 'what-if');
});

/* Luật 91 (NC-NEON-03): chữ nằm gọn trong khung và cỡ chữ Việt >= 18 */
test('luật 91: chữ trong khung SVG vừa vặn và chữ tiếng Việt >= 18px', () => {
  const numAttr = (tag, k) => {
    const m = tag.match(new RegExp(k + '="([\\d.]+)"'));
    return m ? +m[1] : null;
  };
  allFigures().forEach(({ where, svg }) => {
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((r) => ({
      x: numAttr(r[0], 'x') ?? 0, y: numAttr(r[0], 'y') ?? 0,
      w: numAttr(r[0], 'width') ?? 0, h: numAttr(r[0], 'height') ?? 0
    })).filter((r) => r.w >= 80 && r.w < 395 && r.h >= 36);
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const attrs = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const fs = numAttr(attrs, 'font-size');
      const isEn = /class="[^"]*\ben\b/.test(attrs);
      if (!isEn && fs !== null) assert.ok(fs >= 18, `${where}: VI font-size ${fs} < 18 ("${txt}")`);
      const x = numAttr(attrs, 'x'), y = numAttr(attrs, 'y');
      if (x === null || y === null || fs === null) continue;
      const hosts = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
      if (!hosts.length) continue;
      const host = hosts.sort((a, b) => a.w * a.h - b.w * b.h)[0];
      const est = txt.length * 0.55 * fs;
      assert.ok(est < host.w - 16, `${where}: "${txt}" est=${est.toFixed(1)} >= ${host.w - 16} (w=${host.w})`);
    }
  });
});

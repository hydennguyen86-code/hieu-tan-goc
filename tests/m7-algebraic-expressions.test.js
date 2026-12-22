/* m7-algebraic-expressions (Toán 7 Bài 24, lập biểu thức): every expression answer is checked against the situation
 * computed directly (tickets added one by one, the fence walked side by side, the words followed step by step) at many
 * values, the wrong options are shown wrong somewhere, drawn tickets are counted, word limits, and the widget is driven. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-algebraic-expressions', WIDGET = ID + '/expr-lab';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const questions = [...steps.practice.questions, ...steps.apply.questions];
const all = [...checks, ...questions];
const qOf = (id) => all.find((q) => q.id === id);
const correct = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has one correct option'); return c[0]; };
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

/* Evaluate the lesson notation: "7 000m + 3 000n", "2(a + b)", "a − b²", "(x + y)²", "x(x + 4)". */
function evalExpr(str, vars) {
  let s = str.replace(/(\d) (\d{3})/g, '$1$2').replace(/(\d),(\d{3})/g, '$1$2').replace(/−/g, '-').replace(/:/g, '/').replace(/·/g, '*');
  s = s.replace(/²/g, '^2').replace(/³/g, '^3');
  s = s.replace(/(\d)([a-z(])/g, '$1*$2').replace(/([a-z)])([a-z(])/g, '$1*$2').replace(/([a-z)])([a-z(])/g, '$1*$2');
  s = s.replace(/([a-z\d.]+|\([^()]*\))\^(\d)/g, 'Math.pow($1,$2)');
  if (!/^[\s\d+\-*/().,a-zMathpow]*$/.test(s)) throw new Error('cannot read ' + str + ' -> ' + s);
  const names = Object.keys(vars);
  return Function(...names, 'return ' + s + ';')(...names.map((n) => vars[n]));
}
const GRID = [];
for (let a = 0; a <= 5; a++) for (let b = 0; b <= 5; b++) GRID.push([a, b]);
/** expression equals the situation f at every grid point */
const always = (expr, names, f) => GRID.every(([a, b]) => { const v = { [names[0]]: a, [names[1]]: b }; return Math.abs(evalExpr(expr, v) - f(a, b)) < 1e-9; });

test('evaluator reads the notation', () => {
  assert.equal(evalExpr('7 000m + 3 000n', { m: 2, n: 1 }), 17000);
  assert.equal(evalExpr('2(a + b)', { a: 3, b: 4 }), 14);
  assert.equal(evalExpr('(x + y)²', { x: 1, y: 2 }), 9);
  assert.equal(evalExpr('x + y³', { x: 1, y: 2 }), 9);
  assert.equal(evalExpr('a + b : 2', { a: 4, b: 6 }), 7);
  assert.equal(evalExpr('x(x + 4)', { x: 3 }), 21);
});

test('model: the widget situations are worked out directly, and only the right candidate matches everywhere', () => {
  m.SCENES.forEach((s) => {
    const [a, b] = s.vars;
    s.cands.forEach((c, i) => {
      const lucky = m.luckyPoints(s.id, i);
      const total = (a.max - a.min + 1) * (b.max - b.min + 1);
      if (c.ok) assert.equal(lucky.length, total, s.id + ': ' + c.text + ' matches every value');
      else assert.ok(lucky.length < total, s.id + ': ' + c.text + ' fails somewhere');
      // the candidate text means what its function computes
      for (let x = a.min; x <= a.max; x++) for (let y = b.min; y <= b.max; y++) {
        const v = { [a.id]: x, [b.id]: y };
        assert.equal(evalExpr(c.text, v), c.f(v), s.id + ' ' + c.text);
      }
    });
  });
  assert.equal(m.money(130000, 'vi'), '130 000');
  assert.equal(m.money(130000, 'en'), '130,000');
});

test('why checks: c-tickets, c-words, c-perim', () => {
  const t = qOf('c-tickets'), fare = (mm, n) => 7000 * mm + 3000 * n;
  assert.ok(always(correct(t).text.vi, ['m', 'n'], fare));
  t.options.filter((o) => !o.correct).forEach((o) => assert.ok(!always(o.text.vi, ['m', 'n'], fare), o.text.vi));
  assert.equal(evalExpr('10 000(m + n)', { m: 1, n: 0 }), 10000, 'feedback: m = 1, n = 0');

  const w = qOf('c-words'), diff = (a, b) => a - b * b;
  assert.ok(always(correct(w).text.vi, ['a', 'b'], diff));
  w.options.filter((o) => !o.correct).forEach((o) => assert.ok(!always(o.text.vi, ['a', 'b'], diff), o.text.vi));

  const p = qOf('c-perim'), sq = (a) => a + a + a + a;
  assert.ok(always(correct(p).text.vi, ['a', 'b'], sq));
  p.options.filter((o) => !o.correct).forEach((o) => assert.ok(!always(o.text.vi, ['a', 'b'], sq), o.text.vi));
  assert.equal(evalExpr('a + 4', { a: 3 }), 7);
});

test('practice and apply: every answer recomputed', () => {
  const h = qOf('p-half');
  assert.ok(always('(m − n) : 2', ['m', 'n'], (m, n) => (m - n) / 2));
  assert.match(correct(h).text.vi, /\(m − n\) : 2/);
  assert.equal(evalExpr('(m − n) : 2', { m: 10, n: 4 }), 3);
  assert.equal(evalExpr('m − n : 2', { m: 10, n: 4 }), 8);
  assert.match(correct(h).feedback.vi, /\(10 − 4\) : 2 = 3/); assert.match(correct(h).feedback.vi, /10 − 4 : 2 = 8/);

  const pu = qOf('p-price-up'), cost = (x, y) => 55000 * x + 35000 * y;
  assert.ok(always(correct(pu).text.vi, ['x', 'y'], cost));
  pu.options.filter((o) => !o.correct).forEach((o) => assert.ok(!always(o.text.vi, ['x', 'y'], cost), o.text.vi));

  const pm = qOf('p-match');
  const meaning = { 'bình phương của y, cộng thêm x': (x, y) => y * y + x, 'cộng x với y trước, rồi bình phương kết quả': (x, y) => (x + y) ** 2,
    'x cộng với tích y · y': (x, y) => x + y * y, 'tổng x + y nhân với chính nó': (x, y) => (x + y) * (x + y) };
  pm.items.forEach((it) => {
    const label = pm.buckets.find((b) => b.id === it.bucket).label.vi;
    assert.ok(always(label, ['x', 'y'], meaning[it.text.vi]), it.text.vi + ' -> ' + label);
  });

  assert.equal(qOf('p-walk').answer, 12 * 2 + 3);
  assert.equal(qOf('a-phone').answer, 20000 + 2000 * 5);
  qOf('a-phone').commonErrors.forEach((e) => assert.notEqual(e.value, 30000));

  const f = qOf('a-fence'), fence = (x) => x + (x + 4) + x;
  assert.ok(always(correct(f).text.vi, ['x', 'z'], fence));
  f.options.filter((o) => !o.correct).forEach((o) => assert.ok(!always(o.text.vi, ['x', 'z'], fence), o.text.vi));

  const ag = qOf('a-age'), age = (x) => x + 25 + 5;
  assert.ok(always(correct(ag).text.vi, ['x', 'z'], age));
  ag.options.filter((o) => !o.correct).forEach((o) => assert.ok(!always(o.text.vi, ['x', 'z'], age), o.text.vi));
});

test('the hook: 2 adult tickets and 1 child ticket drawn, costs as stated', () => {
  const svg = steps.hook.figure.svg;
  assert.equal((svg.match(/class="ticket adult"/g) || []).length, 2);
  assert.equal((svg.match(/class="ticket child"/g) || []).length, 1);
  assert.equal(55000 * 2 + 25000, 135000);
  assert.equal(80000 * 3, 240000);
  assert.match(steps.hook.reveal.vi, /135 000/);
  assert.match(steps.hook.reveal.vi, /240 000/);
});

test('the exam questions are not copied (prices and phrases differ)', () => {
  const s = JSON.stringify(lesson);
  [/(^|[^\d])60 000/, /(^|[^\d])40 000/, /tổng của x và bình phương của y/].forEach((t) => assert.ok(!t.test(s), String(t)));
});

test('every question: one correct option, an explanation, numeric errors differ from the answer', () => {
  all.forEach((q) => {
    if (q.type === 'mcq') correct(q);
    assert.ok(q.explain && q.explain.vi && q.explain.en, q.id);
    (q.commonErrors || []).forEach((e) => assert.notEqual(e.value, q.answer, q.id));
  });
});

test('figures: text ≥ 18 in the 400 frame; word limits for grade 7', () => {
  const figs = [];
  const add = (f) => { if (f && f.svg) figs.push(f.svg); };
  add(steps.hook.figure); blocks.forEach((b) => { if (b.type === 'chain') b.items.forEach(add); if (b.type === 'check') add(b.question.figure); });
  add(steps.summary.figure); steps.summary.keyPoints.forEach(add); questions.forEach((q) => add(q.figure)); steps.review.cards.forEach((c) => add(c.figure));
  figs.forEach((svg) => [...svg.matchAll(/<text([^>]*)font-size="([\d.]+)"[^>]*>([^<]*)</g)].forEach((t) => {
    assert.ok(+t[2] >= (/class="en"/.test(t[0]) ? 14 : 18), 'text "' + t[3] + '" size ' + t[2]);
  }));
  blocks.forEach((b) => {
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(words(it.text.vi) <= 24, it.text.vi));
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 35, b.question.prompt.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 45, b.text.vi);
  });
  steps.summary.keyPoints.forEach((k) => assert.ok(words(k.text.vi) <= 14, k.text.vi));
});

/* ================= the widget in a fake DOM ================= */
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
  assert.ok(env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => { if (!done.includes(id)) done.push(id); } }));
  assert.deepEqual(env.warnings, []);
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r);
  return {
    done,
    text: (r) => role(r)[0].textContent,
    svg: () => findAll(host, (n) => n._html).map((n) => n._html).join(''),
    scene: (id) => click(findAll(role('scene')[0], (n) => n.tag === 'button' && n.attrs['data-value'] === id)[0]),
    cand: (i) => click(role('cand').find((n) => n.attrs['data-value'] === String(i))),
    inc: (v) => click(role('inc').find((n) => n.attrs['data-var'] === v)),
    dec: (v) => click(role('dec').find((n) => n.attrs['data-var'] === v))
  };
}

test('widget: nothing ticked on load; a wrong expression is shown up', () => {
  const w = mount();
  assert.equal(w.done.length, 0);
  w.cand(1);                                   // a · b at a = 4, b = 2: 8 against 12
  assert.match(w.text('msg'), /Không khớp/);
  assert.match(w.text('readout'), /12 m/);
});

test('widget: every task reached by real presses; tickets drawn match the counts', () => {
  const w = mount();
  w.cand(0); assert.ok(!w.done.includes('perim'));
  w.inc('a'); assert.ok(w.done.includes('perim'));
  w.scene('tickets');
  assert.equal((w.svg().match(/class="ticket adult"/g) || []).length, 2);
  assert.equal((w.svg().match(/class="ticket child"/g) || []).length, 1);
  w.cand(1); assert.ok(w.done.includes('trap'));
  w.cand(0); w.inc('y'); assert.ok(w.done.includes('tickets'));
  assert.match(w.text('readout'), /160 000/);
  w.scene('words');
  w.cand(0); w.inc('x');
  assert.ok(!w.done.includes('words'), 'x + y² never ticks');
  w.cand(1); w.dec('y'); assert.ok(w.done.includes('words'));
});

/* Ideas added 10/12/2026 (Illustrative Mathematics 6–8 grade 7 unit 6, CC BY 4.0, idea only; nguồn mở đợt 3). */
test('nguồn mở đợt 3: four new items in place, old items untouched, version 2', () => {
  assert.equal(lesson.version, 3);
  const p = steps.practice.questions.map((q) => q.id), a = steps.apply.questions.map((q) => q.id);
  assert.deepEqual([...p.slice(p.indexOf('p-walk'), p.indexOf('p-walk') + 3)], ['p-walk', 'm7-ae-whatif-walk', 'm7-ae-err-bracket']);
  assert.deepEqual([...a.slice(a.indexOf('a-age'), a.indexOf('a-age') + 3)], ['a-age', 'm7-ae-apply-notebook', 'm7-ae-apply-gate']);
  assert.ok(p.length <= 8 && steps.apply.questions.filter((q) => q.type !== 'open').length <= 5);
  assert.equal(qOf('m7-ae-whatif-walk').kind, 'what-if');
  assert.equal(qOf('m7-ae-err-bracket').kind, 'find-error');
  assert.equal(qOf('a-fence').options.find((o) => o.correct).text.vi, '3x + 4');
});

test('nguồn mở đợt 3: right answers check out with numbers', () => {
  const t = 2, x = 5, p = 10;
  assert.equal(correct(qOf('m7-ae-whatif-walk')).text.vi, '3 · 12t = 36t (km)'); assert.equal(3 * 12 * t, 36 * t);
  assert.match(correct(qOf('m7-ae-err-bracket')).text.vi, /2\(x \+ 3\)/); assert.equal(2 * (x + 3), 16); assert.equal(2 * x + 3, 13);
  assert.equal(correct(qOf('m7-ae-apply-notebook')).text.vi, '3p + 6'); assert.equal(3 * p + 6, 36);
  assert.equal(correct(qOf('m7-ae-apply-gate')).text.vi, '3x + 2 (m)'); assert.equal((x + 4) + x + x - 2, 3 * x + 2);
  assert.match(qOf('m7-ae-apply-notebook').prompt.vi, /\(minh hoạ\)/);
});

test('nguồn mở đợt 3: pictures do not give the answer away, labels ≥ 18, gate drawn to scale', () => {
  ['m7-ae-whatif-walk', 'm7-ae-err-bracket', 'm7-ae-apply-notebook', 'm7-ae-apply-gate'].forEach((id) => {
    const svg = qOf(id).figure.svg;
    const sizes = [...svg.matchAll(/font-size="(\d+)"/g)].map((r) => +r[1]).filter((s, i, arr) => true);
    assert.ok([...svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)].every((r) => +r[1] >= 18), id);
    assert.ok(sizes.length > 0, id);
  });
  assert.doesNotMatch(qOf('m7-ae-whatif-walk').figure.svg, /36t/);
  assert.equal((qOf('m7-ae-whatif-walk').figure.svg.match(/>12t</g) || []).length, 4, 'one 12t bar on top, three below');
  assert.doesNotMatch(qOf('m7-ae-apply-notebook').figure.svg, /3p/);
  assert.equal((qOf('m7-ae-apply-notebook').figure.svg.match(/>p</g) || []).length, 3);
  const g = qOf('m7-ae-apply-gate').figure.svg;
  assert.match(g, /width="259" height="111"/); assert.match(g, /x1="163" y1="159" x2="237"/);
  assert.equal((237 - 163) / 259, 2 / 7);
});

test('SVG (luật 91): mọi chữ trong khung đều gọn hơn khung và không hạ cỡ dưới 18', () => {
  function checkSvgTextFitsBoxes(svg, label) {
    const rects = [...svg.matchAll(/<rect([^>]*)>/g)].map((m) => {
      const a = m[1], g = (k) => { const r = a.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      return { x: g('x') || 0, y: g('y') || 0, w: g('width') || 0, h: g('height') || 0 };
    }).filter((r) => r.w > 0 && r.h > 0);
    for (const m of svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)) {
      const a = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const g = (k) => { const r = a.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      const x = g('x'), y = g('y'), fs = g('font-size') || 18;
      const isEn = /class="[^"]*\ben\b/.test(a);
      if (!isEn) assert.ok(fs >= 18, label + ': font-size < 18: ' + txt);
      if (x == null || y == null) continue;
      const boxes = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h && r.w < 395);
      if (!boxes.length) continue;
      const inner = boxes.reduce((a, b) => (a.w * a.h < b.w * b.h ? a : b));
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      assert.ok(est < inner.w - 16, label + ': "' + txt + '" (' + est.toFixed(1) + ') >= box ' + inner.w + '-16');
    }
  }
  const svgs = [];
  (function walk(v, p) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push([p, v.svg]);
    for (const [k, val] of Object.entries(v)) walk(val, p + '.' + k);
  })(lesson, ID);
  assert.ok(svgs.length > 0);
  svgs.forEach(([p, s]) => checkSvgTextFitsBoxes(s, p));
  assert.throws(() => checkSvgTextFitsBoxes(
    '<svg viewBox="0 0 200 100"><rect x="20" y="20" width="80" height="40"/><text x="60" y="45" font-size="18">Chữ siêu dài chắc chắn tràn khung</text></svg>',
    'negative-self-test'
  ));
});

/* m7-real: numbers, pictures and widget of the lesson, recomputed from scratch (Toán 7 KNTT Bài 5–7, t7a 027–039).
 * Run: node --test tests/m7-real.test.js
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-real', WIDGET = 'm7-real/real-lab';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const model = KL.widgets[WIDGET].model;
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const chains = () => steps.why.blocks.filter((b) => b.type === 'chain');
const allQuestions = () => [].concat(steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), steps.practice.questions, steps.apply.questions);
const q = (id) => allQuestions().find((x) => x.id === id);
const correct = (id) => q(id).options.find((o) => o.correct).text.vi;
const same = (a, b) => assert.equal(JSON.stringify(a), JSON.stringify(b));
const close = (a, b, eps) => Math.abs(a - b) <= (eps || 1e-9);

/* ---------------------------------------------------------------- schema and limits */
test('lesson registers and validates clean', () => {
  assert.ok(lesson);
  assert.equal(KL.validate.lesson(lesson).length, 0, KL.validate.lesson(lesson).join(' | '));
  assert.equal(lesson.version, 6);
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12);
  ['số thập phân hữu hạn', 'số thập phân vô hạn tuần hoàn', 'chu kì', 'độ chính xác', 'số vô tỉ', 'căn bậc hai số học', 'số thực', 'số đối', 'giá trị tuyệt đối']
    .forEach((t) => assert.ok(lesson.terms.some((x) => x.vi === t), 'SGK term present: ' + t));
  lesson.videos.forEach((v) => require('./helpers').assertVideo(v));
});

test('picture-first limits (grade 7)', () => {
  const OLDER = { chain: 24, text: 40, callout: 45, check: 35, keyPoint: 14 };
  assert.ok(steps.why.blocks.length <= 14);
  chains().forEach((b) => b.items.forEach((it) => {
    assert.ok(it.svg && it.alt.vi && it.alt.en && it.text);
    assert.ok(words(it.text.vi) <= OLDER.chain, it.text.vi);
    assert.ok(/^[A-Z√|0-9]/.test(it.text.en), 'English line starts properly: ' + it.text.en);
  }));
  steps.why.blocks.forEach((b) => {
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= OLDER.callout);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= OLDER.check);
  });
  steps.summary.keyPoints.forEach((k) => assert.ok(k.svg && words(k.text.vi) <= OLDER.keyPoint));
});

/* every static figure of the lesson */
function figures() {
  const out = [];
  const add = (where, f) => { if (f && f.svg) out.push({ where, svg: f.svg }); };
  add('hook', steps.hook.figure);
  steps.why.blocks.forEach((b, i) => {
    if (b.type === 'chain') b.items.forEach((it, k) => add('why' + i + '.' + k, it));
    if (b.type === 'check') add('check ' + b.question.id, b.question.figure);
  });
  add('summary', steps.summary.figure);
  steps.summary.keyPoints.forEach((k, i) => add('key' + i, k));
  add('apply', steps.apply.figure);
  steps.review.cards.forEach((c) => add('card ' + c.id, c.figure));
  return out;
}
const texts = (svg) => [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].map((m) => ({
  attrs: m[1], s: m[2], x: +(/ x="([-\d.]+)"/.exec(m[1]) || [])[1], y: +(/ y="([-\d.]+)"/.exec(m[1]) || [])[1],
  size: +(/font-size="([\d.]+)"/.exec(m[1]) || [])[1], en: / class="en"/.test(m[1])
}));

test('figure text is big enough and nothing is drawn invisible', () => {
  figures().forEach((f) => {
    texts(f.svg).forEach((t) => {
      if (t.en) assert.ok(t.size >= 17, f.where + ' English line too small: ' + t.s);
      else assert.ok(t.size >= 20, f.where + ' text too small (' + t.size + '): ' + t.s);
    });
    assert.ok(!/#00000000/.test(f.svg), f.where + ' draws something invisible');
    const h = +/viewBox="0 0 \d+ (\d+)"/.exec(f.svg)[1];
    texts(f.svg).forEach((t) => assert.ok(t.y <= h - 4, f.where + ' text below the frame: ' + t.s));
  });
});

/* ---------------------------------------------------------------- the pure model */
test('model: long division finds the period exactly where the remainder returns', () => {
  const d518 = model.longDivision(5, 18);
  assert.equal(d518.period, '7'); assert.equal(d518.repeatStart, 1); same(d518.digits.slice(0, 2), [2, 7]);
  const d722 = model.longDivision(7, 22);
  assert.equal(d722.period, '18'); assert.equal(d722.repeatStart, 1);
  assert.equal(model.longDivision(3, 7).period, '428571');
  assert.equal(model.longDivision(1, 9).period, '1');
  const d34 = model.longDivision(3, 4);
  assert.ok(d34.terminating); same(d34.digits, [7, 5]);
  assert.equal(model.formatDecimal(5, 18).vi, '0,2(7)');
  assert.equal(model.formatDecimal(5, 18).en, '0.2(7)');
  assert.equal(model.formatDecimal(-7, 22).vi, '−0,3(18)');
  assert.equal(model.formatDecimal(3, 7).vi, '0,(428571)');
  assert.equal(model.formatDecimal(3, 11).vi, '0,(27)');            // 0,(27) = 27/99 = 3/11
  assert.equal(model.formatDecimal(1, 3).vi, '0,(3)');
  assert.equal(model.formatDecimal(3, 4).vi, '0,75');
  assert.equal(model.formatDecimal(-17, 11).vi, '−1,(54)');          // SGK t7a 027-028
});

test('model: terminating exactly when the reduced denominator has only the primes 2 and 5', () => {
  same(model.primeFactors(40), [2, 2, 2, 5]);
  assert.ok(model.isTerminating(3, 40));                              // 3/40 = 0,075 (SGK "Em có biết")
  assert.ok(model.isTerminating(3, 6), '3/6 = 1/2: reduce first');
  assert.ok(!model.isTerminating(1, 3));
  assert.ok(!model.isTerminating(7, 22));
  for (let qd = 1; qd <= 60; qd++) for (let p = 1; p < qd; p++) {
    assert.equal(model.isTerminating(p, qd), model.longDivision(p, qd, 60).terminating, p + '/' + qd);
  }
});

test('model: square roots, squeezing, rounding and classification', () => {
  same([model.sqrtBetween(20).lo, model.sqrtBetween(20).hi], [4, 5]);
  assert.ok(model.sqrtBetween(9).exact); assert.equal(model.sqrtBetween(9).lo, 3);
  const b1 = model.bisectSqrt(2, 1), b3 = model.bisectSqrt(2, 3);
  assert.ok(close(b1.lo, 1.4) && close(b1.hi, 1.5));
  assert.ok(close(b3.lo, 1.414) && close(b3.hi, 1.415));
  assert.ok(b3.lo * b3.lo <= 2 && 2 < b3.hi * b3.hi);
  assert.ok(close(model.roundTo(3.14159, 'hundredths'), 3.14));
  assert.ok(close(model.roundTo(2.35, 'tenths'), 2.4));
  assert.ok(close(model.roundTo(2.34, 'tenths'), 2.3));
  assert.ok(close(model.roundTo(-1.275345345345, 'hundredths'), -1.28));   // SGK t7a 028
  assert.ok(close(model.roundTo(46.333333333333, 'ones'), 46));
  assert.ok(close(model.roundTo(12591.27, 'hundreds'), 12600));             // SGK t7a 029, accuracy 50
  assert.ok(close(model.roundTo(12591.27, 'tenths'), 12591.3));             // accuracy 0,05
  assert.equal(model.placeForPrecision(0.005), 'hundredths');
  assert.equal(model.placeForPrecision(50), 'hundreds');
  assert.equal(model.classify({ sqrt: 49 }), 'rational');
  assert.equal(model.classify({ sqrt: 7 }), 'irrational');
  assert.equal(model.classify({ pi: true }), 'irrational');
  assert.equal(model.classify({ repeating: '27' }), 'rational');
  assert.equal(model.classify(-9), 'integer');
  assert.equal(model.classify(5), 'natural');
  assert.equal(model.abs(-2.5), 2.5);
});

/* ---------------------------------------------------------------- every answer of the lesson */
test('answers recomputed', () => {
  assert.equal(steps.hook.options[steps.hook.answer].text.vi, 'Không, không phân số nào cả.');
  assert.ok(close(1.4 * 1.4, 1.96) && close(1.41 ** 2, 1.9881) && close(1.414 ** 2, 1.999396));
  assert.ok(1.41421356 ** 2 < 2);
  assert.match(correct('c-cycle'), /^Bằng nhau/);
  assert.equal(correct('c-sqrt'), '5');
  assert.ok(-Math.SQRT2 > -2 && -Math.SQRT2 < -1); assert.equal(correct('c-line'), 'Giữa −2 và −1');
  // classify: what the model says must be the bucket the lesson uses
  const tag = { '√49': { sqrt: 49 }, '0,(27)': { repeating: '27' }, '√7': { sqrt: 7 }, 'π': { pi: true }, '3,14': 3.14, '−√81': -9 };
  q('p-classify').items.forEach((it) => {
    const c = model.classify(tag[it.text.vi]);
    assert.equal(it.bucket, c === 'irrational' ? 'vo-ti' : 'huu-ti', it.text.vi);
  });
  assert.equal(correct('p-sqrt'), '6'); assert.equal(Math.sqrt(36), 6);
  assert.equal(correct('p-between'), '4 và 5');
  assert.equal(correct('p-round'), '3,14');
  assert.ok(close(Math.sqrt(9 + 16), 5)); assert.match(correct('p-err'), /= 5$/);
  assert.equal(correct('p-whatif'), 'Thành 2,3, vì 4 < 5');
  const abs = q('p-abs').options.filter((o) => o.correct).map((o) => o.text.vi).sort();
  same(abs, ['|a| ≥ 0', '|−a| = |a|'].sort());
  assert.equal(correct('a-gym'), '48 m'); assert.equal(4 * Math.sqrt(144), 48);
  const side = Math.sqrt(52198.16);
  assert.ok(side > 228.469 && side < 228.4692, 'Kheops side ' + side);
  assert.equal(q('a-kheops').answer, Math.round(side * 10) / 10);
  assert.equal(q('a-kheops').answer, 228.5);
  assert.ok(close(52198.16 / 4, 13049.54));
  assert.equal(correct('a-line'), 'Nam nói đúng: √2 ≈ 1,414');
  // estimate: 31,(81) · 4,9 ≈ 32 · 5 = 160, true value 155,9…
  const exact = (31 + 81 / 99) * 4.9;
  assert.ok(close(exact, 155.909, 0.001));
  const est = model.estimateProduct(31 + 81 / 99, 4.9);
  assert.equal(est.estimate, 160);
});

test('chain pictures show the numbers their words state', () => {
  const all = chains().map((c) => c.items.map((i) => i.svg).join('')).join('');
  ['3 : 4 = 0,75', '0,(428571)', '= 1,96', '= 1,9881', '= 1,999396', '9 &lt; 10 &lt; 16 ⇒ 3 &lt; √10 &lt; 4', '≈ 155,9', '= 160', '2,35 ≈ 2,4']
    .forEach((s) => assert.ok(all.includes(s) || all.includes(s.replace(/&lt;/g, '<')), 'missing ' + s));
  // the 1 : 3 picture: four quotient digits 3 and four remainders 1
  const loop = chains()[0].items[1].svg;
  assert.equal(texts(loop).filter((t) => t.s === '3').length, 4);
  assert.equal(texts(loop).filter((t) => t.s === '1').length, 4);
});

/* ---------------------------------------------------------------- geometry */
test('hook: the joined square is drawn to the same scale (side √2 dm, area 2 dm² = half of 4 dm²)', () => {
  const m = /data-side="([\d.]+)" data-unit="([\d.]+)"/.exec(steps.hook.figure.svg);
  const side = +m[1], unit = +m[2];          // unit = px per dm; the cut sheet is 2 * unit px wide
  assert.ok(close(side / unit, Math.SQRT2, 1e-3), 'side = √2 dm');
  assert.ok(close((side * side) / ((2 * unit) ** 2), 0.5, 1e-3), 'new area is half the 2 dm × 2 dm sheet');
  assert.match(steps.hook.figure.svg, new RegExp('width="' + (2 * unit) + '" height="' + (2 * unit) + '"'));
});

function ellipses(svg) {
  return [...svg.matchAll(/<ellipse cx="([\d.]+)" cy="([\d.]+)" rx="([\d.]+)" ry="([\d.]+)"/g)].map((m) => ({ cx: +m[1], cy: +m[2], rx: +m[3], ry: +m[4] }));
}
const inside = (e, x, y) => ((x - e.cx) / e.rx) ** 2 + ((y - e.cy) / e.ry) ** 2 < 1;
const boundary = (e) => Array.from({ length: 360 }, (_, i) => [e.cx + e.rx * Math.cos(i * Math.PI / 180), e.cy + e.ry * Math.sin(i * Math.PI / 180)]);

test('set picture: N ⊂ Z ⊂ Q ⊂ R, I ⊂ R, Q and I disjoint, every sample number in its own set', () => {
  const svg = chains()[2].items[0].svg;
  assert.equal(svg, steps.summary.keyPoints[0].svg, 'the key point reuses the checked picture');
  const [R, Q, Z, N, I] = ellipses(svg);
  const within = (a, b) => boundary(a).every(([x, y]) => inside(b, x, y));
  assert.ok(within(N, Z), 'N inside Z'); assert.ok(within(Z, Q), 'Z inside Q'); assert.ok(within(Q, R), 'Q inside R'); assert.ok(within(I, R), 'I inside R');
  assert.ok(boundary(I).every(([x, y]) => !inside(Q, x, y)) && boundary(Q).every(([x, y]) => !inside(I, x, y)), 'Q and I do not touch');
  const at = (s) => { const t = texts(svg).find((x) => x.s === s); assert.ok(t, 'label ' + s); return [t.x, t.y - 7]; };
  const only = (s, own, notIn) => { const p = at(s); assert.ok(inside(own, ...p), s + ' inside its set'); notIn.forEach((e) => assert.ok(!inside(e, ...p), s + ' outside the inner set')); };
  only('5', N, []);
  only('−3', Z, [N]);
  only('1/2', Q, [Z]);
  only('√2', I, [Q]);
  only('π', I, [Q]);
  only('ℕ', N, []); only('ℤ', Z, [N]); only('ℚ', Q, [Z, I]); only('𝕀', I, [Q]); only('ℝ', R, [Q, I]);
});

test('number lines put every point where its value is', () => {
  const line = chains()[2].items[1].svg;
  const dots = [...line.matchAll(/<circle cx="([\d.]+)" cy="132"/g)].map((m) => +m[1]);
  const X = (v) => 34 + (v + 2) * (366 - 34) / 6;
  [-Math.sqrt(3), 1 / 3, Math.SQRT2, Math.PI].forEach((v) => assert.ok(dots.some((d) => Math.abs(d - X(v)) < 0.02), 'point ' + v));
});

/* ---------------------------------------------------------------- the widget in a fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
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
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) {
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounts');
  assert.equal(env.warnings.length, 0, env.warnings.join(' | '));
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  return {
    host, done, role, inst,
    press: (r, value) => {
      const box = role(r);
      const btn = value === undefined ? box : findAll(box, (n) => n.tag === 'button' && n.attrs['data-value'] === String(value))[0];
      assert.ok(btn, 'button ' + r + '/' + value);
      click(btn);
    },
    svgText: () => findAll(host, (n) => n.tag === 'text')
  };
}

test('widget: nothing is done at mount; all four explore tasks are reachable with buttons', () => {
  const w = mount();
  assert.equal(w.done.length, 0);
  const taskIds = steps.explore.tasks.map((t) => t.id).sort();
  w.press('frac', '3-4'); w.press('step'); w.press('step');
  assert.ok(w.done.includes('chia-dung'), '3 : 4 stops after two digits');
  w.press('frac', '5-18'); w.press('step');
  assert.ok(!w.done.includes('chu-ki'), 'one digit is not yet a cycle');
  w.press('step');
  assert.ok(w.done.includes('chu-ki'), '5 : 18 shows its period 7');
  w.press('mode', 'sqrt'); w.press('n', '70'); w.press('tighten');
  assert.ok(w.done.includes('chen-giua'));
  w.press('mode', 'round'); w.press('val', 'half'); w.press('place', 'tenths');
  assert.ok(w.done.includes('nam-len'));
  same([...new Set(w.done)].sort(), taskIds);
});

test('widget: SVG text is at least 28 (English line 22) and the digit cells never reach the remainder ring', () => {
  const w = mount();
  const checkSizes = () => w.svgText().forEach((n) => {
    const size = +n.attrs['font-size'], en = /\ben\b/.test(n.attrs.class || '');
    assert.ok(size >= (en ? 22 : 28), 'font ' + size + ' for ' + (n.attrs.text || n.textContent));
  });
  model.DIVISIONS.forEach((d) => {
    w.press('frac', d.id);
    for (let k = 0; k < 9; k++) w.press('step');
    checkSizes();
    const cells = findAll(w.host, (n) => n.tag === 'rect' && n.attrs.height === '44');
    cells.forEach((c) => assert.ok(+c.attrs.x + +c.attrs.width <= 400, d.id + ' cell runs into the ring'));
    const exp = model.longDivision(d.p, d.q, 60);
    assert.equal(cells.length, exp.digits.length, d.id + ' shows every digit up to the end of the first period');
  });
  w.press('mode', 'sqrt');
  model.AREAS.forEach((n) => {
    w.press('n', String(n));
    for (let k = 0; k < 6; k++) w.press('tighten');
    checkSizes();
    const sq = findAll(w.host, (x) => x.tag === 'rect' && x.attrs.rx === '3')[0];
    assert.ok(close(+sq.attrs.width, Math.sqrt(n) * 11, 1e-6), 'square side drawn to scale for S = ' + n);
  });
  w.press('mode', 'round');
  model.VALUES.forEach((v) => ['hundreds', 'ones', 'tenths', 'hundredths', 'thousandths'].forEach((p) => {
    w.press('val', v.id); w.press('place', p); checkSizes();
  }));
});

test('Rule 91: SVG boxed labels fit inside their enclosing rect with 16px margin', () => {
  function checkBoxFit(svg) {
    const rects = [...svg.matchAll(/<rect\b([^>]*?)\/?>/g)].map((m) => {
      const a = m[1];
      const g = (k) => { const r = new RegExp(k + '="([\\d.]+)"').exec(a); return r ? +r[1] : 0; };
      return { x: g('x'), y: g('y'), w: g('width'), h: g('height') };
    }).filter((r) => r.w > 0 && r.h > 0 && r.w < 395);
    const issues = [];
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const g = (k) => { const r = new RegExp(k + '="([\\d.]+)"').exec(a); return r ? +r[1] : 0; };
      const tx = g('x'), ty = g('y'), fs = g('font-size') || 16;
      const isEn = /class="[^"]*\ben\b/.test(a);
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h + 12)
        .sort((p, q) => p.w * p.h - q.w * q.h)[0];
      if (!box) continue;
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= box.w - 16) issues.push({ txt, est: +est.toFixed(1), lim: box.w - 16 });
    }
    return issues;
  }
  const allSvgs = [];
  const walk = (v) => {
    if (typeof v === 'string' && v.includes('<svg')) allSvgs.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(lesson);
  assert.ok(allSvgs.length > 0);
  allSvgs.forEach((svg, idx) => {
    const bad = checkBoxFit(svg);
    assert.equal(bad.length, 0, 'SVG #' + idx + ' overflow: ' + JSON.stringify(bad));
  });
  const synth = '<svg viewBox="0 0 200 100"><rect x="10" y="10" width="80" height="40"/><text x="50" y="35" font-size="20">Nhãn quá dài tràn khung</text></svg>';
  assert.ok(checkBoxFit(synth).length > 0, 'negative self-test must catch overflowing label');
});

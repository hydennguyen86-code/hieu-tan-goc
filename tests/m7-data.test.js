/* m7-data (Toán 7 Bài 17–19): the pure model, every chart measured from its SVG (sector angles from the path
 * coordinates, point and bar heights against the data table), every answer recomputed from the question text,
 * the SGK scope (no mean/median/mode, no "tần số tương đối"), and the chart lab driven in a small fake DOM. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-data', WIDGET = ID + '/chart-lab';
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
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps || 0.05), (msg || '') + ': ' + a + ' vs ' + b);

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
const textsOf = (svg, cls) => [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].filter((x) => !cls || x[1].includes('class="' + cls + '"')).map((x) => x[2]);

/* sector angle measured from "M cx,cy L x0,y0 A r,r 0 large 1 x1,y1 Z" */
function bearing(cx, cy, x, y) { let a = Math.atan2(x - cx, cy - y) * 180 / Math.PI; if (a < 0) a += 360; return a; }
function sectorsOf(svg) {
  return [...svg.matchAll(/<path class="slice" data-pct="([\d.]+)" data-deg="([\d.]+)"[^>]* d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) A([\d.]+),[\d.]+ 0 (\d) 1 ([\d.]+),([\d.]+) Z"/g)].map((x) => {
    const [cx, cy, x0, y0, r, large, x1, y1] = [x[3], x[4], x[5], x[6], x[7], x[8], x[9], x[10]].map(Number);
    let span = bearing(cx, cy, x1, y1) - bearing(cx, cy, x0, y0);
    if (span <= 0) span += 360;
    near(Math.hypot(x0 - cx, y0 - cy), r, 0.05, 'start point on the circle');
    near(Math.hypot(x1 - cx, y1 - cy), r, 0.05, 'end point on the circle');
    assert.equal(large, span > 180 ? 1 : 0, 'large-arc flag');
    return { pct: Number(x[1]), deg: Number(x[2]), span };
  });
}

/* ================= 1. the model ================= */
test('model: numbers and data', () => {
  assert.equal(m.num(3.6), '3,6'); assert.equal(m.num(3.6, 'en'), '3.6'); assert.equal(m.num(12000), '12 000');
  assert.equal(m.num(-40), '−40'); assert.equal(m.signed(60), '+60'); assert.equal(m.signed(-40), '−40');
  const S = m.SETS.sport;
  assert.equal(S.rows.length, 40);
  same(m.tally(S.rows, S.keys), { counts: [16, 12, 8, 4], total: 40 });
  const sl = m.slices(S.counts);
  same(sl.map((x) => x.pct), [40, 30, 20, 10]);
  same(sl.map((x) => x.deg), [144, 108, 72, 36]);
  assert.equal(m.sum(sl.map((x) => x.pct)), 100);
  assert.equal(m.sum(sl.map((x) => x.deg)), 360);
  sl.forEach((x) => assert.equal(m.angleOf(x.pct), x.deg, 'deg = pct × 3.6'));
  same(m.angleChoices(12, 40).map((c) => [c.v, c.ok]), [[30, false], [43.2, false], [108, true]]);
  const R = m.SETS.rain.values;
  same(m.rises(R), [20, 20, 60, -40, -40]);
  assert.equal(m.biggestRise(R), 3, 'June (index 3) rose most');
  assert.equal(m.diff(R, 0, 3), 100);
  assert.equal(m.times(R, 0, 3), 6);
});

/* ================= 2. every chart measured ================= */
test('figures: every pie sector spans pct × 3.6° measured from its path, and pie sets sum to 100%', () => {
  let pies = 0;
  allFigures().forEach(({ where, svg }) => {
    const sec = sectorsOf(svg);
    const all = [...svg.matchAll(/<path class="slice"/g)].length;
    assert.equal(sec.length, all, where + ': every slice parsed');
    sec.forEach((s) => { near(s.span, s.pct * 3.6, 0.1, where + ' sector ' + s.pct + '%'); near(s.deg, s.pct * 3.6, 0.01, where + ' data-deg'); });
    if (/class="en"[^>]*>[^<]*Football 40%/.test(svg) || /Pho 45%/.test(svg)) {
      pies++;
      near(m.sum(sec.map((s) => s.pct)), 100, 0.01, where + ' sums to 100%');
      near(m.sum(sec.map((s) => s.span)), 360, 0.2, where + ' fills the circle');
    }
  });
  assert.ok(pies >= 5, 'the full pie charts were checked (' + pies + ')');
});

test('figures: legend percentages match the sectors (breakfast 9, 5, 4, 2 of 20)', () => {
  const br = steps.apply.figure.svg;
  same(sectorsOf(br).map((s) => s.pct), [45, 25, 20, 10]);
  ['Phở 45%', 'Bánh mì 25%', 'Xôi 20%', 'Cháo 10%'].forEach((t) => assert.ok(textsOf(br).includes(t), t));
  ['Pho 45%', 'Bread 25%', 'Sticky rice 20%', 'Porridge 10%'].forEach((t) => assert.ok(textsOf(br).includes(t), t));
});

test('figures: line-graph points sit at value × unit above zero, in table order', () => {
  const g = m.rainFrame(), R = m.SETS.rain.values;
  let graphs = 0;
  allFigures().forEach(({ where, svg }) => {
    const pts = [...svg.matchAll(/<circle class="pt" data-v="(\d+)" data-i="(\d)" cx="([\d.]+)" cy="([\d.]+)"/g)];
    if (!pts.length) return;
    graphs++;
    assert.equal(pts.length, 6, where);
    pts.forEach((p, i) => {
      assert.equal(Number(p[2]), i);
      assert.equal(Number(p[1]), R[i], where + ' value in table order');
      near(g.zeroY - Number(p[4]), R[i] * g.unit, 0.02, where + ' height of month ' + (i + 3));
      if (i) assert.ok(Number(p[3]) > Number(pts[i - 1][3]), 'time goes right');
    });
    const tick120 = g.ticks.find((t) => t.v === 120);
    near(tick120.y, g.y0, 0.01, 'the 120 tick is the top of the plot');
  });
  assert.ok(graphs >= 6, 'line graphs checked: ' + graphs);
  const hot = blocks[7].items[2].svg;
  assert.match(hot, /class="hot" data-from="2"/, 'month 5 to 6 highlighted');
  ['+20', '+20', '+60', '−40', '−40'].forEach((t) => assert.ok(textsOf(hot).includes(t), t));
  assert.ok(textsOf(blocks[7].items[1].svg).includes('40 mm'), 'gap 80 − 40 drawn');
});

test('figures: bars are value × unit tall', () => {
  const g = m.sportFrame(), bars = [...blocks[4].items[0].svg.matchAll(/<rect class="bar" data-v="(\d+)" x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="([\d.]+)"/g)];
  same(bars.map((b) => Number(b[1])), [16, 12, 8, 4]);
  bars.forEach((b) => { near(Number(b[3]), Number(b[1]) * g.unit, 0.02, 'height'); near(Number(b[2]) + Number(b[3]), g.zeroY, 0.02, 'stands on zero'); });
});

test('figures: angle rows, hook and number format', () => {
  const ang = blocks[4].items[2].svg;
  ['55% × 3,6° = 198°', '20% × 3,6° = 72°', '15% × 3,6° = 54°', '10% × 3,6° = 36°'].forEach((t) => assert.ok(textsOf(ang).includes(t), t));
  ['55% × 3.6° = 198°', '10% × 3.6° = 36°'].forEach((t) => assert.ok(textsOf(ang).includes(t), t));
  /* the hook asks how many students 40% is: the picture must not give 16 */
  assert.ok(textsOf(steps.hook.figure.svg).includes('40% là mấy bạn?'));
  assert.doesNotMatch(steps.hook.figure.svg, />[^<]*\b16\b[^<]*</);
  assert.equal(40 * 40 / 100, 16);
  allFigures().forEach(({ where, svg }) => {
    textsOf(svg, 'en').forEach((t) => assert.doesNotMatch(t, /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i, where + ' en text: ' + t));
    textsOf(svg, 'en').forEach((t) => assert.doesNotMatch(t, /\d,\d/, where + ' en decimal comma: ' + t));
    textsOf(svg).forEach((t) => assert.doesNotMatch(t, /(^|\s)-\d/, where + ' hyphen minus: ' + t));
    [...svg.matchAll(/font-size="(\d+)"/g)].forEach((f) => assert.ok(Number(f[1]) >= 14, where + ' font ' + f[1]));
  });
});

/* ================= 3. every answer recomputed ================= */
test('answers recomputed from the question text', () => {
  assert.equal(steps.hook.answer, 1); assert.match(steps.hook.options[1].text.vi, /16/);
  assert.equal(qOf('sector-angle').answer, 30 * 3.6);
  same(qOf('sector-angle').commonErrors.map((e) => e.value), [30, 12 * 3.6, 360 / 3]);
  assert.equal(qOf('predict').answer, 300 * 30 / 100);
  same(qOf('predict').commonErrors.map((e) => e.value), [30, 300 * 70 / 100, 300 / 30]);
  assert.equal(qOf('rain-gap').answer, 120 - 20);
  same(qOf('rain-gap').commonErrors.map((e) => e.value), [120 + 20, 20, 120 / 20]);
  assert.equal(qOf('breakfast-angle').answer, 9 / 20 * 100 * 3.6);
  same(qOf('breakfast-angle').commonErrors.map((e) => e.value), [45, 9 * 3.6, 9]);
  assert.match(correct(qOf('two-classes')).text.vi, /16.*12/); assert.equal(40 * 40 / 100, 16); assert.equal(60 * 20 / 100, 12);
  assert.match(correct(qOf('count-not-percent')).text.vi, /16/);
  assert.match(correct(checkOf('steepest')).text.vi, /Tháng 6: tăng 60/);
  assert.equal(m.SETS.rain.values[3] - m.SETS.rain.values[2], 60);
  assert.match(correct(checkOf('bus-line')).text.vi, /Không là số/);
  same(qOf('classify-rows').items.map((i) => i.bucket), ['num', 'nonum', 'nonum', 'nonum']);
  // the "90 mm between the months" myth: (60 + 120) / 2 = 90
  assert.equal((60 + 120) / 2, 90);
  questions.concat(blocks.filter((b) => b.type === 'check').map((b) => b.question)).forEach((q) => {
    if (q.options) { correct(q); q.options.filter((o) => !o.correct).forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option explains')); }
    if (q.commonErrors) q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer, q.id + ' error differs from answer'));
    assert.ok(q.explain, q.id + ' explain');
  });
});

test('scope: Bài 17–19 only (no mean/median/mode, "tần số tương đối" is Toán 9), SGK axis names', () => {
  const all = JSON.stringify(lesson);
  assert.doesNotMatch(all, /trung bình cộng|số trung vị|trung vị|mốt|tần số tương đối|median|\bthe mean\b|\bmean of|\bthe mode\b|relative frequency/i);
  assert.doesNotMatch(all, /trục tung|trục hoành/);
  assert.match(all, /trục ngang/); assert.match(all, /trục đứng/);
  assert.match(all, /định lượng/); assert.match(all, /định tính/); assert.match(all, /tính đại diện/);
  assert.doesNotMatch(all, /phải bắt đầu từ 0/, 'SGK Bài 19: the vertical axis need not start at 0');
});

/* ================= 4. the lab in a fake DOM ================= */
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
  const buttons = (r) => findAll(host, (n) => n.tag === 'button' && n.attrs['data-role'] === r);
  return {
    host, done, role, buttons,
    text: (r) => role(r).textContent,
    svg: () => findAll(host, (n) => n._html).map((n) => n._html).join(''),
    press: (r, value) => {
      const btn = buttons(r).find((n) => n.attrs['data-value'] === String(value));
      assert.ok(btn, r + '/' + value + ' exists'); click(btn);
    }
  };
}

test('lab: nothing ticked on load; a wrong sport does not place the vote', () => {
  const w = mount();
  same(w.done, []);
  const S = m.SETS.sport, first = S.rows[0], wrong = S.keys.find((k) => k !== first);
  w.press('sport-btn', wrong);
  assert.match(w.text('msg'), /không phải/);
  assert.match(w.text('table'), /Tổng.*0/s);
  w.press('sport-btn', first);
  assert.match(w.text('msg'), /1\/40/);
});

test('lab: every task is reached by real presses', () => {
  const w = mount();
  const S = m.SETS.sport;
  S.rows.forEach((k) => w.press('sport-btn', k));
  same(w.done, ['sort-all']);
  assert.match(w.text('table'), /40%.*30%.*20%.*10%.*100%/s);

  w.press('tab-btn', 'pie');
  [[40, 57.6], [30, 43.2], [], []].forEach((wrongs, i) => {
    wrongs.forEach((v) => { w.press('angle-btn', v); assert.ok(!w.done.includes('pie-angle')); });
    if (i === 0) assert.equal([...w.svg().matchAll(/class="slice"/g)].length, 0, 'wrong angles draw nothing');
    w.press('angle-btn', m.slices(S.counts)[i].deg);
  });
  assert.ok(w.done.includes('pie-angle'));
  assert.equal(sectorsOf(w.svg()).length, 4);
  assert.doesNotMatch(w.svg(), /\sy="[^"]*"[^>]*\sy="/, 'no text has two y attributes');
  assert.match(w.text('msg'), /144° \+ 108° \+ 72° \+ 36° = 360°/);

  w.press('tab-btn', 'line');
  w.press('month-btn', 0); w.press('month-btn', 2);
  assert.ok(!w.done.includes('line-read'), 'months 3 and 5 are not the asked pair');
  w.press('month-btn', 0); w.press('month-btn', 3);
  assert.ok(w.done.includes('line-read'));
  assert.match(w.text('readout'), /\+100 mm/);
  assert.match(w.text('readout'), /120 : 20 = 6/);
  w.press('month-btn', 3); w.press('month-btn', 5);
  assert.match(w.text('readout'), /40 : 120 ≈ 0,33/, 'inexact ratio marked ≈');

  w.press('rise-btn', 4);
  assert.match(w.text('msg'), /GIẢM 40/);
  w.press('rise-btn', 1);
  assert.ok(!w.done.includes('biggest-rise'));
  w.press('rise-btn', 3);
  assert.ok(w.done.includes('biggest-rise'));
  assert.match(w.svg(), /class="hot" data-from="2"/);
  same(w.done.slice().sort(), ['biggest-rise', 'line-read', 'pie-angle', 'sort-all']);
  same(steps.explore.tasks.map((t) => t.id).sort(), w.done.slice().sort(), 'the lab ticks exactly the lesson tasks');
});

/* Ideas added 10/12/2026 (Illustrative Mathematics 6–8, idea only; nguồn mở đợt 3). */
test('nguồn mở đợt 3: version, new blocks in place, old ids kept, 126° sector drawn true', () => {
  assert.equal(lesson.version, 7);
  assert.ok(blocks.length <= 14);
  const chainAt = blocks.findIndex((b) => b.type === 'chain' && b.title.vi === 'Đọc biểu đồ đoạn thẳng');
  assert.equal(blocks[chainAt + 1].type, 'figure');
  assert.match(blocks[chainAt + 1].svg, /Theo thời gian/);
  const ids = blocks.map((b) => b.type === 'check' ? b.question.id : b.type);
  assert.equal(ids[ids.indexOf('m7-da-chk-pick-pair') - 1], 'steepest');
  const pair = checkOf('m7-da-chk-pick-pair');
  assert.equal(correct(pair).text.vi, '(1) Quạt tròn, (2) Đoạn thẳng');
  assert.match(pair.figure.svg, /Minh hoạ/);
  assert.doesNotMatch(pair.figure.svg, /<path d="M\d/, 'no chart drawn in the tables picture');
  const a = steps.apply.questions.map((x) => x.id);
  assert.equal(a[a.indexOf('m7-da-apply-angle-to-pct') - 1], 'representative');
  ['classify-rows', 'breakfast-angle', 'representative', 'a-chart-sort', 'a-own'].forEach((id) => assert.ok(a.includes(id), id));
  const q = qOf('m7-da-apply-angle-to-pct');
  assert.equal(correct(q).text.vi, '35%');
  assert.equal(126 / 3.6, 35);
  assert.match(q.figure.svg, /Minh hoạ/);
  const mm = q.figure.svg.match(/<path d="M124,120 L([\d.]+),([\d.]+) A76,76 0 0 1 ([\d.]+),([\d.]+) Z"/);
  assert.ok(mm, 'sector path');
  const ang = (x, y) => (Math.atan2(x - 124, -(y - 120)) * 180 / Math.PI + 360) % 360;
  assert.ok(Math.abs(ang(+mm[3], +mm[4]) - ang(+mm[1], +mm[2]) - 126) < 0.5);
  [blocks[chainAt + 1].svg, pair.figure.svg, q.figure.svg].forEach((svg) => {
    [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18, m[0]));
  });
});

test('figures: text fits its canvas and enclosing box (luật 91)', () => {
  allFigures().forEach(({ where, svg }) => {
    const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
    assert.ok(vb, where + ' has viewBox');
    const W = +vb[1];
    const boxes = [...svg.matchAll(/<rect\b([^>]*)\/>/g)].map((mm) => {
      const a = mm[1];
      const val = (k) => { const r = new RegExp('\\b' + k + '="([\\d.]+)"').exec(a); return r ? +r[1] : 0; };
      return { x: val('x'), y: val('y'), w: val('width'), h: val('height') };
    }).filter((r) => r.w > 0 && r.w < W - 1);
    [...svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].forEach((mm) => {
      const attrsStr = mm[1];
      if (/rotate\(/.test(attrsStr)) return;
      const fsM = /font-size="([\d.]+)"/.exec(attrsStr);
      const xM = /\bx="([\d.]+)"/.exec(attrsStr);
      const yM = /\by="([\d.]+)"/.exec(attrsStr);
      if (!fsM) return;
      const fs = +fsM[1], x = xM ? +xM[1] : 0, y = yM ? +yM[1] : 0;
      const raw = mm[2];
      const lines = raw.includes('<tspan') ? [...raw.matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map((t) => t[1]) : [raw];
      lines.forEach((txt) => {
        const clean = txt.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
        if (!clean) return;
        const est = clean.length * 0.55 * fs;
        assert.ok(est < W - 16, where + ': "' + clean + '" (' + est.toFixed(1) + ') exceeds canvas ' + (W - 16));
        const box = boxes.filter((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h).sort((a, b) => a.w - b.w)[0];
        if (box) assert.ok(est < box.w - 16, where + ': "' + clean + '" (' + est.toFixed(1) + ') exceeds box ' + (box.w - 16));
      });
    });
  });
});

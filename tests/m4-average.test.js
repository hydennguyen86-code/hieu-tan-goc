/* Unit tests for m4-average: pure widget model, real DOM interactions (San cột),
 * recalculated answers (whole-number averages, zero-counts, missing-value problems),
 * exact SVG counts, and the Rule 91 checker with one bad sample per kind of defect. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function count(svg, cls) {
  return (String(svg || '').match(new RegExp('class="[^"]*\\b' + cls + '\\b', 'g')) || []).length;
}
const { KL } = load({ lessons: ['m4-average'] });
const L = KL.lessons['m4-average'];
const W = KL.widgets['m4-average/level-bars'];
const M = W.model;

test('m4-average: version bumped to 2, lesson validates cleanly, pure model preserves sum', () => {
  assert.equal(L.version, 2);
  assert.deepStrictEqual([...KL.validate.lesson(L)], []);
  assert.equal(M.LEVELS.length, 3);
  assert.deepEqual(Array.from(M.LEVELS, (lv) => Array.from(lv.start)), [[2, 5, 5], [1, 2, 3, 6], [3, 4, 5, 6, 7]]);
  assert.deepEqual(Array.from(M.LEVELS, (lv) => M.average(lv.start)), [4, 3, 5], 'three different equal heights: 4 cannot be guessed each time');
  assert.deepEqual(Array.from(M.LEVELS, (lv) => M.stepsToEven(lv.start)), [2, 3, 3]);

  M.LEVELS.forEach((lv) => {
    const startSum = M.sum(lv.start);
    const avg = M.average(lv.start);
    assert.ok(Number.isInteger(avg), lv.id + ' average must be integer');
    assert.ok(M.stepsToEven(lv.start) <= 5, lv.id + ' must finish within 5 clicks');

    let cur = lv.start.slice();
    while (!M.isEven(cur)) {
      const next = M.moveOne(cur);
      assert.equal(M.sum(next), startSum, 'sum stays constant');
      cur = next;
    }
    assert.ok(cur.every((v) => v === avg));
    assert.equal(count(M.barsSvg(lv.start), 'bar-block'), startSum);
    assert.equal(count(M.barsSvg(cur), 'bar-block'), startSum);
    assert.equal(count(M.barsSvg(cur), 'avg-line'), 1);
  });
});

/* ---------------- the real widget code on a small fake DOM ---------------- */
function fakeDom() {
  class Txt { constructor(t) { this.nodeType = 3; this.textContent = String(t); } }
  class El {
    constructor(tag) { this.nodeType = 1; this.tagName = tag.toUpperCase(); this.className = ''; this.attrs = {}; this.style = {}; this.children = []; this.listeners = {}; this._text = ''; this._html = ''; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) { if (c && c.nodeType === 11) { c.children.forEach((x) => this.children.push(x)); c.children = []; } else if (c) this.children.push(c); return c; }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; }
    get firstChild() { return this.children[0] || null; }
    querySelector() { return null; }
    querySelectorAll() { return []; }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    fire(ev, target) { (this.listeners[ev] || []).forEach((fn) => fn({ target: target || this })); }
    set innerHTML(v) { this._html = String(v); this.children = []; }
    get innerHTML() { return this._html; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
  }
  return { head: new El('head'), body: new El('body'), documentElement: new El('html'), createElement: (t) => new El(t), createElementNS: (_, t) => new El(t),
    createTextNode: (s) => new Txt(s), createDocumentFragment: () => ({ nodeType: 11, children: [], appendChild(c) { this.children.push(c); return c; } }), getElementById: () => null, querySelector: () => null };
}
function nodesOf(root, pred) {
  const out = [];
  (function walk(n) { if (!n || typeof n !== 'object') return; if (n.nodeType === 1 && pred(n)) out.push(n); (n.children || []).forEach(walk); })(root);
  return out;
}
function mountWidget(id) {   // -> { host, done, by(attr, value), drawing() } with the real js/i18n.js, js/svg.js, js/components.js
  const env = load({ lessons: [id] }), doc = fakeDom();
  env.ctx.document = doc; env.ctx.window = env.ctx;
  ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach(env.run);
  const host = doc.createElement('div'), done = [];
  env.KL.widgets[env.KL.lessons[id].steps.explore.widget](host, { done: (t) => done.push(t) });
  return { host, done,
    by: (attr, value) => { const n = nodesOf(host, (x) => x.attrs[attr] === value); assert.equal(n.length, 1, attr + '=' + value); return n[0]; },
    drawing: () => { const s = nodesOf(host, (x) => x.tagName === 'SVG')[0]; return '<svg viewBox="' + s.attrs.viewBox + '">' + nodesOf(s, (x) => x._html).map((x) => x._html).join('') + '</svg>'; } };
}

test('m4-average: real clicks complete the three tasks once each; every state of every level fits (rule 91)', () => {
  const w = mountWidget('m4-average'), move = () => w.by('data-action', 'move').fire('click');
  const seen = [], look = (name) => { const s = w.drawing(); seen.push(s); assert.deepEqual(layoutErrors(s, 'widget ' + name), []); };
  assert.deepEqual(w.done, []);
  look('c3 start');
  move(); look('c3 one move');
  assert.deepEqual(w.done, ['move-one']);
  move(); look('c3 even');
  assert.deepEqual(w.done, ['move-one', 'level-one']);
  for (const [level, clicks] of [['c4', 3], ['c5', 3]]) {
    w.by('data-level', level).fire('click'); look(level + ' start');
    for (let i = 0; i < clicks; i++) { assert.ok(!M.isEven(barValues(seen.at(-1))), level + ' not level before click ' + (i + 1)); move(); look(level + ' click ' + (i + 1)); }
    assert.ok(M.isEven(barValues(seen.at(-1))), level + ' level after ' + clicks + ' clicks');
  }
  assert.deepEqual(w.done, ['move-one', 'level-one', 'level-two'], 'each task reported once');
  assert.deepEqual([...w.done].sort(), Array.from(L.steps.explore.tasks, (t) => t.id).sort());
  seen.forEach((s) => {
    assert.ok(!/Σ/.test(s));
    const v = barValues(s), even = M.isEven(v);
    assert.equal(count(s, 'bar-block'), M.sum(v));
    assert.match(s, new RegExp(even ? '>Mỗi cột: ' + v[0] + '<' : '>Tổng: ' + M.sum(v) + '<'));
    assert.match(s, new RegExp(even ? '>Each bar: ' + v[0] + '<' : '>Total: ' + M.sum(v) + '<'));
  });
});
/** The numbers written under the bars. */
function barValues(svg) { return [...svg.matchAll(/<text x="\d+" y="226"[^>]*>(\d+)<\/text>/g)].map((x) => Number(x[1])); }

test('m4-average: all lesson math answers, zero-count logic, SVG block counts and related links', () => {
  // Hook: 15/3 = 5 > 20/5 = 4 -> answer 2
  assert.equal(L.steps.hook.answer, 2);
  assert.equal(15 / 3, 5);
  assert.equal(20 / 5, 4);
  assert.equal(count(L.steps.hook.figure.svg, 'obj-kid-a'), 3);
  assert.equal(count(L.steps.hook.figure.svg, 'obj-kid-b'), 5);

  // c2: 3-bar block chart (6, 7, 11) -> total 24 blocks, mean 8 (matches none of 6, 7, 11)
  const c2 = L.steps.why.blocks.find((bl) => bl.type === 'check' && bl.question.id === 'm4av-c2').question;
  assert.equal(c2.answer, (6 + 7 + 11) / 3);
  assert.equal(count(c2.figure.svg, 'c2-block'), 6 + 7 + 11);

  // p2: three days at 12 on average, then 16: (12 * 3 + 16) / 4 = 13, not (12 + 16) / 2 = 14
  const p2 = L.steps.practice.questions.find((q) => q.id === 'm4av-p2');
  assert.equal(p2.answer, (12 * 3 + 16) / 4);
  assert.equal(p2.answer, 13);
  assert.match(p2.prompt.vi, /12 kg.*16 kg/);

  // p3: 60 : 3 = 20 is correct arithmetic on a correct total; only the divisor is wrong (4 weeks -> 15)
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm4av-p3');
  assert.equal(20 + 0 + 16 + 24, 60);
  assert.equal(60 / 3, 20);
  assert.deepEqual(Array.from(p3.options, (o) => !!o.correct), [false, true, false]);
  assert.match(p3.options[1].feedback.vi, /60 : 4 = 15/);
  assert.equal(60 / 4, 15);

  // p4: mean 7 over 3 days, 6 more pages -> 9
  const p4 = L.steps.practice.questions.find((q) => q.id === 'm4av-p4');
  assert.equal((7 * 3 + 6) / 3, 9);
  assert.deepEqual(Array.from(p4.options, (o) => [o.text.vi, !!o.correct]), [['13 trang', false], ['7 trang', false], ['9 trang', true]]);

  // a1: (12+9+9)/3 = 10; 70/10 = 7
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm4av-a1');
  assert.equal(a1.answer, 70 / ((12 + 9 + 9) / 3));

  // p1: missing number 9 * 4 - (8 + 10 + 7) = 11 (options do not print equations)
  const p1 = L.steps.practice.questions.find((q) => q.id === 'm4av-p1');
  const p1Right = p1.options.find((o) => o.correct);
  assert.equal(9 * 4 - (8 + 10 + 7), 11);
  assert.equal(p1Right.text.vi, '11');

  // a2: 18 * 4 - (14 + 19 + 11 + 16) = 12 points short in all (3 per game)
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm4av-a2');
  const a2Right = a2.options.find((o) => o.correct);
  assert.match(a2.prompt.vi, /trung bình 18 điểm.*14, 19, 11, 16/);
  assert.equal(18 * 4 - (14 + 19 + 11 + 16), 12);
  assert.equal(18 - (14 + 19 + 11 + 16) / 4, 3);
  assert.equal(a2Right.text.vi, '12 điểm');
  assert.deepEqual(Array.from(a2.options, (o) => !!o.correct), [false, true, false]);
  assert.equal(a2.options[0].text.vi, '3 điểm');

  // a3: letter expression (13+21+23)/3 = 19 (options do not print equations)
  const a3 = L.steps.apply.questions.find((q) => q.id === 'm4av-a3');
  const a3Right = a3.options.find((o) => o.correct);
  assert.equal((13 + 21 + 23) / 3, 19);
  assert.equal(a3Right.text.vi, '19 chiếc/ngày');

  // a4 (open): four numbers with mean 12, none equal to 12; the sample answer fits both conditions
  const a4 = L.steps.apply.questions.find((q) => q.id === 'm4av-a4');
  assert.equal(a4.type, 'open');
  assert.equal(a4.points.length, 3);
  const sample = a4.model.vi.match(/Ví dụ (\d+), (\d+), (\d+) và (\d+) trang/).slice(1).map(Number);
  assert.equal(M.sum(sample), 12 * 4);
  assert.ok(sample.every((v) => v !== 12));
  assert.deepEqual(a4.model.en.match(/For example (\d+), (\d+), (\d+) and (\d+)/).slice(1).map(Number), sample);

  // Related links
  const linked = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(linked.includes('m3-data-tables') && linked.includes('m4-expressions'));
});

test('m4-average: pictures count what they say (hook cards, leveling, method, zero day, teams, summary)', () => {
  const st = L.steps, chain = st.why.blocks.filter((x) => x.type === 'chain').flatMap((x) => Array.from(x.items, (i) => i.svg));
  const [level, method, zero, teams] = chain, columns = (svg, cls) => {
    const by = {};
    for (const x of svg.matchAll(new RegExp('class="' + cls + '" x="([\\d.]+)"', 'g'))) by[x[1]] = (by[x[1]] || 0) + 1;
    return Object.keys(by).map(Number).sort((a, c) => a - c).map((k) => by[k]);
  };
  const hook = st.hook.figure.svg, rows = (cls) => { const by = {}; for (const x of hook.matchAll(new RegExp('class="' + cls + '" x="[\\d.]+" y="([\\d.]+)"', 'g'))) by[x[1]] = (by[x[1]] || 0) + 1; return Object.values(by); };
  assert.deepEqual([count(hook, 'obj-card-a'), count(hook, 'obj-card-b')], [15, 20]);
  assert.ok(!rows('obj-card-a').includes(5) && rows('obj-card-a').length !== 3, 'cards of Team A are not shared out');
  assert.ok(rows('obj-card-b').length !== 5, 'cards of Team B are not shared out');
  assert.deepEqual(Array.from(st.hook.options, (o) => o.text.vi), ['Tổ B', 'Hai tổ như nhau', 'Tổ A']);
  assert.deepEqual([columns(level, 'lv-before'), columns(level, 'lv-after')], [[2, 3, 4], [3, 3, 3]]);
  assert.deepEqual([columns(method, 'fm-parts'), columns(method, 'fm-total'), columns(method, 'fm-equal')], [[3, 5, 7], [15], [5, 5, 5]]);
  assert.notDeepEqual(columns(method, 'fm-parts'), [4, 6, 8], 'not the numbers of check c1');
  assert.deepEqual([count(zero, 'obj-slot'), count(zero, 'obj-coin')], [5, 3 + 2 + 0 + 4 + 1]);
  assert.deepEqual([count(teams, 'cmp-kid'), count(teams, 'cmp-card')], [2 + 4, 6 + 8]);
  assert.match(teams, /6 : 2 = 3/); assert.match(teams, /8 : 4 = 2/);
  const map = st.summary.figure.svg;
  assert.deepEqual([columns(map, 'sum-parts'), columns(map, 'sum-total'), columns(map, 'sum-equal')], [[2, 4], [6], [2, 2, 2]]);
  assert.equal((2 + 0 + 4) / 3, 2);
});

/* ---------------- Rule 91: layout of EVERY figure and of the main widget states ----------------
 * Width <= 400; font >= 21 VI / plain, >= 18 EN; text width = 0.55 x size x characters; 2 px from all four canvas edges; inside a
 * frame: width <= frame - 16, 6 px from its sides, 2 px from top and bottom; no two labels on top of each other in VI, EN or VI+EN
 * mode; <g transform="translate|scale"> is added up; EN line >= 1.1 x size below the VI line; a "vi" text always has its "en" partner
 * and text that is the same in both languages carries no class (css/app.css would hide it in EN mode); no label over a drawn stroke
 * or the edge of a shape (unless a filled shape painted later sits behind it); no arrow over a frame line. */
const VN_LETTER = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const attrOf = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const numAttr = (tag, k, d) => { const v = parseFloat(attrOf(tag, k)); return Number.isNaN(v) ? d : v; };
function stretch(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function arcPoints(p, rx, ry, large, sweep, e) {   // axis-aligned SVG arc, centre form
  const dx = (p[0] - e[0]) / 2, dy = (p[1] - e[1]) / 2;
  const lam = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry);
  if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
  const den = rx * rx * dy * dy + ry * ry * dx * dx;
  const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - den) / den));
  const cx = k * rx * dy / ry, cy = -k * ry * dx / rx, mx = (p[0] + e[0]) / 2, my = (p[1] + e[1]) / 2;
  const a0 = Math.atan2((dy - cy) / ry, (dx - cx) / rx);
  let da = Math.atan2((-dy - cy) / ry, (-dx - cx) / rx) - a0;
  if (sweep && da < 0) da += 2 * Math.PI;
  if (!sweep && da > 0) da -= 2 * Math.PI;
  return Array.from({ length: 41 }, (_, i) => [mx + cx + rx * Math.cos(a0 + da * i / 40), my + cy + ry * Math.sin(a0 + da * i / 40)]);
}
function pathPoints(d) {
  const out = [];
  let at = [0, 0], start = at;
  for (const c of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const C = c[1].toUpperCase(), rel = c[1] !== C, v = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    const abs = (x, y) => (rel ? [at[0] + x, at[1] + y] : [x, y]);
    const go = (p) => { out.push(...stretch(at, p)); at = p; };
    if (C === 'Z') { go(start); continue; }
    const size = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7 }[C];
    if (!size || v.length % size) throw new Error('path command ' + c[0] + ' is not measured');
    for (let i = 0; i < v.length; i += size) {
      const w = v.slice(i, i + size);
      if (C === 'M' && i === 0) { at = abs(w[0], w[1]); start = at; }
      else if (C === 'M' || C === 'L') go(abs(w[0], w[1]));
      else if (C === 'H') go([rel ? at[0] + w[0] : w[0], at[1]]);
      else if (C === 'V') go([at[0], rel ? at[1] + w[0] : w[0]]);
      else if (C === 'A') { const e = abs(w[5], w[6]); out.push(...arcPoints(at, w[0], w[1], w[3], w[4], e)); at = e; }
      else {
        const p = [at]; for (let j = 0; j < w.length; j += 2) p.push(abs(w[j], w[j + 1]));
        for (let s = 0; s <= 24; s++) {
          let q = p; const t = s / 24;
          while (q.length > 1) q = q.slice(1).map((b, j) => [q[j][0] + (b[0] - q[j][0]) * t, q[j][1] + (b[1] - q[j][1]) * t]);
          out.push(q[0]);
        }
        at = p[p.length - 1];
      }
    }
  }
  return out;
}
function outlineOf(kind, tag) {
  if (kind === 'line') return stretch([numAttr(tag, 'x1', 0), numAttr(tag, 'y1', 0)], [numAttr(tag, 'x2', 0), numAttr(tag, 'y2', 0)]);
  if (kind === 'path') return pathPoints(attrOf(tag, 'd'));
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = numAttr(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = numAttr(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 72 }, (_, i) => [numAttr(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 36), numAttr(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 36)]);
  }
  let p;
  if (kind === 'rect') { const x = numAttr(tag, 'x', 0), y = numAttr(tag, 'y', 0), w = numAttr(tag, 'width', 0), h = numAttr(tag, 'height', 0); p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
  else p = attrOf(tag, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number));
  return p.flatMap((a, i) => stretch(a, p[(i + 1) % p.length]));
}
const ARROW = /^M\S+ L\S+ M\S+ L\S+ L\S+$/;   // KL.svg.arrow and the "to-mark" arrow: shaft, then the open head
/** SAME: words allowed without a class because they read the same in both languages (names, units, letters). */
const SAME = /\b(Nam|Lan|kg|m)\b/g;
function layoutErrors(svg, where) {
  const errs = [], err = (m) => errs.push(where + ': ' + m);
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) return [where + ': missing viewBox'];
  const W = +vb[1], H = +vb[2];
  if (W > 400) err('viewBox width ' + W + ' > 400');
  if (/&amp;amp;|NaN|undefined/.test(svg)) err('&amp;amp;, NaN or undefined');
  const shift = (top, tag) => {
    const r = { k: top.k, x: top.x, y: top.y, bi: top.bi };
    for (const t of (attrOf(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.k * v[0]; r.y += r.k * (v[1] || 0); }
      else if (t[1] === 'scale' && v.length === 1 && v[0] > 0) r.k *= v[0];
      else err('transform ' + t[0] + ' is not measured');
    }
    return r;
  };
  const shapes = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0 }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') { if (stack.length > 1) stack.pop(); else err('extra </g>'); }
    else if (tok[1] !== undefined) {
      const s = shift(top, tok[1]);
      if ((attrOf(tok[1], 'class') || '').split(' ').includes('bi-svg')) s.bi = ++biId;
      stack.push(s);
    } else if (tok[2]) {
      const t = shift(top, tok[3]), p = outlineOf(tok[2], tok[3]).map(([x, y]) => [t.x + t.k * x, t.y + t.k * y]);
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attrOf(tok[3], 'fill');
      shapes.push({ order, kind: tok[2], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys),
        solid: ['rect', 'circle'].includes(tok[2]) && fill && fill !== 'none', arrow: tok[2] === 'path' && ARROW.test(attrOf(tok[3], 'd')) });
    } else {
      const a = tok[4], t = shift(top, a);
      const txt = tok[5].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      const cls = (attrOf(a, 'class') || '').split(' '), size = t.k * numAttr(a, 'font-size', 0), w = txt.length * 0.55 * size;
      const x = t.x + t.k * numAttr(a, 'x', 0), y = t.y + t.k * numAttr(a, 'y', 0), anchor = attrOf(a, 'text-anchor') || 'start';
      const l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, size, w, l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: t.bi });
    }
  }
  if (stack.length !== 1) err('missing </g>');
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v || !e) { err('bi-svg group without both languages'); continue; }
    if (v.txt === e.txt) err('same text twice "' + v.txt + '"');
    if (e.y - v.y < 1.1 * v.size - 1e-6) err('VI-EN gap ' + (e.y - v.y).toFixed(1) + ' "' + e.txt + '"');
  }
  const frames = shapes.filter((r) => r.kind === 'rect' && r.r - r.l > 40 && r.b - r.t > 25 && r.r - r.l < W - 1);
  texts.forEach((t) => {
    const name = '"' + t.txt + '" ';
    if (t.size < (t.en ? 18 : 21) - 1e-6) err(name + 'font-size ' + t.size);
    if ((t.vi || t.en) && !t.bi) err(name + 'vi/en class outside bi-svg');
    if (!t.vi && !t.en && (VN_LETTER.test(t.txt) || /[a-z]{2}/i.test(t.txt.replace(SAME, '')) || /[\d)](?: : ?|:)\d/.test(t.txt))) err(name + 'no vi/en class');
    if (t.en && (VN_LETTER.test(t.txt) || /[\d)](?: : ?|:)\d/.test(t.txt))) err(name + 'Vietnamese letters or ":" division in EN');
    if (t.l < 2) err(name + 'left overflow');
    if (t.r > W - 2) err(name + 'right overflow');
    if (t.t < 2) err(name + 'top overflow');
    if (t.b > H - 2) err(name + 'bottom overflow');
    const f = frames.filter((r) => t.x >= r.l && t.x <= r.r && t.y >= r.t && t.y <= r.b).sort((a, b) => (a.r - a.l) * (a.b - a.t) - (b.r - b.l) * (b.b - b.t))[0];
    if (f) {
      if (t.w > f.r - f.l - 16 + 1e-6 || t.l < f.l + 6 || t.r > f.r - 6) err(name + 'frame overflow, ' + t.w.toFixed(1) + ' in ' + (f.r - f.l).toFixed(1));
      if (t.t < f.t + 2 || t.b > f.b - 2) err(name + 'frame top/bottom');
    }
    const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && s.p.some(([x, y]) => x > t.l + 1 && x < t.r - 1 && y > t.t + 1 && y < t.b - 1));
    if (hit) err(name + 'over a drawn ' + hit.kind);
  });
  shapes.filter((s) => s.arrow).forEach((a) => frames.forEach((f) => {
    if (f.p.some(([x, y]) => a.p.some(([u, v]) => Math.abs(x - u) < 2 && Math.abs(y - v) < 2))) err('arrow over a frame line');
  }));
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => {
      if (a.r > b.l + 1 && b.r > a.l + 1 && a.b > b.t + 1 && b.b > a.t + 1) err('label overlap (' + m + ') "' + a.txt + '" x "' + b.txt + '"');
    }));
  }
  return errs;
}
function allLessonSvgs(root) {
  const out = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    for (const k of Object.keys(o)) if (typeof o[k] === 'string' && o[k].startsWith('<svg')) out.push([p + '.' + k, o[k]]); else walk(o[k], p + '.' + k);
  })(root, 'steps');
  return out;
}

test('Rule 91 checker: good samples pass, one bad sample per kind of defect is caught', () => {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, anchor) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  const box = (x, y, w, h, fill) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (fill || 'none') + '" stroke="#000"/>';
  const good = [svg(box(100, 12, 200, 90) + '<g transform="translate(100 10)">' + pair(18, 65) + '</g>'),
    svg('<line x1="20" y1="50" x2="380" y2="50"/><circle cx="200" cy="50" r="20" fill="#fff"/>' + text(200, 57, '?')),
    svg(box(20, 20, 100, 60) + '<path d="M130,50 L160,50 M148,43 L160,50 L148,57"/>' + box(170, 20, 100, 60)), svg(text(200, 56, '27 kg'))];
  good.forEach((s, i) => assert.deepEqual(layoutErrors(s, 'good' + i), []));
  const bad = [
    [svg(text(15, 56, '1234')), /left overflow/], [svg(text(385, 56, '1234')), /right overflow/],
    [svg(text(200, 14, '1234')), /top overflow/], [svg(text(200, 117, '1234')), /bottom overflow/],
    [svg('<g transform="translate(180 0)"><g transform="translate(190,0)">' + text(5, 56, '1234', 'start') + '</g></g>'), /right overflow/],
    [svg('<g transform="translate(0,-40)">' + text(200, 56, '1234') + '</g>'), /top overflow/],
    [svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/], [svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/],
    [svg(pair(16, 65)), /font-size 16/], [svg('<text x="200" y="56" text-anchor="middle" font-size="20">12</text>'), /font-size 20/],
    [svg(pair(18, 60)), /VI-EN gap/], [svg(pair(18, 65, '13', '13')), /same text twice/],
    [svg('<g class="bi-svg"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10</text></g>'), /without both languages/],
    [svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10</text>'), /outside bi-svg/],
    [svg(text(200, 56, 'Mưa')), /no vi\/en class/], [svg(text(200, 56, '(3 + 5) : 2 = 4')), /no vi\/en class/], [svg(pair(18, 65, '12 : 2', '12 : 2 L')), /division in EN/],
    [svg(box(20, 20, 60, 60) + text(50, 56, '1234')), /frame overflow/], [svg(box(20, 20, 100, 60) + text(70, 78, '1234')), /frame top\/bottom/],
    [svg(box(20, 20, 100, 60) + text(120, 56, '1234')), /over a drawn rect/], [svg(text(200, 56, '1234') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/],
    [svg('<path d="M150 50 q50 -10 100 0"/>' + text(200, 56, '1234')), /over a drawn path/], [svg('<circle cx="180" cy="50" r="20" fill="#fff"/>' + text(200, 56, '1234')), /over a drawn circle/],
    [svg(box(20, 20, 100, 60) + '<path d="M110,50 L140,50 M128,43 L140,50 L128,57"/>'), /arrow over a frame/],
    [svg(text(200, 56, '1234') + text(220, 62, '5678')), /overlap \(vi\)/], [svg(pair(18, 65) + text(100, 72, '1234')), /overlap \(en\)/],
    [svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="21">Đất</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /overlap \(both\)/],
    [svg(text(200, 56, '1234'), 480), /width 480/]
  ];
  bad.forEach(([s, re], i) => assert.ok(layoutErrors(s, 'bad' + i).some((e) => re.test(e)), 'bad sample ' + i + ' ' + re + ' got ' + layoutErrors(s, 'x')));
});

test('Rule 91: every figure of the lesson fits, no overlap, no label or arrow over a line', () => {
  const all = allLessonSvgs(L.steps);
  assert.ok(all.length >= 10, 'figures ' + all.length);
  all.forEach(([p, svg]) => assert.deepEqual(layoutErrors(svg, p), []));
});

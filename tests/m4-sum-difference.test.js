/* Pure model, proportional SVG bar checks, recalculated answers, and real-path widget task test
 * for m4-sum-difference (Toán 4, Chương trình GDPT 2018 lớp 4 — Tìm hai số khi biết tổng và hiệu). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m4-sum-difference'] });
const M = KL.widgets['m4-sum-difference/two-bars'].model;
const lesson = KL.lessons['m4-sum-difference'];
const steps = lesson.steps;

const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const allScored = [...steps.practice.questions, ...steps.apply.questions];
const findQ = (id) => [...whyChecks, ...allScored].find((q) => q.id === id);

/* Independent reference solver */
function refSolve(sum, diff) {
  const big = (sum + diff) / 2;
  const small = (sum - diff) / 2;
  return { big, small, transfer: diff / 2 };
}

test('pure model: solve, check, splitState, move agree with independent formulas', () => {
  const pairs = [
    [50, 10], [34, 6], [46, 8], [44, 12], [48, 14], [76, 14],
    [35, 9], [52, 10], [74, 16], [68, 18], [84, 16], [58, 12], [106, 12]
  ];
  for (const [sum, diff] of pairs) {
    const got = M.solve(sum, diff);
    const ref = refSolve(sum, diff);
    assert.equal(got.big, ref.big);
    assert.equal(got.small, ref.small);
    assert.equal(got.transfer, ref.transfer);
    assert.equal(got.exact, true);
    assert.equal(M.check(sum, diff, got.big, got.small), true);
    assert.equal(M.check(sum, diff, got.small, got.big), false, 'swapped fails check');
    assert.equal(M.check(sum, diff, got.big + 1, got.small), false);
  }
  assert.throws(() => M.solve(20, 25));
  assert.throws(() => M.solve(20, -2));

  const st = M.splitState(40, 24);
  assert.equal(st.a, 24);
  assert.equal(st.b, 16);
  assert.equal(st.big, 24);
  assert.equal(st.small, 16);
  assert.equal(st.diff, 8);
  assert.equal(st.transfer, 4);

  assert.equal(M.move(40, 20, 2, 2), 22);
  assert.equal(M.move(40, 2, -2, 2), 2);
  assert.equal(M.move(40, 38, 4, 2), 38);
});

test('proportional bars: every bar rect width matches its data-value to scale', () => {
  const barRe = /<rect class="(bar-a|bar-b|bar-diff|bar-eq)" data-value="([\d.]+)"[^>]*\swidth="([\d.]+)"/g;
  function assertProportional(svg, label) {
    const bars = [...svg.matchAll(barRe)].map((m) => ({ cls: m[1], val: Number(m[2]), w: Number(m[3]) }));
    assert.ok(bars.length >= 2, label + ' has bars');
    const ratio = bars[0].w / bars[0].val;
    assert.ok(ratio > 4, `${label}: real bar width ratio ${ratio.toFixed(3)} > 4`);
    for (const b of bars) {
      assert.ok(Math.abs(b.w / b.val - ratio) < 0.05, `${label} ${b.cls}: width ${b.w} vs value ${b.val} (ratio ${(b.w / b.val).toFixed(3)} != ${ratio.toFixed(3)})`);
    }
  }
  for (const p of M.PRESETS) {
    assertProportional(M.tapeSvg(p.total, p.startA), 'tape ' + p.id + ' start');
    const moved = M.move(p.total, p.startA, p.step, p.step);
    assertProportional(M.tapeSvg(p.total, moved), 'tape ' + p.id + ' moved');
  }
  for (const mode of ['ask', 'cut', 'add', 'transfer', 'show']) {
    assertProportional(M.diagramSvg(44, 12, { mode }), 'diagram ' + mode);
  }
  const chains = steps.why.blocks.filter((b) => b.type === 'chain');
  chains.forEach((ch, ci) => ch.items.forEach((it, ii) => {
    if (/class="bar-/.test(it.svg)) assertProportional(it.svg, `chain[${ci}].item[${ii}]`);
  }));
});

test('font sizes and viewBox width <= 400 across all lesson and widget SVGs (Rules 21, 77)', () => {
  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) {
      if (k === 'svg' && typeof v === 'string') svgs.push(v);
      else walk(v);
    }
  })(lesson);
  assert.ok(svgs.length >= 12);
  for (const svg of svgs) {
    const vb = /viewBox="0 0 (\d+) (\d+)"/.exec(svg);
    assert.ok(vb, 'SVG has viewBox');
    const w = Number(vb[1]);
    assert.ok(w <= 400, 'viewBox width <= 400 (got ' + w + ')');
    for (const m of svg.matchAll(/<text([^>]*)>/g)) {
      if (/class="en"/.test(m[1])) continue;
      const fs = /font-size="([\d.]+)"/.exec(m[1]);
      assert.ok(fs, 'text has font-size');
      const sz = Number(fs[1]);
      assert.ok(sz >= 22, `VI/num font-size ${sz} < 22 in viewBox ${w}`);
      assert.ok(sz * 340 / w >= 17.5, `phone font-size ${(sz * 340 / w).toFixed(1)} < 17.5`);
    }
  }
  const wSvg = M.tapeSvg(40, 24);
  for (const m of wSvg.matchAll(/<text([^>]*)>/g)) {
    if (/class="en"/.test(m[1])) continue;
    const sz = Number(/font-size="([\d.]+)"/.exec(m[1])[1]);
    assert.ok(sz >= 22, 'widget font-size >= 22, got ' + sz);
  }
});

test('recalculate every question answer in hook, why checks, practice and apply', () => {
  assert.equal(lesson.version, 2);
  // Hook: 50k total, sister +10k -> smaller = 20k <= 22k -> index 1
  assert.equal(steps.hook.answer, 1);
  assert.equal(refSolve(50, 10).small, 20);
  assert.ok(refSolve(50, 10).small <= 22);
  assert.equal(refSolve(50, 10).big, 30);

  // c1: 48 books, diff 14 -> Team 2 (small) = 17
  const c1 = findQ('m4sd-c1');
  assert.equal(refSolve(48, 14).small, 17);
  assert.match(c1.options.find((o) => o.correct).text.vi, /\b17\b/);

  // c2: Tank A 45 L, Tank B 31 L -> transfer = (45 - 31) / 2 = 7
  const c2 = findQ('m4sd-c2');
  assert.equal(refSolve(45 + 31, 45 - 31).transfer, 7);
  assert.match(c2.options.find((o) => o.correct).text.vi, /\b7\b/);

  // p1: 35 students, girls +9 -> boys = 13, girls = 22
  const p1 = findQ('m4sd-p1');
  assert.equal(refSolve(35, 9).small, 13);
  assert.equal(refSolve(35, 9).big, 22);
  // every option tested against the three facts: 35 in all, 9 apart, more girls. Exactly one passes, each wrong one breaks one fact.
  const pairs = Array.from(p1.options, (o) => o.text.vi.match(/\d+/g).map(Number));
  const facts = pairs.map(([boys, girls]) => [boys + girls === 35, Math.abs(girls - boys) === 9, girls > boys]);
  assert.deepEqual(facts, [[true, true, true], [true, true, false], [false, true, true], [true, false, true]]);
  assert.deepEqual(Array.from(p1.options, (o) => o.text.en.match(/\d+/g).map(Number)), pairs);
  assert.equal(p1.options.findIndex((o) => o.correct), 0);

  // p2: find-error — An got 36 and 16: the sum 52 fits, the difference is 20, not 10 (right: 31 and 21)
  const p2 = findQ('m4sd-p2');
  assert.equal(p2.kind, 'find-error');
  assert.equal(refSolve(52, 10).big, 31);
  assert.equal(refSolve(52, 10).small, 21);
  assert.equal(52 / 2 + 10, 36);
  assert.equal(M.check(52, 10, 36, 16), false);
  assert.match(p2.prompt.vi, /52 lít.*10 lít.*36 lít.*16 lít/);
  assert.equal(p2.options.filter((o) => o.correct).length, 1);
  assert.deepEqual(p2.options.find((o) => o.correct).text.vi.match(/\d+/g).map(Number), [36 - 16, 10]);
  assert.deepEqual(p2.options[1].text.vi.match(/\d+/g).map(Number), [52 + 10, 36 + 16]);

  // p3: classify 6 items (3 sum-diff, 3 other)
  const p3 = findQ('m4sd-p3');
  assert.equal(p3.type, 'classify');
  assert.equal(p3.items.filter((i) => i.bucket === 'sum-diff').length, 3);
  assert.equal(p3.items.filter((i) => i.bucket === 'other').length, 3);

  // p4: shelves sum 74, diff 16 -> add 6 to both -> diff stays 16
  const p4 = findQ('m4sd-p4');
  assert.equal(p4.kind, 'what-if');
  const r4 = refSolve(74, 16);
  assert.equal((r4.big + 6) - (r4.small + 6), 16);
  assert.deepEqual(Array.from(p4.options, (o) => [o.text.vi, !!o.correct]), [['16 quyển', true], ['22 quyển', false], ['28 quyển', false]]);

  // p5: numeric compute — tanks sum 68, diff 18 -> big = 43 L
  const p5 = findQ('m4sd-p5');
  assert.equal(p5.type, 'numeric');
  assert.equal(p5.answer, refSolve(68, 18).big);
  assert.equal(p5.answer, 43);

  // a1: hidden difference — sum 84k, give 8k to equalize -> diff = 2*8 = 16 -> older 50k, younger 34k
  const a1 = findQ('m4sd-a1');
  const rA1 = refSolve(84, 2 * 8);
  assert.equal(rA1.big, 50);
  assert.equal(rA1.small, 34);
  assert.equal(rA1.big - 8, rA1.small + 8);
  assert.match(a1.options.find((o) => o.correct).text.vi, /\b50\b.*\b34\b/);
  assert.equal((84 + 8) / 2, 46);
  assert.ok(a1.options.some((o) => !o.correct && /\b46\b.*\b38\b/.test(o.text.vi)));

  // a2: connect — perimeter 116 m -> sum 58 m, diff 12 m -> width = 23 m
  const a2 = findQ('m4sd-a2');
  assert.equal(a2.kind, 'connect');
  assert.ok(a2.figure && typeof a2.figure.svg === 'string');
  assert.equal(refSolve(116 / 2, 12).small, 23);
  assert.match(a2.options.find((o) => o.correct).text.vi, /\b23\b/);

  // a3: sum 106, diff 12 -> 4A = 59, 4B = 47; 50 to a box -> only 4A needs 2 boxes
  const a3 = findQ('m4sd-a3');
  assert.equal(a3.type, 'mcq');
  const rA3 = refSolve(106, 12);
  assert.equal(rA3.big, 59);
  assert.equal(rA3.small, 47);
  assert.deepEqual([Math.ceil(rA3.big / 50), Math.ceil(rA3.small / 50)], [2, 1]);
  assert.match(a3.prompt.vi, /106 quyển.*12 quyển.*50 quyển/);
  assert.equal(a3.options.find((o) => o.correct).text.vi, 'Chỉ lớp 4A');
  assert.equal(a3.options.length, 4);

  // Summary links point to both related lessons
  const linkIds = steps.summary.links.map((l) => l.lesson);
  assert.ok(linkIds.includes('m3-two-step'));
  assert.ok(linkIds.includes('m4-expressions'));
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

test('widget: nothing done at start, real clicks complete the three tasks, every reachable split fits (rule 91, 78, 81)', () => {
  const w = mountWidget('m4-sum-difference'), right = () => w.by('data-role', 'right').fire('click'), left = () => w.by('data-role', 'left').fire('click');
  const fits = (name) => assert.deepEqual(layoutErrors(w.drawing(), 'widget ' + name), []);
  assert.deepEqual(w.done, [], 'nothing auto-completed at start');
  fits('start');
  right(); right();
  assert.deepEqual(w.done, ['t-diff-8'], 't-diff-8 in 2 clicks');
  fits('t-diff-8');
  w.by('data-value', 'p60').fire('click');
  right(); right(); right();
  assert.deepEqual(w.done, ['t-diff-8', 't-diff-18'], 't-diff-18 in 3 clicks');
  fits('t-diff-18');
  w.by('data-value', 'p36').fire('click');
  fits('24 and 12');
  left(); left(); left();
  assert.deepEqual(w.done, ['t-diff-8', 't-diff-18', 't-equal'], 't-equal in 3 clicks');
  fits('equal');
  assert.deepEqual([...w.done].sort(), Array.from(steps.explore.tasks, (t) => t.id).sort());
  for (const p of M.PRESETS) for (let a = p.step; a <= p.total - p.step; a += p.step) {
    const svg = M.tapeSvg(p.total, a), st = M.splitState(p.total, a), name = p.id + ' split ' + a;
    assert.deepEqual(layoutErrors('<svg viewBox="0 0 400 216">' + svg + '</svg>', name), []);
    // the number written in a comparison bar is the length of the part it stands in: the equal part, or the difference
    const scale = 274 / p.total, inBars = [...svg.matchAll(/<text x="([\d.]+)" y="(?:112|172)"[^>]*>(\d+)</g)].map((x) => [Number(x[1]), Number(x[2])]);
    for (const [x, v] of inBars) {
      const mid = x === inBars[0][0] && v === st.small ? 104 + st.small * scale / 2 : 104 + (st.small + st.diff / 2) * scale;
      assert.ok(Math.abs(x - mid) < 0.2 && (v === st.small || v === st.diff), name + ' number ' + v);
    }
  }
});

test('figures of lot NC-NEON-38: garden sides 35 : 23, orange box, real things in the hook, the two bars of the myth', () => {
  const a2 = findQ('m4sd-a2').figure.svg, g = a2.match(/<rect class="garden"[^>]*? width="([\d.]+)" height="([\d.]+)"/);
  const big = refSolve(58, 12).big, small = refSolve(58, 12).small;
  assert.ok(Math.abs(g[1] / g[2] - big / small) < 0.01, 'sides ' + (g[1] / g[2]).toFixed(3));
  assert.doesNotMatch(a2.replace(/<[^>]+>/g, ' '), /\b(23|35|58)\b/, 'neither the sides nor the half-perimeter are printed');
  const all = JSON.stringify(steps);
  assert.ok(!/Hộp đỏ|hộp đỏ|Red box/.test(all) && /Hộp cam/.test(all) && /Orange box/.test(all));
  const hook = steps.hook.figure.svg;
  for (const c of ['price-tag', 'banknote', 'wallet']) assert.equal((hook.match(new RegExp('class="' + c + '"', 'g')) || []).length, 1, c);
  assert.doesNotMatch(hook, /\d ?k\b/, 'no "10k"');
  assert.doesNotMatch(hook.replace(/<[^>]+>/g, ' '), /\b(20|30)\b/);
  const myth = steps.why.blocks.find((b) => b.type === 'figure').svg, bars = [...myth.matchAll(/class="bar-a" data-value="(\d+)"[^>]*? width="(\d+)"/g)].map((x) => x[2] / x[1]);
  assert.deepEqual(bars, [7, 7]);
  assert.doesNotMatch(steps.summary.links.find((l) => l.lesson === 'm4-expressions').note.vi, /chia 2|: 2|nửa/, 'the half-perimeter idea of a2 is not given away');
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
  const all = allLessonSvgs(steps);
  assert.ok(all.length >= 19, 'figures ' + all.length);
  all.forEach(([p, svg]) => assert.deepEqual(layoutErrors(svg, p), []));
});

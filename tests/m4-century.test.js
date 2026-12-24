/* Pure model, widget interaction, SVG counts/proportions, Rule 91 on every figure and widget state with negative self-tests,
 * and answers recalculated from the texts for m4-century (Chương trình GDPT 2018 lớp 4). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m4-century'] });
const widgetFactory = KL.widgets['m4-century/century-ruler'];
const M = widgetFactory.model;
const lesson = KL.lessons['m4-century'];
const steps = lesson.steps;
const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const checkOf = (id) => whyChecks.find((q) => q.id === id);
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);

test('version is bumped to 2 and lesson validates cleanly', () => {
  assert.equal(lesson.version, 2);
  assert.deepStrictEqual([...KL.validate.lesson(lesson)], []);
});

test('centuryOf and isRoundHundred cover boundaries and general years', () => {
  const cases = [
    [1, 1, false], [100, 1, true], [101, 2, false], [200, 2, true],
    [1000, 10, true], [1010, 11, false], [1148, 12, false], [1200, 12, true],
    [1250, 13, false], [1325, 14, false], [1420, 15, false], [1428, 15, false],
    [1435, 15, false], [1500, 15, true], [1520, 16, false], [1605, 17, false],
    [1700, 17, true], [1725, 18, false], [1740, 18, false], [1784, 18, false],
    [1800, 18, true], [1801, 19, false], [1900, 19, true], [1901, 20, false],
    [2000, 20, true], [2001, 21, false], [2032, 21, false], [2100, 21, true]
  ];
  for (const [y, c, isRound] of cases) {
    assert.equal(M.centuryOf(y), c, 'year ' + y);
    assert.equal(M.isRoundHundred(y), isRound, 'round ' + y);
    const rng = M.centuryRange(c);
    assert.ok(y >= rng.start && y <= rng.end, `${y} inside ${rng.start}..${rng.end}`);
    assert.equal(rng.end - rng.start + 1, 100, 'each century has 100 years');
  }
  assert.throws(() => M.centuryOf(0));
  assert.throws(() => M.centuryOf(-5));
  assert.throws(() => M.centuryOf(19.5));
});

test('toRoman matches I..XXI and throws outside 1..39', () => {
  const want = [
    [1, 'I'], [2, 'II'], [4, 'IV'], [9, 'IX'], [10, 'X'], [11, 'XI'],
    [12, 'XII'], [14, 'XIV'], [15, 'XV'], [16, 'XVI'], [17, 'XVII'],
    [18, 'XVIII'], [19, 'XIX'], [20, 'XX'], [21, 'XXI']
  ];
  for (const [n, rom] of want) assert.equal(M.toRoman(n), rom, 'roman ' + n);
  assert.throws(() => M.toRoman(0));
  assert.throws(() => M.toRoman(40));
});

test('ruler markerX is linear across 1701..2100 and steps clamp cleanly', () => {
  assert.equal(M.markerX(1800), 112);
  assert.equal(M.markerX(1900), 200);
  assert.equal(M.markerX(2000), 288);
  assert.equal(M.markerX(2100), 376);
  assert.ok(M.markerX(1801) > M.markerX(1800) && M.markerX(1801) < M.markerX(1900));
  assert.equal(M.stepYear(1798, 1), 1799);
  assert.equal(M.stepYear(1798, 100), 1898);
  assert.equal(M.stepYear(1701, -100), 1701);
  assert.equal(M.stepYear(2100, 100), 2100);
  assert.equal(M.yearsBetween(1965, 2025), 60);
});

function makeMockDom() {
  class Node {
    constructor(tag) {
      this.tagName = String(tag || 'div').toLowerCase();
      this.attrs = {};
      this.children = [];
      this.listeners = {};
      this.style = {};
      this._text = '';
      this._html = '';
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) { this.children.push(c); return c; }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; }
    get firstChild() { return this.children[0] || null; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this._html = String(v); }
    get innerHTML() { return this._html; }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    click() { (this.listeners.click || []).forEach((fn) => fn({ preventDefault() {} })); }
    findAll(pred, acc) {
      acc = acc || [];
      if (pred(this)) acc.push(this);
      this.children.forEach((c) => { if (c && c.findAll) c.findAll(pred, acc); });
      return acc;
    }
  }
  const head = new Node('head');
  const doc = {
    head,
    createElement: (t) => new Node(t),
    createElementNS: (_ns, t) => new Node(t),
    createTextNode: (s) => { const n = new Node('#text'); n._text = String(s); return n; },
    createDocumentFragment: () => new Node('#frag'),
    getElementById: () => null
  };
  return { Node, doc };
}

test('century-ruler widget completes all explore tasks (1800, 1801, 1901) via real clicks & dedupes ctx.done', () => {
  const { doc } = makeMockDom();
  const prevUi = KL.ui;
  const prevCreate = KL.svg.create;
  const prevNode = KL.i18n.node;
  const host = doc.createElement('div');
  const doneIds = [];

  KL.i18n.node = (bi) => {
    const el = doc.createElement('span');
    el._text = typeof bi === 'string' ? bi : bi.vi;
    return el;
  };
  KL.svg.create = (w, h) => {
    const s = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    return s;
  };
  KL.ui = {
    addStyle() {},
    bi: (bi) => KL.i18n.node(bi),
    clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; },
    h(spec, attrs, children) {
      const parts = spec.split('.');
      const el = doc.createElement(parts[0] || 'div');
      if (attrs) Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (v == null || v === false) return;
        if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v);
      });
      (Array.isArray(children) ? children : children ? [children] : []).forEach((c) => { if (c) el.appendChild(c); });
      return el;
    }
  };

  try {
    const inst = widgetFactory(host, { done: (id) => { doneIds.push(id); } });
    assert.equal(typeof inst.destroy, 'function');
    const btns = host.findAll((n) => n.tagName === 'button');
    assert.equal(btns.length, 4);
    const btn = (delta) => btns.find((b) => b.getAttribute('data-delta') === String(delta));

    // Default year is 1798 -> 2 clicks of +1 reaches 1800 (t-round)
    assert.deepEqual(doneIds, []);
    btn(1).click();
    assert.deepEqual(doneIds, []);
    btn(1).click();
    assert.deepEqual(doneIds, ['t-round']);

    // Re-visiting 1800 does not duplicate ctx.done
    btn(-1).click();
    btn(1).click();
    assert.deepEqual(doneIds, ['t-round']);

    // 1 more click of +1 reaches 1801 (t-cross)
    btn(1).click();
    assert.deepEqual(doneIds, ['t-round', 't-cross']);

    // 1 click of +100 reaches 1901 (t-jump)
    btn(100).click();
    assert.deepEqual(doneIds, ['t-round', 't-cross', 't-jump']);

    const svgEl = host.findAll((n) => n.tagName === 'svg')[0];
    const bands = [...svgEl.innerHTML.matchAll(/class="cent-band[^"]*"[^>]*\swidth="(\d+)"/g)].map((m) => Number(m[1]));
    assert.deepEqual(bands, [88, 88, 88, 88]);

    // Rule 91 on the ruler: every year at both ends, around each border, and in the middle of each century
    const look = () => { checkRule91Svg('<svg viewBox="' + svgEl.getAttribute('viewBox') + '">' + svgEl.innerHTML + '</svg>', 'ruler ' + /font-size="24"[^>]*>(\d{4})</.exec(svgEl.innerHTML)[1]); return Number(/font-size="24"[^>]*>(\d{4})</.exec(svgEl.innerHTML)[1]); };
    const seen = new Set([look()]);
    for (let i = 0; i < 5; i++) { btn(100).click(); seen.add(look()); }
    for (let i = 0; i < 3; i++) { btn(-1).click(); seen.add(look()); }
    for (let i = 0; i < 5; i++) { btn(-100).click(); seen.add(look()); }
    for (let i = 0; i < 420; i++) { btn(1).click(); seen.add(look()); }
    assert.ok(seen.has(1701) && seen.has(2100) && seen.size === 400, 'all 400 years drawn: ' + seen.size);
    assert.deepEqual(doneIds, ['t-round', 't-cross', 't-jump'], 'still once per task');
  } finally {
    KL.ui = prevUi;
    KL.svg.create = prevCreate;
    KL.i18n.node = prevNode;
  }

  const taskIds = steps.explore.tasks.map((t) => t.id);
  assert.deepEqual([...doneIds].sort(), [...taskIds].sort());
  // the widget source ticks exactly the explore tasks, through one guarded ctx.done
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'm4-century', 'widgets.js'), 'utf8');
  const ticked = [...new Set([...src.matchAll(/markDone\('([^']+)'\)/g)].map((m) => m[1]))].sort();
  assert.deepEqual(ticked, [...taskIds].sort());
  assert.equal((src.match(/ctx\.done\(/g) || []).length, 1);
});

test('SVG figures draw exact bar ratios, proportional timeline dots, band counts and readable font sizes', () => {
  const chain1 = steps.why.blocks.filter((b) => b.type === 'chain')[0].items;
  const bar100 = Number(chain1[0].svg.match(/class="bar-100"[^>]*\swidth="(\d+)"/)[1]);
  const bar50 = Number(chain1[0].svg.match(/class="bar-50"[^>]*\swidth="(\d+)"/)[1]);
  assert.equal(bar100 / bar50, 100 / 50);

  const bands = [...chain1[1].svg.matchAll(/class="band"[^>]*\swidth="(\d+)"/g)].map((m) => Number(m[1]));
  assert.deepEqual(bands, [160, 160]);

  // Proportional timeline dots in a3: (1520-1250)/(1740-1250) == (x2-x1)/(x3-x1)
  const a3Svg = applyOf('m4ct-a3').figure.svg;
  const dots = [...a3Svg.matchAll(/class="tl-dot" data-year="(\d+)" cx="([\d.]+)"/g)].map((m) => [Number(m[1]), Number(m[2])]);
  assert.equal(dots.length, 3);
  const ratioYears = (dots[1][0] - dots[0][0]) / (dots[2][0] - dots[0][0]);
  const ratioPx = (dots[1][1] - dots[0][1]) / (dots[2][1] - dots[0][1]);
  assert.ok(Math.abs(ratioYears - ratioPx) < 0.01, `timeline not proportional: ${ratioYears} vs ${ratioPx}`);

  assert.equal((steps.hook.figure.svg.match(/class="cabinet"/g) || []).length, 2);
  assert.equal((steps.summary.figure.svg.match(/class="map-band"/g) || []).length, 4);
  const cards = [...a3Svg.matchAll(/class="tl-card"[^>]*fill="(#\w+)" stroke="(#\w+)"/g)].map((m) => m[1] + m[2]);
  assert.equal(cards.length, 3);
  assert.equal(new Set(cards).size, 1, 'no label stands out by colour');

  // the two cases of the hook and the three slabs of p5 look alike
  const cases = [...steps.hook.figure.svg.matchAll(/class="cabinet"[^>]*width="(\d+)" height="(\d+)"[^>]*fill="(#\w+)"/g)].map((m) => m.slice(1).join());
  assert.equal(new Set(cases).size, 1); assert.equal(cases.length, 2);
  assert.equal((steps.hook.figure.svg.match(/class="shelf"/g) || []).length, 2);
  const slabs = [...practiceOf('m4ct-p5').figure.svg.matchAll(/class="slab" d="M(\d+),128 L\d+,34 [^"]*" fill="(#\w+)"/g)];
  assert.deepEqual(slabs.map((m) => Number(m[1])), [40, 162, 284]);
  assert.equal(new Set(slabs.map((m) => m[2])).size, 1);
  assert.deepEqual([...practiceOf('m4ct-p5').figure.svg.matchAll(/>([IVX]+)<\/text>/g)].map((m) => m[1]), [...practiceOf('m4ct-p5').options].map((o) => o.text.vi.replace('Thế kỉ ', '')));

  // the rule picture works on one year only, and that year is asked nowhere
  const rule = chain1[2].svg.replace(/<[^>]+>/g, ' ');
  assert.match(rule, /18 +68 +XIX +18 \+ 1 = 19 → XIX/);
  assert.equal(M.toRoman(M.centuryOf(1868)), 'XIX');
  assert.equal(steps.summary.keyPoints[2].svg, chain1[2].svg);
  assert.equal(steps.review.cards.find((c) => c.id === 'm4ct-r4').figure.svg, chain1[2].svg);
  allQuestions(lesson).forEach((x) => assert.doesNotMatch(JSON.stringify([x.prompt, x.options, x.items]), /1868/));
});

/* ================= Rule 91: EVERY figure of the lesson, measured in VI, EN and VI+EN mode. ViewBox <= 400 wide; VI >= 21, EN >= 18; text width
 * estimated at 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text is at most box width - 16 and stays 6 px off its
 * sides; no two labels on top of each other; no outline (line, circle, path, box edge) running through a label unless the label has a white rim;
 * no English on a dark shape (css/app.css paints it grey); nested <g transform> measured; VI/EN lines >= 1.1 x size apart; a "vi" text always has
 * its "en" partner, and a label that is the same in both languages has no class, so English mode cannot hide it ================= */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NAMES91 = /\b[IVX]+\b/g;   // Roman numerals: the same in both languages
function mul91(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
function pathPoints91(d) {   // absolute and relative M L H V Q T C A Z, one point every few px
  const out = [], tk = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
  let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, sub = [], qc = null;
  const n = () => { const v = +tk[i++]; assert.ok(Number.isFinite(v), 'path number in ' + d); return v; };
  const go = (f, len) => { const k = Math.max(2, Math.ceil(len / 2)); for (let j = 1; j <= k; j++) sub.push(f(j / k)); };
  const lineTo = (a, b) => { const p = x, q = y; go((t) => [p + (a - p) * t, q + (b - q) * t], Math.hypot(a - p, b - q)); x = a; y = b; };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) c = tk[i++];
    const rel = c === c.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = c.toUpperCase();
    if (C !== 'Q' && C !== 'T') qc = null;
    if (C === 'M') { if (sub.length > 1) out.push(sub); x = ox + n(); y = oy + n(); sx = x; sy = y; sub = [[x, y]]; c = rel ? 'l' : 'L'; }
    else if (C === 'L') lineTo(ox + n(), oy + n());
    else if (C === 'H') lineTo(ox + n(), y);
    else if (C === 'V') lineTo(x, oy + n());
    else if (C === 'Z') { lineTo(sx, sy); c = ''; }
    else if (C === 'Q' || C === 'C') {
      const p = [[x, y]]; for (let j = 0; j < (C === 'Q' ? 2 : 3); j++) p.push([ox + n(), oy + n()]);
      const at = (t) => { let r = p; while (r.length > 1) r = r.slice(1).map((b, j) => [r[j][0] + (b[0] - r[j][0]) * t, r[j][1] + (b[1] - r[j][1]) * t]); return r[0]; };
      go(at, p.slice(1).reduce((s, b, j) => s + Math.hypot(b[0] - p[j][0], b[1] - p[j][1]), 0)); [x, y] = p[p.length - 1];
      if (C === 'Q') qc = p[1];
    } else if (C === 'T') {   // smooth Q: the control point is mirrored
      const c1 = qc ? [2 * x - qc[0], 2 * y - qc[1]] : [x, y], p0 = [x, y], e = [ox + n(), oy + n()];
      go((t) => [0, 1].map((k) => (1 - t) * (1 - t) * p0[k] + 2 * t * (1 - t) * c1[k] + t * t * e[k]), Math.hypot(e[0] - x, e[1] - y)); [x, y] = e; qc = c1;
    } else if (C === 'A') {   // circular arcs only
      let r = n(); const r2 = n(); n(); const large = n(), sweep = n(), a = ox + n(), b = oy + n(), h = Math.hypot(a - x, b - y) / 2;
      assert.ok(Math.abs(r - r2) < 0.01, 'only circular arcs are measured: ' + d); r = Math.max(r, h);
      const s = (large !== sweep ? 1 : -1) * Math.sqrt(Math.max(0, r * r - h * h)) / (h || 1), cx = (x + a) / 2 - s * (b - y) / 2, cy = (y + b) / 2 + s * (a - x) / 2;
      const t0 = Math.atan2(y - cy, x - cx); let dt = Math.atan2(b - cy, a - cx) - t0; if (sweep && dt < 0) dt += 2 * Math.PI; if (!sweep && dt > 0) dt -= 2 * Math.PI;
      go((t) => [cx + r * Math.cos(t0 + dt * t), cy + r * Math.sin(t0 + dt * t)], Math.abs(dt) * r); x = a; y = b;
    } else assert.fail('path command ' + c + ' in ' + d);
  }
  if (sub.length > 1) out.push(sub);
  return out;
}
function inside91(p, poly) { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) on = !on; } return on; }
function dark91(fill) { const m = /^#([0-9a-f]{6})$/i.exec(fill || ''); if (!m) return false; const v = parseInt(m[1], 16); return (0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) < 150; }
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': contains &amp;amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const shift = (m, tag) => {
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number), a = v[0] * Math.PI / 180;
      if (t[1] === 'translate') m = mul91(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul91(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') m = mul91(mul91(mul91(m, [1, 0, 0, 1, v[1] || 0, v[2] || 0]), [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]);
      else assert.fail(where + ': transform ' + t[0] + ' is not measured');
    }
    return m;
  };
  const rects = [], texts = [], shapes = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>|<(rect|circle|ellipse|line|path|polygon|polyline)\b([^>]*?)\/?>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: shift(top.m, tok[1]), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[4] !== undefined) {
      const a = tok[5], m = shift(top.m, a), g = (k, d) => num(a, k, d === undefined ? 0 : d);
      let subs;
      if (tok[4] === 'rect') {
        const x = g('x'), y = g('y'), w = g('width'), h = g('height');
        subs = pathPoints91('M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' Z');
        if (!m[1] && !m[2] && m[0] > 0 && m[3] > 0) rects.push({ x: m[4] + m[0] * x, y: m[5] + m[3] * y, w: m[0] * w, h: m[3] * h });
        if (m[0] * w >= W - 1) continue;
      } else if (tok[4] === 'line') subs = pathPoints91('M' + g('x1') + ',' + g('y1') + ' L' + g('x2') + ',' + g('y2'));
      else if (tok[4] === 'path') subs = pathPoints91(attr(a, 'd'));
      else if (tok[4] === 'polygon' || tok[4] === 'polyline') subs = pathPoints91('M' + attr(a, 'points').trim() + (tok[4] === 'polygon' ? ' Z' : ''));
      else { const rx = g('rx', g('r')), ry = g('ry', g('r')); subs = [Array.from({ length: 73 }, (_, i) => [g('cx') + rx * Math.cos(i * Math.PI / 36), g('cy') + ry * Math.sin(i * Math.PI / 36)])]; }
      subs = subs.map((s) => s.map((p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]));
      subs.forEach((s) => s.forEach((p) => assert.ok(p[0] >= -1 && p[0] <= W + 1 && p[1] >= -1 && p[1] <= H + 1, where + ': drawing leaves the canvas at ' + p.map(Math.round))));
      const fill = attr(a, 'fill') || (tok[4] === 'line' ? 'none' : '#000000');
      shapes.push({ order, subs, fill, solid: fill !== 'none' && num(a, 'opacity', 1) === 1 });
    } else {
      const a = tok[2], m = shift(top.m, a), k = m[0], txt = tok[3].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[3], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(Math.abs(m[1]) < 1e-9 && Math.abs(m[2]) < 1e-9 && k > 0 && Math.abs(k - m[3]) < 1e-9, where + ' "' + txt + '": text inside a turned group is not measured');
      const cls = (attr(a, 'class') || '').split(' '), fs = k * num(a, 'font-size', 0), w = txt.length * 0.55 * fs, x = m[4] + k * num(a, 'x', 0), y = m[5] + k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ order, txt, x, y, fs, w, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, rim: /paint-order="stroke"/.test(a) });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const all = texts.filter((t) => t.bi === id), v = all.filter((t) => t.vi).pop(), e = all.find((t) => t.en);
    assert.ok((v && e) || all.every((t) => !t.vi && !t.en), where + ': "vi" label without its "en" partner "' + all[0].txt + '"');
    if (v) { assert.notEqual(v.txt, e.txt, where + ': same words, needs no class'); assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"'); }
  }
  const boxes = rects.filter((r) => r.w > 40 && r.h > 25 && r.w < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"', plain = t.txt.replace(NAMES91, '');
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(!(VN91.test(plain) || /\d,\d/.test(plain) || /[a-zà-ỹ]{2}/i.test(plain)), name + ': no vi/en class');
    if (t.en) assert.ok(!VN91.test(t.txt) && !/\d,\d(?!\d\d)/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    if (t.vi) assert.ok(!/\d\.\d(?!\d\d)/.test(t.txt), name + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.w <= box.w - 16 + 1e-6, name + ': box overflow, ' + t.w.toFixed(1) + ' > ' + box.w + ' - 16');
      assert.ok(t.l >= box.x + 6 && t.r <= box.x + box.w - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.x + ', ' + (box.x + box.w) + ']');
      assert.ok(t.t >= box.y + 2 && t.b <= box.y + box.h - 2, name + ': box top/bottom');
    }
    const mid = [(t.l + t.r) / 2, t.y - 0.35 * t.fs], under = shapes.filter((s) => s.solid && s.order < t.order && s.subs.some((p) => inside91(mid, p))).pop();
    if (t.en && under) assert.ok(!dark91(under.fill), name + ': English on a dark shape ' + under.fill);
    if (!t.rim) shapes.forEach((s) => s.subs.forEach((sub) => sub.forEach((p) => {
      if (p[0] <= t.l + 1 || p[0] >= t.r - 1 || p[1] <= t.y - 0.7 * t.fs || p[1] >= t.y) return;
      const hidden = shapes.some((c) => c.order > s.order && c.order < t.order && c.solid && c.subs.some((q) => inside91(p, q)));
      assert.ok(hidden, name + ': an outline runs through the label at ' + p.map(Math.round));
    })));
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
function allSvgs91(root) {   // every svg string below the lesson steps, whatever its key path (block figures, cards, games and open question too)
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (typeof c === 'string' && c.startsWith('<svg')) figs.push([trail + '.' + k, c]); else walk(c, trail + '.' + ((c && c.id) || k));
    }
  })(root, 'steps');
  return figs;
}
const viTexts91 = (svg) => checkRule91Svg(svg, 'vi').filter((t) => !t.en).map((t) => t.txt);
const enTexts91 = (svg) => checkRule91Svg(svg, 'en').filter((t) => !t.vi).map((t) => t.txt);
function rule91Negatives() {   // at least one failing picture per kind of defect
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  checkRule91Svg(svg('<rect x="100" y="12" width="200" height="90" fill="#ffffff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg('<g transform="translate(90 20) rotate(20) scale(-1 1)"><rect width="60" height="60"/></g>' + text(300, 56, '1234')), 'pos-turned-drawing');
  checkRule91Svg(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '18°', 'text-anchor="middle" paint-order="stroke"')), 'pos-rim');
  checkRule91Svg(svg('<g class="bi-svg">' + text(200, 56, '95%') + '</g>'), 'pos-same-words');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<rect x="20" y="20" width="60" height="60"/>' + text(50, 56, '1234')), /- 16/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(100, 56, '1234')), /box overflow \[/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /turned group/);
  bad(svg('<g transform="scale(-1 1)">' + text(-200, 56, '1234') + '</g>'), /turned group/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="300" y="40" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="68" text-anchor="middle" font-size="18">Soil</text></g>'), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="110" y="66" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /\(both\): label overlap/);
  bad(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '1234')), /outline runs through/);
  bad(svg('<circle cx="200" cy="80" r="30" fill="#ffffff"/>' + text(200, 56, '1234')), /outline runs through/);
  bad(svg('<circle cx="390" cy="60" r="30"/>'), /leaves the canvas/);
  bad(svg('<rect x="20" y="10" width="200" height="90" fill="#15803d"/>' + pair(18, 65)), /English on a dark shape/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, 'Mưa nhiều')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5 kg')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">95%</text></g>'), /without its "en" partner/);
  bad(svg(pair(18, 65, '95%', '95%')), /same words/);
  bad(svg(pair(18, 65, '2,5 kg', '2,5 kg nước')), /Vietnamese or decimal comma in EN/);
  bad(svg(pair(18, 65, '2.5 kg', '2.5 kg of water')), /decimal point in VI/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
}

function biTexts(root) {   // every { vi, en } below root with its path
  const out = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string' && typeof v.en === 'string') { out.push({ at: trail, vi: v.vi, en: v.en }); return; }
    for (const [k, c] of Object.entries(v)) walk(c, trail + '.' + ((c && c.id) || k));
  })(root, '');
  return out;
}
const flat = (s) => s.toLowerCase().normalize('NFC').replace(/\*\*/g, '').replace(/[“”"'’()!?.:;,·]/g, ' ').replace(/\s+/g, ' ').trim();
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const allQuestions = (L) => [...L.steps.why.blocks.filter((x) => x.type === 'check').map((x) => x.question), ...L.steps.practice.questions, ...L.steps.apply.questions];
function assertNoLeaks(L, widgetTexts, skip) {   // the right option is never printed in what the child has already read; short names and numbers are listed in skip
  const s = L.steps;
  let seen = biTexts([s.hook.scenario, s.hook.figure.alt, s.hook.reveal, s.explore.intro, s.explore.tasks]).concat(widgetTexts);
  const ask = (q) => {
    const right = (q.options || []).find((o) => o.correct);
    if (right && !skip.includes(q.id)) for (const lang of ['vi', 'en']) {
      const t = flat(right.text[lang]);
      seen.concat([q.prompt], q.figure ? [q.figure.alt] : []).forEach((x) => assert.ok(!(' ' + flat(x[lang]) + ' ').includes(' ' + t + ' '), q.id + ' (' + lang + ') is given away by: ' + x[lang]));
    }
    seen = seen.concat(biTexts([q.prompt, q.explain, (q.options || []).map((o) => o.feedback)]));
  };
  s.why.blocks.forEach((x) => { if (x.type === 'check') ask(x.question); else seen = seen.concat(biTexts(x)); });
  seen = seen.concat(biTexts(s.summary));
  s.practice.questions.forEach(ask); s.apply.questions.forEach(ask);
}
function assertShort(L) {   // grade 4 limits; prompts about 25 words
  const s = L.steps;
  s.why.blocks.forEach((x) => {
    if (x.type === 'chain') x.items.forEach((i) => assert.ok(words(i.text.vi) <= 14, 'chain: ' + i.text.vi));
    if (x.type === 'text') assert.ok(words(x.text.vi) <= 20, 'text: ' + x.text.vi);
    if (x.type === 'callout') assert.ok(words(x.text.vi) <= 32, 'callout: ' + x.text.vi);
    if (x.type === 'check') assert.ok(words(x.question.prompt.vi) <= 22 && words(x.question.prompt.en) <= 22, 'check: ' + x.question.prompt.vi + ' ' + words(x.question.prompt.vi) + '/' + words(x.question.prompt.en));
  });
  s.summary.keyPoints.forEach((k) => assert.ok(words(k.text.vi) <= 8, 'key point: ' + k.text.vi));
  s.practice.questions.concat(s.apply.questions).forEach((q) => assert.ok(words(q.prompt.vi) <= 27 && words(q.prompt.en) <= 27, q.id + ' prompt: ' + words(q.prompt.vi) + '/' + words(q.prompt.en)));
}

test('Rule 91 on every lesson figure', () => {
  const figs = allSvgs91(steps);
  assert.ok(figs.length >= 14);
  figs.forEach(([at, svg]) => checkRule91Svg(svg, at));
});
test('Rule 91 validator negative self-tests', rule91Negatives);

test('texts are short, no answer is printed beforehand, no "năm lẻ" for "không tròn trăm"', () => {
  assertShort(lesson);
  assertNoLeaks(lesson, [], ['m4ct-p5', 'm4ct-a1']);   // these two choose among names given in their own prompt
  const all = biTexts(lesson).concat(allSvgs91(steps).map((f) => ({ vi: f[1].replace(/<[^>]+>/g, ' '), en: '' })));
  all.forEach((t) => assert.doesNotMatch(t.vi, /năm lẻ/i));
  // nothing before p2 says in which century 1499 or 1500 lies
  const before = JSON.stringify([steps.hook, steps.explore, steps.why, steps.summary, practiceOf('m4ct-p1')]);
  assert.doesNotMatch(before, /1499|1500|1501/);
});

test('every lesson question answer matches the pure model', () => {
  assert.equal(steps.hook.answer, 1);
  assert.equal(M.toRoman(M.centuryOf(1900)), 'XIX');

  assert.equal(M.toRoman(M.centuryOf(1010)), 'XI');
  assert.equal(checkOf('m4ct-c1').options.find((o) => o.correct).text.vi, 'Thế kỉ XI');

  assert.equal(M.yearsBetween(1965, 2025), 60);
  assert.equal(checkOf('m4ct-c2').options.find((o) => o.correct).text.vi, 'Chưa đủ, mới được 60 năm');
  assert.deepEqual([...checkOf('m4ct-c2').options].map((o) => Number(o.text.vi.match(/(\d+) năm/)[1])), [60, 100, 50]);
  assert.ok(60 < 100);

  const p1 = practiceOf('m4ct-p1'), mapYear = Number(p1.prompt.vi.match(/\*\*(\d+)\*\*/)[1]);
  assert.equal(mapYear, 1428);
  const half = (y) => (y - M.centuryRange(M.centuryOf(y)).start < 50 ? ['Nửa đầu', 'First half of'] : ['Nửa sau', 'Second half of']);
  const rom1 = M.toRoman(M.centuryOf(mapYear));
  assert.deepEqual([...p1.options].map((o) => o.text.vi === half(mapYear)[0] + ' thế kỉ ' + rom1), [true, false, false]);
  assert.deepEqual([...p1.options].map((o) => o.text.en === half(mapYear)[1] + ' Century ' + rom1), [...p1.options].map((o) => !!o.correct));
  assert.deepEqual([1401, 1450, 1451, 1500].map((y) => half(y)[0]), ['Nửa đầu', 'Nửa đầu', 'Nửa sau', 'Nửa sau']);

  const p2 = practiceOf('m4ct-p2');
  const expectedBuckets = { 15: 'c15', 17: 'c17', 18: 'c18' };
  for (const it of p2.items) {
    const yr = Number(it.text.en.match(/\d{4}/)[0]);
    assert.equal(it.bucket, expectedBuckets[M.centuryOf(yr)], 'item year ' + yr);
    assert.ok(it.text.vi.includes(String(yr)) && it.feedback.vi.includes(String(yr)) && it.feedback.en.includes(String(yr)));
  }

  const rng12 = { ...M.centuryRange(12) };
  assert.deepEqual(rng12, { start: 1101, end: 1200 });
  assert.equal(M.centuryOf(1148), 12);
  assert.deepEqual([...practiceOf('m4ct-p3').options].map((o) => o.text.vi === rng12.start + ' đến ' + rng12.end), [true, false, false]);
  assert.equal(practiceOf('m4ct-p3').options.find((o) => o.correct).text.en, '1101 to 1200');
  assert.equal(M.centuryOf(1100), 11); assert.equal(M.centuryOf(1201), 13); assert.equal(M.centuryOf(1300), 13);

  assert.equal(practiceOf('m4ct-p4').answer, 1954 + 100);
  assert.equal(practiceOf('m4ct-p4').answer, 2054);

  const nums = [...practiceOf('m4ct-p5').options].map((o) => Array.from({ length: 21 }, (_, i) => i + 1).find((n) => M.toRoman(n) === o.text.vi.replace('Thế kỉ ', '')));
  assert.deepEqual(nums, [14, 16, 19]);
  assert.deepEqual([...practiceOf('m4ct-p5').options].map((o) => !!o.correct), nums.map((n) => n === Math.min(...nums)));
  assert.equal(practiceOf('m4ct-p5').options.find((o) => o.correct).text.vi, 'Thế kỉ XIV');
  assert.equal(practiceOf('m4ct-p5').kind, 'connect');

  const a1 = applyOf('m4ct-a1');
  for (const [lang, re] of [['vi', /cây đa (\d+) thế kỉ (\d+) năm tuổi, cây gạo (\d+) năm, cây me (\d+) năm/], ['en', /banyan aged (\d+) century (\d+) years, a kapok (\d+) years, a tamarind (\d+) years/]]) {
    const [c, y, kapok, tamarind] = a1.prompt[lang].match(re).slice(1).map(Number), ages = [c * 100 + y, kapok, tamarind];
    assert.deepEqual(ages, [125, 120, 98]);
    assert.deepEqual([...a1.options].map((o) => !!o.correct), ages.map((a) => a === Math.max(...ages)));
  }
  assert.deepEqual([...a1.options].map((o) => o.text.vi), ['Cây đa', 'Cây gạo', 'Cây me']);

  assert.equal(applyOf('m4ct-a2').answer, 2082 - 50);
  assert.equal(applyOf('m4ct-a2').answer, 2032);

  assert.equal(applyOf('m4ct-a3').kind, 'real-world');
  assert.equal(M.toRoman(M.centuryOf(1250)), 'XIII');
  assert.equal(M.toRoman(M.centuryOf(1520)), 'XVI');
  assert.equal(M.toRoman(M.centuryOf(1740)), 'XVIII');
  assert.ok(applyOf('m4ct-a3').options.find((o) => o.correct).text.vi.includes('1520'));

  const allQs = [...whyChecks, ...steps.practice.questions, ...steps.apply.questions];
  assert.equal(allQs.length, 10);
  assert.equal(new Set(allQs.map((q) => q.id)).size, 10);

  const linked = steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('m4-big-numbers') && linked.includes('m3-roman') && linked.includes('m3-clock'));
});

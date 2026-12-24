/* Tests for s4-hot-car (Khoa học 4 · Chương trình GDPT 2018 · Nhiệt) */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeDoc() {
  class TextNode { constructor(t) { this.nodeType = 3; this.textContent = String(t); } }
  class El {
    constructor(tag) {
      if (typeof tag !== 'string' || !/^[a-z][a-z0-9-]*$/i.test(tag)) {
        const e = new Error('Invalid tag: ' + tag); e.name = 'InvalidCharacterError'; throw e;
      }
      this.nodeType = 1; this.tagName = tag.toUpperCase(); this.className = '';
      this.attrs = {}; this.style = {}; this.children = []; this.listeners = {};
      this._text = ''; this._html = '';
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c && c.nodeType === 11) { c.children.forEach((ch) => this.children.push(ch)); c.children = []; }
      else if (c) this.children.push(c);
      return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; }
    get firstChild() { return this.children[0] || null; }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    click() {
      if (typeof this.onclick === 'function') this.onclick({ target: this });
      (this.listeners.click || []).forEach((fn) => fn({ target: this }));
    }
    set innerHTML(v) { this._html = String(v); this.children = []; }
    get innerHTML() { return this._html; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
  }
  return {
    head: new El('head'), body: new El('body'), documentElement: new El('html'),
    createElement: (t) => new El(t), createElementNS: (_ns, t) => new El(t),
    createTextNode: (s) => new TextNode(s),
    createDocumentFragment: () => ({ nodeType: 11, children: [], appendChild(c) { this.children.push(c); return c; } }),
    getElementById: () => null, querySelector: () => null
  };
}
function find(el, pred) {
  const out = [];
  (function walk(n) { if (!n || typeof n !== 'object') return; if (pred(n)) out.push(n); (n.children || []).forEach(walk); })(el);
  return out;
}

/* ================= Rule 91 on every figure and the main widget states =================
 * canvas width <= 400; VI >= 21 and EN >= 18; text width = characters x size x 0.55; 2 px from the four canvas edges; g transforms
 * (translate, scale, rotate) measured; VI/EN lines >= 1.1 x size apart; a "vi" line always has its "en" partner and text that is the same
 * in both languages carries no class (css/app.css hides .vi in EN mode); no two labels on top of each other in VI, EN or VI+EN mode;
 * no label over a drawn stroke or the edge of a shape, unless a filled rect or circle painted later sits behind the label. */
const attrOf = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const numOf = (tag, k, d) => { const v = parseFloat(attrOf(tag, k)); return Number.isNaN(v) ? d : v; };
const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const at = (m, p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
function matrixOf(tag, base) {
  let m = base;
  for (const t of (attrOf(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
    const v = t[2].trim().split(/[\s,]+/).map(Number);
    if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
    else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
    else if (t[1] === 'rotate') {
      const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = v[1] || 0, y = v[2] || 0;
      m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -x, -y]);
    } else throw new Error('transform not measured: ' + t[0]);
  }
  return m;
}
const seg = (a, b) => { const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); };
function pathPoints(d) {   // M L H V Q T C S Z, absolute and relative
  const out = [];
  let p = [0, 0], start = p, ctrl = null, cub = null;
  for (const c of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const up = c[1].toUpperCase(), rel = c[1] !== up, v = (c[2].match(/-?\d*\.?\d+/g) || []).map(Number), size = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, S: 4, Z: 0 }[up];
    if (size === undefined) throw new Error('path command not measured: ' + c[1]);
    if (up === 'Z') { out.push(...seg(p, start)); p = start; continue; }
    for (let i = 0; i < v.length; i += size) {
      const o = p, g = (k) => [v[i + k] + (rel ? o[0] : 0), v[i + k + 1] + (rel ? o[1] : 0)];
      let ctl = null, cb = null, to;
      if (up === 'H') to = [v[i] + (rel ? o[0] : 0), o[1]];
      else if (up === 'V') to = [o[0], v[i] + (rel ? o[1] : 0)];
      else if (up === 'Q') { ctl = g(0); to = g(2); }
      else if (up === 'T') { ctl = ctrl ? [2 * o[0] - ctrl[0], 2 * o[1] - ctrl[1]] : o; to = g(0); }
      else if (up === 'C' || up === 'S') {
        const s = up === 'S', a = s ? (cub ? [2 * o[0] - cub[0], 2 * o[1] - cub[1]] : o) : g(0), b = g(s ? 0 : 2); to = g(s ? 2 : 4); cb = b;
        for (let k = 0; k <= 24; k++) { const t = k / 24, u = 1 - t; out.push([0, 1].map((j) => u * u * u * o[j] + 3 * u * u * t * a[j] + 3 * u * t * t * b[j] + t * t * t * to[j])); }
      } else to = g(0);
      if (up === 'M' && i === 0) start = to; else if (ctl) for (let k = 0; k <= 24; k++) { const t = k / 24, u = 1 - t; out.push([0, 1].map((j) => u * u * o[j] + 2 * u * t * ctl[j] + t * t * to[j])); }
      else if (!cb) out.push(...seg(o, to));
      ctrl = ctl; cub = cb; p = to;
    }
  }
  return out;
}
function outlinePoints(kind, tag) {
  if (kind === 'path') return pathPoints(attrOf(tag, 'd'));
  if (kind === 'line') return seg([numOf(tag, 'x1', 0), numOf(tag, 'y1', 0)], [numOf(tag, 'x2', 0), numOf(tag, 'y2', 0)]);
  if (kind === 'rect') {
    const x = numOf(tag, 'x', 0), y = numOf(tag, 'y', 0), w = numOf(tag, 'width', 0), h = numOf(tag, 'height', 0);
    return pathPoints('M' + x + ',' + y + ' H' + (x + w) + ' V' + (y + h) + ' H' + x + ' Z');
  }
  const rx = numOf(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = numOf(tag, kind === 'circle' ? 'r' : 'ry', 0);
  return Array.from({ length: 120 }, (_, i) => [numOf(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 60), numOf(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 60)]);
}
function rule91(svg, where) {   // -> list of defects
  const errs = [], bad = (s) => errs.push(where + ': ' + s);
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) return [where + ': missing viewBox'];
  const W = +vb[1], H = +vb[2];
  if (W > 400) bad('viewBox width ' + W + ' > 400');
  if (/&amp;amp;|NaN|undefined/.test(svg)) bad('NaN, undefined or double escape');
  const shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let bi = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') stack.pop();
    else if (tok[1] !== undefined) stack.push({ m: matrixOf(tok[1], top.m), bi: /\bbi-svg\b/.test(attrOf(tok[1], 'class') || '') ? ++bi : top.bi });
    else if (tok[2]) {
      const m = matrixOf(tok[3], top.m), p = outlinePoints(tok[2], tok[3]).map((v) => at(m, v)), xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attrOf(tok[3], 'fill');
      const half = attrOf(tok[3], 'stroke') ? numOf(tok[3], 'stroke-width', 1) * Math.hypot(m[0], m[1]) / 2 : 0;
      shapes.push({ order, kind: tok[2] + ' ' + (attrOf(tok[3], 'class') || fill), p, half, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys),
        solid: ['rect', 'circle'].includes(tok[2]) && !!fill && fill !== 'none' && attrOf(tok[3], 'fill-opacity') === null });
    } else {
      const a = tok[4], m = matrixOf(a, top.m), txt = tok[5].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      if (Math.abs(m[1]) > 1e-9) { bad('turned text "' + txt + '"'); continue; }
      const cls = (attrOf(a, 'class') || '').split(' '), fs = m[3] * numOf(a, 'font-size', 0), w = txt.length * 0.55 * fs, [x, y] = at(m, [numOf(a, 'x', 0), numOf(a, 'y', 0)]), anchor = attrOf(a, 'text-anchor') || 'start';
      const l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, y, fs, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
    }
  }
  if (stack.length !== 1) bad('<g> not balanced');
  for (let id = 1; id <= bi; id++) {
    const v = texts.find((t) => t.bi === id && t.vi), e = texts.find((t) => t.bi === id && t.en);
    if (!v || !e) bad('label pair without both languages');
    else if (e.y - v.y < 1.1 * v.fs - 1e-6) bad('VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  texts.forEach((t) => {
    if (t.fs < (t.en ? 18 : 21) - 1e-6) bad('font-size ' + t.fs.toFixed(1) + ' "' + t.txt + '"');
    if ((t.vi || t.en) && !t.bi) bad('hidden in one language: vi/en class outside a pair "' + t.txt + '"');
    if (!t.vi && !t.en && /\p{L}{2}/u.test(t.txt)) bad('word without vi/en "' + t.txt + '"');
    if (t.l < 2) bad('left edge "' + t.txt + '" ' + t.l.toFixed(1));
    if (t.r > W - 2) bad('right edge "' + t.txt + '" ' + t.r.toFixed(1));
    if (t.t < 2) bad('top edge "' + t.txt + '" ' + t.t.toFixed(1));
    if (t.b > H - 2) bad('bottom edge "' + t.txt + '" ' + t.b.toFixed(1));
    const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && s.p.some(([x, y]) => x > t.l - s.half + 1 && x < t.r + s.half - 1 && y > t.t - s.half + 1 && y < t.b + s.half - 1));
    if (hit) bad('stroke of ' + hit.kind + ' under "' + t.txt + '"');
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  Object.keys(modes).forEach((k) => {
    const on = texts.filter(modes[k]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => { if (!(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1)) bad('overlap (' + k + ') "' + a.txt + '" x "' + b.txt + '"'); }));
  });
  return errs;
}
function allSvgs(root) {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach((k) => { if (k === 'svg' && typeof v[k] === 'string') figs.push([trail, v[k]]); else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k)); });
  })(root, 'lesson');
  return figs;
}
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, more) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="21"' + (more || '') + '>' + s + '</text>';
  const pair = (enSize, enY, x) => '<g class="bi-svg"><text class="vi" x="' + (x || 100) + '" y="40" text-anchor="middle" font-size="21">Nước</text><text class="en" x="' + (x || 100) + '" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Water</text></g>';
  const good = (s) => assert.deepEqual(rule91(svg(s), 'good'), []), bad = (s, re, w) => assert.match(rule91(svg(s, w), 'neg').join('\n'), re);
  good('<rect x="100" y="12" width="200" height="90" rx="8" fill="#fff" stroke="#000" stroke-width="2"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>');
  good('<line x1="20" y1="50" x2="380" y2="50" stroke="#000"/><circle cx="200" cy="50" r="24" fill="#fff"/>' + text(200, 57, '?'));
  bad(text(15, 56, '1234'), /left edge/);
  bad(text(385, 56, '1234'), /right edge/);
  bad(text(200, 14, '1234'), /top edge/);
  bad(text(200, 117, '1234'), /bottom edge/);
  bad('<g transform="translate(180 0)"><g transform="translate(190, 0)">' + text(20, 56, '1234') + '</g></g>', /right edge/);
  bad('<g transform="translate(0 -30)">' + text(200, 40, '1234') + '</g>', /top edge/);
  bad('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>', /font-size 16\.8/);
  bad('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="19">Nước</text><text class="en" x="100" y="70" text-anchor="middle" font-size="18">Water</text></g>', /font-size 19/);
  bad(pair(16, 65), /font-size 16/);
  bad(pair(18, 55), /VI-EN gap/);
  bad(text(200, 56, '1234') + text(210, 62, '5678'), /overlap \(vi\)/);
  bad(pair(18, 65) + text(100, 70, '1234'), /overlap \(en\)/);
  bad(text(200, 56, '37 °C', ' class="vi"'), /hidden in one language/);
  bad('<g class="bi-svg"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">37 °C</text></g>', /without both languages/);
  bad(text(200, 56, 'Mưa'), /word without vi\/en/);
  bad('<rect x="60" y="20" width="80" height="46" fill="#fff" stroke="#000" stroke-width="2"/>' + pair(18, 65), /stroke of rect/);
  bad(text(200, 56, '1234') + '<line x1="180" y1="20" x2="220" y2="90" stroke="#000"/>', /stroke of line/);
  bad('<path d="M150,50 q50,-10 100,0" stroke="#000"/>' + text(200, 56, '1234'), /stroke of path/);
  bad(text(200, 56, '1234'), /width 480/, 480);
}

/** Everything a child has read before question `id` (feedback of earlier questions, alts and words in figures included), one language. */
function readBefore(root, id, lang) {
  const out = [];
  let stop = false;
  (function walk(v, key) {
    if (stop || v == null) return;
    if (typeof v === 'string') { if (key === 'svg') out.push((v.match(/<text[^>]*>[^<]*/g) || []).filter((t) => !t.includes('class="' + (lang === 'vi' ? 'en' : 'vi') + '"')).map((t) => t.replace(/<[^>]*>/, '')).join(' ')); return; }
    if (typeof v !== 'object') return;
    if (v.id === id) { stop = true; return; }
    if (typeof v[lang] === 'string') { out.push(v[lang]); return; }
    Object.keys(v).forEach((k) => walk(v[k], k));
  })(['hook', 'explore', 'why', 'summary', 'practice', 'apply'].map((k) => root[k]), '');
  assert.ok(stop, id + ' not found');
  return out.join(' \n ').toLowerCase();
}
const wordCount = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const rightOf = (q) => q.options.find((o) => o.correct).text;

const { KL, ctx, run } = load({ lessons: ['s4-hot-car'] });
const L = KL.lessons['s4-hot-car'];
const W = KL.widgets['s4-hot-car/sun-car'];
const M = W.model;

test('s4-hot-car: lesson structure, version 2, 10 questions, prefix s4hc-, and links', () => {
  assert.ok(L, 'lesson registered');
  assert.deepStrictEqual([...KL.validate.lesson(L)], []);
  assert.equal(L.version, 2);
  assert.equal(L.steps.hook.answer, 0);
  const checks = L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  const allQs = [...checks, ...L.steps.practice.questions, ...L.steps.apply.questions];
  assert.equal(allQs.length, 10, 'must have 10 questions');
  allQs.forEach((q) => assert.ok(q.id.startsWith('s4hc-'), 'prefix s4hc-: ' + q.id));
  const linkIds = L.steps.summary.links.map((x) => x.lesson);
  assert.deepEqual([...linkIds], ['s3-heat', 'b8-skin-temperature']);
  assert.ok(L.steps.apply.questions.some((q) => q.kind === 'connect' && q.figure && q.figure.svg));
  assert.ok(L.steps.apply.questions.some((q) => q.kind === 'real-world'));
  L.videos.forEach((v) => {
    assert.ok(v.kind === 'search' || v.kind === 'video', 'videos are search links or checked videos');
    if (v.kind === 'video') {
      assert.equal(v.lang, 'vi');
      assert.ok(v.source && v.source !== 'YouTube', 'checked video names its channel');
      assert.match(v.verified, /^\d{4}-\d{2}-\d{2}$/);
      assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
    }
  });
  assert.ok(L.videos.some((v) => v.kind === 'video' && v.lang === 'vi'), 'at least one checked Vietnamese video');
});

test('s4-hot-car: grade 4 has no decimals and no percent signs', () => {
  const texts = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string' && typeof v.en === 'string') {
      texts.push(v.vi, v.en);
      return;
    }
    Object.keys(v).forEach((k) => { if (k !== 'svg' && k !== 'url') walk(v[k]); });
  })(L);
  texts.forEach((t) => {
    assert.ok(!/%/.test(t), 'no % in grade 4: ' + t);
    assert.ok(!/\d[.,]\d/.test(t), 'no decimals in grade 4: ' + t);
  });
});

test('s4-hot-car: model temps, 37 C heat-flow flip, and proportional thermometer height', () => {
  assert.equal(M.tempAt(0, 'closed'), 25);
  assert.equal(M.tempAt(5, 'closed'), 31);
  assert.equal(M.tempAt(10, 'closed'), 36);
  assert.equal(M.tempAt(15, 'closed'), 39);
  assert.equal(M.tempAt(20, 'closed'), 41);
  assert.equal(M.tempAt(30, 'closed'), 44);
  assert.equal(M.tempAt(5, 'cracked'), 30);
  assert.equal(M.tempAt(10, 'cracked'), 35);
  assert.equal(M.tempAt(30, 'cracked'), 43);
  assert.equal(M.heatFlow(36), 'out');
  assert.equal(M.heatFlow(37), 'out');
  assert.equal(M.heatFlow(39), 'in');
  assert.equal(M.heatFlow(44), 'in');
  assert.equal(M.thermHeight(25), 40);
  assert.equal(M.thermHeight(44), 116);
  const svg0 = M.renderScene(0, 'closed');
  const svg30 = M.renderScene(30, 'closed');
  const h0 = svg0.match(/class="therm-bar"[^>]*\sheight="(\d+)"/);
  const h30 = svg30.match(/class="therm-bar"[^>]*\sheight="(\d+)"/);
  assert.ok(h0 && h30, 'therm-bar height present');
  assert.equal(Number(h0[1]), 40);
  assert.equal(Number(h30[1]), 116);
});

test('s4-hot-car: widget mounts and completes all 3 auto tasks once via ctx.done', () => {
  const doc = makeDoc();
  ctx.document = doc; ctx.window = ctx;
  run('js/i18n.js'); run('js/svg.js'); run('js/components.js');
  const host = doc.createElement('div');
  const done = [];
  W(host, { done: (id) => done.push(id) });
  const btns = find(host, (n) => n.tagName === 'BUTTON');
  assert.equal(btns.length, 8, '6 time buttons + 2 mode buttons');
  btns[4].click(); // 20 min -> reach-20
  btns[4].click(); // duplicate click must not double-fire
  btns[7].click(); // cracked -> try-cracked
  btns[5].click(); // 30 min -> reach-30
  assert.deepEqual([...done].sort(), ['reach-20', 'reach-30', 'try-cracked']);
});

const QS = [...L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...L.steps.practice.questions, ...L.steps.apply.questions];
const Q = (id) => QS.find((q) => q.id === 's4hc-' + id);
const temps = (t) => (t.match(/\d+(?= °C)/g) || []).map(Number);
const words = (svg, lang) => [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].filter((r) => !r[1].includes('class="' + (lang === 'vi' ? 'en' : 'vi') + '"')).map((r) => r[2]);

test('s4-hot-car: recalculates the numbers of c1, p1 and p3 from the text and the pictures', () => {
  ['vi', 'en'].forEach((l) => {
    // c1: only one thing is warmer than a hand (skin is between 30 and 37 °C)
    const c1 = temps(Q('c1').prompt[l]);
    assert.deepEqual(c1, [10, 25, 45]);
    assert.deepEqual(c1.map((t) => t > M.BODY_TEMP), [false, false, true]);
    assert.ok(c1.filter((t) => t < M.BODY_TEMP).every((t) => t < 30), 'the other two are clearly cooler');
    // p1: start + rises of the table, first mark above body temperature
    const p1 = Q('p1'), rises = words(p1.figure.svg, l).filter((t) => /^\+/.test(t)).map((t) => temps(t)[0]);
    const [start, limit] = temps(p1.prompt[l]);
    assert.deepEqual(rises, [11, 5, 3]); assert.equal(limit, M.BODY_TEMP);
    const sums = rises.map((_, i) => start + rises.slice(0, i + 1).reduce((a, b) => a + b, 0));
    assert.deepEqual(sums, [39, 44, 47]);
    assert.ok(start < limit, 'it starts below 37 °C');
    assert.equal(+rightOf(p1)[l].match(/\d+/)[0], [10, 20, 30][sums.findIndex((t) => t > limit)]);
    assert.ok(p1.explain[l].startsWith(start + ' + ' + rises[0] + ' = ' + sums[0] + ' °C'));
    assert.ok(p1.options[0].feedback[l].includes(start + ' + ' + rises[0] + ' + ' + rises[1] + ' = ' + sums[1] + ' °C'));
    // p3: the two bars
    const bars = words(Q('p3').figure.svg, l).filter((t) => /: \d+ °C$/.test(t)).map((t) => temps(t)[0]);
    assert.deepEqual(bars, [M.tempAt(30, 'closed'), M.tempAt(30, 'cracked')]);
    assert.deepEqual(temps(rightOf(Q('p3'))[l]), [bars[0] - bars[1]]);
    assert.ok(bars[1] > M.BODY_TEMP);
    assert.deepEqual(temps(Q('p3').prompt[l]), [], 'the child reads the numbers off the bars');
  });
  assert.deepEqual([0, 10, 20].map((t) => M.tempAt(t + 10, 'closed') - M.tempAt(t, 'closed')), [11, 5, 3], 'table and game agree');
  const svg = Q('p3').figure.svg, bars = [...svg.matchAll(/<rect class="bar" x="\d+" y="(\d+)" width="44" height="(\d+)"/g)].map((r) => ({ y: +r[1], h: +r[2] }));
  const base = +/<line class="base"[^>]* y1="(\d+)"/.exec(svg)[1];
  assert.equal(bars.length, 2);
  bars.forEach((b) => assert.equal(b.y + b.h, base, 'the bar stands on the 0 °C line'));
  assert.equal(bars[0].h * 43, bars[1].h * 44, 'heights are 44 : 43');
  assert.ok(words(svg, 'vi').includes('từ 0 °C') && words(svg, 'en').includes('from 0 °C'), 'the baseline is stated');
});

test('s4-hot-car: one correct option in its old place, short prompts, answer not printed before its question', () => {
  const place = { c1: 0, p1: 1, p3: 1, p5: 0, a1: 0, a2: 1, a3: 0, a4: 1 };
  assert.deepEqual(QS.filter((q) => q.type === 'mcq').map((q) => q.id.slice(5)), Object.keys(place));
  assert.ok(wordCount(Q('c1').prompt.vi) <= 22);
  Object.keys(place).forEach((k) => {
    const q = Q(k);
    assert.deepEqual(Array.from(q.options, (o) => o.correct === true), [0, 1, 2].map((i) => i === place[k]), k);
    ['vi', 'en'].forEach((l) => {
      if (wordCount(rightOf(q)[l]) > 2) assert.ok(!readBefore(L.steps, q.id, l).includes(rightOf(q)[l].toLowerCase()), k + ' ' + l + ' was already printed');
    });
  });
  assert.doesNotMatch(Q('a1').figure.svg, /nhanh|fast/i, 'the picture of a1 does not say that metal passes heat fast');
});

test('s4-hot-car: child safety wording', () => {
  const hook = L.steps.hook;
  assert.match(hook.scenario.vi, /Con xin ngồi lại/); assert.doesNotMatch(hook.scenario.vi, /bảo con|Bố bảo/);
  assert.match(hook.scenario.en, /You ask to stay/); assert.doesNotMatch(hook.scenario.en, /Dad .*(asks|tells|says)/);
  assert.match(hook.reveal.vi, /luôn xuống xe cùng bố mẹ/); assert.match(hook.reveal.en, /always get out together/);
  // every option that puts a child in a parked car is a wrong one, and its feedback says so
  const sit = { p3: [0], a2: [0], a3: [1, 2] };
  Object.keys(sit).forEach((k) => sit[k].forEach((i) => { assert.ok(!Q(k).options[i].correct); assert.ok(Q(k).options[i].feedback.vi.length > 20); }));
  Q('p4').items.filter((it) => /ngồi vào|vào ngồi|chui vào/.test(it.text.vi)).forEach((it) => assert.equal(it.bucket, 'risk'));
  const wait = Q('p4').items.find((it) => /^Đứng chờ/.test(it.text.vi));
  assert.match(wait.text.vi, /cùng người lớn/); assert.match(wait.text.en, /with an adult/);
  // trapped: door first, then horn and hazard lights, then signal, then out
  const order = [/thử mở cửa trước/, /giữ còi/, /vẫy tay/, /ra ngay/], orderEn = [/try the front door/, /horn/, /wave/, /cool place/];
  Q('p2').items.forEach((it, i) => { assert.match(it.text.vi, order[i]); assert.match(it.text.en, orderEn[i]); });
  assert.match(Q('p2').explain.vi, /thường vẫn/); assert.match(Q('p2').explain.en, /usually/);
  assert.doesNotMatch(Q('p2').wrongFeedback.vi, /còi|vẫy|cửa/, 'the hint does not list the order');
  const all = JSON.stringify(L);
  assert.doesNotMatch(all, /đèn đỏ/i, 'hazard lights are never called a red light');
  assert.doesNotMatch(all, /112, 114, 115/, 'one of the three numbers, not all');
  assert.match(rightOf(Q('a4')).vi, /112, 114 hoặc 115/);
  assert.match(L.steps.apply.mission.vi, /bố mẹ luôn ở bên.*mở cửa/); assert.match(L.steps.apply.mission.en, /parent stays with you.*doors open/);
});

test('s4-hot-car: the drawings show the right things, arrows point the right way, nobody is inside a car', () => {
  const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
  const kinds = (svg, o) => Object.keys(o).forEach((c) => assert.equal(count(svg, c), o[c], c));
  const arrows = (svg, cls) => [...svg.matchAll(new RegExp('<g class="' + cls + '"><path d="M([-\\d.]+),([-\\d.]+) L([-\\d.]+),([-\\d.]+)', 'g'))].map((r) => ({ x1: +r[1], y1: +r[2], x2: +r[3], y2: +r[4] }));
  const centres = (svg, cls) => svg.split('<g class="' + cls + '">').slice(1).map((t) => +/<circle cx="([\d.]+)"/.exec(t)[1]);
  const chain = L.steps.why.blocks.find((b) => b.type === 'chain').items.map((i) => i.svg), sum = L.steps.summary.figure.svg;
  // item 0: empty car, the rays end inside its windows (the car is drawn at x + 60, y + 82)
  kinds(chain[0], { car: 1, sun: 1, window: 2, ray: 3, warm: 4, child: 0, adult: 0 });
  assert.ok(chain[0].includes('translate(60 82) scale(1)'));
  arrows(chain[0], 'ray').forEach((a) => {
    assert.ok(a.x2 > a.x1 && a.y2 > a.y1, 'away from the sun, downwards');
    const x = a.x2 - 60, y = a.y2 - 82;
    assert.ok(y > 13 && y < 62 && x < 236 && x > 72 + (62 - y) * 24 / 49 && (x < 146 || x > 156), 'the tip is behind the glass ' + JSON.stringify(a));
  });
  // item 1 and summary: heat leaves the child on the left picture, enters on the right one
  [chain[1], sum].forEach((svg) => {
    kinds(svg, { 'heat-out': 4, 'heat-in': 4 });
    const kids = centres(svg, 'child').slice(0, 2);
    assert.ok(kids[0] < 200 && kids[1] > 200);
    arrows(svg, 'heat-out').forEach((a) => assert.ok(Math.abs(a.x2 - kids[0]) > Math.abs(a.x1 - kids[0]) && a.x2 < 200, 'out'));
    arrows(svg, 'heat-in').forEach((a) => assert.ok(Math.abs(a.x2 - kids[1]) < Math.abs(a.x1 - kids[1]) && a.x2 > 200, 'in'));
    assert.ok(svg.indexOf('Air &lt; 37') < svg.indexOf('class="heat-out"') && svg.indexOf('Air > 37') < svg.indexOf('class="heat-in"') && svg.indexOf('class="heat-out"') < svg.indexOf('Air > 37'));
  });
  kinds(chain[1], { child: 2, car: 0 });
  // item 3: adult and child leave the car, one hand on the horn, one hazard button
  kinds(chain[3], { car: 1, adult: 1, child: 1, wheel: 1, horn: 1, hand: 1, hazard: 1, away: 1 });
  const carX = +/translate\((\d+) \d+\) scale\(0\.2\)/.exec(chain[3])[1];
  [...centres(chain[3], 'adult'), ...centres(chain[3], 'child')].forEach((x) => assert.ok(x + 15 < carX, 'outside the car'));
  arrows(chain[3], 'away').forEach((a) => assert.ok(a.x2 < a.x1, 'away from the car'));
  // summary: four icons
  kinds(sum, { adult: 1, child: 3, car: 0, boot: 1, no: 1, horn: 1, hazard: 1, phone: 1 });
  // a1: two things and a question mark, no arrow, no hint
  const a1 = Q('a1').figure.svg;
  kinds(a1, { buckle: 1, seat: 1 });
  assert.deepEqual(words(a1, 'en'), ['?', 'metal buckle', 'cloth seat']);
  assert.deepEqual(words(a1, 'vi'), ['?', 'khoá kim loại', 'ghế vải']);
});

test('s4-hot-car: Rule 91 on every lesson figure and all 12 widget states', () => {
  const svgs = allSvgs(L);
  assert.ok(svgs.length >= 12, 'figures found: ' + svgs.length);
  M.TIMES.forEach((t) => ['closed', 'cracked'].forEach((mode) => svgs.push(['widget ' + t + ' ' + mode, M.renderScene(t, mode)])));
  assert.deepEqual(svgs.flatMap(([where, svg]) => rule91(svg, where)), []);
});

test('s4-hot-car: the Rule 91 checker catches every kind of defect', rule91Negatives);

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-mirror-angles';
const W = ID + '/kaleidoscope-lab';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; this.value = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  click() { (this.listeners.click || []).forEach((f) => f({ target: this })); }
  fire(t) { (this.listeners[t] || []).forEach((f) => f({ target: this })); }
  get textContent() { return this.nodeType === 3 ? this.data : this.children.map((c) => c.textContent).join(''); }
  set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(Object.assign(new FakeNode('#text', 3), { data: String(v) })); }
}
function makeDoc() {
  const doc = {
    createElement: (t) => new FakeNode(String(t).toUpperCase()),
    createElementNS: (ns, t) => new FakeNode(t),
    createTextNode: (s) => Object.assign(new FakeNode('#text', 3), { data: String(s) }),
    getElementById: () => null
  };
  doc.head = doc.createElement('head');
  return doc;
}
function makeUi(doc) {
  function add(el, ch) {
    if (ch == null) return el;
    (Array.isArray(ch) ? ch : [ch]).forEach((c) => { if (c == null || c === false) return; if (Array.isArray(c)) add(el, c); else el.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c); });
    return el;
  }
  function h(spec, attrs, ch) {
    const parts = spec.split('.'), el = doc.createElement(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    if (attrs) Object.keys(attrs).forEach((k) => {
      const v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'text') el.textContent = v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    return add(el, ch);
  }
  function bi(text, tag, cls) {
    const el = doc.createElement(tag || 'span'); el.className = 'bi' + (cls ? ' ' + cls : '');
    if (typeof text === 'string') text = { vi: text, en: text };
    const vi = doc.createElement('span'), en = doc.createElement('span');
    vi.className = 'vi'; en.className = 'en'; vi.textContent = text.vi; en.textContent = text.en;
    el.appendChild(vi); el.appendChild(en); return el;
  }
  const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  return { h, bi, clear, add, addStyle() {} };
}
function findAll(n, pred, out = []) {
  if (n.nodeType === 1 && pred(n)) out.push(n);
  (n.children || []).forEach((c) => findAll(c, pred, out));
  return out;
}
function serializeSvg(node) {
  if (node.nodeType === 3) return node.data || '';
  const attrs = Object.entries(node.attrs || {}).map(([k, v]) => ` ${k}="${v}"`).join('');
  return `<${node.tagName}${attrs}>${(node.children || []).map(serializeSvg).join('')}</${node.tagName}>`;
}

/* ---------- helpers shared by the tests below ---------- */
const nameRe = (key) => new RegExp('<(line)\\b[^>]*' + key + '="1"[^>]*>');
function lineOf(svg, key) {
  const m = svg.match(nameRe(key));
  assert.ok(m, 'line ' + key);
  const g = (k) => Number((m[0].match(new RegExp('\\s' + k + '="([^"]+)"')) || [])[1]);
  return { x1: g('x1'), y1: g('y1'), x2: g('x2'), y2: g('y2') };
}
const dirOf = (l) => Math.atan2(l.y2 - l.y1, l.x2 - l.x1) * 180 / Math.PI;
/** Acute angle between two lines, in degrees. */
function between(a, b) { const d = (((dirOf(a) - dirOf(b)) % 180) + 180) % 180; return Math.min(d, 180 - d); }
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, msg + ': ' + a + ' vs ' + b);
const allQuestions = () => [].concat(lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), lesson.steps.practice.questions, lesson.steps.apply.questions);
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

function checkQuestions(positions, longPrompts) {
  const qs = allQuestions();
  assert.equal(qs.map((q) => q.id).join(' '), Object.keys(positions).join(' '), 'questions in order');
  qs.forEach((q) => {
    if (q.type === 'numeric') {
      assert.equal(q.answer, positions[q.id], q.id + ' answer');
      const shown = [q.wrongFeedback].concat((q.commonErrors || []).map((e) => { assert.notEqual(e.value, q.answer); return e.feedback; }));
      shown.forEach((f) => ['vi', 'en'].forEach((l) => {
        assert.ok(!new RegExp('(^|\\D)' + q.answer + '(\\D|$)').test(f[l]), q.id + ': a hint prints the answer: ' + f[l]);
        assert.ok(!/\d[^.?!]*[−+×÷:/=][^.?!]*\d/.test(f[l]), q.id + ': a hint prints the calculation: ' + f[l]);
      }));
    } else {
      const right = q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
      assert.deepEqual(Array.from(right), [positions[q.id]], q.id + ' position of the one correct option');
      ['vi', 'en'].forEach((l) => {
        const len = Array.from(q.options, (o) => o.text[l].length);
        assert.equal(new Set(Array.from(q.options, (o) => o.text[l])).size, q.options.length, q.id + ' distinct options');
        assert.ok(Math.max(...len) - Math.min(...len) <= Math.max(3, 0.25 * Math.max(...len)), q.id + ' ' + l + ' option lengths ' + len);
      });
    }
    const max = (longPrompts || {})[q.id] || 35;
    assert.ok(words(q.prompt.vi) <= max, q.id + ' prompt has ' + words(q.prompt.vi) + ' words');
  });
}

/* ================= Rule 91: EVERY figure of the lesson, measured in VI, EN and VI+EN mode. ViewBox <= 400 wide; VI >= 21, EN >= 18; text width
 * estimated at 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text is at most box width - 16 and stays 6 px off its
 * sides; no two labels on top of each other; no outline (line, circle, path, box edge) running through a label unless the label has a white rim;
 * no English on a dark shape (css/app.css paints it grey); nested <g transform> measured; VI/EN lines >= 1.1 x size apart; a "vi" text always has
 * its "en" partner, and a label that is the same in both languages has no class, so English mode cannot hide it ================= */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NAMES91 = /@@/g;   // words that are the same in both languages
function mul91(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
function pathPoints91(d) {   // absolute and relative M L H V Q C A Z, one point every few px
  const out = [], tk = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
  let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, sub = [];
  const n = () => { const v = +tk[i++]; assert.ok(Number.isFinite(v), 'path number in ' + d); return v; };
  const go = (f, len) => { const k = Math.max(2, Math.ceil(len / 2)); for (let j = 1; j <= k; j++) sub.push(f(j / k)); };
  const lineTo = (a, b) => { const p = x, q = y; go((t) => [p + (a - p) * t, q + (b - q) * t], Math.hypot(a - p, b - q)); x = a; y = b; };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) c = tk[i++];
    const rel = c === c.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = c.toUpperCase();
    if (C === 'M') { if (sub.length > 1) out.push(sub); x = ox + n(); y = oy + n(); sx = x; sy = y; sub = [[x, y]]; c = rel ? 'l' : 'L'; }
    else if (C === 'L') lineTo(ox + n(), oy + n());
    else if (C === 'H') lineTo(ox + n(), y);
    else if (C === 'V') lineTo(x, oy + n());
    else if (C === 'Z') { lineTo(sx, sy); c = ''; }
    else if (C === 'Q' || C === 'C') {
      const p = [[x, y]]; for (let j = 0; j < (C === 'Q' ? 2 : 3); j++) p.push([ox + n(), oy + n()]);
      const at = (t) => { let r = p; while (r.length > 1) r = r.slice(1).map((b, j) => [r[j][0] + (b[0] - r[j][0]) * t, r[j][1] + (b[1] - r[j][1]) * t]); return r[0]; };
      go(at, p.slice(1).reduce((s, b, j) => s + Math.hypot(b[0] - p[j][0], b[1] - p[j][1]), 0)); [x, y] = p[p.length - 1];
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


function serializeSvgNode(node) {
  if (node.nodeType === 3) return node.data || '';
  const attrs = Object.keys(node.attrs || {}).map((k) => `${k}="${node.attrs[k]}"`).join(' ');
  const inner = (node.children || []).map(serializeSvgNode).join('');
  return `<${node.tagName}${attrs ? ' ' + attrs : ''}>${inner}</${node.tagName}>`;
}
function mount() {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = [], host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => done.push([id, host.textContent]) });
  return {
    host, done,
    ids: () => done.map((d) => d[0]),
    by: (key, v) => findAll(host, (n) => n.attrs[key] === v)[0],
    svgNode: () => findAll(host, (n) => n.tagName === 'svg')[0],
    svg: () => serializeSvgNode(findAll(host, (n) => n.tagName === 'svg')[0])
  };
}
/** The drawing of hinged mirrors: every dot must be a true mirror image, with the right colour for its number of reflections. */
function checkHinge(svg, key, cx, cy, theta, sign) {
  const dots = [];
  (svg.match(new RegExp('<circle\\b[^>]*data-' + key + '="[^"]*"[^>]*>', 'g')) || []).forEach((t) => {
    const g = (k) => (t.match(new RegExp('\\s' + k + '="([^"]+)"')) || [])[1];
    dots.push({ x: Number(g('cx')), y: Number(g('cy')), fill: g('fill'), n: Number(g('data-' + key)) });
  });
  assert.equal(dots.length, 360 / theta, key);
  const obj = dots.filter((d) => d.fill === '#dc2626');
  assert.equal(obj.length, 1);
  const alpha = Math.atan2(cy - obj[0].y, obj[0].x - cx) * 180 / Math.PI, r = Math.hypot(obj[0].x - cx, obj[0].y - cy);
  assert.ok(alpha > 0 && alpha < theta, 'the object is between the mirrors');
  m.computeReflections(cx, cy, r, theta, alpha).forEach((e) => {
    const d = dots.find((p) => Math.hypot(p.x - e.x, p.y - e.y) < 0.3);
    assert.ok(d, key + ' lacks the image near ' + e.x + ',' + e.y);
    assert.equal(d.n, e.flips, key + ' number of reflections');
    if (!e.isObject) assert.equal(d.fill, e.flips % 2 ? '#2563eb' : '#15803d', key + ' colour');
  });
  [0, theta].forEach((deg) => near(-dirOf(lineOfMirror(svg, key, deg)), deg, 0.5, key + ' mirror'));
}
function lineOfMirror(svg, key, deg) {
  const t = svg.match(new RegExp('<line\\b[^>]*data-' + key + '-mirror="' + deg + '"[^>]*>'))[0];
  const g = (k) => Number(t.match(new RegExp('\\s' + k + '="([^"]+)"'))[1]);
  return { x1: g('x1'), y1: g('y1'), x2: g('x2'), y2: g('y2') };
}
function checkParallel(svg) {
  const mir = (svg.match(/<line\b[^>]*data-par-mirror="1"[^>]*>/g) || []).map((t) => Number(t.match(/\sx1="([^"]+)"/)[1]));
  const dots = (svg.match(/<circle\b[^>]*data-par="\d"[^>]*>/g) || []).map((t) => ({ x: Number(t.match(/cx="([^"]+)"/)[1]), r: Number(t.match(/\sr="([^"]+)"/)[1]), n: Number(t.match(/data-par="(\d)"/)[1]) }));
  assert.equal(mir.length, 2); assert.equal(dots.length, 6);
  const obj = dots.find((d) => d.n === 0);
  assert.ok(obj.x > mir[0] && obj.x < mir[1]);
  const want = {};
  mir.forEach((first, i) => { let x = obj.x; for (let n = 1; n <= 3; n++) { x = 2 * mir[(i + n - 1) % 2] - x; want[x] = n; } });
  dots.filter((d) => d.n).forEach((d) => { assert.equal(want[d.x], d.n, 'image at ' + d.x); assert.equal(d.r, obj.r, 'flat-mirror images keep the size'); });
}

test('p7-mirror-angles: pure model enforces even 360/theta angles, no 30/36 leak, Rule 70 exact reflection geometry', () => {
  assert.equal(lesson.version, 4);
  assert.ok(!m.ANGLES.includes(30), 'Rule 52: 30 deg preset removed so p1 (11) is not leaked');
  assert.ok(!m.ANGLES.includes(36), 'Rule 52: 36 deg preset removed so p2 (36) is not leaked');
  assert.ok(!m.ANGLES.includes(18), 'the lab does not show the answer of w1');
  m.ANGLES.forEach((theta) => {
    assert.equal((360 / theta) % 2, 0, `angle ${theta} does not have even 360/theta`);
  });
  assert.equal(m.imageCount(90), 3);
  assert.equal(m.imageCount(60), 5);
  assert.equal(m.imageCount(45), 7);
  assert.equal(m.imageCount(20), 17);
  assert.equal(m.imageCount(30), 11);

  [90, 60, 45, 20].forEach((theta) => {
    const pts = m.computeReflections(220, 188, 88, theta);
    assert.equal(pts.length, 360 / theta);
    pts.forEach((p) => {
      const dist = Math.hypot(p.x - 220, p.y - 188);
      assert.ok(Math.abs(dist - 88) < 0.3, `point at ${theta} deg off circle: ${dist}`);
    });
  });

  const pts90 = m.computeReflections(220, 188, 88, 90);
  const evenImages = pts90.filter((p) => !p.isObject && p.flips % 2 === 0);
  assert.equal(evenImages.length, 1);

  assert.equal(m.check('predict-images', 5), true);
  assert.equal(m.check('predict-images', 6), false);
  assert.equal(m.check('compare-angles', 3), true);
  assert.equal(m.check('compare-angles', 2), false);
});

test('p7-mirror-angles: images stay hidden until the prediction; angles count only when images are seen; each task once, after its result', () => {
  const w = mount();
  const guess = (n) => w.by('data-pred-images', String(n)).click(), turn = (a) => w.by('data-angle', String(a)).click();
  const dots = () => findAll(w.svgNode(), (n) => n.tagName === 'circle' && n.attrs.stroke === '#ffffff').length;
  assert.equal(w.svgNode().attrs.role, 'group');
  assert.ok(w.svgNode().textContent.includes('Số ảnh: ?'));
  assert.equal(dots(), 1);

  guess(6);
  assert.ok(!/360° ?\/ ?60° ?=/.test(w.host.textContent), 'a wrong guess does not print the calculation');
  turn(90); turn(45); turn(20); turn(60); turn(90);
  assert.deepEqual(w.ids(), [], 'no angle counts while the images are hidden');
  assert.ok(w.svgNode().textContent.includes('Số ảnh: ?'));

  guess(5); guess(5);
  assert.deepEqual(w.ids(), ['predict-images']);
  assert.ok(/Số ảnh: 5/.test(w.done[0][1]) && /θ = 60°/.test(w.done[0][1]), 'reported when the 5 images of 60 degrees are shown');
  assert.equal(dots(), 6);

  turn(90); turn(90);
  assert.deepEqual(w.ids(), ['predict-images'], '60 and 90 are two angles');
  turn(20);
  assert.deepEqual(w.ids(), ['predict-images', 'compare-angles']);
  assert.ok(/Số ảnh: 17/.test(w.done[1][1]) && /Đã thử 3 góc/.test(w.done[1][1]));
  turn(45); turn(60); guess(6); guess(5);
  assert.deepEqual(w.ids(), Array.from(lesson.steps.explore.tasks, (t) => t.id), 'each task exactly once');
  assert.ok(!w.svgNode().textContent.includes('Số ảnh: 11'));
});

test('p7-mirror-angles: answers recomputed, positions, hints without the answer', () => {
  assert.equal(lesson.steps.hook.answer, 0);
  checkQuestions({
    'p7ma-w1': 0, 'p7ma-p4': 0, 'p7ma-p1': m.imageCount(30), 'p7ma-p3': 0, 'p7ma-p2': 360 / (9 + 1), 'p7ma-p5': 0, 'p7ma-p6': 0,
    'p7ma-a1': 0, 'p7ma-a2': 0, 'p7ma-a3': 0, 'p7ma-a4': 0
  });
  const q = Object.fromEntries(allQuestions().map((x) => [x.id, x]));
  const angles = (id) => Array.from(q[id].options, (o) => Number(o.text.vi.replace('°', '')));
  assert.deepEqual(angles('p7ma-w1').filter((a) => m.imageCount(a) === 19 && 360 % a === 0), [18]);
  assert.deepEqual(angles('p7ma-a3').filter((a) => (360 / a) % 2 === 0), [15]);
  assert.ok(m.imageCount(20) < 19 && m.imageCount(12) > 19, 'the feedback of 20 and 12 degrees is true');
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p7-reflection'));
  assert.ok(linked.includes('m6-symmetry'));
  assert.ok(/Mặt Trời/.test(lesson.steps.apply.mission.vi) && /Never aim a mirror at the Sun/.test(lesson.steps.apply.mission.en));
});

test('p7-mirror-angles: Rule 70 exact reflections in every drawing, nothing gives p4, p5 or p6 away', () => {
  const byId = Object.fromEntries(allQuestions().map((q) => [q.id, q]));
  const points = (svg, key) => (svg.match(new RegExp('<circle\\b[^>]*' + key + '="[^"]+"[^>]*>', 'g')) || []).map((t) => {
    const g = (k) => (t.match(new RegExp('\\s' + k + '="([^"]+)"')) || [])[1];
    return { x: Number(g('cx')), y: Number(g('cy')), fill: g('fill') };
  });
  const same = (found, exp) => {
    assert.equal(found.length, exp.length);
    exp.forEach((e) => {
      const hit = found.find((p) => Math.hypot(p.x - e.x, p.y - e.y) < 0.4);
      assert.ok(hit, `missing reflected point near (${e.x}, ${e.y})`);
      assert.equal(hit.fill, e.isObject ? '#dc2626' : (e.flips % 2 === 1 ? '#2563eb' : '#15803d'));
    });
  };
  const hook = lesson.steps.hook.figure.svg, connect = byId['p7ma-p4'].figure.svg;
  same(points(hook, 'data-hook-pt'), m.computeReflections(200, 126, 52, 90, 40));
  same(points(connect, 'data-mirror-pt'), m.computeReflections(200, 142, 52, 60, 24));
  [hook, connect].forEach((s) => assert.ok(!/<circle[^>]*fill="none"/.test(s) && !/đường tròn|circle of radius/.test(s), 'no circle drawn through the images: p4 asks for it'));
  assert.ok(!/đường tròn|on a circle|on one circle/.test(byId['p7ma-p4'].figure.alt.vi + byId['p7ma-p4'].figure.alt.en + lesson.steps.hook.figure.alt.vi + lesson.steps.hook.figure.alt.en));
  assert.ok(!connect.includes('Còn lại: 5 ảnh'), 'figConnect must not leak answer');

  const sum = lesson.steps.summary, kp = Array.from(sum.keyPoints, (k) => k.svg);
  checkHinge(sum.figure.svg, 'h90', 52, 114, 90); checkHinge(sum.figure.svg, 'h45', 150, 114, 45);
  checkHinge(kp[0], 'h90', 126, 76, 90); checkHinge(kp[0], 'h45', 272, 76, 45);
  checkHinge(kp[1], 'h90', 200, 78, 90);
  const bounce = lesson.steps.why.blocks[0].items[1].svg;
  [sum.figure.svg, kp[2], bounce].forEach(checkParallel);

  /* why 2: the ray reflects on the upright mirror, then on the lower one, and leaves parallel to how it came */
  const seg = (n) => { const t = bounce.match(new RegExp('<line\\b[^>]*data-bounce="' + n + '"[^>]*>'))[0], g = (k) => Number(t.match(new RegExp('\\s' + k + '="([^"]+)"'))[1]); return { x1: g('x1'), y1: g('y1'), x2: g('x2'), y2: g('y2') }; };
  const s1 = seg(1), s2 = seg(2), s3 = seg(3), up = { x1: 40, y1: 80, x2: 40, y2: 180 }, low = { x1: 40, y1: 180, x2: 182, y2: 180 };
  assert.ok(bounce.includes('M40 80 V180 H182'));
  assert.equal(s1.x2, 40); assert.equal(s2.y2, 180);
  assert.deepEqual([s1.x2, s1.y2, s2.x2, s2.y2], [s2.x1, s2.y1, s3.x1, s3.y1]);
  near(between(s1, up), between(s2, up), 0.5, 'upright mirror'); near(between(s2, low), between(s3, low), 0.5, 'lower mirror');
  near(between(s1, s3), 0, 0.5, 'out parallel to in');

  // Rule 52: nothing before practice may leak p5/p6/a4 answers
  [bounce, sum.figure.svg].concat(kp).forEach((s) => assert.ok(!/đảo|hấp thụ|tối dần|revers|absorb|dim/i.test(s)));
});

test('p7-mirror-angles: Rule 91 on every figure and every widget state', () => {
  const figs = allSvgs91(lesson.steps);
  assert.equal(new Set(figs.map((f) => f[1])).size, 8);
  figs.forEach(([name, svg]) => checkRule91Svg(svg, name));
  const w = mount();
  ['90', '60', '45', '20'].forEach((a) => { w.by('data-angle', a).click(); checkRule91Svg(w.svg(), 'locked ' + a); });
  w.by('data-pred-images', '6').click(); checkRule91Svg(w.svg(), 'wrong guess');
  w.by('data-pred-images', '5').click();
  ['90', '60', '45', '20'].forEach((a) => { w.by('data-angle', a).click(); checkRule91Svg(w.svg(), 'open ' + a); });
});

test('p7-mirror-angles: the Rule 91 check catches every kind of defect', () => rule91Negatives());

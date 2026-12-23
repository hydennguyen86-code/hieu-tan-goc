'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-truck-blindspot';
const W = ID + '/mirror-fov-lab';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; this.disabled = false; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'disabled') this.disabled = true; }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  click() { (this.listeners.click || []).forEach((f) => f({ target: this })); }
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
const NAMES91 = /\b(?:Cabin)\b/g;   // words that are the same in both languages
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
  const w = {
    host, done,
    ids: () => done.map((d) => d[0]),
    spot: (id) => findAll(host, (n) => n.attrs['data-spot'] === id)[0],
    svg: () => serializeSvgNode(findAll(host, (n) => n.tagName === 'svg')[0]),
    cones: () => findAll(host, (n) => n.attrs['data-cone'] === '1').length
  };
  return w;
}

test('p7-truck-blindspot: version 3, driver eye inside cab, mirror ahead of eye, exact reflection law', () => {
  assert.equal(lesson.version, 3);
  assert.ok(m.EYE.x > m.CAB.x && m.EYE.x < m.CAB.x + m.CAB.w);
  assert.ok(m.EYE.y > m.CAB.y && m.EYE.y < m.CAB.y + m.CAB.h);
  assert.ok(m.MIRROR_Y < m.EYE.y);

  assert.equal(m.EYE_IMG.x, m.EYE.x);
  assert.equal(m.MIRROR_Y - m.EYE_IMG.y, m.EYE.y - m.MIRROR_Y);

  assert.ok(Math.abs(m.incidentAngleDeg(m.MIRROR_X1) - m.reflectedAngleDeg(m.MIRROR_X1)) < 0.01);
  assert.ok(Math.abs(m.incidentAngleDeg(m.MIRROR_X2) - m.reflectedAngleDeg(m.MIRROR_X2)) < 0.01);

  const byId = Object.fromEntries(m.POSITIONS.map((p) => [p.id, p]));
  assert.equal(m.inMirrorCone(byId.front.x, byId.front.y), false);
  assert.equal(m.inMirrorCone(byId.beside.x, byId.beside.y), false);
  assert.equal(m.inMirrorCone(byId.rear.x, byId.rear.y), false);
  assert.equal(m.inMirrorCone(byId.safe.x, byId.safe.y), true);
  assert.equal(m.checkVisibleSpot('safe'), true);
  assert.equal(m.checkVisibleSpot('beside'), false);
  const dx = m.MIRROR_X1 - m.EYE_IMG.x, dy = m.MIRROR_Y - m.EYE_IMG.y;
  const gap = ((byId.beside.y - m.MIRROR_Y) * dx - (byId.beside.x - m.MIRROR_X1) * dy) / Math.hypot(dx, dy);
  assert.ok(gap > 17, 'the whole marker B is outside the drawn view: ' + gap);
  assert.ok(byId.safe.x - 16 > 298, 'marker C is wholly on the sidewalk');
});

test('p7-truck-blindspot: the map keeps the view hidden until the visible spot is found; each task is reported once, after its result is shown', () => {
  const w = mount();
  const svg0 = findAll(w.host, (n) => n.tagName === 'svg')[0];
  assert.equal(svg0.attrs.role, 'group');
  assert.equal(w.spot('beside').attrs.role, 'button');
  assert.equal(w.spot('beside').attrs.tabindex, '0');
  assert.ok(/Sơ đồ đơn giản hoá/.test(w.host.textContent) && /Simplified diagram/.test(w.host.textContent), 'the driver’s seat note stands by the drawing');

  ['beside', 'front', 'rear'].forEach((id) => { w.spot(id).click(); w.spot(id).click(); });
  assert.deepEqual(w.ids(), [], 'wrong guesses report nothing');
  assert.equal(w.cones(), 0);

  w.spot('safe').click();
  assert.deepEqual(w.ids(), ['find-visible']);
  assert.ok(/Đúng! Điểm C/.test(w.done[0][1]) && /1\/4/.test(w.done[0][1]), 'reported when the result is on screen');
  assert.equal(w.cones(), 1);
  w.spot('safe').click();
  assert.ok(/có thể thấy con nếu đang nhìn/.test(w.host.textContent) && /can see you if they are looking/.test(w.host.textContent), 'can see, not has seen');

  w.spot('front').click(); w.spot('front').click();
  assert.deepEqual(w.ids(), ['find-visible'], 'two different spots are not enough');
  w.spot('beside').click();
  assert.deepEqual(w.ids(), ['find-visible', 'inspect-zones']);
  assert.ok(/3\/4/.test(w.done[1][1]));
  for (let i = 0; i < 3; i++) ['rear', 'safe', 'beside', 'front'].forEach((id) => w.spot(id).click());
  assert.deepEqual(w.ids(), Array.from(lesson.steps.explore.tasks, (t) => t.id), 'each task exactly once');
});

test('p7-truck-blindspot: positions, answers, option balance, hints without the answer', () => {
  assert.equal(lesson.steps.hook.answer, 2);
  assert.ok(/vỉa hè/i.test(lesson.steps.hook.options[2].text.vi), 'Hook spot C is safely on sidewalk');
  assert.ok(/sidewalk/i.test(lesson.steps.hook.options[2].text.en), 'Hook spot C EN mentions sidewalk');
  checkQuestions({ 'p7tb-c1': 0, 'p7tb-c2': 1, 'p7tb-p1': 0, 'p7tb-p2': 20 * 440 / 40, 'p7tb-p3': 0, 'p7tb-p4': 0, 'p7tb-p5': 0, 'p7tb-a1': 53 - 18, 'p7tb-a2': 1, 'p7tb-a3': 1 });

  /* c2: same eye, lower windshield edge -> the sightline lands closer (eye 2.4 m high, edge 1 m ahead) */
  const lands = (edge) => 2.4 * 1 / (2.4 - edge);
  assert.ok(lands(1.2) < lands(1.6));
  /* p5: a wider mirror 40 cm from E' opens a wider angle */
  const angle = (w) => 2 * Math.atan(w / 2 / 40);
  assert.ok(angle(30) > angle(20));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p7-reflection'));
  assert.ok(linked.includes('m7-angles'));
});

test('p7-truck-blindspot: safety texts', () => {
  const byId = Object.fromEntries(allQuestions().map((q) => [q.id, q]));
  const a2 = byId['p7tb-a2'].options.find((o) => o.correct), a3 = byId['p7tb-a3'].options.find((o) => o.correct);
  assert.ok(/vỉa hè/i.test(a2.text.vi) && /sidewalk/i.test(a2.text.en));
  assert.ok(/người lớn/i.test(a3.text.vi) && /adult/i.test(a3.text.en));
  assert.ok(/chưa phải là đã thấy/.test(byId['p7tb-p4'].explain.vi) && /not that they have/.test(byId['p7tb-p4'].explain.en), 'seeing the face means the driver can see, not has seen');
  ['p7tb-c2', 'p7tb-p1', 'p7tb-p3', 'p7tb-p4', 'p7tb-a2', 'p7tb-a3'].forEach((id) => assert.ok(/đứng xa|vỉa hè|vùng khuất/.test(byId[id].explain.vi), id + ' ends with the safe place or the danger'));
  assert.ok(/không thử cạnh xe thật/.test(lesson.steps.explore.intro.vi) && /never near a real truck/.test(lesson.steps.explore.intro.en));
  assert.ok(/nắng vào mắt/.test(lesson.steps.apply.mission.vi) && /sunlight into anyone’s eyes/.test(lesson.steps.apply.mission.en));
});

test('p7-truck-blindspot: every drawn ray obeys the law of reflection, angles drawn as written (< 0.5 degrees)', () => {
  const q = Object.fromEntries(allQuestions().map((x) => [x.id, x]));
  const c = q['p7tb-p1'].figure.svg, normal = lineOf(c, 'data-c-normal');
  near(between(normal, lineOf(c, 'data-c-mirror')), 90, 0.01, 'normal');
  near(between(lineOf(c, 'data-c-in'), normal), 30, 0.5, 'incidence');
  near(between(lineOf(c, 'data-c-out'), normal), 30, 0.5, 'reflection');
  const said = viTexts(c);
  assert.deepEqual(said, ['Gương phẳng', '30°', 'Mắt tài xế', 'Mắt con'], 'the p1 picture writes only what the question gives');
  assert.ok(!/thuận nghịch|hai chiều|reversible/i.test(c + q['p7tb-p1'].figure.alt.vi + q['p7tb-p1'].prompt.vi));

  const ap = lesson.steps.apply.figure.svg, wall = { x1: 120, y1: 100, x2: 120, y2: 266 };
  near(between(lineOf(ap, 'data-inner'), wall), 18, 0.5, 'inner ray');
  near(between(lineOf(ap, 'data-outer'), wall), 53, 0.5, 'outer ray');
  assert.ok(!viTexts(ap).join(' ').includes('35'));

  const whyItems = lesson.steps.why.blocks[1].items;
  const E1 = [144, 82], cone = whyItems[0].svg.match(/data-why-cone="1" points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map(Number));
  assert.deepEqual(cone, [[176, 122], [232, 122], [380, 189], [380, 222], [256, 222]]);
  const slope = (p, r) => Math.atan2(r[0] - p[0], r[1] - p[1]) * 180 / Math.PI;
  near(slope(E1, cone[0]), slope(cone[0], cone[4]), 0.5, 'inner edge goes on straight from E\'');
  near(slope(E1, cone[1]), slope(cone[1], cone[2]), 0.5, 'outer edge goes on straight from E\'');
  assert.ok(whyItems[1].svg.includes('144,118 144,210 340,210'));
  near(108 + (144 - 122) * (210 - 108) / (340 - 122), 118, 0.5, 'the sightline touches the hood corner');

  lesson.steps.summary.keyPoints.map((k) => k.svg).concat(lesson.steps.summary.figure.svg).forEach((svg) => {
    if (svg.includes('data-mini-in')) {
      const v = { x1: 0, y1: 0, x2: 0, y2: 1 };
      near(between(lineOf(svg, 'data-mini-in'), v), between(lineOf(svg, 'data-mini-out'), v), 0.5, 'small law picture');
    }
    if (svg.includes('data-mini-cone')) {
      const p = svg.match(/data-mini-cone="1" points="([^"]+)"/)[1].split(' ').map((x) => x.split(',').map(Number)), e = [50, 8];
      near(slope(e, p[0]), slope(p[0], p[4]), 0.5, 'small cone, inner'); near(slope(e, p[1]), slope(p[1], p[2]), 0.5, 'small cone, outer');
    }
  });
  function viTexts(svg) { return checkRule91Svg(svg, 'texts').filter((t) => !t.en).map((t) => t.txt); }
});

test('p7-truck-blindspot: Rule 91 on every figure and every widget state', () => {
  const figs = allSvgs91(lesson.steps);
  assert.equal(new Set(figs.map((f) => f[1])).size, 10);
  figs.forEach(([name, svg]) => checkRule91Svg(svg, name));
  figs.filter(([name]) => /summary/.test(name)).forEach(([name, svg]) => assert.ok(/translate/.test(svg) && (svg.match(/<(polygon|circle|path|line|rect)\b/g) || []).length >= 7, name + ' is a drawing, not words in a box'));

  const w = mount();
  checkRule91Svg(w.svg(), 'locked');
  w.spot('front').click(); checkRule91Svg(w.svg(), 'locked, wrong spot');
  ['safe', 'front', 'beside', 'rear'].forEach((id) => { w.spot(id).click(); checkRule91Svg(w.svg(), 'open ' + id); });
  findAll(w.host, (n) => n.attrs['data-role'] === 'toggle-sym')[0].click();
  assert.ok(!w.svg().includes("E'"), 'the toggle hides E\'');
  checkRule91Svg(w.svg(), 'without E\'');
});

test('p7-truck-blindspot: the Rule 91 check catches every kind of defect', () => rule91Negatives());

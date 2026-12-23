'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p7-noise-map';
const W = ID + '/noise-line';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); }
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
function serializeSvg(node) {
  if (node.nodeType === 3) return node.data || '';
  const attrs = Object.entries(node.attrs || {}).map(([k, v]) => ` ${k}="${v}"`).join('');
  return `<${node.tagName}${attrs}>${(node.children || []).map(serializeSvg).join('')}</${node.tagName}>`;
}

/* ================= Rule 91: EVERY figure of the lesson, measured in VI, EN and VI+EN mode. ViewBox <= 400 wide; VI >= 21, EN >= 18; text width
 * estimated at 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text is at most box width - 16 and stays 6 px off its
 * sides; no two labels on top of each other; no outline (line, circle, path, box edge) running through a label unless the label has a white rim;
 * no English on a dark shape (css/app.css paints it grey); nested <g transform> measured; VI/EN lines >= 1.1 x size apart; a "vi" text always has
 * its "en" partner, and a label that is the same in both languages has no class, so English mode cannot hide it ================= */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NAMES91 = /\b(?:dB|Hz|BPM|ms)\b/g;   // units: the same in both languages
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

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, msg + ': ' + a + ' vs ' + b);
function mountWidget() {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = [], host = doc.createElement('div');
  /* what the child sees at the moment a task is reported */
  env.KL.widgets[W](host, { done: (id) => done.push({ id, seen: host.textContent }) });
  const btns = findAll(host, (n) => n.tagName === 'BUTTON');
  return { host, done, ids: () => done.map((d) => d.id), place: (vi) => btns.slice(0, 4).find((b) => b.textContent.includes(vi)), hour: (h) => btns.find((b) => b.textContent === h),
    corner: (vi) => btns.slice(8).find((b) => b.textContent.includes(vi)), svg: () => serializeSvg(findAll(host, (n) => n.tagName === 'svg')[0]) };
}
/** Values read back from a line graph with the scale printed on its own axes (labels 40 and 80 dB; first and last hour). */
function readChart(svg, name) {
  const label = (t) => { const m = svg.match(new RegExp('<text x="([\\d.]+)" y="([\\d.]+)"[^>]*>' + t + '</text>')); assert.ok(m, 'axis label ' + t); return m.slice(1).map(Number); };
  const y40 = label('40')[1], y80 = label('80')[1];
  const hours = [...svg.matchAll(/<text x="([\d.]+)"[^>]*>(\d+)h<\/text>/g)].map((m) => [Number(m[2]), Number(m[1])]);
  const first = hours[0], last = hours[hours.length - 1];
  return parsePolyline(svg, name).map(([x, y]) => [first[0] + (x - first[1]) * (last[0] - first[0]) / (last[1] - first[1]), 40 + (y40 - 7 - y) * 40 / (y40 - y80)].map((v) => Math.round(v * 10) / 10));
}
function parsePolyline(svgStr, seriesName) {
  const re = new RegExp('<polyline[^>]*data-series="' + seriesName + '"[^>]*points="([^"]+)"');
  const mPoly = svgStr.match(re);
  assert.ok(mPoly, `missing polyline data-series="${seriesName}"`);
  return mPoly[1].trim().split(/\s+/).map((pair) => pair.split(',').map(Number));
}

test('p7-noise-map: version 2, model returns series, peak and quietest place', () => {
  assert.equal(lesson.version, 2);
  const ys = m.series('yard');
  assert.equal(ys.length, 4);
  const pk = m.peak('yard');
  assert.equal(pk.hour, 10);
  assert.equal(pk.db, 84);
  assert.equal(m.quietest(10), 'library');
  assert.equal(m.quietest(7), 'library');
  assert.equal(m.check('check-peak', 10), true);
  assert.equal(m.check('check-corner', 'library'), true);
});

test('p7-noise-map: widget hides peak and recommendation first; each task reported once, after its result is on screen, never after a wrong guess', () => {
  const w = mountWidget();
  const readout = () => findAll(w.host, (n) => n.className === 'kl-readout')[0].textContent;
  assert.ok(!readout().includes('Đỉnh ồn: 10h'), 'initial state must not leak peak hour');
  assert.ok(!readout().includes('Chọn góc đọc sách!'), 'initial state must not leak reading corner');
  assert.deepEqual(w.ids(), []);

  ['7h', '9h', '11h'].forEach((h) => w.hour(h).click());
  ['Cổng trường', 'Sân trường'].forEach((p) => w.corner(p).click());
  assert.deepEqual(w.ids(), [], 'wrong guesses report nothing');

  w.place('Cổng trường').click();
  assert.deepEqual(w.ids(), [], 'two places are not enough');
  w.place('Thư viện').click();
  assert.deepEqual(w.ids(), ['try-places']);
  assert.match(w.done[0].seen, /Thư viện: 7h=42/, 'the third graph is drawn before the report');
  w.place('Lớp học').click();
  w.hour('10h').click(); w.hour('10h').click();
  assert.match(w.done[1].seen, /Đỉnh ồn: 10h/);
  assert.match(w.done[1].seen, /vọt lên 84 dB/);
  w.corner('Thư viện').click(); w.corner('Thư viện').click();
  assert.match(w.done[2].seen, /Chọn góc đọc sách!/);
  assert.deepEqual(w.ids(), ['try-places', 'check-peak', 'check-corner']);
  assert.deepEqual(w.ids(), Array.from(lesson.steps.explore.tasks, (t) => t.id));
  /* the values named in the message come from the model */
  const lib = m.PLACES.library.values;
  assert.match(w.done[2].seen, new RegExp('Thư viện chỉ ' + Math.min(...lib) + '–' + Math.max(...lib) + ' dB'));
  m.HOURS.forEach((h) => assert.equal(m.quietest(h), 'library'));
});

test('p7-noise-map: every numeric answer matches formula, prompts do not copy graph numbers, proportional chart coordinates verified', () => {
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  const canteenSvg = byId['p7nm-p1'].figure.svg, applySvg = lesson.steps.apply.figure.svg, whySvg = lesson.steps.why.blocks[1].items[0].svg;
  const canteen = readChart(canteenSvg, 'canteen'), corridor = readChart(applySvg, 'corridor'), club = readChart(applySvg, 'club');
  const yard = readChart(whySvg, 'yard'), library = readChart(whySvg, 'library');
  assert.deepEqual(canteen, [[8, 48], [10, 62], [12, 79], [14, 51]]);
  assert.deepEqual(corridor, [[8, 55], [10, 76], [12, 68], [14, 52]]);
  assert.deepEqual(club, [[8, 44], [10, 49], [12, 45], [14, 41]]);
  assert.deepEqual(yard, Array.from(m.series('yard'), (p) => [p.hour, p.db]), 'same data as the widget');
  assert.deepEqual(library, Array.from(m.series('library'), (p) => [p.hour, p.db]), 'same data as the widget');
  /* every number printed next to a point is the value of that point */
  [[canteenSvg, [canteen]], [applySvg, [corridor, club]], [whySvg, [yard, library]]].forEach(([svg, all]) => all.forEach((pts) => pts.forEach(([, v]) => assert.ok(svg.includes('>' + v + '</text>'), 'label ' + v))));
  const mark = canteenSvg.match(/data-mark="70"[^>]* y1="([\d.]+)"/), y80 = canteenSvg.match(/y="([\d.]+)"[^>]*>80</), y40 = canteenSvg.match(/y="([\d.]+)"[^>]*>40</);
  near(Number(mark[1]), Number(y40[1]) - 7 - (Number(y40[1]) - Number(y80[1])) * 30 / 40, 0.05, 'dashed line at 70 dB');

  const db = (pts) => pts.map((p) => p[1]), rises = (v) => v.slice(1).map((x, i) => x - v[i]), top = Math.max, low = Math.min;
  assert.equal(byId['p7nm-p2'].answer, top(...rises(db(canteen))));
  assert.equal(byId['p7nm-p2'].answer, 79 - 62);
  assert.equal(byId['p7nm-p4'].answer, top(...db(canteen)) - low(...db(canteen)));
  assert.equal(byId['p7nm-p4'].answer, 79 - 48);
  const gaps = db(corridor).map((v, i) => v - db(club)[i]);
  assert.deepEqual(gaps, [11, 27, 23, 11]);
  assert.equal(byId['p7nm-a1'].answer, top(...gaps));
  assert.equal(byId['p7nm-a1'].answer, 76 - 49);
  assert.equal(byId['p7nm-a2'].answer, top(...db(club)) - low(...db(club)));
  assert.equal(byId['p7nm-a2'].answer, 49 - 41);
  assert.ok(byId['p7nm-a2'].answer <= 10, 'a2: the Club room fits the 10 dB rule');
  /* c1: widest gap at 10h, exactly one point above 70 dB; p1: exactly one Canteen point above 70 dB, at 12h */
  const g1 = db(yard).map((v, i) => v - db(library)[i]);
  assert.equal(yard[g1.indexOf(top(...g1))][0], 10);
  assert.equal(yard.concat(library).filter((p) => p[1] > 70).length, 1);
  assert.deepEqual(canteen.filter((p) => p[1] > 70).map((p) => p[0]), [12]);

  /* Prompts must require reading from figures instead of copying numbers or naming the hours */
  assert.ok(!/79|62|10 giờ|12 giờ|10h|12h/.test(byId['p7nm-p2'].prompt.vi + byId['p7nm-p2'].prompt.en));
  assert.ok(!/79|48|12h|8h/.test(byId['p7nm-p4'].prompt.vi + byId['p7nm-p4'].prompt.en));
  assert.ok(!/76|49|10h|10 giờ/.test(byId['p7nm-a1'].prompt.vi + byId['p7nm-a1'].prompt.en));
  assert.ok(!/49|41|10h|14h/.test(byId['p7nm-a2'].prompt.vi + byId['p7nm-a2'].prompt.en));
  /* Hints before the answer never print the answer or the two readings to subtract */
  ['p7nm-p2', 'p7nm-p4', 'p7nm-a1', 'p7nm-a2'].forEach((id) => {
    const q = byId[id], hints = JSON.stringify([q.wrongFeedback, q.commonErrors.map((e) => e.feedback)]);
    assert.ok(!/\d\d|[−-] ?\d/.test(hints), id + ': no reading in a hint');
    assert.ok(!new RegExp('\\b' + q.answer + '\\b').test(hints), id + ': answer not in a hint');
    assert.ok(q.commonErrors.every((e) => e.value !== q.answer));
  });

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('p7-sound'));
  assert.ok(linked.includes('m7-data'));
});

test('p7-noise-map: correct options stay in place; replaced questions have exactly one right answer', () => {
  const qs = lesson.steps.why.blocks.filter((b) => b.question).map((b) => b.question).concat(lesson.steps.practice.questions, lesson.steps.apply.questions);
  const pos = {};
  qs.filter((q) => q.options).forEach((q) => { assert.equal(q.options.filter((o) => o.correct).length, 1, q.id); pos[q.id] = q.options.findIndex((o) => o.correct); });
  assert.deepEqual(pos, { 'p7nm-c1': 0, 'p7nm-c2': 0, 'p7nm-p1': 0, 'p7nm-p3': 0, 'p7nm-p5': 0, 'p7nm-a3': 0 });
  assert.equal(lesson.steps.hook.answer, 1);
  const q = (id) => qs.find((x) => x.id === id);

  /* c2: same rise, half the time */
  const c2 = q('p7nm-c2').prompt.vi.match(/(\d+)h đến (\d+)h, tiếng ồn tăng từ (\d+) lên (\d+) dB. Từ (\d+)h đến (\d+)h, tăng từ (\d+) lên (\d+) dB/).slice(1).map(Number);
  assert.ok((c2[3] - c2[2]) / (c2[1] - c2[0]) > (c2[7] - c2[6]) / (c2[5] - c2[4]));
  assert.equal(c2[3] - c2[2], c2[7] - c2[6], 'both rise by the same dB, as the wrong option says');
  assert.ok(q('p7nm-c2').explain.vi.includes((c2[7] - c2[6]) / (c2[5] - c2[4]) + ' dB mỗi giờ'));

  /* p3: only one offered reading gives the two places a common hour */
  const p3 = q('p7nm-p3'), have = [['Vườn trường', 7], ['Phòng đọc', 10]];
  have.forEach(([p, h]) => assert.ok(p3.prompt.vi.includes(p + ' lúc ' + h + ' giờ')));
  p3.options.forEach((o) => {
    const [, place, h] = o.text.vi.match(/^(.*) lúc (\d+) giờ$/);
    const other = have.find((x) => x[0] !== place), ok = have.some((x) => x[0] === place) && other[1] === Number(h);
    assert.equal(ok, Boolean(o.correct), o.text.vi);
  });

  /* p5: an identical source adds 10 log10(2) = 3 dB, so 80 becomes 83, not 160 */
  assert.equal(Math.round(80 + 10 * Math.log10(2)), 83);
  assert.match(q('p7nm-p5').prompt.vi, /83 dB \(giả sử\)/);

  /* hook: the reading by the gate is the widget's own value, and the reveal quotes its peak */
  const h = lesson.steps.hook, gate = m.PLACES.gate.values, at9 = gate[m.HOURS.indexOf(9)], pk = m.peak('gate');
  assert.ok(h.scenario.vi.includes(at9 + ' dB') && h.figure.svg.includes('>' + at9 + ' dB</text>') && h.figure.alt.vi.includes(at9 + ' dB'));
  assert.ok(h.reveal.vi.includes('lúc ' + pk.hour + ' giờ') && h.reveal.vi.includes('**' + pk.db + ' dB**') && pk.db > 70);
  assert.ok(!/giờ khác|other hour|82 dB/.test(h.scenario.vi + h.scenario.en + h.prompt.vi + h.prompt.en + h.figure.svg), 'hook does not give its answer');
});

test('p7-noise-map: pictures tell the truth (louder = larger amplitude, same number of cycles; clock at 9h; steeper = faster)', () => {
  const items = lesson.steps.why.blocks[1].items;
  const shape = (name) => { const y = parsePolyline(items[1].svg, name).map((p) => p[1]); let up = 0; const mid = (Math.max(...y) + Math.min(...y)) / 2; for (let i = 1; i < y.length - 1; i++) if (y[i] < y[i - 1] && y[i] <= y[i + 1] && y[i] < mid) up++; return { amp: (Math.max(...y) - Math.min(...y)) / 2, up }; };
  const soft = shape('soft'), loud = shape('loud');
  assert.equal(soft.up, 3); assert.equal(loud.up, 3);
  assert.ok(loud.amp > 3 * soft.amp);
  const hand = lesson.steps.hook.figure.svg.match(/<line x1="282" y1="58" x2="([\d.]+)" y2="([\d.]+)"[^>]*stroke-width="4"/).slice(1).map(Number);
  near((Math.atan2(hand[0] - 282, 58 - hand[1]) * 180 / Math.PI + 360) % 360, 9 * 30, 0.5, 'hour hand');
  const p = lesson.steps.summary.keyPoints[2].svg.match(/points="([^"]+)"/)[1].split(' ').map((x) => x.split(',').map(Number));
  const slope = (a, b) => (a[1] - b[1]) / (b[0] - a[0]);
  assert.equal(p[1][0] - p[0][0], p[2][0] - p[1][0], 'equal times');
  assert.ok(slope(p[1], p[2]) > 2 * slope(p[0], p[1]));
});

test('p7-noise-map: 70 dB is only a comparison mark; level and listening time both matter; no all-day overclaim', () => {
  const src = JSON.stringify(lesson);
  ['ngưỡng an toàn', 'vượt ngưỡng', 'ngưỡng 70', 'safety threshold', '70 dB guideline', '70 dB threshold', 'harms ears', 'well below 70 dB all day']
    .forEach((bad) => assert.ok(!src.includes(bad), 'must not frame 70 dB as a safety threshold: ' + bad));
  const term = lesson.terms.find((t) => /70 dB/.test(t.vi));
  assert.match(term.vi, /mốc so sánh 70 dB/);
  assert.match(term.note.vi, /không phải ranh giới an toàn/);
  assert.match(term.note.vi, /thời gian nghe/);
  const callout = lesson.steps.why.blocks.find((b) => b.type === 'callout');
  assert.match(callout.text.vi, /chỉ để so sánh/);
  assert.match(callout.text.vi, /cả mức âm và thời gian nghe/);
  assert.match(callout.text.en, /both sound level and listening time/);
  assert.match(lesson.steps.hook.reveal.vi, /mốc 70 dB dùng để so sánh trong bài/);
  assert.ok(!/ngưỡng/.test(lesson.steps.hook.reveal.vi));
  const c1 = lesson.steps.why.blocks.find((b) => b.question && b.question.id === 'p7nm-c1').question;
  assert.match(c1.prompt.vi, /mốc 70 dB dùng để so sánh trong bài/);
  const a3 = lesson.steps.apply.questions.find((q) => q.id === 'p7nm-a3');
  assert.ok(!/cả ngày|suốt/.test(a3.prompt.vi) && !/all-day|all day/.test(a3.prompt.en));
  assert.match(a3.prompt.vi, /4 mốc giờ đã đo/);
  assert.match(a3.explain.vi, /chỉ đúng tại 4 mốc này/);
  assert.match(a3.explain.en, /only for these 4 readings/);
  const r1 = lesson.steps.review.cards.find((c) => c.id === 'p7nm-r1');
  assert.match(r1.back.vi, /thời gian nghe/);
  assert.match(r1.back.vi, /chỉ để so sánh/);
});

test('p7-noise-map: Rule 91 on every lesson figure and every widget state', () => {
  const figs = allSvgs91(lesson.steps);
  assert.equal(figs.length, 10);
  figs.forEach(([name, svg]) => checkRule91Svg(svg, name));
  const w = mountWidget();
  checkRule91Svg(w.svg(), 'widget-start');
  ['Cổng trường', 'Sân trường', 'Lớp học', 'Thư viện'].forEach((p) => { w.place(p).click(); checkRule91Svg(w.svg(), 'widget ' + p); });
  w.hour('10h').click(); checkRule91Svg(w.svg(), 'widget peak');
  w.corner('Thư viện').click(); checkRule91Svg(w.svg(), 'widget corner');
});

test('p7-noise-map: Rule 91 checker rejects each kind of defect', rule91Negatives);

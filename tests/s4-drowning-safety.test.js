/* Unit tests for s4-drowning-safety v2: widget model and real clicks on both screens (one ctx.done per task, two right rescue orders),
 * child-safety scan (never enter the water to rescue, VI and EN), answers recomputed from the vest tags, pictures, and Rule 91. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeDoc() {
  class TextNode {
    constructor(t) { this.nodeType = 3; this.textContent = String(t); }
  }
  class El {
    constructor(tag) {
      if (typeof tag !== 'string' || !/^[a-z][a-z0-9-]*$/i.test(tag)) {
        const e = new Error('Invalid tag: ' + tag);
        e.name = 'InvalidCharacterError';
        throw e;
      }
      this.nodeType = 1;
      this.tagName = tag.toUpperCase();
      this.className = '';
      this.attrs = {};
      this.style = {};
      this.children = [];
      this.listeners = {};
      this._text = '';
      this._html = '';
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
  const head = new El('head');
  const body = new El('body');
  return {
    head,
    body,
    documentElement: new El('html'),
    createElement: (t) => new El(t),
    createElementNS: (_ns, t) => new El(t),
    createTextNode: (s) => new TextNode(s),
    createDocumentFragment: () => ({ nodeType: 11, children: [], appendChild(c) { this.children.push(c); return c; } }),
    getElementById: () => null,
    querySelector: () => null,
    El
  };
}

function count(svg, cls) {
  return (String(svg || '').match(new RegExp('class="[^"]*\\b' + cls + '\\b', 'g')) || []).length;
}
function find(el, pred) {
  const out = [];
  (function walk(n) {
    if (!n || typeof n !== 'object') return;
    if (pred(n)) out.push(n);
    (n.children || []).forEach(walk);
  })(el);
  return out;
}

/* ================= Rule 91: EVERY figure of the lesson, measured in VI, EN and VI+EN mode. ViewBox <= 400 wide; VI >= 21, EN >= 18; text width
 * estimated at 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text is at most box width - 16 and stays 6 px off its
 * sides; no two labels on top of each other; no outline (line, circle, path, box edge) running through a label unless the label has a white rim;
 * no English on a dark shape (css/app.css paints it grey); nested <g transform> measured; VI/EN lines >= 1.1 x size apart; a "vi" text always has
 * its "en" partner, and a label that is the same in both languages has no class, so English mode cannot hide it ================= */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NAMES91 = /\b(?:Na|Cl|kg)\b/g;   // chemical symbols and units: the same in both languages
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

function domSvgs(host) {   // every <svg> now on screen in the widget, as one markup string
  const ser = (n) => (n.nodeType === 3 ? n.textContent.replace(/&/g, '&amp;').replace(/</g, '&lt;') : '<' + n.tagName.toLowerCase() +
    Object.entries(Object.assign(n.className ? { class: n.className } : {}, n.attrs)).map(([k, v]) => ' ' + k + '="' + v + '"').join('') + '>' + (n._html || n._text || '') + n.children.map(ser).join('') + '</' + n.tagName.toLowerCase() + '>');
  return find(host, (n) => n.tagName === 'SVG').map(ser);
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

const { KL, ctx, run } = load({ lessons: ['s4-drowning-safety'] });
const L = KL.lessons['s4-drowning-safety'];
const W = KL.widgets['s4-drowning-safety/water-safety'];
const M = W.model;
const Q = Object.fromEntries(allQuestions(L).map((q) => [q.id, q]));
const PLAN = [['pond', 'no'], ['river', 'no'], ['pool', 'ok'], ['beach', 'need']];
const RIGHT_ORDERS = [['shout', 'throw', 'call', 'wait'], ['shout', 'call', 'throw', 'wait']];

function mount() {
  const doc = makeDoc();
  ctx.document = doc;
  ctx.window = ctx;
  run('js/i18n.js');
  run('js/svg.js');
  run('js/components.js');
  const host = doc.createElement('div'), done = [];
  const handle = W(host, { done: (id) => { done.push(id); } });
  const press = (key, val) => { const b = find(host, (n) => n.attrs && n.attrs[key] === val)[0]; assert.ok(b, 'missing button ' + key + '=' + val); b.click(); };
  const msg = () => find(host, (n) => n.attrs && n.attrs['data-role'] === 'msg')[0].textContent;
  return { host, done, handle, press, msg };
}
const widgetTexts = () => biTexts([M.PLACES, M.RESCUE_STEPS]);

test('s4-drowning-safety: lesson v2 validates cleanly and pure model covers 4 places', () => {
  assert.equal(L.version, 2);
  assert.deepStrictEqual([...KL.validate.lesson(L)], []);
  assert.equal(M.PLACES.length, 4);
  PLAN.forEach(([id, right]) => ['ok', 'no', 'need'].forEach((c) => assert.equal(M.checkPlace(id, c), c === right, id + ' ' + c)));
  assert.equal(M.allPlacesSolved({ pond: true, river: true, pool: true, beach: true }), true);
  assert.equal(M.allPlacesSolved({ pond: true, river: true }), false);
});

test('s4-drowning-safety: both shout-throw-call-wait and shout-call-throw-wait are right, the other 22 orders are wrong', () => {
  const perms = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perms(a.filter((_, j) => j !== i)).map((p) => [x, ...p])));
  const all = perms(['shout', 'throw', 'call', 'wait']);
  assert.equal(all.length, 24);
  assert.deepStrictEqual(all.filter((p) => M.isOrderCorrect(p)).map((p) => p.join()).sort(), RIGHT_ORDERS.map((p) => p.join()).sort());
  assert.equal(M.isOrderCorrect(['throw', 'shout', 'call', 'wait']), false);
  assert.equal(M.isOrderCorrect(['shout', 'throw', 'wait', 'call']), false);
  assert.equal(M.isOrderCorrect(['shout', 'throw', 'wait']), false);
  assert.equal(M.isOrderCorrect(['shout', 'throw', 'throw', 'wait']), false);
  assert.equal(M.isOrderCorrect(null), false);
});

test('s4-drowning-safety: widget completes all 3 auto tasks via real clicks, one ctx.done per task', () => {
  const w = mount();
  assert.equal(typeof w.handle.destroy, 'function');
  w.press('data-place', 'pond'); w.press('data-choice', 'ok');
  assert.deepStrictEqual(w.done, [], 'a wrong decision finishes nothing');
  [['pond', 'no'], ...PLAN, ...PLAN].forEach(([p, c]) => { w.press('data-place', p); w.press('data-choice', c); });
  assert.deepStrictEqual(w.done, ['check-one', 'check-places']);

  const play = (order) => { w.press('data-role', 'reset-rescue'); order.forEach((id) => w.press('data-step', id)); };
  w.press('data-tab', 'rescue');
  play(['throw', 'shout', 'call', 'wait']);
  assert.match(w.msg(), /Chưa đúng thứ tự/);
  play(['shout', 'wait', 'throw', 'call']);
  assert.match(w.msg(), /Chưa đúng thứ tự/);
  assert.equal(w.done.length, 2, 'a wrong order finishes nothing');
  RIGHT_ORDERS.forEach((o) => { play(o); assert.match(w.msg(), /Đúng thứ tự! /); });
  assert.deepStrictEqual(w.done, ['check-one', 'check-places', 'order-rescue']);
  assert.equal(L.steps.explore.tasks.map((t) => t.id).join(), w.done.join());

  RIGHT_ORDERS.forEach((o) => { const x = mount(); x.press('data-tab', 'rescue'); o.forEach((id) => x.press('data-step', id)); assert.deepStrictEqual(x.done, ['order-rescue'], o.join()); });
});

/* SAFETY: a child never enters the water to rescue. A clause that says "go into the water" next to rescuing, or "jump in" at all, must carry a "no". */
const GO_IN = {
  vi: /(nhảy|lao|lội|xuống|bơi (?:ra|tới|đến|xuống|vào))( ùm)?( xuống| ra| tới| đến| vào)*( nước| mương| sông| ao)?.{0,12}(cứu(?! hộ)|kéo|vớt|giúp)|nhảy (ùm )?xuống/i,
  en: /\b(jump|jumps|jumping|dive|swim|wade|go|goes|enter|enters|get)\b( right)?( in\b| into\b| out to\b| out\b| to\b)?( the| to)?( water| canal| pond| river)?.{0,14}\b(rescue|save|pull|help|reach (him|her|them))\b|\bjump(s|ing)? in\b/i
};
const NO = { vi: /không|đừng|chưa|chớ|cấm/i, en: /\b(no|not|never|without|wrong)\b/i };
const goesIn = (text, lang) => text.split(/[.!?;:]\s*/).filter((c) => GO_IN[lang].test(c) && !NO[lang].test(c));

test('s4-drowning-safety: no text in VI or EN tells a child to go into the water to rescue', () => {
  const texts = biTexts({ meta: [L.summary, L.terms], steps: L.steps }).concat(widgetTexts());
  const src = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'lessons', 's4-drowning-safety', 'widgets.js'), 'utf8');
  let fromSource = 0;
  for (const m of src.matchAll(/\{ vi: '([^']*)', en: '([^']*)' \}/g)) { fromSource++; texts.push({ at: 'widget source', vi: m[1], en: m[2] }); }
  assert.ok(fromSource >= 25, 'widget messages are scanned too');
  // the plan to be corrected in the question, and options marked wrong, are the only places that may name the mistake
  const wrong = new Set([Q['s4dr-p5'].prompt.vi]);
  allQuestions(L).concat([Object.assign({}, L.steps.hook, { id: 'hook' })]).forEach((q) => (q.options || []).forEach((o, i) => { if (!(o.correct || q.answer === i)) wrong.add(o.text.vi); }));
  assert.ok(texts.length > 120);
  texts.filter((t) => !wrong.has(t.vi)).forEach((t) => ['vi', 'en'].forEach((lang) => assert.equal(goesIn(t[lang], lang).join(), '', t.at)));
  Q['s4dr-p5'].options.filter((o) => !o.correct).forEach((o) => { assert.match(o.feedback.vi, /không (được nhảy xuống|xuống nước)/); assert.match(o.feedback.en, /still wrong|never enters the water/); });
  // the rule itself is on screen in both languages: warning, p5 explanation, review card
  const warn = L.steps.why.blocks.find((x) => x.type === 'callout' && x.kind === 'warning').text;
  [warn, Q['s4dr-p5'].explain, L.steps.review.cards.find((c) => c.id === 's4dr-r5').back].forEach((t) => {
    assert.match(t.vi, /không xuống (cứu|nước)/); assert.match(t.en, /never (go in|enter the water|go into the water)/);
    assert.match(t.vi, /[Đđ]ứng xa mép nước, hô to gọi người lớn/); assert.match(t.en, /[Ss]tand back from the edge(,| and) shout for (an adult|adults)/);
  });
  assert.match(M.stepById('shout').text.vi, /Đứng xa mép nước.*người lớn/); assert.match(M.stepById('shout').text.en, /Stand back from the edge.*adult/);
  assert.match(M.stepById('throw').text.vi, /đậy kín/); assert.match(M.stepById('throw').text.en, /sealed/);
  // the detector itself
  ['Con nhảy xuống cứu bạn', 'Biết bơi thì con xuống nước kéo bạn lên', 'Con lội ra giúp bạn', 'Mặc áo phao rồi xuống cứu.'].forEach((t) => assert.equal(goesIn(t, 'vi').length, 1, t));
  ['Jump in and pull your friend out', 'Swim out to help your friend', 'Enter the water to rescue the child', 'Put on a vest, then go into the water to save them'].forEach((t) => assert.equal(goesIn(t, 'en').length, 1, t));
  ['Con không xuống nước cứu bạn', 'Trẻ em không nhảy xuống cứu người'].forEach((t) => assert.equal(goesIn(t, 'vi').length, 0, t));
  assert.equal(goesIn('Never jump in to rescue a friend', 'en').length, 0);
});

test('s4-drowning-safety: no unsourced drowning figures; emergency numbers are only 112, 114, 115', () => {
  const all = biTexts(L).concat(widgetTexts()).map((t) => t.vi + ' | ' + t.en).join('\n') + allSvgs91(L.steps).map((f) => f[1].replace(/<[^>]+>/g, ' ')).join('\n');
  assert.doesNotMatch(all, /WHO|Bộ Y tế|%|300[ ,]?000|4[ ,]?019|20–60|24\/7|liên thông|\b11[136-9]\b|tử vong|deaths?\b/);
  ['112', '114', '115'].forEach((n) => assert.ok(all.includes(n)));
});

test('s4-drowning-safety: vest sizes are recomputed from the tags; pictures show what the text says', () => {
  const kg = [...Q['s4dr-a1'].figure.alt.vi.matchAll(/cỡ ([SML]) từ (\d+) đến (\d+)/g)].map((m) => ({ size: m[1], lo: +m[2], hi: +m[3] }));
  assert.deepStrictEqual(kg, [{ size: 'S', lo: 15, hi: 20 }, { size: 'M', lo: 20, hi: 30 }, { size: 'L', lo: 30, hi: 40 }]);
  kg.forEach((t) => assert.ok(Q['s4dr-a1'].figure.svg.includes('>' + t.lo + '–' + t.hi + ' kg<')));
  const fit = (w) => kg.filter((t) => w >= t.lo && w <= t.hi).map((t) => t.size).join();
  const [me, sib] = [...Q['s4dr-a1'].prompt.vi.matchAll(/(\d+) kg/g)].map((m) => +m[1]);
  assert.equal(Q['s4dr-a1'].options.map((o) => o.text.vi === 'Con cỡ ' + fit(me) + ', em cỡ ' + fit(sib)).join(), 'false,false,true');
  assert.equal(Q['s4dr-a1'].options.map((o) => o.text.en === 'You ' + fit(me) + ', sibling ' + fit(sib)).join(), 'false,false,true');

  const hook = L.steps.hook.figure.svg;
  assert.equal(count(hook, 'obj-kid'), 2);
  assert.equal(count(hook, 'obj-sign'), 1);
  const rescue = L.steps.why.blocks[3].items[1].svg, call = Q['s4dr-a2'].figure.svg;
  // everybody on the shore pictures stands on the grass, well back from the water
  [[hook, 'obj-kid'], [rescue, 'obj-rescuer'], [call, 'obj-caller']].forEach(([svg, cls]) => {
    const bank = svg.match(/class="obj-bank" d="M14,(\d+) L(\d+),/).slice(1).map(Number);
    const feet = [...svg.matchAll(new RegExp('class="' + cls + '" transform="translate\\((\\d+) (\\d+)\\)', 'g'))].map((m) => [+m[1], +m[2]]);
    assert.ok(feet.length > 0);
    feet.forEach(([x, y]) => assert.ok(y > bank[0] && bank[1] - x >= 90, cls + ' at ' + x + ' is ' + (bank[1] - x) + ' from the edge'));
  });
  assert.equal(count(rescue, 'obj-buoy'), 1); assert.equal(count(rescue, 'obj-swimmer'), 1);
  assert.equal(count(call, 'obj-phone'), 1); assert.doesNotMatch(call.replace(/<[^>]+>/g, ' '), /112|115/);
  assert.equal(count(Q['s4dr-p1'].figure.svg, 'obj-loose'), 4); assert.equal(count(Q['s4dr-p1'].figure.svg, 'obj-buckle'), 0);
  assert.equal(count(L.steps.why.blocks[0].items[2].svg, 'obj-buckle'), 2);
  ['adult', 'flag-ry', 'buckle', 'rescuer'].forEach((c) => assert.ok(count(L.steps.summary.figure.svg, 'obj-' + c) > 0, c));
  // same frame colour for both sides of a comparison
  [L.steps.why.blocks[0].items[1], L.steps.why.blocks[0].items[2], Q['s4dr-a1'].figure].forEach((f) => {
    const frames = [...f.svg.matchAll(/<rect x="\d+" y="14" width="(?:180|118)"[^>]*fill="(#\w+)" stroke="(#\w+)"/g)].map((m) => m[1] + m[2]);
    assert.ok(frames.length >= 2 && new Set(frames).size === 1);
  });
  [['pond', 'spot-warn'], ['river', 'spot-sign'], ['pool', 'spot-buoy'], ['beach', 'spot-flag']].forEach(([id, cls]) => assert.equal(count(M.placeSvg(id), cls), 1));

  const linked = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(linked.includes('s3-fire-safety') && linked.includes('s3-school-safety'));
  assert.ok(!L.steps.summary.keyPoints.some((k) => /nhảy xuống|112/.test(k.text.vi)));
  const a3 = Q['s4dr-a3'];
  assert.ok(a3.prompt.vi.includes('điện thoại') && a3.points.length === 3 && /nhìn trẻ liên tục/.test(a3.points[1].vi) && /keep watching/.test(a3.points[1].en));
});

test('s4-drowning-safety: short texts, right options in place, no answer printed beforehand', () => {
  assertShort(L);
  assertNoLeaks(L, widgetTexts(), ['s4dr-c2']);   // c2 asks for one of three names given in its own prompt
  const places = { 's4dr-c1': 0, 's4dr-c2': 1, 's4dr-p1': 0, 's4dr-p2': 1, 's4dr-p4': 2, 's4dr-p5': 0, 's4dr-a1': 2, 's4dr-a2': 0 };
  Object.entries(places).forEach(([id, at]) => assert.equal(Q[id].options.map((o) => (o.correct ? 1 : 0)).join(''), ['100', '010', '001'][at], id));
  assert.match(Q['s4dr-c2'].options[1].text.vi, /Bình/); assert.match(Q['s4dr-c2'].prompt.vi, /Bình im lặng, miệng lúc chìm lúc nổi/);
  assert.match(Q['s4dr-p2'].options[1].text.vi, /giữa hai lá cờ/); assert.match(Q['s4dr-a2'].options[0].text.vi, /Nơi xảy ra/);
});

test('s4-drowning-safety: Rule 91 on every lesson figure and every widget state', () => {
  const figs = allSvgs91(L.steps);
  assert.ok(figs.length >= 13);
  figs.forEach(([at, svg]) => checkRule91Svg(svg, at));
  const w = mount(), seen = new Set();
  const look = (at) => { const s = domSvgs(w.host); s.forEach((x) => { checkRule91Svg(x, at); seen.add(x); }); return s.length; };
  assert.equal(look('start'), 1);
  PLAN.forEach(([p]) => { w.press('data-place', p); assert.equal(look(p), 1); ['ok', 'no', 'need'].forEach((x) => { w.press('data-choice', x); look(p + ' ' + x); }); });
  assert.equal(seen.size, 4, 'four different places drawn');
  w.press('data-tab', 'rescue'); assert.equal(look('screen 2'), 0, 'screen 2 has buttons only');
});

test('s4-drowning-safety: Rule 91 validator negative self-tests', rule91Negatives);

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm6-shapes';

const H = (function () {
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters (0.62 for what stands side by side); VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise).
 * Lines with class "strike" cross a number out on purpose: they may run over a bare number, never over words. ===== */
var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function attr(tag, k) { var x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; }
function num(tag, k, d) { var v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; }
function segment(a, b) {
  var n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, function (_, i) { return [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; });
}
function pts(tag) { return attr(tag, 'points').trim().split(/\s+/).map(function (s) { return s.split(',').map(Number); }); }
/** Points along a path (M L H V Q C A Z, capital or small letters): one list for each stroke piece. Arcs are measured as circles. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQCAZmlhvqcaz]|-?[\d.]+|[\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], SIZE = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7 };
  Array.from(d.matchAll(/([MLHVQCAZ])([^MLHVQCAZ]*)/gi)).forEach(function (c) {
    var up = c[1].toUpperCase(), rel = c[1] !== up, all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (up === 'Z') { out.push(segment(at, start)); at = start; return; }
    assert.ok(all.length && all.length % SIZE[up] === 0, 'path numbers: ' + c[0]);
    for (var n = 0; n < all.length; n += SIZE[up]) {
      var v = all.slice(n, n + SIZE[up]), a = at, q = [], k = up === 'M' && n ? 'L' : up;
      if (k === 'H') v = [v[0] + (rel ? a[0] : 0), a[1]];
      else if (k === 'V') v = [a[0], v[0] + (rel ? a[1] : 0)];
      else if (k === 'A') { if (rel) { v[5] += a[0]; v[6] += a[1]; } }
      else if (rel) v = v.map(function (z, i) { return z + a[i % 2]; });
      if (k === 'M') { at = start = v; continue; }
      if (k === 'L' || k === 'H' || k === 'V') { out.push(segment(a, v)); at = v; continue; }
      if (k === 'A') { out.push(arcPoints(a, v)); at = [v[5], v[6]]; continue; }
      for (var i = 0; i <= 100; i++) {
        var u = i / 100, w = 1 - u;
        q.push([0, 1].map(function (z) { return k === 'Q' ? w * w * a[z] + 2 * u * w * v[z] + u * u * v[2 + z] : w * w * w * a[z] + 3 * u * w * w * v[z] + 3 * u * u * w * v[2 + z] + u * u * u * v[4 + z]; }));
      }
      out.push(q); at = v.slice(-2);
    }
  });
  return out;
}
function arcPoints(a, v) {
  var r = v[0], b = [v[5], v[6]], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
  assert.equal(v[0], v[1], 'only round arcs are measured');
  r = Math.max(r, d / 2);
  var h = Math.sqrt(r * r - d * d / 4) * (v[3] === v[4] ? -1 : 1), c = [(a[0] + b[0]) / 2 - h * dy / d, (a[1] + b[1]) / 2 + h * dx / d];
  var s = Math.atan2(a[1] - c[1], a[0] - c[0]), e = Math.atan2(b[1] - c[1], b[0] - c[0]);
  if (v[4] && e < s) e += 2 * Math.PI; if (!v[4] && e > s) e -= 2 * Math.PI;
  return Array.from({ length: 101 }, function (_, i) { var t = s + (e - s) * i / 100; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; });
}
function outline(kind, tag) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    var x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    var c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap(function (a, i) { return segment(a, c[(i + 1) % 4]); });
  }
  if (kind === 'path') return pathPoints(attr(tag, 'd')).flat();
  if (kind === 'circle' || kind === 'ellipse') {
    var rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, function (_, i) { return [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]; });
  }
  var p = pts(tag);
  return p.flatMap(function (a, i) { return i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]; });
}
function checkRule91Svg(svg, where) {
  var vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  var W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  /** m = [a, b, c, d, e, f] as in SVG matrix(); k = size factor */
  function shift(top, tag) {
    var m = top.m;
    function mul(p, q) { return [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], p[0] * q[4] + p[2] * q[5] + p[4], p[1] * q[4] + p[3] * q[5] + p[5]]; }
    Array.from((attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)).forEach(function (t) {
      var v = t[2].trim().split(/[\s,]+/).map(Number);
      assert.ok(v.every(Number.isFinite), where + ': ' + t[0]);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') { var g = v[0] * Math.PI / 180, x = v[1] || 0, y = v[2] || 0; m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [Math.cos(g), Math.sin(g), -Math.sin(g), Math.cos(g), 0, 0]), [1, 0, 0, 1, -x, -y]); }
      else assert.fail(where + ': ' + t[0] + ' is not measured');
    });
    return { m: m, k: Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) };
  }
  function place(t, q) { return [t.m[0] * q[0] + t.m[2] * q[1] + t.m[4], t.m[1] * q[0] + t.m[3] * q[1] + t.m[5]]; }
  var shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], k: 1, bi: 0 }], biId = 0, order = 0;
  Array.from(svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)).forEach(function (tok) {
    var top = stack[stack.length - 1], t;
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); return; }
    if (tok[1] !== undefined) {
      t = shift(top, tok[1]);
      t.bi = (attr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi;
      stack.push(t); return;
    }
    if (tok[2]) {
      t = shift(top, tok[3]);
      var p = outline(tok[2], tok[3]).map(function (q) { return place(t, q); });
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; }), fill = attr(tok[3], 'fill');
      shapes.push({ order: order, strike: attr(tok[3], 'class') === 'strike', kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.k * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    assert.ok(Math.abs(t.m[1]) < 1e-9 && t.m[0] > 0 && Math.abs(t.m[0] - t.m[3]) < 1e-9, where + ': turned or mirrored label');
    var xy = place(t, [num(tok[4], 'x', 0), num(tok[4], 'y', 0)]), x = xy[0], y = xy[1], anchor = attr(tok[4], 'text-anchor') || 'start';
    var l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    var w2 = txt.length * 0.62 * size, l2 = anchor === 'middle' ? x - w2 / 2 : anchor === 'end' ? x - w2 : x;   // the app's bold letters
    texts.push({ wl: l2, wr: l2 + w2, txt: txt, y: y, fs: size, l: l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  });
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (var id = 1; id <= biId; id++) {
    var mine = texts.filter(function (t) { return t.bi === id; }), v = mine.find(function (t) { return t.vi; }), e = mine.find(function (t) { return t.en; });
    if (mine.length === 1 && !v && !e) continue;   // the same text in both languages: one line without a class, always visible
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 0.98 * v.fs, where + ': VI-EN gap "' + e.txt + '"');
  }
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])[ck]?m(?![a-zà-ỹ])/g, '');   // cm, m, km are the same in both languages
      assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { return s.order > back && !(s.strike && /^\d+$/.test(t.txt)) && s.p.some(function (q) { return q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
  });
  var modes = { vi: function (t) { return !t.en; }, en: function (t) { return !t.vi; }, both: function () { return true; } };
  Object.keys(modes).forEach(function (m) {
    var on = texts.filter(modes[m]);
    on.forEach(function (a, i) {
      on.slice(i + 1).forEach(function (b) {
        assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
      });
    });
  });
  /* The app's bold letters are wider than 0.55: with 0.62 a character, 7 px stay free beside every label (next label, frame, stroke, canvas). */
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.wl >= 7 && t.wr <= W - 7, name + ': too close to the canvas edge [' + t.wl.toFixed(1) + ', ' + t.wr.toFixed(1) + ']');
    var hold = shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }), last = hold[hold.length - 1];
    if (last) assert.ok(t.wl - last.l >= 7 && last.r - t.wr >= 7, name + ': too close to its frame [' + (t.wl - last.l).toFixed(1) + ', ' + (last.r - t.wr).toFixed(1) + ']');
    if (last) assert.ok(t.t - last.t >= 3 && last.b - t.b >= 3, name + ': touches the top or bottom of its frame');
    var near = shapes.find(function (s) { return s.order > (last ? last.order : 0) && !s.strike && s.p.some(function (q) { return q[0] > t.wl - 7 && q[0] < t.wr + 7 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
    assert.ok(!near, name + ': too close to a drawn ' + (near && near.kind));
  });
  Object.keys(modes).forEach(function (m) {
    var on = texts.filter(modes[m]);
    on.forEach(function (a, i) {
      on.slice(i + 1).forEach(function (b) {
        if (a.b <= b.t + 1 || b.b <= a.t + 1) return;
        var gap = Math.max(b.wl - a.wr, a.wl - b.wr);
        assert.ok(gap >= 7, where + ' (' + m + '): labels run together "' + a.txt + '" "' + b.txt + '" ' + gap.toFixed(1));
      });
    });
  });
  return texts;
}
function rule91Negatives() {
  function svg(inner, w) { return '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>'; }
  function text(x, y, s, extra, size) { return '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 23) + '">' + s + '</text>'; }
  function pair(enSize, enY, viSize, vi, en) {
    return '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 23) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base side') + '</text></g>';
  }
  function bad(s, re) { assert.throws(function () { checkRule91Svg(s, 'neg'); }, re); }
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(385, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(15, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(200, 15, 'ABCD')), /vertical overflow/);
  bad(svg(text(200, 117, 'ABCD')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, 'ABCD', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'AB') + '</g>'), /font-size/);
  bad(svg(text(200, 56, 'AB', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  checkRule91Svg(svg(text(200, 56, '42') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), 'strike');
  bad(svg(text(200, 56, 'AB') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), /over a drawn line/);
  bad(svg(text(200, 56, 'AB') + text(210, 62, 'CD')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, 'AB')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="23">Đường cao</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Height</text></g>'), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'AB') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<polyline points="180,20 200,50 180,90"/>' + text(200, 56, 'AB')), /over a drawn polyline/);
  bad(svg('<path d="M180,50 H230 V90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg('<path d="m180 50 h50 v40"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M180,50 a20,20 0 0 1 40,0" fill="none"/>' + text(200, 46, 'AB')), /over a drawn path/);
  bad(svg('<g transform="translate(220 50) scale(-1 1) rotate(90)"><line x1="0" y1="-20" x2="0" y2="60"/></g>' + text(200, 56, 'AB')), /over a drawn line/);
  bad(svg('<g transform="translate(200 50) scale(-1 1)">' + text(0, 0, 'AB') + '</g>'), /mirrored/);
  bad(svg(text(200, 56, '1,2 N')), /no vi\/en class/);
  bad(svg(pair(18, 65, 23, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 23, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 23, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="23">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="23">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
  bad(svg(text(200, 56, '−2') + text(226, 56, '0')), /run together/);   // reads "−20" in the app
  bad(svg(text(20, 56, 'AB')), /canvas edge/);
  bad(svg('<rect x="153" y="20" width="94" height="60" fill="#fff"/>' + text(200, 56, 'ABCDEF')), /close to its frame/);
  bad(svg('<rect x="100" y="20" width="200" height="42" fill="#fff"/>' + text(200, 56, 'AB')), /top or bottom of its frame/);
  bad(svg(text(200, 56, 'ABCD') + '<line x1="232" y1="20" x2="232" y2="90"/>'), /close to a drawn line/);
}
function allSvgs(root) {
  var figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach(function (k) {
      if (typeof v[k] === 'string' && v[k].indexOf('<svg') === 0) figs.push([trail + '.' + k, v[k]]);
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root, 'steps');
  return figs;
}

/* ================= The widget with the app's own KL.ui (js/components.js listens to addEventListener(k.slice(2))) on a small DOM ===== */
function makeDoc() {
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; this.hidden = false; this.disabled = false; this.style = {}; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; },
    get textContent() { return this.own + this.children.map(function (c) { return c.textContent; }).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get innerHTML() { return this.html; },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); if (k === 'disabled') this.disabled = true; },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener: function (k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild: function (c) {
      if (c.parentNode) c.parentNode.removeChild(c);
      if (c.tag === '#frag') { c.children.slice().forEach(this.appendChild, this); return c; }
      this.children.push(c); c.parentNode = this; return c;
    },
    removeChild: function (c) { this.children = this.children.filter(function (x) { return x !== c; }); c.parentNode = null; return c; },
    focus: function () { El.focused = this; },
    dispatch: function (type) { var me = this; if (me.disabled) return; (this.ls[type] || []).forEach(function (f) { f({ type: type, target: me, currentTarget: me }); }); },
    all: function (pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach(function (c) { c.all(pred, out); }); return out; },
    text: function (lang) { return this.hidden || this.className === (lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map(function (c) { return c.text(lang); }).join(''); }
  };
  return {
    createElement: function (t) { return new El(t); },
    createElementNS: function (_, t) { return new El(t); },
    createTextNode: function (s) { var n = new El('#text'); n.own = String(s); return n; },
    createDocumentFragment: function () { return new El('#frag'); },
    getElementById: function () { return null; }, head: new El('head'), body: new El('body'), documentElement: new El('html')
  };
}
/** Any node built with KL.svg.el, as markup (for the rule-91 measure of widget states). */
function markup(n) {
  if (n.tag === '#text') return esc(n.own);
  var a = Object.keys(n.attrs).map(function (k) { return ' ' + k + '="' + esc(n.attrs[k]) + '"'; }).join(''), inner = esc(n.own) + n.children.map(markup).join('');
  return '<' + n.tag + a + (inner || n.tag === 'g' || n.tag === 'text' ? '>' + inner + '</' + n.tag + '>' : '/>');
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
/** The lesson as plain data of this realm. */
function readLesson() { return JSON.parse(JSON.stringify(load({ lessons: [ID] }).KL.lessons[ID])); }
/** Mounts the lesson's widget; edit(source) lets a negative case break the file first. */
function mount(edit) {
  var env = load({ lessons: [ID] }), KL = env.KL, calls = [];
  env.ctx.document = makeDoc();
  env.run('js/i18n.js');
  env.run('js/svg.js');   // keeps its document from loading time
  env.run('js/components.js');
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { var changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete KL.widgets[KL.lessons[ID].steps.explore.widget];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  var root = env.ctx.document.createElement('div');
  KL.widgets[KL.lessons[ID].steps.explore.widget](root, { done: function (t) { calls.push(t); } });
  function byTag(t) { return root.all(function (e) { return e.tag === t; }); }
  return {
    root: root, calls: calls, model: KL.widgets[KL.lessons[ID].steps.explore.widget].model, KL: KL,
    buttons: function () { return byTag('button'); },
    slider: function () { return byTag('input')[0]; },
    /** a button found by its data-* values, clicked like a mouse or the space key does */
    press: function (data) {
      var b = byTag('button').filter(function (x) { return Object.keys(data).every(function (k) { return x.getAttribute('data-' + k) === data[k]; }); });
      assert.equal(b.length, 1, 'one button ' + JSON.stringify(data)); b[0].dispatch('click'); return b[0];
    },
    role: function (r) { return root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === r; })[0]; },
    shown: function (e) { for (; e; e = e.parentNode) if (e.hidden) return false; return true; },
    /** the picture on screen, as an svg string */
    svg: function () { var me = this, p = root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === 'picture' && me.shown(e); })[0]; return '<svg viewBox="' + p.getAttribute('viewBox') + '">' + (p.innerHTML || p.children.map(markup).join('')) + '</svg>'; },
    says: function (lang) { return root.children.map(function (e) { return e.text(lang); }).filter(Boolean).join(' | '); }
  };
}
/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'vi' ? 'en' : 'vi'); }).map(function (m) { return m[2]; }).join(' · ');
}
function wordsIn(v, lang) {
  var out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.indexOf('<svg') === 0) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach(function (k) { walk(o[k]); });
  })(v);
  return out.join(' · ');
}
/** Scenes in the order of the app: hook, explore + widget states, chain links, callout, check, summary, practice, apply. */
function scenes(lesson, states, lang) {
  var S = lesson.steps, out = [];
  function add(name, v, q) { out.push({ name: name, text: typeof v === 'string' ? v : wordsIn(v, lang), q: q || null }); }
  add('hook', S.hook);
  add('explore', [S.explore.intro, S.explore.tasks]);
  states.forEach(function (s, i) { add('widget state ' + i, s[lang]); });
  S.why.blocks.forEach(function (b, i) {
    if (b.type === 'chain') b.items.forEach(function (it, j) { add('chain ' + (j + 1), it); });
    else add(b.question ? b.question.id : 'why ' + i, b.question || b, b.question);
  });
  S.summary.keyPoints.forEach(function (k, i) { add('key point ' + (i + 1), k); });
  add('summary', [S.summary.figure, S.summary.links]);
  S.practice.questions.concat(S.apply.questions).forEach(function (q) { add(q.id, q, q); });
  return out;
}
function plain(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
function numbersIn(s) {   // "1 000" is a thousand in VI, "1,000" in EN; any other comma is the Vietnamese decimal comma
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function grams(s) { var w = plain(s).replace(/[.,:;?!“”"()]/g, ' ').split(/\s+/).filter(Boolean); return w.slice(2).map(function (_, i) { return w.slice(i, i + 3).join(' '); }); }
var UNIT = { vi: '%', en: '%' };
/** Lists every question whose result, or whose whole set of given numbers, was already seen earlier (a figure, a widget state, a chain
 *  line, a callout, another question with its feedback and explanation), or whose right option copies a sentence already read. */
function seenBefore(lesson, states, skipData) {   // skipData(scene, question): pairs whose shared numbers mean nothing
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      var q = sc.q; if (!q || !(q.type === 'mcq' || q.type === 'numeric')) return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + (q.unit || UNIT)[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
      function has(t) { return re ? re.test(t) : t.includes(ans); }
      if (has(own)) bad.push(lang + ' ' + q.id + ' prints its own answer');
      list.slice(0, i).forEach(function (old) {
        var t = plain(old.text), nums = numbersIn(old.text), og = grams(old.text);
        if (has(t)) bad.push(lang + ' ' + q.id + ': "' + ans + '" already in ' + old.name);
        else if (g.length >= 3 && g.filter(function (x) { return og.includes(x); }).length / g.length >= 0.6) bad.push(lang + ' ' + q.id + ': option copied from ' + old.name);
        if (!(skipData && skipData(old.name, q.id)) && given.length >= 2 && given.every(function (n) { return nums.includes(n); })) bad.push(lang + ' ' + q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
function checkSeenBefore(lesson, states, id, skipData, allowed) {
  assert.deepEqual(seenBefore(lesson, states, skipData).filter(function (m) { return !(allowed && allowed.test(m)); }), []);   // allowed: a named coincidence of numbers
  /* negative cases: a result in a widget line, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks.find(function (b) { return b.items; }).items[0].text = ans;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /already in chain 1/.test(m); }), 'negative: right option printed in the chain');
}

function questions(lesson) {
  var all = lesson.steps.why.blocks.filter(function (b) { return b.question; }).map(function (b) { return b.question; }).concat(lesson.steps.practice.questions, lesson.steps.apply.questions), by = {};
  all.forEach(function (q) { by[q.id] = q; });
  return by;
}
/** Sorted numbers of a text; "9 giờ" and "9:00", "10 giờ 17 phút" and "10:17" are the same time. */
function clocks(s) { return numbersIn(s.replace(/(\d+):00/g, '$1').replace(/(\d+):(\d\d)/g, '$1 h $2')).sort(function (a, b) { return a - b; }); }
function wordCount(s) { return s.split(/\s+/).filter(Boolean).length; }
/** One correct option at its fixed place, options all different, numbers equal in VI and EN, prompts and lines short. */
function checkQuestions(lesson, places) {
  var Q = questions(lesson);
  Object.keys(places).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(q.options.map(function (o) { return !!o.correct; }), q.options.map(function (_, i) { return i === places[id]; }), id + ' correct place');
    ['vi', 'en'].forEach(function (l) { assert.equal(new Set(q.options.map(function (o) { return o.text[l]; })).size, q.options.length, id + ' options differ'); });
  });
  Object.keys(Q).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(clocks(q.prompt.vi), clocks(q.prompt.en), id + ' same numbers in VI and EN');
    (q.options || []).forEach(function (o, i) { assert.deepEqual([...new Set(clocks(o.text.vi))], [...new Set(clocks(o.text.en))], id + ' option ' + i); });
    assert.ok(wordCount(q.prompt.vi) <= 45 && wordCount(q.prompt.en) <= 45, id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
  });
  lesson.steps.why.blocks.forEach(function (b) { (b.items || []).forEach(function (it) { assert.ok(wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 26, 'chain line: ' + it.text.vi); }); });
  return Q;
}
/** Correct option the only longest in at most half of the questions, the only shortest in at most a third, in each language. */
function checkBalance(lesson) {
  var Q = questions(lesson), qs = Object.keys(Q).map(function (k) { return Q[k]; }).filter(function (q) { return q.type === 'mcq'; });
  ['vi', 'en'].forEach(function (l) {
    var long = 0, short = 0;
    qs.forEach(function (q) {
      var len = right(q, l).length, rest = q.options.filter(function (o) { return !o.correct; }).map(function (o) { return o.text[l].length; });
      if (rest.every(function (r) { return r < len; })) long++;
      if (rest.every(function (r) { return r > len; })) short++;
    });
    assert.ok(long <= qs.length / 2 && short <= qs.length / 3, l + ' option lengths: longest ' + long + ', shortest ' + short + ' of ' + qs.length);
  });
}


  return { attr, num, checkRule91Svg, rule91Negatives, allSvgs, markup, readLesson, mount, seenBefore, checkSeenBefore, checkQuestions, checkBalance, questions, wordCount, numbersIn, plain, svgWords, right };
}());
/* ===== Checks kept from the first version (area, perimeter, tasksDone, answers, figures) ===== */
function eqJson(a, b) { assert.equal(JSON.stringify(a), JSON.stringify(b)); }
var lesson = H.readLesson(), Q = H.questions(lesson);
function model() { return load({ lessons: [ID] }).KL.widgets['m6-shapes/tiling-lab'].model; }
function points(svg, cls) { return Array.from(svg.matchAll(new RegExp('<polygon class="' + cls + '" points="([^"]+)"', 'g')), function (m) { return m[1].split(' ').map(function (s) { return s.split(',').map(Number); }); }); }
function shoelace(p) { return Math.abs(p.reduce(function (s, q, i) { var z = p[(i + 1) % p.length]; return s + q[0] * z[1] - z[0] * q[1]; }, 0)) / 2; }
function sides(p) { return p.map(function (q, i) { var z = p[(i + 1) % p.length]; return Math.hypot(z[0] - q[0], z[1] - q[1]); }); }
function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }

test('area and perimeter models compute all plane shapes accurately', function () {
  var m = model();
  assert.equal(m.area('rectangle', { a: 6, b: 4 }), 24);
  assert.equal(m.perimeter('rectangle', { a: 6, b: 4 }), 20);
  assert.equal(m.area('square', { a: 5 }), 25);
  assert.equal(m.perimeter('square', { a: 5 }), 20);
  assert.equal(m.area('parallelogram', { a: 6, h: 3 }), 18);
  assert.equal(m.perimeter('parallelogram', { a: 6, b: 4 }), 20);
  assert.equal(m.area('rhombus', { d1: 8, d2: 6 }), 24);
  assert.equal(m.perimeter('rhombus', { a: 5 }), 20);
  assert.equal(m.area('trapezoid', { a: 8, b: 12, h: 4 }), 40);
  assert.equal(m.perimeter('trapezoid', { a: 8, b: 12, c: 5 }), 30);
  assert.equal(m.area('rectangle', null), 0);
});

test('tasksDone tracks all three explore tasks', function () {
  var m = model();
  eqJson(m.tasksDone({}), []);
  eqJson(m.tasksDone({ sawPara: true }), ['switch-para']);
  eqJson(m.tasksDone({ resizedRect: true, sawPara: true, didCutMove: true }), ['resize-rect', 'switch-para', 'cut-move']);
});

test('answers: each right option is worked out again from the numbers of its prompt', function () {
  var m = model();
  /* kept from the first version */
  assert.equal(m.area('parallelogram', { a: 6, h: 3 }), 18);
  assert.equal(H.right(Q['m6sh-p1'], 'vi'), '24 cm²');
  assert.equal((m.area('rectangle', { a: 6, b: 4 }) * 10000) / m.area('square', { a: 50 }), 96);
  assert.equal(H.right(Q['m6sh-p6'], 'vi'), '96 viên');
  assert.equal(m.perimeter('rectangle', { a: 15, b: 10 }) - 2, 48);
  assert.equal((m.area('parallelogram', { a: 8, h: 5 }) * 10000) / m.area('square', { a: 40 }), 250);
  var S = lesson.steps;
  ['vi', 'en'].forEach(function (l) {
    function n(id) { return H.numbersIn(Q[id].prompt[l].replace(/m²|cm²/g, '')); }
    function r(id) { return H.numbersIn(H.right(Q[id], l).replace(/m²/g, 'm')); }
    var g;
    assert.deepEqual(H.numbersIn(S.hook.options[S.hook.answer].text[l].replace('m²', 'm')), [m.perimeter('parallelogram', { a: 6, b: 4 }), m.area('parallelogram', { a: 6, h: 3 })]);
    g = n('m6sh-c1'); assert.deepEqual(g, [10, 6, 5]); assert.deepEqual(r('m6sh-c1'), [g[0] * g[2]]);
    g = n('m6sh-p1'); assert.deepEqual(g, [12, 4]); assert.deepEqual(r('m6sh-p1'), [m.area('rhombus', { d1: g[0], d2: g[1] })]);
    g = n('m6sh-p2'); assert.deepEqual(g, [6, 10, 4, 6, 10, 4, 64]); assert.equal(m.area('trapezoid', { a: 6, b: 10, h: 4 }) * 2, 64);
    g = n('m6sh-p5'); assert.deepEqual(g, [7, 13, 5, 4]); assert.deepEqual(r('m6sh-p5'), [m.perimeter('trapezoid', { a: 7, b: 13, c: 5 }), m.area('trapezoid', { a: 7, b: 13, h: 4 })]);
    g = n('m6sh-p6'); assert.deepEqual(g, [8, 3, 50]); assert.deepEqual(r('m6sh-p6'), [8 * 3 * 10000 / (50 * 50)]);
    g = n('m6sh-a1'); assert.deepEqual(g, [15, 10, 2]); assert.deepEqual(r('m6sh-a1'), [2 * (g[0] + g[1]) - g[2]]);
    g = n('m6sh-a2'); assert.ok(g.includes(4)); assert.deepEqual(r('m6sh-a2'), [6 * 4]);
    g = n('m6sh-a3'); assert.deepEqual(g, [5, 2.5, 2, 20]); assert.equal(5 * 2 * 10000 / (20 * 20), 250); assert.match(Q['m6sh-a3'].model[l], /250/);
  });
  assert.equal(Q['m6sh-p4'].options[1].correct, true);
  [[3, 2], [7, 5], [10, 1]].forEach(function (d) {
    assert.equal(m.perimeter('rectangle', { a: 2 * d[0], b: 2 * d[1] }), 2 * m.perimeter('rectangle', { a: d[0], b: d[1] }));
    assert.equal(m.area('rectangle', { a: 2 * d[0], b: 2 * d[1] }), 4 * m.area('rectangle', { a: d[0], b: d[1] }));
  });
});

test('shapes that are described can exist', function () {
  /* garden of p5: half the difference of the bases, the height and the leg make a right triangle */
  assert.equal(Math.pow((13 - 7) / 2, 2) + 4 * 4, 5 * 5);
  /* a parallelogram is never higher than its slanted side */
  [[6, 5], [4, 3], [2.5, 2]].forEach(function (p) { assert.ok(p[1] < p[0]); });
  model().TILT.forEach(function (t) { assert.equal(t.shift * t.shift + t.h * t.h, 25); });
  var C = model().CUT; assert.equal(C.shift * C.shift + C.h * C.h, C.side * C.side);
});

test('hook figure differs from all why-chain figures and connect has a figure', function () {
  lesson.steps.why.blocks[0].items.forEach(function (it) { assert.notEqual(lesson.steps.hook.figure.svg, it.svg); });
  assert.ok(lesson.steps.practice.questions.find(function (q) { return q.kind === 'connect'; }).figure.svg);
});

/* ===== Pictures, measured from their points ===== */
test('hook picture: both frames have the same bars, 26 units for 1 m, and heights 4 m and 3 m', function () {
  var f = points(lesson.steps.hook.figure.svg, 'frame'); assert.equal(f.length, 2);
  f.forEach(function (p) { sides(p).forEach(function (s, i) { near(s / 26, i % 2 ? 4 : 6, 0.01); }); });
  near(shoelace(f[0]) / 676, 24, 0.05); near(shoelace(f[1]) / 676, 18, 0.05);
});

test('chain pictures: regular shapes, 8 by 4 grid, equal pieces, half of the rectangle, unrolled sides', function () {
  var c = lesson.steps.why.blocks[0].items, reg = points(c[0].svg, 'regular');
  assert.deepEqual(reg.map(function (p) { return p.length; }), [3, 4, 6]);
  reg.forEach(function (p) {
    var s = sides(p); s.forEach(function (x) { near(x, s[0], 0.2); });
    p.forEach(function (q, i) {
      var a = p[(i + 1) % p.length], b = p[(i + p.length - 1) % p.length], t = Math.abs(Math.atan2(a[1] - q[1], a[0] - q[0]) - Math.atan2(b[1] - q[1], b[0] - q[0])) * 180 / Math.PI;
      near(Math.min(t, 360 - t), 180 - 360 / p.length, 0.5);
    });
  });
  assert.equal((c[1].svg.match(/class="unit"/g) || []).length, 32);
  var para = points(c[2].svg, 'para')[0], cut = points(c[2].svg, 'cut')[0], moved = points(c[2].svg, 'moved')[0];
  assert.deepEqual(sides(cut).map(Math.round), sides(moved).map(Math.round)); assert.equal(shoelace(para), 150 * 72); assert.equal(para[2][0] - para[3][0], 150);
  var box = c[3].svg.match(/class="box" x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"/);
  assert.equal(shoelace(points(c[3].svg, 'rhombus')[0]) * 2, box[1] * box[2]);
  var t = points(c[4].svg, 'trap'); assert.equal(shoelace(t[0]), shoelace(t[1])); near(sides(t[0])[1], sides(t[0])[3], 0.01, 'isosceles');
  assert.deepEqual(sides(t[0]).map(Math.round).sort(), sides(t[1]).map(Math.round).sort());
  var run = Array.from(c[5].svg.matchAll(/class="side" d="M(\d+),160 H(\d+)"/g), function (m) { return m[2] - m[1]; }); assert.deepEqual(run, [100, 70, 100, 70]); near(Math.hypot(42, 56), 70, 0.01);
});

test('question pictures: true proportions, no answer drawn', function () {
  var tile = points(Q['m6sh-p1'].figure.svg, 'tile')[0]; assert.equal((tile[2][0] - tile[0][0]) / (tile[3][1] - tile[1][1]), 12 / 4); near(sides(tile)[0], sides(tile)[1], 0.01);
  var st = Array.from(Q['m6sh-p3'].figure.svg.matchAll(/class="stick" d="M(\d+),(\d+) ([HV])(\d+)"/g), function (m) { return m[3] === 'H' ? m[4] - m[1] : m[4] - m[2]; });
  assert.equal(st.length, 4); assert.notEqual(st[0], st[1]); assert.equal(st[2], st[3]); assert.doesNotMatch(Q['m6sh-p3'].figure.svg, /<polygon|<text/);
  var f = Q['m6sh-p6'].figure.svg.match(/class="floor"[^>]*width="(\d+)" height="(\d+)"/), t = Q['m6sh-p6'].figure.svg.match(/class="tile"[^>]*width="(\d+)" height="(\d+)"/);
  assert.equal(f[1] / f[2], 8 / 3); assert.equal(f[1] / t[1], 16); assert.equal(f[2] / t[2], 6);
});

/* ===== Widget ===== */
function find(w, role, v) { var e = w.role(role); return v === undefined ? e : e.all(function (x) { return x.tag === 'button' && x.getAttribute('data-value') === String(v); })[0]; }
function press(w, role, v) { var b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function drag(w, role, i) { var s = find(w, role); assert.ok(w.shown(s)); s.value = String(i); s.dispatch('input'); }
function type(w, kind, v) { find(w, kind + '-input').value = String(v); press(w, kind + '-check'); }
function rect(w, i, j, v) { drag(w, 'rect-a', i); drag(w, 'rect-b', j); type(w, 'rect', v === undefined ? [5, 7, 9, 11][i] * [2, 3, 4, 5][j] : v); }
function para(w, i, t, v) { drag(w, 'para-a', i); drag(w, 'para-tilt', t); type(w, 'para', v === undefined ? [5, 7, 9][i] * [5, 4, 3][t] : v); }
function cutq(w, i, pick) { press(w, 'cut-case', i); if (find(w, 'cut-case', i).getAttribute('data-mark') === 'lock') return; press(w, 'cut-pick', pick); press(w, 'cut-go'); }
var CUT_OK = [1, 0, 2];

test('widget: opens with nothing done; no squares, no area before the check', function () {
  var w = H.mount(); assert.deepEqual(w.calls, []);
  assert.doesNotMatch(w.svg(), /class="cell"/); assert.doesNotMatch(w.says('vi') + H.svgWords(w.svg(), 'vi'), /\b21\b/);
  press(w, 'rect-check'); assert.match(w.says('vi'), /gõ diện tích vào ô trước/);
  drag(w, 'rect-a', 3); assert.deepEqual(w.calls, [], 'dragging alone does nothing');
  press(w, 'mode', 'para'); assert.deepEqual(w.calls, []);
  type(w, 'para', 35); assert.match(w.says('vi'), /đứng thẳng/); assert.deepEqual(w.calls, []);
  drag(w, 'para-tilt', 1); assert.doesNotMatch(w.svg(), /class="cell"/); assert.doesNotMatch(w.says('vi'), /\b28\b/);
  press(w, 'mode', 'cut'); assert.doesNotMatch(w.svg(), /class="moved"/); press(w, 'cut-go'); assert.match(w.says('vi'), /đoán trước/i); assert.deepEqual(w.calls, []);
});

test('widget: the tasks can be done exactly as their texts say', function () {
  var w = H.mount(), t = lesson.steps.explore.tasks;
  [0, 1].forEach(function (i) { assert.match(t[i].text.vi, /ngay lần đầu.* 2 /); assert.match(t[i].text.en, /first time.* 2 /); }); assert.match(t[2].text.vi, /cả 3 câu/); assert.match(t[2].text.en, /all 3/);
  rect(w, 1, 1); assert.deepEqual(w.calls, []); type(w, 'rect', 21); assert.deepEqual(w.calls, [], 'the same shape does not count twice');
  rect(w, 0, 2); assert.deepEqual(w.calls, ['resize-rect']);
  press(w, 'mode', 'para'); para(w, 1, 1); assert.equal(w.calls.length, 1); para(w, 0, 2); assert.ok(w.calls.includes('switch-para'));
  press(w, 'mode', 'cut'); cutq(w, 0, 1); cutq(w, 1, 0); assert.equal(w.calls.includes('cut-move'), false); cutq(w, 2, 2);
  assert.deepEqual(Array.from(new Set(w.calls)).sort(), t.map(function (x) { return x.id; }).sort());
});

test('widget: a wrong shape shows the squares, then waits for a NEW right shape', function () {
  var w = H.mount(); press(w, 'mode', 'para');
  para(w, 1, 1, 35); assert.match(w.says('vi'), /cạnh nghiêng 5 cm.*4 hàng, mỗi hàng 7 ô: 28 cm²/); assert.match(w.says('en'), /slanted side, 5 cm.*4 rows of 7 squares: 28 cm²/);
  assert.equal((w.svg().match(/class="cell"/g) || []).length, 28);
  type(w, 'para', 28); assert.match(w.says('vi'), /để sau/);
  drag(w, 'para-tilt', 2); drag(w, 'para-tilt', 1); type(w, 'para', 28); assert.match(w.says('vi'), /để sau/, 'dragging away and back frees nothing');
  press(w, 'mode', 'rect'); rect(w, 0, 0); press(w, 'mode', 'para'); type(w, 'para', 28); assert.match(w.says('vi'), /để sau/, 'another game frees nothing'); assert.deepEqual(w.calls, []);
  para(w, 2, 2); assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, []);
  para(w, 1, 1); assert.deepEqual(w.calls, ['switch-para']);
  w = H.mount(); rect(w, 1, 1, 20); assert.match(w.says('vi'), /20 là chu vi/);
});

test('widget: never stuck, all wrong opens everything again', function () {
  var w = H.mount(); press(w, 'mode', 'para');
  [0, 1, 2].forEach(function (i) { [1, 2].forEach(function (t) { para(w, i, t, 99); }); });
  assert.match(w.says('vi'), /thử lại tất cả/); assert.deepEqual(w.calls, []); para(w, 0, 1); para(w, 0, 2); assert.deepEqual(w.calls, ['switch-para']);
  w = H.mount(); press(w, 'mode', 'cut'); cutq(w, 0, 0); cutq(w, 1, 0); cutq(w, 0, 1); cutq(w, 2, 0); assert.match(w.says('vi'), /thử lại/); cutq(w, 1, 0);
  press(w, 'cut-case', 0); press(w, 'cut-case', 2); press(w, 'cut-pick', 2); press(w, 'cut-go'); assert.deepEqual(w.calls, ['cut-move']);
  /* the last question missed: a new guess starts it again without leaving it */
  w = H.mount(); press(w, 'mode', 'cut'); cutq(w, 0, 1); cutq(w, 1, 0); cutq(w, 2, 0); assert.deepEqual(w.calls, []);
  press(w, 'cut-pick', 2); assert.doesNotMatch(w.svg(), /class="moved"/); press(w, 'cut-go'); assert.deepEqual(w.calls, ['cut-move']);
});

test('widget: no fixed answer or rhythm finishes a task', function () {
  [0, 1, 2].forEach(function (p) {
    var w = H.mount(); press(w, 'mode', 'cut');
    for (var k = 0; k < 12; k++) cutq(w, k % 3, p);
    assert.deepEqual(w.calls, [], 'always ' + p);
  });
  /* one typed number: all 16 rectangles and 6 parallelograms, any number from 1 to 60 */
  for (var v = 1; v <= 60; v++) {
    var w = H.mount(), i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) rect(w, i, j, v);
    press(w, 'mode', 'para');
    for (i = 0; i < 3; i++) for (j = 1; j < 3; j++) para(w, i, j, v);
    assert.deepEqual(w.calls, [], 'always ' + v);
  }
});

test('widget: every picture is to scale (28 units for 1 cm) and the cells fill the area', function () {
  var w = H.mount();
  for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) {
    rect(w, i, j); var a = [5, 7, 9, 11][i], b = [2, 3, 4, 5][j], m = w.svg().match(/class="shape" x="[\d.]+" y="[\d.]+" width="(\d+)" height="(\d+)"/);
    assert.deepEqual([m[1] / 28, m[2] / 28], [a, b]); assert.equal((w.svg().match(/class="cell"/g) || []).length, a * b);
  }
  press(w, 'mode', 'para');
  for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) {
    drag(w, 'para-a', i); drag(w, 'para-tilt', j);
    var p = w.svg().match(/<polygon points="([^"]+)"[^>]*class="shape"/)[1].split(' ').map(function (s) { return s.split(',').map(Number); });
    sides(p).forEach(function (s, k) { near(s / 28, k % 2 ? 5 : [5, 7, 9][i], 1e-9); }); near(shoelace(p) / 784, [5, 7, 9][i] * [5, 4, 3][j], 1e-9);
  }
});

test('widget: the cut-and-move answers follow from the numbers', function () {
  var m = model(), C = m.CUT, before = m.perimeter('parallelogram', { a: C.a, b: C.side }), after = m.perimeter('rectangle', { a: C.a, b: C.h });
  assert.equal(before, 28); assert.equal(after, 26); assert.equal(m.area('parallelogram', { a: C.a, h: C.h }), m.area('rectangle', { a: C.a, b: C.h }));
  eqJson(m.CUTS.map(function (c) { return c.answer; }), CUT_OK);
  assert.match(m.CUTS[2].why.vi, /từ 28 cm còn 26 cm/); assert.match(m.CUTS[2].why.en, /28 cm to 26 cm/);
});

test('widget: buttons and sliders are made once, Enter checks; negative: a file that never locks', function () {
  var w = H.mount(), before = w.buttons().concat(w.root.all(function (e) { return e.tag === 'input'; }));
  rect(w, 0, 0, 3); press(w, 'mode', 'para'); para(w, 1, 1, 3); press(w, 'mode', 'cut'); cutq(w, 1, 1);
  var now = w.buttons().concat(w.root.all(function (e) { return e.tag === 'input'; }));
  assert.equal(now.length, before.length); now.forEach(function (b, i) { assert.equal(b, before[i]); });
  w = H.mount(); drag(w, 'rect-a', 0); var box = find(w, 'rect-input'); box.value = '15';
  box.ls.keydown.forEach(function (f) { f({ key: 'Enter' }); }); assert.match(w.says('vi'), /Đúng\./);
  var x = H.mount(function (s) { return s.replace('lock[id] = true;', ''); });
  rect(x, 0, 0, 3); type(x, 'rect', 10); rect(x, 0, 1); assert.deepEqual(x.calls, ['resize-rect'], 'the lock is what stops a second try');
});

function states() {
  var out = [], w;
  function snap() { out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') }); }
  w = H.mount(); snap();
  for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { w = H.mount(); drag(w, 'rect-a', i); drag(w, 'rect-b', j); snap(); type(w, 'rect', 99); snap(); }
  for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) { w = H.mount(); press(w, 'mode', 'para'); drag(w, 'para-a', i); drag(w, 'para-tilt', j); snap(); type(w, 'para', [5, 7, 9][i] * 5); snap(); }
  [0, 1, 2].forEach(function (c) { w = H.mount(); press(w, 'mode', 'cut'); press(w, 'cut-case', c); snap(); cutq(w, c, CUT_OK[c]); snap(); });
  return out;
}

test('rule 91: every figure and every widget picture', function () {
  H.rule91Negatives();
  var figs = H.allSvgs(lesson.steps); assert.ok(figs.length >= 15);
  figs.forEach(function (f) { H.checkRule91Svg(f[1], f[0]); });
  states().forEach(function (s, i) { H.checkRule91Svg(s.svg, 'widget state ' + i); });
});

/* ===== Words ===== */
test('wording: limits, places of the right options, balance, nothing seen before its question', function () {
  H.checkQuestions(lesson, { 'm6sh-c1': 0, 'm6sh-p1': 1, 'm6sh-p2': 1, 'm6sh-p3': 1, 'm6sh-p4': 1, 'm6sh-p5': 0, 'm6sh-p6': 0, 'm6sh-a1': 0, 'm6sh-a2': 0 });
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm6sh-c1', SKIP, ALLOWED);
  var S = lesson.steps;
  ['vi', 'en'].forEach(function (l) {
    assert.ok(H.wordCount(S.why.blocks[1].text[l]) <= 45);
    S.summary.keyPoints.forEach(function (k) { assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]); });
    assert.doesNotMatch([S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l], S.explore.intro[l], lesson.summary[l]].join(' '), /18|20|24|giữ nguyên|stays|a · h/, 'the hook does not give its answer');
    assert.doesNotMatch(S.hook.reveal[l], /^(Đúng|Right|Correct)/, 'the reveal fits every choice');
  });
});
/* a2 counts 6 pieces of side 4 cm: not the 6 m and 4 m of the hook nor the bases of p2; its 24 cm is a length, the 24 cm² of p1 an area */
function SKIP(scene, id) { return id === 'm6sh-a2' && /^(hook|m6sh-p2)$/.test(scene); }
var ALLOWED = /^(vi|en) m6sh-a2: "24 cm" already in m6sh-p1$/;

test('feedback for a wrong option never states the answer or a finished step', function () {
  Object.keys(Q).forEach(function (id) {
    (Q[id].options || []).forEach(function (o) {
      if (o.correct) return;
      ['vi', 'en'].forEach(function (l) {
        assert.doesNotMatch(o.feedback[l], /=|chia (cho )?2|divide|half|một nửa/i, id);
        assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ' ' + l + ': ' + o.feedback[l]);
      });
    });
  });
});

test('both languages everywhere, equal numbers, no shortened words, every letter of a formula is explained', function () {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) {
        assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at);
        assert.doesNotMatch(o.vi, /\b(HS|GV|SGK|HCN|HBH|para\.)|×|½|\d-\d/, at);
        assert.doesNotMatch(o.vi, /\d\.\d/, at); assert.doesNotMatch(o.en, /\d,\d/, at);
      }
      return;
    }
    Object.keys(o).forEach(function (k) { walk(o[k], at + '.' + k); });
  })(lesson, 'lesson');
  lesson.steps.review.cards.forEach(function (c) { if (/ h[ ,.]/.test(c.back.vi)) assert.match(c.back.vi, /h là chiều cao/); if (/d₁/.test(c.back.vi)) assert.match(c.back.vi, /là hai đường chéo/); });
  assert.equal(lesson.version, 2);
});

test('pressed buttons stay readable: the widget leaves the app colours alone', function () {
  var src = fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), css = src.match(/addStyle\('m6-shapes-w',([\s\S]*?)\);/)[1];
  assert.doesNotMatch(css, /[;{]color|background|aria-pressed/);
  assert.match(css, /min-height:46px/);
});

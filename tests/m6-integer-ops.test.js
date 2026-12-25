'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm6-integer-ops';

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
/* ===== Checks kept from the first version (removeBrackets, divisors, tasksDone, answers, figures) ===== */
function eqJson(a, b) { assert.equal(JSON.stringify(a), JSON.stringify(b)); }
var lesson = H.readLesson(), Q = H.questions(lesson);
function model() { return load({ lessons: [ID] }).KL.widgets['m6-integer-ops/bracket-lab'].model; }
function T(sign, value) { return { sign: sign, value: value }; }
/** Value of an expression as the app prints it: spaces between thousands, "−", "·", ":". */
function value(s) {
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/ /g, '');
  assert.match(s, /^[-+*/()\d]+$/, 'an expression: ' + s);
  return vm.runInNewContext(s.replace(/-/g, ' -').replace(/\+/g, ' +'));
}
function integerDivisors(n) { var o = []; for (var d = -Math.abs(n); d <= Math.abs(n); d++) if (d !== 0 && n % d === 0) o.push(d); return o; }

test('removeBrackets flips every sign after minus and keeps the signs after plus', function () {
  var m = model(), r1 = m.removeBrackets({ lead: 20, outsideSign: '-', terms: [T('+', 15), T('-', 8), T('+', 3)] });
  eqJson(r1.terms.map(function (t) { return t.sign; }), ['-', '+', '-']);
  assert.equal(r1.sum, 10);
  assert.equal(m.removeBrackets({ lead: 50, outsideSign: '-', terms: [T('+', 18), T('-', 12)] }).sum, 44);
  var r3 = m.removeBrackets(m.EXAMPLES[2]);
  eqJson(r3.terms.map(function (t) { return t.sign; }), ['+', '-', '+']);
  assert.equal(r3.sum, 19);
  assert.equal(m.removeBrackets(null), null);
});

test('divisors returns all positive and negative integer divisors', function () {
  var m = model();
  eqJson(m.divisors(0), []);
  eqJson(m.divisors(4), [-4, -2, -1, 1, 2, 4]);
  eqJson(m.divisors(-6), [-6, -3, -2, -1, 1, 2, 3, 6]);
  assert.equal(m.divisors(-6).length, 8);
  for (var n = -40; n <= 40; n++) if (n) eqJson(m.divisors(n), integerDivisors(n));
});

test('tasksDone tracks all three explore tasks', function () {
  var m = model();
  eqJson(m.tasksDone({}), []);
  eqJson(m.tasksDone(null), []);
  eqJson(m.tasksDone({ solvedMinus: true }), ['minus-bracket']);
  eqJson(m.tasksDone({ solvedMinus: true, solvedPlus: true, sawDivisors: true }), ['minus-bracket', 'plus-bracket', 'divisors']);
});

test('hook figure differs from all why-chain figures and connect has a figure', function () {
  var hook = lesson.steps.hook.figure.svg;
  lesson.steps.why.blocks[0].items.forEach(function (it) { assert.notEqual(hook, it.svg); });
  assert.ok(lesson.steps.practice.questions.find(function (q) { return q.kind === 'connect'; }).figure.svg);
});

/* ===== Every number recomputed ===== */
test('answers: each right option equals the value worked out from its own prompt', function () {
  assert.equal((-4) * (-5), 20);
  assert.match(lesson.steps.hook.options[lesson.steps.hook.answer].text.vi, /Tăng 20/);
  assert.equal(value('(−125) · 7 · (−8)'), 7000);
  ['vi', 'en'].forEach(function (l) {
    assert.ok(Q['m6io-p1'].prompt[l].includes('(−125) · 7 · (−8)'));
    assert.equal(H.right(Q['m6io-p1'], l), '7 000');
    assert.equal(value(H.right(Q['m6io-c1'], l)), value('20 − (15 − 8 + 3)'));
    Q['m6io-c1'].options.forEach(function (o) { assert.equal(value(o.text[l]) === 10, !!o.correct); });
    Q['m6io-p2'].options.forEach(function (o) { assert.equal(value(o.text[l]) === value('95 − 38 − 62'), !!o.correct); });
    assert.ok(Q['m6io-p5'].prompt[l].includes('118 − (118 − 15) + (−48) : 6'));
    assert.equal(H.right(Q['m6io-p5'], l), String(value('118 − (118 − 15) + (−48) : 6')));
    assert.equal(parseInt(H.right(Q['m6io-p3'], l), 10), integerDivisors(-6).length);
    assert.equal(value(H.right(Q['m6io-a1'], l).replace(' °C', '')), 6 * -3);
    assert.equal(parseInt(H.right(Q['m6io-a2'], l), 10), 5 * 6 + 7 * -4);
  });
  assert.equal(value('95 − (38 − 62)'), 119, 'the wrong result in the prompt of p2');
  var between = []; for (var k = -21; k <= 21; k++) if (k % 5 === 0) between.push(k);
  assert.equal(between.length, parseInt(H.right(Q['m6io-p6'], 'vi'), 10));
  assert.equal(between.filter(function (v) { return v >= 0; }).length, 5);
  /* the slips behind the wrong options of p5 and a2 */
  assert.equal(-15 - 8, -23); assert.equal(15 + 8, 23); assert.equal(5 * 6 + 7 * 4, 58);
});

test('p4: flipping all five signs turns every negative product positive', function () {
  for (var bits = 0; bits < 32; bits++) {
    var f = [2, 3, 1, 5, 4].map(function (v, i) { return bits >> i & 1 ? -v : v; }), p = f.reduce(function (a, b) { return a * b; }, 1);
    if (p < 0) assert.ok(f.map(function (v) { return -v; }).reduce(function (a, b) { return a * b; }, 1) > 0);
  }
  assert.equal(Q['m6io-p4'].options[0].correct, true);
});

test('every equality printed in a text or a picture is true', function () {
  var n = 0;
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    Object.keys(o).forEach(function (k) {
      if (typeof o[k] !== 'string') { walk(o[k]); return; }
      var texts = o[k].indexOf('<svg') === 0 ? Array.from(o[k].matchAll(/<text\b[^>]*>([^<]*)<\/text>(?:<text\b[^>]*>(= [^<]*)<\/text>)?/g), function (m) { return m[1] + (m[2] ? ' ' + m[2] : ''); }) : [o[k]];
      texts.forEach(function (t) {
        if (/119|= a|= b|\[/.test(t)) return;
        (t.match(/[−(]*\d(?:[\d ()+−·]|(?<= ):)*(?:= ?[−(]*\d(?:[\d ()+−·]|(?<= ):)*)+/g) || []).forEach(function (chunk) {
          var parts = chunk.split('=').map(function (p) { return p.replace(/[\s+·:]+$/, '').replace(/\s+\(?−?$/, '').trim(); });
          if (parts.some(function (p) { return (p.match(/\(/g) || []).length !== (p.match(/\)/g) || []).length || /\d \d(?!\d\d)|\) \(|\d \(|\) \d/.test(p); })) return;
          parts.slice(1).forEach(function (p) { n++; assert.equal(value(p) + 0, value(parts[0]) + 0, chunk); });
        });
      });
    });
  })(lesson.steps);
  assert.ok(n >= 40, 'equalities read: ' + n);
});

/* ===== Pictures ===== */
test('pictures: counts and scales are exact', function () {
  var S = lesson.steps, chain = S.why.blocks[0].items;
  function count(svg, re) { return (svg.match(re) || []).length; }
  assert.equal(count(S.hook.figure.svg, /class="penalty"/g), 4);
  assert.equal(count(S.hook.figure.svg, /class="cross"/g), 4);
  assert.equal(count(S.hook.figure.svg, />−5</g), 4);
  assert.equal(count(chain[2].svg, /class="minus2"/g), 3);
  assert.equal(count(chain[3].svg, />\+ 3</g), 4);
  /* divisors of 4: 40 units for 1, zero at 200 */
  var xs = Array.from(chain[5].svg.matchAll(/<circle class="div" cx="([\d.]+)"/g), function (m) { return (m[1] - 200) / 40; }).sort(function (a, b) { return a - b; });
  assert.deepEqual(xs, integerDivisors(4));
  /* p6: 7.6 units for 1; the dots are the natural multiples, the answer is not drawn */
  var fig = Q['m6io-p6'].figure.svg, dots = Array.from(fig.matchAll(/<circle class="known" cx="([\d.]+)"/g), function (m) { return Math.round((m[1] - 200) / 7.6 * 100) / 100; });
  assert.deepEqual(dots, [0, 5, 10, 15, 20]);
  assert.deepEqual(Array.from(fig.matchAll(/class="edge" x1="([\d.]+)"/g), function (m) { return Math.round((m[1] - 200) / 7.6); }), [-22, 22]);
  assert.doesNotMatch(fig, />−(5|10|15|20)</);
});

/* ===== Widget ===== */
var SIGN = { '-': '−', '+': '+' };
function bracket(w, id, signs) { w.press({ value: id }); signs.forEach(function (s, i) { pressIn(w, 'sign-' + i, s); }); pressIn(w, null, 'check'); }
function pressIn(w, role, v) {
  var host = role ? w.role(role) : w.role(v), b = role ? host.all(function (e) { return e.tag === 'button' && e.getAttribute('data-value') === v; })[0] : host;
  assert.ok(b && w.shown(b), 'on screen: ' + role + ' ' + v); b.dispatch('click'); return b;
}
function rightSigns(w, id) { var ex = w.model.EXAMPLES.find(function (e) { return e.id === id; }); return ex.terms.map(function (t) { return (ex.outsideSign === '-') === (t.sign === '-') ? '+' : '-'; }); }
function wrongSigns(w, id) { return rightSigns(w, id).map(function (s, i) { return i ? s : s === '+' ? '-' : '+'; }); }
function cards(w, i, picks) { pressIn(w, 'number', String(i)); w.model.DIV_CASES[i].cards.forEach(function (k, j) { if (picks.indexOf(k) >= 0) pressIn(w, 'cards', String(j)); }); pressIn(w, null, 'check-div'); }
function rightCards(w, i) { var c = w.model.DIV_CASES[i]; return c.cards.filter(function (k) { return integerDivisors(c.n).indexOf(k) >= 0; }); }

test('widget cases: patterns differ inside a group, cards hold 2 to 4 divisors at changing places', function () {
  var w = H.mount(), E = w.model.EXAMPLES;
  ['-', '+'].forEach(function (s) {
    var p = E.filter(function (e) { return e.outsideSign === s; }).map(function (e) { return rightSigns(w, e.id).join(''); });
    assert.equal(p.length, 3); assert.equal(new Set(p).size, 3);
    E.filter(function (e) { return e.outsideSign === s; }).forEach(function (e) { eqJson(w.model.removeBrackets(e).terms.map(function (t) { return t.sign; }), rightSigns(w, e.id)); });
  });
  var places = w.model.DIV_CASES.map(function (c, i) {
    eqJson(w.model.rightCards(c), rightCards(w, i));
    assert.ok(rightCards(w, i).length >= 2 && rightCards(w, i).length <= 4 && c.cards.indexOf(0) >= 0 && new Set(c.cards).size === 6);
    return c.cards.map(function (k) { return rightCards(w, i).indexOf(k) >= 0 ? 1 : 0; }).join('');
  });
  assert.equal(new Set(places).size, places.length, 'no fixed set of places works twice');
});

test('widget: opens with nothing done and no result on show', function () {
  var w = H.mount();
  assert.deepEqual(w.calls, []);
  assert.match(H.svgWords(w.svg(), 'vi'), /40 − \(12 − 5 \+ 9\) · = 40 · \? 12 · \? 5 · \? 9/);
  assert.doesNotMatch(w.says('vi'), /24/);
  pressIn(w, null, 'check'); assert.match(w.says('vi'), /chọn đủ ba dấu/);
  w.press({ value: 'divisors' }); assert.deepEqual(w.calls, []);
  pressIn(w, null, 'check-div'); assert.match(w.says('vi'), /ít nhất một thẻ/);
});

test('widget: each task can be done exactly as its text says, two right first tries', function () {
  var w = H.mount(), t = lesson.steps.explore.tasks;
  t.forEach(function (x) { assert.match(x.text.vi, /\b2\b/); assert.match(x.text.vi, /lần đầu/); assert.match(x.text.en, /\b2\b/); assert.match(x.text.en, /first time/); assert.equal(x.auto, true); });
  bracket(w, 'm1', rightSigns(w, 'm1')); assert.deepEqual(w.calls, []);
  assert.match(w.says('vi'), /cũng ra 24/); assert.match(w.says('en'), /also gives 24/);
  w.press({ value: 'm1' }); pressIn(w, null, 'check'); assert.deepEqual(w.calls, [], 'the same case does not count twice');
  bracket(w, 'm2', rightSigns(w, 'm2')); assert.deepEqual(w.calls, ['minus-bracket']);
  bracket(w, 'p2', rightSigns(w, 'p2')); bracket(w, 'p1', rightSigns(w, 'p1')); assert.deepEqual(Array.from(new Set(w.calls)), ['minus-bracket', 'plus-bracket']);
  w.press({ value: 'divisors' });
  cards(w, 0, rightCards(w, 0)); assert.equal(w.calls.includes('divisors'), false);
  cards(w, 3, rightCards(w, 3)); assert.equal(w.calls.includes('divisors'), true);
  assert.deepEqual(Array.from(new Set(w.calls)).sort(), t.map(function (x) { return x.id; }).sort());
});

test('widget: a wrong case shows both values and the wrong sign, then waits for a NEW right case', function () {
  var w = H.mount();
  bracket(w, 'm1', wrongSigns(w, 'm1'));   // + 12 + 5 − 9 = 48, the right value is 24
  assert.match(w.says('vi'), /Dòng của con ra 48.*thì ra 24.*trước 12\./); assert.match(w.says('en'), /gives 48.*gives 24.*before 12\./);
  assert.equal((w.svg().match(/stroke="#dc2626"/g) || []).length, 1);
  pressIn(w, 'sign-0', '-'); pressIn(w, null, 'check'); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /đã kiểm tra rồi/);
  w.press({ value: 'm1' }); assert.match(w.says('vi'), /để sau/);
  w.press({ value: 'divisors' }); w.press({ value: 'brackets' }); w.press({ value: 'm1' }); assert.match(w.says('vi'), /để sau/, 'changing the game frees nothing');
  bracket(w, 'p1', rightSigns(w, 'p1')); w.press({ value: 'm1' }); assert.match(w.says('vi'), /để sau/, 'the other group frees nothing');
  bracket(w, 'm2', rightSigns(w, 'm2')); assert.match(w.says('vi'), /đã mở lại/);
  bracket(w, 'm1', rightSigns(w, 'm1')); assert.ok(w.calls.includes('minus-bracket'));
});

test('widget: never stuck, all wrong opens everything again', function () {
  var w = H.mount();
  ['m1', 'm2', 'm3'].forEach(function (id) { bracket(w, id, wrongSigns(w, id)); });
  assert.match(w.says('vi'), /thử lại tất cả/); assert.deepEqual(w.calls, []);
  bracket(w, 'm1', rightSigns(w, 'm1')); bracket(w, 'm3', rightSigns(w, 'm3')); assert.deepEqual(w.calls, ['minus-bracket']);
  w = H.mount(); ['m1', 'm2', 'm3'].forEach(function (id) { bracket(w, id, wrongSigns(w, id)); });
  rightSigns(w, 'm3').forEach(function (s, i) { pressIn(w, 'sign-' + i, s); }); pressIn(w, null, 'check'); assert.match(w.says('vi'), /Đúng cả ba dấu/, 'the last one can be done again at once');
  w = H.mount(); w.press({ value: 'divisors' });
  w.model.DIV_CASES.forEach(function (c, i) { cards(w, i, [0]); });
  assert.match(w.says('vi'), /thử lại tất cả/); assert.match(w.says('vi'), /Không có phép chia cho 0/); assert.deepEqual(w.calls, []);
});

test('widget: no fixed answer finishes a task', function () {
  ['+', '-'].forEach(function (a) { ['+', '-'].forEach(function (b) { ['+', '-'].forEach(function (c) {
    var w = H.mount();
    for (var round = 0; round < 3; round++) ['m1', 'm2', 'm3', 'p1', 'p2', 'p3'].forEach(function (id) {
      var mark = w.root.all(function (e) { return e.tag === 'button' && e.getAttribute('data-value') === id; })[0].getAttribute('data-mark');
      if (!mark) bracket(w, id, [a, b, c]);
    });
    assert.deepEqual(w.calls, [], a + b + c);
  }); }); });
  for (var bits = 1; bits < 64; bits++) {
    var w = H.mount(); w.press({ value: 'divisors' });
    w.model.DIV_CASES.forEach(function (c, i) {
      if (w.role('number').all(function (e) { return e.getAttribute && e.getAttribute('data-value') === String(i); })[0].getAttribute('data-mark')) return;
      cards(w, i, c.cards.filter(function (_, j) { return bits >> j & 1; }));
    });
    assert.deepEqual(w.calls, [], 'places ' + bits);
  }
});

test('widget: buttons are made once, so the keyboard focus stays; negative: a file that never locks', function () {
  var w = H.mount(), before = w.buttons();
  bracket(w, 'm1', wrongSigns(w, 'm1')); w.press({ value: 'divisors' }); cards(w, 1, [3]);
  assert.equal(w.buttons().length, before.length); w.buttons().forEach(function (b, i) { assert.equal(b, before[i]); });
  var x = H.mount(function (s) { return s.replace('lock[id] = true;', ''); });
  bracket(x, 'm1', wrongSigns(x, 'm1')); bracket(x, 'm1', rightSigns(x, 'm1')); bracket(x, 'm2', rightSigns(x, 'm2'));
  assert.deepEqual(x.calls, ['minus-bracket'], 'the lock is what stops a second try');
});

test('widget: the division list after the check is right for every card', function () {
  var w = H.mount(); w.press({ value: 'divisors' });
  w.model.DIV_CASES.forEach(function (c, i) {
    cards(w, i, rightCards(w, i));
    var words = H.svgWords(w.svg(), 'vi').split(' · ');
    c.cards.forEach(function (k, j) {
      var exact = k !== 0 && c.n % k === 0;
      assert.equal(words[j].includes('='), exact, words[j]);
      if (exact) assert.equal(value(words[j].split('=')[0]), value(words[j].split('=')[1]));
    });
  });
});

function states() {
  var out = [], w = H.mount();
  function snap() { out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') }); }
  snap();
  w.model.EXAMPLES.forEach(function (e) { [wrongSigns, rightSigns].forEach(function (f) { w = H.mount(); w.press({ value: e.id }); snap(); bracket(w, e.id, f(w, e.id)); snap(); }); });
  w.model.DIV_CASES.forEach(function (c, i) { [[0], c.cards, rightCards(w, i)].forEach(function (p) { w = H.mount(); w.press({ value: 'divisors' }); pressIn(w, 'number', String(i)); snap(); cards(w, i, p); snap(); }); });
  return out;
}

test('rule 91: every figure and every widget picture', function () {
  H.rule91Negatives();
  var figs = H.allSvgs(lesson.steps); assert.ok(figs.length >= 12);
  figs.forEach(function (f) { H.checkRule91Svg(f[1], f[0]); });
  states().forEach(function (s, i) { H.checkRule91Svg(s.svg, 'widget state ' + i); });
});

/* ===== Words ===== */
test('wording: limits, places of the right options, balance, nothing seen before its question', function () {
  H.checkQuestions(lesson, { 'm6io-c1': 1, 'm6io-p1': 0, 'm6io-p2': 1, 'm6io-p3': 1, 'm6io-p4': 0, 'm6io-p5': 1, 'm6io-p6': 0, 'm6io-a1': 0, 'm6io-a2': 1 });
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm6io-c1', SKIP, SMALL);
  var S = lesson.steps;
  ['vi', 'en'].forEach(function (l) {
    assert.ok(H.wordCount(S.why.blocks[1].text[l]) <= 45);
    S.summary.keyPoints.forEach(function (k) { assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]); });
    assert.doesNotMatch([lesson.summary[l], S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l], S.explore.intro[l]].join(' '), /20|dương|positive/, 'the hook does not give its answer');
    assert.doesNotMatch(S.hook.reveal[l], /^(Đúng|Right|Correct)/, 'the reveal fits every choice');
  });
});
/* one-digit numbers of a1 and a2, and 5 and 22 of p6, also stand apart from each other on the buttons and in the ladder */
function SKIP(scene, id) { return (/^widget state/.test(scene) && /m6io-(a1|a2|p6)$/.test(id)) || (/^(chain 4|key point 2)$/.test(scene) && id === 'm6io-a1'); }
/* "7", "23", "2 điểm": short results that also occur as bare numbers in other places */
var SMALL = /^(vi|en) m6io-p5: "7" already/;

test('feedback for a wrong option never states the answer or a finished step', function () {
  Object.keys(Q).forEach(function (id) {
    (Q[id].options || []).forEach(function (o) {
      if (o.correct) return;
      ['vi', 'en'].forEach(function (l) {
        assert.doesNotMatch(o.feedback[l], /=|đáp án|the answer is/i, id);
        assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ' ' + l + ': ' + o.feedback[l]);
      });
    });
  });
});

test('both languages everywhere, equal numbers, no shortened words', function () {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) {
        assert.deepEqual([...new Set(H.numbersIn(o.vi))].sort(), [...new Set(H.numbersIn(o.en))].sort(), at + ': ' + o.vi);
        assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at);
        assert.doesNotMatch(o.vi, /\b(HS|GV|SGK|ƯCLN|BCNN|mult\.|div\.)|×|\d-\d/, at);
      }
      return;
    }
    Object.keys(o).forEach(function (k) { walk(o[k], at + '.' + k); });
  })(lesson, 'lesson');
  assert.equal(lesson.version, 2);
});

test('pressed buttons stay readable: the widget leaves the app colours alone', function () {
  var src = fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), css = src.match(/addStyle\('m6-integer-ops-w',([\s\S]*?)\);/)[1];
  assert.doesNotMatch(css, /color|background|aria-pressed/);
  assert.match(css, /min-height:46px/);
});

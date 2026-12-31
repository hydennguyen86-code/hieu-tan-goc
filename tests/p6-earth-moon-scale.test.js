'use strict';
/* p6-earth-moon-scale: hai tỉ số thật (NASA), mọi quả và khoảng cách trong hình đo lại từ toạ độ, đáp số tính lại bằng tay,
 * trò chơi chơi bằng bấm nút thật với js/svg.js và js/components.js của app. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load, ROOT } = require('./helpers');
const ID = 'p6-earth-moon-scale';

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
/* ================= the lesson ================= */
const SIZE = 3474 / 12742, DIST = 384400 / 12742;   // about 0.2726 and 30.17
const L = H.readLesson(), steps = L.steps, Q = H.questions(L), M = load({ lessons: [ID] }).KL.models[ID + '/scale-lab'];
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
const circles = (svg, key, val) => [...svg.matchAll(/<circle\b[^>]*>/g)].map((x) => x[0]).filter((c) => !key || (val ? H.attr(c, key) === val : H.attr(c, key) !== null)).map((c) => ({ x: +H.attr(c, 'cx'), y: +H.attr(c, 'cy'), r: +H.attr(c, 'r') }));
const one = (svg, key, val) => { const c = circles(svg, key, val); assert.equal(c.length, 1, key + ' ' + val); return c[0]; };

test('ids, version, videos and places of the right options are kept', () => {
  assert.equal(L.id, ID); assert.equal(L.version, 4); assert.equal(steps.hook.answer, 1);
  same(steps.practice.questions.map((q) => q.id), ['p6em-p4', 'p6em-p1', 'p6em-p3', 'p6em-p2', 'p6em-p6', 'p6em-p5']);
  same(steps.apply.questions.map((q) => q.id), ['p6em-a1', 'p6em-a2', 'p6em-a3', 'p6em-a4']);
  same(steps.review.cards.map((c) => c.id), ['p6em-r1', 'p6em-r2', 'p6em-r3', 'p6em-r4', 'p6em-r5']);
  assert.ok(L.videos.every((v) => { const u = new URL(v.url); return v.kind === 'search' || (v.kind === 'video' && v.verified && u.protocol === 'https:' && u.hostname.endsWith('youtube.com') && u.pathname === '/watch' && u.searchParams.has('v')); }));
});

test('pictures: balls and distances measured from the coordinates follow 0.27 and 30', () => {
  const [size, dist] = steps.why.blocks[0].items.map((x) => x.svg), sum = steps.summary.figure.svg, row = Q['p6em-p4'].figure.svg, hook = steps.hook.figure.svg;
  let e = one(size, 'data-body', 'earth'), n = one(size, 'data-body', 'moon'); near(n.r / e.r, SIZE, 1e-3, 'size');
  e = one(dist, 'data-body', 'earth'); n = one(dist, 'data-body', 'moon'); near(n.r / e.r, SIZE, 1e-3); near((n.x - e.x) / (2 * e.r), DIST, 1e-2, 'distance'); assert.equal(n.y, e.y);
  near(one(sum, 'data-size', 'moon').r / one(sum, 'data-size', 'earth').r, SIZE, 1e-3);
  e = one(sum, 'data-dist', 'earth'); n = one(sum, 'data-dist', 'moon'); near((n.x - e.x) / (2 * e.r), DIST, 1e-2); near(n.r / e.r, SIZE, 1e-3);
  const big = circles(row, 'data-row', 'earth'), small = circles(row, 'data-row', 'moon');
  assert.equal(big.length, 30); assert.equal(small.length, 5); near(small[0].r / big[0].r, SIZE, 1e-3);
  [big, small].forEach((b) => { for (let i = 1; i < b.length; i++) near(b[i].x - b[i - 1].x, 2 * b[0].r, 2e-3, 'touching'); near(b[0].x - b[0].r, 20, 1e-2); });
  near(big[29].x + big[29].r, 380, 1e-6, 'the 30 balls fill the whole distance');
  // hook: the Moon is still outside the room, nothing marks the 6 m place (20 + 6 x 45 = 290)
  const room = hook.match(/<rect[^>]*data-role="room"[^>]*>/)[0], top = +H.attr(room, 'y'); assert.equal(+H.attr(room, 'width'), 360);
  assert.ok(circles(hook).some((c) => c.y + c.r < top)); const ask = +hook.match(/<text x="(\d+)"[^>]*>\?</)[1]; assert.ok(Math.abs(ask - 290) > 40);
  same(steps.summary.keyPoints.map((k) => k.svg === size ? 'size' : k.svg === dist ? 'dist' : k.svg === hook ? 'hook' : '?'), ['size', 'dist', 'hook']);
  assert.match(H.svgWords(size, 'vi'), /12 742 km.*3 474 km/); assert.match(H.svgWords(size, 'en'), /12,742 km.*3,474 km/);
});

test('answers worked out again', () => {
  const ok = (id, vi) => assert.match(H.right(Q[id], 'vi'), vi, id);
  near(3 * DIST, 90, 1); near(3 * SIZE, 0.8, 0.05); ok('p6em-w1', /90 cm/);
  near(1 / SIZE * DIST, 110, 1); near(384400 / 3474, 111, 0.5); near(30 * 0.27, 8, 0.2); ok('p6em-p4', /110/);
  near(20 * SIZE, 5.5, 0.1); near(20 * DIST, 600, 5); ok('p6em-p1', /Cả cỡ Mặt Trăng lẫn khoảng cách/);
  near(22 * SIZE, 6, 0.1); assert.equal(22 * 30, 660); near(70 / Math.PI, 22, 0.5); ok('p6em-p3', /cỡ Trái Đất nhân 30/);
  const p2 = Q['p6em-p2']; assert.equal(p2.answer, 27); assert.equal(p2.tolerance, 1); near(100 * SIZE, 27, 1);
  same(p2.commonErrors.map((c) => c.value), [25, 30, 370]); near(100 / 0.27, 370, 1); p2.commonErrors.forEach((c) => { assert.ok(Math.abs(c.value - 27) > 1); assert.doesNotMatch(c.feedback.vi + c.feedback.en + p2.wrongFeedback.vi, /27 cm/); });
  near(1391400 / 3474, 400, 1); near(149.6e6 / 384400, 400, 12); ok('p6em-p6', /xa hơn khoảng 400 lần/); assert.match(Q['p6em-p6'].explain.vi, /Không bao giờ nhìn thẳng vào Mặt Trời/); assert.match(Q['p6em-p6'].explain.en, /Never look straight at the Sun/);
  assert.equal(405500 - 363300, 42200); near(6378.137 - 6356.752, 21, 0.5); ok('p6em-p5', /hơi dẹt, không tròn đều/);
  assert.equal(120 / 30, 4); near(120 * 0.27, 32, 0.5); ok('p6em-a1', /4 cm/);
  near(2 / SIZE, 7.5, 0.2); ok('p6em-a2', /7,5 cm/); near(2 * 384400 / 300000, 2.6, 0.05); near(300000 / 384400, 0.8, 0.03); ok('p6em-a3', /2,6 giây/);
  assert.equal(10 * 30, 300); near(10 * SIZE, 2.7, 0.05); ok('p6em-a4', /^Chỉ sửa cỡ Mặt Trăng/);
  const r3 = steps.review.cards[2]; assert.match(r3.back.vi, /2,7 cm.*3 m/);
});

/* ================= the widget, with real clicks ================= */
const TASKS = ['predict-moon-ball', 'test-sizes'], BALL = { 15: 'pingpong', 20: 'lime', 28: 'orange' }, BALLS = ['lime', 'pingpong', 'orange'], SIZES = [12, 16, 20, 24, 28, 32, 36];
const fit = (d) => d * DIST / 100 <= 8 ? 'fits' : 'overflow';
function open(edit) {
  const w = H.mount(edit), by = w.role;
  const me = {
    w, by, done: () => TASKS.filter((t) => w.calls.includes(t)), msg: (l) => by('msg').text(l || 'vi'), stats: (l) => by('stats').children.map((c) => c.text(l || 'vi')),
    click: (e) => { assert.ok(e && w.shown(e), 'button on screen'); e.dispatch('click'); return me; },
    pick: (r, v) => me.click(by(r).children.find((b) => b.getAttribute('data-value') === String(v))),
    ball: (d, v) => me.pick('earth-size', d).pick('moon-picks', v === 'ok' ? BALL[d] : v === 'bad' ? BALLS.find((x) => x !== BALL[d]) : v),
    slide: (d) => { const s = by('earth-slider'); assert.ok(w.shown(s)); s.value = String(d); s.dispatch('input'); return me; },
    room: (d, v) => me.slide(d).pick('fit-picks', v === 'ok' ? fit(d) : v === 'bad' ? (fit(d) === 'fits' ? 'overflow' : 'fits') : v).click(by('check-fit'))
  };
  return me;
}

test('explore: task texts say what the code checks; the model uses the real ratios', () => {
  const t = steps.explore.tasks; same(t.map((x) => x.id), TASKS); assert.ok(t.every((x) => x.auto));
  assert.match(t[0].text.vi, /ngay lần đầu .* \*\*hai\*\* cỡ Trái Đất khác nhau/); assert.match(t[1].text.vi, /3 cỡ, có cỡ vừa phòng và có cỡ vượt phòng/);
  near(M.SIZE_RATIO, SIZE, 1e-12); near(M.DIST_RATIO, DIST, 1e-12); same(M.SIZES, SIZES); same(M.STEP1_CASES.map((c) => c.earthCm), [15, 20, 28]);
  M.STEP1_CASES.forEach((c) => { const best = M.MOON_CANDIDATES.slice().sort((a, b) => Math.abs(a.cm - c.earthCm * SIZE) - Math.abs(b.cm - c.earthCm * SIZE))[0]; assert.equal(best.id, c.expect); assert.equal(c.expect, BALL[c.earthCm]); near(best.cm, c.earthCm * SIZE, 0.2); });
  SIZES.forEach((d) => { const s = M.computeScale(d); near(s.distM, d * DIST / 100, 0.051); near(s.moonCm, d * SIZE, 0.051); assert.equal(s.fitsRoom, fit(d) === 'fits'); });
  same(SIZES.map(fit), ['fits', 'fits', 'fits', 'fits', 'overflow', 'overflow', 'overflow']);
});

test('step 1: starts at 15 cm with no result; Earth and the three objects are drawn at one scale', () => {
  const o = open(); same(o.w.calls, []); same(o.stats(), ['Trái Đất 15 cm']); assert.equal(o.by('match'), undefined);
  same(o.by('moon-picks').children.map((b) => b.getAttribute('data-moon-pick')), BALLS); assert.equal(o.by('earth-size').children[0].getAttribute('aria-pressed'), 'true');
  [15, 20, 28].forEach((d) => {
    o.pick('earth-size', d); const s = o.w.svg(); assert.doesNotMatch(s, /data-role="match"/);
    assert.equal(one(s, 'data-body', 'earth').r * 2, d * 5); [['lime', 5.5], ['pingpong', 4], ['orange', 7.5]].forEach(([id, cm]) => assert.equal(one(s, 'data-object', id).r * 2, cm * 5));
    o.pick('moon-picks', BALL[d]); assert.match(o.w.svg(), new RegExp('data-role="match" data-id="' + BALL[d] + '"'));
  });
});

test('step 1: two sizes with different right objects; one button for ever fails', () => {
  assert.equal(new Set(Object.values(BALL)).size, 3);
  BALLS.forEach((b) => { const o = open(); for (let i = 0; i < 4; i++) [15, 20, 28].forEach((d) => o.ball(d, b)); same(o.done(), [], b); });
  const o = open().ball(15, 'ok'); assert.equal(o.msg(), 'Dự đoán của con đúng. Trái Đất 15 cm thì Mặt Trăng rộng khoảng 4,1 cm. Con thử tiếp một cỡ khác.'); same(o.done(), []);
  o.ball(15, 'ok'); same(o.done(), [], 'the same size twice'); o.ball(20, 'ok'); same(o.done(), ['predict-moon-ball']); assert.match(o.msg(), /Con sang Bước 2 được rồi\.$/);
  // negative case: if two sizes shared one object, one button would be enough
  const bad = open((s) => s.replace("expect: 'lime'", "expect: 'pingpong'")); [15, 20].forEach((d) => bad.ball(d, 'pingpong')); same(bad.done(), ['predict-moon-ball']);
});

test('step 1: a wrong size waits for a NEW right one; changing size, tab or "Clear" frees nothing; all wrong reopens', () => {
  const o = open().ball(15, 'orange');
  assert.equal(o.msg(), 'Con đoán quả cam, kết quả là bóng bàn. Con làm đúng một ca mới rồi hãy quay lại.');
  assert.equal(o.msg('en'), 'You predicted an orange; the result is a ping-pong ball. Get a new case right, then come back.');
  o.pick('step', 'room').click(o.by('reset')).pick('step', 'moon').ball(15, 'ok'); assert.equal(o.msg(), 'Dự đoán của con đúng, nhưng ca này chưa được tính. Con làm đúng một ca mới rồi hãy quay lại.');
  o.ball(20, 'ok'); assert.match(o.msg(), /Con có thể quay lại ca đã sai\.$/); same(o.done(), []); o.ball(15, 'ok'); same(o.done(), ['predict-moon-ball']);
  const p = open().ball(15, 'bad').ball(20, 'bad').ball(28, 'bad'); assert.match(p.msg(), /Con được thử lại tất cả các ca\.$/); same(p.ball(20, 'ok').ball(28, 'ok').done(), ['predict-moon-ball']);
});

test('step 2: starts at 16 cm; no result before the check; balls and distance are to scale on the floor plan', () => {
  const o = open().pick('step', 'room'), s = o.by('earth-slider'); assert.equal(s.value, '16'); same([s.getAttribute('min'), s.getAttribute('max'), s.getAttribute('step')], ['12', '36', '4']);
  assert.match(s.getAttribute('aria-label'), /Đường kính quả cầu Trái Đất, từ 12 đến 36 xăng-ti-mét.*Earth ball.*centimetres/);
  o.click(o.by('check-fit')); assert.equal(o.msg(), 'Con chọn một dự đoán trước đã.'); assert.doesNotMatch(o.w.svg(), /data-body="moon"/);
  SIZES.forEach((d) => {
    o.slide(d); assert.strictEqual(o.by('earth-slider'), s, 'the slider is never rebuilt'); assert.doesNotMatch(o.w.svg(), /data-body="moon"/); same(o.stats(), ['Trái Đất ' + d + ' cm']);
    o.room(d, 'ok'); const v = o.w.svg(), e = one(v, 'data-body', 'earth'), n = one(v, 'data-body', 'moon'), room = v.match(/<rect[^>]*data-role="room"[^>]*>/)[0];
    near(+H.attr(room, 'width') / 8, 28, 1e-9); near((n.x - e.x) / 28, d * DIST / 100, 0.06, d + ' cm'); near(2 * e.r / 28, d / 100, 1e-3); near(2 * n.r / 28, d * SIZE / 100, 1e-3);
    assert.equal(n.x <= +H.attr(room, 'x') + +H.attr(room, 'width'), fit(d) === 'fits'); assert.ok(o.stats().every((x) => !/\d\.\d|~/.test(x)));
  });
  same(o.stats('en'), ['Earth 36 cm', 'Moon about 9.8 cm', 'Distance about 10.9 m']);
});

test('step 2: three sizes with one that fits and one that does not; wrong sizes wait; seven wrong ones reopen all', () => {
  same(open().pick('step', 'room').room(12, 'ok').room(16, 'ok').room(20, 'ok').room(24, 'ok').done(), []);
  same(open().pick('step', 'room').room(28, 'ok').room(32, 'ok').room(36, 'ok').done(), []);
  same(open().pick('step', 'room').room(12, 'ok').room(32, 'ok').room(12, 'ok').done(), []);
  same(open().pick('step', 'room').room(12, 'ok').room(32, 'ok').room(20, 'ok').done(), ['test-sizes']);
  ['fits', 'overflow'].forEach((c) => { const o = open().pick('step', 'room'); for (let i = 0; i < 3; i++) SIZES.forEach((d) => o.room(d, c)); same(o.done(), [], 'always ' + c); });
  const o = open().pick('step', 'room').room(32, 'bad'); assert.equal(o.msg(), 'Con đoán vừa phòng 8 m, kết quả là vượt phòng 8 m. Con làm đúng một ca mới rồi hãy quay lại.');
  assert.equal(o.msg('en'), 'You predicted that it fits the 8 m room; the result is that it does not fit the 8 m room. Get a new case right, then come back.');
  o.click(o.by('reset')).room(32, 'ok').room(12, 'ok').room(16, 'ok'); same(o.done(), [], '32 cm was waiting'); o.room(32, 'ok'); same(o.done(), ['test-sizes']);
  const p = open().pick('step', 'room'); SIZES.slice(0, 6).forEach((d) => p.room(d, 'bad')); assert.match(p.msg(), /rồi hãy quay lại\.$/); p.room(36, 'bad'); assert.match(p.msg(), /thử lại tất cả các ca\.$/);
  same(p.room(12, 'ok').room(16, 'ok').room(36, 'ok').done(), ['test-sizes']);
});

test('the explore step can be done by its texts; buttons are built once and keep the focus', () => {
  const o = open(), before = o.w.buttons(); same(o.w.calls, [], 'mounting reports nothing'); o.ball(15, 'ok').ball(28, 'ok').pick('step', 'room').room(16, 'ok').room(24, 'ok').room(28, 'ok'); same(o.done(), TASKS);
  o.w.buttons().forEach((b, i) => assert.strictEqual(b, before[i]));
});

function states() {
  const out = [], o = open(), keep = () => out.push({ vi: o.w.says('vi'), en: o.w.says('en'), svg: o.w.svg() });
  [15, 20, 28].forEach((d, i) => { o.pick('earth-size', d); keep(); o.ball(d, i ? 'ok' : 'bad'); keep(); });
  o.pick('step', 'room'); SIZES.forEach((d, i) => { o.slide(d); keep(); o.room(d, i % 3 ? 'ok' : 'bad'); keep(); });
  return out;
}
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(steps); assert.equal(new Set(figs.map((f) => f[1])).size, 5); figs.forEach(([w, s]) => H.checkRule91Svg(s, w));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

test('wording: limits, balance, nothing seen before its question', () => {
  const two = Q['p6em-p6'].options[2].text; two.en = two.en.replace('twice', '2 times');   // a number written as a word
  H.checkQuestions(L, { 'p6em-w1': 0, 'p6em-p4': 0, 'p6em-p1': 0, 'p6em-p3': 0, 'p6em-p6': 0, 'p6em-p5': 0, 'p6em-a1': 0, 'p6em-a2': 0, 'p6em-a3': 0, 'p6em-a4': 0 });
  H.checkBalance(L);
  H.checkSeenBefore(L, states(), 'p6em-p1', null, /p6em-a2: "(quả cam|an orange).*already in widget/);   // the button names the orange; it never says it can stand for Earth
  steps.why.blocks[0].items.forEach((x) => assert.ok(H.wordCount(x.text.vi) <= 24, x.text.vi)); assert.ok(H.wordCount(steps.why.blocks[1].text.vi) <= 45);
  steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14)); assert.ok(H.wordCount(Q['p6em-w1'].prompt.vi) <= 35);
});

test('words for children: no "~", "≈" outside a calculation, no long dash, one word each for distance and ball', () => {
  const said = []; (function walk(v, k) { if (!v || typeof v !== 'object') return; if (typeof v.vi === 'string') { said.push(v); return; } Object.keys(v).forEach((x) => walk(v[x], x)); })(steps);
  states().forEach((s) => said.push(s));
  said.forEach((t) => { assert.doesNotMatch(t.vi + t.en, /~|—|1\s?:\s?1\b/, t.vi); assert.doesNotMatch(t.en, /\b(gap|sphere|spheres|unified)\b/i, t.en); assert.doesNotMatch(t.vi, /\d×|\d\.\d/, t.vi); });
  assert.match(steps.apply.mission.vi, /trong sân, không ra lòng đường/); assert.match(steps.apply.mission.en, /yard, never on the road/);
});

test('feedback for a wrong option never states the answer', () => {
  Object.values(Q).filter((q) => q.type === 'mcq').forEach((q) => { const r = q.options.find((o) => o.correct); q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(r.text[l])), q.id))); });
  [['p6em-w1', /90/], ['p6em-p4', /110/], ['p6em-p3', /660/], ['p6em-a2', /7,[45]/], ['p6em-a3', /2,6|1,3 giây/], ['p6em-a4', /2,7/], ['p6em-a1', /\b4 cm/]].forEach(([id, re]) => Q[id].options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi, re, id)));
});

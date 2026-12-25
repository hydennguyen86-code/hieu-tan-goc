'use strict';
/* m6-fraction-ops: đáp số tính lại từ số của đề; hình đếm và đo lại từ toạ độ; trò chơi chơi bằng bấm nút thật với js/svg.js và js/components.js của app. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');
const ID = 'm6-fraction-ops';

const PLACES = {"m6fo-c1":1,"m6fo-p1":0,"m6fo-p2":1,"m6fo-p3":1,"m6fo-p4":0,"m6fo-p5":0,"m6fo-p6":0,"m6fo-a1":0,"m6fo-a2":1};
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
var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** Sorted numbers of a text; "tháng 2" and "February" are the same month; "9 giờ" and "9:00", "10 giờ 17 phút" and "10:17" are the same time. */
function clocks(s) { return numbersIn(MONTHS.reduce(function (t, m, i) { return t.replace(new RegExp('\\b' + m + '\\b', 'g'), String(i + 1)); }, s).replace(/(\d+):00/g, '$1').replace(/(\d+):(\d\d)/g, '$1 h $2')).sort(function (a, b) { return a - b; }); }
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
const L = H.readLesson(), steps = L.steps, Q = H.questions(L), M = load({ lessons: [ID] }).KL.widgets[steps.explore.widget].model;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const chain = steps.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const tags = (svg, cls) => [...svg.matchAll(new RegExp('<(?:circle|rect|path|line)\\b[^>]*class="' + cls + '"[^>]*>', 'g'))].map((x) => x[0]);
const words = (svg) => H.svgWords(svg, 'vi').replace(/&lt;/g, '<');
const ok = (id, vi, en) => { assert.equal(H.right(Q[id], 'vi'), vi, id); assert.equal(H.right(Q[id], 'en'), en || vi, id); };
const sp = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
/** The picture host of the widget holds an <svg> string. */
const pic = (g) => g.role('picture').innerHTML;
const pick = (g, mode, id, value) => { g.press({ mode }); if (id) g.press({ case: id }); g.press({ guess: String(value) }); };

test('rule 91: every picture of the lesson fits, in VI, EN and VI+EN', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(steps); assert.ok(figs.length >= 11);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  figs.forEach(([where, svg]) => [...svg.matchAll(/<text\b([^>]*)>/g)].forEach((m) => { const en = / class="en"|^class="en"/.test(m[1]); assert.ok(+H.attr(m[1], 'font-size') >= (en ? 18 : 21), where); }));
  chain.forEach((it) => assert.notEqual(it.svg, steps.hook.figure.svg));
});

test('questions: one right option in its place, same numbers in VI and EN, balanced lengths, nothing seen before', () => {
  H.checkQuestions(read(L), PLACES);
  H.checkBalance(L);
  const all = JSON.stringify(L);
  assert.doesNotMatch(all, /\bHS\b|chuẩn không cần|kết nối tri thức|×|\bcomm\.|\bSub in\b/i);
  // feedback of a wrong option never prints the right one
  Object.values(Q).filter((q) => q.type === 'mcq').forEach((q) => q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.ok(!o.feedback[l].includes(H.right(q, l)), q.id + ' ' + l))));
  // the reveal is shown after any choice, so it praises nobody
  assert.doesNotMatch(steps.hook.reveal.vi + steps.hook.reveal.en, /Đúng rồi|\bRight\b/);
});

/** Fractions count as one number each ("2/3" is not 2 and 3), also when a picture writes them on two lines. */
function read(v) {
  const one = (n, d) => String(9000000 + 1000 * n + +d);
  return JSON.parse(JSON.stringify(v), (k, x) => typeof x !== 'string' ? x : x.replace(/>(\d+)<\/text>(<line[^>]*>)<text[^>]*>(\d+)<\/text>/g, (m, n, l, d) => '>' + one(n, d) + '</text>' + l).replace(/(?<!\d)(\d{1,2})\/(\d{1,3})(?!\d)/g, (m, n, d) => one(n, d)));
}

/** Cells of a class with their x and width. */
const cells = (svg, cls) => tags(svg, cls).map((t) => ({ x: +H.attr(t, 'x'), y: +H.attr(t, 'y'), w: +H.attr(t, 'width') }));
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 0.05, (msg || '') + ' ' + a + ' / ' + b);
/** Value of a "28/15 · 2/4 ..." text */
const F = (s) => { const m = s.match(/^(−?)(\d+)\/(\d+)/); return M.mul({ n: m[1] ? -1 : 1, d: 1 }, { n: +m[2], d: +m[3] }); };
const val = (f) => (f.n < 0 ? '−' : '') + Math.abs(f.n) + '/' + f.d;

test('ids, version, videos', () => {
  assert.equal(L.id, ID); assert.equal(L.version, 2); assert.equal(steps.hook.answer, 1);
  same(steps.explore.tasks.map((t) => t.id), ['same-denom', 'diff-denom', 'two-probs']);
  same(steps.review.cards.map((c) => c.id), [1, 2, 3, 4, 5, 6].map((i) => 'm6fo-r' + i));
  assert.ok(L.videos.filter((v) => v.kind === 'video' && v.verified && /^https:\/\/www\.youtube\.com\/watch\?v=/.test(v.url)).length >= 2);
});

test('model: the four operations, a part of a number, the number from its part', () => {
  same(M.add({ n: 1, d: 3 }, { n: 1, d: 2 }), { n: 5, d: 6 }); same(M.add({ n: -5, d: 6 }, { n: 7, d: 9 }), { n: -1, d: 18 });
  same(M.div({ n: -4, d: 5 }, { n: 2, d: 3 }), { n: -6, d: 5 }); same(M.mul({ n: 2, d: 3 }, { n: 1, d: 8 }), { n: 1, d: 12 }); same(M.mul({ n: 1, d: 12 }, { n: 6, d: 1 }), { n: 1, d: 2 });
  assert.equal(M.fractionOf({ n: 3, d: 4 }, 200), 150); assert.equal(M.wholeFrom({ n: 3, d: 5 }, 24), 40); assert.equal(M.wholeFrom({ n: 1, d: 4 }, 80000), 320000);
  assert.throws(() => M.div({ n: 1, d: 2 }, { n: 0, d: 3 })); assert.throws(() => M.wholeFrom({ n: 0, d: 3 }, 2));
  same(M.tasksDone({}), []); same(M.tasksDone({ triedSame: true, triedDiff: true, triedTwoProbs: true }), ['same-denom', 'diff-denom', 'two-probs']);
});

test('answers worked out again from the numbers of the questions', () => {
  const f = (n, d) => ({ n, d });
  assert.equal(steps.hook.options[1].text.vi, val(M.add(f(1, 3), f(1, 2))) + ' chiếc bánh'); assert.equal(steps.hook.options[0].text.vi, (1 + 1) + '/' + (3 + 2) + ' chiếc bánh');
  assert.doesNotMatch(L.summary.vi + L.summary.en + H.svgWords(steps.hook.figure.svg, 'vi') + steps.hook.figure.alt.vi, /5\/6|6 phần|2\/5/);
  const c1 = F(H.right(Q['m6fo-c1'], 'vi')); same(M.mul(c1, f(-3, 5)), f(1, 1)); Q['m6fo-c1'].options.filter((o) => !o.correct).forEach((o) => assert.notDeepEqual({ ...M.mul(F(o.text.vi), f(-3, 5)) }, f(1, 1)));
  ok('m6fo-p1', val(M.add(f(-5, 6), f(7, 9)))); assert.equal(Q['m6fo-p1'].options[1].text.vi, (-5 + 7) + '/' + (6 + 9));
  ok('m6fo-p2', val(M.div(f(-4, 5), f(2, 3)))); same(M.div(f(2, 3), f(-4, 5)), F(Q['m6fo-p2'].options[2].text.vi)); same(M.mul(f(-4, 5), f(2, 3)), f(-8, 15));
  assert.match(Q['m6fo-p3'].prompt.vi, /24 chậu.*3\/5/); ok('m6fo-p3', M.wholeFrom(f(3, 5), 24) + ' chậu hoa', '40 pots'); same(Q['m6fo-p3'].options.map((o) => parseInt(o.text.vi, 10)), [24 * 5, 40, 24 * 3]);
  [1, 5, 12].forEach((n) => same(M.div(f(n, 1), f(1, 4)), f(4 * n, 1))); ok('m6fo-p4', 'Thương gấp lên 4 lần', 'It is multiplied by 4');
  ok('m6fo-p5', val(M.add(M.mul(f(3, 7), f(5, 11)), M.mul(f(3, 7), f(6, 11))))); same(F('33/77'), f(3, 7));
  ok('m6fo-p6', M.fractionOf(f(75, 100), 200) + ' vé', '150 tickets'); assert.doesNotMatch(H.svgWords(Q['m6fo-p6'].figure.svg, 'vi') + Q['m6fo-p6'].prompt.vi, /3\/4|50 vé/);
  const read = M.fractionOf(f(2, 9), 135) + M.fractionOf(f(1, 3), 135); assert.equal(read, 75); ok('m6fo-a1', 135 - read + ' trang', '60 pages'); assert.equal((135 - 30) * 2 / 3, 70);
  ok('m6fo-a2', sp(M.wholeFrom(f(1, 4), 80000)) + ' đồng', '320 000 VND'); assert.equal(320000 * 3 / 4, 240000); assert.equal(80000 * 3 / 4 + 80000, 140000);
  assert.match(Q['m6fo-a3'].model.vi, /1\/12.*= 1\/2 \(cốc\)/); assert.doesNotMatch(JSON.stringify(Q['m6fo-a3'].points), /1\/2|1\/12/);
});

test('pictures: slices, cells and eggs counted, points measured', () => {
  const hook = steps.hook.figure.svg; assert.equal(tags(hook, 'cut').length, 3 + 2); assert.equal(tags(hook, 'eaten').length, 2);
  const R = [...hook.matchAll(/<circle[^>]*r="(\d+)"/g)].map((m) => +m[1]); assert.equal(new Set(R).size, 1); assert.equal(R.length, 2);
  // the eaten slices really are one third and one half of the circle
  same(tags(hook, 'eaten').map((t) => { const n = H.attr(t, 'd').match(/-?[\d.]+/g).map(Number), a = (i) => Math.atan2(n[i + 1] - n[1], n[i] - n[0]); return Math.round((((a(9) - a(2)) * 180 / Math.PI) % 360 + 360) % 360); }), [120, 180]);
  const add = chain[0].svg, half = cells(add, 'a'), quarter = cells(add, 'b');
  same(half.map((c) => c.w), [160, 80, 80]); same(quarter.map((c) => c.w), [80, 80]); assert.equal(cells(add, 'o').length, 1 + 3 + 1); near(quarter[1].x, half[2].x + 80);
  const p = [...chain[1].svg.matchAll(/class="pt" cx="(\d+)"/g)].map((m) => (+m[1] - 200) / 38); same(p, [-3, 3]);
  assert.equal(cells(chain[2].svg, 'both').length, 2 * 4); assert.equal(cells(chain[2].svg, 'both').length + cells(chain[2].svg, 'a').length + cells(chain[2].svg, 'o').length, 21);
  assert.equal(cells(chain[4].svg, 'third').length, 6); assert.equal(cells(chain[5].svg, 'a').length, 3); assert.equal(cells(chain[5].svg, 'b').length, 7);
  assert.equal(tags(chain[6].svg, 'hot').length, 2); assert.equal(tags(chain[6].svg, 'box').length, 3); assert.equal([...chain[6].svg.matchAll(/<ellipse/g)].length, 30); assert.equal([...chain[6].svg.matchAll(/<ellipse[^>]*#fdba74/g)].length, M.fractionOf({ n: 2, d: 5 }, 30));
  assert.equal([...chain[7].svg.matchAll(/class="egg"/g)].length, 10); assert.equal([...chain[7].svg.matchAll(/<ellipse/g)].length, M.wholeFrom({ n: 2, d: 3 }, 10));
  const t = Q['m6fo-p6'].figure.svg; assert.equal(cells(t, 'sold').length, 3); assert.equal(cells(t, 'left').length, 1);
});

/** Opens a case and guesses. */
function play(mode, c, v) { const g = H.mount(); pick(g, mode, c.id, v); return g; }
const wrongOf = (mode, c) => c.choices.find((v) => v !== M.answer(mode, c));

test('nothing seen before gives an answer away (figures, widget states, chain, earlier questions)', () => {
  const states = []; M.MODES.forEach((mode) => M.CASES[mode].forEach((c) => c.choices.forEach((v) => { const s = play(mode, c, v); states.push({ vi: s.says('vi') + ' ' + H.svgWords(pic(s), 'vi'), en: s.says('en') + ' ' + H.svgWords(pic(s), 'en') }); })));
  assert.equal(states.length, 16 + 16 + 12);
  // p5: 3/7 is the common factor and the brackets add up to 1, so it stands in the sum on purpose; p4: 1 and 1/4 stand in many sums
  H.checkSeenBefore(read(L), read(states), 'm6fo-a2', (scene, id) => id === 'm6fo-p4' && /^(widget state|chain)/.test(scene), /m6fo-p5 prints its own answer/);
  // no sum and no story of the widget is the data of a question or of the opening
  const each = [steps.hook.scenario, ...Object.values(Q).map((q) => q.prompt)].map((p) => p.vi), text = each.join(' ');
  ['same-denom', 'diff-denom'].forEach((m) => M.CASES[m].forEach((c) => each.forEach((p) => assert.ok(!(p.includes(c.a.join('/')) && p.includes(c.b.join('/'))), c.id))));
  M.CASES['two-probs'].forEach((c) => assert.ok(!H.numbersIn(text).includes(c.given) && !Object.values(Q).some((q) => q.options && H.numbersIn(H.right(q, 'vi')).includes(c.result)), c.id));
});

test('widget: sums are cut in their own parts first and in equal parts after the guess', () => {
  same(H.mount().calls, []);
  ['same-denom', 'diff-denom'].forEach((mode) => M.CASES[mode].forEach((c) => {
    const f = (x) => ({ n: x[0], d: x[1] }), right = M.answer(mode, c); same(F(right), M.add(f(c.a), f(c.b)), c.id);
    assert.equal(c.a[1] === c.b[1], mode === 'same-denom'); assert.equal(new Set(c.choices).size, 4);
    c.choices.forEach((v) => assert.equal(F(v).n * F(right).d === F(right).n * F(v).d, v === right, 'only one button has the right value: ' + c.id + ' ' + v));
    const g = H.mount(); g.press({ mode }); g.press({ case: c.id }); let s = pic(g); H.checkRule91Svg(s, c.id);
    same([cells(s, 'a').length, cells(s, 'b').length, cells(s, 'a').length + cells(s, 'b').length + cells(s, 'o').length], [c.a[0], c.b[0], c.a[1] + c.b[1]]); assert.ok(H.svgWords(s, 'vi').includes('= ?') && !tags(s, 'sum-a').length);
    g.press({ guess: right }); s = pic(g); H.checkRule91Svg(s, c.id + ' after'); const k = M.common(c);
    same([cells(s, 'a').length, cells(s, 'b').length, cells(s, 'sum-a').length + cells(s, 'sum-b').length], [k.a, k.b, k.sum]); assert.equal(tags(s, '(?:a|b|sum-a|sum-b|o)').length, 3 * k.d);
    // the coloured length never changes when the bar is cut again
    near(cells(s, 'a').length * cells(s, 'a')[0].w, 320 * c.a[0] / c.a[1]); near(cells(s, 'b').length * cells(s, 'b')[0].w, 320 * c.b[0] / c.b[1]);
    assert.match(g.role('msg').text('vi'), /^Đúng rồi!/); assert.ok(g.role('msg').text('vi').includes(right));
  }));
});

test('widget: the three drawings put the number on the whole, the part or one cell; the result fits the story', () => {
  M.CASES['two-probs'].forEach((c) => {
    const fr = { n: c.n, d: c.d }; assert.equal(c.result, c.kind === 'whole' ? M.fractionOf(fr, c.given) : M.wholeFrom(fr, c.given)); same([...c.draw].sort(), ['one', 'part', 'whole']);
    assert.ok(c.story.vi.includes(String(c.given)) && c.story.vi.includes(c.n + '/' + c.d) && c.story.en.includes(c.n + '/' + c.d) && c.fact.vi.includes(String(c.result)) && c.fact.en.includes(String(c.result)));
    const g = H.mount(); g.press({ mode: 'two-probs' }); g.press({ case: c.id }); let s = pic(g); H.checkRule91Svg(s, c.id);
    const len = (t) => { const n = H.attr(t, 'd').match(/[\d.]+/g).map(Number); return n[5] - n[0]; };
    const spans = tags(s, 'known'); assert.equal(spans.length, 3); spans.forEach((t, i) => { const cellsLong = { whole: c.d, part: c.n, one: 1 }[c.draw[i]]; near(len(t), 336 * cellsLong / c.d, c.id + i); });
    assert.ok(!H.svgWords(s, 'vi').includes(String(c.result))); assert.equal(M.answer('two-probs', c), 'ABC'[c.draw.indexOf(c.kind)]);
    g.press({ guess: M.answer('two-probs', c) }); s = pic(g); H.checkRule91Svg(s, c.id + ' after'); near(len(tags(s, 'known')[0]), 336 * (c.kind === 'whole' ? 1 : c.n / c.d)); near(len(tags(s, 'found')[0]), 336 * (c.kind === 'whole' ? c.n / c.d : 1));
    assert.ok(H.svgWords(s, 'vi').includes(c.given + (c.kind === 'whole' ? ' ·' : ' :'))); assert.ok(H.svgWords(s, 'vi').includes('= ' + c.result));
  });
});

test('widget: each task is played by its own text; a wrong guess locks its case', () => {
  let g = H.mount(); const of = (mode, id) => M.CASES[mode].find((c) => c.id === id), hit = (mode, id) => pick(g, mode, id, M.answer(mode, of(mode, id))), miss = (mode, id) => pick(g, mode, id, wrongOf(mode, of(mode, id)));
  miss('same-denom', 's1'); g.press({ mode: 'diff-denom' }); g.press({ mode: 'same-denom' }); g.press({ case: 's1' }); hit('same-denom', 's1'); assert.match(g.role('msg').text('vi'), /chưa đúng/); same(g.calls, []);
  hit('same-denom', 's2'); hit('same-denom', 's2'); same(g.calls, []); hit('same-denom', 's1'); same([...new Set(g.calls)], ['same-denom']);
  hit('diff-denom', 'd1'); assert.ok(!g.calls.includes('diff-denom')); hit('diff-denom', 'd4'); assert.ok(g.calls.includes('diff-denom'));
  // two stories of the same kind are not enough
  hit('two-probs', 'w1'); hit('two-probs', 'w2'); assert.ok(!g.calls.includes('two-probs')); assert.match(g.role('msg').text('vi'), /tìm chuyện hỏi cả số/); hit('two-probs', 'p2'); assert.ok(g.calls.includes('two-probs'));
  // everything missed: open again
  g = H.mount(); M.CASES['diff-denom'].forEach((c) => miss('diff-denom', c.id)); assert.match(g.role('msg').text('vi'), /đã mở lại/); hit('diff-denom', 'd1'); hit('diff-denom', 'd2'); same([...new Set(g.calls)], ['diff-denom']);
  // negative: counting stories instead of kinds is caught
  g = H.mount((s) => s.replace("mode === 'two-probs' ? c.kind : c.id", 'c.id')); hit('two-probs', 'w1'); hit('two-probs', 'w2'); assert.ok(g.calls.includes('two-probs'));
});


test('widget: no fixed rhythm of buttons finishes every task; one single button finishes none', () => {
  const rhythm = (choose) => { const s = M.createState(), done = []; M.MODES.forEach((mode) => { s.mode = mode; for (let i = 0; i < 40 && !M.tasksDone(s).includes(mode); i++) { const c = M.current(s); M.guess(s, c.choices[choose(i, c.choices.length)]); M.choose(s, M.nextIdx(s)); } if (M.tasksDone(s).includes(mode)) done.push(mode); }); return done; };
  for (let k = 0; k < 4; k++) {
    same(rhythm((i, n) => Math.min(k, n - 1)), [], 'always button ' + k);
    assert.ok(rhythm((i, n) => (i + k) % n).length < 3, 'left to right from ' + k);
    assert.ok(rhythm((i, n) => (((k - i) % n) + n) % n).length < 3, 'right to left from ' + k);
  }
  same(rhythm((i, n) => n - 1), [], 'always the last button');
});

test('widget: selected and result colours stay readable (contrast 4.5)', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8');
  const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const pairs = [...src.matchAll(/background:(#[0-9a-f]{6});color:(#[0-9a-f]{6})/g)]; assert.equal(pairs.length, 4);
  pairs.forEach((p) => { assert.ok(ratio(p[1], p[2]) >= 4.5, p[0]); assert.ok(ratio(p[1], '#334155') >= 4.5, 'EN line on ' + p[1]); });
  assert.ok(ratio('#dbeafe', '#ffffff') < 4.5, 'negative: white on light blue');
});

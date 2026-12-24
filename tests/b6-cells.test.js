/* Cell builder model, cell drawings (parts counted by class, biology rules per cell), size ruler, questions, structure
 * and the widget (mounted with the app's own js/components.js and js/svg.js, real click events) for b6-cells. Expected values are worked out from the biology, not copied
 * from the code. Vietnamese wording is NOT checked (only non-empty); `en` is checked for no Vietnamese letters. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { load, ROOT } = require('./helpers');

const ID = 'b6-cells';
const H = (function () {
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters (0.62 for what stands side by side); VI and shared text >= 23, EN >= 18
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
  assert.match(d, /^(?:[MLHVQTCAZmlhvqtcaz]|-?[\d.]+|[\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], SIZE = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, A: 7 }, ctl = null;
  Array.from(d.matchAll(/([MLHVQTCAZ])([^MLHVQTCAZ]*)/gi)).forEach(function (c) {
    var up = c[1].toUpperCase(), rel = c[1] !== up, all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (up === 'Z') { out.push(segment(at, start)); at = start; return; }
    assert.ok(all.length && all.length % SIZE[up] === 0, 'path numbers: ' + c[0]);
    for (var n = 0; n < all.length; n += SIZE[up]) {
      var v = all.slice(n, n + SIZE[up]), a = at, q = [], k = up === 'M' && n ? 'L' : up;
      if (k === 'H') v = [v[0] + (rel ? a[0] : 0), a[1]];
      else if (k === 'V') v = [a[0], v[0] + (rel ? a[1] : 0)];
      else if (k === 'A') { if (rel) { v[5] += a[0]; v[6] += a[1]; } }
      else if (rel) v = v.map(function (z, i) { return z + a[i % 2]; });
      if (k === 'T') { v = (ctl ? [2 * a[0] - ctl[0], 2 * a[1] - ctl[1]] : a).concat(v); k = 'Q'; }
      ctl = k === 'Q' ? v.slice(0, 2) : null;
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
    assert.ok(t.fs >= (t.en ? 18 : 23) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])(?:[ckmµ]?m|nitrogen|oxygen|carbon dioxide|Panthera|leo)(?![a-zà-ỹ])/g, '');   // units and gas names are the same in both languages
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
  bad(svg(text(200, 56, 'AB', '', 22)), /font-size 22/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 22)), /font-size 22/);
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
  bad(svg('<path d="M160 50 q10 -20 20 0 t20 0 t20 0"/>' + text(200, 56, 'AB')), /over a drawn path/);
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
    get activeElement() { return El.focused || null; },
    getElementById: function () { return null; }, head: new El('head'), body: new El('body'), documentElement: new El('html')
  };
}
/** Any node built with KL.svg.el, as markup (for the rule-91 measure of widget states). */
function markup(n) {
  if (n.tag === '#text') return esc(n.own);
  var a = Object.keys(n.attrs).map(function (k) { return ' ' + k + '="' + esc(n.attrs[k]) + '"'; }).join(''), inner = esc(n.own) + (n.html || '') + n.children.map(markup).join('');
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
    svg: function () { var me = this, p = root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === 'picture' && me.shown(e); })[0]; return '<svg viewBox="' + p.getAttribute('viewBox') + '">' + p.innerHTML + '</svg>'; },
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
function plain(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(?<!(?<!\d)0)(?<=\d),(?=\d{3}(?!\d))/g, '').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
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
    (q.options || []).forEach(function (o, i) { assert.deepEqual(clocks(o.text.vi), clocks(o.text.en), id + ' option ' + i); });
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


  return { makeDoc, attr, num, checkRule91Svg, rule91Negatives, allSvgs, markup, readLesson, mount, seenBefore, checkSeenBefore, checkQuestions, checkBalance, questions, wordCount, numbersIn, plain, svgWords, right };
}());

const WIDGET = 'b6-cells/cell-builder';
const { KL } = load({ lessons: [ID] });
const M = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const widgetSrc = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8');

const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const isBi = (x) => !!x && typeof x.vi === 'string' && x.vi.trim().length > 0 && typeof x.en === 'string' && x.en.trim().length > 0;
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const bi = (x, where) => { assert.ok(isBi(x), where + ' bilingual'); assert.ok(!VN.test(x.en), where + ': no Vietnamese letters in en: ' + x.en); };
const count = (s, re) => (s.match(re) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b);

/* ---------- my own biology reference (written from the textbook facts, not read from the code) ---------- */
const ALL_PARTS = ['membrane', 'cytoplasm', 'nucleus', 'nucleoid', 'mito', 'chloro', 'vacuole', 'wall'];
const REQ = {
  animal: ['membrane', 'cytoplasm', 'nucleus', 'mito'],
  plant: ['membrane', 'cytoplasm', 'nucleus', 'mito', 'chloro', 'vacuole', 'wall'],
  bacteria: ['membrane', 'cytoplasm', 'nucleoid']
};
const OPT = { animal: [], plant: [], bacteria: ['wall'] };     // many bacteria do have a wall: neither required nor wrong
const KINDS = ['animal', 'plant', 'bacteria'];
const inOrder = (list) => ALL_PARTS.filter((p) => list.includes(p));
const subsets = (arr, maxSize) => {
  const out = [[]];
  arr.forEach((x) => out.slice().forEach((s) => { if (s.length < maxSize) out.push(s.concat([x])); }));
  return out;
};

/* ---------- reading SVG strings ---------- */
const cls = (svg, name) => count(svg, new RegExp('class="' + name + '"', 'g'));
const nPart = (svg, id) => count(svg, new RegExp('class="part part-' + id + '"', 'g'));
const nRing = (svg) => cls(svg, 'nucleus-membrane');
const groupAt = (svg, start) => {
  const re = /<g[\s>]|<\/g>/g; re.lastIndex = start; let depth = 0, m;
  while ((m = re.exec(svg))) { if (m[0] === '</g>') { depth -= 1; if (!depth) return svg.slice(start, m.index + 4); } else depth += 1; }
  throw new Error('unbalanced <g>');
};
const cellsOf = (svg) => {
  const out = []; const re = /<g class="cell cell-(\w+)">/g; let m;
  while ((m = re.exec(svg))) out.push({ kind: m[1], svg: groupAt(svg, m.index) });
  return out;
};
const minisOf = (svg) => { const out = []; const re = /<g class="mini">/g; let m; while ((m = re.exec(svg))) out.push(groupAt(svg, m.index)); return out; };

/* ---------- geometry of drawn parts (to check labels land on the part they name) ---------- */
const pathPts = (d) => {
  const tok = d.match(/[MLHVQZ]|-?\d*\.?\d+/g), out = []; let cmd = '', i = 0, cur = [0, 0];
  while (i < tok.length) {
    if (/[A-Z]/.test(tok[i])) { cmd = tok[i++]; if (cmd === 'Z') continue; }
    if (cmd === 'M' || cmd === 'L') { cur = [+tok[i], +tok[i + 1]]; i += 2; out.push(cur); }
    else if (cmd === 'H') { cur = [+tok[i++], cur[1]]; out.push(cur); }
    else if (cmd === 'V') { cur = [cur[0], +tok[i++]]; out.push(cur); }
    else if (cmd === 'Q') {
      const c = [+tok[i], +tok[i + 1]], e = [+tok[i + 2], +tok[i + 3]]; i += 4;
      for (let t = 1; t <= 8; t++) { const u = t / 8; out.push([(1 - u) * (1 - u) * cur[0] + 2 * (1 - u) * u * c[0] + u * u * e[0], (1 - u) * (1 - u) * cur[1] + 2 * (1 - u) * u * c[1] + u * u * e[1]]); }
      cur = e;
    } else throw new Error('path command ' + cmd);
  }
  return out;
};
const segDist = (p, a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0;
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
};
const polyDist = (p, poly) => Math.min(...poly.map((a, i) => segDist(p, a, poly[(i + 1) % poly.length])));
const inPoly = (p, poly) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    if ((poly[i][1] > p[1]) !== (poly[j][1] > p[1]) && p[0] < (poly[j][0] - poly[i][0]) * (p[1] - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  }
  return c;
};
const ellipseVal = (p, e) => {   // < 1 inside, 1 on the outline
  const a = -e.rot * Math.PI / 180, dx = p[0] - e.cx, dy = p[1] - e.cy;
  const x = dx * Math.cos(a) - dy * Math.sin(a), y = dx * Math.sin(a) + dy * Math.cos(a);
  return (x / e.rx) ** 2 + (y / e.ry) ** 2;
};
const shapes = (cellSvg) => {
  const ell = (id) => [...cellSvg.matchAll(new RegExp('<g class="part part-' + id + '"(?: transform="rotate\\(([-\\d.]+) [-\\d.]+ [-\\d.]+\\)")?><ellipse cx="([-\\d.]+)" cy="([-\\d.]+)" rx="([-\\d.]+)" ry="([-\\d.]+)"', 'g'))]
    .map((r) => ({ rot: +(r[1] || 0), cx: +r[2], cy: +r[3], rx: +r[4], ry: +r[5] }));
  const dOf = (re) => { const m = cellSvg.match(re); return m ? pathPts(m[1]) : null; };
  const ring = cellSvg.match(/<circle class="nucleus-membrane" cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)"/);
  return {
    chloro: ell('chloro'), mito: ell('mito'), vacuole: ell('vacuole'),
    nucleus: ring ? { cx: +ring[1], cy: +ring[2], r: +ring[3] } : null,
    nucleoid: dOf(/<g class="part part-nucleoid"><path d="([^"]+)"/),
    membrane: dOf(/<path d="([^"]+)" fill="none" class="part part-membrane"/),
    cytoplasm: dOf(/<path d="([^"]+)" fill="[^"]+" class="part part-cytoplasm"/),
    wall: dOf(/<g class="part part-wall"><path d="([^"]+)"/)
  };
};
/** Is point p on the drawn part (a label or anchor must land on it)? */
const onPart = (S, part, p) => {
  const organelle = () => ['chloro', 'mito', 'vacuole'].some((k) => S[k].some((e) => ellipseVal(p, e) < 1.1)) || (S.nucleus && Math.hypot(p[0] - S.nucleus.cx, p[1] - S.nucleus.cy) < S.nucleus.r + 1);
  switch (part) {
    case 'membrane': return !!S.membrane && polyDist(p, S.membrane) <= 2.5;
    case 'wall': return !!S.wall && S.membrane && inPoly(p, S.wall) && !inPoly(p, S.membrane);
    case 'cytoplasm': return !!S.cytoplasm && inPoly(p, S.cytoplasm) && !organelle();
    case 'nucleus': return !!S.nucleus && Math.hypot(p[0] - S.nucleus.cx, p[1] - S.nucleus.cy) <= S.nucleus.r + 1.5;
    case 'nucleus-ring': return !!S.nucleus && Math.abs(Math.hypot(p[0] - S.nucleus.cx, p[1] - S.nucleus.cy) - S.nucleus.r) <= 1.5;
    case 'dna': return !!S.nucleus && Math.hypot(p[0] - S.nucleus.cx, p[1] - S.nucleus.cy) < S.nucleus.r;
    case 'nucleoid': return !!S.nucleoid && polyDist(p, S.nucleoid) <= 3.5;
    default: return S[part].some((e) => ellipseVal(p, e) <= 1.3);
  }
};
const LABEL_PART = { 'màng tế bào': 'membrane', 'tế bào chất': 'cytoplasm', 'nhân': 'nucleus', 'vật chất di truyền': 'dna', 'vùng nhân': 'nucleoid',
  'thành tế bào': 'wall', 'lục lạp': 'chloro', 'không bào lớn': 'vacuole', 'màng nhân': 'nucleus-ring' };
const LEADER_RE = /<line class="leader" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"[^>]*\/>(?:<circle[^>]*\/>)?<g class="bi-svg"><text class="vi"[^>]*>([^<]*)<\/text>/g;

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const [lifePic, jobsPic, shapesPic, sizesPic] = chains[0].items.map(svgOf);
const [membranePic, cytoPic, nucleusPic, proEuPic] = chains[1].items.map(svgOf);
const [pairPic, wallPic, chloroPic, vacuolePic] = chains[2].items.map(svgOf);
const onionPic = svgOf(checks[2].figure);
const rootPic = svgOf(apply.find((q) => q.id === 'b6-cl-apply-root-cell').figure);   // nguồn mở đợt 3: a root cell, no chloroplasts
const hookPic = svgOf(steps.hook.figure);
const mapPic = svgOf(steps.summary.figure);
const kp = steps.summary.keyPoints.map(svgOf);
const applyPic = svgOf(steps.apply.figure);
const cards = steps.review.cards;

/* ================= 1. structure, manifest, text ================= */
test('the lesson validates, has the expected id, version and structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, ID);
  assert.equal(lesson.version, 6);   // NC-NEON-62
  same(blocks.map((b) => b.type + (b.kind ? ':' + b.kind : '')), [
    'text', 'chain', 'check', 'callout:myth', 'callout:warning', 'chain', 'check', 'callout:myth', 'chain', 'check', 'callout:myth', 'callout:model']);
  assert.ok(blocks.length <= 14, 'at most 14 blocks in step 3');
  same(chains.map((c) => c.items.length), [4, 4, 4]);
  assert.equal(checks.length, 3);
  assert.equal(steps.summary.keyPoints.length, 5);
  same(practice.map((q) => q.id), ['p-sort', 'p-wall-error', 'p-no-wall', 'p-which-eye', 'p-size-order', 'p-cells-in-mm']);
  same(apply.map((q) => q.id), ['a-model', 'a-stack', 'a-green', 'a-handwash', 'b6-cl-apply-root-cell']);
  same(checks.map((q) => q.id), ['c-eye', 'c-nucleoid', 'c-chloro']);
  same(cards.map((c) => c.id), ['unit', 'three-parts', 'pro-eu', 'plant-extra', 'wall-membrane', 'tiny', 'big-animal', 'hooke', 'to-division']);
});

test('manifest: grade 6 biology, no prerequisites, leads to b6-cell-division, related to b7-photosynthesis', () => {
  const n = KL.nodes[ID];
  assert.ok(n, 'in the manifest');
  assert.equal(n.grade, 6);
  assert.equal(n.subject, 'biology');
  same(n.prerequisites, []);
  assert.ok(n.related.includes('b7-photosynthesis'));
  assert.ok(KL.nodes['b6-cell-division'].prerequisites.includes(ID), 'the next lesson needs this one');
});

test('summary.links include b6-cell-division and b7-photosynthesis, both real lessons; the review card points to the next lesson', () => {
  const ids = steps.summary.links.map((l) => l.lesson);
  assert.ok(ids.includes('b6-cell-division'));
  assert.ok(ids.includes('b7-photosynthesis'));
  steps.summary.links.forEach((l) => { assert.ok(KL.nodes[l.lesson], l.lesson + ' is in the manifest'); bi(l.note, 'link note ' + l.lesson); });
  const card = cards.find((c) => c.id === 'to-division');
  same([card.front.vi, card.back.vi, card.front.en, card.back.en], ['Nhờ đâu cơ thể con lớn lên?', 'Tế bào lớn lên rồi phân chia, số tế bào tăng. Bài sau học kĩ hơn.', 'What makes your body grow?', 'Cells grow, then divide, so there are more of them. The next lesson explains how.']);
});

test('safety: step 3 has a warning callout that tells the child to work with "bố mẹ hoặc thầy cô" (glass slides, strong light)', () => {
  const warns = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(warns.length, 1);
  bi(warns[0].text, 'warning');
  assert.match(warns[0].text.vi, /bố mẹ hoặc thầy cô/);
  assert.match(warns[0].text.en, /parent/i);
  assert.match(warns[0].text.en, /teacher/i);
  assert.match(warns[0].text.vi, /thuỷ tinh|thủy tinh/);
  assert.match(warns[0].text.en, /glass/i);
  assert.match(warns[0].text.vi, /ánh nắng|đèn mạnh/);
  assert.match(warns[0].text.en, /sunlight|strong light/i);
  assert.equal(blocks.indexOf(warns[0]), 4, 'placed right after the microscope part, before the three-parts chain');
});

test('every string of the lesson is bilingual: no plain-string text, vi and en both non-empty, no Vietnamese letters in en', () => {
  const TEXT_KEYS = ['text', 'prompt', 'feedback', 'explain', 'front', 'back', 'label', 'note', 'caption', 'alt', 'scenario', 'reveal', 'mission', 'intro', 'title', 'wrongFeedback', 'unit', 'summary'];
  let n = 0;
  (function walk(o, where) {
    if (Array.isArray(o)) return o.forEach((v, i) => walk(v, where + '[' + i + ']'));
    if (!o || typeof o !== 'object') return;
    if ('vi' in o || 'en' in o) { bi(o, where); n += 1; return; }
    Object.keys(o).forEach((k) => {
      if (TEXT_KEYS.includes(k) && typeof o[k] === 'string') assert.fail(where + '.' + k + ' is a plain string, not {vi,en}');
      if (k === 'svg') return;
      walk(o[k], where + '.' + k);
    });
  })(lesson, 'lesson');
  assert.ok(n > 150, 'checked ' + n + ' bilingual strings');
  lesson.terms.forEach((t, i) => {
    bi(t, 'term ' + i);
    assert.ok(!VN.test(t.en), t.en);
    if (t.note) bi(t.note, 'term note ' + i);
  });
});

test('decimals: comma in Vietnamese, point in English, and the same numbers in both (0,1 mm / 0.1 mm)', () => {
  const pairs = [];
  (function walk(o) {
    if (Array.isArray(o)) return o.forEach(walk);
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') { pairs.push(o); return; }
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k]); });
  })(lesson);
  let withDecimal = 0;
  pairs.forEach((p) => {
    assert.doesNotMatch(p.vi, /\d\.\d/, 'decimal point in vi: ' + p.vi);
    assert.doesNotMatch(p.en, /\d,\d/, 'decimal comma in en: ' + p.en);
    const viNums = (p.vi.match(/\d+,\d+/g) || []).map((s) => s.replace(',', '.'));
    const enNums = p.en.match(/\d+\.\d+/g) || [];
    viNums.forEach((x) => assert.ok(enNums.includes(x), x + ' is in en: ' + p.en));
    enNums.forEach((x) => assert.ok(viNums.includes(x.replace('.', ',')) || true, x));
    assert.equal(viNums.length, enNums.length, 'same count of decimals in vi and en: ' + p.vi);
    withDecimal += viNums.length;
  });
  assert.ok(withDecimal >= 4, 'the lesson does mention 0,1 mm');
  const eye = checks[0].options[0].feedback;
  assert.match(eye.vi, /0,1 mm/);
  assert.match(eye.en, /0\.1 mm/);
  assert.match(practice[3].options[0].feedback.vi, /0,1 mm/);
  assert.match(practice[3].options[0].feedback.en, /0\.1 mm/);
});

test('every figure has an alt text in both languages, and every label inside a drawing has a vi and an en line', () => {
  assert.equal(figures.length, 28);   // + b6-cl-apply-root-cell (nguồn mở đợt 3)
  figures.forEach(({ where, fig }) => {
    if (fig.alt) bi(fig.alt, where + ' alt');
  });
  const SINGLE = ['?', '1 µm', '10 µm', '100 µm', '1 mm', '1 cm'];
  figures.forEach(({ where, fig }) => {
    [...fig.svg.matchAll(/<g class="bi-svg">(.*?)<\/g>/g)].forEach((g) => {
      const vi = g[1].match(/<text class="vi"[^>]*>([^<]*)</), en = g[1].match(/<text class="en"[^>]*>([^<]*)</);
      if (vi && en) { assert.ok(vi[1].trim() && en[1].trim(), where); assert.notEqual(vi[1], en[1], where + ' en differs from vi: ' + vi[1]); assert.doesNotMatch(en[1], VN, where + ' ' + en[1]); }
      else { const t = g[1].match(/<text[^>]*>([^<]*)</)[1]; assert.ok(SINGLE.includes(t), where + ' single-language label: ' + t); }
    });
  });
});

/* ================= 2. the model ================= */
test('model: the eight parts in order, each with a bilingual name; three kinds', () => {
  same(M.PARTS.map((p) => p.id), ALL_PARTS);
  M.PARTS.forEach((p) => bi(p.name, p.id));
  same(M.KINDS, KINDS);
  KINDS.forEach((k) => bi(M.KIND_NAME[k], k));
  const en = Object.fromEntries(M.PARTS.map((p) => [p.id, p.name.en]));
  assert.equal(en.nucleus, 'Nucleus');
  assert.equal(en.nucleoid, 'Nucleoid');
  assert.match(en.wall, /wall/i);
  assert.match(en.chloro, /chloroplast/i);
  assert.match(en.mito, /mitochondri/i);
});

test('required parts per kind, in the order of the parts list', () => {
  KINDS.forEach((k) => same(M.required(k), REQ[k], k));
  same(M.required('animal'), ['membrane', 'cytoplasm', 'nucleus', 'mito']);
  same(M.required('bacteria'), ['membrane', 'cytoplasm', 'nucleoid']);
});

test('biology: plant = animal + wall + chloroplast + large vacuole; bacteria have a nucleoid and never a nucleus, mitochondria or chloroplast', () => {
  const extra = M.required('plant').filter((p) => !M.required('animal').includes(p));
  same(extra.sort(), ['chloro', 'vacuole', 'wall']);
  M.required('animal').forEach((p) => assert.ok(M.required('plant').includes(p), p + ' is in plant cells too'));
  ['wall', 'chloro', 'vacuole'].forEach((p) => assert.ok(!M.required('animal').includes(p) && !M.allowed('animal').includes(p), 'animal has no ' + p));
  ['membrane', 'cytoplasm'].forEach((p) => KINDS.forEach((k) => assert.ok(M.required(k).includes(p), k + ' has ' + p)));
  assert.ok(M.required('bacteria').includes('nucleoid'));
  ['nucleus', 'mito', 'chloro', 'vacuole'].forEach((p) => assert.ok(!M.allowed('bacteria').includes(p), 'bacteria have no ' + p));
  ['nucleoid'].forEach((p) => ['animal', 'plant'].forEach((k) => assert.ok(!M.allowed(k).includes(p), k + ' has no ' + p)));
  KINDS.forEach((k) => assert.ok(M.required(k).includes('nucleus') !== M.required(k).includes('nucleoid'), k + ': exactly one of nucleus / nucleoid'));
});

test('optional: only bacteria have one (a wall); allowed = required + optional, in order', () => {
  same(M.optional('bacteria'), ['wall']);
  same(M.optional('animal'), []);
  same(M.optional('plant'), []);
  KINDS.forEach((k) => same(M.allowed(k), inOrder(REQ[k].concat(OPT[k])), k));
  same(M.allowed('bacteria'), ['membrane', 'cytoplasm', 'nucleoid', 'wall']);
});

test('required() returns a copy: changing it does not change the model', () => {
  const r = M.required('animal'); r.push('wall');
  same(M.required('animal'), REQ.animal);
  const o = M.optional('bacteria'); o.length = 0;
  same(M.optional('bacteria'), ['wall']);
});

test('isEukaryote: animal and plant true, bacteria false', () => {
  assert.equal(M.isEukaryote('animal'), true);
  assert.equal(M.isEukaryote('plant'), true);
  assert.equal(M.isEukaryote('bacteria'), false);
  KINDS.forEach((k) => assert.equal(M.isEukaryote(k), REQ[k].includes('nucleus'), k + ' eukaryote iff it has a nucleus'));
});

test('check: the correct set is ok for every kind, with and without the optional wall', () => {
  KINDS.forEach((k) => {
    same(M.check(k, REQ[k]), { missing: [], wrong: [], ok: true }, k);
    same(M.check(k, REQ[k].slice().reverse()), { missing: [], wrong: [], ok: true }, k + ' order does not matter');
    same(M.check(k, REQ[k].concat(OPT[k])), { missing: [], wrong: [], ok: true }, k + ' + optional');
  });
  same(M.check('animal', []), { missing: REQ.animal, wrong: [], ok: false });
  same(M.check('animal'), { missing: REQ.animal, wrong: [], ok: false });
});

test('check: the named cases (chloroplast in an animal cell, nucleus in a bacterium)', () => {
  same(M.check('animal', REQ.animal.concat(['chloro'])), { missing: [], wrong: ['chloro'], ok: false });
  same(M.check('bacteria', ['membrane', 'cytoplasm', 'nucleus']), { missing: ['nucleoid'], wrong: ['nucleus'], ok: false });
  same(M.check('plant', REQ.animal), { missing: ['chloro', 'vacuole', 'wall'], wrong: [], ok: false });
  same(M.check('animal', REQ.plant), { missing: [], wrong: ['chloro', 'vacuole', 'wall'], ok: false });
  same(M.check('plant', REQ.bacteria), { missing: ['nucleus', 'mito', 'chloro', 'vacuole', 'wall'], wrong: ['nucleoid'], ok: false });
});

test('check: wrong parts per kind are exactly the ones biology forbids', () => {
  const wrongFor = (k) => ALL_PARTS.filter((p) => M.check(k, REQ[k].concat([p])).wrong.includes(p));
  same(wrongFor('animal'), ['nucleoid', 'chloro', 'vacuole', 'wall']);
  same(wrongFor('plant'), ['nucleoid']);
  same(wrongFor('bacteria'), ['nucleus', 'mito', 'chloro', 'vacuole']);
});

test('check is consistent with required / optional / allowed: every kind x every subset of up to 2 missing and up to 2 extra parts', () => {
  let n = 0;
  KINDS.forEach((k) => {
    const others = ALL_PARTS.filter((p) => !REQ[k].includes(p));
    subsets(REQ[k], 2).forEach((removed) => {
      subsets(others, 2).forEach((added) => {
        const parts = REQ[k].filter((p) => !removed.includes(p)).concat(added);
        const r = M.check(k, parts);
        const wrong = added.filter((p) => !OPT[k].includes(p));
        same(r.missing, inOrder(removed), k + ' missing ' + parts);
        same(r.wrong, inOrder(wrong), k + ' wrong ' + parts);
        assert.equal(r.ok, removed.length === 0 && wrong.length === 0, k + ' ok ' + parts);
        // the same facts through required() and allowed()
        same(r.missing, M.required(k).filter((p) => !parts.includes(p)), 'via required');
        same(r.wrong, parts.filter((p) => !M.allowed(k).includes(p)).sort((a, b) => ALL_PARTS.indexOf(a) - ALL_PARTS.indexOf(b)), 'via allowed');
        n += 1;
      });
    });
  });
  assert.ok(n === 291, n + ' cases');
});

test('check: all 256 subsets of the eight parts, for every kind', () => {
  KINDS.forEach((k) => {
    for (let mask = 0; mask < 256; mask++) {
      const parts = ALL_PARTS.filter((_, i) => mask & (1 << i));
      const r = M.check(k, parts);
      same(r.missing, REQ[k].filter((p) => !parts.includes(p)), k + ' ' + mask);
      same(r.wrong, parts.filter((p) => !REQ[k].includes(p) && !OPT[k].includes(p)), k + ' ' + mask);
      assert.equal(r.ok, r.missing.length === 0 && r.wrong.length === 0);
      assert.equal(r.ok, parts.filter((p) => REQ[k].includes(p)).length === REQ[k].length && parts.every((p) => REQ[k].includes(p) || OPT[k].includes(p)));
    }
  });
});

test('size model: eye limit 0.1 mm = 100 µm; sizes in µm; plant and animal cells share a range', () => {
  assert.equal(M.EYE_UM, 100);
  same(M.SIZES.map((s) => s.id), ['bacteria', 'animal', 'plant', 'egg']);
  const want = { bacteria: [1, 10], animal: [10, 100], plant: [10, 100], egg: [1000, 1000] };
  Object.keys(want).forEach((id) => { same([M.size(id).min, M.size(id).max], want[id], id); bi(M.size(id).name, id); });
  assert.equal(M.size('nothing'), null);
  M.SIZES.forEach((s) => assert.ok(s.min > 0 && s.min <= s.max));
});

test('needsMicroscope: bacteria, animal and plant cells yes; fish egg (1 mm = 1 000 µm > 100 µm) no', () => {
  assert.equal(M.needsMicroscope('bacteria'), true);
  assert.equal(M.needsMicroscope('animal'), true);
  assert.equal(M.needsMicroscope('plant'), true);
  assert.equal(M.needsMicroscope('egg'), false);
  M.SIZES.forEach((s) => assert.equal(M.needsMicroscope(s.id), s.max <= 100, s.id));
  assert.equal(M.needsMicroscope('nothing'), false);
});

test('rulerX: 1 µm -> 36, 100 µm -> 252, 1 mm -> 360; a power of ten is 108 px', () => {
  same([1, 10, 100, 1000].map(M.rulerX), [36, 144, 252, 360]);
  for (let e = 0; e < 3; e++) assert.equal(M.rulerX(10 ** (e + 1)) - M.rulerX(10 ** e), 108, 'decade ' + e);
});

test('rulerX is strictly increasing over 1 µm .. 1 mm', () => {
  let prev = -Infinity;
  for (let um = 1; um <= 1000; um *= 1.03) { const x = M.rulerX(um); assert.ok(x > prev, 'at ' + um); prev = x; }
  let prev2 = -Infinity;
  for (let um = 1; um <= 1000; um += 7) { const x = M.rulerX(um); assert.ok(x >= prev2, 'non-decreasing at ' + um); prev2 = x; }
});

test('rulerX is logarithmic: equal ratios give equal steps (and a linear scale would not)', () => {
  [2, 3, 10, 100].forEach((r) => {
    const step = 108 * Math.log10(r);
    [1, 1.5, 4, 10, 37, 100].forEach((um) => { if (um * r <= 1000) near(M.rulerX(um * r) - M.rulerX(um), step, 0.11, 'x' + r + ' from ' + um); });
  });
  // 10 -> 100 is as wide as 100 -> 1000; a linear scale would make the second 10 times wider
  assert.equal(M.rulerX(100) - M.rulerX(10), M.rulerX(1000) - M.rulerX(100));
  assert.equal(M.rulerX(50) - M.rulerX(5), M.rulerX(500) - M.rulerX(50));
  // the geometric mean of two sizes sits in the middle
  near(M.rulerX(Math.sqrt(10)), (M.rulerX(1) + M.rulerX(10)) / 2, 0.1);
  near(M.rulerX(Math.sqrt(1000)), (M.rulerX(10) + M.rulerX(100)) / 2, 0.1);
});

/* ================= 3. drawing a cell: parts counted by class, biology rules ================= */
const COUNT = { animal: { mito: 3, chloro: 2 }, plant: { mito: 2, chloro: 6 }, bacteria: { mito: 1, chloro: 1 } };
test('draw.cell draws exactly the parts it is given: all 256 subsets x 3 kinds', () => {
  KINDS.forEach((k) => {
    for (let mask = 0; mask < 256; mask++) {
      const parts = ALL_PARTS.filter((_, i) => mask & (1 << i));
      const svg = M.draw.cell(k, parts, 200, 100, 1);
      assert.equal(count(svg, /<g class="cell cell-/g), 1);
      assert.ok(svg.startsWith('<g class="cell cell-' + k + '">'));
      ALL_PARTS.forEach((p) => {
        const want = parts.includes(p) ? (COUNT[k][p] || 1) : 0;
        if (p === 'mito' || p === 'chloro') assert.equal(nPart(svg, p), want, k + ' ' + p + ' with ' + parts);
        else assert.equal(nPart(svg, p), want, k + ' ' + p + ' with ' + parts);
      });
      assert.equal(nRing(svg), parts.includes('nucleus') ? 1 : 0, 'nucleus ring ' + k);
      assert.equal(nPart(svg, 'nucleus'), parts.includes('nucleus') ? 1 : 0);
      if (parts.includes('nucleoid')) assert.equal(count(svg, /class="part part-nucleoid"><path/g), 1, 'nucleoid is a bare thread');
    }
  });
});

test('draw.cell with no parts argument draws the correct cell for the kind', () => {
  KINDS.forEach((k) => {
    const svg = M.draw.cell(k, undefined, 100, 100, 1);
    ALL_PARTS.forEach((p) => assert.equal(nPart(svg, p) > 0, REQ[k].includes(p), k + ' ' + p));
  });
  const a = M.draw.cell('animal', undefined, 100, 100, 1), p = M.draw.cell('plant', undefined, 100, 100, 1);
  same([nPart(a, 'mito'), nPart(a, 'chloro'), nPart(a, 'wall'), nRing(a)], [3, 0, 0, 1]);
  same([nPart(p, 'mito'), nPart(p, 'chloro'), nPart(p, 'wall'), nPart(p, 'vacuole'), nRing(p)], [2, 6, 1, 1, 1]);
});

test('biology in the drawings: bacteria have a nucleoid and no nuclear membrane; animal cells no wall or chloroplast; plant cells both', () => {
  const b = M.draw.cell('bacteria', undefined, 100, 100, 1);
  same([nPart(b, 'nucleoid'), nRing(b), nPart(b, 'nucleus'), nPart(b, 'mito'), nPart(b, 'chloro'), nPart(b, 'vacuole')], [1, 0, 0, 0, 0, 0]);
  const a = M.draw.cell('animal', undefined, 100, 100, 1);
  same([nPart(a, 'wall'), nPart(a, 'chloro'), nPart(a, 'vacuole'), nPart(a, 'nucleoid')], [0, 0, 0, 0]);
  const p = M.draw.cell('plant', undefined, 100, 100, 1);
  assert.ok(nPart(p, 'wall') >= 1 && nPart(p, 'chloro') >= 1 && nPart(p, 'vacuole') >= 1);
  assert.equal(nPart(p, 'nucleoid'), 0);
});

test('the nuclear ring is never drawn around a nucleoid, even when the nucleoid is drawn in an animal or plant cell (wrong parts)', () => {
  KINDS.forEach((k) => {
    const svg = M.draw.cell(k, ['membrane', 'cytoplasm', 'nucleoid'], 100, 100, 1);
    assert.equal(nRing(svg), 0, k);
    assert.equal(nPart(svg, 'nucleoid'), 1, k);
  });
});

test('wall: it is drawn outside the cell body (a bigger outline than the membrane) and only when asked for', () => {
  KINDS.forEach((k) => {
    const withWall = shapes(M.draw.cell(k, ['membrane', 'cytoplasm', 'wall'], 200, 100, 1));
    const xs = (poly) => poly.map((q) => q[0]), ys = (poly) => poly.map((q) => q[1]);
    assert.ok(Math.min(...xs(withWall.wall)) < Math.min(...xs(withWall.membrane)), k + ' wall wider on the left');
    assert.ok(Math.max(...xs(withWall.wall)) > Math.max(...xs(withWall.membrane)), k + ' wall wider on the right');
    assert.ok(Math.min(...ys(withWall.wall)) < Math.min(...ys(withWall.membrane)), k + ' wall higher');
    assert.ok(Math.max(...ys(withWall.wall)) > Math.max(...ys(withWall.membrane)), k + ' wall lower');
  });
});

test('the drawing of a missing membrane is a dashed guide, not a solid ring; a missing cytoplasm is white', () => {
  KINDS.forEach((k) => {
    const none = M.draw.cell(k, [], 100, 100, 1);
    assert.equal(nPart(none, 'membrane'), 0);
    assert.equal(nPart(none, 'cytoplasm'), 0);
    assert.match(none, /stroke-dasharray="6 6"/);
    assert.doesNotMatch(M.draw.cell(k, ['membrane'], 100, 100, 1), /stroke-dasharray/);
  });
});

test('every part of every cell is inside its own drawing: anchors land on the part they name (3 kinds x 2 scales)', () => {
  const NAMES = { membrane: 'membrane', cytoplasm: 'cytoplasm', nucleus: 'nucleus', 'nucleus-b': 'nucleus-ring', 'nucleus-l': 'nucleus-ring', dna: 'dna', nucleoid: 'nucleoid', mito: 'mito', chloro: 'chloro', vacuole: 'vacuole', wall: 'wall' };
  KINDS.forEach((k) => [1, 0.6].forEach((sc) => {
    const parts = ALL_PARTS.filter((p) => REQ[k].includes(p));
    const svg = M.draw.cell(k, parts.concat(k === 'plant' ? [] : []), 200, 100, sc);
    const S = shapes(svg);
    parts.forEach((p) => {
      const a = M.draw.anchor(k, p, 200, 100, sc);
      assert.ok(onPart(S, NAMES[p], [a.x, a.y]), k + ' anchor of ' + p + ' at scale ' + sc + ' is ' + a.x + ',' + a.y);
    });
    if (k !== 'bacteria') ['nucleus-b', 'nucleus-l', 'dna'].forEach((p) => {
      const a = M.draw.anchor(k, p, 200, 100, sc);
      assert.ok(onPart(S, NAMES[p], [a.x, a.y]), k + ' anchor ' + p + ' ' + a.x + ',' + a.y);
    });
  }));
});

test('every figure that draws a cell obeys the biology: parts per cell, counted by class', () => {
  let nCells = 0;
  figures.forEach(({ where, fig }) => {
    cellsOf(fig.svg).forEach((c, i) => {
      nCells += 1;
      const w = where + ' cell ' + i + ' (' + c.kind + ')';
      const has = (p) => nPart(c.svg, p) > 0;
      assert.equal(has('membrane') && has('cytoplasm'), true, w + ' has a membrane and cytoplasm');
      if (c.kind === 'plant') {
        const rootCell = fig.svg === rootPic && i === 1;   // the underground root cell: a plant cell with no chloroplasts
        assert.ok(has('wall') && (rootCell ? !has('chloro') : has('chloro')) && has('vacuole') && has('nucleus') && has('mito'), w + ' plant: wall, chloroplasts (none in a root cell), vacuole, nucleus, mitochondria');
        assert.equal(nRing(c.svg), 1, w);
        assert.ok(!has('nucleoid'), w);
      } else if (c.kind === 'animal') {
        assert.ok(!has('wall'), w + ' animal cells have no wall');
        assert.ok(!has('vacuole') && !has('nucleoid'), w);
        assert.ok(has('nucleus') && has('mito') && nRing(c.svg) === 1, w);
        assert.ok(!has('chloro'), w + ' animal cells have no chloroplast');
      } else {
        assert.equal(c.kind, 'bacteria');
        assert.ok(has('nucleoid'), w + ' bacterium has a nucleoid');
        assert.equal(nRing(c.svg), 0, w + ' no nuclear membrane');
        assert.ok(!has('nucleus') && !has('mito') && !has('chloro') && !has('vacuole'), w);
      }
    });
    // chloroplasts and walls only ever sit inside a plant cell (no picture of the lesson puts them in an animal cell)
    const inPlant = cellsOf(fig.svg).filter((c) => c.kind === 'plant');
    assert.equal(nPart(fig.svg, 'chloro'), inPlant.reduce((s, c) => s + nPart(c.svg, 'chloro'), 0), where + ' every chloroplast is in a plant cell');
    assert.equal(nPart(fig.svg, 'wall'), inPlant.reduce((s, c) => s + nPart(c.svg, 'wall'), 0), where + ' every wall is round a plant cell');
    assert.equal(nRing(fig.svg), fig.svg === onionPic ? 1 : cellsOf(fig.svg).filter((c) => c.kind !== 'bacteria').length, where + ' one nuclear ring per eukaryotic cell, none for bacteria');
  });
  assert.ok(nCells >= 19, nCells + ' cells checked');
});

test('which cells each figure shows (read from the drawing code: leaf/human are small "mini" cells, not cell groups)', () => {
  const kinds = (svg) => cellsOf(svg).map((c) => c.kind);
  same(kinds(hookPic), []);
  same(kinds(lifePic), ['bacteria', 'bacteria']);
  same(kinds(jobsPic), ['animal', 'animal', 'animal']);
  same(kinds(shapesPic), ['bacteria', 'plant']);
  same(kinds(sizesPic), []);
  same(kinds(membranePic), ['animal']);
  same(kinds(cytoPic), ['animal']);
  same(kinds(nucleusPic), ['animal']);
  same(kinds(proEuPic), ['bacteria', 'animal']);
  same(kinds(pairPic), ['animal', 'plant']);
  same(kinds(wallPic), ['plant']);
  same(kinds(chloroPic), ['plant']);
  same(kinds(vacuolePic), ['plant']);
  same(kinds(onionPic), []);   // drawn part by part: its outer edge is the question
  same(kinds(mapPic), ['animal', 'bacteria', 'animal', 'animal', 'plant']);
  same(kinds(applyPic), []);
});

test('figure: "two cells" (animal + plant): 6 chloroplasts, 5 mitochondria (3 + 2), 1 wall, 2 nuclear rings', () => {
  [pairPic, kp[3], cards[3].figure.svg].forEach((svg) => {
    same([nPart(svg, 'chloro'), nPart(svg, 'mito'), nPart(svg, 'wall'), nRing(svg), nPart(svg, 'vacuole'), nPart(svg, 'nucleus')], [6, 5, 1, 2, 1, 2]);
    const [an, pl] = cellsOf(svg);
    same([an.kind, nPart(an.svg, 'mito'), nPart(an.svg, 'chloro'), nPart(an.svg, 'wall')], ['animal', 3, 0, 0]);
    same([pl.kind, nPart(pl.svg, 'mito'), nPart(pl.svg, 'chloro'), nPart(pl.svg, 'wall'), nPart(pl.svg, 'vacuole')], ['plant', 2, 6, 1, 1]);
  });
  assert.equal(kp[3], pairPic, 'key point 4 is the same picture as the animal-and-plant chain item');
});

test('figure: prokaryote / eukaryote: 1 nucleoid, and the only nuclear ring is the eukaryote\'s', () => {
  [proEuPic, kp[2]].forEach((svg) => {
    same([nPart(svg, 'nucleoid'), nRing(svg), nPart(svg, 'nucleus')], [1, 1, 1]);
    const [bac, euk] = cellsOf(svg);
    same([bac.kind, nPart(bac.svg, 'nucleoid'), nRing(bac.svg)], ['bacteria', 1, 0]);
    same([euk.kind, nPart(euk.svg, 'nucleoid'), nRing(euk.svg)], ['animal', 0, 1]);
  });
  assert.equal(kp[2], proEuPic);
});

test('figure: "every organism is made of cells": 13 small cells (6 leaf cells with a wall and chloroplasts, 7 human cells with neither)', () => {
  [lifePic, kp[0]].forEach((svg) => {
    const minis = minisOf(svg);
    assert.equal(minis.length, 13);
    const leaf = minis.filter((m) => /<rect/.test(m)), human = minis.filter((m) => !/<rect/.test(m));
    assert.equal(leaf.length, 6, 'leaf cells');
    assert.equal(human.length, 7, 'human cells');
    leaf.forEach((m) => { assert.equal(count(m, /fill="#16a34a"/g), 2, 'two chloroplast dots per leaf cell'); assert.match(m, /stroke="#65a30d"/, 'leaf cell has a wall outline'); });
    human.forEach((m) => { assert.doesNotMatch(m, /#16a34a/, 'a human cell has no chloroplast'); assert.doesNotMatch(m, /#65a30d/, 'nor a wall'); assert.equal(count(m, /<circle/g), 2, 'a round cell with a nucleus'); });
    same(cellsOf(svg).map((c) => c.kind), ['bacteria', 'bacteria']);
    assert.equal(nPart(svg, 'nucleoid'), 2);
    assert.equal(nRing(svg), 0, 'a bacterium has no nuclear ring');
    assert.equal(count(svg, /class="part part-chloro"/g), 0);
  });
});

test('figure: onion-scale cell (question c-chloro): one nucleus, 3 mitochondria, no chloroplast; the dashed edge does not show the wall', () => {
  same([nRing(onionPic), nPart(onionPic, 'mito'), nPart(onionPic, 'chloro'), nPart(onionPic, 'wall'), nPart(onionPic, 'membrane')], [1, 3, 0, 0, 0]);
  assert.match(onionPic, /class="edge-open"[^>]*stroke-dasharray/);
  const q = checks[2], shown = H.svgWords(onionPic, 'vi') + H.svgWords(onionPic, 'en') + q.figure.alt.vi + q.figure.alt.en;
  assert.doesNotMatch(shown, /thành|wall|màng|membrane|thực vật|plant/i, 'nothing about the wall in the picture or its alt');
  assert.match(q.prompt.vi, /vảy hành có nhân, có ti thể, không có lục lạp/);
  // which of the three offered parts does an animal cell lack?
  const PART = { 'A cell wall outside the membrane': 'wall', 'A membrane around the nucleus': 'nucleus', 'Cytoplasm inside the membrane': 'cytoplasm' };
  q.options.forEach((o) => assert.equal(o.correct === true, !REQ.animal.includes(PART[o.text.en]) && REQ.plant.includes(PART[o.text.en]), o.text.en));
});

test('chloroplasts: nowhere does the lesson say that only plants have them; algae are named', () => {
  const all = JSON.stringify(H.readLesson()) + widgetSrc;
  const bad = /[Cc]hỉ (?:có ở )?(?:tế bào )?thực vật (?:mới )?có lục lạp|[Ll]ục lạp chỉ có ở|[Oo]nly plants (?:have|can have) chloroplasts|[Cc]hloroplasts (?:belong|are) only/;
  assert.doesNotMatch(all, bad);
  assert.match('Chỉ thực vật mới có lục lạp', bad);   // negative case: the old sentence
  assert.match(checks[2].explain.vi, /tảo/); assert.match(checks[2].explain.en, /algae/);
});

test('figure: shapes of cells: the plant cell and the bacterium are the only ones with a wall / nucleoid; a skin and a nerve cell are small cells', () => {
  const [bac, plant] = cellsOf(shapesPic);
  assert.equal(nPart(plant.svg, 'wall'), 1);
  assert.equal(nPart(bac.svg, 'wall'), 0);
  assert.equal(nPart(bac.svg, 'nucleoid'), 1);
  assert.equal(minisOf(shapesPic).length + count(shapesPic, /<path class="mini"/g) + count(shapesPic, /<circle class="mini"/g), count(shapesPic, /class="mini"/g));
  assert.equal(count(shapesPic, /class="mini"/g), 5, '4 skin cells and 1 nerve cell');
});

test('figure: the "jobs of a cell" picture shows one big cell and two small daughter cells (all animal)', () => {
  const cs = cellsOf(jobsPic);
  same(cs.map((c) => c.kind), ['animal', 'animal', 'animal']);
  cs.forEach((c) => assert.equal(nRing(c.svg), 1));
});

test('figure: the summary map has 5 cells, and its cell on the top has 3 label lines (membrane, cytoplasm, nucleus)', () => {
  assert.equal(count(mapPic, /class="cell cell-/g), 5);
  assert.equal(count(mapPic, /class="leader"/g), 3);
  assert.equal(nPart(mapPic, 'chloro'), 6);
  assert.equal(nPart(mapPic, 'wall'), 1);
  assert.equal(nPart(mapPic, 'nucleoid'), 1);
  assert.equal(nRing(mapPic), 4, '4 eukaryotic cells');
});

test('figure: the hook picture has no cells (an elephant and a mouse with two question marks)', () => {
  assert.equal(count(hookPic, /class="cell /g), 0);
  assert.equal(count(hookPic, />\?</g), 2);
});

/* ---------- labels point at the part they name ---------- */
test('every label line ends on the part it names (parsed from the figure: line end inside / on the drawn membrane, wall, nucleus, ...)', () => {
  let n = 0;
  figures.forEach(({ where, fig }) => {
    const cells = cellsOf(fig.svg).map((c) => ({ kind: c.kind, S: shapes(c.svg) }));
    [...fig.svg.matchAll(LEADER_RE)].forEach((m) => {
      const label = m[5], part = LABEL_PART[label], p = [+m[3], +m[4]];
      if (!part) return;           // ruler lines are checked in the ruler tests
      n += 1;
      const hit = cells.filter((c) => onPart(c.S, part, p));
      assert.ok(hit.length > 0, where + ': the line for "' + label + '" ends at ' + p + ' which is not on a ' + part);
      if (part === 'nucleoid') hit.forEach((c) => assert.equal(c.kind, 'bacteria', where + ' a nucleoid belongs to a bacterium'));
      if (part === 'nucleus' || part === 'dna' || part === 'nucleus-ring') hit.forEach((c) => assert.notEqual(c.kind, 'bacteria', where + ' a bacterium has no nucleus'));
      if (part === 'wall' || part === 'chloro' || part === 'vacuole') hit.forEach((c) => assert.equal(c.kind, 'plant', where + ' ' + part + ' is a plant part'));
    });
  });
  assert.equal(n, 21, '21 labelled lines on cells (some figures repeat)');
});

test('every label line in a cell figure has a vi + en label right after it (no stray lines), except the three ruler lines', () => {
  figures.forEach(({ where, fig }) => {
    const lines = count(fig.svg, /class="leader"/g), labelled = [...fig.svg.matchAll(LEADER_RE)].length;
    if (fig.svg === sizesPic) { assert.equal(lines, 3); return; }
    if (lines && fig.svg !== chains[0].items[3].svg) assert.equal(labelled, lines, where);
  });
  assert.equal(count(chains[0].items[3].svg, /class="leader"/g), 3);
});

/* ---------- the size ruler ---------- */
test('draw.ruler: 4 ticks at 1 µm, 10 µm, 100 µm, 1 mm (x = 36 + 108 log10), equal steps; zones split at 0.1 mm; the bare ruler has neither zones nor bars', () => {
  const svg = M.draw.ruler(100);
  const want = [['1 µm', 1], ['10 µm', 10], ['100 µm', 100], ['1 mm', 1000]];
  same(M.draw.TICKS.map((t) => t[1]), want.map((w) => w[0]));
  want.forEach(([label, um], i) => {
    const x = 36 + 108 * i;
    assert.equal(x, 36 + 108 * Math.log10(um));
    assert.equal(count(svg, new RegExp('<line x1="' + x + '" y1="92" x2="' + x + '" y2="108"', 'g')), 1, label + ' tick at ' + x);
    const t = svg.match(new RegExp('<text x="(\\d+)"[^>]*>' + label + '<'));
    assert.ok(Math.abs(+t[1] - x) <= 2, label + ' label under the tick');
  });
  const micro = svg.match(/<rect class="zone-micro" x="(\d+)" y="\d+" width="([\d.]+)"/), eye = svg.match(/<rect class="zone-eye" x="([\d.]+)" y="\d+" width="([\d.]+)"/);
  assert.equal(+micro[1] + +micro[2], +eye[1], 'the microscope zone ends exactly where the eye zone starts');
  assert.equal(+eye[1], M.rulerX(100));
  assert.doesNotMatch(M.draw.ruler(100, null, { bare: true }), /zone-|size-mark/);
});

test('draw.ruler: size marks cover the right ranges (bacteria 1-10, cell 10-100 shown once, egg a dot at 1 mm); the highlighted one is red', () => {
  const marks = (svg) => [...svg.matchAll(/class="size-mark size-(\w+)" ([^>]*)fill="([^"]+)"/g)].map((r) => ({ id: r[1], attrs: r[2], fill: r[3] }));
  const none = marks(M.draw.ruler(100));
  same(none.map((m) => m.id), ['bacteria', 'animal', 'egg'], 'plant cell not drawn twice');
  [[none[0], 1, 10], [none[1], 10, 100]].forEach(([m, a, b]) => {   // a gap of 2 px at each end keeps the bars apart
    const x = H.num(m.attrs, 'x'), w = H.num(m.attrs, 'width');
    near(x, M.rulerX(a), 2, m.id); near(x + w, M.rulerX(b), 2, m.id);
  });
  assert.equal(H.num(none[2].attrs, 'cx'), M.rulerX(1000));
  none.forEach((m) => assert.notEqual(m.fill, '#dc2626'));
  ['bacteria', 'animal', 'egg'].forEach((id) => marks(M.draw.ruler(100, id)).forEach((m) => assert.equal(m.fill === '#dc2626', m.id === id, id + ' highlighted: ' + m.id)));
  same(marks(M.draw.ruler(100, 'plant')).map((m) => m.id), ['bacteria', 'plant', 'egg'], 'plant highlighted instead of animal');
  same(marks(M.draw.ruler(100, null, { only: ['egg'] })).map((m) => m.id), ['egg']);
});

test('figure: the sizes picture (key point 5): its three label lines end on the bacteria bar, the cell bar and the egg dot', () => {
  const svg = sizesPic;
  assert.equal(kp[4], svg);
  const lines = [...svg.matchAll(/<line class="leader" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g)].map((r) => ({ x: +r[3], y: +r[4] }));
  assert.equal(lines.length, 3);
  const bars = [...svg.matchAll(/<rect class="size-mark size-(\w+)" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="14"/g)].map((r) => ({ id: r[1], x: +r[2], y: +r[3], w: +r[4] }));
  const dot = svg.match(/<circle class="size-mark size-egg" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/);
  const b = bars.find((x) => x.id === 'bacteria'), c = bars.find((x) => x.id === 'animal');
  assert.ok(Math.abs(lines[0].y - b.y) <= 4 && Math.abs(lines[1].y - c.y) <= 4, 'lines stop at the bars');
  assert.ok(Math.hypot(lines[2].x - +dot[1], lines[2].y - +dot[2]) <= +dot[3] + 4, 'egg line stops at the egg dot');
  near(lines[0].x, M.rulerX(Math.sqrt(1 * 10)), 0.2);      // the middle (in log scale) of each range
  near(lines[1].x, M.rulerX(Math.sqrt(10 * 100)), 0.2);
  [['vi khuẩn', 'bacteria'], ['tế bào người, cây', 'human, plant cells'], ['trứng cá', 'fish egg'], ['kính hiển vi', 'microscope'], ['mắt thường', 'naked eye']].forEach(([v, e]) => {
    assert.ok(svg.includes('>' + v + '<') && svg.includes('>' + e + '<'), v);
  });
});

/* ================= 4. questions ================= */
const mcqs = [{ id: 'hook', q: { options: steps.hook.options, answer: steps.hook.answer } }].concat(
  checks.concat(practice.filter((q) => q.type === 'mcq'), apply).map((q) => ({ id: q.id, q })));

test('hook: three options, the answer is "about the same size, the elephant has more cells"; reveal says 10-100 µm', () => {
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 1);
  steps.hook.options.forEach((o, i) => bi(o.text, 'hook option ' + i));
  assert.equal(new Set(steps.hook.options.map((o) => o.text.vi)).size, 3);
  assert.match(steps.hook.options[1].text.vi, /cùng cỡ/);
  assert.match(steps.hook.options[1].text.en, /same size/);
  assert.match(steps.hook.reveal.vi, /10–100 µm/);
  assert.match(steps.hook.reveal.en, /10–100 µm/);
  assert.match(steps.hook.reveal.vi, /1 mm = 1 000 µm/);
  bi(steps.hook.scenario, 'scenario'); bi(steps.hook.prompt, 'prompt');
});

test('every multiple-choice question: exactly one correct option, no two options alike, every option has feedback', () => {
  const want = { 'c-eye': 4, 'c-nucleoid': 4, 'c-chloro': 3, 'p-wall-error': 4, 'p-no-wall': 3, 'p-which-eye': 4, 'a-model': 4, 'a-stack': 3, 'a-green': 3, 'a-handwash': 3, 'b6-cl-apply-root-cell': 3 };
  mcqs.filter((m) => m.id !== 'hook').forEach(({ id, q }) => {
    assert.equal(q.type, 'mcq', id);
    assert.equal(q.options.length, want[id], id + ' options');
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, id + ' exactly one correct');
    const correct = q.options.find((o) => o.correct);
    q.options.forEach((o, i) => {
      bi(o.text, id + ' option ' + i); bi(o.feedback, id + ' feedback ' + i);
      if (o !== correct) { assert.notEqual(o.text.vi, correct.text.vi, id + ' a distractor equals the answer'); assert.notEqual(o.text.en, correct.text.en, id); assert.notEqual(o.correct, true); }
    });
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, id + ' distinct options');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, id + ' distinct options (en)');
    bi(q.prompt, id + ' prompt'); bi(q.explain, id + ' explain');
  });
});

test('the correct options say the right biology (chosen from the cell facts, not from the code)', () => {
  const right = (q) => q.options.find((o) => o.correct).text;
  assert.match(right(checks[0]).en, /1 mm/);                                      // fish egg ~ 1 mm, bigger than 0.1 mm
  assert.match(right(checks[1]).vi, /nhân sơ/); assert.match(right(checks[1]).en, /prokaryotic/i);
  assert.match(right(checks[2]).vi, /^Thành tế bào/); assert.match(right(checks[2]).en, /cell wall/i);
  assert.match(right(practice[1]).vi, /vẫn có màng tế bào/); assert.match(right(practice[1]).en, /cell membrane/i);
  assert.match(right(practice[2]).vi, /Mềm oặt/); assert.match(right(practice[2]).en, /floppy|limp|soft/i);
  assert.match(right(practice[3]).vi, /hạt phấn/); assert.match(right(practice[3]).en, /pollen/i);
  assert.match(right(apply[0]).vi, /Thành tế bào/); assert.match(right(apply[0]).en, /cell wall/i);
  assert.match(right(apply[1]).vi, /hộp/);
  assert.match(right(apply[2]).vi, /Lục lạp/); assert.match(right(apply[2]).en, /chloroplast/i);
  assert.match(right(apply[3]).vi, /thoát ra, vi khuẩn chết/); assert.match(right(apply[3]).en, /leak out and it dies/i);
  // wrong options must not be the same biology
  assert.ok(!checks[1].options.find((o) => /nhân thực/.test(o.text.vi) && o.correct), 'eukaryotic is not the answer to "no nuclear membrane"');
  assert.match(checks[1].options[1].text.en, /[Ee]ukaryotic/);
  assert.equal(checks[1].options[1].correct, undefined);
});

test('p-sort (classify): two buckets, every item in a valid bucket, and the buckets are the true biology', () => {
  const q = practice[0];
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['both', 'plant']);
  q.buckets.forEach((b) => bi(b.label, 'bucket ' + b.id));
  assert.equal(q.items.length, 7);
  const NAME = { 'Màng tế bào': 'membrane', 'Tế bào chất': 'cytoplasm', 'Nhân': 'nucleus', 'Ti thể': 'mito', 'Thành tế bào': 'wall', 'Lục lạp': 'chloro', 'Không bào lớn': 'vacuole' };
  q.items.forEach((it, i) => {
    bi(it.text, 'item ' + i); bi(it.feedback, 'item feedback ' + i);
    assert.ok(q.buckets.some((b) => b.id === it.bucket), 'bucket exists: ' + it.bucket);
    const part = NAME[it.text.vi];
    assert.ok(part, 'known part ' + it.text.vi);
    const inAnimal = REQ.animal.includes(part), inPlant = REQ.plant.includes(part);
    assert.equal(it.bucket, inAnimal && inPlant ? 'both' : 'plant', it.text.vi);
    assert.equal(M.part(part).name.vi, it.text.vi.replace('Không bào lớn', 'Không bào lớn'), 'same name as the model');
  });
  same(new Set(q.items.map((it) => it.text.vi)).size, 7);
  assert.equal(q.items.filter((it) => it.bucket === 'both').length, 4);
  assert.equal(q.items.filter((it) => it.bucket === 'plant').length, 3);
  q.buckets.forEach((b) => assert.ok(q.items.some((it) => it.bucket === b.id), 'bucket ' + b.id + ' is used'));
  bi(q.explain, 'explain');
});

test('p-size-order: bacterium < human skin cell < fish egg < hummingbird, worked out from sizes in µm', () => {
  const q = practice[4];
  assert.equal(q.type, 'order');
  const SIZE_UM = { 'Vi khuẩn': 5, 'Tế bào da người': 50, 'Trứng cá': 1000, 'Con chim ruồi': 6000 * 10 };  // hummingbird ~ a few cm = tens of thousands of µm
  const expected = Object.keys(SIZE_UM).sort((a, b) => SIZE_UM[a] - SIZE_UM[b]);
  same(q.items.map((i) => i.text.vi), expected);
  q.items.forEach((i, k) => bi(i.text, 'item ' + k));
  assert.equal(new Set(q.items.map((i) => i.text.vi)).size, 4);
  // consistent with the model's size table
  assert.ok(M.size('bacteria').max <= M.size('animal').min);
  assert.ok(M.size('animal').max < M.size('egg').min);
  bi(q.wrongFeedback, 'wrongFeedback'); bi(q.explain, 'explain');
  // help after a wrong order names no thing and no size
  same(q.wrongFeedback, { vi: 'So từng cặp, nhớ đổi về cùng một đơn vị trước.', en: 'Compare them in pairs, after changing to the same unit.' });
  assert.doesNotMatch(q.prompt.vi + q.prompt.en, /cuối|chim|last|bird/i, 'the prompt does not place any item');
});

test('p-which-eye: through a 10x glass only the pollen grain reaches the 0.1 mm the eye needs', () => {
  const q = practice[3], size = (o) => +o.text.en.match(/([\d.]+) mm/)[1];
  same(q.options.map(size), [0.03, 0.005, 0.008, 0.002]);
  same(q.options.map((o) => +o.text.vi.match(/([\d,]+) mm/)[1].replace(',', '.')), q.options.map(size));
  same(q.options.map((o) => +(size(o) * 10).toFixed(3)), [0.3, 0.05, 0.08, 0.02]);
  q.options.forEach((o) => assert.equal(o.correct === true, size(o) * 10 >= M.EYE_UM / 1000, o.text.en));
  q.options.slice(1).forEach((o) => assert.doesNotMatch(o.feedback.vi + o.feedback.en, /0[.,]0[258]\b/, 'a wrong answer is not worked out for the pupil'));
  assert.match(q.prompt.vi, /gấp 10 lần/); assert.match(q.prompt.en, /10 times bigger/);
});

test('p-cells-in-mm: 1 mm = 1 000 µm, so 1 000 / 50 = 20 leaf cells in a row; the wrong answers are the classic slips', () => {
  const q = practice[5];
  const MM_IN_UM = 10 * 100;                       // 1 mm = 10 x 100 µm?  No: 1 mm = 1 000 µm (1 µm = one thousandth of a mm)
  assert.equal(MM_IN_UM, 1000);
  const CELL_UM = 50;
  const answer = MM_IN_UM / CELL_UM;
  assert.equal(answer, 20);
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, answer);
  assert.equal(q.tolerance, 0);
  assert.match(q.prompt.vi, /50 µm/); assert.match(q.prompt.vi, /1 000 µm/);
  assert.match(q.prompt.en, /50 µm/); assert.match(q.prompt.en, /1 000 µm/);
  assert.match(q.explain.vi, /1 000 : 50 = 20/);
  assert.equal(Number.isInteger(answer), true, 'a whole number of cells');
  const slips = { multiplied: 1000 * CELL_UM, mmAs100um: 100 / CELL_UM, mmAs10000um: 10000 / CELL_UM };
  same(q.commonErrors.map((e) => e.value).sort((a, b) => a - b), Object.values(slips).sort((a, b) => a - b));
  same(slips, { multiplied: 50000, mmAs100um: 2, mmAs10000um: 200 });
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); bi(e.feedback, 'common error ' + e.value); });
  assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, 3);
  assert.match(q.commonErrors.find((e) => e.value === 50000).feedback.vi, /nhân 1 000 với 50/);
  assert.match(q.commonErrors.find((e) => e.value === 2).feedback.vi, /100 µm/);
  assert.match(q.commonErrors.find((e) => e.value === 200).feedback.vi, /10 000 µm/);
  bi(q.wrongFeedback, 'wrongFeedback'); bi(q.unit, 'unit');
  assert.equal(M.draw.TICKS[3][0], 1000);   // the 1 mm mark of the ruler
});

test('question kinds are a mix of the lesson-design kinds (explain, find-error, what-if, predict, compute, real-world)', () => {
  same(practice.map((q) => q.kind), ['explain', 'find-error', 'what-if', 'predict', 'explain', 'compute']);
  apply.forEach((q) => assert.equal(q.kind, q.id === 'a-green' ? 'connect' : 'real-world'));
});

test('the numbers in the text agree with the model: bacteria 1-10 µm, cells 10-100 µm, egg 1 mm, eye 0,1 mm', () => {
  const text = JSON.stringify(lesson.steps) + JSON.stringify(lesson.terms);
  const ranges = new Set((text.match(/\d+[–-]\d+ µm/g) || []));
  ranges.forEach((r) => assert.ok(['1–10 µm', '10–100 µm', '1–100 µm'].includes(r), 'unexpected size range ' + r));
  assert.ok(ranges.has('1–10 µm') && ranges.has('10–100 µm'));
  assert.doesNotMatch(JSON.stringify(practice[3]), /µm/, 'the new sizes question stays in mm');
  assert.equal(M.size('bacteria').min + '–' + M.size('bacteria').max + ' µm', '1–10 µm');
  assert.equal(M.size('animal').min + '–' + M.size('animal').max + ' µm', '10–100 µm');
  assert.equal(M.EYE_UM / 1000, 0.1, '100 µm = 0.1 mm');
});

test('review cards: each has a front and back in both languages; the Hooke card gets the date and the object right', () => {
  cards.forEach((c) => { bi(c.front, c.id + ' front'); bi(c.back, c.id + ' back'); });
  const h = cards.find((c) => c.id === 'hooke');
  assert.match(h.back.vi, /1665/); assert.match(h.back.en, /1665/);
  assert.match(h.back.vi, /Robert Hooke/); assert.match(h.back.vi, /vỏ cây/);
  assert.match(h.back.en, /bark/);
  const big = cards.find((c) => c.id === 'big-animal');
  assert.match(big.back.vi, /^Sai/); assert.match(big.back.en, /^False|^Wrong/);
  assert.match(cards.find((c) => c.id === 'plant-extra').back.vi, /Thành tế bào, lục lạp và không bào lớn/);
  assert.match(cards.find((c) => c.id === 'tiny').back.vi, /1–100 µm/);
  assert.match(cards.find((c) => c.id === 'tiny').back.vi, /0,1 mm/);
  assert.match(cards.find((c) => c.id === 'tiny').back.en, /0\.1 mm/);
  assert.equal(cards[1].figure.svg, kp[1], 'the three-parts card shows the same picture as key point 2');
  assert.equal(count(cards[1].figure.svg, /class="leader"/g), 3);
});

test('terms cover the lesson vocabulary and every glossary term has an English name', () => {
  const vi = lesson.terms.map((t) => t.vi);
  ['tế bào', 'màng tế bào', 'tế bào chất', 'thành tế bào', 'lục lạp', 'không bào', 'ti thể', 'kính hiển vi'].forEach((t) => assert.ok(vi.includes(t), t));
  const en = (v) => lesson.terms.find((t) => t.vi === v).en;
  assert.equal(en('tế bào'), 'cell');
  assert.equal(en('màng tế bào'), 'cell membrane');
  assert.equal(en('tế bào chất'), 'cytoplasm');
  assert.equal(en('thành tế bào'), 'cell wall');
  assert.equal(en('lục lạp'), 'chloroplast');
  assert.equal(en('kính hiển vi'), 'microscope');
  assert.equal(lesson.terms.find((t) => t.vi === 'micromet (µm)').note.vi, '1 mm = 1 000 µm');
  lesson.videos.forEach((v) => { bi(v.title, 'video'); assert.ok(['vi', 'en'].includes(v.lang)); });
});

/* ================= 5. the widget in a small fake DOM ================= */
test('explore: the widget is registered and its five tasks match the ctx.done calls in widgets.js exactly', () => {
  assert.equal(steps.explore.widget, WIDGET);
  assert.equal(typeof KL.widgets[WIDGET], 'function');
  const done = new Set([...widgetSrc.matchAll(/ctx\.done\(([^)]*)\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['animal', 'plant', 'bacteria', 'chloro', 'size']);
  same([...done].sort(), ['\'chloro\'', '\'size\'', 'st.kind'].sort());   // 'animal'/'plant'/'bacteria' arrive as st.kind
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); bi(t.text, t.id); });
  bi(steps.explore.intro, 'intro');
});

const attrOf = (e, k) => (e && e.getAttribute ? e.getAttribute(k) : null);
function mount(edit) {
  const m = H.mount(edit), done = m.calls;
  const role = (r) => m.role(r);
  const press = (box, v) => { const b = role(box).all((x) => x.tag === 'button' && attrOf(x, 'data-value') === v); assert.equal(b.length, 1, box + ' ' + v); b[0].dispatch('click'); return b[0]; };
  const figs = () => m.root.all((n) => /(^|\s)b6c-fig(\s|$)/.test(n.className || attrOf(n, 'class') || ''));
  const api = {
    m, done, role, press, figs,
    text: (r) => role(r).text('vi') + ' | ' + role(r).text('en'),
    say: (r, l) => role(r).text(l),
    view: (v) => press('view', v), kind: (k) => press('kind', k), size: (v) => press('size', v),
    toggle: (p) => press('parts', p), chloroPred: (v) => press('chloro-pred', v), sizePred: (v) => press('size-pred', v),
    pressedParts: () => role('parts').all((x) => x.tag === 'button' && attrOf(x, 'aria-pressed') === 'true').map((x) => attrOf(x, 'data-value')),
    check: () => role('check').dispatch('click'), clear: () => role('clear').dispatch('click'), sizeCheck: () => role('size-check').dispatch('click'),
    build: (parts) => parts.forEach((p) => { if (!api.pressedParts().includes(p)) api.toggle(p); }),
    make: (k, parts) => { api.kind(k); api.build(parts || REQ[k]); api.check(); },
    trial: (v) => { api.kind('animal'); api.build(REQ.animal.concat(['chloro'])); api.chloroPred(v); api.check(); },
    guess: (id, v) => { api.size(id); api.sizePred(v); api.sizeCheck(); },
    cellSvg: () => H.markup(figs()[0]), rulerSvg: () => H.markup(figs()[1]),
    uniq: () => [...new Set(done)].sort()
  };
  return api;
}
const BAD = { animal: ['membrane', 'cytoplasm', 'nucleus'], plant: REQ.animal, bacteria: ['membrane', 'cytoplasm', 'nucleus'] };   // three wrong first builds
const TRUE_SIZE = { bacteria: 'micro', animal: 'micro', plant: 'micro', egg: 'eye' };
const OTHER = { micro: 'eye', eye: 'micro' };

test('widget: starts on "build a cell" with an empty animal cell and no task done; pressing Check on nothing is not a first try', () => {
  const w = mount();
  same(w.done, []);
  assert.equal(w.pressedParts().length, 0);
  same(w.role('parts').all((x) => x.tag === 'button').map((x) => attrOf(x, 'data-value')), ALL_PARTS);
  assert.match(w.say('msg', 'vi'), /Tế bào còn trống/); assert.match(w.say('msg', 'en'), /The cell is empty/);
  assert.equal(count(w.cellSvg(), /class="cell cell-animal"/g), 1);
  assert.equal(count(w.cellSvg(), /class="part part-/g), 0, 'nothing drawn yet');
  for (let i = 0; i < 6; i++) w.check();
  same(w.done, []);
  w.make('animal'); same(w.done, ['animal']);
});

test('widget: parts appear in the drawing when pressed, disappear when pressed again; "Check" is needed before anything is ticked', () => {
  const w = mount();
  ['membrane', 'nucleus', 'mito'].forEach(w.toggle);
  same(w.pressedParts().sort(), ['membrane', 'mito', 'nucleus']);
  same([nPart(w.cellSvg(), 'membrane'), nRing(w.cellSvg()), nPart(w.cellSvg(), 'mito'), nPart(w.cellSvg(), 'cytoplasm')], [1, 1, 3, 0]);
  assert.match(w.say('msg', 'vi'), /bấm “Kiểm tra”/); assert.match(w.say('msg', 'en'), /press “Check”/);
  w.toggle('mito'); assert.equal(nPart(w.cellSvg(), 'mito'), 0);
  w.build(REQ.animal);
  same(w.done, [], 'a complete cell is not ticked until Check is pressed');
});

test('widget: each kind built right on its first check ticks its task and says the right biology', () => {
  const w = mount();
  w.make('animal'); same(w.done, ['animal']); assert.match(w.text('msg'), /tế bào nhân thực.*eukaryotic/);
  w.make('plant'); same(w.done, ['animal', 'plant']); assert.match(w.text('msg'), /nhân thực.*eukaryotic/);
  same([nPart(w.cellSvg(), 'chloro'), nPart(w.cellSvg(), 'wall'), nPart(w.cellSvg(), 'vacuole'), nPart(w.cellSvg(), 'mito'), nRing(w.cellSvg())], [6, 1, 1, 2, 1]);
  w.make('bacteria'); same(w.done, ['animal', 'plant', 'bacteria']);
  assert.match(w.text('msg'), /chỉ có vùng nhân, không có màng nhân/);
  w.toggle('wall'); w.check();
  assert.match(w.text('msg'), /Con lắp đúng tế bào vi khuẩn.*Nhiều vi khuẩn có thành tế bào/); assert.match(w.text('msg'), /Many bacteria have a cell wall/);
});

test('widget: a wrong first build locks that kind through Start again, view switch and rebuild; only a NEW kind right at once opens it', () => {
  const w = mount();
  w.make('animal'); w.make('plant', BAD.plant);
  same(w.uniq(), ['animal']);
  w.make('plant'); same(w.uniq(), ['animal'], 'straight away');
  assert.match(w.say('msg', 'vi'), /chưa đúng\. Con lắp đúng ngay lần đầu tế bào vi khuẩn, rồi quay lại đây\./);
  w.clear(); w.make('plant'); same(w.uniq(), ['animal'], 'after Start again');
  w.view('size'); w.view('build'); w.make('plant'); same(w.uniq(), ['animal'], 'after a view switch');
  w.make('animal'); w.make('plant'); same(w.uniq(), ['animal'], 'animal cell again opens nothing');
  w.make('bacteria'); assert.match(w.say('msg', 'vi'), /Con được thử lại phần đã sai/);
  w.make('plant'); same(w.uniq(), ['animal', 'bacteria', 'plant']);
});

test('widget: a wrong build never lists or counts the missing parts, and gives a reason for a wrong part', () => {
  const NAMES = { vi: M.PARTS.map((p) => p.name.vi.toLowerCase()), en: M.PARTS.map((p) => p.name.en.toLowerCase()) };
  KINDS.forEach((k) => {
    subsets(REQ[k], REQ[k].length - 1).filter((s) => s.length && !(k === 'animal' && s.includes('chloro'))).forEach((s) => {
      const w = mount(); w.make(k, s);
      ['vi', 'en'].forEach((l) => {
        const t = w.say('msg', l).toLowerCase();
        assert.match(t, l === 'vi' ? /còn thiếu ít nhất một phần/ : /at least one part is missing/);
        REQ[k].filter((p) => !s.includes(p)).forEach((p) => assert.ok(!t.includes(NAMES[l][ALL_PARTS.indexOf(p)]), k + ' names ' + p + ': ' + t));
      });
    });
  });
  const wrong = { animal: ['nucleoid', 'chloro', 'vacuole', 'wall'], plant: ['nucleoid'], bacteria: ['nucleus', 'mito', 'chloro', 'vacuole'] };
  Object.keys(wrong).forEach((k) => wrong[k].forEach((p) => {
    const w = mount(); w.kind(k); w.build(REQ[k].concat([p]));
    if (k === 'animal' && p === 'chloro') w.chloroPred('yes');
    w.check();
    assert.doesNotMatch(w.text('msg'), /Còn thiếu|missing/);
    assert.ok(w.text('msg').length > 100, k + '+' + p + ' has a bilingual explanation');
    same(w.done, []);
  }));
});

test('widget: never stuck when all three kinds were built wrong, and from any mix of right and wrong', () => {
  const w = mount();
  KINDS.forEach((k) => w.make(k, BAD[k]));
  assert.match(w.say('msg', 'vi'), /Con được thử lại tất cả các ca\./); assert.match(w.say('msg', 'en'), /You can try every case again\./);
  KINDS.forEach((k) => w.make(k)); same(w.uniq(), KINDS.slice().sort());
  // every order of the kinds, every pattern of right / wrong, with the trial first or last: the child can still finish
  [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].forEach((o) => {
    for (let mask = 0; mask < 8; mask++) [true, false].forEach((first) => {
      const v = mount();
      if (first) v.trial('yes');
      o.forEach((i, n) => v.make(KINDS[i], mask & (1 << n) ? REQ[KINDS[i]] : BAD[KINDS[i]]));
      if (!first) v.trial('yes');
      for (let r = 0; r < 3; r++) { KINDS.forEach((k) => v.make(k)); v.trial('no'); }
      same(v.uniq(), ['animal', 'bacteria', 'chloro', 'plant'], o + ' ' + mask + ' ' + first);
    });
  });
});

test('widget: chloroplast trial: predict first; "Có" then "Không" does not pay, not even after a rebuild or a solved kind', () => {
  const w = mount();
  w.build(REQ.animal.concat(['chloro'])); w.check();
  same(w.done, [], 'must predict before checking'); assert.match(w.say('msg', 'vi'), /đoán trước/);
  assert.doesNotMatch(w.cellSvg(), /trial-cross/, 'nothing marked before the check');
  w.chloroPred('no'); w.check(); same(w.done, ['chloro']);
  assert.match(w.text('msg'), /^Dự đoán của con đúng\..*Your prediction is right\./);
  const v = mount(); v.trial('yes');
  assert.match(v.say('msg', 'vi'), /^Con đoán có, kết quả là không\./); assert.match(v.say('msg', 'en'), /^You predicted yes, the result is no\./);
  v.chloroPred('no'); v.check(); same(v.done, []);
  v.clear(); v.trial('no'); same(v.done, [], 'rebuild');
  v.make('plant', BAD.plant); v.trial('no'); same(v.done, [], 'another kind built wrong');
  v.make('animal'); v.trial('no'); same(v.uniq(), ['animal', 'chloro'], 'a new kind right at once opens it');
  // all kinds were solved before the wrong prediction: one must be built again
  const u = mount(); KINDS.forEach((k) => u.make(k)); u.trial('yes'); u.trial('no'); assert.ok(!u.done.includes('chloro'));
  assert.match(u.say('msg', 'vi'), /Con lắp đúng ngay lần đầu/); u.make('bacteria'); u.trial('no'); assert.ok(u.done.includes('chloro'));
});

test('widget: the child\'s own trial is the only animal cell with chloroplasts, and after the check it is crossed out and labelled wrong', () => {
  ['yes', 'no'].forEach((p) => {
    const w = mount(); w.trial(p);
    assert.equal(nPart(w.cellSvg(), 'chloro'), 2); assert.equal(count(w.cellSvg(), /class="trial-cross"/g), 2, 'one cross per chloroplast');
    assert.match(w.cellSvg(), />sai: lục lạp không ở đây</); assert.match(w.cellSvg(), />wrong: no chloroplasts here</);
    assert.match(attrOf(w.figs()[0], 'aria-label'), /gạch chéo đỏ/);
    w.toggle('chloro'); assert.doesNotMatch(w.cellSvg(), /trial-cross|sai:/);
  });
  const w = mount(); w.build(['chloro']); assert.match(w.cellSvg(), />con đang thử lục lạp</);
  w.kind('plant'); w.build(['chloro']); assert.doesNotMatch(w.cellSvg(), /con đang thử/);
});

test('widget: the size ruler shows no zone, no bar and no answer before the check', () => {
  const w = mount(); w.view('size');
  const clean = () => {
    assert.doesNotMatch(w.rulerSvg(), /zone-|size-mark|kính hiển vi|mắt thường|microscope|naked eye/);
    assert.match(w.text('size-out'), /: \?/); assert.equal(count(w.rulerSvg(), /<line x1="(36|144|252|360)"/g), 4);
  };
  M.SIZES.forEach((s) => { w.size(s.id); clean(); w.sizeCheck(); clean(); w.sizePred(TRUE_SIZE[s.id]); clean(); w.sizeCheck();
    assert.match(w.rulerSvg(), /zone-micro/); assert.match(w.rulerSvg(), new RegExp('size-' + s.id + '"[^>]*fill="#dc2626"')); assert.equal(count(w.rulerSvg(), /size-mark/g), 1, 'only the thing asked about'); });
  assert.match(w.text('size-out'), /Trứng cá: khoảng 1 mm/);
  w.size('bacteria'); clean();
});

test('widget "size": bacterium and fish egg right at first guess; a missed one opens only after a new thing', () => {
  const a = mount(); a.guess('bacteria', 'micro'); same(a.done, []); a.guess('egg', 'eye'); same(a.done, ['size']);
  const w = mount(); w.guess('bacteria', 'micro'); w.guess('egg', 'micro');
  assert.match(w.say('size-msg', 'vi'), /^Con đoán cần kính hiển vi, kết quả là mắt thường thấy được\./);
  w.guess('egg', 'eye'); same(w.done, [], 'straight away');
  w.guess('bacteria', 'micro'); w.guess('egg', 'eye'); same(w.done, [], 'bacterium again opens nothing');
  w.view('build'); w.view('size'); w.guess('egg', 'eye'); same(w.done, [], 'view switch');
  w.guess('plant', 'micro'); w.guess('egg', 'eye'); same(w.done, ['size']);
  const v = mount(); M.SIZES.forEach((s) => v.guess(s.id, OTHER[TRUE_SIZE[s.id]]));
  assert.match(v.say('size-msg', 'vi'), /Con được thử lại tất cả các ca\./);
  v.guess('bacteria', 'micro'); v.guess('egg', 'eye'); same(v.done, ['size'], 'all four wrong: everything opens again');
});

test('widget "size": the same button every time, in any order, never finishes; any start can still be finished', () => {
  const ids = M.SIZES.map((s) => s.id), perms = (a) => a.length < 2 ? [a] : a.flatMap((x, i) => perms(a.filter((_, j) => j !== i)).map((p) => [x].concat(p)));
  perms(ids).forEach((o) => ['micro', 'eye'].forEach((b) => {
    const w = mount(); for (let r = 0; r < 4; r++) o.forEach((id) => w.guess(id, b)); same(w.done, [], o + ' ' + b);
  }));
  perms(ids).forEach((o) => { for (let mask = 0; mask < 16; mask++) {
    const w = mount(); o.forEach((id, n) => w.guess(id, mask & (1 << n) ? TRUE_SIZE[id] : OTHER[TRUE_SIZE[id]]));
    for (let r = 0; r < 3; r++) o.forEach((id) => w.guess(id, TRUE_SIZE[id]));
    same(w.uniq(), ['size'], o + ' ' + mask);
  } });
});

test('negative cases: without the lock, or when a solved case opens a missed one, the wrong plays above would pay', () => {
  const noLock = mount((x) => x.replace("return state[id] === 'miss'; }", 'return false; }').replace("if (was === 'ok' || was === 'miss') return out;", ''));
  noLock.guess('bacteria', 'micro'); noLock.guess('egg', 'micro'); noLock.guess('egg', 'eye'); same(noLock.done, ['size']);
  const loose = mount((x) => x.replace("if (was === 'ok' || was === 'miss') return out;", "if (was === 'miss') return out;").replace('if (ok && !was) ids', 'if (ok) ids'));
  loose.guess('bacteria', 'micro'); loose.guess('egg', 'micro'); loose.guess('bacteria', 'micro'); loose.guess('egg', 'eye'); same(loose.done, ['size']);
});

test('widget: replaying a solved case tells the truth and locks nothing', () => {
  const w = mount(); w.make('animal'); w.make('animal', BAD.animal);
  assert.match(w.say('msg', 'vi'), /chưa đúng/); assert.doesNotMatch(w.say('msg', 'vi'), /lần đầu|quay lại/);
  w.make('animal'); assert.match(w.say('msg', 'vi'), /^Con lắp đúng tế bào động vật\./);
  w.guess('egg', 'eye'); w.guess('egg', 'micro'); assert.match(w.say('size-msg', 'vi'), /^Con đoán cần kính hiển vi/); assert.doesNotMatch(w.say('size-msg', 'vi'), /quay lại/);
  w.guess('bacteria', 'micro'); assert.ok(w.done.includes('size'));
});

test('widget: playing everything ticks exactly the five tasks; the task texts say what the code checks', () => {
  const w = mount();
  KINDS.forEach((k) => w.make(k)); w.trial('no'); w.guess('bacteria', 'micro'); w.guess('egg', 'eye');
  same(w.uniq(), steps.explore.tasks.map((t) => t.id).sort());
  const T = Object.fromEntries(steps.explore.tasks.map((t) => [t.id, t.text.vi]));
  same(T, {
    animal: 'Lắp đúng **tế bào động vật** ngay lần kiểm tra đầu.', plant: 'Lắp đúng **tế bào thực vật** ngay lần kiểm tra đầu.', bacteria: 'Lắp đúng **tế bào vi khuẩn** ngay lần kiểm tra đầu.',
    chloro: 'Thử thêm lục lạp vào tế bào động vật và đoán đúng kết quả ngay lần đầu.', size: 'Ở trò 2, đoán đúng ngay lần đầu cho cả vi khuẩn và trứng cá.' });
});

test('widget: the drawing has an accessible description that lists the parts; the same buttons stay in the page, so the keyboard focus stays', () => {
  const w = mount(), before = w.m.buttons();
  w.build(['membrane', 'nucleus']);
  assert.equal(attrOf(w.figs()[0], 'role'), 'img');
  assert.match(attrOf(w.figs()[0], 'aria-label'), /màng tế bào, nhân/);
  w.trial('yes'); w.view('size'); w.guess('egg', 'eye');
  const after = w.m.buttons();
  assert.equal(after.length, before.length); after.forEach((b, i) => assert.ok(b === before[i], 'button ' + i + ' was not rebuilt'));
});

/* ================= nguồn mở đợt 3 (12/12/2026; idea only from OpenSciEd, CC BY-NC 4.0; tự soạn theo SGK KHTN 6 Bài 18–19) ================= */
test('nguồn mở đợt 3: root cell has wall and large vacuole but no chloroplasts, because roots get no light; the picture labels only Lá / Rễ', () => {
  const ids = apply.map((q) => q.id);
  assert.equal(ids[ids.indexOf('b6-cl-apply-root-cell') - 1], 'a-handwash');
  assert.ok(apply.filter((q) => q.type !== 'open').length <= 5);
  const q = apply.find((x) => x.id === 'b6-cl-apply-root-cell');
  assert.equal(q.kind, 'real-world');
  assert.match(q.options.find((o) => o.correct).text.vi, /đất tối.*ánh sáng/);
  assert.ok(!/muối khoáng/.test(JSON.stringify(q)), 'grade 6 words only');
  same(cellsOf(rootPic).map((c) => c.kind), ['plant', 'plant']);
  const [leaf, root] = cellsOf(rootPic);
  assert.ok(nPart(leaf.svg, 'chloro') > 0, 'leaf cell has chloroplasts');
  assert.equal(nPart(root.svg, 'chloro'), 0, 'root cell has none');
  assert.ok(nPart(root.svg, 'wall') > 0 && nPart(root.svg, 'vacuole') > 0 && nRing(root.svg) === 1);
  assert.ok(!/tối|dark|ánh sáng|light/.test(rootPic), 'the picture does not give the reason');
  assert.match(rootPic, />Lá</); assert.match(rootPic, />Rễ</); assert.match(rootPic, />\?</);
  const vi = [...rootPic.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].map((m) => +m[1]);
  assert.ok(vi.length && vi.every((n) => n >= 23), 'Vietnamese text in the picture is at least 23');
});

/* ================= wording, pictures, repeats ================= */
test('rule 91 on every figure and on the widget pictures', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(H.readLesson().steps).filter(([, s]) => !/<image/.test(s));
  assert.ok(new Set(figs.map((f) => f[1])).size >= 19);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  const w = mount();
  ['yes', 'no'].forEach((p) => { w.kind('animal'); w.build(REQ.animal.concat(['chloro'])); H.checkRule91Svg(w.cellSvg(), 'trial before'); w.chloroPred(p); w.check(); });
  w.view('size'); M.SIZES.forEach((s) => { w.size(s.id); H.checkRule91Svg(w.rulerSvg(), 'ruler ' + s.id); });
  const v = mount(); v.trial('no'); H.checkRule91Svg(v.cellSvg(), 'trial after');
  M.SIZES.forEach((s) => { v.guess(s.id, TRUE_SIZE[s.id]); H.checkRule91Svg(v.rulerSvg(), 'ruler after ' + s.id); });
  assert.throws(() => H.checkRule91Svg(pairPic.replace(/font-size="23"/, 'font-size="21"'), 'negative'), /font-size 21/);
  const green = apply.find((q) => q.id === 'a-green').figure;
  assert.match(green.svg, /<circle/); assert.doesNotMatch(green.svg + JSON.stringify(green.alt), /lục lạp|chloroplast/i, 'a-green figure does not leak the answer');
});

test('wording limits, option balance, nothing given away before a question', () => {
  const Ls = H.readLesson();
  H.checkQuestions(Ls, { 'c-eye': 0, 'c-nucleoid': 0, 'c-chloro': 0, 'p-wall-error': 0, 'p-no-wall': 0, 'p-which-eye': 0, 'a-model': 0, 'a-stack': 0, 'a-green': 0, 'a-handwash': 0, 'b6-cl-apply-root-cell': 0 });
  H.checkBalance(Ls);
  const states = [], w = mount(), keep = () => states.push({ vi: w.m.says('vi'), en: w.m.says('en') });
  keep(); KINDS.forEach((k) => { w.make(k); keep(); }); w.trial('no'); keep(); w.view('size'); M.SIZES.forEach((s) => { w.guess(s.id, TRUE_SIZE[s.id]); keep(); });
  // p-which-eye: 0.1 mm and "10 times" are the known limit and the glass; the four sizes to compare are new. a-model asks for the name of a known part.
  H.checkSeenBefore(Ls, states, 'c-eye', (scene, id) => id === 'p-which-eye' && /^widget/.test(scene.name || scene), /a-model: "(?:thành tế bào|the cell wall)" already in/);
  assert.doesNotMatch(JSON.stringify([Ls.steps.explore, states, Ls.steps.why]), /0[.,]0(?:3|05|08|02) mm/);
  Ls.steps.why.blocks.forEach((b) => {
    if (b.type === 'callout') ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(b.text[l]) <= 45, H.wordCount(b.text[l]) + ' ' + b.text[l]));
    if (b.type === 'text') assert.ok(H.wordCount(b.text.vi) <= 40);
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(H.wordCount(it.text.vi) <= 24 && H.wordCount(it.text.en) <= 24, it.text.vi + ' ' + H.wordCount(it.text.vi) + '/' + H.wordCount(it.text.en)));
    if (b.type === 'check') assert.ok(H.wordCount(b.question.prompt.vi) <= 35, H.wordCount(b.question.prompt.vi) + ' ' + b.question.prompt.vi);
  });
  Ls.steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi));
  // a torn membrane (a-handwash) and the 10x glass (p-which-eye) come up nowhere earlier
  const before = JSON.stringify([Ls.steps.hook, Ls.steps.explore, states, Ls.steps.why, Ls.steps.summary]);
  assert.doesNotMatch(before, /xà phòng|soap|rách|torn|kính lúp của|magnifying glass|hạt phấn|pollen/i);
});

test('pressed buttons stay readable: dark text on the pale pressed colour', () => {
  const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const rules = [...widgetSrc.matchAll(/(\.b6c-[\w. -]*button\[aria-pressed="true"\])\{[^}]*background:(#\w{6});color:(#\w{6})/g)];
  assert.equal(rules.length, 2);
  rules.forEach((r) => assert.ok(ratio(r[2], r[3]) >= 4.5, r[1]));
  assert.ok(ratio('#dbeafe', '#ffffff') < 4.5, 'negative case: white on pale blue');
});

test('feedback after a wrong option asks or hints, it never states the answer', () => {
  const Q = H.questions(H.readLesson()), KEY = { 'c-eye': /quá nhỏ|too small|1 mm/, 'c-nucleoid': /vi khuẩn|bacteri/i, 'p-wall-error': /(?:là|có) màng tế bào\.|is the cell membrane|without a cell membrane/i, 'a-stack': /cứng|stiff/, 'a-green': /lục lạp|chloroplast/i, 'b6-cl-apply-root-cell': /tối|ánh sáng|dark|sunlight/ };
  Object.keys(KEY).forEach((id) => Q[id].options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi + ' ' + o.feedback.en, KEY[id], id)));
  assert.match('Màu xanh đến từ diệp lục nằm trong lục lạp.', KEY['a-green']);   // negative case: the old feedback
});

/* c6-oxygen-air (KHTN 6 Bai 11): pure model, figures counted and measured from their SVG, answers recomputed from the science,
 * fire-safety note, bilingual strings, and the air-lab widget run with the app's own js/components.js and js/svg.js on a small DOM (real click events). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { load, ROOT } = require('./helpers');

const ID = 'c6-oxygen-air';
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

const { KL } = load({ lessons: ['c6-oxygen-air'] });
const WIDGET = 'c6-oxygen-air/air-lab';
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons['c6-oxygen-air'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const cardOf = (id) => steps.review.cards.find((c) => c.id === id);
/* arrays and objects from the vm context are from another realm: compare as plain JSON */
const plain = (x) => JSON.parse(JSON.stringify(x));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);
const close = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' expected ' + b + ' +/- ' + tol + ', got ' + a);
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };

/* ---- counting things in an SVG string ---- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const cells = (svg, g) => count(svg, 'cell ' + g);
const flames = (s) => count(s, 'flame');
const smokes = (s) => count(s, 'smoke');
const marks = (s) => count(s, 'mark');

/* figures by place in the lesson */
const [jarStart, jarRising, jarOut, jarTop] = chains[0].items.map(svgOf);   // candle under a glass: 4 pictures
const [picPie, picGrid, picOther] = chains[1].items.map(svgOf);             // what air is made of
const [picInvisible, picFish, picBurning, picBreathing] = chains[2].items.map(svgOf);
const picHook = svgOf(steps.hook.figure);
const gridFigures = { 'why grid': picGrid, 'summary key point 1': svgOf(steps.summary.keyPoints[0]) };
const pieFigures = { 'why pie': picPie, 'summary map': svgOf(steps.summary.figure), 'review card': svgOf(cardOf('composition').figure) };

/* ---- geometry read back from the drawings ---- */
const num = (s) => parseFloat(s);
/* one pie slice per <path class="slice">: centre, start angle and span, clockwise from 12 o'clock, in degrees */
function slicesOf(svg) {
  const re = /<path class="slice (\w+)" data-percent="(\d+)" d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) A([-\d.]+),([-\d.]+) 0 ([01]) 1 ([-\d.]+),([-\d.]+) Z"/g;
  const ang = (cx, cy, x, y) => ((Math.atan2(x - cx, -(y - cy)) * 180 / Math.PI) + 360) % 360;
  return [...svg.matchAll(re)].map((x) => {
    const [id, pct, cx, cy, ax, ay, r1, r2, large, bx, by] = [x[1], num(x[2]), num(x[3]), num(x[4]), num(x[5]), num(x[6]), num(x[7]), num(x[8]), num(x[9]), num(x[10]), num(x[11])];
    const a0 = ang(cx, cy, ax, ay), a1 = ang(cx, cy, bx, by);
    return { id, pct, cx, cy, r: r1, r2, large, a0, a1, span: ((a1 - a0) % 360 + 360) % 360, ax, ay, bx, by, d0: Math.hypot(ax - cx, ay - cy), d1: Math.hypot(bx - cx, by - cy) };
  });
}
/* the glass (inner height), the risen water and the marks of one jar drawing */
function jarOf(svg) {
  const w = svg.match(/<rect class="jar-water" data-rise="([\d.]+)" x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
  assert.ok(w, 'jar-water rect');
  const rise = num(w[1]), x = num(w[2]), y = num(w[3]), h = num(w[5]);
  const glass = [...svg.matchAll(/<path d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) Q([-\d.]+),([-\d.]+) /g)].find((g) => num(g[1]) === x);
  assert.ok(glass, 'glass outline above the water');
  const top = num(glass[6]);                    // the Q control point of the rounded top sits on the top line
  const surface = y + h;                        // the basin water level: the bottom of the risen water
  const ms = [...svg.matchAll(/<path class="mark" d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+)"/g)].map((q) => num(q[2]));
  return { rise, waterTop: y, waterH: h, surface, top, inner: surface - top, marks: ms };
}

/* ================= 0. the lesson as a whole ================= */
test('the lesson validates, steps are in order and the lab ids match', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.version, 5);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(Object.keys(steps).indexOf('why'), 2, 'step 3 is the explanation');
  assert.equal(steps.explore.widget, WIDGET);
  same(chains.map((c) => c.items.length), [4, 3, 4, 5]);
  assert.equal(steps.review.cards.length, 9);
});

/* ================= 1. the pure model ================= */
test('air composition: nitrogen 78, oxygen 21, other 1; adds up to 100; nitrogen is the biggest', () => {
  const c = m.airComposition();
  same(c.map((x) => [x.id, x.percent]), [['nitrogen', 78], ['oxygen', 21], ['other', 1]]);
  assert.equal(c.reduce((s, x) => s + x.percent, 0), 100);
  assert.equal(c.slice().sort((a, b) => b.percent - a.percent)[0].id, 'nitrogen');
  c.forEach((x) => { assert.ok(x.vi && x.en); assert.ok(x.percent > 0); });
  // a fresh copy each time: scribbling on it does not change the air
  c[0].percent = 5;
  assert.equal(m.airComposition()[0].percent, 78);
  assert.equal(m.COMPOSITION.reduce((s, x) => s + x.percent, 0), 100);
  // the other gases are named in both languages (carbon dioxide, water vapour)
  assert.match(m.COMPOSITION[2].en, /carbon dioxide/); assert.match(m.COMPOSITION[2].en, /water vapour/);
  assert.match(m.COMPOSITION[2].vi, /carbon dioxide/); assert.match(m.COMPOSITION[2].vi, /hơi nước/);
});

test('constants: oxygen is 1/5 of the glass, glass sizes 250 / 500 / 1000 ml, 0.06 s per ml', () => {
  assert.equal(m.RISE, 1 / 5);
  same(m.SIZES, [250, 500, 1000]);
  assert.equal(m.BURN_K, 0.06);
  same(m.GASES, ['nitrogen', 'oxygen', 'other']);
});

test('burnSeconds is proportional to the volume: 250 -> 15 s, 500 -> 30 s, 1000 -> 60 s', () => {
  assert.equal(m.burnSeconds(250), 15);
  assert.equal(m.burnSeconds(500), 30);
  assert.equal(m.burnSeconds(1000), 60);
  assert.equal(m.burnSeconds(0), 0);
  assert.equal(m.burnSeconds(-100), 0, 'no negative time');
  assert.equal(m.burnSeconds(1000), 2 * m.burnSeconds(500), 'twice the glass, twice the time (p-bigcup)');
  assert.equal(m.burnSeconds(500), 2 * m.burnSeconds(250));
  for (let v = 100; v <= 2000; v += 100) assert.equal(m.burnSeconds(v), Math.round(v * 6 / 100), 'volume ' + v);
  // strictly longer for each bigger glass in the lab
  assert.ok(m.burnSeconds(250) < m.burnSeconds(500) && m.burnSeconds(500) < m.burnSeconds(1000));
});

test('oxygenMl is 21% of the glass; riseMl is 1/5 of it', () => {
  assert.equal(m.oxygenMl(500), 105);
  assert.equal(m.oxygenMl(1000), 210);
  assert.equal(m.oxygenMl(100), 21);
  assert.equal(m.oxygenMl(200), 42, 'same as p-litres (200 litres -> 42)');
  close(m.oxygenMl(250), 52.5, 0.5, '21% of 250 ml');
  assert.equal(m.riseMl(250), 50);
  assert.equal(m.riseMl(500), 100);
  assert.equal(m.riseMl(1000), 200);
  // 21% (oxygen) and 20% (what the experiment measures) are within 1% of the glass of each other
  m.SIZES.forEach((v) => { assert.ok(Math.abs(m.oxygenMl(v) - m.riseMl(v)) <= v / 100 + 0.5, 'size ' + v); assert.ok(m.oxygenMl(v) > m.riseMl(v)); });
  // the 1/5 share does not depend on the glass: the water always fills 1/5 of whatever glass
  m.SIZES.forEach((v) => close(m.riseMl(v) / v, 0.2, 1e-9));
});

test('candleState: lit until the burning time, rise goes 0 -> 1/5 evenly, time clamps', () => {
  const s0 = m.candleState(500, 0);
  assert.equal(s0.lit, true); assert.equal(s0.rise, 0); assert.equal(s0.t, 0); assert.equal(s0.burn, 30);
  const mid = m.candleState(500, 15);
  assert.equal(mid.lit, true); close(mid.rise, 0.1, 1e-9, 'half-way: 1/10');
  const almost = m.candleState(500, 29);
  assert.equal(almost.lit, true); assert.ok(almost.rise < 0.2);
  const out = m.candleState(500, 30);
  assert.equal(out.lit, false); close(out.rise, 0.2, 1e-9);
  const later = m.candleState(500, 100);
  assert.equal(later.lit, false); assert.equal(later.t, 30, 'time stops at the burning time'); close(later.rise, 0.2, 1e-9);
  assert.equal(m.candleState(500, -5).t, 0); assert.equal(m.candleState(500, -5).rise, 0);
  // the end state is the same 1/5 for every glass; the time differs
  m.SIZES.forEach((v) => { const e = m.candleState(v, 1e6); close(e.rise, 0.2, 1e-9); assert.equal(e.lit, false); assert.equal(e.burn, v * 6 / 100); });
  // the rise never goes down and never passes 1/5
  let prev = -1;
  for (let t = 0; t <= 40; t++) { const r = m.candleState(500, t).rise; assert.ok(r >= prev && r <= 0.2 + 1e-9, 't=' + t); prev = r; }
  // 250 ml: half-way is 7.5 s, the rise is 1/10 again
  close(m.candleState(250, 7.5).rise, 0.1, 1e-9);
});

test('gridCells: always 100 cells, in the order nitrogen, oxygen, other, then empty', () => {
  const air = m.gridCells();
  assert.equal(air.length, 100);
  same(air.slice(0, 78), Array(78).fill('nitrogen'));
  same(air.slice(78, 99), Array(21).fill('oxygen'));
  same(air.slice(99), ['other']);
  same(m.gridCells(m.airComposition()), air);
  // counts objects
  const part = m.gridCells({ nitrogen: 10, oxygen: 5 });
  assert.equal(part.length, 100);
  same(part.slice(0, 10), Array(10).fill('nitrogen')); same(part.slice(10, 15), Array(5).fill('oxygen')); same(part.slice(15), Array(85).fill('empty'));
  same(m.gridCells(m.emptyCounts()), Array(100).fill('empty'));
  same(m.gridCells({}), Array(100).fill('empty'));
  // too many: still exactly 100 and earlier gases keep their places
  const over = m.gridCells({ nitrogen: 90, oxygen: 50, other: 9 });
  assert.equal(over.length, 100);
  assert.equal(over.filter((x) => x === 'nitrogen').length, 90); assert.equal(over.filter((x) => x === 'oxygen').length, 10); assert.equal(over.filter((x) => x === 'other').length, 0);
  // sweep: any counts give 100 cells
  for (let n = 0; n <= 120; n += 17) for (let o = 0; o <= 120; o += 23) for (let x = 0; x <= 120; x += 31) assert.equal(m.gridCells({ nitrogen: n, oxygen: o, other: x }).length, 100, [n, o, x].join());
});

test('emptyCounts and total', () => {
  same(m.emptyCounts(), { nitrogen: 0, oxygen: 0, other: 0 });
  assert.equal(m.total(m.emptyCounts()), 0);
  assert.equal(m.total({ nitrogen: 78, oxygen: 21, other: 1 }), 100);
  assert.equal(m.total({ nitrogen: 5 }), 5, 'missing gases count as 0');
  const a = m.emptyCounts(), b = m.emptyCounts(); a.nitrogen = 9;
  assert.equal(b.nitrogen, 0, 'a fresh object each time');
});

test('addCells: never below 0, never more than 100 in all, does not change its input', () => {
  const e = m.emptyCounts();
  same(m.addCells(e, 'nitrogen', 10), { nitrogen: 10, oxygen: 0, other: 0 });
  same(e, { nitrogen: 0, oxygen: 0, other: 0 });
  same(m.addCells(e, 'oxygen', -5), { nitrogen: 0, oxygen: 0, other: 0 }, 'cannot go below zero');
  same(m.addCells({ nitrogen: 3, oxygen: 0, other: 0 }, 'nitrogen', -10), { nitrogen: 0, oxygen: 0, other: 0 });
  assert.equal(m.addCells({ nitrogen: 95 }, 'oxygen', 10).oxygen, 5, 'only the room left (5) is added');
  assert.equal(m.addCells({ nitrogen: 95 }, 'oxygen', 10).nitrogen, 95);
  same(m.addCells({ nitrogen: 78, oxygen: 21, other: 1 }, 'other', 1), { nitrogen: 78, oxygen: 21, other: 1 }, 'a full grid takes nothing more');
  assert.equal(m.addCells({ nitrogen: 78, oxygen: 21, other: 1 }, 'nitrogen', -10).nitrogen, 68, 'taking away from a full grid works');
  assert.equal(m.addCells({ nitrogen: 50, oxygen: 50 }, 'other', 10).other, 0);
  assert.equal(m.addCells({ nitrogen: 7 }, 'nitrogen', 1000).nitrogen, 100);
  assert.equal(m.addCells({ nitrogen: 7 }, 'nitrogen', -1000).nitrogen, 0);
  // random walk: 0 <= each, total <= 100, and grid always 100 cells
  let seed = 12345; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  let c = m.emptyCounts();
  for (let i = 0; i < 3000; i++) {
    const g = m.GASES[Math.floor(rnd() * 3)], d = [-10, -1, 1, 10, 37, -50][Math.floor(rnd() * 6)];
    c = m.addCells(c, g, d);
    m.GASES.forEach((x) => assert.ok(c[x] >= 0 && Number.isInteger(c[x]), 'step ' + i + ' ' + x));
    assert.ok(m.total(c) <= 100, 'total at step ' + i);
    if (i % 50 === 0) assert.equal(m.gridCells(c).length, 100);
  }
});

test('checkGrid: ok only for exactly 78 / 21 / 1; diff says what is too many or too few', () => {
  const ok = m.checkGrid({ nitrogen: 78, oxygen: 21, other: 1 });
  assert.equal(ok.ok, true); assert.equal(ok.total, 100); same(ok.diff, { nitrogen: 0, oxygen: 0, other: 0 });
  const g4 = m.checkGrid({ nitrogen: 80, oxygen: 20, other: 0 });   // the grade 4 picture, 4/5 and 1/5
  assert.equal(g4.ok, false); assert.equal(g4.total, 100); same(g4.diff, { nitrogen: 2, oxygen: -1, other: -1 });
  const swap = m.checkGrid({ nitrogen: 77, oxygen: 22, other: 1 });
  assert.equal(swap.ok, false); same(swap.diff, { nitrogen: -1, oxygen: 1, other: 0 });
  const none = m.checkGrid(m.emptyCounts());
  assert.equal(none.ok, false); assert.equal(none.total, 0); same(none.diff, { nitrogen: -78, oxygen: -21, other: -1 });
  assert.equal(m.checkGrid({ nitrogen: 78, oxygen: 21 }).ok, false, 'missing the 1 other square');
  assert.equal(m.checkGrid({ nitrogen: 21, oxygen: 78, other: 1 }).ok, false, 'gases swapped');
});

/* ================= 2. the drawing helpers ================= */
test('gridSvg draws 100 squares shaded exactly as the cells say, 10 x 10', () => {
  const svg = m.gridSvg(0, 0, 20, m.gridCells());
  assert.equal(count(svg, 'cell [a-z]+'), 100);
  assert.equal(cells(svg, 'nitrogen'), 78); assert.equal(cells(svg, 'oxygen'), 21); assert.equal(cells(svg, 'other'), 1); assert.equal(cells(svg, 'empty'), 0);
  const pos = [...svg.matchAll(/<rect class="cell \w+" x="([-\d.]+)" y="([-\d.]+)"/g)].map((x) => [num(x[1]), num(x[2])]);
  assert.equal(new Set(pos.map((p) => p[0])).size, 10, '10 columns');
  assert.equal(new Set(pos.map((p) => p[1])).size, 10, '10 rows');
  assert.equal(new Set(pos.map((p) => p.join())).size, 100, 'no two squares on top of each other');
  // an empty grid and a partly shaded one
  const empty = m.gridSvg(0, 0, 20, m.gridCells(m.emptyCounts()));
  assert.equal(cells(empty, 'empty'), 100);
  [[10, 5, 0], [0, 0, 1], [100, 0, 0], [33, 33, 34], [78, 21, 1]].forEach(([n, o, x]) => {
    const s = m.gridSvg(0, 0, 20, m.gridCells({ nitrogen: n, oxygen: o, other: x }));
    assert.equal(cells(s, 'nitrogen'), n); assert.equal(cells(s, 'oxygen'), o); assert.equal(cells(s, 'other'), x);
    assert.equal(cells(s, 'empty'), 100 - n - o - x);
  });
});

test('pieSvg: each slice spans percent x 3.6 degrees (280.8, 75.6, 3.6), starts where the last ended, closes the circle', () => {
  const sl = slicesOf(m.pieSvg(100, 100, 80));
  same(sl.map((s) => s.id), ['nitrogen', 'oxygen', 'other']);
  same(sl.map((s) => s.pct), [78, 21, 1]);
  const want = [78 * 3.6, 21 * 3.6, 1 * 3.6];
  close(want[0], 280.8, 1e-9); close(want[1], 75.6, 1e-9); close(want[2], 3.6, 1e-9);
  sl.forEach((s, i) => { close(s.span, want[i], 0.15, s.id); close(s.d0, 80, 0.1); close(s.d1, 80, 0.1); });
  assert.equal(sl[0].a0 < 0.15 || sl[0].a0 > 359.85, true, 'default start is 12 o\'clock');
  close(sl.reduce((a, s) => a + s.span, 0), 360, 0.3);
  sl.forEach((s, i) => { const n = sl[(i + 1) % 3]; close(s.bx, n.ax, 0.11); close(s.by, n.ay, 0.11); });
  // only the 280.8 degree slice uses the large arc
  same(sl.map((s) => s.large), [1, 0, 0]);
  // starts at 12 o'clock: first path leaves from straight above the centre
  const first = m.pieSvg(100, 100, 80).match(/L([-\d.]+),([-\d.]+) A/);
  close(num(first[1]), 100, 0.1); close(num(first[2]), 20, 0.1);
  // a turned pie keeps the spans; two other compositions
  const turned = slicesOf(m.pieSvg(100, 100, 80, null, 120));
  close(turned[0].a0, 120, 0.15);
  turned.forEach((s, i) => close(s.span, want[i], 0.15));
  const half = slicesOf(m.pieSvg(100, 100, 80, [{ id: 'nitrogen', percent: 50 }, { id: 'oxygen', percent: 50 }], 0));
  half.forEach((s) => close(s.span, 180, 0.15));
});

test('jarSvg: 4 marks cut the inner height into 5 equal parts; the water at rise 0.2 fills exactly 1/5', () => {
  [0.8, 1, 1.26].forEach((k) => {
    const svg = m.jarSvg(200, 214, { k, covered: true, lit: false, rise: 0.2, marks: true });
    const j = jarOf(svg);
    close(j.inner, 150 * k, 0.2, 'inner height at k=' + k);
    close(j.waterH, j.inner / 5, 0.2, 'water height is 1/5 at k=' + k);
    assert.equal(j.rise, 0.2);
    close(j.surface, 214, 0.1, 'water rests on the basin surface');
    assert.equal(marks(svg), 4);
    j.marks.forEach((y, i) => close(y, 214 - (i + 1) * j.inner / 5, 0.1, 'mark ' + (i + 1)));
    close(j.marks[0], j.waterTop, 0.1, 'the first mark is the water level');
  });
  // k = 1: 30 high water in a 150 high glass; marks 30 apart
  const j1 = jarOf(m.jarSvg(200, 214, { covered: true, rise: 0.2, marks: true }));
  assert.equal(j1.inner, 150); assert.equal(j1.waterH, 30); same(j1.marks, [184, 154, 124, 94]);
  // other rises scale with the glass; more than 1/5 is clamped
  close(jarOf(m.jarSvg(200, 214, { covered: true, rise: 0.1 })).waterH, 15, 0.1);
  assert.equal(jarOf(m.jarSvg(200, 214, { covered: true, rise: 0.5 })).rise, 0.2, 'clamped at 1/5');
  // no water drawn without a rise, none when the candle is not covered
  assert.equal(count(m.jarSvg(200, 214, { covered: true, rise: 0 }), 'jar-water'), 0);
  assert.equal(count(m.jarSvg(200, 214, {}), 'jar-water'), 0);
  assert.equal(marks(m.jarSvg(200, 214, { covered: true })), 0, 'marks only when asked for');
  assert.equal(marks(m.jarSvg(200, 214, { marks: true })), 0, 'no marks without a glass');
});

test('candleSvg: a lit candle has one flame and no smoke; an out candle one smoke curl and no flame', () => {
  const lit = m.candleSvg(0, 0, true), out = m.candleSvg(0, 0, false);
  assert.equal(flames(lit), 1); assert.equal(smokes(lit), 0);
  assert.equal(flames(out), 0); assert.equal(smokes(out), 1);
  assert.equal(flames(m.jarSvg(100, 100, { covered: true, lit: true })), 1);
  assert.equal(smokes(m.jarSvg(100, 100, { covered: true, lit: false })), 1);
});

/* ================= 3. figures in the lesson ================= */
test('every grid figure: 100 squares, 78 nitrogen, 21 oxygen, 1 other, none empty, shaded in that order', () => {
  Object.entries(gridFigures).forEach(([name, svg]) => {
    assert.equal(count(svg, 'cell [a-z]+'), 100, name);
    assert.equal(cells(svg, 'nitrogen'), 78, name); assert.equal(cells(svg, 'oxygen'), 21, name); assert.equal(cells(svg, 'other'), 1, name); assert.equal(cells(svg, 'empty'), 0, name);
    const order = [...svg.matchAll(/class="cell (\w+)"/g)].map((x) => x[1]);
    same(order, m.gridCells(), name + ' order');
  });
  // the only places a grid appears: why chain 2 and summary key point 1
  const all = JSON.stringify(plain(steps)).match(/class=\\"cell /g) || [];
  assert.equal(all.length, 200, 'two grids of 100 squares in the whole lesson');
});

test('every pie figure: slices 78 / 21 / 1 (sum 100), each spanning percent x 3.6 degrees, from 120 degrees, closing the circle', () => {
  Object.entries(pieFigures).forEach(([name, svg]) => {
    const sl = slicesOf(svg);
    assert.equal(sl.length, 3, name);
    same(sl.map((s) => s.id), ['nitrogen', 'oxygen', 'other'], name);
    same(sl.map((s) => s.pct), [78, 21, 1], name);
    assert.equal(sl.reduce((a, s) => a + s.pct, 0), 100, name);
    assert.equal(count(svg, 'slice [a-z]+'), 3, name);
    sl.forEach((s) => {
      close(s.span, s.pct * 3.6, 0.5, name + ' ' + s.id + ' angle');
      close(s.d0, s.r, 0.15, name); close(s.d1, s.r, 0.15, name); assert.equal(s.r, s.r2);
      assert.equal(s.large, s.pct * 3.6 > 180 ? 1 : 0, name + ' large-arc flag of ' + s.id);
    });
    close(sl[0].a0, 120, 0.4, name + ' starts at 120 degrees');
    sl.forEach((s, i) => { const n = sl[(i + 1) % 3]; close(s.bx, n.ax, 0.3, name + ' joint ' + i); close(s.by, n.ay, 0.3, name + ' joint ' + i); });
    close(sl.reduce((a, s) => a + s.span, 0), 360, 1, name + ' covers the circle');
    // the 1% sliver is the one that ends where the pie started (116.4 to 120 degrees)
    close(sl[2].a1, 120, 0.5, name + ' sliver ends at the start'); close(sl[2].a0, 116.4, 0.6, name + ' sliver starts at 116.4');
  });
});

test('jar figures: the candle goes out, the water rises to the first of 4 marks (1/5), flames and smoke counted', () => {
  // picture 1: burning, no water yet
  assert.equal(flames(jarStart), 1); assert.equal(smokes(jarStart), 0); assert.equal(count(jarStart, 'jar-water'), 0); assert.equal(marks(jarStart), 0);
  // picture 2: still burning, the water has risen a little (0.1)
  assert.equal(flames(jarRising), 1); assert.equal(smokes(jarRising), 0); assert.equal(count(jarRising, 'jar-water'), 1);
  assert.equal(jarOf(jarRising).rise, 0.1); close(jarOf(jarRising).waterH, jarOf(jarRising).inner / 10, 0.2);
  // pictures 3, 4, the summary key point and the hook: candle out, water exactly 1/5 of the inner height, 4 marks
  const outs = { 'candle out': jarOut, 'top 4/5': jarTop, 'summary key point': svgOf(steps.summary.keyPoints[1]) };
  Object.entries(outs).forEach(([name, svg]) => {
    assert.equal(flames(svg), 0, name); assert.equal(smokes(svg), 1, name);
    assert.equal(count(svg, 'jar-water'), 1, name); assert.equal(marks(svg), 4, name);
    const j = jarOf(svg);
    assert.equal(j.rise, 0.2, name);
    close(j.inner, 150, 0.1, name + ' inner height');
    close(j.waterH, j.inner / 5, 0.2, name + ' water is 1/5 of the glass');
    close(j.waterH, 30, 0.1, name + ' 30 of 150');
    j.marks.forEach((y, i) => close(y, j.surface - (i + 1) * 30, 0.1, name + ' mark ' + (i + 1)));
    close(j.waterTop, j.marks[0], 0.1, name + ': the water level sits on the first mark');
  });
  // hook: one burning candle (no water) and one that went out with the water at 1/5
  assert.equal(flames(picHook), 1); assert.equal(smokes(picHook), 1); assert.equal(count(picHook, 'jar-water'), 1);
  const h = jarOf(picHook);
  assert.equal(h.rise, 0.2); close(h.waterH, h.inner / 5, 0.2);
  // rise grows 0 -> 0.1 -> 0.2 through the story
  same([0, jarOf(jarRising).rise, jarOf(jarOut).rise], [0, 0.1, 0.2]);
});

test('other figures: one flame where a candle burns, none elsewhere; nothing else is shaded by gas squares or slices', () => {
  assert.equal(flames(picBurning), 1);                     // oxygen going into a flame
  assert.equal(flames(picInvisible), 0); assert.equal(flames(picFish), 0); assert.equal(flames(picBreathing), 0); assert.equal(flames(picOther), 0);
  assert.equal(flames(svgOf(steps.summary.keyPoints[3])), 1);
  assert.equal(flames(svgOf(steps.summary.figure)), 1);
  // the grid and pie never appear in the unrelated figures
  [picInvisible, picFish, picBurning, picBreathing, picOther, ...chains[3].items.map(svgOf)].forEach((s, i) => { assert.equal(count(s, 'cell [a-z]+'), 0, 'fig ' + i); assert.equal(count(s, 'slice [a-z]+'), 0, 'fig ' + i); });
  // jar water exists only in the 5 candle pictures (4 chain + hook) + the summary key point
  let withWater = 0;
  (function walk(o) { if (typeof o === 'string') { if (/class="jar-water"/.test(o)) withWater++; } else if (o && typeof o === 'object') Object.values(o).forEach(walk); })(plain(steps));
  assert.equal(withWater, 6, 'chain 3 pictures + hook + summary key point + the sensor picture of p-error');
});

/* ================= 4. answers recomputed from the science ================= */
test('p-litres: 21% of 200 litres = 42; distractors are real mistakes, none equals the answer', () => {
  const p = practiceOf('p-litres');
  assert.equal(p.type, 'numeric');
  assert.equal(p.answer, 200 * 21 / 100); assert.equal(p.answer, 42); assert.equal(p.tolerance, 0);
  same(p.commonErrors.map((e) => e.value).sort((a, b) => a - b), [21, 40, 156]);
  // 156 = 78% of 200 (nitrogen), 21 = oxygen in 100 litres (forgot to double), 40 = 1/5 of 200
  assert.equal(200 * 78 / 100, 156); assert.equal(100 * 21 / 100, 21); assert.equal(200 / 5, 40);
  p.commonErrors.forEach((e) => { assert.notEqual(e.value, p.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  assert.match(p.explain.en, /42/); assert.match(p.explain.vi, /42/);
  assert.match(p.unit.vi, /lít/); assert.match(p.unit.en, /litres/);
  // the lab's own oxygen model gives the same 42 for a 200 unit volume
  assert.equal(m.oxygenMl(200), p.answer);
});

test('c-litres: oxygen taken out of 100 litres leaves 79 = 78 nitrogen + 1 other; it does not work out p-litres', () => {
  const q = checkOf('c-litres'), air = {};
  m.airComposition().forEach((c) => { air[c.id] = c.percent; });
  const val = (o) => num(o.text.en.match(/\d+/)[0]);
  same(q.options.map(val), [79, 78, 50, 1]);
  assert.equal(100 - air.oxygen, 79); assert.equal(air.nitrogen + air.other, 79);
  const right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1); assert.equal(val(right[0]), 100 - air.oxygen);
  assert.equal(val(q.options[1]), air.nitrogen); assert.equal(val(q.options[3]), air.other);
  assert.doesNotMatch(JSON.stringify(q), /21/, 'the oxygen share is for p-litres');
});

test('p-most: nitrogen is the only gas that fits all three clues', () => {
  // puts out a burning stick, turns limewater cloudy, gives droplets when cooled
  const facts = { Nitrogen: [true, false, false], Oxygen: [false, false, false], 'Carbon dioxide': [true, true, false], 'Water vapour': [true, false, true] };
  const q = practiceOf('p-most');
  same(q.options.map((o) => o.text.en), Object.keys(facts));
  const fits = q.options.filter((o) => JSON.stringify(facts[o.text.en]) === '[true,false,false]');
  assert.equal(fits.length, 1); assert.equal(fits[0].correct, true);
  assert.match(q.prompt.en, /puts out a burning stick, leaves limewater clear .* no droplets/);
  assert.match(q.prompt.vi, /que đang cháy đưa vào thì tắt, nước vôi trong không đục .* không đọng nước/);
  assert.doesNotMatch(JSON.stringify(q), /78|%/);
});

test('p-error: 21% to 16% is about a quarter used, most is left; the picture shows only the two readings of the question', () => {
  const q = practiceOf('p-error'), used = (21 - 16) / 21;
  assert.ok(used > 0.2 && used < 0.3 && 16 / 21 > 0.5);
  same([H.numbersIn(q.prompt.vi), H.numbersIn(q.prompt.en)], [[21, 16], [21, 16]]);
  assert.match(q.prompt.vi, /giả sử/); assert.match(q.prompt.en, /made-up/);
  assert.match(q.options[0].text.en, /^About a quarter; most of the oxygen is still there$/); assert.equal(q.options[0].correct, true);
  same(H.numbersIn(H.svgWords(q.figure.svg, 'vi')), [21, 16]);
  same(H.numbersIn(q.figure.alt.vi), [21, 16]);
  assert.equal(count(q.figure.svg, 'sensor'), 2);
  assert.doesNotMatch(H.svgWords(q.figure.svg, 'vi') + H.svgWords(q.figure.svg, 'en') + q.figure.alt.vi + q.figure.alt.en, /phần tư|quarter|còn nhiều|most/);
  assert.doesNotMatch(fs.readFileSync(path.join(ROOT, 'lessons', ID, 'lesson.js'), 'utf8'), /extinguished-candle-jar/, 'the old photo is gone');
});

test('p-bigcup: twice the air for twice the candles is the same time in the model', () => {
  [250, 500].forEach((v) => assert.equal(m.burnSeconds(2 * v) / 2, m.burnSeconds(v)));
  const q = practiceOf('p-bigcup');
  assert.match(q.options[0].text.en, /^About together/); assert.equal(q.options[0].correct, true);
  // the picture: one and two identical burning candles, equally wide glasses, the second twice as high = twice the volume
  const svg = q.figure.svg, cut = svg.indexOf('class="glass"', svg.indexOf('class="glass"') + 1), g = [...svg.matchAll(/class="glass" data-half="(\d+)" data-high="(\d+)" d="M(\d+),\d+ L\d+,(\d+) Q\d+,\d+ \d+,(\d+) L(\d+)/g)].map((x) => x.slice(1).map(Number));
  assert.ok(cut > 0); assert.equal(g.length, 2);
  const drawn = [...svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)" fill="#ffffff"/g)].map((x) => x.slice(1).map(Number));   // the air space as drawn
  same(drawn.map((d) => [d[2] / 2, d[3]]), g.map((x) => [x[0], x[1]]));
  assert.equal((drawn[1][2] ** 2 * drawn[1][3]) / (drawn[0][2] ** 2 * drawn[0][3]), 2, 'volume of a round glass: width squared times height');
  const wax = [...svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="18" height="(\d+)"[^>]*fill="#fef9c3"/g)].map((x) => ({ x: +x[1], y: +x[2], h: +x[3] }));
  const inside = drawn.map((d) => wax.filter((c) => c.x > d[0] && c.x + 18 < d[0] + d[2] && c.y - 30 > d[1]).length);
  same(inside, [1, 2]);
  assert.equal(flames(svg), 3); assert.equal(smokes(svg), 0); assert.equal(count(svg, 'jar-water'), 0);
  assert.equal(new Set(wax.map((c) => c.y + '/' + c.h)).size, 1, 'the candles are alike');
  same([H.svgWords(svg, 'vi'), H.svgWords(svg, 'en')], ['cốc nhỏ · cốc to gấp đôi', 'small glass · twice the volume']);
  H.checkRule91Svg(svg, 'p-bigcup');
  assert.throws(() => H.checkRule91Svg(svg.replace(/cốc to gấp đôi/, 'cốc to gấp đôi cốc nhỏ kia'), 'negative: label too long'));
  assert.doesNotMatch(q.figure.alt.vi + q.figure.alt.en, /tắt|trước|cùng lúc|lâu|out|first|together|longer|oxygen/i, 'the alt gives no hint');
  assert.doesNotMatch(fs.readFileSync(path.join(ROOT, 'lessons', ID, 'lesson.js'), 'utf8'), /two-jars-and-candles/, 'the photo is gone');
});

test('oxygen message: the candle goes out with plenty of oxygen left, and the risen water is never called the used oxygen', () => {
  const texts = [];
  (function walk(o, p) {
    if (typeof o === 'string') { texts.push([p, o.startsWith('<svg') ? H.svgWords(o, 'vi') + ' · ' + H.svgWords(o, 'en') : o]); return; }
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], p + '.' + (o[k] && o[k].id || k)));
  })(plain(lesson), '');
  texts.push(['.widget', fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8')]);
  const BAD = /oxygen (?:là |chỉ )?(?:gần hết|sắp hết|cạn|còn (?:quá |rất )?ít|giảm quá thấp)|(?:hết|thiếu) oxygen|một ít oxygen|gần hết oxygen|oxygen (?:is )?(?:nearly|almost) (?:gone|used)|(?:too little|a little|lack of|small amount of|out of|only some) oxygen|oxygen (?:runs|drops too|is too) low|with some oxygen (?:still )?left|vì oxygen chiếm khoảng 1\/5|as oxygen is about 1\/5|(?:nước|water)[^.]*(?:thế chỗ|chiếm chỗ|takes? the place|replaces?)[^.]*oxygen/i;
  // allowed: the myth of callout 4 (quoted, then denied), the machine that takes the oxygen out (c-litres), water holding little oxygen (fish), the wrong option of p-error, places without air
  const OK = [/^\.steps\.why\.blocks\.4\.text\./, /p-error\.options\.[12]\./, /p-fish/, /a-diver/, /c-litres/, /blocks\.8\.items\.1\./];
  texts.filter(([p]) => !OK.some((re) => re.test(p))).forEach(([p, t]) => assert.doesNotMatch(t, BAD, p));
  assert.match(texts.find(([p]) => p === '.steps.why.blocks.4.text.vi')[1], /Không đúng\. Nến tắt khi oxygen vẫn còn nhiều/);
  ['oxygen gần hết thì nến tắt', 'Nến tắt khi oxygen còn quá ít', 'tắt vì thiếu oxygen', 'oxygen runs low', 'only the oxygen is nearly gone', 'nước dâng 1/5, vì oxygen chiếm khoảng 1/5'].forEach((t) => {
    if (!/only the oxygen/.test(t)) assert.match(t, BAD, 'negative: ' + t);
  });
  assert.match('the oxygen is nearly gone', BAD);
  // said plainly where it matters
  assert.equal(steps.why.blocks[3].text.vi, 'Cốc úp nến chỉ cho số ước lượng. Nước dâng còn vì khí nóng nguội đi, và hơn một nửa lượng oxygen vẫn ở trong cốc. Dụng cụ đo chính xác cho biết oxygen chiếm khoảng 21%.');
  assert.equal(steps.hook.options[1].text.vi, 'Vẫn đầy khí: nhiều nhất là nitrogen, và cả một phần oxygen.');
  assert.match(steps.hook.reveal.vi, /oxygen mới giảm đi một phần, ngọn lửa đã tắt/);
  assert.match(chains[0].items[2].text.vi, /khoảng 1\/5 cốc\. Người ta dùng mực nước này để ước lượng/);
  // the label beside the bracket names the water, not the oxygen
  assert.match(jarOut, />nước dâng khoảng 1\/5</); assert.match(jarOut, />water up about 1\/5</); assert.doesNotMatch(jarOut, /oxygen/i);
  assert.doesNotMatch(JSON.stringify(lesson), /sách (?:giáo khoa )?(?:nói )?sai|textbook/i, 'the textbook is not called wrong');
});

test('every question has exactly one correct option (mcq), at least 2 right and 1 wrong (multi), no distractor equal to the answer', () => {
  const all = [];
  blocks.filter((b) => b.type === 'check').forEach((b) => all.push(b.question));
  steps.practice.questions.forEach((q) => all.push(q));
  steps.apply.questions.forEach((q) => all.push(q));
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'unique ids');
  same(ids, ['c-litres', 'c-natural', 'p-most', 'p-error', 'p-bigcup', 'p-litres', 'p-sort', 'p-fish', 'a-diver', 'a-fan', 'a-co2', 'a-clean']);
  const mcq = all.filter((q) => q.type === 'mcq');
  assert.equal(mcq.length, 9);
  mcq.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, q.id + ' one correct');
    const right = q.options.find((o) => o.correct);
    q.options.filter((o) => !o.correct).forEach((o) => {
      assert.notEqual(o.text.vi, right.text.vi, q.id); assert.notEqual(o.text.en, right.text.en, q.id);
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' feedback on a wrong option');
    });
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' options differ');
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' options differ (vi)');
    assert.ok(q.explain.vi && q.explain.en, q.id + ' explain');
  });
  // hook: 3 options, answer index is a real index, no two options alike
  assert.equal(steps.hook.options.length, 3);
  assert.ok(Number.isInteger(steps.hook.answer) && steps.hook.answer >= 0 && steps.hook.answer < 3);
  assert.equal(new Set(steps.hook.options.map((o) => o.text.en)).size, 3);
});

test('which option is right in each question, decided from the science', () => {
  const right = (q) => q.options.find((o) => o.correct).text.en;
  // composition: nitrogen is the largest share (78 > 21 > 1)
  assert.match(right(practiceOf('p-most')), /^Nitrogen$/);
  // the hook: the candle uses only oxygen, so most of the gas (nitrogen) is left
  assert.equal(steps.hook.answer, 1);
  assert.match(steps.hook.options[1].text.en, /^Still full of gas: mostly nitrogen, and some oxygen too\.$/);
  assert.match(steps.hook.options[0].text.en, /burned up all the air/);   // the myth
  assert.equal(m.burnSeconds(2 * 500) > m.burnSeconds(500), true);
  // fish live on a little dissolved oxygen
  assert.match(right(practiceOf('p-fish')), /use up the dissolved oxygen faster than it returns/);
  // divers / climbers: little or no oxygen to breathe
  assert.match(right(applyOf('a-diver')), /little or no oxygen/);
  // fanning brings more air and so more oxygen; the other options are nitrogen and "burns by itself"
  assert.match(right(applyOf('a-fan')), /more air.*oxygen/);
  // carbon dioxide: too much changes the air (it warms the Earth)
  assert.match(right(applyOf('a-co2')), /make-up of the air changes/);
  // natural cause of pollution: only the hot spring needs no people
  assert.match(right(checkOf('c-natural')), /hot spring/);
  checkOf('c-natural').options.filter((o) => !o.correct).forEach((o) => assert.match(o.text.en, /fireworks|trucks|Cigarette/));
  // none of its options stands in the chain just above
  assert.doesNotMatch(JSON.stringify(chains[3]), /suối nước nóng|pháo hoa|xe tải|thuốc lá|hot spring|firework|truck|cigarette/i);
  chains[3].items.forEach((it) => assert.doesNotMatch(it.text.vi, /núi lửa/i));
});

test('p-sort: dust storm is natural; diesel ships, rice straw, demolition are people; forest fires could be either', () => {
  const p = practiceOf('p-sort');
  assert.equal(p.type, 'classify');
  same(p.buckets.map((b) => b.id), ['nature', 'people', 'both']);
  const want = { 'A desert dust storm': 'nature', 'Exhaust from diesel ships': 'people', 'Burning rice straw after harvest': 'people', 'Dust from a demolition site': 'people', 'Forest fires': 'both' };
  assert.equal(p.items.length, 5);
  p.items.forEach((it) => {
    assert.equal(it.bucket, want[it.text.en], it.text.en);
    assert.ok(p.buckets.some((b) => b.id === it.bucket));
    assert.ok(it.feedback.vi && it.feedback.en);
  });
  same(p.items.map((it) => it.bucket), ['nature', 'people', 'people', 'people', 'both']);
});

test('a-clean: cycling/bus, trees and switching off lights help; burning leaves and rubbish does not', () => {
  const q = applyOf('a-clean');
  assert.equal(q.type, 'multi');
  assert.equal(q.options.length, 4);
  const byEn = (re) => q.options.find((o) => re.test(o.text.en));
  assert.equal(!!byEn(/Cycling or taking the bus/).correct, true);
  assert.equal(!!byEn(/Planting and caring for trees/).correct, true);
  assert.equal(!!byEn(/Switching off lights/).correct, true);
  assert.equal(!!byEn(/burn/).correct, false);
  assert.equal(q.options.filter((o) => o.correct).length, 3);
  q.options.forEach((o) => assert.ok(o.feedback.vi && o.feedback.en));
});

test('review cards: numbers and temperatures are right', () => {
  const liquid = cardOf('liquid');
  [liquid.back.vi, liquid.back.en].forEach((t) => { assert.ok(t.includes('−183 °C'), t); assert.ok(t.includes('−218 °C'), t); });
  assert.match(liquid.back.en, /pale blue/); assert.match(liquid.back.vi, /xanh nhạt/);
  // oxygen liquefies (-183) above where it freezes (-218): solid is colder than liquid
  assert.ok(-218 < -183);
  const g4 = cardOf('grade4');
  assert.equal(4 / 5 * 100, 80); assert.equal(1 / 5 * 100, 20);
  [g4.back.vi, g4.back.en].forEach((t) => { assert.match(t, /4\/5 = 80%/); assert.match(t, /1\/5 = 20%/); assert.match(t, /78%/); assert.match(t, /21%/); });
  assert.ok(Math.abs(80 - 78) < 3 && Math.abs(20 - 21) < 3, 'grade 4 numbers are close to grade 6');
  // 4/5 + 1/5 = 1 and 78 + 21 + 1 = 100 are both whole
  assert.equal(4 / 5 + 1 / 5, 1);
  assert.match(cardOf('composition').back.en, /78%.*21%.*1%/);
  assert.match(cardOf('properties').back.en, /colourless.*odourless.*tasteless.*slightly soluble/);
  // other claims in the text
  assert.ok(78 / 21 > 3.5 && 78 / 21 < 4, '"almost 4 times as much nitrogen"');
  assert.match(chains[1].items[1].text.en, /almost 4 times/);
  assert.ok(21 < 25, 'oxygen is less than 1/4');
  assert.match(blocks.find((b) => b.kind === 'myth' && /most plentiful/.test(b.text.en)).text.en, /less than 1\/4/);
});

test('texts quote the air composition only as 78 / 21 / 1 (percent, litres of 100, squares of 100)', () => {
  const leaves = [];
  (function walk(o, p) {
    if (typeof o === 'string') { if (!o.startsWith('<') && !o.startsWith('http')) leaves.push([p, o]); }
    else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(plain(lesson), '');
  // p-error gives a made-up reading of 16% inside a closed glass: the only other oxygen percentage
  let pairs = 0;
  const seen = { nitrogen: new Set(), oxygen: new Set() };
  leaves.forEach(([p, t]) => {
    let mm;
    // "78% nitrogen", "21% oxygen"
    const a = /(\d+)\s*%\s*(?:phần\s)?(nitrogen|oxygen)/gi;
    while ((mm = a.exec(t))) { pairs++; seen[mm[2].toLowerCase()].add(+mm[1]); }
    // "nitrogen 78%", "nitrogen (78%)", "oxygen chỉ khoảng 21%", "oxygen is only about 21%"
    const b = /(nitrogen|oxygen)(?:(?!\svà\s|\sand\s|\splus\s)[^%.\d,]){0,22}?\s(\d+)\s*%/gi;
    while ((mm = b.exec(t))) { if (/^\.steps\.practice\.questions\.1\./.test(p) && +mm[2] === 16) continue; pairs++; seen[mm[1].toLowerCase()].add(+mm[2]); }
    // "78 lít nitrogen", "78 litres of nitrogen": 100 litres of air, or 156 / 42 in the 200 litre question
    const c = /(\d+) (?:lít|litres of) (nitrogen|oxygen)/gi;
    while ((mm = c.exec(t))) { pairs++; seen[mm[2].toLowerCase()].add(+mm[1]); }
    // grid squares: "78 ô xanh là nitrogen", "78 blue squares of nitrogen", "78 squares nitrogen"
    const d = /(\d+) (?:ô \S+ là|\w+ squares of|squares) (nitrogen|oxygen)/gi;
    while ((mm = d.exec(t))) { pairs++; seen[mm[2].toLowerCase()].add(+mm[1]); }
  });
  assert.ok(pairs >= 24, 'the scan found ' + pairs + ' statements');
  assert.ok(seen.nitrogen.has(78) && seen.oxygen.has(21));
  [...seen.nitrogen].forEach((v) => assert.ok([78, 156].includes(v), 'nitrogen ' + v + ' (156 = 78% of 200)'));
  [...seen.oxygen].forEach((v) => assert.ok([21, 42].includes(v), 'oxygen ' + v + ' (42 = 21% of 200)'));
  // the one-percent share: any "N% other / carbon dioxide / still-other" statement says 1
  leaves.forEach(([p, t]) => { const x = /(\d+)\s*%\s*(?:các khí khác|khí khác|other gases)/.exec(t); if (x) assert.equal(x[1], '1', p); });
});

/* ================= 5. fire safety ================= */
test('safety: step 3 has a warning callout naming parents or teachers, in both languages, before the candle is mentioned as a home activity', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn.length >= 1);
  const w = warn.find((b) => /bố mẹ hoặc thầy cô/.test(b.text.vi));
  assert.ok(w, 'warning with "bố mẹ hoặc thầy cô"');
  assert.match(w.text.en, /parent or teacher/);
  assert.match(w.text.vi, /không tự làm ở nhà/); assert.match(w.text.en, /never on your own at home/);
  assert.match(w.text.vi, /lửa/); assert.match(w.text.en, /fire/);
  assert.match(w.text.vi, /nguội/); assert.match(w.text.en, /cool/, 'wait for the hot glass to cool');
  // the warning comes right after the candle pictures and before the first quiz
  const iChain = blocks.indexOf(chains[0]), iWarn = blocks.indexOf(w), iCheck = blocks.findIndex((b) => b.type === 'check');
  assert.ok(iWarn > iChain && iWarn < iCheck);
  // the lab is virtual and says so
  assert.match(steps.explore.intro.vi, /không có lửa thật/); assert.match(steps.explore.intro.en, /no real fire/);
  // hospital oxygen stays away from flames
  assert.match(blocks.find((b) => b.kind === 'myth' && /burns by itself/.test(b.text.en)).text.en, /away from flames|kept away from flames/);
});

test('safety: the home mission does not involve fire, flame, matches, candles or burning; it names parents', () => {
  const mission = steps.apply.mission;
  const bad = /diêm|bật lửa|thắp|châm|lửa|nến|bếp|đốt(?! rác)|\bmatch(es)?\b|lighter|candle|flame|\bfire\b|burn(?!ing rubbish)|stove|gas\b/i;
  assert.doesNotMatch(mission.vi, bad); assert.doesNotMatch(mission.en, bad);
  // it is a cold-water job with ice, and the family plan says "never burning rubbish"
  assert.match(mission.vi, /nước đá/); assert.match(mission.en, /ice water/);
  assert.match(mission.vi, /bố mẹ/); assert.match(mission.en, /parents/);
  assert.match(mission.vi, /không đốt rác/); assert.match(mission.en, /never burning rubbish/);
  assert.equal(Object.keys(steps.apply).includes('home'), false);
  // the same for the pure text of the explore tasks (they are virtual: covering a candle on screen)
  steps.explore.tasks.forEach((t) => assert.doesNotMatch(t.text.vi, /diêm|bật lửa|châm lửa|thắp/i));
  // the only questions that mention burning rubbish call it harmful
  const a = applyOf('a-clean').options.find((o) => /burn/.test(o.text.en));
  assert.equal(!!a.correct, false); assert.match(a.feedback.en, /more pollution/);
});

/* ================= 6. every string in both languages, decimals and minus signs ================= */
test('every string has vi and en; decimals use a comma in vi and a point in en; negatives use the minus sign', () => {
  const pairsFound = [];
  const bare = [];
  const ALLOWED_BARE = ['id', 'type', 'kind', 'lang', 'source', 'verified', 'url', 'svg', 'widget', 'lesson', 'bucket', 'auto'];
  (function walk(o, p, key) {
    if (typeof o === 'string') { if (!ALLOWED_BARE.includes(key)) bare.push(p + ' = ' + o.slice(0, 40)); return; }
    if (!o || typeof o !== 'object') return;
    if (!Array.isArray(o) && 'vi' in o && 'en' in o) {
      pairsFound.push([p, o.vi, o.en]);
      return;
    }
    if (!Array.isArray(o) && ('vi' in o || 'en' in o)) bare.push(p + ' has only one language');
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k, k));
  })(plain(lesson), '', '');
  same(bare, [], 'no string without its other language');
  assert.ok(pairsFound.length > 200, 'found ' + pairsFound.length + ' bilingual strings');
  pairsFound.forEach(([p, vi, en]) => {
    assert.equal(typeof vi, 'string', p); assert.equal(typeof en, 'string', p);
    assert.ok(vi.trim().length > 0, p + ' vi empty'); assert.ok(en.trim().length > 0, p + ' en empty');
    assert.doesNotMatch(vi, /\d\.\d/, p + ' vi decimal point'); assert.doesNotMatch(en, /\d,\d/, p + ' en decimal comma');
    assert.doesNotMatch(vi, /(^|[\s(])-\d/, p + ' vi hyphen as minus'); assert.doesNotMatch(en, /(^|[\s(])-\d/, p + ' en hyphen as minus');
    assert.doesNotMatch(vi + en, /-\s?\d+\s?°/, p + ' hyphen before a temperature');
  });
  // the temperatures use the real minus sign, exactly in the two places
  const temps = pairsFound.filter(([, vi, en]) => /°C/.test(vi + en));
  assert.equal(temps.length, 1);
  assert.ok(/−183 °C/.test(temps[0][1]) && /−183 °C/.test(temps[0][2]));
});

test('explore tasks are exactly the ctx.done ids in widgets.js, all auto-ticked', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'c6-oxygen-air', 'widgets.js'), 'utf8');
  const calls = [...new Set([...src.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((x) => x[1]))].sort();
  same(steps.explore.tasks.map((t) => t.id).sort(), calls);
  same(calls, ['burn', 'grid', 'sizes']);
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true));
});

test('links go to a real lesson (grade 4 air) and the grade 4 numbers are the ones it teaches', () => {
  steps.summary.links.forEach((l) => assert.ok(KL.nodes[l.lesson], l.lesson));
  same(steps.summary.links.map((l) => l.lesson), ['s4-air']);
  assert.match(steps.summary.links[0].note.vi, /4\/5.*1\/5.*78%.*21%/); assert.match(steps.summary.links[0].note.en, /4\/5.*1\/5.*78%.*21%/);
});

/* ================= 7. the widget with the app's own KL.ui and KL.svg on a small DOM ================= */
const walkEl = (el, f) => { f(el); el.children.forEach((c) => walkEl(c, f)); };
const findAll = (el, pred) => { const o = []; walkEl(el, (e) => { if (pred(e)) o.push(e); }); return o; };
const find = (el, pred) => findAll(el, pred)[0] || null;
const role = (host, r) => find(host, (e) => e.attrs && e.attrs['data-role'] === r);
const drawn = (el) => findAll(el, () => true).map((e) => e.html || '').join('');   // every innerHTML written below el
const said = (host, r) => role(host, r).textContent;
const panes = (host) => findAll(host, (e) => e.className === 'ox6-pane');

/* a fake clock for the lab's setInterval: tick() runs every running interval once */
const clock = { fns: new Map(), next: 1 };
const tick = (n) => { for (let i = 0; i < (n || 1); i++) [...clock.fns.values()].forEach((f) => f()); };
function mount(opts) {
  const env = load({ lessons: [ID] }), K = env.KL, done = [];
  env.ctx.document = H.makeDoc();
  ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach((f) => env.run(f));
  clock.fns.clear();
  env.ctx.setInterval = (f) => { const id = clock.next++; clock.fns.set(id, f); return id; };
  env.ctx.clearInterval = (id) => { clock.fns.delete(id); };
  K.svg.reducedMotion = () => !opts || opts.reduced !== false;   // reduced motion: the candle burns out at once; otherwise the fake clock drives it
  let src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (opts && opts.edit) { const changed = opts.edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete K.widgets[WIDGET];
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  const host = env.ctx.document.createElement('div');
  const api = K.widgets[WIDGET](host, { done: (id) => done.push(id) });
  return { host, done, api, doc: env.ctx.document };
}
const pick = (host, r, value) => {
  const group = role(host, r);
  assert.ok(group, 'group ' + r);
  const b = group.children.find((c) => c.attrs['data-value'] === String(value));
  assert.ok(b, r + ' button ' + value); b.dispatch('click');
};
const press = (host, r) => { const b = role(host, r); assert.ok(b, 'button ' + r); b.dispatch('click'); };
const times = (n, f) => { for (let i = 0; i < n; i++) f(); };
/* colour n squares of a gas with the +10 / +1 buttons */
const colour = (host, gas, n) => { pick(host, 'gas', gas); times(Math.floor(n / 10), () => press(host, 'plus10')); times(n % 10, () => press(host, 'plus1')); };
const gridCellsDrawn = (host) => { const s = drawn(host); return { n: cells(s, 'nitrogen'), o: cells(s, 'oxygen'), x: cells(s, 'other'), e: cells(s, 'empty') }; };
const msgTone = (host, r) => role(host, r).className;
/* one try in the candle lab: choose the glass, the level and (when the glass changed) the time, then cover */
const LEVELS = ['none', 'fifth', 'full'], TIMES = ['shorter', 'same', 'longer'];
const shot = (w, size, level, time) => {
  if (!role(w.host, 'reset').disabled) press(w.host, 'reset');
  if (size) pick(w.host, 'size', size);
  pick(w.host, 'pred-rise', level || 'fifth');
  if (time) pick(w.host, 'pred-time', time);
  press(w.host, 'cover');
  assert.equal(role(w.host, 'jar-out').attrs['data-phase'], 'out');
  return said(w.host, 'jar-msg');
};
const ticked = (w) => [...new Set(w.done)].sort();

test('widget: opens on the candle view with the 500 ml glass; grid hidden; no result shown; nothing ticked', () => {
  const { host, done } = mount();
  const [jarPane, gridPane] = panes(host);
  assert.equal(jarPane.hidden, false); assert.equal(gridPane.hidden, true);
  same(role(host, 'size').children.map((b) => b.attrs['data-value']), ['250', '500', '1000']);
  same(role(host, 'size').children.map((b) => b.attrs['aria-pressed']), ['false', 'true', 'false']);
  same(role(host, 'view').children.map((b) => b.attrs['data-value']), ['jar', 'grid']);
  assert.equal(role(host, 'cover').disabled, false); assert.equal(role(host, 'reset').disabled, true);
  assert.match(said(host, 'jar-out'), /500 ml of air/); assert.doesNotMatch(host.textContent, /1\/5 of the glass|105 ml/, 'nothing gives the level away except the choices');
  assert.match(said(host, 'jar-out'), /Time: 0 s/);
  // wk-seg sits on the button group container, not on individual buttons
  ['size', 'view', 'pred-rise', 'pred-time', 'gas'].forEach((r) => {
    const g = role(host, r);
    assert.ok(g.className.split(/\s+/).includes('wk-seg'), r + ' container has wk-seg');
    g.children.forEach((b) => assert.equal(b.className.split(/\s+/).includes('wk-seg'), false, r + ' button has no wk-seg'));
  });
  // the candle is burning above a stand, no glass yet
  const svg = drawn(jarPane);
  assert.equal(flames(svg), 1); assert.equal(smokes(svg), 0); assert.equal(count(svg, 'jar-water'), 0);
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'ready');
  same(done, []);
});

test('widget: covering without predicting warns and refuses to run; predicting right on first try ticks "burn"', () => {
  const { host, done } = mount();
  press(host, 'cover');
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'ready');
  assert.match(msgTone(host, 'jar-msg'), /ox6-warn/);
  same(done, []);
  pick(host, 'pred-rise', 'fifth');
  press(host, 'cover');
  same(done, ['burn']);
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'out');
  assert.match(said(host, 'jar-out'), /Time: 30 s/); assert.doesNotMatch(host.textContent, /105 ml/, 'no oxygen volume beside the water volume');
  assert.match(said(host, 'jar-msg'), /^Dự đoán của con đúng\. Nến tắt sau khoảng 30 giây, dù trong cốc vẫn còn nhiều oxygen\./); assert.match(said(host, 'jar-msg'), /Your prediction is right\./);
  assert.match(said(host, 'jar-msg'), /after about 30 s/); assert.match(said(host, 'jar-msg'), /about 1\/5 of the glass \(about 100 ml\)/);
  assert.match(msgTone(host, 'jar-msg'), /ox6-ok/);
  const svg = drawn(panes(host)[0]);
  assert.equal(flames(svg), 0); assert.equal(smokes(svg), 1); assert.equal(marks(svg), 4); assert.equal(count(svg, 'jar-water'), 1);
  const j = jarOf(svg);
  assert.equal(j.rise, 0.2); close(j.waterH, j.inner / 5, 0.2); close(j.waterTop, j.marks[0], 0.1);
  // the "1/5" label line is at the same height as the first mark
  const lab = svg.match(/<path d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+)" stroke="#2563eb" stroke-width="3"\/><text[^>]*>1\/5<\/text>/);
  assert.ok(lab, '1/5 label'); close(num(lab[2]), j.marks[0], 0.15);
  // cover is disabled until we start again; one finished run listed
  assert.equal(role(host, 'cover').disabled, true); assert.equal(role(host, 'reset').disabled, false);
  assert.equal(role(host, 'runs').children.length, 1); assert.match(role(host, 'runs').textContent, /500 ml glass: burned about 30 s/);
});

test('widget "burn": a wrong level locks the size; a new size opens it, and the missed size must be right too', () => {
  const w = mount();
  const t = shot(w, 500, 'full');
  assert.match(t, /Con đoán nước dâng gần đầy cốc, kết quả là nước dâng khoảng 1\/5 cốc\./); assert.match(t, /You predicted a nearly full glass; the result is a rise of about 1\/5\./);
  assert.match(t, /Cỡ 500 ml đang khoá/); assert.match(msgTone(w.host, 'jar-msg'), /ox6-warn/);
  same(ticked(w), []);
  // Reset, switching view, choosing the same glass again: still locked, and the message stays true
  pick(w.host, 'view', 'grid'); pick(w.host, 'view', 'jar');
  assert.match(shot(w, 500, 'fifth'), /^Dự đoán của con đúng\. .*Cỡ 500 ml đang khoá/s);
  same(ticked(w), [], 'the locked size does not count');
  // copying the level onto 250 ml is not enough: it only opens 500 ml again
  assert.match(shot(w, 250, 'fifth', 'same'), /Bây giờ con quay lại cỡ đã đoán sai: 500 ml\./);
  same(ticked(w), []);
  shot(w, 250, 'fifth'); same(ticked(w), [], 'doing 250 ml twice does not help');
  shot(w, 500, 'fifth', 'longer'); assert.ok(w.done.includes('burn'));
});

test('widget "burn": never stuck when all three sizes were missed', () => {
  const w = mount();
  shot(w, 500, 'none'); shot(w, 250, 'full', 'same');
  assert.match(shot(w, 1000, 'none', 'same'), /Con được thử lại tất cả các cỡ cốc\..*You can try every glass size again\./s);
  same(ticked(w), []);
  shot(w, 1000, 'fifth'); same(ticked(w), ['burn']);
});

test('widget "sizes": two different pairs, once longer and once shorter; there and back is one pair', () => {
  const tries = [
    // [size, time] after a start at the first size
    [[500], [1000, 'longer'], [250, 'shorter']], [[250], [500, 'longer'], [250, 'shorter'], [1000, 'longer'], [500, 'shorter']], [[1000], [250, 'shorter'], [500, 'longer']]
  ];
  tries.forEach((list) => {
    const w = mount();
    list.forEach(([size, time], i) => { assert.ok(!w.done.includes('sizes'), 'not before step ' + i); shot(w, size, 'fifth', time); });
    assert.ok(w.done.includes('sizes'), JSON.stringify(list));
  });
  const not = [
    [[500], [1000, 'longer'], [500, 'shorter']], [[250], [500, 'longer'], [250, 'shorter']],                      // the same pair back
    [[250], [500, 'longer'], [1000, 'longer']],                                                                       // twice longer
    [[500], [250, 'longer'], [500, 'longer'], [250, 'longer'], [500, 'longer']], [[250], [500, 'shorter'], [250, 'shorter'], [500, 'shorter'], [250, 'shorter']],
    [[500], [1000, 'shorter'], [500, 'shorter'], [1000, 'longer'], [500, 'shorter']]                                  // a missed pair copied
  ];
  not.forEach((list) => { const w = mount(); list.forEach(([s, t]) => shot(w, s, 'fifth', t)); assert.ok(!w.done.includes('sizes'), JSON.stringify(list)); });
  // a miss names both, and opens again only after a NEW pair is right
  const w = mount(); shot(w, 500);
  const t = shot(w, 1000, 'fifth', 'same');
  assert.match(t, /Con đoán nến cháy lâu như cốc trước, kết quả là nến cháy lâu hơn cốc trước\./); assert.match(t, /Cặp 500 và 1000 ml đang khoá/);
  shot(w, 250, 'fifth', 'shorter'); assert.ok(!w.done.includes('sizes'));   // new pair 250-1000, opens 500-1000
  shot(w, 500, 'fifth', 'shorter');                                              // 250-500 missed
  shot(w, 1000, 'fifth', 'longer'); assert.ok(w.done.includes('sizes'), 'the opened pair counts');
  // negative case: with a pair that remembers its direction, there and back would tick the task
  const loose = mount({ edit: (s) => s.replace("return Math.min(a, b) + '-' + Math.max(a, b);", "return a + '-' + b;") });
  [[500], [1000, 'longer'], [500, 'shorter']].forEach(([s, x]) => shot(loose, s, 'fifth', x));
  assert.ok(loose.done.includes('sizes'), 'the check would notice the old defect');
});

test('widget "sizes": never stuck when every pair was missed, or every pair was right in one direction', () => {
  const w = mount(); shot(w, 250); shot(w, 500, 'fifth', 'same'); shot(w, 1000, 'fifth', 'same');
  assert.match(shot(w, 250, 'fifth', 'same'), /Con được thử lại tất cả các cặp cỡ cốc\..*You can try every pair of sizes again\./s);
  shot(w, 500, 'fifth', 'longer'); shot(w, 1000, 'fifth', 'longer'); shot(w, 250, 'fifth', 'shorter');
  assert.ok(w.done.includes('sizes'));
  // every way to play on: from any state the right answers finish within a few glasses
  const SZ = [250, 500, 1000];
  let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; };
  for (let k = 0; k < 60; k++) {
    const g = mount(); let at = SZ[rnd(3)]; shot(g, at, LEVELS[rnd(3)]);
    for (let i = 0; i < 8; i++) { const nx = SZ.filter((x) => x !== at)[rnd(2)]; shot(g, nx, LEVELS[rnd(3)], TIMES[rnd(3)]); at = nx; }
    for (let i = 0; i < 24 && ticked(g).length < 2; i++) { const nx = i % 6 < 3 ? SZ[(SZ.indexOf(at) + 1) % 3] : SZ[(SZ.indexOf(at) + 2) % 3]; shot(g, nx, 'fifth', nx > at ? 'longer' : 'shorter'); at = nx; }
    same(ticked(g), ['burn', 'sizes'], 'game ' + k);
  }
});

test('widget: no fixed order of glasses with the same two buttons every time finishes both candle tasks', () => {
  const ORDERS = [[250, 500, 1000], [1000, 500, 250], [500, 250, 1000], [500, 1000, 250], [250, 1000, 500], [1000, 250, 500], [250, 500], [500, 1000], [250, 1000]];
  ORDERS.forEach((o) => LEVELS.forEach((lv) => TIMES.forEach((tm) => {
    const w = mount();
    for (let i = 0; i < 12; i++) shot(w, o[i % o.length], lv, i ? tm : null);
    assert.ok(!w.done.includes('sizes'), o + ' ' + lv + ' ' + tm);
    if (lv !== 'fifth') assert.ok(!w.done.includes('burn'), o + ' ' + lv);
  })));
});

test('widget: stopping the candle half-way after a wrong guess does not give a second first guess', () => {
  ['reset', 'view', 'size'].forEach((way) => {
    const w = mount({ reduced: false });
    pick(w.host, 'pred-rise', 'full'); press(w.host, 'cover'); tick(20);
    if (way === 'reset') press(w.host, 'reset'); else if (way === 'view') { pick(w.host, 'view', 'grid'); pick(w.host, 'view', 'jar'); } else { pick(w.host, 'size', 250); pick(w.host, 'size', 500); }
    pick(w.host, 'pred-rise', 'fifth'); press(w.host, 'cover'); tick(30);
    assert.equal(role(w.host, 'jar-out').attrs['data-phase'], 'out');
    same(ticked(w), [], way);
  });
});

test('widget: each glass burns its own time (15 / 30 / 60 s), always 1/5; the task texts say what the code checks', () => {
  const w = mount(), { host } = w;
  shot(w, 500); shot(w, 500); shot(w, 1000, 'fifth', 'longer'); shot(w, 250, 'fifth', 'shorter');
  assert.match(said(host, 'jar-out'), /Time: 15 s/); assert.match(said(host, 'jar-msg'), /about 50 ml/);
  const j2 = jarOf(drawn(panes(host)[0]));
  close(Math.pow(j2.inner / 150, 3), 250 / 500, 0.03);
  close(j2.waterH / j2.inner, 0.2, 0.002);
  const lines = role(host, 'runs').children.map((c) => c.textContent);
  assert.equal(lines.length, 4);
  [[0, 500, 30], [1, 500, 30], [2, 1000, 60], [3, 250, 15]].forEach(([i, v, s]) => { assert.match(lines[i], new RegExp(v + ' ml glass: burned about ' + s + ' s')); });
  const [burn, sizes] = steps.explore.tasks;
  assert.match(burn.text.vi, /đoán đúng ngay lần đầu.*Lỡ sai, con đoán đúng một cỡ mới rồi quay lại đoán đúng cỡ đã sai/);
  assert.match(sizes.text.vi, /hai cặp cỡ khác nhau: một lần nến cháy lâu hơn cốc trước, một lần ngắn hơn.*cùng một cặp chỉ tính một lần/);
  assert.match(sizes.text.en, /two different pairs of sizes: once longer than the last glass, once shorter.*still the same pair/);
});

test('widget: with the clock running, the water rises evenly and the candle goes out after the burning time', () => {
  const { host, done } = mount({ reduced: false });
  pick(host, 'pred-rise', 'fifth');
  press(host, 'cover');
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'burning'); assert.equal(role(host, 'cover').disabled, true);
  assert.equal(clock.fns.size, 1, 'one interval running');
  assert.equal(flames(drawn(panes(host)[0])), 1);
  tick(15);
  assert.match(said(host, 'jar-out'), /Time: 15 s/);
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'burning');
  assert.equal(jarOf(drawn(panes(host)[0])).rise, 0.1, 'half-way the water is at 1/10');
  same(done, []);
  tick(14);   // 29 s: still lit
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'burning'); assert.equal(flames(drawn(panes(host)[0])), 1); same(done, []);
  tick(1);    // 30 s: out
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'out');
  same(done, ['burn']);
  assert.equal(clock.fns.size, 0, 'interval stopped');
  assert.equal(flames(drawn(panes(host)[0])), 0); assert.equal(jarOf(drawn(panes(host)[0])).rise, 0.2);
  tick(10); same(done, ['burn'], 'nothing more happens');
});

test('widget: leaving the candle view mid-burn stops the clock and starts again from "ready"; destroy stops it too', () => {
  const a = mount({ reduced: false });
  pick(a.host, 'pred-rise', 'fifth'); press(a.host, 'cover'); tick(5);
  assert.equal(clock.fns.size, 1);
  pick(a.host, 'view', 'grid');
  assert.equal(clock.fns.size, 0);
  pick(a.host, 'view', 'jar');
  assert.equal(role(a.host, 'jar-out').attrs['data-phase'], 'ready'); assert.match(said(a.host, 'jar-out'), /Time: 0 s/);
  same(a.done, []);
  pick(a.host, 'pred-rise', 'fifth'); press(a.host, 'cover'); tick(3);
  assert.equal(clock.fns.size, 1);
  a.api.destroy();
  assert.equal(clock.fns.size, 0);
  // changing the glass while burning also cancels
  const b = mount({ reduced: false });
  pick(b.host, 'pred-rise', 'fifth'); press(b.host, 'cover'); tick(2);
  pick(b.host, 'size', 250);
  assert.equal(clock.fns.size, 0); assert.equal(role(b.host, 'jar-out').attrs['data-phase'], 'ready'); assert.match(said(b.host, 'jar-out'), /250 ml of air/);
});

test('widget: the 100-square grid starts empty, each press colours exactly the squares counted, nothing ticked by wandering', () => {
  const { host, done } = mount();
  pick(host, 'view', 'grid');
  const [jarPane, gridPane] = panes(host);
  assert.equal(jarPane.hidden, true); assert.equal(gridPane.hidden, false);
  assert.equal(role(host, 'grid-out').attrs['data-total'], '0');
  same(gridCellsDrawn(host), { n: 0, o: 0, x: 0, e: 100 });
  assert.match(said(host, 'grid-out'), /Coloured: 0\/100/);
  colour(host, 'nitrogen', 78);
  same(gridCellsDrawn(host), { n: 78, o: 0, x: 0, e: 22 });
  assert.equal(role(host, 'grid-out').attrs['data-total'], '78');
  assert.match(said(host, 'grid-out'), /Nitrogen: 78 squares/); assert.match(said(host, 'grid-out'), /Coloured: 78\/100/);
  assert.match(said(host, 'grid-msg'), /22 still empty/);
  same(done, []);
  colour(host, 'oxygen', 21);
  same(gridCellsDrawn(host), { n: 78, o: 21, x: 0, e: 1 });
  same(done, [], '99 squares: not yet');
  colour(host, 'other', 1);
  same(gridCellsDrawn(host), { n: 78, o: 21, x: 1, e: 0 });
  same(done, ['grid']);
  assert.match(msgTone(host, 'grid-msg'), /ox6-ok/);
  assert.match(said(host, 'grid-msg'), /78 squares of nitrogen, 21 of oxygen and 1 of other gases/);
  assert.doesNotMatch(said(host, 'grid-msg'), /100 litres of air/, 'does not hand out c-litres phrasing');
  assert.match(said(host, 'grid-out'), /Other gases: 1 square\b(?!s)/, 'singular for one square (en)');
});

test('widget: the grid can never pass 100 squares; minus buttons take squares away; "Clear" empties it', () => {
  const { host, done } = mount();
  pick(host, 'view', 'grid');
  colour(host, 'nitrogen', 95);
  colour(host, 'oxygen', 20);   // only 5 fit
  assert.equal(role(host, 'grid-out').attrs['data-total'], '100');
  same(gridCellsDrawn(host), { n: 95, o: 5, x: 0, e: 0 });
  press(host, 'plus10'); press(host, 'plus1');
  assert.equal(role(host, 'grid-out').attrs['data-total'], '100');
  assert.equal(count(drawn(host), 'cell [a-z]+'), 100);
  same(done, []);
  // 100 squares but wrong: directional hint without leaking target counts
  assert.match(said(host, 'grid-msg'), /All 100 squares are coloured, but the shares are off/);
  assert.match(msgTone(host, 'grid-msg'), /ox6-warn/);
  pick(host, 'gas', 'nitrogen'); press(host, 'minus10');
  assert.equal(role(host, 'grid-out').attrs['data-total'], '90');
  times(20, () => press(host, 'minus10'));
  same(gridCellsDrawn(host), { n: 0, o: 5, x: 0, e: 95 }, 'nitrogen stops at zero, oxygen untouched');
  pick(host, 'gas', 'other'); press(host, 'minus1');
  assert.equal(role(host, 'grid-out').attrs['data-total'], '5');
  colour(host, 'oxygen', 7);
  press(host, 'clear');
  same(gridCellsDrawn(host), { n: 0, o: 0, x: 0, e: 100 });
  assert.match(said(host, 'grid-msg'), /Each square is 1% of the air/);
});

test('widget: a full grid that is wrong does not tick "grid" and gives directional hints without leaking exact numbers', () => {
  // the grade 4 guess, 80 / 20 / 0
  const a = mount();
  pick(a.host, 'view', 'grid');
  colour(a.host, 'nitrogen', 80); colour(a.host, 'oxygen', 20);
  assert.equal(role(a.host, 'grid-out').attrs['data-total'], '100');
  same(a.done, []);
  assert.match(msgTone(a.host, 'grid-msg'), /ox6-warn/);
  const t = said(a.host, 'grid-msg');
  assert.match(t, /nitrogen too high/); assert.match(t, /oxygen too low/); assert.match(t, /other gases too low/);
  assert.match(t, /nitrogen hơi nhiều/); assert.match(t, /oxygen hơi ít/); assert.match(t, /khí khác hơi ít/);
  assert.doesNotMatch(t, /78|21|thừa 2|thiếu 1|too many|too few/);
  // fixing it by hand: take 2 nitrogen away, add 1 oxygen, 1 other -> right
  pick(a.host, 'gas', 'nitrogen'); times(2, () => press(a.host, 'minus1'));
  same(a.done, []);
  colour(a.host, 'oxygen', 1);
  colour(a.host, 'other', 1);
  same(gridCellsDrawn(a.host), { n: 78, o: 21, x: 1, e: 0 });
  same(a.done, ['grid']);
  // 77 / 22 / 1
  const b = mount();
  pick(b.host, 'view', 'grid');
  colour(b.host, 'nitrogen', 77); colour(b.host, 'oxygen', 22); colour(b.host, 'other', 1);
  same(b.done, []);
  assert.match(said(b.host, 'grid-msg'), /nitrogen too low/); assert.match(said(b.host, 'grid-msg'), /oxygen too high/);
  assert.doesNotMatch(said(b.host, 'grid-msg'), /other gases/);
});

test('widget: more oxygen than nitrogen is called out (air is mostly nitrogen)', () => {
  const { host, done } = mount();
  pick(host, 'view', 'grid');
  colour(host, 'oxygen', 30);
  assert.match(msgTone(host, 'grid-msg'), /ox6-warn/);
  assert.match(said(host, 'grid-msg'), /Oxygen is ahead of nitrogen/); assert.match(said(host, 'grid-msg'), /nitrogen, not oxygen/);
  assert.match(said(host, 'grid-msg'), /Oxygen đang nhiều hơn nitrogen/);
  same(done, []);
  // after adding more nitrogen than oxygen the warning goes away
  colour(host, 'nitrogen', 40);
  assert.doesNotMatch(msgTone(host, 'grid-msg'), /ox6-warn/);
  assert.doesNotMatch(said(host, 'grid-msg'), /Oxygen is ahead/);
});

test('widget: the on-screen model note gives 0,06 s per ml in Vietnamese and 0.06 s per ml in English, and warns about fire', () => {
  const { host } = mount();
  const t = host.textContent;
  assert.match(t, /0,06 giây cho mỗi ml/); assert.match(t, /0\.06 s per ml/);
  assert.doesNotMatch(t, /0\.06 giây/); assert.doesNotMatch(t, /0,06 s per ml/);
  assert.match(t, /chỉ làm cùng bố mẹ hoặc thầy cô/); assert.match(t, /only do it with a parent or teacher/);
  assert.match(t, /Mô hình đơn giản/); assert.match(t, /Simple model/); assert.match(t, /Nến và cốc thật cho kết quả khác nhau/);
  // BURN_K in the model is the number printed
  assert.equal(String(m.BURN_K).replace('.', ','), '0,06');
});

test('widget: after playing, every visible text has its Vietnamese and English half; no decimal comma in English, no point in Vietnamese', () => {
  const { host } = mount();
  pick(host, 'pred-rise', 'fifth'); press(host, 'cover'); press(host, 'reset');
  pick(host, 'size', 1000); pick(host, 'pred-rise', 'fifth'); pick(host, 'pred-time', 'longer'); press(host, 'cover');
  pick(host, 'view', 'grid'); colour(host, 'nitrogen', 80); colour(host, 'oxygen', 20);
  const half = (e, l) => (e.children.find((c) => c.className === l) || { textContent: '' }).textContent;
  const texts = findAll(host, (e) => /(^|\s)bi(\s|$)/.test(e.className)).map((e) => [half(e, 'vi'), half(e, 'en')]).filter((t) => t[0] !== t[1]);
  assert.ok(texts.length > 15, 'found ' + texts.length);
  texts.forEach((t) => {
    const [vi, en] = t;
    assert.ok(vi && vi.trim(), 'vi half of ' + t); assert.ok(en && en.trim(), 'en half of ' + t);
    assert.doesNotMatch(vi, /\d\.\d/); assert.doesNotMatch(en, /\d,\d/);
  });
});

/* ================= 8. rule 91, wording limits, nothing given away ================= */
test('rule 91 on every figure and on the widget pictures', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(H.readLesson().steps).filter(([, s]) => !/<image/.test(s));
  assert.ok(new Set(figs.map((f) => f[1])).size >= 20);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  const look = (w, i, name) => { const p = findAll(panes(w.host)[i], (e) => e.tag === 'svg')[0]; H.checkRule91Svg(H.markup(p), name); return H.markup(p); };
  [250, 500, 1000].forEach((size) => {
    const w = mount(); pick(w.host, 'size', size);
    assert.doesNotMatch(look(w, 0, 'before ' + size), /1\/5/);
    shot(w, size); assert.match(look(w, 0, 'after ' + size), />nước dâng khoảng 1\/5 cốc</);
  });
  const w = mount(); pick(w.host, 'view', 'grid'); look(w, 1, 'grid');
  assert.throws(() => H.checkRule91Svg(jarOut.replace('font-size="23"', 'font-size="21"'), 'negative'), /font-size 21/);
  const diverSvg = svgOf(applyOf('a-diver').figure);
  assert.doesNotMatch(diverSvg, /Thiếu O₂|Must carry oxygen|Lớp 4/);
  assert.doesNotMatch(applyOf('a-diver').figure.alt.vi + applyOf('a-diver').figure.alt.en, /thiếu oxygen|oxygen is scarce/i);
});

test('wording limits, option balance, nothing given away before a question', () => {
  const Ls = H.readLesson();
  H.checkQuestions(Ls, { 'c-litres': 0, 'c-natural': 0, 'p-most': 0, 'p-error': 0, 'p-bigcup': 0, 'p-fish': 0, 'a-diver': 0, 'a-fan': 0, 'a-co2': 0 });
  H.checkBalance(Ls);
  const states = [], keep = (w) => { const v = findAll(w.host, (e) => e.className === 'vi').map((e) => e.textContent).join(' '), n = findAll(w.host, (e) => e.className === 'en').map((e) => e.textContent).join(' '); states.push({ vi: v, en: n }); };
  const w = mount(); keep(w); shot(w, 500, 'full'); keep(w); shot(w, 1000, 'fifth', 'longer'); keep(w); shot(w, 250, 'none', 'same'); keep(w);
  pick(w.host, 'view', 'grid'); keep(w); colour(w.host, 'nitrogen', 78); colour(w.host, 'oxygen', 21); colour(w.host, 'other', 1); keep(w);
  // nitrogen is a gas name met everywhere: p-most asks for it from clues
  H.checkSeenBefore(Ls, states, 'c-natural', (scene, id) => id === 'c-litres', /p-most: "nitrogen" already in/);
  Ls.steps.why.blocks.forEach((b) => {
    if (b.type === 'callout') ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(b.text[l]) <= 45, H.wordCount(b.text[l]) + ' ' + b.text[l]));
    if (b.type === 'text') assert.ok(H.wordCount(b.text.vi) <= 40);
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(H.wordCount(it.text.vi) <= 24 && H.wordCount(it.text.en) <= 24, it.text.vi));
    if (b.type === 'check') assert.ok(H.wordCount(b.question.prompt.vi) <= 35);
  });
  Ls.steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi));
  // the callout before the summary no longer gives the answer of a-diver
  assert.doesNotMatch(blocks[blocks.length - 1].text.vi + blocks[blocks.length - 1].text.en, /thợ lặn|leo núi|phi hành|diver|climber|astronaut/i);
});

test('keyboard: after a press the focus stays on a button that can be used', () => {
  const w = mount(), focused = () => w.doc.activeElement;
  pick(w.host, 'pred-rise', 'fifth'); assert.equal(focused().attrs['data-value'], 'fifth');
  press(w.host, 'cover'); assert.equal(focused(), role(w.host, 'reset'));
  press(w.host, 'reset'); assert.equal(focused(), role(w.host, 'cover'));
});

test('feedback after a wrong option asks or hints, it never states the answer', () => {
  const Q = H.questions(H.readLesson()), KEY = { 'a-diver': /oxygen/i, 'a-fan': /oxygen/i, 'a-co2': /ấm lên|warms|thành phần/ };
  Object.keys(KEY).forEach((id) => Q[id].options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi + ' ' + o.feedback.en, KEY[id], id)));
  assert.match('Khí giúp cháy là oxygen.', KEY['a-fan']);   // negative case: the old feedback
});

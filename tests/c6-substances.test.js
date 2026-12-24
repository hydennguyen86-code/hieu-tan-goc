/* Model, wording, figures and the widget run for c6-substances (KHTN 6 Bài 9: Sự đa dạng của chất).
 * The expected groups are written here by hand from the science, not read from the lesson. The widget runs with the app's own
 * js/components.js on a small DOM; every task is played by its own text, with the ways of guessing that must not count. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'c6-substances';
const W = ID + '/sort-lab';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const m = KL.widgets[W].model;
const plainOf = (x) => JSON.parse(JSON.stringify(x));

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


  return { attr, num, checkRule91Svg, rule91Negatives, allSvgs, markup, readLesson, mount, seenBefore, checkSeenBefore, checkQuestions, checkBalance, questions, wordCount, numbersIn, plain, svgWords, right };
}());

/* The truth: [natural?, living?] and physical? for every card, set by set, in the order on screen. */
const N = 'natural', X = 'manmade', LIV = 'living', NON = 'nonliving', PH = 'physical', CH = 'chemical';
const OBJECTS = [
  [['bamboo', N, LIV], ['pebble', N, NON], ['glass-cup', X, NON], ['bowl', X, NON], ['fish', N, LIV]],
  [['jumper', X, NON], ['cloud', N, NON], ['key', X, NON], ['moss', N, LIV], ['earthworm', N, LIV]]
];
const PROPS = [
  [['sugar-dissolve', PH], ['copper-conduct', PH], ['sugar-burn', CH], ['choco-melt', PH], ['iron-rust', CH]],
  [['wax-melt', PH], ['leaf-rot', CH], ['rice-spoil', CH], ['glass-clear', PH], ['rubber-stretch', PH]]
];
const BUCKETS = { origin: [N, X], living: [LIV, NON], props: [PH, CH] };
const TASK = { origin: 'sort-origin', living: 'sort-living', props: 'sort-props' };
const TASKS = ['sort-origin', 'sort-living', 'sort-props', 'full-board'];
const board = (mode, set) => (mode === 'props' ? PROPS[set] : OBJECTS[set]).map((c) => [c[0], mode === 'living' ? c[2] : c[1]]);
const other = (mode, b) => BUCKETS[mode].find((x) => x !== b);

test('c6-substances: version bumped to 2', () => {
  assert.equal(lesson.version, 2);
});

test('c6-substances: pure model classifications for objects and properties', () => {
  assert.equal(m.cards('origin').length, 10);
  assert.equal(m.cards('props').length, 10);
  [0, 1].forEach((s) => {
    ['origin', 'living', 'props'].forEach((mode) => {
      const want = board(mode, s);
      assert.deepEqual(plainOf(m.cards(mode, s).map((c) => c.id)), want.map((c) => c[0]), mode + ' set ' + s);
      want.forEach(([id, b]) => {
        assert.deepEqual(plainOf(m.check({ mode, id, bucket: b })), { ok: true, expected: b }, id);
        assert.deepEqual(plainOf(m.check({ mode, id, bucket: other(mode, b) })), { ok: false, expected: b }, id);
      });
      BUCKETS[mode].forEach((b) => assert.ok(want.filter((c) => c[1] === b).length >= 2, mode + ' set ' + s + ' has both groups'));
    });
    OBJECTS[s].forEach(([id, origin, living]) => assert.deepEqual(plainOf(m.kindOf(id)), { origin, living }));
    PROPS[s].forEach(([id, t]) => assert.equal(m.propertyType(id), t));
  });
  assert.equal(m.propertyType('water-boil'), null, 'the boiling card gave away c6sb-p3');
  assert.deepEqual(plainOf(m.check({ mode: 'origin', id: 'bamboo' })), { ok: false, expected: null });
});

test('c6-substances: every card explains its own group, in both languages, and gives no later answer', () => {
  m.OBJECT_CARDS.forEach((c) => {
    const k = m.kindOf(c.id);
    assert.match(c.explainLiving.vi, k.living === LIV ? /nên là vật sống\.$/ : /nên là vật không sống\.$/, c.id);
    assert.match(c.explainLiving.en, k.living === LIV ? /so it is living\.$/ : /so it is non-living\.$/, c.id);
    assert.match(c.explainOrigin.vi, k.origin === N ? /tự nhiên|tự hình thành|tự mọc/ : /con người|người thợ/, c.id);
    // c6sb-p1 asks about the substance inside a man-made thing: no card may talk about where the material comes from
    assert.doesNotMatch(c.explainOrigin.vi + c.explainOrigin.en, /cát|đất sét|sand|clay|cừu|sheep|gỗ|wood/i, c.id);
  });
  m.PROP_CARDS.forEach((c) => {
    const ph = c.propType === PH;
    assert.match(c.explain.vi, ph ? /→ tính chất vật lí\.$/ : /→ tính chất hoá học\./, c.id);
    assert.match(c.explain.en, ph ? /→ physical property\.$/ : /→ chemical property\./, c.id);
    if (!ph) { assert.match(c.explain.vi, /chất mới/); assert.match(c.explain.en, /new/); }
  });
  const by = (id) => m.PROP_CARDS.concat(m.OBJECT_CARDS).find((c) => c.id === id);
  assert.equal(by('glass-cup').explainOrigin.vi, 'Cốc thuỷ tinh do con người nấu chảy và tạo hình.');
  assert.equal(by('glass-cup').explainOrigin.en, 'People melt and shape glass to make a cup.');
  assert.equal(by('choco-melt').explain.vi, 'Vẫn là sôcôla, chỉ mềm ra → tính chất vật lí.');
  assert.match(by('cloud').explainLiving.vi, /bay là nhờ gió/);          // the ambiguous cards say why
  assert.match(by('rice-spoil').explain.vi, /không chỉ đổi mùi/);
  assert.match(by('rice-spoil').explain.vi, /Cơm thiu thì không ăn/);
});

test('c6-substances: verify all lesson classify buckets, MCQs and safety callout', () => {
  const pq = lesson.steps.practice.questions;
  const p2 = pq.find((q) => q.id === 'c6sb-p2');
  assert.deepEqual(Array.from(p2.items.map((i) => i.bucket)), ['object', 'substance', 'object', 'substance', 'substance', 'object']);
  assert.deepEqual(plainOf(p2.items.map((i) => i.text.vi)), ['Chiếc lốp xe đạp', 'Cao su', 'Quyển vở học sinh', 'Đường trắng', 'Nước tinh khiết', 'Viên gạch xây nhà']);

  const p4 = pq.find((q) => q.id === 'c6sb-p4');
  assert.deepEqual(Array.from(p4.items.map((i) => i.bucket)), ['physical', 'physical', 'chemical', 'chemical', 'chemical', 'physical']);
  p4.items.forEach((i) => assert.match(i.feedback.vi, i.bucket === PH ? /vật lí/ : /hoá học/));

  const right = (id) => H.right(H.questions(lesson)[id], 'vi');
  assert.equal(right('c6sb-p1'), 'Gỗ có sẵn trong tự nhiên, còn cái bàn do người làm');
  assert.equal(right('c6sb-p3'), 'Bình sai: trong bọt vẫn là nước, chỉ khác thể');
  assert.equal(right('c6sb-p6'), 'Nước biển, nước mắm và mồ hôi đều có muối ăn');
  assert.equal(right('c6sb-a1'), 'Chậu hành lá, gồm cây hành và cái chậu');
  assert.equal(right('c6sb-c2'), 'Chưa đủ, vì chỉ trộn màu mà chưa tạo chất mới');

  /* Safety warning in step 3 and safe home mission */
  const warn = lesson.steps.why.blocks.find((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn, 'warning callout present in why step');
  assert.match(warn.text.vi, /bố mẹ hoặc thầy cô/);
  assert.match(warn.text.vi, /không nếm/i);
  assert.match(H.questions(lesson)['c6sb-a2'].prompt.vi, /chỉ người lớn làm/);
  assert.doesNotMatch(lesson.steps.apply.mission.vi, /đốt|đèn cồn|lửa|đun/);
});

test('c6-substances: key figures contain expected scientific classifications and no leaked answers', () => {
  const chains = lesson.steps.why.blocks.filter((b) => b.type === 'chain');
  const objSvg = chains[0].items[0].svg;
  ['Tự nhiên', 'Nhân tạo', 'Vật sống', 'Không sống', 'Natural', 'Man-made', 'Living', 'Non-living'].forEach((s) => assert.ok(objSvg.includes('>' + s + '<'), s));
  const sugarSvg = chains[1].items[0].svg;
  assert.ok(sugarSvg.includes('Đường tan') && sugarSvg.includes('Đường cháy') && sugarSvg.includes('Ra than đen'));
  const p3 = lesson.steps.practice.questions.find((q) => q.id === 'c6sb-p3').figure;
  assert.ok(!/vật lí|hoá học|chất mới|hơi nước|physical|chemical|new substance|vapour/i.test(p3.svg), 'p3 figure must not leak property labels');
  assert.equal(p3.alt.vi, 'Hơi từ nồi nước đang sôi gặp tấm kính lạnh, trên kính có giọt; giọt thử ra là nước.');
  const fig = lesson.steps.apply.figure;
  assert.ok(!/sống|living|nhân tạo|man-made/i.test(H.svgWords(fig.svg, 'vi') + H.svgWords(fig.svg, 'en') + fig.alt.vi + fig.alt.en), 'apply figure must not say which one lives');
});

/* ---------- the widget, with real clicks ---------- */
function open(edit) {
  const w = H.mount(edit);
  const done = () => TASKS.filter((t) => w.calls.includes(t));
  return Object.assign(w, {
    done, tab: (v) => w.press({ value: v }), click: (card, bucket) => w.press({ card, bucket }), another: () => w.role('other-set').dispatch('click'),
    cards: () => w.role('list').children.map((r) => r.getAttribute('data-card')), msg: (l) => w.role('msg').text(l || 'vi'),
    open: (card) => w.buttons().filter((b) => b.getAttribute('data-card') === card).every((b) => !b.disabled)
  });
}
const sortAll = (w, mode, set, wrong) => board(mode, set).forEach(([id, b]) => w.click(id, (wrong || []).includes(id) ? other(mode, b) : b));

test('c6-substances: task texts say what the code checks, and playing them does each task', () => {
  const texts = plainOf(lesson.steps.explore.tasks);
  assert.deepEqual(texts.map((t) => t.id), TASKS);
  assert.equal(texts[0].text.vi, 'Ở tab Tự nhiên / Nhân tạo, xếp đúng ngay lần bấm đầu ít nhất 3 vật thể trong một bộ thẻ, có cả hai nhóm.');
  assert.equal(texts[0].text.en, 'In Natural / Man-made, sort at least 3 objects of one set right on the first click, with some in both groups.');
  assert.equal(texts[3].text.vi, 'Xếp đúng ngay lần bấm đầu cả 5 thẻ của một bộ thẻ.');
  texts.slice(0, 3).forEach((t) => { assert.match(t.text.vi, /ít nhất 3 .* có cả hai nhóm/); assert.match(t.text.en, /at least 3 .* both groups/); });
  assert.equal(m.NEED, 3);
  ['origin', 'living', 'props'].forEach((mode) => [0, 1].forEach((set) => {
    const w = open(); w.tab(mode); if (set) w.another();
    assert.deepEqual(w.cards(), board(mode, set).map((c) => c[0]));
    const seen = [];
    board(mode, set).forEach(([id, b], i) => {
      assert.ok(w.open(id)); w.click(id, b); seen.push(b);
      assert.ok(!w.open(id), 'one click per card');
      const pass = seen.length >= 3 && new Set(seen).size === 2;
      assert.deepEqual(w.done(), [TASK[mode]].filter(() => pass).concat(i === 4 ? ['full-board'] : []), mode + ' ' + set + ' card ' + (i + 1));
      assert.match(w.msg(), /^Đúng ngay lần bấm đầu! /); assert.match(w.msg('en'), /^Right on the first click! /);
    });
    assert.match(w.msg(), /Bộ này đúng 5\/5 thẻ\. Con có thể bấm Bộ thẻ khác\.$/);
  }));
  const w = open(); assert.deepEqual(w.calls, [], 'nothing is done on opening');
  ['origin', 'living', 'props'].forEach((mode) => { w.tab(mode); sortAll(w, mode, 0); });
  assert.deepEqual(w.done(), TASKS);
});

test('c6-substances: a wrong first click cannot be repaired; the explanation and the other set help on', () => {
  const w = open();
  w.click('bamboo', X); assert.match(w.msg(), /^Chưa đúng ở thẻ "Cây tre"\. .*không được tính\.$/); assert.match(w.msg('en'), /^Not quite on "Bamboo plant"/);
  w.buttons().filter((b) => b.getAttribute('data-card') === 'bamboo').forEach((b) => { assert.ok(b.disabled); (b.ls.click || []).forEach((f) => f({ target: b })); });   // even a forced click
  w.click('pebble', X); w.click('glass-cup', X); w.click('bowl', X);
  assert.deepEqual(w.done(), [], 'two right, one group');
  w.click('fish', N);
  assert.deepEqual(w.done(), ['sort-origin']);
  assert.match(w.msg(), /Bộ này đúng 3\/5 thẻ/);
  // the finished set opens for a new round only after the other set is sorted
  w.another(); assert.deepEqual(w.cards(), OBJECTS[1].map((c) => c[0]));
  w.another(); assert.deepEqual(w.cards(), OBJECTS[1].map((c) => c[0]), 'stays'); assert.match(w.msg(), /xếp hết 5 thẻ của bộ này đã/);
  sortAll(w, 'origin', 1, ['cloud']); assert.deepEqual(w.done(), ['sort-origin']);
  w.another(); assert.deepEqual(w.cards(), OBJECTS[0].map((c) => c[0])); assert.ok(w.open('bamboo'));
  sortAll(w, 'origin', 0); assert.deepEqual(w.done(), ['sort-origin', 'full-board']);
  // an unfinished set keeps its marks when the child looks at the other set or another tab
  const v = open(); v.click('bamboo', X); v.another(); v.another(); assert.ok(!v.open('bamboo')); v.tab('living'); assert.ok(v.open('bamboo')); v.tab('origin'); assert.ok(!v.open('bamboo'));
  assert.equal(v.buttons().filter((b) => b.getAttribute('data-role') === 'reset-tab').length, 0);
  // buttons are real toggles
  const seg = v.role('tabs'); assert.match(seg.className, /wk-seg/);
  assert.deepEqual(seg.children.map((b) => b.getAttribute('aria-pressed')), ['true', 'false', 'false']);
});

/** Plays every tab for two rounds of both sets with a fixed left/right rhythm (never reading a card). */
function rhythm(pat, restart, edit) {
  const w = open(edit); let i = 0;
  ['origin', 'living', 'props'].forEach((mode) => {
    w.tab(mode);
    [0, 1, 0, 1].forEach((set, r) => {
      if (r) w.another();
      if (restart) i = 0;
      board(mode, set).forEach(([id]) => { if (w.open(id)) w.click(id, BUCKETS[mode][pat[i++ % pat.length]]); });
    });
  });
  return w.done();
}
const PATTERNS = [[0], [1], [0, 1], [1, 0], [0, 0, 1], [0, 1, 0], [1, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
test('c6-substances: always the same button does nothing, no fixed rhythm finishes the tasks', () => {
  [[0], [1]].forEach((p) => assert.deepEqual(rhythm(p, true), []));
  PATTERNS.forEach((p) => [true, false].forEach((r) => assert.ok(!rhythm(p, r).includes('full-board'), 'rhythm ' + p.join('') + ' ' + r)));
  // negative cases: without "both groups", and with the old card order, the guessing would pay
  assert.deepEqual(rhythm([0], true, (s) => s.replace('Object.keys(groups).length === 2', 'true')), ['sort-origin', 'sort-props']);
  const whole = (sides) => PATTERNS.some((p) => sides.every((s, i) => s === p[i % p.length]));
  assert.ok(whole([0, 1, 1, 0, 1]), 'negative: with fish before bowl, left-right-right would sort the whole living set');
  ['origin', 'living', 'props'].forEach((mode) => [0, 1].forEach((set) => assert.ok(!whole(board(mode, set).map((c) => BUCKETS[mode].indexOf(c[1]))), mode + ' ' + set)));
});

test('c6-substances: rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(H.readLesson().steps).filter(([, s]) => !/<image/.test(s));
  assert.ok(new Set(figs.map((f) => f[1])).size >= 13);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test('c6-substances: wording limits, option balance, nothing given away before a question', () => {
  const Ls = H.readLesson();
  H.checkQuestions(Ls, { 'c6sb-c1': 0, 'c6sb-c2': 0, 'c6sb-p1': 0, 'c6sb-p3': 0, 'c6sb-p5': 0, 'c6sb-p6': 0, 'c6sb-a1': 0, 'c6sb-a2': 0, 'c6sb-a3': 0 });
  H.checkBalance(Ls);
  const states = [];
  ['origin', 'living', 'props'].forEach((mode) => [0, 1].forEach((set) => {
    const w = open(); w.tab(mode); if (set) w.another();
    board(mode, set).forEach(([id, b]) => { w.click(id, b); states.push({ vi: w.says('vi'), en: w.says('en') }); });
  }));
  H.checkSeenBefore(Ls, states, 'c6sb-p1');
  Ls.steps.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(H.wordCount(b.text.vi) <= 45, b.text.vi); if (b.type === 'text') assert.ok(H.wordCount(b.text.vi) <= 40); });
  Ls.steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi));
  // key words of the answers: neither the widget nor anything before the practice step may carry them
  const before = JSON.stringify([Ls.steps.hook, Ls.steps.explore, states, Ls.steps.why, Ls.steps.summary]);
  [/nước mắm|mồ hôi|fish sauce/, /cái bàn|the table is/, /dầu ăn|táo|sữa tươi|apple|milk/i, /lốp|cao su(?! →)|gạch|tyre|brick/, /hành lá|spring onion/].forEach((re) => assert.doesNotMatch(before, re));
  assert.doesNotMatch(before, /bọt (?:là|vẫn là|chứa) hơi nước/);
});

test('pressed buttons stay readable: the app paints them pale, so their text must be dark', () => {
  const css = fs.readFileSync(path.join(require('./helpers').ROOT, 'lessons/c6-substances/widgets.js'), 'utf8');
  const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  /* the three-class selector is what beats ".wk-seg button[aria-pressed]" of css/app.css */
  const rules = [...css.matchAll(/'(\.c6s-box \.c6s-(?:tab|pick)\[aria-pressed="true"\])\{background:(#\w{6});color:(#\w{6})/g)];
  assert.equal(rules.length, 2);
  rules.forEach((r) => assert.ok(ratio(r[2], r[3]) >= 4.5, r[1]));
  assert.ok(ratio('#dbeafe', '#ffffff') < 4.5, 'negative case: white on pale blue, as before');
});

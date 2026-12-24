/* b6-cell-division (KHTN 6 Bài 20): divider model (2^n cells), drawn figures (cells and nuclei counted from the SVG strings), questions and
 * answers recomputed, structure, rule 91 on every figure and widget state, and the machine played with the app's real KL.ui and KL.svg.
 * Expected values are worked out here, not read from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('node:vm');
const { load, ROOT } = require('./helpers');

const LESSON = 'b6-cell-division', ID = LESSON;
const { KL, ctx, run } = load({ lessons: [LESSON, 'b6-cells'] });
const W = KL.widgets[LESSON + '/divider'];
const M = W.model;
const lesson = KL.lessons[LESSON];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const near = (a, b, msg, eps) => assert.ok(Math.abs(a - b) <= (eps === undefined ? 0.15 : eps), (msg || '') + ' expected ' + b + ' got ' + a);
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const supVal = (s) => Number(s.split('').map((c) => SUPS.indexOf(c)).join(''));
const count = (s, re) => (s.match(re) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };

/* ================= 6. measuring and mounting tools ================= */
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
    env: env, root: root, calls: calls, model: KL.widgets[KL.lessons[ID].steps.explore.widget].model, KL: KL,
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

/* ---------- reading SVG strings ---------- */
const nucOf = (s) => count(s, /<circle class="nuc"/g);
const cellsOf = (s) => count(s, /<g class="cell">/g);
const cell2Of = (s) => count(s, /<g class="cell2">/g);
const textsAll = (s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
const textsVi = (s) => [...s.matchAll(/<text class="vi"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
const textsEn = (s) => [...s.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
const attr = (tag, k) => { const m = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
/** the <g class="cell"> groups of a figure, each with its outer shape and nuclei */
function groups(s, cls) {
  return [...s.matchAll(new RegExp('<g class="' + cls + '">(.*?)</g>', 'g'))].map((m) => {
    const inner = m[1];
    const shape = inner.match(/<(circle|rect|ellipse)\b(?![^>]*class="nuc")[^>]*>/)[0];
    const kind = shape.match(/^<(\w+)/)[1];
    const nuc = [...inner.matchAll(/<circle class="nuc"[^>]*>/g)].map((n) => ({ cx: +attr(n[0], 'cx'), cy: +attr(n[0], 'cy'), r: +attr(n[0], 'r') }));
    const o = { kind, nuc, fill: attr(shape, 'fill') };
    if (kind === 'circle') Object.assign(o, { cx: +attr(shape, 'cx'), cy: +attr(shape, 'cy'), r: +attr(shape, 'r'), w: 2 * +attr(shape, 'r'), h: 2 * +attr(shape, 'r') });
    else if (kind === 'ellipse') Object.assign(o, { cx: +attr(shape, 'cx'), cy: +attr(shape, 'cy'), rx: +attr(shape, 'rx'), ry: +attr(shape, 'ry'), w: 2 * +attr(shape, 'rx'), h: 2 * +attr(shape, 'ry') });
    else Object.assign(o, { x: +attr(shape, 'x'), y: +attr(shape, 'y'), w: +attr(shape, 'width'), h: +attr(shape, 'height'), cx: +attr(shape, 'x') + attr(shape, 'width') / 2, cy: +attr(shape, 'y') + attr(shape, 'height') / 2 });
    return o;
  });
}
const area = (g) => (g.kind === 'circle' ? Math.PI * g.r * g.r : g.kind === 'ellipse' ? Math.PI * g.rx * g.ry : g.w * g.h);
const pathsOf = (s, stroke) => [...s.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)]
  .filter((m) => !stroke || m[5] === stroke).map((m) => ({ x1: +m[1], y1: +m[2], x2: +m[3], y2: +m[4], w: +m[6] }));

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const [growPic, limitPic] = chains[0].items.map(svgOf);
const [splitPic, doublePic, powersPic] = chains[1].items.map(svgOf);
const [bodyPic, singlePic, scratchPic, replacePic] = chains[2].items.map(svgOf);
const hookPic = svgOf(steps.hook.figure);
const mapPic = svgOf(steps.summary.figure);

/* ---------- every question ---------- */
const qHook = steps.hook;
const questions = [].concat(checks, practice, apply);
const q = (id) => questions.find((x) => x.id === id);

/* ---------- every string of the lesson (both languages) ---------- */
const pairs = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if ('vi' in o || 'en' in o) { pairs.push({ where, o }); return; }
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson, 'lesson');
const everyText = [];            // {where, lang, text}: pairs, svg text, widget messages
pairs.forEach(({ where, o }) => { everyText.push({ where, lang: 'vi', text: o.vi }); everyText.push({ where, lang: 'en', text: o.en }); });
figures.forEach(({ where, fig }) => { textsVi(fig.svg).forEach((t) => everyText.push({ where: where + ' svg', lang: 'vi', text: t })); textsEn(fig.svg).forEach((t) => everyText.push({ where: where + ' svg', lang: 'en', text: t })); });
const widgetMessages = [];
const EVENTS = ['grew', 'limit', 'full', 'too-small', 'divided', 'max', 'reset', 'three-cells'];
EVENTS.forEach((ev) => { for (let n = ev === 'divided' ? 1 : 0; n <= 3; n++) widgetMessages.push({ ev, n, m: M.message(ev, { from: 1, n, size: 0 }) }); });
Object.keys(M.CASES).forEach((c) => [M.CASES[c].ask].concat(M.CASES[c].options).forEach((m) => widgetMessages.push({ ev: c, n: 0, m })));
widgetMessages.forEach(({ ev, n, m }) => { everyText.push({ where: 'message ' + ev + ' n=' + n, lang: 'vi', text: m.vi }); everyText.push({ where: 'message ' + ev + ' n=' + n, lang: 'en', text: m.en }); });

/* ================= 1. structure ================= */
test('the lesson validates and has the expected structure (version 5)', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, LESSON);
  assert.equal(lesson.version, 5);
  assert.equal(typeof W, 'function', 'widget registered');
  assert.equal(steps.explore.widget, LESSON + '/divider');
  assert.equal(chains.length, 3);
  same(chains.map((c) => c.items.length), [2, 3, 4]);
  assert.equal(checks.length, 2);
  same(blocks.filter((b) => b.type === 'callout').map((b) => b.kind), ['myth', 'myth', 'myth', 'tip', 'model']);
  assert.equal(practice.length, 7);
  assert.equal(apply.length, 3);
  assert.equal(steps.summary.keyPoints.length, 5);
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
});

test('manifest: grade 6 biology, needs b6-cells', () => {
  const n = KL.nodes[LESSON];
  assert.ok(n, 'in the manifest');
  assert.equal(n.grade, 6);
  assert.equal(n.subject, 'biology');
  same(n.prerequisites, ['b6-cells']);
  assert.ok(KL.nodeOrder.includes(LESSON));
  assert.ok(KL.nodeOrder.indexOf('b6-cells') < KL.nodeOrder.indexOf(LESSON), 'prerequisite comes first');
});

test('summary.links includes b6-cells (and b7-growth); there is a kind "connect" question about b6-cells', () => {
  const links = steps.summary.links.map((l) => l.lesson);
  assert.ok(links.includes('b6-cells'));
  assert.ok(links.includes('b7-growth'));
  links.forEach((id) => { assert.ok(KL.nodes[id], 'link target in manifest: ' + id); assert.ok(KL.nodeOrder.includes(id)); });
  steps.summary.links.forEach((l) => assert.ok(l.note.vi.trim() && l.note.en.trim(), 'link note'));
  const connect = [qHook].concat(questions).filter((x) => x.kind === 'connect');
  assert.ok(connect.length >= 1, 'at least one connect question');
  assert.equal(connect[0].id, 'p-connect-parts');
  assert.equal(connect[0].type, 'mcq');
  // it asks about the parts of a cell (the previous lesson): one undivided nucleus cannot serve two cells
  const right = connect[0].options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.vi, 'Chỉ một tế bào con có nhân');
  assert.equal(right[0].text.en, 'Only one daughter cell has a nucleus');
  const pic = connect[0].figure.svg;
  assert.equal(count(pic, /<g class="pinch">/g), 1); assert.equal(nucOf(pic), 1, 'one nucleus, not divided'); assert.equal(cellsOf(pic), 0);
  same(textsAll(pic).filter((t) => t === '?'), ['?', '?'], 'the two daughters are not drawn, they carry a question mark');
  assert.match(connect[0].figure.alt.vi, /một nhân nằm ở nửa trái/);
  assert.ok(steps.review.cards.some((c) => c.id === 'to-cells'), 'a review card also connects back');
});

test('ids are unique: questions, explore tasks, review cards', () => {
  const qids = questions.map((x) => x.id);
  assert.equal(new Set(qids).size, qids.length, 'question ids');
  qids.forEach((id) => assert.ok(id && typeof id === 'string'));
  same(qids, ['c-four', 'c-adult', 'p-steps', 'p-six', 'p-five', 'p-reach', 'p-no-divide', 'p-grow-or-divide', 'p-connect-parts', 'a-scratch', 'a-breakfast', 'a-soup']);
  const tids = steps.explore.tasks.map((t) => t.id);
  assert.equal(new Set(tids).size, tids.length, 'task ids');
  same(tids, ['grow-limit', 'first-split', 'three', 'reach']);
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true, t.id + ' is ticked by the widget'));
  const cids = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(cids).size, cids.length, 'card ids');
  assert.equal(cids.length, 8);
});

test('terms exist in both languages and include the textbook words', () => {
  const en = lesson.terms.map((t) => t.en.toLowerCase());
  ['daughter cell', 'parent cell', 'mature cell', 'metabolism', 'cell division', 'nucleus', 'cytoplasm', 'multicellular organism', 'single-celled organism', 'growth']
    .forEach((w) => assert.ok(en.includes(w), 'term ' + w));
  assert.equal(lesson.terms.length, 10);
  lesson.terms.forEach((t) => { assert.ok(t.vi.trim().length > 0 && t.en.trim().length > 0); assert.ok(!VN.test(t.en), 'en term has Vietnamese letters: ' + t.en); });
  assert.equal(new Set(lesson.terms.map((t) => t.vi)).size, lesson.terms.length, 'no repeated term');
});

/* ================= 2. both languages everywhere, number formats, nothing scary ================= */
test('every string has both vi and en, `en` has no Vietnamese letters, decimals follow each language', () => {
  const plainKeys = new Set(['id', 'kind', 'lang', 'source', 'verified', 'url', 'svg', 'widget', 'type', 'lesson', 'bucket']);
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if ('vi' in o || 'en' in o) { assert.equal(typeof o.vi, 'string', where + ' vi'); assert.equal(typeof o.en, 'string', where + ' en'); return; }
    Object.keys(o).forEach((k) => {
      if (typeof o[k] === 'string') assert.ok(plainKeys.has(k), where + '.' + k + ' is a plain string without vi/en');
      else walk(o[k], where + '.' + k);
    });
  })(lesson, 'lesson');
  assert.ok(pairs.length > 100, 'many bilingual pairs: ' + pairs.length);
  everyText.forEach(({ where, lang, text }) => {
    assert.ok(text.trim().length > 0, where + ' ' + lang + ' empty');
    if (lang === 'en') { assert.ok(!VN.test(text), where + ' en has Vietnamese letters: ' + text); assert.ok(!/\d,\d/.test(text), where + ' en decimal comma: ' + text); }
    else assert.ok(!/\d\.\d/.test(text), where + ' vi decimal point: ' + text);
  });
});

test('numbers of 1 000 and more use a space as thousands separator (lesson text, figure text, widget messages)', () => {
  everyText.forEach(({ where, lang, text }) => {
    assert.ok(!/(?<![\d.,])\d{4,}(?![\d.,])/.test(text), where + ' ' + lang + ' has an unspaced number: ' + text);
    assert.ok(!/\d[.,]\d{3}(?!\d)/.test(text), where + ' ' + lang + ' has . or , as thousands separator: ' + text);
  });
});

test('nothing scary: no tumour / cancer words anywhere (text, alt, svg, widget messages)', () => {
  const SCARY = /ung thư|khối u|cancer|tumo|carcinom|u ác/i;
  assert.ok(!SCARY.test(JSON.stringify(lesson)), 'lesson');
  everyText.forEach(({ where, text }) => assert.ok(!SCARY.test(text), where + ': ' + text));
  assert.ok(!SCARY.test(JSON.stringify(M.TARGETS)));
});

test('every figure has a bilingual alt, vi/en texts come in pairs, svg is well formed', () => {
  assert.equal(figures.length, 23);
  figures.forEach(({ where, fig }) => {
    assert.ok(fig.alt && fig.alt.vi.trim() && fig.alt.en.trim(), where + ' alt');
    assert.ok(!VN.test(fig.alt.en), where + ' alt en has Vietnamese letters');
    assert.ok(fig.svg.startsWith('<svg') && fig.svg.endsWith('</svg>'), where + ' svg');
    assert.equal(textsVi(fig.svg).length, textsEn(fig.svg).length, where + ' vi/en text count');
    assert.ok(textsVi(fig.svg).length >= 1 || textsAll(fig.svg).length === 0, where + ' has labels');
    assert.equal(count(fig.svg, /<g\b/g), count(fig.svg, /<\/g>/g), where + ' <g> balanced');
    assert.equal(count(fig.svg, /<svg\b/g), 1);
  });
});

test('every shape stays inside its viewBox', () => {
  figures.forEach(({ where, fig }) => {
    const vb = fig.svg.match(/viewBox="0 0 (\d+) (\d+)"/); const VW = +vb[1], VH = +vb[2];
    [...fig.svg.matchAll(/<circle\b[^>]*>/g)].forEach((m) => {
      const cx = +attr(m[0], 'cx'), cy = +attr(m[0], 'cy'), r = +attr(m[0], 'r');
      assert.ok(cx - r >= -0.5 && cx + r <= VW + 0.5 && cy - r >= -0.5 && cy + r <= VH + 0.5, where + ' circle ' + m[0]);
    });
    [...fig.svg.matchAll(/<ellipse\b[^>]*>/g)].forEach((m) => {
      const cx = +attr(m[0], 'cx'), cy = +attr(m[0], 'cy'), rx = +attr(m[0], 'rx'), ry = +attr(m[0], 'ry');
      assert.ok(cx - rx >= -0.5 && cx + rx <= VW + 0.5 && cy - ry >= -0.5 && cy + ry <= VH + 0.5, where + ' ellipse ' + m[0]);
    });
    [...fig.svg.matchAll(/<rect\b[^>]*>/g)].forEach((m) => {
      const x = +attr(m[0], 'x') || 0, y = +attr(m[0], 'y') || 0, w = +attr(m[0], 'width'), h = +attr(m[0], 'height');
      assert.ok(x >= -0.5 && y >= -0.5 && x + w <= VW + 0.5 && y + h <= VH + 0.5, where + ' rect ' + m[0]);
    });
  });
});

test('Rule 91: every figure (type >= 23 VI and >= 18 EN, four edges, label over label, label over drawing, 7 px free), with negative cases', () => {
  H.rule91Negatives();
  const seen = new Set();
  H.allSvgs(H.readLesson().steps).filter(([, x]) => !/<image/.test(x)).forEach(([where, x]) => {
    seen.add(x);
    H.checkRule91Svg(x, where).forEach((t) => assert.ok(t.en || t.fs >= 23, where + ' ' + t.txt + ' ' + t.fs));
  });
  assert.equal(seen.size, 13, 'different figures');
  // negative cases: the defects the old pictures had
  assert.throws(() => H.checkRule91Svg(mapPic.replace(/y="92"/, 'y="72"'), 'neg'), /overlap/, '"nhân chia trước" pushed up into the title');
  assert.throws(() => H.checkRule91Svg(growPic.replace(/x="176" text-anchor="middle"( fill="[^"]*" font-weight="700") y="284"/, 'x="176" text-anchor="middle"$1 y="226"'), 'neg'), /overlap|run together/, 'three labels on one line');
});

/* ================= 3. the pure model ================= */
test('model constants: the machine stops at 3 divisions, the quiz starts from 3 cells', () => {
  assert.equal(M.MAX_N, 3); assert.equal(M.START, 1); assert.equal(M.START3, 3); assert.equal(M.QUIZ_START, 3);
  same(M.TARGETS, [50, 10, 20, 30, 150]);
  same(M.STAGES, ['nucleus', 'cytoplasm']);
  const t = steps.explore.tasks[3].text;
  assert.ok(/từ 3 tế bào có từ 50 tế bào/.test(t.vi) && /from 3 cells to 50 cells/.test(t.en), 'the first target is the one in the "reach" task');
  same(M.start(), { from: 1, n: 0, size: 1 });
  same(M.start(3), { from: 3, n: 0, size: 1 });
  assert.notEqual(M.start(), M.start(), 'fresh object each time');
  assert.ok(M.SIZES[0] < M.SIZES[1] && M.SIZES[1] < M.SIZES[2] && M.SIZES[2] < 1);
  assert.ok(M.SIZES[2] - M.SIZES[1] < (M.SIZES[1] - M.SIZES[0]) / 3, 'a mature cell hardly grows');
});

test('the guessing cases: two for each task, right button in different places, right by the model', () => {
  const C = M.CASES;
  same(Object.keys(C).map((k) => [k, C[k].task, C[k].right]), [['grow-old', 'grow-limit', 1], ['grow-young', 'grow-limit', 0], ['split-part', 'first-split', 2], ['split-stage', 'first-split', 0], ['third', 'three', 1], ['from-three', 'three', 2]]);
  const n = (k) => C[k].options.map((o) => parseInt(o.vi, 10));
  same(n('third'), [6, 8, 4]); assert.equal(n('third')[C.third.right], M.cellsAfter(3)); assert.equal(n('third')[C.third.right], 2 * 2 * 2);
  same(n('from-three'), [4, 5, 6]); assert.equal(n('from-three')[C['from-three'].right], 3 * 2);
  assert.equal(C['split-part'].options[2].vi, 'Nhân'); assert.equal(C['split-stage'].options[0].en, '1 cell with 2 nuclei');
  Object.keys(C).forEach((k) => { assert.equal(new Set(C[k].options.map((o) => o.vi)).size, 3); assert.equal(new Set(C[k].options.map((o) => o.en)).size, 3); });
});

test('cellsAfter: the textbook values and 2^n over a range of n and start', () => {
  [[0, 1], [1, 2], [2, 4], [3, 8], [4, 16], [5, 32], [6, 64], [7, 128], [10, 1024]].forEach(([n, c]) => assert.equal(M.cellsAfter(n), c, n + ' divisions'));
  assert.equal(M.cellsAfter(2, 3), 12);
  assert.equal(M.cellsAfter(0, 7), 7);
  for (let s = 1; s <= 20; s++) for (let n = 0; n <= 30; n++) assert.equal(M.cellsAfter(n, s), s * 2 ** n, 'start ' + s + ', n ' + n);
  for (let n = 1; n <= 30; n++) assert.equal(M.cellsAfter(n), 2 * M.cellsAfter(n - 1), 'doubles at n=' + n);
  assert.equal(M.cellsAfter(3, undefined), 8);
  assert.equal(M.cellsAfter(3, null), 8);
});

test('divisionsToReach: textbook values and ceil(log2(target/start)) over a range', () => {
  assert.equal(M.divisionsToReach(50), 6);
  assert.equal(M.divisionsToReach(100), 7);
  assert.equal(M.divisionsToReach(1000), 10);
  assert.equal(M.divisionsToReach(1), 0);
  assert.equal(M.divisionsToReach(100, 3), 6);
  assert.equal(M.divisionsToReach(64), 6);
  assert.equal(M.divisionsToReach(65), 7);
  assert.equal(M.divisionsToReach(0), 0);
  for (let s = 1; s <= 12; s++) for (let t = 1; t <= 2500; t++) {
    const n = M.divisionsToReach(t, s);
    assert.equal(n, t <= s ? 0 : Math.ceil(Math.log2(t / s) - 1e-12), 'target ' + t + ' start ' + s);
    assert.ok(s * 2 ** n >= t, 'enough: ' + t + '/' + s);
    assert.ok(n === 0 || s * 2 ** (n - 1) < t, 'the fewest: ' + t + '/' + s);
  }
  // exact powers of two sit exactly on the boundary
  for (let k = 0; k <= 20; k++) { assert.equal(M.divisionsToReach(2 ** k), k); assert.equal(M.divisionsToReach(2 ** k + 1), k + 1); }
  assert.equal(M.divisionsToReach(10, 0), Infinity, 'no cells to start with can never reach anything');
});

test('quiz targets: fewest divisions from 3 cells, all different numbers of divisions', () => {
  const fewest = { 50: 5, 10: 2, 20: 3, 30: 4, 150: 6 };   // 96, 12, 24, 48, 192
  M.TARGETS.forEach((t) => { assert.equal(M.divisionsToReach(t, 3), fewest[t], 'target ' + t); assert.ok(3 * 2 ** fewest[t] >= t && 3 * 2 ** (fewest[t] - 1) < t); });
  assert.equal(new Set(Object.values(fewest)).size, 5, 'always the same number solves only one target');
});

test('table(n, start): rows n = 0..n with start·2^n cells', () => {
  same(M.table(3), [{ n: 0, cells: 1 }, { n: 1, cells: 2 }, { n: 2, cells: 4 }, { n: 3, cells: 8 }]);
  same(M.table(0), [{ n: 0, cells: 1 }]);
  same(M.table(2, 5), [{ n: 0, cells: 5 }, { n: 1, cells: 10 }, { n: 2, cells: 20 }]);
  for (let n = 0; n <= 10; n++) {
    const t = M.table(n);
    assert.equal(t.length, n + 1);
    t.forEach((r, i) => { assert.equal(r.n, i); assert.equal(r.cells, 2 ** i); });
  }
  same(M.table(2).map((r) => r.cells), [1, 2, 4], 'the table figure');
});


test('layout: square slots, as big as fit, never overflow the box, wider grid on a tie', () => {
  const w = 372, h = 206, maxSlot = 150;
  for (let count = 1; count <= 200; count++) {
    const L = M.layout(count, w, h, maxSlot);
    let best = 0;
    for (let cols = 1; cols <= count; cols++) best = Math.max(best, Math.min(w / cols, h / Math.ceil(count / cols), maxSlot));
    near(L.slot, best, 'count ' + count, 1e-9);
    assert.ok(L.cols * L.rows >= count, 'enough slots for ' + count);
    assert.equal(L.rows, Math.ceil(count / L.cols));
    assert.ok(L.cols * L.slot <= w + 1e-6 && L.rows * L.slot <= h + 1e-6, 'fits for ' + count);
    assert.ok(L.slot <= maxSlot + 1e-9);
  }
  same(M.layout(1, w, h, maxSlot), { cols: 1, rows: 1, slot: 150 });
  same(M.layout(2, w, h, maxSlot), { cols: 2, rows: 1, slot: 150 }, 'tie: the wider grid');
  assert.equal(M.layout(3, w, h, maxSlot).slot, 124);                       // 3 x 1: 372 / 3
  assert.equal(M.layout(8, w, h, maxSlot).slot, 93);                        // 4 x 2: 372 / 4 = 93 (2 rows of 93 fit in 206)
  assert.equal(M.layout(1, 100, 80).slot, 80, 'no maxSlot: limited by the box');
});

test('act: the table of what each button does in each state', () => {
  const expect = (state, action, event, to) => { const r = M.act(state, action); assert.equal(r.event, event, JSON.stringify(state) + ' ' + action); same(r.state, to, JSON.stringify(state) + ' ' + action); };
  [1, 3].forEach((from) => { const max = from === 1 ? 3 : 1; for (let n = 0; n <= max; n++) {
    expect({ from, n, size: 0 }, 'grow', 'grew', { from, n, size: 1 });
    expect({ from, n, size: 1 }, 'grow', 'limit', { from, n, size: 2 });
    expect({ from, n, size: 2 }, 'grow', 'full', { from, n, size: 2 });
    expect({ from, n, size: 0 }, 'divide', n < max ? 'too-small' : 'max', { from, n, size: 0 });
    [1, 2].forEach((size) => expect({ from, n, size }, 'divide', n < max ? 'divided' : 'max', n < max ? { from, n: n + 1, size: 0 } : { from, n, size }));
    [0, 1, 2].forEach((size) => { expect({ from, n, size }, 'reset', 'reset', { from: 1, n: 0, size: 1 }); expect({ from, n, size }, 'three-cells', 'three-cells', { from: 3, n: 0, size: 1 }); expect({ from, n, size }, 'jump', 'none', { from, n, size }); });
  } });
});

test('act: the cell never divides before it has grown (random walk, plus the shortest way to the top)', () => {
  let seed = 20261203;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  let s = M.start(), grownSince = true, divides = 0;
  for (let i = 0; i < 20000; i++) {
    const a = ['grow', 'divide', 'grow', 'divide', 'divide', 'reset', 'three-cells'][Math.floor(rnd() * 7)];
    const before = JSON.parse(JSON.stringify(s));
    const r = M.act(s, a);
    same(s, before, 'act does not mutate its input');
    if (r.event === 'reset' || r.event === 'three-cells') { grownSince = true; divides = 0; }
    if (r.event === 'grew') grownSince = true;
    if (r.event === 'divided') {
      assert.ok(grownSince, 'divided without growing first at step ' + i);
      assert.ok(before.size > 0); assert.equal(r.state.n, before.n + 1); assert.equal(r.state.size, 0, 'daughter cells start small');
      grownSince = false; divides++;
    }
    assert.ok(r.state.n >= 0 && r.state.n <= (r.state.from === 1 ? 3 : 1));
    assert.equal(r.state.n, divides, 'n counts the divisions since the last start');
    assert.equal(M.cells(r.state), r.state.from * 2 ** divides);
    s = r.state;
  }
  s = M.start();
  for (let n = 1; n <= 3; n++) { s = M.act(s, 'divide').state; assert.equal(M.cells(s), 2 ** n); assert.equal(M.act(s, 'divide').event, n < 3 ? 'too-small' : 'max'); s = M.act(s, 'grow').state; }
  assert.equal(M.act(s, 'divide').event, 'max');
});

test('checkReach: enough / fewest / ok for every target and k', () => {
  same(M.checkReach(50, 5), { cells: 32, enough: false, fewest: 6, ok: false });
  same(M.checkReach(50, 6), { cells: 64, enough: true, fewest: 6, ok: true });
  same(M.checkReach(50, 7), { cells: 128, enough: true, fewest: 6, ok: false });
  same(M.checkReach(100, 6), { cells: 64, enough: false, fewest: 7, ok: false });
  same(M.checkReach(100, 7), { cells: 128, enough: true, fewest: 7, ok: true });
  same(M.checkReach(100, 8), { cells: 256, enough: true, fewest: 7, ok: false });
  [50, 10, 30, 100, 500, 1000].forEach((t) => {
    let fewest = 0; while (2 ** fewest < t) fewest++;
    for (let k = 0; k <= 14; k++) {
      const r = M.checkReach(t, k);
      assert.equal(r.cells, 2 ** k);
      assert.equal(r.enough, 2 ** k >= t, t + ' k=' + k);
      assert.equal(r.fewest, fewest);
      assert.equal(r.ok, k === fewest, t + ' k=' + k);
      assert.ok(!r.ok || r.enough, 'ok implies enough');
    }
    assert.equal([...Array(15).keys()].filter((k) => M.checkReach(t, k).ok).length, 1, 'exactly one right answer for ' + t);
  });
  same(M.checkReach(100, 5, 3), { cells: 96, enough: false, fewest: 6, ok: false });
  same(M.checkReach(100, 6, 3), { cells: 192, enough: true, fewest: 6, ok: true });
});

test('message: every event has both languages, numbers come from the state', () => {
  EVENTS.concat('none').forEach((ev) => {
    const m = M.message(ev, { from: 1, n: 3, size: 0 });
    if (ev === 'none') { assert.equal(m.vi, ''); assert.equal(m.en, ''); } else { assert.ok(m.vi.length > 10 && m.en.length > 10, ev); assert.ok(!VN.test(m.en), ev + ' en'); }
  });
  [[1, 1], [1, 2], [1, 3], [3, 1]].forEach(([from, n]) => {
    const m = M.message('divided', { from, n, size: 0 }), a = from * 2 ** (n - 1), b = 2 * a;
    assert.ok(m.vi.includes('từ ' + a + ' thành ' + b + ' tế bào'), m.vi); assert.ok(m.en.includes('from ' + a + ' to ' + b + ' cells'), m.en);
    assert.ok(m.vi.indexOf('Nhân chia trước') === 0 && m.en.indexOf('nucleus') < m.en.indexOf('cytoplasm'));
  });
  const grew = M.message('grew', { from: 1, n: 1, size: 1 });
  assert.ok(grew.vi.includes('mỗi tế bào') && grew.vi.includes('nhân') && grew.en.includes('each cell') && grew.en.includes('nucleus'));
  assert.match(M.message('limit', { from: 1, n: 0, size: 2 }).vi, /kích thước nhất định/);
});

/* ================= 4. the figures (counted from the SVG strings) ================= */
test('in EVERY figure: nuclei = normal cells + 2 x dividing cells, and every cell has exactly its nuclei', () => {
  let withCells = 0;
  figures.forEach(({ where, fig }) => {
    const s = fig.svg;
    const pinch = count(s, /<g class="pinch">/g);   // one cell pinching before its nucleus divided (p-connect-parts)
    assert.equal(pinch, /p-connect|practice\.questions\.6/.test(where) ? 1 : 0, where);
    assert.equal(nucOf(s), cellsOf(s) + 2 * cell2Of(s) + pinch, where + ': nuclei vs cells');
    groups(s, 'cell').forEach((g) => assert.equal(g.nuc.length, 1, where + ' a normal cell has one nucleus'));
    groups(s, 'cell2').forEach((g) => assert.equal(g.nuc.length, 2, where + ' a dividing cell has two nuclei'));
    assert.equal(groups(s, 'cell').length, cellsOf(s));
    assert.equal(groups(s, 'cell2').length, cell2Of(s));
    if (cellsOf(s) + cell2Of(s) > 0) withCells++;
  });
  assert.ok(withCells >= 12, 'figures with cells: ' + withCells);
});

test('every nucleus lies inside its cell, is smaller than it, and the two nuclei of a dividing cell are apart', () => {
  figures.forEach(({ where, fig }) => {
    groups(fig.svg, 'cell').concat(groups(fig.svg, 'cell2')).forEach((g) => {
      g.nuc.forEach((n) => {
        if (g.kind === 'circle') assert.ok(Math.hypot(n.cx - g.cx, n.cy - g.cy) + n.r <= g.r + 0.01, where + ' nucleus inside circle');
        else if (g.kind === 'ellipse') {
          assert.ok(Math.abs(n.cx - g.cx) + n.r <= g.rx + 0.01 && Math.abs(n.cy - g.cy) + n.r <= g.ry + 0.01, where + ' nucleus inside ellipse');
        } else assert.ok(Math.abs(n.cx - g.cx) + n.r <= g.w / 2 + 0.01 && Math.abs(n.cy - g.cy) + n.r <= g.h / 2 + 0.01, where + ' nucleus inside box');
        assert.ok(2 * n.r < Math.min(g.w, g.h), where + ' nucleus smaller than its cell');
      });
      if (g.nuc.length === 2) assert.ok(Math.hypot(g.nuc[0].cx - g.nuc[1].cx, g.nuc[0].cy - g.nuc[1].cy) >= g.nuc[0].r + g.nuc[1].r, where + ' two nuclei do not overlap');
    });
  });
});

test('doubling figure: 1 -> 2 -> 4 = 7 cells, 7 nuclei, labels 1, 2, 4, groups of the right size (no 8 spoiler)', () => {
  assert.equal(cellsOf(doublePic), 7);
  assert.equal(nucOf(doublePic), 7);
  assert.equal(cell2Of(doublePic), 0);
  const cs = groups(doublePic, 'cell').map((g) => g.cx).sort((a, b) => a - b);
  const clusters = []; cs.forEach((x, i) => { if (i === 0 || x - cs[i - 1] > 50) clusters.push(0); clusters[clusters.length - 1]++; });
  same(clusters, [1, 2, 4]);
  same(textsAll(doublePic).filter((t) => /^\d+$/.test(t)), ['1', '2', '4']);
  same(textsVi(doublePic).filter((t) => /^lần/.test(t)), ['lần 1', 'lần 2']);
  same(textsEn(doublePic).filter((t) => /^\d/.test(t)).filter((t) => !/^\d+$/.test(t)), ['1st', '2nd']);
  // all the cells in the doubling picture have the same size (the groups are cell counts, not cell sizes)
  assert.equal(new Set(groups(doublePic, 'cell').map((g) => g.w + 'x' + g.h)).size, 1);
});

test('powers table figure: n = 0..2 gives 1, 2, 4 and the highlighted column is n = 2 (no 8/16/32 spoiler)', () => {
  assert.equal(cellsOf(powersPic), 0);
  const cellsTexts = [...powersPic.matchAll(/<text[^>]*x="([\d.]+)"[^>]*y="125"[^>]*>(\d+)<\/text>/g)].map((m) => ({ x: +m[1], v: +m[2] }));
  same(cellsTexts.map((c) => c.v), [1, 2, 4]);
  const nRow = [...powersPic.matchAll(/<text[^>]*x="([\d.]+)"[^>]*y="57"[^>]*>(\d+)<\/text>/g)].map((m) => ({ x: +m[1], v: +m[2] }));
  same(nRow.map((c) => c.v), [0, 1, 2]);
  nRow.forEach((r, i) => { assert.equal(r.x, cellsTexts[i].x, 'columns line up'); assert.equal(cellsTexts[i].v, 2 ** r.v); });
  const hl = powersPic.match(/<rect x="([\d.]+)" y="15" width="([\d.]+)" height="134" fill="#ede9fe"\/>/);
  const col = nRow.filter((r) => r.x > +hl[1] && r.x < +hl[1] + +hl[2]);
  same(col.map((r) => r.v), [2], 'the highlighted column is n = 2');
  assert.ok(textsAll(powersPic).includes('2² = 2 · 2 = 4'));
  assert.ok(textsVi(powersPic).includes('sau n lần: 2ⁿ tế bào'));
});

test('tissue figure: 2 young cells, 8 older and bigger cells, no number printed (16 is the answer of c-four)', () => {
  assert.equal(cellsOf(bodyPic), 10); assert.equal(nucOf(bodyPic), 10);
  const gs = groups(bodyPic, 'cell'), small = gs.filter((g) => g.cx < 110), big = gs.filter((g) => g.cx > 110);
  assert.equal(small.length, 2); assert.equal(big.length, 8);
  assert.ok(big[0].w > small[0].w && big[0].h > small[0].h, '"to hơn": the cells of the grown body are bigger');
  assert.ok(!textsAll(bodyPic).some((t) => /\d/.test(t)));
  figures.filter((f) => f.fig.svg === bodyPic).forEach((f) => assert.doesNotMatch(f.fig.alt.vi + f.fig.alt.en, /\d/));
});

test('one parent becomes two daughters: 3 cells drawn, 2 of them after the arrow; the myth next to it says 2, not 3', () => {
  const i = blocks.findIndex((b) => b.type === 'figure'), pic = blocks[i].svg, gs = groups(pic, 'cell').sort((a, b) => a.cx - b.cx);
  assert.equal(gs.length, 3); assert.ok(gs[1].r < gs[0].r && gs[1].r === gs[2].r);
  const [shaft] = pic.match(/<path d="M120,74 L178,74/); assert.ok(shaft && gs[0].cx + gs[0].r < 120 && gs[1].cx - gs[1].r > 178);
  assert.match(blocks[i + 1].text.vi, /tất cả 3 tế bào.*Sai\..*chỉ có 2 tế bào/s); assert.match(blocks[i + 1].text.en, /just 2\./);
});

test('splitting figure: 3 normal cells + 1 dividing cell, 5 nuclei, steps 1-2-3 in order, daughters are half of the mother', () => {
  assert.equal(cellsOf(splitPic), 3);
  assert.equal(cell2Of(splitPic), 1);
  assert.equal(nucOf(splitPic), 5);
  const cs = groups(splitPic, 'cell'), c2 = groups(splitPic, 'cell2');
  const all = cs.concat(c2).sort((a, b) => a.cx - b.cx);
  assert.equal(all[1], c2[0], 'the dividing cell is in the middle');
  assert.equal(all[0].nuc.length, 1); assert.equal(all[3].nuc.length, 1);
  near((2 * area(all[2])) / area(all[0]), 1, 'two daughters vs mother', 0.05);
  assert.equal(all[2].w, all[3].w, 'the two daughters are the same size');
  assert.ok(c2[0].w > all[0].w, 'the dividing cell is stretched');
  same(textsAll(splitPic).filter((t) => /^\d$/.test(t)), ['1', '2', '3', '1', '2', '3']);
  const order = ['nhân chia trước', 'tế bào chất chia sau'].map((t) => textsVi(splitPic).indexOf(t));
  assert.ok(order[0] >= 0 && order[1] > order[0], 'nucleus step before cytoplasm step');
});

test('limit figure: 1 mother and 2 daughters, each daughter has half the mother area, daughters touch, the mother is inside the dashed ring', () => {
  assert.equal(cellsOf(limitPic), 3);
  assert.equal(nucOf(limitPic), 3);
  const gs = groups(limitPic, 'cell');
  const mother = gs.find((g) => g.cx < 150), daughters = gs.filter((g) => g.cx > 150);
  assert.equal(daughters.length, 2);
  near((daughters[0].r ** 2 + daughters[1].r ** 2) / mother.r ** 2, 1, 'areas add up', 0.01);
  near(daughters[0].r, mother.r / Math.SQRT2, 'R / √2', 0.06);
  near(Math.abs(daughters[1].cx - daughters[0].cx), 2 * daughters[0].r, 'daughters touch', 0.01);
  const ring = limitPic.match(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" fill="none" stroke="#c2410c" stroke-width="2.5" stroke-dasharray/);
  assert.ok(ring, 'dashed ring');
  assert.ok(+ring[3] > mother.r, 'the mother is smaller than the ring');
  assert.equal(+ring[1], mother.cx);
  assert.ok(textsVi(limitPic).includes('kích thước nhất định'));
});

test('growing figure: three cells getting bigger, nucleus grows with the cell (about a third of the radius)', () => {
  assert.equal(cellsOf(growPic), 3);
  assert.equal(nucOf(growPic), 3);
  const gs = groups(growPic, 'cell').sort((a, b) => a.cx - b.cx);
  assert.ok(gs[0].r < gs[1].r && gs[1].r < gs[2].r);
  gs.forEach((g) => near(g.nuc[0].r / g.r, 0.32, 'nucleus / cell radius', 0.01));
  assert.ok(gs[0].nuc[0].r < gs[1].nuc[0].r && gs[1].nuc[0].r < gs[2].nuc[0].r, 'the nucleus also grows');
  same(textsEn(growPic).filter((t) => ['daughter cell', 'growing', 'mature', 'nucleus', 'cytoplasm'].includes(t)), ['daughter cell', 'growing', 'mature', 'nucleus', 'cytoplasm']);
});

test('single-celled figure: 2 cells, 2 nuclei, the second is bigger', () => {
  assert.equal(cellsOf(singlePic), 2);
  assert.equal(nucOf(singlePic), 2);
  const gs = groups(singlePic, 'cell').sort((a, b) => a.cx - b.cx);
  assert.ok(gs[1].rx > gs[0].rx && gs[1].ry > gs[0].ry);
  near(gs[1].rx / gs[1].ry, gs[0].rx / gs[0].ry, 'same shape', 0.05);
});

test('scratch figure: 24 cells, 6 lost = 18, then 24 cells with 6 new ones = 42 cells, 42 nuclei', () => {
  assert.equal(cellsOf(scratchPic), 42);
  assert.equal(nucOf(scratchPic), 42);
  const gs = groups(scratchPic, 'cell');
  const before = gs.filter((g) => g.cx < 215), after = gs.filter((g) => g.cx > 215);
  assert.equal(before.length, 6 * 4 - 6);
  assert.equal(after.length, 6 * 4);
  const fresh = after.filter((g) => g.fill === '#bbf7d0');
  assert.equal(fresh.length, 6, 'six new (green) cells');
  assert.equal(before.filter((g) => g.fill === '#bbf7d0').length, 0);
  assert.equal(after.length - fresh.length, before.length, 'the old cells are the same ones');
  const key = (g, ox) => Math.round((g.cx - ox) / 27) + ',' + Math.round(g.cy / 22);
  const occupied = new Set(before.map((g) => key(g, 20)));
  fresh.forEach((g) => assert.ok(!occupied.has(key(g, 232)), 'a new cell fills a gap, not an occupied place'));
});

test('replacing figure (adult skin): 18 normal cells + 2 dividing cells, 22 nuclei', () => {
  assert.equal(cellsOf(replacePic), 18);
  assert.equal(cell2Of(replacePic), 2);
  assert.equal(nucOf(replacePic), 22);
  assert.equal(nucOf(replacePic), cellsOf(replacePic) + 2 * cell2Of(replacePic));
  assert.equal(count(replacePic, /fill="#e5e7eb"/g), 5, 'dead flat cells (grey) have no nucleus: 4 in the row + 1 flaking off');
  assert.equal(replacePic.match(/transform="rotate/g).length, 1, 'one flake is tilted');
});

test('summary map: 22 cells + 1 dividing cell, 24 nuclei; doubling box 1, 2, 4; meaning box 1 -> 4 cells', () => {
  assert.equal(cellsOf(mapPic), 22);
  assert.equal(cell2Of(mapPic), 1);
  assert.equal(nucOf(mapPic), 24);
  const gs = groups(mapPic, 'cell');
  // doubling box (left, lower half): rows with 1, 2, 4 cells (no 8 spoiler)
  const dbl = gs.filter((g) => g.cx < 200 && g.cy > 300);
  const rows = {}; dbl.forEach((g) => { rows[g.cy] = (rows[g.cy] || 0) + 1; });
  same(Object.keys(rows).map(Number).sort((a, b) => a - b).map((y) => rows[y]), [1, 2, 4]);
  same(textsAll(mapPic).filter((t) => /^\d+$/.test(t)), ['1', '2', '4']);
  // meaning box (right, lower half): 1 cell becomes 2 x 2 = 4, plus a row of 6 with 2 new (green) ones
  const mean = gs.filter((g) => g.cx > 204 && g.cy > 300);
  assert.equal(mean.length, 1 + 4 + 6);
  assert.equal(mean.filter((g) => g.fill === '#bbf7d0').length, 2);
  const small = mean.filter((g) => g.cx < 285 && g.cy < 385), grown = mean.filter((g) => g.cx > 300 && g.cy < 385);
  assert.equal(small.length, 1); assert.equal(grown.length, 4);
  // top row: grow, divide in two steps, daughters hold the area of the mother
  const top = gs.filter((g) => g.cy < 200).sort((a, b) => a.cx - b.cx);
  assert.equal(top.length, 4);
  assert.ok(top[0].r < top[1].r, 'small cell grows');
  near((2 * top[2].r ** 2) / top[1].r ** 2, 1, 'two daughters vs the mature cell', 0.03);
  assert.equal(top[2].r, top[3].r);
});

test('hook figure: baby 50 cm and child 142 cm drawn at the same scale (1 cm = 1.3 px), ratio "almost 3"', () => {
  const ori = pathsOf(hookPic, '#c2410c').filter((p) => p.w === 2.5);
  const baby = ori.find((p) => p.y1 === p.y2), tall = ori.find((p) => p.x1 === p.x2 && Math.abs(p.y2 - p.y1) > 100);
  assert.ok(baby && tall);
  const babyPx = Math.abs(baby.x2 - baby.x1), kidPx = Math.abs(tall.y2 - tall.y1);
  near(babyPx / 50, 1.3, 'px per cm (baby)', 0.001);
  near(kidPx / 142, 1.3, 'px per cm (child)', 0.01);
  near(kidPx / babyPx, 142 / 50, 'ratio', 0.01);
  assert.ok(kidPx / babyPx > 2.5 && kidPx / babyPx < 3, 'almost three times, not more');
  assert.equal(tall.y2, 222, 'the ruler stands on the ground line');
  assert.ok(textsAll(hookPic).includes('50 cm') && textsVi(hookPic).includes('gần × 3'));
  assert.equal(cellsOf(hookPic), 1, 'one magnified cell');
  assert.ok(Math.abs(kidPx / babyPx - 3) < 0.2);
});

/* ================= 5. questions and answers ================= */
test('single-choice questions: exactly one correct option, no distractor equals the correct answer', () => {
  const mcq = questions.filter((x) => x.type === 'mcq');
  same(mcq.map((x) => x.id), ['c-four', 'c-adult', 'p-six', 'p-no-divide', 'p-connect-parts', 'a-scratch', 'a-breakfast', 'a-soup']);
  mcq.forEach((x) => {
    assert.equal(x.options.filter((o) => o.correct === true).length, 1, x.id + ' exactly one correct');
    assert.ok(x.options.length >= 3 && x.options.length <= 4, x.id + ' options');
    const right = x.options.find((o) => o.correct);
    x.options.forEach((o) => {
      assert.ok(o.text.vi.trim() && o.text.en.trim() && o.feedback.vi.trim() && o.feedback.en.trim(), x.id + ' option text and feedback in both languages');
      if (o !== right) {
        assert.notEqual(o.text.vi.trim().toLowerCase(), right.text.vi.trim().toLowerCase(), x.id + ' distractor equals answer (vi)');
        assert.notEqual(o.text.en.trim().toLowerCase(), right.text.en.trim().toLowerCase(), x.id + ' distractor equals answer (en)');
        assert.ok(!o.correct, x.id);
      }
    });
    assert.equal(new Set(x.options.map((o) => o.text.vi)).size, x.options.length, x.id + ' options differ');
    assert.ok(x.explain.vi.trim() && x.explain.en.trim());
  });
});

test('hook: one answer index, in range, and it is the "cells divided to make more cells" option', () => {
  assert.equal(qHook.options.length, 3);
  assert.ok(Number.isInteger(qHook.answer) && qHook.answer >= 0 && qHook.answer < 3);
  assert.equal(qHook.answer, 1);
  assert.ok(/divided/.test(qHook.options[1].text.en) && /more cells/.test(qHook.options[1].text.en));
  assert.ok(/three times bigger/.test(qHook.options[0].text.en), 'the tempting wrong answer is "every cell grew three times bigger"');
  assert.equal(new Set(qHook.options.map((o) => o.text.vi)).size, 3);
  qHook.options.forEach((o) => assert.ok(o.text.vi.trim() && o.text.en.trim()));
  assert.ok(qHook.reveal.vi.trim() && qHook.reveal.en.trim());
});

test('c-four: 4 divisions -> 16 cells; the distractors are the classic slips; no feedback gives the answer of another question', () => {
  const x = q('c-four');
  assert.ok(/4 /.test(x.prompt.vi) && /4 /.test(x.prompt.en));
  same(x.options.map((o) => parseInt(o.text.vi, 10)), [2 ** 4, 2 * 4, 1 + 4, 2 ** 5]);
  same(x.options.map((o) => parseInt(o.text.en, 10)), [16, 8, 5, 32]);
  assert.ok(x.options[0].correct);
  const fb = x.options.map((o) => o.feedback.vi + ' ' + o.feedback.en).join(' ');
  assert.doesNotMatch(fb, /[35] lần|[35] (?:doublings|divisions|times)|32|2⁵|→/, 'p-five, p-six and a-soup stay open');
  assert.match(x.options[0].feedback.vi, /gấp đôi đủ 4 lần/);
});

test('p-five: 5 divisions -> 32 (numeric, tolerance 0); wrong values are the slips they say they are', () => {
  const x = q('p-five');
  assert.equal(x.type, 'numeric');
  assert.ok(/5 lần/.test(x.prompt.vi) && /5 /.test(x.prompt.en));
  assert.equal(x.answer, 2 ** 5);
  assert.equal(x.tolerance, 0);
  assert.equal(x.answer, M.cellsAfter(5));
  same(x.commonErrors.map((e) => e.value), [10, 16, 25, 64]);
  const slips = { 10: 2 * 5, 16: 2 ** 4, 25: 5 ** 2, 64: 2 ** 6 };
  x.commonErrors.forEach((e) => { assert.equal(e.value, slips[e.value] === undefined ? NaN : slips[e.value]); assert.notEqual(e.value, x.answer); assert.ok(e.feedback.vi.trim() && e.feedback.en.trim()); });
  assert.equal(new Set(x.commonErrors.map((e) => e.value)).size, x.commonErrors.length);
  assert.ok(x.explain.vi.includes('2⁵ = 2 · 2 · 2 · 2 · 2 = 32'));
  let c = 1; const series = Array.from({ length: 5 }, () => (c *= 2));   // the doubling chain worked out here
  same(series, [2, 4, 8, 16, 32]); same([1, 2, 3, 4, 5].map((n) => M.cellsAfter(n)), series); assert.equal(x.answer, series[4]);
  x.commonErrors.concat({ feedback: x.wrongFeedback }, { feedback: x.hint }).forEach((e) => assert.doesNotMatch(e.feedback.vi + e.feedback.en, /32|2 · 2 · 2|[46] lần|[46] divisions|2⁵/));
  assert.ok(x.unit.vi.trim() && x.unit.en.trim());
});

test('p-reach: from 1 cell to 100 or more needs 7 divisions (distinct from widget first target 50)', () => {
  const x = q('p-reach');
  assert.equal(x.type, 'numeric');
  assert.ok(/100/.test(x.prompt.vi) && /100/.test(x.prompt.en));
  assert.equal(x.answer, 7);
  assert.equal(x.tolerance, 0);
  assert.equal(x.answer, Math.ceil(Math.log2(100)));
  assert.equal(x.answer, M.divisionsToReach(100));
  assert.notEqual(M.TARGETS[0], 100, 'widget first target is distinct from p-reach');
  assert.ok(2 ** 6 < 100 && 2 ** 7 >= 100);
  same(x.commonErrors.map((e) => e.value), [6, 50, 8]);
  x.commonErrors.forEach((e) => assert.notEqual(e.value, x.answer));
  assert.ok(2 ** 6 < 100, '6 is not enough');
  assert.equal(100 / 2, 50);
  assert.ok(2 ** 8 >= 100 && 2 ** 7 >= 100, '8 is enough but not the fewest');
  // nothing a child reads before trying again prints 128 or "7 lần", and no ready-made doubling chain
  x.commonErrors.map((e) => e.feedback).concat(x.hint, x.wrongFeedback).forEach((t) => assert.doesNotMatch(t.vi + ' ' + t.en, /128|64|256|32|7 lần|7 divisions|2, 4, 8/));
  assert.ok(x.explain.vi.includes('2⁶ = 64') && x.explain.vi.includes('2⁷ = 128'));
  assert.equal(x.hint.vi, 'Viết dãy gấp đôi từ 1, đánh số từng mũi tên, dừng khi lần đầu tới 100 trở lên.');
});

test('a-soup: 1 hour / 20 minutes = 3 divisions -> 8 bacteria; distractors are 3 (divisions), 6 (2 x 3), 60 (minutes)', () => {
  const x = q('a-soup');
  const mins = Number(x.prompt.vi.match(/(\d+) phút/)[1]), hours = Number(x.prompt.vi.match(/(\d+) giờ/)[1]);
  assert.equal(mins, 20); assert.equal(hours, 1);
  const divisions = (hours * 60) / mins;
  assert.equal(divisions, 3);
  const right = x.options.find((o) => o.correct);
  assert.equal(parseInt(right.text.vi, 10), 2 ** divisions);
  assert.equal(parseInt(right.text.en, 10), 8);
  same(x.options.map((o) => parseInt(o.text.vi, 10)), [8, 3, 6, 60]);
  assert.equal(parseInt(x.options[1].text.vi, 10), divisions);
  assert.equal(parseInt(x.options[2].text.vi, 10), 2 * divisions);
  assert.equal(parseInt(x.options[3].text.vi, 10), hours * 60);
  assert.ok(right.feedback.vi.includes('2³ = 8'));
  assert.ok(/20 minutes/.test(x.prompt.en) && /1 hour/.test(x.prompt.en));
  assert.ok(/để quên trên bàn/.test(x.prompt.vi) && /left out on the table/.test(x.prompt.en), 'the same place in both languages');
  assert.ok(/thrown away, never tasted/.test(x.explain.en) && /bỏ đi, không nếm thử/.test(x.explain.vi), 'food safety: discard, never taste');
});

test('p-six: 2 · 2 · 2 (2³), not 2 · 3 = 6; the other options are 6, 7 = 6 + 1, 9 = 3 · 3', () => {
  const x = q('p-six');
  assert.ok(x.prompt.vi.includes('2 · 3 = 6') && x.prompt.en.includes('2 · 3 = 6'));
  assert.equal(2 * 3, 6); assert.equal(2 * 2 * 2, 8); assert.notEqual(2 * 3, 2 * 2 * 2);
  const right = x.options.find((o) => o.correct);
  assert.ok(right.text.vi.includes('2 · 2 · 2') && right.text.en.includes('2 · 2 · 2'));
  assert.ok(right.feedback.vi.includes('2 · 2 · 2') && !right.feedback.vi.includes('= 8'));
  assert.ok(x.options[1].text.vi.includes('6 tế bào') && x.options[1].text.en.includes('6 cells'));
  assert.ok(x.options[2].text.vi.includes('6 + 1') && 6 + 1 === 7);
  assert.ok(x.options[3].text.vi.includes('9') && 3 * 3 === 9);
  assert.ok(!x.options.slice(1).some((o) => /2 · 2 · 2/.test(o.text.vi)));
  assert.equal(M.cellsAfter(3), 8);
  x.options.slice(1).forEach((o) => assert.doesNotMatch(o.feedback.vi + o.feedback.en, /\b8\b|2 · 2 · 2|2³/));
});

test('p-steps (order): five photos told by what is seen in them; size and nuclei fix the order', () => {
  const x = q('p-steps');
  same(x.items.map((i) => i.text.vi), ['Một tế bào nhỏ, một nhân nhỏ', 'Một tế bào cỡ vừa, một nhân', 'Một tế bào to nhất, một nhân to', 'Một tế bào to, bên trong có hai nhân', 'Hai tế bào nhỏ nằm cạnh nhau, mỗi tế bào một nhân']);
  same(x.items.map((i) => i.text.en), ['One small cell with one small nucleus', 'One medium cell with one nucleus', 'One cell at its biggest, with one big nucleus', 'One big cell with two nuclei inside', 'Two small cells side by side, one nucleus each']);
  // no sentence of the chains is copied, and the hint after a mistake does not read out the order
  const learnt = chains.flatMap((c) => c.items.map((i) => i.text.vi)).join(' ');
  x.items.forEach((i) => assert.ok(!learnt.includes(i.text.vi)));
  assert.doesNotMatch(x.wrongFeedback.vi + x.wrongFeedback.en, /trước rồi|nhân chia|first, then|nucleus (goes|divides)/);
});

test('c-adult, a-scratch, a-breakfast, p-no-divide: the science and the safety lines', () => {
  const adult = q('c-adult');
  assert.match(adult.prompt.vi, /Hồng cầu.*không tự phân chia.*khoảng 4 tháng/); assert.ok(Math.abs(120 / 30 - 4) < 0.01, 'about 120 days');
  assert.match(adult.options[0].text.vi, /tế bào khác phân chia/); assert.match(adult.options[0].feedback.en, /bone marrow/);
  assert.match(blocks.find((b) => b.kind === 'tip').text.vi, /Không phải tế bào nào cũng sinh sản.*hồng cầu trưởng thành/s);
  const cut = q('a-scratch');
  assert.match(cut.explain.vi, /rửa sạch.*sâu.*gọi người lớn ngay/); assert.match(cut.explain.en, /clean.*call an adult at once/i);
  assert.doesNotMatch(JSON.stringify(cut), /\d/, 'no number of days');
  assert.doesNotMatch(JSON.stringify(q('a-breakfast')), /ăn ít|eating less/);
  assert.match(q('p-no-divide').options[0].text.en, /cells have a size limit/);
  // nothing says how tall this child is
  assert.doesNotMatch(JSON.stringify([lesson.summary, steps.hook]), /(?<!tế bào )\bcon\b(?! vật)|\byou\b|\byour\b/i);
});

test('p-grow-or-divide (classify): 3 grow + 3 divide, each in the bucket a biologist would choose', () => {
  const x = q('p-grow-or-divide');
  same(x.buckets.map((b) => b.id), ['grow', 'divide']);
  assert.equal(x.items.length, 6);
  assert.equal(x.items.filter((i) => i.bucket === 'grow').length, 3);
  assert.equal(x.items.filter((i) => i.bucket === 'divide').length, 3);
  const expected = [['to dần', 'grow'], ['Khối lượng', 'grow'], ['nhỏ thành tế bào trưởng thành', 'grow'], ['mẹ tạo thành hai', 'divide'], ['tách thành hai nhân', 'divide'], ['gấp đôi', 'divide']];
  expected.forEach(([w, b]) => { const it = x.items.find((i) => i.text.vi.includes(w)); assert.ok(it, w); assert.equal(it.bucket, b, w); });
  x.items.forEach((i) => assert.ok(i.feedback.vi.trim() && i.feedback.en.trim() && i.text.en.trim()));
  x.buckets.forEach((b) => assert.ok(b.label.vi.trim() && b.label.en.trim()));
  assert.equal(new Set(x.items.map((i) => i.text.vi)).size, 6);
});

test('numeric questions: unit, hint, wrong-answer feedback present in both languages', () => {
  ['p-five', 'p-reach'].forEach((id) => {
    const x = q(id);
    ['unit', 'hint', 'wrongFeedback', 'explain'].forEach((k) => assert.ok(x[k].vi.trim() && x[k].en.trim(), id + ' ' + k));
    assert.ok(Number.isInteger(x.answer));
    x.commonErrors.forEach((e) => assert.ok(!VN.test(e.feedback.en), id + ' en feedback'));
  });
});

test('every "2ⁿ = value" and every "a → b → c" in the lesson text is true', () => {
  const POW = /2([⁰¹²³⁴⁵⁶⁷⁸⁹]+)((?: = \d+(?: \d{3})*(?: · \d+)*)+)/g;
  let chainsChecked = 0; const powers = new Set();
  everyText.forEach(({ where, text }) => {
    for (const m of text.matchAll(POW)) {
      const e = supVal(m[1]);
      m[2].split(' = ').slice(1).forEach((seg) => {
        const v = seg.split(' · ').reduce((p, f) => p * Number(f.replace(/ /g, '')), 1);
        assert.equal(v, 2 ** e, where + ': 2' + m[1] + ' = ' + seg);
      });
      powers.add(e);
    }
    for (const m of text.matchAll(/\d+(?: \d{3})*(?: → \d+(?: \d{3})*)+/g)) {
      const nums = m[0].split(' → ').map((s) => Number(s.replace(/ /g, '')));
      for (let i = 1; i < nums.length; i++) assert.equal(nums[i], 2 * nums[i - 1], where + ' doubling chain: ' + m[0]);
      chainsChecked++;
    }
  });
  same([...powers].sort(), [2, 3, 5, 6, 7], 'each power that is printed was checked');
  assert.ok(chainsChecked >= 2, 'chains checked: ' + chainsChecked);
});


test('review cards: both languages, the power card is right, the connecting card names the three parts', () => {
  steps.review.cards.forEach((c) => ['front', 'back'].forEach((k) => assert.ok(c[k].vi.trim() && c[k].en.trim(), c.id + ' ' + k)));
  const power = steps.review.cards.find((c) => c.id === 'power');
  assert.equal(power.back.vi, '2ⁿ tế bào. Ví dụ sau 2 lần: 2² = 4.'); assert.equal(2 ** 2, 4);
  const six = steps.review.cards.find((c) => c.id === 'six-myth');
  assert.ok(six.back.vi.includes('gấp đôi') && six.back.vi.includes('2ⁿ'));
  const toCells = steps.review.cards.find((c) => c.id === 'to-cells');
  assert.ok(/Màng tế bào, tế bào chất, nhân/.test(toCells.back.vi) && /nhân chia trước/.test(toCells.back.vi));
  assert.ok(/membrane, cytoplasm, nucleus/.test(toCells.back.en.replace('cell membrane', 'membrane')) || /nucleus/.test(toCells.back.en));
});

test('callouts and checks: three myths about parent + two daughters, only growing, shrinking daughters; kind and wording', () => {
  const myths = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.equal(myths.length, 3);
  assert.ok(myths[0].text.vi.includes('tế bào mẹ và hai tế bào con, tất cả 3 tế bào'));
  assert.ok(/chỉ vì tế bào to ra/.test(myths[1].text.vi));
  assert.ok(/nhỏ dần/.test(myths[2].text.vi));
  const adult = q('c-adult');
  assert.ok(adult.options[0].correct && adult.options.length === 3);
  assert.equal(blocks.filter((b) => b.type === 'check').length, 2);
});

/* ================= 7. the machine, played with the app's real KL.ui and KL.svg and real click events ================= */
/** reduced: the division is instant; otherwise the timers are queued and fired by hand */
function machine(edit, animated) {
  const w = H.mount(edit), timers = [];
  w.KL.svg.reducedMotion = () => !animated;
  w.env.ctx.setTimeout = (fn, ms) => { timers.push({ fn, ms, live: true }); return timers.length; };
  w.env.ctx.clearTimeout = (id) => { if (timers[id - 1]) timers[id - 1].live = false; };
  const role = (r) => { const e = w.role(r); assert.ok(e, 'role ' + r); return e; };
  const o = {
    w, timers, role, calls: w.calls,
    on: (r) => !!w.role(r) && w.shown(w.role(r)) && !w.role(r).disabled,
    tap(...rs) { rs.forEach((r) => { assert.ok(o.on(r), r + ' can be pressed; ' + o.msg()); role(r).dispatch('click'); }); return o; },
    asks: () => w.shown(role('pred')),
    /** the case on screen, found by its question */
    asked: () => Object.keys(M.CASES).find((c) => M.CASES[c].ask.vi === role('pred-label').text('vi')) || null,
    guess(i) { assert.ok(o.asks(), 'asked'); return o.tap('pred-' + i); },
    right() { return o.guess(M.CASES[o.asked()].right); },
    wrong() { return o.guess((M.CASES[o.asked()].right + 1) % 3); },
    msg: (l) => role('msg').text(l || 'vi'), read: (l) => role('readout').text(l || 'vi'), quiz: (l) => role('quiz-msg').text(l || 'vi'),
    view: (v) => { w.press({ value: v }); return o; },
    svg: () => H.markup(role('picture')).replace(/^<svg[^>]*viewBox="([^"]*)"[^>]*>/, '<svg viewBox="$1">'),
    cells: () => cellsOf(o.svg()) + cell2Of(o.svg()),
    done: () => [...new Set(w.calls)],
    table: () => role('table').all((e) => e.tag === 'tr').map((r) => r.children.map((c) => c.text('vi'))),
    /** a quiz round: k presses of +, then Check */
    check(k) { for (let i = 0; i < k; i++) o.tap('k-plus'); return o.tap('check'); }
  };
  return o;
}
const target = (g) => Number(g.role('target').text('vi').match(/từ (\d+) tế bào trở lên/)[1]);
/** goes on from where the machine is; ask(case) gives the button index */
function step(g, r, ask) { g.tap(r); while (g.asks()) g.guess(ask(g.asked())); }
const RIGHT = (c) => M.CASES[c].right;

test('machine: at the start one mature cell, no question open, nothing ticked, no 16/32/64/128 anywhere in the file', () => {
  const g = machine();
  assert.equal(g.cells(), 1); assert.match(g.read(), /Số lần phân chia: 0.*Số tế bào: 1/); assert.ok(!g.asks()); same(g.done(), []);
  same(g.table(), [['Số lần phân chia', '0'], ['Số tế bào', '1']]); assert.ok(!g.on('three-cells'));
  const src = fs.readFileSync(path.join(ROOT, 'lessons', LESSON, 'widgets.js'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  (src.match(/'(?:[^'\\\n]|\\.)*'/g) || []).filter((x) => /[a-zà-ỹ] /i.test(x) && !/\{/.test(x)).forEach((x) => assert.doesNotMatch(x, /\b(16|32|64|128)\b/, x));
});

test('machine: it waits. Pressing Grow or Divide shows the question and moves nothing until a guess is made', () => {
  ['grow', 'divide'].forEach((r) => {
    const g = machine(), before = g.svg(), read = g.read();
    for (let i = 0; i < 4; i++) g.tap(r);
    assert.ok(g.asks()); assert.equal(g.svg(), before); assert.equal(g.read(), read); assert.match(g.msg(), /Máy đang chờ/); assert.match(g.msg('en'), /waiting/);
    g.view('quiz').view('cells'); assert.ok(g.asks()); g.tap('reset'); assert.ok(!g.asks()); same(g.done(), []);
  });
  // no message or question seen before a guess holds the right button's words
  const g = machine(), seen = [g.msg(), g.msg('en')];
  g.tap('grow'); seen.push(g.msg(), g.role('pred-label').text('vi')); g.right();
  seen.forEach((t) => assert.doesNotMatch(t, /dừng|stops/));
});

test('machine: each task played as its text says', () => {
  const texts = steps.explore.tasks.map((t) => t.text.vi);
  assert.match(texts[0], /Bấm \*\*Lớn lên\*\*.*Đoán đúng ngay lần đầu/); let g = machine().tap('grow'); assert.equal(g.asked(), 'grow-old'); g.right();
  same(g.done(), ['grow-limit']); assert.match(g.msg(), /^Dự đoán của con đúng\. .*kích thước nhất định/); assert.match(g.msg('en'), /^Your prediction is right\./);
  assert.match(texts[1], /Bấm \*\*Phân chia\*\*.*Đoán đúng ngay lần đầu/); g = machine().tap('divide'); assert.equal(g.asked(), 'split-part'); g.right();
  same(g.done(), ['first-split']); assert.equal(g.cells(), 2);
  assert.match(texts[2], /lần thứ 3.*ca mới \*\*3 tế bào\*\*/); g = machine(); step(g, 'divide', RIGHT); step(g, 'grow', RIGHT); step(g, 'divide', RIGHT); step(g, 'grow', RIGHT); g.tap('divide');
  assert.equal(g.asked(), 'third'); assert.ok(!g.done().includes('three')); assert.equal(g.cells(), 4); g.right(); assert.ok(g.done().includes('three')); assert.equal(g.cells(), 8);
  same(g.table(), [['Số lần phân chia', '0', '1', '2', '3'], ['Số tế bào', '1', '2', '4', '8']]);
  g.tap('grow', 'divide'); assert.match(g.msg(), /Máy chỉ vẽ tới đây/); assert.equal(g.cells(), 8);
  assert.match(texts[3], /Đố nhanh.*từ 3 tế bào có từ 50 tế bào/); g = machine().view('quiz'); assert.equal(target(g), 50); g.check(5); same(g.done(), ['reach']);
  assert.equal(g.quiz(), 'Dự đoán của con đúng: ít nhất 5 lần.');
  // all four in one go
  g = machine(); step(g, 'grow', RIGHT); for (let i = 0; i < 3; i++) { step(g, 'divide', RIGHT); step(g, 'grow', RIGHT); } g.view('quiz').check(5);
  same(g.done().sort(), ['first-split', 'grow-limit', 'reach', 'three']);
});

test('machine: a wrong guess offers the second case of the task, which can be won', () => {
  let g = machine().tap('grow').wrong(); same(g.done(), []); assert.match(g.msg(), /^Con đoán “Nhỏ lại”, kết quả là “To thêm rất ít rồi dừng”\. Con làm đúng một ca mới rồi hãy quay lại\./);
  assert.match(g.msg('en'), /^You predicted “Shrinks”; the result is “Hardly grows, then stops”\. Get a new case right, then come back\./);
  g.tap('divide').right(); g.tap('grow'); assert.equal(g.asked(), 'grow-young'); g.right(); assert.ok(g.done().includes('grow-limit'));
  // the parts: the second question comes BEFORE the picture moves
  g = machine().tap('divide'); const still = g.svg(); g.guess(0); assert.equal(g.asked(), 'split-stage'); assert.equal(g.svg(), still); assert.ok(!g.on('divide') && !g.on('grow') && g.on('reset')); assert.match(g.msg(), /Đây là một ca mới/); g.right();
  same(g.done(), ['first-split']); assert.equal(g.cells(), 2);
  // leaving half-way does not lose the way back
  g = machine().tap('divide').guess(0).tap('reset', 'divide'); assert.equal(g.asked(), 'split-stage');
  // 8 cells got wrong: a button for the new case with 3 cells
  g = machine(); step(g, 'divide', RIGHT); g.tap('grow'); if (g.asks()) g.right(); g.tap('divide', 'grow', 'divide'); assert.equal(g.asked(), 'third'); g.wrong(); assert.ok(!g.done().includes('three') && g.on('three-cells'));
  g.tap('three-cells'); assert.equal(g.cells(), 3); g.tap('divide'); assert.equal(g.asked(), 'from-three'); g.right(); assert.ok(g.done().includes('three')); assert.equal(g.cells(), 6);
  same(g.table(), [['Số lần phân chia', '0', '1'], ['Số tế bào', '3', '6']]);
});

test('machine: wrong plays that must not count', () => {
  // watching everything without guessing is not possible, so "Start again, then guess" has nothing to copy
  let g = machine(); for (let r = 0; r < 5; r++) { ['grow', 'grow', 'divide', 'grow', 'divide', 'reset'].forEach((x) => g.tap(x)); } same(g.done(), []); assert.equal(g.cells(), 1);
  // got it wrong, then copied: Start again, the other game, or the same case do not clear the mark
  g = machine().tap('grow').wrong(); [['reset'], [], ['reset', 'reset']].forEach((way) => { if (way.length) g.tap(...way); g.view('quiz').view('cells'); g.tap('grow'); assert.ok(!g.asks(), 'locked: it runs, but asks nothing'); assert.match(g.msg(), /Ca này chưa tính lại được|không to thêm nữa/); g.tap('reset'); }); same(g.done(), []);
  // a case that was right already is not a new case: replaying it opens nothing
  g = machine().tap('divide').right(); g.tap('reset', 'grow').wrong(); g.tap('reset', 'divide', 'reset', 'grow'); assert.ok(!g.asks()); same(g.done(), ['first-split']);
  // the quiz: copying after a wrong check
  g = machine().view('quiz').check(4); same(g.done(), []); assert.ok(!g.on('check') && !g.on('k-plus') && g.on('next')); for (let i = 0; i < 5; i++) g.tap('next'); assert.equal(target(g), 50); assert.ok(!g.on('check')); assert.match(g.quiz(), /đang khoá/);
  g.view('cells').view('quiz'); assert.ok(!g.on('check')); g.tap('next').check(2); for (let i = 0; i < 4; i++) g.tap('next'); assert.equal(target(g), 50); g.check(5); same(g.done(), ['reach']);
  // a target solved before does not open a locked one
  g = machine().view('quiz').tap('next').check(2); for (let i = 0; i < 4; i++) g.tap('next'); g.check(6); g.tap('next').check(2); assert.equal(g.quiz(), 'Đúng, ít nhất 2 lần.'); for (let i = 0; i < 4; i++) g.tap('next'); assert.ok(!g.on('check')); same(g.done(), []);
});

/** a child who never reads: a fixed order of the three buttons, pressing on for `max` guesses */
const ORDERS = (() => { const out = []; for (let a = 0; a < 3; a++) { out.push([a]); for (let b = 0; b < 3; b++) if (b !== a) { out.push([a, b]); out.push([a, b, 3 - a - b]); } } return out; })();
function blind(order, max, edit) {
  const g = machine(edit); let n = 0;
  const press = (r) => { if (!g.on(r) || n >= max) return; g.tap(r); while (g.asks() && n < max) g.guess(order[n++ % order.length]); };
  for (let i = 0; i < 60 && n < max; i++) { ['grow', 'divide', 'grow', 'grow', 'divide', 'grow', 'grow', 'divide'].forEach(press); if (g.on('three-cells')) { press('three-cells'); press('divide'); } if (n < max) { while (g.asks()) g.guess(order[n++ % order.length]); g.tap('reset'); } }
  return g;
}
test('machine: always the same button never finishes the guessing tasks; no fixed order finishes the lesson', () => {
  assert.equal(ORDERS.length, 15);
  ORDERS.forEach((o) => { const d = blind(o, 40).done(); if (o.length === 1) assert.ok(d.length <= 2, o.join('') + ' ' + d); assert.ok(!d.includes('reach')); });
  // always "+" the same number of times: one target at most, whatever the number
  for (let k = 1; k <= 9; k++) { const g = machine().view('quiz'); for (let i = 0; i < 12; i++) { if (g.on('k-plus')) { while (Number(g.role('k').textContent) < k) g.tap('k-plus'); g.tap('check'); } g.tap('next'); } assert.equal(g.done().includes('reach'), k === 5, 'k = ' + k); }
  // negative case: with the right button always in the middle one button would do
  const same1 = blind([1], 40, (s) => s.replace(/right: [02]/g, 'right: 1')); same(same1.done().sort(), ['first-split', 'grow-limit', 'three']);
});

test('machine: nobody gets stuck. All cases wrong: they open again and the machine says so', () => {
  const g = machine(); let last = '';
  g.tap('grow').wrong(); g.tap('divide').wrong(); assert.equal(g.asked(), 'split-stage'); g.wrong(); g.tap('grow'); assert.equal(g.asked(), 'grow-young'); g.wrong(); g.tap('divide', 'grow', 'divide'); assert.equal(g.asked(), 'third'); g.wrong(); g.tap('three-cells', 'divide').wrong(); last = g.msg();
  same(g.done(), []); assert.match(last, /Con được thử lại tất cả các ca\./); assert.match(g.msg('en'), /You can try every case again\./);
  g.tap('reset', 'grow').right(); g.tap('divide').right(); g.tap('grow', 'divide', 'grow', 'divide').right(); same(g.done().sort(), ['first-split', 'grow-limit', 'three']);
  const z = machine().view('quiz'); for (let i = 0; i < 5; i++) { z.check(target(z) === 10 ? 1 : 2 + (target(z) === 20 ? 5 : 0)); assert.match(z.quiz(), i < 4 ? /một mốc mới rồi hãy quay lại/ : /thử lại tất cả các ca/); z.tap('next'); }
  assert.equal(target(z), 50); z.check(5); same(z.done(), ['reach']);
  // any mix of guesses: after 200 random runs every task can still be won
  let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; };
  for (let run = 0; run < 40; run++) {
    const m = blind([rnd(3), rnd(3), rnd(3), rnd(3), rnd(3)], rnd(14)), ask = (c) => M.CASES[c].right; if (m.asks()) { while (m.asks()) m.guess(ask(m.asked())); }
    for (let i = 0; i < 6; i++) { if (m.on('reset')) m.tap('reset'); ['grow', 'divide', 'grow', 'divide', 'grow', 'divide', 'grow'].forEach((r) => step(m, r, ask)); if (m.on('three-cells')) { m.tap('three-cells'); step(m, 'divide', ask); } }
    same(m.done().sort(), ['first-split', 'grow-limit', 'three'], 'run ' + run);
  }
});

test('machine: quiz messages are true, never print a number of cells, and stay true when the target is played again', () => {
  M.TARGETS.forEach((t, i) => { for (let k = 1; k <= 9; k++) {
    const g = machine().view('quiz'); for (let j = 0; j < i; j++) g.tap('next'); assert.equal(target(g), t); g.check(k);
    const vi = g.quiz(), en = g.quiz('en'), enough = 3 * 2 ** k >= t, few = 3 * 2 ** (k - 1) < t;
    if (enough && few) { assert.match(vi, /^Dự đoán của con đúng/); assert.match(en, /^Your prediction is right/); assert.match(g.tap('check').quiz(), /^Đúng, ít nhất/); } else { assert.match(vi, enough ? /đủ rồi nhưng có thể ít hơn/ : /chưa đủ/); assert.match(en, enough ? /fewer could do/ : /not enough/); }
    same([...new Set((vi + en).match(/\d+/g).map(Number))], [k], 'only the number of divisions the child chose');
  } });
  assert.ok(!machine().view('quiz').on('check'), 'no check at 0');
});

test('machine animated: two nuclei in every cell first, then twice the cells; nuclei and cells agree at every stage', () => {
  const g = machine(null, true), fire = () => { const t = g.timers.find((x) => x.live); t.live = false; t.fn(); return t.ms; };
  g.tap('grow').right(); g.tap('divide').right();
  for (let n = 1; n <= 3; n++) {
    const before = 2 ** (n - 1);
    assert.equal(cell2Of(g.svg()), before); assert.equal(cellsOf(g.svg()), 0); assert.equal(nucOf(g.svg()), 2 * before); assert.match(g.msg(), /Nhân đang chia/); assert.ok(!g.on('grow') && !g.on('divide') && !g.on('reset'));
    assert.equal(fire(), 700); assert.equal(cellsOf(g.svg()), 2 * before); assert.equal(nucOf(g.svg()), 2 * before); assert.match(g.msg(), /Tế bào chất đang chia/);
    fire(); assert.equal(g.cells(), 2 ** n); assert.match(g.msg(), /Nhân chia trước, tế bào chất chia sau/);
    if (n < 3) { g.tap('grow'); if (g.asks()) g.right(); g.tap('divide'); if (g.asks()) g.right(); }
  }
  const h = machine(null, true); h.tap('divide').right(); assert.ok(h.timers.some((t) => t.live));
  const k = H.mount(); assert.equal(typeof k.KL.widgets[LESSON + '/divider'](k.env.ctx.document.createElement('div'), { done() {} }).destroy, 'function');
});

test('machine: the picture grows as the words say; every state passes rule 91 and stays inside the frame', () => {
  const size = (g) => groups(g.svg(), 'cell')[0].w;
  const g = machine(), a = size(g); g.tap('grow').right(); const b = size(g); assert.ok(b > a && b < 1.1 * a, 'hardly grows'); g.tap('grow'); assert.equal(size(g), b); assert.match(g.msg(), /không to thêm nữa/);
  g.tap('divide').right(); const c = size(g); assert.ok(c < a); g.tap('divide'); assert.match(g.msg(), /còn nhỏ/); assert.equal(g.cells(), 2); g.tap('grow'); assert.ok(size(g) > 1.3 * c, 'daughters get clearly bigger');
  [machine(), g].forEach((x) => { for (let i = 0; i < 6; i++) { H.checkRule91Svg(x.svg(), 'machine'); groups(x.svg(), 'cell').forEach((q) => { assert.ok(q.x >= 6 && q.y >= 6 && q.x + q.w <= 394 && q.y + q.h <= 224); assert.equal(q.nuc.length, 1); }); step(x, i % 2 ? 'grow' : 'divide', RIGHT); } });
});

test('machine: real events, real classes, readable pressed button, focus kept', () => {
  const g = machine(), src = fs.readFileSync(path.join(ROOT, 'lessons', LESSON, 'widgets.js'), 'utf8');
  assert.doesNotMatch(src, /className:|onClick|onclick:\s*null/);
  assert.equal(g.role('view').className, 'wk-seg'); assert.equal(g.role('pred-row').className, 'wk-seg');
  same(g.role('view').children.map((b) => b.getAttribute('aria-pressed')), ['true', 'false']); g.view('quiz'); same(g.role('view').children.map((b) => b.getAttribute('aria-pressed')), ['false', 'true']); assert.ok(!g.w.shown(g.role('picture')));
  // negative case: a capital letter in the event name (as in React) leaves the buttons dead
  const dead = machine((s) => s.replace("'data-role': role, 'aria-label': aria ? KL.i18n.plain(aria) : null, onclick: fn", "'data-role': role, 'aria-label': aria ? KL.i18n.plain(aria) : null, onClick: fn"));
  dead.role('grow').dispatch('click'); assert.ok(!dead.asks());
  const css = fs.readFileSync(path.join(ROOT, 'css/app.css'), 'utf8');
  assert.match(css, /\.wk-seg button\[aria-pressed="true"\]/, 'the look of a pressed button is the one of the app'); assert.doesNotMatch(src, /aria-pressed="true"\]\{/);
});

test('pressed buttons stay readable: dark and grey text on the pale blue of the app', () => {
  const css = fs.readFileSync(path.join(ROOT, 'css/app.css'), 'utf8'), root = (css.match(/(?:^|\n)\s*:root \{[^}]*\}/g) || []).join(' ');
  const v = (n) => [...root.matchAll(new RegExp('--' + n + ': (#\\w{6})', 'g'))].pop()[1];   // the last :root rule wins
  const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  assert.match(css, /\.wk-seg button\[aria-pressed="true"\] \{[^}]*background: var\(--subj-soft/);
  assert.ok(ratio(v('subj-soft'), v('ink')) >= 4.5); assert.ok(ratio(v('subj-soft'), v('muted')) >= 4.5);
  assert.ok(ratio(v('subj-soft'), '#ffffff') < 4.5, 'negative case: white letters could not be read');
  const src = fs.readFileSync(path.join(ROOT, 'lessons', LESSON, 'widgets.js'), 'utf8'); const mine = [...src.matchAll(/wk-seg button[^{}]*\{([^}]*)\}/g)]; assert.ok(mine.length); mine.forEach((m) => assert.doesNotMatch(m[1], /color|background/, 'the widget does not repaint them')); assert.doesNotMatch(src, /\[aria-pressed[^{};\n]*\{/);
});

/* ================= 8. reading order, wording, balance ================= */
test('wording limits, option balance, nothing given away before a question', () => {
  const Ls = H.readLesson(), g = machine(), states = [];
  const look = () => states.push({ vi: g.w.says('vi'), en: g.w.says('en') });
  look(); g.tap('grow'); look(); g.right(); look(); for (let i = 0; i < 3; i++) { g.tap('divide'); look(); if (g.asks()) { g.right(); look(); } g.tap('grow'); if (g.asks()) g.right(); look(); }
  const z = machine().tap('grow').wrong(); states.push({ vi: z.w.says('vi'), en: z.w.says('en') }); z.view('quiz'); for (let i = 0; i < 5; i++) { z.check(5); states.push({ vi: z.w.says('vi'), en: z.w.says('en') }); z.tap('next'); }
  const Q = H.checkQuestions(Ls, { 'c-four': 0, 'c-adult': 0, 'p-six': 0, 'p-no-divide': 0, 'p-connect-parts': 0, 'a-scratch': 0, 'a-breakfast': 0, 'a-soup': 0 });
  H.checkBalance(Ls);
  // named coincidences, all wrong options or a sentence with another meaning: 32 (a wrong option of c-four whose feedback names no number of divisions),
  // 7 = 6 + 1 (a wrong option of p-six), the 3 and 6 on the machine's buttons, "each cell one nucleus" in p-steps
  assert.ok(!Q['c-four'].options[3].correct && !Q['p-six'].options[2].correct); assert.doesNotMatch(Q['c-four'].options[3].feedback.vi, /5|2⁵/);
  H.checkSeenBefore(Ls, states, 'c-four', null, /^(vi|en) p-six: data 2, 3, 6 already in widget state|p-five: "32" already in c-four$|p-reach: "7" already in p-six$|^vi p-connect-parts: option copied from p-steps$/);
  states.forEach((x) => assert.doesNotMatch(x.vi + x.en, /\b(16|32|64|128)\b/));
  const before = JSON.stringify([Ls.steps.hook, Ls.steps.explore, Ls.steps.why.blocks.slice(0, 4), Ls.steps.summary]);
  assert.doesNotMatch(before.replace(/<svg.*?<\/svg>/g, ''), /\b(16|32|64|128)\b/);
  ['c-four', 'c-adult'].forEach((id) => assert.ok(H.wordCount(Q[id].prompt.vi) <= 35, id));
  Ls.steps.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(H.wordCount(b.text.vi) <= 45, b.text.vi); });
  Ls.steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi));
  Ls.steps.explore.tasks.forEach((t) => assert.ok(H.wordCount(t.text.vi) <= 40 && H.wordCount(t.text.en) <= 45, t.text.vi));
});

/* p6-spring (grade 6, KHTN 6 Bai 40-42): the hang-lab model, every drawn spring and force arrow (read back from the SVG strings),
 * every answer, wording (vi comma / en point, both languages everywhere), rule 91 on every picture, and the widget run by real clicks with the app's own js/components.js on a small DOM.
 * Every expected value is worked out here from the physics, not copied from the code:
 *   spring: l0 = 9 cm, 50 g stretches it 2,5 cm (0,05 cm per g), so dl = 0,05 m and l = 9 + dl, good up to 300 g; a 7th mass (350 g) breaks it.
 *   arrow: length = newtons / (newtons per unit) x (drawing units per unit).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { load, ROOT } = require('./helpers');

const ID = 'p6-spring', WIDGET = ID + '/hang-lab';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const questions = [].concat(checks, steps.practice.questions, steps.apply.questions);
const qOf = (id) => questions.find((q) => q.id === id);
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' != ' + b + ' (+-' + eps + ')');
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const correctIdx = (q) => q.options.findIndex((o) => o.correct);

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

/* ---------- reading figures from the SVG strings ---------- */
const figures = [];
(function collect(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, svg: o.svg });
  Object.keys(o).forEach((k) => { if (k !== 'svg') collect(o[k], where + '.' + k); });
})(steps, 'steps');
const attr = (tag, k) => { const r = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return r ? r[1] : null; };
const tagsOf = (svg, name) => svg.match(new RegExp('<' + name + '\\b[^>]*>', 'g')) || [];
const withClass = (svg, name, cls) => tagsOf(svg, name).filter((t) => new RegExp('\\sclass="[^"]*\\b' + cls + '\\b').test(t));
const uniqueSvgs = [...new Set(figures.map((f) => f.svg))];
const forceGroups = (svg) => (svg.match(/<g class="force"[^>]*>[\s\S]*?<\/g>/g) || []).map((g) => {
  const head = g.match(/^<g[^>]*>/)[0];
  const tip = g.match(/<path d="M([\d.]+),([\d.]+) L/);
  const tails = tagsOf(g, 'circle');
  const lines = tagsOf(g, 'line').map((l) => ({ x1: +attr(l, 'x1'), x2: +attr(l, 'x2'), y1: +attr(l, 'y1'), y2: +attr(l, 'y2') }));
  return { n: +attr(head, 'data-n'), scale: +attr(head, 'data-scale'), unitPx: +attr(head, 'data-unit-px'), len: +attr(head, 'data-len'),
    tipX: +tip[1], tipY: +tip[2], tailX: +attr(tails[tails.length - 1], 'cx'), tailY: +attr(tails[tails.length - 1], 'cy'), ticks: lines.filter((l) => l.x1 === l.x2).length };
});
/* the y of the first and last point of a spring path "M x,y0 ... L x,y1" */
const springs = (svg) => withClass(svg, 'path', 'spring').map((t) => {
  const d = attr(t, 'd'), pts = d.match(/[ML]\s*[\d.]+,[\d.]+/g).map((p) => p.replace(/[ML]\s*/, '').split(',').map(Number));
  return { cm: +attr(t, 'data-len-cm'), px: +attr(t, 'data-len-px'), y0: pts[0][1], y1: pts[pts.length - 1][1], x: pts[0][0], reading: attr(t, 'data-reading'), t };
});
const texts = (svg) => (svg.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || []).map((t) => ({ cls: attr(t.match(/^<text\b[^>]*>/)[0], 'class') || '', s: t.replace(/<[^>]+>/g, '') }));
const textsOf = (svg, cls) => texts(svg).filter((t) => t.cls === cls).map((t) => t.s);
const allText = (svg) => texts(svg).map((t) => t.s);
const dashedYs = (svg) => tagsOf(svg, 'line').filter((l) => /stroke-dasharray/.test(l)).map((l) => +attr(l, 'y1'));
const verticals = (svg) => tagsOf(svg, 'line').map((l) => ({ x: +attr(l, 'x1'), x2: +attr(l, 'x2'), y1: +attr(l, 'y1'), y2: +attr(l, 'y2'), w: +attr(l, 'stroke-width') })).filter((l) => l.x === l.x2);
const massCount = (svg) => withClass(svg, 'rect', 'mass').length;
const figBy = (pred) => { const r = uniqueSvgs.filter(pred); assert.equal(r.length, 1, 'exactly one figure expected, found ' + r.length); return r[0]; };
const springKey = (svg) => JSON.stringify(springs(svg).map((s) => s.cm));

/* ================= 1. the pure model ================= */
test('constants: l0 = 9 cm, 50 g stretches 2,5 cm, limit 300 g (6 masses), the 7th (350 g) breaks it, 3 cm permanent set', () => {
  assert.equal(m.L0, 9); assert.equal(m.K, 0.05); assert.equal(m.STEP, 50); assert.equal(m.LIMIT, 300); assert.equal(m.MAX, 350); assert.equal(m.SET, 3);
  assert.equal(m.K * m.STEP, 2.5, '2,5 cm per 50 g');
  assert.equal(m.LIMIT / m.STEP, 6); assert.equal(m.MAX / m.STEP, 7, 'the 7th mass is the one that breaks it');
  same(m.FORCES, [10, 20, 30, 40, 50, 60]); same(m.SCALES, [5, 10, 20]);
});

test('stretch: dl = 0,05 m, proportional to the mass for every multiple of 50 g up to 300 g', () => {
  for (let n = 0; n <= 6; n++) {
    assert.equal(m.stretch(50 * n), 2.5 * n, n + ' masses');
    if (n > 0) { assert.equal(m.stretch(100 * n), 2 * m.stretch(50 * n), 'double the mass, double the extension'); close(m.stretch(50 * n) / (50 * n), 0.05, 1e-12, 'dl / m is constant'); }
  }
  assert.equal(m.stretch(150), 7.5); assert.equal(m.stretch(300), 15); assert.equal(m.stretch(0), 0);
  assert.equal(m.stretch(100, 0.03), 3, 'other spring: 0,03 cm per g'); assert.equal(m.stretch(180, 0.03), 5.4);
});

test('length: l = l0 + dl; the length is NOT proportional to the mass (doubling the mass does not double l)', () => {
  const want = [9, 11.5, 14, 16.5, 19, 21.5, 24];
  want.forEach((l, n) => { assert.equal(m.length(9, 50 * n), l, n + ' masses'); assert.equal(m.length(undefined, 50 * n), l, 'default l0'); });
  for (let n = 1; n <= 3; n++) {
    assert.equal(m.length(9, 100 * n), m.length(9, 50 * n) + m.stretch(50 * n), 'l(2m) = l(m) + dl(m)');
    assert.notEqual(m.length(9, 100 * n), 2 * m.length(9, 50 * n), 'l(2m) is not 2 l(m)');
  }
  assert.equal(m.length(10, 100, 0.03), 13); assert.equal(m.length(10, 200, 0.03), 16); assert.equal(m.length(10, 180, 0.03), 15.4);
  assert.equal(m.length(20, 150, 0.06), 29, 'p-three spring: 3 cm per mass');
});

test('withinLimit: 0..300 g spring back, 350 g does not', () => {
  [0, 50, 100, 150, 200, 250, 300].forEach((g) => assert.equal(m.withinLimit(g), true, String(g)));
  [301, 350, 400].forEach((g) => assert.equal(m.withinLimit(g), false, String(g)));
  assert.equal(m.withinLimit(-50), false);
});

test('arrowLength = newtons / (N per unit), for every force and scale of the widget', () => {
  assert.equal(m.arrowLength(30, 10), 3); assert.equal(m.arrowLength(20, 5), 4); assert.equal(m.arrowLength(60, 5), 12);
  assert.equal(m.arrowLength(10, 20), 0.5); assert.equal(m.arrowLength(50, 20), 2.5); assert.equal(m.arrowLength(45, 10), 4.5); assert.equal(m.arrowLength(35, 10), 3.5);
  m.FORCES.forEach((f) => m.SCALES.forEach((s) => close(m.arrowLength(f, s), f / s, 1e-9, f + '/' + s)));
  assert.ok(Number.isNaN(m.arrowLength(30, 0))); assert.ok(Number.isNaN(m.arrowLength(30, -5)));
  assert.equal(m.arrowLength(2 * 30, 10), 2 * m.arrowLength(30, 10), 'double the force, double the arrow');
  assert.equal(m.arrowLength(30, 5), 2 * m.arrowLength(30, 10), 'half the scale, double the arrow');
});

test('drawnLength: normal l0 + dl; broken spring has 3 cm more (29,5 cm at 350 g, 12 cm unloaded)', () => {
  assert.equal(m.drawnLength(0, false), 9); assert.equal(m.drawnLength(300, false), 24); assert.equal(m.drawnLength(350, false), 26.5);
  assert.equal(m.drawnLength(350, true), 29.5); assert.equal(m.drawnLength(0, true), 12); assert.equal(m.drawnLength(300, true), 27, '9 + 15 + 3');
  [0, 50, 100, 150, 200, 250, 300].forEach((g) => assert.equal(m.drawnLength(g, true) - m.drawnLength(g, false), 3));
});

test('row and table: m, l0, l, dl for 0..300 g (7 rows), l = 9, 11,5, ..., 24 and dl = 0, 2,5, ..., 15', () => {
  same(m.row(150), { m: 150, l0: 9, l: 16.5, dl: 7.5 });
  const t = m.table();
  assert.equal(t.length, 7);
  same(t.map((r) => r.m), [0, 50, 100, 150, 200, 250, 300]);
  same(t.map((r) => r.l), [9, 11.5, 14, 16.5, 19, 21.5, 24]);
  same(t.map((r) => r.dl), [0, 2.5, 5, 7.5, 10, 12.5, 15]);
  t.forEach((r) => { assert.equal(r.l0, 9); assert.equal(r.dl, r.l - r.l0, 'dl = l - l0'); });
  same(m.table(100).map((r) => r.m), [0, 50, 100]);
});

test('num: vi decimal comma, en decimal point, integers plain', () => {
  assert.equal(m.num(3.5, 'vi'), '3,5'); assert.equal(m.num(3.5, 'en'), '3.5');
  assert.equal(m.num(15.4, 'vi'), '15,4'); assert.equal(m.num(15.4, 'en'), '15.4');
  assert.equal(m.num(0.5, 'vi'), '0,5'); assert.equal(m.num(14, 'vi'), '14'); assert.equal(m.num(14, 'en'), '14'); assert.equal(m.num(0, 'en'), '0');
  assert.equal(m.num(2.0000001, 'vi'), '2');
});

/* ================= 2. drawn figures ================= */
test('every force arrow drawn to scale: tip - tail = newtons / (N per unit) x unit length (+-1), pointing right, with the right ticks', () => {
  const found = [];
  uniqueSvgs.forEach((svg) => {
    const gs = forceGroups(svg);
    gs.forEach((g) => {
      const want = g.n / g.scale * g.unitPx;
      close(g.tipX - g.tailX, want, 1, 'drawn length of ' + g.n + ' N');
      close(g.len, want, 1, 'data-len of ' + g.n + ' N');
      assert.ok(g.tipX > g.tailX, 'points to the right'); assert.equal(g.tipY, g.tailY, 'horizontal');
      assert.equal(g.ticks, g.n / g.scale - 1, 'one tick between every two units');
    });
    if (gs.length) found.push(gs.map((g) => [g.n, g.scale, g.unitPx, g.tipX - g.tailX]));
  });
  /* the three figures with horizontal scaled arrows: 30 N @ 10 N per 60 units, 20 + 50 N @ 10 N per 40 units, 30 N @ 10 N per 36 units */
  same(found.sort((a, b) => a[0][2] - b[0][2]), [[[30, 10, 36, 108]], [[20, 10, 40, 80], [50, 10, 40, 200]], [[30, 10, 60, 180]]]);
});

test('scale bars: the bar is one unit long and its label is the scale of the arrow in the same picture', () => {
  const point = figBy((s) => forceGroups(s).length === 1 && forceGroups(s)[0].unitPx === 60);
  [[point, 60, '10 N'], [qOf('p-read').figure.svg, 32, '20 N'], [qOf('c-scale').figure.svg, 46, '1 cm = 6 N']].forEach(([svg, unit, label]) => {
    const bars = svg.match(/<g class="scale-bar"[^>]*>[\s\S]*?<\/g>/g);
    assert.equal(bars.length, 1);
    const ln = tagsOf(bars[0], 'line')[0];
    assert.equal(+attr(ln, 'x2') - +attr(ln, 'x1'), unit);
    assert.ok(allText(svg).includes(label), 'bar label ' + label);
  });
  assert.ok(allText(point).includes('30 N'));
  /* 1 square = 10 N, 40 units: legend square, grid squares and arrows */
  const scale = figBy((s) => forceGroups(s).length === 2);
  assert.ok(textsOf(scale, 'vi').includes('1 ô ứng với 10 N')); assert.ok(textsOf(scale, 'en').includes('1 square = 10 N'));
  const squares = withClass(scale, 'rect', 'zzz').concat(tagsOf(scale, 'rect').filter((r) => +attr(r, 'width') === 40 && +attr(r, 'height') === 40));
  assert.equal(squares.length, 1 + 2 + 5, 'legend square + 2 squares under 20 N + 5 squares under 50 N');
  ['20 N', '50 N'].forEach((s) => assert.ok(allText(scale).includes(s), s));
  /* the summary map: 3 grid squares of 36 under the 30 N arrow (3 x 10 N) */
  const map = figBy((s) => forceGroups(s).length === 1 && forceGroups(s)[0].unitPx === 36);
  assert.equal(tagsOf(map, 'rect').filter((r) => +attr(r, 'width') === 36 && +attr(r, 'height') === 36).length, 3);
  assert.ok(allText(map).includes('30 N'));
});

/** a filled arrow: the thick shaft line and the triangle head */
const arrows = (svg) => [...svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="[\d.]+" y2="[\d.]+" stroke="[^"]+" stroke-width="[56]" stroke-linecap="round"\/><path d="M([\d.]+),([\d.]+) L/g)].map((a) => ({ x1: +a[1], y1: +a[2], x2: +a[3], y2: +a[4] }));
const ticksOn = (svg, vertical) => tagsOf(svg, 'line').filter((l) => attr(l, 'stroke-width') === '2.5' && attr(l, 'stroke') === '#dc2626' && (vertical ? attr(l, 'y1') === attr(l, 'y2') : attr(l, 'x1') === attr(l, 'x2')));
const boxOf = (svg) => { const b = tagsOf(svg, 'rect').find((x) => attr(x, 'fill') === '#fb923c'); return { x: +attr(b, 'x'), y: +attr(b, 'y'), w: +attr(b, 'width'), h: +attr(b, 'height') }; };

test('p-read picture: the pull is vertical, points up, 4 segments of 32 units (20 N each), tail on the lid of the crate', () => {
  const svg = qOf('p-read').figure.svg, [a] = arrows(svg), b = boxOf(svg);
  assert.equal(arrows(svg).length, 1); assert.equal(a.x1, a.x2, 'vertical'); assert.ok(a.y2 < a.y1, 'head above the tail');
  assert.equal((a.y1 - a.y2) / 32, 4); assert.equal((a.y1 - a.y2) / 32 * 20, 80);
  assert.equal(a.y1, b.y); assert.equal(a.x1, b.x + b.w / 2);
  same(ticksOn(svg, true).map((l) => (a.y1 - +attr(l, 'y1')) / 32), [1, 2, 3]);
  assert.doesNotMatch(allText(svg).join(' ') + qOf('p-read').figure.alt.vi, /80|thẳng đứng|từ dưới lên/);
});

test('c-scale picture: An drew 2 segments of 46 units (6 N each) for 24 N, to the right', () => {
  const svg = qOf('c-scale').figure.svg, [a] = arrows(svg), b = boxOf(svg);
  assert.equal(a.y1, a.y2); assert.ok(a.x2 > a.x1); assert.equal((a.x2 - a.x1) / 46, 2); assert.equal(24 / 6, 4); assert.equal(a.x1, b.x + b.w);
  same(allText(svg), ['1 cm = 6 N', '24 N', 'Hình An vẽ', "An's drawing"]);
  assert.doesNotMatch(qOf('c-scale').figure.alt.vi, /12 N|gấp đôi|ngắn/);
});

test('kick picture: a football with panels, no dot in the middle; the arrow starts on the edge of the ball', () => {
  const svg = blocks[0].items[1].svg, [kick] = arrows(svg), balls = withClass(svg, 'circle', 'ball').map((c) => [+attr(c, 'cx'), +attr(c, 'cy'), +attr(c, 'r')]);
  assert.equal(balls.length, 2); assert.equal(kick.x1, balls[0][0] - balls[0][2]); assert.equal(kick.y1, balls[0][1]);
  tagsOf(svg, 'circle').filter((c) => !/class="ball"/.test(c)).forEach((c) => balls.forEach((b) => assert.ok(Math.hypot(+attr(c, 'cx') - b[0], +attr(c, 'cy') - b[1]) >= b[2] - 1, 'no dot inside a ball')));
});

test('magnet picture: the dashed segment fills exactly the gap between the magnet and the clip', () => {
  const svg = blocks[1].svg, magnet = tagsOf(svg, 'rect').filter((x) => attr(x, 'height') === '34').map((x) => +attr(x, 'x') + +attr(x, 'width')), gap = tagsOf(svg.match(/<g class="gap">[\s\S]*?<\/g>/)[0], 'line')[0];
  const clipLeft = Math.min(...[...svg.matchAll(/<path d="M([\d.]+),[\d.]+ L[\d.]+,[\d.]+ Q([\d.]+)/g)].map((p) => +p[2]));
  const right = Math.max(...magnet); assert.ok(+attr(gap, 'x1') >= right && +attr(gap, 'x1') - right <= 2); assert.ok(clipLeft - +attr(gap, 'x2') >= 0 && clipLeft - +attr(gap, 'x2') <= 2); assert.ok(clipLeft - right >= 40);
});

test('c-dl picture: spring 18 cm, extension 3 cm at its lower end, a zipped soft case; 15 is nowhere', () => {
  const f = qOf('c-dl').figure, sp = springs(f.svg)[0]; assert.equal(sp.cm, 18); close(sp.y1 - sp.y0, 18 * 8, 1e-6);
  const br = verticals(f.svg).filter((l) => l.w === 3 && l.y2 > l.y1).map((l) => [l.y1, l.y2]);
  same(br, [[40, 40 + 144], [184 - 24, 184]]); assert.match(f.svg, /<g class="case">/);
  assert.doesNotMatch(allText(f.svg).join(' ') + f.alt.vi + f.alt.en + qOf('c-dl').prompt.vi, /15|21/); assert.doesNotMatch(f.svg, /<image/);
});

test('tug of war picture: the two arrows are on the same horizontal line, equal length, opposite directions', () => {
  const tug = figBy((s) => s.includes('cùng phương nằm ngang') || textsOf(s, 'vi').includes('cùng phương nằm ngang'));
  const heads = (tug.match(/<path d="M[\d.]+,[\d.]+ L[^"]* Z"/g) || []).map((d) => +d.match(/M([\d.]+)/)[1]);
  const shafts = tagsOf(tug, 'line').filter((l) => attr(l, 'stroke-width') === '6');
  assert.equal(shafts.length, 2); assert.equal(heads.length, 2);
  assert.equal(+attr(shafts[0], 'y1'), +attr(shafts[1], 'y1'), 'same line');
  assert.equal(+attr(shafts[0], 'y1'), +attr(shafts[0], 'y2'), 'horizontal');
  const tails = shafts.map((l) => +attr(l, 'x1'));
  assert.ok(heads[0] < tails[0] && heads[1] > tails[1], 'one left, one right');
  assert.equal(Math.abs(heads[0] - tails[0]), Math.abs(heads[1] - tails[1]), 'equal length: equal forces');
});

test('hook picture: 8 cm empty, 12 cm with 100 g at 10 units per cm, the ruler lines match, and 200 g -> 16 cm', () => {
  const hook = figBy((s) => springKey(s) === '[8,12]');
  const sp = springs(hook);
  same(sp.map((s) => s.cm), [8, 12]);
  sp.forEach((s) => { close(s.y1 - s.y0, s.cm * 10, 1, s.cm + ' cm drawn'); assert.equal(s.y0, 46, 'zero of the ruler is the top of the spring'); });
  same(dashedYs(hook).slice(0, 2), [46 + 8 * 10, 46 + 12 * 10]);
  sp.forEach((s, i) => assert.equal(s.y1, dashedYs(hook)[i], 'the dashed line is at the bottom of the spring'));
  ['8 cm', '12 cm', '100 g', '200 g'].forEach((t) => assert.ok(allText(hook).includes(t), t));
  const dl100 = 12 - 8;
  const l200 = 8 + 2 * dl100;
  assert.equal(l200, 16); assert.equal(m.length(8, 200, 0.04), l200);
  assert.equal(steps.hook.options[steps.hook.answer].text.en, l200 + ' cm');
  assert.equal(steps.hook.answer, 1);
  same(steps.hook.options.map((o) => o.text.en), ['24 cm, double 12 cm', '16 cm', 'Still 12 cm']);
  assert.ok(steps.hook.reveal.en.includes('16 cm') && steps.hook.reveal.en.includes('8 cm') && steps.hook.reveal.en.includes('not 24 cm'));
  assert.ok(steps.hook.reveal.vi.includes('16 cm') && steps.hook.reveal.vi.includes('không phải 24 cm'));
  assert.ok(steps.hook.scenario.en.includes('8 cm') && steps.hook.scenario.en.includes('100 g') && steps.hook.scenario.en.includes('12 cm'));
});

test('l0 / l / dl picture: 9 cm, 14 cm, dl = 5 cm, 10 units per cm; not the numbers of the hook', () => {
  const d = figBy((s) => springKey(s) === '[9,14]'), sp = springs(d);
  sp.forEach((s) => close(s.y1 - s.y0, s.cm * 10, 1e-6, s.cm + ' cm drawn'));
  same(verticals(d).filter((l) => l.w === 3 && l.y2 > l.y1).map((l) => l.y2 - l.y1), [14 * 10 - 9 * 10]);
  ['l₀ = 9 cm', 'l = 14 cm', 'Δl = 5 cm', 'm'].forEach((t) => assert.ok(allText(d).includes(t), t));
  const it = blocks[6].items[1]; assert.equal(it.svg, d); assert.match(it.alt.vi, /9 cm.*14 cm.*5 cm/); assert.doesNotMatch(it.alt.vi, /\b(8|12|4) cm/);
});

test('four springs with 0, 1, 2, 3 masses: l = 9, 11.5, 14, 16.5 cm, dl = 0, 2.5, 5, 7.5 cm (8 units per cm)', () => {
  const four = figBy((s) => springKey(s) === '[9,11.5,14,16.5]');
  springs(four).forEach((s, n) => { assert.equal(s.cm, 9 + 2.5 * n); assert.equal(s.cm, m.length(9, 50 * n)); close(s.y1 - s.y0, s.cm * 8, 1e-6, n + ' masses drawn length'); });
  assert.equal(massCount(four), 0 + 1 + 2 + 3);
  same(textsOf(four, '').filter((t) => /^\d+ g$/.test(t)), ['0 g', '50 g', '100 g', '150 g']);
  same(textsOf(four, 'en').concat(textsOf(four, '')).filter((t) => / cm$/.test(t)).sort(), ['0 cm', '2.5 cm', '5 cm', '7.5 cm']);
  same(verticals(four).filter((l) => l.w === 3 && l.y2 > l.y1).map((l) => l.y2 - l.y1), [20, 40, 60]);
  assert.equal(dashedYs(four)[0], 34 + 9 * 8);
});

test('over the limit: 350 g drawn 29,5 cm (26,5 + 3 cm set), unloaded it stays 12 cm, not 9 cm; 7 units per cm', () => {
  const lim = figBy((s) => springKey(s) === '[29.5,12]'), sp = springs(lim);
  sp.forEach((s) => close(s.y1 - s.y0, s.cm * 7, 1e-6, s.cm + ' cm drawn'));
  assert.equal(29.5, m.drawnLength(350, true)); assert.equal(12, m.drawnLength(0, true));
  assert.equal(m.length(9, 350), 26.5, 'an ideal spring would be 26,5 cm'); assert.equal(29.5 - m.length(9, 350), m.SET);
  const [y9, yR] = dashedYs(lim).slice(0, 2);
  assert.equal(yR - y9, 3 * 7); assert.equal(sp[1].y1, yR); assert.equal(y9 - 36, 9 * 7);
  ['350 g', '9 cm', '12 cm'].forEach((t) => assert.ok(allText(lim).includes(t), t));
  assert.ok(350 > m.LIMIT);
});

test('force meter picture: reads 3 N, 28 units per newton, scale 0..5 N, spring ends at the 3 N mark', () => {
  const meter = figBy((s) => springs(s).some((x) => x.reading === '3'));
  const sp = springs(meter)[0];
  const marks = tagsOf(meter, 'line').filter((l) => +attr(l, 'x1') === 220 && +attr(l, 'x2') === 232).map((l) => +attr(l, 'y1'));
  same(marks, [0, 1, 2, 3, 4, 5].map((n) => 50 + 28 * n));
  assert.equal(sp.y1, marks[3], 'the spring (and the red pointer) end at the 3 N mark');
  const pointer = tagsOf(meter, 'line').find((l) => attr(l, 'stroke') === '#dc2626');
  assert.equal(+attr(pointer, 'y1'), marks[3]);
  assert.deepEqual(texts(meter).filter((t) => /^\d$/.test(t.s)).map((t) => +t.s), [0, 1, 2, 3, 4, 5]);
  assert.ok(textsOf(meter, 'vi').includes('chỉ 3 N') && textsOf(meter, 'en').includes('reads 3 N'));
  assert.ok(allText(meter).includes('N'));
});

test('homemade scale picture: 0 g at 10 cm, 100 g at 13 cm, 200 g at 16 cm, apple at 15,4 cm; the marks read 180 g (12 units per cm)', () => {
  const ap = figBy((s) => springKey(s) === '[15.4]');
  const sp = springs(ap)[0];
  close(sp.y1 - sp.y0, 15.4 * 12, 0.5, 'spring length'); assert.equal(sp.y0, 40, 'ruler zero at the top of the spring');
  const marks = tagsOf(ap, 'line').filter((l) => attr(l, 'stroke') === '#15803d' && +attr(l, 'x1') === 104).map((l) => +attr(l, 'y1'));
  same(marks, [40 + 10 * 12, 40 + 13 * 12, 40 + 16 * 12]);
  same(textsOf(ap, '').filter((t) => /^\d+ g$/.test(t)), ['0 g', '100 g', '200 g']);
  assert.equal(marks[1] - marks[0], 36, '100 g = 3 cm = 36 units'); assert.equal(marks[2] - marks[1], 36, 'evenly spaced');
  const grams = (sp.y1 - marks[0]) / (marks[1] - marks[0]) * 100;
  close(grams, 180, 1, 'the apple read off the marks');
  assert.ok(textsOf(ap, 'vi').includes('15,4') && textsOf(ap, 'en').includes('15.4'));
  const dash = dashedYs(ap).find((y) => Math.abs(y - sp.y1) < 0.5);
  assert.ok(dash !== undefined, 'the red dashed line is at the bottom of the spring');
});

test('a-apple figure is a real-object drawing (three springs + cups + apple, no 180 g leak)', () => {
  const fig = qOf('a-apple').figure;
  assert.ok(fig && fig.svg);
  const txt = allText(fig.svg).join(' ');
  assert.ok(!/180/.test(txt) && !/180/.test(fig.alt.vi) && !/180/.test(fig.alt.en), 'must not leak 180 g');
  assert.ok(allText(fig.svg).includes('? g') && allText(fig.svg).includes('100 g') && allText(fig.svg).includes('13 cm'));
  assert.ok(tagsOf(fig.svg, 'circle').length >= 1, 'draws the apple');
});

test('summary map: three springs of 9, 11.5, 14 cm at 4 units per cm with 0, 1, 2 masses; 30 N is 3 squares; every row inside the picture', () => {
  const map = figBy((s) => springKey(s) === '[9,11.5,14]');
  springs(map).forEach((s) => close(s.y1 - s.y0, s.cm * 4, 1e-6, s.cm + ' cm drawn'));
  assert.equal(massCount(map), 0 + 1 + 2);
  const f = forceGroups(map)[0]; assert.equal(f.tipX - f.tailX, 3 * 36);
  const H0 = +map.match(/viewBox="0 0 400 (\d+)"/)[1], rows = tagsOf(map, 'rect').filter((x) => attr(x, 'width') === '354');
  assert.equal(rows.length, 5); rows.forEach((x) => assert.ok(+attr(x, 'y') + +attr(x, 'height') < H0));
});

test('every spring in every picture has data-len-cm consistent with its data-len-px (cm x units per cm)', () => {
  const perCm = { '[8,12]': 10, '[9,14]': 10, '[9,11.5,14,16.5]': 8, '[29.5,12]': 7, '[18]': 8, '[15.4]': 12, '[9,11.5,14]': 4 };
  let count = 0;
  uniqueSvgs.forEach((svg) => {
    const sp = springs(svg).filter((s) => s.cm);
    if (!sp.length) return;
    const key = springKey(svg);
    assert.ok(perCm[key], 'known figure ' + key);
    sp.forEach((s) => { close(s.px, s.cm * perCm[key], 1e-6, key); count++; });
  });
  assert.equal(count, 2 + 2 + 4 + 2 + 1 + 1 + 3);
});

/* ================= 3. answers and questions ================= */
test('single-choice questions: exactly one correct option, no option duplicates another, wrong ones have feedback, ids unique', () => {
  assert.equal(questions.length, 15, 'questions: ' + questions.length);
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  questions.filter((q) => q.type === 'mcq').forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    const texts_ = q.options.map((o) => o.text.en);
    assert.equal(new Set(texts_).size, texts_.length, q.id + ' duplicate options');
    q.options.forEach((o, i) => { assert.ok(o.text.vi && o.text.en, q.id + ' text ' + i); if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option ' + i + ' feedback'); });
    assert.ok(q.prompt.vi && q.prompt.en && q.explain.vi && q.explain.en, q.id);
  });
});

test('c-scale: 24 N at 6 N per segment needs 4 segments, An drew 2 (12 N): twice as long', () => {
  const q = qOf('c-scale'); assert.equal(correctIdx(q), 0); assert.equal(24 / 6, 4); assert.equal(2 * 6, 12); assert.equal(4 / 2, 2);
  assert.match(q.options[0].text.vi, /gấp đôi/); assert.match(q.options[1].text.vi, /ngắn đi một nửa/); assert.match(q.options[2].text.vi, /bên trái/);
  assert.match(q.explain.vi, /24 N cần 4 đoạn, An mới vẽ 2 đoạn/); assert.match(q.explain.en, /needs 4 segments; An drew only 2/);
});

test('c-dl: l0 = 18 - 3 = 15 cm (not 18 + 3 = 21, not 18)', () => {
  const q = qOf('c-dl'); assert.equal(correctIdx(q), 0); assert.equal(18 - 3, 15); assert.equal(18 + 3, 21);
  same(q.options.map((o) => o.text.en), ['15 cm', '21 cm', '18 cm']); assert.ok(q.options[0].feedback.en.includes('18 − 3 = 15 cm'));
});

test('c-contact: a rubbed plastic comb pulling paper bits is the only non-contact force; foot and kite string touch', () => {
  const q = qOf('c-contact');
  assert.equal(q.options.length, 3); assert.equal(correctIdx(q), 1);
  assert.ok(/comb/.test(q.options[1].text.en) && /rubbed on hair/.test(q.options[1].text.en) && /vừa chải tóc/.test(q.options[1].text.vi));
  assert.ok(/foot/.test(q.options[0].text.en) && /string/.test(q.options[2].text.en));
  assert.ok(/contact force/.test(q.options[0].feedback.en) && /contact force/.test(q.options[2].feedback.en) && /gap away/.test(q.options[1].feedback.en) && /còn ở cách nó một khoảng/.test(q.options[1].feedback.vi));
});

test('p-effect: braking and starting = speed, knocking aside and the magnet curve = direction, rubber band and cushion = shape', () => {
  const q = qOf('p-effect');
  assert.equal(q.type, 'classify'); same(q.buckets.map((b) => b.id), ['speed', 'dir', 'shape']);
  const want = [['brake', 'speed'], ['push a toy car', 'speed'], ['knock it aside', 'dir'], ['magnet makes a rolling', 'dir'], ['stretch a rubber band', 'shape'], ['sit on a cushion', 'shape']];
  assert.equal(q.items.length, want.length);
  want.forEach(([k, b], i) => { assert.ok(q.items[i].text.en.includes(k), k); assert.equal(q.items[i].bucket, b, k); assert.ok(q.items[i].feedback.vi && q.items[i].feedback.en); });
  q.buckets.forEach((b) => assert.ok(q.items.some((it) => it.bucket === b.id), b.id + ' used'));
});

test('p-contact: door, wind on a sail, water on a leaf = contact; magnet at 1 cm and the Earth on a falling ball = non-contact', () => {
  const q = qOf('p-contact');
  assert.equal(q.type, 'classify'); same(q.buckets.map((b) => b.id), ['touch', 'far']);
  const want = [['door', 'touch'], ['sail', 'touch'], ['magnet', 'far'], ['Earth', 'far'], ['water', 'touch']];
  assert.equal(q.items.length, want.length);
  want.forEach(([k, b], i) => { assert.ok(q.items[i].text.en.includes(k), k); assert.equal(q.items[i].bucket, b, k); assert.ok(q.items[i].feedback.vi && q.items[i].feedback.en); });
  assert.equal(q.items.filter((it) => it.bucket === 'touch').length, 3); assert.equal(q.items.filter((it) => it.bucket === 'far').length, 2);
});

test('p-error: 10, 12, 14, 17, 18 cm: only the third mass is off 10 + 2n', () => {
  const q = qOf('p-error'), l = [10, 12, 14, 17, 18]; same(H.numbersIn(q.prompt.vi), l); same(H.numbersIn(q.prompt.en), l);
  same(l.map((x, n) => x - (10 + 2 * n)), [0, 0, 0, 1, 0]); assert.equal(correctIdx(q), 0); assert.match(q.options[0].text.vi, /^17 cm, lúc treo 3 quả/);
  assert.match(q.prompt.vi, /chưa quá giới hạn/); assert.match(q.explain.vi, /khoảng 16 cm/); assert.equal(q.kind, 'find-error');
});

test('p-three: 20 + 3 x 3 = 29 cm (not 3 x 23 = 69, not the extension 9)', () => {
  const q = qOf('p-three');
  const dl1 = 23 - 20, answer = 20 + 3 * dl1;
  assert.equal(answer, 29); assert.equal(3 * 23, 69); assert.equal(3 * dl1, 9);
  assert.equal(q.options.length, 3); assert.equal(correctIdx(q), 0);
  same(q.options.map((o) => o.text.en), ['29 cm', '69 cm', '9 cm']);
  assert.ok(![69, 9].includes(answer));
  assert.equal(m.length(20, 150, dl1 / 50), 29, 'same answer from the model with k = 3 cm per 50 g');
});

test('p-read: 4 segments x 20 N = 80 N; vertical line, pointing up; line and direction are not swapped', () => {
  const q = qOf('p-read'), en = q.options.map((o) => o.text.en); assert.equal(correctIdx(q), 0); assert.equal(4 * 20, 80);
  same(en, ['Vertical line, pointing up, 80 N', 'Vertical line, pointing down, 80 N', 'Vertical line, pointing up, 4 N', 'Upward line, vertical direction, 80 N']);
});

test('p-arrow: 4,5 cm x 10 N per cm = 45 N; the slips (4,5 and 0,45) are not the answer', () => {
  const q = qOf('p-arrow');
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, 4.5 * 10); assert.equal(q.answer, 45); assert.equal(q.tolerance, 0);
  assert.equal(q.unit.en, 'N'); assert.equal(q.unit.vi, 'N');
  same(q.commonErrors.map((e) => e.value), [4.5, 0.45]);
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  assert.equal(4.5 / 10, 0.45); assert.equal(m.arrowLength(45, 10), 4.5);
  assert.ok(q.prompt.vi.includes('4,5 cm') && q.prompt.en.includes('4.5 cm') && q.prompt.en.includes('10 N'));
  assert.ok(q.explain.vi.includes('4,5 × 10 = 45 N') && q.explain.en.includes('4.5 × 10 = 45 N'));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('p-limit: a blocked pointer at the last mark (5 N) only says at least about 5 N', () => {
  const q = qOf('p-limit'); assert.equal(correctIdx(q), 0); assert.match(q.prompt.vi, /bị chặn lại/); assert.match(q.prompt.en, /stopped there/);
  assert.match(q.options[0].text.vi, /hơn 5 N, chưa biết chắc/); assert.match(q.options[1].text.vi, /^Đúng 5 N/); assert.match(q.options[2].text.vi, /^Dưới 5 N/);
});

test('p-order: estimate, choose the meter, zero it, hook on and pull along the line, read - in this order', () => {
  const q = qOf('p-order');
  assert.equal(q.type, 'order'); assert.equal(q.items.length, 5);
  const keys = [/Estimate/, /Choose/, /0 mark/, /Hook the object/, /Read the scale/];
  keys.forEach((re, i) => assert.ok(re.test(q.items[i].text.en), 'step ' + (i + 1)));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('a-apple: (15,4 - 10) = 5,4 cm; 3 cm per 100 g so 5,4 / 3 x 100 = 180 g; asks for grams', () => {
  const q = qOf('a-apple');
  const dl = Math.round((15.4 - 10) * 10) / 10, perGram = 3 / 100;
  assert.equal(dl, 5.4);
  close(dl / perGram, 180, 1e-9);
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, 180); assert.equal(q.tolerance, 0);
  assert.equal(q.unit.en, 'g'); assert.equal(q.unit.vi, 'g');
  assert.ok(q.prompt.vi.includes('bao nhiêu gam') && q.prompt.en.includes('How many grams'));
  same(q.commonErrors.map((e) => e.value), [154, 5.4]);
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  assert.equal(m.length(10, 180, 0.03), 15.4); assert.equal(m.length(10, 100, 0.03), 13);
  assert.ok(q.prompt.vi.includes('15,4 cm') && q.prompt.en.includes('15.4 cm'));
  assert.ok(q.explain.vi.includes('15,4 − 10 = 5,4 cm') && q.explain.vi.includes('180 g'));
  assert.ok(q.explain.en.includes('15.4 − 10 = 5.4 cm') && q.explain.en.includes('5.4 ÷ 3 × 100 = 180 g'));
});

test('a-marks: 10 + 0,03 m: 150 g at 14,5 cm and 300 g at 19 cm hold; 400 g is past 300 g', () => {
  const q = qOf('a-marks'), at = q.options.map((o) => H.numbersIn(o.text.vi)); assert.equal(correctIdx(q), 0);
  same(at, [[400, 22], [150, 14.5], [300, 19]]); at.forEach(([g, l]) => close(m.length(10, g, 0.03), l, 1e-9));
  same(at.map(([g]) => g <= 300), [false, true, true]); assert.match(q.prompt.vi, /chỉ dãn đều tới 300 g \(giả sử\)/);
  assert.match(q.options[0].feedback.vi, /không suy ra được/);
});

test('a-overload: after zeroing, 2 kg still reads 2,6 kg: change the scale; no cause is claimed', () => {
  const q = qOf('a-overload'); assert.equal(correctIdx(q), 0); same(H.numbersIn(q.prompt.vi), [1.5, 0, 2, 2.6]); close(2.6 - 2, 0.6, 1e-9);
  assert.match(q.options[2].text.vi, /0,6 kg/); assert.match(q.explain.vi, /chưa cho biết vì sao cân sai/); assert.match(q.explain.en, /do not tell us why/);
  assert.doesNotMatch(JSON.stringify(Object.assign({}, q, { id: '' })), /treo quá nặng|overload/i);
});

test('a-elastic: rubber band, rubber ball, pen spring come back; clay and crumpled paper do not', () => {
  const q = qOf('a-elastic');
  assert.equal(q.type, 'multi'); assert.equal(q.options.length, 5);
  same(q.options.map((o) => !!o.correct), [true, true, true, false, false]);
  ['rubber band', 'rubber ball', 'spring in a clicky pen'].forEach((k, i) => assert.ok(q.options[i].text.en.includes(k), k));
  assert.ok(/clay/.test(q.options[3].text.en) && /crumpled/.test(q.options[4].text.en));
  q.options.forEach((o) => assert.ok(o.feedback.vi && o.feedback.en));
});

test('review card scale: 35 N at 1 cm per 10 N is 3,5 cm (3.5 in English)', () => {
  const card = steps.review.cards.find((c) => c.id === 'scale');
  assert.equal(35 / 10, 3.5); assert.equal(m.arrowLength(35, 10), 3.5);
  assert.ok(card.back.vi.includes('3,5 cm') && card.back.vi.includes('35 : 10 = 3,5'));
  assert.ok(card.back.en.includes('3.5 cm') && card.back.en.includes('35 ÷ 10 = 3.5'));
  const cards = steps.review.cards;
  assert.ok(cards.length >= 8); assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  cards.forEach((c) => assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id));
  const dbl = cards.find((c) => c.id === 'double');
  assert.ok(/extension doubles/.test(dbl.back.en) && /does not/.test(dbl.back.en));
});

test('callouts: extension is 17 - 10 = 7 cm; the model names the elastic limit and mass; three myths', () => {
  const myths = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth'); assert.equal(myths.length, 3);
  const ext = myths.find((c) => /length of the loaded spring/.test(c.text.en));
  assert.ok(ext.text.en.includes('17 − 10 = 7 cm') && ext.text.vi.includes('17 − 10 = 7 cm'));
  const model = blocks.find((b) => b.type === 'callout' && b.kind === 'model').text;
  assert.match(model.en, /within the elastic limit, \*\*a spring's extension is proportional to the hung mass/); assert.match(model.vi, /gam hoặc kilôgam, còn lực đo bằng niutơn/);
  assert.match(blocks[6].items[2].text.vi, /Chưa treo quá nặng \(còn trong \*\*giới hạn đàn hồi\*\*\)/);
});

test('chain texts agree with the pictures: 20 N = 2 squares, 50 N = 5 squares, force meter reads 3 N', () => {
  const alts = JSON.stringify(blocks);
  assert.ok(alts.includes('20 N arrow is exactly 2 squares') && alts.includes('50 N arrow is exactly 5 squares'));
  assert.ok(alts.includes('20 N force is 2 squares long; 50 N is 5 squares'));
  assert.ok(alts.includes('This one reads 3 N'));
});

/* ================= 4. wording, units, both languages ================= */
const bis = [];
const strays = [];
(function collect(o, where) {
  if (!o || typeof o !== 'object') return;
  if ('vi' in o || 'en' in o) { bis.push({ where, vi: o.vi, en: o.en }); return; }
  Object.keys(o).forEach((k) => {
    const v = o[k];
    if (typeof v === 'string' && k !== 'svg' && !['id', 'type', 'kind', 'bucket', 'widget', 'lesson', 'url', 'lang', 'source', 'verified', 'version'].includes(k)) strays.push(where + '.' + k);
    collect(v, where + '.' + k);
  });
})(lesson, ID);

test('every text has both vi and en (non-empty strings), no stray single-language strings, validator passes', () => {
  assert.ok(bis.length > 200, 'bilingual strings: ' + bis.length);
  bis.forEach((b) => {
    assert.ok(typeof b.vi === 'string' && b.vi.trim(), b.where + ' vi');
    assert.ok(typeof b.en === 'string' && b.en.trim(), b.where + ' en');
    if (b.vi.length > 25) assert.notEqual(b.vi, b.en, b.where + ' not translated');
  });
  same(strays, [], 'strings outside {vi, en}');
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
});

test('en has no Vietnamese letters, vi sentences are Vietnamese', () => {
  const viOnly = /[ăâêôơưđĂÂÊÔƠƯĐàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/;
  bis.forEach((b) => {
    assert.ok(!viOnly.test(b.en), b.where + ' en has Vietnamese letters: ' + b.en);
    if (b.vi.length > 25) assert.ok(viOnly.test(b.vi), b.where + ' vi has no Vietnamese letters: ' + b.vi);
  });
});

test('wording: Vietnamese uses a decimal comma, English a decimal point (text and picture labels)', () => {
  bis.forEach((b) => {
    assert.ok(!/\d\.\d/.test(b.vi), b.where + ' vi has a decimal point: ' + b.vi);
    assert.ok(!/\d,\d/.test(b.en), b.where + ' en has a decimal comma: ' + b.en);
  });
  assert.ok(bis.some((b) => /\d,\d/.test(b.vi)), 'there are decimal commas to check');
  assert.ok(bis.some((b) => /\d\.\d/.test(b.en)), 'there are decimal points to check');
  uniqueSvgs.forEach((svg) => {
    textsOf(svg, 'vi').concat(textsOf(svg, '')).forEach((t) => assert.ok(!/\d\.\d/.test(t), 'vi label ' + t));
    textsOf(svg, 'en').concat(textsOf(svg, '')).forEach((t) => assert.ok(!/\d,\d/.test(t), 'en label ' + t));
  });
  assert.ok(uniqueSvgs.some((s) => textsOf(s, 'vi').includes('15,4 cm')) && uniqueSvgs.some((s) => textsOf(s, 'en').includes('15.4 cm')));
  uniqueSvgs.forEach((svg) => assert.equal(textsOf(svg, 'vi').length, textsOf(svg, 'en').length, 'vi and en labels pair up'));
});

test('units: N for forces and cm for lengths are written next to the numbers in the numeric answers, options and pictures', () => {
  ['c-dl', 'p-three', 'p-error'].forEach((id) => qOf(id).options.forEach((o) => assert.ok(/ cm/.test(o.text.vi) && / cm/.test(o.text.en), id + ' ' + o.text.en)));
  assert.ok(/ N/.test(qOf('p-arrow').prompt.en) && /N/.test(qOf('p-arrow').unit.en));
  assert.ok(/ cm/.test(qOf('p-arrow').prompt.en) && /cm/.test(qOf('p-arrow').prompt.vi));
  assert.ok(/ cm/.test(qOf('a-apple').prompt.en)); assert.equal(qOf('a-apple').unit.en, 'g');
  qOf('p-read').options.slice(0, 3).forEach((o) => assert.ok(/\d+ N/.test(o.text.en) && /\d+ N/.test(o.text.vi)));
  assert.ok(lesson.terms.some((t) => t.vi === 'niutơn (N)' && t.en === 'newton (N)'));
  assert.ok(steps.summary.keyPoints.some((k) => /newtons \(N\)/.test(k.text.en)));
  assert.ok(uniqueSvgs.some((s) => allText(s).includes('30 N')) && uniqueSvgs.some((s) => allText(s).includes('12 cm')));
});

test('lesson shape: id, version 5, 35 minutes, steps, terms, 5 videos and a link to the friction lesson', () => {
  assert.equal(lesson.id, ID); assert.equal(lesson.version, 5); assert.equal(lesson.minutes, 35);
  assert.equal(lesson.terms.length, 12);
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6); same(lesson.videos.map((v) => v.lang), ['vi', 'vi', 'vi', 'en', 'en']);
  lesson.videos.forEach((v) => require('./helpers').assertVideo(v));
  same(steps.summary.links.map((l) => l.lesson), ['p7-friction']);
  assert.equal(steps.summary.keyPoints.length, 6);
});

/* ================= 5. the widget with the app's own js/components.js and real clicks ================= */
const TASKS = ['hang', 'double', 'limit', 'scale'];
const RIGHT = { 50: '11.5', 100: '14', 150: '16.5', 200: '19', 250: '21.5', 300: '24', 350: 'over', off: 'longer' };   // 9 + 0,05 m, by hand
function open(edit) {
  const w = H.mount(edit);
  const by = (r) => w.root.all((e) => e.getAttribute && e.getAttribute('data-role') === r)[0];
  const me = {
    w, by, done: () => TASKS.filter((t) => w.calls.includes(t)), shown: (r) => w.shown(by(r)),
    picks: (r) => by(r).children.map((b) => b.getAttribute('data-value')),
    pick: (r, v) => { const b = by(r).children.find((x) => x.getAttribute('data-value') === String(v)); assert.ok(b && w.shown(b), r + ' ' + v); b.dispatch('click'); return me; },
    tap: (r) => { assert.ok(w.shown(by(r)), r + ' visible'); by(r).dispatch('click'); return me; },
    msg: (l) => by('msg').text(l || 'vi'), read: (l) => by('readout').children.map((c) => c.text(l || 'vi')),
    masses: () => w.root.all((e) => e.getAttribute && e.getAttribute('class') === 'mass').length,
    len: () => +by('spring').getAttribute('data-len-cm'),
    rows: () => w.root.all((e) => e.getAttribute && e.getAttribute('data-m') !== null).map((r) => r.children.map((c) => c.text('vi'))),
    /** guess (value, or 'ok' for the right one, 'bad' for a wrong one), then test the next case */
    go: (v) => {
      const c = me.shown('off') ? 'off' : me.masses() * 50 + 50;
      me.pick('pred-spring', v === 'ok' ? RIGHT[c] : v === 'bad' ? me.picks('pred-spring').find((x) => x !== RIGHT[c]) : v);
      return me.tap(c === 'off' ? 'off' : 'add');
    },
    all: (s) => { s.split(' ').forEach((v) => me.go(v)); return me; },
    down: (n) => { for (let i = 0; i < n; i++) me.tap('remove'); return me; },
    arrow: (F, S, v) => { me.pick('force', F).pick('scale', S); me.pick('pred-arrow', v === 'bad' ? me.picks('pred-arrow').find((x) => +x !== F / S) : F / S); return me.tap('check-arrow'); }
  };
  return me;
}

test('explore tasks: the texts say what the code checks; each is reported by the widget', () => {
  const t = JSON.parse(JSON.stringify(steps.explore.tasks));
  same(t.map((x) => x.id), TASKS); t.forEach((x) => assert.equal(x.auto, true));
  assert.match(t[0].text.vi, /ngay lần đầu .* hai mức liền nhau, ví dụ 50 g và 100 g/); assert.match(t[0].text.en, /first try at two neighbouring masses/);
  assert.match(t[1].text.vi, /mức nặng gấp đôi, ví dụ 100 g và 200 g/); assert.match(t[1].text.en, /double that mass/);
  assert.match(t[2].text.vi, /350 g .* Rồi đoán đúng chiều dài lúc bỏ hết quả ra: .* 9 cm/); assert.match(t[2].text.en, /350 g .* all masses off/);
  assert.match(t[3].text.vi, /Giữ nguyên một lực, .* hai tỉ xích khác nhau/); assert.match(t[3].text.en, /same force .* two different scales/);
  assert.equal(steps.explore.widget, WIDGET);
});

test('widget: opens in spring mode with nothing done, 9 cm (72 units), row 0 g, no result on show', () => {
  const o = open();
  same(o.w.calls, []); assert.equal(o.len(), 9); assert.equal(+o.by('spring').getAttribute('data-len-px'), 72); assert.equal(o.masses(), 0);
  same(o.rows(), [['0', '9', '9', '0']]); assert.ok(o.by('remove').disabled); assert.ok(!o.shown('new') && !o.shown('off') && o.shown('add'));
  assert.match(o.by('mode').className, /wk-seg/); same(o.by('mode').children.map((b) => b.getAttribute('aria-pressed')), ['true', 'false']);
  ['vi', 'en'].forEach((l) => assert.doesNotMatch(o.read(l).join(' ') + o.msg(l), /11[.,]5/));
  o.tap('add'); assert.equal(o.masses(), 0, 'no guess, no mass'); assert.equal(o.msg(), 'Con chọn một dự đoán trước đã.');
});

test('widget: the guess table is the approved one, in order, and the right button changes place', () => {
  const want = [['2.5', '11.5', '18'], ['14', '23', '5'], ['7.5', '34.5', '16.5'], ['28', '19', '10'], ['21.5', '12.5', '23'], ['15', '24', '33'], ['even', 'stop', 'over'], ['longer', 'same', 'shorter']];
  const o = open(), place = [];
  want.forEach((v, i) => { same(o.picks('pred-spring'), v); place.push(v.indexOf(RIGHT[i < 7 ? 50 * (i + 1) : 'off'])); o.go('ok'); });
  same(place, [1, 0, 2, 1, 0, 1, 2, 0]);
  for (let i = 0; i < 5; i++) assert.notEqual(place[i], place[i + 1], 'neighbours');
  [[0, 1], [1, 3], [2, 5]].forEach(([a, b]) => assert.notEqual(place[a], place[b], 'm and 2m'));
});

test('widget: 1..6 masses draw l = 9 + 2.5 n cm at 8 units per cm, dl, dashed lines, readout and table follow', () => {
  const o = open();
  for (let n = 1; n <= 6; n++) {
    o.go('ok');
    const l = 9 + 2.5 * n, dl = 2.5 * n, vi = (x) => String(x).replace('.', ',');
    assert.equal(o.len(), l); assert.equal(o.masses(), n);
    const d = o.by('spring').getAttribute('d').match(/[ML]\s*[\d.]+,[\d.]+/g).map((p) => +p.split(',')[1]);
    close(d[d.length - 1] - d[0], l * 8, 1e-6, 'drawn'); assert.equal(d[0], 44);
    assert.equal(+o.by('l-line').getAttribute('y1'), 44 + l * 8); assert.equal(+o.by('l0-line').getAttribute('y1'), 44 + 72);
    assert.equal(+o.by('dl').getAttribute('data-dl'), dl); assert.equal(+o.by('dl').getAttribute('y2') - +o.by('dl').getAttribute('y1'), dl * 8);
    assert.ok(o.read().includes('m = ' + 50 * n + ' g') && o.read().includes('Δl = ' + vi(l) + ' − 9 = ' + vi(dl) + ' cm') && o.read('en').includes('l = ' + l + ' cm'));
    assert.equal(o.rows().length, n + 1); same(o.rows()[n], [String(50 * n), '9', vi(l), vi(dl)]);
  }
  same(o.done(), ['hang', 'double']);
});

test('widget: messages tell what doubles and what does not', () => {
  const o = open().go('ok');
  assert.equal(o.msg(), 'Dự đoán của con đúng. Lò xo dài 9 cm lúc đầu, cộng 2,5 cm dãn thêm, được 11,5 cm.');
  o.go('ok');
  assert.equal(o.msg(), 'Dự đoán của con đúng. 100 g nặng gấp đôi 50 g: độ dãn 5 cm gấp đôi 2,5 cm, còn chiều dài 14 cm không gấp đôi 11,5 cm.');
  assert.equal(o.msg('en'), 'Your prediction is right. 100 g is double 50 g: the extension 5 cm is double 2.5 cm, but the length 14 cm is not double 11.5 cm.');
  o.go('ok'); assert.match(o.msg('en'), /9 cm and stretches 7\.5 cm, which makes 16\.5 cm/);
  o.go('ok'); assert.match(o.msg('en'), /extension 10 cm is double 5 cm, but the length 19 cm is not double 14 cm/);
  o.go('ok').go('ok'); assert.match(o.msg('en'), /extension 15 cm is double 7\.5 cm, but the length 24 cm is not double 16\.5 cm/);
});

test('widget: taking masses off, the spring goes back to 9 cm; the table keeps the rows; "New spring" works at any time', () => {
  const o = open().all('ok ok ok').down(3);
  assert.equal(o.len(), 9); assert.ok(o.by('remove').disabled); same(o.rows().map((r) => r[0]), ['0', '50', '100', '150']);
  assert.equal(o.msg(), 'Lò xo chưa treo gì dài 9 cm. Con đoán rồi bấm "+ 1 quả 50 g".');
  o.by('remove').dispatch('click'); assert.equal(o.len(), 9);
  o.all('ok ok').down(1); assert.equal(o.len(), 11.5);
  o.tap('new'); assert.equal(o.masses(), 0); assert.equal(o.len(), 9); assert.equal(o.rows().length, 4);
  // broken, masses still on: a new spring at once
  o.all('ok ok ok ok ok ok ok'); assert.equal(o.masses(), 7); o.tap('new'); assert.equal(o.len(), 9); assert.equal(o.masses(), 0); assert.ok(o.shown('add') && !o.shown('new'));
});

test('widget: 350 g overstretches (29.5 cm, red); "all masses off" must be guessed before anything shows that it stays 12 cm', () => {
  const o = open().all('ok ok ok ok ok ok');
  assert.equal(o.len(), 24); same(o.done(), ['hang', 'double']);
  o.go('ok');
  assert.equal(o.len(), 29.5); assert.equal(o.by('spring').getAttribute('stroke'), '#dc2626'); assert.equal(o.masses(), 7);
  assert.ok(!o.done().includes('limit'), 'not yet: the masses are still on'); assert.ok(!o.shown('add') && !o.shown('remove') && o.shown('off'));
  ['vi', 'en'].forEach((l) => assert.doesNotMatch(o.msg(l) + o.read(l).join(' ') + H.svgWords(o.w.svg(), l) + o.by('pred-spring').parentNode.text(l), /hỏng|ruin|broken|12 cm|không co/i));
  same(o.rows().map((r) => r[0]), ['0', '50', '100', '150', '200', '250', '300'], 'the 350 g row is not recorded');
  o.tap('off'); assert.equal(o.masses(), 7, 'no guess, nothing comes off');
  o.go('ok');
  assert.equal(o.len(), 12); assert.equal(o.masses(), 0); assert.ok(o.done().includes('limit'));
  assert.match(o.msg(), /^Dự đoán của con đúng\. Lò xo còn dài 12 cm, không co về 9 cm: nó đã hỏng\.$/); assert.ok(o.read().includes('Δl = 12 − 9 = 3 cm'));
  assert.match(H.svgWords(o.w.svg(), 'vi'), /ĐÃ HỎNG/); assert.ok(!o.shown('add') && !o.shown('off') && !o.shown('pred-spring'));
  o.tap('new'); assert.equal(o.len(), 9); assert.notEqual(o.by('spring').getAttribute('stroke'), '#dc2626'); o.go('ok'); assert.equal(o.len(), 11.5);
});

test('widget: hang needs two neighbouring masses, double needs m and 2m, limit needs 350 g then all off, each right the first time', () => {
  same(open().go('ok').done(), []);
  same(open().all('ok bad ok').done(), []);
  same(open().all('bad ok ok').done(), ['hang']);
  same(open().all('ok bad ok bad ok ok').done(), ['hang', 'double'], '250 + 300, and 150 + 300');
  same(open().all('bad ok bad ok').done(), ['double'], '100 + 200');
  same(open().all('bad bad bad bad bad bad ok').done(), []);
  same(open().all('bad bad bad bad bad ok bad ok').done(), [], 'all off right, 350 g wrong');
  same(open().all('bad bad bad bad bad bad ok bad').done(), []);
  same(open().all('bad bad bad bad bad bad ok ok').done(), ['limit']);
});

test('widget: a wrong case waits for a NEW right case; old right cases, the other tab and a new spring do not free it', () => {
  const o = open().go('ok').go('bad');
  assert.equal(o.msg(), 'Con đoán 23 cm, kết quả là 14 cm. Con làm đúng một ca mới rồi hãy quay lại.');
  assert.equal(o.msg('en'), 'You predicted 23 cm; the result is 14 cm. Get a new case right, then come back.');
  o.down(2).go('ok'); assert.match(o.msg(), /^Dự đoán của con đúng\. /);   // 50 g again: right, but not new
  o.go('ok'); same(o.done(), []); assert.equal(o.msg(), 'Dự đoán của con đúng, nhưng ca này chưa được tính. Con làm đúng một ca mới rồi hãy quay lại.');
  o.tap('new').pick('mode', 'arrow').pick('mode', 'spring').all('ok ok'); same(o.done(), []);
  o.go('ok'); assert.match(o.msg(), /Con có thể quay lại ca đã sai\.$/); same(o.done(), []);   // 150 g is new
  o.down(2).go('ok'); same(o.done(), ['hang', 'double']);   // 50, 100, 150
});

test('widget: never stuck: all eight wrong opens everything again, and so does the last wrong one', () => {
  const o = open().all('bad bad bad bad bad bad bad'); assert.match(o.msg(), /rồi hãy quay lại\.$/);
  o.go('bad'); assert.match(o.msg(), /^Con đoán đúng 9 cm, kết quả là dài hơn 9 cm\. Con được thử lại tất cả các ca\.$/); assert.match(o.msg('en'), /You can try every case again\.$/);
  o.tap('new').all('ok ok ok ok ok ok ok ok'); same(o.done(), ['hang', 'double', 'limit']);
  const p = open().all('ok ok ok ok ok ok ok bad'); assert.match(p.msg(), /thử lại tất cả các ca\.$/); assert.ok(!p.done().includes('limit'));
  p.tap('new').all('ok ok ok ok ok ok ok ok'); assert.ok(p.done().includes('limit'));
  const q = open(); q.pick('mode', 'arrow'); m.FORCES.forEach((F) => m.SCALES.forEach((S) => q.arrow(F, S, 'bad')));
  assert.match(q.msg(), /thử lại tất cả các ca\.$/); q.arrow(10, 5).arrow(10, 10); same(q.done(), ['scale']);
});

/** Plays five rounds of the spring and all arrows with a fixed rhythm of buttons, never reading. */
function rhythm(pat, edit) {
  const o = open(edit); let i = 0;
  const next = (r) => o.picks(r)[pat[i++ % pat.length]];
  for (let r = 0; r < 2; r++) { for (let k = 0; k < 8; k++) o.go(next('pred-spring')); o.tap('new'); }
  o.pick('mode', 'arrow');
  m.FORCES.forEach((F) => m.SCALES.forEach((S) => { o.pick('force', F).pick('scale', S).pick('pred-arrow', next('pred-arrow')).tap('check-arrow'); }));
  return o.done();
}
test('widget: always the same button finishes nothing; no fixed rhythm finishes everything', () => {
  [[0], [1], [2]].forEach((p) => same(rhythm(p), [], 'button ' + (p[0] + 1)));
  [[0, 1], [1, 0], [0, 2], [2, 0], [1, 2], [2, 1], [0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]].forEach((p) => assert.ok(rhythm(p).length < 4, p.join('')));
  // negative case: a table with the right length always in the middle
  assert.ok(rhythm([1], (s) => s.replace('100: [14, 23, 5]', '100: [23, 14, 5]')).includes('hang'));
});

test('widget: arrow mode, all 18 pairs: nothing shows before the guess, then force / scale squares x 24 units', () => {
  const o = open(); o.pick('mode', 'arrow');
  assert.ok(!o.shown('add') && !o.shown('table') && o.shown('check-arrow'));
  const PLACE = { 5: 2, 10: 0, 20: 1 };
  m.FORCES.forEach((F) => m.SCALES.forEach((S) => {
    o.pick('force', F).pick('scale', S);
    assert.equal(o.by('arrow'), undefined); assert.doesNotMatch(o.read().join(' '), / = /);
    const v = o.picks('pred-arrow').map(Number); assert.equal(v[PLACE[S]], F / S); same(v.slice().sort((a, b) => a - b), [F / S / 2, F / S, 2 * F / S]);
    o.arrow(F, S);
    const a = o.by('arrow'); assert.equal(+a.getAttribute('data-units'), F / S); close(+a.getAttribute('data-len'), F / S * 24, 1e-6);
    const head = o.w.root.all((e) => e.tag === 'path' && / Z$/.test(e.getAttribute('d') || ''))[0], tip = +head.getAttribute('d').match(/^M([\d.]+),/)[1];
    close(tip - +o.by('tail').getAttribute('cx'), F / S * 24, 1e-6, 'drawn length'); assert.ok(tip <= 392);
    assert.ok(o.read()[0].includes(F + ' : ' + S + ' = ' + m.num(F / S, 'vi') + ' ô') && o.read('en')[0].includes(F + ' ÷ ' + S + ' = ' + m.num(F / S, 'en') + ' squares'));
  }));
  // decimals, and double force = double arrow
  o.arrow(50, 20); assert.ok(o.read()[0].includes('= 2,5 ô')); assert.equal(+o.by('arrow').getAttribute('data-len'), 60);
  const len = (F, S) => +o.arrow(F, S).by('arrow').getAttribute('data-len');
  assert.equal(len(40, 10), 2 * len(20, 10)); assert.equal(len(40, 5), 4 * len(20, 10)); assert.equal(len(60, 5), 288);
});

test('widget: scale needs the same force right at two scales; other forces or the same scale again do not count', () => {
  const o = open(); o.pick('mode', 'arrow'); o.tap('check-arrow'); assert.equal(o.by('arrow'), undefined);
  o.arrow(20, 10).arrow(40, 10).arrow(60, 5).arrow(60, 5); same(o.done(), []);
  o.arrow(60, 20, 'bad'); assert.match(o.msg(), /^Con đoán 1,5 ô, kết quả là 3 ô\. Con làm đúng một ca mới rồi hãy quay lại\.$/);
  o.arrow(60, 20); same(o.done(), [], 'waiting'); o.arrow(60, 5).arrow(60, 20); same(o.done(), [], '60 N at 5 N is not new');
  o.arrow(10, 5); same(o.done(), []); o.arrow(60, 20); same(o.done(), ['scale']);
});

test('widget: the whole explore step can be done by its texts; the mode switch keeps the spring', () => {
  const o = open().all('ok ok'); o.pick('mode', 'arrow').arrow(40, 5).arrow(40, 20).pick('mode', 'spring');
  assert.equal(o.len(), 14); assert.ok(o.shown('add')); o.all('ok ok ok ok ok ok'); same(o.done(), TASKS);
});

/** Every state of the widget: picture and words. */
function states() {
  const out = [], o = open(), keep = () => out.push({ vi: o.w.says('vi'), en: o.w.says('en'), svg: o.w.svg() });
  keep(); for (let i = 0; i < 8; i++) { o.go(i % 3 ? 'ok' : 'bad'); keep(); }
  o.tap('new').go('ok'); keep(); o.pick('mode', 'arrow');
  m.FORCES.forEach((F) => m.SCALES.forEach((S) => { o.pick('force', F).pick('scale', S); keep(); o.arrow(F, S); keep(); }));
  return out;
}

test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(H.readLesson().steps); assert.equal(new Set(figs.map((f) => f[1])).size, 20); figs.forEach(([w, s]) => H.checkRule91Svg(s, w));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

test('wording: limits, balance, places of the right options, nothing seen before its question', () => {
  const Ls = H.readLesson(), st = states();
  const said = H.questions(Ls)['p-three'].prompt; said.en = said.en.replace('one mass', '1 mass').replace('three identical', '3 identical');   // numbers written as words
  H.checkQuestions(Ls, { 'c-contact': 1, 'c-scale': 0, 'c-dl': 0, 'p-error': 0, 'p-three': 0, 'p-read': 0, 'p-limit': 0, 'a-marks': 0, 'a-overload': 0 });
  H.checkBalance(Ls);
  // 15 cm in the 300 g row is an extension, c-dl asks for a length; 1, 6, 24 are only guess buttons for 60 N
  H.checkSeenBefore(Ls, st, 'p-error', null, /c-dl: "15 cm" already in widget|c-scale: data 1, 6, 24 already in widget/);
  Ls.steps.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(H.wordCount(b.text.vi) <= 45, b.text.vi); if (b.question) assert.ok(H.wordCount(b.question.prompt.vi) <= 35); });
  Ls.steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi));
  // no force and scale pair, nor mass and length pair, of a question can be played
  [[24, 6], [80, 20], [45, 10], [35, 10]].forEach(([F, S]) => assert.ok(!(m.FORCES.includes(F) && m.SCALES.includes(S)), F + '/' + S));
  [[150, 14.5], [300, 19], [400, 22], [100, 13], [180, 15.4]].forEach(([g, l]) => assert.notEqual(m.length(9, g), l));
});

test('feedback for a wrong option never states the answer; safety words are there', () => {
  questions.filter((q) => q.type === 'mcq').forEach((q) => {
    const right = q.options.find((o) => o.correct);
    q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(right.text[l])), q.id + ': ' + o.feedback[l])));
  });
  const safe = blocks.find((b) => b.type === 'callout' && /Buông lò xo/.test(b.text.vi)).text;
  assert.match(safe.vi, /trúng mắt.*ghé mặt.*thả từ từ.*không để chân/); assert.match(safe.en, /eye.*face away.*slowly.*feet out/);
  assert.match(steps.apply.mission.vi, /Đừng kéo căng dây chun gần mặt/);
});

test('pressed buttons stay readable: the widget leaves the app colours (dark on pale) alone', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  assert.doesNotMatch(src, /aria-pressed="true"\]\{[^}]*color/);
  assert.match(fs.readFileSync(path.join(ROOT, 'css/app.css'), 'utf8'), /\.wk-seg button\[aria-pressed="true"\]\s*\{[^}]*background:\s*var\(--subj-soft/);
});

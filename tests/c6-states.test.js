/* Pure model, particle boxes, heat lab (mounted in a fake DOM), cycle diagram, answers, safety and bilingual text for c6-states
 * (KHTN 6 Bài 10, các thể của chất và sự chuyển thể). Every expected value is worked out from the science, not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('node:vm');
const { load, ROOT } = require('./helpers');

const ID = 'c6-states';

const { KL } = load({ lessons: ['c6-states'] });
const widget = KL.widgets['c6-states/heat-lab'];
const m = widget.model;
const lesson = KL.lessons['c6-states'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const practice = steps.practice.questions;
const applyQs = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const widgetSrc = fs.readFileSync(path.join(ROOT, 'lessons/c6-states/widgets.js'), 'utf8');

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

/* ---- counting things in an SVG string ---- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const circles = (svg, cls) => [...svg.matchAll(new RegExp('<circle class="' + cls + '"[^>]* cx="(-?[\\d.]+)" cy="(-?[\\d.]+)" r="([\\d.]+)"', 'g'))].map((r) => ({ x: +r[1], y: +r[2], r: +r[3] }));
const particles = (svg) => [...svg.matchAll(/<circle class="particle p-(\w+)" cx="(-?[\d.]+)" cy="(-?[\d.]+)" r="([\d.]+)"/g)].map((r) => ({ kind: r[1], x: +r[2], y: +r[3], r: +r[4] }));
/* the particle boxes of an svg: every box is a <g class="pbox-group"> holding one rect.pbox and its circles */
function boxesOf(svg) {
  return svg.split('<g class="pbox-group"').slice(1).map((part) => {
    const g = part.slice(0, part.indexOf('</g>'));
    const rect = /<rect class="pbox" x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)"/.exec(g);
    return { x: +rect[1], y: +rect[2], w: +rect[3], h: +rect[4], ps: particles(g) };
  });
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const minDist = (ps) => { let d = Infinity; ps.forEach((a, i) => ps.slice(i + 1).forEach((b) => { d = Math.min(d, dist(a, b)); })); return d; };
const nearest = (ps, i) => Math.min(...ps.filter((_, j) => j !== i).map((b) => dist(ps[i], b)));
const uniq = (a) => [...new Set(a)];
const textOf = (svg) => [...svg.matchAll(/>([^<>]+)</g)].map((r) => r[1]).join(' ');

/* ---- walk the whole lesson ---- */
function walk(o, p, fn) {
  fn(o, p);
  if (Array.isArray(o)) o.forEach((x, i) => walk(x, p + '[' + i + ']', fn));
  else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], p + '.' + k, fn));
}
const allSvgs = [];
const allBi = [];
const allStrings = [];
walk(lesson, 'lesson', (o, p) => {
  if (typeof o === 'string') allStrings.push({ p, s: o });
  if (o && typeof o === 'object' && !Array.isArray(o)) {
    if (typeof o.svg === 'string') allSvgs.push({ p, svg: o.svg });
    if ('vi' in o || 'en' in o) allBi.push({ p, o });
  }
});

/* ================= 1. lesson shape ================= */
test('the lesson validates and has the seven steps', () => {
  same([...KL.validate.lesson(lesson)], []);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(lesson.id, 'c6-states');
  assert.equal(lesson.version, 6);
  assert.ok(widget && typeof widget === 'function' && widget.model);
  assert.equal(steps.explore.widget, 'c6-states/heat-lab');
});

/* ================= 2. the pure model ================= */
test('stateAt: solid below 0, solid+liquid at exactly 0, liquid, liquid+gas at exactly 100, gas above', () => {
  assert.equal(m.stateAt(-5), 'solid');
  assert.equal(m.stateAt(-20), 'solid');
  assert.equal(m.stateAt(-0.0001), 'solid');
  assert.equal(m.stateAt(0), 'solid-liquid');
  assert.equal(m.stateAt(0.0001), 'liquid');
  assert.equal(m.stateAt(25), 'liquid');
  assert.equal(m.stateAt(50), 'liquid');
  assert.equal(m.stateAt(99.9999), 'liquid');
  assert.equal(m.stateAt(100), 'liquid-gas');
  assert.equal(m.stateAt(100.0001), 'gas');
  assert.equal(m.stateAt(110), 'gas');
  assert.equal(m.stateAt(120), 'gas');
  assert.throws(() => m.stateAt(NaN));
  assert.throws(() => m.stateAt('50'));
  assert.throws(() => m.stateAt(Infinity));
});

test('the two fixed temperatures are 0 °C and 100 °C and the range is −20..120', () => {
  assert.equal(m.MELT, 0); assert.equal(m.BOIL, 100); assert.equal(m.TMIN, -20); assert.equal(m.TMAX, 120);
  assert.equal(m.N, 12); assert.equal(m.MAXQ, 24);
});

test('transition: the four named changes in the right direction; solid <-> gas and no change give null', () => {
  assert.equal(m.transition('solid', 'liquid'), 'melting');
  assert.equal(m.transition('liquid', 'solid'), 'freezing');
  assert.equal(m.transition('liquid', 'gas'), 'vaporisation');
  assert.equal(m.transition('gas', 'liquid'), 'condensation');
  assert.equal(m.transition('solid', 'gas'), null);
  assert.equal(m.transition('gas', 'solid'), null);
  ['solid', 'liquid', 'gas'].forEach((s) => assert.equal(m.transition(s, s), null, s + ' -> same'));
  assert.equal(m.transition('plasma', 'gas'), null);
  same(Object.keys(m.CHANGE_NAME).sort(), ['condensation', 'freezing', 'melting', 'vaporisation']);
  assert.equal(m.CHANGE_NAME.melting.vi, 'sự nóng chảy');
  assert.equal(m.CHANGE_NAME.freezing.vi, 'sự đông đặc');
  assert.equal(m.CHANGE_NAME.vaporisation.vi, 'sự hoá hơi');
  assert.equal(m.CHANGE_NAME.condensation.vi, 'sự ngưng tụ');
});

/* the heating curve worked out from the science: ice −20 -> −10 -> 0, melts in 4 portions of heat at 0 °C -> rises 10 °C each portion to 100,
   boils in 6 portions at 100 °C -> 110 -> 120 */
const EXPECT_TEMPS = [-20, -10, 0, 0, 0, 0, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 100, 100, 100, 100, 100, 100, 110, 120];
/** Every record of heating from start to end and cooling back, one press at a time. */
function trip() {
  const up = [m.at(0, 'cool')], down = [];
  for (let r = up[0], n; (n = m.next(r, 'heat')) !== r; r = n) up.push(n);
  for (let r = up[up.length - 1], n; (n = m.next(r, 'cool')) !== r; r = n) down.push(n);
  return { up, down };
}
const BOTH = () => { const t = trip(); return t.up.concat(t.down); };

test('heatingCurve(24): 25 records, temperatures as computed from the science', () => {
  const c = m.heatingCurve(24);
  assert.equal(c.length, 25);
  same(c.map((r) => r.temp), EXPECT_TEMPS);
  same(c.map((r) => r.minute), EXPECT_TEMPS.map((_, i) => i));
});

test('heatingCurve: starts from ice at −20 °C; length is clamped (0 -> 1 record, 99 -> 25, −3 -> 1)', () => {
  const c0 = m.heatingCurve(0);
  assert.equal(c0.length, 1);
  assert.equal(c0[0].temp, -20); assert.equal(c0[0].state, 'solid'); assert.equal(c0[0].solid, 12);
  assert.equal(m.heatingCurve(99).length, 25);
  assert.equal(m.heatingCurve(-3).length, 1);
  assert.equal(m.heatingCurve(5).length, 6);
});

test('heating curve is flat exactly at 0 °C (5 points) and at 100 °C (7 points) and rises everywhere else', () => {
  const c = m.heatingCurve(24);
  assert.equal(c.filter((r) => r.temp === 0).length, 5);
  assert.equal(c.filter((r) => r.temp === 100).length, 7);
  same(c.map((r, i) => i).filter((i) => c[i].temp === 0), [2, 3, 4, 5, 6]);
  same(c.map((r, i) => i).filter((i) => c[i].temp === 100), [16, 17, 18, 19, 20, 21, 22]);
  for (let i = 1; i < c.length; i++) {
    const d = c[i].temp - c[i - 1].temp;
    assert.ok(d >= 0, 'never decreases at ' + i);
    const flatAllowed = (c[i].temp === 0 || c[i].temp === 100) && c[i - 1].temp === c[i].temp;
    if (flatAllowed) assert.equal(d, 0); else assert.ok(d > 0, 'rises at step ' + i);
    if (!flatAllowed) assert.equal(d, 10, 'one portion of heat = +10 °C while a single state');
  }
  // no plateau anywhere else
  c.forEach((r, i) => { if (i && c[i - 1].temp === r.temp) assert.ok(r.temp === 0 || r.temp === 100); });
});

test('on the plateaus the particles change state while the temperature does not; 12 particles always', () => {
  const c = m.heatingCurve(24);
  c.forEach((r, i) => assert.equal(r.solid + r.liquid + r.gas, 12, 'q=' + i));
  // melting plateau: the ice reaches 0 °C whole, then 3 more particles melt each press
  same(c.slice(2, 7).map((r) => r.solid), [12, 9, 6, 3, 0]);
  same(c.slice(2, 7).map((r) => r.liquid), [0, 3, 6, 9, 12]);
  // boiling plateau: the water reaches 100 °C with its one evaporated particle, then 12 at the end
  same(c.slice(16, 23).map((r) => r.gas), [1, 2, 4, 6, 8, 10, 12]);
  same(c.slice(16, 23).map((r) => r.liquid), [11, 10, 8, 6, 4, 2, 0]);
  // the specific moments
  assert.equal(c[6].state, 'liquid'); assert.equal(c[6].liquid, 12); assert.equal(c[6].temp, 0);
  assert.equal(c[22].state, 'gas'); assert.equal(c[22].gas, 12); assert.equal(c[22].temp, 100);
  assert.equal(c[0].state, 'solid'); assert.equal(c[1].state, 'solid'); assert.equal(c[2].state, 'solid');
  // no ice and vapour together, no gas at or below 0 °C
  c.forEach((r) => { assert.ok(!(r.solid && r.gas)); if (r.temp <= 0) assert.equal(r.gas, 0); });
  // between 10 and 90 °C: exactly 1 particle in the gas (evaporation without boiling), 11 liquid
  c.filter((r) => r.temp >= 10 && r.temp <= 90).forEach((r) => { assert.equal(r.gas, 1); assert.equal(r.liquid, 11); assert.equal(r.solid, 0); assert.equal(r.state, 'liquid'); });
  assert.equal(c.filter((r) => r.temp >= 10 && r.temp <= 90).length, 9);
  // above 100 °C everything is gas
  c.filter((r) => r.temp > 100).forEach((r) => { assert.equal(r.gas, 12); assert.equal(r.state, 'gas'); });
  // below 0 °C everything is solid
  c.filter((r) => r.temp < 0).forEach((r) => { assert.equal(r.solid, 12); assert.equal(r.state, 'solid'); });
});

test('state names of records are consistent with the temperature', () => {
  m.heatingCurve(24).forEach((r) => {
    if (r.temp < 0) assert.equal(r.state, 'solid');
    else if (r.temp === 0) assert.ok(r.state === 'solid-liquid' || (r.state === 'liquid' && r.liquid === 12) || (r.state === 'solid' && r.solid === 12), 'at 0 °C: ' + r.state);
    else if (r.temp < 100) assert.equal(r.state, 'liquid');
    else if (r.temp === 100) assert.ok(r.state === 'liquid-gas' || (r.state === 'gas' && r.gas === 12));
    else assert.equal(r.state, 'gas');
    assert.ok(m.STATE_NAME[r.state].vi && m.STATE_NAME[r.state].en);
  });
});

test('heating then cooling: same temperatures in reverse, and 100 °C is left only when ALL vapour has condensed', () => {
  const { up, down } = trip();
  same(up.map((r) => r.temp), EXPECT_TEMPS);
  // one press more on the way down: the last vapour particle condenses at 100 °C
  same(down.map((r) => r.temp), EXPECT_TEMPS.slice(0, -1).reverse());
  up.concat(down).forEach((r) => assert.equal(r.solid + r.liquid + r.gas, 12));
  const squash = (arr) => arr.filter((s, i) => i === 0 || s !== arr[i - 1]);
  same(squash(up.map((r) => r.state)), ['solid', 'solid-liquid', 'liquid', 'liquid-gas', 'gas']);
  same(squash(down.map((r) => r.state)), ['gas', 'liquid-gas', 'liquid', 'solid-liquid', 'solid']);
  same(uniq(down.filter((r, i) => i && down[i - 1].temp === r.temp).map((r) => r.temp)), [100, 0]);
  // every step between two different temperatures starts and ends in one single state (one evaporated particle apart)
  const all = [up, [up[up.length - 1], ...down]];
  all.forEach((run) => run.forEach((b, i) => {
    if (!i) return; const a = run[i - 1];
    if (a.temp !== b.temp) assert.ok(a.solid === 12 || a.solid === 0 && (a.temp !== 100 || a.gas === 12 || a.gas === 0 || b.temp > 100), 'leaves a plateau too early at ' + a.temp);
    else assert.ok(a.solid !== b.solid || a.gas !== b.gas, 'flat only while particles change state');
    if (a.temp === 100 && b.temp < 100) { assert.equal(a.gas, 0); assert.equal(a.liquid, 12); }
    if (a.temp === 100 && b.temp > 100) assert.equal(a.gas, 12);
    if (a.temp === 0 && b.temp > 0) assert.equal(a.liquid, 12);
    if (a.temp === 0 && b.temp < 0) assert.equal(a.solid, 12);
  }));
  down.filter((r) => r.temp < 100).forEach((r) => assert.equal(r.gas, 0, 'cooled water keeps no vapour particle'));
});

test('the ends: at(q) accepts only whole numbers 0..24; next stops at both ends', () => {
  [-1, 25, 1.5, NaN, '3', null, undefined].forEach((q) => assert.throws(() => m.at(q), String(q)));
  const top = m.at(24), low = m.at(0, 'cool');
  assert.equal(m.next(top, 'heat'), top); assert.equal(m.next(low, 'cool'), low);
  assert.equal(m.next(m.at(7), 'heat').q, 8); assert.equal(m.next(m.at(7), 'cool').q, 6);
  // turning round in the middle: heated water has 1 particle above it, cooled water none
  assert.equal(m.next(m.at(12), 'cool').gas, 0); assert.equal(m.next(m.at(12, 'cool'), 'heat').gas, 1);
  same([m.next(m.at(16), 'cool').temp, m.next(m.at(16), 'cool').gas], [100, 0]);
  same([m.next(m.at(16, 'cool'), 'heat').temp, m.next(m.at(16, 'cool'), 'heat').gas], [100, 2]);
});

test('pointFor: the answer of each of the six points is what the next press really does, from every record', () => {
  const seen = {};
  BOTH().forEach((r) => ['heat', 'cool'].forEach((dir) => {
    const p = m.pointFor(r, dir), n = m.next(r, dir), d = Math.sign(n.temp - r.temp);
    if (r.temp !== 0 && r.temp !== 100) assert.equal(p, null);
    if (!p) return;
    seen[p] = (seen[p] || 0) + 1;
    assert.equal({ '1': 'up', '0': 'flat', '-1': 'down' }[d], m.ANSWER[p], p + ' at q=' + r.q);
  }));
  same(Object.keys(seen).sort(), ['boil-end', 'boil-start', 'cond-end', 'cond-start', 'melt-end', 'melt-start']);
  same(Object.values(m.ANSWER), ['flat', 'up', 'flat', 'up', 'flat', 'down']);
});

test('change(a, b): names what happens between neighbouring records, both when heating and when cooling', () => {
  const at = m.at, cold = (q) => m.at(q, 'cool');
  assert.equal(m.change(at(2), at(3)), 'melting');
  assert.equal(m.change(at(5), at(6)), 'melting');
  assert.equal(m.change(cold(6), cold(5)), 'freezing');
  assert.equal(m.change(cold(3), cold(2)), 'freezing');
  assert.equal(m.change(at(6), at(7)), 'evaporation');
  assert.equal(m.change(at(16), at(17)), 'boiling');
  assert.equal(m.change(cold(16), at(17)), 'boiling');
  assert.equal(m.change(at(21), at(22)), 'boiling');
  assert.equal(m.change(at(22), cold(21)), 'condensation');
  assert.equal(m.change(cold(17), cold(16)), 'condensation');
  assert.equal(m.change(at(12), cold(11)), 'condensation');
  assert.equal(m.change(at(0), at(1)), null);       // ice just warms up
  assert.equal(m.change(at(1), at(2)), null);       // ice reaches 0 °C, nothing melted yet
  assert.equal(m.change(at(9), at(10)), null);      // water just warms up
  assert.equal(m.change(at(15), at(16)), null);     // water reaches 100 °C
  assert.equal(m.change(at(22), at(23)), null);     // vapour just warms up
  assert.equal(m.change(cold(16), cold(15)), null); // water just cools
});

/* ================= 3. particle boxes ================= */
test('arrange: always 12 particles; refuses other totals and ice with vapour', () => {
  assert.equal(m.arrange(12, 0, 0).length, 12);
  assert.equal(m.arrange(0, 12, 0).length, 12);
  assert.equal(m.arrange(0, 0, 12).length, 12);
  assert.equal(m.arrange(0, 11, 1).length, 12);
  assert.throws(() => m.arrange(5, 5, 5));
  assert.throws(() => m.arrange(12, 1, 0));
  assert.throws(() => m.arrange(6, 0, 6));
  assert.throws(() => m.arrange(7, 5, 0), 'melting is drawn for 3, 6 or 9 melted only');
  BOTH().forEach((r) => assert.equal(m.arrange(r.solid, r.liquid, r.gas).length, 12, 'q=' + r.q));
});

test('solid box: 4 × 3 grid of touching particles (centre distance = 2r)', () => {
  [4, 10].forEach((r) => {
    const svg = m.draw.box(0, 0, r, { solid: 12 });
    const [box] = boxesOf(svg);
    assert.equal(box.ps.length, 12);
    box.ps.forEach((p) => { assert.equal(p.kind, 'solid'); assert.equal(p.r, r); });
    assert.equal(uniq(box.ps.map((p) => p.x)).length, 4, 'four columns');
    assert.equal(uniq(box.ps.map((p) => p.y)).length, 3, 'three rows');
    const xs = uniq(box.ps.map((p) => p.x)).sort((a, b) => a - b), ys = uniq(box.ps.map((p) => p.y)).sort((a, b) => a - b);
    xs.slice(1).forEach((x, i) => assert.ok(Math.abs(x - xs[i] - 2 * r) < 0.11, 'touching in a row'));
    ys.slice(1).forEach((y, i) => assert.ok(Math.abs(y - ys[i] - 2 * r) < 0.11, 'touching in a column'));
    assert.ok(Math.abs(minDist(box.ps) - 2 * r) < 0.11, 'every neighbour touches: distance = 2r');
    // every particle (except at the box edge) has a touching neighbour
    box.ps.forEach((_, i) => assert.ok(Math.abs(nearest(box.ps, i) - 2 * r) < 0.11));
    // rests on the bottom: lowest row is within one radius of the floor
    assert.ok(box.y + box.h - Math.max(...box.ps.map((p) => p.y)) <= 1.01 * r + 0.2);
  });
});

test('liquid box: close but not on a regular grid', () => {
  [4, 10].forEach((r) => {
    const [box] = boxesOf(m.draw.box(0, 0, r, { liquid: 12 }));
    assert.equal(box.ps.length, 12);
    box.ps.forEach((p) => assert.equal(p.kind, 'liquid'));
    const d = minDist(box.ps);
    assert.ok(d >= 2 * r - 0.5, 'no overlap');
    assert.ok(d > 2 * r + 0.0, 'not all touching');
    box.ps.forEach((_, i) => assert.ok(nearest(box.ps, i) <= 2.6 * r, 'every particle has a close neighbour'));
    // not on a regular grid: many different heights (a 4 × 3 grid has 3) and uneven gaps along the bottom row
    assert.ok(uniq(box.ps.map((p) => p.y)).length > 3, 'heights vary');
    const bottom = box.ps.filter((p) => p.y > box.y + 12 * r).sort((a, b) => a.x - b.x);
    assert.ok(bottom.length >= 5);
    const gaps = bottom.slice(1).map((p, i) => +(p.x - bottom[i].x).toFixed(1));
    assert.ok(uniq(gaps).length > 1, 'uneven spacing');
    assert.ok(uniq(bottom.map((p) => p.y)).length > 1, 'bottom row is not a straight line');
    // the liquid sits in the lower part: top particle is below the top quarter
    assert.ok(Math.min(...box.ps.map((p) => p.y)) > box.y + 7 * r, 'surface in the lower half');
  });
});

test('gas box: far apart (min distance ≥ 3r), spread over the whole box', () => {
  [4, 10].forEach((r) => {
    const [box] = boxesOf(m.draw.box(0, 0, r, { gas: 12 }));
    assert.equal(box.ps.length, 12);
    box.ps.forEach((p) => assert.equal(p.kind, 'gas'));
    assert.ok(minDist(box.ps) >= 3 * r, 'min distance ' + minDist(box.ps) + ' ≥ ' + 3 * r);
    assert.ok(uniq(box.ps.map((p) => p.y)).length >= 10, 'no rows');
    // spreads from near the top to near the bottom
    assert.ok(Math.min(...box.ps.map((p) => p.y)) < box.y + 3 * r);
    assert.ok(Math.max(...box.ps.map((p) => p.y)) > box.y + 11 * r);
    assert.ok(Math.min(...box.ps.map((p) => p.x)) < box.x + 3 * r);
    assert.ok(Math.max(...box.ps.map((p) => p.x)) > box.x + 11 * r);
  });
});

test('gas is much more spread out than liquid, and liquid more than solid (mean nearest-neighbour distance)', () => {
  const mean = (c) => { const [b] = boxesOf(m.draw.box(0, 0, 10, c)); return b.ps.reduce((s, _, i) => s + nearest(b.ps, i), 0) / 12; };
  const s = mean({ solid: 12 }), l = mean({ liquid: 12 }), g = mean({ gas: 12 });
  assert.ok(s <= l && l < g, [s, l, g].join(' '));
  assert.ok(g > 1.5 * l);
});

test('every particle of every drawn state is inside its box and no two overlap (distance ≥ 2r − 0.5)', () => {
  BOTH().forEach((rec) => {
    const q = rec.q;
    [4, 10].forEach((r) => {
      const [box] = boxesOf(m.draw.box(5, 7, r, rec));
      assert.equal(box.ps.length, 12, 'q=' + q);
      assert.ok(minDist(box.ps) >= 2 * r - 0.5, 'overlap at q=' + q + ' r=' + r + ': ' + minDist(box.ps));
      box.ps.forEach((p) => {
        assert.ok(p.x - p.r >= box.x - 0.2 && p.x + p.r <= box.x + box.w + 0.2, 'x inside, q=' + q);
        assert.ok(p.y - p.r >= box.y - 0.2 && p.y + p.r <= box.y + box.h + 0.2, 'y inside, q=' + q);
      });
      assert.equal(box.ps.filter((p) => p.kind === 'solid').length, rec.solid);
      assert.equal(box.ps.filter((p) => p.kind === 'liquid').length, rec.liquid);
      assert.equal(box.ps.filter((p) => p.kind === 'gas').length, rec.gas);
    });
  });
});

test('melting boxes (q = 3..5): the remaining ice keeps its order, melted particles are looser', () => {
  [[3, 9], [4, 6], [5, 3]].forEach(([q, nSolid]) => {
    const rec = m.at(q);
    assert.equal(rec.solid, nSolid);
    const [box] = boxesOf(m.draw.box(0, 0, 10, rec));
    const solid = box.ps.filter((p) => p.kind === 'solid');
    const liquid = box.ps.filter((p) => p.kind === 'liquid');
    assert.equal(solid.length, nSolid);
    assert.equal(liquid.length, 12 - nSolid);
    solid.forEach((p, i) => assert.ok(Math.abs(nearest(solid, i) - 20) < 0.11 || solid.length === 1, 'ice stays touching'));
    assert.ok(uniq(solid.map((p) => p.x)).length <= 3);
  });
});

/* ================= 4. the pictures in the lesson ================= */
test('every particle box in the lesson holds exactly 12 particles (data-attributes agree) and none overlap', () => {
  let boxes = 0;
  allSvgs.forEach(({ p, svg }) => {
    const bs = boxesOf(svg);
    assert.equal(bs.length, count(svg, 'pbox'), p + ': every pbox is drawn inside a pbox-group');
    bs.forEach((b) => {
      boxes++;
      assert.equal(b.ps.length, 12, p + ' has 12 particles per box');
      const r = b.ps[0].r;
      assert.ok(minDist(b.ps) >= 2 * r - 0.5, p + ' particles overlap');
      b.ps.forEach((q) => { assert.ok(q.x > b.x && q.x < b.x + b.w && q.y > b.y && q.y < b.y + b.h, p + ' inside box'); });
    });
    [...svg.matchAll(/<g class="pbox-group" data-solid="(\d+)" data-liquid="(\d+)" data-gas="(\d+)"/g)].forEach((r, i) => {
      const b = bs[i];
      assert.equal(+r[1], b.ps.filter((q) => q.kind === 'solid').length, p);
      assert.equal(+r[2], b.ps.filter((q) => q.kind === 'liquid').length, p);
      assert.equal(+r[3], b.ps.filter((q) => q.kind === 'gas').length, p);
    });
  });
  assert.ok(boxes >= 14, 'the lesson shows many particle boxes: ' + boxes);
});

test('every particle in the lesson pictures: solid boxes are ordered and touching, gas boxes spread out, liquid not on a grid', () => {
  allSvgs.forEach(({ p, svg }) => boxesOf(svg).forEach((b) => {
    const r = b.ps[0].r, kinds = uniq(b.ps.map((q) => q.kind));
    if (kinds.length === 1 && kinds[0] === 'solid') {
      assert.equal(uniq(b.ps.map((q) => q.x)).length, 4, p); assert.equal(uniq(b.ps.map((q) => q.y)).length, 3, p);
      assert.ok(Math.abs(minDist(b.ps) - 2 * r) < 0.11, p + ' touching');
    }
    if (kinds.length === 1 && kinds[0] === 'gas') assert.ok(minDist(b.ps) >= 3 * r, p + ' gas far apart');
    if (kinds.length === 1 && kinds[0] === 'liquid') { assert.ok(uniq(b.ps.map((q) => q.y)).length > 3, p + ' liquid not in rows'); assert.ok(minDist(b.ps) >= 2 * r - 0.5); }
  }));
});

const chainOf = (title) => blocks.find((b) => b.type === 'chain' && b.title.vi === title);
const stateChain = chainOf('Ba thể của chất'), lookChain = chainOf('Nhìn vào các hạt'), changesChain = chainOf('Bốn sự chuyển thể');

test('chain "Nhìn vào các hạt": three-state picture, then solid / liquid / gas boxes', () => {
  assert.equal(lookChain.items.length, 4);
  const [all, s, l, g] = lookChain.items.map((x) => x.svg);
  same(boxesOf(all).map((b) => uniq(b.ps.map((p) => p.kind))), [['solid'], ['liquid'], ['gas']]);
  assert.equal(boxesOf(s).length, 1); assert.equal(count(s, 'particle p-solid'), 12);
  assert.equal(count(l, 'particle p-liquid'), 12);
  assert.equal(count(g, 'particle p-gas'), 12);
  [s, l, g].forEach((svg) => assert.equal(count(svg, 'pbox'), 1));
});

test('chain "Ba thể của chất": three everyday pictures (ice, water, vapour) with no particle boxes', () => {
  assert.equal(stateChain.items.length, 3);
  stateChain.items.forEach((it) => assert.equal(count(it.svg, 'pbox'), 0));
  assert.ok(count(stateChain.items[2].svg, 'vap') >= 1 || count(stateChain.items[2].svg, 'water') >= 1);
});

test('chain "Bốn sự chuyển thể": melting/freezing, evaporation, boiling, condensation, cycle', () => {
  assert.equal(changesChain.items.length, 5);
  const [c1, evap, boil, cond, cyc] = changesChain.items.map((x) => x.svg);
  // C1: solid box -> liquid box with 2 arrows (melting, freezing) and 0 °C
  assert.equal(count(c1, 'pbox'), 2); assert.equal(count(c1, 'cyc-arrow'), 2);
  same(boxesOf(c1).map((b) => uniq(b.ps.map((p) => p.kind))), [['solid'], ['liquid']]);
  same([...c1.matchAll(/data-from="(\w+)" data-to="(\w+)" data-name="(\w+)"/g)].map((r) => r.slice(1)).sort(), [['liquid', 'solid', 'freezing'], ['solid', 'liquid', 'melting']]);
  assert.ok(textOf(c1).includes('0 °C'));
  // C2 evaporation: one box with 11 liquid + 1 gas, vapour rings drawn
  const [eb] = boxesOf(evap);
  assert.equal(eb.ps.filter((p) => p.kind === 'liquid').length, 11);
  assert.equal(eb.ps.filter((p) => p.kind === 'gas').length, 1);
  assert.equal(count(evap, 'pbox'), 1);
  // the escaping particle sits above all the liquid, i.e. at the surface or higher
  assert.ok(eb.ps.find((p) => p.kind === 'gas').y < Math.min(...eb.ps.filter((p) => p.kind === 'liquid').map((p) => p.y)));
  // boiling: bubbles inside the water; the bubbles hold exactly 3 gas particles; the 100 °C label
  assert.equal(count(boil, 'particle p-gas'), 3);
  assert.equal(count(boil, 'particle p-liquid'), 14);
  assert.ok(count(boil, 'bubble') >= 3);
  assert.ok(textOf(boil).includes('100 °C'));
  // the zoom: 14 liquid particles form a ring (the wall of one bubble) and the 3 gas particles are inside it
  const ring = particles(boil).filter((p) => p.kind === 'liquid'), gas = particles(boil).filter((p) => p.kind === 'gas');
  const cx = ring.reduce((a, p) => a + p.x, 0) / ring.length, cy = ring.reduce((a, p) => a + p.y, 0) / ring.length;
  const rad = ring.reduce((a, p) => a + dist(p, { x: cx, y: cy }), 0) / ring.length;
  ring.forEach((p) => assert.ok(Math.abs(dist(p, { x: cx, y: cy }) - rad) < 1.5, 'ring is round'));
  gas.forEach((g) => assert.ok(dist(g, { x: cx, y: cy }) + g.r < rad, 'gas particle at ' + g.x + ',' + g.y + ' is inside the bubble ring'));
  const all = particles(boil);
  assert.ok(minDist(all) >= 2 * all[0].r - 0.5, 'no overlapping particles in the boiling figure');
  // condensation: drops outside the glass, white mist, invisible vapour as dashed rings
  assert.ok(count(cond, 'drop') >= 4); assert.equal(count(cond, 'mist'), 1); assert.ok(count(cond, 'vap') >= 1);
  assert.equal(count(cond, 'pbox'), 0);
  // the cycle diagram
  assert.equal(count(cyc, 'pbox'), 3);
});

test('the cycle diagram: four arrows with the right names in the right directions, 0 °C and 100 °C', () => {
  const diagrams = allSvgs.filter(({ svg }) => count(svg, 'cyc-arrow') === 4);
  assert.ok(diagrams.length >= 3, 'chain, summary figure and review card: ' + diagrams.length);
  diagrams.forEach(({ p, svg }) => {
    const arrows = [...svg.matchAll(/<g class="cyc-arrow" data-from="(\w+)" data-to="(\w+)" data-name="(\w+)"><path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+)[^"]*" fill="none" stroke="(#\w+)"/g)]
      .map((r) => ({ from: r[1], to: r[2], name: r[3], x1: +r[4], y1: +r[5], x2: +r[6], y2: +r[7], color: r[8] }));
    assert.equal(arrows.length, 4, p);
    const by = Object.fromEntries(arrows.map((a) => [a.name, a]));
    same(Object.keys(by).sort(), ['condensation', 'freezing', 'melting', 'vaporisation'], p);
    const want = { melting: ['solid', 'liquid'], freezing: ['liquid', 'solid'], vaporisation: ['liquid', 'gas'], condensation: ['gas', 'liquid'] };
    Object.keys(want).forEach((n) => {
      assert.equal(by[n].from, want[n][0], p + ' ' + n + ' from'); assert.equal(by[n].to, want[n][1], p + ' ' + n + ' to');
      assert.equal(m.transition(by[n].from, by[n].to), n, p + ' ' + n + ' agrees with the model');
    });
    // geometry: rightwards = towards the more spread-out state (solid at left, gas at right); horizontal arrows
    ['melting', 'vaporisation'].forEach((n) => { assert.ok(by[n].x2 > by[n].x1, p + ' ' + n + ' points right'); assert.equal(by[n].y1, by[n].y2); assert.equal(by[n].color, '#b91c1c', n + ' is red (heat in)'); });
    ['freezing', 'condensation'].forEach((n) => { assert.ok(by[n].x2 < by[n].x1, p + ' ' + n + ' points left'); assert.equal(by[n].y1, by[n].y2); assert.equal(by[n].color, '#1d4ed8', n + ' is blue (heat out)'); });
    // heating arrows above, cooling arrows below the boxes
    assert.ok(by.melting.y1 < by.freezing.y1 && by.vaporisation.y1 < by.condensation.y1);
    // the arrows sit between the boxes: solid | melting | liquid | vaporisation | gas
    const bs = boxesOf(svg);
    same(bs.map((b) => b.ps[0].kind), ['solid', 'liquid', 'gas']);
    assert.ok(by.melting.x1 > bs[0].x + bs[0].w - 1 && by.melting.x2 < bs[1].x + 1, p + ' melting between solid and liquid');
    assert.ok(by.vaporisation.x1 > bs[1].x + bs[1].w - 1 && by.vaporisation.x2 < bs[2].x + 1, p + ' vaporisation between liquid and gas');
    assert.ok(by.freezing.x2 > bs[0].x + bs[0].w - 1 && by.freezing.x1 < bs[1].x + 1);
    assert.ok(by.condensation.x2 > bs[1].x + bs[1].w - 1 && by.condensation.x1 < bs[2].x + 1);
    const t = textOf(svg);
    assert.ok(t.includes('0 °C') && t.includes('100 °C'), p + ' labels 0 °C and 100 °C');
    ['nóng chảy', 'đông đặc', 'hoá hơi', 'ngưng tụ', 'melting', 'freezing', 'vaporisation', 'condensation'].forEach((w) => assert.ok(t.includes(w), p + ' names ' + w));
    // each name is printed in the same colour as its arrow
    assert.match(svg, /fill="#b91c1c"[^>]*>nóng chảy/); assert.match(svg, /fill="#1d4ed8"[^>]*>đông đặc/);
  });
});

test('the full heating-curve picture (24 segments) is flat exactly at 0 °C and 100 °C and rises elsewhere', () => {
  const fig = blocks.find((b) => b.type === 'figure');
  assert.ok(fig, 'figure block');
  [fig.svg, steps.summary.keyPoints[5].svg].forEach((svg) => {
    const segs = [...svg.matchAll(/<line class="seg" x1="(-?[\d.]+)" y1="(-?[\d.]+)" x2="(-?[\d.]+)" y2="(-?[\d.]+)"/g)].map((r) => ({ x1: +r[1], y1: +r[2], x2: +r[3], y2: +r[4] }));
    assert.equal(segs.length, 24);
    const mark = (t) => +new RegExp('class="mark-' + t + '" x1="[\\d.]+" y1="(-?[\\d.]+)"').exec(svg)[1];
    const y0 = mark(0), y100 = mark(100);
    assert.ok(y100 < y0, '100 °C is drawn above 0 °C');
    const flat = segs.filter((s) => s.y1 === s.y2);
    assert.equal(flat.filter((s) => s.y1 === y0).length, 4, 'flat segments at 0 °C (4 between 5 points)');
    assert.equal(flat.filter((s) => s.y1 === y100).length, 6, 'flat segments at 100 °C (6 between 7 points)');
    assert.equal(flat.length, 10);
    segs.filter((s) => s.y1 !== s.y2).forEach((s) => assert.ok(s.y2 < s.y1, 'rising: y decreases upwards'));
    for (let i = 1; i < segs.length; i++) assert.equal(segs[i].x1, segs[i - 1].x2, 'continuous');
    assert.ok(textOf(svg).includes('0 °C') && textOf(svg).includes('100 °C'));
  });
});

test('graphSvg of the model: 24 segments, flat only at the 0 °C and 100 °C marks, rising elsewhere, labelled on request', () => {
  const svg = m.graphSvg(m.heatingCurve(24), { labels: true });
  const segs = [...svg.matchAll(/<line class="seg" x1="(-?[\d.]+)" y1="(-?[\d.]+)" x2="(-?[\d.]+)" y2="(-?[\d.]+)"/g)].map((r) => ({ y1: +r[2], y2: +r[4] }));
  assert.equal(segs.length, 24);
  const mark = (t) => +new RegExp('class="mark-' + t + '" x1="[\\d.]+" y1="(-?[\\d.]+)"').exec(svg)[1];
  const y0 = mark(0), y100 = mark(100);
  const flat = segs.map((s, i) => ({ s, i })).filter(({ s }) => s.y1 === s.y2);
  same(flat.filter(({ s }) => s.y1 === y0).map(({ i }) => i), [2, 3, 4, 5], 'flat between q=2..6');
  same(flat.filter(({ s }) => s.y1 === y100).map(({ i }) => i), [16, 17, 18, 19, 20, 21], 'flat between q=16..22');
  assert.equal(flat.length, 10);
  segs.filter((s) => s.y1 !== s.y2).forEach((s) => assert.ok(s.y2 < s.y1));
  assert.equal(count(svg, 'now'), 1);
  assert.ok(svg.includes('−20'), 'axis uses the true minus sign');
  assert.ok(!/>-20</.test(svg));
  assert.ok(svg.includes('nóng chảy') && svg.includes('sôi'));
  assert.equal(m.graphSvg([], {}).includes('class="seg"'), false);
});

test('sceneSvg for every press: matching state, 12 particles, thermometer rises with temperature, sensible jar', () => {
  let lastY = Infinity, lastT = -Infinity;
  trip().up.concat(trip().down).forEach((rec, i) => {
    const q = rec.q, dir = i <= 24 ? 'heat' : 'cool', svg = m.sceneSvg(rec);
    const [box] = boxesOf(svg);
    assert.equal(box.ps.length, 12, 'q=' + q);
    assert.equal(box.ps.filter((p) => p.kind === 'gas').length, rec.gas);
    assert.equal(box.ps.filter((p) => p.kind === 'solid').length, rec.solid);
    assert.equal(count(svg, 'vap'), rec.gas, 'one dashed ring per gas particle (vapour is invisible), q=' + q);
    if (rec.state !== 'liquid-gas' || dir === 'cool') assert.equal(count(svg, 'bubble'), 0, 'no bubbles unless boiling, q=' + q);
    if (dir === 'heat' && rec.state === 'liquid-gas' && rec.liquid >= 6) assert.ok(count(svg, 'bubble') >= 3, 'bubbles while boiling, q=' + q);
    assert.equal(count(svg, 'ice-block'), rec.solid === 12 ? 1 : 0);
    assert.equal(count(svg, 'ice'), rec.solid === 12 ? 0 : Math.round(rec.solid / 3), 'one floating chunk per 3 solid particles, q=' + q);
    assert.equal(count(svg, 'water') > 0, rec.liquid > 0);
    const merc = +/class="mercury" x="[\d.]+" y="(-?[\d.]+)"/.exec(svg)[1];
    if (rec.temp > lastT) assert.ok(merc < lastY, 'mercury higher when hotter, q=' + q);
    else if (rec.temp < lastT) assert.ok(merc > lastY, 'mercury lower when colder, q=' + q);
    else assert.equal(merc, lastY);
    // the top of the red column stands exactly at the mark of its temperature
    const ticks = [...svg.matchAll(/<line x1="35" y1="([\d.]+)"/g)].map((x) => +x[1]);
    assert.equal(ticks.length, 15, 'a mark for every 10 °C from −20 to 120');
    assert.equal(merc, ticks[(rec.temp + 20) / 10]);
    lastY = merc; lastT = rec.temp;
  });
  assert.ok(m.sceneSvg(m.at(0)).includes('−20 °C'));
  assert.ok(!/-\d+ °C/.test(m.sceneSvg(m.at(0))));
  assert.ok(m.sceneSvg(m.at(0)).includes('Thể rắn') && m.sceneSvg(m.at(0)).includes('Solid'));
  assert.ok(m.sceneSvg(m.at(24)).includes('120 °C'));
});

test('other pictures: evaporation and condensation drawings count their objects', () => {
  const hook = steps.hook.figure.svg;
  assert.ok(count(hook, 'ice') >= 3, 'crushed ice in the hook');
  const apply = steps.apply.figure.svg;
  assert.ok(count(apply, 'ice') >= 1 && count(apply, 'drop') >= 4 && count(apply, 'water') >= 1);
  const wc = steps.review.cards.find((c) => c.id === 'water-cycle').figure.svg;
  assert.equal(count(wc, 'cyc-arrow'), 4);
  assert.equal(count(wc, 'pbox'), 3);
  assert.equal(steps.summary.figure.svg.match(/class="cyc-arrow"/g).length, 4);
});

/* ================= 5. the heat lab with the app's own js/components.js and real click events ================= */
function lab(edit) {
  const w = H.mount(edit), go = (r) => w.role(r).dispatch('click');
  const isOn = (r) => !w.role(r).disabled;
  const o = {
    calls: w.calls, role: w.role, root: w.root, KL: w.KL,
    done: () => uniq(w.calls).sort(), go, heat: (n) => { for (let i = 0; i < (n || 1); i++) go('heat'); }, cool: (n) => { for (let i = 0; i < (n || 1); i++) go('cool'); },
    guess: (g) => go('pred-' + g), asks: () => w.role('predict-wrap').getAttribute('data-active') === '1', open: () => ['up', 'flat', 'down'].filter((g) => isOn('pred-' + g)),
    question: (l) => w.role('predict-label').text(l || 'vi'), msg: (l) => w.role('msg').text(l || 'vi'), read: (l) => w.role('readout').text(l || 'vi'),
    temp: () => +/Nhiệt độ: (−?\d+) °C/.exec(w.role('readout').text('vi'))[1].replace('−', '-'),
    svg: (r) => { const n = w.role(r).children[0]; return n.innerHTML; }, isOn,
    segs: () => [...w.role('graph').children[0].innerHTML.matchAll(/<line class="seg" x1="[\d.]+" y1="(-?[\d.]+)" x2="[\d.]+" y2="(-?[\d.]+)"/g)].map((r) => [+r[1], +r[2]]),
    /** presses dir until the temperature question comes or the end is reached, answering with f(question number) if given */
    run: (dir, f) => { for (let i = 0; i < 90 && isOn(dir); i++) { if (o.asks() && o.open().length) { if (!f) return; o.guess(f(o.question())); } go(dir); } }
  };
  return o;
}
/* the right answer worked out from what is in the jar: a mixture stays put, a single state changes temperature */
const TRUE_ANSWER = (q) => (/^Trong bình còn /.test(q) ? 'flat' : /Đun nóng tiếp/.test(q) ? 'up' : 'down');
const TASKS = ['boil', 'cool', 'evaporate', 'gas', 'plateau'], GUESS_TASKS = ['boil', 'cool', 'plateau'];
const LABEL = { up: ['Tăng', 'Rise'], flat: ['Đứng yên', 'Stay flat'], down: ['Giảm', 'Drop'] };

test('widget: starts with ice at −20 °C, only "Đun nóng" is possible, no task ticked, no guess asked', () => {
  const w = lab();
  assert.equal(w.temp(), -20); assert.match(w.read(), /Thể: rắn/); assert.match(w.read(), /Rắn 12 · lỏng 0 · khí 0/); assert.match(w.read('en'), /Solid 12 · liquid 0 · gas 0/);
  assert.ok(!w.isOn('cool')); assert.ok(w.isOn('heat')); same(w.calls, []); same(w.open(), []); assert.ok(!w.asks());
  const row = w.role('predict-row'); assert.match(row.className, /wk-seg/);
  same(row.children.map((b) => b.text('vi')), ['Tăng', 'Đứng yên', 'Giảm']); same(row.children.map((b) => b.text('en')), ['Rise', 'Stay flat', 'Drop']);
  row.children.forEach((b) => assert.equal(b.getAttribute('aria-pressed'), 'false'));
  assert.equal(w.segs().length, 0);
});

test('widget: every task played by its own text ticks at the right moment and not before', () => {
  const T = Object.fromEntries(steps.explore.tasks.map((t) => [t.id, t.text.vi]));
  assert.match(T.plateau, /0 °C.*đá vừa tan hết.*Đúng cả hai lần/); assert.match(T.boil, /100 °C.*hoá hơi hết.*Đúng cả hai lần/); assert.match(T.cool, /bắt đầu ngưng tụ.*nguội khỏi 100 °C/);
  assert.match(T.evaporate, /50 °C rồi quan sát/); assert.match(T.gas, /12 hạt thành hơi rồi quan sát/); [T.evaporate, T.gas].forEach((t) => assert.doesNotMatch(t, /\?|đoán/));
  const w = lab();
  w.heat(2); assert.equal(w.temp(), 0); assert.ok(w.asks()); same(w.open(), ['up', 'flat', 'down']); same(w.done(), []);
  w.guess('flat'); assert.equal(w.role('pred-flat').getAttribute('aria-pressed'), 'true'); same(w.open(), []); assert.match(w.msg(), /Con đoán “Đứng yên”\. Bấm “Đun nóng”/); assert.equal(w.temp(), 0);
  w.heat(); assert.equal(w.temp(), 0); assert.match(w.msg(), /^Dự đoán của con đúng\. Đá đang tan, nhiệt độ vẫn 0 °C\. Con đun tiếp\.$/); assert.match(w.msg('en'), /^Your prediction is right\. The ice is melting, still at 0 °C\. Keep heating\.$/);
  same(w.done(), [], 'one of the two guesses'); assert.ok(!w.asks());
  w.heat(3); assert.match(w.read(), /Rắn 0 · lỏng 12/); assert.ok(w.asks()); w.guess('up'); same(w.done(), []); w.heat(); assert.equal(w.temp(), 10); same(w.done(), ['plateau']);
  assert.match(w.msg(), /sự bay hơi/);
  w.heat(3); assert.equal(w.temp(), 40); same(w.done(), ['plateau']); w.heat(); assert.equal(w.temp(), 50); same(w.done(), ['evaporate', 'plateau']); assert.match(w.read(), /khí 1/);
  w.heat(5); assert.equal(w.temp(), 100); assert.ok(w.asks()); w.guess('flat'); w.heat(); assert.equal(w.temp(), 100); assert.match(w.msg(), /Nước đang sôi, nhiệt độ vẫn 100 °C\. Con đun tiếp\./); same(w.done(), ['evaporate', 'plateau']);
  w.heat(4); assert.match(w.read(), /lỏng 2 · khí 10/); same(w.done(), ['evaporate', 'plateau']); w.heat(); assert.match(w.read(), /lỏng 0 · khí 12/); same(w.done(), ['evaporate', 'gas', 'plateau']);
  w.guess('up'); w.heat(); assert.equal(w.temp(), 110); same(w.done(), ['boil', 'evaporate', 'gas', 'plateau']);
  w.cool(); assert.equal(w.temp(), 100); assert.ok(w.asks()); w.guess('flat'); w.cool(); assert.equal(w.temp(), 100); assert.match(w.msg(), /sự ngưng tụ\. Nhiệt độ vẫn 100 °C/); assert.ok(!w.done().includes('cool'));
  w.cool(4); assert.match(w.read(), /lỏng 10 · khí 2/); assert.ok(!w.asks()); w.cool(); assert.match(w.read(), /lỏng 12 · khí 0/); assert.equal(w.temp(), 100); assert.ok(w.asks()); assert.ok(!w.done().includes('cool'));
  w.guess('down'); w.cool(); assert.equal(w.temp(), 90); same(w.done(), TASKS); same(w.done(), steps.explore.tasks.map((t) => t.id).sort());
});

test('widget: Heat and Cool wait for the guess; no way round shows the result first', () => {
  const w = lab();
  w.heat(40); assert.equal(w.temp(), 0); assert.match(w.read(), /Rắn 12/); assert.match(w.msg(), /Con chọn dự đoán ở khung bên trên trước, rồi bấm “Đun nóng”/); assert.equal(w.segs().length, 2);
  w.go('reset'); assert.equal(w.temp(), -20); assert.ok(!w.asks()); w.heat(2); assert.ok(w.asks());
  w.cool(); assert.equal(w.temp(), -10); assert.ok(!w.asks()); w.heat(); assert.ok(w.asks()); same(w.open(), ['up', 'flat', 'down']);
  // a guess once chosen stays, also after turning round or starting again
  w.guess('down'); w.cool(); w.heat(); assert.equal(w.role('pred-down').getAttribute('aria-pressed'), 'true'); same(w.open(), []);
  w.go('reset'); w.heat(2); w.guess('flat'); assert.equal(w.role('pred-down').getAttribute('aria-pressed'), 'true');
  w.heat(); assert.match(w.msg(), /^Con đoán “Giảm”, kết quả là “Đứng yên”\. Con đoán đúng ở một mốc khác rồi hãy quay lại\. Đá đang tan/);
  assert.match(w.msg('en'), /^You predicted “Drop”; the result is “Stay flat”\. Get another point right, then come back\./);
  same(w.done(), []);
  // from half-boiled water the cooling question comes at once too
  const v = lab(); v.run('heat', (q) => TRUE_ANSWER(q)); v.cool(3); assert.equal(v.temp(), 100); assert.match(v.question(), /còn hơi nước ở 100 °C\. Làm lạnh/); assert.match(v.read(), /khí 12/);
  const u = lab(); u.heat(2); u.guess('flat'); u.heat(4); u.guess('up'); u.heat(10); u.guess('flat'); u.heat(2); assert.match(u.read(), /khí 4/); u.cool(); assert.match(u.read(), /khí 4/); assert.match(u.question(), /còn hơi nước/); assert.match(u.msg(), /rồi bấm “Làm lạnh”/);
  u.guess('flat'); u.cool(2); assert.match(u.read(), /lỏng 12 · khí 0/); assert.equal(u.temp(), 100); assert.match(u.question(), /chỉ có nước lỏng ở 100 °C\. Làm lạnh/); u.guess('down'); u.cool(); same(u.done(), ['cool', 'evaporate', 'plateau']);
});

test('widget: a wrong first guess locks the point until another one is right; "Start again" does not clear it; never stuck', () => {
  const w = lab();
  w.heat(2); w.guess('up'); w.heat(); assert.match(w.question(), /Mốc đoán chưa đúng sẽ mở lại/);
  w.go('reset'); w.heat(2); assert.ok(!w.asks(), 'still locked after starting again'); same(w.open(), []); w.heat(2); assert.equal(w.temp(), 0); assert.doesNotMatch(w.msg(), /đoán/); same(w.done(), []);
  w.cool(2); w.heat(1); assert.ok(!w.asks()); w.heat(3); assert.ok(w.asks()); w.guess('up'); w.heat(); assert.equal(w.temp(), 10); same(w.done(), []);
  w.cool(2); assert.match(w.read(), /Rắn 3/); w.heat(); assert.ok(w.asks()); assert.match(w.read(), /Rắn 3/); assert.match(w.question(), /còn nước đá/);   // open again
  w.guess('flat'); w.heat(); same(w.done(), ['plateau']);
  // every point wrong: all open again, with the words that say so
  const v = lab(), wrong = (q) => ({ flat: 'up', up: 'down', down: 'up' }[TRUE_ANSWER(q)]);
  v.run('heat', wrong); for (let i = 0; i < 9 && !(v.asks() && /chỉ có nước lỏng/.test(v.question())); i++) { if (v.asks()) v.guess(wrong(v.question())); v.cool(); }
  assert.equal(v.temp(), 100); v.guess('up'); v.cool(); assert.match(v.msg(), /Các mốc chưa đúng đã mở lại, con quay lại đó để đoán\./); assert.match(v.msg('en'), /The points you got wrong are open again; go back to them\./); same(v.done(), ['evaporate', 'gas']);
  v.run('cool', TRUE_ANSWER); v.run('heat', TRUE_ANSWER); v.run('cool', TRUE_ANSWER); same(v.done(), TASKS);
  // negative case: a "Start again" that wipes the marks is caught
  const bad = lab((s) => s.replace('st.ask = st.rest = null; draw(START_MSG);', 'st.ask = st.rest = null; st.mark = {}; draw(START_MSG);'));
  bad.heat(2); bad.guess('up'); bad.heat(); bad.go('reset'); bad.heat(2); assert.ok(bad.asks());
});

test('widget: the last wrong point is not asked again on the spot, only after the temperature has changed', () => {
  const play = (edit) => { const w = lab(edit); for (let i = 0; i < 2; i++) { w.run('heat', TRUE_ANSWER); w.cool(2); w.guess('down'); w.cool(); if (!i) w.run('cool', TRUE_ANSWER); } return w; };
  const w = play(); assert.match(w.msg(), /Các mốc chưa đúng đã mở lại/); assert.equal(w.temp(), 100); assert.ok(!w.asks()); w.cool(4); assert.ok(!w.asks());
  w.cool(2); assert.equal(w.temp(), 90); same(w.done(), ['boil', 'evaporate', 'gas', 'plateau']);
  w.run('heat', TRUE_ANSWER); w.cool(2); assert.ok(w.asks()); w.guess('flat'); w.cool(); same(w.done(), TASKS);
  assert.ok(play((s) => s.replace(' && st.rest !== p', '')).asks(), 'negative case');
});

/* Guessing without reading: two whole rounds (all the way up, all the way down) with a fixed order of the three buttons. */
const ORDERS = (() => { const B = ['up', 'flat', 'down'], out = B.map((a) => [a]); B.forEach((a) => B.forEach((b) => { if (a !== b) { out.push([a, b]); B.forEach((c) => { if (c !== a && c !== b) out.push([a, b, c]); }); } })); return out; })();
function blind(order, perPoint, edit) {
  const w = lab(edit), n = {}; let i = 0;
  const f = (q) => { if (!perPoint) return order[i++ % order.length]; n[q] = n[q] || 0; return order[n[q]++ % order.length]; };
  for (let lap = 0; lap < 2; lap++) { w.run('heat', f); w.run('cool', f); }
  return w.done();
}
test('widget: always one button ticks no guessing task; no fixed order of the buttons finishes them in two rounds', () => {
  assert.equal(ORDERS.length, 15);
  ORDERS.forEach((o) => [false, true].forEach((per) => {
    const d = blind(o, per), hit = GUESS_TASKS.filter((t) => d.includes(t));
    if (o.length === 1) same(hit, [], 'always ' + o[0]); else assert.ok(hit.length < 3, o.join('-') + ' ' + per + ' ' + hit);
  }));
  // negative case: with "stays flat" as the answer everywhere, as in the old lab, one button would do
  same(GUESS_TASKS.filter((t) => blind(['flat'], false, (s) => s.replace(/'(melt-end|boil-end)': 'up'/g, "'$1': 'flat'").replace("'cond-end': 'down'", "'cond-end': 'flat'")).includes(t)), GUESS_TASKS);
});

test('widget: messages stay true on replay and never ask for a guess while the guess buttons are locked', () => {
  const words = [], check = (w) => {
    const vi = w.msg(), en = w.msg('en'); words.push(vi);
    assert.ok(vi && en); assert.doesNotMatch(vi, /undefined|NaN/);
    if (/chọn dự đoán|hãy đoán/i.test(vi)) assert.equal(w.open().length, 3, vi);
    if (/đá đang tan|đang đông đặc|vẫn 0 °C/i.test(vi)) assert.equal(w.temp(), 0, vi);
    if (/đang sôi|vẫn 100 °C/i.test(vi)) assert.equal(w.temp(), 100, vi);
    if (/đang sôi|bắt đầu sôi/.test(vi)) { assert.match(w.read(), /khí [1-9]/); assert.ok(count(w.svg('scene'), 'bubble') >= 1 || /lỏng 2/.test(w.read())); }
    if (/tan hết/.test(vi)) assert.match(w.read(), /Rắn 0 · lỏng 12/);
    if (/hoá hơi hết/.test(vi)) assert.match(w.read(), /khí 12/);
    if (/ngưng tụ hết/.test(vi)) assert.match(w.read(), /lỏng 12 · khí 0/);
    if (/đông đặc hết/.test(vi)) assert.match(w.read(), /Rắn 12/);
    // no message gives away what the next press will do
    assert.doesNotMatch(vi + en, /mới tăng|mới giảm|sẽ tăng|sẽ giảm|sẽ đứng|will rise|will drop|will stay/i);
  };
  [TRUE_ANSWER, () => 'up', () => 'flat', () => 'down'].forEach((f) => {
    const w = lab(); check(w);
    for (let lap = 0; lap < 2; lap++) ['heat', 'cool'].forEach((dir) => { for (let i = 0; i < 90 && w.isOn(dir); i++) { if (w.asks() && w.open().length) { w.go(dir); check(w); w.guess(f(w.question())); check(w); } w.go(dir); check(w); } });
  });
  assert.ok(uniq(words).length > 25);
  ['bay hơi', 'ngưng tụ', 'đông đặc', 'nóng lên 110 °C'].forEach((x) => assert.ok(words.some((s) => s.includes(x)), x));
});

test('widget: the buttons stop at both ends, "Start again" goes back to ice, the cooling run is drawn back down', () => {
  const w = lab(); w.run('heat', TRUE_ANSWER);
  assert.equal(w.temp(), 120); assert.ok(!w.isOn('heat')); assert.ok(w.isOn('cool')); assert.match(w.read(), /khí 12/);
  const up = w.segs(); assert.equal(up.length, 24); w.heat(); assert.equal(w.temp(), 120);
  w.run('cool', TRUE_ANSWER); assert.equal(w.temp(), -20); assert.ok(!w.isOn('cool'));
  const down = w.segs(); assert.equal(down.length, 24);   // the last 25 points: the cooling run
  const pts = (s) => [s[0][0]].concat(s.map((x) => x[1]));
  same(pts(up), EXPECT_TEMPS.map((t) => pts(up)[EXPECT_TEMPS.indexOf(t)]));
  same(pts(down), pts(up).slice().reverse());
  [up, down].forEach((s) => { const flat = s.filter((x) => x[0] === x[1]); assert.equal(flat.length, 10); assert.equal(uniq(flat.map((x) => x[0])).length, 2); });
  down.filter((x) => x[0] !== x[1]).forEach((x) => assert.ok(x[1] > x[0], 'cooling goes down the page'));
  w.go('reset'); assert.equal(w.temp(), -20); assert.equal(w.segs().length, 0);
});

/* ================= 6. the explore tasks match the widget ================= */
test('explore: five tasks, ids match the ctx.done calls in widgets.js exactly, all auto, bilingual', () => {
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['plateau', 'evaporate', 'boil', 'gas', 'cool']);
  const done = uniq([...widgetSrc.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]));
  same(done.sort(), ids.slice().sort());
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); assert.ok(t.text.vi && t.text.en); });
  assert.equal(steps.explore.phet.sim, 'states-of-matter-basics');
});

/* ================= 7. answers ================= */
const norm = (t) => (t.vi + '|' + t.en).toLowerCase().replace(/\s+/g, ' ').trim();
const mcqs = [];
walk(lesson, 'lesson', (o, p) => { if (o && typeof o === 'object' && o.type === 'mcq' && Array.isArray(o.options)) mcqs.push({ p, q: o }); });

test('every single-choice question has exactly one correct option; no distractor repeats the correct text', () => {
  same(mcqs.map(({ q }) => q.id), ['c-pump', 'c-boil-temp', 'p-bubbles', 'p-pond', 'p-syringe', 'a-glass', 'a-washing', 'a-clouds']);
  mcqs.forEach(({ q }) => {
    assert.equal(q.options.length, 3, q.id);
    const right = q.options.filter((o) => o.correct === true);
    assert.equal(right.length, 1, q.id + ' exactly one correct');
    q.options.filter((o) => !o.correct).forEach((o) => {
      assert.notEqual(norm(o.text), norm(right[0].text), q.id);
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option explains why');
    });
    assert.equal(uniq(q.options.map((o) => norm(o.text))).length, 3, q.id + ' options differ');
    assert.ok(q.explain.vi && q.explain.en);
  });
});

const correctOf = (id) => { const q = mcqs.find((x) => x.q.id === id).q; return q.options.find((o) => o.correct).text; };
test('the correct single-choice answers are the scientifically right ones', () => {
  assert.match(correctOf('c-pump').vi, /khoảng trống/); assert.match(correctOf('c-pump').en, /gaps|space/);
  assert.match(correctOf('c-boil-temp').vi, /100 °C/); assert.match(correctOf('c-boil-temp').vi, /^Vẫn 100 °C/);
  assert.equal(correctOf('p-bubbles').vi, 'Bọt nổi mãi không hết, còn mực nước thì hạ dần');
  assert.equal(correctOf('c-pump').vi, 'Vì giữa các hạt khí còn nhiều khoảng trống');
  assert.match(correctOf('p-pond').vi, /đông đặc/);
  assert.equal(correctOf('p-syringe').vi, 'Bọt khí bị ép nhỏ lại, còn nước hầu như không co');
  assert.equal(correctOf('a-glass').vi, 'Có thêm nước từ không khí ngưng tụ vào cốc');
  same([...mcqs.find((x) => x.q.id === 'a-glass').q.prompt.vi.matchAll(/(\d+) g/g)].map((x) => +x[1]), [320, 323]);
  assert.ok(mcqs.find((x) => x.q.id === 'a-glass').q.options[0].feedback.vi.includes('Nặng thêm ' + (323 - 320) + ' g'));
  assert.match(correctOf('a-washing').vi, /ngoài sân/);
  assert.equal(correctOf('a-clouds').vi, 'Ẩm dần, vì hơi nước đã ngưng tụ thành giọt nhỏ');
  // the wrong choices must not carry the right idea: boil temp must not rise or fall
  const wrong = mcqs.find((x) => x.q.id === 'c-boil-temp').q.options.filter((o) => !o.correct).map((o) => o.text.vi);
  assert.match(wrong[0], /Tăng/); assert.match(wrong[1], /Giảm/);
  // the pond question: "ngưng tụ" is the wrong name for liquid -> solid
  const pondWrong = mcqs.find((x) => x.q.id === 'p-pond').q.options.filter((o) => !o.correct);
  assert.ok(pondWrong.some((o) => /ngưng tụ/.test(o.text.vi)));
});

test('hook: three options, the answer is the one that says 0 °C all the time', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 1);
  assert.match(h.options[1].text.vi, /0 °C/); assert.match(h.options[1].text.en, /0 °C/);
  [0, 2].forEach((i) => assert.doesNotMatch(h.options[i].text.vi, /0 °C/));
  assert.equal(uniq(h.options.map((o) => norm(o.text))).length, 3);
  assert.ok(h.reveal.vi.includes('**0 °C**') && h.reveal.en.includes('**0 °C**'));
  // the reveal leaves the later guesses of the lab open
  assert.doesNotMatch(h.reveal.vi + h.reveal.en, /100 °C|tăng tiếp|rise again/);
  assert.match(h.reveal.vi, /Còn lúc nước sôi thì sao\?/);
  assert.match(h.scenario.vi, /bố mẹ/); assert.match(h.scenario.en, /parent/);
});

test('p-warm-up: 100 − 25 = 75 °C; the common errors are 125 (25 + 100) and 100, not the answer', () => {
  const q = practice.find((x) => x.id === 'p-warm-up');
  const start = 25, boiling = m.BOIL;
  assert.equal(q.answer, boiling - start);
  assert.equal(q.answer, 75);
  assert.equal(q.tolerance, 0);
  assert.equal(q.unit.vi, '°C');
  same(q.commonErrors.map((e) => e.value).sort((a, b) => a - b), [100, 125]);
  assert.ok(q.commonErrors.map((e) => e.value).includes(start + boiling));
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  assert.match(q.prompt.vi, /25 °C/); assert.match(q.prompt.en, /25 °C/);
  assert.match(q.explain.vi, /100 − 25 = 75/); assert.match(q.explain.en, /100 − 25 = 75/);
  assert.ok(KL.validate.lesson(lesson).length === 0);
});

test('p-states (classify): solid / liquid / gas items in the right buckets', () => {
  const q = practice.find((x) => x.id === 'p-states');
  same(q.buckets.map((b) => b.id), ['solid', 'liquid', 'gas']);
  assert.equal(q.items.length, 6);
  // worked out from the science, in the order the items are written:
  // keeps its shape in any container = solid; pourable, flat top at the bottom = liquid; fills the room = gas;
  // pushing a piston down easily = gas; packed in order, vibrating = solid; close but sliding = liquid
  same(q.items.map((i) => i.bucket), ['solid', 'liquid', 'gas', 'gas', 'solid', 'liquid']);
  assert.match(q.items[0].text.vi, /giữ nguyên hình dạng/); assert.match(q.items[1].text.vi, /Rót được/); assert.match(q.items[2].text.vi, /đầy cả căn phòng/);
  assert.match(q.items[3].text.vi, /ấn pít-tông xuống dễ dàng/); assert.equal(q.items[4].text.vi, 'Tô màu một hạt: nó cứ rung mãi ở một chỗ'); assert.equal(q.items[5].text.vi, 'Tô màu một hạt: nó đổi chỗ dần, vẫn sát hạt khác');
  assert.equal(q.items.filter((i) => i.bucket === 'solid').length, 2); assert.equal(q.items.filter((i) => i.bucket === 'liquid').length, 2); assert.equal(q.items.filter((i) => i.bucket === 'gas').length, 2);
  q.items.forEach((i) => { assert.ok(q.buckets.some((b) => b.id === i.bucket)); assert.ok(i.feedback.vi && i.feedback.en); });
});

test('p-names (classify): 8 phenomena, 2 for each of the four changes, each right in science', () => {
  const q = practice.find((x) => x.id === 'p-names');
  same(q.buckets.map((b) => b.id), ['melt', 'freeze', 'vapour', 'condense']);
  same(q.buckets.map((b) => b.label.vi), ['Nóng chảy', 'Đông đặc', 'Hoá hơi', 'Ngưng tụ']);
  assert.equal(q.items.length, 8);
  q.buckets.forEach((b) => assert.equal(q.items.filter((i) => i.bucket === b.id).length, 2, b.id));
  // ice-lolly melts; candle wax melts; ice cubes freeze; fat sets (freezes); perfume dries up (evaporation = vaporisation); soup boils away (vaporisation);
  // bathroom mirror mists (condensation); morning dew (condensation)
  same(q.items.map((i) => i.bucket), ['melt', 'melt', 'freeze', 'freeze', 'vapour', 'vapour', 'condense', 'condense']);
  assert.match(q.items[0].text.vi, /Que kem/); assert.match(q.items[2].text.vi, /đá viên/); assert.equal(q.items[4].text.vi, 'Lọ nước hoa quên đậy nắp vơi dần'); assert.match(q.items[6].text.vi, /Gương/);
  q.items.forEach((i) => assert.ok(i.feedback.vi && i.feedback.en));
  // the names of the four buckets match the model's four names
  same(['melting', 'freezing', 'vaporisation', 'condensation'].map((k) => m.CHANGE_NAME[k].vi.replace('sự ', '')).map((s) => s.toLowerCase()), q.buckets.map((b) => b.label.vi.toLowerCase()));
});

test('p-heat-order: five steps in the order of the cooling run (fall, flat 100 °C, fall, flat 0 °C, fall)', () => {
  const q = practice.find((x) => x.id === 'p-heat-order');
  assert.equal(q.type, 'order');
  assert.equal(q.items.length, 5);
  // work out the stages from the curve itself: runs of "rising" and "flat"
  const c = [m.at(24), ...trip().down];
  const runs = [];
  for (let i = 1; i < c.length; i++) {
    const kind = c[i].temp === c[i - 1].temp ? 'flat' + c[i].temp : c[i].temp < c[i - 1].temp ? 'fall' : 'rise';
    if (!runs.length || runs[runs.length - 1].kind !== kind) runs.push({ kind, state: c[i].state });
  }
  same(runs.map((r) => r.kind), ['fall', 'flat100', 'fall', 'flat0', 'fall']);
  assert.equal(q.items.length, runs.length);
  const want = [/^The vapour cools to 100 °C$/, /^The vapour condenses; the temperature stays put$/, /^The liquid water cools to 0 °C$/, /^The water freezes; the temperature stays put$/, /^The ice cools below 0 °C$/];
  q.items.forEach((it, i) => assert.match(it.text.en, want[i], 'step ' + (i + 1)));
  assert.match(q.prompt.vi, /120 °C.*−20 °C/);
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
  // the lab's end records agree with the prompt
  same([c[0].temp, c[c.length - 1].temp], [120, -20]);
});

test('p-bubbles and c-boil-temp agree with the model: boiling stays at 100 °C and bubbles are vapour', () => {
  const stay = m.heatingCurve(24).filter((r) => r.state === 'liquid-gas').map((r) => r.temp);
  same(uniq(stay), [100]);
  assert.match(mcqs.find((x) => x.q.id === 'c-boil-temp').q.options[1].feedback.vi, /100 °C/);
});

/* ================= 8. safety ================= */
test('safety: a warning callout in step 3 mentions "bố mẹ hoặc thầy cô"', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(warn.length, 1);
  assert.match(warn[0].text.vi, /bố mẹ hoặc thầy cô/);
  assert.match(warn[0].text.en, /parent/i); assert.match(warn[0].text.en, /teacher/i);
  assert.match(warn[0].text.vi, /không tự đốt lửa/);
  // the warning comes before the hot-water practice question (c-boil-temp) is asked
  assert.ok(blocks.indexOf(warn[0]) < blocks.findIndex((b) => b.type === 'check' && b.question.id === 'c-boil-temp'));
});

test('safety: the home mission needs a parent and uses no fire, stove, hot plate or boiling water', () => {
  const mission = steps.apply.mission;
  assert.match(mission.vi, /bố mẹ/); assert.match(mission.en, /parent/i);
  const bad = /lửa|bếp|đun|nấu|sôi|nước nóng|đèn cồn|nến|diêm|lò|fire|stove|boil|hot plate|hotplate|flame|burner|kettle|hot water|candle|match|oven|microwave|heat\b/i;
  assert.doesNotMatch(mission.vi, bad); assert.doesNotMatch(mission.en, bad);
  assert.match(mission.vi, /nước có đá/); assert.match(mission.en, /iced water/);
  assert.match(mission.vi, /nhiệt độ phòng/);
  // the home mission is the only "tự làm ở nhà" activity: no other field in apply tells the child to heat water
  assert.doesNotMatch(steps.apply.intro.vi, /đun|đốt|lửa/);
});

/* ================= 9. text: bilingual, minus sign, spelling ================= */
test('every {vi, en} pair in the lesson has non-empty text in both languages', () => {
  assert.ok(allBi.length > 150, 'many bilingual strings: ' + allBi.length);
  allBi.forEach(({ p, o }) => {
    ['vi', 'en'].forEach((k) => { if (typeof o[k] === 'string' || k in o) assert.ok(typeof o[k] === 'string' && o[k].trim().length > 0, p + '.' + k); });
    if ('vi' in o && 'en' in o && o.vi.length > 40) assert.notEqual(o.vi.trim(), o.en.trim(), p + ' en is not a copy of vi');
  });
  // every plain-string field that is human text sits inside a {vi,en} pair: check the known text fields
  const lone = allStrings.filter(({ p }) => /\.(vi|en)$/.test(p) === false && /\.(prompt|reveal|explain|feedback|text|front|back|caption|alt|intro|mission|scenario|note|title|label)$/.test(p));
  assert.deepEqual(lone.map((x) => x.p), []);
});

test('every picture text is bilingual: each Vietnamese label has an English twin', () => {
  allSvgs.forEach(({ p, svg }) => {
    assert.equal(count(svg, 'vi'), count(svg, 'en'), p + ' has as many English as Vietnamese labels');
  });
  // the widget scene and graph too
  for (let q = 0; q <= 24; q += 3) { const s = m.sceneSvg(m.at(q)); assert.equal(count(s, 'vi'), count(s, 'en')); }
  const g = m.graphSvg(m.heatingCurve(24), { labels: true }); assert.equal(count(g, 'vi'), count(g, 'en'));
  Object.values(m.STATE_NAME).concat(Object.values(m.CHANGE_NAME)).forEach((n) => { assert.ok(n.vi && n.en); });
});

test('negative temperatures use the true minus sign "−", never a hyphen', () => {
  const texts = allStrings.map((x) => x.s).filter((s) => !s.startsWith('<svg')).concat(allSvgs.map(({ svg }) => textOf(svg)));
  texts.forEach((s) => assert.doesNotMatch(s, /(^|[^\w.])-\s?\d+(?:[.,]\d+)?\s?°/, 'hyphen used as a minus in: ' + s.slice(0, 80)));
  assert.ok(texts.some((s) => s.includes('−20 °C')), 'the lesson mentions −20 °C with a minus sign');
  assert.ok(allBi.some(({ o }) => /−20 °C/.test(o.vi) && /−20 °C/.test(o.en)), 'in both languages');
  // the widget's own output
  const w = lab(), reads = () => w.role('readout').text('vi') + w.role('readout').text('en');
  assert.match(reads(), /−20 °C/); assert.doesNotMatch(reads(), /-\d+ °C/);
  w.heat();
  assert.match(reads(), /−10 °C/); assert.doesNotMatch(reads(), /-\d+ °C/);
  assert.ok(widgetSrc.includes("'−' + (-t)"));
});

test('English uses British spelling', () => {
  const en = allBi.map(({ o }) => o.en).filter((s) => typeof s === 'string').join(' \n ');
  assert.doesNotMatch(en, /vaporiz|solidif[^y]*iz|\bcolor|\bgray\b|\bmeter\b|\bliter\b|\bcenter\b|neighbor|behavior|favorite|organiz|recogniz|realiz|\bcooler?s\b.*\bcozy/i);
  assert.match(en, /vaporisation/); assert.match(en, /evaporation/); assert.match(en, /condensation/);
  assert.ok(m.CHANGE_NAME.vaporisation.en === 'vaporisation');
  const src = widgetSrc.match(/en: '[^']*'/g).join(' ');
  assert.doesNotMatch(src, /vaporiz/);
});

test('terms: hoá hơi = bay hơi + sôi, per the textbook; videos and links are bilingual search links', () => {
  const t = (vi) => lesson.terms.find((x) => x.vi === vi);
  ['thể rắn', 'thể lỏng', 'thể khí (thể hơi)', 'sự nóng chảy', 'sự đông đặc', 'sự hoá hơi', 'sự bay hơi', 'sự sôi', 'sự ngưng tụ'].forEach((vi) => assert.ok(t(vi), vi));
  assert.match(t('sự hoá hơi').note.vi, /bay hơi/); assert.match(t('sự hoá hơi').note.vi, /sôi/);
  assert.match(t('sự nóng chảy').note.vi, /rắn → lỏng/); assert.match(t('sự đông đặc').note.vi, /lỏng → rắn/);
  assert.match(t('sự bay hơi').note.vi, /mọi nhiệt độ/);
  lesson.terms.forEach((x) => { assert.ok(x.vi && x.en); });
  lesson.videos.forEach((v) => { assert.ok(v.title.vi && v.title.en); });
  assert.equal(steps.summary.links[0].lesson, 's4-water-cycle');
  assert.ok(KL.lessons['s4-water-cycle'] === undefined || KL.lessons['s4-water-cycle'].id === 's4-water-cycle');
});

test('review cards and key points: ids unique, every one bilingual with a picture where the card has one', () => {
  const cards = steps.review.cards;
  assert.equal(cards.length, 8);
  assert.equal(uniq(cards.map((c) => c.id)).length, 8);
  cards.forEach((c) => { assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id); });
  assert.match(cards.find((c) => c.id === 'melt-freeze').back.vi, /0 °C/);
  assert.match(cards.find((c) => c.id === 'plateau').back.vi, /100 °C/);
  assert.match(cards.find((c) => c.id === 'evap-boil').back.vi, /100 °C/);
  assert.equal(steps.summary.keyPoints.length, 6);
  steps.summary.keyPoints.forEach((k) => { assert.ok(k.text.vi && k.text.en && k.alt.vi && k.alt.en && k.svg.startsWith('<svg')); });
});

/* ================= 10. rule 91, reading order, balance ================= */
test('rule 91: every figure, every step of the lab and its graph', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(H.readLesson().steps).filter(([, s]) => !/<image/.test(s));
  assert.ok(uniq(figs.map((f) => f[1])).length >= 17);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  const all = BOTH();
  all.forEach((r, i) => { H.checkRule91Svg(m.sceneSvg(r), 'scene ' + i); H.checkRule91Svg(m.graphSvg(all.slice(0, i + 1), { labels: false }), 'graph ' + i); });
  // negative: the old crowded scale, 100 °C and 0 °C pushed against the particle box
  assert.throws(() => H.checkRule91Svg(m.sceneSvg(all[0]).replace(/x="57"/g, 'x="70"'), 'neg'), /close to a drawn|over a drawn|close to/);
});

test('p-syringe and a-clouds figures show what the words say', () => {
  const syr = practice.find((q) => q.id === 'p-syringe').figure, air = circles(syr.svg, 'air');
  const plunger = [...syr.svg.matchAll(/class="plunger" x="[\d.]+" y="([\d.]+)"/g)].map((x) => +x[1]);
  assert.equal(air.length, 2); assert.ok(air[1].r < air[0].r / 2, 'the bubble gets much smaller'); assert.ok(plunger[1] > plunger[0] && plunger[1] - plunger[0] < 20, 'the plunger goes down a little');
  const water = [...syr.svg.matchAll(/class="water" x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="([\d.]+)"/g)].map((x) => [+x[1], +x[2]]);
  assert.equal(water.length, 2); water.forEach(([y, h], i) => { assert.ok(y <= plunger[i] + 9); assert.equal(y + h, 166); });
  assert.doesNotMatch(H.svgWords(syr.svg, 'vi') + syr.alt.vi, /hạt|nén|khoảng trống/);
  const cl = applyQs.find((q) => q.id === 'a-clouds').figure;
  assert.doesNotMatch(H.svgWords(cl.svg, 'vi') + cl.alt.vi, /ngưng tụ|hơi nước|giọt|ẩm/); assert.doesNotMatch(H.svgWords(cl.svg, 'en') + cl.alt.en, /condens|vapour|drop|damp/i);
});

test('wording limits, option balance, nothing given away before a question', () => {
  const Ls = H.readLesson(), states = [], w = lab();
  const look = () => states.push({ vi: w.root.children.map((e) => e.text('vi')).join(' | '), en: w.root.children.map((e) => e.text('en')).join(' | ') });
  ['heat', 'cool'].forEach((dir) => { for (let i = 0; i < 90 && w.isOn(dir); i++) { if (w.asks() && w.open().length) { look(); w.guess(TRUE_ANSWER(w.question())); } w.go(dir); look(); } });
  const Q = H.checkQuestions(Ls, { 'c-pump': 0, 'c-boil-temp': 1, 'p-bubbles': 0, 'p-pond': 0, 'p-syringe': 0, 'a-glass': 0, 'a-washing': 0, 'a-clouds': 0 });
  H.checkBalance(Ls);
  // p-warm-up only shares the 100 °C of the lab, which it asks for on purpose
  H.checkSeenBefore(Ls, states, 'p-syringe');
  ['c-pump', 'c-boil-temp'].forEach((id) => assert.ok(H.wordCount(Q[id].prompt.vi) <= 35, id));
  Ls.steps.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(H.wordCount(b.text.vi) <= 45, b.text.vi); if (b.type === 'text') assert.ok(H.wordCount(b.text.vi) <= 40); });
  Ls.steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi));
  Ls.steps.explore.tasks.forEach((t) => assert.ok(H.wordCount(t.text.vi) <= 40, t.text.vi));
  const before = JSON.stringify([Ls.steps.hook, Ls.steps.explore, states, Ls.steps.why, Ls.steps.summary]);
  [/nước hoa|perfume/i, /sương|\bdew\b/i, /mực nước|water level/, /32[03] g/, /leo núi|đỉnh núi/].forEach((re) => assert.doesNotMatch(before, re));
  // c-pump leaves the water of p-syringe out
  assert.doesNotMatch(JSON.stringify(Q['c-pump']), /nước|chất lỏng|water|liquid/i);
});

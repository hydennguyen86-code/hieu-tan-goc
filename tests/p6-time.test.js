'use strict';
/* p6-time - Đo thời gian. Every number, hand angle and wrong play is worked out here on its own. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const { load } = require('./helpers');

const ID = 'p6-time';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID], steps = lesson.steps;
const m = KL.widgets[ID + '/sprint-timer'].model;
const H = (function () {
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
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
    texts.push({ txt: txt, y: y, fs: size, l: l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, anchor: anchor });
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
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])(?:[mcdk]?m|kg|min)(?![a-zà-ỹ])/g, '');   // mm, cm, dm, m, km, kg, min are the same in both languages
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
  crowded(texts, shapes, W, where);
  return texts;
}
/** The app's bold font is wide: a number or short label takes about 0.62 of its size per character. Two of them side by side, or one beside
 *  the frame around it, need 7 px ("−2" beside "0" must not read "−20"). */
function crowded(texts, shapes, W, where) {
  var wide = texts.filter(function (t) { return t.txt.length <= 6; }).map(function (t) { var w = t.txt.length * 0.035 * t.fs, k = t.anchor === 'start' ? 0 : t.anchor === 'end' ? 2 : 1; return { o: t, l: t.l - w * k, r: t.r + w * (2 - k) }; });
  wide.forEach(function (a, i) {
    var name = where + ' "' + a.o.txt + '"';
    assert.ok(a.l >= 7 && a.r <= W - 7, name + ': too near the side of the picture');
    wide.slice(i + 1).forEach(function (b) {
      if (Math.min(a.o.b, b.o.b) - Math.max(a.o.t, b.o.t) <= 3 || (a.o.vi && b.o.en) || (a.o.en && b.o.vi)) return;
      var gap = Math.max(a.l, b.l) - Math.min(a.r, b.r);
      assert.ok(gap >= 7, name + ': runs together with "' + b.o.txt + '", gap ' + gap.toFixed(1));
    });
    shapes.forEach(function (s) {
      if (s.kind === 'rect' && s.l <= a.o.l && s.r >= a.o.r && s.t <= a.o.t && s.b >= a.o.b) assert.ok(a.l - s.l >= 7 && s.r - a.r >= 7, name + ': too near its frame ' + [a.l - s.l, s.r - a.r].map(Math.round));
    });
  });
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
  checkRule91Svg(svg(text(200, 56, '−2') + text(230, 56, '0')), 'numbers 30 px apart');
  bad(svg(text(200, 56, '−2') + text(224, 56, '0')), /runs together/);
  bad(svg(text(100, 56, '10') + text(131.5, 56, '12')), /runs together/);
  bad(svg('<rect x="170" y="20" width="50" height="60" fill="#fff"/>' + text(200, 56, '10')), /too near its frame/);
  bad(svg(text(17, 56, '10')), /side of the picture/);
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
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); },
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

const same = (a, b, msg) => assert.deepEqual(JSON.parse(JSON.stringify(a)), b, msg);
const Q = H.questions(H.readLesson());
const chains = steps.why.blocks.filter((b) => b.type === 'chain'), blocks = steps.why.blocks;
const opts = (id) => Q[id].options.map((o) => o.text.vi), good = (id) => Q[id].options.find((o) => o.correct);
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps || 1e-9), (msg || '') + ' ' + a + ' vs ' + b);
const vn = (x) => String(x).replace('.', ',');

test('p6-time: ids, version, counts, positions as before', () => {
  assert.equal(lesson.version, 2);
  same(Object.keys(Q), ['p6tm-c1', 'p6tm-c2', 'p6tm-p1', 'p6tm-p2', 'p6tm-p3', 'p6tm-p4', 'p6tm-p5', 'p6tm-p6', 'p6tm-a1', 'p6tm-a2', 'p6tm-a3']);
  Object.values(Q).filter((q) => q.type === 'mcq').forEach((q) => { assert.equal(q.options.length, 4); assert.ok(q.options[0].correct); assert.equal(q.options.filter((o) => o.correct).length, 1); });
  same(steps.review.cards.map((c) => c.id), ['p6tm-r1', 'p6tm-r2', 'p6tm-r3', 'p6tm-r4', 'p6tm-r5', 'p6tm-r6']);
  same(steps.explore.tasks.map((t) => t.id), ['run-once', 'change-dist', 'close-stop', 'pick-tool']);
});

test('p6-time: pure model unit conversions, tool choice, realTime and error', () => {
  assert.equal(m.toSeconds(1, 0, 0), 3600); assert.equal(m.toSeconds(0, 2, 25), 145); assert.equal(m.toSeconds(1.5, 0, 0), 5400);
  same(m.fromSeconds(5400), { h: 1, m: 30, s: 0 }); same(m.fromSeconds(75), { h: 0, m: 1, s: 15 });
  same(['sprint60', 'pendulum', 'classPeriod', 'boilEgg'].map((id) => m.chooseTool(id).tool), ['stopwatch', 'stopwatch', 'wall-clock', 'digital-timer']);
  assert.equal(m.realTime(60, 10), 6); assert.equal(m.realTime(100, 5), 20);
  const e1 = m.error(6.2, 6); assert.equal(e1.diff, 0.2); assert.equal(e1.late, true); assert.equal(e1.grade, 'sharp');
  assert.equal(m.check({ kind: 'convert', h: 0, m: 6, s: 30 }, 390).ok, true);
  assert.equal(m.check({ kind: 'tool', taskId: 'sprint60' }, 'stopwatch').ok, true); assert.equal(m.check({ kind: 'tool', taskId: 'sprint60' }, 'wall-clock').ok, false);
  assert.equal(m.check({ kind: 'measure', real: 6 }, 6.3).ok, true); assert.equal(m.check({ kind: 'measure', real: 6 }, 6.6).ok, false);
  assert.equal(m.formatVi(-0.2, 1), '−0,2'); assert.equal(m.formatEn(-0.2, 1), '−0.2');
});

test('p6-time: every answer worked out again from the numbers of its question, options word for word', () => {
  same(opts('p6tm-c1'), ['1 giờ 30 phút', '1 giờ 50 phút', '1 giờ 5 phút', '1 giờ 15 phút']);
  const h = +Q['p6tm-c1'].prompt.vi.match(/^([\d,]+) giờ/)[1].replace(',', '.'); assert.equal((h - 1) * 60, 30);
  same(opts('p6tm-c2'), ['Dừng lại, đưa về 0 rồi đo một lượt mới', 'Đo tiếp, lấy số cuối cùng làm kết quả', 'Bấm về 0 ngay lúc Hùng đang chạy', 'Trừ đi khoảng 5 giây cho gần đúng']);
  assert.match(Q['p6tm-c2'].prompt.vi, /không nhớ khi ấy nó chỉ bao nhiêu/, 'the starting number is unknown, so nothing can be subtracted'); assert.ok(!/\d,\d/.test(Q['p6tm-c2'].prompt.vi));
  const p1 = Q['p6tm-p1'], [mi, se] = p1.prompt.vi.match(/\d+/g).map(Number); assert.equal(mi * 60 + se, 145); assert.equal(p1.answer, 145);
  same(p1.commonErrors.map((e) => e.value), [mi * 100 + se, 60 + se]);
  const [a, b] = Q['p6tm-p2'].prompt.vi.match(/00:(\d\d,\d)/g).map((x) => +x.slice(3).replace(',', '.')); close(b - a, 9.7);
  assert.equal(good('p6tm-p2').text.vi, 'Lớn hơn thật ' + vn(a) + ' s (đúng là 9,7 s)');
  const [s6, l6] = [+Q['p6tm-p6'].prompt.vi.match(/kim nhỏ \((\d+)\)/)[1], +Q['p6tm-p6'].prompt.vi.match(/kim lớn \((\d+)\)/)[1]];
  same(opts('p6tm-p6'), [s6 * 60 + l6, l6 * 60 + s6, s6 + l6, s6 * 100 + l6].map((x) => (x > 999 ? '2 102' : x) + ' s')); assert.equal(l6 * 60 + s6, 2102);
  const [ma, sa] = Q['p6tm-a2'].prompt.vi.match(/(\d+) phút (\d+) giây/).slice(1).map(Number);
  same(opts('p6tm-a2'), [ma * 60 + sa, ma * 100 + sa, ma * 60, (ma + 1) * 60].map((x) => x + ' s')); assert.equal(good('p6tm-a2').text.vi, '390 s');
});

test('p6tm-a3: 7:00 plus each ride gives the stated arrival; two options are in time and two too late, so "kịp" alone does not tell', () => {
  const q = Q['p6tm-a3']; assert.match(q.prompt.vi, /xuất bến lúc 7 giờ sáng, giả sử chạy hết 3,25 giờ.*xe buýt lúc 10 giờ 20/);
  same(opts('p6tm-a3'), ['3 giờ 15 phút, kịp vì tới lúc 10 giờ 15', '3 giờ 25 phút, lỡ vì tới lúc 10 giờ 25', '3 giờ 4 phút, kịp vì tới lúc 10 giờ 04', '3 giờ 45 phút, lỡ vì tới lúc 10 giờ 45']);
  same(q.options.map((o) => o.text.en), ['3 h 15 min, on time as it arrives at 10:15', '3 h 25 min, too late as it arrives at 10:25', '3 h 4 min, on time as it arrives at 10:04', '3 h 45 min, too late as it arrives at 10:45']);
  const inTime = q.options.map((o) => { const [hh, mm, w, H1, M1] = o.text.vi.match(/(\d+) giờ (\d+) phút, (kịp|lỡ) vì tới lúc (\d+) giờ (\d+)/).slice(1); const t = 420 + hh * 60 + +mm; assert.equal(t, H1 * 60 + +M1); assert.equal(w === 'kịp', t <= 620); return t <= 620; });
  same(inTime, [true, false, true, false]); assert.equal(3.25 * 60, 3 * 60 + 15); assert.ok(q.options[0].correct);
  q.options.slice(1).forEach((o) => { assert.ok(!/15 phút|10 giờ 15/.test(o.feedback.vi)); assert.ok(!/15 min|10:15/.test(o.feedback.en)); });
});

test('p6tm-p4 / p6tm-p5: order kept, three short intervals and two times of day; hints do not list the order', () => {
  const p4 = Q['p6tm-p4']; same(p4.items.map((i) => i.text.vi.split(' ')[0]), ['Ước', 'Chọn', 'Bấm', 'Bấm', 'Nhìn']); assert.ok(!/→|Reset|ước lượng|Start/i.test(p4.wrongFeedback.vi)); assert.ok(!/→|reset|estimate|Start/.test(p4.wrongFeedback.en));
  same(Q['p6tm-p5'].items.map((i) => [i.text.vi, i.bucket]), [['Đo thời gian một bạn bơi hết 25 m', 'stopwatch'], ['Đo xem xe đồ chơi chạy hết 2 m mất bao lâu', 'stopwatch'], ['Đo xem con quay quay được bao lâu', 'stopwatch'], ['Ghi lại lúc mấy giờ thì trời tối hẳn', 'clock'], ['Canh giờ xe buýt tuyến 08 xuất bến buổi sáng', 'clock']]);
  Q['p6tm-p5'].items.forEach((i) => assert.ok(!/đồng hồ|bấm giây|stopwatch|clock|watch/i.test(i.feedback.vi + i.feedback.en), i.feedback.vi));
});

/* ---------------- drawn clocks ---------------- */
const attrs = (t) => Object.fromEntries([...t.matchAll(/([\w-]+)="([^"]*)"/g)].map((x) => [x[1], x[2]]));
const tags = (svg, name, cls) => [...svg.matchAll(new RegExp('<' + name + '\\b[^>]*>', 'g'))].map((x) => attrs(x[0])).filter((a) => !cls || a.class === cls);
const angle = (dx, dy) => (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
/** the dial whose hand has this class: hand angle, marks (value -> angle), numbers on the ray of their mark */
function clock(svg, cls, max, long) {
  const hd = tags(svg, 'line', cls); assert.equal(hd.length, 1, cls); const cx = +hd[0].x1, cy = +hd[0].y1;
  const hand = angle(hd[0].x2 - cx, hd[0].y2 - cy);
  const ring = Math.max(...tags(svg, 'circle').filter((c) => +c.cx === cx && +c.cy === cy && +c.r > 60 && +c.r < 110).map((c) => +c.r));
  const marks = tags(svg, 'line', 'vach').filter((l) => Math.hypot(l.x1 - cx, l.y1 - cy) < ring && Math.hypot(l.x1 - cx, l.y1 - cy) > ring - 6);
  assert.equal(marks.length, max, 'marks');
  marks.forEach((l, i) => { assert.equal(+l['data-v'], i); close(angle(l.x1 - cx, l.y1 - cy), i * 360 / max, 0.1); close(angle(l.x2 - cx, l.y2 - cy), i * 360 / max, 0.1); });
  const len = (l) => Math.hypot(l.x1 - l.x2, l.y1 - l.y2); marks.forEach((l, i) => assert.equal(len(l) > 9, i % long === 0, 'long marks'));
  const nums = [...svg.matchAll(/<text([^>]*)>(\d+)<\/text>/g)].map((x) => Object.assign(attrs(x[1]), { s: +x[2] })).filter((x) => Math.hypot(x.x - cx, x.y - 8.3 - cy) < ring + 22 && Math.hypot(x.x - cx, x.y - 8.3 - cy) > 30);
  nums.forEach((x) => close(((angle(x.x - cx, x.y - 8.3 - cy) - x.s * 360 / max + 540) % 360) - 180, 0, 0.3, 'number ' + x.s));
  return { hand, value: hand / 360 * max, nums: nums.map((x) => x.s).sort((p, q) => p - q) };
}
const every5 = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60];

test('clock hands by angle: practice 24 s, apply 12 s; pictures and alts do not say it', () => {
  [['p6tm-p3', Q['p6tm-p3'].figure, 144], ['p6tm-a1', steps.apply.figure, 72]].forEach(([id, f, deg]) => {
    const c = clock(f.svg, 'kim-giay', 60, 5); close(c.hand, deg, 0.1, id); close(c.value, Q[id].answer, 0.02, id); same(c.nums, every5);
    const n = String(Q[id].answer), re = new RegExp('(^|\\D)' + n + '(\\D|$)');
    ['vi', 'en'].forEach((l) => { assert.doesNotMatch(f.alt[l], re); assert.doesNotMatch(H.svgWords(f.svg, l), re); assert.doesNotMatch(Q[id].prompt[l], re); });
  });
  assert.throws(() => { const c = clock(Q['p6tm-p3'].figure.svg, 'kim-giay', 60, 5); close(c.value, 25, 0.02); }, 'negative: one mark off is seen');
});

test('chain picture 1 min 15 s: minute hand at 1,25 of 15 (30°), seconds hand at 15 of 60 (90°), together 75 s', () => {
  const it = chains[1].items[0], a = clock(it.svg, 'kim-phut', 15, 5), b = clock(it.svg, 'kim-giay', 60, 5);
  close(a.hand, 30, 0.1); close(b.hand, 90, 0.1); same(a.nums, [5, 10, 15]); same(b.nums, [15, 30, 45, 60]);
  close(a.value, 1 + 15 / 60, 0.01); assert.equal(Math.floor(a.value) * 60 + Math.round(b.value), 75);
  assert.match(H.svgWords(it.svg, 'vi'), /60 \+ 15 = 75 s/); assert.match(it.alt.vi, /Tổng 75 giây/);
});

test('2,2 h: ten equal cells of 6 min, two shaded = 12 min; the same in the callout, the key point and the card', () => {
  const svg = chains[0].items[0].svg, c = tags(svg, 'rect', 'o6'); assert.equal(c.length, 10); assert.ok(c.every((x) => x.width === '36'));
  c.forEach((x, i) => assert.equal(+x.x, 20 + 36 * i)); const on = c.filter((x) => x.fill !== '#fff').length; assert.equal(on, 2); assert.equal(on * 60 / 10, 12); close(0.2 * 60, 12);
  assert.equal(steps.summary.keyPoints[1].svg, svg); assert.equal(steps.summary.keyPoints[1].text.vi, 'Đổi giờ theo 60: 2,2 giờ = 2 giờ 12 phút.');
  const call = blocks.find((b) => b.type === 'callout').text; assert.match(call.vi, /^\*\*“2,2 giờ = 2 giờ 20 phút\.”\*\* Sai\./); assert.match(call.vi, /0,2 × 60, tức 12 phút\./); assert.match(call.en, /0\.2 × 60, that is 12 minutes\./);
  assert.match(steps.review.cards[2].back.vi, /^2 giờ 12 phút, vì 0,2 × 60 là 12 phút/);
  assert.ok(!/2[,.]5 ?(h|giờ)/.test(JSON.stringify(steps)));
});

/* ---------------- the running app: real js/components.js, real click events, a clock moved by hand ---------------- */
const TIMERS = 'var setInterval = function (f) { KL.beat = f; return 7; }, clearInterval = function () { KL.beat = null; };\n';   // read before the widget file
function live(edit) {
  const w = H.mount((src) => { const out = edit ? edit(src) : src; if (edit) assert.notEqual(out, src, 'the negative case edits the file'); return TIMERS + out; }), beat = () => w.KL.beat;
  return {
    w, calls: w.calls, tick: (n) => { for (let i = 0; i < n; i++) { const f = beat(); if (f) f(); } }, runs: () => !!beat(),
    role: (r) => w.role(r).dispatch('click'),
    dist: (d) => inRow(w, 'dist-row', 'data-value', String(d)), speed: (v) => inRow(w, 'speed-row', 'data-value', String(v)),
    task: (t) => inRow(w, 'tool-row', 'data-value', t), clock: (c) => inRow(w, 'tool-choice', 'data-tool', c),
    msg: (l) => w.role('msg').text(l || 'vi'), tool: (l) => w.role('tool-msg').text(l || 'vi'), read: (l) => w.role('readout').text(l || 'vi'),
    front: () => +w.role('track-wrap').innerHTML.match(/data-front="([\d.]+)"/)[1]
  };
}
function inRow(w, role, attr, v) { const b = w.role(role).children.filter((x) => x.getAttribute(attr) === v); assert.equal(b.length, 1, role + ' ' + v); b[0].dispatch('click'); return b[0]; }
const run = (a, tenths) => { a.role('reset'); a.role('start'); a.tick(tenths); a.role('stop'); };

test('tasks are done by what their text says', () => {
  same(steps.explore.tasks.map((t) => t.text.vi), [
    'Đưa đồng hồ về 0, bấm Bắt đầu rồi bấm Dừng khi chấm xanh gần vạch đích (lệch không quá 1,5 s).',
    'Đổi quãng đường sang 30 m hoặc 100 m, đưa về 0 rồi bấm giờ một lượt, lệch không quá 1,5 s.',
    'Bấm giờ một lượt từ 0,0 s, tự bấm Dừng thật sát vạch đích: lệch không quá 0,5 s.',
    'Ở phần Chọn đồng hồ, chọn đúng ngay lần đầu hai tình huống liền nhau cần hai loại đồng hồ khác nhau.']);
  const T = (d, v) => Math.round(d / v * 10);
  let a = live(); a.speed(10); run(a, 60 + 15); same(a.calls, ['run-once'], '1,5 s late is still near'); assert.match(a.msg(), /Sai lệch: \+1,5 s/);
  a = live(); a.speed(10); run(a, 60 + 16); same(a.calls, []); assert.match(a.msg(), /Lệch quá 1,5 s nên lượt này chưa tính/); assert.match(a.msg('en'), /more than 1\.5 s off/);
  a = live(); a.speed(10); run(a, 60 - 16); same(a.calls, []); a = live(); a.speed(10); run(a, 60 - 15); same(a.calls, ['run-once']);
  a = live(); a.speed(10); run(a, 65); same(a.calls, ['run-once', 'close-stop']); a = live(); a.speed(10); run(a, 66); same(a.calls, ['run-once']);
  [30, 100].forEach((d) => { a = live(); a.dist(d); a.speed(10); run(a, T(d, 10) + 10); same(a.calls, ['run-once', 'change-dist']); });
  a = live(); a.task('boilEgg'); a.clock('digital-timer'); same(a.calls, []); a.task('classPeriod'); a.clock('wall-clock'); same(a.calls, ['pick-tool']);
});

test('slow speed: a child who reacts after a whole second still finishes the first two tasks; the longest run fits before the 40 s stop', () => {
  const a = live(); a.speed(3); run(a, 200 + 10); a.dist(100); run(a, 333 + 10); same([...new Set(a.calls)], ['run-once', 'change-dist']);
  assert.ok(100 / 3 + 1.5 < 40); const times = [30, 60, 100].flatMap((d) => [3, 5, 6, 10].map((v) => m.realTime(d, v))); assert.equal(Math.min(...times), 3); assert.ok(Math.min(...times) > 1.5 * 1.9, 'a press at once is never near');
});

function wrongPlays(edit) {
  const out = {}, play = (name, fn) => { const a = live(edit); fn(a); if (a.calls.length) out[name] = a.calls; };
  play('stop at 0,0 s', (a) => { [30, 60, 100].forEach((d) => [3, 5, 6, 10].forEach((v) => { a.dist(d); a.speed(v); run(a, 0); })); });
  play('stop at 1,0 s', (a) => { [30, 60, 100].forEach((d) => [3, 5, 6, 10].forEach((v) => { a.dist(d); a.speed(v); run(a, 10); })); });
  play('sample, then start and stop', (a) => { [30, 60, 100].forEach((d) => { a.dist(d); a.role('sim'); a.role('start'); a.tick(1); a.role('stop'); a.role('sim'); a.role('stop'); }); });
  play('nudging', (a) => { a.speed(10); for (let i = 0; i < 12; i++) { a.role('start'); a.tick(5); a.role('stop'); } });
  play('nudging, last push long enough', (a) => { a.speed(10); a.role('start'); a.tick(5); a.role('stop'); a.role('start'); a.tick(60); a.role('stop'); });
  play('one press of the stopwatch', (a) => { a.clock('stopwatch'); });
  play('forgot to stop', (a) => { a.role('start'); a.tick(500); a.role('stop'); });
  ['stopwatch', 'wall-clock', 'digital-timer'].forEach((c) => play('always ' + c, (a) => { for (let r = 0; r < 6; r++) ['sprint60', 'pendulum', 'classPeriod', 'boilEgg'].forEach((t) => { a.task(t); a.clock(c); a.clock(c); }); }));
  return out;
}
test('wrong plays tick nothing; and the check sees it when a rule is taken out', () => {
  same(wrongPlays(), {});
  assert.ok(wrongPlays((s) => s.replace('state.fromZero = state.elapsed === 0;', 'state.fromZero = true;'))['nudging'], 'negative: counting runs that do not start at 0');
  assert.ok(wrongPlays((s) => s.replace('e.abs > NEAR) return [];', 'false) return [];'))['stop at 0,0 s'], 'negative: no limit on the error');
  // 30 m and back to 60 m
  const a = live(); a.dist(30); a.dist(60); a.speed(10); run(a, 60); same(a.calls, ['run-once', 'close-stop'], 'change-dist needs the run itself at another distance');
});

test('a run that does not start at 0: the runner starts from the line again, the clock goes on, the message says why it does not count', () => {
  const a = live(); a.speed(10); a.role('start'); a.tick(20); a.role('stop'); const x = a.front(); assert.ok(x > 100); a.role('start'); assert.equal(a.front(), 40); a.tick(60); a.role('stop');
  assert.equal(a.read(), '8,0 s'); assert.equal(a.read('en'), '8.0 s');
  assert.equal(a.msg(), 'Lượt này không tính vì đồng hồ không bắt đầu từ 0,0 s.'); assert.equal(a.msg('en'), 'This run does not count: the stopwatch did not start at 0.0 s.');
  a.role('reset'); assert.equal(a.read(), '0,0 s'); a.role('start'); a.tick(61); a.role('stop'); same(a.calls, ['run-once', 'close-stop']);
});

test('messages are true for a few tenths and for half a minute, early and late; the front of the dot touches the line at the true time', () => {
  const at = (n) => { const a = live(); a.speed(10); run(a, n); return a; };
  assert.match(at(60).msg(), /Sai lệch: 0,0 s\. Con bấm rất sát!/); assert.match(at(65).msg(), /bấm hơi trễ do thời gian phản xạ tay/); assert.match(at(67).msg(), /phản xạ tay/); assert.match(at(55).msg(), /hơi sớm/);
  [68, 100, 360].forEach((n) => { const a = at(n); assert.match(a.msg(), /Con dừng trễ khá nhiều\. Đưa về 0 rồi thử lại, nhìn chấm xanh khi gần tới đích\./); assert.ok(!/phản xạ/.test(a.msg())); assert.match(a.msg('en'), /You stopped quite late\./); });
  assert.match(at(20).msg(), /Con dừng sớm khá nhiều/); assert.match(at(20).msg(), /−4,0 s/); assert.match(at(20).msg('en'), /−4\.0 s/); assert.ok(!/\d,\d/.test(at(20).msg('en')));
  const f = live(); f.role('start'); f.tick(399); assert.ok(f.runs()); f.tick(5); assert.ok(!f.runs()); assert.match(f.msg(), /Đã 40 giây mà chưa ai bấm Dừng/); same(f.calls, []);
  const d = live(); d.speed(10); d.role('start'); d.tick(59); assert.ok(d.front() < 348); d.tick(1); assert.equal(d.front(), 348); d.role('stop');
  // the three numbers of the message agree with each other for every distance and speed
  [30, 60, 100].forEach((D) => [3, 5, 6, 10].forEach((v) => { for (let k = -4; k <= 4; k++) { const a = live(); a.dist(D); a.speed(v); run(a, Math.round(D / v * 10) + k); const n = a.msg().match(/[+−]?\d+,\d/g).map((x) => +x.replace(',', '.').replace('−', '-')); close(n[0] - n[1], n[2], 1e-6, D + ' ' + v + ' ' + k); } }));
});

test('sample run: says it does not count, both languages with their own decimal mark', () => {
  const a = live(); a.role('sim'); assert.equal(a.read(), '10,2 s'); assert.equal(a.read('en'), '10.2 s'); assert.match(a.msg(), /Lượt mẫu không tính/); assert.match(a.msg('en'), /10\.2 s, true time 10\.0 s\. A sample does not count/); same(a.calls, []);
});

test('pick a clock: a missed task is locked until another is right first time; all missed opens all again; never stuck', () => {
  let a = live(); a.task('classPeriod'); a.clock('stopwatch'); a.clock('wall-clock'); same(a.calls, []); assert.match(a.tool(), /đang khoá/);
  a.task('boilEgg'); a.task('classPeriod'); a.clock('wall-clock'); assert.match(a.tool(), /đang khoá/, 'leaving and coming back does not clear it'); a.role('reset'); a.clock('wall-clock'); same(a.calls, []);
  a.task('sprint60'); a.clock('stopwatch'); same(a.calls, []); a.task('classPeriod'); a.clock('wall-clock'); same(a.calls, ['pick-tool'], 'open again after another right first guess');
  // a wrong guess between two right ones breaks the row
  a = live(); a.clock('stopwatch'); a.task('boilEgg'); a.clock('stopwatch'); a.task('classPeriod'); a.clock('wall-clock'); same(a.calls, []); a.task('sprint60'); a.clock('stopwatch'); same(a.calls, ['pick-tool']);
  // all four missed
  a = live(); [['sprint60', 'wall-clock'], ['pendulum', 'wall-clock'], ['classPeriod', 'stopwatch'], ['boilEgg', 'stopwatch']].forEach(([t, c]) => { a.task(t); a.clock(c); });
  assert.match(a.tool(), /Con được thử lại tất cả/); a.clock('digital-timer'); same(a.calls, []); a.task('classPeriod'); a.clock('wall-clock'); a.task('boilEgg'); a.clock('digital-timer'); same(a.calls, ['pick-tool']);
  // from every state reached by any 5 guesses a child can still finish
  const T = m.TOOL_TASKS.map((t) => t.id), C = m.TOOL_CHOICES.map((c) => c.id); let seen = 0;
  const go = (g, t, c) => { if (g.leave !== t) g.leave = null; return m.guess(g, t, c); };
  (function walk(g, depth) {
    const h = JSON.parse(JSON.stringify(g)); let ok = false;
    for (let r = 0; r < 3 && !ok; r++) T.forEach((t) => { ok = ok || go(h, t, m.chooseTool(t).tool).finished; }); assert.ok(ok, JSON.stringify(g)); seen++;
    if (depth) T.forEach((t) => C.forEach((c) => { const k = JSON.parse(JSON.stringify(g)); go(k, t, c); walk(k, depth - 1); }));
  })(m.newGame(), 4); assert.ok(seen > 20000);
});

test('trying the clocks one after another on each task, in any fixed order, never ends pick-tool', () => {
  const perm = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perm(a.filter((_, j) => j !== i)).map((p) => [x, ...p])));
  perm(m.TOOL_TASKS.map((t) => t.id)).forEach((p) => perm(m.TOOL_CHOICES.map((c) => c.id)).forEach((q) => {
    const g = m.newGame(); for (let r = 0; r < 12; r++) p.forEach((t) => { if (g.leave !== t) g.leave = null; q.forEach((c) => assert.ok(!m.guess(g, t, c).finished, p + ' ' + q)); });
  }));
});

test('fixed orders of all buttons, pressed at an even beat, never finish all four tasks', () => {
  const B = ['reset', 'start', 'stop', 'sim', 'd30', 'tool'], act = (a, b, i) => (b === 'd30' ? a.dist(30) : b === 'tool' ? (a.task(['sprint60', 'pendulum', 'classPeriod', 'boilEgg'][i % 4]), a.clock('stopwatch')) : a.role(b));
  B.forEach((x) => B.forEach((y) => B.forEach((z) => [1, 7].forEach((beat) => { const a = live(); for (let i = 0; i < 8; i++) [x, y, z].forEach((b) => { act(a, b, i); a.tick(beat); }); assert.ok(new Set(a.calls).size < 4); assert.ok(!a.calls.includes('pick-tool')); }))));
});

test('rule 91: every figure and the track: size, four edges, overlaps, strokes, numbers 7 px apart in the wide app font', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(H.readLesson().steps); assert.ok(new Set(figs.map((f) => f[1])).size >= 11); figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  const look = (edit) => [30, 60, 100].forEach((d) => { const a = live(edit); a.dist(d); a.speed(10); H.checkRule91Svg(a.w.role('track-wrap').innerHTML, 'track ' + d); a.role('start'); a.tick(d === 30 ? 15 : 90); H.checkRule91Svg(a.w.role('track-wrap').innerHTML, 'track running ' + d); });
  look(); assert.throws(() => look((s) => s.replace(/font-size="23"/g, 'font-size="16"')), 'negative: small type'); assert.throws(() => look((s) => s.replace('x1 = 348', 'x1 = 380')), 'negative: label over the edge');
});

test('reading order: nothing before a question gives its answer; hints do not print it; wording limits; option balance', () => {
  const L = H.readLesson(), S = L.steps, states = [];
  m.TOOL_TASKS.forEach((t) => { const a = live(); a.task(t.id); a.clock(t.tool); states.push({ vi: a.tool(), en: a.tool('en') }); }); { const a = live(); a.role('sim'); states.push({ vi: a.msg(), en: a.msg('en') }); a.role('start'); a.role('stop'); states.push({ vi: a.msg(), en: a.msg('en') }); }
  const txt = (x) => JSON.stringify(x, (k, v) => (typeof v === 'string' && v.startsWith('<svg') ? H.svgWords(v, 'vi') + ' ' + H.svgWords(v, 'en') : v));
  const NEW = { 'p6tm-c1': ['0,5 giờ', '0,25 giờ', '1,5 giờ', 'nửa giờ', '30 phút', '0.5 h', '0.25 h', 'half an hour', '2,5 giờ'], 'p6tm-c2': ['đo một lượt mới', 'không nhớ', 'đo lại'], 'p6tm-p1': ['145'], 'p6tm-p2': ['9,7', '4,5 s', 'Lớn hơn thật'], 'p6tm-p3': ['24 s', 'vạch 24'], 'p6tm-p4': ['viên bi', 'marble'],
    'p6tm-p5': ['bơi', 'con quay', 'xe đồ chơi', 'xe buýt', 'trời tối'], 'p6tm-p6': ['155', '120 s'], 'p6tm-a1': ['12 s', '12 giây'], 'p6tm-a2': ['390', '360 s'], 'p6tm-a3': ['0,25', '3 giờ 15', '10 giờ 15', '0.25', 'một phần tư'] };
  const early = (extra) => { const order = [{ v: [L.summary, S.hook, S.explore, extra] }, ...S.why.blocks.map((b) => b.question || b), S.summary, ...S.practice.questions, { v: [S.apply.intro, S.apply.figure] }, ...S.apply.questions], bad = [];
    order.forEach((x, i) => (NEW[x.id] || []).forEach((t) => { if (txt(order.slice(0, i)).includes(t)) bad.push(x.id + ' ' + t); })); return bad; };
  same(Object.keys(NEW), Object.keys(H.questions(L))); same(early(states), []);
  same(early([{ vi: 'Nhớ rằng 0,5 giờ là 30 phút.' }]), ['p6tm-c1 0,5 giờ', 'p6tm-c1 30 phút'], 'negative');
  const ans = { 'p6tm-c1': /30/, 'p6tm-p1': /145/, 'p6tm-p2': /9[,.]7|trừ|subtract|dư|too high/, 'p6tm-p3': /24/, 'p6tm-p6': /155|120 \+/, 'p6tm-a1': /12/, 'p6tm-a2': /390|30 s/, 'p6tm-a3': /15/ };
  Object.values(H.questions(L)).forEach((q) => { if (!ans[q.id]) return; const f = (q.commonErrors || []).map((e) => e.feedback).concat(q.wrongFeedback || [], (q.options || []).filter((o) => !o.correct).map((o) => o.feedback)); assert.ok(f.length); f.forEach((x) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(x[l], ans[q.id], q.id))); });
  const places = {}; Object.values(Q).filter((q) => q.type === 'mcq').forEach((q) => { places[q.id] = 0; }); H.checkQuestions(L, places); H.checkBalance(L);
  S.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(H.wordCount(b.text.vi) <= 45, 'callout ' + H.wordCount(b.text.vi)); if (b.type === 'text') assert.ok(H.wordCount(b.text.vi) <= 40); });
  S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi)); ['p6tm-c1', 'p6tm-c2'].forEach((id) => assert.ok(H.wordCount(Q[id].prompt.vi) <= 35));
});

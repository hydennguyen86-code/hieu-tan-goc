'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'm5-calculator';

/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 23, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise).
 * Class "lcd-..." (a calculator screen) and "tag-..." (a price tag) keep their own point in both languages. ===== */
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
      shapes.push({ order: order, kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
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
    texts.push({ txt: txt, y: y, fs: size, l: l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, screen: cls.some(function (c) { return /^(lcd|tag)-/.test(c); }) });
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
    else if (!t.screen) { var same = t.txt.replace(/(?<![a-zà-ỹ])[ck]?m(?![a-zà-ỹ])/g, '');   // cm, m, km are the same in both languages
      assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { return s.order > back && s.p.some(function (q) { return q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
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
  bad(svg(text(200, 56, '6.5')), /no vi\/en class/);
  checkRule91Svg(svg(text(200, 56, '6.5', 'class="lcd-num" text-anchor="middle"')), 'a screen keeps its point');
  bad(svg(text(200, 17, 'ABCD')), /vertical overflow/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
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
  assert.deepEqual(seenBefore(lesson, states, skipData), allowed || []);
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
/** Sorted numbers of a text; "8 giờ 30", "08:30" and "01/01/2026", "1 Jan 2026" are the same time or date. */
function clocks(s) {
  s = s.replace(/01\/01\/2026|1 Jan 2026/g, '2026').replace(/(\d+) giờ (\d+)(?= đến|,| |$)/g, function (m, a, b) { return +b === 30 ? a + '.5' : m; }).replace(/(\d\d):(\d\d)/g, function (_, a, b) { return +b ? +a + '.5' : String(+a); });
  return numbersIn(s).sort(function (a, b) { return a - b; });
}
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

/* ================= m5-calculator ================= */
var PLACES = { 'm5ca-c1': 1, 'm5ca-c2': 2, 'm5ca-p1': 1, 'm5ca-p2': 2, 'm5ca-p3': 1, 'm5ca-a1': 2, 'm5ca-a3': 3, 'm5ca-a4': 1 };
var OPS = { '+': function (a, b) { return a + b; }, '−': function (a, b) { return a - b; }, '×': function (a, b) { return a * b; }, '÷': function (a, b) { return a / b; } };
/** The two machines, worked out here and not taken from the widget. */
function leftToRight(t) { return t.slice(1).reduce(function (r, x, i, a) { return i % 2 ? OPS[a[i - 1]](r, x) : r; }, t[0]); }
function timesFirst(t) { return new Function('return ' + t.join(' ').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'))(); }
var MACHINE = { basic: leftToRight, sci: timesFirst };
function keys(w, s) { s.split(' ').forEach(function (k) { (/^\d+$/.test(k) ? k.split('') : [k]).forEach(function (d) { w.press({ key: d }); }); }); }
function lcd(w) { var m = w.svg().match(/class="lcd-val"[^>]*>([^<]*)</); return m[1]; }
function tape(w) { return w.svg().match(/class="lcd-tape"[^>]*>([^<]*)</)[1]; }
function msg(w, l) { return w.role('msg').text(l || 'vi'); }
function strip(w, l) { return svgWords(w.svg().replace(/<text class="lcd-[^>]*>[^<]*<\/text>/g, ''), l || 'vi'); }
function mode(w, m) { w.press({ mode: m }); }
function preset(w, p) { w.press({ preset: p }); }
/** The calculation on the small line, as tokens */
function asked(w) { return tape(w).replace(/ =$/, '').split(' ').map(function (x) { return /^\d/.test(x) ? Number(x) : x; }); }
function guessRow(w) { return w.buttons().filter(function (b) { return b.getAttribute('data-guess') !== null; }); }
function offered(w) { return guessRow(w).map(function (b) { return numbersIn(b.text('vi'))[0]; }); }
function rightPlace(w, m) { return offered(w).indexOf(MACHINE[m](asked(w))); }
function guess(w, i) { assert.ok(w.shown(guessRow(w)[i])); guessRow(w)[i].dispatch('click'); }
function next(w) { assert.ok(w.shown(w.role('next'))); w.role('next').dispatch('click'); }

test('model: both machines, DEL, screen and Vietnamese writing, estimate, remainder', function () {
  var M = mount().model;
  [[5, '+', 3, '×', 4], [150, '+', 25, '×', 8], [6, '+', 2, '×', 5], [2, '+', 5, '×', 4], [10, '+', 6, '×', 7], [20, '−', 8, '÷', 4, '+', 3], [6, '÷', 3, '×', 5, '−', 1]].forEach(function (t) {
    assert.equal(M.evalBasic(t), leftToRight(t), t.join(' ')); assert.equal(M.evalSci(t), timesFirst(t), t.join(' '));
  });
  assert.deepEqual([M.evalBasic([5, '+', 3, '×', 4]), M.evalSci([5, '+', 3, '×', 4]), M.evalBasic([150, '+', 25, '×', 8]), M.evalSci([150, '+', 25, '×', 8])], [32, 17, 1400, 350]);
  assert.deepEqual(['300', '30', '3', ''].map(M.backspace), ['30', '3', '0', '0']);
  [[3.4, '3.4', '3,4'], [462000, '462000', '462 000'], [9 / 4, '2.25', '2,25'], [14.5, '14.5', '14,5'], [145, '145', '145'], [5320000, '5320000', '5 320 000'], [143 / 8, '17.875', '17,875'], [0, '0', '0'], [1234.5, '1234.5', '1 234,5']].forEach(function (c) {
    assert.equal(M.formatScreen(c[0]), c[1]); assert.equal(M.formatVi(c[0]), c[2]); assert.equal(M.isRounded(c[0]), false);
  });
  assert.equal(M.formatEn(1234.5), '1 234.5');
  assert.equal(M.formatScreen(10 / 3), '3.3333333'); assert.equal(M.isRounded(10 / 3), true);
  assert.equal(M.formatScreen(99999999), '99999999'); assert.equal(M.formatScreen(1e8), 'E'); assert.equal(M.formatScreen(99999999.9), 'E'); assert.equal(M.formatScreen(NaN), 'E'); assert.equal(M.formatScreen(Infinity), 'E');
  [[360, 300, true], [3600, 300, false], [928, 900, true], [9280, 900, false], [819, 800, true], [9880, 1000, false], [306, 300, true], [2650, 7000, false], [5320000, 600000, false], [12000, 850000, false], [462000, 400000, true], [264000, 400000, false], [50, 48000, false]].forEach(function (c) { assert.equal(M.isNearEstimate(c[0], c[1]), c[2], c.join(' / ')); });
  [[22, 5, 4, 2, '4.4'], [25, 4, 6, 1, '6.25'], [143, 8, 17, 7, '17.875'], [23, 4, 5, 3, '5.75']].forEach(function (c) { assert.deepEqual(Object.assign({}, M.remainderFromCalc(c[0], c[1])), { quotient: c[2], remainder: c[3], screen: c[4] }); });
});

test('machine: AC, C, DEL, running total, a second operation key, 8 digits and E, on both machines', function () {
  /* keys pressed after AC -> big number on a four-function machine, on a scientific one, small line */
  [
    ['5 +', '5', '5', '5 +'], ['5 + 3', '3', '3', '5 + 3'], ['5 + 3 ×', '8', '3', '5 + 3 ×'], ['5 + 3 × 4 =', '32', '17', '5 + 3 × 4 ='], ['5 + 3 −', '8', '8', '5 + 3 −'],
    ['2 × 3 ×', '6', '6', '2 × 3 ×'], ['9 − 2 × 3 ×', '21', '6', '9 − 2 × 3 ×'], ['9 − 2 × 3 +', '21', '3', '9 − 2 × 3 +'],
    ['5 + × 3 =', '15', '15', '5 × 3 ='], ['5 × + 3 =', '8', '8', '5 + 3 ='],
    ['485 + 239 C', '0', '0', '485 +'], ['485 + 239 C 230 =', '715', '715', '485 + 230 ='], ['485 + 239 DEL', '23', '23', '485 + 23'], ['485 + 239 DEL 0 =', '715', '715', '485 + 230 ='],
    ['485 + 239 AC', '0', '0', '0'], ['485 + 239 AC 230 =', '230', '230', '230 ='], ['485 + 239 C 0 =', '485', '485', '485 + 0 ='], ['5 + 3 C × 2 =', '10', '10', '5 × 2 ='],
    ['58 DEL', '5', '5', '5'], ['58 DEL DEL', '0', '0', '0'], ['58 DEL DEL DEL', '0', '0', '0'], ['58 C', '0', '0', '0'], ['5 + DEL', '5', '5', '5 +'], ['5 + 3 = DEL', '8', '8', '5 + 3 ='], ['5 + 3 = C', '0', '0', '0'],
    ['5 + =', '5', '5', '5 +'], ['5 + 3 = × 2 =', '16', '16', '8 × 2 ='], ['5 + 3 = 7', '7', '7', '7'], ['0 0 7', '7', '7', '7'], ['9 ÷ 4 =', '2.25', '2.25', '9 ÷ 4 ='], ['10 ÷ 3 =', '3.3333333', '3.3333333', '10 ÷ 3 ='],
    ['123456789', '12345678', '12345678', '12345678'], ['99999999 × 2 =', 'E', 'E', '99999999 × 2 ='], ['8 ÷ 0 =', 'E', 'E', '8 ÷ 0 ='], ['8 ÷ 0 = 5', 'E', 'E', '8 ÷ 0 ='], ['8 ÷ 0 = C 2 =', '4', '4', '8 ÷ 2 ='], ['8 ÷ 0 = AC 2', '2', '2', '2'], ['5 − 8 =', '-3', '-3', '5 − 8 =']
  ].forEach(function (c) {
    ['basic', 'sci'].forEach(function (m, i) {
      var w = mount(); mode(w, m); keys(w, 'AC ' + c[0]);
      assert.equal(lcd(w), c[1 + i], m + ': ' + c[0]); assert.equal(tape(w), c[3], m + ' line: ' + c[0]);
      assert.doesNotMatch(w.says('vi') + w.says('en'), /NaN|undefined|null|Infinity/, c[0]);
    });
  });
  var w = mount(); keys(w, 'AC 99999999 × 2 ×'); assert.equal(lcd(w), 'E'); keys(w, 'C 1 ='); assert.equal(lcd(w), '99999999', 'C wipes the last number and the calculation goes on');
  var v = mount(); keys(v, 'AC 5 + 3 × 4 ='); mode(v, 'sci'); assert.equal(lcd(v), '17', 'the same keys on the other machine'); mode(v, 'basic'); assert.equal(lcd(v), '32');
  var r = mount(); keys(r, 'AC 10 ÷ 4 = + 1 ='); assert.equal(lcd(r), '3.5'); assert.match(msg(r), /Màn hình ghi 3\.5\. Con viết ra vở là 3,5\./); assert.doesNotMatch(msg(r, 'en'), /\d,\d/);
});

test('widget: opening shows 12 × 300, nothing done, no result given away', function () {
  var w = mount(); assert.deepEqual(w.calls, []); assert.equal(lcd(w), '300'); assert.equal(tape(w), '12 × 300');
  assert.doesNotMatch(w.says('vi') + w.says('en') + strip(w), /360/); assert.match(strip(w), /10 × 30 = 300/); assert.match(msg(w), /Định tính 12 × 30/);
  assert.ok(!w.shown(guessRow(w)[0]) && !w.shown(w.role('next')));
});

test('widget: each task played by its text; every way of fixing the number counts', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.match(tasks[0].text.vi, /12 × 30.*bấm \*\*=\*\*/);
  ['DEL =', 'C 30 =', 'AC 12 × 30 =', 'AC 30 × 12 =', 'DEL DEL DEL 30 =', '= AC 12 × 30 ='].forEach(function (s) { var x = mount(); keys(x, s); assert.deepEqual(x.calls, ['t-fix-del'], s); assert.equal(lcd(x), '360'); });
  ['=', 'DEL DEL =', 'AC 360 =', 'AC 12 + 30 =', 'DEL'].forEach(function (s) { var x = mount(); keys(x, s); assert.deepEqual(x.calls, [], s); });
  keys(w, 'DEL ='); assert.deepEqual(w.calls, ['t-fix-del']); assert.match(msg(w), /360 gần với ước lượng 300/);
  assert.ok(w.buttons().some(function (b) { return tasks[1].text.vi.includes('**' + b.text('vi') + '**') && tasks[1].text.en.includes('**' + b.text('en') + '**'); }), 'the task names a real button');
  preset(w, 'guess'); assert.equal(lcd(w), '?'); assert.deepEqual(offered(w), [17, 32, 12]); guess(w, rightPlace(w, 'basic')); assert.equal(lcd(w), '32'); assert.deepEqual(w.calls, ['t-fix-del'], 'one machine is not enough');
  mode(w, 'sci'); assert.equal(lcd(w), '?'); assert.deepEqual(offered(w), [17, 12, 32]); guess(w, rightPlace(w, 'sci')); assert.equal(lcd(w), '17'); assert.deepEqual(w.calls, ['t-fix-del', 't-switch-mode']);
  assert.match(msg(w), /Kết quả đúng theo thứ tự phép tính là bao nhiêu\?$/);
  assert.match(tasks[2].text.vi, /tự nhập một phép tính bất kì.*\*\*AC\*\*/); keys(w, '7 + 8 AC'); assert.equal(lcd(w), '0'); assert.equal(tape(w), '0');
  assert.deepEqual(w.calls.slice().sort(), tasks.map(function (t) { return t.id; }).sort());
});

test('widget: AC counts after a calculation the child typed, never at opening', function () {
  ['AC', 'AC AC', 'DEL = AC', 'DEL AC', 'C 30 AC', 'C 30 = AC', 'AC 5 AC', 'AC 5 + AC', 'AC + AC', 'AC 58 = AC'].forEach(function (s) { var w = mount(); keys(w, s); assert.ok(!w.calls.includes('t-clear-ac'), s); });
  var g = mount(); preset(g, 'guess'); guess(g, 1); keys(g, 'AC'); assert.deepEqual(g.calls, [], 'a guessed calculation is not typed');
  ['AC 12 × 30 = AC', 'AC 12 × 30 AC', 'AC 5 + 3 AC', 'AC 9 ÷ 4 = AC', 'AC 5 + 3 × AC', 'AC 5 + 3 = 7 AC', 'AC 8 ÷ 0 = AC', 'DEL = + 5 AC'].forEach(function (s) { var w = mount(); keys(w, s); assert.ok(w.calls.includes('t-clear-ac'), s); });
  var w = mount(); keys(w, 'AC 12 × 30 = AC'); assert.deepEqual(w.calls, ['t-fix-del', 't-clear-ac']);
  var x = mount(); keys(x, 'AC'); assert.match(msg(x), /nhập một phép tính/);
  var bad = mount(function (s) { return s.replace("if (typed === 3) ctx.done('t-clear-ac');", "ctx.done('t-clear-ac');"); }); keys(bad, 'AC'); assert.deepEqual(bad.calls, ['t-clear-ac'], 'negative: the old rule would pass at opening');
});

test('widget: only the first guess counts; a wrong one brings another calculation', function () {
  var w = mount(); preset(w, 'guess'); guess(w, 0); assert.equal(msg(w), 'Con đoán 17, nhưng máy hiện 32. Con xem máy đã làm phép nào trước, rồi thử phép tính khác.'); assert.equal(lcd(w), '32');
  guess(w, 1); assert.match(msg(w), /Con đoán 17/, 'a second press does nothing'); preset(w, 'guess'); assert.notEqual(asked(w).join(' '), '5 + 3 × 4', 'it does not come back');
  guess(w, rightPlace(w, 'basic')); assert.match(msg(w), /^Đúng rồi! Giờ con đổi sang loại máy kia/); mode(w, 'sci'); guess(w, rightPlace(w, 'sci')); assert.deepEqual(w.calls, ['t-switch-mode']);
  /* pressing the buttons in turn, in every order, on both machines */
  [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].forEach(function (o) {
    var x = mount(), lucky = []; preset(x, 'guess');
    ['basic', 'sci'].forEach(function (m) { mode(x, m); if (o[0] === rightPlace(x, m)) lucky.push(m); o.forEach(function (i) { guess(x, i); }); });
    assert.deepEqual(x.calls, [], 'order ' + o + ' (first press right on: ' + lucky + ')'); assert.ok(lucky.length < 2);
    /* the same, going round again and again: a machine is won only by a right first press */
    var y = mount(), ok = {}, n = 0; preset(y, 'guess');
    for (var k = 0; k < 6; k++) ['basic', 'sci'].forEach(function (m) { mode(y, m); if (!y.shown(guessRow(y)[0]) || lcd(y) !== '?') next(y); if (o[n % 3] === rightPlace(y, m)) ok[m] = 1; guess(y, o[n % 3]); n++; assert.equal(y.calls.length > 0, !!(ok.basic && ok.sci)); });
  });
  /* the first right number stands elsewhere on the two machines and in calculations in a row; no calculation runs out */
  var M = w.model;
  for (var k = 0; k < 40; k++) {
    var t = Array.from(M.guessTokens(k)); assert.ok(t[0] > 1 && t[2] > 1 && t[4] > 1 && t[0] < 10 && t[2] < 10 && t[4] < 10);
    ['basic', 'sci'].forEach(function (m) { var c = Array.from(M.guessChoices(m, k)); assert.equal(new Set(c).size, 3); assert.ok(c.includes(MACHINE[m](t)) && c.includes(t[2] * t[4])); assert.notEqual(c.indexOf(MACHINE[m](t)), Array.from(M.guessChoices(m, k + 1)).indexOf(MACHINE[m](Array.from(M.guessTokens(k + 1))))); });
    assert.notEqual(Array.from(M.guessChoices('basic', k)).indexOf(leftToRight(t)), Array.from(M.guessChoices('sci', k)).indexOf(timesFirst(t)));
  }
  /* letting the machine work it out first uses that calculation up */
  var z = mount(); keys(z, 'AC 5 + 3 × 4 ='); preset(z, 'guess'); assert.notEqual(asked(z).join(' '), '5 + 3 × 4'); mode(z, 'sci'); assert.equal(asked(z).join(' '), '5 + 3 × 4');
  var loose = mount(function (s) { return s.replace('if (guess[m] != null) return;', ''); }); preset(loose, 'guess'); [0, 1, 2].forEach(function (i) { guess(loose, i); }); mode(loose, 'sci'); [0, 1, 2].forEach(function (i) { guess(loose, i); }); assert.deepEqual(loose.calls, ['t-switch-mode'], 'negative: without the rule the sweep finishes the task');
});

/** Every main screen, with what was pressed */
function eachState(visit) {
  function go(name, acts) { var w = mount(); visit(w, name + ' 0'); acts.forEach(function (a, i) { a(w); visit(w, name + ' ' + (i + 1)); }); }
  function K(s) { return function (w) { keys(w, s); }; }
  go('fix', [K('='), K('C'), K('AC')]); go('fix2', [K('DEL'), K('DEL'), K('='), K('AC')]); go('fix3', [K('DEL'), K('='), K('+'), K('8'), K('=')]);
  go('free', ['AC', '12345678', '×', '99', '=', 'C', 'AC', '7', '÷', '=', '4', '=', '−', '7', '=', 'AC', '10 ÷ 3', '=', 'AC', '8 ÷ 0 =', '8', 'AC', '12345678 + 12345678 + 12345678', '='].map(K));
  ['basic', 'sci'].forEach(function (m) { [0, 1, 2].forEach(function (i) { go(m + i, [function (w) { mode(w, m); }, function (w) { preset(w, 'guess'); }, K('5'), function (w) { guess(w, i); }, K('='), next, function (w) { guess(w, i); }, function (w) { mode(w, m === 'sci' ? 'basic' : 'sci'); }, function (w) { guess(w, rightPlace(w, m === 'sci' ? 'basic' : 'sci')); }, K('C')]); }); });
}
function states() { var out = []; eachState(function (w) { out.push({ vi: w.says('vi') + ' | ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + svgWords(w.svg(), 'en') }); }); return out; }

test('widget: the estimate judges only a try at 12 × 30 and never gives away the next turn; rule 91 in every state', function () {
  var n = 0, judged = 0;
  eachState(function (w, name) {
    n++; checkRule91Svg(w.svg(), name);
    ['vi', 'en'].forEach(function (l) {
      var m = msg(w, l), s = strip(w, l); assert.ok(wordCount(m) <= 35, name + ': ' + m);
      if (/ước lượng 300|estimate 300/.test(m)) { judged++; assert.match(tape(w), /^12 × \d+ =$/, name); assert.equal(/gần|is close/.test(m), Math.abs(Number(lcd(w)) - 300) <= 75, name + ': ' + m); }
      if (lcd(w) !== '360') assert.doesNotMatch(s + ' ' + m, /(?<!\d)360(?!\d)/, name + ': the right product only after it is on the screen');
      if (w.shown(guessRow(w)[0])) {
        var t = asked(w), other = /máy bốn|4-function/i.test(w.role('readout').text(l)) ? timesFirst(t) : leftToRight(t), said = numbersIn(m.replace(t.join(' '), '')).concat(numbersIn(s));
        if (lcd(w) === '?') assert.deepEqual(said, [], name + ': nothing before the guess'); else assert.ok(!said.includes(other) || said.includes(other) && new RegExp('(đoán|guessed) ' + other + '\\b').test(m), name + ': the other machine is not given away: ' + m);
        assert.doesNotMatch(s + m, /ước lượng|estimate/i, name);
      }
    });
  });
  assert.ok(n > 80 && judged >= 6);
  var w = mount(); preset(w, 'guess'); assert.equal(strip(w), 'Con đoán trước nhé'); keys(w, '5'); assert.match(msg(w), /chọn một số đoán trước/);
});

test('widget: real event names, pressed states, button groups, key labels', function () {
  var w = mount(); assert.equal(w.root.all(function (e) { return (e.className || '').split(' ').includes('wk-seg'); }).length, 3);
  assert.equal(w.press({ mode: 'sci' }).getAttribute('aria-pressed'), 'true'); assert.equal(w.press({ mode: 'basic' }).getAttribute('aria-pressed'), 'true');
  assert.deepEqual(w.buttons().filter(function (b) { return b.getAttribute('data-key'); }).map(function (b) { return b.text('vi'); }).join(' '), 'AC C DEL ÷ 7 8 9 × 4 5 6 − 1 2 3 + 0 =');
  var same = w.buttons()[0]; mode(w, 'sci'); preset(w, 'guess'); assert.equal(w.buttons()[0], same, 'buttons are not rebuilt, the keyboard keeps its place');
  var dead = mount(function (s) { return s.replace(/onclick: onclick/, 'onClick: onclick'); }); keys(dead, 'DEL ='); assert.deepEqual(dead.calls, [], 'negative: a wrong event name is noticed');
});

test('figures: bars to scale, keys and numbers as in the text, rule 91 with a negative case for each defect', function () {
  var S = readLesson().steps, ch = S.why.blocks.filter(function (b) { return b.type === 'chain'; });
  function one(svg, cls) { var m = svg.match(new RegExp('<rect class="' + cls + '"[^>]*>')); return num(m[0], 'width'); }
  assert.ok(Math.abs(one(ch[1].items[0].svg, 'err-bar') / one(ch[1].items[0].svg, 'est-bar') - 9280 / 900) < 0.01);
  assert.equal((S.summary.figure.svg.match(/class="sum-tile"/g) || []).length, 4);
  ['AC', 'C', 'DEL'].forEach(function (k) { assert.ok(ch[0].items[0].svg.includes('class="key-' + k + '"')); }); assert.doesNotMatch(ch[0].items[0].svg, /AC \/ C/);
  assert.match(svgWords(ch[0].items[2].svg, 'vi'), /6\.5.*6,5/); assert.match(svgWords(S.practice.questions[2].figure.svg, 'vi'), /12\.500 · đồng · 12\.500 × 4 · 50/);
  rule91Negatives();
  var figs = allSvgs(readLesson()); assert.ok(figs.length >= 12);
  figs.forEach(function (f) { assert.match(f[1], /viewBox="0 0 400 /); checkRule91Svg(f[1], f[0]); });
  assert.throws(function () { checkRule91Svg('<svg viewBox="0 0 400 100"><text x="360" y="50" text-anchor="middle" font-size="23">Quá dài ở mép phải</text></svg>', 'neg'); });
  /* rule 92: no lesson id in the texts */
  scenes(readLesson(), [], 'vi').concat(scenes(readLesson(), [], 'en')).forEach(function (s) { assert.doesNotMatch(s.text, /\b[a-z]\d-[a-z0-9-]+\b/, s.name); });
});

test('every answer matches independent calculations and the lesson structure is valid', function () {
  var lesson = readLesson(), S = lesson.steps, KL = load({ lessons: [ID] }).KL;
  var Q = checkQuestions(lesson, PLACES);
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2); assert.equal(S.hook.answer, 3); assert.equal(Object.keys(Q).length, 10);
  assert.ok(Object.keys(Q).every(function (k) { return Q[k].type !== 'open'; }));
  assert.equal(28 * 19000, 532000);
  assert.match(right(Q['m5ca-c1'], 'vi'), /^Bấm C .*230$/); assert.match(Q['m5ca-c1'].prompt.vi, /AC xoá hết, C xoá số đang gõ/);
  /* c1 played on the lesson's own machine: only the marked option gives 485 + 230 */
  ['AC 230', 'C 230', 'C 0', '0'].forEach(function (k, i) { var w = mount(); keys(w, 'AC 485 + 239 ' + k + ' ='); assert.equal(Number(lcd(w)) === 485 + 230, i === PLACES['m5ca-c1'], k); });
  assert.match(right(Q['m5ca-c2'], 'vi'), new RegExp('dư đúng là ' + (25 % 4) + '$'));
  assert.equal(42 * 11000, 462000); assert.equal(24 * 11000, 264000); assert.ok(42 * 11000 > 40 * 10000 && 24 * 11000 < 400000); assert.match(right(Q['m5ca-p1'], 'vi'), /^Lần sau.*lớn hơn 400 000/); assert.match(Q['m5ca-p1'].prompt.vi, /264000 rồi 462000/);
  assert.equal(leftToRight([150, '+', 25, '×', 8]), 1400); assert.equal(timesFirst([150, '+', 25, '×', 8]), 350); assert.match(right(Q['m5ca-p2'], 'vi'), /1400 \(sai\); bấm 25 × 8/);
  assert.equal(Q['m5ca-p3'].kind, 'connect'); assert.equal(Number('12.500') * 4, 50); assert.equal(12500 * 4, 50000); assert.equal(1250 * 4, 5000); assert.match(right(Q['m5ca-p3'], 'vi'), /12,5 đồng/); assert.match(right(Q['m5ca-p3'], 'en'), /12\.5 dong/);
  assert.equal(Q['m5ca-p4'].type, 'classify'); assert.equal(Q['m5ca-p4'].items.length, 4);
  Q['m5ca-p4'].items.forEach(function (it) { var m = it.text.vi.replace(/(\d) (?=\d{3})/g, '$1').match(/^(\d+) (.) (\d+) → máy hiện (\d+)$/); assert.equal(OPS[m[2]](+m[1], +m[3]) === +m[4], it.bucket === 'ok', it.text.vi); });
  assert.equal(102000 / 12, 8500); assert.equal(126000 / 15, 8400); assert.match(right(Q['m5ca-a1'], 'vi'), /^Gói B.*8 400 đ so với 8 500/); assert.equal(126000 - 102000, 24000);
  assert.equal(Q['m5ca-a2'].answer, 143 - 17 * 8); assert.equal(Q['m5ca-a2'].answer, 7); assert.equal(143 / 8, 17.875);
  assert.equal(432000 - 420000, 12000); assert.equal(432000 + 420000, 852000); assert.match(right(Q['m5ca-a3'], 'vi'), /dấu trừ/);
  assert.equal(9 / 4 * 100, 225); assert.match(right(Q['m5ca-a4'], 'vi'), /^2 m 25 cm/);
  assert.equal(10 + 6 * 7, 52); assert.equal((10 + 6) * 7, 112); assert.match(S.review.cards[4].back.vi, /112.*52/);
  assert.deepEqual(S.summary.links.map(function (l) { return l.lesson; }), ['m5-decimals', 'm4-compare-round', 'm3-expressions']);
  checkBalance(lesson);
});

test('key names: AC clears all, C or CE the number being typed, DEL one digit, and other machines may differ', function () {
  var S = readLesson().steps, src = fs.readFileSync(path.join(load({ manifest: false }).ROOT, 'lessons', ID, 'lesson.js'), 'utf8').split('(function')[0];
  assert.match(src, /774432_an_ml_01\.pdf/); assert.match(src, /fx-82AU PLUS, SA0904-A/);
  ['vi', 'en'].forEach(function (l) {
    var all = scenes(readLesson(), [], l).map(function (s) { return s.text; }).join(' ') + wordsIn(S.review, l);
    assert.doesNotMatch(all, /AC (?:\/|hoặc|or) C\b|DEL xoá số cuối|DEL clears (?:the )?last/, l);
  });
  assert.match(S.why.blocks.filter(function (b) { return b.type === 'callout'; })[1].text.vi, /^Máy khác có thể khác/); assert.match(S.why.blocks.filter(function (b) { return b.kind === 'myth'; })[0].text.vi, /Nhiều máy bốn phép.*thường.*Con thử trên máy của con/);
});

/** Wrong answers must not print the right one. */
function checkNoLeak(lesson) {
  var Q = questions(lesson), KEY = { 'm5ca-c1': /gõ lại số? ?230|type 230 again/, 'm5ca-c2': /(dư|remainder|còn|is|=) ?1(?!\d)|24(?!\d)/, 'm5ca-p1': /lần sau|the second|462000/, 'm5ca-p2': /1400|25 × 8 = trước/, 'm5ca-p3': /12[.,]5(?!00)|thập phân|decimal|50000/, 'm5ca-a1': /gói b (rẻ|thật)|pack b (is|wins)|8[ .]?400|8[ .]?000|rẻ hơn/, 'm5ca-a2': /(?<![\d.])7(?!\d)|143 − 136|136 from 143/, 'm5ca-a3': /dấu trừ|minus|852/, 'm5ca-a4': /25 cm/ };
  Object.keys(KEY).forEach(function (id) {
    var q = Q[id], all = (q.options || []).filter(function (o) { return !o.correct; }).map(function (o) { return o.feedback; }).concat((q.commonErrors || []).map(function (c) { return c.feedback; }), q.wrongFeedback || [], q.figure ? [q.figure.alt, { vi: svgWords(q.figure.svg, 'vi'), en: svgWords(q.figure.svg, 'en') }] : []);
    assert.ok(all.length >= 3, id);
    all.forEach(function (f) { ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(plain(f[l]), KEY[id], id + ' ' + l + ' prints its answer: ' + f[l]); }); });
  });
}
test('no feedback for a wrong answer, picture or alt prints the answer', function () {
  checkNoLeak(readLesson());
  var bad = readLesson(); questions(bad)['m5ca-a2'].wrongFeedback.vi += ' Lấy 143 − 136.'; assert.throws(function () { checkNoLeak(bad); }, /prints its answer/);
  bad = readLesson(); questions(bad)['m5ca-a4'].options[0].feedback.en += ' So it is 25 cm.'; assert.throws(function () { checkNoLeak(bad); }, /prints its answer/);
});

test('no question repeats what the pupil has just read', function () {
  checkSeenBefore(readLesson(), states(), 'm5ca-p2');
  /* p4 must not name the wrong key that a3 asks for */
  assert.doesNotMatch(wordsIn(questions(readLesson())['m5ca-p4'], 'vi') + wordsIn(questions(readLesson())['m5ca-p4'], 'en'), /dấu trừ|nhầm dấu|minus|wrong sign/);
});

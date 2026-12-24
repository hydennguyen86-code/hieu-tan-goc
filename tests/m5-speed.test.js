'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'm5-speed';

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

/* ================= m5-speed ================= */
var PLACES = { 'check-speed': 0, double: 0, units: 0, time: 0, hours: 0, 'm5-sp-whatif-less-time': 0, meet: 0, catch: 0, 'm5-sp-apply-compare': 0 };
var FAST = 15, SLOW = 10;
/** Distance between the bikes, worked out here and not taken from the widget. */
function apart(dir, hours, start) { return dir === 'meet' ? start - (FAST + SLOW) * hours : start - (FAST - SLOW) * hours; }
function msg(w, l) { return w.role('msg').text(l || 'vi'); }
function start(w) { return Number(w.role('given').text('vi').match(/cách nhau (\d+) km/)[1]); }
function set(w, dir, hours) { w.press({ dir: dir }); w.press({ hours: String(hours) }); }
function on(w, name) { return w.buttons().filter(function (b) { return b.getAttribute('data-' + name) !== null && b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.getAttribute('data-' + name); })[0]; }
function guessRow(w) { return w.buttons().filter(function (b) { return b.getAttribute('data-guess') !== null; }); }
function offered(w, l) { return guessRow(w).map(function (b) { return numbersIn(b.text(l || 'vi'))[0]; }); }
function rightPlace(w) { return offered(w).indexOf(apart(on(w, 'dir'), Number(on(w, 'hours')), start(w))); }
function guess(w, i) { assert.ok(w.shown(guessRow(w)[i])); guessRow(w)[i].dispatch('click'); }
function next(w) { assert.ok(w.shown(w.role('next'))); w.role('next').dispatch('click'); }
function bikes(w) { return Array.from(w.svg().matchAll(/<g class="bike-icon" transform="translate\(([\d.]+) [\d.]+\) scale\((-?1) 1\)">/g), function (m) { return [Number(m[1]), Number(m[2])]; }); }

test('model: the distance shrinks by the sum or by the difference of the speeds; metres per minute', function () {
  var M = mount().model;
  assert.deepEqual([M.FAST_V, M.SLOW_V, M.START_GAP], [FAST, SLOW, 65]);
  [0, 1, 2].forEach(function (h) { M.GAPS.concat(60).forEach(function (g) {
    assert.equal(M.state(h, false, g).gap, apart('meet', h, g)); assert.equal(M.state(h, true, g).gap, apart('follow', h, g));
    assert.equal(M.state(h, false, g).fast, FAST * h); assert.equal(M.state(h, false, g).slow, g - SLOW * h); assert.equal(M.state(h, true, g).slow, g + SLOW * h);
  }); });
  [[12, 200], [3, 50], [6, 100], [15, 250]].forEach(function (c) { assert.equal(M.metresPerMinute(c[0]), c[1]); });
  Array.from(M.GAPS).forEach(function (g) { assert.ok(g + 2 * SLOW <= 100 && apart('meet', 2, g) > 0, 'both bikes stay on the road and do not pass each other'); });
});

test('widget: opening is neutral; a choice alone finishes nothing; the picture is to scale before and after the guess', function () {
  var w = mount(), M = w.model; assert.deepEqual(w.calls, []);
  assert.ok(!w.shown(guessRow(w)[0]) && !w.shown(w.role('next'))); assert.match(msg(w), /xuất phát cùng lúc từ hai nơi/); assert.equal(on(w, 'hours'), '0');
  assert.match(svgWords(w.svg(), 'vi'), /Lúc đầu cách nhau: 65 km/);
  [['meet', 1], ['meet', 2], ['follow', 1], ['follow', 2]].forEach(function (c) {
    var x = mount(); set(x, c[0], c[1]); assert.deepEqual(x.calls, [], c + ' alone');
    var a = apart(c[0], c[1], start(x)), seen = msg(x) + msg(x, 'en') + svgWords(x.svg(), 'vi') + svgWords(x.svg(), 'en');
    assert.ok(!numbersIn(seen).filter(function (n) { return n % 20; }).includes(a), c + ' does not show ' + a + ' before the guess'); assert.match(seen, /\? km/);
    var px = M.kmToX(1) - M.kmToX(0), p = bikes(x); assert.equal(p.length, 2);
    assert.ok(Math.abs((p[1][0] - p[0][0]) / px - start(x)) < 0.05, 'at the start'); assert.doesNotMatch(x.svg(), /class="trail/);
    assert.deepEqual(p.map(function (b) { return b[1]; }), [1, c[0] === 'meet' ? -1 : 1], 'each bike faces the way it goes');
    guess(x, rightPlace(x)); p = bikes(x); assert.ok(Math.abs((p[1][0] - p[0][0]) / px - a) < 0.05, 'after ' + c); assert.match(svgWords(x.svg(), 'en'), new RegExp('Apart: ' + a + ' km'));
    var tr = Array.from(x.svg().matchAll(/<line class="trail-(\w+)" x1="([\d.]+)"[^>]*x2="([\d.]+)"/g), function (m) { return [m[1], (m[3] - m[2]) / px]; });
    assert.deepEqual(tr.map(function (t) { return t[0]; }), ['blue', 'orange']); assert.ok(Math.abs(tr[0][1] - FAST * c[1]) < 0.05 && Math.abs(tr[1][1] - (c[0] === 'meet' ? -1 : 1) * SLOW * c[1]) < 0.05, 'the coloured ways are as long as the bikes rode');
    assert.deepEqual(x.calls, c[0] === 'follow' ? ['follow'] : c[1] === 2 ? ['longer'] : []);
    assert.match(msg(x), /^Đúng rồi!.*xuất phát cùng lúc, đường thẳng, đi đều/);
  });
  var ticks = Array.from(w.svg().matchAll(/class="km-tick" x1="([\d.]+)"/g), function (m) { return Number(m[1]); }), nums = Array.from(w.svg().matchAll(/<text x="([\d.]+)" y="144"[^>]*>(\d+)</g), function (m) { return [Number(m[1]), Number(m[2])]; });
  assert.equal(ticks.length, 6); nums.forEach(function (n, i) { assert.equal(n[1], i * 20); assert.ok(Math.abs(n[0] - ticks[i]) < 0.01 && Math.abs(ticks[i] - M.kmToX(i * 20)) < 0.1); });
  assert.match(svgWords(w.svg(), 'en'), /Scale unit: km/);
});

test('widget: the two tasks played by their text, in both languages', function () {
  var w = mount(), tasks = readLesson().steps.explore.tasks;
  function named(t) { return w.buttons().filter(function (b) { return t.text.vi.includes('**' + b.text('vi') + '**') || t.text.vi.includes('**' + b.text('vi').toLowerCase() + '**'); }).map(function (b) { return b.text('en'); }); }
  var a = named(tasks[0]); assert.deepEqual(a, ['2 h', 'Towards each other']); a.forEach(function (e) { assert.ok(tasks[0].text.en.toLowerCase().includes('**' + e.toLowerCase() + '**')); });
  assert.deepEqual(named(tasks[1]), ['Following']);
  set(w, 'meet', 2); guess(w, rightPlace(w)); assert.deepEqual(w.calls, ['longer']);
  w.press({ dir: 'follow' }); w.press({ hours: '1' }); guess(w, rightPlace(w)); assert.deepEqual(w.calls, ['longer', 'follow']);
  assert.deepEqual(w.calls, tasks.map(function (t) { return t.id; }));
});

test('widget: only the first guess counts; after a wrong one the same choice starts from another distance', function () {
  var w = mount(); set(w, 'meet', 2); var g = start(w), a = apart('meet', 2, g), r = rightPlace(w), wrong = (r + 1) % 3, said = offered(w)[wrong];
  guess(w, wrong); assert.equal(msg(w), 'Con đoán ' + said + ' km, nhưng hai xe cách nhau ' + a + ' km. Con xem mỗi xe đi được bao xa, về phía nào, rồi thử khoảng cách khác.');
  guess(w, r); assert.match(msg(w), /^Con đoán/, 'a second press does nothing'); assert.deepEqual(w.calls, []);
  w.press({ hours: '2' }); assert.notEqual(start(w), g, 'pressing the same hour again brings another distance'); guess(w, rightPlace(w)); assert.deepEqual(w.calls, ['longer']);
  var b = mount(); set(b, 'meet', 2); guess(b, (rightPlace(b) + 1) % 3); b.press({ dir: 'follow' }); b.press({ dir: 'meet' }); assert.notEqual(start(b), 65, 'coming back from another direction does too');
  [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].forEach(function (o) {
    [['meet', 1], ['meet', 2], ['follow', 1], ['follow', 2]].forEach(function (c) {
      var x = mount(); set(x, c[0], c[1]); var lucky = o[0] === rightPlace(x); o.forEach(function (i) { guess(x, i); });
      assert.equal(x.calls.length > 0, lucky && !(c[0] === 'meet' && c[1] === 1), c + ' order ' + o);
      /* going on with the next distance each time: done only from a case whose first press was right */
      var y = mount(), won = false; set(y, c[0], c[1]); for (var k = 0; k < 9; k++) { if (o[k % 3] === rightPlace(y)) won = true; guess(y, o[k % 3]); guess(y, o[(k + 1) % 3]); assert.equal(y.calls.length > 0, won && !(c[0] === 'meet' && c[1] === 1)); next(y); }
    });
  });
  var loose = mount(function (s) { return s.replace('if (!hours || guess != null) return;', 'if (!hours) return;'); }); set(loose, 'meet', 2); [0, 1, 2].forEach(function (i) { guess(loose, i); }); assert.deepEqual(loose.calls, ['longer'], 'negative: without the rule the sweep finishes the task');
});

test('widget: three different choices, the right one at changing places; real event names and pressed states', function () {
  var M = mount().model, first = {};
  [false, true].forEach(function (f) { [1, 2].forEach(function (h) { for (var k = 0; k < 10; k++) {
    var g = M.GAPS[k % M.GAPS.length], c = Array.from(M.guessChoices(h, f, k)), i = c.indexOf(apart(f ? 'follow' : 'meet', h, g));
    assert.equal(new Set(c).size, 3); assert.ok(i >= 0); if (k) assert.notEqual(i, first.p); else first['' + f + h] = i; first.p = i;
  } }); });
  assert.equal(new Set([first.false1, first.false2, first.true1, first.true2]).size, 3, 'no place is always right at first');
  var w = mount(); assert.equal(w.root.all(function (e) { return (e.className || '').split(' ').includes('wk-seg'); }).length, 3);
  assert.equal(w.press({ hours: '1' }).getAttribute('aria-pressed'), 'true'); assert.equal(w.press({ dir: 'follow' }).getAttribute('aria-pressed'), 'true');
  var b = w.buttons()[0]; w.press({ hours: '2' }); assert.equal(w.buttons()[0], b, 'buttons are not rebuilt, the keyboard keeps its place');
  var dead = mount(function (s) { return s.replace(/onclick:/g, 'onClick:'); }); dead.press({ hours: '2' }); assert.equal(on(dead, 'hours'), '0', 'negative: a wrong event name is noticed');
});

/** Every direction, hour, starting distance and guess */
function eachState(visit) {
  var w0 = mount(); visit(w0, 'opening');
  ['meet', 'follow'].forEach(function (d) { [1, 2].forEach(function (h) { [0, 1, 2].forEach(function (i) {
    var w = mount(); set(w, d, h); for (var k = 0; k < 5; k++) { visit(w, d + h + ' ' + k); guess(w, i); visit(w, d + h + ' ' + k + ' guess ' + i); next(w); }
    w.press({ hours: '0' }); visit(w, d + ' start');
  }); }); });
}
function states() { var out = []; eachState(function (w) { out.push({ vi: w.says('vi') + ' | ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + svgWords(w.svg(), 'en') }); }); return out; }

test('widget: rule 91 in every state, arrows over no text, messages short and without the formula', function () {
  var n = 0;
  eachState(function (w, name) {
    n++; checkRule91Svg(w.svg(), name);
    ['vi', 'en'].forEach(function (l) { var m = msg(w, l); assert.ok(wordCount(m) <= 36, m); if (/^(Con đoán|You guessed)/.test(m)) assert.doesNotMatch(m, /[+−]|cộng|trừ|hiệu|\badd|subtract/, name + ': ' + m); assert.doesNotMatch(w.says(l), /NaN|undefined/); });
  });
  assert.ok(n > 100);
});

test('figures: hook, chain, meet and compare drawn to one scale, from their coordinates', function () {
  var S = readLesson().steps, B = S.why.blocks, ch = B.filter(function (b) { return b.type === 'chain'; }), P = S.practice.questions, A = S.apply.questions;
  function bars(svg) { return Array.from(svg.matchAll(/<line x1="([\d.]+)" y1="[\d.]+" x2="([\d.]+)"[^>]*stroke-width="7"/g), function (m) { return m[2] - m[1]; }); }
  var hook = bars(S.hook.figure.svg); assert.deepEqual(hook, [5 * 27, 8 * 27]); assert.equal(hook[0] / hook[1], 5 / 8);
  function road(svg, px, v, dirs, gap) {
    var at = Array.from(svg.matchAll(/<g transform="translate\((\d+) \d+\) scale\((-?1) 1\)">/g), function (m) { return [+m[1], +m[2]]; });
    var way = ['blue', 'orange'].map(function (c) { return svg.match(new RegExp('class="way-' + c + '" d="M(\\d+),\\d+ H(\\d+)"')).slice(1).map(Number); });
    way.forEach(function (w, i) { assert.equal(w[0], at[i][0], 'the arrow starts at the bike'); assert.equal((w[1] - w[0]) / px, dirs[i] * v[i], 'km of arrow ' + i); assert.equal(at[i][1], dirs[i]); });
    assert.equal((at[1][0] - at[0][0]) / px, gap);
    return way;
  }
  road(ch[1].items[0].svg, 8, [15, 10], [1, -1], 40);
  road(ch[1].items[1].svg, 8, [15, 10], [1, 1], 25);
  var meet = A.find(function (q) { return q.id === 'meet'; }), svg = meet.figure.svg; road(svg, 6, [18, 12], [1, -1], 50);
  assert.throws(function () { road(svg.replace('H158', 'H200'), 6, [18, 12], [1, -1], 50); }, /km of arrow/, 'negative: an arrow out of scale');
  ch[0].items.slice(1).forEach(function (it) { var r = Array.from(it.svg.matchAll(/class="hour-10km" x="(\d+)" y="\d+" width="(\d+)"/g), function (m) { return +m[2]; }); assert.equal(r.length, 2); assert.equal(r[0], r[1]); });
  /* the open-source batch: idea only from Illustrative Mathematics K-5, Grade 5, CC BY 4.0; words and pictures our own */
  function ticks(s) { return Array.from(s.matchAll(/class="tick" x1="([\d.]+)" y1="([\d.]+)"/g), function (m) { return [+m[1], +m[2] + 9]; }); }
  var fig = B.find(function (b) { return b.id === 'm5-sp-chain-double-line'; }), t = ticks(fig.svg); assert.equal(B[B.indexOf(fig) + 1].question.id, 'check-speed');
  var an = t.filter(function (p) { return p[1] === 88; }).map(function (p) { return p[0]; }), binh = t.filter(function (p) { return p[1] === 192; }).map(function (p) { return p[0]; });
  assert.deepEqual(an, [150, 360]); assert.deepEqual(binh, [150, 255, 360]); assert.equal((an[1] - an[0]) / 21, 10); assert.equal((binh[1] - binh[0]) / 21, 5); assert.ok(wordCount(fig.caption.vi) <= 14);
  var w = P.find(function (q) { return q.id === 'm5-sp-whatif-less-time'; }); assert.equal(P[P.indexOf(w) - 1].id, 'hours');
  assert.deepEqual(ticks(w.figure.svg).map(function (q) { return q[0]; }), [60, 200, 340]); assert.equal((w.figure.svg.match(/\? km\/giờ/g) || []).length, 1); assert.doesNotMatch(w.figure.svg, />18\b|18 km/);
  var c = A.find(function (q) { return q.id === 'm5-sp-apply-compare'; }); assert.equal(A[A.indexOf(c) - 1].id, 'catch');
  assert.deepEqual(bars(c.figure.svg), [14 * 12, 18 * 12]); assert.doesNotMatch(c.figure.svg, /7 km\/|6 km\/|>7<|>6</);
});

test('rule 91 for every picture, with a negative case for each defect; no lesson id in the texts', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson()); assert.ok(figs.length >= 11); figs.forEach(function (f) { assert.match(f[1], /viewBox="0 0 400 /); checkRule91Svg(f[1], f[0]); });
  scenes(readLesson(), [], 'vi').concat(scenes(readLesson(), [], 'en')).forEach(function (s) { assert.doesNotMatch(s.text, /\b[a-z]\d-[a-z0-9-]+\b/, s.name); });
});

test('every answer matches independent calculations and the lesson structure is valid', function () {
  var lesson = readLesson(), S = lesson.steps, KL = load({ lessons: [ID] }).KL, Q = checkQuestions(lesson, PLACES);
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 7); assert.equal(S.hook.answer, 0); assert.ok(5 * 2 > 8); assert.ok(S.why.blocks.length <= 14); assert.ok(S.practice.questions.length <= 8 && S.apply.questions.length <= 5);
  assert.ok(Object.keys(Q).every(function (k) { return Q[k].type === 'mcq'; })); ['units', 'time', 'meet', 'catch'].forEach(function (k) { assert.equal(Q[k].options.length, 4, k); });
  function numbers(id) { return Q[id].options.map(function (o) { return numbersIn(o.text.vi)[0]; }); }
  /* double: 40 km as in the explanation */
  assert.equal((40 / 20) / (40 / 10), 1 / 2); assert.match(right(Q.double, 'vi'), /một nửa/); assert.match(right(Q.double, 'en'), /half/);
  assert.equal(12 * 1000 / 60, 200); assert.match(right(Q.units, 'vi'), /200 m\/phút/); assert.equal(12 * 60, 720); assert.equal(12 / 60, 0.2);
  assert.equal(36 / 12, 3); assert.equal(right(Q.time, 'vi'), '3 giờ'); assert.deepEqual(Q.time.options.map(function (o) { return o.text.vi; }).slice(1), [36 - 12 + ' giờ', 36 + 12 + ' giờ', '1/3 giờ']);
  assert.equal(8 * 30 / 60, 4); assert.match(right(Q.hours, 'vi'), /0,5 giờ/); assert.match(right(Q.hours, 'en'), /0\.5 h/);
  assert.deepEqual(numbers('m5-sp-whatif-less-time'), [36 / 2, 36 * 2, 36 / 4]);
  assert.deepEqual(numbers('meet'), [18 + 12, 18 - 12, 18, 50 - (18 + 12)]);
  assert.deepEqual(numbers('catch'), [16 - 10, 16 + 10, 16, 20 - (16 - 10)]);
  assert.ok(14 / 2 > 18 / 3); assert.match(right(Q['m5-sp-apply-compare'], 'vi'), /^An/);
  checkBalance(lesson);
});

/** The conditions: same start time, two places, the way each bike goes, steady speeds, a straight road. */
var CONDITIONS = [
  ['same time', /cùng lúc/, /same (?:start )?time/], ['steady', /đều/, /stead/i],
  ['way', /về phía nhau|cùng chiều/i, /towards each other|same way/i]
];
function checkConditions(lesson) {
  var Q = questions(lesson), W = lesson.steps.why.blocks, R = lesson.steps.review.cards;
  [Q.meet.prompt, Q.catch.prompt, R[3].front, R[4].front, W.filter(function (b) { return b.kind === 'warning'; })[0].text].forEach(function (b) {
    CONDITIONS.concat([['straight', /đường thẳng/, /straight road/]]).forEach(function (c) { assert.match(b.vi, c[1], c[0] + ': ' + b.vi); assert.match(b.en, c[2], c[0] + ': ' + b.en); });
  });
  W.filter(function (b) { return b.type === 'chain'; })[1].items.forEach(function (it) { CONDITIONS.forEach(function (c) { assert.match(it.text.vi, c[1], c[0]); assert.match(it.text.en, c[2], c[0]); }); });
  [Q.meet.prompt, R[3].front, W.filter(function (b) { return b.type === 'chain'; })[1].items[0].text].forEach(function (b) { assert.match(b.vi, /hai nơi/); assert.match(b.en, /two places/); });
  [R[4].front, W.filter(function (b) { return b.type === 'chain'; })[1].items[1].text].forEach(function (b) { assert.match(b.vi, /[Xx]e nhanh ở phía sau/); assert.match(b.en, /[Ff]aster (?:bike |one )behind/); });
  assert.match(Q.catch.prompt.vi, /xe sau cách xe trước 20 km/);
  assert.doesNotMatch(wordsIn(lesson.steps, 'vi'), /ngược chiều/, 'opposite ways could also mean riding apart'); assert.doesNotMatch(wordsIn(lesson.steps, 'en'), /start together|same start,|opposite/i);
}
test('two speeds are added or subtracted only with the conditions written out', function () {
  checkConditions(readLesson());
  var bad = readLesson(); questions(bad).catch.prompt.vi = questions(bad).catch.prompt.vi.replace('xuất phát cùng lúc, ', ''); assert.throws(function () { checkConditions(bad); }, /same time/);
});

/** Wrong answers, pictures and alts must not print the right one. */
function checkNoLeak(lesson) {
  var Q = questions(lesson), KEY = { 'check-speed': /trong (một|1) giờ|in (one|1) hour/, double: /một nửa|half/, units: /(?<!\d)200(?!\d)|12000 :|12000 ÷|chia cho 60|divide by 60/, time: /(?<![\d/.])3 (giờ|hours)|36 : 12|36 ÷ 12/, hours: /0\.5|nửa giờ|half an hour|(đổi|convert).*(giờ|hour)/, 'm5-sp-whatif-less-time': /(?<!\d)18(?!\d)|36 : 2|36 ÷ 2/, meet: /(?<!\d)30(?!\d)|18 \+ 12|cộng/, catch: /(?<!\d)6 km|16 − 10|lấy hiệu|subtract/, 'm5-sp-apply-compare': /(?<!\d)[67] km\/|an (đi )?nhanh hơn|an is faster/ };
  Object.keys(KEY).forEach(function (id) {
    var q = Q[id], all = q.options.filter(function (o) { return !o.correct; }).map(function (o) { return o.feedback; }).concat(q.figure ? [q.figure.alt, { vi: svgWords(q.figure.svg, 'vi'), en: svgWords(q.figure.svg, 'en') }] : []);
    all.forEach(function (f) { ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(plain(f[l]), KEY[id], id + ' ' + l + ' prints its answer: ' + f[l]); }); });
  });
}
test('no feedback for a wrong answer, picture or alt prints the answer', function () {
  checkNoLeak(readLesson());
  var bad = readLesson(); questions(bad).meet.options[1].feedback.vi += ' Phải cộng hai vận tốc.'; assert.throws(function () { checkNoLeak(bad); }, /prints its answer/);
  bad = readLesson(); questions(bad).time.options[1].feedback.en += ' So 3 hours.'; assert.throws(function () { checkNoLeak(bad); }, /prints its answer/);
});

test('no question repeats what the pupil has just read', function () {
  /* "6 km" (catch) is also a wrong option of meet; the short text is found inside 16 km, 26 km too, so it is checked by itself below */
  function mask(l) { var c = JSON.parse(JSON.stringify(l)); questions(c).catch.options[0].text = { vi: 'khoảng cách giảm 6 km', en: 'the distance shrinks by 6 km' }; return c; }
  checkSeenBefore(mask(readLesson()), states(), 'units');
  ['vi', 'en'].forEach(function (l) {
    var list = scenes(readLesson(), states(), l), at = list.findIndex(function (s) { return s.name === 'catch'; });
    assert.deepEqual(list.slice(0, at).filter(function (s) { return /(?<![\d.])6 km(?!\/)/.test(plain(s.text)); }).map(function (s) { return s.name; }), ['meet'], 'only as a wrong option of meet');
  });
  /* the speeds of a question are not a pair already worked out */
  states().forEach(function (s) { assert.doesNotMatch(plain(s.vi), /(?<!\d)(16|18|12) km/); });
});

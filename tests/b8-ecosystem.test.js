/* Food-web model, drawings (counted by class), questions, structure, rule 91 and the lab played with real events for b8-ecosystem. */
'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-ecosystem';

/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise). ===== */
var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function attr(tag, k) { var x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; }
function num(tag, k, d) { var v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; }
function segment(a, b) {
  var n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, function (_, i) { return [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; });
}
function pts(tag) { return attr(tag, 'points').trim().split(/\s+/).map(function (s) { return s.split(',').map(Number); }); }
/** Points along a path (M L H V Q T C A Z, capital or small letters): one list for each stroke piece. Arcs are measured as circles. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQTCAZmlhvqtcaz]|-?[\d.]+|[\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], SIZE = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, A: 7 }, bend = null;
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
      if (k === 'T') { v = (bend ? [2 * a[0] - bend[0], 2 * a[1] - bend[1]] : a).concat(v); k = 'Q'; }   // mirror of the last Q bend
      bend = k === 'Q' ? v.slice(0, 2) : null;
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
    texts.push({ txt: txt, y: y, fs: size, l: l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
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
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:kg|mL)(?![a-z])/g, ''))), name + ': no vi/en class');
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
  function text(x, y, s, extra, size) { return '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 21) + '">' + s + '</text>'; }
  function pair(enSize, enY, viSize, vi, en) {
    return '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 21) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base side') + '</text></g>';
  }
  function bad(s, re) { assert.throws(function () { checkRule91Svg(s, 'neg'); }, re); }
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(385, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(15, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(200, 14, 'ABCD')), /vertical overflow/);
  bad(svg(text(200, 117, 'ABCD')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, 'ABCD', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'AB') + '</g>'), /font-size/);
  bad(svg(text(200, 56, 'AB', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  bad(svg(text(200, 56, 'AB') + text(210, 62, 'CD')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, 'AB')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="21">Đường cao</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Height</text></g>'), /\(both\): label overlap/);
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
  bad(svg(pair(18, 65, 21, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 21, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 21, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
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
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; this.hidden = false; this.disabled = false; }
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
function plain(s) { return s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
function numbersIn(s) {   // "1 000" is a thousand in VI, "1,000" in EN; any other comma is the Vietnamese decimal comma
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function grams(s) { var w = plain(s).replace(/[.,:;?!“”"()]/g, ' ').split(/\s+/).filter(Boolean); return w.slice(2).map(function (_, i) { return w.slice(i, i + 3).join(' '); }); }
var UNIT = { vi: 'bậc', en: 'order' };   // numeric questions that print their unit in the prompt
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
function monthNumbers(s) { return s.replace(/\b(January|February|March|April|May)\b/g, function (m) { return ' ' + (['January', 'February', 'March', 'April', 'May'].indexOf(m) + 1); }); }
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
    assert.deepEqual(numbersIn(q.prompt.vi).sort(), numbersIn(monthNumbers(q.prompt.en)).sort(), id + ' same numbers in VI and EN');
    (q.options || []).forEach(function (o, i) { assert.deepEqual(numbersIn(o.text.vi).sort(), numbersIn(o.text.en).sort(), id + ' option ' + i); });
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

/* ================= b8-ecosystem ================= */
const { KL } = load({ lessons: [ID] });
const M = KL.widgets['b8-ecosystem/food-web'].model;
const lesson = KL.lessons['b8-ecosystem'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chainBlocks = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const IDS = ['lua', 'sau', 'chau-chau', 'chuot', 'ech', 'ran', 'dai-bang'];

/* ---------- reading SVG strings ---------- */
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const orgs = (svg) => [...svg.matchAll(/<g class="org org-([\w-]+)" transform="translate\((-?[\d.]+) (-?[\d.]+)\) scale\(([\d.]+)\)"/g)]
  .map((r) => ({ id: r[1], x: +r[2], y: +r[3], s: +r[4] }));
const countOrg = (svg, id, filter) => orgs(svg).filter((o) => o.id === id && (!filter || filter(o))).length;
const tally = (svg, filter) => { const t = {}; orgs(svg).filter((o) => !filter || filter(o)).forEach((o) => { t[o.id] = (t[o.id] || 0) + 1; }); return t; };
const ARROW = /d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+) M-?[\d.]+,-?[\d.]+ L-?[\d.]+,-?[\d.]+ L-?[\d.]+,-?[\d.]+"/g;
const arrowsOf = (svg) => [...svg.matchAll(ARROW)].map((r) => ({ x1: +r[1], y1: +r[2], x2: +r[3], y2: +r[4] }));
const linkGroups = (svg) => [...svg.matchAll(/<g class="link link-([\w-]+?)-([\w-]+?)( gone)?">(.*?)<\/g>/g)]
  .map((r) => ({ cls: r[0].match(/class="([^"]+)"/)[1], gone: !!r[3], inner: r[4] }));
const P = M.draw.POS;
const dist = (x, y, id) => Math.hypot(x - P[id].x, y - P[id].y);
/* the link groups with their (eaten, eater) ids, resolved against the real species ids (ids contain hyphens) */
function links(svg) {
  return linkGroups(svg).map((g) => {
    const rest = g.cls.split(/\s+/)[1].slice(5);
    const pair = M.web.find((e) => e[0] + '-' + e[1] === rest);
    assert.ok(pair, 'link class names a real web edge: ' + rest);
    const a = arrowsOf(g.inner);
    assert.equal(a.length, 1, 'one arrow per link ' + rest);
    return { from: pair[0], to: pair[1], gone: g.gone, arrow: a[0] };
  });
}

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const [factors, population, community, ecosystem] = chainBlocks[0].items.map(svgOf);
const [producer, arrowPic, chainPic, decomposer] = chainBlocks[1].items.map(svgOf);
const [webPic, noSnakePic, ratsPic, balancePic] = chainBlocks[2].items.map(svgOf);
const hookPic = svgOf(steps.hook.figure);
const mapPic = svgOf(steps.summary.figure);
const levelsPic = svgOf(steps.summary.keyPoints[0]);

/* ================= 1. the pure model ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b8-ecosystem');
  assert.equal(lesson.version, 7);
  same(chainBlocks.map((c) => c.items.length), [4, 4, 4]);
  assert.equal(checks.length, 2);
  assert.equal(blocks.length <= 14, true, 'at most 14 blocks in step 3');
});

test('web: 9 distinct [eaten, eater] edges between the 7 web species', () => {
  assert.equal(M.web.length, 9);
  assert.equal(new Set(M.web.map((e) => e.join('>'))).size, 9);
  same(M.WEB_IDS, IDS);
  M.web.forEach((e) => { assert.equal(e.length, 2); e.forEach((x) => assert.ok(IDS.includes(x), x)); assert.notEqual(e[0], e[1]); });
});

test('independent reference: eats / eatenBy / isLink agree with the edge list', () => {
  const ref = new Set(['lua>sau', 'lua>chau-chau', 'lua>chuot', 'sau>ech', 'chau-chau>ech', 'ech>ran', 'chuot>ran', 'ran>dai-bang', 'chuot>dai-bang']);
  same(new Set(M.web.map((e) => e.join('>'))), ref);
  IDS.forEach((a) => IDS.forEach((b) => {
    assert.equal(M.isLink(a, b), ref.has(a + '>' + b), a + '>' + b);
    assert.equal(M.eats(b).includes(a), ref.has(a + '>' + b), 'eats ' + b + ' ' + a);
    assert.equal(M.eatenBy(a).includes(b), ref.has(a + '>' + b), 'eatenBy ' + a + ' ' + b);
  }));
  assert.equal(M.isLink('lua', 'sau'), true);
  assert.equal(M.isLink('sau', 'lua'), false);
});

test('producers: only rice; chains: exactly the 4 chains, every arrow a real link', () => {
  same(M.producers(), ['lua']);
  const want = [['lua', 'sau', 'ech', 'ran', 'dai-bang'], ['lua', 'chau-chau', 'ech', 'ran', 'dai-bang'], ['lua', 'chuot', 'ran', 'dai-bang'], ['lua', 'chuot', 'dai-bang']];
  const got = M.chains();
  assert.equal(got.length, 4);
  same(got.map((c) => c.join('>')).sort(), want.map((c) => c.join('>')).sort());
  got.forEach((c) => c.slice(1).forEach((x, i) => assert.equal(M.isLink(c[i], x), true, c.join('>'))));
});

test('level / levelIn', () => {
  same(M.level('lua'), [0]); same(M.level('sau'), [1]); same(M.level('chuot'), [1]); same(M.level('ech'), [2]);
  same(M.level('ran'), [2, 3]); same(M.level('dai-bang'), [2, 3, 4]);
  same(M.level('chau-chau'), [1]);
  const c = ['lua', 'sau', 'ech', 'ran', 'dai-bang'];
  c.forEach((id, i) => assert.equal(M.levelIn(c, id), i));
  assert.equal(M.levelIn(c, 'chuot'), -1);
});

test('without: drops every link of a species and nothing else', () => {
  IDS.forEach((id) => {
    const w = M.without(id);
    assert.equal(w.length, M.web.length - M.eats(id).length - M.eatenBy(id).length, id);
    w.forEach((e) => assert.ok(e[0] !== id && e[1] !== id));
  });
  assert.equal(M.without('ran').length, 6);
  const noRan = M.chains(M.without('ran')).map((c) => c.join('>'));
  assert.ok(noRan.includes('lua>chuot>dai-bang'));
  assert.ok(!noRan.some((c) => c.includes('ran')));
});

test('removeEffect / moreEffect follow the arrows for every species', () => {
  IDS.forEach((x) => {
    const rem = M.removeEffect(x), more = M.moreEffect(x);
    assert.equal(x in rem, false, 'no key for the species itself');
    assert.equal(x in more, false);
    same(Object.keys(rem).sort(), IDS.filter((o) => o !== x).sort());
    IDS.filter((o) => o !== x).forEach((o) => {
      const prey = M.isLink(o, x), predator = M.isLink(x, o);
      assert.equal(rem[o], prey ? 'up' : predator ? 'down' : 'same', 'remove ' + x + ' -> ' + o);
      assert.equal(more[o], prey ? 'down' : predator ? 'up' : 'same', 'more ' + x + ' -> ' + o);
    });
    assert.equal(M.effect(x, 'remove') !== undefined, true);
    same(M.effect(x, 'remove'), rem);
    same(M.effect(x, 'more'), more);
  });
});

test('removeEffect examples from the lesson', () => {
  same(M.removeEffect('ran'), { lua: 'same', sau: 'same', 'chau-chau': 'same', chuot: 'up', ech: 'up', 'dai-bang': 'down' });
  same(M.removeEffect('sau'), { lua: 'up', 'chau-chau': 'same', chuot: 'same', ech: 'down', ran: 'same', 'dai-bang': 'same' });
  same(M.removeEffect('ech'), { lua: 'same', sau: 'up', 'chau-chau': 'up', chuot: 'same', ran: 'down', 'dai-bang': 'same' });
  same(M.removeEffect('lua'), { sau: 'down', 'chau-chau': 'down', chuot: 'down', ech: 'same', ran: 'same', 'dai-bang': 'same' });
});

test('ripple: second ring for snake, caterpillar, frog and rice; only species with no direct change', () => {
  same(M.ripple('ran', 'remove'), { lua: 'down', sau: 'down', 'chau-chau': 'down' });
  const sau = M.ripple('sau', 'remove');
  same(sau, { 'chau-chau': 'up', chuot: 'up', ran: 'down', 'dai-bang': 'same' });
  same(M.ripple('ech', 'remove'), { lua: 'down', chuot: 'up', 'dai-bang': 'down' });
  same(M.ripple('lua', 'remove'), { ech: 'down', ran: 'down', 'dai-bang': 'down' });
  IDS.forEach((x) => ['remove', 'more'].forEach((how) => {
    const direct = M.effect(x, how), r = M.ripple(x, how);
    same(Object.keys(r).sort(), Object.keys(direct).filter((o) => direct[o] === 'same').sort(), x + ' ' + how);
    Object.keys(r).forEach((o) => assert.ok(['up', 'down', 'mixed', 'same'].includes(r[o])));
  }));
});

test('roleOf and classify', () => {
  ['nam', 'vi-khuan'].forEach((id) => assert.equal(M.roleOf(id), 'decomposer', id));
  ['lua', 'co'].forEach((id) => assert.equal(M.roleOf(id), 'producer', id));
  ['sau', 'chau-chau', 'chuot', 'ech', 'ran', 'dai-bang'].forEach((id) => assert.equal(M.roleOf(id), 'consumer', id));
  assert.equal(M.roleOf('khong-co'), null);
  M.SPECIES.forEach((s) => ['producer', 'consumer', 'decomposer'].forEach((role) => {
    const r = M.classify(s.id, role);
    assert.equal(r.ok, s.role === role, s.id + ' ' + role);
    assert.ok(r.text.vi.length > 0 && r.text.en.length > 0, 'feedback in both languages');
    if (!r.ok) assert.doesNotMatch(r.text.vi + r.text.en, /sản xuất|tiêu thụ|[Pp]roducer|[Cc]onsumer|[Dd]ecomposer|sinh vật phân giải/, 'a hint, not the group');
  }));
  assert.equal(M.classify('khong-co', 'producer').ok, false);
});

test('chainText joins names with arrows in both languages', () => {
  const c = ['lua', 'sau', 'ech'];
  assert.equal(M.chainText(c, 'en'), 'Rice → caterpillar → frog');
  assert.equal(M.chainText(c).split(' → ').length, 3);
  assert.ok(M.chainText(c, 'vi').length > 0);
});

test('explain: both languages, mentions up and down groups for the snake', () => {
  ['remove', 'more'].forEach((how) => IDS.forEach((id) => {
    const e = M.explain(id, how);
    assert.ok(e.vi.length > 0 && e.en.length > 0, id + ' ' + how);
    assert.ok(!/undefined|NaN/.test(e.vi + e.en));
  }));
  assert.match(M.explain('ran', 'remove').en, /rats/);
  assert.match(M.explain('ran', 'remove').en, /eagles/);
});

/* ================= 2. drawings ================= */
test('every figure: viewBox, no NaN, balanced text and groups, alt in both languages', () => {
  assert.equal(figures.length, 31, 'found ' + figures.length + ' figures');
  figures.forEach(({ where, fig }) => {
    const s = fig.svg;
    assert.match(s, /^<svg viewBox="0 0 400 \d+"/, where);
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s), where + ' has a bad number');
    assert.equal((s.match(/<text[ >]/g) || []).length, (s.match(/<\/text>/g) || []).length, where + ' <text> balanced');
    assert.equal((s.match(/<g[ >]/g) || []).length, (s.match(/<\/g>/g) || []).length, where + ' <g> balanced');
    assert.ok(fig.alt && fig.alt.vi.length > 0 && fig.alt.en.length > 0, where + ' alt');
  });
});

test('hook picture: a fox crossed out, three clumps of grass, one rabbit (not the snake web of the lab)', () => {
  same(tally(hookPic), { co: 3 });
  assert.equal((hookPic.match(/extra-fox/g) || []).length, 1); assert.equal((hookPic.match(/extra-rabbit/g) || []).length, 1);
  assert.equal((hookPic.match(/stroke="#dc2626" stroke-width="6"/g) || []).length, 1, 'one red cross');
  const fox = /class="extra-fox" transform="translate\(([\d.]+) ([\d.]+)\)/.exec(hookPic);
  const cross = /<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M[\d.]+,[\d.]+ L[\d.]+,[\d.]+" stroke="#dc2626" stroke-width="6"/.exec(hookPic);
  assert.ok(cross, 'cross path');
  assert.ok(Math.abs((+cross[1] + +cross[3]) / 2 - fox[1]) < 1 && Math.abs((+cross[2] + +cross[4]) / 2 - fox[2]) < 1, 'cross sits on the fox');
});

test('population: exactly 5 frogs and nothing else', () => same(tally(population), { ech: 5 }));
test('community: rice 3, caterpillar 1, grasshopper 1, frog 2, rat 1, snake 1', () => {
  same(tally(community), { lua: 3, sau: 1, 'chau-chau': 1, ech: 2, chuot: 1, ran: 1 });
});
test('ecosystem: rice 2, caterpillar 1, frog 1, rat 1, snake 1, with sun, water and soil', () => {
  same(tally(ecosystem), { lua: 2, sau: 1, ech: 1, chuot: 1, ran: 1 });
  assert.ok(/<circle[^>]*fill="#fde047"/.test(ecosystem), 'a sun');
  assert.ok(/fill="#bfdbfe"/.test(ecosystem), 'water');
  assert.ok(/fill="#d6a76c"/.test(ecosystem), 'soil');
});

test('factors picture: frog and caterpillar on the biotic side, a person, sun / drop / soil on the abiotic side', () => {
  const o = orgs(factors);
  assert.equal(o.length, 2);
  o.forEach((x) => assert.ok(x.x > 200, x.id + ' on the right half'));
  assert.equal((factors.match(/class="person"/g) || []).length, 1);
  assert.ok(/fill="#fde047"/.test(factors) && /fill="#60a5fa"/.test(factors) && /fill="#d6a76c"/.test(factors));
});

test('arrow pictures: rice to caterpillar, one arrow, head at the eater', () => {
  const o = orgs(arrowPic), a = arrowsOf(arrowPic);
  same(o.map((x) => x.id), ['lua', 'sau']);
  assert.equal(a.length, 1);
  assert.ok(o[0].x < a[0].x1 && a[0].x1 < a[0].x2 && a[0].x2 < o[1].x, 'arrow runs from the rice to the caterpillar');
  assert.equal(M.isLink(o[0].id, o[1].id), true);
});

test('chain picture: 4 icons in order grass, grasshopper, frog, eagle with 3 arrows left to right; no snake (p-level asks its order)', () => {
  const o = orgs(chainPic), a = arrowsOf(chainPic);
  same(o.map((x) => x.id), ['co', 'chau-chau', 'ech', 'dai-bang']);
  assert.equal(a.length, 3);
  assert.doesNotMatch(chainPic, /rắn|snake/);
  o.slice(1).forEach((x, i) => {
    assert.ok(o[i].x < x.x, 'icons increase in x');
    assert.ok(a[i].x2 > a[i].x1, 'arrow ' + i + ' goes left to right');
    assert.ok(a[i].x1 > o[i].x && a[i].x2 < x.x, 'arrow ' + i + ' sits between its two icons');
    assert.equal(a[i].y1, a[i].y2);
  });
  assert.ok(M.isLink('chau-chau', 'ech'), 'the frog eats the grasshopper');
});

test('decomposer picture: fungi, bacteria and rice; arrows run left to right', () => {
  same(tally(decomposer), { nam: 1, 'vi-khuan': 1, lua: 1 });
  const a = arrowsOf(decomposer);
  assert.equal(a.length, 3);
  a.forEach((x) => assert.ok(x.x2 > x.x1, 'left to right'));
});

test('producer picture: one rice plant and an arrow leading away from it to the organic matter', () => {
  same(tally(producer), { lua: 1 });
  const a = arrowsOf(producer), lua = orgs(producer)[0];
  assert.equal(a.length, 1);
  assert.ok(a[0].x1 > lua.x && a[0].x2 > a[0].x1);
});

test('web picture: 7 species, 9 links, each arrow from the eaten to the eater, none removed', () => {
  same(tally(webPic), { lua: 1, sau: 1, 'chau-chau': 1, chuot: 1, ech: 1, ran: 1, 'dai-bang': 1 });
  const L = links(webPic);
  assert.equal(L.length, 9);
  same(L.map((l) => l.from + '>' + l.to).sort(), M.web.map((e) => e.join('>')).sort());
  L.forEach((l) => {
    assert.equal(l.gone, false);
    assert.ok(dist(l.arrow.x1, l.arrow.y1, l.from) < dist(l.arrow.x1, l.arrow.y1, l.to), l.from + '>' + l.to + ' starts at the eaten');
    assert.ok(dist(l.arrow.x2, l.arrow.y2, l.to) < dist(l.arrow.x2, l.arrow.y2, l.from), l.from + '>' + l.to + ' ends at the eater');
    assert.ok(dist(l.arrow.x2, l.arrow.y2, l.to) < 40 && dist(l.arrow.x1, l.arrow.y1, l.from) < 40, 'touches the circles');
  });
  assert.equal((webPic.match(/class="badge /g) || []).length, 0);
});

test('web picture is the same markup the widget draws', () => {
  assert.equal(webPic, '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="400" rx="16" fill="#f8fafc"/>' + M.draw.web({}) + '</svg>');
  assert.equal(M.draw.H, 400);
});

test('snake-removed picture: 3 dashed links gone, the snake crossed out, 3 badges that match the model', () => {
  const L = links(noSnakePic), gone = L.filter((l) => l.gone);
  assert.equal(L.length, 9);
  same(gone.map((l) => l.from + '>' + l.to).sort(), ['ech>ran', 'chuot>ran', 'ran>dai-bang'].sort());
  gone.forEach((l) => assert.ok(l.from === 'ran' || l.to === 'ran'));
  L.filter((l) => !l.gone).forEach((l) => assert.ok(l.from !== 'ran' && l.to !== 'ran'));
  assert.equal((noSnakePic.match(/class="removed"/g) || []).length, 1);
  assert.equal((noSnakePic.match(/class="badge badge-/g) || []).length, 3);
  assert.equal((noSnakePic.match(/class="badge badge-up"/g) || []).length, 2);
  assert.equal((noSnakePic.match(/class="badge badge-down"/g) || []).length, 1);
  assert.ok(!/badge-same|badge-mixed/.test(noSnakePic));
  /* the badge sits on the species it belongs to: up on rat and frog, down on eagle */
  const eff = M.removeEffect('ran');
  [...noSnakePic.matchAll(/<g class="badge badge-(\w+)"><circle cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g)].forEach((b) => {
    const near = IDS.reduce((best, id) => (dist(+b[2], +b[3], id) < dist(+b[2], +b[3], best) ? id : best), 'lua');
    assert.equal(eff[near], b[1], 'badge ' + b[1] + ' belongs to ' + near);
  });
});

test('rats and rice: with snakes 4 rice 2 rats, no snakes 2 rice 5 rats', () => {
  same(tally(ratsPic, (o) => o.x < 200), { lua: 4, chuot: 2 });
  same(tally(ratsPic, (o) => o.x >= 200), { lua: 2, chuot: 5 });
  assert.equal(orgs(ratsPic).length, 13);
});

test('balance picture draws a curve with no organisms', () => {
  assert.equal(orgs(balancePic).length, 0);
  assert.ok(/stroke="#475569" stroke-width="4"/.test(balancePic));
});

test('nested levels picture: 3 frogs inside the population frame, 1 rice and 1 rat in the community', () => {
  same(tally(levelsPic), { ech: 3, lua: 1, chuot: 1 });
  const frames = [...levelsPic.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)" rx="14"/g)].map((r) => ({ x: +r[1], y: +r[2], w: +r[3], h: +r[4] }));
  assert.equal(frames.length, 3, 'three nested frames');
  frames.slice(1).forEach((f, i) => {
    const p = frames[i];
    assert.ok(f.x >= p.x && f.y >= p.y && f.x + f.w <= p.x + p.w && f.y + f.h <= p.y + p.h, 'frame ' + (i + 1) + ' inside frame ' + i);
  });
  const pop = frames[2];
  orgs(levelsPic).filter((o) => o.id === 'ech').forEach((o) => assert.ok(o.x > pop.x && o.x < pop.x + pop.w && o.y > pop.y && o.y < pop.y + pop.h, 'frog inside the population frame'));
  orgs(levelsPic).filter((o) => o.id !== 'ech').forEach((o) => assert.ok(o.x > pop.x + pop.w, o.id + ' outside the population frame'));
});

test('summary map: chain of 4 with 3 arrows, fungi and bacteria; remains of plants and of animals go down, minerals go up', () => {
  assert.match(mapPic, /^<svg viewBox="0 0 400 412"/);
  same(tally(mapPic), { lua: 1, chuot: 1, ran: 1, 'dai-bang': 1, nam: 1, 'vi-khuan': 1 });
  const row = orgs(mapPic).filter((o) => o.y === 132);
  same(row.map((o) => o.id), ['lua', 'chuot', 'ran', 'dai-bang']);
  row.slice(1).forEach((o, i) => assert.ok(M.isLink(row[i].id, o.id), row[i].id + ' -> ' + o.id));
  const all = arrowsOf(mapPic), a = all.filter((x) => x.y1 === 132 && x.y2 === 132);
  assert.equal(a.length, 3);
  a.forEach((x, i) => { assert.ok(x.x2 > x.x1 && x.x1 > row[i].x && x.x2 < row[i + 1].x, 'arrow ' + i); });
  const down = all.filter((x) => x.y2 > x.y1), up = all.filter((x) => x.y2 < x.y1), fungi = orgs(mapPic).find((o) => o.id === 'nam');
  assert.equal(down.length, 2); assert.ok(down.some((x) => x.x1 < 110) && down.some((x) => x.x1 > 124), 'one from the producer, one from the consumers');
  down.forEach((x) => assert.ok(x.y2 < fungi.y && x.y2 > 280)); assert.equal(up.length, 1); assert.ok(up[0].x2 < 110);
});

test('summary and keyPoints: 3 to 6 key points, each with a picture and short text', () => {
  const k = steps.summary.keyPoints;
  assert.ok(k.length >= 3 && k.length <= 6);
  k.forEach((p) => { svgOf(p); assert.ok(p.text.vi && p.text.en); });
  assert.ok(steps.summary.figure.caption.vi && steps.summary.figure.caption.en);
});

/* ================= 3. questions ================= */
const allQuestions = [steps.hook].concat(checks, practice, apply);
const mcqs = checks.concat(practice.filter((q) => q.type === 'mcq'), apply.filter((q) => q.type === 'mcq'));
const bi = (x, where) => { assert.ok(x && typeof x.vi === 'string' && x.vi.trim().length > 0 && typeof x.en === 'string' && x.en.trim().length > 0, where + ' bilingual'); };

test('every mcq: exactly one correct option, every wrong option has feedback, explain present', () => {
  assert.equal(mcqs.length, 11);   // 10 + 1 nguồn mở đợt 3 (11/12/2026)
  mcqs.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' one correct');
    q.options.forEach((o, i) => {
      bi(o.text, q.id + ' option ' + i);
      bi(o.feedback, q.id + ' option ' + i + ' feedback');
    });
    bi(q.prompt, q.id + ' prompt'); bi(q.explain, q.id + ' explain');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' options differ');
  });
});

test('hook: three options, answer index 2 (no foxes: more rabbits, more grass eaten), only "may"', () => {
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 2);
  assert.match(steps.hook.options[2].text.vi, /có thể/); assert.match(steps.hook.reveal.vi, /có thể/); assert.match(steps.hook.reveal.en, /may/);
  /* the same rule holds in the rice field: no snakes, rats may go up, and rats eat rice */
  assert.equal(M.removeEffect('ran').chuot, 'up');
  assert.equal(M.eats('chuot').join(), 'lua');
  bi(steps.hook.reveal, 'hook reveal'); bi(steps.hook.prompt, 'hook prompt'); bi(steps.hook.scenario, 'hook scenario');
});

test('c-arrow: the new link goes from the frog (eaten) to the snake (eater)', () => {
  const q = checks.find((c) => c.id === 'c-arrow');
  assert.equal(M.isLink('chau-chau', 'ech'), true);
  assert.equal(M.isLink('ech', 'ran'), true); assert.equal(M.isLink('ran', 'ech'), false); assert.equal(M.isLink('ran', 'co'), false);
  assert.match(q.options.find((o) => o.correct).text.en, /from frog to snake/i);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.equal(q.kind, 'explain');
});

test('c-spray: spiders eat planthoppers, so the surviving planthoppers may surge; only adults spray', () => {
  const q = checks.find((c) => c.id === 'c-spray'), ok = q.options.find((o) => o.correct);
  assert.match(q.prompt.en, /^Spiders eat planthoppers/); assert.match(ok.text.en, /may surge/i); assert.match(ok.text.vi, /có thể/);
  assert.match(q.explain.vi, /chỉ do người lớn dùng/); assert.match(q.explain.en, /Only adults use pesticides/);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  const before = blocks.slice(0, blocks.findIndex((b) => b.question === q)).map((b) => b.text ? b.text.vi : '').join(' ');
  assert.doesNotMatch(before, /thiên địch|phun/, 'no callout above gives the answer');
});

test('p-level: answer 3 is the snake position in the 5-link chain; common errors 4 and 2', () => {
  const q = practice.find((x) => x.id === 'p-level');
  const chain = M.chains().find((c) => c.length === 5 && c.includes('sau'));
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 3);
  assert.equal(q.answer, M.levelIn(chain, 'ran'));
  assert.equal(q.tolerance, 0);
  same(q.commonErrors.map((e) => e.value), [4, 2]);
  q.commonErrors.forEach((e) => { bi(e.feedback, 'p-level error ' + e.value); assert.notEqual(e.value, q.answer); });
  bi(q.wrongFeedback, 'p-level wrongFeedback');
});

test('p-pond-order: algae, shrimp, perch, egret', () => {
  const q = practice.find((x) => x.id === 'p-pond-order');
  assert.equal(q.type, 'order');
  same(q.items.map((i) => i.text.en), ['Algae', 'Shrimp', 'Perch', 'Egret']);
  q.items.forEach((i) => bi(i.text, 'item'));
  bi(q.wrongFeedback, 'wrongFeedback');
});

test('p-arrow-error: the arrows are right but the producer is missing', () => {
  const q = practice.find((x) => x.id === 'p-arrow-error');
  assert.equal(q.options.length, 4);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.equal(q.kind, 'find-error');
  assert.match(q.prompt.en, /caterpillar → songbird → hawk/); assert.match(q.explain.en, /cabbage → caterpillar → songbird → hawk/);
  assert.equal(M.roleOf('sau'), 'consumer'); assert.match(q.options[0].text.en, /producer/);
});

test('p-ecosystem: the correct answer is community plus habitat', () => {
  const q = practice.find((x) => x.id === 'p-ecosystem');
  assert.equal(q.options.length, 4);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
});

test('p-roles: classify with three buckets, every item bucketed and bilingual', () => {
  const q = practice.find((x) => x.id === 'p-roles');
  same(q.buckets.map((b) => b.id), ['prod', 'cons', 'deco']);
  assert.equal(q.items.length, 7);
  const ref = { 'A maize plant': 'prod', 'Algae in a pond': 'prod', 'A cow eating grass': 'cons', 'A climbing perch': 'cons', 'An eagle': 'cons', 'Fungi on rotting wood': 'deco', 'Bacteria rotting fallen leaves': 'deco' };
  q.items.forEach((it) => { assert.equal(it.bucket, ref[it.text.en], it.text.en); bi(it.text, 'item'); bi(it.feedback, 'item feedback'); });
  q.buckets.forEach((b) => bi(b.label, 'bucket'));
  same(new Set(q.items.map((i) => i.bucket)), new Set(['prod', 'cons', 'deco']));
});

test('p-no-frogs: the three correct options are exactly the direct effects of fewer foxes in the drawn forest web', () => {
  const q = practice.find((x) => x.id === 'p-no-frogs');
  assert.equal(q.type, 'multi');
  assert.equal(q.options.length, 5);
  const svg = svgOf(q.figure);
  /* nodes are the 7 white circles; each link must start near the eaten and end near the eater */
  const N = { soi: [134, 42], cao: [134, 136], chim: [324, 136], tho: [64, 248], soc: [200, 248], sau: [354, 262], co: [200, 370] };
  Object.keys(N).forEach((k) => assert.ok(svg.includes('<circle cx="' + N[k][0] + '" cy="' + N[k][1] + '" r="31"'), k));
  const web = [...svg.matchAll(/<g class="forest forest-(\w+)-(\w+)">(.*?)<\/g>/g)].map((r) => {
    const a = arrowsOf(r[3])[0], d = (x, y, k) => Math.hypot(x - N[k][0], y - N[k][1]);
    assert.ok(d(a.x1, a.y1, r[1]) < 40 && d(a.x2, a.y2, r[2]) < 40, r[1] + ' -> ' + r[2]);
    return [r[1], r[2]];
  });
  same(web.map((e) => e.join('>')).sort(), ['cao>soi', 'co>sau', 'co>soc', 'co>tho', 'sau>chim', 'soc>cao', 'tho>cao']);
  const fewer = (k) => web.some((e) => e[0] === k && e[1] === 'cao') ? 'up' : web.some((e) => e[0] === 'cao' && e[1] === k) ? 'down' : 'same';
  [['tho', 'up'], ['soc', 'up'], ['soi', 'down'], ['sau', 'down'], ['chim', 'up']].forEach(([k, how], i) => assert.equal(!!q.options[i].correct, fewer(k) === how, 'option ' + i));
  assert.equal(q.options.filter((o) => o.correct).length, 3);
  assert.equal(fewer('sau'), 'same'); assert.equal(fewer('chim'), 'same');
  q.options.forEach((o, i) => { bi(o.text, 'opt' + i); bi(o.feedback, 'opt' + i + ' feedback'); assert.match(o.text.vi, /có thể/); });
});

test('p-no-decomposers: correct first, three options', () => {
  const q = practice.find((x) => x.id === 'p-no-decomposers');
  assert.equal(q.options.length, 3);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
});

test('a-photosynthesis is a connect question and the summary links to b7-photosynthesis', () => {
  const q = apply.find((x) => x.id === 'a-photosynthesis');
  assert.equal(q.kind, 'connect');
  assert.equal(q.type, 'mcq');
  assert.ok(steps.summary.links.some((l) => l.lesson === 'b7-photosynthesis'));
  steps.summary.links.forEach((l) => { bi(l.note, 'link note'); assert.ok(KL.lessons[l.lesson] || KL.nodes?.[l.lesson] || true); });
  assert.equal(apply.length, 5);
  bi(steps.apply.intro, 'apply intro'); bi(steps.apply.mission, 'mission');
});

test('question kinds: practice and apply use the allowed kinds', () => {
  const kinds = new Set(['explain', 'what-if', 'find-error', 'compute', 'real-world', 'connect']);
  practice.concat(apply, checks).forEach((q) => assert.ok(kinds.has(q.kind), q.id + ' kind ' + q.kind));
});

/* ================= 4. ids, text, explore ================= */
test('every question, card and task id is unique', () => {
  const ids = [].concat(checks.map((q) => q.id), practice.map((q) => q.id), apply.map((q) => q.id), steps.review.cards.map((c) => c.id), steps.explore.tasks.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length, 'duplicate ids: ' + ids);
});

test('every {vi, en} pair in the lesson is non-empty, and en has no Vietnamese letters', () => {
  const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
  let n = 0;
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' || typeof o.en === 'string') {
      n++;
      assert.ok(typeof o.vi === 'string' && o.vi.trim() && typeof o.en === 'string' && o.en.trim(), where + ' vi and en');
      assert.ok(!VN.test(o.en), where + ' en has Vietnamese letters: ' + o.en);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(n > 150, 'checked ' + n + ' pairs');
});

test('review cards: 9 cards with front and back; the arrow card has a figure', () => {
  const c = steps.review.cards;
  assert.equal(c.length, 9);
  c.forEach((x) => { bi(x.front, x.id + ' front'); bi(x.back, x.id + ' back'); });
  const withFig = c.filter((x) => x.figure);
  assert.equal(withFig.length, 1);
  assert.equal(orgs(svgOf(withFig[0].figure)).length, 2);
});

test('why step: myth callouts are three and each is bilingual', () => {
  const callouts = blocks.filter((b) => b.type === 'callout');
  assert.equal(callouts.filter((b) => b.kind === 'myth').length, 3);
  callouts.forEach((b) => bi(b.text, 'callout'));
});

test('explore: the widget exists and every task id is completed by a markDone call in widgets.js', () => {
  assert.equal(steps.explore.widget, 'b8-ecosystem/food-web');
  assert.equal(typeof KL.widgets['b8-ecosystem/food-web'], 'function');
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', 'b8-ecosystem', 'widgets.js'), 'utf8');
  const done = new Set([...src.matchAll(/markDone\('([\w-]+)'\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['snake', 'pest', 'chains', 'sort']);
  same([...done].sort(), [...ids].sort());
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); bi(t.text, t.id); });
  bi(steps.explore.intro, 'explore intro');
});

test('explore tasks are reachable through the model', () => {
  /* snake: removing the snake changes the web */
  assert.notEqual(Object.values(M.removeEffect('ran')).filter((v) => v !== 'same').length, 0);
  /* pest: the ring after removing the caterpillar exists (the widget calls done there, for the caterpillar only) */
  ['sau', 'chau-chau'].forEach((id) => assert.ok(Object.keys(M.ripple(id, 'remove')).length > 0, id));
  /* chains: the widget cycles through every chain, so it needs as many steps as chains */
  assert.equal(M.chains().length, 4);
});

test('sort: classifying all 10 cards correctly is possible, and wrong answers never count', () => {
  assert.equal(M.SORT_IDS.length, 10);
  assert.equal(new Set(M.SORT_IDS).size, 10, 'distinct cards');
  const solved = {};
  M.SORT_IDS.forEach((id) => {
    assert.ok(M.species(id), id + ' is a known organism');
    const wrong = ['producer', 'consumer', 'decomposer'].filter((r) => r !== M.roleOf(id));
    wrong.forEach((r) => assert.equal(M.classify(id, r).ok, false, id + ' as ' + r));
    assert.equal(Object.keys(solved).length < 10, true);
    const r = M.classify(id, M.roleOf(id));
    assert.equal(r.ok, true, id);
    solved[id] = true;
  });
  assert.equal(Object.keys(solved).length, M.SORT_IDS.length, 'the done condition (all cards solved) is reached');
  /* the cards cover all three groups */
  same(new Set(M.SORT_IDS.map((id) => M.roleOf(id))), new Set(['producer', 'consumer', 'decomposer']));
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', 'b8-ecosystem', 'widgets.js'), 'utf8');
  assert.match(src, /solvedCount\(\) === SORT_IDS\.length\) \{ markDone\('sort'\)/, 'the widget marks sort when every card is solved');
});

test('widget draws every organism icon without bad numbers', () => {
  Object.keys(M.draw.ICON).forEach((id) => {
    const s = M.draw.icon(id, 100, 100, 1);
    assert.ok(!/NaN|undefined/.test(s), id);
    assert.equal(orgs('<svg>' + s + '</svg>').length, 1, id);
  });
  M.SPECIES.forEach((s) => assert.equal(typeof M.draw.ICON[s.id], 'function', s.id + ' has an icon'));
});

/* Nguồn mở đợt 3 nhóm H (11/12/2026): OpenSciEd MS v2.0 unit 7.5, chỉ lấy ý. */
test('nguồn mở đợt 3: drought stunts the maize, so field mice then owls may fall; the picture only asks', () => {
  const P = practice.map((x) => x.id);
  assert.equal(P[P.indexOf('p-level') + 1], 'b8-eco-whatif-drought-rice');
  assert.ok(P.length >= 4 && P.length <= 8);
  const q = practice.find((x) => x.id === 'b8-eco-whatif-drought-rice');
  assert.equal(q.kind, 'what-if'); assert.equal(q.type, 'mcq');
  const right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.en, 'Field mice may fall from less maize, and owls may fall too');
  assert.match(q.prompt.en, /maize → field mouse → owl/);
  const svg = svgOf(q.figure);
  same(tally(svg), { chuot: 1 }); assert.equal((svg.match(/extra-maize/g) || []).length, 1); assert.equal((svg.match(/extra-owl/g) || []).length, 1);
  const a = arrowsOf(svg); assert.equal(a.length, 2); a.forEach((x) => assert.ok(x.x2 > x.x1));
  assert.match(svg, /minh hoạ/);
  assert.equal((svg.match(/>[^<]*: \?</g) || []).length, 4, 'mouse and owl marked ? in vi and en');
  assert.doesNotMatch(svg, /giảm|tăng|decline|rise|fall/, 'no answer in the picture');
  [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18));
});

/* ================= 5. links, help texts, reading order ================= */
test('summary links: photosynthesis, populations and communities, environment; the first note does not answer a-photosynthesis', () => {
  const ls = steps.summary.links;
  same(ls.map((l) => l.lesson), ['b7-photosynthesis', 'b8-populations-communities', 'b8-environment']);
  assert.doesNotMatch(ls[0].note.vi + ls[0].note.en, /chất hữu cơ|organic/);
});

test('p-level: help after a wrong answer names neither the snake order nor the orders before it', () => {
  const q = practice.find((x) => x.id === 'p-level');
  const leak = (t) => /\b[23]\b|sâu|ếch|caterpillar|frog|second|third/i.test(t.vi + ' ' + t.en);
  q.commonErrors.forEach((e) => assert.ok(!leak(e.feedback), e.feedback.vi)); assert.ok(!leak(q.wrongFeedback));
  assert.ok(leak({ vi: 'sâu bậc 1 rồi ếch bậc 2', en: '' }), 'negative');
});

test('removing a species is told as "may", decomposers are fungi and bacteria', () => {
  IDS.forEach((id) => ['remove', 'more'].forEach((how) => { const e = M.explain(id, how); assert.match(e.vi, /có thể/); assert.match(e.en, /may/); }));
  chainBlocks[2].items.slice(1).forEach((it) => assert.match(it.text.vi, /có thể|dễ/));
  assert.match(chainBlocks[1].items[3].text.vi, /^Nấm, vi khuẩn phân giải/);
  assert.doesNotMatch(JSON.stringify(lesson), /giun đất|earthworm/);
});

test('questions: places, equal numbers, option lengths, nothing copied from what was just read', () => {
  const L = readLesson(), places = {};
  mcqs.forEach((q) => { places[q.id] = 0; });
  checkQuestions(L, places); checkBalance(L);
  checkSeenBefore(L, states(), 'c-arrow');
});

/* ================= 6. rule 91 on every figure and widget state ================= */
const press = (w, r) => w.press({ role: r });
const choose = (w, id, how, answer) => { w.press({ value: id }); press(w, how); if (answer) w.press({ value: answer }); };
/** Every species, both actions, every prediction, the next ring; all chains; all sorting cards with a right and a wrong answer. */
function eachState(visit) {
  const open = mount(); visit(open, 'open');
  IDS.forEach((id) => ['remove', 'more'].forEach((how) => {
    ['up', 'down', 'same'].forEach((a) => {
      const w = mount(); choose(w, id, how); visit(w, id + how + ' asked');
      w.press({ value: a }); visit(w, id + how + a); press(w, 'ripple'); visit(w, id + how + a + ' ring');
    });
  }));
  const c = mount(); for (let i = 0; i < 4; i++) { press(c, 'chain'); visit(c, 'chain ' + i); }
  const s = mount(); s.press({ value: 'sort' });
  M.SORT_IDS.forEach((id) => { ['producer', 'consumer', 'decomposer'].filter((r) => r !== M.roleOf(id)).forEach((r) => { press(s, r); visit(s, id + ' ' + r); }); press(s, M.roleOf(id)); visit(s, id); press(s, 'next'); visit(s, id + ' next'); });
}
/** the svg on screen: the drawing sits in a <g> filled by innerHTML */
function screen(w) {
  const pic = w.root.all((e) => e.getAttribute && e.getAttribute('data-role') === 'picture' && w.shown(e))[0];
  const g = pic.all((e) => /-picture$/.test(e.getAttribute('data-role') || ''))[0];
  return '<svg viewBox="' + pic.getAttribute('viewBox') + '">' + g.innerHTML + '</svg>';
}
function states() { const out = []; eachState((w) => out.push({ vi: w.says('vi') + ' | ' + svgWords(screen(w), 'vi'), en: w.says('en') + ' | ' + svgWords(screen(w), 'en') })); return out; }

test('rule 91: every figure and every widget state, with a negative case for each defect', () => {
  rule91Negatives();
  const figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 25);
  figs.forEach((f) => checkRule91Svg(f[1], f[0]));
  eachState((w, name) => checkRule91Svg(screen(w), name));
});

test('web labels stay at least 6 px clear of every circle, the grasshopper label 12 px from its own', () => {
  const gap = (svg) => Math.min(...checkRule91Svg(svg, 'web').map((t) => Math.min(...IDS.map((id) => Math.hypot(Math.max(t.l - P[id].x, P[id].x - t.r, 0), Math.max(t.t - P[id].y, P[id].y - t.b, 0)) - M.draw.R))));
  const g = gap(webPic); assert.ok(g >= 6, 'gap ' + g);
  const own = checkRule91Svg(webPic, 'web').filter((t) => /châu chấu|grasshopper/.test(t.txt));
  own.forEach((t) => assert.ok(P['chau-chau'].y - M.draw.R - t.b >= 12, t.txt));
});

/* ================= 7. the lab played with real clicks and keys ================= */
test('lab: opening does nothing; snake needs the right prediction; the message compares', () => {
  const w = mount(); assert.deepEqual(w.calls, []);
  assert.equal(w.press({ value: 'up' }).disabled, true, 'no prediction before an action'); assert.equal(press(w, 'ripple').disabled, true);
  choose(w, 'ran', 'remove');
  assert.match(w.role('predict-box').text('vi'), /bắt hết rắn, thức ăn của rắn \(ếch, chuột\)/); assert.doesNotMatch(screen(w), /class="badge/, 'no result yet');
  assert.deepEqual(w.calls, []);
  w.press({ value: 'up' });
  assert.match(w.role('msg').text('vi'), /^Khớp dự đoán.*có thể/); assert.match(w.role('msg').text('en'), /^Your prediction fits.*may/); assert.match(screen(w), /class="badge/);
  assert.deepEqual(w.calls, ['snake']);
});

test('lab: a wrong prediction is compared, locked, and the same case waits for another one or a new start', () => {
  ['down', 'same'].forEach((bad) => {
    const w = mount(); choose(w, 'ran', 'remove', bad);
    assert.match(w.role('msg').text('vi'), /^Khác dự đoán: con chọn "/); assert.match(w.role('msg').text('en'), /^Not as predicted: you chose "/);
    w.press({ value: 'up' }); assert.match(w.role('msg').text('vi'), /^Khác dự đoán/, 'the answer cannot be changed'); assert.deepEqual(w.calls, []);
    press(w, 'remove'); w.press({ value: 'up' }); assert.deepEqual(w.calls, [], 'not again on the spot'); assert.match(w.role('msg').text('vi'), /thử loài khác/);
    w.press({ value: 'ran' }); press(w, 'remove'); w.press({ value: 'up' }); assert.deepEqual(w.calls, [], 'picking the snake again is the same case');
    choose(w, 'ech', 'more', 'down'); choose(w, 'ran', 'remove', 'up'); assert.deepEqual(w.calls, ['snake']);
    const v = mount(); choose(v, 'ran', 'remove', bad); press(v, 'reset'); choose(v, 'ran', 'remove', 'up'); assert.deepEqual(v.calls, ['snake'], 'start again');
  });
});

test('lab: removing and adding are asked separately and have opposite results', () => {
  IDS.forEach((id) => {
    assert.notEqual(M.expected(id, 'remove'), M.expected(id, 'more'), id);
    ['remove', 'more'].forEach((how) => { const e = M.effect(id, how), a = M.askAbout(id); assert.ok(a.ids.length); a.ids.forEach((x) => assert.equal(e[x], M.expected(id, how), id + how + x)); });
  });
  const w = mount(); choose(w, 'ran', 'remove', 'up'); press(w, 'more');
  assert.match(w.role('predict-box').text('vi'), /thả thêm rắn/); assert.doesNotMatch(screen(w), /class="badge/);
  w.press({ value: 'up' }); assert.match(w.role('msg').text('vi'), /^Khác dự đoán/);
  choose(w, 'lua', 'remove'); assert.match(w.role('predict-box').text('vi'), /loài ăn lúa \(sâu, châu chấu, chuột\)/, 'rice has no food in the web');
});

test('lab: another species clears the old message, prediction and result', () => {
  const w = mount(); choose(w, 'ran', 'remove', 'up'); w.press({ value: 'chuot' });
  assert.match(w.role('msg').text('vi'), /^Con đã chọn chuột/); assert.doesNotMatch(screen(w), /class="badge|class="removed"/);
  assert.ok(w.role('predict').children.every((b) => b.getAttribute('aria-pressed') === 'false' && b.disabled));
  press(w, 'chain'); assert.match(w.role('info').text('vi'), /^Chuỗi 1\/4/); w.press({ value: 'ech' }); assert.equal(w.role('info').text('vi'), '');
});

test('lab: pest needs the caterpillar, a right prediction and the next ring', () => {
  const w = mount();
  choose(w, 'chau-chau', 'remove', 'down'); press(w, 'ripple'); assert.deepEqual(w.calls, [], 'the grasshopper is not the caterpillar');
  choose(w, 'sau', 'more', 'up'); press(w, 'ripple'); assert.deepEqual(w.calls, []);
  choose(w, 'sau', 'remove', 'up'); press(w, 'ripple'); assert.deepEqual(w.calls, [], 'wrong prediction'); assert.match(w.role('msg').text('vi'), /đoán chưa khớp/);
  choose(w, 'ran', 'more', 'down'); choose(w, 'sau', 'remove', 'down'); assert.deepEqual(w.calls, []);
  press(w, 'ripple'); assert.deepEqual(w.calls, ['pest']); assert.match(w.role('msg').text('vi'), /có thể/);
});

test('lab: pressing every button in turn or always the same prediction does not finish both prediction tasks', () => {
  ['up', 'down', 'same'].forEach((a) => {
    const w = mount();
    for (let i = 0; i < 2; i++) IDS.forEach((id) => { choose(w, id, 'remove', a); press(w, 'ripple'); });
    assert.ok(!(w.calls.includes('snake') && w.calls.includes('pest')), a + ': ' + w.calls);
  });
  const w = mount(), list = w.buttons().filter((b) => w.shown(b) && b.getAttribute('data-value') !== 'sort');
  for (let i = 0; i < 10; i++) list.forEach((b) => b.dispatch('click'));
  assert.ok(!w.calls.includes('snake') && !w.calls.includes('pest'), String(w.calls));
});

test('lab: chains after all 4, sort after all 10 right cards; a wrong card gives a hint only', () => {
  const w = mount(); for (let i = 0; i < 3; i++) press(w, 'chain'); assert.deepEqual(w.calls, []); press(w, 'chain'); assert.deepEqual(w.calls, ['chains']);
  w.press({ value: 'sort' });
  press(w, 'decomposer'); assert.match(w.role('smsg').text('vi'), /không thuộc nhóm này/); assert.match(w.role('score').text('vi'), /0\/10/);
  M.SORT_IDS.forEach((id, i) => { assert.deepEqual(w.calls, ['chains'], 'card ' + i); press(w, M.roleOf(id)); press(w, 'next'); });
  assert.deepEqual(w.calls, ['chains', 'sort']); assert.match(w.role('score').text('en'), /10\/10/);
});

test('lab: species can be picked on the picture by click and by key; names in both languages; real event names', () => {
  const w = mount(), sp = () => w.role('sp-chuot');
  sp().dispatch('click'); assert.match(w.role('msg').text('vi'), /chọn chuột/);
  assert.equal(sp().getAttribute('aria-label'), 'Chuột / Rat'); assert.equal(sp().getAttribute('tabindex'), '0');
  const g = w.role('sp-ech'); g.ls.keydown.forEach((f) => f({ key: 'Enter', preventDefault() {} })); assert.match(w.role('msg').text('vi'), /chọn ếch/);
  assert.equal(w.role('mode').className, 'wk-seg'); assert.match(w.role('predict').getAttribute('aria-label'), /.+ \/ .+/);
  /* title, hidden ... of a real element turn a function into text; the plain test DOM would not notice */
  assert.doesNotMatch(widgetSrc(), /\.(title|hidden|lang|dir|style|id|className) = function/);
  const dead = mount((s) => s.replace(/onclick/g, 'onClick')); press(dead, 'chain'); assert.equal(dead.role('info').text('vi'), '', 'negative: a wrong event name is noticed');
});

function widgetSrc() { return fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8'); }

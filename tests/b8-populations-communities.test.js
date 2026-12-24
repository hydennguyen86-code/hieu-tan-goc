'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-populations-communities';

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
var UNIT = { vi: 'cây/m²', en: 'plants/m²' };   // numeric questions that print their unit in the prompt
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

/* ================= b8-populations-communities ================= */
/* Source question set, round 3 group H (11/12/2026): OpenSciEd MS v2.0 unit 7.5, CC BY-NC 4.0, ideas only. */
var PLACES = { 'b8-pc-c1': 0, 'b8-pc-chk-rabbit-table': 0, 'b8-pc-c2': 1, 'b8-pc-whatif-cabbage-area': 0, 'b8-pc-p4': 0, 'b8-pc-p5': 0, 'b8-pc-p6': 0, 'b8-pc-a1': 0, 'b8-pc-a2': 0, 'b8-pc-a3': 0, 'b8-pc-a4': 0, 'b8-pc-apply-fish-season': 0 };
var TRUE_KIND = { lotus: 'population', pond_fish: 'community', forest: 'community', cabbage: 'population' };
var ALL_TASKS = ['predict', 'classify', 'pyramids', 'diversity'];
function part(w, v) { return w.press({ value: v }); }
function click(w, r) { return w.press({ role: r }); }
function pyramid(w, letter, trend) { w.press({ value: letter }); return w.press({ value: trend }); }
function pair(w, a, b, i) { w.press({ value: a }); w.press({ value: b }); return w.press({ value: String(i) }); }
/** answers the four scenarios of the round; right(k) says whether answer k should be right */
function sortRound(w, round, ok) {
  w.model.scenarioOrder(round).forEach(function (id, k) {
    var t = TRUE_KIND[id], other = t === 'population' ? 'community' : 'population';
    click(w, 'pick-' + (ok(k) ? t : other));
    click(w, 'next-card');
  });
}
function order(w, r) { return Array.from(w.model.pyramidOrder(r)); }
function solveAll(w) {
  click(w, 'pred-comm'); sortRound(w, 0, function () { return true; });
  part(w, 'density'); ['A', 'B', 'C'].forEach(function (l, i) { pyramid(w, l, order(w, 0)[i]); });
  part(w, 'diversity'); pair(w, 'grassland', 'tropical', 1); pair(w, 'desert', 'tropical', 1); pair(w, 'temperate', 'desert', 0);
}
/** Every state a child can reach in few steps, named. */
function eachState(visit) {
  var w = mount(); visit(w, 'open');
  click(w, 'pred-pop'); visit(w, 'wrong guess'); click(w, 'pred-next'); visit(w, 'second guess'); click(w, 'pred-pop'); visit(w, 'right guess');
  [true, false].forEach(function (good) { [0, 1].forEach(function (r) { var v = mount(); click(v, 'pred-comm'); if (r) click(v, 'sort-again'); v.model.scenarioOrder(r).forEach(function (id) { var t = TRUE_KIND[id]; click(v, 'pick-' + (good ? t : t === 'population' ? 'community' : 'population')); visit(v, 'sort ' + r + good + id); click(v, 'next-card'); visit(v, 'next ' + r + good + id); }); }); });
  [0, 1, 2, 3, 4].forEach(function (r) { ['growing', 'stable', 'declining'].forEach(function (k) {
    var v = mount(); part(v, 'density'); visit(v, 'pyramids'); for (var i = 0; i < r; i++) click(v, 'pyr-again');
    ['A', 'B', 'C'].forEach(function (l) { v.press({ value: l }); visit(v, 'ask ' + r + l); v.press({ value: k }); visit(v, 'told ' + r + l + k); });
  }); });
  ['grassland', 'tropical', 'desert', 'temperate'].forEach(function (a, i, L) { L.forEach(function (b) { if (a !== b) [0, 1].forEach(function (k) {
    var v = mount(); part(v, 'diversity'); visit(v, 'diversity'); v.press({ value: a }); visit(v, 'one ' + a); v.press({ value: b }); visit(v, 'pair ' + a + b); v.press({ value: String(k) }); visit(v, 'told ' + a + b + k);
  }); }); });
  var all = mount(); solveAll(all); visit(all, 'all done');
}
function states() { var out = []; eachState(function (w) { out.push({ vi: w.says('vi') + ' | ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + svgWords(w.svg(), 'en') }); }); return out; }

test('places, kinds, step sizes and answers', function () {
  var lesson = readLesson(), s = lesson.steps, Q = checkQuestions(lesson, PLACES);
  assert.equal(lesson.version, 5);
  var B = s.why.blocks, P = s.practice.questions.map(function (x) { return x.id; }), A = s.apply.questions.map(function (x) { return x.id; });
  var c1 = B.findIndex(function (b) { return b.type === 'check' && b.question.id === 'b8-pc-c1'; });
  assert.equal(B[c1 + 1].question.id, 'b8-pc-chk-rabbit-table');
  assert.equal(P[P.indexOf('b8-pc-p2') + 1], 'b8-pc-whatif-cabbage-area');
  assert.equal(A[A.indexOf('b8-pc-a4') + 1], 'b8-pc-apply-fish-season');
  assert.ok(B.length <= 14 && P.length >= 4 && P.length <= 8 && A.length >= 2 && A.length <= 5);
  assert.equal(Q['b8-pc-whatif-cabbage-area'].kind, 'what-if');
  assert.equal(Q['b8-pc-apply-fish-season'].kind, 'real-world');
  assert.equal(right(Q['b8-pc-chk-rabbit-table'], 'en'), 'Population size rises and falls over time');
  assert.equal(right(Q['b8-pc-whatif-cabbage-area'], 'en'), '2 plants/m²');
  assert.equal(1200 / 600, 2); assert.equal(3000 / 600, 5); assert.equal(600 / 1200, 0.5);
  assert.deepEqual(Q['b8-pc-whatif-cabbage-area'].options.map(function (o) { return o.text.vi; }), ['2 cây/m²', '5 cây/m²', '0,5 cây/m²']);
  assert.equal(right(Q['b8-pc-apply-fish-season'], 'en'), 'Keeps adult fish to produce offspring and avoid sharp population decline');
  assert.equal(Q['b8-pc-p2'].answer, 3000 / 750);
  assert.ok(B.findIndex(function (b) { return b.kind === 'myth'; }) > c1, 'the callout "one species is not enough" comes after c1');
  var species = { 'Rừng nhiệt đới': 320, 'Rừng ôn đới': 140, 'Đồng cỏ': 65, 'Sa mạc': 18 }, items = Q['b8-pc-p3'].items.map(function (i) { return i.text.vi; });
  assert.deepEqual(items, Object.keys(species).sort(function (a, b) { return species[b] - species[a]; }));
  items.forEach(function (n) { assert.ok(Q['b8-pc-p3'].prompt.vi.toLowerCase().includes(n.toLowerCase() + ' ' + species[n] + ' loài'), n); });
  checkBalance(lesson);
});

test('help after a wrong answer never gives the answer', function () {
  function leaks(Q) {
    var out = [], p2 = Q['b8-pc-p2'], p3 = Q['b8-pc-p3'];
    ['vi', 'en'].forEach(function (l) {
      [p2.wrongFeedback].concat(p2.commonErrors.map(function (c) { return c.feedback; })).forEach(function (t) { if (numbersIn(t[l]).length) out.push('p2 ' + l); });
      p3.items.forEach(function (it) { if (p3.wrongFeedback[l].toLowerCase().includes(it.text[l].toLowerCase())) out.push('p3 ' + l); });
    });
    return out;
  }
  var Q = questions(readLesson());
  assert.deepEqual(leaks(Q), []);
  Q['b8-pc-p2'].wrongFeedback.vi = 'Lấy 3 000 chia cho 750.'; Q['b8-pc-p3'].wrongFeedback.en = 'End with desert.';
  assert.deepEqual(leaks(Q), ['p2 vi', 'p3 en']);
});

test('no question repeats what the pupil has just read', function () { checkSeenBefore(readLesson(), states(), 'b8-pc-c1'); });

test('Cat Ba langur: the wild range is the island, not the national park', function () {
  assert.doesNotMatch(JSON.stringify(readLesson()), /Vườn quốc gia|National Park/);
  assert.match(questions(readLesson())['b8-pc-a2'].prompt.vi, /đảo Cát Bà/);
});

test('rabbit bars are 0.6 px per rabbit on one baseline and carry the right numbers', function () {
  var svg = questions(readLesson())['b8-pc-chk-rabbit-table'].figure.svg;
  var bars = Array.from(svg.matchAll(/<rect class="bar" x="([\d.]+)" y="([\d.]+)" width="48" height="([\d.]+)"/g), function (m) { return { y: +m[2], h: +m[3] }; });
  assert.deepEqual(bars.map(function (b) { return Math.round(b.h / 0.6 * 1e6) / 1e6; }), [120, 180, 240, 150]);
  bars.forEach(function (b) { assert.ok(Math.abs(b.y + b.h - 196) < 1e-9); });
  ['120', '180', '240', '150'].forEach(function (n) { assert.match(svg, new RegExp('>' + n + '<')); });
  assert.match(svg, /minh hoạ/); assert.match(svg, /Survey year/);
});

test('the two 600 m² plots have equal drawn area, 200 plants for each dot; the new density is not printed', function () {
  var fig = questions(readLesson())['b8-pc-whatif-cabbage-area'].figure, svg = fig.svg, halves = svg.split('class="field"');
  var f = Array.from(svg.matchAll(/<rect class="field" x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"/g), function (m) { return m[1] * m[2]; });
  assert.equal(f.length, 2); assert.equal(f[1], f[0]);
  assert.deepEqual(halves.slice(1).map(function (h) { return h.split('class="dot"').length - 1; }), [3000 / 200, 1200 / 200]);
  assert.match(svg, />3 000 cây</); assert.match(svg, />1 200 cây</); assert.match(fig.alt.vi, /mỗi chấm là 200 cây/);
  assert.doesNotMatch(svg + fig.alt.vi + fig.alt.en, /cây\/m²|plants\/m²/);
});

test('the river picture asks, it does not answer', function () {
  var svg = questions(readLesson())['b8-pc-apply-fish-season'].figure.svg;
  assert.equal((svg.match(/class="fish"/g) || []).length, 4);
  assert.match(svg, /minh hoạ/); assert.match(svg, /Tạm ngừng đánh bắt\?/);
  assert.doesNotMatch(svg, /cá bố mẹ|suy giảm|offspring|decline/);
});

test('model: density needs a positive area or volume, trends and counts agree with the drawings', function () {
  var M = mount().model;
  assert.equal(M.density(3000, 750), 4); assert.equal(M.density(11250, 15), 750); assert.equal(M.density(5, 0), null);
  Object.keys(TRUE_KIND).forEach(function (k) { assert.equal(M.classifyScenario(k), TRUE_KIND[k]); });
  assert.deepEqual(Array.from(M.diversityOrder()), Array.from(M.BIOMES).sort(function (a, b) { return b.species - a.species; }).map(function (b) { return b.id; }));
  assert.notDeepEqual(Array.from(M.SHOWN), Array.from(M.diversityOrder()));
  Array.from(M.PYRAMIDS).forEach(function (p) {
    assert.equal(M.trend(p.pre, p.repro), p.id);
    var w = Array.from(M.draw.pyramidSvg(p.id, 'a', 'b').matchAll(/<rect class="age"[^>]* width="([\d.]+)"/g), function (m) { return +(m[1] / 1.2).toFixed(3); });
    assert.deepEqual(w, [p.post, p.repro, p.pre]);
  });
  [0, 1, 2, 3, 4].forEach(function (r) {
    var o = order({ model: M }, r);
    assert.deepEqual(o.slice().sort(), ['declining', 'growing', 'stable']);
    assert.notEqual(o.join(), 'growing,stable,declining', 'not the order of the answer buttons');
  });
});

test('rule 91: every figure and every widget state, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 18);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, name) { checkRule91Svg(w.svg(), name); });
});

test('lab: every part done with right answers, each task once', function () {
  var w = mount(); assert.deepEqual(w.calls, [], 'opening does nothing');
  solveAll(w); assert.deepEqual(w.calls, ALL_TASKS);
  assert.match(w.says('vi'), /Khớp dự đoán/);
});

test('part 1: a wrong guess is compared, locked, and needs another case', function () {
  var w = mount();
  assert.equal(click(w, 'pick-population').disabled, true, 'sorting waits for the guess');
  click(w, 'pred-pop');
  assert.match(w.role('predict-msg').text('vi'), /Khác dự đoán.*chọn quần thể.*quần xã/); assert.match(w.role('predict-msg').text('en'), /Not as predicted/);
  click(w, 'pred-comm'); assert.deepEqual(w.calls, [], 'no second try on the spot');
  click(w, 'pred-next'); click(w, 'pred-pop');
  assert.match(w.role('predict-msg').text('vi'), /^Khớp dự đoán/); assert.deepEqual(w.calls, ['predict']);
});

test('part 1: only the first choice of each scenario counts; start again lets the child recover', function () {
  var w = mount(); click(w, 'pred-comm');
  sortRound(w, 0, function (k) { return k > 1; });
  assert.deepEqual(w.calls, ['predict'], '2 of 4');
  assert.match(w.role('classify-msg').text('vi'), /Làm lại từ đầu/);
  sortRound(w, 0, function () { return true; }); assert.deepEqual(w.calls, ['predict'], 'corrected answers do not count');
  click(w, 'sort-again'); sortRound(w, 1, function (k) { return k > 0; }); assert.deepEqual(w.calls, ['predict', 'classify'], '3 of 4');
  var v = mount(); click(v, 'pred-comm'); click(v, 'pick-community');
  assert.equal(v.role('pick-population').className.includes('right'), false);
  assert.match(v.role('classify-msg').text('vi'), /Chưa đúng/);
});

test('part 2: the name comes after the answer; one wrong pyramid means a new round', function () {
  var w = mount(); part(w, 'density');
  w.press({ value: 'A' });
  assert.doesNotMatch(w.says('vi') + svgWords(w.svg(), 'vi'), /suy thoái|phát triển|Đáy/); assert.match(svgWords(w.svg(), 'vi'), /\?/);
  var o = order(w, 0), wrong = o[0] === 'growing' ? 'stable' : 'growing';
  w.press({ value: wrong }); assert.match(w.role('pyr-msg').text('vi'), /Khác dự đoán/);
  w.press({ value: o[0] }); assert.match(w.role('pyr-msg').text('vi'), /Khác dự đoán/, 'the first answer stays');
  pyramid(w, 'B', o[1]); pyramid(w, 'C', o[2]); assert.deepEqual(w.calls, []);
  assert.match(w.role('pyr-msg').text('vi'), /2\/3.*Làm lại từ đầu/);
  click(w, 'pyr-again'); ['A', 'B', 'C'].forEach(function (l, i) { pyramid(w, l, order(w, 1)[i]); });
  assert.deepEqual(w.calls, ['pyramids']);
});

test('part 3: counts come after the guess; three different pairs, two wrong ones end the round', function () {
  var w = mount(); part(w, 'diversity');
  w.press({ value: 'desert' }); w.press({ value: 'tropical' });
  assert.match(svgWords(w.svg(), 'vi'), /\? loài/); assert.doesNotMatch(w.says('vi') + svgWords(w.svg(), 'vi'), /260|\d loài/);
  w.press({ value: '1' }); assert.match(w.role('div-msg').text('vi'), /^Khớp dự đoán/); assert.match(svgWords(w.svg(), 'vi'), /260 loài/);
  w.press({ value: '1' }); pair(w, 'tropical', 'desert', 0); assert.match(w.role('div-msg').text('vi'), /Số cặp đúng: 1/, 'the same pair counts once');
  pair(w, 'grassland', 'temperate', 0); assert.match(w.role('div-msg').text('vi'), /Khác dự đoán: con chọn đồng cỏ/);
  pair(w, 'grassland', 'desert', 1); assert.match(w.role('div-msg').text('vi'), /Làm lại từ đầu/);
  pair(w, 'grassland', 'tropical', 1); assert.deepEqual(w.calls, []);
  click(w, 'div-again'); pair(w, 'grassland', 'tropical', 1); pair(w, 'temperate', 'desert', 0); assert.deepEqual(w.calls, []);
  pair(w, 'grassland', 'desert', 0); assert.deepEqual(w.calls, ['diversity']);
});

test('pressing every button in turn, many times over, completes neither the pyramids nor the diversity part', function () {
  ['density', 'diversity'].forEach(function (v) {
    [false, true].forEach(function (back) {
      var w = mount(); part(w, v);
      var list = w.buttons().filter(function (b) { return w.shown(b) && !['classify', 'density', 'diversity'].includes(b.getAttribute('data-value')); });
      if (back) list.reverse();
      for (var i = 0; i < 40; i++) list.forEach(function (b) { b.dispatch('click'); });
      assert.deepEqual(w.calls, [], v);
    });
    [0, 1, 2].forEach(function (same) {   // always the same answer button
      var w = mount(); part(w, v); if (v === 'diversity' && same > 1) return;
      for (var i = 0; i < 12; i++) {
        if (v === 'density') ['A', 'B', 'C'].forEach(function (l) { pyramid(w, l, ['growing', 'stable', 'declining'][same]); });
        else ['grassland', 'tropical', 'desert', 'temperate', 'grassland'].forEach(function (id, k, L) { if (k) pair(w, L[k - 1], id, same); });
        click(w, v === 'density' ? 'pyr-again' : 'div-again');
      }
      assert.deepEqual(w.calls, [], v + ' always button ' + same);
    });
  });
});

test('buttons: the chosen part is shown by aria-pressed, groups are named in both languages, real event names', function () {
  var w = mount(), view = w.role('view');
  assert.equal(view.className, 'wk-seg'); assert.match(view.getAttribute('aria-label'), /.+ \/ .+/);
  assert.deepEqual(view.children.map(function (b) { return b.getAttribute('aria-pressed'); }), ['true', 'false', 'false']);
  part(w, 'diversity');
  assert.deepEqual(view.children.map(function (b) { return b.getAttribute('aria-pressed'); }), ['false', 'false', 'true']);
  assert.ok(w.buttons().every(function (b) { return b.className === 'wk-btn' || b.parentNode.className === 'wk-seg'; }));
  var dead = mount(function (s) { return s.replace(/onclick/g, 'onClick'); });
  click(dead, 'pred-comm'); assert.deepEqual(dead.calls, [], 'negative: a wrong event name is noticed');
});

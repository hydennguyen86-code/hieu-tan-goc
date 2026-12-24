'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 's5-flowers';

/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 23, EN >= 18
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
    assert.ok(t.fs >= (t.en ? 18 : 23) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])[ckm]?m(?![a-zà-ỹ])/g, '');   // mm, cm, m, km are the same in both languages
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
  s = s.replace(/(\d+) tuổi rưỡi/g, '$1.5');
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
  lesson.steps.why.blocks.forEach(function (b) { (b.items || []).forEach(function (it) { assert.ok(wordCount(it.text.vi) <= 14 && wordCount(it.text.en) <= 20, 'chain line: ' + it.text.vi); }); });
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

/* ================= s5-flowers ================= */
var PLACES = { 'c-pollen': 1, 'p-stage': 2, 'p-petal': 1, 'p-seed': 0, 'p-both': 2, 'a-pumpkin': 1, 'a-fruit': 2 };
/* Every right answer word for word, in both languages */
var ANSWERS = {
  'c-pollen': ['Tạo hạt phấn của mình', 'Make pollen of its own'],
  'p-stage': ['Ống phấn chưa kịp mọc tới noãn trong bầu', 'The pollen tube has not reached an ovule yet'],
  'p-petal': ['Hoa chưa thụ phấn nên không có hạt', 'The flower is not pollinated, so no seeds'],
  'p-seed': ['Ít nhất 6 noãn đã được thụ tinh', 'At least 6 ovules were fertilised'],
  'p-both': ['Đây là hoa lưỡng tính, vì có cả nhị và nhuỵ', 'It is bisexual, with both stamens and pistil'],
  'a-pumpkin': ['Hoa không nhận phấn, khó ra quả', 'It gets no pollen and rarely fruits'],
  'a-fruit': ['Hoa đực không có bầu nhuỵ', 'Male flowers lack an ovary']
};
var TASKS = ['bee', 'stigma', 'fertilised', 'fruit'];
var CASE_ANSWERS = ['stamen', 'stigma', 'ovule', 'fruit-seed', 'male', 'stigma', 'ovule', 'ovary'];   // trip 1, then trip 2
var ORDERS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
function parts(svg, part) { return (svg.match(new RegExp('data-part="' + part + '"', 'g')) || []).length; }
function where(w) { return ['trip', 'leg'].map(function (k) { return +w.buttons().find(function (b) { return b.getAttribute('data-' + k) !== null && b.getAttribute('aria-pressed') === 'true'; }).getAttribute('data-' + k); }); }
function at(w) { var p = where(w); return p[0] * 4 + p[1]; }
function pick(w, id) { return w.press({ choice: String(w.model.CASES[at(w)].options.findIndex(function (o) { return o.id === id; })) }); }
function right2(w) { return pick(w, CASE_ANSWERS[at(w)]); }
function wrong(w) { return pick(w, w.model.CASES[at(w)].options.find(function (o) { return o.id !== CASE_ANSWERS[at(w)]; }).id); }
function go(w, role) { var b = w.role(role); assert.ok(w.shown(b), role + ' is on screen'); b.dispatch('click'); }
function msg(w, l) { return w.role('msg').text(l || 'vi'); }

test('model: right places, the first prediction counts, a wrong case opens again only after ANOTHER case is right', function () {
  var M = mount().model, L = readLesson();
  assert.equal(L.version, 6);
  assert.deepEqual(Array.from(M.CASES, function (c) { return c.answer; }), CASE_ANSWERS);
  assert.deepEqual(Array.from(M.CASES, function (c) { return c.options.findIndex(function (o) { return o.id === c.answer; }); }), [0, 1, 2, 0, 1, 2, 0, 1], 'the right button moves');
  assert.deepEqual(L.steps.explore.tasks.map(function (t) { return t.id; }), TASKS); assert.deepEqual(Array.from(M.LEGS), TASKS);
  var g = M.newGame();
  assert.equal(g.guess(1, 'stigma'), null, 'leg 2 waits for leg 1');
  assert.equal(g.guess(0, 'petal'), false); assert.equal(g.guess(0, 'stamen'), null, 'locked');
  assert.equal(g.guess(1, 'petal'), false); assert.equal(g.guess(0, 'stamen'), null, 'a wrong case does not unlock');
  assert.equal(g.guess(2, 'ovule'), true); assert.equal(g.guess(0, 'stamen'), true); assert.equal(g.guess(1, 'stigma'), true);
  /* fertilisation never comes before pollination */
  g.reset(); ['stamen', 'stigma', 'ovule', 'fruit-seed'].forEach(function (id, i) { for (var k = i + 1; k < 4; k++) assert.equal(g.reachable(k), false); assert.equal(g.guess(i, id), true); });
});

test('pictures: right parts for each flower, tube from stigma to an ovule, wilted flower away from the stalk', function () {
  var M = mount().model, D = M.draw;
  [[D.flower(0, 0, 1), 2, 1, 3], [D.flower(0, 0, 1, { kind: 'male' }), 2, 0, 0], [D.flower(0, 0, 1, { kind: 'female' }), 0, 1, 3],
    [D.pumpkinFlower(0, 0, 1, { kind: 'male' }), 1, 0, 0], [D.pumpkinFlower(0, 0, 1, { kind: 'female' }), 0, 1, 5]].forEach(function (x) {
    assert.deepEqual([parts(x[0], 'anther'), parts(x[0], 'stigma'), parts(x[0], 'ovule'), parts(x[0], 'ovary')], [x[1], x[2], x[3], x[2]]);
  });
  assert.equal(parts(D.bee(0, 0, 1, false), 'pollen'), 0); assert.equal(parts(D.bee(0, 0, 1, true), 'pollen'), 1);
  [[D.flower(0, 0, 1, { stage: 'stigma' }), D.flower(0, 0, 1, { stage: 'fertilised' })], [D.pumpkinFlower(0, 0, 1, { kind: 'female', stage: 'stigma' }), D.pumpkinFlower(0, 0, 1, { kind: 'female', stage: 'fertilised' })]].forEach(function (p) {
    assert.deepEqual([parts(p[0], 'pollen'), parts(p[0], 'tube'), parts(p[1], 'pollen'), parts(p[1], 'tube')], [1, 0, 1, 1]);
    var end = p[1].match(/data-part="tube" d="[^"]* ([^\s"]+) ([^\s"]+)"/), eggs = Array.from(p[1].matchAll(/data-part="ovule" cx="(\S+)" cy="(\S+)"/g), function (m) { return m[1] + ',' + m[2]; });
    assert.ok(eggs.includes(end[1] + ',' + end[2]), 'the tube ends in an ovule');
  });
  assert.equal(parts(D.fruit(0, 0, 1), 'seed'), 3); assert.ok(parts(D.pumpkinFruit(0, 0, 1), 'seed') > 3); assert.equal(parts(D.pumpkinFruit(0, 0, 1), 'fruit'), 1);
  /* the pistil picture of the why step names the four parts, the stamen picture its two */
  var ch = readLesson().steps.why.blocks[0].items; ['Bao phấn', 'Chỉ nhị'].forEach(function (t) { assert.ok(svgWords(ch[1].svg, 'vi').includes(t)); }); ['Đầu nhuỵ', 'Vòi nhuỵ', 'Bầu nhuỵ', 'Noãn'].forEach(function (t) { assert.ok(svgWords(ch[2].svg, 'vi').includes(t)); });
  var f = questions(readLesson())['a-fruit'].figure, svg = f.svg, cx = +svg.match(/young-fruit" cx="(\d+)"/)[1];
  assert.doesNotMatch(svg, /<image/, 'the old photo is gone');
  assert.ok(+svg.match(/data-part="stalk" d="M(\d+)/)[1] < cx && +svg.match(/data-part="wilted-female"[^>]*><path d="M(\d+)/)[1] > cx, 'stalk and wilted flower at opposite ends');
  assert.equal(parts(svg, 'wilted-male'), 1);
});

test('the widget: each task played by its text, in trip 1 and in trip 2', function () {
  var T = readLesson().steps.explore.tasks;
  T.forEach(function (t, i) { assert.match(t.text.vi, new RegExp('^Chặng ' + (i + 1) + ': đoán đúng ngay lần đầu')); assert.match(t.text.en, new RegExp('^Leg ' + (i + 1) + ': right at the first try')); });
  [0, 1].forEach(function (trip) {
    var w = mount(); assert.deepEqual(w.calls, [], 'opening does nothing');
    w.press({ trip: String(trip) });
    TASKS.forEach(function (id, i) {
      assert.deepEqual(where(w), [trip, i]); assert.match(msg(w), /Con bấm một ô để đoán/); assert.ok(!w.shown(w.role('next')));
      right2(w); assert.deepEqual(w.calls, TASKS.slice(0, i + 1)); assert.match(msg(w), /^Đúng rồi!/); assert.match(msg(w, 'en'), /^Right!/);
      go(w, 'next');
    });
    assert.deepEqual(where(w), [1 - trip, 0], 'then the other trip');
    for (var k = 0; k < 4; k++) { right2(w); if (k < 3) go(w, 'next'); }
    assert.deepEqual(w.calls, TASKS, 'a task is told once'); assert.ok(!w.shown(w.role('next'))); go(w, 'again'); assert.deepEqual(where(w), [0, 0]); assert.match(msg(w), /để đoán/);
  });
});

test('before the prediction nothing is given away; after a wrong one the result and the lock are shown', function () {
  var w = mount(), M = w.model;
  for (var i = 0; i < 8; i++) {
    var c = M.CASES[i], before = w.role('ask').text('vi') + ' ' + msg(w) + ' ' + w.role('picture').getAttribute('aria-label');
    assert.ok(!before.toLowerCase().includes(c.options.find(function (o) { return o.id === c.answer; }).label.vi.toLowerCase()) || c.answer === 'male', 'case ' + i + ': ' + before);
    var drawn = w.role('picture').innerHTML;
    wrong(w);
    assert.notEqual(w.role('picture').innerHTML, drawn, 'the result is drawn');
    assert.ok(msg(w).startsWith('Khác với dự đoán.') && msg(w).includes(c.show.vi) && /tạm khoá/.test(msg(w))); assert.ok(msg(w, 'en').startsWith('Not what you predicted.') && msg(w, 'en').includes(c.show.en));
    assert.ok(wordCount(msg(w)) <= 70, wordCount(msg(w)) + ' words');
    if (i < 7) go(w, 'next');
  }
  assert.deepEqual(w.calls, []); assert.ok(w.shown(w.role('again')), 'all eight wrong: there is a way on');
  [3, 7].forEach(function (k) { var v = mount(); if (k > 3) v.press({ trip: '1' }); for (var j = 0; j < 4; j++) { right2(v); if (j < 3) go(v, 'next'); } assert.match(msg(v), /đừng chọc ong; người dị ứng ong cần tránh xa/); assert.match(msg(v, 'en'), /never poke bees; anyone allergic/); });
});

test('wrong, then another button in the same leg: not finished; opens again only after another leg is right', function () {
  for (var i = 0; i < 4; i++) {
    var w = mount(); for (var k = 0; k < i; k++) { right2(w); go(w, 'next'); }
    var had = w.calls.slice(); wrong(w); right2(w); assert.deepEqual(w.calls, had, 'leg ' + (i + 1));
    w.press({ trip: '1' }); w.press({ trip: '0' }); for (k = 0; k < i; k++) w.press({ leg: String(k + 1) }); assert.equal(at(w), i); right2(w); assert.deepEqual(w.calls, had, 'leaving and coming back does not help');
    w.press({ trip: '1' }); right2(w); w.press({ trip: '0' }); if (i) w.press({ leg: String(i) }); assert.equal(at(w), i);
    right2(w); assert.ok(w.calls.includes(TASKS[i]), 'open again after another right case');
  }
  var loose = mount(function (s) { return s.replace('if (state[i] || !reachable(i)) return null;', 'if ((state[i] && state[i].ok) || !reachable(i)) return null;'); }); wrong(loose); right2(loose); assert.deepEqual(loose.calls, ['bee'], 'negative: without the lock it would finish');
});

test('no fixed order of the buttons and no single button finishes all four legs', function () {
  function rounds(press) { var w = mount(); for (var n = 0; n < 60; n++) { press(w); if (w.shown(w.role('next'))) go(w, 'next'); else if (w.shown(w.role('again'))) go(w, 'again'); } return new Set(w.calls).size; }
  ORDERS.forEach(function (o) { assert.ok(rounds(function (w) { o.forEach(function (i) { w.press({ choice: String(i) }); }); }) < 4, 'order ' + o); });
  [0, 1, 2].forEach(function (i) { assert.ok(rounds(function (w) { w.press({ choice: String(i) }); }) < 4, 'always button ' + i); });
  /* negative: with the right button always in the middle, as before, one button is enough */
  var w = mount(function (s) { return s.replace("  /** The picture of a case:", "  CASES.forEach(function (c) { var k = c.options.findIndex(function (o) { return o.id === c.answer; }), r = c.options.splice(k, 1)[0]; c.options.splice(1, 0, r); });\n  /** The picture of a case:"); });
  for (var n = 0; n < 8; n++) { w.press({ choice: '1' }); if (w.shown(w.role('next'))) go(w, 'next'); } assert.deepEqual(w.calls, TASKS);
});

test('widget: groups, real event names, legs not reached stay shut', function () {
  var w = mount(); ['trips', 'legs', 'choices'].forEach(function (r) { assert.match(w.role(r).className, /(^| )wk-seg/, r); });
  w.press({ leg: '2' }); assert.deepEqual(where(w), [0, 0]);
  var dead = mount(function (s) { return s.replace('attrs.onclick = press', 'attrs.onClick = press'); }); dead.press({ choice: '0' }); assert.deepEqual(dead.calls, [], 'negative: a wrong event name is noticed');
});

test('questions: valid lesson, one right answer at its place, word for word, balanced lengths', function () {
  var env = load({ lessons: [ID] }), L = readLesson(), Q = checkQuestions(L, PLACES);
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []);
  assert.equal(L.steps.hook.options[L.steps.hook.answer].text.vi, 'Hạt phấn');
  assert.deepEqual(Object.keys(Q).sort(), Object.keys(ANSWERS).sort());
  Object.keys(ANSWERS).forEach(function (id) { assert.deepEqual([right(Q[id], 'vi'), right(Q[id], 'en')], ANSWERS[id], id); });
  checkBalance(L); checkNoHints(L);
  assert.equal(Number(right(Q['p-seed'], 'vi').match(/\d+/)[0]), Number(Q['p-seed'].prompt.vi.match(/\d+/)[0]), 'one seed for each fertilised ovule');
});

/** Feedback of wrong options never prints the right answer */
function checkNoHints(L) {
  var Q = questions(L);
  Object.keys(Q).forEach(function (id) { (Q[id].options || []).forEach(function (o) { if (!o.correct) ['vi', 'en'].forEach(function (l) { assert.ok(!plain(o.feedback[l]).includes(plain(right(Q[id], l))), id + ': ' + o.feedback[l]); }); }); });
}

test('science: no self-pollination claim, no species claim, bees left alone, no copied frame', function () {
  var L = readLesson(), full = JSON.stringify(L), src = fs.readFileSync(path.join(load({ lessons: [ID] }).ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  assert.doesNotMatch(full + src, /tự thụ phấn|self-pollinat/i);
  Object.values(questions(L)).forEach(function (q) { assert.doesNotMatch(q.prompt.vi + wordsIn([q.options, q.explain], 'vi') + q.prompt.en + wordsIn([q.options, q.explain], 'en'), /loa kèn|\blily\b|dâm bụt|hibiscus|chắn gió/i, q.id); });
  assert.match(L.steps.apply.mission.vi, /không chọc ong; người dị ứng ong cần tránh xa/); assert.match(L.steps.apply.mission.en, /never poke bees; anyone allergic/);
  var myth = L.steps.why.blocks[4].text, st = questions(L)['p-stage']; assert.match(myth.vi, /đầu nhuỵ là thụ tinh/); assert.ok(!grams(st.prompt.vi).some(function (g) { return grams(myth.vi).includes(g) && /thụ tinh/.test(g); }));
  assert.match(L.steps.hook.scenario.vi, /sang một hoa cùng loài\.$/); assert.doesNotMatch(L.steps.hook.reveal.vi + L.steps.hook.reveal.en, /đầu nhuỵ|stigma/, 'the hook does not give leg 2 away');
  var a = questions(L)['a-pumpkin'].figure.alt; assert.doesNotMatch(a.vi + a.en, /bầu|ovary/, 'the alt does not give a-fruit away');
  assert.match(questions(L)['p-petal'].figure.alt.vi, /^Một bông hoa màu hồng nhạt/); assert.doesNotMatch(questions(L)['p-petal'].figure.alt.vi, /hạt phấn/);
});

test('rule 91: every figure and every widget state, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 16);
  figs.forEach(function (f) { assert.match(f[1], /viewBox="0 0 400 /); checkRule91Svg(f[1], f[0]); });
  var M = mount().model; M.CASES.forEach(function (_, i) { [false, true].forEach(function (seen) { checkRule91Svg(M.scene(i, seen).svg, 'case ' + i + ' ' + seen); }); });
});

test('no question repeats what the pupil has just read', function () {
  var out = [], w = mount(); for (var i = 0; i < 8; i++) { out.push({ vi: w.says('vi'), en: w.says('en') }); right2(w); out.push({ vi: msg(w), en: msg(w, 'en') }); if (i < 7) go(w, 'next'); }
  checkSeenBefore(readLesson(), out, 'p-petal');
});

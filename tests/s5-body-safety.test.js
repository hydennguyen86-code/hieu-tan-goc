'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 's5-body-safety';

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
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])[ck]?m(?![a-zà-ỹ])/g, '');   // cm, m, km are the same in both languages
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

/* ================= s5-body-safety ================= */
var PLACES = { 's5bs-c1': 0, 's5bs-c2': 1, 's5bs-p1': 0, 's5bs-p3': 0, 's5bs-p4': 0, 's5bs-p5': 1, 's5bs-a1': 0, 's5bs-a2': 1 };
var TRUSTED = ['parents', 'grandparent', 'teacher', 'nurse', 'aunt'], CASES = ['doctor', 'hug', 'swimsuit', 'photo'], ANSWER = { doctor: 'green', hug: 'yellow', swimsuit: 'red', photo: 'red' }, COLORS = ['green', 'yellow', 'red'];
function person(w, id) { return w.press({ person: id }); }
function tab(w, id) { return w.press({ tab: id }); }
function open(w, id) { return w.press({ scenario: id }); }
function light(w, c) { return w.press({ color: c }); }
function go(w, role) { var b = w.role(role); assert.ok(w.shown(b), role + ' is on screen'); b.dispatch('click'); return b; }
function msg(w, l) { return w.role('msg').text(l || 'vi'); }
function playRound(w, pick) { CASES.forEach(function (id) { open(w, id); light(w, pick(id)); }); }

/* The four ideas a child must always find: 1 say no and leave, 2 tell a trusted adult and keep telling until helped, 3 never the child's fault, 4 numbers 111 (free, 24/7) and 113 (immediate danger) */
var IDEAS = {
  vi: [/nói không|nói "không"/, /rời đi|đi ngay tới|đi tới/, /(kể|nói)[^.]*(người lớn|bố mẹ|người đáng tin)/, /kể[^.]*(tới|cho đến) khi (được giúp|được hỗ trợ)/, /không bao giờ là lỗi/, /111[^.]*miễn phí,? 24\/7/, /(nguy hiểm )?khẩn cấp[^.]*113/],
  en: [/say(ing)? "?no/, /leave|move to a|go to a/, /tell[^.]*(adult|parent)/, /(tell|keep telling)[^.]*until (you are helped|helped|you get help|someone helps|you receive real help|you get real help)/, /never your fault|never a child’s fault/, /111[^.]*free,? 24\/7|free 24\/7[^.]*111/, /immediate (danger|emergency)[^.]*113|113[^.]*immediate (danger|emergency)/]
};
/** What a child reads at one place, bold marks and case removed */
function textOf(v, lang) { return wordsIn(v, lang).replace(/\*\*/g, '').replace(/[“”]/g, '"').toLowerCase(); }
function places(lesson) {
  var S = lesson.steps, Q = questions(lesson);
  return { hook: S.hook, why: S.why, summary: [S.summary.figure, S.summary.keyPoints], cards: S.review.cards, p4: Q['s5bs-p4'], a1: Q['s5bs-a1'], a3: Q['s5bs-a3'] };
}
function checkIdeas(lesson) {
  var P = places(lesson);
  Object.keys(P).forEach(function (name) { ['vi', 'en'].forEach(function (l) { IDEAS[l].forEach(function (re) { assert.match(textOf(P[name], l), re, name + ' ' + l + ' misses ' + re); }); }); });
  var tip = lesson.steps.why.blocks.find(function (b) { return b.kind === 'tip'; }).text;   // the frame: the law with its purpose, and both numbers
  assert.match(tip.vi, /quyền được bảo vệ để không bị xâm hại.*\*\*111\*\* \(miễn phí, 24\/7\).*Nguy hiểm khẩn cấp, gọi \*\*113\*\*/);
  assert.match(tip.en, /right to be protected from abuse.*\*\*111\*\* \(free, 24\/7\).*immediate danger call \*\*113\*\*/);
}
/** A doctor explains first, a parent is there, the child may ask to stop */
function checkDoctor(lesson) {
  var c1 = questions(lesson)['s5bs-c1'];
  [c1.options[0].feedback, c1.explain, lesson.steps.review.cards[0].back].forEach(function (t) {
    [/giải thích/, /xin dừng/, /bố mẹ ở cạnh/].forEach(function (re) { assert.match(t.vi, re); });
    [/explains/, /ask to stop/, /parent (stays|there)/].forEach(function (re) { assert.match(t.en, re); });
  });
}

test('s5-body-safety: model validates trusted hand and touch-light scenarios', function () {
  var env = load({ lessons: [ID] }), M = mount().model;
  assert.equal(readLesson().version, 2);
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []);
  assert.equal(M.PEOPLE.filter(function (p) { return p.trusted; }).length, 5);
  assert.equal(M.handComplete(TRUSTED), true); assert.equal(M.handComplete(['parents', 'grandparent', 'teacher', 'nurse', 'online']), false); assert.equal(M.handComplete(['parents', 'parents', 'teacher', 'nurse', 'aunt']), false);
  CASES.forEach(function (id) { COLORS.forEach(function (c) { assert.equal(M.checkScenario(id, c), ANSWER[id] === c, id + ' ' + c); }); });
  assert.equal(M.allScenariosSolved(ANSWER), true); assert.equal(M.allScenariosSolved(Object.assign({}, ANSWER, { hug: 'red' })), false); assert.equal(M.allScenariosSolved({ doctor: 'green' }), false);
  assert.equal((M.handSvg(5).match(/finger-slot/g) || []).length, 5);
});

test('screen 1: opening does nothing; the 5 trusted adults finish it; pressing all cards in turn does not', function () {
  var w = mount(); assert.deepEqual(w.calls, []);
  function sweep(ids, times) { var v = mount(); for (var i = 0; i < times; i++) ids.forEach(function (id) { person(v, id); }); return v.calls; }
  var all = Array.from(w.model.PEOPLE, function (p) { return p.id; });
  assert.deepEqual(sweep(all, 1), []); assert.deepEqual(sweep(all, 4), []); assert.deepEqual(sweep(all.slice().reverse(), 4), []);
  person(w, 'parents'); person(w, 'online'); assert.match(msg(w), /không biết rõ ngoài đời; con hãy chọn lại/); assert.equal(w.buttons().filter(function (b) { return b.getAttribute('data-person') && b.getAttribute('aria-pressed') === 'true'; }).length, 0);
  TRUSTED.forEach(function (id, i) { assert.deepEqual(w.calls, []); person(w, id); if (i < 4) assert.match(msg(w), new RegExp('Đã chọn ' + (i + 1) + '/5')); });
  assert.deepEqual(w.calls, ['pick-trust']);
  assert.match(msg(w), /^Đủ 5 người rồi\. Đây chỉ là ví dụ: ngoài đời con tự chọn\. Ai làm con không yên tâm thì con đổi người khác\./);
  assert.match(msg(w, 'en'), /^That makes 5\. This is only an example: in real life you choose\. If someone makes you uneasy, pick another person\./);
});

test('screen 2: each task played by its text, right at the first choice', function () {
  var w = mount(), T = readLesson().steps.explore.tasks; assert.deepEqual(T.map(function (t) { return t.id; }), ['pick-trust', 'sort-one', 'sort-all']);
  assert.match(T[1].text.vi, /đúng ngay lần đầu ít nhất 1/); assert.match(T[2].text.vi, /đúng ngay lần đầu cả 4 tình huống trong một lượt/);
  tab(w, 'light'); assert.match(msg(w), /Con đọc tình huống rồi chọn một đèn/); assert.ok(!w.shown(w.role('next-case')) && !w.shown(w.role('again')));
  CASES.forEach(function (id, i) {
    assert.equal(w.role('scenario-text').text('vi'), w.model.scenarioById(id).text.vi, 'the next case comes in order');
    light(w, ANSWER[id]); assert.match(msg(w), /^Đúng, Đèn /); assert.match(msg(w, 'en'), /^Right, /);
    assert.deepEqual(w.calls, i < 3 ? ['sort-one'] : ['sort-one', 'sort-all']);
    if (i < 3) go(w, 'next-case');
  });
  assert.match(w.role('round').text('vi'), /khớp cả 4 ngay lần đầu/); assert.ok(!w.shown(w.role('next-case')) && w.shown(w.role('again')));
});

test('screen 2: only the first choice counts; Red, Yellow, Green in turn never finishes all 4', function () {
  var w = mount(); tab(w, 'light'); light(w, 'red'); var said = msg(w); light(w, 'green'); assert.equal(msg(w), said, 'a second choice changes nothing'); assert.deepEqual(w.calls, []);
  assert.equal(w.buttons().filter(function (b) { return b.getAttribute('data-color') && b.getAttribute('aria-pressed') === 'true'; }).length, 1);
  [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].forEach(function (o) {
    var v = mount(); tab(v, 'light');
    for (var r = 0; r < 6; r++) { CASES.forEach(function (id) { open(v, id); o.forEach(function (i) { light(v, COLORS[i]); }); }); if (v.shown(v.role('again'))) go(v, 'again'); }   // the case of the review
    assert.ok(!v.calls.includes('sort-all'), 'every colour in turn ' + o);
    var u = mount(), k = 0; tab(u, 'light');
    for (r = 0; r < 12; r++) { CASES.forEach(function (id) { open(u, id); light(u, COLORS[o[k++ % 3]]); }); go(u, 'again'); }
    assert.ok(!u.calls.includes('sort-all'), 'one colour for each case, going round ' + o);
  });
  /* wrong at one case: finish the round, play the 4 again */
  var x = mount(); tab(x, 'light'); playRound(x, function (id) { return id === 'hug' ? 'green' : ANSWER[id]; }); assert.deepEqual(x.calls, ['sort-one']);
  assert.match(x.role('round').text('vi'), /^Lượt này khớp 3\/4\. Con bấm Làm lại cả 4/); go(x, 'again'); assert.equal(x.role('scenario-text').text('vi'), x.model.scenarioById('doctor').text.vi);
  playRound(x, function (id) { return ANSWER[id]; }); assert.deepEqual(x.calls, ['sort-one', 'sort-all']);
  var loose = mount(function (s) { return s.replace("if (st.first[st.scId]) return;", ''); }); tab(loose, 'light'); CASES.forEach(function (id) { open(loose, id); light(loose, 'red'); light(loose, ANSWER[id]); }); assert.deepEqual(loose.calls, ['sort-one', 'sort-all'], 'negative: without the rule the sweep finishes it');
});

test('screen 2: right after ANY choice the safe advice is there, in both languages, short and without blame', function () {
  var NEED = {
    doctor: { vi: [/công khai/, /thầy cô/, /Đèn Xanh/], en: [/openly/, /teachers/, /Green/] },
    hug: { vi: [/lùi ra/, /(thầy cô|người lớn tin cậy)/, /Đèn Vàng/], en: [/[Ss]tep (back|away)/, /ask a (teacher|trusted adult)/, /Yellow/] },
    swimsuit: { vi: [/nói "Không"/, /rời đi/, /kể ngay cho người lớn tin cậy/, /không bao giờ là lỗi của con/, /Đèn Đỏ/], en: [/[Ss]ay "No"/, /leave/, /tell a trusted adult right away/, /never your fault/, /Red/] },
    photo: { vi: [/không trả lời nữa/, /giữ lại tin nhắn/, /đưa bố mẹ xem/, /không bao giờ là lỗi của con/, /Đèn Đỏ/], en: [/[Ss]top replying/, /keep the messages/, /show your parents/, /never your fault/, /Red/] }
  };
  CASES.forEach(function (id) { COLORS.forEach(function (c) {
    var w = mount(); tab(w, 'light'); open(w, id); light(w, c);
    ['vi', 'en'].forEach(function (l) {
      var t = msg(w, l); NEED[id][l].forEach(function (re) { assert.match(t, re, id + ' ' + c + ' ' + l); }); assert.ok(wordCount(t) <= 35, wordCount(t) + ' words: ' + t);
      if (c !== ANSWER[id]) assert.doesNotMatch(t, /^(Đúng|Right)|\bsai\b|wrong|đáng lẽ|you should have/i);
    });
    open(w, CASES[(CASES.indexOf(id) + 1) % 4]); assert.match(msg(w), /Con đọc tình huống/); open(w, id); assert.match(msg(w), NEED[id].vi[0], 'coming back shows the advice of this case');
  }); });
  var w = mount(); tab(w, 'light'); open(w, 'hug'); light(w, 'red');
  assert.match(msg(w), /^Con cẩn thận như vậy là tốt\./); assert.match(msg(w), /Nếu con sợ, cứ làm như Đèn Đỏ/); assert.match(msg(w, 'en'), /^It is good to be careful\..*If you are scared, act as for Red/);
});

test('widget: real event names, focus, groups, messages follow the screen', function () {
  var w = mount(); assert.deepEqual(['tabs', 'people', 'scenarios', 'light-choices'].map(function (r) { return /(^| )wk-seg/.test(w.role(r).className); }), [true, true, true, true]);
  tab(w, 'light'); light(w, 'red'); tab(w, 'hand'); assert.match(msg(w), /Chọn 5 người lớn/); assert.ok(!w.shown(w.role('round'))); tab(w, 'light'); assert.match(msg(w), /Hỏi lại cho chắc là tốt/);
  var dead = mount(function (s) { return s.replace(/onclick/g, 'onClick'); }); TRUSTED.forEach(function (id) { person(dead, id); }); assert.deepEqual(dead.calls, [], 'negative: a wrong event name is noticed');
});

test('the four safety ideas are complete in hook, why step, summary, cards, p4, a1 and a3 (VI and EN)', function () {
  checkIdeas(readLesson()); checkDoctor(readLesson());
  assert.match(readLesson().steps.summary.keyPoints[3].text.vi, /không bao giờ là lỗi con/); assert.match(readLesson().steps.summary.keyPoints[3].text.en, /never your fault/);
  /* negative cases: one idea taken away at one place */
  [function (S) { S.hook.reveal.en = S.hook.reveal.en.replace(/keep telling[^*]*/, ''); }, function (S) { S.summary.figure.caption.vi = S.summary.figure.caption.vi.replace('113', ''); }, function (S) { S.review.cards[3].back.vi = 'Kể ngay cho người đáng tin cậy.'; S.review.cards[3].front.vi = ''; },
    function (S) { S.why.blocks.find(function (b) { return b.kind === 'tip'; }).text.vi = 'Trẻ em có quyền được bảo vệ. 111 (miễn phí, 24/7); khẩn cấp gọi 113.'; }].forEach(function (cut) { var l = readLesson(); cut(l.steps); assert.throws(function () { checkIdeas(l); }); });
  var l = readLesson(); l.steps.review.cards[0].back.vi = l.steps.review.cards[0].back.vi.replace(', và con được xin dừng', ''); assert.throws(function () { checkDoctor(l); });
});

/** No picture, alt or caption above a question gives the advice asked for */
function checkFigures(lesson) {
  var Q = questions(lesson);
  ['s5bs-p3', 's5bs-a2'].forEach(function (id) { var f = Q[id].figure, t = [f.alt.vi, f.alt.en, svgWords(f.svg, 'vi'), svgWords(f.svg, 'en')].join(' '); assert.doesNotMatch(t, /từ chối|say no|refuse|báo|bố mẹ|parent|hỏi ý|Vàng|Yellow|unsure|đèn/i, id + ': ' + t); });
}
test('age-appropriate wording, hotlines, links, privacy, pictures without advice', function () {
  var lesson = readLesson(), S = lesson.steps, Q = questions(lesson), full = JSON.stringify(S), src = fs.readFileSync(path.join(load({ lessons: [ID] }).ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  assert.equal(Object.keys(Q).length, 10);
  assert.doesNotMatch(full + src, /tình dục|sexual/i, 'no adult wording'); assert.doesNotMatch(full, /%/); assert.doesNotMatch(full + src, /thay đồ|change clothes|góc vắng|under your shirt|vùng áo/i);
  assert.match(full, /113/); assert.match(right(Q['s5bs-a1'], 'vi'), /111/); assert.deepEqual(Q['s5bs-a1'].options.map(function (o) { return numbersIn(o.text.vi)[0]; }), [111, 114, 115]);
  assert.deepEqual(S.summary.links.map(function (l) { return l.lesson; }).sort(), ['s3-community-action', 's3-harmful']);
  assert.match(Q['s5bs-a3'].prompt.vi, /không ghi tên thật hay số điện thoại/); assert.match(Q['s5bs-a3'].prompt.en, /no real names or phone numbers/);
  assert.match(Q['s5bs-p1'].options[0].text.vi, /Người quen cũng có thể/); assert.match(mount().model.scenarioById('swimsuit').text.vi, /^Ai đó/, 'the widget does not teach that only strangers are unsafe');
  assert.match(Q['s5bs-p3'].options[0].feedback.en, /not your fault/); assert.doesNotMatch(Q['s5bs-p4'].prompt.en, /\b(his|her|he|she)\b/);
  checkFigures(lesson); var bad = readLesson(); questions(bad)['s5bs-p3'].figure = bad.steps.why.blocks[0].items[1]; assert.throws(function () { checkFigures(bad); });
  checkQuestions(lesson, PLACES); checkBalance(lesson);
});

test('rule 91: every figure and every widget state, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 10);
  figs.forEach(function (f) { assert.match(f[1], /viewBox="0 0 400 /); checkRule91Svg(f[1], f[0]); });
  var w = mount(); checkRule91Svg(w.svg(), 'hand 0'); TRUSTED.forEach(function (id, i) { person(w, id); checkRule91Svg(w.svg(), 'hand ' + (i + 1)); });
  assert.throws(function () { checkRule91Svg('<svg viewBox="0 0 400 200"><rect x="142" y="34" width="232" height="66" fill="#fff"/><g class="bi-svg"><text class="vi" x="258" y="78" text-anchor="middle" font-size="23">Con chọn</text><text class="en" x="258" y="102" text-anchor="middle" font-size="18">What do you do?</text></g></svg>', 'neg'); }, /over a drawn rect/, 'the old hook: an EN line cut by the edge of its box');
});

test('no question repeats what the pupil has just read', function () {
  var out = []; CASES.forEach(function (id) { COLORS.forEach(function (c) { var w = mount(); tab(w, 'light'); open(w, id); light(w, c); out.push({ vi: w.says('vi'), en: w.says('en') }); }); });
  /* On purpose: "never your fault, tell a trusted adult" and the hours 24/7 of line 111 stand everywhere in this protective lesson */
  checkSeenBefore(readLesson(), out, 's5bs-p1', function (scene, id) { return id === 's5bs-a1'; }, ['widget state 6', 'widget state 7', 'widget state 8', 's5bs-c2'].map(function (x) { return 'en s5bs-p4: option copied from ' + x; }));
});

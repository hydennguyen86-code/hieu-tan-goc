'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'm5-map-scale';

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

/* ================= m5-map-scale ================= */
var PLACES = { 'm5sc-c1': 0, 'm5sc-p1': 0, 'm5sc-p2': 0, 'm5sc-p4': 0, 'm5sc-a1': 0, 'm5sc-a2': 0, 'm5sc-a4': 0 };
var TRIP_IDS = ['stadium', 'museum', 'park'], TASK = { stadium: 't-fit-stadium', museum: 't-fit-museum', park: 't-detail-park' }, SCALES = [2000, 5000, 25000];
function trip(w, id) { return w.press({ trip: id }); }
function scale(w, s) { return w.press({ scale: String(s) }); }
function go(w, role) { var b = w.role(role); assert.ok(w.shown(b), role + ' is on screen'); b.dispatch('click'); return b; }
function draw(w) { return go(w, 'draw'); }
function next(w) { return go(w, 'next'); }
function msg(w, l) { return w.role('msg').text(l || 'vi'); }
function map(w) { var p = w.role('map'); return '<svg viewBox="' + p.getAttribute('viewBox') + '">' + p.innerHTML + '</svg>'; }
/** The one right scale, worked out here and not taken from the widget: the smallest n with length <= 10 cm. */
function rightScale(m) { return SCALES.find(function (s) { return m * 100 / s <= 10; }); }
/** Metres asked now, read from the screen */
function asked(w) { return numbersIn(w.role('readout').text('vi').split('Thật:')[1])[0]; }
function tagsOf(svg, cls) { return Array.from(svg.matchAll(/<(?:line|rect|circle)\b[^>]*>/g), function (m) { return m[0]; }).filter(function (t) { return attr(t, 'class') === cls; }); }
function sum(list) { return list.reduce(function (a, b) { return a + b; }, 0); }
function lengthOf(svg, cls) { return sum(tagsOf(svg, cls).map(function (t) { return Math.hypot(num(t, 'x2') - num(t, 'x1'), num(t, 'y2') - num(t, 'y1')); })); }

function eachState(visit) {
  TRIP_IDS.forEach(function (id) {
    [0, 1, 2].forEach(function (k) {
      SCALES.forEach(function (s) {
        var w = mount(); trip(w, id);
        for (var i = 0; i < k; i++) { scale(w, 25000); draw(w); next(w); }
        var name = id + ' ' + k + ' ' + s;
        visit(w, name + ' open'); scale(w, s); visit(w, name + ' chosen'); draw(w); visit(w, name + ' drawn', s);
      });
    });
  });
}
function states() { var out = []; eachState(function (w) { out.push({ vi: w.says('vi') + ' | ' + svgWords(map(w), 'vi'), en: w.says('en') + ' | ' + svgWords(map(w), 'en') }); }); return out; }
/** Drawn length = printed length: the route line against the ruler under it (0 and 10 marks). */
function checkDrawn(svg, metres, sc, where) {
  var marks = Array.from(svg.matchAll(/<text\b([^>]*)>(0|10)<\/text>/g), function (m) { return num(m[1], 'x'); }), px = (marks[1] - marks[0]) / 10;
  var paper = tagsOf(svg, 'paper-frame')[0], cm = metres * 100 / sc;
  assert.ok(marks.length === 2 && Math.abs(num(paper, 'width') - 10 * px) < 1e-6 && num(paper, 'x') === marks[0], where + ': the sheet is 10 cm by its own ruler');
  if (cm > 10) {
    assert.ok(tagsOf(svg, 'map-seg').length === 0 && lengthOf(svg, 'over-seg') > 10 * px, where + ': runs off the sheet');
    assert.ok(!numbersIn(svgWords(svg, 'vi').replace(/10 cm|1 cm = [\d ]+ m/g, '')).includes(cm), where + ': no length beside a route not drawn in full');
    return;
  }
  var line = tagsOf(svg, 'map-seg');
  assert.equal(line.length, 1, where); assert.equal(num(line[0], 'x1'), marks[0], where + ': starts at the 0 mark');
  assert.ok(Math.abs(lengthOf(svg, 'map-seg') / px - cm) < 1e-3, where + ': drawn ' + lengthOf(svg, 'map-seg') / px + ' cm, printed ' + cm);
  assert.ok(svgWords(svg, 'vi').split(' · ').includes(String(cm).replace('.', ',') + ' cm') && svgWords(svg, 'en').split(' · ').includes(cm + ' cm'), where + ': the length is printed');
  tagsOf(svg, 'scale-bar-1').concat(tagsOf(svg, 'scale-bar-2')).forEach(function (t) { assert.equal(num(t, 'width'), px, where + ': bar block = 1 cm'); });
  assert.ok(svgWords(svg, 'vi').replace(/(\d) (?=\d{3})/g, '$1').includes('1 cm = ' + sc / 100 + ' m'), where + ': scale bar text');
}

test('map-scale model computes exact ground/map conversions and formats decimals in VI and EN', function () {
  var M = mount().model;
  assert.equal(M.realCm(2, 50000), 100000); assert.equal(M.realMeters(2, 50000), 1000); assert.equal(M.realKm(2, 50000), 1);
  assert.equal(M.realKm(8, 25000), 2); assert.equal(M.realMeters(4, 20000), 800); assert.equal(M.realMeters(2, 6000), 120);
  assert.equal(M.mapCmFromMeters(180, 4000), 4.5); assert.equal(M.scaleDenom(3, 90), 3000);
  assert.equal(M.mapCmFromMeters(9000, 30000), 30); assert.equal(M.realKm(26, 30000), 7.8);
  assert.equal(M.fitsPaper(5), true); assert.equal(M.fitsPaper(12), false); assert.equal(M.fitsPaper(10), true);
  assert.equal(M.mapCmFromMeters(400, 2000), 20); assert.equal(M.fitsPaper(20), false);
  assert.equal(M.mapCmFromMeters(400, 5000), 8); assert.equal(M.fitsPaper(8), true); assert.equal(M.segPx(8), 240);
  assert.equal(M.mapCmFromMeters(1500, 25000), 6); assert.equal(M.segPx(6), 180);
  assert.equal(M.mapCmFromMeters(160, 2000), 8); assert.equal(M.mapCmFromMeters(160, 5000), 3.2);
  assert.equal(M.fmtVi(3.5), '3,5'); assert.equal(M.fmtEn(3.5), '3.5'); assert.equal(M.fmtVi(25000), '25 000'); assert.equal(M.fmtEn(25000), '25 000');
  assert.equal(M.formatRealDist(1500).vi, '1 500 m (1,5 km)'); assert.equal(M.formatRealDist(1500).en, '1 500 m (1.5 km)'); assert.equal(M.formatRealDist(400).vi, '400 m');
});

test('trips: the table of the owner, the right scale differs in each try of a route, no length rounds', function () {
  var M = mount().model, got = {};
  assert.deepEqual(Array.from(M.SCALES), SCALES);
  Array.from(M.TRIPS).forEach(function (t) { got[t.id] = Array.from(t.tries); assert.equal(t.realM, t.tries[0]); });
  assert.deepEqual(got, { park: [160, 1800, 350], stadium: [400, 1800, 180], museum: [1500, 180, 350] });
  assert.deepEqual(got.stadium.map(rightScale), [5000, 25000, 2000]); assert.deepEqual(got.museum.map(rightScale), [25000, 2000, 5000]); assert.deepEqual(got.park.map(rightScale), [2000, 25000, 5000]);
  Object.keys(got).forEach(function (id) { got[id].forEach(function (m) { assert.equal(M.bestScale(m), rightScale(m)); SCALES.forEach(function (s) { assert.equal(M.mapCmFromMeters(m, s), Math.round(m * 10000 / s) / 100); }); }); });
});

test('widget: opening shows an empty sheet, no scale chosen, nothing done', function () {
  var w = mount(), t = svgWords(map(w), 'vi');
  assert.deepEqual(w.calls, []);
  assert.ok(w.buttons().filter(function (b) { return b.getAttribute('data-scale'); }).every(function (b) { return b.getAttribute('aria-pressed') === 'false'; }), 'no scale is ready-made');
  assert.equal(tagsOf(map(w), 'map-seg').length + tagsOf(map(w), 'over-seg').length, 0); assert.match(t, /Đường thật: 400 m/);
  assert.match(msg(w), /dài 400 m\. Con chọn một tỉ lệ/); draw(w); assert.deepEqual(w.calls, []); assert.match(msg(w), /Con chọn một tỉ lệ/, 'drawing needs a scale');
  scale(w, 5000); assert.deepEqual(w.calls, [], 'choosing is not drawing'); assert.equal(tagsOf(map(w), 'map-seg').length, 0);
  assert.equal(msg(w), 'Con đoán đoạn đường này vẽ ra vừa giấy hay tràn? Bấm Vẽ thử để xem.'); assert.equal(msg(w, 'en'), 'Will this route fit the sheet or run off it? Press Draw it to see.');
  assert.doesNotMatch(w.says('vi'), /8 cm|1 cm =/, 'no result before drawing');
});

test('widget: each task played by its text, right on the first try', function () {
  var tasks = readLesson().steps.explore.tasks; assert.deepEqual(tasks.map(function (t) { return t.id; }), TRIP_IDS.map(function (i) { return TASK[i]; }));
  var w = mount();
  tasks.forEach(function (t, i) {
    var name = t.text.vi.match(/\*\*(Nhà → [^*]+)\*\*/)[1], b = w.buttons().find(function (x) { return x.text('vi') === name; }), metres = [400, 1500, 160][i];
    assert.ok(numbersIn(t.text.vi).includes([400, 1.5, 160][i]) && numbersIn(t.text.en).includes([400, 1.5, 160][i])); assert.match(t.text.vi, /\*\*Vẽ thử\*\*/); assert.match(t.text.en, /\*\*Draw it\*\*/);
    assert.doesNotMatch(t.text.vi + t.text.en, /1 : \d/, 'the task does not name the scale');
    b.dispatch('click'); assert.equal(asked(w), metres);
    scale(w, rightScale(metres)); assert.equal(w.calls.length, i); draw(w); assert.deepEqual(w.calls, tasks.slice(0, i + 1).map(function (x) { return x.id; }));
    assert.match(msg(w), /^Đúng rồi! Đường vẽ dài [\d,]+ cm, vừa giấy và dài nhất/);
  });
  assert.deepEqual(w.calls.slice().sort(), tasks.map(function (t) { return t.id; }).sort());
});

test('widget: a wrong try needs two right tries in a row, each with another distance', function () {
  var w = mount(); scale(w, 2000); draw(w); assert.deepEqual(w.calls, []);
  assert.equal(msg(w), 'Đoạn đường cần 20 cm, giấy chỉ có 10 cm. Lần tới con chọn tỉ lệ thu nhỏ mạnh hơn. Bấm Đường khác để thử tiếp.');
  scale(w, 5000); assert.match(msg(w), /cần 20 cm/, 'the result stays; no second guess on the same route'); assert.ok(!w.shown(w.role('draw')));
  trip(w, 'stadium'); assert.equal(asked(w), 1800, 'choosing the same route again does not bring 400 m back'); assert.match(msg(w), /^Giờ thử một đường khác dài 1 800 m\. Đúng hai đường liền là xong/); assert.match(msg(w, 'en'), /^Now try another route, 1 800 m long\./);
  scale(w, 25000); draw(w); assert.deepEqual(w.calls, [], 'one right after a wrong one'); assert.match(msg(w), /^Đúng rồi!.*thử thêm một đường nữa/);
  next(w); assert.equal(asked(w), 180); assert.match(msg(w), /Đúng thêm đường này là xong/); scale(w, 2000); draw(w); assert.deepEqual(w.calls, ['t-fit-stadium']);
  var v = mount(); scale(v, 25000); draw(v); assert.equal(msg(v), 'Vừa giấy, nhưng chỉ dài 1,6 cm. Còn tỉ lệ khác vừa giấy mà vẽ dài hơn. Bấm Đường khác để thử tiếp.'); assert.match(msg(v, 'en'), /only 1\.6 cm long/);
  next(v); scale(v, 25000); draw(v); next(v); scale(v, 5000); draw(v); next(v); assert.equal(asked(v), 400); scale(v, 5000); draw(v); assert.deepEqual(v.calls, [], 'right, wrong, right is not two in a row');
  next(v); scale(v, 25000); draw(v); assert.deepEqual(v.calls, ['t-fit-stadium']);
  var u = mount(); scale(u, 2000); draw(u); trip(u, 'park'); trip(u, 'stadium'); scale(u, rightScale(asked(u))); draw(u); assert.deepEqual(u.calls, [], 'leaving the route does not wipe the wrong try');
});

test('widget: pressing the buttons in turn finishes a route only when its very first press is right', function () {
  var orders = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(function (p) { return p.map(function (i) { return SCALES[i]; }); });
  TRIP_IDS.forEach(function (id) {
    orders.forEach(function (o) {
      var w = mount(); trip(w, id); var lucky = o[0] === rightScale(asked(w));
      for (var k = 0; k < 30; k++) { scale(w, o[k % 3]); draw(w); next(w); }
      assert.deepEqual(w.calls, lucky ? [TASK[id]] : [], id + ' ' + o);
    });
  });
  /* the same, going round the three routes; one scale for all; and the old way of the review: every scale without drawing */
  orders.forEach(function (o) {
    [1, 3].forEach(function (step) {
      var w = mount(), first = {}, k = 0;
      for (var r = 0; r < 30; r++) TRIP_IDS.forEach(function (id) { trip(w, id); var s = o[Math.floor(k++ / step) % 3]; if (!(id in first)) first[id] = s === rightScale(asked(w)); scale(w, s); draw(w); });
      assert.deepEqual(w.calls.slice().sort(), TRIP_IDS.filter(function (id) { return first[id]; }).map(function (id) { return TASK[id]; }).sort(), 'round ' + o + ' / ' + step);
    });
  });
  var w = mount(); TRIP_IDS.forEach(function (id) { trip(w, id); SCALES.forEach(function (s) { scale(w, s); }); }); trip(w, 'park'); assert.deepEqual(w.calls, []);
  var x = mount(); trip(x, 'park'); draw(x); assert.deepEqual(x.calls, [], 'no scale is left over from another route');
  var y = mount(); TRIP_IDS.forEach(function (id) { trip(y, id); SCALES.forEach(function (s) { scale(y, s); if (y.shown(y.role('draw'))) draw(y); }); }); assert.deepEqual(y.calls, ['t-detail-park'], 'only the park has the first button right');
});

test('widget: after a finished route the scales can be compared freely', function () {
  var w = mount(); scale(w, 5000); draw(w); scale(w, 2000); assert.equal(asked(w), 400); draw(w); assert.match(msg(w), /^Đoạn đường cần 20 cm/); scale(w, 25000); draw(w); assert.match(msg(w), /1,6 cm/); assert.deepEqual(w.calls, ['t-fit-stadium']);
});

test('widget: real event names, pressed states, focus, no double task, negative cases', function () {
  var w = mount(); assert.equal(trip(w, 'museum').getAttribute('aria-pressed'), 'true'); assert.equal(scale(w, 5000).getAttribute('aria-pressed'), 'true');
  assert.equal(w.root.all(function (e) { return / ?wk-seg/.test(e.className || ''); }).length, 2, 'route and scale groups use wk-seg');
  draw(w); assert.ok(!w.shown(w.role('draw')) && w.shown(w.role('next')));
  var dead = mount(function (s) { return s.replace(/onclick/g, 'onClick'); }); scale(dead, 5000); draw(dead); assert.deepEqual(dead.calls, [], 'negative: a wrong event name is noticed');
  var loose = mount(function (s) { return s.replace('(!r.wrong || r.run >= 2)', 'true'); }); [2000, 5000, 25000, 2000, 5000, 25000].forEach(function (s) { scale(loose, s); draw(loose); next(loose); });
  var lazy = mount(function (s) { return s.replace("if (locked()) return;", ''); }); SCALES.forEach(function (s) { scale(lazy, s); draw(lazy); }); assert.deepEqual(lazy.calls, [], 'even an unlocked sheet needs two right in a row');
  var four = mount(function (s) { return s.replace('(!r.wrong || r.run >= 2)', 'true').replace("if (locked()) return;", ''); }); SCALES.forEach(function (s) { scale(four, s); draw(four); }); assert.deepEqual(four.calls, ['t-fit-stadium'], 'negative: without the rule the sweep finishes the task');
});

test('widget: every state draws the printed length, and rule 91 holds', function () {
  var n = 0;
  eachState(function (w, name, s) {
    checkRule91Svg(map(w), name);
    ['vi', 'en'].forEach(function (l) { assert.ok(wordCount(msg(w, l)) <= 35, name + ' ' + l + ': ' + msg(w, l)); });
    if (s) { checkDrawn(map(w), asked(w), s, name); n++; }
  });
  assert.equal(n, 27);
  var w = mount(); scale(w, 5000); draw(w);
  assert.throws(function () { checkDrawn(map(w).replace('x2="270" y2="100"', 'x2="240" y2="100"'), 400, 5000, 'neg'); }, /drawn 7 cm, printed 8/);
  assert.throws(function () { checkDrawn(map(w).replace(/8 cm/g, '9 cm'), 400, 5000, 'neg'); }, /length is printed/);
});

test('figures: every drawn cm has the printed length', function () {
  var S = readLesson().steps, chains = S.why.blocks.filter(function (b) { return b.type === 'chain'; }), Q = questions(readLesson());
  function widths(svg, cls) { return tagsOf(svg, cls).map(function (t) { return num(t, 'width'); }); }
  assert.deepEqual([widths(chains[0].items[0].svg, 'cm-bar-1'), widths(chains[0].items[1].svg, 'cm-bar-2'), widths(chains[0].items[2].svg, 'cm-bar-4')], [[40], [80], [160]]);
  assert.deepEqual([widths(chains[1].items[1].svg, 'zoom-bar-2'), widths(chains[1].items[1].svg, 'zoom-bar-1')], [[80], [40]]);
  /* scale bars: equal blocks, each number under its own mark */
  [[chains[1].items[0].svg, 'sb-seg', 200, 4], [Q['m5sc-c2'].figure.svg, 'sb350-seg', 350, 3]].forEach(function (z) {
    var seg = tagsOf(z[0], z[1]), w = num(seg[0], 'width'), x0 = num(seg[0], 'x'); assert.equal(seg.length, z[3]);
    seg.forEach(function (t, i) { assert.equal(num(t, 'width'), w); assert.equal(num(t, 'x'), x0 + i * w); });
    var labels = Array.from(z[0].matchAll(/<text\b([^>]*)>([\d ]+)<\/text>/g), function (m) { return [num(m[1], 'x'), Number(m[2].replace(/ /g, ''))]; });
    assert.deepEqual(labels, Array.from({ length: z[3] + 1 }, function (_, i) { return [x0 + i * w, i * z[2]]; }));
  });
  /* p4: both routes at 40 px = 1 cm, joined end to end, with a white dot at every whole cm; the lengths never stand beside a side */
  var p4 = Q['m5sc-p4'].figure.svg;
  function check(svg) {
    [['route-orange', 9], ['route-blue', 7]].forEach(function (r) {
      var L = tagsOf(svg, r[0]); assert.equal(lengthOf(svg, r[0]) / 40, r[1], r[0]);
      L.slice(1).forEach(function (t, i) { assert.deepEqual([num(t, 'x1'), num(t, 'y1')], [num(L[i], 'x2'), num(L[i], 'y2')]); });
      assert.deepEqual([num(L[0], 'x1'), num(L[0], 'y1'), num(L[L.length - 1], 'x2'), num(L[L.length - 1], 'y2')], [70, 156, 270, 76]);
      assert.equal(tagsOf(svg, r[0] + '-dot').length, r[1] - 1, r[0] + ' dots');
    });
    var low = Math.max.apply(null, tagsOf(svg, 'route-orange').concat(tagsOf(svg, 'route-blue')).map(function (t) { return Math.max(num(t, 'y1'), num(t, 'y2')); }));
    Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*[79] cm)<\/text>/g)).forEach(function (m) { assert.ok(num(m[1], 'y') > low + 60, 'length beside a side: ' + m[2]); });
  }
  check(p4);
  assert.throws(function () { check(p4.replace('y2="76"', 'y2="96"')); }); assert.throws(function () { check(p4.replace(/y="266"/, 'y="146"')); }, /beside a side/);
  assert.equal(tagsOf(S.summary.figure.svg, 'hub-card').length, 4);
  /* EN writes a division with ÷, never with ":" between two numbers unless it is a scale 1 : n */
  allSvgs(S).forEach(function (f) { assert.doesNotMatch(svgWords(f[1], 'en').replace(/(?<!\d)1 : (?=[\dn])/g, ''), /[\dn·] ?: ?[\dn]/, f[0]); });
});

test('rule 91: every figure, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson()); assert.ok(figs.length >= 10);
  figs.forEach(function (f) { assert.match(f[1], /viewBox="0 0 400 /); checkRule91Svg(f[1], f[0]); });
  assert.throws(function () { checkRule91Svg('<svg viewBox="0 0 400 200"><text x="272" y="124" text-anchor="middle" font-size="23">600</text><text x="344" y="124" text-anchor="end" font-size="23">800 m</text></svg>', 'neg'); }, /label overlap/, 'the old scale bar');
});

test('every answer matches independent calculations and the lesson structure is valid', function () {
  var lesson = readLesson(), S = lesson.steps, Q = checkQuestions(lesson, PLACES), KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2); assert.equal(S.hook.answer, 0); assert.equal(Object.keys(Q).length, 10);
  function r(id) { return right(Q[id], 'vi').replace(/(\d) (?=\d{3})/g, '$1'); }
  assert.equal(2 * 50000 / 100000, 1); assert.match(r('m5sc-c1'), /^1 km/);
  assert.equal(Q['m5sc-c2'].answer, 350 * 4); assert.equal(Q['m5sc-c2'].answer, 1400);
  assert.equal(4 * 20000 / 100, 800); assert.match(r('m5sc-p1'), /1 cm đã là 20000 cm.*4 cm phải dài hơn/); assert.ok(20000 / 4 < 20000, 'the result of Minh is shorter than 1 cm on the map');
  assert.match(Q['m5sc-p1'].options[0].feedback.vi, /4 × 20 000 = 80 000 cm = 800 m/);
  assert.equal(90 * 100 / 3, 3000); assert.match(r('m5sc-p2'), /1 : 3000/);
  assert.equal(Q['m5sc-p3'].answer, 180 * 100 / 4000); assert.equal(Q['m5sc-p3'].answer, 4.5);
  assert.equal(Q['m5sc-p4'].kind, 'connect'); assert.equal((9 - 7) * 6000 / 100, 120); assert.match(r('m5sc-p4'), /^120 m/);
  assert.equal(7 * 60, 420); assert.deepEqual(Q['m5sc-p4'].options.map(function (o) { return numbersIn(o.text.vi)[0]; }), [120, 12, 420]);
  assert.match(r('m5sc-a1'), /sợi chỉ/);
  assert.equal(9000 * 100 / 30000, 30); assert.match(r('m5sc-a2'), /30 cm/); assert.equal(26 * 30000 / 100000, 7.8);
  assert.equal(Q['m5sc-a3'].type, 'classify'); assert.equal(Q['m5sc-a3'].items.length, 4);
  var km = 8 * 25000 / 100000; assert.equal(km, 2); assert.ok(km * 5 <= 15 && km * 15 > 15); assert.match(r('m5sc-a4'), /2 km chỉ mất 10 phút/);
  assert.ok(Object.keys(Q).every(function (k) { return Q[k].type !== 'open'; }));
  assert.deepEqual(S.summary.links.map(function (l) { return l.lesson; }), ['m5-decimals', 'm3-km', 's3-school-route']);
  var r1 = S.review.cards[0]; assert.match(r1.front.vi, /1 : 1 000/); assert.match(r1.back.vi, /1 000 cm \(tức 10 m\)/); assert.match(svgWords(r1.figure.svg, 'vi'), /1 : 1 000/, 'the card and its picture use one scale');
  assert.match(S.apply.mission.vi, /du lịch.*đổi ra km/); assert.match(S.apply.mission.en, /tourist map.*change it to km/);
  checkBalance(lesson);
});

/** Wrong answers must not print the right one: feedback of wrong options, commonErrors, wrongFeedback, figure and alt. */
function checkNoLeak(lesson) {
  var Q = questions(lesson), KEY = { 'm5sc-c1': /(?<![\d.])1 km(?! ?=)(?! =)/, 'm5sc-c2': /1400/, 'm5sc-p2': /(?<!\d)3000/, 'm5sc-p3': /4\.5|4 cm rưỡi/, 'm5sc-p4': /120 m/, 'm5sc-a2': /30 cm/, 'm5sc-a4': /(?<!\d)2 km|10 phút|10 min/ };
  Object.keys(KEY).forEach(function (id) {
    var q = Q[id], all = (q.options || []).filter(function (o) { return !o.correct; }).map(function (o) { return o.feedback; }).concat((q.commonErrors || []).map(function (c) { return c.feedback; }), q.wrongFeedback || [], q.figure ? [q.figure.alt, { vi: svgWords(q.figure.svg, 'vi'), en: svgWords(q.figure.svg, 'en') }] : []);
    assert.ok(all.length >= 2, id);
    all.forEach(function (f) { ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(plain(f[l]).replace(/1 km = 1000 m = 100000 cm|1 km = 100000 cm/g, ''), KEY[id], id + ' ' + l + ' prints its answer: ' + f[l]); }); });
  });
}
test('no feedback for a wrong answer, picture or alt prints the answer', function () {
  checkNoLeak(readLesson());
  var bad = readLesson(); questions(bad)['m5sc-c2'].commonErrors[1].feedback.vi += ' 350 × 4 = 1 400 m.'; assert.throws(function () { checkNoLeak(bad); }, /prints its answer/);
  bad = readLesson(); questions(bad)['m5sc-p3'].wrongFeedback.en += ' It is 4.5 cm.'; assert.throws(function () { checkNoLeak(bad); }, /prints its answer/);
});

test('no question repeats what the pupil has just read', function () {
  /* c2 gives "1 cm is 350 m" and 4 cm: 350 is also the length of an assumed route, 1 and 4 are marks of the ruler; a1 names 1 : 5 000, 5 000 cm is the wrong result of Minh in p1 */
  checkSeenBefore(readLesson(), states(), 'm5sc-p4', function (scene, id) { return id === 'm5sc-c2' && /^widget state/.test(scene) || id === 'm5sc-a1' && scene === 'm5sc-p1'; });
});

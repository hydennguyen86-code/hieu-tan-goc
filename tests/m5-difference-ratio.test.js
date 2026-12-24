'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'm5-difference-ratio';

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

/* ================= m5-difference-ratio ================= */
var PLACES = { 'm5dr-c1': 1, 'm5dr-p1': 1, 'm5dr-p2': 1, 'm5dr-p3': 2, 'm5dr-p5': 1, 'm5dr-a1': 2, 'm5dr-a3': 1 };
var ORDERS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], GAPS = [15, 30, 42];
function msg(w, l) { return w.role('msg').text(l || 'vi'); }
function readout(w, l) { return w.role('readout').text(l || 'vi'); }
function diagram(w) { var p = w.role('diagram'); return '<svg viewBox="' + p.getAttribute('viewBox') + '">' + p.innerHTML + '</svg>'; }
function set(w, a, b, gap) {   // real clicks on − and +, reading the numbers on screen
  [['small', a], ['big', b]].forEach(function (x) {
    for (var i = 0; i < 10 && Number(w.role(x[0] + '-parts').textContent) !== x[1]; i++) w.press({ act: x[0] + (Number(w.role(x[0] + '-parts').textContent) < x[1] ? '-plus' : '-minus') });
    assert.equal(w.role(x[0] + '-parts').textContent, String(x[1]));
  });
  w.press({ diff: String(gap) });
}
function picks(w) { return w.role('guess-unit').children; }
function asks(w) { return w.shown(w.role('guess-unit')); }
function choices(w) { return picks(w).map(function (b) { return Number(b.getAttribute('data-guess')); }); }
function guess(w, v) { var i = choices(w).indexOf(v); assert.ok(i >= 0, 'guess ' + v + ' among ' + choices(w)); picks(w)[i].dispatch('click'); }
/** 1 part, worked out here and not taken from the widget */
function onePart(a, b, gap) { var u = gap / (b - a); return b > a && u % 1 === 0 ? u : null; }
function tagsOf(svg, cls) { return Array.from(svg.matchAll(/<rect\b[^>]*>/g), function (m) { return m[0]; }).filter(function (t) { return (attr(t, 'class') || '').split(' ').includes(cls); }); }
var CASES = [];
[1, 2, 3, 4, 5, 6].forEach(function (a) { [1, 2, 3, 4, 5, 6].forEach(function (b) { GAPS.forEach(function (g) { CASES.push([a, b, g]); }); }); });
function eachState(visit) {
  CASES.forEach(function (c) {
    var w = mount(), name = c.join(' '); set(w, c[0], c[1], c[2]); visit(w, name, c, false);
    if (!asks(w)) return;
    [0, 1, 2].forEach(function (i) { var v = mount(); set(v, c[0], c[1], c[2]); picks(v)[i].dispatch('click'); visit(v, name + ' guess ' + i, c, true); });
  });
}
function states() {
  var out = [];
  eachState(function (w) { var s = {}; ['vi', 'en'].forEach(function (l) { s[l] = (asks(w) ? [w.role('guess-unit')] : []).concat([w.role('readout'), w.role('msg')]).map(function (e) { return e.text(l); }).join(' | ') + ' | ' + svgWords(diagram(w), l); }); out.push(s); });
  return out;
}

test('bar-ratio model solves exact difference-ratio cases and rejects invalid/indivisible diagrams', function () {
  var M = mount().model;
  function solve(a, b, d) { return JSON.parse(JSON.stringify(M.solve(a, b, d))); }
  function ok(a, b, d, parts, unit) { assert.deepEqual(solve(a, b, d), { valid: true, reason: 'ok', diffParts: parts, unit: unit, small: unit * a, big: unit * b }); assert.equal(unit * b - unit * a, d); }
  ok(1, 3, 12, 2, 6); ok(2, 5, 21, 3, 7); ok(1, 4, 15, 3, 5); ok(2, 5, 30, 3, 10); ok(2, 5, 42, 3, 14); ok(1, 5, 36, 4, 9); ok(3, 5, 32, 2, 16); ok(4, 7, 45, 3, 15); ok(2, 5, 27, 3, 9); ok(2, 5, 54, 3, 18); ok(3, 7, 36, 4, 9); ok(2, 7, 35, 5, 7); ok(1, 4, 135000, 3, 45000); ok(1, 3, 72, 2, 36); ok(1, 3, 24, 2, 12);
  assert.equal(M.solve(4, 4, 15).reason, 'order'); assert.equal(M.solve(5, 2, 15).reason, 'order'); assert.equal(M.solve(1, 5, 15).reason, 'indivisible'); assert.equal(M.solve(1, 5, 15).valid, false);
  assert.equal(M.verifyPair(14, 35, 21, 2, 5), true); assert.equal(M.verifyPair(39, 65, 26, 3, 5), true); assert.equal(M.verifyPair(17, 51, 34, 1, 3), true); assert.equal(M.verifyPair(15, 25, 26, 3, 5), false); assert.equal(M.verifyPair(10, 44, 34, 1, 3), false);
});

test('widget: the three guesses are different, hold the right one, and it is not always the largest or at one place', function () {
  var M = mount().model, place = {}, rank = {}, n = 0;
  function ch(a, b, d) { return Array.from(M.guessChoices(a, b, d)); }
  assert.deepEqual([ch(2, 5, 30), ch(2, 5, 42), ch(2, 5, 15)], [[6, 10, 15], [14, 6, 21], [3, 7, 5]]);
  CASES.forEach(function (c) {
    var u = onePart(c[0], c[1], c[2]), l = ch(c[0], c[1], c[2]); if (u === null) { assert.deepEqual(l, []); return; }
    assert.equal(new Set(l).size, 3); assert.ok(l.includes(u) && l.every(function (v) { return v > 0 && v % 1 === 0; }), c + ': ' + l);
    n++; var p = l.indexOf(u), r = l.slice().sort(function (x, y) { return x - y; }).indexOf(u); place[p] = (place[p] || 0) + 1; rank[r] = (rank[r] || 0) + 1;
  });
  [0, 1, 2].forEach(function (i) { assert.ok(place[i] >= n / 5, JSON.stringify(place)); assert.ok((rank[i] || 0) <= n * 0.7, JSON.stringify(rank)); });
});

test('widget: each task played by its text; nothing is shown or finished before the guess', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount(); assert.deepEqual(tasks.map(function (t) { return t.id; }), ['t-build-2-5', 't-change-diff']);
  assert.deepEqual(w.calls, []); assert.equal(readout(w), '1 phần = ?'); assert.equal(readout(w, 'en'), '1 part = ?');
  tasks.forEach(function (t, i) {
    var x = t.text.vi.match(/\*\*(\d) : (\d)\*\*.*\*\*(\d+)\*\*/).slice(1).map(Number); assert.deepEqual(x, [2, 5, [30, 42][i]]); assert.deepEqual(numbersIn(t.text.vi), numbersIn(t.text.en));
    set(w, x[0], x[1], x[2]); assert.equal(w.calls.length, i, 'building is not guessing'); assert.equal(readout(w), '1 phần = ?'); assert.doesNotMatch(msg(w), /3 phần|: 3/);
    guess(w, onePart(x[0], x[1], x[2])); assert.deepEqual(w.calls, tasks.slice(0, i + 1).map(function (y) { return y.id; }));
  });
  assert.equal(readout(w), '1 phần = 14 · Số bé = 28 · Số lớn = 70'); assert.equal(msg(w), 'Đúng rồi! Phần chênh có 5 − 2 = 3 phần, nên 1 phần là 42 : 3 = 14.'); assert.equal(msg(w, 'en'), 'Right! There are 5 − 2 = 3 extra parts, so 1 part is 42 ÷ 3 = 14.');
  assert.deepEqual(w.calls.slice().sort(), tasks.map(function (t) { return t.id; }).sort());
});

test('widget: only the first guess counts; a missed diagram opens again after another one is right at its first guess', function () {
  var w = mount(); set(w, 2, 5, 30); guess(w, 6);
  assert.equal(msg(w), 'Chưa khớp, con đoán 6. Phần chênh có 5 − 2 = 3 phần, nên 1 phần là 30 : 3 = 10. Con đoán đúng một sơ đồ khác rồi quay lại đây.');
  guess(w, 10); assert.deepEqual(w.calls, [], 'no second guess'); set(w, 2, 5, 15); set(w, 2, 5, 30); guess(w, 10); assert.deepEqual(w.calls, [], 'leaving and coming back is not enough');
  set(w, 2, 5, 15); guess(w, 7); set(w, 2, 5, 30); guess(w, 10); assert.deepEqual(w.calls, [], 'another miss does not open it');
  set(w, 1, 2, 30); guess(w, 30); assert.deepEqual(w.calls, []); set(w, 2, 5, 30); assert.equal(readout(w), '1 phần = ?'); assert.match(msg(w), /^Con đã đoán đúng một sơ đồ khác/); guess(w, 10); assert.deepEqual(w.calls, ['t-build-2-5']);
  /* a second miss closes it again; a reopened diagram does not open others */
  var v = mount(); set(v, 2, 5, 30); guess(v, 6); set(v, 2, 5, 42); guess(v, 6); set(v, 1, 4, 15); guess(v, 5); set(v, 2, 5, 30); guess(v, 15); guess(v, 10); assert.deepEqual(v.calls, []); set(v, 2, 5, 42); guess(v, 14); assert.deepEqual(v.calls, ['t-change-diff']); set(v, 2, 5, 30); guess(v, 10); assert.deepEqual(v.calls, ['t-change-diff'], 'a second try elsewhere is no first guess');
});

test('widget: pressing the guess buttons in turn, in every order, never finishes both tasks and finishes one only from a right first press', function () {
  ORDERS.forEach(function (o) {
    [[30, 42], [42, 30], [15, 30, 42], [42, 15, 30]].forEach(function (gaps) {
      [0, 1].forEach(function (shift) {
        var w = mount(), first = {};
        for (var r = 0; r < 4; r++) gaps.forEach(function (g, k) {
          set(w, 2, 5, g); if (!(g in first)) first[g] = choices(w)[o[k * shift % 3]] === g / 3;
          for (var j = 0; j < 3; j++) picks(w)[o[(k * shift + j) % 3]].dispatch('click');
        });
        var any = gaps.some(function (g) { return first[g]; });
        if (!any) assert.deepEqual(w.calls, [], o + ' ' + gaps);
        /* one lucky first press opens the missed ones; they still need the right number on the next first press */
        if (first[30]) assert.ok(w.calls.includes('t-build-2-5')); if (first[42]) assert.ok(w.calls.includes('t-change-diff'));
        w.calls.forEach(function (id) { assert.ok(any, id); });
      });
    });
    var x = mount(); set(x, 2, 5, 30); [0, 1, 2].forEach(function (j) { picks(x)[o[j]].dispatch('click'); }); set(x, 2, 5, 42); [0, 1, 2].forEach(function (j) { picks(x)[o[j]].dispatch('click'); }); assert.ok(x.calls.length < 2, 'one pass over all buttons, order ' + o);
  });
});

test('widget: when 1 part is not a whole number the message is true and says what to change', function () {
  var n = 0;
  CASES.forEach(function (c) {
    var w = mount(), k = c[1] - c[0]; set(w, c[0], c[1], c[2]); assert.equal(asks(w), onePart(c[0], c[1], c[2]) !== null, c.join());
    if (k <= 0) { assert.match(msg(w), /Số lớn phải có nhiều phần hơn số bé\. Con thêm phần cho số lớn hoặc bớt phần của số bé/); return; }
    if (asks(w)) return;
    n++; assert.ok(msg(w).startsWith('Sơ đồ vẽ đúng. Nhưng ' + c[2] + ' : ' + k + ' không ra số tự nhiên.')); assert.ok(msg(w, 'en').startsWith('The diagram is fine. But ' + c[2] + ' ÷ ' + k + ' is not a whole number.'));
    var good = GAPS.filter(function (g) { return g % k === 0; }), named = (msg(w).match(/hiệu sang ([\d hoặc]+) nhé/) || ['', ''])[1];
    if (good.length) assert.deepEqual(numbersIn(named), good); else assert.match(msg(w), /Hiệu nào ở đây cũng vậy, nên con đổi số phần nhé/);
    good.forEach(function (g) { w.press({ diff: String(g) }); assert.ok(asks(w), 'the named gap works'); });
  });
  assert.ok(n >= 10);
});

test('widget: buttons, limits, focus groups, real event names, negative cases', function () {
  var w = mount(), minus = w.press({ act: 'small-minus' }); assert.equal(minus.getAttribute('aria-disabled'), 'true'); assert.equal(w.role('small-parts').textContent, '1');
  set(w, 6, 6, 15); assert.equal(w.press({ act: 'big-plus' }).getAttribute('aria-disabled'), 'true'); assert.equal(w.role('big-parts').textContent, '6');
  assert.match(minus.getAttribute('aria-label'), /^Bớt một phần: Số phần của số bé$/); assert.equal(w.press({ diff: '30' }).getAttribute('aria-pressed'), 'true');
  assert.equal(w.root.all(function (e) { return e.tag === 'div' && /\bwk-seg\b/.test(e.className || ''); }).length, 4);
  set(w, 2, 5, 30); var b = picks(w)[0]; b.dispatch('click'); assert.equal(picks(w)[0], b, 'the button is not rebuilt, so it keeps the focus'); assert.equal(b.getAttribute('aria-pressed'), 'true'); assert.equal(picks(w)[1].getAttribute('aria-disabled'), 'true');
  var dead = mount(function (s) { return s.replace(/onclick/g, 'onClick'); }); dead.press({ diff: '30' }); assert.match(svgWords(diagram(dead), 'vi'), /Hiệu 15/, 'negative: a wrong event name is noticed');
  var loose = mount(function (s) { return s.replace('!res.valid || old && !old.open', '!res.valid').replace("e.currentTarget.getAttribute('aria-disabled') !== 'true'", 'true'); }); set(loose, 2, 5, 30); [0, 1, 2].forEach(function (i) { picks(loose)[i].dispatch('click'); }); assert.deepEqual(loose.calls, ['t-build-2-5'], 'negative: without the rule the sweep finishes the task');
});

/** Bars of a figure: how many parts, all equal, joined end to end from the same start; the bracket covers exactly the extra parts. */
function checkBars(svg, small, big, a, b, bracket, where) {
  var s = tagsOf(svg, small), l = tagsOf(svg, big), u = num(s[0], 'width');
  assert.equal(s.length, a, where + ': parts of the small bar'); assert.equal(l.length, b, where + ': parts of the large bar');
  [s, l].forEach(function (row) { row.forEach(function (t, i) { assert.equal(num(t, 'width'), u, where + ': equal parts'); assert.equal(num(t, 'x'), num(s[0], 'x') + i * u, where + ': joined parts'); assert.equal(num(t, 'y'), num(row[0], 'y')); }); });
  if (bracket) { var m = svg.match(new RegExp('class="' + bracket + '" d="M([\\d.]+),[\\d.]+ V[\\d.]+ H([\\d.]+)')); assert.ok(m, where + ': bracket'); assert.equal(+m[1], num(s[0], 'x') + a * u, where + ': bracket start'); assert.equal(+m[2], num(s[0], 'x') + b * u, where + ': bracket end'); }
}
test('widget: every state draws the true number of equal parts, speaks briefly, and rule 91 holds', function () {
  var n = 0;
  eachState(function (w, name, c, seen) {
    var svg = diagram(w); n++;
    checkRule91Svg(svg, name); checkBars(svg, 'part-small', 'part-big', c[0], c[1], c[1] > c[0] ? 'gap-bracket' : null, name); assert.equal(tagsOf(svg, 'part-extra').length, Math.max(0, c[1] - c[0]));
    ['vi', 'en'].forEach(function (l) { assert.ok(wordCount(msg(w, l)) <= 38, name + ' ' + l + ' ' + wordCount(msg(w, l)) + ': ' + msg(w, l)); assert.doesNotMatch(w.says(l), /undefined|NaN|null/); });
    if (seen) { var u = onePart(c[0], c[1], c[2]); assert.equal(readout(w), '1 phần = ' + u + ' · Số bé = ' + u * c[0] + ' · Số lớn = ' + u * c[1]); }
  });
  assert.ok(n > 150);
});

test('figures: every bar is made of equal parts and counted; brackets cover the extra parts', function () {
  var S = readLesson().steps, ch = S.why.blocks.filter(function (b) { return b.type === 'chain'; }).map(function (b) { return b.items.map(function (i) { return i.svg; }); }), Q = questions(readLesson());
  checkBars(S.hook.figure.svg, 'hook-s', 'hook-b', 1, 3, 'hook-bracket', 'hook');
  checkBars(ch[0][0], 'c1-s', 'c1-b', 2, 5, null, 'ratio 2 : 5'); checkBars(ch[0][1], 'c1-t-s', 'c1-t-b', 1, 3, null, '3 times'); checkBars(ch[0][2], 'c1-g-s', 'c1-g-b', 2, 5, 'c1-bracket', 'extra parts');
  checkBars(ch[1][0], 's1-s', 's1-b', 2, 5, 's1-bracket', 'step 1'); assert.equal(tagsOf(ch[1][1], 's2-p').length, 3); assert.match(svgWords(ch[1][1], 'en'), /21 ÷ 3 = 7/);
  checkBars(ch[1][2], 's3-s', 's3-b', 2, 5, 's3-bracket', 'step 3'); assert.equal((ch[1][2].match(/>7</g) || []).length, 7, 'a 7 in each of the 7 parts');
  checkBars(Q['m5dr-p1'].figure.svg, 'p1-s', 'p1-b', 3, 5, 'p1-bracket', 'p1');
  var p5 = Q['m5dr-p5'].figure.svg; checkBars(p5, 'cn-ds', 'cn-db', 2, 7, null, 'p5 difference'); checkBars(p5, 'cn-ss', 'cn-sb', 2, 7, null, 'p5 sum'); assert.equal(tagsOf(p5, 'seg-diff').length, 0, 'the extra parts are not coloured for the child');
  assert.throws(function () { checkBars(p5.replace(/<rect class="cn-db"[^>]*\/>/, ''), 'cn-ds', 'cn-db', 2, 7, null, 'neg'); }, /large bar/); assert.throws(function () { checkBars(p5.replace(/(class="cn-ds"[^>]* width=")40/, '$150'), 'cn-ds', 'cn-db', 2, 7, null, 'neg'); });
  checkBars(S.summary.keyPoints[0].svg, 'kp-s', 'kp-b', 2, 5, null, 'key point 1'); assert.equal((S.summary.figure.svg.match(/class="flow-step"/g) || []).length, 4);
  allSvgs(S).forEach(function (f) { assert.doesNotMatch(svgWords(f[1], 'en'), /\d : \d+ =(?! 2 : 5)/, f[0] + ' EN writes ÷'); });
});

test('rule 91: every figure, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson()); assert.ok(figs.length >= 15);
  figs.forEach(function (f) { assert.match(f[1], /viewBox="0 0 400 /); checkRule91Svg(f[1], f[0]); });
  assert.throws(function () { checkRule91Svg('<svg viewBox="0 0 400 240">' + mount().KL.svg.t(242, 214, 'Kiểm lại sơ đồ!', 'Check diagram!', { size: 23, weight: 800 }) + '</svg>', 'neg'); }, /vertical overflow/, 'the old clipped line of the widget');
});

/** m5dr-p3: the two situations worked out from the ratio, then every claim tried on them. */
function p3Claims() {
  var before = { a: 2 * 9, b: 5 * 9 }, now = { a: 2 * 18, b: 5 * 18 };
  assert.deepEqual([before.b - before.a, now.b - now.a, before.a * 5, now.a * 5], [27, 54, before.b * 2, now.b * 2]);
  /* 27 = 3k and 54 = 3k have one solution each, so the counts are fixed */
  for (var k = 1; k < 100; k++) { assert.equal(3 * k === 27, k === 9); assert.equal(3 * k === 54, k === 18); }
  return [
    [/^Chỉ tổ B tăng gấp đôi, còn tổ A giữ nguyên/, now.b === 2 * before.b && now.a === before.a],
    [/^Cả hai tổ chỉ cộng thêm đúng 27 cây/, now.a === before.a + 27 && now.b === before.b + 27],
    [/^Cả hai tổ đều có số cây tăng gấp đôi/, now.a === 2 * before.a && now.b === 2 * before.b],
    [/^Cả hai tổ giữ nguyên số cây/, now.a === before.a && now.b === before.b]
  ];
}
function checkP3(q) {
  var claims = p3Claims(); assert.equal(q.options.length, 4);
  q.options.forEach(function (o) { var c = claims.filter(function (x) { return x[0].test(o.text.vi); }); assert.equal(c.length, 1, 'known claim: ' + o.text.vi); assert.equal(c[0][1], !!o.correct, 'm5dr-p3 "' + o.text.vi + '"'); });
  assert.equal(claims.filter(function (c) { return c[1]; }).length, 1);
}
test('every answer matches independent math, exactly one option is right, the lesson structure is complete', function () {
  var lesson = readLesson(), S = lesson.steps, Q = checkQuestions(lesson, PLACES), KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2); assert.equal(S.hook.answer, 1); assert.match(S.hook.options[1].text.vi, /^6 viên/); assert.equal(6 * 3 - 6, 12); assert.equal(Object.keys(Q).length, 10); assert.ok(Object.keys(Q).every(function (k) { return Q[k].type !== 'open'; }));
  function only(id, fits) { assert.deepEqual(Q[id].options.map(function (o) { return fits(o.text.vi); }), Q[id].options.map(function (o) { return !!o.correct; }), id + ': one option fits'); }
  only('m5dr-c1', function (o) { return parseInt(o, 10) === 5 - 1; });
  only('m5dr-p1', function (o) { var x = numbersIn(o); return x[0] === 32 / (5 - 3) && x[1] === x[0] * 3; });
  /* p2: steps 1 and 2 are right, step 3 is the wrong one */
  assert.equal(7 - 4, 3); assert.equal(45 / 3, 15); assert.notEqual(15 * 3, 15 * 4); only('m5dr-p2', function (o) { return /^Bước 3: vải trắng có 4 phần/.test(o); }); assert.deepEqual([15 * 4, 15 * 7, 15 * 7 - 15 * 4], [60, 105, 45]); assert.match(Q['m5dr-p2'].explain.vi, /60 m.*105 m.*45 m/); assert.equal((45 + 45) / 45, 2, 'feedback 4');
  checkP3(Q['m5dr-p3']);
  var old = JSON.parse(JSON.stringify(Q['m5dr-p3'])); old.options[3].text.vi = 'Giá trị mỗi phần giữ nguyên, chỉ số phần tăng đôi'; assert.throws(function () { checkP3(old); }, /known claim/, 'the old fourth option was also true'); assert.deepEqual([4 * 9, 10 * 9], [36, 90]);
  assert.equal(Q['m5dr-p4'].answer, 36 / (7 - 3) * 7); assert.equal(Q['m5dr-p4'].answer, 63); assert.deepEqual(Q['m5dr-p4'].commonErrors.map(function (e) { return e.value; }), [36 / 4, 36 / 4 * 3, 63 + 36, 7 - 3]);
  assert.equal(Q['m5dr-p5'].kind, 'connect'); only('m5dr-p5', function (o) { return o === 'Bài 1 lấy 35 : ' + (7 - 2) + '; bài 2 lấy 90 : ' + (7 + 2); }); assert.deepEqual([35 / 5, 90 / 9], [7, 10]); assert.deepEqual([7 * 7 - 2 * 7, 2 * 10 + 7 * 10], [35, 90]);
  var kid = 135000 / (4 - 1); assert.equal(kid, 45000); assert.equal([40000, 50000, 160000].filter(function (p) { return p <= kid; }).join(), '40000'); assert.match(right(Q['m5dr-a1'], 'vi'), /^Chỉ mua được bộ cờ.*45 000/); assert.deepEqual([135000 / 4, 135000 / 5, kid * 4], [33750, 27000, 180000]);
  assert.equal(Q['m5dr-a2'].answer, Math.ceil(72 / (3 - 1) / 5)); assert.equal(Q['m5dr-a2'].answer, 8); assert.deepEqual(Q['m5dr-a2'].commonErrors.map(function (e) { return e.value; }), [Math.floor(36 / 5), Math.ceil(72 / 3 / 5), Math.ceil(72 / 4 / 5)]); assert.equal(36 - 7 * 5, 1);
  assert.equal(Q['m5dr-a3'].options.length, 4); only('m5dr-a3', function (o) { return /^Đủ/.test(o) && / 12 tuổi/.test(o); }); assert.equal(24 / (3 - 1), 12); assert.equal((24 + 24) / 24, 2);
  assert.equal(Q['m5dr-a4'].type, 'classify'); assert.equal(Q['m5dr-a4'].items.length, 4);
  Q['m5dr-a4'].items.forEach(function (it) { var x = numbersIn(it.text.vi); assert.equal(x[4] - x[3] === x[0] && x[3] * x[2] === x[4] * x[1] ? 'ok' : 'no', it.bucket, it.text.vi); });
  assert.deepEqual(S.summary.links.map(function (l) { return l.lesson; }), ['m3-times-more-less', 'm7-proportion']);
  assert.doesNotMatch(wordsIn(S, 'vi'), /\b[a-z]\d-[a-z0-9-]+\b/, 'no lesson id'); assert.ok(wordCount(S.review.cards[3].back.vi) <= 20);
  Object.keys(Q).forEach(function (id) { ['vi', 'en'].forEach(function (l) { assert.ok(wordCount(Q[id].prompt[l]) <= 45, id + ' ' + l + ' ' + wordCount(Q[id].prompt[l])); }); });
  checkBalance(lesson);
});

/** Wrong answers must not print the right one: feedback of wrong options, commonErrors, wrongFeedback, figure and alt. */
function checkNoLeak(lesson) {
  var Q = questions(lesson), KEY = { 'm5dr-c1': /(?<!\d)4 (?:phần|parts)|5 − 1/, 'm5dr-p1': /(?<!\d)48|16 × 3|5 − 3/, 'm5dr-p2': /[Bb]ước 3|[Ss]tep 3|60 m|15 × 4/, 'm5dr-p3': /gấp đôi so với|twice as many/, 'm5dr-p4': /63|9 × 7|27 \+ 36/, 'm5dr-p5': /(?:35|90) [:÷] [59](?!\d)|[59] (?:phần|parts)/, 'm5dr-a1': /45 000|135 000 [:÷] 3|3 (?:phần|parts)/, 'm5dr-a2': /(?<!\d)8 (?:can|jugs)|36|2 (?:phần|parts)/, 'm5dr-a3': /(?<!\d)12(?!\d)|2 (?:phần|parts)/ };
  Object.keys(KEY).forEach(function (id) {
    var q = Q[id], all = (q.options || []).filter(function (o) { return !o.correct; }).map(function (o) { return o.feedback; }).concat((q.commonErrors || []).map(function (c) { return c.feedback; }), q.wrongFeedback || [], q.figure ? [q.figure.alt, { vi: svgWords(q.figure.svg, 'vi'), en: svgWords(q.figure.svg, 'en') }] : []);
    assert.ok(all.length >= 2, id);
    all.forEach(function (f) { ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(f[l], KEY[id], id + ' ' + l + ' prints its answer: ' + f[l]); }); });
  });
}
test('no feedback for a wrong answer, hint, picture or alt gives the answer', function () {
  checkNoLeak(readLesson());
  var bad = readLesson(); questions(bad)['m5dr-p4'].commonErrors[0].feedback.vi += ' Lấy 9 × 7.'; assert.throws(function () { checkNoLeak(bad); }, /prints its answer/);
  bad = readLesson(); questions(bad)['m5dr-p5'].figure.alt.vi += ' Tổng ứng với cả 9 phần.'; assert.throws(function () { checkNoLeak(bad); }, /prints its answer/);
});

test('no question repeats what the pupil has just read', function () {
  /* c1 gives 5 times and 36 m: 36 is also a large number for one other ratio; 63 kg: the large number of 1 : 3 or 4 : 6 with gap 42 */
  checkSeenBefore(readLesson(), states(), 'm5dr-p2', function (scene, id) { return id === 'm5dr-c1' && /^widget state/.test(scene); }, /m5dr-p4: "63" already in widget state/);
});

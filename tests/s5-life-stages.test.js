'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 's5-life-stages';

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

/* ================= s5-life-stages ================= */
var PLACES = { 's5ls-c1': 0, 's5ls-c2': 0, 's5ls-p3': 0, 's5ls-p4': 0, 's5ls-a1': 0, 's5ls-a2': 1, 's5ls-a3': 1, 's5ls-a4': 1 };
/* Every right answer word for word, in both languages */
var ANSWERS = {
  's5ls-c1': ['Báo người lớn ngay để đưa em đi cấp cứu', 'Tell an adult at once to get emergency help'],
  's5ls-c2': ['Có răng rồi nhưng em vẫn rất dễ bị hóc', 'Even with teeth, a toddler can easily choke'],
  's5ls-p3': ['Cất đi vì 30 tháng vẫn dưới 36 tháng', 'Store it: 30 months is under 36 months'],
  's5ls-p4': ['Ông có thể chưa nghe thấy; Minh nên lại gần', 'Grandpa may not have heard; Minh could go closer'],
  's5ls-a1': ['Nho cắt nhỏ cho em, còn con ăn được nguyên quả', 'Grapes cut up for a toddler, but whole for you'],
  's5ls-a2': ['Cất khỏi tầm em vì hai số quá sát nhau', 'Store it away since sizes are too close'],
  's5ls-a3': ['Gọi người lớn và 115, để bà nằm yên tại chỗ', 'Call an adult and 115, and let her stay still'],
  's5ls-a4': ['Cất lên cao, nhờ bố mẹ kiểm tra trước', 'Store it high and ask parents to check']
};
var TASKS = ['test-small', 'test-large', 'fix-home'];
var FITS = { marble: true, block: false, button: true, ball: false, cap: true };
var RISKY = [true, false, true, true, false, true];   // spots 1 to 6: lamp off, rail, puddle, cord, flat mat, toys on the stairs
function msg(w, l) { return w.role('msg').text(l || 'vi'); }
function guess(w, i) { return w.press({ guess: String(i) }); }
function item(w, id, i) { w.press({ item: id }); guess(w, i); }
function spot(w, n, i) { w.press({ spot: String(n) }); guess(w, i); }
function go(w, role) { var b = w.role(role); assert.ok(w.shown(b), role + ' is on screen'); b.dispatch('click'); }
function homeTab(edit) { var w = mount(edit); w.press({ tab: 'home' }); return w; }

test('lesson: valid, steps, links, videos, no percent sign in grade 5', function () {
  var env = load({ lessons: [ID] }), L = readLesson();
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []);
  assert.equal(L.version, 2); assert.equal(L.steps.hook.answer, 2);
  var ids = Object.keys(questions(L)); assert.equal(ids.length, 10); ids.forEach(function (id) { assert.ok(id.startsWith('s5ls-'), id); });
  assert.deepEqual(L.steps.summary.links.map(function (x) { return x.lesson; }), ['s5-flowers', 's3-family-relatives', 'b7-growth']);
  assert.ok(L.steps.apply.questions.some(function (q) { return q.kind === 'connect' && q.figure && q.figure.svg; })); assert.ok(L.steps.apply.questions.some(function (q) { return q.kind === 'real-world'; }));
  L.videos.forEach(function (v) {
    assert.ok(v.kind === 'search' || v.kind === 'video');
    if (v.kind === 'video') { assert.equal(v.lang, 'vi'); assert.ok(v.source && v.source !== 'YouTube'); assert.match(v.verified, /^\d{4}-\d{2}-\d{2}$/); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); }
  });
  assert.ok(L.videos.some(function (v) { return v.kind === 'video' && v.lang === 'vi'; }));
  assert.doesNotMatch(wordsIn(L, 'vi') + wordsIn(L, 'en'), /%/);
});

/* ---------- Safety advice: the same everywhere ---------- */
/** Every place with the advice for an emergency: [name, VI, EN, needs]. needs: c choking, b battery, f fall */
function advice(L) {
  var S = L.steps, Q = questions(L), ok = function (id) { var q = Q[id], o = q.options.find(function (x) { return x.correct; }); return ['vi', 'en'].map(function (l) { return [o.text[l], o.feedback[l], q.explain[l]].join(' '); }); };
  var c1 = ok('s5ls-c1'), a3 = ok('s5ls-a3'), r5 = L.steps.review.cards.find(function (c) { return c.id === 's5ls-r5'; });
  return [['c1', c1[0], c1[1], 'b'], ['a3', a3[0], a3[1], 'f'], ['summary', S.summary.figure.caption.vi, S.summary.figure.caption.en, 'cbf'],
    ['mission', S.apply.mission.vi, S.apply.mission.en, 'cbf'], ['r5', r5.front.vi + ' ' + r5.back.vi, r5.front.en + ' ' + r5.back.en, 'cbf']];
}
/** Sentences that name a dangerous treatment must forbid it */
function forbidden(text, act, no) { return text.split(/[.:;,]\s*/).filter(function (s) { return act.test(s); }).every(function (s) { return no.test(s); }); }
function checkSafety(L, widget) {
  var vi = wordsIn(L, 'vi') + ' · ' + widget, en = wordsIn(L, 'en') + ' · ' + widget;
  advice(L).forEach(function (a) {
    assert.match(a[1], /115/, a[0]); assert.match(a[2], /115/, a[0]); assert.match(a[1], /người lớn/, a[0]); assert.match(a[2], /adult/, a[0]);
    if (a[3].includes('c')) { assert.match(a[1], /[Kk]hông móc họng/, a[0]); assert.match(a[2], /[Dd]o not poke in the throat/, a[0]); }
    if (a[3].includes('b')) {
      assert.match(a[1], /[Kk]hông gây nôn, không tự cho ăn uống/, a[0]); assert.match(a[2], /make the child sick/, a[0]); assert.match(a[2], /give food or drink on your own/, a[0]);
      assert.match(a[1], /mới hay (pin )?cũ/, a[0]); assert.match(a[2], /new (or|and) old|battery is new or old/i, a[0]); assert.match(a[1], /ngay/, a[0]); assert.match(a[2], /at once/, a[0]);
    }
    if (a[3].includes('f')) { assert.match(a[1], /không (tự )?kéo/, a[0]); assert.match(a[2], /do not[^.]*pull (them|a grandparent) up/i, a[0]); }
  });
  assert.ok(forbidden(vi, /móc họng|gây nôn|cho ăn uống/i, /không/i), 'never something to do');
  assert.ok(en.split(/(?<=[.!?])\s|·/).filter(function (s) { return /vomit|child sick|throat/i.test(s); }).every(function (s) { return /do not|never/i.test(s); }), 'never something to do (EN)');
  assert.doesNotMatch(vi + en, /\b112\b|mật ong|honey|Nhi Trung ương|\bchết|tử vong|\bdie[sd]\b|death|trong vòng \d+ (giờ|phút)|within \d+ (hour|minute)/i);
  assert.doesNotMatch(vi + en, /tại (con|em|bà|ông)\b|your fault|lỗi của (con|em)/i, 'no blame');
  /* one age limit: 5; "3" (36 months) only where the toy label or the test tube is meant */
  Array.from(vi.matchAll(/[^.·:?!;]*dưới (\d+) (tuổi|tháng)[^·.]*/g)).forEach(function (m) { assert.ok(+m[1] === 5 && m[2] === 'tuổi' || (m[1] === '3' && m[2] === 'tuổi' || m[1] === '36') && /đồ chơi|ống|nhãn|hộp|Cất đi|30 tháng|không dành cho trẻ|^ trẻ dưới 3 tuổi $/.test(m[0]), m[0]); });
  Array.from(en.matchAll(/[^.·?!;]*\bunder[ -](?:age )?(\d+)(?!\d|\.\d)[^·.]*/gi)).forEach(function (m) { assert.ok(+m[1] === 5 || /^(3|36)$/.test(m[1]) && /toy|tube|label|block set|Store|months|parts|years/i.test(m[0]), m[0]); });
  assert.doesNotMatch(vi, /đến (4|6) tuổi|trẻ dưới (4|6)/);
}
test('safety: one advice in question, feedback, summary, card and home task; one age limit', function () {
  var L = readLesson(), M = mount().model, spoken = M.SPOTS.map(function (p) { return p.see.vi + ' · ' + p.why.vi; }).join(' · ');
  checkSafety(L, spoken);
  [[function (x) { x.steps.summary.figure.caption.vi = x.steps.summary.figure.caption.vi.replace('không gây nôn', 'gây nôn'); }], [function (x) { x.steps.review.cards[4].back.vi = x.steps.review.cards[4].back.vi.replace('115', '112'); }],
    [function (x) { x.steps.apply.mission.vi = x.steps.apply.mission.vi.replace('dưới 5 tuổi', 'dưới 4 tuổi'); }], [function (x) { x.steps.review.cards[2].front.vi = 'Em dưới 3 tuổi ăn nho thế nào?'; }], [function (x) { x.steps.apply.mission.en = x.steps.apply.mission.en.replace('Do not poke in the throat', 'Poke in the throat'); }]
  ].forEach(function (c, i) { var x = JSON.parse(JSON.stringify(L)); c[0](x); assert.throws(function () { checkSafety(x, spoken); }, undefined, 'negative ' + i); });
  /* the food rule reads the same in chain, key point and card */
  var S = L.steps, food = [S.why.blocks[1].items[2].text.vi, S.summary.keyPoints[2].text.vi, S.review.cards[2].back.vi];
  food.forEach(function (t) { assert.match(t, /[Nn]ho/); assert.match(t, /cắt nhỏ/); assert.match(t, /[Hh]ạt/); assert.match(t, /kẹo cứng/); });
  ['đồng xu', 'cúc áo', 'bóng bay chưa bơm', 'pin cúc áo mới và cũ'].forEach(function (t) { assert.ok(S.apply.mission.vi.includes(t), t); });
  assert.doesNotMatch(JSON.stringify(L), /cách chia của chương trình|program('s|’s)? grouping|QCVN/); assert.match(S.why.blocks[0].text.vi, /^Trong bài này/);
});

test('questions: one right answer at its place, word for word, balanced lengths, no hint in wrong feedback, arithmetic', function () {
  var L = readLesson(), Q = checkQuestions(L, PLACES);
  Object.keys(ANSWERS).forEach(function (id) {
    assert.deepEqual([right(Q[id], 'vi'), right(Q[id], 'en')], ANSWERS[id], id);
    Q[id].options.forEach(function (o) { if (!o.correct) ['vi', 'en'].forEach(function (l) { var g = grams(right(Q[id], l)), f = grams(o.feedback[l]); assert.ok(!g.some(function (x) { return f.includes(x) && !/^(2-year-old|under 36|36 months|dưới 36)/.test(x) && !/36/.test(x); }), id + ': ' + o.feedback[l]); }); });
  });
  checkBalance(L);
  assert.deepEqual(Q['s5ls-p1'].items.map(function (i) { return i.text.vi; }), ['Tuổi ấu thơ', 'Tuổi vị thành niên', 'Tuổi trưởng thành', 'Tuổi già']);
  Q['s5ls-p1'].items.forEach(function (i) { assert.doesNotMatch(i.text.vi + i.text.en, /\d/, 'the ages would give the order away'); });
  assert.deepEqual(Q['s5ls-p2'].items.map(function (i) { return i.bucket; }), ['child', 'child', 'teen', 'adult', 'elder', 'elder']);
  assert.equal(2.5 * 12, 30); assert.ok(30 < 36); assert.match(right(Q['s5ls-p3'], 'vi'), /^Cất đi vì 30 tháng/);
  assert.equal(Number((32.0 - 31.7).toFixed(1)), 0.3); assert.match(Q['s5ls-a2'].prompt.vi, /32,0 mm.*31,7 mm.*0,3 mm/);
});

test('model: things drawn to scale, thing in or out of the tube, rules of the game', function () {
  var M = mount().model;
  assert.equal(M.TUBE_MM, 31.7); [16, 18, 30, 31.7].forEach(function (x) { assert.equal(M.fitsTube(x), true, String(x)); }); [31.8, 32, 45, 60].forEach(function (x) { assert.equal(M.fitsTube(x), false, String(x)); });
  assert.deepEqual([M.tubeWidthPx(), M.itemWidthPx(16), M.itemWidthPx(45)], [63, 32, 90]);
  assert.deepEqual(M.ITEMS.map(function (i) { return [i.id, i.mm]; }).join(), 'marble,16,block,45,button,18,ball,60,cap,30');
  M.ITEMS.forEach(function (it) {
    var g = M.draw.thing(it.id, 200, 100), xs = [], c = g.match(/<circle cx="(\S+)" cy="\S+" r="(\S+)"/), r = g.match(/<rect x="(\S+)" y="\S+" width="(\S+)"/);
    var width = it.id === 'block' || it.id === 'cap' ? +r[2] : 2 * c[2];
    assert.equal(width, it.mm * M.PX_PER_MM, it.id + ' drawn 2 px for 1 mm');
    [false, true].forEach(function (seen) { var s = M.renderTubeScene(it.id, seen); assert.equal(+s.match(/tube-inside" x="\S+" y="\S+" width="(\S+)"/)[1], 63.4); assert.ok(s.includes('data-thing="' + it.id + '"')); });
    assert.notEqual(M.renderTubeScene(it.id, true), M.renderTubeScene(it.id, false));
  });
  assert.deepEqual(M.SPOTS.map(function (p) { return p.risk; }).join(), RISKY.join());
  assert.equal(M.homeDone(['wet', 'cord']), false); assert.equal(M.homeDone(['wet', 'mat', 'rail']), false); assert.equal(M.homeDone(['wet', 'cord', 'mat']), true);
  var g = M.newGame({ a: 1, b: 2, c: 1 }); assert.equal(g.guess('a', 2), false); assert.equal(g.guess('a', 1), null, 'locked'); assert.equal(g.guess('b', 1), false); assert.equal(g.guess('a', 1), null, 'a wrong case does not unlock');
  assert.equal(g.guess('c', 1), true); assert.equal(g.guess('a', 1), true); assert.equal(g.guess('b', 2), true); assert.equal(g.nextOpen('a'), null);
});

test('the widget: each task played by its text', function () {
  var T = readLesson().steps.explore.tasks; assert.deepEqual(T.map(function (t) { return t.id; }), TASKS);
  assert.match(T[0].text.vi, /thẻ 1, đoán đúng ngay lần đầu một món nhỏ hơn 31,7 mm/); assert.match(T[1].text.vi, /thẻ 1, đoán đúng ngay lần đầu một món to hơn 31,7 mm/); assert.match(T[2].text.vi, /thẻ 2, đoán đúng ngay lần đầu ít nhất 2 chỗ dễ ngã và 1 chỗ không sao/);
  Object.keys(FITS).forEach(function (id) { var w = mount(); assert.deepEqual(w.calls, []); item(w, id, FITS[id] ? 0 : 1); assert.deepEqual(w.calls, [FITS[id] ? 'test-small' : 'test-large'], id); assert.match(msg(w), /^Đúng rồi!/); });
  var w = homeTab(); spot(w, 1, 0); spot(w, 3, 0); spot(w, 4, 0); assert.deepEqual(w.calls, [], 'risks only'); spot(w, 5, 1); assert.deepEqual(w.calls, ['fix-home']);
  w = homeTab(); spot(w, 2, 1); spot(w, 5, 1); spot(w, 6, 0); assert.deepEqual(w.calls, []); spot(w, 1, 0); assert.deepEqual(w.calls, ['fix-home']); spot(w, 3, 0); assert.deepEqual(w.calls, ['fix-home'], 'told once');
  w = homeTab(); for (var n = 1; n <= 6; n++) w.press({ spot: String(n) }); assert.deepEqual(w.calls, [], 'looking is not enough');
});

test('wrong, then the other button for the same case: not finished; opens again only after another right one', function () {
  Object.keys(FITS).forEach(function (id) {
    var w = mount(); item(w, id, FITS[id] ? 1 : 0); item(w, id, FITS[id] ? 0 : 1); assert.deepEqual(w.calls, [], id); assert.match(msg(w), /^Khác với dự đoán\..*tạm khoá/);
    w.press({ tab: 'home' }); w.press({ tab: 'tube' }); item(w, id, FITS[id] ? 0 : 1); assert.deepEqual(w.calls, [], id + ' after changing tabs');
    var other = Object.keys(FITS).find(function (k) { return FITS[k] !== FITS[id]; }); item(w, other, FITS[other] ? 0 : 1); item(w, id, FITS[id] ? 0 : 1); assert.equal(w.calls.length, 2, id + ' open again');
  });
  var w = homeTab(); spot(w, 1, 0); spot(w, 3, 0); spot(w, 5, 0); spot(w, 5, 1); assert.deepEqual(w.calls, []); spot(w, 4, 0); spot(w, 5, 1); assert.deepEqual(w.calls, ['fix-home']);
  var loose = mount(function (s) { return s.replace('if (state[id]) return null;', 'if (state[id] && state[id].ok) return null;'); }); item(loose, 'marble', 1); item(loose, 'marble', 0); assert.deepEqual(loose.calls, ['test-small'], 'negative: without the lock it would finish');
});

test('one button always, or a fixed order of the buttons, never finishes everything', function () {
  function rounds(tab, press) { var w = mount(); w.press({ tab: tab }); for (var n = 0; n < 60; n++) { press(w); if (w.shown(w.role('next'))) go(w, 'next'); else if (w.shown(w.role('again'))) go(w, 'again'); } return w.calls; }
  [[0], [1], [0, 1], [1, 0]].forEach(function (o) {
    function press(w) { o.forEach(function (i) { guess(w, i); }); }
    assert.ok(rounds('tube', press).length < 2, 'tube ' + o); assert.deepEqual(rounds('home', press), [], 'home ' + o);
  });
});

test('before the guess nothing is given away; afterwards the message is true, careful and short', function () {
  var w = mount(), M = w.model;
  Object.keys(FITS).forEach(function (id) {
    w.press({ item: id }); var before = w.says('vi') + w.role('picture').getAttribute('aria-label'); assert.doesNotMatch(before, /hóc|an toàn: người|nhỏ hơn|lớn hơn/, id);
    guess(w, 1); assert.match(msg(w), FITS[id] ? /nhỏ hơn 31,7 mm.*lọt ống.*cất xa tầm tay em/ : /lớn hơn 31,7 mm.*không lọt\. Không lọt chưa có nghĩa là an toàn: người lớn vẫn cần xem/); assert.match(msg(w, 'en'), FITS[id] ? /less than 31\.7 mm.*keep it out of reach/ : /more than 31\.7 mm.*does not make it safe/);
    assert.ok(wordCount(msg(w)) <= 50, msg(w));
  });
  w.press({ tab: 'home' });
  M.SPOTS.forEach(function (p, i) {
    w.press({ spot: String(i + 1) }); var said = w.role('ask').text('vi') + msg(w) + w.role('picture').getAttribute('aria-label');
    assert.doesNotMatch(said, /trơn|vấp|trượt|nguy hiểm|an toàn|dễ ngã/i, said); assert.match(msg(w), /Con chọn một ô/);
    assert.equal(w.buttons().find(function (b) { return b.getAttribute('data-spot') === String(i + 1); }).text('vi'), 'Chỗ ' + (i + 1), 'only a number');
    var pic = w.role('picture').innerHTML; assert.equal((pic.match(/<text/g) || []).length, 6, 'only the numbers'); guess(w, p.risk ? 0 : 1); assert.notEqual(w.role('picture').innerHTML, pic, 'the picture changes'); assert.match(msg(w), /^Đúng rồi!/);
  });
  ['toys', 'puddle'].forEach(function (k) { assert.ok(M.renderHomeScene({}).includes('data-part="' + k + '"')); assert.ok(!w.role('picture').innerHTML.includes('data-part="' + k + '"'), k + ' put right'); });
  assert.ok(w.shown(w.role('again'))); go(w, 'again'); assert.match(msg(w), /Con chọn một ô/); assert.ok(w.role('picture').innerHTML.includes('data-part="puddle"'));
});

test('widget: groups with aria-pressed and real event names', function () {
  var w = mount(); ['tabs', 'items', 'spots', 'choices'].forEach(function (r) { assert.match(w.role(r).className, /(^| )wk-seg/, r); w.role(r).children.forEach(function (b) { assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); }); });
  assert.ok(!w.shown(w.role('spots'))); w.press({ tab: 'home' }); assert.ok(w.shown(w.role('spots')) && !w.shown(w.role('items')));
  var dead = mount(function (s) { return s.replace('attrs.onclick = press', 'attrs.onClick = press'); }); guess(dead, 0); assert.deepEqual(dead.calls, [], 'negative: a wrong event name is noticed');
});

test('rule 91: every figure and every widget state, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 11); figs.forEach(function (f) { assert.match(f[1], /viewBox="0 0 400 /); checkRule91Svg(f[1], f[0]); });
  var M = mount().model; M.ITEMS.forEach(function (it) { [false, true].forEach(function (s) { checkRule91Svg(M.renderTubeScene(it.id, s), it.id + ' ' + s); }); });
  var all = {}, off = {}; M.SPOTS.forEach(function (p) { all[p.id] = 'ok'; off[p.id] = 'off'; }); [{}, all, off, { wet: 'ok', mat: 'off' }].forEach(function (m, i) { checkRule91Svg(M.renderHomeScene(m), 'home ' + i); });
});

test('no question repeats what the pupil has just read', function () {
  var out = [], w = mount();
  function keep() { out.push({ vi: w.says('vi'), en: w.says('en') }); }
  Object.keys(FITS).forEach(function (id) { w.press({ item: id }); keep(); guess(w, FITS[id] ? 0 : 1); keep(); });
  w.press({ tab: 'home' }); RISKY.forEach(function (r, i) { w.press({ spot: String(i + 1) }); keep(); guess(w, r ? 0 : 1); keep(); });
  checkSeenBefore(readLesson(), out, 's5ls-p4');
});

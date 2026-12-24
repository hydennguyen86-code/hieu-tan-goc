'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'm5-time-calc';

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

/* ================= m5-time-calc ================= */
var PLACES = { 'm5tc-c1': 0, 'm5tc-c2': 1, 'm5tc-p1': 0, 'm5tc-p2': 1, 'm5tc-p4': 2, 'm5tc-a1': 2, 'm5tc-a3': 2 };
var ORDERS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
var UNITS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100], NS = [2, 3, 4, 5], TOTALS = [6, 5, 3];
function msg(w, l) { return w.role('msg').text(l || 'vi'); }
function readout(w, l) { return w.role('readout').text(l || 'vi'); }
function strip(w) { var p = w.role('strip'); return '<svg viewBox="' + p.getAttribute('viewBox') + '">' + p.innerHTML + '</svg>'; }
function mode(w, v) { w.press({ mode: v }); }
function setMul(w, unit, n) {   // reach a session length with the real step buttons, from 20 min
  mode(w, 'mul');
  var now = w.unit || 20, tens;
  while (now >= 60 && unit < 60 || now > unit + 50) { if (now - 60 < 10) { w.press({ act: 'm-plus' }); now += 10; } else { w.press({ act: 'h-minus' }); now -= 60; } }
  for (tens = now; tens < unit; tens += 10) w.press({ act: 'm-plus' });
  for (tens = now; tens > unit; tens -= 10) w.press({ act: 'm-minus' });
  w.unit = unit; w.press({ factor: String(n) });
}
function setDiv(w, h, n) { mode(w, 'div'); w.press({ total: String(h * 60) }); w.press({ div: String(n) }); }
function picks(w) { return w.role('guesses').children; }
function choices(w) { return picks(w).map(function (b) { return Number(b.getAttribute('data-guess')); }); }
function asks(w) { return w.shown(w.role('guesses')); }
function guess(w, v) { var i = choices(w).indexOf(v); assert.ok(i >= 0, 'guess ' + v + ' among ' + choices(w)); picks(w)[i].dispatch('click'); }
/** Right numbers worked out here, not taken from the widget */
function mulRight(unit, n) { return Math.floor((unit % 60) * n / 60); }
function divRight(h, n) { return (h % n) * 60 / n; }
function tagsOf(svg, cls) { return Array.from(svg.matchAll(/<(?:line|rect|circle)\b[^>]*>/g), function (m) { return m[0]; }).filter(function (t) { return attr(t, 'class') === cls; }); }
function widths(svg, cls) { return tagsOf(svg, cls).map(function (t) { return num(t, 'width'); }); }
var MUL = [], DIV = [];
UNITS.forEach(function (u) { NS.forEach(function (n) { MUL.push([u, n]); }); });
TOTALS.forEach(function (h) { NS.forEach(function (n) { DIV.push([h, n]); }); });

function eachState(visit) {
  MUL.forEach(function (c) {
    [0, 1, 2].forEach(function (i) {
      var w = mount(), name = c[0] + ' min x ' + c[1]; setMul(w, c[0], c[1]);
      if (!i) visit(w, name, { mul: c, seen: false });
      if (asks(w)) { picks(w)[i].dispatch('click'); visit(w, name + ' guess ' + i, { mul: c, seen: true }); }
    });
  });
  DIV.forEach(function (c) {
    [0, 1, 2].forEach(function (i) {
      var w = mount(), name = c[0] + ' h : ' + c[1]; setDiv(w, c[0], c[1]);
      if (!i) visit(w, name, { div: c, seen: !asks(w) });
      if (asks(w)) { picks(w)[i].dispatch('click'); visit(w, name + ' guess ' + i, { div: c, seen: true }); }
    });
  });
}
/** What a state says: question, guesses, result, message and picture (the fixed labels of the setting buttons are not data). */
function states() {
  var out = [];
  eachState(function (w) { var s = {}; ['vi', 'en'].forEach(function (l) { s[l] = (asks(w) ? [w.role('ask'), w.role('guesses')] : []).concat([w.role('readout'), w.role('msg')]).map(function (e) { return e.text(l); }).join(' | ') + ' | ' + svgWords(strip(w), l); }); out.push(s); });
  return out;
}

test('time-strip model calculates time multiplication, division, and day-hour conversion accurately', function () {
  var M = mount().model;
  function same(a, b) { assert.deepEqual(JSON.parse(JSON.stringify(a)), b); }
  same(M.mulTime(1, 20, 3), { rawH: 3, rawM: 60, carryHours: 1, h: 4, m: 0, totalMin: 240 });
  assert.equal(M.mulTime(1, 35, 2).h, 3); assert.equal(M.mulTime(1, 35, 2).m, 10);
  same(M.mulMinSec(2, 40, 2), { h: 0, m: 5, s: 20, totalSec: 320 });
  var d = M.divTime(5, 24, 4); same([d.qH, d.remHours, d.remToMin, d.poolMin, d.qM], [1, 1, 60, 84, 21]);
  same([M.mulTime(1, 45, 3).h, M.mulTime(1, 45, 3).m], [5, 15]); same([M.divTime(5, 30, 3).qH, M.divTime(5, 30, 3).qM], [1, 50]);
  same([M.mulTime(2, 15, 4).h, M.mulTime(2, 15, 4).m], [9, 0]); same(M.toDaysHours(18 * 3), { days: 2, hours: 6 });
  same([M.divTime(11, 16, 4).qH, M.divTime(11, 16, 4).qM], [2, 49]);   // min:s behaves like h:min, both by 60
  same(M.mulMinSec(38, 45, 2), { h: 1, m: 17, s: 30, totalSec: 4650 });
  d = M.divTime(7, 40, 4); same([d.qH, d.remHours, d.poolMin, d.qM], [1, 3, 220, 55]);
  same([M.mulTime(1, 26, 5).h, M.mulTime(1, 26, 5).m, M.mulTime(1, 44, 4).h, M.mulTime(1, 44, 4).m], [7, 10, 6, 56]);
  same([M.mulTime(5, 50, 6).h, M.mulTime(5, 50, 6).m], [35, 0]); same(M.toDaysHours(35), { days: 1, hours: 11 });
  same([M.divTime(3, 15, 5).qH, M.divTime(3, 15, 5).qM], [0, 39]);
});

test('widget: guesses are three different whole numbers with the right one, its place changes, no fixed trick finds it', function () {
  var M = mount().model, rank = { m: {}, d: {} }, where = { m: {}, d: {} }, n = { m: 0, d: 0 };
  function check(k, c, right) {
    if (!right) { assert.equal(c, null); return; }
    var ch = Array.from(c.choices); assert.equal(c.right, right); assert.equal(new Set(ch).size, 3); assert.ok(ch.every(function (v) { return v > 0 && v % 1 === 0; }), c.key + ': ' + ch);
    var pos = ch.indexOf(right), r = ch.slice().sort(function (a, b) { return a - b; }).indexOf(right); assert.ok(pos >= 0);
    n[k]++; where[k][pos] = (where[k][pos] || 0) + 1; rank[k][r] = (rank[k][r] || 0) + 1;
  }
  MUL.forEach(function (c) { check('m', M.mulCase(c[0], c[1]), mulRight(c[0], c[1])); });
  DIV.forEach(function (c) { check('d', M.divCase(c[0] * 60, c[1]), divRight(c[0], c[1])); });
  assert.equal(n.d, 8); assert.ok(n.m >= 20);
  ['m', 'd'].forEach(function (k) { [0, 1, 2].forEach(function (p) { assert.ok(where[k][p] >= 2, k + ' place ' + p + ' ' + JSON.stringify(where[k])); assert.ok((rank[k][p] || 0) < n[k] * 0.75, k + ' rank ' + JSON.stringify(rank[k])); }); });
});

test('widget: opening and plain setting finish nothing and show no result before the guess', function () {
  var w = mount(); assert.deepEqual(w.calls, []); assert.ok(!asks(w)); assert.equal(readout(w), '20 phút × 2 = ?');
  assert.match(msg(w), /^Chưa đủ 60 phút để gom/); assert.match(msg(w, 'en'), /^Fewer than 60 min/);
  setMul(w, 40, 4); assert.ok(asks(w)); assert.equal(readout(w), '40 phút × 4 = ?'); assert.equal(readout(w, 'en'), '40 min × 4 = ?');
  assert.doesNotMatch(msg(w) + svgWords(strip(w), 'vi'), /160|2 giờ|\d+ lần/); assert.equal(tagsOf(strip(w), 'hour-tick').length, 0, 'no hour marks to read the answer from');
  assert.equal(w.role('ask').text('vi'), 'Gom được mấy giờ từ số phút?');
  setDiv(w, 5, 4); assert.equal(readout(w), '5 giờ : 4 = ?'); assert.equal(tagsOf(strip(w), 'div-block-h').length, 0, 'not cut before the guess'); assert.equal(tagsOf(strip(w), 'whole-hour').length, 5);
  assert.doesNotMatch(msg(w) + svgWords(strip(w), 'vi'), /15|dư 1|60/); assert.equal(w.role('ask').text('en'), 'How many extra minutes in each part?');
  MUL.forEach(function (c) { setMul(w, c[0], c[1]); }); DIV.forEach(function (c) { setDiv(w, c[0], c[1]); }); assert.deepEqual(w.calls, [], 'choosing is not guessing');
});

test('widget: each task played by its text', function () {
  var tasks = readLesson().steps.explore.tasks; assert.deepEqual(tasks.map(function (t) { return t.id; }), ['t-mul-carry', 't-div-rem']);
  assert.match(tasks[0].text.vi, /\*\*Nhân\*\*.*từ 60 trở lên.*đoán gom được mấy giờ/); assert.match(tasks[1].text.vi, /\*\*Chia\*\*.*có giờ dư.*đoán mỗi phần có mấy phút lẻ/);
  var w = mount(), names = w.role('modes').children.map(function (b) { return [b.text('vi'), b.text('en')]; });
  names.forEach(function (n, i) { assert.ok(tasks[i].text.vi.includes('**' + n[0] + '**') && tasks[i].text.en.includes('**' + n[1] + '**'), 'the text names the button'); });
  setMul(w, 40, 4); guess(w, 2); assert.deepEqual(w.calls, ['t-mul-carry']);
  assert.equal(msg(w), 'Đúng rồi! 40 × 4 = 160 phút, có 2 lần 60 phút, lẻ 40 phút.'); assert.equal(msg(w, 'en'), 'Right! 40 × 4 = 160 min holds 2 lots of 60 min and 40 min more.'); assert.equal(readout(w), '40 phút × 4 = 2 giờ 40 phút');
  setDiv(w, 5, 4); guess(w, 15); assert.deepEqual(w.calls, ['t-mul-carry', 't-div-rem']);
  assert.equal(msg(w), 'Đúng rồi! Dư 1 giờ, tức 60 phút; 60 : 4 = 15 phút.'); assert.equal(readout(w), '5 giờ : 4 = 1 giờ 15 phút');
  setMul(w, 30, 4); guess(w, 2); assert.equal(msg(w), 'Đúng rồi! 30 × 4 = 120 phút, có 2 lần 60 phút, vừa hết.'); assert.equal(w.calls.length, 2, 'no task twice');
  assert.deepEqual(w.calls.slice().sort(), tasks.map(function (t) { return t.id; }).sort());
});

test('widget: only the first guess of a case counts; after a miss another case has to be right', function () {
  var w = mount(); setMul(w, 40, 4); guess(w, 3); assert.deepEqual(w.calls, []);
  assert.equal(msg(w), 'Chưa khớp, con đoán 3 giờ. 40 × 4 = 160 phút, có 2 lần 60 phút, lẻ 40 phút. Con thử một trường hợp khác nhé.');
  guess(w, 2); assert.deepEqual(w.calls, [], 'no second guess on the same case'); assert.match(msg(w), /con đoán 3 giờ/);
  setMul(w, 40, 5); setMul(w, 40, 4); guess(w, 2); assert.deepEqual(w.calls, [], 'coming back does not open it again');
  setMul(w, 40, 2); guess(w, 1); assert.deepEqual(w.calls, ['t-mul-carry']);
  var v = mount(); setDiv(v, 5, 4); guess(v, 75); assert.match(msg(v), /^Chưa khớp, con đoán 75 phút\. Dư 1 giờ/); guess(v, 15); assert.deepEqual(v.calls, []); setDiv(v, 6, 4); guess(v, 30); assert.deepEqual(v.calls, ['t-div-rem']);
});

test('widget: pressing the guess buttons in turn, in every order, finishes a task only where the first press of a case was right', function () {
  function sweep(w, cases, set, rightOf, order, step) {
    var lucky = false, k = 0;
    cases.forEach(function (c) {
      set(w, c[0], c[1]); if (!asks(w)) return;
      var first = order[Math.floor(k++ / step) % 3]; if (choices(w)[first] === rightOf(c[0], c[1])) lucky = true;
      var before = w.calls.length; for (var j = 0; j < 3; j++) picks(w)[order[(order.indexOf(first) + j) % 3]].dispatch('click');
      assert.equal(w.calls.length > before || w.calls.length > 0, lucky, 'case ' + c);
    });
  }
  ORDERS.forEach(function (o) {
    [1, 3].forEach(function (step) { sweep(mount(), MUL, setMul, mulRight, o, step); sweep(mount(), DIV, setDiv, divRight, o, step); });
    /* one single case, buttons round and round, leaving and coming back */
    [['mul', 40, 4, 2], ['div', 5, 4, 15]].forEach(function (c) {
      var w = mount(), set = c[0] === 'mul' ? setMul : setDiv; set(w, c[1], c[2]); var lucky = choices(w)[o[0]] === c[3];
      for (var i = 0; i < 12; i++) { picks(w)[o[i % 3]].dispatch('click'); if (i % 3 === 2) { mode(w, c[0] === 'mul' ? 'div' : 'mul'); mode(w, c[0]); } }
      assert.equal(w.calls.length, lucky ? 1 : 0, c + ' ' + o);
    });
  });
  var one = mount(); one.press({ factor: '4' }); one.press({ factor: '5' }); one.press({ mode: 'div' }); one.buttons().filter(function (b) { return one.shown(b) && !b.getAttribute('data-guess'); }).forEach(function (b) { b.dispatch('click'); }); assert.deepEqual(one.calls, [], 'the ways that finished the old widget');
});

test('widget: a child who misses every division case can still go on', function () {
  var w = mount(); DIV.forEach(function (c) { setDiv(w, c[0], c[1]); if (asks(w)) guess(w, choices(w).find(function (v) { return v !== divRight(c[0], c[1]); })); });
  assert.deepEqual(w.calls, []); setDiv(w, 5, 4); assert.equal(readout(w), '5 giờ : 4 = ?'); guess(w, 15); assert.deepEqual(w.calls, ['t-div-rem']);
});

test('widget: buttons, limits, focus groups, real event names, negative cases', function () {
  var w = mount(), act = function (a) { return w.buttons().find(function (b) { return b.getAttribute('data-act') === a; }); };
  assert.equal(act('h-minus').getAttribute('aria-disabled'), 'true', 'no "−1 h" from 20 min'); act('h-minus').dispatch('click'); assert.equal(readout(w), '20 phút × 2 = ?');
  w.press({ act: 'h-plus' }); assert.equal(readout(w), '1 giờ 20 phút × 2 = ?'); assert.equal(act('h-plus').getAttribute('aria-disabled'), 'true'); w.press({ act: 'h-minus' }); assert.equal(readout(w), '20 phút × 2 = ?');
  assert.equal(w.press({ factor: '3' }).getAttribute('aria-pressed'), 'true'); assert.equal(w.role('modes').children[0].getAttribute('aria-pressed'), 'true');
  ['modes', 'step-btns', 'factors', 'presets', 'divisors', 'guesses'].forEach(function (r) { assert.match(w.role(r).className, /\bwk-seg\b/, r); assert.equal(w.role(r).tag, 'div'); });
  assert.ok(!w.shown(w.role('div-controls'))); mode(w, 'div'); assert.ok(w.shown(w.role('div-controls')) && !w.shown(w.role('mul-controls')));
  setMul(w, 40, 4); var b = picks(w)[1]; b.dispatch('click'); assert.equal(picks(w)[1], b, 'the button is not rebuilt, so it keeps the focus'); assert.equal(b.getAttribute('aria-pressed'), 'true'); assert.equal(picks(w)[0].getAttribute('aria-disabled'), 'true');
  var dead = mount(function (s) { return s.replace(/onclick/g, 'onClick'); }); dead.press({ factor: '4' }); assert.equal(readout(dead), '20 phút × 2 = ?', 'negative: a wrong event name is noticed');
  var loose = mount(function (s) { return s.replace('!c || c.key in guesses', '!c').replace("e.currentTarget.getAttribute('aria-disabled') !== 'true'", 'true'); }); setMul(loose, 40, 4); [0, 1, 2].forEach(function (i) { picks(loose)[i].dispatch('click'); }); assert.deepEqual(loose.calls, ['t-mul-carry'], 'negative: without the rule the sweep finishes the task');
});

/** Every block on the strip has the length of its minutes, read against the hour marks. */
function checkStrip(svg, s, where) {
  var ticks = tagsOf(svg, 'hour-tick').map(function (t) { return num(t, 'x1'); }), near = function (a, b, m) { assert.ok(Math.abs(a - b) < 0.05, where + ' ' + m + ': ' + a + ' / ' + b); };
  if (s.mul) {
    var u = s.mul[0], n = s.mul[1], h = widths(svg, 'time-block-h'), m = widths(svg, 'time-block-m');
    assert.equal(h.length, u >= 60 ? n : 0, where); assert.equal(m.length, u % 60 ? n : 0, where); assert.ok(new Set(h).size <= 1 && new Set(m).size <= 1, where + ': equal blocks');
    if (h.length && m.length) near(h[0] / m[0], 60 / (u % 60), 'ratio');
    if (!s.seen || !mulRight(u, n)) { assert.equal(ticks.length, 0, where); return; }
  } else {
    var part = s.div[0] * 60 / s.div[1]; h = widths(svg, 'div-block-h'); m = widths(svg, 'div-block-m');
    if (!s.seen) { assert.equal(widths(svg, 'whole-hour').length, s.div[0]); widths(svg, 'whole-hour').forEach(function (v) { near(v, ticks[1] - ticks[0], 'one hour'); }); assert.equal(h.length + m.length, 0); return; }
    assert.equal(h.length, part >= 60 ? s.div[1] : 0, where); assert.equal(m.length, part % 60 ? s.div[1] : 0, where);
  }
  var hour = ticks[1] - ticks[0], total = (s.mul ? s.mul[0] * s.mul[1] : s.div[0] * 60) / 60;
  ticks.forEach(function (x, i) { near(x, ticks[0] + i * hour, 'even marks'); });
  near(h.concat(m).reduce(function (a, b) { return a + b; }, 0) / hour, total, 'whole length in hours');
  Array.from(svg.matchAll(/<text class="hour-num" x="([\d.]+)"[^>]*>(\d+)</g)).forEach(function (t) { near(Number(t[1]), ticks[Number(t[2])], 'number under its mark'); });
}
test('widget: every state draws the true lengths, speaks briefly, and rule 91 holds', function () {
  var n = 0;
  eachState(function (w, name, s) {
    var svg = strip(w); n++;
    checkRule91Svg(svg, name); checkStrip(svg, s, name);
    ['vi', 'en'].forEach(function (l) { assert.ok(wordCount(msg(w, l)) <= 35, name + ' ' + l + ': ' + msg(w, l)); assert.doesNotMatch(w.says(l), /undefined|NaN|null/); });
    assert.doesNotMatch(svgWords(svg, 'vi'), /\d ?[hp]\b/, 'Vietnamese labels write "giờ" and "phút"');
    assert.doesNotMatch(w.says('en') + svgWords(svg, 'en'), /\d ?: ?\d/, 'EN writes ÷');
  });
  assert.ok(n > 100);
  var w = mount(); setMul(w, 40, 4); guess(w, 2); var svg = strip(w);
  assert.throws(function () { checkStrip(svg.replace(/(class="time-block-m"[^>]* width=")[\d.]+/, '$199'), { mul: [40, 4], seen: true }, 'neg'); }, /equal blocks/);
  assert.throws(function () { checkStrip(svg, { mul: [50, 4], seen: true }, 'neg'); }, /whole length/);
});

test('figures: strips are true to scale and counted, clock hands stand at the printed times', function () {
  var S = readLesson().steps, ch = S.why.blocks.filter(function (b) { return b.type === 'chain'; }).map(function (b) { return b.items.map(function (i) { return i.svg; }); }), Q = questions(readLesson());
  assert.deepEqual(widths(S.hook.figure.svg, 'hook-bar'), [80, 80, 80]);
  var mh = widths(ch[0][0], 'mul-h'), mm = widths(ch[0][0], 'mul-m'); assert.deepEqual([mh.length, mm.length], [2, 2]); assert.equal(mh[0], mh[1]); assert.equal(mm[0], mm[1]); assert.equal(mh[0] / mm[0], 60 / 35);
  assert.equal(widths(ch[0][1], 'carry-60')[0] / widths(ch[0][1], 'carry-10')[0], 6);
  var px = widths(ch[0][2], 'sec-one')[0] / 60; assert.deepEqual(widths(ch[0][2], 'sec-one'), [66, 66, 66, 66, 66]);
  widths(ch[0][2], 'sec-min').forEach(function (v) { assert.ok(Math.abs(v / px - 120) < 1e-6); }); widths(ch[0][2], 'sec-40').forEach(function (v) { assert.ok(Math.abs(v / px - 40) < 1e-6); }); assert.ok(Math.abs(widths(ch[0][2], 'sec-20')[0] / px - 20) < 1e-6);
  var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
  assert.equal(sum(widths(ch[0][2], 'sec-min').concat(widths(ch[0][2], 'sec-40'))), sum(widths(ch[0][2], 'sec-one').concat(widths(ch[0][2], 'sec-20'))), 'both strips are equally long'); assert.equal(widths(ch[0][2], 'sec-min').length, 2);
  assert.deepEqual(widths(ch[1][0], 'dh-blk'), [68, 68, 68, 68]); assert.deepEqual(widths(ch[1][0], 'dh-rem'), [68]);
  assert.equal(widths(ch[1][1], 'dt-60')[0] / widths(ch[1][1], 'dt-24')[0], 60 / 24); assert.deepEqual(widths(ch[1][2], 'dm-part'), [82, 82, 82, 82]);
  var p4 = Q['m5tc-p4'].figure.svg; assert.deepEqual(widths(p4, 'film'), [352, 352]);
  function angle(t) { var a = Math.atan2(num(t, 'x2') - num(t, 'x1'), num(t, 'y1') - num(t, 'y2')) * 180 / Math.PI; return (a + 360) % 360; }
  function checkClocks(svg) {
    var h = tagsOf(svg, 'hand-hour'), m = tagsOf(svg, 'hand-minute'), printed = Array.from(svgWords(svg, 'vi').matchAll(/(\d+):(\d\d)/g), function (x) { return [+x[1], +x[2]]; });
    assert.deepEqual(printed, [[9, 0], [10, 17]]); assert.equal(h.length, 2); assert.equal(tagsOf(svg, 'clock-tick').length, 24);
    printed.forEach(function (t, i) { assert.ok(Math.abs(angle(h[i]) - (t[0] * 30 + t[1] / 2)) < 0.5, 'hour hand ' + angle(h[i])); assert.ok(Math.abs(angle(m[i]) - t[1] * 6) < 0.5, 'minute hand ' + angle(m[i])); });
  }
  checkClocks(p4); assert.throws(function () { checkClocks(p4.replace('>Trả phòng 10:17<', '>Trả phòng 10:18<')); }); var hand = tagsOf(p4, 'hand-hour')[1];
  assert.throws(function () { checkClocks(p4.replace(hand, hand.replace(/x2="[\d.]+"/, 'x2="300"'))); }, /hour hand/);
  /* Vietnamese labels write the units in full */
  allSvgs(S).forEach(function (f) { assert.doesNotMatch(svgWords(f[1], 'vi'), /\d ?(?:h|p|s|m)(?![a-zà-ỹ])/, f[0]); assert.doesNotMatch(svgWords(f[1], 'en'), /\d : \d/, f[0] + ' EN writes ÷'); });
});

test('rule 91: every figure, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson()); assert.ok(figs.length >= 13);
  figs.forEach(function (f) { assert.match(f[1], /viewBox="0 0 400 /); checkRule91Svg(f[1], f[0]); });
  assert.throws(function () { checkRule91Svg('<svg viewBox="0 0 400 216"><rect x="88" y="76" width="54" height="44" fill="#dbeafe"/><rect x="146" y="76" width="54" height="44" fill="#dbeafe"/><text x="144" y="106" text-anchor="middle" font-size="23">4 × 1</text></svg>', 'neg'); }, /over a drawn rect/, 'the old label cut by two boxes');
});

function secs(h, m, s) { return h * 3600 + m * 60 + s; }
/** "10 giờ 17 phút 30 giây" in seconds */
function vnTime(s) { var x = s.match(/(\d+) giờ(?: (\d+) phút)?(?: (\d+) giây)?/); return secs(+x[1], +(x[2] || 0), +(x[3] || 0)); }
test('every answer matches independent calculation, exactly one option is right, the lesson structure is complete', function () {
  var lesson = readLesson(), S = lesson.steps, Q = checkQuestions(lesson, PLACES), KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2); assert.equal(S.hook.answer, 2); assert.equal(3 * 80, vnTime(S.hook.options[2].text.vi) / 60); assert.equal(Object.keys(Q).length, 10); assert.ok(Object.keys(Q).every(function (k) { return Q[k].type !== 'open'; }));
  function t(id) { return Q[id].options.map(function (o) { return o.text.vi; }); }
  function only(id, fits) { assert.deepEqual(Q[id].options.map(function (o, i) { return fits(o.text.vi, i); }), Q[id].options.map(function (o) { return !!o.correct; }), id + ': one option fits'); }
  /* c1: 45 x 3 = 135; right = whole hours traded, nothing lost, under 60 min left */
  assert.equal(45 * 3, 135); assert.equal(135, 120 + 15);
  only('m5tc-c1', function (o) { var x = o.match(/^Đổi (\d+) phút thành (\d+) giờ, còn (\d+) phút$/); return !!x && +x[1] === +x[2] * 60 && +x[1] + +x[3] === 135 && +x[3] < 60; });
  assert.match(Q['m5tc-c1'].explain.vi, /5 giờ 15 phút\.$/); assert.equal(3 * 105, 5 * 60 + 15);
  /* c2: 1 h 10 x 3 = 3 h 30, two hours short; the true share is 1 h 50 */
  assert.equal(70 * 3, 210); assert.equal(330 - 210, (5 % 3) * 60); assert.equal(330 / 3, 110);
  only('m5tc-c2', function (o) { return vnTime(o) === secs(3, 30, 0); }); assert.match(Q['m5tc-c2'].explain.vi, /1 giờ 50 phút\.$/);
  /* p1 */ assert.ok(right(Q['m5tc-p1'], 'vi').includes('2,15')); assert.equal(Math.round(2.15 * 4 * 100), 860); assert.equal(135 * 4, 9 * 60);
  /* p2: 54 h against 48 h; verdict and amount both right */
  only('m5tc-p2', function (o) { var x = o.match(/(\d+) ngày (?:và )?(\d+) giờ/); return /^Rồi/.test(o) === 54 >= 48 && !!x && +x[1] * 24 + +x[2] === 18 * 3; });
  assert.deepEqual([18 * 3, 54 % 24, 54 - 24, Math.floor(54 / 12), 54 % 12], [54, 6, 30, 4, 6]);
  /* p3 */ assert.equal(Q['m5tc-p3'].answer, (11 * 60 + 16) / 4 - 120); assert.equal(Q['m5tc-p3'].answer, 49); assert.deepEqual(Q['m5tc-p3'].commonErrors.map(function (e) { return e.value; }), [16 / 4, (300 + 16) / 4, (60 + 16) / 4]);
  /* p4: end time to the second against 10:17 */
  var end = secs(9, 0, 0) + 2 * secs(0, 38, 45), free = secs(10, 17, 0); assert.equal(end - free, 30); assert.equal(Q['m5tc-p4'].kind, 'connect');
  only('m5tc-p4', function (o) { return vnTime(o) === end && /^Trễ/.test(o); }); Q['m5tc-p4'].options.forEach(function (o) { assert.equal(/^Trễ/.test(o.text.vi), vnTime(o.text.vi) > free, 'each option agrees with itself'); });
  assert.match(Q['m5tc-p4'].figure.alt.vi, /bắt đầu 9 giờ, trả phòng 10 giờ 17 phút/);
  /* p5 */ assert.equal(Q['m5tc-p5'].type, 'order'); assert.equal(Q['m5tc-p5'].items.length, 4); assert.equal((3 * 60 + 40) / 4, 55); assert.equal(460 / 4, 115);
  /* a1 */ assert.deepEqual([5 * 86, 4 * 104], [430, 416]); assert.ok(430 > 420 && 416 < 420); assert.match(right(Q['m5tc-a1'], 'vi'), /B \(6 giờ 56 phút\).*7 giờ 10 phút/); assert.equal(416, 6 * 60 + 56); assert.equal(430, 7 * 60 + 10);
  /* a2 */ assert.equal(Q['m5tc-a2'].answer, 350 * 6 / 60 - 24); assert.equal(Q['m5tc-a2'].answer, 11); assert.deepEqual(Q['m5tc-a2'].commonErrors.map(function (e) { return e.value; }), [5 * 6 - 24, 5 * 6 + 3 - 24, 35]);
  /* a3 */ assert.equal(195 / 5, 39); assert.equal(42 - 39, 3); assert.ok(36 < 39); assert.match(right(Q['m5tc-a3'], 'vi'), /Tổ 3 rút ít nhất 3 phút.*39 phút/);
  assert.match(S.why.blocks.find(function (b) { return b.type === 'callout'; }).text.vi, /20 giờ × 2 = 40 giờ = 1 ngày 16 giờ/); assert.equal(20 * 2, 24 + 16);
  assert.deepEqual(S.summary.links.map(function (l) { return l.lesson; }), ['s3-museum-visit', 'p6-time']); assert.equal((S.summary.figure.svg.match(/class="sum-(?:band|box)"/g) || []).length, 4);
  assert.doesNotMatch(wordsIn(S, 'vi'), /\b[a-z]\d-[a-z0-9-]+\b|hệ 100/, 'no lesson id, no "hệ"');
  Object.keys(Q).forEach(function (id) { ['vi', 'en'].forEach(function (l) { assert.ok(wordCount(Q[id].prompt[l]) <= 38, id + ' ' + l + ' ' + wordCount(Q[id].prompt[l])); }); });
  checkBalance(lesson);
});

/** Wrong answers must not print the right one: feedback of wrong options, commonErrors, wrongFeedback, figure and alt. */
function checkNoLeak(lesson) {
  var Q = questions(lesson), KEY = { 'm5tc-c1': /120|2 giờ|2 h\b|15 (?:phút|min)/, 'm5tc-c2': /3 giờ 30|3 h 30|giờ dư|leftover|50 (?:phút|min)/, 'm5tc-p1': /0[.,]15|60|9 giờ|9 h\b/, 'm5tc-p2': /2 ngày|2 days|(?<!\d)48/, 'm5tc-p3': /49|196/, 'm5tc-p4': /17 phút 30|17 min 30|10:17:30|1 phút 30|1 min 30/, 'm5tc-a1': /6 giờ 56|6 h 56|7 giờ 10|7 h 10/, 'm5tc-a2': /(?<!\d)11(?!\d)|35 (?:giờ|h)|24/, 'm5tc-a3': /39|195/ };
  Object.keys(KEY).forEach(function (id) {
    var q = Q[id], all = (q.options || []).filter(function (o) { return !o.correct; }).map(function (o) { return o.feedback; }).concat((q.commonErrors || []).map(function (c) { return c.feedback; }), q.wrongFeedback || [], q.figure ? [q.figure.alt, { vi: svgWords(q.figure.svg, 'vi'), en: svgWords(q.figure.svg, 'en') }] : []);
    assert.ok(all.length >= 3, id);
    all.forEach(function (f) { ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(f[l], KEY[id], id + ' ' + l + ' prints its answer: ' + f[l]); }); });
  });
  /* p5: the hint never lists the four steps in order */
  var W = Q['m5tc-p5'].wrongFeedback, STEPS = { vi: [/chia (?:số )?giờ/i, /đổi/i, /cộng|gộp/i, /chia (?:số |tiếp )?phút|chia phút/i], en: [/divide (?:the )?hours/i, /convert|trade/i, /\badd\b/i, /then divide|divide (?:the )?minutes/i] };
  ['vi', 'en'].forEach(function (l) { assert.ok(STEPS[l].filter(function (r) { return r.test(W[l]); }).length <= 1, 'm5tc-p5 hint lists the steps: ' + W[l]); });
}
test('no feedback for a wrong answer, hint, picture or alt gives the answer', function () {
  checkNoLeak(readLesson());
  var bad = readLesson(); questions(bad)['m5tc-p3'].commonErrors[0].feedback.vi += ' 196 : 4.'; assert.throws(function () { checkNoLeak(bad); }, /prints its answer/);
  bad = readLesson(); questions(bad)['m5tc-p5'].wrongFeedback.vi = 'Luôn chia giờ trước, đổi giờ dư sang phút, cộng vào số phút sẵn có rồi mới chia phút.'; assert.throws(function () { checkNoLeak(bad); }, /lists the steps/);
  bad = readLesson(); questions(bad)['m5tc-p4'].figure.alt.en += ' They end at 10:17:30.'; assert.throws(function () { checkNoLeak(bad); }, /prints its answer/);
});

test('no question repeats what the pupil has just read', function () {
  /* 5 h 50 min x 6: the state 1 h 40 min x 5 only happens to show 5, 50, 6 and 1 (another sum, among its guesses) */
  checkSeenBefore(readLesson(), states(), 'm5tc-c2', function (scene, id) { return id === 'm5tc-a2' && /^widget state/.test(scene); });
});

test('c1, c2, p3, p5 ask four different decisions', function () {
  var Q = questions(readLesson());
  assert.match(Q['m5tc-c1'].prompt.vi, /Đổi thế nào/); assert.match(Q['m5tc-c2'].prompt.vi, /Nhân thử lại/); assert.match(Q['m5tc-p3'].prompt.vi, /bao nhiêu giây\?$/); assert.match(Q['m5tc-p5'].prompt.vi, /^Xếp 4 bước/);
  var seen = ['m5tc-c1', 'm5tc-c2', 'm5tc-p3', 'm5tc-p5'].map(function (id) { return numbersIn(Q[id].prompt.vi).join(','); }); assert.equal(new Set(seen).size, 4);
});

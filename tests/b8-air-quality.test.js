'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-air-quality';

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
    else { var same = t.txt.replace('PM2.5', 'PM'); assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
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
function numbersIn(s) {   // names, not data: PM2.5, lớp 8. "1 000" is a thousand in VI, "1,000" in EN; any other comma is the Vietnamese decimal comma
  s = s.replace(/PM2[.,]5|lớp 8|Grade 8/gi, ' ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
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

/* ================= b8-air-quality ================= */
var PLACES = { 'b8aq-c1': 0, 'b8aq-c2': 1, 'b8aq-p1': 0, 'b8aq-p3': 1, 'b8aq-p4': 0, 'b8aq-p5': 0, 'b8aq-p6': 0, 'b8aq-a1': 1, 'b8aq-a2': 1, 'b8aq-a3': 0 };
/* Written out again from Decision 1459/QĐ-TCMT, tables 1 and 2 */
var OFFICIAL = [['0–50', 'Tốt', 'Good', '#00e400'], ['51–100', 'Trung bình', 'Moderate', '#ffff00'], ['101–150', 'Kém', 'Poor', '#ff7e00'], ['151–200', 'Xấu', 'Bad', '#ff0000'], ['201–300', 'Rất xấu', 'Very bad', '#8f3f97'], ['301–500', 'Nguy hại', 'Hazardous', '#7e0023']];
var PM25 = [[0, 0], [50, 25], [100, 50], [150, 80], [200, 150], [300, 250]];
function dust(aqi) { for (var i = 1; i < PM25.length; i++) if (aqi <= PM25[i][0]) { var a = PM25[i - 1], b = PM25[i]; return a[1] + (aqi - a[0]) / (b[0] - a[0]) * (b[1] - a[1]); } }
function hour(w, h) { return w.press({ hour: String(h) }); }
function level(w, l) { return w.press({ level: l }); }
function part(w, v) { return w.press({ value: v }); }
function next(w) { return w.press({ role: 'next-day' }); }
function msg(w, l) { return w.role('msg').text(l || 'vi'); }
function lowest(w, d) { return w.model.DAYS[d].reduce(function (a, b) { return b.aqi < a.aqi ? b : a; }); }
function highest(w, d) { return w.model.DAYS[d].reduce(function (a, b) { return b.aqi > a.aqi ? b : a; }); }
var HOURS = [7, 10, 13, 15, 18, 21];
function toDay(w, d) { for (var i = 0; i < d; i++) { hour(w, w.model.peakHour(i)); if (w.role('level-pane').hidden === false) level(w, 'good'); next(w); } }
/** Every state a child can reach in few steps, named */
function eachState(visit) {
  [0, 1, 2].forEach(function (d) {
    HOURS.forEach(function (h) {
      var w = mount(); toDay(w, d); visit(w, 'run ' + d); hour(w, h); visit(w, 'run ' + d + ' chose ' + h);
      ['good', 'mod', 'poor', 'bad', 'vbad', 'haz'].forEach(function (l) { var v = mount(); part(v, 'peak'); toDay(v, d); visit(v, 'peak ' + d); hour(v, h); visit(v, 'peak hour ' + h); level(v, l); visit(v, 'peak ' + d + h + l); });
    });
  });
  var all = mount(); hour(all, 15); part(all, 'peak'); hour(all, 21); level(all, 'bad'); visit(all, 'all done'); hour(all, 7); visit(all, 'all done, look again');
}
function states() { var out = []; eachState(function (w) { out.push({ vi: w.says('vi') + ' | ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + svgWords(w.svg(), 'en') }); }); return out; }
/** x of the points in a chart svg, as [hour, x] */
function points(svg, name) { return Array.from(svg.matchAll(/<circle ([^>]*)\/>/g)).filter(function (m) { return attr(m[1], name); }).map(function (m) { return [Number(attr(m[1], name)), num(m[1], 'cx'), num(m[1], 'cy')]; }); }
function checkTimeScale(p) {
  assert.ok(p.length >= 6);
  var k = (p[p.length - 1][1] - p[0][1]) / (p[p.length - 1][0] - p[0][0]);
  p.slice(1).forEach(function (q, i) { assert.ok(Math.abs(q[1] - p[i][1] - k * (q[0] - p[i][0])) < 0.25, 'time axis out of scale at ' + q[0] + 'h'); });
}

test('places, numbers and prompts', function () {
  var lesson = readLesson(), Q = checkQuestions(lesson, PLACES);
  assert.equal(lesson.version, 2);
  assert.equal(lesson.steps.hook.answer, 1); assert.equal(lesson.steps.hook.options.length, 3);
  assert.equal(Q['b8aq-p2'].answer, (90 - 45) / 45 * 100); assert.equal(Q['b8aq-p2'].tolerance, 0);
  ['45 µg/m³', '01/01/2026', '90 µg/m³', 'Giả sử'].forEach(function (t) { assert.ok(Q['b8aq-p2'].prompt.vi.includes(t), t); });
  assert.match(Q['b8aq-p2'].explain.vi, /không phải chỉ số VN_AQI/);
  assert.match(right(Q['b8aq-p3'], 'vi'), /xem lại số đo.*thông gió/); assert.doesNotMatch(Q['b8aq-p3'].prompt.vi, /dự báo/);
  assert.match(Q['b8aq-a3'].prompt.vi, /1 giờ, 5 giờ, 1 giờ/); assert.match(Q['b8aq-a3'].explain.vi, /ΔAQI\/Δt/);
  assert.match(lesson.steps.review.cards.find(function (c) { return c.id === 'b8aq-r5'; }).back.vi, /ΔAQI\/Δt/);
  assert.deepEqual(lesson.steps.summary.links.map(function (l) { return l.lesson; }), ['b8-breathing', 'b8-environment']);
  assert.doesNotMatch(JSON.stringify(lesson), /50 µg|150%|tuyệt đối|absolutely|đóng kín|sealed|nghịch nhiệt|inversion/i);
  checkBalance(lesson);
});

test('help for p2 never gives the calculation or the answer', function () {
  function leaks(p2) {
    var out = [];
    [p2.wrongFeedback].concat(p2.commonErrors.map(function (c) { return c.feedback; })).forEach(function (t) { ['vi', 'en'].forEach(function (l) { if (numbersIn(t[l]).length || /[=÷×]/.test(t[l])) out.push(l); }); });
    return out;
  }
  var p2 = questions(readLesson())['b8aq-p2'];
  assert.deepEqual(p2.commonErrors.map(function (c) { return c.value; }), [200, 45]);
  assert.deepEqual(leaks(p2), []);
  p2.commonErrors[0].feedback.vi = 'Phần vượt là 100%.'; assert.deepEqual(leaks(p2), ['vi']);
});

test('hook, p5 and a2 ask for three different decisions', function () {
  var lesson = readLesson(), Q = questions(lesson), hook = lesson.steps.hook;
  assert.match(hook.prompt.vi, /nên xem gì/); assert.match(hook.options[1].text.vi, /theo từng giờ/);
  assert.match(Q['b8aq-p5'].prompt.vi, /Khẩu trang nào/); assert.match(right(Q['b8aq-p5'], 'vi'), /lọc được bụi mịn, đúng cỡ, ôm kín/);
  assert.match(right(Q['b8aq-a2'], 'vi'), /nhẹ, ngắn hơn.*lời bác sĩ/);
  [hook.options[1].text, { vi: right(Q['b8aq-p5'], 'vi') }, { vi: right(Q['b8aq-a2'], 'vi') }].forEach(function (t) { assert.doesNotMatch(t.vi, /trong nhà/); });
});

test('VN_AQI bands, names and colours are those of Decision 1459, in the model, the scale picture and its alt', function () {
  var M = mount().model, scale = readLesson().steps.why.blocks[1].items[0];
  assert.deepEqual(Array.from(M.LEVELS, function (l) { return [l.range, l.vi, l.en, l.color]; }), OFFICIAL);
  OFFICIAL.forEach(function (o, i) {
    var lo = Number(o[0].split('–')[0]), hi = Number(o[0].split('–')[1]);
    assert.equal(M.levelOf(lo).vi, o[1]); assert.equal(M.levelOf(hi).vi, o[1]);
    assert.ok(scale.alt.vi.includes(o[0] + ' ' + o[1]) && scale.alt.en.includes(o[0] + ' ' + o[2]));
    var at = scale.svg.indexOf('fill="' + o[3] + '"'), txt = scale.svg.indexOf('>' + o[0] + '<');
    assert.ok(at > 0 && at < txt && (i === 5 || txt < scale.svg.indexOf('fill="' + OFFICIAL[i + 1][3] + '"')), o[1] + ' colour beside its range');
  });
});

test('a1: the index is not proportional to dust', function () {
  assert.ok(Math.abs(dust(192) - 138.8) < 1e-9); assert.equal(dust(48), 24);
  assert.ok(dust(192) / dust(48) > 5.5 && dust(192) / dust(48) < 6); assert.equal(192 / 48, 4);
  assert.match(questions(readLesson())['b8aq-a1'].explain.vi, /139 µg\/m³.*24 µg\/m³.*gần 6 lần/);
  assert.ok(dust(100) !== dust(200) / 2, 'double index is not double dust');
});

test('safety: asthma plan, danger signs and 115; no medicine; masks with their source', function () {
  var lesson = readLesson(), Q = questions(lesson), blob = JSON.stringify(lesson), call = lesson.steps.why.blocks.find(function (b) { return b.type === 'callout'; }).text;
  [call.vi, Q['b8aq-a2'].explain.vi].forEach(function (t) { assert.match(t, /không nói hết câu.*môi tím.*thở rất nhanh.*115/i); });
  [call.en, Q['b8aq-a2'].explain.en].forEach(function (t) { assert.match(t, /finish a sentence.*blue lips.*very fast|breathes very fast.*115/i); });
  assert.match(call.vi, /kế hoạch của bác sĩ/);
  assert.doesNotMatch(blob, /thuốc xịt|salbutamol|ventolin|inhaler/i);
  assert.match(Q['b8aq-p5'].explain.vi, /US EPA và CDC \(2026\).*không hở/); assert.match(blob, /N95 hoặc KN95/);
  assert.ok(wordCount(call.vi) <= 45 && wordCount(call.en) <= 45);
});

test('every time axis is to scale: p1 and all days of the widget, with a negative case', function () {
  var w = mount(), p1 = questions(readLesson())['b8aq-p1'].figure;
  var p = points(p1.svg, 'data-hour');
  checkTimeScale(p); assert.equal((p1.svg.match(/data-aqi="/g) || []).length, 8);
  Array.from(p1.svg.matchAll(/<circle ([^>]*data-aqi[^>]*)\/>/g)).forEach(function (m) {
    var v = num(m[1], 'data-aqi'), h = num(m[1], 'data-hour');
    assert.equal(num(m[1], 'cy'), 226 - v); assert.ok(p1.alt.vi.includes(h + 'h ' + v));
  });
  var top = Array.from(p1.svg.matchAll(/data-aqi="(\d+)" data-hour="(\d+)"/g), function (m) { return [+m[1], +m[2]]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 2).map(function (x) { return x[1]; }).sort(function (a, b) { return a - b; });
  assert.deepEqual(top, [8, 20]);
  [0, 1, 2].forEach(function (d) {
    var q = points('<svg>' + w.KL.widgets[ID + '/aqi-day-lab'].chart(d, null, false) + '</svg>', 'data-point');
    checkTimeScale(q); q.forEach(function (x, i) { assert.equal(x[2], 284 - w.model.DAYS[d][i].aqi); });
  });
  assert.throws(function () { checkTimeScale([[7, 54], [10, 106], [13, 158], [15, 210], [18, 262], [21, 314]]); }, /out of scale at/);
});

test('the dust picture is drawn to one scale, 3 px = 1 µm', function () {
  var svg = readLesson().steps.why.blocks[1].items[1].svg, r = Array.from(svg.matchAll(/<circle [^>]* r="([\d.]+)"/g), function (m) { return 2 * m[1] / 3; });
  assert.deepEqual(r, [30, 2.5]); assert.equal((218 - 8) / 3, 70); assert.match(svg, /H218Q/);
});

test('rule 91: every figure and every widget state, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 10);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, name) { checkRule91Svg(w.svg(), name); });
});

test('no question repeats what the pupil has just read', function () { checkSeenBefore(readLesson(), states(), 'b8aq-c1'); });

test('widget: each task played by its text; opening does nothing', function () {
  var w = mount(); assert.deepEqual(w.calls, []);
  assert.doesNotMatch(w.says('vi') + w.says('en') + svgWords(w.svg(), 'vi'), /70|180|Xấu(?!.*Nguy hại)|15 giờ,|data-band/);
  hour(w, 15); assert.deepEqual(w.calls, ['pick-run']); assert.match(msg(w), /^Đúng! 15 giờ.*70.*để ý sức khoẻ/);
  part(w, 'peak'); hour(w, 21); assert.deepEqual(w.calls, ['pick-run']); assert.doesNotMatch(msg(w), /180|cao nhất/);
  level(w, 'bad'); assert.deepEqual(w.calls, ['pick-run', 'pick-peak']); assert.match(msg(w), /151–200: mức Xấu/);
  hour(w, 21); level(w, 'bad'); assert.equal(w.calls.length, 2, 'each task once');
});

test('widget: only the first choice of a day counts, then another assumed day', function () {
  var w = mount(); hour(w, 13);
  assert.match(msg(w), /Con chọn 13 giờ, VN_AQI 85\. Có giờ thấp hơn/); assert.match(msg(w, 'en'), /You chose 13:00, VN_AQI 85/);
  hour(w, 15); assert.deepEqual(w.calls, [], 'the right hour as a second choice'); assert.match(msg(w), /Ngày khác/);
  next(w); assert.match(svgWords(w.svg(), 'vi'), /ngày B/); hour(w, 15); assert.deepEqual(w.calls, [], '15h is not the lowest any more');
  next(w); next(w); assert.match(svgWords(w.svg(), 'vi'), /ngày C/, 'no skipping while a day is open'); hour(w, 10); assert.deepEqual(w.calls, ['pick-run']);
  assert.deepEqual([0, 1, 2].map(function (d) { return lowest(w, d).hour; }), [15, 13, 10]); assert.deepEqual([0, 1, 2].map(function (d) { return w.model.bestHour(d); }), [15, 13, 10]);
});

test('widget: the highest hour and its band are both needed', function () {
  var w = mount(); part(w, 'peak'); level(w, 'bad'); assert.deepEqual(w.calls, []); assert.match(msg(w), /Chọn giờ trước/);
  hour(w, 18); level(w, 'bad'); assert.deepEqual(w.calls, [], '18h is Bad too, but not the highest'); assert.match(msg(w), /18 giờ, VN_AQI 155\. Có giờ cao hơn/);
  hour(w, 21); level(w, 'bad'); assert.deepEqual(w.calls, []);
  next(w); hour(w, 18); level(w, 'bad'); assert.deepEqual(w.calls, []); assert.match(msg(w), /215 không nằm trong 151–200/);
  next(w); hour(w, 7); level(w, 'poor'); assert.deepEqual(w.calls, ['pick-peak']);
  assert.deepEqual([0, 1, 2].map(function (d) { var p = highest(w, d); assert.equal(p.hour, w.model.peakHour(d)); return w.model.levelOf(p.aqi).id; }), ['bad', 'vbad', 'poor']);
});

test('widget: pressing buttons in turn, or always the same one, completes nothing on day A', function () {
  var w = mount(); HOURS.forEach(function (h) { hour(w, h); }); assert.deepEqual(w.calls, []);
  part(w, 'peak'); ['good', 'mod', 'poor', 'bad', 'vbad', 'haz'].forEach(function (l) { level(w, l); }); assert.deepEqual(w.calls, [], 'levels without an hour');
  HOURS.forEach(function (h) { hour(w, h); level(w, 'good'); level(w, 'bad'); }); assert.deepEqual(w.calls, []);
  var v = mount(); for (var i = 0; i < 9; i++) { hour(v, 7); if (!v.role('next-pane').hidden) next(v); } assert.deepEqual(v.calls, []);
});

test('widget: colours after both parts, pressed states, touch areas, real event names', function () {
  var w = mount(); hour(w, 15); assert.doesNotMatch(w.svg(), /#ff0000|#ffff00/);
  part(w, 'peak'); hour(w, 21); level(w, 'bad'); assert.match(w.svg(), /#ff0000/); assert.match(w.svg(), /#ffff00/);
  assert.deepEqual(w.role('view').children.map(function (b) { return b.getAttribute('aria-pressed'); }), ['false', 'true']);
  w.root.all(function (e) { return e.className === 'wk-seg'; }).forEach(function (g) { assert.match(g.getAttribute('aria-label'), /.+ \/ .+/); });
  assert.ok(w.buttons().every(function (b) { return b.className === 'wk-btn' || b.parentNode.className === 'wk-seg'; }));
  var hits = w.root.all(function (e) { return e.getAttribute && e.getAttribute('data-hit'); }).map(function (e) { return [+e.getAttribute('x'), +e.getAttribute('width')]; });
  assert.equal(hits.length, 6); hits.slice(1).forEach(function (h, i) { assert.ok(h[0] >= hits[i][0] + hits[i][1], 'touch areas apart'); });
  var t = mount(); t.root.all(function (e) { return e.getAttribute && e.getAttribute('data-hit') === '15'; })[0].dispatch('click'); assert.deepEqual(t.calls, ['pick-run'], 'touching the chart is the same choice');
  var dead = mount(function (s) { return s.replace(/onclick/g, 'onClick'); }); hour(dead, 15); assert.deepEqual(dead.calls, [], 'negative: a wrong event name is noticed');
});

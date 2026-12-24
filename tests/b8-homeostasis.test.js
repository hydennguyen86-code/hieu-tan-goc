/* b8-homeostasis: every figure and lab state is measured (rule 91), the lab is played with real events through the app's js/components.js,
 * the drawings are checked against the anatomy, and no question may be answered by copying what was read just before. */
'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-homeostasis';

/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested translate, scale and rotate measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke (with its thickness) or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise). ===== */
var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function attr(tag, k) { var x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; }
function num(tag, k, d) { var v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; }
function segment(a, b) {
  var n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, function (_, i) { return [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; });
}
function pts(tag) { return attr(tag, 'points').trim().split(/\s+/).map(function (s) { return s.split(',').map(Number); }); }
/** Elliptic arc without rotation, as in the SVG specification (end points -> centre). */
function arcPoints(a, w) {
  assert.equal(w[2], 0, 'turned arc not measured');
  var rx = w[0], ry = w[1], b = [w[5], w[6]], dx = (a[0] - b[0]) / 2, dy = (a[1] - b[1]) / 2, big = Math.sqrt(dx * dx / rx / rx + dy * dy / ry / ry);
  if (big > 1) { rx *= big; ry *= big; }
  var k = Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * dy * dy - ry * ry * dx * dx) / (rx * rx * dy * dy + ry * ry * dx * dx))) * (!!w[3] === !!w[4] ? -1 : 1);
  var cx = k * rx * dy / ry, cy = -k * ry * dx / rx, X = cx + (a[0] + b[0]) / 2, Y = cy + (a[1] + b[1]) / 2;
  var t0 = Math.atan2((dy - cy) / ry, (dx - cx) / rx), t1 = Math.atan2((-dy - cy) / ry, (-dx - cx) / rx), d = t1 - t0;
  if (w[4] && d < 0) d += 2 * Math.PI;
  if (!w[4] && d > 0) d -= 2 * Math.PI;
  return Array.from({ length: 101 }, function (_, i) { var t = t0 + d * i / 100; return [X + rx * Math.cos(t), Y + ry * Math.sin(t)]; });
}
/** Points along any path of M L H V Q T C A Z (capital or small letters): one list, about one point every 2 px. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQTCAZmlhvqtcaz]|[-\d.\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], ctrl = null, size = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, A: 7 };
  Array.from(d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)).forEach(function (c) {
    var K = c[1].toUpperCase(), rel = c[1] !== K, v = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number), n = size[K];
    if (K === 'Z') { out = out.concat(segment(at, start)); at = start; ctrl = null; return; }
    assert.equal(v.length % n, 0, 'broken path ' + d);
    for (var i = 0; i < v.length; i += n) {
      var w = v.slice(i, i + n);
      if (rel) w = w.map(function (x, j) { return K === 'A' ? (j < 5 ? x : x + at[j - 5]) : x + (K === 'V' ? at[1] : K === 'H' ? at[0] : at[j % 2]); });
      if (K === 'M' && i === 0) { at = start = w; ctrl = null; continue; }
      var end = K === 'H' ? [w[0], at[1]] : K === 'V' ? [at[0], w[0]] : w.slice(-2), p = null;
      if (K === 'Q') p = [at, w.slice(0, 2), end];
      if (K === 'T') p = [at, ctrl ? [2 * at[0] - ctrl[0], 2 * at[1] - ctrl[1]] : at, end];
      if (K === 'C') p = [at, w.slice(0, 2), w.slice(2, 4), end];
      if (K === 'A') out = out.concat(arcPoints(at, w));
      else if (!p) out = out.concat(segment(at, end));
      else for (var s = 0; s <= 100; s++) {
        var u = s / 100, z = p;
        while (z.length > 1) z = z.slice(1).map(function (q, j) { return [z[j][0] + (q[0] - z[j][0]) * u, z[j][1] + (q[1] - z[j][1]) * u]; });
        out.push(z[0]);
      }
      ctrl = K === 'Q' || K === 'T' ? p[1] : null; at = end;
    }
  });
  return out;
}
function outline(kind, tag) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    var x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    var c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap(function (a, i) { return segment(a, c[(i + 1) % 4]); });
  }
  if (kind === 'path') return pathPoints(attr(tag, 'd'));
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
  function mul(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
  function shift(top, tag) {   // translate, scale and rotate(angle x y), nested
    var m = top.m;
    Array.from((attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)).forEach(function (t) {
      var v = t[2].trim().split(/[\s,]+/).map(Number), c, s;
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        c = Math.cos(v[0] * Math.PI / 180); s = Math.sin(v[0] * Math.PI / 180);
        m = mul(mul(mul(m, [1, 0, 0, 1, v[1] || 0, v[2] || 0]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]);
      } else assert.fail(where + ': ' + t[0] + ' is not measured');
    });
    return { m: m };
  }
  function put(t, q) { return [t.m[0] * q[0] + t.m[2] * q[1] + t.m[4], t.m[1] * q[0] + t.m[3] * q[1] + t.m[5]]; }
  var shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }], biId = 0, order = 0;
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
      var p = outline(tok[2], tok[3]).map(function (q) { return put(t, q); }), stroke = attr(tok[3], 'stroke');
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; }), fill = attr(tok[3], 'fill');
      shapes.push({ order: order, half: stroke && stroke !== 'none' ? num(tok[3], 'stroke-width', 1) * Math.hypot(t.m[0], t.m[1]) / 2 : 0, kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    assert.ok(Math.abs(t.m[1]) < 1e-9 && Math.abs(t.m[0] - t.m[3]) < 1e-9 && t.m[0] > 0, where + ': turned or stretched text');
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.m[0] * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    var xy = put(t, [num(tok[4], 'x', 0), num(tok[4], 'y', 0)]), x = xy[0], y = xy[1], anchor = attr(tok[4], 'text-anchor') || 'start';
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
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:cm[²³]?|kg|m³|mol|mmol|μmol|Protein|Glucose|Urea|Uric acid)(?![a-z])/g, ''))), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { var g = 1 - s.half; return s.order > back && s.p.some(function (q) { return q[0] > t.l + g && q[0] < t.r - g && q[1] > t.t + g && q[1] < t.b - g; }); });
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
  bad(svg('<path d="M180,90 C190,10 210,10 220,90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="m150 20 h100 v90 h-100 z"/>' + text(150, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M160,50 A40,40 0 0,1 240,50"/>' + text(200, 26, 'ABCD')), /over a drawn path/);
  checkRule91Svg(svg('<path d="M160,50 A40,40 0 0,0 240,50"/>' + text(200, 46, 'ABCD')), 'pos arc');
  bad(svg('<rect x="140" y="44" width="120" height="10" fill="#fff" transform="rotate(90 200 49)"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg('<line x1="150" y1="37" x2="250" y2="37" stroke="#000" stroke-width="12"/>' + text(200, 56, 'ABCD')), /over a drawn line/);
  bad(svg('<g transform="rotate(10 200 56)">' + text(200, 56, 'AB') + '</g>'), /turned/);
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
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; }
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
    dispatch: function (type) { var me = this; (this.ls[type] || []).forEach(function (f) { f({ type: type, target: me, currentTarget: me }); }); },
    all: function (pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach(function (c) { c.all(pred, out); }); return out; },
    text: function (lang) { return this.className === (lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map(function (c) { return c.text(lang); }).join(''); }
  };
  return {
    head: new El('head'), getElementById: function () { return null; },
    createElement: function (t) { return new El(t); },
    createElementNS: function (_, t) { return new El(t); },
    createTextNode: function (s) { var n = new El('#text'); n.own = String(s); return n; },
    createDocumentFragment: function () { return new El('#frag'); }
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
  function shown(e) { for (var p = e; p; p = p.parentNode) if (p.hidden) return false; return true; }
  function byTag(t) { return root.all(function (e) { return e.tag === t; }); }
  return {
    root: root, calls: calls, model: KL.widgets[KL.lessons[ID].steps.explore.widget].model,
    ranges: function () { return byTag('input'); },
    buttons: function () { return byTag('button'); },
    /** what a mouse, finger or arrow key does to a range input: new value inside min/max/step, then an "input" event */
    drag: function (i, value) {
      var r = byTag('input')[i], a = r.attrs;
      assert.ok(value >= +a.min && value <= +a.max && (value - a.min) % a.step === 0, 'reachable value ' + value);
      r.value = String(value); r.dispatch('input');
    },
    nudge: function (i, steps) { this.drag(i, Number(byTag('input')[i].value) + steps * Number(byTag('input')[i].attrs.step)); },
    click: function (label) {
      var b = byTag('button').find(function (x) { return x.text('vi').indexOf(label) === 0 || x.text('en').indexOf(label) === 0; });
      assert.ok(b, 'button "' + label + '"'); b.dispatch('click'); return b;
    },
    /** a button found by its data-* values, clicked like a mouse or the space key does */
    press: function (data) {
      var b = byTag('button').filter(function (x) { return Object.keys(data).every(function (k) { return x.getAttribute('data-' + k) === data[k]; }); });
      assert.equal(b.length, 1, 'one button ' + JSON.stringify(data));
      for (var p = b[0]; p; p = p.parentNode) assert.ok(!p.hidden, 'a pupil can see the button ' + JSON.stringify(data));
      b[0].dispatch('click'); return b[0];
    },
    /** the picture and the words of the pane on show */
    svg: function () { return svgText(byTag('svg').find(shown)); },
    text: function (lang) { return root.all(function (e) { return /\bwk-(value|msg|readout|label)\b/.test(e.className) && shown(e); }).map(function (e) { return e.text(lang); }).join(' | '); }
  };
}
/** The drawing made of elements, written as SVG text so that the same rule 91 reader measures it. */
function svgText(e) {
  if (e.tag === '#text') return esc(e.own);
  var inner = e.html + esc(e.own) + e.children.map(svgText).join(''), open = '<' + e.tag + Object.keys(e.attrs).map(function (k) { return ' ' + k + '="' + esc(e.attrs[k]) + '"'; }).join('');
  return inner || e.tag === 'text' || e.tag === 'g' || e.tag === 'svg' ? open + '>' + inner + '</' + e.tag + '>' : open + '/>';
}
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
/** Any widget file: lowercase events, labelled sliders, controls that survive a drag, buttons that tell their state. */
function checkControls(w, keepAlive) {
  var before = w.ranges().concat(w.buttons());
  assert.ok(w.ranges().every(function (r) { return (r.attrs['aria-label'] || '').length > 5; }), 'aria-label on every slider');
  keepAlive();
  var after = w.ranges().concat(w.buttons());
  assert.equal(after.length, before.length);
  after.forEach(function (el, i) { assert.equal(el, before[i], 'the control in use is not rebuilt'); });
  assert.ok(w.root.all(function (e) { return /\bwk-seg\b/.test(e.className); }).every(function (e) { return e.getAttribute('role') === 'group' && / \/ /.test(e.getAttribute('aria-label') || ''); }), 'every group of choices has a name in both languages');
  w.buttons().forEach(function (b) {
    if (/\bwk-btn\b/.test(b.className)) { assert.equal(b.getAttribute('aria-pressed'), null, 'an action button is not a choice'); return; }
    assert.match(b.getAttribute('aria-pressed') || '', /^(true|false)$/, 'aria-pressed on "' + b.text('vi') + '"');
    assert.match(b.parentNode.className, /\bwk-seg\b/, 'the pressed look of "' + b.text('vi') + '" has CSS only inside .wk-seg');
    assert.doesNotMatch(b.className, /is-active/);
  });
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
function plain(s) { return s.replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
function numbersIn(s) {   // "1 000" is a thousand; a comma is always the Vietnamese decimal comma: "4,958" = 4.958 (this lesson never groups digits with commas)
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function grams(s) { var w = plain(s).replace(/[.,:;?!“”"()]/g, ' ').split(/\s+/).filter(Boolean); return w.slice(2).map(function (_, i) { return w.slice(i, i + 3).join(' '); }); }
/** Lists every question whose result, or whose whole set of given numbers, was already seen earlier (a figure, a widget state, a chain
 *  line, a callout, another question with its feedback and explanation), or whose right option copies a sentence already read. */
function seenBefore(lesson, states, skipData) {   // skipData(scene, question): pairs whose shared numbers mean nothing
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      var q = sc.q; if (!q || !/^(mcq|multi|numeric)$/.test(q.type || 'mcq')) return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + q.unit[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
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
  /* negative cases: a result in a widget line, the numbers of a question in the callout, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks[1].text = Q[id].prompt;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /: data /.test(m); }), 'negative: data shown in the callout');
  copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks[0].items[0].text = ans;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /already in chain 1/.test(m); }), 'negative: right option printed in the chain');
}

function questions(lesson) {
  var all = lesson.steps.why.blocks.filter(function (b) { return b.question; }).map(function (b) { return b.question; }).concat(lesson.steps.practice.questions, lesson.steps.apply.questions), by = {};
  all.forEach(function (q) { by[q.id] = q; });
  return by;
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
    assert.deepEqual(numbersIn(q.prompt.vi).sort(), numbersIn(q.prompt.en).sort(), id + ' same numbers in VI and EN');
    (q.options || []).forEach(function (o, i) { assert.deepEqual(numbersIn(o.text.vi).sort(), numbersIn(o.text.en).sort(), id + ' option ' + i); });
    assert.ok(wordCount(q.prompt.vi) <= 45 && wordCount(q.prompt.en) <= 45, id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
  });
  assert.ok(lesson.steps.why.blocks.filter(function (b) { return b.type === 'chain'; }).every(function (b) { return b.items.every(function (it) { return wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 24; }); }), 'chain lines <= 24 words');
  return Q;
}
function near(a, b, tol, msg) { assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b); }
function P(p) { return { x: p[0], y: p[1] }; }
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
/** All drawn elements of one kind in a figure, as attribute strings. */
function tags(svg, kind) { return Array.from(svg.matchAll(new RegExp('<' + kind + '\\b([^>]*)/>', 'g')), function (m) { return m[1]; }); }
function lineEnds(svg) { return tags(svg, 'line').map(function (t) { return [{ x: num(t, 'x1'), y: num(t, 'y1') }, { x: num(t, 'x2'), y: num(t, 'y2') }]; }); }

/* ================= b8-homeostasis ================= */
var lesson = readLesson(), Q = questions(lesson);
var PLACES = { 'b8ho-c1': 1, 'b8ho-p1': 1, 'b8ho-p2': 0, 'b8ho-p3': 1, 'b8ho-p4': 1, 'b8ho-p5': 0, 'b8ho-p6': 0, 'b8ho-a2': 1, 'b8ho-a3': 0 };
/** Both tests, both ranges, readings below, at both limits, inside and above, and at both ends of the scale. */
function eachState(visit) {
  [['test-glucose', null, [2, 3.8, 3.9, 5, 6.4, 6.5, 6.9, 7, 7.1, 10]], ['test-uric', 'sex-male', [80, 200, 210, 300, 420, 430, 520]], ['test-uric', 'sex-female', [80, 140, 150, 300, 350, 360, 520]]].forEach(function (s) {
    var w = mount(); w.press({ role: s[0] }); if (s[1]) w.press({ role: s[1] });
    visit(w, s[0] + ' open', null);
    s[2].forEach(function (v) { slideAny(w, v); visit(w, s.slice(0, 2).join(' ') + ' ' + v, { test: s[0], sex: s[1], v: v }); });
  });
}
function slideAny(w, v) { var r = w.ranges()[0]; assert.ok(v >= +r.attrs.min && v <= +r.attrs.max); r.value = String(v); r.dispatch('input'); r.dispatch('change'); }   // decimals: the step test of drag() is exact, 0.1 is not
function picture(w) { return w.root.all(function (e) { return e.getAttribute('data-role') === 'stage'; })[0].innerHTML; }
function states() {
  var out = [];
  eachState(function (w) { out.push({ vi: w.text('vi') + ' | ' + svgWords(picture(w), 'vi'), en: w.text('en') + ' | ' + svgWords(picture(w), 'en') }); });
  return out;
}

test('b8-homeostasis: ids, fixed places of the correct options, equal numbers in VI and EN, balance of lengths', function () {
  assert.equal(lesson.version, 2);
  checkQuestions(lesson, PLACES);
  checkBalance(lesson);
  assert.deepEqual(lesson.steps.practice.questions.map(function (q) { return q.id; }), ['b8ho-p1', 'b8ho-p2', 'b8ho-p3', 'b8ho-p4', 'b8ho-p5', 'b8ho-p6']);
  assert.deepEqual(lesson.steps.apply.questions.map(function (q) { return q.id; }), ['b8ho-a1', 'b8ho-a2', 'b8ho-a3']);
  var linked = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  ['b8-excretion', 'b8-circulation', 'c8-acids-bases'].forEach(function (id) { assert.ok(linked.includes(id), id); });
  assert.doesNotMatch(JSON.stringify(lesson), /gần trung tính/i, 'blood pH is slightly alkaline, 7.35-7.45');
});

test('b8-homeostasis: the model keeps the textbook ranges; the questions agree with it', function () {
  var m = mount().model;
  assert.deepEqual([m.RANGES.glucose.min, m.RANGES.glucose.max, m.RANGES.glucose.diabetesFast], [3.9, 6.4, 7.0]);
  assert.deepEqual([m.RANGES.uricAcid.male.min, m.RANGES.uricAcid.male.max, m.RANGES.uricAcid.female.min, m.RANGES.uricAcid.female.max], [210, 420, 150, 350]);
  [['glucose', 3.5, 'low'], ['glucose', 3.9, 'normal'], ['glucose', 5.2, 'normal'], ['glucose', 6.4, 'normal'], ['glucose', 7.6, 'high']].forEach(function (c) { assert.equal(m.status(c[0], c[1]), c[2]); });
  [[390, 'male', 'normal'], [390, 'female', 'high'], [140, 'female', 'low'], [200, 'male', 'low']].forEach(function (c) { assert.equal(m.status('uricAcid', c[0], c[1]), c[2]); });
  assert.deepEqual(Array.from(m.tasksDone({})), []);
  assert.deepEqual(Array.from(m.tasksDone({ sawNormalGlucose: true, sawHighGlucose: true, sawFemaleUric: false })), ['normal-glucose', 'high-glucose']);
  assert.deepEqual(Array.from(m.tasksDone({ sawNormalGlucose: true, sawHighGlucose: true, sawFemaleUric: true })), ['normal-glucose', 'high-glucose', 'female-uric']);
  assert.equal(numbersIn(Q['b8ho-p1'].prompt.vi)[0], 5.2); assert.equal(m.status('glucose', 5.2), 'normal');
  assert.equal(numbersIn(Q['b8ho-p4'].prompt.vi)[0], 390);
  var after = numbersIn(Q['b8ho-p6'].prompt.vi); assert.deepEqual(after, [4.8, 7.3]); assert.equal(m.status('glucose', after[0]), 'normal');
});

/* ---------- owner's rule for the glucose range ---------- */
function rangeRule(lesson, all) {
  var bad = [];
  var src = { vi: /theo SGK/, en: /textbook/ }, lab = { vi: /có thể khác/, en: /may differ/ }, fast = { vi: /lúc đói/, en: /fasting/ };
  ['vi', 'en'].forEach(function (l) {
    [lesson.steps.why.blocks[0].items[2], lesson.steps.review.cards.find(function (c) { return c.id === 'b8ho-r3'; })].forEach(function (x, i) {
      var t = wordsIn(x, l);
      if (!src[l].test(t) || !lab[l].test(t) || !fast[l].test(t)) bad.push(l + ' range without its three labels ' + i);
    });
    all.forEach(function (s) { if (/3[.,]9 – 6[.,]4/.test(s[l]) && !(src[l].test(s[l]) && lab[l].test(s[l]) && fast[l].test(s[l]))) bad.push(l + ' lab state without labels'); });
  });
  if (/khoảng tham khảo bình thường là khoẻ|chắc chắn khoẻ|means (?:he|she|the person) is healthy/i.test(JSON.stringify(lesson))) bad.push('in range is not proof of health');
  Object.keys(questions(lesson)).forEach(function (id) {
    var q = questions(lesson)[id]; if (!/glucose|đường huyết/i.test(q.prompt.vi)) return;
    numbersIn(q.prompt.vi).forEach(function (n) { if (n > 5.6 && n < 6.9 && n !== 6.4) bad.push(id + ' asks about ' + n); });
  });
  return bad;
}
test('b8-homeostasis: the fasting range always carries "textbook", "fasting" and "each lab may differ"; no question between 5.6 and 6.9', function () {
  assert.deepEqual(rangeRule(lesson, states()), []);
  var copy = JSON.parse(JSON.stringify(lesson)); copy.steps.practice.questions[0].prompt.vi = copy.steps.practice.questions[0].prompt.vi.replace('5,2', '6,1');
  assert.deepEqual(rangeRule(copy, []), ['b8ho-p1 asks about 6.1']);
  copy = JSON.parse(JSON.stringify(lesson)); copy.steps.why.blocks[0].items[2].text.vi = 'glucose 3,9–6,4 mmol/L'; copy.steps.why.blocks[0].items[2].svg = '<svg></svg>';
  assert.ok(rangeRule(copy, []).length > 0, 'negative: range without labels');
});
test('b8-homeostasis: only doctors decide; nobody is told to take medicine, to fast or to give a drip', function () {
  assert.match(Q['b8ho-a1'].model.vi, /lúc đói.*vừa ăn xong.*Một lần đo.*bác sĩ.*không tự mua thuốc/); assert.equal(Q['b8ho-a1'].points.length, 3);
  assert.match(Q['b8ho-a1'].prompt.vi, /Con thấy/); assert.doesNotMatch(wordsIn(lesson.steps, 'vi'), /(?:^|[\s“])[Ee]m (?:hãy|thấy)/);
  assert.match(Q['b8ho-p3'].options[2].feedback.vi, /bác sĩ kê/); assert.match(Q['b8ho-a2'].explain.vi, /không tự truyền ở nhà/); assert.match(Q['b8ho-a3'].explain.en, /trouble breathing needs a doctor at once/);
  states().forEach(function (s) { assert.doesNotMatch(s.vi + s.en, /mắc bệnh|bị tiểu đường|has diabetes|you are healthy|khoẻ mạnh/i); });
});
test('b8-homeostasis: no option is copied from what was just read', function () {
  /* the lab scale shows every glucose value, and the fasting range is quoted on purpose in p1, p4 and a1 */
  assert.deepEqual(seenBefore(lesson, states(), function (scene) { return /^widget|^chain 3|^explore|^summary|^key point/.test(scene); }), []);
  var copy = JSON.parse(JSON.stringify(lesson)); copy.steps.why.blocks[1].text = Q['b8ho-p5'].options[0].text;
  assert.ok(seenBefore(copy, states()).some(function (m) { return /b8ho-p5/.test(m); }), 'negative: right option printed in the callout');
});

/* ---------- what the pictures say ---------- */
test('b8-homeostasis: three fluids drawn in their places; bars at the scale of the lab; the salt picture only asks', function () {
  var svg = lesson.steps.hook.figure.svg;
  assert.equal(svg, lesson.steps.why.blocks[0].items[0].svg);
  function rect(cls) { var t = tags(svg, 'rect').find(function (x) { return attr(x, 'class') === cls; }); return { l: num(t, 'x'), t: num(t, 'y'), r: num(t, 'x') + num(t, 'width'), b: num(t, 'y') + num(t, 'height') }; }
  var tissue = rect('tissue'), cells = tags(svg, 'circle').filter(function (t) { return attr(t, 'class') === 'cell'; });
  assert.ok(rect('blood').b < tissue.t); assert.equal(cells.length, 4);
  cells.forEach(function (c) { var x = num(c, 'cx'), y = num(c, 'cy'), r = num(c, 'r'); assert.ok(x - r > tissue.l && x + r < tissue.r && y - r > tissue.t && y + r < tissue.b, 'cells lie in tissue fluid'); });
  assert.match(svgWords(svg, 'vi'), /Mao mạch: máu.*Nước mô.*Mạch bạch huyết/);
  var bars = tags(lesson.steps.why.blocks[0].items[2].svg, 'rect').filter(function (t) { return attr(t, 'class') === 'ref'; });
  [[3.9, 6.4, 2, 10], [210, 420, 80, 520], [150, 350, 80, 520]].forEach(function (s, i) {
    near(num(bars[i], 'x'), 18 + 364 * (s[0] - s[2]) / (s[3] - s[2]), 0.06); near(num(bars[i], 'width'), 364 * (s[1] - s[0]) / (s[3] - s[2]), 0.06);
  });
  var f = Q['b8ho-p5'].figure, gives = /nước tiểu|urine|thải|ra ngoài|leaves/i;
  assert.doesNotMatch(svgWords(f.svg, 'vi') + svgWords(f.svg, 'en') + f.alt.vi + f.alt.en, gives); assert.match('theo nước tiểu', gives);
  assert.match(f.svg, />\?</);
});

/* ---------- the lab, played by the words of its tasks ---------- */
test('b8-homeostasis/lab-reader: each task ticks only after what its text says', function () {
  var w = mount(), i;
  assert.deepEqual(w.calls, []);
  w.press({ role: 'read-btn' }); assert.deepEqual(w.calls, [], 'the opening value is outside the green band');
  w.ranges()[0].value = '5'; w.ranges()[0].dispatch('input'); assert.deepEqual(w.calls, [], 'the finger is still down');
  assert.match(w.text('vi'), /5 mmol\/L/);
  w.ranges()[0].dispatch('change'); assert.deepEqual(w.calls, ['normal-glucose']);
  slideAny(w, 6.9); assert.deepEqual(w.calls, ['normal-glucose'], '6.9 is not 7.0');
  assert.match(w.text('vi'), /Lúc đói mà từ 7,0 mmol\/L trở lên thì bác sĩ sẽ cho đo lại/);
  slideAny(w, 7); assert.deepEqual(w.calls, ['normal-glucose', 'high-glucose'], '7.0 itself counts');
  w.press({ role: 'test-uric' }); slideAny(w, 200); slideAny(w, 260);
  w.press({ role: 'sex-female' }); for (i = 0; i < 5; i++) w.press({ role: 'read-btn' });
  assert.deepEqual(w.calls, ['normal-glucose', 'high-glucose'], 'a male value, or a female value inside the band, is not enough');
  slideAny(w, 400); assert.deepEqual(w.calls, ['normal-glucose', 'high-glucose', 'female-uric']);
  assert.deepEqual(lesson.steps.explore.tasks.map(function (t) { return t.id; }), w.calls);
  assert.match(lesson.steps.explore.tasks[1].text.vi, /7,0 mmol\/L trở lên/);
  var old = mount(function (src) { return src.replace('state.value >= RANGES.glucose.diabetesFast', 'state.value > RANGES.glucose.diabetesFast'); });
  slideAny(old, 7); assert.deepEqual(old.calls, [], 'negative: with ">" the task text would be false at 7.0');
});
test('b8-homeostasis/lab-reader: slider with a name that is never rebuilt, named groups, only lowercase events work', function () {
  var w = mount();
  w.press({ role: 'test-uric' });
  checkControls(w, function () { slideAny(w, 300); w.press({ role: 'sex-female' }); w.press({ role: 'test-glucose' }); });
  assert.equal(w.root.all(function (e) { return e.getAttribute('data-role') === 'sex-group'; })[0].hidden, true, 'male / female only for uric acid');
  assert.equal(w.root.all(function (e) { return e.getAttribute('data-role') === 'stage'; })[0].getAttribute('role'), 'img');
  var dead = mount(function (src) { return src.replace(/onchange:/g, 'onChange:'); });
  slideAny(dead, 5); assert.deepEqual(dead.calls, [], 'negative: "onChange" never fires in the app');
});
test('b8-homeostasis/lab-reader: the pointer stands at its value and the words match the band in every state', function () {
  eachState(function (w, name, s) {
    if (!s) return;
    var svg = picture(w), glu = s.test === 'test-glucose', lim = glu ? [3.9, 6.4, 2, 10] : s.sex === 'sex-male' ? [210, 420, 80, 520] : [150, 350, 80, 520];
    near(num(tags(svg, 'line')[0], 'x1'), 30 + 340 * (s.v - lim[2]) / (lim[3] - lim[2]), 0.06, name);
    var says = s.v < lim[0] ? /phía dưới vùng xanh/ : s.v > lim[1] ? /phía trên vùng xanh/ : /nằm trong vùng xanh/;
    assert.match(w.text('vi'), says, name);
  });
});

test('b8-homeostasis: rule 91 on every figure and every state of the lab', function () {
  rule91Negatives();
  var figs = allSvgs(lesson.steps).filter(function (f) { return !/<image/.test(f[1]); });
  assert.ok(figs.length >= 9, 'figures ' + figs.length);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, name) { checkRule91Svg(picture(w), name); });
});

/* b8-excretion: every figure and lab state is measured (rule 91), the lab is played with real events through the app's js/components.js,
 * the drawings are checked against the anatomy, and no question may be answered by copying what was read just before. */
'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-excretion';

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

/* ================= b8-excretion ================= */
var lesson = readLesson(), Q = questions(lesson), P = lesson.steps.practice.questions;
var PLACES = {}; ['c-organs', 'c-kidney-bladder', 'p-filter', 'b8-exc-err-no-reabsorb', 'p-error', 'p-whatif', 'b8-exc-whatif-one-kidney-path', 'p-stones', 'a-circulation', 'a-dialysis', 'a-water', 'a-hold-urine'].forEach(function (id) { PLACES[id] = 0; });
var ORGANS = ['kidney', 'ureter', 'bladder', 'urethra'];
/** Every state a pupil can see: before and after filtering, 5 organ pictures, 3 beakers. */
function eachState(visit) {
  visit(mount(), 'filter, closed');
  ['yes', 'no'].forEach(function (p) { var w = mount(); w.press({ role: 'pred-' + p }); visit(w, 'predicted ' + p); w.press({ role: 'run-filter' }); visit(w, 'filtered ' + p); });
  [''].concat(ORGANS).forEach(function (o) { var w = mount(); w.press({ value: 'pathway' }); if (o) w.press({ role: 'step-' + o }); visit(w, 'organ ' + o); });
  ['', 'low', 'enough'].forEach(function (l) { var w = mount(); w.press({ value: 'water' }); if (l) w.press({ role: 'water-' + l }); visit(w, 'water ' + l); });
}
function states() {
  var out = [];
  eachState(function (w) { out.push({ vi: w.text('vi') + ' | ' + svgWords(w.svg(), 'vi'), en: w.text('en') + ' | ' + svgWords(w.svg(), 'en') }); });
  return out;
}

test('b8-excretion: ids, fixed places of the correct options, equal numbers in VI and EN, balance of lengths', function () {
  assert.equal(lesson.version, 5);
  checkQuestions(lesson, PLACES);
  checkBalance(lesson);
  assert.deepEqual(P.map(function (q) { return q.id; }), ['p-path', 'p-sort-organs', 'p-filter', 'b8-exc-err-no-reabsorb', 'p-error', 'p-whatif', 'b8-exc-whatif-one-kidney-path', 'p-stones']);
  assert.deepEqual(Q['p-path'].items.map(function (i) { return i.text.en; }), ['Kidneys', 'Ureters', 'Bladder', 'Urethra']);
  assert.deepEqual(Q['p-sort-organs'].items.map(function (i) { return i.bucket; }), ['kidney', 'lung', 'skin', 'kidney']);
  assert.equal(Q['b8-exc-err-no-reabsorb'].kind, 'find-error');
  assert.equal(Q['b8-exc-whatif-one-kidney-path'].kind, 'what-if');
  assert.equal(right(Q['b8-exc-err-no-reabsorb'], 'en'), 'The kidney tubules returned the glucose to the blood');
  assert.equal(right(Q['b8-exc-whatif-one-kidney-path'], 'en'), 'Yes: it still goes through its own ureter to the bladder and urethra');
  assert.doesNotMatch(JSON.stringify(lesson), /30[–-]40\s*Å/i, 'no 30-40 A pore size');
});

test('b8-excretion: answers agree with the model of the lab, and the salt per litre is computed again', function () {
  var M = mount().model;
  ['water', 'glucose', 'salt', 'urea'].forEach(function (id) { assert.equal(M.passesFilter(id), true, id); });
  assert.equal(M.passesFilter('rbc'), false); assert.equal(M.passesFilter('protein'), false);
  assert.match(right(Q['p-filter'], 'en'), /^Proteins and red blood cells$/);
  assert.deepEqual(Array.from(M.pathOrder()), ORGANS);
  var q = Q['p-stones'], n = numbersIn(q.prompt.vi), an = n[0] / n[1], binh = n[0] / n[2];
  assert.deepEqual(n, [10, 2, 0.8]);
  near(an, 5, 1e-9); near(binh, 12.5, 1e-9);
  ['vi', 'en'].forEach(function (l) { assert.ok(numbersIn(right(q, l)).includes(binh)); assert.ok(numbersIn(q.options[0].feedback[l]).includes(an)); assert.ok(numbersIn(q.options[1].feedback[l]).includes(an)); });
  assert.deepEqual(numbersIn('10 : 0,8 = 12,5'), [10, 0.8, 12.5]);
});

test('b8-excretion: no option is copied from what was just read, no order of the urine path just before p-path', function () {
  assert.deepEqual(seenBefore(lesson, states()), []);
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks[1].items[0].text = Q['a-dialysis'].options[0].text;
  assert.ok(seenBefore(copy, states()).some(function (m) { return /a-dialysis/.test(m); }), 'negative: right option printed in the chain');
  var order = { vi: /thận.*ống dẫn.*bóng đái.*ống đái/i, en: /kidney.*ureter.*bladder.*urethra/i };
  ['vi', 'en'].forEach(function (l) {
    lesson.steps.why.blocks.forEach(function (b) { if (b.type === 'chain') b.items.forEach(function (it) { assert.doesNotMatch(it.text[l], order[l]); }); });
    states().forEach(function (s) { assert.doesNotMatch(s[l], /reabsorb|tái hấp thụ/i, 'the lab leaves the way back to blood to the question'); });
  });
  assert.match('Thận → ống dẫn → bóng đái → ống đái', order.vi, 'negative case');
});

test('b8-excretion: safety lines stay, no amount of water is prescribed, clues in blood or pain lead to an adult', function () {
  var all = { vi: wordsIn(lesson.steps, 'vi'), en: wordsIn(lesson.steps, 'en') };
  assert.doesNotMatch(all.vi + all.en, /1[.,]5\s*[–-]\s*2 (?:lít|litres)|\d+\s*[–-]\s*\d+ (?:cốc|glasses)/);
  var tip = lesson.steps.why.blocks.filter(function (b) { return b.type === 'callout' && b.kind === 'tip'; });
  assert.equal(tip.length, 1);
  assert.match(tip[0].text.vi, /buốt.*hồng, đỏ hoặc nâu.*báo ngay người lớn/); assert.match(tip[0].text.en, /pink, red or brown.*tell an adult at once and see a doctor/);
  assert.match(Q['p-filter'].explain.vi, /báo ngay người lớn/); assert.match(Q['a-water'].explain.en, /tell an adult at once.*as their doctor advises/);
  assert.match(lesson.steps.apply.mission.vi, /bệnh thận thì uống theo lời bác sĩ/);
});

test('nguồn mở đợt 3: filtrate picture shows only what passes the filter, and no way back to the blood', function () {
  var svg = Q['b8-exc-err-no-reabsorb'].figure.svg, M = mount().model;
  var ps = Array.from(svg.matchAll(/class="particle p-(\w+)"/g), function (m) { return m[1]; });
  assert.equal(ps.length, 8);
  ps.forEach(function (id) { assert.equal(M.passesFilter(id), true, id + ' is in the filtrate'); });
  assert.doesNotMatch(svg, /tái hấp thụ|về máu|reabsorb|to blood/i, 'the picture does not show the answer');
  assert.match(svg, />\?</);
});
test('nguồn mở đợt 3: one-kidney picture: two kidneys (one greyed), bladder, urethra, no ureters, no arrows', function () {
  var svg = Q['b8-exc-whatif-one-kidney-path'].figure.svg;
  assert.equal((svg.match(/class="kidney k-on"/g) || []).length, 1);
  assert.equal((svg.match(/class="kidney k-off"[^>]*opacity="0.6"/g) || []).length, 1);
  assert.match(svg, /class="bladder"/); assert.match(svg, /class="urethra"/);
  assert.doesNotMatch(svg, /ureter|ống dẫn/); assert.doesNotMatch(svg, /marker|<polygon|fill="none" stroke="[^"]*" stroke-width="[^"]*" stroke-linecap="round" stroke-linejoin="round"/, 'no arrow');
  assert.match(svg, /Minh hoạ/); assert.match(svg, />\?</);
});
test('b8-excretion: question pictures only ask: blood out has a "?", the two jars have one colour and heights as 2 to 0.8', function () {
  var f = Q['a-circulation'].figure, words = svgWords(f.svg, 'vi') + svgWords(f.svg, 'en') + f.alt.vi + f.alt.en, gives = /urea|chất thải|waste|đã lọc|clean|sạch|tế bào|cell/i;
  assert.doesNotMatch(words, gives); assert.match('Máu đã lọc', gives, 'negative case');
  assert.match(svgWords(f.svg, 'vi'), /Máu đi ra: \?/);
  var jars = tags(Q['p-stones'].figure.svg, 'rect').filter(function (t) { return /class="urine"/.test(t); });
  assert.equal(jars.length, 2);
  near(num(jars[0], 'height') / num(jars[1], 'height'), 2 / 0.8, 0.01);
  assert.equal(attr(jars[0], 'fill'), attr(jars[1], 'fill'));
  assert.doesNotMatch(svgWords(Q['p-stones'].figure.svg, 'vi') + Q['p-stones'].figure.alt.vi, /12,5|sỏi|đặc|loãng/);
});

/* ---------- anatomy measured from the drawings ---------- */
function paths(svg, cls) { return tags(svg, 'path').filter(function (t) { return attr(t, 'class') === cls; }).map(function (t) { return { d: pathPoints(attr(t, 'd')), stroke: attr(t, 'stroke') }; }); }
function box(p) { var x = p.map(function (q) { return q[0]; }), y = p.map(function (q) { return q[1]; }); return { l: Math.min.apply(null, x), r: Math.max.apply(null, x), t: Math.min.apply(null, y), b: Math.max.apply(null, y) }; }
function touches(line, shape, gap) { return line.some(function (a) { return shape.some(function (b) { return Math.hypot(a[0] - b[0], a[1] - b[1]) <= gap; }); }); }
function checkSystem(svg) {
  var cava = paths(svg, 'vena-cava'), aorta = paths(svg, 'aorta'), K = paths(svg, 'kidney'), U = paths(svg, 'ureter');
  assert.equal(cava.length, 1); assert.equal(aorta.length, 1); assert.equal(K.length, 2); assert.equal(U.length, 2);
  assert.equal(cava[0].stroke, '#2563eb'); assert.equal(aorta[0].stroke, '#dc2626');
  assert.ok(box(cava[0].d).r < box(aorta[0].d).l, 'seen from the front, the vena cava is on the left of the picture');
  K.sort(function (a, b) { return box(a.d).l - box(b.d).l; });
  assert.ok(box(K[0].d).r < box(cava[0].d).l && box(K[1].d).l > box(aorta[0].d).r, 'one kidney on each side');
  K.forEach(function (k, i) {
    [['artery', aorta[0]], ['vein', cava[0]]].forEach(function (v) {
      var mine = paths(svg, v[0]).filter(function (p) { return touches(p.d, k.d, 6); });
      assert.equal(mine.length, 1, 'kidney ' + i + ' has one ' + v[0]);
      assert.equal(mine[0].stroke, v[1].stroke); assert.ok(touches(mine[0].d, v[1].d, 6), v[0] + ' joins the big vessel');
    });
    assert.equal(U.filter(function (u) { return touches(u.d, k.d, 8); }).length, 1, 'kidney ' + i + ' has one ureter');
  });
  var bl = tags(svg, 'ellipse').find(function (t) { return /class="bladder"/.test(t); }), top = num(bl, 'cy') - num(bl, 'ry');
  U.forEach(function (u) { assert.ok(box(u.d).b > top, 'the ureter reaches the bladder'); });
}
test('b8-excretion: vena cava left, aorta right, and each kidney has its own artery, vein and ureter, in the lesson and in every lab state', function () {
  var good = lesson.steps.apply.figure.svg;
  checkSystem(good);
  assert.equal(lesson.steps.why.blocks[3].items[0].svg, good); assert.equal(lesson.steps.why.blocks[6].items[1].svg, good, 'kidney failure is shown with the kidneys');
  ORGANS.forEach(function (o) { var w = mount(); w.press({ value: 'pathway' }); w.press({ role: 'step-' + o }); checkSystem(w.svg()); assert.match(w.svg(), /stroke="#0284c7"/, o + ' is marked'); });
  assert.throws(function () { checkSystem(good.replace('M160,14 L160,190', 'M120,14 L120,190')); }, /left of the picture|has one/);
  assert.throws(function () { checkSystem(good.replace(/<path class="vein"[^>]*\/>/, '')); }, /has one vein/);
});
test('b8-excretion: after filtering, cells and proteins are still in the vessel and part of every small substance stays there too', function () {
  var w = mount(); w.press({ role: 'pred-no' });
  function count(svg) {
    var n = {};
    tags(svg, 'circle').concat(tags(svg, 'rect')).forEach(function (t) {
      var m = t.match(/class="particle p-(\w+)"/), side = attr(t, 'data-side'); if (!m || side === 'key') return;
      var y = num(t, 'cy', num(t, 'y', 0) + 8); assert.equal(side, y < 124 ? 'blood' : 'filtrate', 'drawn where it is said to be');
      n[m[1]] = n[m[1]] || { blood: 0, filtrate: 0 }; n[m[1]][side]++;
    });
    return n;
  }
  var a = count(w.svg()); assert.match(w.svg(), />\?</, 'the sac only asks before filtering');
  w.press({ role: 'run-filter' }); var b = count(w.svg());
  assert.deepEqual(Object.keys(b).sort(), ['glucose', 'protein', 'rbc', 'salt', 'urea', 'water']);
  Object.keys(b).forEach(function (id) {
    assert.equal(a[id].filtrate, 0); assert.equal(a[id].blood, b[id].blood + b[id].filtrate, id + ': nothing appears or vanishes');
    assert.equal(b[id].filtrate > 0, w.model.passesFilter(id), id); assert.ok(b[id].blood > 0, id + ' is still in the blood');
  });
});

/* ---------- the lab, played by the words of its tasks ---------- */
test('b8-excretion/kidney-lab: each task ticks only after what its text says', function () {
  var w = mount(), i;
  assert.deepEqual(w.calls, []);
  w.press({ role: 'run-filter' }); assert.deepEqual(w.calls, [], 'no filtering before a prediction');
  assert.doesNotMatch(w.svg(), /data-side="filtrate"/);
  w.press({ role: 'pred-no' }); w.press({ role: 'pred-yes' }); assert.deepEqual(w.calls, ['predict']);
  w.press({ role: 'run-filter' }); w.press({ role: 'run-filter' }); w.press({ role: 'run-filter' }); assert.deepEqual(w.calls, ['predict', 'filter']);
  w.press({ value: 'pathway' });
  for (i = 0; i < 6; i++) w.press({ role: 'step-kidney' });
  w.press({ role: 'step-urethra' }); w.press({ role: 'step-ureter' }); assert.deepEqual(w.calls, ['predict', 'filter'], 'three organs are not four');
  w.press({ role: 'step-bladder' }); w.press({ role: 'step-kidney' }); assert.deepEqual(w.calls, ['predict', 'filter', 'pathway']);
  w.press({ value: 'water' });
  assert.doesNotMatch(w.svg(), /crystal|<text/, 'opens with an empty beaker without a label');
  for (i = 0; i < 6; i++) w.press({ role: 'water-low' });
  assert.deepEqual(w.calls, ['predict', 'filter', 'pathway'], 'one level again and again is not enough');
  assert.equal((w.svg().match(/class="crystal"/g) || []).length, 7);
  w.press({ role: 'water-enough' }); assert.equal((w.svg().match(/class="crystal"/g) || []).length, 1);
  w.press({ role: 'water-low' });
  assert.deepEqual(w.calls, ['predict', 'filter', 'pathway', 'water']);
  assert.deepEqual(lesson.steps.explore.tasks.map(function (t) { return t.id; }), w.calls);
});
test('b8-excretion/kidney-lab: named buttons exist, groups are named, organ buttons are shuffled, only lowercase events work', function () {
  var w = mount(), names = ['vi', 'en'].map(function (l) { return w.buttons().map(function (b) { return b.text(l); }).join('|'); });
  lesson.steps.explore.tasks.forEach(function (t) { ['vi', 'en'].forEach(function (l, i) { (t.text[l].match(/\*\*[^*]+\*\*/g) || []).forEach(function (b) { assert.ok(names[i].includes(b.replace(/\*/g, '')), l + ' button ' + b); }); }); });
  checkControls(w, function () { w.press({ role: 'pred-no' }); w.press({ role: 'run-filter' }); });
  assert.notDeepEqual(w.buttons().map(function (b) { return b.getAttribute('data-role') || ''; }).filter(function (r) { return /^step-/.test(r); }), ORGANS.map(function (o) { return 'step-' + o; }));
  var dead = mount(function (src) { return src.replace(/onclick:/g, 'onClick:'); });
  dead.press({ role: 'pred-no' }); dead.press({ role: 'run-filter' });
  assert.deepEqual(dead.calls, [], 'negative: "onClick" never fires in the app');
});

test('b8-excretion: rule 91 on every figure and every state of the lab', function () {
  rule91Negatives();
  var figs = allSvgs(lesson.steps).filter(function (f) { return !/<image/.test(f[1]); });
  assert.ok(figs.length >= 13, 'figures ' + figs.length);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, name) { checkRule91Svg(w.svg(), name); });
});

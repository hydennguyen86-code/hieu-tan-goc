/* b8-movement: every figure and lab state is measured (rule 91), the lab is played with real events through the app's js/components.js,
 * the drawings are checked against the anatomy, and no question may be answered by copying what was read just before. */
'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-movement';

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
/** Points along any path of M L H V Q T C Z (capital or small letters): one list, about one point every 2 px. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQTCZmlhvqtcz]|[-\d.\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], ctrl = null, size = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6 };
  Array.from(d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)).forEach(function (c) {
    var K = c[1].toUpperCase(), rel = c[1] !== K, v = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number), n = size[K];
    if (K === 'Z') { out = out.concat(segment(at, start)); at = start; ctrl = null; return; }
    assert.equal(v.length % n, 0, 'broken path ' + d);
    for (var i = 0; i < v.length; i += n) {
      var w = v.slice(i, i + n);
      if (rel) w = w.map(function (x, j) { return x + (K === 'V' ? at[1] : K === 'H' ? at[0] : at[j % 2]); });
      if (K === 'M' && i === 0) { at = start = w; ctrl = null; continue; }
      var end = K === 'H' ? [w[0], at[1]] : K === 'V' ? [at[0], w[0]] : w.slice(-2), p = null;
      if (K === 'Q') p = [at, w.slice(0, 2), end];
      if (K === 'T') p = [at, ctrl ? [2 * at[0] - ctrl[0], 2 * at[1] - ctrl[1]] : at, end];
      if (K === 'C') p = [at, w.slice(0, 2), w.slice(2, 4), end];
      if (!p) out = out.concat(segment(at, end));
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
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:cm[²³]?|kg|m³|mol|bar)(?![a-z])/g, ''))), name + ': no vi/en class');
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
      assert.equal(b.length, 1, 'one button ' + JSON.stringify(data)); b[0].dispatch('click'); return b[0];
    },
    svg: function () { return svgText(byTag('svg')[0]); },
    says: function (lang) { return root.all(function (e) { return /^wk-(value|msg|readout|label)/.test(e.className); }).map(function (e) { return e.text(lang); }).join(' | '); }
  };
}
/** The drawing made of elements, written as SVG text so that the same rule 91 reader measures it. */
function svgText(e) {
  if (e.tag === '#text') return esc(e.own);
  var inner = esc(e.own) + e.children.map(svgText).join(''), open = '<' + e.tag + Object.keys(e.attrs).map(function (k) { return ' ' + k + '="' + esc(e.attrs[k]) + '"'; }).join('');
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
  w.buttons().forEach(function (b) {
    if (b.getAttribute('data-op')) { assert.match(b.getAttribute('aria-label') || '', / \/ /, 'a name in both languages'); return; }   // + and - are not mode buttons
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

/* ================= b8-movement ================= */
var LAB = 'b8-movement/lever-lab';
function paneSvg(w) { return w.root.all(function (e) { return e.className === 'mv8-pane'; }).find(function (p) { return !p.hidden; }).all(function (e) { return e.className === 'fig'; })[0].innerHTML; }
function paneSays(w, lang) { return w.root.all(function (e) { return e.className === 'mv8-pane'; }).find(function (p) { return !p.hidden; }).all(function (e) { return e.className === 'mv8-note'; }).map(function (e) { return e.text(lang); }).join(' '); }
/** Every state a pupil can see: 4 skeleton pictures, 3 arms, 2 postures x 2 bones. */
function eachState(visit) {
  ['', 'head', 'trunk', 'limbs'].forEach(function (p) { var w = mount(); if (p) w.press({ part: p }); visit(w, 'parts ' + p); });
  ['', 'flex', 'extend'].forEach(function (a) { var w = mount(); w.press({ tab: 'arm' }); if (a) w.press({ arm: a }); visit(w, 'arm ' + a); });
  ['good', 'slouch'].forEach(function (p) { ['normal', 'osteoporosis'].forEach(function (b) { var w = mount(); w.press({ tab: 'health' }); w.press({ posture: p }); w.press({ bone: b }); visit(w, 'health ' + p + ' ' + b); }); });
}
function states() {
  var out = [];
  eachState(function (w) { out.push({ vi: paneSays(w, 'vi') + ' | ' + svgWords(paneSvg(w), 'vi'), en: paneSays(w, 'en') + ' | ' + svgWords(paneSvg(w), 'en') }); });
  return out;
}
var lesson = readLesson(), Q = questions(lesson);
var PLACES = { 'b8-mv-c1': 0, 'b8-mv-c2': 0, 'b8-mv-p2': 0, 'b8-mv-p3': 0, 'b8-mv-p4': 0, 'b8-mv-whatif-cast-joint': 0, 'b8-mv-p6': 0, 'b8-mv-a2': 0, 'b8-mv-a3': 0, 'b8-mv-a4': 0 };

test('b8-movement: ids, fixed places of the correct options, equal numbers in VI and EN, balance of lengths', function () {
  assert.equal(lesson.version, 4);
  checkQuestions(lesson, PLACES);
  checkBalance(lesson);
  assert.deepEqual(Q['b8-mv-a1'].options.map(function (o) { return !!o.correct; }), [true, true, true, false]);
  assert.deepEqual(lesson.steps.practice.questions.map(function (q) { return q.id; }), ['b8-mv-p1', 'b8-mv-p2', 'b8-mv-p3', 'b8-mv-p4', 'b8-mv-whatif-cast-joint', 'b8-mv-p5', 'b8-mv-p6']);
});

test('b8-movement: the myth box comes after the check about pushing, and no option is copied from what was just read', function () {
  var B = lesson.steps.why.blocks, at = B.findIndex(function (b) { return b.question && b.question.id === 'b8-mv-c2'; });
  assert.equal(B[at + 1].kind, 'myth');
  assert.deepEqual(seenBefore(lesson, states()), []);
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks[1].items[0].text = Q['b8-mv-a2'].options[0].text;
  assert.ok(seenBefore(copy, states()).some(function (m) { return /b8-mv-a2/.test(m); }), 'negative: right option printed in the chain');
});

test('b8-movement: posture is about a tired back, a curved spine is nobody\'s fault; safety words stay', function () {
  var claims = /gây (?:ra )?(?:cong )?vẹo|kéo (?:lệch )?cột sống|cột sống lệch|cause[sd]? (?:a )?(?:scoliosis|curved spine)|contribute to (?:spinal|scoliosis)|pulls? the spine/i;
  ['vi', 'en'].forEach(function (l) {
    var all = wordsIn(lesson.steps, l) + ' ' + states().map(function (s) { return s[l]; }).join(' ');
    assert.doesNotMatch(all, claims);
  });
  assert.match('Đeo nặng một bên kéo cột sống lệch dần', claims, 'negative case');
  assert.match(Q['b8-mv-a1'].explain.vi, /nhiều nguyên nhân, không phải lỗi của ai/);
  assert.match(Q['b8-mv-a1'].explain.en, /many causes and is nobody's fault/);
  assert.match(Q['b8-mv-p2'].explain.vi, /dừng lại và báo ngay người lớn/);
  assert.match(Q['b8-mv-p2'].explain.en, /stop and tell an adult at once/);
  assert.match(Q['b8-mv-a3'].options[0].text.vi, /không nắn kéo.*115/);
  var M = mount().model;
  assert.equal(M.postureRisk('slouch').risk, 'scoliosis', 'code kept for tests/b8-cum4-bosung.test.js');
});

test('nguồn mở đợt 3: the cast question sits after b8-mv-p4; the answer is "not for now" and the pupil is told it is temporary', function () {
  var q = Q['b8-mv-whatif-cast-joint'];
  assert.equal(q.kind, 'what-if');
  assert.equal(q.options.filter(function (o) { return o.correct; }).length, 1);
  assert.equal(q.options[0].text.en, 'No, not for now');
  assert.equal(q.options[0].text.vi, 'Tạm thời không gập duỗi được');
  assert.match(q.explain.vi, /tháo bột thì tập lại được/);
  assert.doesNotMatch(q.prompt.vi + q.prompt.en, /cố định|held still|fixed|khoá/i, 'the prompt does not give the reason away');
});

test('nguồn mở đợt 3: the arm is drawn at a right angle at the elbow, with a cast and free fingers; the picture only asks', function () {
  var svg = Q['b8-mv-whatif-cast-joint'].figure.svg;
  var d = svg.match(/class="arm" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"/).slice(1).map(Number);
  assert.equal((d[0] - d[2]) * (d[4] - d[2]) + (d[1] - d[3]) * (d[5] - d[3]), 0, 'upper arm and forearm meet at 90 degrees');
  assert.match(svg, /class="cast"/); assert.match(svg, /class="hand"/);
  assert.match(svg, />Gập duỗi khuỷu được không\?</);
  var gives = /class="lock"|cố định|held still|không thể|cannot|chậm|slow|khoá|lock/i;
  assert.doesNotMatch(svg, gives);
  assert.match('<text>Khớp cố định</text>', gives, 'negative case');
  assert.doesNotMatch(svg, /#dc2626|máu|blood/i, 'no wound, no blood');
});

/* ---------- anatomy measured from the drawings ---------- */
function ends(svg, cls) {   // tendon path right before the muscle belly: M top L bend L forearm end
  var m = svg.match(new RegExp('d="M([\\d.]+),([\\d.]+) L([\\d.]+),([\\d.]+) L([\\d.]+),([\\d.]+)"[^>]*/><ellipse class="' + cls + '"[^>]*>'));
  assert.ok(m, 'muscle ' + cls); var v = m.slice(1).map(Number);
  return { top: v.slice(0, 2), low: v.slice(4), fill: attr(m[0].slice(m[0].indexOf('<ellipse')), 'fill') };
}
function far(p, a, b) {   // distance from p to segment ab
  var l = Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2), u = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l));
  return Math.hypot(p[0] - a[0] - u * (b[0] - a[0]), p[1] - a[1] - u * (b[1] - a[1]));
}
function checkArm(svg, M, mode, ox, working) {
  var g = M.draw.armGeometry(mode, ox), front = ends(svg, 'biceps'), back = ends(svg, 'triceps');
  [front, back].forEach(function (m) {
    assert.ok(far(m.top, [ox, 32], g.elbow) <= 8.5, 'the upper end touches the upper-arm bone');
    assert.ok(far(m.low, g.back, g.wrist) <= 7.5, 'the lower end touches the forearm bone');
  });
  function side(p) { return (p[0] - g.elbow[0]) * g.u[0] + (p[1] - g.elbow[1]) * g.u[1]; }
  assert.ok(side(front.low) > 20, 'front muscle ends beyond the joint'); assert.ok(side(back.low) < -10, 'back muscle ends on the tip behind the joint');
  var pull = svg.match(/<g class="pull"><path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)/);
  if (!working) { assert.equal(pull, null, 'no pull is shown'); assert.equal(front.fill, back.fill, 'no muscle is marked'); return; }
  var p = pull.slice(1).map(Number), m = working === 'front' ? front : back;
  assert.deepEqual(p.slice(0, 2), m.low, 'the pull starts where the muscle is attached');
  assert.ok(p[3] < p[1] - 40, 'and points up along the muscle');
  assert.notEqual(front.fill, back.fill);
  assert.equal(m.fill, '#ef4444');
}
test('b8-movement: muscles join bones on both sides of the elbow; each pull starts at the attachment; the hook does not show who pulls', function () {
  var M = mount().model, blocks = lesson.steps.why.blocks;
  checkArm(blocks[3].items[0].svg, M, 'flex', 90, 'front');
  checkArm(blocks[3].items[1].svg, M, 'extend', 90, 'back');
  checkArm(M.draw.armSvg('rest'), M, 'rest', 90, null);
  checkArm(lesson.steps.hook.figure.svg, M, 'flex', 110, null);
  checkArm(Q['b8-mv-a2'].figure.svg, M, 'flex', 100, null);
  assert.throws(function () { checkArm(blocks[3].items[0].svg.replace(/<g class="pull"><path d="M[\d.]+,/, '<g class="pull"><path d="M200,'), M, 'flex', 90, 'front'); }, /attached/);
  assert.doesNotMatch(svgWords(lesson.steps.hook.figure.svg, 'vi') + lesson.steps.hook.figure.alt.vi, /cơ trước|cơ sau/i);
  assert.doesNotMatch(svgWords(Q['b8-mv-a2'].figure.svg, 'vi') + Q['b8-mv-a2'].figure.alt.vi, /lệnh|tín hiệu|không co/i);
});
test('b8-movement: skeleton with skull and jaw, vertebrae, curved ribs, pelvis, two bones in forearm and lower leg', function () {
  var M = mount().model, svg = M.draw.partsSvg('');
  function part(id) { var a = svg.indexOf('<g class="sk-' + id + '">'); return svg.slice(a, svg.indexOf('</g>', a)); }
  assert.match(part('head'), /class="jaw"/);
  assert.equal((part('trunk').match(/class="vertebra"/g) || []).length, 9);
  assert.equal((part('trunk').match(/class="rib"/g) || []).length, 14);
  assert.equal((part('limbs').match(/class="pelvis"/g) || []).length, 2);
  /* two parallel bones between the same heights, on each side, in the forearm and in the lower leg */
  var L = lineEnds(part('limbs'));
  [[158, 212], [284, 332]].forEach(function (y) {
    var long = L.filter(function (l) { return l[0].y >= y[0] && l[1].y <= y[1] && l[1].y - l[0].y > 38; });
    assert.equal(long.length, 8, 'two bones x two sides x (edge + fill) between ' + y);
  });
  ['head', 'trunk', 'limbs'].forEach(function (id) { assert.notEqual(M.draw.partsSvg(id), svg, id + ' is marked'); });
});
function holes(svg) { return Array.from(svg.matchAll(/<circle class="hole"([^>]*)\/>/g), function (m) { return { x: num(m[1], 'cx'), y: num(m[1], 'cy'), r: num(m[1], 'r') }; }); }
function area(h) { return h.reduce(function (s, c) { return s + c.r * c.r; }, 0); }
test('b8-movement: B has less bone than A in the question, osteoporosis has less bone in the lab, both inside the same outline', function () {
  var svg = Q['b8-mv-p6'].figure.svg, cut = svg.indexOf('<g class="piece-B">'), A = holes(svg.slice(0, cut)), B = holes(svg.slice(cut));
  assert.ok(A.length > 2 * B.length && area(B) > 2 * area(A), 'fewer, much bigger holes in B');
  var r = Array.from(svg.matchAll(/<rect x="[\d.]+" y="14"([^>]*)\/>/g), function (m) { return m[1]; });
  assert.equal(r.length, 2); assert.equal(r[0], r[1], 'same size and look');
  assert.doesNotMatch(svgWords(svg, 'vi') + svgWords(svg, 'en') + Q['b8-mv-p6'].figure.alt.vi, /loãng|xốp|gãy|osteo|porous|break/i);
  var M = mount().model, n = holes(M.draw.healthSvg('good', 'normal')), o = holes(M.draw.healthSvg('good', 'osteoporosis'));
  assert.ok(area(o) > 1.5 * area(n));
  n.concat(o).forEach(function (c) { assert.ok(Math.hypot(c.x - 302, c.y - 100) + c.r < 72, 'hole inside the bone'); });
});
test('b8-movement: backs are drawn vertebra by vertebra and say from where we look', function () {
  var M = mount().model;
  ['good', 'slouch', 'curved'].forEach(function (k) {
    var svg = M.draw.healthSvg(k, 'normal'), xs = Array.from(svg.matchAll(/class="vertebra" x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g), function (m) { return +m[1] + m[2] / 2; });
    assert.equal(xs.length, 14);
    assert.equal(Math.max.apply(null, xs) - Math.min.apply(null, xs) < 0.2, k === 'good', k);
    assert.match(svg, />nhìn từ sau</); assert.match(svg, />seen from behind</);
  });
});

/* ---------- the lab, played by the words of its tasks ---------- */
test('b8-movement/lever-lab: each task ticks only after what its text says', function () {
  var w = mount();
  assert.deepEqual(w.calls, []);
  assert.ok(w.buttons().filter(function (b) { return b.getAttribute('data-part') || b.getAttribute('data-arm'); }).every(function (b) { return b.getAttribute('aria-pressed') === 'false'; }), 'opens with no part and no arm button pressed');
  ['arm', 'health', 'parts'].forEach(function (t) { w.press({ tab: t }); });
  assert.deepEqual(w.calls, [], 'looking at the views ticks nothing');
  for (var i = 0; i < 6; i++) w.press({ part: 'head' });
  w.press({ part: 'trunk' });
  assert.deepEqual(w.calls, [], 'two parts are not three');
  w.press({ part: 'limbs' }); w.press({ part: 'limbs' });
  assert.deepEqual(w.calls, ['parts']);
  w.press({ tab: 'arm' });
  assert.match(paneSays(w, 'vi'), /đang nghỉ/); assert.doesNotMatch(paneSvg(w), /class="pull"/);
  w.press({ arm: 'flex' }); assert.deepEqual(w.calls, ['parts', 'flex']);
  assert.match(paneSvg(w), /class="pull"/); assert.match(paneSays(w, 'vi'), /cơ trước \(cơ nhị đầu\) co ngắn/);
  w.press({ arm: 'extend' }); w.press({ arm: 'flex' }); assert.deepEqual(w.calls, ['parts', 'flex', 'extend']);
  w.press({ tab: 'health' }); w.press({ posture: 'good' }); w.press({ bone: 'normal' });
  for (i = 0; i < 6; i++) w.press({ bone: 'osteoporosis' });
  assert.deepEqual(w.calls, ['parts', 'flex', 'extend'], 'one button again and again is not enough');
  w.press({ bone: 'normal' }); w.press({ posture: 'slouch' });
  assert.deepEqual(w.calls, ['parts', 'flex', 'extend', 'health']);
  assert.deepEqual(lesson.steps.explore.tasks.map(function (t) { return t.id; }), w.calls);
});
test('b8-movement/lever-lab: buttons named in the tasks exist, tell their state, and work only through lowercase events', function () {
  var w = mount(), names = ['vi', 'en'].map(function (l) { return w.buttons().map(function (b) { return b.text(l); }).join('|'); });
  lesson.steps.explore.tasks.forEach(function (t) {
    ['vi', 'en'].forEach(function (l, i) { t.text[l].match(/\*\*[^*]+\*\*/g).forEach(function (b) { assert.ok(names[i].includes(b.replace(/\*/g, '')), l + ' button ' + b); }); });
  });
  checkControls(w, function () { w.press({ part: 'trunk' }); w.press({ tab: 'arm' }); w.press({ arm: 'flex' }); });
  assert.ok(w.root.all(function (e) { return /\bwk-seg\b/.test(e.className); }).every(function (e) { return e.getAttribute('role') === 'group' && / \/ /.test(e.getAttribute('aria-label') || ''); }), 'named groups');
  assert.ok(w.root.all(function (e) { return e.className === 'fig'; }).every(function (e) { return e.getAttribute('role') === 'img' && / \/ /.test(e.getAttribute('aria-label')); }), 'named pictures');
  var dead = mount(function (src) { return src.replace(/onclick:/g, 'onClick:'); });
  ['head', 'trunk', 'limbs'].forEach(function (p) { dead.press({ part: p }); });
  assert.deepEqual(dead.calls, [], 'negative: "onClick" never fires in the app');
});
test('b8-movement: no lab message or task gives a later answer away', function () {
  var says = states();
  says.forEach(function (s) {
    assert.doesNotMatch(s.vi, /dễ gãy|giòn|xương sườn|cột sống lệch|thiếu calcium/i); assert.doesNotMatch(s.en, /break|brittle|\bribs?\b|lack of calcium/i);
  });
  assert.doesNotMatch(wordsIn(lesson.steps.explore.tasks, 'vi'), /cơ trước|cơ sau|dễ gãy/i);
});

test('b8-movement: rule 91 on every figure and every state of the lab', function () {
  rule91Negatives();
  var figs = allSvgs(lesson.steps).filter(function (f) { return !/<image/.test(f[1]); });
  assert.ok(figs.length >= 13, 'figures ' + figs.length);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, name) { checkRule91Svg(paneSvg(w), name); });
});

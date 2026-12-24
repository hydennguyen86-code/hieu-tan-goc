/* b8-skin-temperature: kiểm thử bài Da và điều hoà thân nhiệt (NC-NEON-52): nội dung, thứ tự đọc, hình, trò chơi bằng sự kiện thật, luật 91. */
'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-skin-temperature';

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
/** Points along a path of M, L, H, V, Q, C, Z with absolute numbers (all these figures use): one list for each stroke piece. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQCZ]|[\d.\s,-])+$/, 'path command not measured: ' + d);
  var out = [], at = null, start = null;
  Array.from(d.matchAll(/([MLHVQCZ])([^MLHVQCZ]*)/g)).forEach(function (c) {
    var v = (c[2].match(/-?[\d.]+/g) || []).map(Number);
    if (c[1] === 'M') { at = start = v; return; }
    if (c[1] === 'Z') { out.push(segment(at, start)); at = start; return; }
    if (c[1] === 'H') { out.push(segment(at, [v[0], at[1]])); at = [v[0], at[1]]; return; }
    if (c[1] === 'V') { out.push(segment(at, [at[0], v[0]])); at = [at[0], v[0]]; return; }
    if (c[1] === 'L') { out.push(segment(at, v)); at = v; return; }
    var a = at, q = [];
    if (c[1] === 'C') {
      for (var j = 0; j <= 100; j++) { var s = j / 100, m = 1 - s; q.push([0, 1].map(function (k) { return m * m * m * a[k] + 3 * m * m * s * v[k] + 3 * m * s * s * v[2 + k] + s * s * s * v[4 + k]; })); }
      out.push(q); at = [v[4], v[5]]; return;
    }
    for (var i = 0; i <= 100; i++) { var u = i / 100; q.push([0, 1].map(function (k) { return (1 - u) * (1 - u) * a[k] + 2 * u * (1 - u) * v[k] + u * u * v[2 + k]; })); }
    out.push(q); at = [v[2], v[3]];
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
  function shift(top, tag) {
    var r = { k: top.k, x: top.x, y: top.y };
    Array.from((attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)).forEach(function (t) {
      var v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.k * v[0]; r.y += r.k * (v[1] || 0); }
      else if (t[1] === 'scale' && v.length === 1 && v[0] > 0) r.k *= v[0];
      else assert.fail(where + ': ' + t[0] + ' is not measured');
    });
    return r;
  }
  var shapes = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0 }], biId = 0, order = 0;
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
      var p = outline(tok[2], tok[3]).map(function (q) { return [t.x + t.k * q[0], t.y + t.k * q[1]]; });
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; }), fill = attr(tok[3], 'fill');
      shapes.push({ order: order, kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.k * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    var x = t.x + t.k * num(tok[4], 'x', 0), y = t.y + t.k * num(tok[4], 'y', 0), anchor = attr(tok[4], 'text-anchor') || 'start';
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
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:glucose|Hormone)(?![a-z])/g, ''))), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d/.test(t.txt), name + ': Vietnamese in EN');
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
  bad(svg('<path d="M180,20 C200,20 205,60 210,90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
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
      if (typeof v[k] === 'string' && v[k].indexOf('<svg') === 0 && v[k].indexOf('<image') < 0) figs.push([trail + '.' + k, v[k]]);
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
  env.ctx.document.head = env.ctx.document.createElement('head');
  env.ctx.document.getElementById = function () { return null; };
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
      assert.equal(b.length, 1, 'one button ' + JSON.stringify(data)); b[0].dispatch('click'); return b[0];
    },
    /** the only button with this data-role, clicked for real; a hidden one cannot be clicked */
    role: function (r) {
      var b = byTag('button').filter(function (x) { return x.getAttribute('data-role') === r; });
      assert.equal(b.length, 1, 'one button ' + r); assert.ok(shown(b[0]), r + ' is on the screen'); b[0].dispatch('click'); return b[0];
    },
    view: function (v) { return this.press({ value: v }); },
    svg: function () { return svgText(byTag('svg').filter(shown)[0]); },
    pressed: function () { return byTag('button').filter(function (b) { return shown(b) && b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.getAttribute('data-role') || b.getAttribute('data-value'); }); },
    says: function (lang) { return root.all(function (e) { return /^wk-(value|msg|readout|label)/.test(e.className) && shown(e); }).map(function (e) { return e.text(lang); }).join(' | '); }
  };
}
/** The drawing made of elements, written as SVG text so that the same rule 91 reader measures it. */
function svgText(e) {
  if (e.tag === '#text') return esc(e.own);
  var inner = esc(e.own) + e.html + e.children.map(svgText).join(''), open = '<' + e.tag + Object.keys(e.attrs).map(function (k) { return ' ' + k + '="' + esc(e.attrs[k]) + '"'; }).join('');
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
    if (b.getAttribute('data-role') === 'fire-signals') return;   // an action, not a mode
    assert.match(b.getAttribute('aria-pressed') || '', /^(true|false)$/, 'aria-pressed on "' + b.text('vi') + '"');
    assert.equal(b.parentNode.getAttribute('role'), 'group'); assert.match(b.parentNode.getAttribute('aria-label') || '', /\S \/ \S/, 'group name in both languages');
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
      var q = sc.q; if (!q || q.type === 'open' || q.type === 'order') return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + q.unit[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
      /* a name of one or two words is a leak only where it stands without any other option of the question; a word of the lesson's glossary is never one */
      var others = q.type === 'mcq' ? q.options.filter(function (o) { return !o.correct; }).map(function (o) { return plain(o.text[lang]); }) : [];
      function has(t) { return re ? re.test(t) : t.includes(ans) && !(ans.split(' ').length <= 2 && (others.some(function (o) { return t.includes(o); }) || lesson.terms.some(function (v) { return plain(v[lang]) === ans; }))); }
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
function checkSeenBefore(lesson, states, id, skipData) {
  assert.deepEqual(seenBefore(lesson, states, skipData), []);
  /* negative cases: a result in a widget line, the numbers of a question in the callout, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks.find(function (b) { return b.type === 'callout'; }).text = Q[id].prompt;
  if (new Set(numbersIn(Q[id].prompt.vi)).size >= 2) assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /: data /.test(m); }), 'negative: data shown in the callout');
  copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks[1].items[0].text = ans;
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
  assert.ok(lesson.steps.why.blocks.filter(function (b) { return b.type === 'chain'; }).flatMap(function (b) { return b.items; }).every(function (it) { return wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 28; }), 'chain lines <= 24 words');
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

var lesson = readLesson(), S = lesson.steps, Q = questions(lesson), blocks = S.why.blocks;
function count(svg, re) { return (svg.match(re) || []).length; }
function labels(svg) { return Array.from(svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)).map(function (m) { return m[1]; }); }
/** Every state of the lab: picture and words. */
function states() {
  var w = mount(), out = [];
  function add(n) { out.push({ name: n, svg: w.svg(), vi: w.says('vi') + ' | ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + svgWords(w.svg(), 'en') }); }
  add('start'); w.role('pred-constrict'); add('predicted'); w.role('env-hot'); add('hot, constrict'); w.role('pred-dilate'); add('hot, dilate'); w.role('env-cold'); add('cold');
  w.view('layers'); add('layers'); w.model.layerOrder().forEach(function (l) { w.role('layer-' + l); add(l); });
  w.view('care'); add('care'); w.role('care-clean'); add('clean'); w.role('care-dirty'); add('dirty');
  return out;
}
var ST = states();
function state(n) { return ST.find(function (s) { return s.name === n; }); }
var compare = blocks.find(function (b) { return b.type === 'figure' && b.id === 'b8-st-hot-cold-compare'; });

test('ids, kinds, places of the right options and block order', function () {
  assert.equal(load({ lessons: [ID] }).KL.validate.lesson(load({ lessons: [ID] }).KL.lessons[ID]).length, 0);
  assert.equal(lesson.version, 5);
  /* 11 blocks: the one long safety box of before is now two short ones (heatstroke, burns) */
  assert.deepEqual(blocks.map(function (b) { return b.question ? b.question.id : b.id || b.type; }),
    ['text', 'chain', 'b8-st-c1', 'chain', 'b8-st-hot-cold-compare', 'callout', 'b8-st-c2', 'b8-st-c3-model', 'chain', 'callout', 'callout']);
  assert.match(blocks[3].title.vi, /nóng và khi lạnh/);
  assert.equal(blocks[5].kind, 'myth');
  assert.deepEqual(S.practice.questions.map(function (q) { return q.id; }), ['b8-st-p1', 'b8-st-p2', 'b8-st-p3', 'b8-st-p7-humid', 'b8-st-p4', 'b8-st-p5', 'b8-st-p6']);
  assert.deepEqual(S.apply.questions.map(function (q) { return q.id; }), ['b8-st-a1', 'b8-st-a2', 'b8-st-a3', 'b8-st-a5-fan', 'b8-st-a4']);
  assert.equal(Q['b8-st-p7-humid'].kind, 'what-if');
  assert.equal(S.explore.widget, 'b8-skin-temperature/thermo-lab');
  assert.deepEqual(Q['b8-st-p1'].items.map(function (i) { return i.text.en; }), ['Epidermis', 'Dermis', 'Subcutaneous fat']);
  checkQuestions(lesson, { 'b8-st-c1': 1, 'b8-st-c2': 1, 'b8-st-c3-model': 0, 'b8-st-p2': 0, 'b8-st-p3': 1, 'b8-st-p7-humid': 0, 'b8-st-p4': 0, 'b8-st-p5': 0, 'b8-st-p6': 0,
    'b8-st-a1': 1, 'b8-st-a2': 0, 'b8-st-a3': 1, 'b8-st-a5-fan': 0, 'b8-st-a4': 0 });
  checkBalance(lesson);
});

test('both languages everywhere in the questions, no Vietnamese letters in EN', function () {
  function bi(x, where) {
    assert.ok(x && x.vi && x.vi.trim() && x.en && x.en.trim(), where); assert.ok(!VN.test(x.en), where + ': ' + x.en); assert.notEqual(x.vi, x.en, where);
  }
  Object.keys(Q).forEach(function (id) {
    var q = Q[id];
    bi(q.prompt, id); bi(q.explain, id + ' explain'); if (q.figure) bi(q.figure.alt, id + ' alt');
    (q.options || []).forEach(function (o, i) { bi(o.text, id + ' option ' + i); bi(o.feedback, id + ' feedback ' + i); });
  });
  bi(compare.alt, 'compare alt'); bi(compare.caption, 'compare caption');
});

test('heatstroke and burns: right action in the question, the boxes, the key point and the cards', function () {
  ['vi', 'en'].forEach(function (l) {
    var vi = l === 'vi', a1 = Q['b8-st-a1'], tips = blocks.filter(function (b) { return b.kind === 'tip'; }).map(function (b) { return b.text[l]; });
    assert.match(a1.prompt[l], vi ? /nóng ran, nói lẫn, đi loạng choạng/ : /burning hot, talks nonsense and staggers/);
    assert.doesNotMatch(a1.prompt[l] + JSON.stringify(a1.options) + a1.explain[l], /38 °C|35 °C/, 'a temperature alone is not the sign');
    assert.match(right(a1, l), /115/); assert.match(right(a1, l), vi ? /Gọi ngay người lớn.*làm mát/ : /Get an adult.*cooling/);
    assert.match(a1.options[0].feedback[l], vi ? /sặc/ : /choke/);
    [a1.explain[l], tips[0], S.review.cards.find(function (c) { return c.id === 'normal-temp'; }).back[l]].forEach(function (t) {
      assert.match(t, vi ? /rất nóng kèm/ : /[Vv]ery hot plus/); assert.match(t, vi ? /lẫn/ : /confusion/); assert.match(t, vi ? /co giật/ : /\bfit\b/); assert.match(t, vi ? /ngất/ : /faint/);
      assert.match(t, /115/); assert.match(t, vi ? /[Kk]hông cho người lơ mơ/ : /[Nn]o drinks|Never give drinks/);
    });
    [tips[1], Q['b8-st-p6'].explain[l], S.review.cards.find(function (c) { return c.id === 'clean-skin'; }).back[l]].forEach(function (t) {
      assert.match(t, /\b20\b/); assert.match(t, vi ? /người lớn/ : /adult/); assert.match(t, vi ? /[Kk]hông (?:chườm )?đá/ : /[Nn]o ice/); assert.match(t, vi ? /không (?:bôi )?kem đánh răng/ : /no toothpaste/);
    });
    assert.match(S.summary.keyPoints[3].text[l], /115/);
    assert.match(wordsIn(lesson, l), vi ? /Không đốt than trong phòng kín/ : /Never burn charcoal in a closed room/);
  });
});

test('no answer is printed before its question', function () {
  checkSeenBefore(lesson, ST, 'b8-st-p4');
  function words(f) { return [svgWords(f.svg, 'vi') + ' ' + f.alt.vi, svgWords(f.svg, 'en') + ' ' + f.alt.en].join(' '); }
  assert.doesNotMatch(words(S.hook.figure), /\bda\b|skin|mạch|vessel|mồ hôi|sweat/i, 'hook');
  assert.equal(count(S.hook.figure.svg, /class="(?:sweat-drop|capillary)"/g), 0);
  [['b8-st-c3-model', /bay hơi|evaporat/i], ['b8-st-p7-humid', /bay hơi|evaporat|oi bức|stuffy/i], ['b8-st-a2', /não|brain|lệnh|order|thần kinh|nerve/i], ['b8-st-a5-fan', /bay hơi|evaporat|32|mồ hôi|sweat/i]].forEach(function (p) {
    assert.doesNotMatch(words(Q[p[0]].figure), p[1], p[0]);
  });
  /* the order of p1 stands in no text of the why step or the summary */
  ['vi', 'en'].forEach(function (l) {
    var t = blocks.map(function (b) { return b.title ? b.title[l] + ' ' + b.items.map(function (i) { return i.text[l]; }).join(' / ') : ''; }).concat(S.summary.keyPoints.map(function (k) { return k.text[l]; })).join(' # ');
    assert.doesNotMatch(t, l === 'vi' ? /biểu bì, (?:lớp )?bì|từ ngoài vào trong/i : /epidermis, dermis|from outside in/i);
  });
  S.explore.tasks.forEach(function (t) { assert.doesNotMatch(t.text.vi + t.text.en, /dãn|co hẹp|widen|narrow|nhiều hơn|more/i); });
});

test('before the prediction and the first test the skin is neutral', function () {
  function neutral(s) {
    assert.match(s.svg, /class="capillary" data-state="normal"/);
    assert.equal(count(s.svg, /class="(?:sweat-drop|goosebump|heat-out)"/g), 0);
    assert.doesNotMatch(s.vi + s.en, /rộng ra và|đổ mồ hôi|38 °C[^,]*rộng|khớp|sweating|matches/);
  }
  neutral(state('start')); neutral(state('predicted'));
  assert.deepEqual(mount().pressed(), ['thermo']);
  assert.throws(function () { neutral(state('hot, dilate')); }, 'negative: a hot picture is not neutral');
  function width(n) { return Number(state(n).svg.match(/<path[^>]*class="capillary"[^>]*>/)[0].match(/stroke-width="([\d.]+)"/)[1]); }
  assert.ok(width('cold') < width('start') && width('start') < width('hot, dilate'));
});

test('bacteria: more and fewer, no percentages anywhere', function () {
  var M = mount().model;
  assert.ok(M.cleanliness('clean').bacteriaKilledPct > M.cleanliness('dirty').bacteriaKilledPct, 'model field kept');
  var all = wordsIn(lesson, 'vi') + wordsIn(lesson, 'en') + ST.map(function (s) { return s.vi + s.en; }).join();
  assert.doesNotMatch(all, /85|(?<!\d)5 ?%|phần trăm|percent/);
  var k = function (n) { return count(state(n).svg, /class="germ-killed"/g) - 1; }, a = function (n) { return count(state(n).svg, /class="germ-alive"/g) - 1; };   // minus the one in the key
  assert.equal(k('care'), 0); assert.ok(k('clean') > k('dirty') && k('dirty') > 0);
  ['care', 'clean', 'dirty'].forEach(function (n) { assert.equal(k(n) + a(n), 20); });
});

/** The hair muscle runs from the hair root to the top of the dermis on the side the hair leans to. */
function hairOk(svg) {
  var h = svg.match(/<path d="M([\d.]+),([\d.]+)[^"]*?([\d.]+),([\d.]+)"[^>]*class="hair"/).slice(1).map(Number);
  var m = svg.match(/<path d="M([\d.]+),([\d.]+)[^"]*?([\d.]+),([\d.]+)"[^>]*class="hair-muscle"/).slice(1).map(Number);
  assert.ok(Math.abs(m[0] - h[0]) < 10 && m[1] < h[1] && m[3] < m[1] && m[2] > m[0], 'muscle ' + m + ' hair ' + h);
}
test('hot | cold picture: same parts at the same height in both columns, drawn the right way round', function () {
  var svg = compare.svg, cols = svg.split('<g class="col" data-env=').slice(1);
  assert.equal(cols.length, 2);
  var hot = cols[0], cold = cols[1];
  assert.match(hot, /^"hot"/); assert.match(cold, /^"cold"/);
  function capW(c) { return +/stroke-width="([\d.]+)"[^>]*class="capillary"/.exec(c)[1]; }
  assert.ok(capW(hot) > capW(cold) * 2, 'hot capillary drawn much wider');
  assert.match(hot, /class="capillary" data-state="dilated"/); assert.match(cold, /class="capillary" data-state="constricted"/);
  assert.match(hot, /class="hair" data-state="relaxed"/); assert.match(cold, /class="hair" data-state="upright"/);
  assert.equal(count(cold, /class="goosebump"/g), 1); assert.equal(count(hot, /class="goosebump"/g), 0);
  assert.equal(count(hot, /class="sweat-drop"/g), 3); assert.equal(count(cold, /class="sweat-drop"/g), 0);
  assert.equal(count(hot, /class="heat-out"/g), 3); assert.equal(count(cold, /class="heat-out"/g), 1);
  function ys(c) { return [/d="M[\d.]+,(\d+)[^"]*"[^>]*class="capillary"/.exec(c)[1], /<circle class="gland" cx="[\d.]+" cy="([\d.]+)"/.exec(c)[1], /<ellipse cx="[\d.]+" cy="([\d.]+)"/.exec(c)[1]]; }
  assert.deepEqual(ys(hot), ys(cold));
  [hot, cold, state('hot, dilate').svg, state('cold').svg, state('start').svg].forEach(hairOk);
  assert.throws(function () { hairOk(hot.replace(/(<path d="M)([\d.]+)(,[\d.]+[^"]*"[^>]*class="hair-muscle")/, function (_, a, x, z) { return a + (Number(x) - 60) + z; })); }, 'negative: a floating muscle');
  var t = labels(svg);
  ['Nóng 38 °C', 'Hot, 38 °C', 'Lạnh 10 °C', 'Cold, 10 °C', 'Mạch dãn,', 'đổ mồ hôi', 'Wide vessels,', 'sweating', 'Mạch co,', 'nổi da gà', 'Narrow vessels,', 'goosebumps',
    'Toả nhiệt', 'More heat out', 'Giữ nhiệt', 'Save heat'].forEach(function (l) { assert.ok(t.includes(l), 'label ' + l); });
});

test('dry | damp picture: both 33 °C, the same sweat, only the vapour in the air differs', function () {
  var d = Q['b8-st-p7-humid'].figure.svg.split('<g class="day" data-air=').slice(1), dry = d[0], damp = d[1];
  assert.match(dry, /^"dry"/); assert.match(damp, /^"damp"/);
  assert.ok(/>33 °C</.test(dry) && />33 °C</.test(damp));
  assert.equal(count(dry, /class="vapour"/g), 3); assert.ok(count(damp, /class="vapour"/g) >= 20);
  assert.equal(count(dry, /class="sweat-drop"/g), 4); assert.equal(count(damp, /class="sweat-drop"/g), 4);
  assert.equal(count(dry + damp, /class="evap"/g), 0);
});

test('fan, two hands and sweat-gland pictures show the set-up and the question mark only', function () {
  var fan = Q['b8-st-a5-fan'].figure.svg;
  assert.equal(count(fan, /class="wind"/g), 3); assert.equal(count(fan, /class="blade"/g), 3);
  assert.equal(count(fan, /class="(?:sweat-drop|vapour-cloud|heat-out)"/g), 0);
  ['Phòng trống, quạt đang chạy', 'Empty room, fan running', '?'].forEach(function (l) { assert.ok(labels(fan).includes(l), l); });
  var h = Q['b8-st-c3-model'].figure.svg.split('<g class="hand" data-hand=').slice(1), open = h[0], wrapped = h[1];
  assert.match(open, /^"open"/); assert.match(wrapped, /^"wrapped"/);
  assert.match(open, /Tay 1/); assert.match(wrapped, /Tay 2/);
  [open, wrapped].forEach(function (x) { assert.match(x, />37 °C</); assert.equal(count(x, /class="sweat-drop"/g), 5, 'same water on both hands'); });
  assert.equal(count(open, /class="wrap"/g), 0); assert.equal(count(wrapped, /class="wrap"/g), 1);
  var glands = Q['b8-st-a2'].figure.svg;
  assert.equal(count(glands, /class="gland"/g), 3); assert.ok(labels(glands).includes('?'));
});

test('lab: every task is done by following its text, and by nothing less', function () {
  var w = mount();
  assert.deepEqual(w.calls, []);
  w.role('env-hot'); w.role('env-cold');
  assert.deepEqual(w.calls, [], 'no test before the prediction');
  assert.match(w.svg(), /data-state="normal"/); assert.match(w.says('vi'), /chọn một dự đoán ở khung trên trước/);
  w.role('pred-constrict'); w.role('pred-constrict');
  assert.deepEqual(w.calls, ['predict']);
  for (var i = 0; i < 4; i++) w.role('env-hot');
  assert.deepEqual(w.calls, ['predict'], 'one weather four times is not two');
  assert.match(w.says('vi'), /chưa khớp với hình lúc trời nóng/); assert.match(w.says('en'), /does not match the hot picture/);
  assert.deepEqual(w.pressed(), ['thermo', 'pred-constrict', 'env-hot']);
  w.role('env-cold');
  assert.deepEqual(w.calls, ['predict', 'thermo']);
  w.role('pred-dilate'); assert.match(w.says('vi'), /này khớp với hình lúc trời nóng/, 'true also while the cold picture is on');
  assert.notDeepEqual(w.model.LAYER_BUTTON_ORDER, [0, 1, 2], 'layer buttons are shuffled');
  w.view('layers');
  assert.deepEqual(w.pressed(), ['layers']);
  w.role('layer-fat'); w.role('layer-fat'); w.role('layer-fat'); w.role('layer-dermis');
  assert.equal(w.calls.length, 2, 'two layers are not three');
  w.role('layer-epidermis');
  assert.deepEqual(w.calls, ['predict', 'thermo', 'layers']);
  w.view('care');
  assert.deepEqual(w.pressed(), ['care']);
  w.role('care-clean'); w.role('care-clean');
  assert.equal(w.calls.length, 3);
  w.role('care-dirty');
  assert.deepEqual(w.calls, ['predict', 'thermo', 'layers', 'care']);
  var bad = mount(function (s) { return s.replace(/onclick:/g, 'onClick:'); });
  bad.role('pred-dilate'); assert.deepEqual(bad.calls, [], 'negative: camel-case event names register nothing');
});

test('lab controls keep their place, tell their state and have group names', function () {
  var w = mount();
  checkControls(w, function () { w.role('pred-dilate'); w.role('env-hot'); w.view('layers'); w.role('layer-fat'); w.view('care'); w.role('care-dirty'); });
  var bad = mount(function (s) { return s.replace("return h('div.wk-seg', {", "return h('div.st8-row', {"); });
  assert.throws(function () { checkControls(bad, function () {}); }, /CSS only inside/);
  bad = mount(function (s) { return s.replace("'aria-label': label.vi", "'aria-no': label.vi"); });
  assert.throws(function () { checkControls(bad, function () {}); }, /group name/);
});

test('rule 91 on every figure and every lab state, with negative cases', function () {
  rule91Negatives();
  var figs = allSvgs(S);
  assert.ok(figs.length >= 18, 'figures ' + figs.length);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  assert.equal(ST.length, 12);
  ST.forEach(function (s) { checkRule91Svg(s.svg, 'lab ' + s.name); });
});

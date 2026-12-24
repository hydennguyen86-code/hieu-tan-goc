/* b8-hormones: kiểm thử bài Hệ nội tiết ở người (NC-NEON-52): nội dung, thứ tự đọc, hình, trò chơi bằng sự kiện thật, luật 91. */
'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-hormones';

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

var lesson = readLesson(), S = lesson.steps, Q = questions(lesson);
function count(svg, re) { return (svg.match(re) || []).length; }
/** Every state of the lab as [name, svg, words]. */
function states() {
  var w = mount(), out = [];
  function add(n) { out.push({ name: n, svg: w.svg(), vi: w.says('vi') + ' | ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + svgWords(w.svg(), 'en') }); }
  add('start');
  w.role('pred-nerve'); add('predicted nerve'); w.role('fire-signals'); add('fired, nerve'); w.role('pred-hormone'); add('fired, hormone');
  w.view('glands'); add('glands'); w.model.glandIds().forEach(function (g) { w.role('gland-' + g); add(g); });
  w.view('glucose'); add('glucose'); w.role('glucose-high'); add('high'); w.role('glucose-low'); add('low');
  return out;
}
var ST = states();

test('ids, kinds, places of the right options and block order', function () {
  assert.deepEqual(load({ lessons: [ID] }).KL.validate.lesson(load({ lessons: [ID] }).KL.lessons[ID]).length, 0);
  assert.equal(lesson.version, 5);
  assert.deepEqual(S.practice.questions.map(function (q) { return q.id; }), ['b8-hm-p1', 'b8-hm-p2', 'b8-hm-whatif-calm-reading', 'b8-hm-p3', 'b8-hm-p4', 'b8-hm-p5', 'b8-hm-p6']);
  assert.deepEqual(S.apply.questions.map(function (q) { return q.id; }), ['b8-hm-a1', 'b8-hm-a2', 'b8-hm-a3', 'b8-hm-a4', 'b8-hm-apply-stage-adrenaline']);
  assert.deepEqual(S.why.blocks.map(function (b) { return b.type; }), ['text', 'chain', 'check', 'chain', 'callout', 'check', 'chain', 'callout']);
  assert.equal(Q['b8-hm-whatif-calm-reading'].kind, 'what-if');
  assert.equal(Q['b8-hm-apply-stage-adrenaline'].kind, 'real-world');
  checkQuestions(lesson, { 'b8-hm-c1': 1, 'b8-hm-c2': 1, 'b8-hm-p1': 1, 'b8-hm-p2': 1, 'b8-hm-whatif-calm-reading': 0, 'b8-hm-p3': 1, 'b8-hm-p4': 1, 'b8-hm-p5': 1, 'b8-hm-p6': 0,
    'b8-hm-a1': 1, 'b8-hm-a2': 1, 'b8-hm-a3': 0, 'b8-hm-a4': 0, 'b8-hm-apply-stage-adrenaline': 0 });
  assert.equal(right(Q['b8-hm-whatif-calm-reading'], 'en'), 'Adrenaline stays lower and the heart beats calmly and more slowly');
  assert.equal(right(Q['b8-hm-apply-stage-adrenaline'], 'en'), 'Adrenaline already in the bloodstream keeps acting for several minutes before fading');
  assert.equal(right(Q['b8-hm-p2'], 'en'), 'Muscles have glucose ready for energy');
  assert.equal(right(Q['b8-hm-p3'], 'vi'), 'Insulin');
  checkBalance(lesson);
});

test('goalkeeper: both times follow from the numbers of the question', function () {
  ['vi', 'en'].forEach(function (l) {
    var n = numbersIn(Q['b8-hm-p4'].prompt[l]);
    assert.deepEqual(n, [1, 50, 0.25]);
    assert.deepEqual(numbersIn(right(Q['b8-hm-p4'], l)), [n[0] / n[1], n[0] / n[2]]);
    assert.deepEqual(numbersIn(Q['b8-hm-p4'].options[2].text[l]), [n[1], n[2]], 'the wrong option mistakes speeds for times');
  });
  assert.equal(Q['b8-hm-p4'].figure, undefined, 'no photo of a hot mug beside a football question');
  assert.doesNotMatch(JSON.stringify(lesson), /hot-tea-mug|cốc trà/);
});

test('no answer is printed before its question', function () {
  checkSeenBefore(lesson, ST, 'b8-hm-p4');
  var hook = S.hook.figure;
  assert.match(svgWords(hook.svg, 'vi'), /\?/);
  ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(svgWords(hook.svg, l) + hook.alt[l], /máu|blood|hormone|nhanh|chậm|fast|slow/i, 'hook'); });
  var a2 = Q['b8-hm-a2'].figure;
  ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(svgWords(a2.svg, l) + a2.alt[l], /hormone|đưa|khắp|carr|everywhere/i, 'a2'); });
  assert.match(svgWords(a2.svg, 'en'), /\?/);
  ST.slice(0, 2).forEach(function (s) { assert.doesNotMatch(s.vi + s.en, /Rất nhanh|Chậm hơn|Very fast|Slower|khớp|match/, s.name); assert.equal(count(s.svg, /class="hormone-dot"/g), 0); });
  assert.doesNotMatch(ST.filter(function (s) { return /high|low|glucose/.test(s.name); }).map(function (s) { return s.svg + s.vi + s.en; }).join(), /insulin|glucagon/i, 'the glucose pane does not name the hormones');
  var pancreas = ST.find(function (s) { return s.name === 'pancreas'; }), adrenal = ST.find(function (s) { return s.name === 'adrenal'; });
  assert.doesNotMatch(pancreas.vi + pancreas.en, /tiêu hoá|digestive/i);
  assert.doesNotMatch(adrenal.vi + adrenal.en, /đường huyết|glucose|sugar|năng lượng|energy/i);
  S.explore.tasks.forEach(function (t) { assert.doesNotMatch(t.text.vi + t.text.en, /nhanh hơn|chậm hơn|faster|slower/i); });
});

test('health lines: no blame, no doses, doctors decide', function () {
  ['vi', 'en'].forEach(function (l) {
    var all = wordsIn(lesson, l);
    assert.doesNotMatch(all, l === 'vi' ? /\d+ (?:đơn vị|viên|liều)|tiêm insulin|vóc dáng|béo|gầy|không bao giờ khỏi/i : /\d+ (?:units|pills|doses)|inject|body shape|overweight|skinny/i);
    assert.match(all, l === 'vi' ? /không do ăn đồ ngọt và không phải lỗi của ai/ : /not caused by sweets and is nobody/);
    assert.match(Q['b8-hm-p6'].explain[l], l === 'vi' ? /đi khám/ : /check-up/);
  });
});

test('anatomy: glands where the body has them, hormone travels through the blood', function () {
  var w = mount(); w.view('glands');
  var svg = w.svg();
  function box(g) {
    var part = svg.match(new RegExp('<g class="gland" data-gland="' + g + '"[^>]*>(.*?)</g>'))[1], p = [];
    Array.from(part.matchAll(/<(path|circle)\b([^>]*)\/>/g)).forEach(function (m) { p = p.concat(outline(m[1], m[2])); });
    var x = p.map(function (q) { return q[0]; }), y = p.map(function (q) { return q[1]; });
    return { l: Math.min.apply(null, x), r: Math.max.apply(null, x), t: Math.min.apply(null, y), b: Math.max.apply(null, y) };
  }
  function shapeBox(cls) { var m = svg.match(new RegExp('<path ([^>]*class="' + cls + '"[^>]*)/>')), y = outline('path', m[1]).map(function (q) { return q[1]; }), x = outline('path', m[1]).map(function (q) { return q[0]; }); return { l: Math.min.apply(null, x), r: Math.max.apply(null, x), t: Math.min.apply(null, y), b: Math.max.apply(null, y) }; }
  var brain = svg.match(/<ellipse class="brain"([^>]*)\/>/)[1], base = num(brain, 'cy') + num(brain, 'ry');
  assert.ok(Math.abs(box('pituitary').t - base) <= 3, 'pituitary hangs at the base of the brain');
  assert.ok(box('thyroid').t > 114 && box('thyroid').b < 142, 'thyroid in the neck');
  var kidneys = Array.from(svg.matchAll(/<path ([^>]*class="kidney"[^>]*)\/>/g)).map(function (m) { return Math.min.apply(null, outline('path', m[1]).map(function (q) { return q[1]; })); });
  assert.equal(kidneys.length, 2);
  assert.ok(Math.abs(box('adrenal').b - Math.min.apply(null, kidneys)) <= 8, 'adrenals sit on top of the kidneys');
  var st = shapeBox('stomach'), pa = box('pancreas');
  assert.ok(st.l < pa.r && st.r > pa.l && st.t < pa.b && st.b > pa.t, 'stomach and pancreas overlap');
  assert.ok(svg.indexOf('class="stomach"') > svg.indexOf('data-gland="pancreas"'), 'the stomach is drawn in front of the pancreas');
  var D = w.model.draw;
  ['high', 'low'].forEach(function (k) {
    var g = D.glucoseSvg(k), v = g.match(/<rect class="vessel"([^>]*)\/>/)[1], top = num(v, 'y'), bot = top + num(v, 'height');
    var dots = Array.from(g.matchAll(/class="hormone-dot" cx="([\d.]+)" cy="([\d.]+)"/g)).map(function (m) { return [+m[1], +m[2]]; });
    assert.ok(dots.length >= 4 && dots.every(function (d) { return d[1] > top && d[1] < bot; }), k + ': hormone inside the vessel');
    function ends(cls) { var a = g.match(new RegExp('class="' + cls + '">\\s*<line([^>]*)/>')) || g.match(new RegExp('class="' + cls + '">.*?<path d="M([\\d.]+),([\\d.]+)[^"]*"')); assert.ok(a, cls); return a[2] ? null : [num(a[1], 'y1'), num(a[1], 'y2')]; }
    var h = ends('hormone-in');
    if (h) assert.ok(h[0] < top - 40 && h[1] <= top + 2 && h[1] > h[0], k + ': arrow from the pancreas into the blood');
    var li = ends(k === 'high' ? 'liver-in' : 'liver-out');
    if (li) assert.ok(k === 'high' ? li[1] < li[0] : li[1] > li[0], k + ': direction at the liver');
  });
  var n = function (k) { return count(D.glucoseSvg(k), /class="glucose"/g); };
  assert.ok(n('low') < n(null) && n(null) < n('high'), 'less, usual, more glucose');
});

test('calm-reading picture shows the two scenes and only asks', function () {
  var svg = Q['b8-hm-whatif-calm-reading'].figure.svg;
  assert.equal(count(svg, /class="kid kid-start"/g), 1);
  assert.equal(count(svg, /class="kid kid-read"/g), 1);
  assert.match(svg, />Adrenaline\? Nhịp tim\?</);
  assert.doesNotMatch(svg, /thấp|chậm|cao|nhanh|low|slow|high|fast/i);
});

test('heart-rate graph is an illustration with no numbers and a slow fall after sitting down', function () {
  var svg = Q['b8-hm-apply-stage-adrenaline'].figure.svg;
  assert.match(svg, /minh hoạ/);
  assert.doesNotMatch(svg.replace(/<[^>]*>/g, ' '), /\d/, 'no heart-rate numbers drawn');
  assert.doesNotMatch(svg, /adrenaline|hormone|thần kinh|nerve/i, 'the reason is not in the picture');
  var nums = svg.match(/class="hr-curve" d="([^"]+)"/)[1].match(/-?\d+(\.\d+)?/g).map(Number), ys = nums.filter(function (_, i) { return i % 2 === 1; });
  assert.equal(ys[ys.length - 1], ys[0], 'back to the resting level at the end');
  assert.ok(Math.min.apply(null, ys) < ys[0], 'rises on stage');
  assert.ok(nums[nums.length - 2] - 228 >= 120, 'falls back over a long stretch after sitting down');
});

test('lab: every task is done by following its text, and by nothing less', function () {
  var w = mount();
  assert.deepEqual(w.calls, []);
  assert.deepEqual(w.pressed(), ['compare'], 'nothing chosen at the start');
  w.role('fire-signals');
  assert.deepEqual(w.calls, [], 'sending before predicting does nothing');
  assert.match(w.says('vi'), /chọn một dự đoán ở khung trên trước/);
  w.role('pred-hormone'); w.role('pred-hormone');
  assert.deepEqual(w.calls, ['predict']);
  assert.match(w.says('vi'), /Đã ghi dự đoán/);
  w.role('fire-signals');
  assert.deepEqual(w.calls, ['predict', 'compare']);
  assert.match(w.says('vi'), /chưa khớp với mô hình/); assert.match(w.says('en'), /does not match the model/);
  w.role('pred-nerve'); assert.match(w.says('vi'), /này khớp với mô hình/);
  w.role('fire-signals'); w.role('fire-signals');
  assert.deepEqual(w.calls, ['predict', 'compare'], 'once each');
  w.view('glands');
  assert.deepEqual(w.pressed(), ['glands']);
  for (var i = 0; i < 6; i++) w.role('gland-thyroid');
  assert.deepEqual(w.calls, ['predict', 'compare'], 'one gland six times is not four glands');
  w.role('gland-pituitary'); w.role('gland-adrenal');
  assert.equal(w.calls.length, 2, 'three glands are not enough');
  w.role('gland-pancreas');
  assert.deepEqual(w.calls, ['predict', 'compare', 'glands']);
  assert.deepEqual(w.pressed(), ['glands', 'gland-pancreas']);
  w.view('glucose');
  assert.deepEqual(w.pressed(), ['glucose']);
  w.role('glucose-high'); w.role('glucose-high'); w.role('glucose-high');
  assert.equal(w.calls.length, 3, 'only one of the two moments');
  w.role('glucose-low');
  assert.deepEqual(w.calls, ['predict', 'compare', 'glands', 'glucose']);
  /* negative: with a camel-case event name the app's own h() registers nothing, and this test sees it */
  var bad = mount(function (s) { return s.replace(/onclick:/g, 'onClick:'); });
  bad.role('pred-nerve'); assert.deepEqual(bad.calls, []);
});

test('lab controls keep their place, tell their state and have group names', function () {
  var w = mount();
  checkControls(w, function () { w.role('pred-nerve'); w.role('fire-signals'); w.view('glands'); w.role('gland-gonads'); w.view('glucose'); w.role('glucose-low'); });
  var bad = mount(function (s) { return s.replace("return h('div.wk-seg', {", "return h('div.hm8-row', {"); });
  assert.throws(function () { checkControls(bad, function () {}); }, /CSS only inside/);
  bad = mount(function (s) { return s.replace("'aria-label': label.vi", "'aria-no': label.vi"); });
  assert.throws(function () { checkControls(bad, function () {}); }, /group name/);
});

test('rule 91 on every figure and every lab state, with negative cases', function () {
  rule91Negatives();
  var figs = allSvgs(S);
  assert.ok(figs.length >= 18, 'figures ' + figs.length);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  assert.equal(ST.length, 13);
  ST.forEach(function (s) { checkRule91Svg(s.svg, 'lab ' + s.name); });
});

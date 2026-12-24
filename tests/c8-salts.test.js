'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'c8-salts';
/* Substance names and the words acid, base are the same words in Vietnamese and English (SGK KHTN 8), so they may stand without a language class. */
var SAME_NAME = /^(?:(?:sodium|silver|calcium|barium|copper\(II\)|iron\(II\)|aluminium|zinc|carbon|sulfur|diphosphorus|nitrogen) (?:oxide|monoxide|dioxide|pentoxide|chloride|nitrate|sulfate|carbonate|phosphate)|(?:\+ )?(?:acid|base))$/i;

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
/** Points along a path of M, L, H, V, Q, Z with absolute numbers (all these figures use): one list for each stroke piece. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQZ]|[\d.\s,-])+$/, 'path command not measured: ' + d);
  var out = [], at = null, start = null;
  Array.from(d.matchAll(/([MLHVQZ])([^MLHVQZ]*)/g)).forEach(function (c) {
    var v = (c[2].match(/-?[\d.]+/g) || []).map(Number);
    if (c[1] === 'M') { at = start = v; return; }
    if (c[1] === 'Z') { out.push(segment(at, start)); at = start; return; }
    if (c[1] === 'H') { out.push(segment(at, [v[0], at[1]])); at = [v[0], at[1]]; return; }
    if (c[1] === 'V') { out.push(segment(at, [at[0], v[0]])); at = [at[0], v[0]]; return; }
    if (c[1] === 'L') { out.push(segment(at, v)); at = v; return; }
    var a = at, q = [];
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
  assert.doesNotMatch(svg, /NaN(?!O₃)|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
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
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:cm[²³]?|kg|m³|mol|bar)(?![a-z])/g, '')) && !SAME_NAME.test(t.txt)), name + ': no vi/en class');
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
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg(text(200, 56, '1,2 N')), /no vi\/en class/);
  bad(svg(pair(18, 65, 21, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 21, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 21, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  checkRule91Svg(svg(text(200, 56, 'NaNO₃')), 'pos'); bad(svg('<rect x="NaN" y="2" width="9" height="9"/>'), /broken or unmeasured/);
  checkRule91Svg(svg(text(200, 56, 'calcium oxide')), 'pos'); bad(svg(text(200, 56, 'basic oxide')), /no vi\/en class/);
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
    if (b.getAttribute('data-role') === 'next') { assert.equal(b.getAttribute('aria-pressed'), null); return; }   // goes on, has no pressed state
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
function seenBefore(lesson, states, skipData, listed) {   // skipData(scene, question): pairs whose shared numbers mean nothing; listed: questions whose options are the class names of the lesson
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      var q = sc.q; if (!q || q.type === 'open') return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + q.unit[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
      function has(t) { return re ? re.test(t) : t.includes(ans); }
      if (has(own)) bad.push(lang + ' ' + q.id + ' prints its own answer');
      list.slice(0, i).forEach(function (old) {
        var t = plain(old.text), nums = numbersIn(old.text), og = grams(old.text);
        if ((listed || []).includes(q.id)) { /* the options are names taught earlier; the decision is which one fits */ }
        else if (has(t)) bad.push(lang + ' ' + q.id + ': "' + ans + '" already in ' + old.name);
        else if (g.length >= 3 && g.filter(function (x) { return og.includes(x); }).length / g.length >= 0.6) bad.push(lang + ' ' + q.id + ': option copied from ' + old.name);
        if (!(skipData && skipData(old.name, q.id)) && given.length >= 2 && given.every(function (n) { return nums.includes(n); })) bad.push(lang + ' ' + q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
function checkSeenBefore(lesson, states, id, skipData, listed) {
  assert.deepEqual(seenBefore(lesson, states, skipData, listed), []);
  /* negative cases: a result in a widget line, the numbers of a question in the callout, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  questions(copy)[id].prompt = { vi: 'Lấy 987 g và 654 g', en: 'Take 987 g and 654 g' };
  copy.steps.why.blocks[1].text = questions(copy)[id].prompt;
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
  assert.ok(lesson.steps.why.blocks[0].items.every(function (it) { return wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 24; }), 'chain lines <= 24 words');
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
function gap(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
/** The arrow drawn with this class: a line and the head right after it. Tail, tip and whole length with the head. */
function arrowsOf(svg, cls) {
  return Array.from(svg.matchAll(new RegExp('<line class="' + cls + '"([^>]*)/><polygon points="([^" ]+)', 'g')), function (m) {
    var a = { x: num(m[1], 'x1'), y: num(m[1], 'y1') }, b = P(m[2].split(',').map(Number)), e = { x: num(m[1], 'x2'), y: num(m[1], 'y2') };
    near(gap(a, e) + gap(e, b), gap(a, b), 0.1, cls + ' head in line with its shaft');
    return { tail: a, tip: b, len: gap(a, b) };
  });
}
function one(svg, cls) { var a = arrowsOf(svg, cls); assert.equal(a.length, 1, 'one arrow ' + cls); return a[0]; }
/** The element with this class, as an attribute string. */
function byClass(svg, cls) { var m = svg.match(new RegExp('<\\w+ class="' + cls + '"([^>]*)/>')); assert.ok(m, 'element .' + cls); return m[1]; }

/* ================= Chemistry: atoms on both sides of every equation written anywhere in the lesson ================= */
var SUBS = '₀₁₂₃₄₅₆₇₈₉';
function subNumber(s) { return s ? Number(Array.from(s, function (c) { return SUBS.indexOf(c); }).join('')) : 1; }
function atomsOf(formula) {
  var st = [{}];
  assert.match(formula, /^(?:[A-Z][a-z]?|[()]|[₀-₉])+$/, 'formula ' + formula);
  Array.from(formula.matchAll(/([A-Z][a-z]?)([₀-₉]*)|(\()|\)([₀-₉]*)/g)).forEach(function (m) {
    var top = st[st.length - 1];
    if (m[3]) st.push({});
    else if (m[1]) top[m[1]] = (top[m[1]] || 0) + subNumber(m[2]);
    else { var g = st.pop(), up = st[st.length - 1]; Object.keys(g).forEach(function (k) { up[k] = (up[k] || 0) + g[k] * subNumber(m[4]); }); }
  });
  return st[0];
}
function sideAtoms(side) {
  var all = {};
  side.split('+').forEach(function (t) {
    var m = t.replace(/[↓↑]/g, '').trim().match(/^(\d*)(.+)$/), a = atomsOf(m[2]);
    Object.keys(a).forEach(function (k) { all[k] = (all[k] || 0) + a[k] * Number(m[1] || 1); });
  });
  return all;
}
function balanced(eq) {
  var s = eq.split('→').map(sideAtoms), k = Object.keys(s[0]).sort();
  return k.join() === Object.keys(s[1]).sort().join() && k.every(function (e) { return s[0][e] === s[1][e]; });
}
function equationsIn(text) {
  var F = '\\d*(?:[A-Z][a-z]?[₀-₉]*|\\((?:[A-Z][a-z]?[₀-₉]*)+\\)[₀-₉]*)+[↓↑]?', side = F + '(?: \\+ ' + F + ')*';
  return text.match(new RegExp(side + ' → ' + side, 'g')) || [];
}
/** Every equation in the lesson and in the widget lines is balanced, except the options meant to be wrong. */
function checkEquations(lesson, states, wrong) {
  var all = Array.from(new Set(['vi', 'en'].flatMap(function (l) { return equationsIn(wordsIn(lesson.steps, l) + ' · ' + states.map(function (s) { return s[l]; }).join(' · ')); })));
  assert.deepEqual(all.filter(function (e) { return !balanced(e); }).sort(), wrong.slice().sort(), 'unbalanced equations');
  return all;
}

/* ================= c8-salts ================= */
var CAT = { Na: ['Na⁺', 1], Ag: ['Ag⁺', 1], Ca: ['Ca²⁺', 2], Ba: ['Ba²⁺', 2], Cu: ['Cu²⁺', 2], Fe2: ['Fe²⁺', 2], Al: ['Al³⁺', 3] };
var AN = { Cl: ['−Cl', 1], NO3: ['−NO₃', 1], SO4: ['=SO₄', 2], CO3: ['=CO₃', 2], PO4: ['≡PO₄', 3] };
/* Bảng 11.3 (SGK KHTN 8 KNTT, tr. 49), columns Na Ag Ca Ba Cu Fe(II) Al */
var TABLE = { Cl: 't k t t t t t', NO3: 't t t t t t t', SO4: 't i i k t t t', CO3: 't k k k - k -', PO4: 't k k k k k k' };
var TASK = { 'Ca:CO3': 't-agcl', 'Ca:SO4': 't-baso4', 'Na:CO3': 't-naco3' };
function code(c, a) { return TABLE[a].split(' ')[Object.keys(CAT).indexOf(c)]; }
/** Every state a pupil can reach: the opening state and all 35 pairs. */
function eachState(visit) {
  visit(mount(), 'Cu', 'Cl');
  Object.keys(CAT).forEach(function (c) { Object.keys(AN).forEach(function (a) { var w = mount(); w.press({ value: c }); w.press({ value: a }); visit(w, c, a); }); });
}
function widgetWords() {
  var out = [];
  eachState(function (w) { out.push({ vi: w.says('vi') + ' · ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + svgWords(w.svg(), 'en') }); });
  return out;
}

test('c8-salts/salt-builder: formula, name, Bảng 11.3 solubility & tasksDone', function () {
  var M = mount().model;
  [['Na', 'Cl', 'NaCl'], ['Ca', 'Cl', 'CaCl₂'], ['Ba', 'SO4', 'BaSO₄'], ['Al', 'SO4', 'Al₂(SO₄)₃'], ['Al', 'PO4', 'AlPO₄'], ['Ca', 'PO4', 'Ca₃(PO₄)₂'], ['Fe2', 'NO3', 'Fe(NO₃)₂']].forEach(function (x) { assert.equal(M.formula(x[0], x[1]), x[2]); });
  assert.equal(M.name('Na', 'Cl').vi, 'Sodium chloride');
  assert.equal(M.name('Fe2', 'SO4').vi, 'Iron(II) sulfate');
  assert.deepEqual(Array.from(M.CATIONS, function (c) { return [c.id, c.ion, c.val]; }), Object.keys(CAT).map(function (k) { return [k, CAT[k][0], CAT[k][1]]; }));
  assert.deepEqual(Array.from(M.ANIONS, function (a) { return [a.id, a.rad, a.val]; }), Object.keys(AN).map(function (k) { return [k, AN[k][0], AN[k][1]]; }));
  Object.keys(CAT).forEach(function (c) { Object.keys(AN).forEach(function (a) {
    assert.equal(M.soluble(c, a), code(c, a), c + ' ' + a);
    /* valence rule: metal atoms x valence = radicals x valence, in lowest terms */
    var at = atomsOf(M.formula(c, a)), nc = at[c === 'Fe2' ? 'Fe' : c], na = at[{ Cl: 'Cl', NO3: 'N', SO4: 'S', CO3: 'C', PO4: 'P' }[a]];
    assert.equal(nc * CAT[c][1], na * AN[a][1], M.formula(c, a)); assert.ok(nc === 1 || na === 1 || (nc % na && na % nc), 'lowest terms');
  }); });
  assert.deepEqual(Array.from(Object.keys(M.tasksDone({ seen: { 'Ca:CO3': true, 'Ca:SO4': true, 'Na:CO3': true } }))).sort(), ['t-agcl', 't-baso4', 't-naco3']);
  assert.deepEqual(Object.keys(M.tasksDone({ seen: {} })), []);
});

test('c8-salts/salt-builder: real click events; each task by its text, no other pair ticks it', function () {
  var tasks = readLesson().steps.explore.tasks;
  assert.deepEqual(tasks.map(function (t) { return [t.id, t.auto]; }), [['t-agcl', true], ['t-baso4', true], ['t-naco3', true]]);
  tasks.forEach(function (t) {
    /* the pair is read from the text; the text prints neither the formula of the salt nor whether it dissolves */
    ['vi', 'en'].forEach(function (l) {
      var c = Object.keys(CAT).filter(function (k) { return t.text[l].includes(CAT[k][0]); }), a = Object.keys(AN).filter(function (k) { return t.text[l].includes(AN[k][0]); });
      assert.equal(c.length, 1); assert.equal(a.length, 1); assert.equal(TASK[c[0] + ':' + a[0]], t.id);
      assert.ok(!t.text[l].includes(mount().model.formula(c[0], a[0])));
      assert.doesNotMatch(t.text[l], /không tan(?! )|ít tan|tan tốt|insoluble|slightly|\([tik]\)/i);
    });
  });
  assert.deepEqual(mount().calls, [], 'nothing done when it opens'); assert.equal(mount().buttons().length, 12);
  assert.deepEqual(mount().root.all(function (e) { return e.getAttribute && e.getAttribute('role') === 'group'; }).map(function (e) { return e.getAttribute('aria-label'); }), ['Chọn ion kim loại', 'Chọn gốc acid']);
  Object.keys(CAT).forEach(function (c) { Object.keys(AN).forEach(function (a) {
    if (c === 'Cu') return;
    var w = mount(); w.press({ value: c }); assert.deepEqual(w.calls, []);
    assert.equal(w.press({ value: a }).getAttribute('aria-pressed'), 'true');
    assert.deepEqual(w.calls, TASK[c + ':' + a] ? [TASK[c + ':' + a]] : [], c + ' ' + a);
    assert.equal(w.buttons().filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).length, 2);
  }); });
  /* one row after the other, in either order: no task */
  [[CAT, AN], [AN, CAT]].forEach(function (rows) { var w = mount(); rows.forEach(function (r) { Object.keys(r).forEach(function (k) { w.press({ value: k }); }); }); assert.deepEqual(w.calls, []); });
  /* the tasks in their order, then again: reported once each */
  var s = mount(); ['Ca', 'CO3', 'SO4', 'CO3', 'Na', 'Na', 'Ca', 'SO4'].forEach(function (k) { s.press({ value: k }); });
  assert.deepEqual(s.calls, ['t-agcl', 't-baso4', 't-naco3']);
  var c = mount(); checkControls(c, function () { Object.keys(CAT).forEach(function (k) { c.press({ value: k }); Object.keys(AN).forEach(function (a) { c.press({ value: a }); }); }); });
  var broken = mount(function (t) { return t.replace(/\bonclick:/g, 'onClick:'); }); broken.press({ value: 'Ca' }); broken.press({ value: 'CO3' }); assert.deepEqual(broken.calls, []);
  /* negative: opened on Na⁺, trying the radicals in turn would tick a task by accident */
  var old = mount(function (t) { return t.replace("catId: 'Cu'", "catId: 'Na'"); }); Object.keys(AN).forEach(function (k) { old.press({ value: k }); }); assert.deepEqual(old.calls, ['t-naco3']);
});

test('c8-salts/salt-builder: words, card and beaker agree with Bảng 11.3 for every pair', function () {
  var WORDS = { t: ['Tan tốt (t)', 'Soluble (t)', 'Tan tốt (t)', 'Soluble (t)'], i: ['Ít tan (i)', 'Slightly soluble (i)', 'Ít tan (i)', 'Slightly (i)'], k: ['Không tan (k)', 'Insoluble (k)', 'Không tan (k)', 'Insoluble (k)'], '-': ['không tồn tại hoặc bị nước phân huỷ (−)', 'does not exist or decomposes in water (−)', 'Không có (−)', 'None (−)'] };
  eachState(function (w, c, a) {
    var k = code(c, a), M = w.model, f = M.formula(c, a), svg = w.svg(), X = WORDS[k];
    assert.ok(w.says('vi').includes('Công thức: ' + f + ' (' + M.name(c, a).vi + '). Bảng 11.3: ' + X[0] + '.'), w.says('vi'));
    assert.ok(w.says('en').includes('Formula: ' + f + ' (' + M.name(c, a).en + '). Table 11.3: ' + X[1] + '.'));
    assert.ok(svg.includes('>' + X[2] + '<') && svg.includes('>' + X[3] + '<')); assert.equal(svg.split('>' + f + '<').length, 3);
    var solid = (svg.match(/<ellipse[^>]*fill="([^"]+)"/) || [])[1];
    assert.equal(!!solid, k === 'k' || k === 'i', f + ' solid at the bottom'); assert.equal(svg.includes('>?<'), k === '-');
    if (k === 'k') assert.equal(solid, f === 'Cu₃(PO₄)₂' ? '#38bdf8' : f === 'Ag₃PO₄' ? '#fde047' : '#ffffff', f);
    if (k === 't') assert.ok(svg.includes(c === 'Cu' ? '#38bdf8' : c === 'Fe2' ? '#bbf7d0' : '#bae6fd'), f + ' colour of the solution');
  });
});

test('c8-salts lesson: schema, version 2, correct choices at their place, options balanced, true facts', function () {
  var env = load({ lessons: [ID] }), L = readLesson(), M = mount().model, S = L.steps, Q;
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []);
  assert.equal(L.version, 2);
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options[0].text.en, 'A metal ion or the ammonium ion NH₄⁺');
  var expected = { 'c8sa-chk1': 'Mg(NO₃)₂', 'c8sa-p1': 'Most of the CaSO₄ settles', 'c8sa-p2': 'X is more reactive than Ag but less than Zn', 'c8sa-p3': 'The mixture stays clear', 'c8sa-a1': 'AgNO₃ solution', 'c8sa-a2': 'Sample A may contain a carbonate' };
  var places = {}; Object.keys(expected).forEach(function (id) { places[id] = 0; });
  Q = checkQuestions(L, places); assert.deepEqual(Object.keys(Q), ['c8sa-chk1', 'c8sa-p1', 'c8sa-p2', 'c8sa-p3', 'c8sa-p4', 'c8sa-a1', 'c8sa-a2', 'c8sa-a3']); checkBalance(L);
  Object.keys(expected).forEach(function (id) { assert.equal(right(Q[id], 'en'), expected[id], id); });

  /* crystal: 3 Na⁺ and 3 Cl⁻, neighbours in a row and in a column always differ */
  var hook = S.hook.figure.svg, ions = Array.from(hook.matchAll(/<g class="ion-(na|cl)"><circle cx="(\d+)" cy="(\d+)"/g), function (m) { return { k: m[1], x: +m[2], y: +m[3] }; });
  assert.equal(ions.filter(function (i) { return i.k === 'na'; }).length, 3); assert.equal(ions.filter(function (i) { return i.k === 'cl'; }).length, 3);
  var pairs = 0; ions.forEach(function (a) { ions.forEach(function (b) { if (gap(a, b) === 58) { pairs++; assert.notEqual(a.k, b.k); } }); }); assert.equal(pairs, 14, '7 pairs of neighbours');

  /* chk1: 1 x II = 2 x I, the two wrong formulas break the rule */
  assert.deepEqual(Q['c8sa-chk1'].options.map(function (o) { var a = atomsOf(o.text.vi); return a.Mg * 2 === a.N * 1; }), [true, false, false]);
  assert.match(Q['c8sa-chk1'].explain.vi, /Theo quy tắc gọi tên SGK KHTN 8/); assert.match(Q['c8sa-chk1'].explain.en, /naming rule in the Grade 8 Science textbook/);
  /* p1: less than 1 g of 5 g dissolves in 100 g of water, so more than 4 g is left; CaSO₄ has the code i */
  ['vi', 'en'].forEach(function (l) { var n = numbersIn(Q['c8sa-p1'].prompt[l]); assert.deepEqual(n, [4, 100, 1, 5, 100]); assert.ok(right(Q['c8sa-p1'], l)); assert.match(Q['c8sa-p1'].options[0].feedback[l], new RegExp((l === 'vi' ? 'hơn ' : 'more than ') + (n[3] - n[2]) + ' g')); });
  assert.equal(M.soluble('Ca', 'SO4'), 'i'); assert.equal(Q['c8sa-p1'].kind, 'connect'); assert.doesNotMatch(Q['c8sa-p1'].figure.svg, /ellipse|BaSO₄|[Ll]ắng|settle/);
  /* p2: Zn > Cu > Ag; the metal X that moves Ag but not Zn lies between them, and only option 0 says so */
  var order = ['Zn', 'Fe', 'Cu', 'Ag'], X = order.filter(function (m) { return m !== 'Zn' && order.indexOf(m) < order.indexOf('Ag') && order.indexOf(m) > order.indexOf('Zn'); }); assert.deepEqual(X, ['Fe', 'Cu']);
  assert.match(Q['c8sa-p2'].prompt.vi, /khác Zn, không tác dụng với nước/); assert.match(Q['c8sa-p2'].prompt.en, /not Zn, no reaction with water/); assert.match(right(Q['c8sa-p2'], 'vi'), /mạnh hơn Ag nhưng yếu hơn Zn/);
  /* p3: NaNO₃ dissolves; every K⁺ and nitrate salt too (key point 2) */
  assert.equal(M.soluble('Na', 'NO3'), 't'); assert.equal(M.soluble('Na', 'Cl'), 't'); assert.match(S.summary.keyPoints[1].text.vi, /Mọi muối NO₃⁻, Na⁺, K⁺ đều tan/); assert.match(S.summary.keyPoints[1].text.en, /many carbonates/);
  /* p4: the answer stays 12 and the reminder does not print the sum */
  assert.equal(Q['c8sa-p4'].answer, 12); assert.equal(atomsOf('Al₂(SO₄)₃').O, 12); assert.doesNotMatch(Q['c8sa-p4'].wrongFeedback.vi + Q['c8sa-p4'].wrongFeedback.en, /×|12|\b4\b/);
  /* a1: only AgNO₃ gives a solid, and only with NaCl */
  assert.equal(M.soluble('Ag', 'Cl'), 'k'); assert.equal(M.soluble('Ag', 'NO3'), 't'); assert.equal(M.soluble('Ba', 'Cl'), 't'); assert.equal(M.soluble('Na', 'NO3'), 't');
  /* a2: a conclusion no stronger than the test */
  assert.match(right(Q['c8sa-a2'], 'vi'), /có thể/); assert.match(right(Q['c8sa-a2'], 'en'), /may/);
  /* a3: two ways, each balanced; copper metal with dilute acid is not one of them */
  assert.equal(Q['c8sa-a3'].points.length, 2);
  var ways = equationsIn(Q['c8sa-a3'].points.map(function (p) { return p.vi; }).join(' · ')); assert.deepEqual(ways, ['CuO + H₂SO₄ → CuSO₄ + H₂O', 'Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O']);
  assert.doesNotMatch(JSON.stringify(Q['c8sa-a3']), /CuCO₃/, 'Bảng 11.3 has no CuCO₃');
  assert.match(Q['c8sa-a3'].explain.vi, /Đồng kim loại \(Cu\) không tác dụng với H₂SO₄ loãng/);

  var all = checkEquations(L, widgetWords(), []);
  ['Fe + CuSO₄ → FeSO₄ + Cu', 'NaCl + AgNO₃ → AgCl↓ + NaNO₃', 'CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O'].forEach(function (e) { assert.ok(all.includes(e), e); });
  assert.ok(svgWords(S.why.blocks[0].items[0].svg, 'vi').includes('Fe + CuSO₄ → FeSO₄ + Cu'));
  assert.throws(function () { checkEquations(L, [{ vi: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + NaCl', en: '' }], []); }, /unbalanced/);
});

test('c8-salts lesson: arrows of the relation map, safety, links', function () {
  var L = readLesson(), S = L.steps, Q = questions(L), rel = S.why.blocks[0].items[1].svg;
  /* four arrows, each ends next to the salt box and starts at its own box */
  var ar = Array.from(rel.matchAll(/<path d="M(\d+),(\d+) L(\d+),(\d+) M/g), function (m) { return m.slice(1).map(Number); });
  assert.deepEqual(ar, [[118, 76, 148, 106], [282, 76, 252, 106], [118, 204, 148, 172], [282, 204, 252, 172]]);
  assert.equal((rel.match(/>\+ acid</g) || []).length, 2); assert.equal((rel.match(/>\+ base</g) || []).length, 2);
  var warn = S.why.blocks.filter(function (b) { return b.kind === 'warning'; }); assert.equal(warn.length, 1); warn = warn[0].text;
  [/CuSO₄, AgNO₃, BaCl₂ đều độc hoặc gây bỏng/, /chỉ thầy cô thao tác/, /đeo kính, găng tay/, /Không chạm tay, không nếm hoá chất/, /lọ mất nhãn: không mở, báo thầy cô/].forEach(function (re) { assert.match(warn.vi, re); });
  [/toxic or burn skin/, /only teachers handle them/, /goggles and gloves/, /Never touch or taste/, /leave it closed and tell the teacher/].forEach(function (re) { assert.match(warn.en, re); });
  S.why.blocks.filter(function (b) { return b.type === 'callout'; }).forEach(function (b) { assert.ok(wordCount(b.text.vi) <= 45 && wordCount(b.text.en) <= 45, wordCount(b.text.vi) + '/' + wordCount(b.text.en)); });
  var myth = S.why.blocks.find(function (b) { return b.kind === 'myth'; }).text; assert.match(myth.vi, /không phản ứng với nước/); assert.match(myth.en, /must not react with water/); assert.doesNotMatch(myth.vi, /Ag|Zn/, 'c8sa-p2 is about Ag and Zn');
  assert.match(Q['c8sa-a1'].explain.vi, /Chỉ thầy cô thử hoá chất mất nhãn; không bao giờ nếm hay ngửi/); assert.match(Q['c8sa-a1'].explain.en, /Only a teacher tests unlabelled chemicals; never taste or sniff/);
  assert.match(Q['c8sa-a2'].explain.vi, /đeo kính và găng tay/); assert.match(Q['c8sa-a3'].prompt.vi, /^Viết trên giấy/); assert.match(Q['c8sa-a3'].explain.vi, /chỉ thầy cô điều chế/);
  ['c8-acids-bases', 'c8-oxides', 'c8-solutions'].forEach(function (id) { assert.ok(S.summary.links.some(function (x) { return x.lesson === id; }), id); });
});

test('c8-salts reading order: no result, number set or right option was seen before its question', function () {
  checkSeenBefore(readLesson(), widgetWords(), 'c8sa-p2');
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 5);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, c, a) { checkRule91Svg(w.svg(), 'widget ' + c + ' ' + a); });
});

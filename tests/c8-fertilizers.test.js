'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'c8-fertilizers';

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
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:cm[²³]?|kg|m³|mol|bar)(?![a-z])/g, ''))), name + ': no vi/en class');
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
      var q = sc.q; if (!q || q.type === 'open') return;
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


var BLENDS = ['12-12-17', '6-12-24', '16-16-8'], MASSES = [25, 50];
function blend(w, id) { w.press({ value: id }); }
function claim(w) { w.press({ role: 'claim' }); }
/** Every blend with every mass, before a claim, after a wrong one and after the right one. */
function eachState(visit) {
  var fresh = mount(); visit(fresh, '12-12-17', 50, 'open');
  ['open', 'wrong', 'right'].forEach(function (how) {
    BLENDS.forEach(function (id) {
      MASSES.forEach(function (m) {
        var w = mount();
        if (how === 'wrong') { blend(w, '16-16-8'); claim(w); }
        if (how === 'right') { blend(w, '6-12-24'); claim(w); }
        blend(w, id); w.press({ value: String(m) }); visit(w, id, m, how);
      });
    });
  });
}
function states() {
  var out = [];
  eachState(function (w) { out.push({ vi: w.says('vi') + ' | ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + svgWords(w.svg(), 'en') }); });
  return out;
}
/** c8fe-p4 asks for 50 kg x 20%: neither the share nor the result may be seen in the widget. */
function noAnswerOfP4(list) {
  list.forEach(function (s) { ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(s[l], /(?<![\d.,])10(?:[.,]0)? ?kg|(?<![\d.,])20 ?%/, 'the widget shows the answer of c8fe-p4: ' + s[l]); }); });
}

test('rule 91: every figure and every widget state, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 9);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, id, m, how) { checkRule91Svg(w.svg(), id + ' ' + m + ' ' + how); });
});

test('nutrientKg, bagBreakdown and tasksDone', function () {
  var M = mount().model;
  assert.equal(M.nutrientKg(50, 16), 8); assert.equal(M.nutrientKg(50, 8), 4); assert.equal(M.nutrientKg(50, 20), 10); assert.equal(M.nutrientKg(25, 16), 4);
  assert.equal(M.nutrientKg(20, 25), 5); assert.equal(M.nutrientKg(40, 15), 6);
  function parts() { return JSON.parse(JSON.stringify(M.bagBreakdown.apply(null, arguments))); }
  assert.deepEqual(parts(50, 16, 16, 8), { nKg: 8, pKg: 8, kKg: 4, otherKg: 30 });
  assert.deepEqual(parts(50, 20, 20, 15), { nKg: 10, pKg: 10, kKg: 7.5, otherKg: 22.5 });
  assert.deepEqual(parts(50, 12, 12, 17), { nKg: 6, pKg: 6, kKg: 8.5, otherKg: 29.5 });
  assert.deepEqual(parts(25, 6, 12, 24), { nKg: 1.5, pKg: 3, kKg: 6, otherKg: 14.5 });
  assert.deepEqual(Array.from(M.PRESETS, function (p) { return p.id; }), BLENDS);
  M.PRESETS.forEach(function (p) { assert.equal(p.id, [p.n, p.p, p.k].join('-')); });
  function done(s) { return Object.keys(M.tasksDone(s)).sort(); }
  assert.deepEqual(done({ seen: { '16-16-8:50': true, '16-16-8:25': true }, claimed: '6-12-24' }), ['t-16168', 't-25kg', 't-highk']);
  assert.deepEqual(done({ seen: { '16-16-8:25': true, '6-12-24:50': true }, claimed: '16-16-8' }), []);
  assert.deepEqual(done({}), []); assert.deepEqual(done(null), []);
});

test('no widget state shows 20% or 10 kg', function () {
  var M = mount().model;
  M.PRESETS.forEach(function (p) { MASSES.forEach(function (m) { var b = M.bagBreakdown(m, p.n, p.p, p.k); [b.nKg, b.pKg, b.kKg].forEach(function (v) { assert.notEqual(v, 10); }); }); });
  noAnswerOfP4(states());
  var old = mount(function (s) { return s.replace(/6-12-24/g, '15-5-20').replace('n: 6, p: 12, k: 24', 'n: 15, p: 5, k: 20'); }); blend(old, '15-5-20');
  assert.throws(function () { noAnswerOfP4([{ vi: old.says('vi') + svgWords(old.svg(), 'vi'), en: '' }]); }, /answer of c8fe-p4/);
});

test('real events: each task only when its text is followed', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['t-16168', 't-highk', 't-25kg']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], 'nothing done on opening'); assert.equal(w.buttons().length, 6);
  blend(w, '12-12-17'); w.press({ value: '50' }); assert.deepEqual(w.calls, []);
  /* played by the texts */
  blend(w, '16-16-8'); blend(w, '16-16-8'); assert.deepEqual(w.calls, ['t-16168']);
  blend(w, '6-12-24'); assert.deepEqual(w.calls, ['t-16168'], 'opening the bag is not yet an answer');
  claim(w); claim(w); assert.deepEqual(w.calls, ['t-16168', 't-highk']);
  w.press({ value: '25' }); assert.deepEqual(w.calls, ['t-16168', 't-highk', 't-25kg']);
  assert.match(w.says('vi'), /17%, 24%, 8%/);
  BLENDS.forEach(function (b) { blend(w, b); claim(w); }); assert.equal(w.calls.length, 3, 'each task is reported once');
  /* 16-16-8 in a 25 kg bag is not the bag of the first task, and it was never seen at 50 kg */
  w = mount(); w.press({ value: '25' }); assert.deepEqual(w.calls, ['t-25kg'], '12-12-17 was on show at 50 kg');
  blend(w, '16-16-8'); assert.deepEqual(w.calls, ['t-25kg']); w.press({ value: '50' }); assert.deepEqual(w.calls, ['t-25kg', 't-16168']);
  w = mount(); blend(w, '6-12-24'); assert.deepEqual(w.calls, []);
  /* a wrong claim: guessing on does not help until all three bags were opened again */
  w = mount(); claim(w); assert.match(w.says('vi'), /Chưa phải/); assert.deepEqual(w.calls, []);
  blend(w, '6-12-24'); claim(w); assert.deepEqual(w.calls, []); assert.match(w.says('en'), /Open all three bags again/);
  blend(w, '16-16-8'); blend(w, '12-12-17'); assert.equal(w.press({ value: '12-12-17' }).getAttribute('aria-pressed'), 'true');
  assert.match(w.says('vi'), /rồi bấm nút xác nhận/); blend(w, '6-12-24'); claim(w); assert.deepEqual(w.calls, ['t-16168', 't-highk']);
  /* pressing all buttons in turn, forwards or backwards, again and again, never finds the richest bag */
  [1, -1].forEach(function (dir) {
    var m = mount(), b = m.buttons(); if (dir < 0) b = b.slice().reverse();
    for (var i = 0; i < 4; i++) b.forEach(function (x) { x.dispatch('click'); });
    assert.equal(m.calls.includes('t-highk'), false, 'in turn ' + dir);
  });
  var broken = mount(function (s) { return s.replace(/\bonclick:/g, 'onClick:'); }); blend(broken, '16-16-8'); assert.deepEqual(broken.calls, []);
});

test('controls: built once, pressed state, names in both languages', function () {
  var w = mount(), before = w.buttons();
  BLENDS.forEach(function (b) { blend(w, b); }); claim(w); w.press({ value: '25' });
  w.buttons().forEach(function (b, i) { assert.equal(b, before[i], 'not rebuilt'); });
  var modes = before.filter(function (b) { return b.getAttribute('data-value'); }); assert.equal(modes.length, 5);
  modes.forEach(function (b) { assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); assert.match(b.parentNode.className, /\bwk-seg\b/); });
  assert.deepEqual(modes.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.getAttribute('data-value'); }), ['16-16-8', '25']);
  w.root.all(function (e) { return e.getAttribute && e.getAttribute('role') === 'group'; }).forEach(function (g) { assert.match(g.getAttribute('aria-label'), /^Chọn .+ \/ Choose /); });
  assert.equal(before[5].getAttribute('aria-disabled'), 'true', 'locked after a wrong claim');
});

test('widget numbers: bars, percentages, kilograms and decimal marks agree', function () {
  eachState(function (w, id, m) {
    var v = id.split('-').map(Number), svg = w.svg();
    assert.deepEqual(Array.from(svg.matchAll(/class="npk"[^>]*?\bwidth="(\d+)"/g), function (x) { return +x[1]; }), v.map(function (p) { return p * 9; }));
    ['vi', 'en'].forEach(function (l) {
      var words = svgWords(svg, l), says = w.says(l);
      ['N', 'P₂O₅', 'K₂O'].forEach(function (n, i) {
        var kg = String(v[i] * m / 100); if (l === 'vi') kg = kg.replace('.', ',');
        assert.ok(words.includes(n + ': ' + v[i] + '%'), id); assert.ok(words.includes(' ' + kg + ' kg'), id + ' board ' + kg); assert.ok(says.includes(kg + ' kg ' + n), id + ' text ' + kg);
      });
      assert.doesNotMatch(says + words, l === 'vi' ? /\d\.\d/ : /\d,\d/);
    });
  });
});

test('figures: hook bars 8 units for each 1 and no "%", four pots, twin control pots, fields that differ only in pH, soil bars', function () {
  var L = readLesson(), S = L.steps, Q = questions(L);
  var hook = S.hook.figure.svg;
  assert.deepEqual(Array.from(hook.matchAll(/class="npk-bar"[^>]*?\bwidth="(\d+)"/g), function (x) { return +x[1]; }), [18, 9, 12].map(function (v) { return v * 8; }));
  assert.ok(hook.includes('18-9-12') && !hook.includes('%')); assert.doesNotMatch(S.hook.figure.alt.vi + S.hook.figure.alt.en, /%|phần trăm|percent/i);
  assert.equal((S.why.blocks[0].items[0].svg.match(/class="plant-pot"/g) || []).length, 4);
  /* chk1: pots 1 and 2 are the same drawing; pot 3 has longer roots and three flowers */
  var pots = Q['c8fe-chk1'].figure.svg.split('<g class="trial">').slice(1); assert.equal(pots.length, 3);
  function drawing(p, c) { return p.replace(/<g class="bi-svg">.*?<\/g>/, '').replace(/ (?:cx)="([\d.]+)"/g, function (_, x) { return ' cx="' + (x - c) + '"'; }).replace(/([ML])([\d.]+),/g, function (_, k, x) { return k + (x - c).toFixed(1) + ','; }).replace(/H([\d.]+)/g, function (_, x) { return 'H' + (x - c).toFixed(1); }); }
  assert.equal(drawing(pots[0], 70), drawing(pots[1], 200)); assert.notEqual(drawing(pots[0], 70), drawing(pots[2], 330));
  assert.deepEqual(pots.map(function (p) { return (p.match(/class="bloom"/g) || []).length; }), [1, 1, 3]);
  function depth(p) { return Math.max.apply(null, Array.from(p.match(/class="root" d="([^"]+)"/)[1].matchAll(/,([\d.]+)/g), function (x) { return +x[1]; })); }
  assert.ok(depth(pots[2]) > depth(pots[0]) + 20);
  assert.doesNotMatch(svgWords(Q['c8fe-chk1'].figure.svg, 'vi') + svgWords(Q['c8fe-chk1'].figure.svg, 'en'), /[Tt]hiếu|[Rr]ễ|low|root/);
  /* p1: same drawing apart from the pH */
  var P1 = Q['c8fe-p1'].figure.svg, f = P1.split('<g class="field">').slice(1); assert.equal(Q['c8fe-p1'].kind, 'connect');
  assert.equal(f.length, 2); assert.ok(f[0].includes('pH 5') && f[1].includes('pH 8')); assert.equal((P1.match(/Ca₃\(PO₄\)₂/g) || []).length, 2);
  assert.doesNotMatch(svgWords(P1, 'vi') + svgWords(P1, 'en'), /chua|kiềm|tan|acid|alkal|dissol/i);
  /* a2: only K is shorter than the line */
  var A2 = Q['c8fe-a2'].figure.svg, line = +A2.match(/class="enough" d="M(\d+),/)[1];
  assert.deepEqual(Array.from(A2.matchAll(/class="soil" x="(\d+)"[^>]*?width="(\d+)"/g), function (x) { return Math.sign(+x[1] + +x[2] - line); }), [1, 0, -1]);
});

test('questions: right place, one right answer by calculation, numbers, balance, textbook references', function () {
  var env = load({ lessons: [ID] }), L = readLesson(), M = mount().model, places = {}, Q;
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []); assert.equal(L.version, 2);
  ['c8fe-chk1', 'c8fe-p1', 'c8fe-p2', 'c8fe-p3', 'c8fe-a1', 'c8fe-a2'].forEach(function (id) { places[id] = 0; });
  Q = checkQuestions(L, places); checkBalance(L);
  assert.deepEqual(Object.keys(Q), ['c8fe-chk1', 'c8fe-p1', 'c8fe-p2', 'c8fe-p3', 'c8fe-p4', 'c8fe-a1', 'c8fe-a2', 'c8fe-a3']);
  assert.ok(wordCount(Q['c8fe-chk1'].prompt.vi) <= 35);
  ['vi', 'en'].forEach(function (l) {
    /* hook: the kilogram reading is impossible */
    var h = numbersIn(L.steps.hook.scenario[l]); assert.deepEqual(h, [30, 18, 9, 12]); assert.equal(h[1] + h[2] + h[3], 39); assert.ok(39 > h[0]); assert.ok(L.steps.hook.reveal[l].includes('18 + 9 + 12 = 39'));
    /* p2 */
    var d = numbersIn(Q['c8fe-p2'].prompt[l]), a = M.nutrientKg(d[0], d[1]), b = M.nutrientKg(d[4], d[5]); assert.deepEqual([d[0], d[4], a, b], [20, 40, 5, 6]);
    [Q['c8fe-p2'].explain[l], Q['c8fe-p2'].options[0].feedback[l]].forEach(function (t) { assert.ok(t.includes('20 × 25% = 5 kg') && t.includes('40 × 15% = 6 kg')); });
    /* p4 */
    var p = numbersIn(Q['c8fe-p4'].prompt[l]); assert.deepEqual(p, [7, 50, 20, 20, 15]); assert.equal(M.nutrientKg(p[1], p[2]), Q['c8fe-p4'].answer); assert.equal(Q['c8fe-p4'].answer, 10);
    assert.ok(Q['c8fe-p4'].explain[l].includes('50 × 20% = 10 kg') && Q['c8fe-p4'].explain[l].includes('10 − 7 = 3 kg')); assert.deepEqual(numbersIn(Q['c8fe-p4'].wrongFeedback[l]), []);
    /* a2: the chosen bag brings only K₂O, the others only what is already enough */
    assert.deepEqual(Q['c8fe-a2'].options.map(function (o) { return o.text[l].split('-').map(function (v) { return +v > 0; }); }), [[false, false, true], [true, false, false], [false, true, false]]);
    /* no number set of a practice question in the hook */
    ['c8fe-p2', 'c8fe-p4'].forEach(function (id) { numbersIn(Q[id].prompt[l]).forEach(function (v) { assert.ok(!h.includes(v), id + ' ' + v + ' in the hook'); }); });
  });
  assert.match(Q['c8fe-chk1'].explain.vi, /Theo Bảng 12\.1/); assert.match(Q['c8fe-chk1'].explain.en, /Table 12\.1/); assert.match(Q['c8fe-chk1'].explain.vi, /đo đất/);
  assert.match(right(Q['c8fe-chk1'], 'vi'), /có thể/); assert.match(right(Q['c8fe-chk1'], 'en'), /may/);
  assert.match(Q['c8fe-p1'].explain.vi, /Bảng 11\.3/); assert.match(Q['c8fe-p1'].explain.en, /Table 11\.3/);
  assert.match(Q['c8fe-a1'].explain.vi, /SGK lưu ý không dùng thức ăn nguồn gốc động vật/); assert.match(Q['c8fe-a1'].explain.en, /The textbook says not to use food from animals/);
  var a3 = Q['c8fe-a3']; assert.equal(a3.points.length, 2); assert.match(a3.points[0].vi, /liều, lúc, nơi/); assert.match(a3.points[0].en, /dose, time, place/);
  ['Sai liều', 'Sai lúc', 'Sai nơi'].forEach(function (t) { assert.ok(a3.model.vi.includes(t)); });
  ['c8-salts', 'c8-solutions'].forEach(function (id) { assert.ok(L.steps.summary.links.some(function (x) { return x.lesson === id; })); });
  assert.match(fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8').split('\n')[0], /KHTN 8 KNTT, Chương II Bài 12/);
});

test('safety: adults only, storage, no mixing, label dose, nothing to imitate', function () {
  var L = readLesson(), Q = questions(L), warn = L.steps.why.blocks.filter(function (b) { return b.kind === 'warning'; });
  assert.equal(warn.length, 1); warn = warn[0].text; assert.ok(wordCount(warn.vi) <= 45, 'callout ' + wordCount(warn.vi));
  [/Chỉ người lớn cân, hoà tan, bón phân/, /găng/, /khẩu trang/, /bao có nhãn/, /trẻ em, vật nuôi, thức ăn, nguồn nước, lửa/, /nitrate có thể nổ/, /Không trộn với vôi/, /rửa tay/].forEach(function (re) { assert.match(warn.vi, re); });
  [/Only adults weigh, dissolve and spread/, /gloves and a mask/, /labelled bag/, /children, animals, food, water sources and fire/, /can explode/, /Never mix it with lime/, /Wash hands/].forEach(function (re) { assert.match(warn.en, re); });
  assert.match(Q['c8fe-a3'].explain.vi, /việc bón phân là của người lớn/i); assert.match(Q['c8fe-a1'].prompt.vi, /nhờ người lớn/); assert.match(Q['c8fe-a1'].explain.vi, /đeo găng.*rửa tay bằng xà phòng/);
  assert.match(Q['c8fe-a2'].explain.vi, /Liều bón thì theo nhãn hoặc hỏi cán bộ nông nghiệp/);
  assert.doesNotMatch(wordsIn(L.steps, 'vi'), /muối ăn|nước tiểu|nếm|thức ăn của cây/i); assert.doesNotMatch(wordsIn(L.steps, 'en'), /table salt|urine|taste|plant food/i);
});

test('nothing seen before a question gives it away', function () {
  /* a1 asks to pick one of the three things its text names, so the right one is named together with both wrong ones */
  var L = readLesson(), a1 = questions(L)['c8fe-a1'];
  ['vi', 'en'].forEach(function (l) { a1.options.forEach(function (o) { assert.ok(plain(a1.prompt[l]).includes(plain(o.text[l])), o.text[l]); }); });
  checkSeenBefore(L, states(), 'c8fe-p2', null, ['vi c8fe-a1 prints its own answer', 'en c8fe-a1 prints its own answer']);
});

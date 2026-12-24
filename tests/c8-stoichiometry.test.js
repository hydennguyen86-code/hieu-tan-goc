'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'c8-stoichiometry';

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
function checkSeenBefore(lesson, states, id, skipData) {
  assert.deepEqual(seenBefore(lesson, states, skipData), []);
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


var WIDGET = 'c8-stoichiometry/stoich-calc';
var AMOUNTS = [3, 6, 9, 12, 15], RX = { 'zn-hcl': 'Zn → H₂', 'fe2o3-h2': 'Fe₂O₃ → Fe', 'caco3-heat': 'CaCO₃ → CaO' };
var ATOM = { H: 1, Li: 7, C: 12, O: 16, Mg: 24, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65 };
/** Every state a pupil can see: 3 reactions x 5 amounts x 11 yields. */
function eachState(visit) {
  Object.keys(RX).forEach(function (id) {
    var w = mount(); w.press({ value: id });
    AMOUNTS.forEach(function (n) { w.drag(0, n); for (var H = 50; H <= 100; H += 5) { w.drag(1, H); visit(w, id, n / 10, H); } });
  });
}
/** Lets the slider go: the value was moved by "input" events, then one "change" event. */
function drop(w, i, value) { w.drag(i, value); w.ranges()[i].dispatch('change'); }
/** Atoms and molar mass of a formula, coefficients and sides of an equation, all read from the text. */
function atomsIn(f) {
  assert.match(f, /^(?:[A-Z][a-z]?[₀-₉]*)+$/, 'formula ' + f); var out = {};
  Array.from(f.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)).forEach(function (x) { out[x[1]] = (out[x[1]] || 0) + (x[2] ? Number(Array.from(x[2]).map(function (c) { return '₀₁₂₃₄₅₆₇₈₉'.indexOf(c); }).join('')) : 1); });
  return out;
}
function M(f) { var a = atomsIn(f); return Object.keys(a).reduce(function (s, e) { return s + ATOM[e] * a[e]; }, 0); }
/** The balanced equation in a text -> { left: { Li: 4, 'O₂': 1 }, right: { 'Li₂O': 2 } }. */
function equation(text) {
  var m = /((?:\d*[A-Z][A-Za-z₀-₉]*(?: \+ )?)+) → ((?:\d*[A-Z][A-Za-z₀-₉]*(?: \+ )?)+)/.exec(text); assert.ok(m, 'equation in ' + text);
  function side(s) { var o = {}; s.split(' + ').forEach(function (t) { var x = /^(\d*)(.+)$/.exec(t); o[x[2]] = Number(x[1] || 1); }); return o; }
  function sum(o) { var a = {}; Object.keys(o).forEach(function (f) { var k = atomsIn(f); Object.keys(k).forEach(function (e) { a[e] = (a[e] || 0) + o[f] * k[e]; }); }); return Object.keys(a).sort().map(function (e) { return e + a[e]; }).join(' '); }
  var r = { left: side(m[1]), right: side(m[2]) }; assert.equal(sum(r.left), sum(r.right), 'balanced ' + m[0]); return r;
}
/** Moles of `product` at most possible from the given moles of reactants. */
function most(eq, have, product) { return Math.min.apply(null, Object.keys(have).map(function (f) { return have[f] / eq.left[f]; })) * eq.right[product]; }
function hasAll(text, list, name) { var n = numbersIn(text); list.forEach(function (x) { assert.ok(n.some(function (y) { return Math.abs(x - y) < 1e-9; }), name + ' shows ' + x + ' in ' + text); }); }

test('c8-stoichiometry/stoich-calc: recompute all lesson answers at 25 C 1 bar (24.79 L/mol)', function () {
  var W = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  assert.equal(W.V_MOL, 24.79);
  assert.equal(W.REACTIONS.length, 3);
  W.REACTIONS.forEach(function (r) {   // coefficients and molar masses of the widget come from its equations
    var e = equation(r.eq); assert.equal(e.left[r.aName], r.aCoeff); assert.equal(e.right[r.bName], r.bCoeff); assert.equal(M(r.aName), r.aM); assert.equal(M(r.bName), r.bM);
  });
  /* Hook: 6.5 g Zn (M=65) -> 0.1 mol H2 -> 2.479 L */
  var nZn = W.toMol(6.5, 'g', 65); assert.equal(nZn, 0.1);
  assert.equal(W.fromMol(W.byRatio(nZn, 1, 1), 'L', 2), 2.479);
  /* 0.1 mol Fe2O3 -> 0.2 mol Fe (11.2 g); practice p1: 0.4 mol Li -> 0.2 mol Li2O */
  var nFe = W.byRatio(0.1, 1, 2); assert.equal(nFe, 0.2); assert.equal(W.fromMol(nFe, 'g', 56), 11.2);
  assert.equal(W.byRatio(0.4, 4, 2), 0.2);
  /* Practice p4: 7.2 g Mg = 0.3 mol, 0.4 mol HCl runs out first -> 0.2 mol H2 -> 4.958 L (before: 4.8 g Mg, 2.4 g C, also 0.2 mol) */
  assert.equal(W.toMol(7.2, 'g', 24), 0.3); assert.equal(W.toMol(4.8, 'g', 24), 0.2); assert.equal(W.toMol(2.4, 'g', 12), 0.2);
  assert.equal(W.fromMol(Math.min(W.byRatio(0.3, 1, 1), W.byRatio(0.4, 2, 1)), 'L', 2), 4.958);
  /* Apply a1: 32 g S -> 64 g SO2 theory -> 70% yield = 44.8 g; a3: 100 t limestone -> 56 t -> 80% = 44.8 t */
  var so2 = W.fromMol(W.byRatio(W.toMol(32, 'g', 32), 1, 1), 'g', 64); assert.equal(so2, 64); assert.equal(W.actualAmount(so2, 70), 44.8);
  var cao = W.fromMol(W.byRatio(W.toMol(100, 'g', 100), 1, 1), 'g', 56); assert.equal(cao, 56); assert.equal(W.actualAmount(cao, 80), 44.8); assert.equal(100 / 0.8, 125);
  /* Apply a2: 9.6 g / 12.8 g = 75%; SGK p.30: 4.2 g / 5.6 g = 75%; Why example: 6 g / 10 g = 60% */
  assert.equal(W.yieldPct(9.6, 12.8), 75);
  assert.equal(W.yieldPct(4.2, 5.6), 75);
  assert.equal(W.yieldPct(6, 10), 60);
  /* rounded amounts carry "≈", exact ones do not */
  assert.deepEqual(['vi', 'en'].map(function (l) { return W.amount(7.437, 'L')[l]; }), ['7,437 L', '7.437 L']);
  assert.deepEqual(['vi', 'en'].map(function (l) { return W.amount(7.437 * 0.85, 'L')[l]; }), ['≈ 6,3 L', '≈ 6.3 L']);

  assert.deepEqual(Object.keys(W.tasksDone({ seenZn: true, seenFe: true, seenYield: true })).sort(), ['t-fe', 't-yield', 't-zn']);
  assert.deepEqual(Object.keys(W.tasksDone({})), []);
});

test('c8-stoichiometry lesson: version 2, textbook notes, bar scale 60%, safety callout, pictures without answers, links', function () {
  var env = load({ lessons: [ID] }), L = readLesson(), Q = questions(L);
  assert.equal(L.version, 2);
  function file(f) { return fs.readFileSync(path.join(env.ROOT, 'lessons', ID, f), 'utf8'); }
  assert.match(file('lesson.js').split('\n')[0], /KHTN 8 KNTT, Chương I Bài 6 \(Tính theo phương trình hoá học\)/);
  assert.ok(file('lesson.js').includes('SGK p.30: Fe theory 5.6 g = 224 px vs actual 4.2 g = 168 px -> 75%'));
  assert.ok(file('widgets.js').includes('SGK KHTN 8 KNTT standard conditions: 25 C, 1 bar'));

  var yieldSvg = L.steps.why.blocks[0].items[1].svg;
  assert.equal(num(byClass(yieldSvg, 'bar-actual'), 'width') / num(byClass(yieldSvg, 'bar-theory'), 'width'), 0.6);
  assert.match(svgWords(yieldSvg, 'vi'), /10 g .*6 g .*60%/);

  /* hook: the collecting tube is upside down, its mouth under the water of the trough; the gas is above the water; no result printed */
  var hook = L.steps.hook.figure.svg, gas = byClass(hook, 'gas'), water = byClass(hook, 'water'), trough = tags(hook, 'rect').find(function (t) { return num(t, 'width') === 132; });
  assert.equal(num(gas, 'y') + num(gas, 'height'), num(water, 'y'));
  var mouth = Math.max.apply(null, pathPoints(attr(byClass(hook, 'collector'), 'd')).flat().map(function (p) { return p[1]; }));
  assert.ok(mouth > num(trough, 'y') + 20 && mouth < num(trough, 'y') + num(trough, 'height'), 'mouth under water');
  assert.match(svgWords(hook, 'vi'), /\? L H₂/); assert.doesNotMatch(svgWords(hook, 'vi') + svgWords(hook, 'en'), /0[.,]1|2[.,]479/);

  var warn = L.steps.why.blocks.filter(function (b) { return b.type === 'callout' && b.kind === 'warning'; }); assert.equal(warn.length, 1);
  assert.match(warn[0].text.vi, /chỉ thầy cô làm/); assert.match(warn[0].text.vi, /đứng cách xa/); assert.match(warn[0].text.en, /Only the teacher/); assert.match(warn[0].text.en, /from a distance/);
  ['c8st-chk1', 'c8st-p1', 'c8st-p3', 'c8st-p4', 'c8st-a1', 'c8st-a2'].forEach(function (id) { assert.match(Q[id].prompt.vi, /[Tt]hầy cô/, id); assert.match(Q[id].prompt.en, /teacher/, id); });
  assert.match(Q['c8st-a1'].prompt.vi, /tủ hút/); assert.match(Q['c8st-a1'].prompt.en, /fume hood/);

  var connectQ = L.steps.practice.questions.find(function (q) { return q.kind === 'connect'; });
  assert.equal(connectQ.id, 'c8st-p1');
  assert.equal(svgWords(connectQ.figure.svg, 'vi'), '4Li + O₂ → 2Li₂O · 0,4 mol Li · ? mol Li₂O');
  ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(svgWords(connectQ.figure.svg, l) + connectQ.figure.alt[l], /0[.,]2/); });
  /* formulas with subscripts in every picture description */
  (function walk(o) { if (!o || typeof o !== 'object') return; if (o.alt) assert.doesNotMatch(o.alt.vi + o.alt.en, /[A-Z][a-z]?\d/, o.alt.vi); Object.keys(o).forEach(function (k) { walk(o[k]); }); })(L.steps);

  assert.ok(L.steps.summary.links.some(function (x) { return x.lesson === 'c8-conservation'; }));
  assert.ok(L.steps.summary.links.some(function (x) { return x.lesson === 'c8-mole'; }));
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []);
});

test('c8-stoichiometry questions: right option in place, every mole, mass, volume and yield recomputed', function () {
  var L = readLesson(), V = 24.79, places = {};
  ['c8st-chk1', 'c8st-p1', 'c8st-p2', 'c8st-p3', 'c8st-p4', 'c8st-a1', 'c8st-a2'].forEach(function (id) { places[id] = 0; });
  var Q = checkQuestions(L, places); checkBalance(L);
  ['vi', 'en'].forEach(function (l) {
    function first(id) { return Q[id].options.map(function (o) { return numbersIn(o.text[l])[0]; }); }
    function nums(id) { return numbersIn(Q[id].prompt[l]); }
    function same(a, b, name) { assert.equal(a.length, b.length); a.forEach(function (x, i) { near(x, b[i], 1e-9, name); }); }
    var h = numbersIn(L.steps.hook.scenario[l]); same(L.steps.hook.options.map(function (o) { return numbersIn(o.text[l])[0]; }), [h[0] / M('Zn') * V, h[0], V], 'hook'); equation(L.steps.hook.scenario[l]);

    /* chk1: grams and moles agree; Fe runs out although it is heavier */
    var n = nums('c8st-chk1'), e = equation(Q['c8st-chk1'].prompt[l]); same([n[0] / M('Fe'), n[2] / M('S')], [n[1], n[3]], 'chk1');
    assert.ok(n[1] / e.left.Fe < n[3] / e.left.S && n[0] > n[2]); hasAll(Q['c8st-chk1'].explain[l], [most(e, { Fe: n[1], S: n[3] }, 'FeS'), Math.round((n[3] - n[1]) * 100) / 100], 'chk1'); hasAll(Q['c8st-chk1'].options[2].feedback[l], [n[0] + n[2]], 'chk1');

    e = equation(Q['c8st-p1'].prompt[l]); var li = Number(/(\d[.,]\d) mol/.exec(Q['c8st-p1'].prompt[l])[1].replace(',', '.'));
    same(first('c8st-p1'), [most(e, { Li: li }, 'Li₂O'), li, li * e.right['Li₂O']], 'p1');

    /* p2: 24 g Mg = 1 mol needs 0.5 mol O2 = 16 g, not 12 g */
    e = equation(Q['c8st-p2'].prompt[l]); var o2 = 24 / M('Mg') * e.left['O₂'] / e.left.Mg; near(o2 * M('O₂'), 16, 1e-9); hasAll(Q['c8st-p2'].explain[l], [24, o2, o2 * M('O₂')], 'p2');

    /* p3: 2KClO3 -> 2KCl + 3O2, same yield */
    n = nums('c8st-p3'); var per = most(equation('2KClO₃ → 2KCl + 3O₂'), { 'KClO₃': 1 }, 'O₂'), H = n[1] / n[2]; assert.deepEqual([n[0], n[2]], [1, per]); near(H, 0.8, 1e-9);
    same(first('c8st-p3'), [n[3] * per * H, n[3] * per, n[1]], 'p3'); hasAll(Q['c8st-p3'].explain[l], [80, 4.5, 3.6], 'p3');

    /* p4: HCl runs out first */
    n = nums('c8st-p4'); e = equation(Q['c8st-p4'].prompt[l]); near(n[0] / M('Mg'), n[1], 1e-9); assert.ok(n[2] / e.left.HCl < n[1] / e.left.Mg);
    same(first('c8st-p4'), [most(e, { Mg: n[1], HCl: n[2] }, 'H₂') * V, n[1] * V, n[2] * V], 'p4'); assert.match(Q['c8st-p4'].prompt[l], /25 °C, 1 bar/);

    n = nums('c8st-a1'); assert.equal(M('SO₂'), 64); var so2 = n[0] / M('S') * M('SO₂');
    same(first('c8st-a1'), [so2 * 0.7, so2, Math.round(so2 / 0.7 * 10) / 10], 'a1'); assert.match(Q['c8st-a1'].options[2].text[l], /Khoảng|About/);

    n = nums('c8st-a2'); assert.equal(M('CuO'), 80); e = equation(Q['c8st-a2'].prompt[l]); var cu = most(e, { CuO: n[0] / M('CuO') }, 'Cu') * M('Cu'); near(cu, 12.8, 1e-9);
    same(first('c8st-a2'), [9.6 / cu * 100, 9.6 / n[0] * 100, 100 - 9.6 / cu * 100], 'a2'); hasAll(Q['c8st-a2'].explain[l], [0.2, cu, 75], 'a2');
    hasAll(Q['c8st-a3'].explain[l], [100, 0.8, 125], 'a3'); hasAll(Q['c8st-a3'].model[l], [125, 44.8, 56], 'a3');
  });
});

test('c8-stoichiometry widget: real events, each task only when its text is followed, sliders never rebuilt', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['t-zn', 't-fe', 't-yield']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], '0 tasks done on initial load'); assert.equal(w.buttons().length, 3); assert.equal(w.ranges().length, 2);
  assert.deepEqual(w.ranges().map(function (r) { return r.getAttribute('aria-label'); }), ['Số mol chất đầu / Moles of reactant', 'Hiệu suất phản ứng (%) / Percent yield']);

  /* the three texts, one after the other */
  function open(t) { var m = /[A-Z][A-Za-z₀-₉]* → [A-Z][A-Za-z₀-₉]*/.exec(t.text.vi)[0]; assert.equal(w.click(m).getAttribute('aria-pressed'), 'true'); }
  open(tasks[0]); assert.deepEqual(w.calls, [], 'the button alone does nothing');
  w.drag(0, 6); assert.deepEqual(w.calls, [], 'still dragging'); drop(w, 0, 9); assert.deepEqual(w.calls, ['t-zn']);
  open(tasks[1]); assert.deepEqual(w.calls, ['t-zn'], 'switching to Fe₂O₃ alone does nothing'); drop(w, 0, 12); assert.deepEqual(w.calls, ['t-zn', 't-fe']);
  assert.match(w.ranges()[0].getAttribute('aria-valuetext'), /^1,2 mol$/);
  var limit = Number(/(\d+)%/.exec(tasks[2].text.vi)[1]); assert.equal(limit, Number(/(\d+)%/.exec(tasks[2].text.en)[1])); assert.equal(limit, 85);
  drop(w, 1, limit + 5); assert.equal(w.calls.length, 2, '90% is not low enough');
  w.drag(1, 60); w.drag(1, 95); w.ranges()[1].dispatch('change'); assert.equal(w.calls.length, 2, 'passing 60% and letting go at 95% is not enough');
  drop(w, 1, limit); assert.deepEqual(w.calls, ['t-zn', 't-fe', 't-yield']); assert.equal(w.ranges()[1].getAttribute('aria-valuetext'), '85%');
  drop(w, 1, 50); drop(w, 0, 3); w.press({ value: 'zn-hcl' }); drop(w, 0, 6); assert.equal(w.calls.length, 3, 'each task is reported once');

  /* wrong ways: limestone only, reactions only, yield only on another reaction */
  w = mount(); w.press({ value: 'caco3-heat' }); drop(w, 0, 6); assert.deepEqual(w.calls, []); Object.keys(RX).forEach(function (v) { w.press({ value: v }); }); assert.deepEqual(w.calls, []);
  drop(w, 1, 80); assert.deepEqual(w.calls, ['t-yield']);

  var c = mount(); checkControls(c, function () { c.nudge(0, 1); c.press({ value: 'fe2o3-h2' }); c.nudge(0, 2); c.nudge(1, -3); });
  c.buttons().forEach(function (b) { assert.equal(b.getAttribute('aria-pressed'), String(b.getAttribute('data-value') === 'fe2o3-h2')); });

  /* negative: camel-case events never fire; the old shortcuts are caught */
  var broken = mount(function (s) { return s.replace(/\bonchange:/g, 'onChange:'); }); drop(broken, 0, 9); assert.deepEqual(broken.calls, []);
  var old = mount(function (s) { return s.replace("state.rxnId = r.id; draw();", "state.rxnId = r.id; if (r.id === 'fe2o3-h2') state.seenFe = true; checkTasks(); draw();"); }); old.press({ value: 'fe2o3-h2' }); assert.deepEqual(old.calls, ['t-fe']);
  var pass = mount(function (s) { return s.replace("state.H = Number(yieldSlider.value); draw();", "state.H = Number(yieldSlider.value); if (state.H <= 85) state.seenYield = true; checkTasks(); draw();"); }); pass.drag(1, 85); assert.deepEqual(pass.calls, ['t-yield']);
});

test('c8-stoichiometry widget: moles, amounts, bar and sentence agree in all 165 states; no state shows a later answer', function () {
  var W = mount().model, count = 0;
  eachState(function (w, id, nA, H) {
    count++;
    var r = W.REACTIONS.find(function (x) { return x.id === id; }), svg = w.svg(), where = id + ' ' + nA + ' ' + H;
    var nB = nA * r.bCoeff / r.aCoeff, theory = nB * (r.bIsGas ? 24.79 : M(r.bName)), actual = theory * H / 100, unit = r.bIsGas ? ' L' : ' g';
    ['vi', 'en'].forEach(function (l) {
      var pic = svgWords(svg, l), said = w.says(l).replace(/\u00a0/g, ' ');
      assert.doesNotMatch(pic + said, l === 'vi' ? /\d\.\d/ : /\d,\d/, where + ' decimal sign');
      hasAll(pic, [nA, nB, theory, H].map(function (x) { return Math.round(x * 1000) / 1000; }), where); hasAll(said, [nA * M(r.aName), nA, theory, H].map(function (x) { return Math.round(x * 1000) / 1000; }), where);
      [pic, said].forEach(function (t) {
        var exact = Math.abs(actual * 1000 - Math.round(actual * 1000)) < 1e-6, shown = String(exact ? Math.round(actual * 1000) / 1000 : Math.round(actual * 10) / 10);
        if (l === 'vi') shown = shown.replace('.', ',');
        assert.ok(t.includes((exact ? '' : '≈ ') + shown + unit), where + ' actual ' + shown + ' in ' + t); assert.equal(/≈/.test(t), !exact, where + ' rounding sign');
      });
      assert.doesNotMatch(plain(pic + ' ' + said), /(?<![\d.])(?:44\.8|64) g|(?<![\d.])(?:4\.958|2\.479) l|(?<![\d.])(?:3\.6|0\.2) mol/, where + ' shows a later answer');
      assert.doesNotMatch(said, /chất thiếu|limiting/, 'chk1 is not given away');
    });
    near(num(tags(svg, 'rect').filter(function (t) { return num(t, 'y') === 180; })[1], 'width') / 260, H / 100, 1e-9, where + ' bar');
  });
  assert.equal(count, 165);
  /* negative: steps of 0.1 mol, as before, do show 44.8 g */
  var old = mount(function (s) { return s.replace("min: '3', max: '15', step: '3'", "min: '3', max: '7', step: '1'"); }); old.press({ value: 'fe2o3-h2' }); old.drag(0, 4); assert.match(old.says('vi'), /44,8\sg/);
});

test('c8-stoichiometry reading order: no result, number set or right option was seen before its question', function () {
  var states = []; eachState(function (w) { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  checkSeenBefore(readLesson(), states, 'c8st-p4');
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 8);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, id, n, H) { checkRule91Svg(w.svg(), 'widget ' + id + ' ' + n + ' ' + H); });
});

'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'p8-thermal-expansion';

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
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:cm[²³]?|kg|m³|mol)(?![a-z])/g, ''))), name + ': no vi/en class');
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
    svg: function () { var s = root.all(function (e) { return e.getAttribute('data-role') === 'scene'; })[0]; return s.innerHTML; },
    says: function (lang) { return root.all(function (e) { return /^wk-(value|msg|readout|label)/.test(e.className); }).map(function (e) { return e.text(lang); }).join(' | '); }
  };
}
/** Any widget file: lowercase events, labelled sliders, controls that survive a drag, buttons that tell their state. */
function checkControls(w, keepAlive) {
  var before = w.ranges().concat(w.buttons());
  assert.ok(w.ranges().every(function (r) { return (r.attrs['aria-label'] || '').length > 5; }), 'aria-label on every slider');
  keepAlive();
  var after = w.ranges().concat(w.buttons());
  assert.equal(after.length, before.length);
  after.forEach(function (el, i) { assert.equal(el, before[i], 'the control in use is not rebuilt'); });
  w.buttons().forEach(function (b) {
    if (b.getAttribute('data-role')) { assert.equal(b.getAttribute('aria-pressed'), null, 'an action button tells its state by its words'); return; }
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
function numbersIn(s) {   // "10 000" (VI) and "10,000" (EN) are ten thousand; "0,005" stays a decimal
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(?<![\d.,])[1-9]\d{0,2}(?:,\d{3})+(?!\d)/g, function (m) { return m.replace(/,/g, ''); });
  return Array.from(plain(s).matchAll(/(?<![\d.\p{L}])\d+(?:\.\d+)?/gu), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function grams(s) { var w = plain(s).replace(/[.,:;?!“”"()]/g, ' ').split(/\s+/).filter(Boolean); return w.slice(2).map(function (_, i) { return w.slice(i, i + 3).join(' '); }); }
/** Lists every question whose result, or whose whole set of given numbers, was already seen earlier (a figure, a widget state, a chain
 *  line, a callout, another question with its feedback and explanation), or whose right option copies a sentence already read. */
function seenBefore(lesson, states, skipData, skipAnswer) {   // skipData(scene, question): pairs whose shared numbers mean nothing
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
        if (has(t) && !(skipAnswer && skipAnswer(old.name, q.id))) bad.push(lang + ' ' + q.id + ': "' + ans + '" already in ' + old.name);
        else if (g.length >= 3 && g.filter(function (x) { return og.includes(x); }).length / g.length >= 0.6) bad.push(lang + ' ' + q.id + ': option copied from ' + old.name);
        if (!(skipData && skipData(old.name, q.id)) && given.length >= 2 && given.every(function (n) { return nums.includes(n); })) bad.push(lang + ' ' + q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
function checkSeenBefore(lesson, states, id, skipData, skipAnswer) {
  assert.deepEqual(seenBefore(lesson, states, skipData, skipAnswer), []);
  /* negative cases: a result in a widget line, the numbers of a question in the callout, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  var extra = numbersIn(Q[id].prompt.vi).length < 2 ? ' 37 cm, 59 cm.' : '', asked = questions(copy)[id].prompt;   // a question without numbers gets two for this case
  asked.vi += extra; asked.en += extra; copy.steps.why.blocks[1].text = { vi: asked.vi, en: asked.en };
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
/** The element with this class, as an attribute string. */
function byClass(svg, cls) { var m = svg.match(new RegExp('<\\w+ class="' + cls + '"([^>]*)/>')); assert.ok(m, 'element .' + cls); return m[1]; }


/** Grade 6-9 word limits of visual-first.test.js (OLDER), both languages. */
function checkLimits(lesson) {
  var LIM = { text: 40, callout: 45 };
  ['vi', 'en'].forEach(function (l) {
    lesson.steps.why.blocks.forEach(function (b, i) {
      if (LIM[b.type]) assert.ok(wordCount(b.text[l]) <= LIM[b.type], b.type + ' ' + i + ' ' + l + ': ' + wordCount(b.text[l]) + ' words');
      if (b.question) assert.ok(wordCount(b.question.prompt[l]) <= 35, b.question.id + ' ' + l + ': ' + wordCount(b.question.prompt[l]) + ' words');
    });
    lesson.steps.summary.keyPoints.forEach(function (k, i) { assert.ok(wordCount(k.text[l]) <= 14, 'key point ' + i + ' ' + l); });
  });
}
function centers(svg, cls) { return Array.from(svg.matchAll(new RegExp('<circle class="' + cls + '"([^>]*)/>', 'g')), function (m) { return { x: num(m[1], 'cx'), y: num(m[1], 'cy'), r: num(m[1], 'r'), tag: m[1] }; }); }
/** Every drawn label with its place. */
function labels(svg, lang) { return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'en' ? 'vi' : 'en'); }).map(function (m) { return { txt: m[2], x: num(m[1], 'x'), y: num(m[1], 'y') }; }); }
function same(a, b, m) { assert.deepEqual(JSON.parse(JSON.stringify(a)), b, m); }


var WIDGET = 'p8-thermal-expansion/expand-lab', MODE_IDS = ['bars', 'bimetallic', 'water'];
/** What letting go of the slider does: value, "input", then "change". */
function drop(w, v) { w.drag(0, v); w.ranges()[0].dispatch('change'); }
function pass(w, values) { values.forEach(function (v) { w.drag(0, v); }); }
function range(w) { var a = w.ranges()[0].attrs; return [+a.min, +a.max, +a.step]; }
/** Every state a pupil can reach: each mode at each slider step; in water also after the button, and after the peak was found. */
function eachState(visit) {
  MODE_IDS.forEach(function (m) {
    var w = mount(); if (m !== 'bars') w.press({ mode: m });
    var r = range(w); for (var v = r[0]; v <= r[1]; v += r[2]) { drop(w, v); visit(w, { mode: m, t: v }); }
    if (m !== 'water') return;
    for (v = 0; v <= 8; v++) { w = mount(); w.press({ mode: m }); drop(w, v); w.press({ role: 'check-density' }); visit(w, { mode: m, t: v, pressed: true }); }
    w = mount(); w.press({ mode: m }); drop(w, 4); w.press({ role: 'check-density' }); for (v = 0; v <= 8; v++) { drop(w, v); visit(w, { mode: m, t: v, found: true }); }
  });
}
function polyline(svg, cls) { var m = svg.match(new RegExp('<polyline class="' + cls + '" points="([^"]+)"')); assert.ok(m, 'polyline .' + cls); return m[1].split(' ').map(function (p) { return p.split(',').map(Number); }); }
/** How far the middle of a line lies from its chord; positive when the line bulges upwards in the picture. */
function bulge(p) { var a = p[0], b = p[p.length - 1], m = p[Math.floor(p.length / 2)]; return ((b[1] - a[1]) * (m[0] - a[0]) - (b[0] - a[0]) * (m[1] - a[1])) / Math.hypot(b[0] - a[0], b[1] - a[1]); }
function length(p) { return p.slice(1).reduce(function (s, q, i) { return s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]); }, 0); }

test('p8-thermal-expansion/expand-lab: version 2, expansion order air > water > aluminum > copper > iron', function () {
  var KL = load({ lessons: [ID] }).KL, M = KL.widgets[WIDGET].model;
  assert.equal(KL.lessons[ID].version, 2);
  assert.equal(M.MATERIALS.length, 5); assert.equal(M.lengthAt('air', 20), 100); assert.equal(M.lengthAt('iron', 20), 100);
  [25, 40, 70, 80].forEach(function (t) {
    var l = ['air', 'water', 'aluminum', 'copper', 'iron'].map(function (id) { return M.lengthAt(id, t); });
    assert.ok(l[0] > l[1] && l[1] > l[2] && l[2] > l[3] && l[3] > l[4] && l[4] > 100, 'order at ' + t);
  });
  assert.equal(M.lengthAt('unknown', 50), null);
});

test('p8-thermal-expansion/expand-lab: water density anomaly 0-8 C & bimetallic strip', function () {
  var M = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  assert.equal(M.densityTrend(0), 'increase'); assert.equal(M.densityTrend(3), 'increase'); assert.equal(M.densityTrend(4), 'max');
  assert.equal(M.densityTrend(5), 'decrease'); assert.equal(M.densityTrend(8), 'decrease'); assert.equal(M.densityTrend(15), null);
  assert.equal(M.bimetallicBend(65), 'iron'); assert.equal(M.bimetallicBend(20), 'straight'); assert.equal(M.bimetallicBend(5), 'copper');
  assert.equal(M.check('most-expand', 'air'), true); assert.equal(M.check('bimetallic-heat', 'iron'), true);
  assert.equal(M.check('water-max-density', 4), true); assert.equal(M.check('water-max-density', 0), false);
  same(M.tasksDone({}), {});
  assert.deepEqual(Object.keys(M.tasksDone({ testedHot: true, testedBimetallic: true, foundWater4C: true })).sort(), ['t-bimetallic', 't-compare', 't-water4c']);
});

test('p8-thermal-expansion lesson: textbook line, safety callout, connect figure, links, no textbook table', function () {
  var env = load({ lessons: [ID] }), L = readLesson(), Q = questions(L), all = JSON.stringify(L);
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src.split('\n')[0], /KHTN 8 KNTT, Chương VI Bài 29 \(Sự nở vì nhiệt\)/);
  assert.equal(L.steps.why.blocks.some(function (b) { return b.type === 'callout' && b.kind === 'warning'; }), true);
  var warn = L.steps.why.blocks.find(function (b) { return b.kind === 'warning'; }).text;
  assert.match(warn.vi, /Không đổ nước sôi lên lọ thuỷ tinh đang lạnh.*Không đun nóng chai, lon đậy kín.*Không bỏ chai thuỷ tinh đầy nước vào ngăn đá.*người lớn làm/);
  assert.match(warn.en, /Never pour boiling water onto cold glass.*Never heat a closed bottle or can.*Never put a full glass bottle in the freezer.*adults/);
  assert.doesNotMatch(warn.vi + warn.en, /nước ấm|warm water/, 'the callout does not answer a2');
  assert.match(Q['p8tx-p3'].prompt.vi, /tuyệt đối không tự thử/); assert.match(Q['p8tx-p3'].prompt.en, /never try this/); assert.match(Q['p8tx-p1'].prompt.vi, /thầy giáo nung/);
  var connectQ = L.steps.practice.questions.find(function (q) { return q.kind === 'connect'; });
  assert.ok(connectQ && connectQ.figure && connectQ.figure.svg.includes('<svg'));
  assert.ok(Array.isArray(L.steps.summary.links) && L.steps.summary.links.some(function (x) { return x.lesson === 'p8-thermal-energy'; }));
  assert.ok(L.steps.summary.links.some(function (x) { return x.lesson === 'p8-density'; }));
  assert.doesNotMatch(all, /183|324|3[,.]45|2[,.]55|1[,.]80|(?<!\d)58 cm|khinh khí cầu|balloon/); assert.doesNotMatch(all, /nhẹ hơn|lighter/);
  checkLimits(L); same(env.KL.validate.lesson(env.KL.lessons[ID]), []);
});

test('p8-thermal-expansion numbers: hook, chart and p4 recomputed', function () {
  var L = readLesson(), Q = checkQuestions(L, { 'p8tx-chk1': 0, 'p8tx-p1': 0, 'p8tx-p2': 0, 'p8tx-p3': 0, 'p8tx-p4': 0, 'p8tx-a1': 0, 'p8tx-a2': 0 });
  checkBalance(L);
  /* hook: 200 m, 30 °C, steel 0.000012 per °C */
  ['vi', 'en'].forEach(function (l) {
    var n = numbersIn(L.steps.hook.scenario[l]); assert.deepEqual(n, [200, 30, 7]); assert.equal(Math.round(n[0] * 100 * 0.000012 * n[1]), n[2]);
    assert.match(L.steps.hook.scenario[l], /^(Giả sử|Suppose)/);
  });
  assert.ok(0.000012 * 30 * 1000 < 0.5, 'less than half a millimeter per meter');
  /* chart: 2 000 cm³ from 20 to 50 °C; solids and alcohol by coefficient, gas at constant pressure by absolute temperature */
  var beta = { Copper: 3 * 17e-6, Alcohol: 109e-5, Iron: 3 * 11.8e-6, Aluminum: 3 * 23e-6 }, V = 2000, dT = 30, svg = L.steps.why.blocks[0].items[0].svg;
  var names = labels(svg, 'en').map(function (t) { return t.txt; }), bars = tags(svg, 'rect').filter(function (t) { return attr(t, 'class') === 'bar'; });
  assert.deepEqual(numbersIn(names[0]), [2000, 20, 50]); assert.equal(bars.length, 5);
  ['Copper', 'Alcohol', 'Iron', 'Gas', 'Aluminum'].forEach(function (name, i) {
    var exact = name === 'Gas' ? V * dT / 293 : V * dT * beta[name], shown = num(bars[i], 'data-v');
    assert.equal(shown, exact >= 10 ? Math.round(exact) : Math.round(exact * 10) / 10, name); near(num(bars[i], 'width'), shown * 0.65, 0.06, name + ' bar to scale');
    ['vi', 'en'].forEach(function (l) { var t = labels(svg, l).map(function (x) { return x.txt; }), k = t.indexOf({ vi: ['Đồng', 'Rượu', 'Sắt', 'Khí', 'Nhôm'], en: ['Copper', 'Alcohol', 'Iron', 'Gas', 'Aluminum'] }[l][i]); assert.match(t[k + 1], /^≈ /); assert.deepEqual(numbersIn(t[k + 1]), [shown]); });
    assert.ok(numbersIn(L.steps.why.blocks[0].items[0].alt.vi).includes(shown) && numbersIn(L.steps.why.blocks[0].items[0].alt.en).includes(shown));
  });
  var order = bars.map(function (b) { return num(b, 'data-v'); }); assert.notDeepEqual(order, order.slice().sort(function (a, b) { return b - a; }), 'rows not already ranked');
  assert.deepEqual(numbersIn(Q['p8tx-chk1'].explain.vi), [205, 65, 2.1, 4.1]);
  /* p4: gas at constant pressure, 27 °C = 300 K */
  ['vi', 'en'].forEach(function (l) {
    var n = numbersIn(Q['p8tx-p4'].prompt[l]); assert.deepEqual(n, [900, 900, 27, 47, 60, 1800]);
    assert.equal(n[0] * (n[3] - n[2]) / (n[2] + 273), n[4]); assert.equal(n[5] * (n[3] - n[2]) / (n[2] + 273), 120);
    assert.deepEqual(Q['p8tx-p4'].options.map(function (o) { return numbersIn(o.text[l])[0]; }), [120, 60, 240]);
  });
  /* a1: the colder the day of laying, the more is left to expand */
  var d = numbersIn(Q['p8tx-a1'].prompt.vi); assert.ok(d[0] < d[1]); assert.match(Q['p8tx-a1'].options[0].text.vi, /Đoạn A/);
});

test('p8-thermal-expansion figures: taller tower above the dashed line, concentric strip with A outside, equal balls, lake layers', function () {
  var L = readLesson(), svg = L.steps.hook.figure.svg, tw = Array.from(svg.matchAll(/<path class="tower" d="([^"]+)"/g), function (m) { return Math.min.apply(null, pathPoints(m[1]).flat().map(function (p) { return p[1]; })); });
  assert.equal(tw.length, 2); assert.ok(tw[1] < tw[0]); assert.ok(svg.includes('M300,' + tw[1] + ' V' + tw[0]), 'the 7 cm mark spans the difference');
  assert.match(svgWords(svg, 'vi'), /phóng đại/); assert.match(svgWords(svg, 'en'), /exaggerated/);
  svg = L.steps.why.blocks[0].items[1].svg; var o = polyline(svg, 'outer'), i = polyline(svg, 'inner'), c = [296, 184];
  function radius(p) { return Math.hypot(p[0] - c[0], p[1] - c[1]); }
  o.forEach(function (p, k) { near(radius(p), radius(o[0]), 0.2); near(radius(o[k]) - radius(i[k]), 12, 0.2, 'joined strips'); }); assert.ok(length(o) > length(i) && bulge(o) > 30, 'A is longer, outside, visibly curved');
  assert.match(svg, /class="outer"[^>]*stroke="#d97706"/); assert.match(svgWords(svg, 'vi'), /A nở nhiều.*B nở ít.*Vẽ phóng đại/); assert.match(svgWords(svg, 'en'), /A: more.*B: less.*Exaggerated/);
  var balls = centers(questions(L)['p8tx-p1'].figure.svg, 'ball'); assert.equal(balls.length, 2); assert.equal(balls[0].r, balls[1].r);
  var lake = labels(L.steps.why.blocks[0].items[2].svg, 'vi').sort(function (a, b) { return a.y - b.y; }).map(function (t) { return numbersIn(t.txt); }); assert.deepEqual(lake, [[0], [1, 2, 3], [4]]);
});

test('p8-thermal-expansion widget: real events; heating counts when let go, water only with the button at 4 °C', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['t-compare', 't-bimetallic', 't-water4c']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], 'Mới mở trò khám phá chưa được xong nhiệm vụ nào');
  drop(w, 40); assert.deepEqual(w.calls, [], 'Kéo dưới 60 °C không được tính xong');
  pass(w, [55, 60, 65, 70, 60, 55]); assert.deepEqual(w.calls, [], 'passing 60 °C is not enough'); drop(w, 55); assert.deepEqual(w.calls, []);
  drop(w, 60); assert.deepEqual(w.calls, ['t-compare']);
  /* a hot bar chart does not carry over: the strip opens straight at 20 °C and cannot be cooled below it */
  w.press({ mode: 'bimetallic' }); assert.equal(w.press({ mode: 'bimetallic' }).getAttribute('aria-pressed'), 'true'); assert.equal(w.ranges()[0].value, '20'); assert.deepEqual(range(w), [20, 80, 5]); assert.deepEqual(w.calls, ['t-compare']);
  pass(w, [60, 80, 40]); drop(w, 40); assert.equal(w.calls.length, 1); drop(w, 65); assert.deepEqual(w.calls, ['t-compare', 't-bimetallic']);
  /* water: moving through or stopping at 4 °C does nothing; the button does, only there */
  w.press({ mode: 'water' }); assert.equal(w.ranges()[0].value, '0'); assert.deepEqual(range(w), [0, 8, 1]);
  for (var v = 0; v <= 8; v++) drop(w, v); assert.equal(w.calls.length, 2, 'Thanh trượt đi ngang 4 °C không được tính xong');
  [0, 1, 2, 3, 5, 6, 7, 8].forEach(function (t) { drop(w, t); w.press({ role: 'check-density' }); assert.match(w.says('vi'), /^Chưa phải/); }); assert.equal(w.calls.length, 2, 'Đặt sai nhiệt độ không được tính xong nước 4 °C');
  drop(w, 4); assert.equal(w.calls.length, 2); w.press({ role: 'check-density' }); assert.deepEqual(w.calls, ['t-compare', 't-bimetallic', 't-water4c']); assert.match(w.says('vi'), /^Đúng! Nước đặc nhất ở 4 °C/);
  /* going round again reports nothing twice; the button is only shown for water */
  MODE_IDS.forEach(function (m) { w.press({ mode: m }); var b = w.root.all(function (e) { return e.getAttribute('data-check-density'); })[0]; assert.equal(b.getAttribute('style') === 'display:none', m !== 'water'); if (m !== 'water') drop(w, 80); }); assert.equal(w.calls.length, 3);
  w = mount(); checkControls(w, function () { pass(w, [25, 30, 60]); w.press({ mode: 'water' }); drop(w, 3); w.press({ mode: 'bimetallic' }); drop(w, 60); });
  /* negative cases */
  var camel = mount(function (s) { return s.replace(/\bon(click|input|change):/g, function (_, n) { return 'on' + n[0].toUpperCase() + n.slice(1) + ':'; }); }); drop(camel, 60); assert.deepEqual(camel.calls, []);
  var eager = mount(function (s) { return s.replace('oninput: function () { move(); draw(); }', 'oninput: function () { move(); if (state.temp >= 60) state.testedHot = true; draw(); report(); }'); }); pass(eager, [60, 40]); assert.deepEqual(eager.calls, ['t-compare'], 'negative: a task ticked in passing');
});

test('p8-thermal-expansion widget: picture and words true in every state, nothing shown before it is found', function () {
  var M = load({ lessons: [ID] }).KL.widgets[WIDGET].model, last = -1;
  eachState(function (w, s) {
    var svg = w.svg(), V = w.says('vi'), E = w.says('en'), where = JSON.stringify(s);
    if (s.mode === 'bars') {
      var bars = tags(svg, 'rect').filter(function (t) { return attr(t, 'class') === 'bar'; }).map(function (t) { return num(t, 'width'); });
      assert.deepEqual(bars, ['air', 'water', 'aluminum', 'copper', 'iron'].map(function (id) { return M.lengthAt(id, s.t); }), where);
      assert.match(V, /không theo tỉ lệ thật/); assert.match(E, /not the true ratio/); assert.doesNotMatch(V + E, /[Kk]hông khí|Air grows/);
    } else if (s.mode === 'bimetallic') {
      var c = polyline(svg, 'copper'), i = polyline(svg, 'iron'), b = bulge(c);
      if (s.t === 20) { near(b, 0, 0.01, 'straight at 20 °C'); near(length(c), length(i), 0.1); assert.equal(M.bimetallicBend(s.t), 'straight'); last = 0; }
      else { assert.ok(b > last + 1.5, where + ' curves more than before'); assert.ok(length(c) > length(i), 'copper longer'); assert.equal(M.bimetallicBend(s.t), 'iron'); assert.ok(c[c.length - 1][1] > c[0][1], 'bends down, toward iron'); last = b; }
      assert.equal(/cong về phía sắt/.test(V), s.t >= 60, where); assert.equal(/toward iron/.test(E), s.t >= 60, where); assert.match(V, /Vẽ phóng đại/); assert.match(E, /Exaggerated/);
    } else {
      var now = centers(svg, 'now')[0], dots = centers(svg, 'seen').concat(now), top = Math.min.apply(null, dots.map(function (d) { return d.y; })), right = s.found || (s.pressed && s.t === 4);
      if (dots.some(function (d) { return d.x === 72 + 4 * 36; })) assert.equal(dots.filter(function (d) { return d.y === top; })[0].x, 72 + 4 * 36, 'highest dot at 4 °C');
      assert.equal(/class="curve"/.test(svg), !!right, where); assert.equal(/đặc nhất ở 4 °C/.test(V), !!(s.t === 4 && s.pressed), where);
      var ticks = labels(svg, 'vi').filter(function (t) { return /^\d$/.test(t.txt); }); assert.deepEqual(ticks.map(function (t) { return t.txt; }), ['0', '2', '4', '6', '8']); assert.equal(new Set(Array.from(svg.matchAll(/<text([^>]*)>\d<\/text>/g), function (m) { return attr(m[1], 'fill'); })).size, 1, 'the 4 is not marked');
      if (!right) assert.equal(/#dc2626/.test(svg), false, where);
    }
    assert.deepEqual(numbersIn(V).sort(), numbersIn(E).sort(), where);
  });
  /* the dots follow the real densities (kg/m³): same order from low to high on each side of 4 °C */
  var real = [999.84, 999.90, 999.94, 999.96, 999.97, 999.96, 999.94, 999.90, 999.85];
  for (var t = 0; t < 8; t++) assert.equal(M.densityTrend(t < 4 ? t : t + 1), real[t + 1] > real[t] ? 'increase' : 'decrease');
});

test('p8-thermal-expansion: luật 91 — mọi chữ trong mọi hình và mọi trạng thái khám phá nằm gọn, không đè, và tự kiểm âm', function () {
  var figs = allSvgs(readLesson().steps); assert.equal(new Set(figs.map(function (f) { return f[1]; })).size, 6);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, s) { checkRule91Svg(w.svg(), 'widget ' + JSON.stringify(s)); });
  rule91Negatives();
});

test('p8-thermal-expansion: no number set or result was solved or shown earlier in the lesson', function () {
  var states = []; eachState(function (w) { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  /* chk1 asks to read the chart of chain 1, so it names the same volume and temperatures */
  checkSeenBefore(readLesson(), states, 'p8tx-p4', function (old, id) { return id === 'p8tx-chk1' && old === 'chain 1'; });
});

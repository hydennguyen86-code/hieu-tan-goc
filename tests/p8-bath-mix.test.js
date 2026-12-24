'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'p8-bath-mix';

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
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:cm[²³]?|kg|m³|mol|Joulemeter)(?![a-z])/g, ''))), name + ': no vi/en class');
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
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; this.style = {}; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; },
    get textContent() { return this.own + this.children.map(function (c) { return c.textContent; }).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get innerHTML() { return this.html; },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); },
    removeAttribute: function (k) { delete this.attrs[k]; },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener: function (k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild: function (c) {
      if (c.tag === '#frag') { c.children.slice().forEach(this.appendChild, this); return c; }
      this.children.push(c); c.parentNode = this; return c;
    },
    removeChild: function (c) { this.children = this.children.filter(function (x) { return x !== c; }); c.parentNode = null; return c; },
    dispatch: function (type) { var me = this; if ('disabled' in this.attrs) return; (this.ls[type] || []).forEach(function (f) { f({ type: type, target: me, currentTarget: me }); }); },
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
function seenBefore(lesson, states, skipData) {   // skipData(scene, question): pairs whose shared numbers mean nothing
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      var q = sc.q; if (!q || q.type === 'open') return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + q.unit[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
      if (q.type !== 'numeric' && /^\p{L}+$/u.test(ans)) re = /(?!)/;   // a single word such as "Higher" says nothing by itself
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
function same(a, b, m) { assert.deepEqual(JSON.parse(JSON.stringify(a)), b, m); }
/** All drawn elements of one kind and class, as attribute strings. */
function drawn(svg, kind, cls) { return Array.from(svg.matchAll(new RegExp('<' + kind + '\\b([^>]*)/>', 'g')), function (m) { return m[1]; }).filter(function (t) { return !cls || attr(t, 'class') === cls; }); }
/** Every drawn label with its place. */
function labels(svg, lang) { return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'en' ? 'vi' : 'en'); }).map(function (m) { return { txt: m[2], x: num(m[1], 'x'), y: num(m[1], 'y') }; }); }

/* ================= p8-bath-mix ================= */
var WIDGET = 'p8-bath-mix/bath-mixer';
var SIDES = ['cold', 'mid', 'hot'];
function near(a, b, tol, msg) { assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b); }
function vi1(x) { return String(x).replace('.', ','); }
function model() { return load({ lessons: [ID] }).KL.widgets[WIDGET].model; }
function open(side) { var w = mount(); if (side) w.press({ 'pred-side': side }); return w; }
/** Every state a pupil can reach, by real clicks: not predicted (3), then hot water 0 to 2.2 L in steps of 0.1 L with and without the loss. */
function eachState(visit) {
  [null, 'mid', 'hot'].forEach(function (p) { visit(open(p), { predicted: false, vHot: 1, withLoss: false }); });
  [false, true].forEach(function (loss) {
    var w = open('cold'); visit(w, { predicted: true, vHot: 1, withLoss: false });
    if (loss) w.press({ 'toggle-loss': '1' });
    w.press({ ladle: 'reset' }); visit(w, { predicted: true, vHot: 0, withLoss: loss });
    for (var i = 1; i <= 22; i++) { w.press({ ladle: 'add-small' }); visit(w, { predicted: true, vHot: i / 10, withLoss: loss }); }
  });
}

test('p8-bath-mix: version 2, header lines, widget model constants, ladle step, and heat balance (Rule 74)', function () {
  var env = load({ lessons: [ID] }), L = readLesson(), M = model();
  assert.equal(L.version, 2);
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8').split('\n');
  assert.equal(src[1], ' * Liên môn: KHTN 8 (Bài 26–27: Năng lượng nhiệt, Q = mcΔt, KNTT tr. 105–111)');
  assert.equal(src[2], ' *         × Toán 8 (Chương VII: Phương trình bậc nhất một ẩn, KNTT tập 2 tr. 57).');
  assert.equal(M.T_COLD, 25); assert.equal(M.T_HOT, 100); assert.equal(M.V_COLD_DEFAULT, 10); assert.equal(M.LADLE_STEP, 0.5); assert.equal(M.SMALL_STEP, 0.1); assert.equal(M.TUB_LOSS_EQ_L, 1);

  var mHook = M.requiredHot(10, 25, 100, 37);
  near(mHook, 120 / 63, 1e-9); assert.equal(mHook.toFixed(1), '1.9');
  var tIdeal = M.mixTemp(10, 25, 1.9, 100, false), tLoss = M.mixTemp(10, 25, 1.9, 100, true);
  near(tIdeal, 37, 0.05); assert.ok(tLoss < tIdeal, 'Tub heat loss must make real bath cooler than ideal');
  assert.equal(M.mixTemp(4, 15, 2, 75, false), 35);
  assert.equal(M.mixTemp(10, 25, 2, 100, false), 37.5);

  /* a rounded value carries "≈", an exact one does not; comma in VI, point in EN */
  same(M.degrees(M.mixTemp(10, 25, 1, 100, false)), { vi: '≈ 31,8 °C', en: '≈ 31.8 °C' });
  same(M.degrees(M.mixTemp(10, 25, 1, 100, true)), { vi: '≈ 31,3 °C', en: '≈ 31.3 °C' });
  same(M.degrees(M.mixTemp(10, 25, 1.9, 100, false)), { vi: '≈ 37,0 °C', en: '≈ 37.0 °C' });
  same(M.degrees(M.mixTemp(10, 25, 2, 100, false)), { vi: '37,5 °C', en: '37.5 °C' });
  same(M.degrees(M.mixTemp(10, 25, 1.5, 100, true)), { vi: '34 °C', en: '34 °C' });
  same(M.degrees(25), { vi: '25 °C', en: '25 °C' });
  /* the label "just right" follows the lesson's 37 to 38 °C, on the rounded value */
  assert.deepEqual([36.9, 36.97, 37, 38, 38.04, 38.06, 25].map(M.zone), ['cool', 'right', 'right', 'right', 'right', 'hot', 'cool']);
  assert.equal(M.pour(2, 0.5), 2.2); assert.equal(M.pour(0.3, -0.5), 0);
});

test('p8-bath-mix: right option in place, all numeric answers recomputed from the texts', function () {
  var L = readLesson(), M = model(), H = L.steps.hook;
  var Q = checkQuestions(L, { 'p8bm-w1': 0, 'p8bm-p1': 0, 'p8bm-p3': 0, 'p8bm-p4': 0, 'p8bm-p6': 0, 'p8bm-a1': 0, 'p8bm-a2': 0, 'p8bm-a3': 0 });
  checkBalance(L); checkLimits(L); same(load({ lessons: [ID] }).KL.validate.lesson(load({ lessons: [ID] }).KL.lessons[ID]), []);
  assert.equal(H.answer, 2);
  ['vi', 'en'].forEach(function (l) {
    assert.deepEqual(H.options.map(function (o) { return numbersIn(o.text[l]); }), [[10], [5], [1.9]], 'the hook options carry no reason');
    function n(id) { return numbersIn(Q[id].prompt[l]); }
    /* w1: the amounts 12 : 38 give 58 °C, more of the 70 °C water */
    assert.deepEqual(n('p8bm-w1'), [20, 70, 58]); near(M.mixTemp(12, 20, 38, 70, false), 58, 1e-9); assert.equal(M.mixTemp(1, 20, 1, 70, false), 45);
    /* p1: equal amounts, the rise equals the drop */
    var a = n('p8bm-p1'); assert.deepEqual(a, [84, 66]); assert.deepEqual(numbersIn(right(Q['p8bm-p1'], l)), [a[0] - a[1]]); near(M.mixTemp(1, a[1] - 18, 1, a[0], false), a[1], 1e-9);
    a = n('p8bm-p2'); assert.deepEqual(a, [2, 100, 8, 25]); assert.equal(M.mixTemp(a[2], a[3], a[0], a[1], false), 40); assert.equal(Q['p8bm-p2'].answer, 40);
    a = n('p8bm-p3'); assert.deepEqual(a, [5, 26, 1, 62, 26, 62, 2, 44]); assert.equal(M.mixTemp(a[0], a[1], a[2], a[3], false), 32); assert.equal((a[1] + a[3]) / 2, 44); assert.equal((a[3] - a[1]) / 2, 18);
    assert.ok(numbersIn(Q['p8bm-p3'].options[0].feedback[l]).includes(32));
    a = n('p8bm-p4').slice(-4); assert.deepEqual(a, [6, 20, 2, 60]); assert.equal(M.mixTemp(a[0], a[1], a[2], a[3], false), 30); assert.equal(right(Q['p8bm-p4'], l), '30 °C');
    a = n('p8bm-p5'); assert.deepEqual(a, [12, 22, 37, 97]); assert.equal(M.requiredHot(a[0], a[1], a[3], a[2]), 3); assert.equal(Q['p8bm-p5'].answer, 3);
    /* p6: the tub takes heat like k parts of water; the same tub at 30 °C gives a value between the two printed ones */
    a = n('p8bm-p6'); assert.deepEqual(a, [36, 20, 34.4, 30]);
    var share = (a[0] - a[2]) / (a[0] - a[1]), warm = a[0] - share * (a[0] - a[3]); near(warm, 35.4, 1e-9); assert.ok(warm > a[2] && warm < a[0]);
    assert.deepEqual(numbersIn(right(Q['p8bm-p6'], l)), [34.4, 36]);
  });
  /* a2: cold first, stirred: the temperature only climbs, never above the final value; hot first starts at 100 °C */
  var last = 0; for (var v = 0; v <= 1.9001; v += 0.1) { var t = M.mixTemp(10, 25, v, 100, false); assert.ok(t >= last && t <= M.mixTemp(10, 25, 1.9, 100, false) + 1e-6); last = t; }
  assert.equal(M.mixTemp(0, 25, 1.9, 100, false), 100);
});

test('p8-bath-mix: bath safety in every text', function () {
  var L = readLesson(), all = JSON.stringify(L), strings = [];
  (function walk(v) { if (v && typeof v === 'object') { if (typeof v.vi === 'string') strings.push(v); Object.keys(v).forEach(function (k) { walk(v[k]); }); } })(L);
  var w = mount(); strings.push({ vi: w.root.text('vi'), en: w.root.text('en') });
  function range(s) {   // 37–38 °C only next to "an adult measures with a thermometer"
    if (/37\s*[–-]\s*38/.test(s.vi) || /37\s*[–-]\s*38/.test(s.en)) { assert.match(s.vi, /37–38 °C, người lớn đo bằng nhiệt kế/); assert.match(s.en, /37–38 °C, an adult checks with a thermometer/); return 1; }
    return 0;
  }
  assert.ok(strings.map(range).reduce(function (a, b) { return a + b; }) >= 3);
  assert.throws(function () { range({ vi: 'Nhúng khuỷu tay (~37–38 °C)', en: 'Elbow (~37–38 °C)' }); }, 'negative');
  assert.doesNotMatch(all, /bỏng nặng|severe scald|45–50/, 'no unsourced threshold');
  strings.forEach(function (s) { if (/45 °C/.test(s.vi)) assert.doesNotMatch(s.vi, /bỏng/); });
  var warn = L.steps.why.blocks.find(function (b) { return b.kind === 'warning'; }).text;
  [/Chỉ người lớn rót nước nóng/, /Không bao giờ để bé một mình/, /dù một giây/, /báo người lớn/, /nước mát khoảng 20 phút/, /không đá/, /không kem đánh răng/, /không nước mắm/].forEach(function (re) { assert.match(warn.vi, re); });
  [/Only an adult pours hot water/, /Never leave a baby alone/, /not for a second/, /tell an adult/, /cool water over it about 20 minutes/, /no ice, toothpaste or fish sauce/].forEach(function (re) { assert.match(warn.en, re); });
  var A4 = L.steps.apply.questions[3], r5 = L.steps.review.cards[4];
  [A4.model, r5.back].forEach(function (s) { assert.match(s.vi, /dù một giây cũng không rời/); assert.match(s.en, /never leaving even for a second/); assert.match(s.vi, /lạnh trước/); assert.match(s.en, /cold water first/); });
  assert.match(w.root.text('vi'), /chỉ người lớn rót nước nóng và đo bằng nhiệt kế trước khi cho bé vào/); assert.match(w.root.text('en'), /only an adult pours hot water and checks with a thermometer before the baby gets in/);
  /* every wrong option of a1, a3 that is dangerous says so */
  [0, 2].forEach(function (i) { L.steps.apply.questions[i].options.slice(1).forEach(function (o) { assert.match(o.feedback.vi, /^Nguy hiểm!/); assert.match(o.feedback.en, /^Dangerous!/); }); });
  /* one way of addressing the pupil; "em" only in "em bé" */
  strings.forEach(function (s) { assert.doesNotMatch(s.vi.replace(/em bé/g, ''), /(?<![\p{L}])em(?![\p{L}])/iu, s.vi); });
  /* the elbow test is asked in a3: nothing before a3 mentions it */
  ['vi', 'en'].forEach(function (l) { var list = scenes(L, [], l), at = list.findIndex(function (s) { return s.name === 'p8bm-a3'; }); list.slice(0, at).forEach(function (s) { assert.doesNotMatch(s.text, /khuỷu|elbow/i, s.name); }); });
  var link = L.steps.summary.links.find(function (x) { return x.lesson === 'p8-thermal-energy'; }); assert.doesNotMatch(link.note.vi + link.note.en, /Q = mc/);
});

test('p8-bath-mix figures: true to scale, no answer drawn', function () {
  var L = readLesson(), axis = L.steps.why.blocks[0].items[0].svg, line = L.steps.practice.questions[3].figure.svg, hook = L.steps.hook.figure.svg;
  var x = drawn(axis, 'circle', 'dot').map(function (t) { return num(t, 'cx'); }); assert.equal(x.length, 3);
  near((x[1] - x[0]) / (x[2] - x[0]), (35 - 15) / (75 - 15), 1e-3, '35 °C in its place'); assert.equal(drawn(axis, 'rect', 'litre').length, 4 + 2, 'one square for each litre');
  var ticks = drawn(line, 'line', 'tick').map(function (t) { return num(t, 'x1'); }); assert.equal(ticks.length, 5);
  ticks.forEach(function (t, i) { near(t, ticks[0] + i * (ticks[4] - ticks[0]) / 4, 1e-9); });
  assert.equal(drawn(line, 'circle').length, 0, 'the p4 figure must not leak the 30 °C answer with a dot');
  var q = labels(line, 'vi').find(function (t) { return /t = \?/.test(t.txt); }); assert.ok(q && q.y < 60, 't = ? stands in its own row, away from the axis');
  assert.doesNotMatch(svgWords(hook, 'vi') + svgWords(hook, 'en') + L.steps.hook.figure.alt.vi, /1[.,]9/); assert.match(svgWords(hook, 'vi'), /\? L/);
  /* widget: the thermometer column ends at the shown temperature, the water rises with the litres */
  var M = model(), base = { vCold: 10, withLoss: false, predicted: true, chosenSide: 'cold' };
  function pic(v, loss) { return M.picture(Object.assign({}, base, { vHot: v, withLoss: !!loss })); }
  [0, 1, 1.9, 2.2].forEach(function (v) { near(num(drawn(pic(v), 'rect', 'mercury')[0], 'y'), 210 - 2 * (M.mixTemp(10, 25, v, 100, false) - 20), 0.06); });
  assert.ok(num(drawn(pic(1, true), 'rect', 'mercury')[0], 'y') > num(drawn(pic(1), 'rect', 'mercury')[0], 'y'), 'cooler with the loss');
  function top(v) { return pathPoints(attr(drawn(pic(v), 'path', 'water')[0], 'd')).flat()[0][1]; } near(top(0) - top(2), 16, 0.11); assert.ok(top(2.2) > 116, 'below the rim');
});

test('p8-bath-mix widget: real events; nothing before the prediction; each task only when its text is followed', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['predict-side', 'toggle-loss']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], 'Mới mở trò khám phá chưa được xong nhiệm vụ nào');
  assert.match(w.says('vi'), /Nước 100 °C: 1 L/, 'opens with the 1 L of the task'); assert.match(tasks[0].text.vi, /1 L nước 100 °C với 10 L nước 25 °C/);
  /* locked before the prediction: the loss and the ladles do nothing */
  w.press({ 'toggle-loss': '1' }); w.press({ ladle: 'add' }); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /Nước 100 °C: 1 L/);
  function noResult() { assert.doesNotMatch(w.says('vi') + w.says('en') + svgWords(w.svg(), 'vi'), /3[1-689]|≈/); assert.equal(drawn(w.svg(), 'rect', 'mercury').length, 0); assert.match(svgWords(w.svg(), 'vi'), /\? °C/); }
  noResult();
  ['hot', 'mid'].forEach(function (s) { w.press({ 'pred-side': s }); assert.deepEqual(w.calls, [], 'Chọn sai hướng nghiêng không được tính xong'); noResult(); assert.match(w.says('vi'), /Chưa đúng/); });
  var b = w.press({ 'pred-side': 'cold' }); assert.deepEqual(w.calls, ['predict-side']); assert.equal(b.getAttribute('aria-pressed'), 'true');
  assert.match(w.says('vi'), /Đúng rồi!.*≈ 31,8 °C/); assert.match(w.says('en'), /Right!.*≈ 31\.8 °C/);
  /* the right prediction stays */
  w.press({ 'pred-side': 'hot' }); assert.doesNotMatch(w.says('vi'), /Chưa đúng/); assert.equal(b.getAttribute('aria-pressed'), 'true');
  /* loss with 0 L of hot water changes nothing, so it does not count; it does once there is hot water */
  w.press({ ladle: 'reset' }); var loss = w.press({ 'toggle-loss': '1' }); assert.equal(loss.getAttribute('aria-pressed'), 'true'); assert.deepEqual(w.calls, ['predict-side']);
  w.press({ ladle: 'add' }); assert.deepEqual(w.calls, ['predict-side', 'toggle-loss']);
  w.press({ 'toggle-loss': '1' }); w.press({ 'toggle-loss': '1' }); assert.equal(w.calls.length, 2, 'each task is reported once');
  /* the straight way of the task list */
  w = open('cold'); w.press({ 'toggle-loss': '1' }); assert.deepEqual(w.calls, ['predict-side', 'toggle-loss']); assert.match(w.says('vi'), /≈ 31,3 °C.*≈ 31,8 °C/);
  /* hook answer found with the small ladle */
  w = open('cold'); w.press({ ladle: 'add' }); for (var i = 0; i < 4; i++) w.press({ ladle: 'add-small' }); assert.match(w.says('vi'), /Nước 100 °C: 1,9 L.*≈ 37,0 °C/);
  /* buttons are built once, look like buttons, and tell their state inside wk-seg */
  w = mount(); var before = w.buttons(); assert.equal(before.length, 8); w.press({ 'pred-side': 'cold' }); w.press({ ladle: 'sub' }); w.buttons().forEach(function (x, i) { assert.equal(x, before[i]); });
  before.forEach(function (x) { assert.match(x.className, /\bwk-btn\b/); if (x.getAttribute('data-ladle')) assert.equal(x.getAttribute('aria-pressed'), null); else assert.match(x.parentNode.className, /\bwk-seg\b/); });
  /* negative: camel-case events never fire in the app; without the hot-water condition the second task would finish itself */
  var broken = mount(function (s) { return s.replace(/\bonclick: onclick/g, 'onClick: onclick'); }); broken.press({ 'pred-side': 'cold' }); assert.deepEqual(broken.calls, []);
  var loose = mount(function (s) { return s.replace(' && s.vHot > 0', ''); }); loose.press({ 'pred-side': 'cold' }); loose.press({ ladle: 'reset' }); loose.press({ 'toggle-loss': '1' }); assert.equal(loose.calls.length, 2, 'negative: counted with no hot water');
});

test('p8-bath-mix widget: picture, amounts and message agree in every state', function () {
  var M = model(), n = 0;
  eachState(function (w, s) {
    n++; var V = w.says('vi'), E = w.says('en'), svg = w.svg(), where = JSON.stringify(s);
    assert.deepEqual(numbersIn(V), numbersIn(E), where); assert.doesNotMatch(V, /\d\.\d/); assert.doesNotMatch(E, /\d,\d/);
    assert.ok(svgWords(svg, 'vi').includes('Trong chậu: ' + vi1(Math.round((10 + s.vHot) * 10) / 10) + ' L'), where);
    if (!s.predicted) return;
    var t = M.mixTemp(10, 25, s.vHot, 100, s.withLoss), d = M.degrees(t);
    assert.ok(svgWords(svg, 'vi').includes(d.vi) && svgWords(svg, 'en').includes(d.en) && V.includes(d.vi), where);
    var z = { cool: 'Còn mát', right: 'Ấm vừa', hot: 'Hơi nóng' }[M.zone(t)]; assert.ok(svgWords(svg, 'vi').includes(z), where);
    if (s.withLoss && s.vHot) assert.ok(V.includes(M.degrees(M.mixTemp(10, 25, s.vHot, 100, false)).vi), 'both values to compare');
  });
  assert.equal(n, 3 + 2 * 24);
});

test('p8-bath-mix reading order: no result, number set or right option was seen before its question', function () {
  var states = []; eachState(function (w) { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  checkSeenBefore(readLesson(), states, 'p8bm-p6');
  states.forEach(function (s) { assert.doesNotMatch(plain(s.vi) + plain(s.en), /(?<![\d.])(?:40|30|18|34\.4) °c/); });
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 8);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, s) { checkRule91Svg(w.svg(), JSON.stringify(s)); });
  rule91Negatives();
});

'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'p8-thermal-energy';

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

/* ================= p8-thermal-energy ================= */
var WIDGET = 'p8-thermal-energy/heat-lab';
var MASSES = [100, 200], MINUTES = [0, 1, 2, 3];
function near(a, b, tol, msg) { assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b); }
function vi1(x) { return String(x).replace('.', ','); }
function model() { return load({ lessons: [ID] }).KL.widgets[WIDGET].model; }
/** Every state a pupil can reach, by real clicks. */
function eachState(visit) {
  MASSES.forEach(function (g) { MINUTES.forEach(function (m) { var w = mount(); w.press({ mass: String(g) }); w.press({ min: String(m) }); visit(w, { mass: g, minutes: m }); }); });
}
/** Arrows of a molecule: from its centre to the tip, with the length. */
function motions(svg) {
  return Array.from(svg.matchAll(/<path (?:class="motion" )?d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M[^"]*"[^>]*\/><circle class="(mol[a-z-]*)" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g), function (m) {
    assert.deepEqual([m[1], m[2]], [m[6], m[7]], 'the arrow starts at its molecule');
    return { x: +m[1], y: +m[2], tx: +m[3], ty: +m[4], cls: m[5], r: +m[8], len: Math.hypot(m[3] - m[1], m[4] - m[2]) };
  });
}
function water(svg) { return drawn(svg, 'rect', 'water').map(function (t) { return { l: num(t, 'x'), t: num(t, 'y'), r: num(t, 'x') + num(t, 'width'), b: num(t, 'y') + num(t, 'height'), w: num(t, 'width'), h: num(t, 'height') }; }); }

test('p8-thermal-energy: version 2, header line, model tốc độ chuyển động nhiệt, năng lượng nhiệt và độ tăng nhiệt độ', function () {
  var env = load({ lessons: [ID] }), m = model();
  assert.equal(readLesson().version, 2);
  assert.equal(fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8').split('\n')[0], '/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương VI Bài 26–27 (Năng lượng nhiệt và nội năng). Tự soạn 100%. */');
  assert.ok(m.speedAt(80) > m.speedAt(25), 'Nước nóng hơn phải có tốc độ phân tử lớn hơn');
  assert.equal(m.heat(1, 21), 1260); assert.equal(m.heat(3, 21), 3780); assert.equal(m.POWER, 21); assert.equal(m.START, 25);
  assert.equal(m.tempRise(1260, 100), 3); assert.equal(m.tempRise(1260, 200), 1.5);
  // Kiểm lại số câu p8te-p3
  assert.equal(m.tempRise(4200, 250), 4); assert.equal(m.tempRise(8400, 250), 8); assert.equal(m.tempRise(6300, 250), 6);
  /* tasks: only the setting named in the text, only a comparison at the same number of minutes */
  same(m.tasksDone({ mass: 100, minutes: 1, seen: { '100@1': true } }), { 't-heat': true });
  same(m.tasksDone({ mass: 200, minutes: 1, seen: { '200@1': true } }), {}); same(m.tasksDone({ mass: 100, minutes: 2, seen: {} }), {});
  same(m.tasksDone({ mass: 200, minutes: 3, seen: { '100@3': true, '200@3': true } }), { 't-hot': true, 't-mass': true });
  same(m.tasksDone({ mass: 200, minutes: 2, seen: { '100@1': true, '200@2': true } }), {}); same(m.tasksDone({ mass: 200, minutes: 0, seen: { '100@0': true, '200@0': true } }), {});
});

test('p8-thermal-energy: right option in place, values recomputed from the texts, limits', function () {
  var L = readLesson(), m = model(), env = load({ lessons: [ID] });
  var Q = checkQuestions(L, { 'p8te-chk1': 0, 'p8te-p1': 0, 'p8te-p2': 0, 'p8te-p3': 0, 'p8te-p4': 0, 'p8te-a1': 0, 'p8te-a2': 0 });
  checkBalance(L); checkLimits(L); same(env.KL.validate.lesson(env.KL.lessons[ID]), []); assert.equal(L.steps.hook.answer, 0);
  ['vi', 'en'].forEach(function (l) {
    L.steps.hook.options.forEach(function (o) { assert.ok(wordCount(o.text[l]) <= 5, 'hook options without reasons'); });
    var a = numbersIn(Q['p8te-p2'].prompt[l]); assert.deepEqual(a.slice(0, 4), [200, 80, 50000, 25]);
    assert.equal(a[2] / (a[0] / 1000), 250000); assert.ok(numbersIn(Q['p8te-p2'].options[0].feedback[l]).includes(250000)); assert.deepEqual(numbersIn(Q['p8te-p2'].explain[l]), [50000, 0.2]);
    a = numbersIn(Q['p8te-p3'].prompt[l]); assert.deepEqual(Array.from(new Set(a)).sort(function (x, y) { return x - y; }), [4, 6, 250, 4200]);
    assert.deepEqual(Q['p8te-p3'].options.map(function (o) { return numbersIn(o.text[l])[0]; }), [4200 / 4 * 6, 4200 * 2, 4200 / 6 * 4]);
    assert.equal(m.tempRise(numbersIn(right(Q['p8te-p3'], l))[0], 250), 6);
    a = numbersIn(Q['p8te-a1'].prompt[l]); assert.deepEqual(a, [55, 20]); assert.ok(a[0] > a[1]);
    assert.ok(numbersIn(Q['p8te-a1'].explain[l]).join() === '55,20');
  });
});

test('p8-thermal-energy: có cảnh báo an toàn, joulemeter đo điện năng, ba đại lượng tách bạch, summary.links và connect SVG', function () {
  var L = readLesson(), all = JSON.stringify(L) + mount().root.text('vi') + mount().root.text('en');
  var warn = L.steps.why.blocks.find(function (b) { return b.type === 'callout' && b.kind === 'warning'; }); assert.ok(warn, 'Phải có callout cảnh báo an toàn nước nóng / dây đốt trong bước why');
  [/cùng người lớn/, /Không chạm tay/, /12 V/, /nước mát khoảng 20 phút/, /không chườm đá/, /báo người lớn/].forEach(function (re) { assert.match(warn.text.vi, re); });
  [/with an adult/, /Never touch/, /12 V/, /cool water over it about 20 minutes/, /no ice/, /tell an adult/].forEach(function (re) { assert.match(warn.text.en, re); });
  assert.match(L.steps.hook.scenario.vi, /Người lớn rót/); assert.match(L.steps.hook.scenario.vi, /lượng nước bằng nhau/); assert.match(L.steps.apply.questions[0].prompt.vi, /^Người lớn/); assert.match(L.steps.apply.questions[2].prompt.vi, /^Người lớn/);
  /* the joulemeter measures the electrical energy supplied to the coil, everywhere it is defined */
  [L.steps.why.blocks[0].items[1].text, L.steps.summary.keyPoints[2].text, L.steps.review.cards[4].back].forEach(function (t) { assert.match(t.vi, /điện năng cấp cho dây đốt/); assert.match(t.en, /electrical energy supplied to the coil/); });
  assert.doesNotMatch(all, /[Jj]oulemeter đo năng lượng nhiệt|joulemeter measures thermal|joulemeter supplies|dùng joulemeter cung cấp/);
  assert.doesNotMatch(all, /heat rises/i);
  assert.ok(L.steps.summary.links.some(function (x) { return x.lesson === 'c7-molecules'; }));
  var connects = L.steps.practice.questions.filter(function (q) { return q.kind === 'connect'; }); assert.ok(connects.length >= 1); assert.ok(connects[0].figure && connects[0].figure.svg.includes('<svg'));
  /* the hook answer is printed nowhere before it is asked */
  assert.doesNotMatch(L.summary.vi, /nhanh/); assert.doesNotMatch(L.summary.en, /fast/);
});

test('p8-thermal-energy figures: same molecules, longer arrows when hot, arrows inside the water, equal ink drops', function () {
  var L = readLesson(), motion = L.steps.why.blocks[0].items[0].svg, connect = L.steps.practice.questions[0].figure.svg, hook = L.steps.hook.figure.svg;
  [motion, connect].forEach(function (svg) {
    var all = motions(svg), cold = all.filter(function (a) { return a.cls === 'mol-cold'; }), hot = all.filter(function (a) { return a.cls === 'mol-hot'; }), box = water(svg);
    assert.equal(cold.length, 6); assert.equal(hot.length, 6, 'Số phân tử cốc lạnh và cốc nóng phải bằng nhau');
    assert.equal(drawn(svg, 'circle').length, 12); assert.ok(all.every(function (a) { return a.r === all[0].r; }), 'Phân tử nóng và lạnh phải cùng kích thước');
    cold.forEach(function (a, i) { assert.ok(hot[i].len > 1.5 * a.len, 'hot arrow longer'); });
    [[cold, box[0]], [hot, box[1]]].forEach(function (g) { g[0].forEach(function (a) { assert.ok(a.tx > g[1].l && a.tx < g[1].r && a.ty > g[1].t && a.ty < g[1].b, 'arrow inside the water'); }); });
    /* not a stream: the arrows point to every side */
    ['tx', 'ty'].forEach(function (k) { var d = hot.map(function (a) { return a[k] - a[k[1]]; }); assert.ok(d.some(function (v) { return v > 5; }) && d.some(function (v) { return v < -5; }), k); });
    near(box[0].h, box[1].h, 1e-9); near(box[0].w, box[1].w, 1e-9);
  });
  var ink = drawn(hook, 'circle', 'ink'), cups = water(hook); assert.equal(ink.length, 2); assert.equal(num(ink[0], 'r'), num(ink[1], 'r'), 'the hook does not show the answer'); assert.equal(cups[0].t, cups[1].t); assert.equal(cups[0].h, cups[1].h);
  assert.equal(L.steps.summary.keyPoints[1].svg === hook, false, 'internal energy has its own picture');
});

test('p8-thermal-energy widget: twice the mass is twice the water and twice the molecules; words and picture agree in every state', function () {
  var m = model(), len0 = null;
  eachState(function (w, s) {
    var svg = w.svg(), V = w.says('vi'), E = w.says('en'), where = JSON.stringify(s), a = motions(svg), box = water(svg)[0], v = m.values(s);
    assert.equal(a.length, 6 * s.mass / 100, where); assert.equal(box.h, 70 * s.mass / 100, where); assert.equal(box.w, 140);
    a.forEach(function (x) { assert.ok(x.tx > box.l + 2 && x.tx < box.r - 2 && x.ty > box.t && x.ty < box.b - 2 && x.r === 7, where + ' arrow in the water'); near(x.len, m.arrowLength(v.temp), 0.12, where); });
    if (len0 === null) len0 = a[0].len;
    if (s.minutes) assert.ok(a[0].len > len0 + 1.5, where + ' longer than before heating'); else near(a[0].len, len0, 1e-9);
    near(num(drawn(svg, 'rect', 'mercury')[0], 'y'), 196 - 7.5 * (v.temp - 20), 0.01, where);
    assert.ok(['25 °C', '30 °C', '35 °C'].every(function (t) { return labels(svg, 'vi').some(function (x) { return x.txt === t; }); }), 'numbers on the thermometer');
    assert.equal(v.E, 1260 * s.minutes); near(v.dT, 1260 * s.minutes / (4.2 * s.mass), 1e-9, 'every shown rise is exact');
    assert.ok(svgWords(svg, 'vi').includes(vi1(v.temp) + ' °C') && svgWords(svg, 'en').includes(v.temp + ' °C'), where);
    assert.deepEqual(numbersIn(V), numbersIn(E), where); assert.doesNotMatch(V + E, /\+0/); assert.doesNotMatch(E, /\d,\d/); assert.doesNotMatch(V, /\d\.\d/);
    if (s.minutes) assert.match(V, new RegExp('nóng thêm ' + vi1(v.dT).replace('.', '\\.') + ' °C')); else assert.match(V, /Chưa đun\. Nhìn độ dài các mũi tên/);
    assert.doesNotMatch(V + E, /nội năng|nhanh hơn|internal energy|faster/i, 'the lab does not answer p1');
  });
  near(m.arrowLength(34) - m.arrowLength(25), 11.4, 0.5);
});

test('p8-thermal-energy widget: real events, 0 nhiệm vụ lúc mở, each task only when its text is followed', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['t-heat', 't-hot', 't-mass']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.match(tasks[0].text.vi, /100 g nước trong 1 phút/); assert.match(tasks[1].text.vi, /3 phút/); assert.match(tasks[2].text.vi, /100 g và 200 g nước trong cùng số phút/);
  assert.deepEqual(w.calls, [], 'Mới mở trò khám phá chưa được xong nhiệm vụ nào');
  w.press({ min: '0' }); assert.deepEqual(w.calls, [], 'Bấm 0 phút không được tính xong nhiệm vụ');
  assert.equal(w.press({ min: '1' }).getAttribute('aria-pressed'), 'true'); assert.deepEqual(w.calls, ['t-heat']);
  w.press({ min: '3' }); assert.deepEqual(w.calls, ['t-heat', 't-hot']);
  assert.equal(w.press({ mass: '200' }).getAttribute('aria-pressed'), 'true'); assert.deepEqual(w.calls, ['t-heat', 't-hot', 't-mass']);
  w.press({ min: '1' }); w.press({ mass: '100' }); assert.equal(w.calls.length, 3, 'each task is reported once');
  /* wrong ways: 200 g for 1 minute, straight to 3 minutes, 200 g alone, different numbers of minutes */
  w = mount(); w.press({ mass: '200' }); w.press({ min: '1' }); assert.deepEqual(w.calls, []);
  w = mount(); w.press({ min: '3' }); assert.deepEqual(w.calls, ['t-hot']);
  w = mount(); w.press({ min: '2' }); w.press({ min: '0' }); w.press({ mass: '200' }); assert.deepEqual(w.calls, []); w.press({ min: '1' }); assert.deepEqual(w.calls, []); w.press({ min: '2' }); assert.deepEqual(w.calls, ['t-mass']);
  /* buttons are built once, in named groups with a pressed look */
  w = mount(); var before = w.buttons(); assert.equal(before.length, 6); w.press({ min: '2' }); w.press({ mass: '200' }); w.buttons().forEach(function (b, i) { assert.equal(b, before[i]); });
  before.forEach(function (b) { assert.match(b.parentNode.className, /\bwk-seg\b/); assert.ok(b.parentNode.getAttribute('aria-label').length > 5); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); });
  /* negative: camel-case events never fire in the app; the old rule "any heated 200 g" is caught */
  var broken = mount(function (s) { return s.replace(/\bonclick:/g, 'onClick:'); }); broken.press({ min: '1' }); assert.deepEqual(broken.calls, []);
  var loose = mount(function (s) { return s.replace("seen['100@' + m] && ", ''); }); loose.press({ mass: '200' }); loose.press({ min: '1' }); assert.deepEqual(loose.calls, ['t-mass'], 'negative: no comparison made');
});

test('p8-thermal-energy reading order: no result, number set or right option was seen before its question', function () {
  var states = []; eachState(function (w) { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  checkSeenBefore(readLesson(), states, 'p8te-p3');
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 8);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, s) { checkRule91Svg(w.svg(), JSON.stringify(s)); });
  rule91Negatives();
});

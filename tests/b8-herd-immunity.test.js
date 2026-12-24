'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-herd-immunity';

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
      for (var j = 0; j <= 100; j++) { var w = j / 100; q.push([0, 1].map(function (k) { return Math.pow(1 - w, 3) * a[k] + 3 * w * (1 - w) * (1 - w) * v[k] + 3 * w * w * (1 - w) * v[2 + k] + w * w * w * v[4 + k]; })); }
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
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:kg|mL)(?![a-z])/g, ''))), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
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
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; this.hidden = false; this.disabled = false; }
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
    dispatch: function (type) { var me = this; if (me.disabled) return; (this.ls[type] || []).forEach(function (f) { f({ type: type, target: me, currentTarget: me }); }); },
    all: function (pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach(function (c) { c.all(pred, out); }); return out; },
    text: function (lang) { return this.hidden || this.className === (lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map(function (c) { return c.text(lang); }).join(''); }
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
    root: root, calls: calls, model: KL.models[KL.lessons[ID].steps.explore.widget], KL: KL,
    buttons: function () { return byTag('button'); },
    slider: function () { return byTag('input')[0]; },
    /** a button found by its data-* values, clicked like a mouse or the space key does */
    press: function (data) {
      var b = byTag('button').filter(function (x) { return Object.keys(data).every(function (k) { return x.getAttribute('data-' + k) === data[k]; }); });
      assert.equal(b.length, 1, 'one button ' + JSON.stringify(data)); b[0].dispatch('click'); return b[0];
    },
    svg: function () { return root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === 'picture'; })[0].innerHTML; },
    says: function (lang) { return root.children.map(function (e) { return e.text(lang); }).filter(Boolean).join(' | '); }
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
function plain(s) { return s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
function numbersIn(s) {   // "1 000" is a thousand in VI, "1,000" in EN; any other comma is the Vietnamese decimal comma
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
function monthNumbers(s) { return s.replace(/\b(January|February|March|April|May)\b/g, function (m) { return ' ' + (['January', 'February', 'March', 'April', 'May'].indexOf(m) + 1); }); }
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
    assert.deepEqual(numbersIn(q.prompt.vi).sort(), numbersIn(monthNumbers(q.prompt.en)).sort(), id + ' same numbers in VI and EN');
    (q.options || []).forEach(function (o, i) { assert.deepEqual(numbersIn(o.text.vi).sort(), numbersIn(o.text.en).sort(), id + ' option ' + i); });
    assert.ok(wordCount(q.prompt.vi) <= 45 && wordCount(q.prompt.en) <= 45, id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
  });
  assert.ok(lesson.steps.why.blocks[0].items.every(function (it) { return wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 24; }), 'chain lines <= 24 words');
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

/* ================= b8-herd-immunity ================= */
var PLACES = { 'b8hi-w1': 0, 'b8hi-p1': 0, 'b8hi-p2': 0, 'b8hi-p4': 0, 'b8hi-p6': 0, 'b8hi-a1': 0, 'b8hi-a2': 0, 'b8hi-a3': 0, 'b8hi-a4': 0 };
function role(w, r) { return w.root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === r; })[0]; }
function predict(w, id) { return w.press({ role: 'pred-' + (id || 'higher') }); }
function disease(w, id) { return w.press({ disease: id }); }
/** One drag: an input event at every level passed, one change event when the thumb is let go (what a mouse or finger does). */
function slide(w, levels) { levels.forEach(function (v) { assert.equal(v % 2, 0); w.slider().value = String(v); w.slider().dispatch('input'); }); }
function drag(w, levels) { slide(w, levels); w.slider().dispatch('change'); }
/** Arrow keys: a browser sends keydown, input, change for each repeat and one keyup at the end. */
function keys(w, levels) { levels.forEach(function (v) { w.slider().dispatch('keydown'); w.slider().value = String(v); w.slider().dispatch('input'); w.slider().dispatch('change'); }); w.slider().dispatch('keyup'); }
function up(a, b) { var o = []; for (var v = a; a < b ? v <= b : v >= b; v += a < b ? 2 : -2) o.push(v); return o; }
function eachState(visit) {
  visit(mount(), 'open');
  ['r2', 'r6', 'r15'].forEach(function (d) {
    [0, 48, 50, 52, 70, 82, 84, 92, 94, 100].forEach(function (c) { var w = mount(); predict(w); disease(w, d); slide(w, [c]); visit(w, d + ' ' + c); w.slider().dispatch('change'); visit(w, d + ' ' + c + ' let go'); });
  });
  var all = mount(); predict(all); drag(all, [84]); disease(all, 'r15'); drag(all, [94]); visit(all, 'both tasks done');
}
function states() { var out = []; eachState(function (w) { out.push({ vi: w.says('vi') + ' | ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + svgWords(w.svg(), 'en') }); }); return out; }

test('rule 91: every figure and every widget state, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 8);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, name) { checkRule91Svg(w.svg(), name); });
});

/** People and legend icons: nobody drawn over another person or over a label (a man is 26 wide, from 21 above to 14 below, times its scale). */
function checkPeople(svg, name) {
  var men = Array.from(svg.matchAll(/<g(?: class="person-dot")? transform="translate\(([\d.]+),([\d.]+)\) scale\(([\d.]+)\)"><circle/g), function (m) { var x = +m[1], y = +m[2], k = +m[3]; return { l: x - 13 * k, r: x + 13 * k, t: y - 21 * k, b: y + 14 * k }; });
  assert.ok(men.length >= 50, name);
  function hit(a, b) { return a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b; }
  men.forEach(function (a, i) { men.slice(i + 1).forEach(function (b) { assert.ok(!hit(a, b), name + ': two people overlap'); }); });
  var labels = (svg.match(/<text\b[^>]*>[^<]*/g) || []).filter(function (s) { return /text-anchor="start"/.test(s); });
  assert.ok(labels.length === 0 || labels.length === 6, name + ': three legend labels in two languages');
  labels.forEach(function (s) {
    var x = +/ x="([\d.]+)"/.exec(s)[1], y = +/ y="([\d.]+)"/.exec(s)[1], word = s.split('>')[1], size = 23, L = { l: x, r: x + 0.55 * size * word.length, t: y - 0.7 * size, b: y };
    men.forEach(function (a) { assert.ok(!hit(a, L), name + ': a person drawn over "' + word + '"'); });
  });
}
test('widget drawing: people and labels never overlap', function () {
  eachState(function (w, name) { checkPeople(w.svg(), name); });
  function broken(a, b) { var w = mount(function (s) { assert.ok(s.includes(a)); return s.replace(a, b); }); predict(w); return w.svg(); }
  var ok = mount(); predict(ok); assert.equal((ok.svg().match(/text-anchor="start"/g) || []).length, 6);
  assert.throws(function () { checkPeople(broken('* 32, 0.76', '* 27, 0.8'), 'x'); }, /two people overlap/);
  assert.throws(function () { checkPeople(broken('man(268, 304', 'man(225, 304'), 'x'); }, /drawn over/);
});

test('thresholds computed again: 91.7, 93.3, 94.4, 96.2 and the pure model', function () {
  var L = readLesson(), Q = questions(L), M = mount().model;
  assert.equal(L.version, 2); assert.equal(L.steps.hook.answer, 3); assert.equal(L.steps.practice.questions.length, 6); assert.equal(L.steps.apply.questions.length, 4);
  function hit(r) { return Number(((r - 1) / r * 100).toFixed(1)); }
  assert.equal(hit(12), 91.7); assert.equal(hit(15), 93.3); assert.equal(hit(18), 94.4); assert.equal(hit(2), 50); assert.equal(hit(5), 80); assert.equal(hit(10), 90); assert.equal(hit(20), 95); assert.equal(hit(6), 83.3);
  assert.ok(hit(12) < 93, 'at R0 = 12 the threshold is 91.7%');
  assert.equal(Q['b8hi-p3'].answer, 93.3); assert.equal(Q['b8hi-p3'].tolerance, 0.2);
  assert.equal(Number((93.3 / 0.97).toFixed(1)), 96.2); assert.equal(Number((14 / 15 / 0.97 * 100).toFixed(1)), 96.2);
  assert.equal(Q['b8hi-p5'].answer, 96.2); assert.equal(Q['b8hi-p5'].tolerance, 0.2);
  ['91,7%', '94,4%'].forEach(function (s) { assert.ok(Q['b8hi-p3'].explain.vi.includes(s)); });
  assert.ok(!Q['b8hi-p5'].explain.vi.includes('lý giải vì sao WHO') && !/WHO.{0,60}(vì|do) 96/.test(Q['b8hi-p5'].explain.vi));
  assert.equal((12 * 0.12).toFixed(1), '1.4'); assert.equal((12 * 0.04).toFixed(1), '0.5');
  ['12 × 0,12 ≈ 1,4', '12 × 0,04 ≈ 0,5'].forEach(function (s) { assert.ok(Q['b8hi-p6'].options[0].feedback.vi.includes(s)); });
  assert.ok(L.steps.review.cards[1].back.vi.includes('7%') && L.steps.review.cards[1].back.vi.includes('1/R₀'));
  assert.equal(Math.round(100 / 15), 7);
  function ev(d, c) { return M.evaluateHerdGrid({ disease: d, coverage: c }); }
  assert.equal(ev('r2', 50).reff, 1);
  [['r2', 50, false], ['r2', 52, true], ['r6', 82, false], ['r6', 84, true], ['r15', 92, false], ['r15', 94, true], ['r15', 96, true]].forEach(function (t) { assert.equal(ev(t[0], t[1]).stopped, t[2], t.join()); });
  assert.equal(ev('r15', -20).coverage, 0); assert.equal(ev('r15', 140).coverage, 100);
  assert.deepEqual(['r2', 'r6', 'r15'].map(M.lowestStop), [52, 84, 94]);
});

test('wrongFeedback, hints, figures, alts and tasks never give the answer', function () {
  var L = readLesson(), Q = questions(L);
  function clean(Q) {
    [['b8hi-p3', /93[.,]3|14 ?[÷:/] ?15/], ['b8hi-p5', /96[.,]\d/]].forEach(function (p) { ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(Q[p[0]].wrongFeedback[l], p[1], p[0]); }); });
  }
  clean(Q);
  var bad = JSON.parse(JSON.stringify(Q)); bad['b8hi-p3'].wrongFeedback.vi += ' 14 ÷ 15 × 100 ≈ 93,3%.'; assert.throws(function () { clean(bad); });
  var fig = Q['b8hi-p2'].figure; assert.equal(fig.svg.includes('95'), false); assert.doesNotMatch(fig.alt.vi + fig.alt.en, /95/);
  L.steps.explore.tasks.forEach(function (t) { assert.doesNotMatch(t.text.vi + t.text.en, /84|94|%/); });
  states().forEach(function (s) { assert.doesNotMatch(s.vi + s.en, /93[.,]3|ngưỡng|threshold/i); });
});

test('measles facts: no yearly total, no wrong date, no age limit that the campaign did not have', function () {
  var L = readLesson(), blob = JSON.stringify(L), Q = questions(L);
  assert.doesNotMatch(blob, /81[ .,]?691|18\/03\/2025|28\/05\/2025|Mar 18|May 28/);
  assert.doesNotMatch(blob, /dưới 9 tháng chưa|under 9 months (?:are )?not/i);
  assert.match(Q['b8hi-a2'].explain.vi, /từ 6 đến dưới 9 tháng/); assert.match(Q['b8hi-a2'].explain.en, /6 to under 9 months/);
  var head = fs.readFileSync(path.join(load({ lessons: [ID] }).ROOT, 'lessons', ID, 'lesson.js'), 'utf8').split('*/')[0];
  assert.match(head, /81 691 ca nghi sởi tính từ đầu năm 2025 tới lúc ra thông cáo/); assert.doesNotMatch(head, /trong năm 2025/);
  assert.match(L.steps.why.blocks[1].text.vi, /mô hình đơn giản.*không phải 100%.*cán bộ y tế quyết định/);
});

test('real events: played by the task texts, a task only on letting go at the lowest level after a prediction', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['herd-r6', 'herd-r15']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, []); assert.equal((w.svg().match(/class="person-dot"/g) || []).length, 50);
  predict(w); assert.deepEqual(w.calls, [], 'the prediction alone is not a task');
  slide(w, up(70, 84)); assert.deepEqual(w.calls, [], 'still holding the thumb'); w.slider().dispatch('change'); assert.deepEqual(w.calls, ['herd-r6']);
  assert.match(w.says('vi'), /mức thấp nhất làm chuỗi lây tắt dần/);
  drag(w, [82]); drag(w, [84]); assert.deepEqual(w.calls, ['herd-r6'], 'reported once');
  disease(w, 'r15'); drag(w, up(84, 92)); assert.deepEqual(w.calls, ['herd-r6']); assert.doesNotMatch(w.says('vi'), /so lại với dự đoán/);
  drag(w, [94]); assert.deepEqual(w.calls, ['herd-r6', 'herd-r15']); assert.match(w.says('vi'), /so lại với dự đoán/); assert.match(w.says('en'), /Compare with your prediction/);
});

test('real events, negative: sweeping past, letting go too high, level reached before the prediction, held arrow key', function () {
  ['r6', 'r15'].forEach(function (d) {
    var w = mount(); predict(w); disease(w, d); drag(w, up(50, 100)); assert.deepEqual(w.calls, [], d + ' swept from 50 to 100');
    assert.match(w.says('vi'), /chưa phải mức thấp nhất/);
    drag(w, up(100, 0)); assert.deepEqual(w.calls, [], d + ' swept back'); assert.match(w.says('vi'), /chuỗi lây chưa tắt/);
  });
  var w = mount(); drag(w, up(70, 84)); assert.deepEqual(w.calls, []);
  predict(w); assert.deepEqual(w.calls, [], 'standing on 84% before the prediction'); w.slider().dispatch('change'); w.slider().dispatch('keyup'); assert.deepEqual(w.calls, [], 'a key-up without a move');
  drag(w, [82]); assert.deepEqual(w.calls, []); drag(w, [84]); assert.deepEqual(w.calls, ['herd-r6']);
  w = mount(); predict(w); drag(w, [94]); disease(w, 'r15'); assert.deepEqual(w.calls, [], '94% left over from polio'); w.slider().dispatch('change'); assert.deepEqual(w.calls, []);
  w = mount(); predict(w); keys(w, up(72, 100)); assert.deepEqual(w.calls, [], 'arrow key held past 84%');
  keys(w, up(98, 84)); assert.deepEqual(w.calls, ['herd-r6'], 'arrow key let go at 84%');
  w = mount(); predict(w); disease(w, 'r2'); drag(w, [52]); assert.deepEqual(w.calls, []);
  /* the old behaviour (judging while the thumb moves) must fail this test */
  var old = mount(function (s) { return s.replace("oninput: function () { state.coverage = Number(slider.value) || 0; moved = !!state.predicted; result = null; render(); }", "oninput: function () { state.coverage = Number(slider.value) || 0; moved = !!state.predicted; release(); }"); });
  predict(old); drag(old, up(50, 100)); assert.deepEqual(old.calls, ['herd-r6']);
  var broken = mount(function (s) { return s.replace(/\bonclick\b/g, 'onClick'); }); broken.buttons()[1].dispatch('click'); drag(broken, [84]); assert.deepEqual(broken.calls, [], 'camel-case events never fire');
});

test('neutral until the prediction; true words in every state; controls built once', function () {
  var w = mount(); slide(w, [100]);
  ['vi', 'en'].forEach(function (l) { var said = w.root.children.slice(1).map(function (e) { return e.text(l); }).join(' | ') + svgWords(w.svg(), l); assert.match(said, /100%/); assert.doesNotMatch(said, /tắt|vẫn lan|fade|spreads|Mỗi ca|Each case/i); }); assert.equal(w.svg().includes('#dc2626'), false);
  var before = w.buttons().concat(w.slider()), M = w.model; assert.equal(before.length, 7);
  predict(w, 'same'); disease(w, 'r2'); drag(w, [50]);
  assert.match(svgWords(w.svg(), 'vi'), /Số ca giữ nguyên, chưa tắt/); assert.match(svgWords(w.svg(), 'en'), /Cases stay level and do not fade/);
  w.buttons().concat(w.slider()).forEach(function (b, i) { assert.equal(b, before[i], 'not rebuilt'); });
  w.buttons().forEach(function (b) { assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); assert.match(b.parentNode.className, /\bwk-seg\b/); });
  assert.deepEqual(w.buttons().filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.getAttribute('data-role') || b.getAttribute('data-disease'); }), ['pred-same', 'r2']);
  ['r2', 'r6', 'r15'].forEach(function (d) {
    for (var c = 0; c <= 100; c += 2) {
      var s = mount(); predict(s); disease(s, d); slide(s, [c]); var r = M.evaluateHerdGrid({ disease: d, coverage: c }), t = svgWords(s.svg(), 'vi'), said = s.says('vi');
      assert.ok(t.includes(r.reff > 1 ? 'vẫn lan' : r.reff === 1 ? 'giữ nguyên' : 'tắt dần'), d + c);
      assert.ok(said.includes('Mỗi ca lây cho khoảng ' + String(r.reff).replace('.', ',') + ' người'), said); assert.equal(said.includes('Người màu đỏ là ca đầu tiên'), r.stopped && c < 100, d + c);
      var body = s.svg().split('class="person-dot"').slice(1, 51); assert.equal(body.filter(function (g) { return g.split('</g>')[0].includes('#15803d'); }).length, c / 2, 'immune people drawn');
    }
  });
});

test('figures: 8 of 10, 97 of 100, bars 50 : 80 : 90, a different picture for each key point', function () {
  var L = readLesson(), S = L.steps, Q = questions(L);
  function count(svg, c) { return (svg.match(new RegExp('<circle [^>]*fill="' + c + '"', 'g')) || []).length; }
  assert.deepEqual([count(S.hook.figure.svg, '#15803d'), count(S.hook.figure.svg, '#f59e0b')], [16 + 1, 4 + 1], 'eight and two in each group, one of each in the key');
  var vac = S.why.blocks[0].items[1].svg; assert.deepEqual([count(vac, '#15803d'), count(vac, '#f59e0b')], [97 + 1, 3 + 1]);
  function bars(svg) { return Array.from(svg.matchAll(/height="([\d.]+)"[^>]*class="bar" data-v="(\d+)"/g), function (m) { return [+m[1], +m[2]]; }); }
  [Q['b8hi-p2'].figure.svg, S.summary.keyPoints[1].svg].forEach(function (svg) { var b = bars(svg); assert.deepEqual(b.map(function (x) { return x[1]; }), [50, 80, 90]); b.forEach(function (x) { assert.ok(Math.abs(x[0] / x[1] - 1.4) < 1e-6); }); });
  assert.equal(new Set(S.summary.keyPoints.map(function (k) { return k.svg; })).size, 3);
  assert.deepEqual(S.summary.links.map(function (l) { return l.lesson; }), ['b6-viruses', 'm8-fractions-alg']);
});

test('questions: places, numbers, lengths and nothing seen before', function () {
  var L = readLesson(); checkQuestions(L, PLACES); checkBalance(L);
  /* "dose 1, dose 2" in a4 and "3 of 100" in chain 2 are single digits, not the same data */
  checkSeenBefore(L, states(), 'b8hi-w1', function (place, id) { return id === 'b8hi-a4' || (id === 'b8hi-w1' && place === 'chain 2'); });
});

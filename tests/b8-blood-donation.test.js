'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-blood-donation';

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

/* ================= b8-blood-donation ================= */
var PLACES = { 'b8bd-w1': 0, 'b8bd-p2': 0, 'b8bd-p3': 0, 'b8bd-p4': 0, 'b8bd-p5': 0, 'b8bd-a1': 0, 'b8bd-a2': 0, 'b8bd-a3': 0, 'b8bd-a4': 0 };
function dates(w) { return w.buttons().filter(function (b) { return b.getAttribute('data-date'); }); }
function day(w, id) { return w.press({ date: id }); }
function act(w, a) { return w.press({ action: a }); }
function donated(w) { return w.root.all(function (e) { return e.getAttribute && e.getAttribute('data-donated'); })[0].getAttribute('data-donated'); }
/** The pupil's own sum with a real calendar (2027 is a common year): d/m plus n days. */
function plus(dm, n) { var p = dm.split('/').map(Number), t = new Date(Date.UTC(2027, p[1] - 1, p[0] + n)); return t.getUTCDate() + '/' + (t.getUTCMonth() + 1); }
function eachState(visit) {
  visit(mount(), 'open');
  for (var r = 0; r < 12; r++) for (var i = 0; i < 8; i++) {
    var w = mount(); w.press({ predict: ['plasma', 'rbc', 'equal'][i % 3] });
    for (var k = 0; k < r; k++) { dates(w)[0].dispatch('click'); act(w, 'confirm'); act(w, 'reset'); }
    dates(w)[i].dispatch('click'); visit(w, 'round ' + r + ' date ' + i); act(w, 'confirm'); visit(w, 'round ' + r + ' confirmed ' + i);
    if (!r) { var n = mount(); dates(n)[i].dispatch('click'); visit(n, 'no prediction ' + i); }
  }
}
function states() { var out = []; eachState(function (w) { out.push({ vi: w.says('vi') + ' | ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + svgWords(w.svg(), 'en') }); }); return out; }

test('rule 91: every figure and every widget state, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 8);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, name) { checkRule91Svg(w.svg(), name); });
});

test('regulation: 18-60 years, 9 mL/kg, 500 mL, 250 mL from 42 to under 45 kg, 12 weeks; numbers computed again', function () {
  var L = readLesson(), Q = questions(L), blob = JSON.stringify(L);
  assert.equal(L.version, 4); assert.equal(L.steps.hook.answer, 2); assert.equal(4200 / 350, 12);
  var box = L.steps.why.blocks[1].text, card = L.steps.review.cards[0].back;
  [/tự nguyện/, /18–60 tuổi/, /9 mL\/kg/, /500 mL/, /từ 42 đến dưới 45 kg tối đa 250 mL/, /bác sĩ/].forEach(function (r) { assert.match(box.vi, r); });
  [/voluntary/, /18–60/, /9 mL\/kg/, /500 mL/, /from 42 to under 45 kg, at most 250 mL/, /doctor/].forEach(function (r) { assert.match(box.en, r); });
  assert.match(card.vi, /Từ 42 đến dưới 45 kg: tối đa 250 mL/); assert.match(card.en, /From 42 to under 45 kg: at most 250 mL/);
  assert.equal(Q['b8bd-p1'].answer, 50 * 70); assert.equal(46 * 9, 414); assert.ok(50 * 9 >= 450);
  assert.ok(Q['b8bd-a4'].options[0].text.vi.includes('414 mL'));
  assert.equal(350 / 3500, 0.1); assert.equal(Math.round(350 / 4900 * 1000) / 10, 7.1);
  assert.equal(plus('1/3', 84), Q['b8bd-p6'].answer + '/5'); assert.equal(12 * 7, 84);
  assert.doesNotMatch(blob, /nhóm máu|\bABO\b|\bRh[+-]\b/i); assert.doesNotMatch(blob, /dưới 10%|chưa tới 10%|< 10%/i); assert.doesNotMatch(blob, /\(nhầm với/i);
  assert.doesNotMatch(blob, /bán máu|sell (?:your |their )?blood/i);
  assert.ok(L.videos.every(function (v) { return v.kind === 'search' || (v.kind === 'video' && v.verified && /^https:\/\/www\.youtube\.com\/watch\?v=/.test(v.url)); }));
});

test('safety: no family weight sum; blood of others is never touched; hints without the answer', function () {
  var L = readLesson(), Q = questions(L), m = L.steps.apply.mission;
  assert.doesNotMatch(m.vi + m.en, /cân nặng|weight|9 mL|kg/i); assert.match(m.vi, /không chạm vào máu người khác/); assert.match(m.en, /never .*touch another person’s blood/);
  assert.match(Q['b8bd-a1'].explain.vi, /không chạm vào máu của người khác/); assert.match(L.steps.review.cards[4].back.vi, /không chạm tay vào, gọi người lớn/);
  ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(Q['b8bd-p1'].wrongFeedback[l], /3[ .,]?500/); assert.doesNotMatch(Q['b8bd-p6'].wrongFeedback[l], /\b24\b/); });
  var f = Q['b8bd-p3'].figure; assert.doesNotMatch(f.svg.replace(/<[^>]+>/g, ' ') + f.alt.vi + f.alt.en, /tuần|week|hồng cầu|red cell/i);
});

test('dates: every round agrees with a real calendar and has one earliest day, at different places', function () {
  var M = mount().model, places = new Set(), given = new Set();
  M.DONATION_DAYS.forEach(function (_, r) {
    var R = M.makeRound(r), ids = Array.from(R.dates, function (d) { return d.id; }); given.add(R.donated.id);
    R.dates.forEach(function (d) { assert.equal(d.id, plus(R.donated.id, d.days)); var p = d.id.split('/').map(Number); assert.equal(d.en, ['Jan', 'Feb', 'Mar', 'Apr'][p[1] - 1] + ' ' + p[0]); });
    assert.equal(R.dates.filter(function (d) { return d.days === 84; }).length, 1); assert.equal(new Set(ids).size, 8); places.add(ids.indexOf(plus(R.donated.id, 84)));
    assert.equal(R.dates.filter(function (d) { return d.days <= 28; }).length, 2, 'two days in the first 4 weeks'); assert.ok(R.dates.every(function (d) { return d.days <= 28 || d.days >= 56; }));
  });
  assert.equal(given.size, 12); assert.deepEqual(Array.from(places).sort(), [3, 4, 5, 6]);
  assert.equal(plus('5/1', 84), '30/3'); assert.equal(plus('10/1', 84), '4/4'); assert.equal(26 + 28 + 30, 84);
  assert.deepEqual(JSON.parse(JSON.stringify(M.calcRecoveryByDays(84))), { days: 84, plasma: 100, rbc: 100, eligible: true, earliest: true });
  var early = M.calcRecoveryByDays(7); assert.equal(early.plasma, 100); assert.ok(early.rbc < 100); assert.equal(early.eligible, false);
  assert.equal(M.calcRecoveryByDays(83).eligible, false); assert.equal(M.calcRecoveryByDays(85).earliest, false);
});

test('pure model: prediction first, a wrong try locks and brings another donation date', function () {
  var M = mount().model, st = M.createModel();
  M.selectDate(st, '12/1'); assert.equal(M.getTaskStates(st)['compare-speeds'], false);
  M.setPrediction(st, 'plasma'); assert.equal(M.getTaskStates(st)['compare-speeds'], false, 'the day must be chosen after the prediction');
  M.selectDate(st, '12/1'); assert.equal(M.getTaskStates(st)['compare-speeds'], true);
  assert.equal(M.confirmEarliest(st).ok, false); M.selectDate(st, '30/3'); assert.equal(M.confirmEarliest(st).ok, false, 'locked after a wrong try');
  M.resetConfirm(st); assert.equal(M.selectDate(st, '30/3'), null, 'another donation date, other days'); M.selectDate(st, '4/4'); assert.equal(M.confirmEarliest(st).ok, true);
  st = M.createModel(); M.resetConfirm(st); assert.equal(st.round, 0, 'no new date without a try');
  st = M.createModel(); M.selectDate(st, '31/3'); assert.equal(M.confirmEarliest(st).ok, false, '85 days is allowed but not the earliest');
});

test('real events: played by the task texts', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['compare-speeds', 'confirm-eligible']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  tasks.forEach(function (t) { assert.doesNotMatch(t.text.vi + t.text.en, /30\/3|Mar 30|5\/1|Jan 5/); });
  assert.deepEqual(w.calls, []); w.press({ predict: 'plasma' }); assert.deepEqual(w.calls, []); day(w, '12/1'); assert.deepEqual(w.calls, ['compare-speeds']); assert.match(w.says('vi'), /khớp với hình/);
  day(w, plus(donated(w), 84)); assert.deepEqual(w.calls, ['compare-speeds'], 'choosing is not confirming'); act(w, 'confirm'); assert.deepEqual(w.calls, ['compare-speeds', 'confirm-eligible']); assert.match(w.says('en'), /Right! Mar 30/);
  act(w, 'confirm'); act(w, 'reset'); assert.equal(donated(w), '10/1'); assert.equal(w.calls.length, 2);
  w = mount(); w.press({ predict: 'rbc' }); day(w, '2/2'); assert.deepEqual(w.calls, ['compare-speeds']); assert.match(w.says('vi'), /Hình khác với dự đoán/); assert.match(w.says('en'), /The picture differs/);
  w.press({ predict: 'plasma' }); assert.match(w.says('vi'), /Hình khác với dự đoán/, 'the prediction cannot be changed after the result');
  /* after a wrong try the task can still be won, by counting from the new date */
  act(w, 'confirm'); act(w, 'reset'); day(w, plus(donated(w), 84)); act(w, 'confirm'); assert.deepEqual(w.calls, ['compare-speeds', 'confirm-eligible']);
});

test('real events, negative: no brute force, no result before the prediction', function () {
  var w = mount(); dates(w).forEach(function (b) { b.dispatch('click'); }); assert.deepEqual(w.calls, []);
  ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(w.says(l) + svgWords(w.svg(), l), /đầy lại|tạo thêm|refilled|being made/i); }); assert.equal(w.svg().includes('class="level"'), false);
  day(w, '12/1'); w.press({ predict: 'plasma' }); assert.deepEqual(w.calls, [], 'a day chosen before the prediction');
  /* wrong, "Try again", then the answer of the OLD donation date */
  w = mount(); day(w, '29/3'); act(w, 'confirm'); day(w, '30/3'); act(w, 'confirm'); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /Con bấm “Tính lại”/);
  act(w, 'reset'); assert.notEqual(donated(w), '5/1'); assert.equal(dates(w).some(function (b) { return b.getAttribute('data-date') === '30/3'; }), false);
  /* trying the same place in the row, or going along the row, each time with "Try again" */
  for (var i = 0; i < 3; i++) { w = mount(); for (var k = 0; k < 24; k++) { dates(w)[i].dispatch('click'); act(w, 'confirm'); act(w, 'reset'); } assert.deepEqual(w.calls, [], 'place ' + i); }
  w = mount(); for (k = 0; k < 8; k++) { dates(w)[k].dispatch('click'); act(w, 'confirm'); } assert.deepEqual(w.calls, [], 'along the row without "Try again"');
  /* the message is the same for too early and too late */
  function said(id) { var x = mount(); day(x, id); act(x, 'confirm'); return x.root.children[5].text('vi'); }
  assert.equal(said('29/3'), said('31/3')); assert.doesNotMatch(said('29/3'), /30\/3|sớm quá|muộn|đã quá|chưa đủ/);
  var old = mount(function (s) { return s.replace('if (st.locked || st.solved) st.round++;', ''); }); day(old, '29/3'); act(old, 'confirm'); act(old, 'reset'); day(old, '30/3'); act(old, 'confirm'); assert.deepEqual(old.calls, ['confirm-eligible'], 'the old rule let guessing through');
  var broken = mount(function (s) { return s.replace(/\bonclick\b/g, 'onClick'); }); broken.press({ predict: 'plasma' }); dates(broken)[0].dispatch('click'); assert.deepEqual(broken.calls, []);
});

test('words of the widget: no percentages, true in every state, controls built once', function () {
  states().forEach(function (s) { assert.doesNotMatch(s.vi + s.en, /%|\b9[015]\b(?!\/)/); });
  assert.doesNotMatch(JSON.stringify(readLesson().steps.why) + JSON.stringify(readLesson().steps.summary), /9[015] ?%|100 ?%/);
  var w = mount(), before = w.buttons(); assert.equal(before.length, 13);
  w.press({ predict: 'equal' }); dates(w)[1].dispatch('click'); act(w, 'confirm'); act(w, 'reset');
  w.buttons().forEach(function (b, i) { assert.equal(b, before[i], 'not rebuilt'); });
  before.slice(0, 11).forEach(function (b) { assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); assert.match(b.parentNode.className, /\bwk-seg\b/); });
  var M = w.model;
  for (var i = 0; i < 8; i++) {
    var x = mount(); x.press({ predict: 'plasma' }); dates(x)[i].dispatch('click'); var d = M.makeRound(0).dates[i], t = svgWords(x.svg(), 'vi');
    assert.equal(t.includes('đang tạo thêm'), M.calcRecoveryByDays(d.days).rbc < 100, d.id); assert.equal((t.match(/đã đầy lại/g) || []).length, d.days >= 56 ? 2 : 1);
    var h = Array.from(x.svg().matchAll(/class="level"[^>]*height="(\d+)"/g), function (m) { return +m[1]; }); assert.equal(h[0], 100); assert.equal(h[1] === 100, d.days >= 56);
  }
});

test('figures: jars to scale 4200 : 350, three key-point pictures', function () {
  var S = readLesson().steps, h = Array.from(S.hook.figure.svg.matchAll(/height="(\d+)"[^>]*class="blood"/g), function (m) { return +m[1]; });
  assert.deepEqual(h, [168, 14]); assert.equal(168 / 14, 4200 / 350); assert.equal(new Set(S.summary.keyPoints.map(function (k) { return k.svg; })).size, 3);
  assert.doesNotMatch(S.hook.figure.alt.vi + S.hook.figure.alt.en, /1\/12|12 lần|twelve/);
  assert.deepEqual(S.summary.links.map(function (l) { return l.lesson; }), ['b8-circulation', 'b8-homeostasis']);
});

test('questions: places, numbers, lengths and nothing seen before', function () {
  var L = readLesson(); checkQuestions(L, PLACES); checkBalance(L);
  /* p3 gives 2 and 12 weeks: the same digits in calendar dates and month names mean nothing */
  checkSeenBefore(L, states(), 'b8bd-a4', function (place, id) { return id === 'b8bd-p3' && /^(explore|widget)/.test(place); });
});

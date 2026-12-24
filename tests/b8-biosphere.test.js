'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-biosphere';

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
/** Points along a path (M L H V Q T C S Z, absolute or relative, repeated numbers allowed): one list for each stroke piece. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQTCSZmlhvqtcsz]|[\d.\s,-])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], ctrl = null, need = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, S: 4 };
  function curve(p) {   // Bezier of any degree (de Casteljau)
    var q = [];
    for (var i = 0; i <= 100; i++) { var c = p, u = i / 100; while (c.length > 1) c = c.slice(1).map(function (b, k) { return [c[k][0] + (b[0] - c[k][0]) * u, c[k][1] + (b[1] - c[k][1]) * u]; }); q.push(c[0]); }
    out.push(q); ctrl = p[p.length - 2]; at = p[p.length - 1];
  }
  Array.from(d.matchAll(/([MLHVQTCSZ])([^MLHVQTCSZ]*)/gi)).forEach(function (c) {
    var U = c[1].toUpperCase(), rel = U !== c[1], all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (U === 'Z') { out.push(segment(at, start)); at = start; ctrl = null; return; }
    assert.ok(all.length && all.length % need[U] === 0, 'path numbers: ' + d);
    for (var n = 0; n < all.length; n += need[U]) {
      var v = all.slice(n, n + need[U]), P = [], from = at;
      if (U === 'H') P = [[v[0] + (rel ? at[0] : 0), at[1]]];
      else if (U === 'V') P = [[at[0], v[0] + (rel ? at[1] : 0)]];
      else for (var k = 0; k < v.length; k += 2) P.push([v[k] + (rel ? from[0] : 0), v[k + 1] + (rel ? from[1] : 0)]);
      if (U === 'M' && n === 0) { at = start = P[0]; ctrl = null; }
      else if (/[MLHV]/.test(U)) { out.push(segment(at, P[0])); at = P[0]; ctrl = null; }
      else { if (/[TS]/.test(U)) P.unshift(ctrl ? [2 * at[0] - ctrl[0], 2 * at[1] - ctrl[1]] : at); curve([at].concat(P)); }
    }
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
    var r = { kx: top.kx, ky: top.ky, x: top.x, y: top.y };
    Array.from((attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)).forEach(function (t) {
      var v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.kx * v[0]; r.y += r.ky * (v[1] || 0); }
      else if (t[1] === 'scale' && v.length <= 2 && v[0] && (v.length === 1 || v[1])) { r.kx *= v[0]; r.ky *= v.length === 2 ? v[1] : v[0]; }
      else assert.fail(where + ': ' + t[0] + ' is not measured');
    });
    return r;
  }
  var shapes = [], texts = [], stack = [{ kx: 1, ky: 1, x: 0, y: 0, bi: 0 }], biId = 0, order = 0;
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
      var p = outline(tok[2], tok[3]).map(function (q) { return [t.x + t.kx * q[0], t.y + t.ky * q[1]]; });
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; }), fill = attr(tok[3], 'fill');
      shapes.push({ order: order, kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    assert.ok(t.kx > 0 && t.kx === t.ky, where + ': text in a flipped or stretched group');
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.kx * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    var x = t.x + t.kx * num(tok[4], 'x', 0), y = t.y + t.ky * num(tok[4], 'y', 0), anchor = attr(tok[4], 'text-anchor') || 'start';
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
  bad(svg('<g transform="scale(-1,1)">' + text(-200, 56, 'AB') + '</g>'), /flipped/);
  bad(svg('<g transform="translate(230,50) scale(-1,1)"><path d="m0,0 l60,0 v20"/></g>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M100,20 Q120,80 190,40 T230,60"/>' + text(230, 45, 'AB')), /over a drawn path/);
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
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; this.hidden = false; this.style = {}; this.disabled = false; }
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
    dispatch: function (type, more) { var me = this; if (me.disabled) return; (this.ls[type] || []).forEach(function (f) { f(Object.assign({ type: type, target: me, currentTarget: me, preventDefault: function () {} }, more)); }); },
    all: function (pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach(function (c) { c.all(pred, out); }); return out; },
    text: function (lang) { return this.hidden || this.style.display === 'none' || this.className === (lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map(function (c) { return c.text(lang); }).join(''); }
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
function mount(edit, props) {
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
  KL.widgets[KL.lessons[ID].steps.explore.widget](root, { lessonId: ID, props: props || {}, grade: 8, done: function (t) { calls.push(t); } });
  function byTag(t) { return root.all(function (e) { return e.tag === t; }); }
  return {
    root: root, calls: calls, model: KL.widgets[KL.lessons[ID].steps.explore.widget].model, KL: KL,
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
  assert.ok(lesson.steps.why.blocks.find(function (b) { return b.type === 'chain'; }).items.every(function (it) { return wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 24; }), 'chain lines <= 24 words');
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

/** What a pupil reads after a wrong answer never gives the result of a number question, nor the whole calculation. */
function checkNoAnswerLeak(Q) {
  function leak(q, t) { var a = q.answer; return numbersIn(t).includes(a) || (t.match(/[×x*÷:/]|\bnhân\b.*\d.*\bchia\b.*\d/g) || []).length >= 2 && numbersIn(t).length >= 3; }
  Object.keys(Q).forEach(function (id) {
    var q = Q[id]; if (q.type !== 'numeric') return;
    [q.wrongFeedback].concat((q.commonErrors || []).map(function (c) { return c.feedback; })).forEach(function (f) { ['vi', 'en'].forEach(function (l) { assert.ok(!leak(q, f[l]), id + ' gives the answer: ' + f[l]); }); });
    assert.ok((q.commonErrors || []).every(function (c) { return c.value !== q.answer; }), id);
    if (q.figure) ['vi', 'en'].forEach(function (l) { assert.ok(!numbersIn(svgWords(q.figure.svg, l) + ' ' + q.figure.alt[l]).includes(q.answer), id + ' figure prints the answer'); });
    assert.ok(leak(q, 'N = ' + q.answer) && leak(q, 'Con tính 60 × 80 ÷ 12 nhé'), 'negative cases');
  });
}
function role(w, r) { return w.root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === r; })[0]; }
/** Widget shell of the app: known classes, mode buttons inside a wk-seg group with aria-pressed, bilingual names, sliders built once. */
function checkShell(w) {
  var inSeg = 0;
  w.buttons().forEach(function (b) {
    var seg = /\bwk-seg\b/.test(b.parentNode.className);
    assert.ok(!/\bwk-seg\b/.test(b.className), 'wk-seg is the group, not the button');
    if (seg) { inSeg++; assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); } else assert.match(b.className, /\bwk-btn\b/);
  });
  assert.ok(inSeg >= 2);
  w.root.all(function (e) { return e.getAttribute && (e.tag === 'input' || e.getAttribute('role')); }).forEach(function (e) { assert.match(e.getAttribute('aria-label') || '', /\S \/ \S/, e.tag + ' needs a name in both languages'); });
  assert.doesNotMatch(w.says('vi') + w.says('en'), /undefined|NaN|\*\*/);
}

/* ================= b8-biosphere ================= */
var PLACES = { 'b8bi-c1': 1, 'b8bi-p1': 1, 'b8bi-p2': 0, 'b8bi-p3': 1, 'b8bi-p4': 1, 'b8bi-p5': 0, 'b8bi-p6': 1, 'b8bi-a2': 1, 'b8bi-a3': 0 };
function tap(w, group, id) { return w.press({ group: group, id: id }); }
function climate(w, z, m) { tap(w, 'zone', z); tap(w, 'rain', m); }
function check(w) { return w.press({ action: 'check' }); }
function land(z, m, p) { var w = mount(); climate(w, z, m); if (p) { tap(w, 'pred', p); check(w); } return w; }
function sea(pred) { var w = mount(); tap(w, 'mode', 'marine'); if (pred) tap(w, 'sea', pred); return w; }
/** One drag: an input event at every depth passed, one change event when the thumb is let go. */
function drag(w, depths) { depths.forEach(function (d) { w.slider().value = String(d); w.slider().dispatch('input'); }); w.slider().dispatch('change'); }
/** Holding an arrow key: keydown, input, change for each repeat and one keyup at the end. */
function keys(w, depths) { depths.forEach(function (d) { w.slider().dispatch('keydown', { key: 'ArrowRight' }); w.slider().value = String(d); w.slider().dispatch('input'); w.slider().dispatch('change'); }); w.slider().dispatch('keyup', { key: 'ArrowRight' }); }
var ZONES = ['polar', 'subpolar', 'temperate', 'tropical'], RAIN = ['wet', 'medium', 'dry'];
function eachState(visit) {
  visit(mount(), 'open');
  ZONES.forEach(function (z) { RAIN.forEach(function (m) { ['cold', 'wet', 'dry'].forEach(function (p) { visit(land(z, m, p), [z, m, p].join(' ')); }); }); });
  ['yes', 'no'].forEach(function (p) { [0, 100, 200, 300, 1500, 1600, 6000, 11000].forEach(function (d) { var w = sea(p); drag(w, [d === 100 ? 0 : 100, d]); visit(w, 'sea ' + p + ' ' + d); }); });
}
function states() { var out = []; eachState(function (w) { out.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); }); return out; }

test('rule 91: every figure and every widget state, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 5);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, name) { checkRule91Svg(w.svg(), name); });
});

test('model: biomes by temperature and rain, layers, and every depth drawn inside its own layer', function () {
  var M = mount().model;
  [['polar', 'wet', 'tundra'], ['subpolar', 'dry', 'taiga'], ['temperate', 'wet', 'temperate-forest'], ['temperate', 'medium', 'temperate-grassland'], ['temperate', 'dry', 'desert'], ['tropical', 'wet', 'tropical-rainforest'], ['tropical', 'medium', 'savanna'], ['tropical', 'dry', 'desert']].forEach(function (c) { assert.equal(M.biomeOf(c[0], c[1]).id, c[2]); });
  assert.ok(!/Việt Nam/i.test(M.BIOMES['tropical-rainforest'].descVi), 'widget must not leak the Vietnam answer');
  [[0, 'surface'], [200, 'surface'], [201, 'middle'], [1500, 'middle'], [1501, 'bottom'], [11000, 'bottom']].forEach(function (c) { assert.equal(M.marineZone(c[0]).id, c[1]); });
  assert.equal(M.MAX_DEPTH, 11000); assert.equal(mount().slider().getAttribute('max'), '11000');
  function layersFit(w) {   // the depth line against the coloured bands really drawn
    for (var d = 0, last = 0; d <= 11000; d += 100) {
      drag(w, [d]);
      var bands = Array.from(w.svg().matchAll(/<rect x="102" y="(\d+)" width="288" height="(\d+)"/g), function (m) { return [+m[1], +m[1] + +m[2]]; }), y = +w.svg().match(/y1="([\d.]+)"[^>]*data-role="depth-line"/)[1], b = bands[['surface', 'middle', 'bottom'].indexOf(M.marineZone(d).id)];
      assert.equal(bands.length, 3); if (y < b[0] - 0.01 || y > b[1] + 0.01 || y < last) return false; last = y;
    }
    return true;
  }
  assert.ok(layersFit(sea()));
  var bad = mount(function (s) { return s.replace(/if \(d <= 200\) return 12[^\n]*\n\s*if \(d <= 1500\)[^\n]*\n\s*return 144[^\n]*/, 'return 12 + d / MAX_DEPTH * 198;'); }); tap(bad, 'mode', 'marine');
  assert.ok(!layersFit(bad), 'negative: one even scale draws 200 m in the wrong layer');
  /* the lesson figure uses the same bands and limits */
  var fig = allSvgs(readLesson().steps).map(function (f) { return f[1]; }).find(function (s) { return s.includes('Ba tầng nước biển'); });
  assert.match(fig, /y="12"[^>]*height="66"/); assert.match(fig, /200 m/); assert.match(fig, /1 500 m/); assert.doesNotMatch(JSON.stringify(readLesson()), /10[ ,]000 m|hàng chục nghìn mét/);
  assert.deepEqual(Array.from(M.tasksDone({})), []); assert.deepEqual(Array.from(M.tasksDone({ foundVietnam: true, foundDryOrPolar: true })), ['rainforest', 'extreme']); assert.deepEqual(Array.from(M.tasksDone({ checkedDeepOcean: true })), ['marine']);
});

test('tasks played as the task text says', function () {
  var w = mount(); assert.deepEqual(w.calls, []); checkShell(w); assert.match(w.svg(), />\?</);
  climate(w, 'tropical', 'wet'); assert.doesNotMatch(w.says('vi'), /rừng mưa/i, 'the biome is not named before the check'); tap(w, 'pred', 'wet'); assert.deepEqual(w.calls, []); check(w);
  assert.deepEqual(w.calls, ['rainforest']); assert.match(w.says('vi'), /Đúng như con đoán\. Đây là rừng mưa nhiệt đới/);
  climate(w, 'polar', 'medium'); tap(w, 'pred', 'cold'); check(w); assert.deepEqual(w.calls, ['rainforest', 'extreme']);
  tap(w, 'mode', 'marine'); var s = w.slider(); tap(w, 'sea', 'yes'); drag(w, [150, 300, 800]);
  assert.deepEqual(w.calls, ['rainforest', 'extreme', 'marine']); assert.equal(w.slider(), s, 'the slider is never rebuilt'); assert.match(w.says('vi'), /Tầng giữa\. .*Vẫn có mực/);
  drag(w, [900, 5000]); assert.match(w.says('vi'), /Tầng đáy/); drag(w, [100]); assert.match(w.says('vi'), /Tầng mặt/); assert.equal(w.calls.length, 3);
  assert.deepEqual(land('temperate', 'dry', 'dry').calls, ['extreme']);
  w = sea('yes'); keys(w, [200, 300, 400]); assert.deepEqual(w.calls, ['marine'], 'arrow keys work too');
});

test('not done: opening, a wrong prediction, guessing again on the spot, a mild climate', function () {
  var w = mount(); check(w); assert.deepEqual(w.calls, []); assert.match(w.svg(), />\?</);
  w = land('tropical', 'wet', 'dry'); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /Khác dự đoán của con/); assert.match(w.says('en'), /Not as you predicted/);
  tap(w, 'pred', 'wet'); check(w); assert.deepEqual(w.calls, [], 'the answer is on the screen');
  climate(w, 'polar', 'wet'); climate(w, 'tropical', 'wet'); tap(w, 'pred', 'wet'); check(w); assert.deepEqual(w.calls, [], 'leaving and coming back is not enough'); assert.match(w.says('vi'), /khí hậu khác trước/);
  climate(w, 'temperate', 'wet'); tap(w, 'pred', 'wet'); check(w); assert.deepEqual(w.calls, []); climate(w, 'tropical', 'wet'); tap(w, 'pred', 'wet'); check(w); assert.deepEqual(w.calls, ['rainforest']);
  w = land('polar', 'wet', 'dry'); climate(w, 'polar', 'dry'); tap(w, 'pred', 'cold'); check(w); assert.deepEqual(w.calls, [], 'the same biome under another rain button');
  ['temperate', 'tropical'].forEach(function (z) { assert.deepEqual(land(z, 'medium', 'dry').calls, []); }); assert.deepEqual(land('subpolar', 'wet', 'cold').calls, []);
  var bad = mount(function (s) { return s.replace("else if (state.blocked === b.id) nudge = 'blocked';", ''); });
  climate(bad, 'tropical', 'wet'); tap(bad, 'pred', 'dry'); check(bad); climate(bad, 'polar', 'wet'); climate(bad, 'tropical', 'wet'); tap(bad, 'pred', 'wet'); check(bad); assert.deepEqual(bad.calls, ['rainforest'], 'negative: without the block it would count');
});

test('sea not done: no prediction, sweeping past 200 m and back, a wrong prediction, the same layer again', function () {
  var w = sea(); drag(w, [500]); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /trả lời câu đoán/);
  w = sea('yes'); drag(w, [500, 6000, 11000, 3000, 100]); assert.deepEqual(w.calls, [], 'let go at 100 m'); assert.match(w.says('vi'), /vẫn là tầng mặt/);
  w = sea('yes'); keys(w, [200, 300, 400, 300, 200, 100]); assert.deepEqual(w.calls, []);
  w = sea('yes'); w.slider().value = '900'; w.slider().dispatch('input'); assert.deepEqual(w.calls, [], 'still holding the thumb'); assert.match(w.svg(), />\?</);
  w = sea('no'); drag(w, [900]); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /Khác dự đoán: ở đây vẫn có động vật/);
  tap(w, 'sea', 'yes'); assert.deepEqual(w.calls, []); drag(w, [1000]); tap(w, 'sea', 'yes'); drag(w, [1100]); assert.deepEqual(w.calls, [], 'the same layer does not count'); assert.match(w.says('vi'), /tầng sâu còn lại/);
  drag(w, [4000]); assert.deepEqual(w.calls, ['marine']);
  var bad = mount(function (s) { return s.replace('onchange: function () { if (!keyHeld) settle(); }', 'onchange: function () {}').replace('render();\n      },\n      onchange', 'render(); settle();\n      },\n      onchange'); });
  tap(bad, 'mode', 'marine'); tap(bad, 'sea', 'yes'); drag(bad, [500, 100]); assert.deepEqual(bad.calls, ['marine'], 'negative: judged while dragging, a sweep would count');
});

test('scenes: no trees in the temperate grassland, a bilingual name for every scene, nothing stale after a change', function () {
  function scene(z, m) { return land(z, m, 'dry').svg(); }
  assert.ok(!/#4d7c0f|#16a34a/.test(scene('temperate', 'medium'))); assert.match(scene('tropical', 'medium'), /#4d7c0f/);
  assert.match(role(land('subpolar', 'dry', 'cold'), 'message').text('vi'), /nước bay hơi chậm/); assert.doesNotMatch(role(land('subpolar', 'wet', 'cold'), 'message').text('vi'), /bay hơi/);
  var w = land('tropical', 'wet', 'wet'); assert.match(role(w, 'picture').getAttribute('aria-label'), /rừng mưa nhiệt đới \/ Scene: tropical rainforest/);
  tap(w, 'zone', 'polar'); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.says('vi'), /rừng mưa/i); assert.match(role(w, 'picture').getAttribute('aria-label'), /Chưa biết/);
});

test('questions: places, lengths, balance, nothing answered before it is asked', function () {
  var L = readLesson(), Q = checkQuestions(L, PLACES); checkBalance(L); checkNoAnswerLeak(Q);
  assert.equal(L.version, 2); assert.equal(L.steps.practice.questions.length, 6); assert.equal(L.steps.apply.questions.length, 3);
  assert.deepEqual(seenBefore(L, states()), []);
  assert.doesNotMatch(JSON.stringify(L.steps.explore.tasks), /nhiều tầng|đồng rêu|sa mạc|tundra|desert|multi-layer/i, 'task texts do not print the answer');
  var linked = L.steps.summary.links.map(function (l) { return l.lesson; }); assert.ok(linked.includes('b8-ecosystem') && linked.includes('b8-ecological-factors'));
});

'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-ecological-factors';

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

/* ================= b8-ecological-factors ================= */
var PLACES = { 'b8ef-c1': 1, 'b8ef-p1': 1, 'b8ef-p2': 0, 'b8ef-p3': 1, 'b8ef-p4': 1, 'b8ef-p5': 0, 'b8ef-p6': 1, 'b8ef-a2': 1, 'b8ef-a3': 0 };
function slide(w, T) { w.slider().value = String(T); w.slider().dispatch('input'); }
function guess(w, z) { return w.press({ zone: z }); }
function check(w) { return w.press({ action: 'check' }); }
function eachState(visit) {
  visit(mount(), 'open');
  for (var T = 0; T <= 50; T++) ['optimal', 'stress', 'lethal'].forEach(function (z) {
    var w = mount(); slide(w, T); if (z === 'optimal') visit(w, T + ' open'); guess(w, z); if (T % 10 === 0) visit(w, T + ' ' + z); check(w); visit(w, T + ' ' + z + ' checked');
  });
}
function states() { var out = []; [[30, 'optimal'], [30, 'stress'], [14, 'stress'], [39, 'optimal'], [4, 'lethal'], [45, 'stress'], [42, 'stress']].forEach(function (c) { var w = mount(); slide(w, c[0]); guess(w, c[1]); check(w); out.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); }); return out; }

test('rule 91: every figure and every widget state, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 8);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, name) { checkRule91Svg(w.svg(), name); });
});

test('one function for the curve and the dot: the dot is on the curve at every temperature', function () {
  var M = mount().model;
  function points(d) { return Array.from(d.matchAll(/[ML]([\d.]+),([\d.]+)/g), function (m) { return [+m[1], +m[2]]; }); }
  function far(p, x, y) {   // vertical distance from the dot to the drawn line
    for (var i = 1; i < p.length; i++) if (p[i][0] >= x - 1e-9 && p[i - 1][0] <= x + 1e-9) { var u = (x - p[i - 1][0]) / ((p[i][0] - p[i - 1][0]) || 1); return Math.abs(p[i - 1][1] + u * (p[i][1] - p[i - 1][1]) - y); }
    return Math.abs(238 - y);   // outside the limits the curve is the axis
  }
  function dotGap(w, T) {
    slide(w, T); guess(w, 'optimal'); check(w);
    var c = w.svg().match(/<path d="([^"]+)"[^>]*data-role="curve"/), d = w.svg().match(/<circle cx="([\d.]+)" cy="([\d.]+)"[^>]*data-role="dot"/);
    assert.ok(c && d, T + ' °C draws curve and dot'); assert.ok(Math.abs(+d[1] - (60 + 6.4 * T)) < 0.01);
    return far(points(c[1]), +d[1], +d[2]);
  }
  for (var T = 0; T <= 50; T++) assert.ok(dotGap(mount(), T) < 1, T + ' °C');
  function shifted() { return mount(function (s) { return s.replace("cy=\"' + yOf(temp).toFixed(2)", "cy=\"' + (yOf(temp) - 6).toFixed(2)"); }); }
  assert.ok(dotGap(shifted(), 20) > 1, 'negative: a dot off the curve is found');
  /* the lesson figure draws the same curve on the same axis */
  var fig = readLesson().steps.why.blocks[0].items.concat(readLesson().steps.summary.keyPoints).map(function (i) { return i.figure ? i.figure.svg : i.svg; }).filter(function (s) { return s && s.includes('tol-curve'); });
  assert.ok(fig.length >= 1);
  var lp = points(fig[0].match(/<path d="([^"]+)"[^>]*class="tol-curve"/)[1]);
  for (var t = 6; t < 42; t++) assert.ok(far(lp, M.xOf(t), M.yOf(t)) < 1, 'lesson figure at ' + t);
  function lineX(c) { return +fig[0].match(new RegExp('<line x1="([\\d.]+)"[^>]*class="' + c + '"'))[1]; }
  [0, 10, 20, 30, 40, 50].forEach(function (k) { assert.ok(Math.abs(lineX('tick-' + k) - M.xOf(k)) < 0.01); });
  assert.ok(Math.abs(lineX('tol-min') - M.xOf(5.6)) < 0.02 && lineX('tol-opt') === M.xOf(30) && Math.abs(lineX('tol-max') - M.xOf(42)) < 0.02);
});

test('model: zones, limits and shape of the curve', function () {
  var M = mount().model;
  [[0, 'lethal'], [5, 'lethal'], [6, 'stress'], [19, 'stress'], [20, 'optimal'], [30, 'optimal'], [35, 'optimal'], [36, 'stress'], [42, 'stress'], [43, 'lethal'], [50, 'lethal']].forEach(function (c) { assert.equal(M.zone(c[0]), c[1], c[0]); });
  assert.equal(M.activityLevel(30), 100); assert.equal(M.activityLevel(5.6), 0); assert.equal(M.activityLevel(42), 0);
  for (var T = 6; T < 30; T++) assert.ok(M.act(T) < M.act(T + 1));
  for (T = 30; T < 42; T++) assert.ok(M.act(T) > M.act(T + 1));
  assert.deepEqual(Array.from(M.tasksDone({})), []);
  assert.deepEqual(Array.from(M.tasksDone({ sawOptimal: true, sawLethal: true })), ['optimal', 'lethal']);
  assert.deepEqual(Array.from(M.tasksDone({ sawOptimal: true, sawStress: true, sawLethal: true })), ['optimal', 'stress', 'lethal']);
});

test('tasks played as the task text says; the slider is the same element all the time', function () {
  var w = mount(), s = w.slider();
  assert.deepEqual(w.calls, []); checkShell(w);
  assert.ok(!w.svg().includes('data-role="curve"') && !/5[.,]6|>42</.test(w.svg()), 'no curve and no limits before the check');
  assert.doesNotMatch(w.says('vi'), /5,6|42 °C/);
  slide(w, 28); guess(w, 'optimal'); assert.deepEqual(w.calls, []); check(w); assert.deepEqual(w.calls, ['optimal']); assert.match(w.says('vi'), /Đúng như con đoán/);
  slide(w, 14); guess(w, 'stress'); check(w); assert.deepEqual(w.calls, ['optimal', 'stress']);
  slide(w, 3); guess(w, 'lethal'); check(w); assert.deepEqual(w.calls, ['optimal', 'stress', 'lethal']);
  slide(w, 45); guess(w, 'lethal'); check(w); assert.equal(w.calls.length, 3);
  assert.equal(w.slider(), s); assert.equal(s.value, '45');
});

test('not done: opening, dragging only, checking without a guess, a wrong guess, guessing again at the same temperature', function () {
  var w = mount(); for (var T = 0; T <= 50; T++) slide(w, T); check(w); assert.deepEqual(w.calls, []); assert.ok(!w.svg().includes('data-role="curve"'));
  w = mount(); slide(w, 14); guess(w, 'lethal'); check(w);
  assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /Khác dự đoán/); assert.match(w.says('vi'), /khoảng chống chịu/); assert.match(w.says('en'), /Not as predicted/);
  guess(w, 'stress'); check(w); assert.deepEqual(w.calls, [], 'the answer was just shown');
  slide(w, 15); slide(w, 14); guess(w, 'stress'); check(w); assert.deepEqual(w.calls, [], 'coming back to 14 °C does not count'); assert.match(w.says('vi'), /chọn một nhiệt độ khác/);
  slide(w, 12); guess(w, 'stress'); check(w); assert.deepEqual(w.calls, ['stress']);
  var broken = mount(function (s) { return s.replace('if (!state.correct) shown[state.temp] = true;', 'if (!state.correct) ;'); });
  slide(broken, 14); guess(broken, 'lethal'); check(broken); slide(broken, 15); slide(broken, 14); guess(broken, 'stress'); check(broken);
  assert.deepEqual(broken.calls, ['stress'], 'negative: without the memory the second guess would count');
});

test('messages fit every temperature; old guess and result are cleared when the slider moves', function () {
  var M = mount().model;
  for (var T = 0; T <= 50; T++) {
    var f = M.facts(T), z = M.zone(T);
    assert.equal(/chết/.test(f.vi), z === 'lethal', T + ': death only beyond the limits'); assert.equal(/\bdie\b/.test(f.en), z === 'lethal', T);
    if (T < 5.6) assert.match(f.vi, /Lạnh hơn/); if (T > 42) assert.match(f.vi, /Nóng hơn/); if (z === 'stress' && T < 42) assert.match(f.vi, T < 30 ? /Nước lạnh/ : /Nước nóng/);
  }
  assert.match(M.facts(42).vi, /giới hạn trên/);
  var w = mount(); slide(w, 14); guess(w, 'stress'); check(w); slide(w, 40);
  assert.ok(!w.svg().includes('data-role="curve"')); assert.ok(w.buttons().every(function (b) { return b.getAttribute('aria-pressed') !== 'true'; })); assert.doesNotMatch(w.says('vi'), /14 °C/);
});

test('questions: places, lengths, balance, nothing answered before it is asked, no advice that cold water is safe', function () {
  var L = readLesson(), Q = checkQuestions(L, PLACES); checkBalance(L); checkNoAnswerLeak(Q);
  assert.equal(L.version, 2); assert.equal(L.steps.practice.questions.length, 6); assert.equal(L.steps.apply.questions.length, 3);
  assert.deepEqual(seenBefore(L, states()), ['en b8ef-p4 prints its own answer']);   // its data names all three crops, one word each in English
  var all = JSON.stringify(L) + JSON.stringify(states());
  assert.doesNotMatch(all, /giữ (?:nước )?(?:ao )?trên 5,6|above 5\.6 °C to|keep[^.]{0,30}above 5\.6/i);
  assert.match(Q['b8ef-a1'].explain.vi, /11–12 °C/);
  assert.ok(L.steps.summary.links.some(function (l) { return l.lesson === 'b8-populations-communities'; }));
});

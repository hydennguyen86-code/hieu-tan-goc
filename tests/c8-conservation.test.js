'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'c8-conservation';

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
function numbersIn(s) {   // "10 000" (VI) and "10,000" (EN) are ten thousand; "0,005" stays a decimal
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(?<![\d.,])[1-9]\d{0,2}(?:,\d{3})+(?!\d)/g, function (m) { return m.replace(/,/g, ''); });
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


var WIDGET = 'c8-conservation/balance-eq';
var EQ = { 'h2-o2': ['H₂', 'O₂', 'H₂O'], 'al-o2': ['Al', 'O₂', 'Al₂O₃'], 'fe-o2': ['Fe', 'O₂', 'Fe₃O₄'] };
/** Atoms of one formula with a coefficient, read from the text: "4H₂O" -> { H: 8, O: 4 }. */
function atomsIn(text) {
  var m = /^(\d*)(.+)$/.exec(text.trim()), k = Number(m[1] || 1), out = {}, rest = m[2];
  assert.match(rest, /^(?:[A-Z][a-z]?[₀-₉]*)+$/, 'formula ' + rest);
  Array.from(rest.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)).forEach(function (x) {
    var n = x[2] ? Number(Array.from(x[2]).map(function (c) { return '₀₁₂₃₄₅₆₇₈₉'.indexOf(c); }).join('')) : 1;
    out[x[1]] = (out[x[1]] || 0) + n * k;
  });
  return out;
}
function sideAtoms(side) {
  var sum = {}; side.split(' + ').forEach(function (t) { var a = atomsIn(t); Object.keys(a).forEach(function (e) { sum[e] = (sum[e] || 0) + a[e]; }); });
  return Object.keys(sum).sort().map(function (e) { return e + sum[e]; }).join(' ');
}
function matches(equation) { var s = equation.split(/ [→⇢] /); return sideAtoms(s[0]) === sideAtoms(s[1]); }
function setTo(w, eq, target) {
  w.press({ value: eq });
  EQ[eq].forEach(function (f, i) {
    for (var now = coeffs(w)[i]; now !== target[i]; now = coeffs(w)[i]) w.press({ term: f, op: now < target[i] ? 'plus' : 'minus' });
  });
}
function coeffs(w) { return w.root.all(function (e) { return e.className === 'wk-label'; }).map(function (e) { return Number(/: (\d)$/.exec(e.textContent)[1]); }); }
/** How the beam stands: -1 left side down, 0 level, 1 right side down (y grows downwards). */
function lean(svg) { var b = byClass(svg, 'beam'); return Math.sign(num(b, 'y2') - num(b, 'y1')); }
/** Every state a pupil can see: 3 equations x 6 x 6 x 6 coefficients. */
function eachState(visit) {
  Object.keys(EQ).forEach(function (eq) {
    var w = mount();
    for (var a = 1; a <= 6; a++) for (var b = 1; b <= 6; b++) for (var c = 1; c <= 6; c++) { setTo(w, eq, [a, b, c]); visit(w, eq, [a, b, c]); }
  });
}

test('c8-conservation/balance-eq: atom counting, balancing 3 equations, mass of a side, massAfter and tasksDone', function () {
  var M = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  assert.equal(M.EQUATIONS.length, 3);
  M.EQUATIONS.forEach(function (e) {   // the atoms written in the widget are those of the formulas
    e.left.concat(e.right).forEach(function (t) { assert.deepEqual(JSON.parse(JSON.stringify(t.atoms)), atomsIn(t.f)); });
  });
  assert.equal(M.isBalanced('h2-o2', [1, 1, 1]), false);
  assert.equal(M.isBalanced('h2-o2', [2, 1, 2]), true);
  assert.equal(M.isBalanced('al-o2', [4, 3, 2]), true);
  assert.equal(M.isBalanced('al-o2', [2, 3, 2]), false);
  assert.equal(M.isBalanced('fe-o2', [3, 2, 1]), true);

  /* molar masses: H2 2, O2 32, H2O 18, Al2O3 102, Fe3O4 232 */
  assert.deepEqual(['H₂', 'O₂', 'H₂O', 'Al₂O₃', 'Fe₃O₄'].map(function (f) { return M.massOf(atomsIn(f)); }), [2, 32, 18, 102, 232]);
  assert.equal(M.commonFactor([4, 2, 4]), 2); assert.equal(M.commonFactor([4, 3, 2]), 1); assert.equal(M.commonFactor([6, 3, 6]), 3);

  /* SGK p.25: 20.8 + 14.2 = 35.0; practice p4: 12 + 18 - 19 = 11 */
  assert.equal(M.massAfter([20.8, 14.2]), 35);
  assert.equal(M.massAfter([23.3, 11.7]), 35);
  assert.equal(M.massAfter([12, 18]) - 19, 11);

  assert.deepEqual(Object.keys(M.tasksDone({ solved: { 'h2-o2': true, 'al-o2': true, 'fe-o2': true } })).sort(), ['t-al2o3', 't-fe3o4', 't-h2o']);
  assert.deepEqual(Object.keys(M.tasksDone({ solved: {} })), []);
});

test('c8-conservation lesson: version 2, textbook lines, atoms counted in the figures, safety, quicklime/rust/CO notes & links', function () {
  var env = load({ lessons: [ID] }), L = readLesson(), Q = questions(L);
  assert.equal(L.version, 2);
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src.split('\n')[0], /KHTN 8 KNTT, Chương I Bài 5 \(Định luật bảo toàn khối lượng và phương trình hoá học\)/);
  assert.ok(src.includes('exact SGK p.25 masses: 20.8 + 14.2 = 35.0 g') && src.includes('(exact SGK p.26)'));

  /* 4 H on left + 4 H on right = 8; 2 O on left + 2 O on right = 4; H2O bent, H touching O */
  var atomSvg = L.steps.why.blocks[0].items[0].svg;
  assert.equal((atomSvg.match(/class="atom-H"/g) || []).length, 8);
  assert.equal((atomSvg.match(/class="atom-O"/g) || []).length, 4);
  var at = function (c) { return Array.from(atomSvg.matchAll(new RegExp('<circle class="atom-' + c + '"([^>]*)/>', 'g')), function (m) { return { x: num(m[1], 'cx'), y: num(m[1], 'cy') }; }); };
  ['H', 'O'].forEach(function (c) { assert.equal(at(c).filter(function (p) { return p.x < 200; }).length, at(c).filter(function (p) { return p.x > 200; }).length, c + ' on both sides'); });
  at('O').filter(function (p) { return p.x > 200; }).forEach(function (o) {
    var h = at('H').filter(function (p) { return gap(p, o) < 24; }); assert.equal(h.length, 2, 'two H on each O');
    var angle = Math.acos(((h[0].x - o.x) * (h[1].x - o.x) + (h[0].y - o.y) * (h[1].y - o.y)) / gap(h[0], o) / gap(h[1], o)) * 180 / Math.PI; near(angle, 104.5, 3, 'bent water');
  });

  /* Hook figure: the scale after mixing shows ? g, never a second 35,0 g */
  var hook = svgWords(L.steps.hook.figure.svg, 'vi'); assert.ok(hook.includes('? g')); assert.equal(hook.split('35,0 g').length, 2);
  assert.equal(svgWords(L.steps.summary.keyPoints[0].svg, 'en').split('35.0 g').length, 3);
  allSvgs(L.steps).forEach(function (f) { assert.doesNotMatch(svgWords(f[1], 'vi') + svgWords(f[1], 'en'), /_|∑/, f[0]); assert.doesNotMatch(svgWords(f[1], 'en'), /PTHH/, f[0]); });

  var warn = L.steps.why.blocks.find(function (b) { return b.type === 'callout' && b.kind === 'warning'; }).text;
  assert.match(warn.vi, /chỉ thầy cô/); assert.match(warn.en, /only the teacher/);
  var p3 = Q['c8cv-p3'];
  assert.match(p3.prompt.vi, /hở/); assert.match(p3.prompt.en, /open/); assert.doesNotMatch(p3.prompt.vi, /đi vào/); assert.doesNotMatch(p3.prompt.en, /enter|get in|take in/);
  assert.ok(p3.explain.vi.includes('ăn da') && p3.explain.vi.includes('không chạm vào')); assert.match(p3.explain.en, /never touch/);
  var a2 = Q['c8cv-a2'];
  assert.ok(a2.prompt.vi.includes('ngậm nước') && a2.prompt.vi.includes('chưa bong') && /[Gg]iả sử/.test(a2.prompt.vi) && a2.prompt.vi.includes('gần đúng')); assert.match(a2.explain.vi, /gần đúng/);
  var a3 = Q['c8cv-a3'];
  [a3.explain, a3.model].forEach(function (t) { assert.ok(t.vi.includes('CO') && t.vi.includes('phòng kín') && /rất độc/.test(t.vi)); assert.match(t.en, /[Nn]ever burn coal in a closed room/); });

  var connectQ = L.steps.practice.questions.find(function (q) { return q.kind === 'connect'; });
  assert.ok(connectQ && connectQ.figure && connectQ.figure.svg.includes('<svg')); assert.doesNotMatch(svgWords(connectQ.figure.svg, 'vi'), /C₃/);
  assert.ok(L.steps.summary.links.some(function (x) { return x.lesson === 'c8-reactions'; }));
  assert.ok(L.steps.summary.links.some(function (x) { return x.lesson === 'c8-mole'; }));
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []);
});

test('c8-conservation questions: right option in place, atoms, masses and ratios recomputed', function () {
  var L = readLesson(), M = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  var Q = checkQuestions(L, { 'c8cv-chk1': 0, 'c8cv-p1': 0, 'c8cv-p2': 0, 'c8cv-p3': 0, 'c8cv-p4': 0, 'c8cv-a1': 0, 'c8cv-a2': 0 });
  checkBalance(L);
  ['vi', 'en'].forEach(function (l) {
    function first(id) { return Q[id].options.map(function (o) { return numbersIn(o.text[l])[0]; }); }
    var n = numbersIn(Q['c8cv-chk1'].prompt[l]); assert.deepEqual(n, [6, 4]);
    assert.deepEqual(first('c8cv-chk1'), [M.massAfter(n), M.massAfter(n) / 2, M.massAfter(n) * 1.5]);

    /* p1: put each option in the place of X and count */
    var eq = /X \+ \S+ → \S+ \+ [^\s.]+/.exec(Q['c8cv-p1'].prompt[l])[0];
    assert.deepEqual(Q['c8cv-p1'].options.map(function (o) { return matches(eq.replace('X', o.text[l])); }), [true, false, false]);
    assert.equal(sideAtoms(eq.split(' → ')[1]), 'C3 H8 O10');

    /* p2: Nam's equation has equal atoms but a wrong formula; only the right option keeps Na, Cl₂, NaCl and matches */
    var nam = /Na \+ Cl₂ → NaCl₂/.exec(Q['c8cv-p2'].prompt[l])[0]; assert.equal(matches(nam), true);
    function formulas(e) { return e.split(/ [→+] /).map(function (t) { return t.replace(/^\d+/, ''); }).join(); }
    assert.deepEqual(Q['c8cv-p2'].options.map(function (o) { return matches(o.text[l]); }), [true, false, true]);
    assert.deepEqual(Q['c8cv-p2'].options.map(function (o) { return formulas(o.text[l]) === 'Na,Cl₂,NaCl'; }), [true, true, false]);

    n = numbersIn(Q['c8cv-p4'].prompt[l]); assert.deepEqual(n, [12, 18, 19]);
    assert.deepEqual(first('c8cv-p4'), [M.massAfter([n[0], n[1]]) - n[2], M.massAfter([n[0], n[1]]), M.massAfter(n)]);

    /* a1: 4 : 3 : 2 -> 12 : 9 : 6 */
    n = numbersIn(Q['c8cv-a1'].prompt[l]); assert.deepEqual(n, [4, 3, 2, 12]);
    var k = n[3] / n[0]; assert.deepEqual(first('c8cv-a1'), [n[1] * k, n[1], n[1] + n[3] - n[0]]);
    assert.deepEqual(first('c8cv-a1').map(function (o2) { return M.isBalanced('al-o2', [n[3], o2, n[2] * k]); }), [true, false, false]);
    var g = [4 * 27, 3 * 32, 2 * 102]; assert.equal(g[0] + g[1], g[2]); assert.deepEqual(g.map(function (x) { return x / 12; }), [9, 8, 17]); assert.match(Q['c8cv-a1'].explain[l], /9 : 8 : 17/);

    /* a2: 0.3 g of oxygen goes with 0.7 g of iron in Fe₂O₃ (112 : 48) */
    n = numbersIn(Q['c8cv-a2'].prompt[l]); assert.deepEqual(n, [5.6, 5.9, 0.3]); near(n[1] - n[0], n[2], 1e-9);
    near(n[2] * 2 * 56 / (3 * 16), 0.7, 1e-9); var said = numbersIn(Q['c8cv-a2'].options[1].feedback[l]); assert.deepEqual(said, [0.3, 0.7, 1]);
    assert.equal(matches(/4Fe \+ 3O₂ → 2Fe₂O₃/.exec(Q['c8cv-a2'].explain[l])[0]), true);
    /* every other full equation written in the lesson is balanced too */
    ['2H₂ + O₂ → 2H₂O', '4Al + 3O₂ → 2Al₂O₃'].forEach(function (e) { assert.equal(matches(e), true); });
  });
  assert.match(L.steps.apply.questions[0].explain.vi, /theo SGK/);
  /* hook: BaCl₂ 208, Na₂SO₄ 142, BaSO₄ 233, 2NaCl 117: a tenth of a mole of each */
  near(M.massAfter([20.8, 14.2]), M.massAfter([23.3, 11.7]), 1e-9);
  assert.deepEqual([137 + 71, 46 + 32 + 64, 137 + 96, 2 * 58.5], [208, 142, 233, 117]);
});

test('c8-conservation widget: real events, each task only when its equation is balanced, buttons are not rebuilt by a click', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['t-h2o', 't-al2o3', 't-fe3o4']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], '0 tasks on opening');
  ['al-o2', 'fe-o2', 'h2-o2'].forEach(function (e) { assert.equal(w.press({ value: e }).getAttribute('aria-pressed'), 'true'); }); assert.deepEqual(w.calls, [], 'switching equations alone does nothing');

  /* each task by its text: find the equation it names, then balance it */
  function plus(f, n) { for (var i = 0; i < n; i++) w.press({ term: f, op: 'plus' }); }
  function open(t) { var f = /H₂O|Al₂O₃|Fe₃O₄/.exec(t.text.vi.split('→')[1])[0]; w.press({ value: Object.keys(EQ).find(function (e) { return EQ[e][2] === f; }) }); }
  open(tasks[0]); plus('H₂', 1); assert.deepEqual(w.calls, []); plus('H₂O', 1); assert.deepEqual(w.calls, ['t-h2o']);
  open(tasks[1]); plus('Al', 3); plus('O₂', 2); assert.deepEqual(w.calls, ['t-h2o'], 'partial coefficients'); plus('Al₂O₃', 1); assert.deepEqual(w.calls, ['t-h2o', 't-al2o3']);
  open(tasks[2]); plus('Fe', 2); assert.equal(w.calls.length, 2); plus('O₂', 1); assert.deepEqual(w.calls, ['t-h2o', 't-al2o3', 't-fe3o4']);
  open(tasks[0]); assert.deepEqual(coeffs(w), [1, 1, 1]); plus('H₂', 1); plus('H₂O', 1); assert.equal(w.calls.length, 3, 'each task is reported once');

  /* limits 1 and 6; a second click on the open equation keeps the work */
  w.press({ term: 'O₂', op: 'minus' }); assert.deepEqual(coeffs(w), [2, 1, 2]); plus('O₂', 9); assert.deepEqual(coeffs(w), [2, 6, 2]); w.press({ value: 'h2-o2' }); assert.deepEqual(coeffs(w), [2, 6, 2]);
  /* the same button element all the time, so the keyboard keeps its place */
  var c = mount(); checkControls(c, function () { c.press({ term: 'H₂', op: 'plus' }); c.press({ term: 'H₂O', op: 'plus' }); c.press({ term: 'H₂', op: 'minus' }); });
  assert.equal(c.press({ term: 'O₂', op: 'plus' }).getAttribute('aria-label'), 'Tăng hệ số O₂ / Increase the coefficient of O₂');

  /* negative: camel-case events never fire in the app */
  var broken = mount(function (s) { return s.replace(/\bonclick:/g, 'onClick:'); }); broken.press({ term: 'H₂', op: 'plus' }); assert.deepEqual(coeffs(broken), [1, 1, 1]);
  /* negative: buttons remade in draw() are caught */
  var remade = mount(function (s) { return s.replace('      updateEqButtons();\n\n', '      buildControls(); terms.forEach(function (t, i) { t.label.textContent = t.f + ": " + state.coeffs[i]; }); updateEqButtons();\n\n'); });
  assert.throws(function () { checkControls(remade, function () { remade.press({ term: 'H₂', op: 'plus' }); }); }, /not rebuilt/);
});

test('c8-conservation widget: the balance tips by mass, counts, balls and messages agree in all 648 states', function () {
  /* 4H₂ + O₂ has more atoms (10 against 9) but less mass (40 against 54): the right side goes down */
  var w = mount(); setTo(w, 'h2-o2', [4, 1, 3]); assert.equal(lean(w.svg()), 1); assert.match(w.svg(), /Khối lượng vế phải lớn hơn/);
  setTo(w, 'h2-o2', [2, 1, 2]); assert.equal(lean(w.svg()), 0);
  setTo(w, 'h2-o2', [1, 1, 1]); assert.equal(lean(w.svg()), -1, '34 against 18');
  var U = { H: 1, O: 16, Al: 27, Fe: 56 }, simple = 0;
  function mass(side) { return sideAtoms(side).split(' ').reduce(function (s, x) { var m = /^([A-Za-z]+)(\d+)$/.exec(x); return s + U[m[1]] * m[2]; }, 0); }
  eachState(function (w, eq, k) {
    var svg = w.svg(), V = w.says('vi'), E = w.says('en'), f = EQ[eq], where = eq + ' ' + k;
    var left = k[0] + f[0] + ' + ' + k[1] + f[1], right = k[2] + f[2], ok = sideAtoms(left) === sideAtoms(right), d = Math.sign(mass(right) - mass(left));
    assert.equal(lean(svg), d, where + ' beam'); assert.equal(d === 0, ok, where + ' level only when balanced');
    assert.equal(/Khối lượng vế trái lớn hơn/.test(svg), d < 0); assert.equal(/Khối lượng vế phải lớn hơn/.test(svg), d > 0); assert.equal(/Hai vế đã cân bằng/.test(svg), ok);
    [[left, 0], [right, 1]].forEach(function (s) {
      sideAtoms(s[0]).split(' ').forEach(function (x) {
        var m = /^([A-Za-z]+)(\d+)$/.exec(x), n = Number(m[2]);
        assert.ok(svg.includes('>' + m[1] + ': ' + n + '</text>'), where + ' count ' + x);
        var balls = Array.from(svg.matchAll(new RegExp('<circle class="atom-' + m[1] + '" cx="([\\d.]+)"', 'g'))).filter(function (b) { return (Number(b[1]) > 200) === (s[1] === 1); });
        assert.equal(balls.length, n > 8 ? 7 : n, where + ' balls ' + x);
      });
    });
    var g = [6, 5, 4, 3, 2].find(function (q) { return k.every(function (c) { return c % q === 0; }); });
    assert.equal(/Chuẩn xác/.test(V), ok && !g); assert.equal(/Balanced!/.test(E), ok && !g);
    if (ok && g) { assert.ok(V.includes('chia các hệ số cho ' + g) && E.includes('Divide the coefficients by ' + g)); simple++; }
    if (!ok) assert.match(V, /chưa bằng nhau/);
  });
  assert.equal(simple, 3, '4 2 4, 6 3 6 and 6 4 2');
  /* negative: the old rule (number of atoms) is caught */
  var old = mount(function (s) { return s.replace("sum + AMU[sym] * counts[sym]", 'sum + counts[sym]'); }); setTo(old, 'h2-o2', [4, 1, 3]); assert.equal(lean(old.svg()), -1);
});

test('c8-conservation reading order: no result, number set or right option was seen before its question', function () {
  var states = []; eachState(function (w) { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  /* the widget runs through all coefficients 1 to 6, so sharing small whole numbers with an equation of another question says nothing;
   * what matters for a1 is that no state shows 12 Al with its 9 O₂: coefficients stop at 6 */
  checkSeenBefore(readLesson(), states, 'c8cv-p4', function (scene, id) { return /^widget/.test(scene) && /^c8cv-(p1|a1|chk1)$/.test(id); });
  states.forEach(function (s) { assert.doesNotMatch(s.vi, /9O₂|12Al/); });
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 8);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, eq, k) { checkRule91Svg(w.svg(), 'widget ' + eq + ' ' + k); });
});

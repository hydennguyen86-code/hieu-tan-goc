'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'p8-current-effects';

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
    flip: function () { return this.press({ role: 'switch' }); },
    shut: function () { return this.root.all(function (e) { return e.getAttribute('data-role') === 'switch'; })[0].text('vi') === 'Mở công tắc'; },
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
/** Points where a drawn wire (class "wire", "branch" or "cell") passes: true when (x, y) is on one of them. */
function onWire(svg, x, y, tol) {
  return ['wire', 'branch', 'cell'].some(function (cls) {
    return Array.from(svg.matchAll(new RegExp('<path class="' + cls + '" d="([^"]+)"', 'g'))).some(function (m) {
      return pathPoints(m[1]).flat().some(function (p) { return Math.hypot(p[0] - x, p[1] - y) <= (tol || 2.5); });
    });
  });
}
function centers(svg, cls) { return Array.from(svg.matchAll(new RegExp('<circle class="' + cls + '"([^>]*)/>', 'g')), function (m) { return { x: num(m[1], 'cx'), y: num(m[1], 'cy'), r: num(m[1], 'r'), tag: m[1] }; }); }
/** Every drawn label with its place. */
function labels(svg, lang) { return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'en' ? 'vi' : 'en'); }).map(function (m) { return { txt: m[2], x: num(m[1], 'x'), y: num(m[1], 'y') }; }); }
/** Is the circuit one closed path? Walk over wires, switch, lamps and meters: true when the two poles stay joined without passing the cell. */
function joined(svg, from, to, skip) {
  var parts = Array.from(svg.matchAll(/<path class="(wire|branch|switch|rod|copper)" d="([^"]+)"/g)).flatMap(function (m) { return pathPoints(m[2]).map(function (p) { return { a: p[0], b: p[p.length - 1], p: p }; }); });
  ['lamp', 'meter'].concat(skip ? [] : ['bath']).forEach(function (c) { centers(svg, c).forEach(function (o) { parts.push({ disc: o }); }); });
  function touch(u, v) {
    if (u.disc && v.disc) return false;
    if (u.disc || v.disc) { var d = (u.disc || v.disc), w = u.disc ? v : u; return [w.a, w.b].some(function (e) { return Math.abs(Math.hypot(e[0] - d.x, e[1] - d.y) - d.r) < 3; }); }
    return [u.a, u.b].some(function (e) { return v.p.some(function (q) { return Math.hypot(e[0] - q[0], e[1] - q[1]) < 3; }); }) || [v.a, v.b].some(function (e) { return u.p.some(function (q) { return Math.hypot(e[0] - q[0], e[1] - q[1]) < 3; }); });
  }
  function at(pt) { return parts.filter(function (u) { return !u.disc && u.p.some(function (q) { return Math.hypot(q[0] - pt[0], q[1] - pt[1]) < 3; }); }); }
  var seen = at(from), todo = seen.slice(), goal = at(to);
  while (todo.length) { var u = todo.pop(); if (goal.indexOf(u) >= 0) return true; parts.forEach(function (v) { if (seen.indexOf(v) < 0 && touch(u, v)) { seen.push(v); todo.push(v); } }); }
  return false;
}
function same(a, b, m) { assert.deepEqual(JSON.parse(JSON.stringify(a)), b, m); }


var WIDGET = 'p8-current-effects/device-lab';
var DEV = ['kettle', 'led', 'plating', 'therapy'];
var TASK = { kettle: 't-thermal', led: 't-light', plating: 't-chemical', therapy: 't-physio' };
/** Every state: 4 devices x switch open / closed. */
function eachState(visit) { DEV.forEach(function (d) { [false, true].forEach(function (on) { var w = mount(); w.press({ value: d }); if (on) w.flip(); visit(w, d, on); }); }); }
function boxes(svg, cls) { return Array.from(svg.matchAll(new RegExp('<rect class="' + cls + '"([^>]*)/>', 'g')), function (m) { return { x: num(m[1], 'x'), y: num(m[1], 'y'), w: num(m[1], 'width'), h: num(m[1], 'height') }; }); }
function mid(b) { return b.x + b.w / 2; }
/** Which rod is on which pole, read from the wires: the top of a rod is joined to the side of the source where the sign stands. */
function poles(svg, minus, plus) {
  return boxes(svg, 'rod').map(function (r) { var top = [mid(r), r.y]; return (joined(svg, top, minus) ? '−' : '') + (joined(svg, top, plus) ? '+' : ''); });
}
function coated(svg) { var c = boxes(svg, 'copper'); return boxes(svg, 'rod').map(function (r) { return c.some(function (k) { return Math.abs(mid(k) - mid(r)) < 1; }); }); }

test('p8-current-effects: model tác dụng chính và phân biệt có ích', function () {
  var m = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  same(m.EFFECTS, ['thermal', 'light', 'chemical', 'physiological']); assert.equal(m.devices().length, 4);
  same(DEV.map(m.mainEffect), ['thermal', 'light', 'chemical', 'physiological']);
  assert.equal(m.isUseful('kettle', 'thermal'), true); assert.equal(m.isUseful('led', 'light'), true); assert.equal(m.isUseful('led', 'thermal'), false); assert.equal(m.isUseful('plating', 'chemical'), true);
  same(Object.keys(m.tasksDone({ tested: { kettle: true, led: true, plating: true, therapy: true } })).sort(), ['t-chemical', 't-light', 't-physio', 't-thermal']);
  same(m.tasksDone({ tested: {} }), {});
});

test('p8-current-effects lesson: version 2, textbook line, electrical safety, copper(II) sulfate, links and connect figure', function () {
  var env = load({ lessons: [ID] }), L = readLesson(), Q = questions(L);
  assert.equal(L.version, 2);
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src.split('\n')[0], /KHTN 8 KNTT, Chương V Bài 23 \(Tác dụng của dòng điện\)/);
  var warn = L.steps.why.blocks.find(function (b) { return b.type === 'callout' && b.kind === 'warning'; }); assert.ok(warn, 'Phải có callout cảnh báo an toàn điện trong bước why');
  assert.match(warn.text.vi, /220 V.*Không bao giờ cho dòng điện chạy qua cơ thể/); assert.match(warn.text.en, /220 V.*Never pass a current through the body/);
  assert.ok(Q['p8ce-chk1'].prompt.vi.includes('copper(II) sulfate')); assert.match(Q['p8ce-chk1'].explain.vi, /thầy cô/);
  assert.match(Q['p8ce-p3'].prompt.vi, /quên đóng công tắc/); assert.match(Q['p8ce-p3'].explain.vi, /chỉ thợ và thầy cô/);
  /* "not with wet hands" alone would tell a child that dry hands may touch: never without the full ban */
  assert.match(Q['p8ce-a1'].explain.vi, /Không chạm vào quạt đang cắm điện.*người lớn rút điện trước/); assert.match(Q['p8ce-a1'].explain.en, /Never touch a fan that is plugged in.*adult to unplug/);
  assert.doesNotMatch(JSON.stringify([Q['p8ce-a1'], Q['p8ce-a3']]), /khi tay ướt|with wet hands|tay khô|dry hands/); assert.match(Q['p8ce-a3'].model.vi, /không chạm vào đồ đang cắm điện/);
  assert.match(Q['p8ce-a2'].explain.vi, /tuyệt đối không tự thử/);
  /* no block before a1 speaks of a fan; p2 gives away neither a1 nor a2 */
  ['vi', 'en'].forEach(function (l) { scenes(L, [], l).some(function (s) { if (s.name === 'p8ce-a1') return true; assert.doesNotMatch(s.text, /quạt|\bfans?\b/i, s.name); return false; }); });
  assert.doesNotMatch(JSON.stringify(Q['p8ce-p2']), /quạt|\bfans?\b|cấp cứu|emergency/i);
  assert.ok(L.steps.summary.links.some(function (x) { return x.lesson === 'p8-circuits'; }));
  var connects = L.steps.practice.questions.filter(function (q) { return q.kind === 'connect'; }); assert.ok(connects.length >= 1); assert.ok(connects[0].figure && connects[0].figure.svg.includes('<svg'));
  checkLimits(L); same(env.KL.validate.lesson(env.KL.lessons[ID]), []);
});

test('p8-current-effects questions: right option in place, readings compared', function () {
  var L = readLesson(), Q = checkQuestions(L, { 'p8ce-chk1': 0, 'p8ce-p1': 0, 'p8ce-p2': 0, 'p8ce-p3': 0, 'p8ce-p4': 0, 'p8ce-a1': 0, 'p8ce-a2': 0 });
  checkBalance(L);
  ['vi', 'en'].forEach(function (l) {
    var n = numbersIn(Q['p8ce-p4'].prompt[l]); assert.equal(n.length, 3); var led = n[1], lamp = n[2];
    assert.ok(led < lamp, 'the LED warms its surroundings less'); assert.ok(led > 0, 'but not by zero'); assert.match(Q['p8ce-p4'].prompt[l], /[Gg]iả sử|[Ss]uppose/);
  });
});

test('p8-current-effects figures: the coated rod is always the one wired to the negative pole', function () {
  var L = readLesson(), svg = questions(L)['p8ce-p1'].figure.svg, minus = [160, 42], plus = [240, 42];
  function check(s) { assert.deepEqual(poles(s, minus, plus), ['−', '+'], 'A on −, B on +'); assert.deepEqual(coated(s), [true, false], 'copper on A only'); }
  var sg = labels(svg, 'vi').filter(function (t) { return /^[+−]$/.test(t.txt); }); assert.deepEqual(sg.map(function (t) { return t.txt + (t.x < 200); }), ['−true', '+false'], 'each sign on the side of its wire');
  assert.deepEqual(labels(svg, 'vi').filter(function (t) { return /^[AB]$/.test(t.txt); }).map(function (t) { return t.txt + (t.x < 200); }), ['Atrue', 'Bfalse']);
  check(svg); assert.ok(boxes(svg, 'rod').every(function (r) { var b = boxes(svg, 'solution')[0]; return r.y + r.h > b.y + 20 && r.y + r.h < b.y + b.h; }), 'rods stand in the solution');
  /* negative: an open switch, and copper on the other rod */
  assert.throws(function () { check(svg.replace(/(class="switch" d="M261,42 L299),42/, '$1,20')); }, /A on −/);
  assert.throws(function () { check(svg.replace('class="copper" x="68"', 'class="copper" x="308"')); }, /copper on A/);
  /* chain 2: signs right above the rods */
  svg = L.steps.why.blocks[0].items[1].svg; assert.deepEqual(coated(svg), [false, true]);
  var rods = boxes(svg, 'rod'); assert.deepEqual(labels(svg, 'vi').filter(function (t) { return /^[+−]$/.test(t.txt); }).map(function (t) { return t.txt + (Math.abs(t.x - mid(rods[0])) < 2 ? 0 : 1); }), ['+0', '−1']);
});

test('p8-current-effects: the drawing helpers of the lesson and of the widget stay the same', function () {
  var root = load({ lessons: [ID] }).ROOT, read = function (f) { return fs.readFileSync(path.join(root, 'lessons', ID, f), 'utf8'); };
  function fn(src, name) { var i = src.indexOf('  function ' + name + '('); assert.ok(i >= 0, name); var one = src.indexOf('\n', i), line = src.slice(i, one); return /}$/.test(line) ? line : src.slice(i, src.indexOf('\n  }', i) + 4); }
  ['label', 'sign', 'wire', 'contact', 'lever', 'socket', 'kettle', 'led', 'rod', 'solution', 'machine'].forEach(function (n) { assert.equal(fn(read('lesson.js'), n), fn(read('widgets.js'), n), n); });
});

test('p8-current-effects widget: real events, a task only after the switch of its device is closed', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['t-thermal', 't-light', 't-chemical', 't-physio']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], 'Must have 0 tasks done on initial load');
  DEV.concat('kettle').forEach(function (d) { assert.equal(w.press({ value: d }).getAttribute('aria-pressed'), 'true'); }); assert.deepEqual(w.calls, [], 'choosing alone does nothing');
  /* by the text of each task */
  var word = { kettle: /ấm đun/, led: /đèn LED/, plating: /bể mạ/, therapy: /máy kích thích cơ/ };
  tasks.forEach(function (t, i) { var d = DEV.find(function (x) { return word[x].test(t.text.vi); }); assert.equal(TASK[d], t.id); w.press({ value: d }); assert.equal(w.shut(), false, 'a new device starts switched off'); w.flip(); assert.deepEqual(w.calls.slice(i), [t.id]); });
  w.flip(); w.flip(); assert.equal(w.calls.length, 4, 'once each');
  w = mount(); w.flip(); w.press({ value: 'kettle' }); assert.equal(w.shut(), true, 'the chosen button again changes nothing');
  checkControls(mount(), function () {}); w = mount(); checkControls(w, function () { w.flip(); w.press({ value: 'led' }); w.flip(); }); assert.equal(w.buttons().length, 5);
  var broken = mount(function (s) { return s.replace(/\bonclick:/g, 'onClick:'); }); broken.flip(); assert.deepEqual(broken.calls, []); assert.equal(broken.shut(), false);
});

test('p8-current-effects widget: pictures and words in all 8 states; mains and medical devices are never wired to a battery', function () {
  var m = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  eachState(function (w, d, on) {
    var svg = w.svg(), V = w.says('vi').split(' | ')[0], E = w.says('en').split(' | ')[0], where = d + ' ' + on, words = svgWords(svg, 'vi');
    if (on) { assert.match(words, /Tác dụng/); assert.match(V, /^Tác dụng/); assert.match(E, /effect\./); }
    else { assert.match(words, /Công tắc mở/); assert.match(V, /Con đoán xem/); assert.match(E, /Which effect do you think/); assert.doesNotMatch(V + E, /nhiệt|phát sáng|hoá học|sinh lí|cực âm|thermal|light|chemical|physio/i, where + ' tells the result too early'); }
    if (d === 'kettle' || d === 'therapy') {
      assert.equal(boxes(svg, 'socket').length, 1, where + ' plugged into a wall socket'); assert.equal(boxes(svg, 'source').length, 0); assert.doesNotMatch(svg, />[+−]<\/text>/, where + ' no poles');
      assert.equal(/class="light"[^>]*fill="#94a3b8"/.test(svg), !on);
    } else {
      assert.equal(boxes(svg, 'source').length, 1); assert.equal(boxes(svg, 'socket').length, 0);
      if (d === 'led') { assert.equal(joined(svg, [64, 60], [273, 150]), on, 'long leg to +'); assert.equal(joined(svg, [64, 100], [287, 138]), true, 'short leg to −'); assert.equal(/class="rays"/.test(svg), on); }
      else { assert.deepEqual(poles(svg, [64, 100], [64, 60]), [on ? '+' : '', '−']); assert.deepEqual(coated(svg), [false, on]); }
    }
    if (d === 'therapy' && on) { assert.match(V, /Chỉ nhân viên y tế.*Không ai được tự thử dòng điện lên cơ thể/); assert.match(E, /Only medical staff.*Nobody may try electric current on the body/); }
    if (d === 'plating' && on) assert.match(V, /Chỉ thầy cô/);
    assert.match(w.says('vi'), /không tháo đồ cắm điện 220 V và không tự dùng máy y tế/);
  });
  assert.doesNotMatch(JSON.stringify(m.devices()), /điện châm|[Ee]lectro-therapy/);
});

test('p8-current-effects reading order: no result, number set or right option was seen before its question', function () {
  var states = []; eachState(function (w) { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  checkSeenBefore(readLesson(), states, 'p8ce-p4');
  /* p4 compares the heat of two lamps: no earlier line says it */
  ['vi', 'en'].forEach(function (l) { scenes(readLesson(), states, l).some(function (s) { if (s.name === 'p8ce-p4') return true; assert.doesNotMatch(s.text, /ít toả nhiệt|tiết kiệm|sợi đốt toả|less heat|energy-saving|stay cool/i, s.name); return false; }); });
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 6);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, d, on) { checkRule91Svg(w.svg(), d + ' ' + on); });
  rule91Negatives();
});

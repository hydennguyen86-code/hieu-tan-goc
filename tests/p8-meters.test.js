'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'p8-meters';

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


var WIDGET = 'p8-meters/meter-lab';
var METERS = ['ammeter', 'voltmeter'], PLACES = ['series', 'parallel'], VOLTS = [1.5, 3, 4.5];
function setup(w, meter, position, voltage) {
  w.press({ value: meter }); w.press({ value: position }); w.press({ value: String(voltage) });
}
/** Every state a pupil can reach: 2 meters x 2 connections x 3 sources x switch open / closed. */
function eachState(visit) {
  METERS.forEach(function (m) { PLACES.forEach(function (p) { VOLTS.forEach(function (v) { [false, true].forEach(function (c) {
    var w = mount(); setup(w, m, p, v); if (c) w.flip();
    visit(w, { meter: m, position: p, voltage: v, closed: c && !(m === 'ammeter' && p === 'parallel') }, c);
  }); }); }); });
}
function needle(svg) { var m = svg.match(/<line class="needle"([^>]*)\/>/); return m && Math.atan2(num(m[1], 'y2') - num(m[1], 'y1'), num(m[1], 'x2') - num(m[1], 'x1')) * 180 / Math.PI; }

test('p8-meters: model góc kim đồng hồ, đổi mA/mV và kiểm tra cách mắc', function () {
  var m = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  assert.equal(m.reading(1, 0.1, 0.48), 0.5);
  assert.equal(m.reading(6, 0.5, 3), 3);
  assert.equal(m.needleAngle(1, 0), -150); assert.equal(m.needleAngle(1, 0.5), -90); assert.equal(m.needleAngle(1, 1), -30);
  assert.equal(m.toMilli(0.25), 250); assert.equal(m.toMilli(1.5), 1500);
  assert.equal(m.placeOk('ammeter', 'series'), true); assert.equal(m.placeOk('ammeter', 'parallel'), false);
  assert.equal(m.placeOk('voltmeter', 'parallel'), true); assert.equal(m.placeOk('voltmeter', 'series'), false);

  /* a filament lamp: current grows with the voltage but less than in proportion; every value sits on a mark of its scale */
  var I = VOLTS.map(function (v) { return m.CURRENT[String(v)]; });
  assert.ok(I[0] < I[1] && I[1] < I[2]); assert.ok(I[0] / VOLTS[0] > I[1] / VOLTS[1] && I[1] / VOLTS[1] > I[2] / VOLTS[2]);
  I.forEach(function (x) { near(m.reading(m.SCALE.ammeter.max, m.SCALE.ammeter.step, x), x, 1e-9, 'on a mark'); assert.ok(x < m.SCALE.ammeter.max); });
  VOLTS.forEach(function (x) { near(m.reading(m.SCALE.voltmeter.max, m.SCALE.voltmeter.step, x), x, 1e-9, 'on a mark'); assert.ok(x < m.SCALE.voltmeter.max); });

  /* nothing is done with the switch open; a short circuit never counts */
  METERS.forEach(function (a) { PLACES.forEach(function (p) { same(m.tasksDone({ meter: a, position: p, voltage: 4.5, closed: false }), {}); }); });
  same(m.tasksDone({ meter: 'ammeter', position: 'parallel', voltage: 4.5, closed: true }), {});
  same(m.tasksDone({ meter: 'ammeter', position: 'series', voltage: 3, closed: true }), { 't-ammeter-series': true });
  same(m.tasksDone({ meter: 'voltmeter', position: 'series', voltage: 4.5, closed: true }), { 't-wrong-place': true });
});

test('p8-meters lesson: version 2, textbook line, own numbers, safety, links, no Ohm calculation', function () {
  var env = load({ lessons: [ID] }), L = readLesson(), Q = questions(L), all = JSON.stringify(L);
  assert.equal(L.version, 2);
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src.split('\n')[0], /KHTN 8 KNTT, Chương V Bài 24–25 \(Cường độ dòng điện và hiệu điện thế\)/);
  assert.ok(L.steps.why.blocks.some(function (b) { return b.type === 'callout' && b.kind === 'warning'; }), 'Phải có callout cảnh báo an toàn điện < 40 V / 220 V trong bước why');
  var warn = L.steps.why.blocks.find(function (b) { return b.kind === 'warning'; }).text;
  ['40 V', '70 mA', '220 V'].forEach(function (x) { assert.ok(warn.vi.includes(x) && warn.en.includes(x), x); });
  var tip = L.steps.why.blocks.findIndex(function (b) { return b.kind === 'tip'; }); assert.ok(tip > 0 && tip < L.steps.why.blocks.findIndex(function (b) { return b.question; }), 'range and division are taught before a2 needs them');
  /* the textbook set 6 V - 0.5 A is gone everywhere, and so are resistance and ohms */
  assert.doesNotMatch(all, /(?<![\d,.])6 V/); assert.doesNotMatch(all, /điện trở|resistance|[Oo]hm|Ω/);
  assert.ok(L.steps.hook.scenario.vi.includes('4,5 V') && L.steps.hook.scenario.en.includes('4.5 V'));

  assert.ok(Q['p8me-p2'].prompt.vi.includes('đèn pin')); assert.equal(Q['p8me-p2'].options[0].text.vi, '250 mA');
  assert.match(Q['p8me-p3'].explain.vi, /Không bao giờ nối ampe kế thẳng/); assert.match(Q['p8me-p3'].explain.en, /Never wire an ammeter straight across/);
  Q['p8me-p3'].options.slice(1).forEach(function (o) { assert.match(o.feedback.vi, /đoản mạch/); assert.match(o.feedback.en, /short circuit/); });
  assert.match(Q['p8me-a1'].explain.vi, /người lớn/); assert.match(Q['p8me-a3'].model.vi, /tuyệt đối không/);

  var linkIds = L.steps.summary.links.map(function (x) { return x.lesson; });
  assert.ok(linkIds.includes('p8-circuits')); assert.ok(linkIds.includes('p8-current-effects'));
  var connects = L.steps.practice.questions.filter(function (q) { return q.kind === 'connect'; });
  assert.ok(connects.length >= 1); assert.ok(connects[0].figure && connects[0].figure.svg.includes('<svg'));
  checkLimits(L); same(env.KL.validate.lesson(env.KL.lessons[ID]), []);
});

test('p8-meters questions: right option in place, values recomputed', function () {
  var L = readLesson(), m = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  var Q = checkQuestions(L, { 'p8me-chk1': 0, 'p8me-p1': 0, 'p8me-p2': 0, 'p8me-p3': 0, 'p8me-p4': 0, 'p8me-a1': 0, 'p8me-a2': 0 });
  checkBalance(L);
  ['vi', 'en'].forEach(function (l) {
    var n = numbersIn(Q['p8me-p2'].prompt[l]); assert.deepEqual(n, [0.25]);
    assert.deepEqual(Q['p8me-p2'].options.map(function (o) { return numbersIn(o.text[l])[0]; }), [m.toMilli(n[0]), n[0] * 100, n[0] * 10000]);
    assert.deepEqual(numbersIn(Q['p8me-p4'].prompt[l]), [0.4]); assert.deepEqual(numbersIn(Q['p8me-p4'].options[0].text[l]), [0.4]);
    /* a2: a suitable ammeter has a range above the current and marks finer than it; only the first option has both */
    var need = m.toMilli(numbersIn(Q['p8me-a2'].prompt[l])[1]); assert.equal(need, 300);
    var fit = Q['p8me-a2'].options.map(function (o) { var v = numbersIn(o.text[l]), k = / mA/.test(o.text[l]) ? 1 : 1000; return [v[0] * k > need, v[1] * k * 10 <= need]; });
    assert.deepEqual(fit, [[true, true], [false, true], [true, false]]);
  });
});

test('p8-meters figures: closed circuits, meters in the right place, + toward the positive pole, letters free of wires', function () {
  var L = readLesson(), Q = questions(L), svg = Q['p8me-chk1'].figure.svg;
  /* check: + ... M - lamp 1 - N - lamp 2 - P ... - */
  var node = centers(svg, 'node'), lamp = centers(svg, 'lamp'); assert.equal(node.length, 3); assert.equal(lamp.length, 2);
  node.forEach(function (p) { assert.ok(onWire(svg, p.x, p.y), 'point on the wire'); });
  assert.ok(node[0].x < lamp[0].x && lamp[0].x < node[1].x && node[1].x < lamp[1].x && lamp[1].x < node[2].x);
  assert.equal(joined(svg, [191, 190], [209, 190]), true, 'closed loop'); assert.equal(joined(svg.replace(/<circle class="lamp"[^>]*>/, ''), [191, 190], [209, 190]), false, 'negative: a lamp taken out');
  var plus = labels(svg, 'vi').filter(function (t) { return t.txt === '+'; }); assert.equal(plus.length, 1); assert.ok(plus[0].x < 191);
  /* practice 1: the gap is between the lamp and the negative pole, on the right */
  svg = Q['p8me-p1'].figure.svg; var gaps = centers(svg, 'gap').slice(0, 2); lamp = centers(svg, 'lamp')[0];
  assert.ok(gaps.every(function (g) { return g.x === 340 && onWire(svg, g.x, g.y); }) && gaps[1].y - gaps[0].y > 40 && lamp.x < 340);
  assert.equal(joined(svg, [222 + 36, 64], [340, 96]), true); assert.equal(joined(svg, [340, 150], [209, 190]), true); assert.equal(joined(svg, [191, 190], [209, 190]), false, 'open');
  assert.ok(!/nối tiếp|chốt|series|terminal/i.test(svgWords(svg, 'vi') + svgWords(svg, 'en') + Q['p8me-p1'].figure.alt.vi + Q['p8me-p1'].figure.alt.en), 'the figure does not answer');
  /* chain 1: left ammeter loop, right voltmeter branch; + of each meter on the side of the + of its cell */
  svg = L.steps.why.blocks[0].items[0].svg; var met = centers(svg, 'meter'); assert.equal(met.length, 2);
  assert.equal(joined(svg, [95, 170], [113, 170]), true); assert.equal(joined(svg, [287, 170], [305, 170]), true);
  assert.equal(joined(svg.replace(/<circle class="meter"[^>]*>/, ''), [95, 170], [113, 170]), false, 'the ammeter is part of its loop');
  assert.equal(joined(svg.replace(/<path class="branch"[^>]*>/, ''), [287, 170], [305, 170]), true, 'the voltmeter is on a branch');
  met.forEach(function (c) { var near2 = labels(svg, 'vi').filter(function (t) { return Math.abs(t.x - c.x) < 40 && Math.abs(t.y - c.y) < 16 && /^[+−]$/.test(t.txt); }); assert.deepEqual(near2.map(function (t) { return t.txt + (t.x < c.x); }), ['+true', '−false']); });
  /* chain 2: three equal readings */
  ['vi', 'en'].forEach(function (l) { assert.deepEqual(numbersIn(svgWords(L.steps.why.blocks[0].items[1].svg, l)), [0.3, 0.3, 0.3]); });
  assert.deepEqual((L.steps.hook.figure.svg.match(/class="battery"/g) || []).length, 1 + 3);
});

test('p8-meters widget: real events; the switch opens at each change; each task only when its text is followed', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['t-ammeter-series', 't-voltmeter-parallel', 't-voltage-6', 't-wrong-place']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  tasks.forEach(function (t) { assert.match(t.text.vi, /đóng công tắc/); assert.match(t.text.en, /close the switch/); });
  assert.deepEqual(w.calls, [], 'Must have 0 tasks done on initial load'); assert.equal(w.shut(), false);
  /* choosing alone, in any order, finishes nothing: from ammeter to voltmeter in series was the old self-finishing task */
  w.press({ value: 'voltmeter' }); w.press({ value: 'parallel' }); w.press({ value: '4.5' }); w.press({ value: 'series' }); w.press({ value: 'ammeter' }); w.press({ value: '3' });
  assert.deepEqual(w.calls, [], 'choosing alone does nothing');
  /* a short circuit cannot be closed and finishes nothing */
  w.press({ value: 'parallel' }); w.flip(); w.flip(); assert.equal(w.shut(), false); assert.deepEqual(w.calls, []); w.press({ value: 'series' });
  /* the four tasks in the order of the list */
  w.flip(); assert.equal(w.shut(), true); assert.deepEqual(w.calls, ['t-ammeter-series']);
  w.press({ value: 'voltmeter' }); assert.equal(w.shut(), false, 'a change opens the switch'); w.press({ value: 'parallel' }); assert.equal(w.calls.length, 1); w.flip(); assert.deepEqual(w.calls.slice(1), ['t-voltmeter-parallel']);
  assert.match(tasks[2].text.vi, /4,5 V/); w.press({ value: '4.5' }); assert.equal(w.calls.length, 2); w.flip(); assert.deepEqual(w.calls.slice(2), ['t-voltage-6']);
  w.press({ value: 'series' }); assert.equal(w.calls.length, 3); w.flip(); assert.deepEqual(w.calls.slice(3), ['t-wrong-place']);
  w.flip(); w.flip(); assert.equal(w.calls.length, 4, 'each task is reported once');
  /* wrong setup at 4.5 V does not count as the 4.5 V task */
  w = mount(); setup(w, 'voltmeter', 'series', 4.5); w.flip(); assert.deepEqual(w.calls, ['t-wrong-place']);
  /* pressing the chosen button again keeps the switch closed */
  w = mount(); w.flip(); w.press({ value: '3' }); assert.equal(w.shut(), true);
  w = mount(); checkControls(w, function () { w.flip(); w.press({ value: 'voltmeter' }); w.flip(); w.press({ value: '1.5' }); });
  assert.equal(w.root.all(function (e) { return /\bwk-seg\b/.test(e.className); }).length, 3, 'Meter, position, and voltage selectors must use wk-seg'); assert.equal(w.buttons().length, 8);
  assert.equal(w.press({ value: 'voltmeter' }).getAttribute('aria-pressed'), 'true'); assert.equal(w.press({ value: 'ammeter' }).getAttribute('aria-pressed'), 'true');
  /* negative: camel-case events never fire in the app; tasks counted on choosing are caught */
  var broken = mount(function (s) { return s.replace(/\bonclick:/g, 'onClick:'); }); broken.flip(); assert.deepEqual(broken.calls, []); assert.equal(broken.shut(), false);
  var keep = mount(function (s) { return s.replace('state[key] = it.id; state.closed = false;', 'state[key] = it.id;'); }); keep.flip(); keep.press({ value: 'voltmeter' }); assert.equal(keep.shut(), true, 'negative: the switch stays closed');
});

test('p8-meters widget: circuit, needle, lamp and words agree in all 24 states', function () {
  var m = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  eachState(function (w, s, tried) {
    var svg = w.svg(), V = w.says('vi'), E = w.says('en'), where = JSON.stringify(s), ok = m.placeOk(s.meter, s.position), short = s.meter === 'ammeter' && s.position === 'parallel';
    assert.equal(joined(svg, [221, 176], [239, 176]), s.closed, where + ' loop closed by the switch');
    var met = centers(svg, 'meter'), lamp = centers(svg, 'lamp'); assert.equal(met.length, 1); assert.equal(lamp.length, 1);
    assert.equal(joined(svg.replace(/<circle class="meter"[^>]*>/, ''), [221, 176], [239, 176]), s.closed && s.position === 'parallel', where + ' series meter carries the whole current');
    var sg = labels(svg, 'vi').filter(function (t) { return Math.abs(t.x - met[0].x) < 40 && Math.abs(t.y - met[0].y) < 16 && /^[+−]$/.test(t.txt); }).map(function (t) { return t.txt + (t.x < met[0].x); });
    assert.deepEqual(sg, ['+true', '−false'], where + ' polarity');
    assert.equal(attr(lamp[0].tag, 'fill') !== '#e2e8f0', s.closed && ok, where + ' lamp');
    assert.match(svgWords(svg, 'en'), new RegExp('Source ' + String(s.voltage).replace('.', '\\.') + ' V'));
    if (short) {
      assert.equal(needle(svg), null, 'no reading'); assert.match(V, /đoản mạch.*Không bao giờ thử thật/); assert.match(E, /short circuit.*Never try this for real/); assert.doesNotMatch(V + E, /\d (?:A|mA)\b/);
      assert.equal(w.shut(), false); return;
    }
    var value = !s.closed ? 0 : s.meter === 'ammeter' ? m.CURRENT[String(s.voltage)] : s.voltage, max = s.meter === 'ammeter' ? 0.3 : 5;
    near(needle(svg), -150 + 120 * value / max, 0.6, where + ' needle');
    assert.ok(labels(svg, 'vi').some(function (t) { return t.txt === String(max).replace('.', ',') + (s.meter === 'ammeter' ? ' A' : ' V'); }), 'end of the scale');
    if (!s.closed) { assert.match(V, /Công tắc đang mở: đèn tắt/); return; }
    var line = V.split(' | ')[0], eline = E.split(' | ')[0];
    assert.deepEqual(numbersIn(line), numbersIn(eline)); assert.equal(numbersIn(line)[0], value); assert.doesNotMatch(line, /\d\.\d/); assert.doesNotMatch(eline, /\d,\d/);
    if (s.meter === 'ammeter') assert.equal(numbersIn(line)[1], m.toMilli(value));
    if (!ok) { assert.match(line, /đèn tắt.*≈.*gần bằng của nguồn/); assert.match(eline, /lamp stays off.*≈.*close to the source voltage/); }
    else assert.match(line, /^Đèn sáng/);
  });
  assert.match(mount().says('vi'), /giả sử/); assert.match(mount().says('en'), /[Aa]ssumed/);
});

test('p8-meters reading order: no result, number set or right option was seen before its question', function () {
  var states = []; eachState(function (w) { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  checkSeenBefore(readLesson(), states, 'p8me-a2');
  states.forEach(function (s) { assert.doesNotMatch(plain(s.vi) + plain(s.en), /250|0\.4(?!\d)|0\.25/); });
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 8);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, s) { checkRule91Svg(w.svg(), JSON.stringify(s)); });
  rule91Negatives();
});

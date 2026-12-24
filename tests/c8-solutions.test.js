'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'c8-solutions';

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


var WIDGET = 'c8-solutions/mix-lab';
var MASSES = [8, 16, 24, 32, 40, 48];
/** A drag passes every step on the way and sends "input" at each one. */
function pull(w, to) {
  var r = w.ranges()[0], step = Number(r.attrs.step), at = Number(r.value), d = to < at ? -step : step;
  assert.ok((to - at) % step === 0);
  while (at !== to) { at += d; w.drag(0, at); }
}
/** Every state a pupil can see: 2 substances x 6 masses, then 5 amounts in moles. */
function eachState(visit) {
  ['nacl', 'na2co3'].forEach(function (id) { var w = mount(); w.press({ value: id }); [16, 24, 32, 40, 48, 8].forEach(function (g) { pull(w, g); visit(w, id, g); }); });
  var m = mount(); m.press({ value: 'molar' }); [2, 3, 4, 5, 1].forEach(function (n) { pull(m, n); visit(m, 'molar', n / 10); });
}

test('c8-solutions/mix-lab: percent, molar, solubility, saturation and tasksDone', function () {
  var M = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  assert.equal(M.SOLUTES.length, 2);
  assert.ok(M.SOLUTES.every(function (s) { return Number.isFinite(s.tempC); }));
  /* 10 g salt + 90 g water = 100 g solution -> 10% */
  assert.equal(M.percent(10, 100), 10);
  /* 4.5 g salt in 500 g saline -> 0.9%; hook: 0.9 g + 99.1 g */
  assert.equal(M.percent(4.5, 500), 0.9);
  assert.equal(M.percent(0.9, 0.9 + 99.1), 0.9);
  /* 20 g sugar + 80 g water = 100 g -> 20% */
  assert.equal(M.percent(20, 20 + 80), 20);

  /* 58.5 g NaCl (1 mol) in 0.5 L -> 2 M; 54 g glucose (0.3 mol) in 0.2 L -> 1.5 M; 0.2 mol in 0.25 L -> 0.8 M */
  assert.equal(M.molar(58.5 / 58.5, 0.5), 2);
  assert.equal(M.molar(54 / 180, 0.2), 1.5);
  assert.equal(M.molar(0.2, 0.25), 0.8);

  /* SGK p.21: 53 g Na2CO3 in 250 g water -> S = 21.2 */
  assert.equal(M.solubility(53, 250), 21.2);
  assert.equal(M.isSaturated(20, 100, 36), false);
  assert.equal(M.isSaturated(40, 100, 36), true);
  assert.equal(M.dissolvedMass(40, 100, 36), 36);
  /* going up past S counts; going down or standing still does not */
  assert.equal(M.raisedPastS(32, 40, 100, 36), true);
  assert.equal(M.raisedPastS(24, 32, 100, 36), false);
  assert.equal(M.raisedPastS(48, 40, 100, 36), false);
  assert.equal(M.raisedPastS(40, 40, 100, 36), false);

  assert.deepEqual(Object.keys(M.tasksDone({ testedPercent: true, testedSaturated: true, testedMolar: true })).sort(), ['t-molar', 't-percent', 't-saturated']);
  assert.deepEqual(Object.keys(M.tasksDone({})), []);
});

test('c8-solutions lesson: version 2, textbook lines, crystal/solute counts, safety callout, connect SVG, mole link', function () {
  var env = load({ lessons: [ID] }), L = readLesson();
  assert.equal(L.version, 2);
  function firstLines(f) { return fs.readFileSync(path.join(env.ROOT, 'lessons', ID, f), 'utf8').split('\n').slice(0, 8).join('\n'); }
  assert.match(firstLines('lesson.js').split('\n')[0], /KHTN 8 KNTT, Chương I Bài 4 \(Dung dịch và nồng độ\)/);
  assert.match(firstLines('widgets.js'), /S=21\.2 g\/100g water at 18 C per SGK p\.21/);

  var satSvg = L.steps.why.blocks[0].items[0].svg;
  assert.equal((satSvg.match(/class="solute"/g) || []).length, 10);
  assert.equal((satSvg.match(/class="crystal"/g) || []).length, 4);

  var warn = L.steps.why.blocks.find(function (b) { return b.type === 'callout' && b.kind === 'warning'; });
  /* home-made salt water: never nose, eyes or drip, wherever the lesson makes or handles it */
  [warn.text, L.steps.hook.scenario, L.steps.hook.reveal].forEach(function (t) {
    assert.match(t.vi, /rửa mũi/); assert.match(t.vi, /nhỏ mắt/); assert.match(t.vi, /truyền/);
    assert.match(t.en, /nasal/); assert.match(t.en, /eye drops/); assert.match(t.en, /IV/);
  });
  var open = L.steps.apply.questions.find(function (q) { return q.type === 'open'; });
  assert.match(open.explain.vi, /không dùng rửa mũi hay nhỏ mắt/); assert.match(open.explain.en, /never for the nose or eyes/);

  var connectQ = L.steps.practice.questions.find(function (q) { return q.kind === 'connect'; });
  assert.ok(connectQ && connectQ.figure && connectQ.figure.svg.includes('<svg'));
  assert.ok(!/1[.,]5\s*M/.test(connectQ.figure.svg), 'question figure must not print the answer');
  assert.doesNotMatch(svgWords(L.steps.hook.figure.svg, 'vi'), /99,1|0,9 g/, 'hook figure must not print the answer');

  assert.ok(L.steps.summary.links.some(function (x) { return x.lesson === 'c8-mole'; }));
  /* no raw "m_ct", "C_M" written in a figure */
  allSvgs(L.steps).forEach(function (f) { assert.doesNotMatch(svgWords(f[1], 'vi') + svgWords(f[1], 'en'), /_/, f[0]); });
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []);
});

test('c8-solutions questions: right option in place, every result recomputed', function () {
  var L = readLesson(), M = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  var Q = checkQuestions(L, { 'c8so-chk1': 0, 'c8so-p1': 0, 'c8so-p2': 0, 'c8so-p3': 0, 'c8so-p4': 0, 'c8so-a1': 0, 'c8so-a2': 0 });
  checkBalance(L);
  function values(id, l) { return Q[id].options.map(function (o) { return numbersIn(o.text[l])[0]; }); }
  function hasAll(text, list, name) { var n = numbersIn(text); list.forEach(function (x) { assert.ok(n.includes(x), name + ' shows ' + x + ' in ' + text); }); }
  ['vi', 'en'].forEach(function (l) {
    var n = numbersIn(Q['c8so-chk1'].prompt[l]);
    assert.deepEqual(values('c8so-chk1', l), [M.percent(n[0], n[0] + n[1]), M.solubility(n[0], n[1]), M.percent(n[1], n[0] + n[1])]);

    /* glucose: 6 C + 12 H + 6 O */
    n = numbersIn(Q['c8so-p1'].prompt[l]);
    assert.deepEqual(n, [54, 180, 0.2]); assert.equal(6 * 12 + 12 * 1 + 6 * 16, n[1]);
    assert.deepEqual(values('c8so-p1', l), [M.molar(n[0] / n[1], n[2]), Number((n[0] / n[1] * n[2]).toFixed(4)), Number((n[0] / n[2]).toFixed(4))]);

    n = numbersIn(Q['c8so-p2'].prompt[l]);
    assert.deepEqual(n, [20, 100, 36, 25, 50, 25, 36]);
    var tan = M.dissolvedMass(n[3], n[4], n[2]);
    assert.equal(tan, 18); assert.equal(M.isSaturated(n[3], n[4], n[2]), true); assert.equal(M.isSaturated(n[3], n[1], n[2]), false);
    hasAll(Q['c8so-p2'].options[0].feedback[l], [tan, n[3] - tan], 'p2'); hasAll(Q['c8so-p2'].explain[l], [tan, n[3], n[1], n[4]], 'p2');

    n = numbersIn(Q['c8so-p4'].prompt[l]);
    assert.deepEqual(values('c8so-p4', l), [M.molar(n[0], n[1] / 1000), Number((n[0] / n[1]).toFixed(4)), Number((n[0] * n[1] / 1000).toFixed(4))]);

    /* dilution: the sugar stays, the water is what is added */
    n = numbersIn(Q['c8so-a1'].prompt[l]);
    var sugar = n[0] * n[1] / 100, total = sugar * 100 / n[2];
    near(total, 175, 1e-9); near(sugar, 21, 1e-9);
    assert.deepEqual(values('c8so-a1', l), [total - n[0], total, sugar]);
    assert.equal(M.percent(sugar, total), n[2]);
    [1, 2].forEach(function (i) {   // what each wrong amount of water really gives, as the feedback says
      var said = numbersIn(Q['c8so-a1'].options[i].feedback[l]).pop(); near(said, M.percent(sugar, n[0] + values('c8so-a1', l)[i]), 0.05, 'a1 option ' + i); assert.notEqual(said, n[2]);
    });
    hasAll(Q['c8so-a1'].explain[l], [n[0], n[1], n[2], sugar, total, total - n[0]], 'a1');

    /* a2 keeps the temperature the same: only the pressure is left */
    assert.equal((Q['c8so-a2'].prompt[l].match(/5 °C/g) || []).length, 2);
    Q['c8so-p3'].options.forEach(function (o) { assert.doesNotMatch(o.feedback[l], /áp suất|pressure/i, 'p3 must not give a2 away'); });
    /* one cause, not the only one */
    assert.match(Q['c8so-p3'].prompt[l], /Một nguyên nhân|one reason/); assert.match(Q['c8so-p3'].explain[l], /một nguyên nhân|only one cause/);
  });
  assert.match(right(Q['c8so-a2'], 'en'), /pressure/);
});

test('c8-solutions widget: real events, each task only when its text is followed, one slider that is never rebuilt', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount(), el = w.ranges()[0];
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['t-percent', 't-saturated', 't-molar']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], 'nothing is done on opening');
  assert.equal(el.getAttribute('aria-label'), 'Khối lượng chất tan (g) / Solute mass (g)');
  /* the texts, one after the other */
  w.drag(0, 16); assert.deepEqual(w.calls, ['t-percent']);
  pull(w, 32); assert.deepEqual(w.calls, ['t-percent'], '32 g still dissolves'); assert.doesNotMatch(w.says('vi'), /đã bão hoà/);
  w.drag(0, 40); assert.deepEqual(w.calls, ['t-percent', 't-saturated']); assert.match(w.says('vi'), /đã bão hoà/); assert.match(w.svg(), /class="crystal"/);
  assert.equal(w.press({ value: 'molar' }).getAttribute('aria-pressed'), 'true'); assert.equal(w.calls.length, 2, 'the mode alone does nothing');
  assert.equal(el.getAttribute('aria-label'), 'Số mol chất tan (mol) / Moles of solute (mol)');
  var least = Number(/từ (\d,\d) mol/.exec(tasks[2].text.vi)[1].replace(',', '.')); assert.equal(least, Number(/to (\d\.\d) mol/.exec(tasks[2].text.en)[1]));
  pull(w, least * 10 - 1); assert.equal(w.calls.length, 2, '0.3 mol is not enough');
  pull(w, least * 10); assert.deepEqual(w.calls, ['t-percent', 't-saturated', 't-molar']);
  pull(w, 5); w.press({ value: 'percent' }); pull(w, 8); pull(w, 48); assert.equal(w.calls.length, 3, 'each task is reported once');
  assert.equal(w.ranges()[0], el); assert.equal(w.ranges().length, 1);

  /* changing the substance is not raising the amount: 24 g is past S of Na2CO3 but was not past S of NaCl */
  w = mount(); pull(w, 24); w.press({ value: 'na2co3' }); assert.match(w.says('vi'), /đã bão hoà/); assert.deepEqual(w.calls, ['t-percent']);
  w.press({ value: 'nacl' }); w.press({ value: 'na2co3' }); assert.deepEqual(w.calls, ['t-percent']);
  pull(w, 32); assert.deepEqual(w.calls, ['t-percent', 't-saturated']);
  /* nor is going down from a saturated state */
  w = mount(); pull(w, 32); w.press({ value: 'na2co3' }); pull(w, 24); assert.deepEqual(w.calls, ['t-percent']);
  /* only switching modes and substances */
  w = mount(); ['na2co3', 'nacl', 'molar', 'percent'].forEach(function (v) { w.press({ value: v }); }); assert.deepEqual(w.calls, []);

  var c = mount(); checkControls(c, function () { c.nudge(0, 1); c.nudge(0, 2); c.press({ value: 'na2co3' }); c.nudge(0, -1); c.press({ value: 'molar' }); c.nudge(0, 2); });
  c.buttons().forEach(function (b) { assert.equal(b.getAttribute('aria-pressed'), /^(na2co3|molar)$/.test(b.getAttribute('data-value')) ? 'true' : 'false'); });

  /* negative: camel-case events never fire in the app; the old switch-the-substance shortcut is caught */
  var broken = mount(function (s) { return s.replace(/\boninput:/g, 'onInput:'); }); pull(broken, 48); assert.deepEqual(broken.calls, []);
  var old = mount(function (s) { return s.replace('state.soluteId = id;', 'state.soluteId = id; if (isSaturated(state.mct, state.water, getSolute().S)) { state.testedSaturated = true; checkTasks(); }'); });
  pull(old, 24); old.press({ value: 'na2co3' }); assert.ok(old.calls.includes('t-saturated'), 'the test would see the old defect');
});

test('c8-solutions widget: picture, numbers and messages agree in every state, comma in VI and point in EN', function () {
  eachState(function (w, id, n) {
    var M = w.model, svg = w.svg(), V = svgWords(svg, 'vi') + ' ' + w.says('vi'), E = svgWords(svg, 'en') + ' ' + w.says('en'), where = id + ' ' + n;
    assert.doesNotMatch(V, /\d\.\d/, where + ' VI point'); assert.doesNotMatch(E, /\d,\d(?!\d\d)/, where + ' EN comma');
    assert.deepEqual(Array.from(new Set(numbersIn(V))).sort(), Array.from(new Set(numbersIn(E))).sort(), where + ' same numbers');
    function shows(list) { list.forEach(function (x) { assert.ok(numbersIn(V).includes(x), where + ' shows ' + x); }); }
    if (id === 'molar') { shows([n, 0.4, M.molar(n, 0.4)]); return; }
    var s = M.SOLUTES.find(function (x) { return x.id === id; }), tan = Math.min(n, s.S), rest = Math.round((n - tan) * 100) / 100, total = Math.round((100 + tan) * 100) / 100;
    shows([n, tan, total, Math.round(tan / total * 10000) / 100, s.S, s.tempC]);
    assert.equal((svg.match(/class="crystal"/g) || []).length > 0, rest > 0); assert.equal(/Ở đáy/.test(V), rest > 0);
    if (rest > 0) shows([rest]);
    assert.equal(/đã bão hoà/.test(V), n >= s.S); assert.equal(/Chưa bão hoà/.test(V), n < s.S);
    assert.ok(V.includes('S (' + s.tempC + ' °C)') && /g\/100 g nước/.test(V) && /g\/100 g water/.test(E), where + ' solubility with its temperature and unit');
    /* 21.2 g is an approximate value: never shown as exact */
    if (id === 'na2co3') { assert.match(V, /S \(18 °C\) ≈ 21,2 g/); assert.equal(/khoảng 21,2 g/.test(V), rest > 0); assert.equal(/about 21\.2 g/.test(E), rest > 0); }
  });
});

test('c8-solutions reading order: no result, number set or right option was seen before its question', function () {
  var states = []; eachState(function (w) { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  checkSeenBefore(readLesson(), states, 'c8so-a1');
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 8);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, id, n) { checkRule91Svg(w.svg(), 'widget ' + id + ' ' + n); });
});

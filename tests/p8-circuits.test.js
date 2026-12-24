'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'p8-circuits';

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
/** Points along a path of M, L, H, V, Q, Z, absolute or relative (all these figures use): one list for each stroke piece. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQZmlhvqz]|[\d.\s,-])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0];
  Array.from(d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)).forEach(function (c) {
    var rel = c[1] === c[1].toLowerCase(), op = c[1].toUpperCase(), v = (c[2].match(/-?(?:\d*\.)?\d+/g) || []).map(Number);
    if (op === 'Z') { out.push(segment(at, start)); at = start; return; }
    var step = { M: 2, L: 2, H: 1, V: 1, Q: 4 }[op];
    assert.ok(v.length && v.length % step === 0, 'path numbers: ' + d);
    for (var i = 0; i < v.length; i += step) {
      var w = v.slice(i, i + step), dx = rel ? at[0] : 0, dy = rel ? at[1] : 0, to;
      if (op === 'H') to = [w[0] + dx, at[1]];
      else if (op === 'V') to = [at[0], w[0] + dy];
      else to = [w[step - 2] + dx, w[step - 1] + dy];
      if (op === 'M' && i === 0) { at = start = to; continue; }
      if (op === 'Q') {
        var a = at, c1 = [w[0] + dx, w[1] + dy], q = [];
        for (var k = 0; k <= 100; k++) { var u = k / 100; q.push([0, 1].map(function (n) { return (1 - u) * (1 - u) * a[n] + 2 * u * (1 - u) * c1[n] + u * u * to[n]; })); }
        out.push(q);
      } else out.push(segment(at, to));
      at = to;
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
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:cm[²³]?|kg|m³)(?![a-z])/g, ''))), name + ': no vi/en class');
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
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M180,20v30h40v30"/>' + text(200, 56, 'AB')), /over a drawn path/);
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
    svg: function () { return root.all(function (e) { return e.html; })[0].html; },
    says: function (lang) { return root.all(function (e) { return /^wk-(value|msg)/.test(e.className); }).map(function (e) { return e.text(lang); }).join(' | '); }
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
    assert.match(b.getAttribute('aria-pressed') || '', /^(true|false)$/, 'aria-pressed on "' + b.text('vi') + '"');
    assert.match(b.parentNode.className, /\bwk-seg\b/, 'the pressed look of "' + b.text('vi') + '" has CSS only inside .wk-seg');
    assert.doesNotMatch(b.className, /is-active/);
  });
}

/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'vi' ? 'en' : 'vi'); }).map(function (m) { return m[2]; }).join(' | ');
}
function wordsIn(v, lang) { return wordList(v, lang).join(' · '); }
function wordList(v, lang) {
  var out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.indexOf('<svg') === 0) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach(function (k) { walk(o[k]); });
  })(v);
  return out;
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
function seenBefore(lesson, states, allowed) {
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      var q = sc.q; if (!q || q.type === 'open') return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + q.unit[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
      function has(t) { return re ? re.test(t) : new RegExp('(?<![\\p{L}\\d.])' + ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\d])', 'u').test(t); }
      var ok = (allowed || {})[q.id];
      var labels = q.options && q.options.every(function (o) { return own.includes(plain(o.text[lang])); });   // a, b, c marked in the figure: all named alike
      if (has(own) && !labels) bad.push(lang + ' ' + q.id + ' prints its own answer');
      list.slice(0, i).forEach(function (old) {
        var t = plain(old.text), nums = numbersIn(old.text), og = grams(old.text);
        if (has(t) && !(ok && ok.test(old.name))) bad.push(lang + ' ' + q.id + ': "' + ans + '" already in ' + old.name);
        else if (!(ok && ok.test(old.name)) && g.length >= 3 && g.filter(function (x) { return og.includes(x); }).length / g.length >= 0.6) bad.push(lang + ' ' + q.id + ': option copied from ' + old.name);
        if (given.length >= 2 && given.every(function (n) { return nums.includes(n); })) bad.push(lang + ' ' + q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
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
    assert.ok(wordCount(q.prompt.vi) <= 60 && wordCount(q.prompt.en) <= 60, id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
  });
  return Q;
}
function near(a, b, tol, msg) { assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b); }
/* ================= Circuits read back from the drawing: wires join where an end touches another wire; lamps, resistors and cells are parts. ===== */
function onSegment(p, s) {
  var dx = s[1][0] - s[0][0], dy = s[1][1] - s[0][1], L2 = dx * dx + dy * dy, u = L2 ? ((p[0] - s[0][0]) * dx + (p[1] - s[0][1]) * dy) / L2 : 0;
  u = Math.max(0, Math.min(1, u));
  return Math.hypot(p[0] - s[0][0] - u * dx, p[1] - s[0][1] - u * dy) < 0.6;
}
/** One electrical node per group of touching wires. ends(i): the two terminals of lamp i. */
function circuit(svg) {
  var wires = [], cells = [], lamps = [], bridges = [];
  Array.from(svg.matchAll(/<path\b([^>]*)\/>/g)).forEach(function (m) {
    if (attr(m[1], 'stroke') !== '#334155' && attr(m[1], 'stroke') !== '#64748b') return;
    var k = attr(m[1], 'class'), parts = pathPoints(attr(m[1], 'd')).map(function (p) { return [p[0], p[p.length - 1]]; });
    if (k === 'cell-plus' || k === 'cell-minus') { cells.push({ plus: k === 'cell-plus', seg: parts[0], w: num(m[1], 'stroke-width') }); return; }
    parts.forEach(function (s) { wires.push(s); });
  });
  Array.from(svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="18" fill="([^"]+)"/g)).forEach(function (m) { lamps.push({ x: +m[1], y: +m[2], lit: m[3] === '#fde68a' }); });
  Array.from(svg.matchAll(/<rect class="resistor" x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/g)).forEach(function (m) { bridges.push([[+m[1], +m[2] + m[4] / 2], [+m[1] + +m[3], +m[2] + m[4] / 2]]); });
  /* the cross of a lamp is not a wire */
  wires = wires.filter(function (s) { return !lamps.some(function (l) { return s.every(function (p) { return Math.hypot(p[0] - l.x, p[1] - l.y) < 17.5; }); }); });
  var items = wires.concat(cells.map(function (c) { return c.seg; })), id = items.map(function (_, i) { return i; });
  function root(i) { return id[i] === i ? i : root(id[i]); }
  items.forEach(function (a, i) {
    items.forEach(function (b, j) { if (i !== j && a.some(function (p) { return onSegment(p, b); })) id[root(i)] = root(j); });
  });
  function at(p) { var i = items.findIndex(function (s) { return onSegment(p, s); }); return i < 0 ? 'free ' + p : root(i); }
  var out = { cells: cells, plus: [], minus: [], lamps: lamps.map(function (l) { return { x: l.x, y: l.y, lit: l.lit, a: at([l.x - 18, l.y]), b: at([l.x + 18, l.y]) }; }), parts: bridges.map(function (b) { return { a: at(b[0]), b: at(b[1]) }; }) };
  cells.forEach(function (c, i) { (c.plus ? out.plus : out.minus).push(root(wires.length + i)); });
  return out;
}
/** Does a path run from the + pole to the − pole outside a single cell, through its parts; short: through wires alone. */
function loop(svg) {
  var c = circuit(svg), seen = [c.plus[0]], grow = true;
  while (grow) {
    grow = false;
    c.lamps.concat(c.parts).forEach(function (p) {
      [[p.a, p.b], [p.b, p.a]].forEach(function (e) { if (seen.includes(e[0]) && !seen.includes(e[1])) { seen.push(e[1]); grow = true; } });
    });
  }
  return { closed: seen.includes(c.minus[0]), short: c.plus[0] === c.minus[0], c: c };
}
function arrows(svg) {
  return Array.from(svg.matchAll(/<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M[^"]*"([^>]*)\/>/g), function (m) { var p = m.slice(1, 5).map(Number); return { x1: p[0], y1: p[1], x2: p[2], y2: p[3] }; });
}
/** Rule 80 of the repo for grades 6-9: chain line 24 words, text 40, callout 45, check prompt 35, key point 14. */
function checkShort(lesson) {
  var S = lesson.steps;
  ['vi', 'en'].forEach(function (l) {
    function max(v, n, where) { assert.ok(wordCount(v[l]) <= n, where + ' ' + l + ' ' + wordCount(v[l]) + ' > ' + n); }
    S.why.blocks.forEach(function (b, i) {
      if (b.type === 'chain') b.items.forEach(function (it, j) { max(it.text, 24, 'chain ' + i + '.' + j); });
      if (b.type === 'text') max(b.text, 40, 'text ' + i);
      if (b.type === 'callout') max(b.text, 45, 'callout ' + i);
      if (b.type === 'check') max(b.question.prompt, 35, b.question.id);
    });
    S.summary.keyPoints.forEach(function (k, i) { max(k.text, 14, 'key point ' + i); });
  });
}
function mountCircuit(edit) {
  var w = mount(edit);
  w.btn = function (name) { var b = w.buttons().find(function (x) { return x.getAttribute('data-control') === name; }); assert.ok(b, name); return b; };
  w.tap = function (name) { w.btn(name).dispatch('click'); return w; };
  return w;
}
/** All 8 states: switch, wire, cell. */
function eachState(w, visit) {
  var s = { closed: false, connected: true, reversed: false };
  ['cell', 'switch', 'cell', 'wire', 'cell', 'switch', 'cell'].forEach(function (b, i) {
    if (i === 0) visit(s);
    w.tap(b);
    if (b === 'cell') s.reversed = !s.reversed; else if (b === 'switch') s.closed = !s.closed; else s.connected = !s.connected;
    visit(s);
  });
}
function widgetStates() {
  var w = mountCircuit(), out = [];
  eachState(w, function () { out.push({ vi: svgWords(w.svg(), 'vi') + ' | ' + w.says('vi'), en: svgWords(w.svg(), 'en') + ' | ' + w.says('en') }); });
  return out;
}
var m = load({ lessons: [ID] }).KL.widgets['p8-circuits/circuit-lab'].model;

test('lamp needs a continuous loop, and reversing the source reverses current', function () {
  [false, true].forEach(function (closed) {
    [false, true].forEach(function (connected) {
      [false, true].forEach(function (reversed) {
        var result = m.state(closed, connected, reversed), svg = m.schematic(closed, connected, reversed, true), read = loop(svg);
        assert.equal(result.lit, closed && connected);
        assert.equal(result.positive, reversed ? 'right' : 'left');
        assert.equal(result.trace.length, result.lit ? 4 : 0);
        if (result.lit) {
          assert.equal(result.direction, reversed ? 'anticlockwise' : 'clockwise');
          assert.equal(result.trace[0][0] < result.trace[3][0], !reversed);
        } else {
          assert.equal(result.direction, null);
        }
        /* the drawing says the same: loop, light, poles, arrows from + to − */
        assert.equal(read.closed, result.lit, 'drawn loop'); assert.equal(read.short, false); assert.equal(read.c.lamps[0].lit, result.lit);
        var plusX = read.c.cells.find(function (c) { return c.plus; }).seg[0][0];
        assert.equal(plusX > 200, reversed);
        var turn = arrows(svg).reduce(function (s, a) { return s + (a.x1 - 201) * (a.y2 - a.y1) - (a.y1 - 119) * (a.x2 - a.x1); }, 0);
        assert.equal(Math.sign(turn), result.lit ? (reversed ? -1 : 1) : 0, 'arrows');
      });
    });
  });
});

test('component drawings: cell symbol with a long thin plus line and a short thick minus line, switch, lamp', function () {
  function cell(x, y, reversed) {
    var c = circuit(m.symbolCell(x, y, reversed)).cells, p = c.find(function (k) { return k.plus; }), n = c.find(function (k) { return !k.plus; });
    assert.equal(p.seg[1][1] - p.seg[0][1], 32); assert.equal(n.seg[1][1] - n.seg[0][1], 18); assert.equal(p.w, 3); assert.equal(n.w, 6);
    assert.equal(p.seg[0][0], reversed ? x + 9 : x - 9); assert.equal(n.seg[0][0], reversed ? x - 9 : x + 9);
  }
  cell(200, 175, false); cell(200, 175, true);
  assert.match(m.symbolCell(200, 175, false), /M191,159v32"[^>]*stroke-width="3".*M209,166v18"[^>]*stroke-width="6"/);
  assert.match(m.symbolCell(200, 175, true), /M209,159v32"[^>]*stroke-width="3".*M191,166v18"[^>]*stroke-width="6"/);
  assert.match(m.symbolSwitch(146, 64, false), /M127,64L165,42/);
  assert.match(m.symbolSwitch(146, 64, true), /M127,64L165,64/);
  assert.match(m.schematic(true, false, false, true), /M76,175H114M149,175H191/);
  assert.match(m.schematic(true, true, false, true), /fill="#fde68a"/);
  assert.doesNotMatch(m.schematic(true, false, false, true), /fill="#fde68a"/);
  assert.deepEqual([m.symbolCell.length, m.symbolSwitch.length, m.symbolLamp.length], [3, 3, 3], 'signatures copied by p8-meters');
});

test('answers: one correct option at its place, exact texts, valid lesson', function () {
  var lesson = readLesson(), env = load({ lessons: [ID] });
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []);
  var Q = checkQuestions(lesson, { 'check-path': 0, 'one-contact': 0, reverse: 0, symbol: 0, electrons: 0, 'p8-cir-whatif-remove-bulb': 0, torch: 0, power: 0, 'p8-cir-apply-led-polarity': 0 });
  assert.deepEqual(Object.keys(Q).map(function (id) { return right(Q[id], 'en'); }), [
    'Spot A', 'Move one of the wires to the negative pole', 'From left to right', 'The positive pole', 'Toward the positive end',
    'The other bulb goes out too', 'The switch and all the contacts', 'A power source such as a cell', 'Turn the LED the other way round'
  ]);
  assert.match(Q.torch.prompt.vi, /Bố mẹ/); assert.match(Q.torch.explain.vi, /Nhờ người lớn/); assert.doesNotMatch(right(Q.torch, 'vi') + right(Q.torch, 'en'), /lò xo|spring/);
  assert.match(Q.electrons.prompt.vi, /điện tích âm/);
});

test('question figures read as circuits: the gap, the wrong wiring, the direction, the empty holder, the LED', function () {
  var Q = questions(readLesson()), svg = Q['check-path'].figure.svg;
  /* check-path: open now; joined again at A it closes, and A is the only gap */
  assert.equal(loop(svg).closed, false); assert.equal(loop(svg).short, false);
  var join = svg.replace('</svg>', '<path d="M330,104V140" fill="none" stroke="#334155" stroke-width="3"/></svg>');
  assert.equal(loop(join).closed, true); assert.equal(loop(join).short, false);
  assert.equal(loop(join.replace('M131,64L169,64', 'M131,64L169,42')).closed, false, 'the switch at B is part of the loop');
  assert.ok(Array.from(svg.matchAll(/<circle cx="330" cy="(\d+)" r="4"/g)).length === 2);
  function labelAt(s, t) { var k = s.match(new RegExp('x="(\\d+)"[^>]*y="(\\d+)"[^>]*>' + t + '<')); return [+k[1], +k[2]]; }
  assert.ok(labelAt(svg, 'A')[0] > 330 && labelAt(svg, 'B')[0] === 150 && labelAt(svg, 'C')[0] === 200);
  /* one-contact: both lamp ends on +, nothing on −; moving one wire to − closes the loop without a short; the two wrong repairs do not */
  svg = Q['one-contact'].figure.svg;
  var c = circuit(svg);
  assert.equal(c.lamps[0].a, c.plus[0]); assert.equal(c.lamps[0].b, c.plus[0]); assert.equal(loop(svg).closed, false); assert.equal(loop(svg).short, false);
  var fixed = svg.replace('V130H130V185', 'V185H218');
  assert.notEqual(fixed, svg); assert.equal(loop(fixed).closed, true); assert.equal(loop(fixed).short, false);
  assert.equal(loop(svg.replace('</svg>', '<path d="M100,64V185" fill="none" stroke="#334155" stroke-width="3"/></svg>')).closed, false, 'one more wire on +');
  /* reverse: + on the right before; walk from + to − : before right to left through the lamp, after left to right */
  svg = Q.reverse.figure.svg; c = circuit(svg);
  assert.equal(loop(svg).closed, true); assert.equal(arrows(svg).length, 0, 'no arrow drawn');
  function through(k) { return k.lamps[0].a === k.plus[0] ? 'From left to right' : 'From right to left'; }
  assert.ok(c.cells.find(function (k) { return k.plus; }).seg[0][0] > 200); assert.equal(through(c), 'From right to left');
  var after = svg.replace(m.symbolCell(200, 64, true), m.symbolCell(200, 64, false));
  assert.notEqual(after, svg); assert.equal(loop(after).closed, true); assert.equal(through(circuit(after)), right(Q.reverse, 'en'));
  assert.match(svg, /x="240"[^>]*>\+</); assert.match(svg, /x="160"[^>]*>−</);
  /* electrons: + left, − right, no arrow, no "?" */
  svg = Q.electrons.figure.svg;
  assert.ok(labelAt(svg, '\\+')[0] < 100 && labelAt(svg, '−')[0] > 300); assert.equal(svg.match(/>e⁻</g).length, 3);
  assert.equal(arrows(svg).length, 0); assert.doesNotMatch(svg, /\?|quy ước|conventional/);
});

/* Nguồn mở đợt 3 nhóm O (12/12/2026): PhET "Circuit Construction Kit: DC" và OpenSciEd MS v2.0 (CC BY-NC 4.0), chỉ lấy ý. */
test('nguồn mở đợt 3: remove one of two bulbs on one loop, LED wired the wrong way; pictures hide the answers, no unsafe choice', function () {
  var L = readLesson(), s = L.steps, Q = questions(L);
  assert.equal(L.version, 8);
  var P = s.practice.questions.map(function (q) { return q.id; }), A = s.apply.questions.map(function (q) { return q.id; });
  assert.equal(P[P.indexOf('electrons') + 1], 'p8-cir-whatif-remove-bulb');
  assert.equal(A[A.indexOf('power') + 1], 'p8-cir-apply-led-polarity');
  assert.ok(P.length <= 8 && A.length <= 5);
  var w = Q['p8-cir-whatif-remove-bulb'], a = Q['p8-cir-apply-led-polarity'];
  assert.equal(w.kind, 'what-if'); assert.equal(a.kind, 'real-world');
  // the model agrees: an open loop (empty holder) carries no current, so nothing on the loop lights
  assert.equal(m.state(true, false, false).lit, false);
  assert.match(a.prompt.vi, /người lớn/);
  assert.match(a.prompt.vi, /điện trở/);
  // no dangerous or out-of-lesson choices: no short-circuit, no mains, no volts
  [w, a].forEach(function (q) { q.options.forEach(function (o) { assert.doesNotMatch(o.text.vi, /nối tắt|nối thẳng|điện lưới|\d\s?V\b/); }); });
  assert.doesNotMatch(w.prompt.vi + a.prompt.vi, /nối tiếp|\d\s?V\b/);
  // remove-bulb picture: empty holder = two open contacts, bulb 2 neither lit (#fde68a) nor plain white, shown with "?"
  var sw = w.figure.svg;
  assert.match(sw, /<circle cx="172" cy="64" r="4"/); assert.match(sw, /<circle cx="208" cy="64" r="4"/);
  assert.doesNotMatch(sw, /#fde68a/);
  assert.match(sw, /cx="286" cy="64" r="18" fill="#ffedd5"/);
  assert.match(sw, />Đ2: \?</);
  assert.equal(loop(sw).closed, false);
  assert.equal(loop(sw.replace('</svg>', '<path d="M172,64H208" fill="none" stroke="#334155" stroke-width="3"/></svg>')).closed, true, 'the empty holder is the only gap');
  // LED picture: two cells the same way round, closed switch, resistor in the loop, the LED with two equal legs (direction not given away), "?"
  var sl = a.figure.svg, cells = circuit(sl).cells;
  assert.equal(cells.length, 4, 'two cell symbols');
  assert.deepEqual(cells.map(function (k) { return k.plus; }), [true, false, true, false]);
  assert.match(sl, /M190,86V100 M210,86V100/);
  assert.match(sl, />Đèn LED: \?</); assert.match(sl, />Hai pin mới</); assert.match(sl, />Điện trở</);
  assert.equal(circuit(sl).parts.length, 1); assert.notEqual(circuit(sl).parts[0].a, circuit(sl).parts[0].b, 'the resistor is not bridged by a wire');
  var led = sl.replace('</svg>', '<path d="M190,100H210" fill="none" stroke="#334155" stroke-width="3"/></svg>'), lc = circuit(led);
  assert.ok([lc.parts[0].a, lc.parts[0].b].includes(lc.plus[0]) && [lc.parts[0].a, lc.parts[0].b].includes(lc.minus[1]), 'closed loop through the resistor');
});

test('widget through the real KL.ui.h: each task by its own words, any order, negative cases', function () {
  var w = mountCircuit();
  assert.deepEqual(w.calls, [], '0 tasks on load');
  var seg = w.root.all(function (e) { return e.getAttribute('role') === 'group'; })[0];
  assert.match(seg.className, /\bwk-seg\b/); assert.ok(seg.getAttribute('aria-label').length > 5);
  var keep = w.buttons();
  w.tap('switch'); assert.deepEqual(w.calls, ['light']);
  w.tap('wire'); assert.deepEqual(w.calls, ['light', 'gap']);
  w.tap('cell'); assert.deepEqual(w.calls, ['light', 'gap'], 'reversing while the wire is off does not count');
  w.tap('wire'); assert.deepEqual(w.calls, ['light', 'gap'], 'reconnecting alone does not count');
  w.tap('cell'); assert.deepEqual(w.calls, ['light', 'gap', 'reverse'], 'back to the first polarity: it counts too');
  w.tap('cell').tap('switch').tap('switch').tap('wire'); assert.equal(w.calls.length, 3, 'each task once');
  w.buttons().forEach(function (b, i) { assert.equal(b, keep[i], 'buttons are not rebuilt'); });
  /* reversed first, then closed: the next reversal counts */
  var v = mountCircuit(); v.tap('cell'); assert.deepEqual(v.calls, []); v.tap('switch'); assert.deepEqual(v.calls, ['light']); v.tap('cell'); assert.deepEqual(v.calls, ['light', 'reverse']);
  /* broken wire first: closing lights nothing */
  var u = mountCircuit(); u.tap('wire'); assert.deepEqual(u.calls, []); u.tap('switch'); assert.deepEqual(u.calls, []);
  /* words that change carry no pressed state; the fixed words do */
  ['switch', 'wire'].forEach(function (k) { assert.equal(u.btn(k).getAttribute('aria-pressed'), null, k); });
  assert.equal(u.btn('cell').getAttribute('aria-pressed'), 'false'); u.tap('cell'); assert.equal(u.btn('cell').getAttribute('aria-pressed'), 'true');
  assert.equal(u.btn('switch').text('vi'), 'Mở công tắc'); assert.equal(u.btn('wire').text('vi'), 'Nối lại dây');
  /* negatives: onClick is not an event name of the app's h(); the old rule missed one direction */
  var dead = mountCircuit(function (src) { return src.replace('onclick:', 'onClick:'); });
  dead.tap('switch'); assert.deepEqual(dead.calls, []);
  var old = mountCircuit(function (src) { return src.replace("if (closed && connected) markDone('reverse')", "if (closed && connected && reversed) markDone('reverse')"); });
  old.tap('cell').tap('switch').tap('cell'); assert.deepEqual(old.calls, ['light']);
});

test('widget: drawing, words and buttons agree in all 8 states', function () {
  var w = mountCircuit(), n = 0;
  eachState(w, function (s) {
    n++;
    var on = s.closed && s.connected, read = loop(w.svg());
    assert.equal(read.closed, on); assert.equal(read.c.lamps[0].lit, on); assert.equal(arrows(w.svg()).length, on ? 4 : 0);
    assert.match(w.says('vi'), on ? /^Đèn sáng/ : s.closed ? /đã đóng nhưng dây bị ngắt.*đèn tắt/ : /Công tắc đang mở.*đèn tắt/);
    assert.match(w.says('en'), on ? /^The lamp lights/ : s.closed ? /closed but a wire is disconnected.*lamp off/ : /switch is open.*lamp is off/);
    assert.equal(w.btn('switch').text('en'), s.closed ? 'Open switch' : 'Close switch');
    assert.equal(w.btn('wire').text('en'), s.connected ? 'Disconnect wire' : 'Reconnect wire');
  });
  assert.equal(n, 8);
});

test('rule 91: every figure and every widget state, with negative cases', function () {
  var figs = allSvgs(readLesson().steps).filter(function (f) { return !/<image /.test(f[1]); });
  assert.ok(figs.length >= 12, String(figs.length));
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  var w = mountCircuit();
  eachState(w, function (s) { checkRule91Svg(w.svg(), 'widget ' + JSON.stringify(s)); });
  rule91Negatives();
  var bulb = figs.find(function (f) { return /Đ2: \?/.test(f[1]); })[1];
  assert.throws(function () { checkRule91Svg(bulb.replace('0 0 400 250', '0 0 400 238'), 'neg'); }, /vertical overflow/);
});

test('nothing is answered before it is asked: right options and number sets against all earlier scenes', function () {
  var lesson = readLesson(), states = widgetStates(), Q = questions(lesson);
  assert.equal(states.length, 8);
  /* the two questions before "symbol" name the poles, but nothing earlier says which line of the symbol is which pole */
  var allowed = { symbol: /^(?:one-contact|reverse)$/ };
  assert.deepEqual(seenBefore(lesson, states, allowed), []);
  ['vi', 'en'].forEach(function (l) {
    var list = scenes(lesson, states, l), k = list.findIndex(function (s) { return s.name === 'symbol'; });
    list.slice(0, k).forEach(function (s) { assert.doesNotMatch(s.text, /vạch dài (?:chỉ|là)|long line marks|longer line/i, s.name); });
  });
  function neg(change, id, re) {
    var c = JSON.parse(JSON.stringify(lesson)), st = states.slice(); change(c, st);
    assert.ok(seenBefore(c, st, allowed).some(function (x) { return x.includes(id) && re.test(x); }), 'negative ' + id);
  }
  neg(function (c, st) { st.push({ vi: 'Dòng điện đi từ trái sang phải.', en: 'Current goes from left to right.' }); }, 'reverse', /already in widget/);
  neg(function (c) { c.steps.why.blocks[3].text = Q['one-contact'].options[0].text; }, 'one-contact', /already in why 3/);
  neg(function (c) { c.steps.hook.reveal = Q.torch.options[0].text; }, 'torch', /already in hook/);
  /* the stems no longer repeat a sentence just read */
  var read = scenes(lesson, states, 'vi').slice(0, -lesson.steps.practice.questions.length - lesson.steps.apply.questions.length).filter(function (s) { return !s.q; }).map(function (s) { return plain(s.text); }).join(' ');
  Object.keys(Q).forEach(function (id) {
    var g = grams(Q[id].prompt.vi), hit = g.filter(function (x) { return grams(read).includes(x); }).length / g.length;
    assert.ok(hit < 0.5, id + ' stem copied ' + hit.toFixed(2));
  });
});

test('short words, option length balance, photo alt, electrical safety', function () {
  var lesson = readLesson(), Q = questions(lesson), ids = Object.keys(Q);
  checkShort(lesson);
  ['vi', 'en'].forEach(function (l) {
    var longest = 0, shortest = 0;
    ids.forEach(function (id) {
      var n = Q[id].options.map(function (o) { return o.text[l].length; }), c = Q[id].options.findIndex(function (o) { return o.correct; }), rest = n.filter(function (_, i) { return i !== c; });
      if (n[c] > Math.max.apply(null, rest)) longest++;
      if (n[c] < Math.min.apply(null, rest)) shortest++;
    });
    assert.ok(longest <= ids.length / 2 && shortest <= ids.length / 3, l + ' longest ' + longest + ', shortest ' + shortest);
  });
  var src = fs.readFileSync(path.join(load({ lessons: [] }).ROOT, 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src, /Một đèn pin màu xám đậm đang tắt, nằm trên mặt gỗ\./); assert.doesNotMatch(src, /công tắc trượt|slide switch/);
  var warn = lesson.steps.why.blocks.find(function (b) { return b.kind === 'warning'; }).text;
  assert.match(warn.vi, /Chỉ dùng pin.*bố mẹ hoặc thầy cô.*Không bao giờ chạm.*không nối tắt hai cực pin/); assert.match(warn.en, /Never touch.*never short-circuit/);
  ids.forEach(function (id) { Q[id].options.forEach(function (o) { assert.doesNotMatch(o.text.vi + o.text.en, /ổ cắm|220|gõ|đập|hai cực pin với nhau|outlet|mains|tap the glass|hit/i, id); }); });
});

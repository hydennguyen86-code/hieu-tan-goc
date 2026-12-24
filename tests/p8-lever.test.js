'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'p8-lever';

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
/** Straight arrows of KL.svg.arrow: tail, tip, colour, dashed or not. */
function arrows(svg) {
  return Array.from(svg.matchAll(/<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M[^"]*"([^>]*)\/>/g), function (m) {
    var p = m.slice(1, 5).map(Number);
    return { x1: p[0], y1: p[1], x2: p[2], y2: p[3], len: Math.hypot(p[2] - p[0], p[3] - p[1]), color: attr(m[5], 'stroke'), dashed: /dasharray/.test(m[5]) };
  });
}
function forces(svg) { return arrows(svg).filter(function (a) { return a.x1 === a.x2 && !a.dashed; }).sort(function (a, b) { return a.x1 - b.x1; }); }
function line(svg, cls) {
  var m = svg.match(new RegExp('<line class="' + cls + '"([^>]*)/>')); assert.ok(m, 'line .' + cls);
  return ['x1', 'y1', 'x2', 'y2'].map(function (k) { return num(m[1], k); });
}
function optionsEn(q) { return q.options.map(function (o) { return o.text.en; }); }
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
/** Every state of the widget: 5 arms x 3 forces, through real clicks. */
function eachState(w, visit) {
  [0, 0.1, 0.2, 0.25, 0.4].forEach(function (d) {
    [5, 8, 10].forEach(function (f) { w.press('data-arm', d); w.press('data-force', f); visit(f, d); });
  });
}
function mountLever(edit) {
  var w = mount(edit);
  w.press = function (key, value) {
    var b = w.buttons().find(function (x) { return x.getAttribute(key) === String(value); });
    assert.ok(b, key + ' ' + value); b.dispatch('click'); return b;
  };
  return w;
}
function widgetStates() {
  var w = mountLever(), out = [];
  function snap() { return { vi: svgWords(w.svg(), 'vi') + ' · ' + w.says('vi'), en: svgWords(w.svg(), 'en') + ' · ' + w.says('en') }; }
  out.push(snap());
  eachState(w, function () { out.push(snap()); });
  return out;
}
var MODEL = load({ lessons: [ID] }).KL.widgets['p8-lever/lever-lab'].model;

test('perpendicular arms, opposing moments and balanced load', function () {
  var m = MODEL;
  assert.equal(m.arm(0.4, 0), 0);
  assert.equal(m.arm(0.4, 90), 0.4);
  near(m.arm(0.4, 30), 0.2, 1e-12);
  assert.equal(m.moment(6, 0), 0);
  near(m.needed(6, 0.2, 0.3), 4, 1e-12);
  assert.equal(m.needed(6, 0.2, 0), null);
  [0, 0.1, 0.2, 0.3, 0.4].forEach(function (d) {
    var net = Math.round(100 * (4 * d - 6 * 0.2));
    assert.equal(m.balance(6, 0.2, 4, d).turn, net < 0 ? 'left' : net > 0 ? 'right' : 'level');
  });
});

test('answers: one correct option at its place, exact texts, numbers recomputed', function () {
  var lesson = readLesson(), env = load({ lessons: [ID] }), m = MODEL;
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []);
  var Q = checkQuestions(lesson, { 'c-arm': 0, 'p-through': 0, 'p-double': 0, 'p-balance': 0, 'p-direction': 0, 'p8-lev-whatif-left-closer': 0, 'a-door': 0, 'a-wheelbarrow': 0, 'p8-lev-apply-park-seesaw': 0 });
  assert.deepEqual(Object.keys(Q).map(function (id) { return right(Q[id], 'en'); }), [
    'Segment a', '60 N aimed straight at O, 20 N perpendicular at the far end', 'The moment doubles from its start.', '0.3 m', 'Clockwise around O',
    'Tilts down on the right', 'At a right angle to the door face', 'Spot A; the lift is half of what B needs', '2 m'
  ]);
  /* p-through: only the first pair makes "60 N always turns more strongly" false (handle 0.2 m) */
  var d = 0.2;
  assert.ok(m.moment(60, m.arm(d, 0)) < m.moment(20, d));
  assert.ok(m.moment(60, d) > m.moment(20, d)); assert.ok(m.moment(60, d) > m.moment(20, d / 2));
  /* p-balance: only 0.3 m */
  assert.deepEqual(optionsEn(Q['p-balance']), ['0.3 m', '0.2 m', '0.4 m']);
  assert.deepEqual(optionsEn(Q['p-balance']).map(function (s) { return m.balance(6, 0.2, 4, parseFloat(s)).turn; }), ['level', 'left', 'right']);
  assert.match(Q['p-balance'].prompt.vi, /rất nhẹ.*vuông góc với thanh/); assert.match(Q['p-balance'].prompt.en, /very light.*perpendicular/);
  /* p-direction: signed moments x · Fy with x < 0 and up positive; negative = clockwise */
  var x = -0.5, down = x * -(1.5 / 0.5), up = x * (2.5 / 0.5);
  near(down, 1.5, 1e-9); near(up, -2.5, 1e-9); assert.ok(down + up < 0, 'net turn is clockwise');
  assert.doesNotMatch(Q['p-direction'].prompt.vi, /kim đồng hồ/); assert.doesNotMatch(Q['p-direction'].prompt.en, /clockwise/i);
  /* a-door: right angle > slanted > along the door */
  assert.ok(m.arm(1, 90) > m.arm(1, 45) && m.arm(1, 45) > m.arm(1, 0)); assert.equal(m.arm(1, 0), 0);
  /* a-wheelbarrow: lift at the handles 1.2 m from O, any load */
  [80, 150].forEach(function (P) { near(m.needed(P, 0.3, 1.2) / m.needed(P, 0.6, 1.2), 1 / 2, 1e-12); });
  /* every product written in the lesson is true, in both languages */
  function products(s) {
    return Array.from(plain(s).matchAll(/(\d+(?:\.\d+)?) [·×] (\d+(?:\.\d+)?) = (\d+(?:\.\d+)?)(?![\d.]| [·×])/g)).map(function (p) { near(p[1] * p[2], +p[3], 1e-9, p[0]); return p[0]; });
  }
  ['vi', 'en'].forEach(function (l) { assert.ok(products(JSON.stringify(lesson.steps).match(new RegExp('"' + l + '":"(?:[^"\\\\]|\\\\.)*"', 'g')).join(' ')).length >= 9, l); });
  assert.throws(function () { products('300 × 1.2 = 350'); });
  /* one multiplication sign per language */
wordList(lesson.steps, 'vi').forEach(function (s) { assert.doesNotMatch(s, /[\dF] × |M_/); });
  wordList(lesson.steps, 'en').forEach(function (s) { assert.doesNotMatch(s, /\d · \d|F · d|M_/); });
});

test('figures: force arrows 4 px per newton, distances to scale, c-arm segments recomputed', function () {
  var lesson = readLesson(), S = lesson.steps, Q = questions(lesson), chain = S.why.blocks[3].items;
  /* figLevel is 10 N at 0.2 m (70 px) vs 5 N at 0.4 m (140 px) */
  var lengths = Array.from(chain[1].svg.matchAll(/M(\d+),163H(\d+)/g), function (m) { return m[2] - m[1]; });
  assert.deepEqual(lengths, [70, 140]); assert.equal(lengths[0] / lengths[1], 1 / 2);
  function checkForces(svg, list) { assert.deepEqual(forces(svg).map(function (a) { return a.len; }), list.map(function (f) { return 4 * f; })); forces(svg).forEach(function (a) { assert.equal(a.y2, 107); }); }
  checkForces(chain[0].svg, [10, 5]); checkForces(chain[1].svg, [10, 5]); checkForces(Q['p8-lev-whatif-left-closer'].figure.svg, [12, 9]);
  assert.throws(function () { checkForces(chain[0].svg.replace('M270,87 L270,107', 'M270,76 L270,107'), [10, 5]); }, 'negative: the old 16 + 3F arrow');
  /* three kinds of lever: each pair of drawn forces balances about O (1 px of rounding) */
  S.why.blocks[6].items.forEach(function (it, i) {
    var O = [186, 66, 66][i], f = forces(it.svg);
    assert.equal(f.length, 2);
    near(f[0].len * Math.abs(f[0].x1 - O), f[1].len * Math.abs(f[1].x1 - O), 0.6 * Math.max(Math.abs(f[0].x1 - O), Math.abs(f[1].x1 - O)), 'type ' + i);
  });
  var c2 = forces(S.why.blocks[6].items[1].svg), c3 = forces(S.why.blocks[6].items[2].svg);
  assert.ok(c2[0].len > c2[1].len, 'nutcracker: the hand uses less force'); assert.ok(c3[0].len > c3[1].len, 'effort near O: no gain in force');
  /* c-arm */
  var svg = Q['c-arm'].figure.svg, a = line(svg, 'seg-a'), b = line(svg, 'seg-b'), c = line(svg, 'seg-c'), g = line(svg, 'force-line'), F = arrows(svg)[0];
  function len(s) { return Math.hypot(s[2] - s[0], s[3] - s[1]); }
  function off(s) { return Math.abs((g[2] - g[0]) * (s[3] - g[1]) - (g[3] - g[1]) * (s[2] - g[0])) / len(g); }
  near((a[2] - a[0]) * (g[2] - g[0]) + (a[3] - a[1]) * (g[3] - g[1]), 0, 0.002 * len(a) * len(g), 'a is perpendicular to the line of action');
  near(off(a), 0, 0.2); near(off(c), 0, 0.2); near(off([0, 0, F.x2, F.y2]), 0, 0.2);
  near(len(a), 105, 0.2); near(len(b), 210, 1e-9); near(len(c), 121.2, 0.2);
  assert.ok(len(a) < len(c) && len(c) < len(b));
  assert.deepEqual([a[0], a[1], c[0], c[1], b[0], b[2]], [90, 60, 90, 60, 90, F.x1], 'all start at O, b ends under P');
  near(len(a), MODEL.arm(len(b), 30), 0.2, 'model arm');
  ['seg-a', 'seg-b', 'seg-c'].forEach(function (k) { assert.match(svg, new RegExp('class="' + k + '"[^>]*stroke="#475569"'), 'neutral colour'); });
  assert.notEqual(svg, S.why.blocks[0].items[1].svg);
  /* wheelbarrow: O-A : O-B = 0.3 : 0.6 and the handles 1.2 m from O on the same scale */
  var wb = Q['a-wheelbarrow'].figure.svg, ox = +wb.match(/<circle class="axle" cx="(\d+)"/)[1];
  var spots = Array.from(wb.matchAll(/<rect class="spot" x="(\d+)" y="\d+" width="(\d+)"/g), function (m) { return +m[1] + m[2] / 2 - ox; });
  assert.equal(spots[0] / spots[1], 0.3 / 0.6); assert.equal((forces(wb)[0].x1 - ox) / spots[0], 1.2 / 0.3);
  assert.doesNotMatch(Q['a-wheelbarrow'].figure.alt.vi, /gần|nhẹ/);
});

/* Nguồn mở đợt 3 nhóm O (12/12/2026): PhET "Balancing Act" (CC BY-NC 4.0), chỉ lấy ý. */
test('nguồn mở đợt 3: 12 N moved to 0,1 m tips right; seesaw 500 N · 1,2 m needs 2 m, pictures hide the answers', function () {
  var L = readLesson(), s = L.steps, m = MODEL;
  assert.equal(L.version, 9);
  var P = s.practice.questions.map(function (q) { return q.id; }), A = s.apply.questions.map(function (q) { return q.id; });
  assert.equal(P[P.indexOf('p-direction') + 1], 'p8-lev-whatif-left-closer');
  assert.equal(A[A.indexOf('a-wheelbarrow') + 1], 'p8-lev-apply-park-seesaw');
  assert.ok(P.length <= 8 && A.length <= 5);
  var Q = questions(L), w = Q['p8-lev-whatif-left-closer'], a = Q['p8-lev-apply-park-seesaw'];
  assert.equal(w.kind, 'what-if'); assert.equal(a.kind, 'real-world');
  // physics: left 12 × 0,1 = 1,2 < right 9 × 0,2 = 1,8 -> right side down; it was level before
  assert.equal(m.balance(12, 0.1, 9, 0.2).turn, 'right');
  assert.equal(m.balance(12, 0.15, 9, 0.2).turn, 'level');
  // seesaw: 500 × 1,2 = 300 × d -> d = 2; distractors 0,72 (ratio upside down) and 1,2 (same seat)
  near(500 * 1.2 / 300, 2, 1e-9); near(300 * 1.2 / 500, 0.72, 1e-9);
  assert.equal(a.options.find(function (o) { return o.correct; }).text.vi, '2 m');
  assert.equal(a.options.filter(function (o) { return !o.correct; }).map(function (o) { return o.text.vi; }).join('|'), '0,72 m|1,2 m');
  near(300 * 0.72, 216, 1e-9); near(300 * 1.2, 360, 1e-9); near(300 * 2, 600, 1e-9);
  ['216', '360', '600'].forEach(function (n) { assert.ok(a.explain.vi.includes(n) && a.explain.en.includes(n), n); });
  // what-if picture: 400 px per metre from O at x = 200: old 12 N at 140 (dashed), new at 160, 9 N at 280; bar level, "?" shown
  var svg = w.figure.svg;
  assert.deepEqual(arrows(svg).filter(function (r) { return r.x1 === r.x2; }).map(function (r) { return r.x1; }).sort(function (x, y) { return x - y; }), [140, 160, 280]);
  assert.match(svg, /M140,59 L140,107[^>]*stroke-dasharray/);
  assert.equal((200 - 160) / 400, 0.1); assert.equal((200 - 140) / 400, 0.15); assert.equal((280 - 200) / 400, 0.2);
  assert.match(svg, /M38,113H362/, 'bar drawn level: no tilt given away');
  assert.match(svg, />\?</);
  ['>12 N<', '>9 N<', '>0,1 m<', '>0,2 m<', '>trước: 0,15 m<'].forEach(function (t) { assert.ok(svg.includes(t), t); });
  // seesaw picture: the sister is off the beam (x = 370 > right end 324); the bracket on the right spans the whole half
  var sv = a.figure.svg;
  assert.match(sv, /M36,130H324/);
  assert.match(sv, /<circle cx="370" cy="140"/);
  assert.match(sv, /M184,205V213H324V205/);
  assert.match(sv, /M36,205V213H176V205/, 'equal bracket on the left half');
  assert.match(sv, />d = \?</); assert.match(sv, />1,2 m</); assert.match(sv, /Hình không theo tỉ lệ/);
  assert.doesNotMatch(sv, />2 m</);
});

test('widget through the real KL.ui.h: each task by its own words, no task by itself, negative cases', function () {
  var w = mountLever();
  assert.deepEqual(w.calls, [], '0 tasks on load');
  assert.match(w.says('vi'), /Moment bên trái 2 N·m\. Moment bên phải 1 N·m\./);
  assert.match(w.says('en'), /Left moment 2 N·m\. Right moment 1 N·m\./);
  var groups = w.root.all(function (e) { return e.getAttribute('role') === 'group'; });
  assert.deepEqual(groups.map(function (g) { return g.getAttribute('aria-label'); }), ['Cánh tay đòn bên phải', 'Lực bên phải']);
  checkControls(w, function () { w.press('data-arm', 0.1); });
  assert.deepEqual(w.calls, []);
  /* far: needs both 8 N and 0.4 m */
  w.press('data-force', 8); assert.deepEqual(w.calls, []);
  w.press('data-arm', 0.4); assert.deepEqual(w.calls, ['far']);
  assert.equal(w.press('data-arm', 0).getAttribute('aria-pressed'), 'true'); assert.deepEqual(w.calls, ['far', 'zero']);
  assert.match(w.says('vi'), /Moment bên phải 0 N·m/); assert.match(w.svg(), />d = 0</);
  w.press('data-force', 5); assert.deepEqual(w.calls, ['far', 'zero']);
  w.press('data-arm', 0.4); assert.deepEqual(w.calls, ['far', 'zero', 'balance']);
  w.press('data-arm', 0); w.press('data-arm', 0.4); assert.equal(w.calls.length, 3, 'each task once');
  /* each of the three balanced pairs works, no other pair does */
  [0, 0.1, 0.2, 0.25, 0.4].forEach(function (d) {
    [5, 8, 10].forEach(function (f) {
      var v = mountLever(); v.press('data-force', f); if (d !== 0.2) v.press('data-arm', d); else v.press('data-arm', 0.2);
      assert.equal(v.calls.includes('balance'), Math.abs(f * d - 2) < 1e-9 || (f === 10), f + ' N ' + d + ' m');   // 10 N at the starting 0.2 m balances on the way
    });
  });
  /* negative: onClick is not an event name of the app's h() */
  var dead = mountLever(function (src) { return src.replace('onclick:', 'onClick:'); });
  dead.press('data-arm', 0); assert.deepEqual(dead.calls, []);
});

test('widget: numbers, arrows and messages true in every state', function () {
  var w = mountLever();
  eachState(w, function (f, d) {
    var a = forces(w.svg()), M = Math.round(f * d * 100) / 100, name = f + ' N ' + d + ' m';
    assert.deepEqual(a.map(function (x) { return x.len; }), [40, 4 * f], name);
    near((a[1].x1 - 200) / 350, d, 0.002, name); assert.equal((200 - a[0].x1) / 350, 0.2);
    assert.ok(w.says('en').includes('Left moment 2 N·m. Right moment ' + M + ' N·m.'), name + w.says('en'));
    assert.ok(w.says('vi').includes('Moment bên phải ' + String(M).replace('.', ',') + ' N·m.'), name);
    assert.match(w.says('en'), M === 2 ? /balance/ : M > 2 ? / clockwise .*right side down/ : /anticlockwise .*left side down/);
    assert.match(w.says('vi'), M === 2 ? /cân bằng/ : M > 2 ? /quay cùng chiều kim đồng hồ \(bên phải hạ\)/ : /quay ngược chiều kim đồng hồ \(bên trái hạ\)/);
  });
});

test('rule 91: every figure and every widget state, with negative cases', function () {
  var figs = allSvgs(readLesson().steps).filter(function (f) { return !/<image /.test(f[1]); });
  assert.ok(figs.length >= 14, String(figs.length));
  figs.forEach(function (f) { assert.ok(checkRule91Svg(f[1], f[0]).length >= 1); });
  var w = mountLever();
  checkRule91Svg(w.svg(), 'widget start');
  eachState(w, function (f, d) { checkRule91Svg(w.svg(), 'widget ' + f + ' N ' + d + ' m'); });
  rule91Negatives();
  /* negatives of this lesson: O back inside the fulcrum, "1,2 m" on the seesaw fulcrum */
  assert.throws(function () { checkRule91Svg(w.svg().replace('x="168"', 'x="200"'), 'neg'); }, /over a drawn path/);
});

test('nothing is answered before it is asked: results, number sets and right options against all earlier scenes', function () {
  var lesson = readLesson(), states = widgetStates();
  assert.equal(states.length, 16);
  /* both turning directions are named by the widget messages, so naming one of them gives nothing away */
  var allowed = { 'p-direction': /^widget state/ }, all = states.map(function (s) { return s.vi + s.en; }).join(' ');
  [/cùng chiều kim đồng hồ/, /ngược chiều kim đồng hồ/, / clockwise/, /anticlockwise/].forEach(function (re) { assert.match(all, re); });
  assert.deepEqual(seenBefore(lesson, states, allowed), []);
  var Q = questions(lesson);
  function neg(change, id, re) {
    var c = JSON.parse(JSON.stringify(lesson)), st = states.slice(); change(c, st);
    assert.ok(seenBefore(c, st, allowed).some(function (m) { return m.includes(id) && re.test(m); }), 'negative ' + id);
  }
  neg(function (c, st) { st.push({ vi: 'd = 0,3 m', en: 'd = 0.3 m' }); }, 'p-balance', /already in widget/);
  neg(function (c) { c.steps.why.blocks[1].text = Q['p-balance'].prompt; }, 'p-balance', /: data /);
  neg(function (c) { c.steps.why.blocks[3].items[1].text = Q['p8-lev-apply-park-seesaw'].prompt; }, 'park-seesaw', /: data /);
  neg(function (c) { c.steps.why.blocks[0].items[0].text = Q['a-door'].options[0].text; }, 'a-door', /already in chain 1/);
  neg(function (c) { c.steps.practice.questions[2].prompt = { vi: 'Ghế 2 m.', en: 'A 2 m seat.' }; }, 'park-seesaw', /already in p-balance/);
});

test('short words, option length balance, photo alt, safe texts', function () {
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
  assert.match(src, /Cửa gỗ nâu hai cánh đang hé mở/); assert.doesNotMatch(src, /hành lang|hallway/);
  assert.doesNotMatch(wordsIn(lesson, 'vi'), /đứng lên (?:thanh|đòn)|nâng (?:bạn|người)|giảm ma sát lăn/i);
  assert.doesNotMatch(wordsIn(lesson, 'en'), /stand on (?:the|a) (?:bar|lever)|lift (?:a friend|someone|people)|reduces rolling/i);
});

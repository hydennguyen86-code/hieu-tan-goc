'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'p8-fluid-pressure';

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
/** Points along a path of M, L, Q, Z with absolute numbers (all these figures use): one list for each stroke piece. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLQZ]|[\d.\s,-])+$/, 'path command not measured: ' + d);
  var out = [], at = null, start = null;
  Array.from(d.matchAll(/([MLQZ])([^MLQZ]*)/g)).forEach(function (c) {
    var v = (c[2].match(/-?[\d.]+/g) || []).map(Number);
    if (c[1] === 'M') { at = start = v; return; }
    if (c[1] === 'Z') { out.push(segment(at, start)); at = start; return; }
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
function seenBefore(lesson, states) {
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
        if (given.length >= 2 && given.every(function (n) { return nums.includes(n); })) bad.push(lang + ' ' + q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
function checkSeenBefore(lesson, states, numericId, mcqId) {
  assert.deepEqual(seenBefore(lesson, states), []);
  /* negative cases: a result in a widget line, the numbers of a question in the callout, the right option in a chain line */
  var Q = questions(lesson), q = Q[numericId];
  var leak = { vi: 'F = ' + String(q.answer).replace('.', ',') + ' ' + q.unit.vi, en: 'F = ' + q.answer + ' ' + q.unit.en };
  assert.ok(seenBefore(lesson, states.concat([leak])).some(function (m) { return m.includes(numericId) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks[1].text = q.prompt;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(numericId) && /: data /.test(m); }), 'negative: data shown in the callout');
  copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks[0].items[0].text = { vi: right(Q[mcqId], 'vi'), en: right(Q[mcqId], 'en') };
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(mcqId) && /already in chain 1/.test(m); }), 'negative: right option printed in the chain');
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
  assert.ok(lesson.steps.why.blocks[0].items.every(function (it) { return wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 24; }), 'chain lines <= 24 words');
  return Q;
}
function near(a, b, tol, msg) { assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b); }
function P(p) { return { x: p[0], y: p[1] }; }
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

var WIDGET = 'p8-fluid-pressure/diver-depth';
function depthNow(w) { return Number(/^Depth (\d+) m/.exec(w.says('en'))[1]); }
/** A slow or fast drag: every value on the way sends "input", letting go sends "change". */
function pull(w, values) { values.forEach(function (v) { w.drag(0, v); }); w.ranges()[0].dispatch('change'); }
function upTo(a, b) { var out = [], d = a < b ? 1 : -1; for (var v = a + d; v !== b + d; v += d) out.push(v); return out; }
/** Every state a pupil can see: 21 depths with and without the ear alert, 3 pistons. */
function eachState(w, visit) {
  ['40 cm²', '80 cm²', '160 cm²'].forEach(function (b) { w.click(b); for (var d = 0; d <= 20; d++) { pull(w, [d]); visit(d, parseInt(b, 10)); } });
  w.click('0 m'); visit(0, 160); w.click('20 m'); visit(20, 160); w.click('6 m'); visit(6, 160);
}

test('p8-fluid-pressure widget model: depthLevel and arrowLen growing evenly with depth', function () {
  var model = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  assert.equal(readLesson().version, 2);
  assert.equal(model.depthLevel(0).code, 'surface');
  assert.equal(model.depthLevel(4).code, 'low');
  assert.equal(model.depthLevel(10).code, 'medium');
  assert.equal(model.depthLevel(15).code, 'high');
  assert.equal(model.arrowLen(0), 6);
  near(model.arrowLen(10), 17, 1e-9);
  assert.equal(model.arrowLen(20), 28);
  assert.ok(model.arrowLen(15) > model.arrowLen(5));
});

test('p8-fluid-pressure widget model: earAlert, Pascal transmit and tasksDone', function () {
  var model = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  assert.equal(model.earAlert(0, 2), false);
  assert.equal(model.earAlert(5, 10), false);
  assert.equal(model.earAlert(0, 6), true);
  assert.equal(model.earAlert(14, 4), true);
  var res = model.transmit(100, 20, 80);
  assert.equal(res.ratio, 4); assert.equal(res.p, 5); assert.equal(res.F2, 400);
  assert.equal(model.transmit(60, 10, 50).F2, 300);
  assert.deepEqual(Array.from(model.tasksDone({ reachedDeep: true, triggeredEar: false, testedPascal: true })), ['deep', 'pascal']);
});

test('p8-fluid-pressure figures: hook jets are the parabolas given by depth and fall, one scale across and down', function () {
  var svg = readLesson().steps.hook.figure.svg, block = byClass(svg, 'block'), surface = num(byClass(svg, 'surface'), 'y1'), floor = num(byClass(svg, 'floor'), 'y1');
  var px = num(block, 'height') / 18;   // the block is 18 cm high
  near(num(block, 'y') + num(block, 'height'), floor, 0.01, 'the block stands on the floor');
  var holes = Array.from(svg.matchAll(/<circle class="jet-hole"([^>]*)\/>/g), function (m) { return { x: num(m[1], 'cx'), y: num(m[1], 'cy') }; });
  var jets = Array.from(svg.matchAll(/<path class="water-jet"([^>]*)\/>/g), function (m) { return m[1]; });
  assert.deepEqual(jets.map(function (j) { return num(j, 'data-h'); }), [5, 10, 15]);
  function checkJet(tag, hole) {
    var v = attr(tag, 'd').match(/[\d.]+/g).map(Number), h = (v[1] - surface) / px, fall = (v[5] - v[1]) / px, reach = 2 * Math.sqrt(h * fall);
    near(h, num(tag, 'data-h'), 0.02, 'depth of the hole'); near(v[0], hole.x, 0.01); near(v[1], hole.y, 0.01); near(v[5], floor, 0.01, 'lands on the floor');
    near((v[4] - v[0]) / px, reach, 0.05, 'range'); near(v[3], v[1], 0.01, 'leaves level'); near(v[2] - v[0], (v[4] - v[0]) / 2, 0.06, 'parabola');
    return v[4] - v[0];
  }
  var reach = jets.map(function (j, i) { return checkJet(j, holes[i]); });
  assert.ok(reach[0] < reach[1] && reach[1] < reach[2], 'C is the farthest, as the reveal says');
  /* negative: the old curve (3.2 px per cm across, 6 px per cm down, control point too far) */
  assert.throws(function () { checkJet(' data-h="5" d="M 170 89.3 Q 222 89.3 248 236"', holes[0]); }, /range/);
  assert.doesNotMatch(svgWords(svg, 'vi') + svgWords(svg, 'en'), /mạnh|strong|áp suất|pressure/i, 'no conclusion on the hook figure');
});

test('p8-fluid-pressure figures: presses 1 : 4 and 1 : 5, force arrows 1 : 4 with their heads, pressure arrows follow the depth', function () {
  var S = readLesson().steps, why = S.why.blocks[0].items, p = why[1].svg;
  near(num(byClass(p, 'piston-large'), 'width') / num(byClass(p, 'piston-small'), 'width'), 80 / 20, 1e-9);
  near(one(p, 'force-f2').len / one(p, 'force-f1').len, 400 / 100, 1e-6);
  near(one(p, 'force-f1').tip.y, num(byClass(p, 'piston-small'), 'y'), 0.01, 'F₁ ends on the small piston');
  near(one(p, 'force-f2').tail.y, num(byClass(p, 'piston-large'), 'y'), 0.01, 'F₂ starts on the large piston');
  var c = S.practice.questions[0].figure.svg;
  near(num(byClass(c, 'connect-s2'), 'width') / num(byClass(c, 'connect-s1'), 'width'), 50 / 10, 1e-9);
  var a = why[0].svg, y0 = num(byClass(a, 'surface'), 'y1'), k = one(a, 'press-top').len / (one(a, 'press-top').tip.y - y0);
  ['press-left', 'press-right', 'press-bottom'].forEach(function (n) { near(one(a, n).len / (one(a, n).tip.y - y0), k, 0.002, n); });
});

test('p8-fluid-pressure curriculum: no p = d·h formula, textbook line kept, links cover prerequisites + related', function () {
  var lesson = readLesson(), full = JSON.stringify(lesson);
  assert.equal(/p\s*=\s*d\s*[·*×.]?\s*h/i.test(full), false);
  var linked = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(linked.includes('p8-pressure')); assert.ok(linked.includes('p8-density'));
  assert.match(fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, 'lesson.js'), 'utf8').split('\n')[0], /KHTN 8 KNTT · Bài 16/);
});

test('p8-fluid-pressure questions: right option in place, results recomputed from the prompts', function () {
  var lesson = readLesson(), M = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  var Q = checkQuestions(lesson, { 'p8fp-chk1': 0, 'p8fp-chk2': 0, 'p8fp-p2': 0, 'p8fp-p3': 0, 'p8fp-p4': 0, 'p8fp-a1': 0, 'p8fp-a2': 0 });
  assert.equal(Q['p8fp-p2'].options.length, 4); assert.equal(Q['p8fp-p3'].options.length, 4);
  var n = numbersIn(Q['p8fp-p1'].prompt.vi).filter(function (x) { return x >= 10; });
  assert.deepEqual(n, [10, 50, 60]); assert.equal(Q['p8fp-p1'].answer, M.transmit(n[2], n[0], n[1]).F2);
  ['vi', 'en'].forEach(function (l) {
    /* p4: the deeper lake is the narrower one, and the right option names it */
    var lake = l === 'vi' ? /Hồ (\w) rộng (\d+) (km|m), sâu (\d+) m/g : /Lake (\w) is (\d+) (km|m) wide and (\d+) m deep/g;
    var L = Array.from(Q['p8fp-p4'].prompt[l].matchAll(lake), function (m) { return { name: m[1], wide: m[2] * (m[3] === 'km' ? 1000 : 1), deep: +m[4] }; });
    assert.equal(L.length, 2); L.sort(function (a, b) { return b.deep - a.deep; });
    assert.ok(L[0].deep > L[1].deep && L[0].wide < L[1].wide); assert.ok(right(Q['p8fp-p4'], l).endsWith(' ' + L[0].name));
    /* p5: count the pistons that lift the load */
    var v = numbersIn(Q['p8fp-p5'].prompt[l]), S1 = v[0], F1 = v[1], load2 = v[v.length - 1], big = v.slice(2, -1);
    assert.deepEqual(big, [20, 40, 60, 80, 100]);
    var ok = big.filter(function (s) { return M.transmit(F1, S1, s).F2 >= load2; });
    assert.equal(Q['p8fp-p5'].answer, ok.length); assert.deepEqual(ok, [60, 80, 100]);
    ok.concat([F1 / S1]).forEach(function (s) { assert.ok(numbersIn(Q['p8fp-p5'].explain[l]).includes(s)); });
  });
  assert.deepEqual(Q['p8fp-p5'].unit, { vi: 'pit-tông', en: 'pistons' });
});

/** Plays the tasks as their texts say. */
function play(w, tasks) {
  tasks.forEach(function (t) {
    if (t.id === 'deep') pull(w, upTo(depthNow(w), Number(/ít nhất (\d+) m/.exec(t.text.vi)[1])));
    if (t.id === 'ear') { w.click('0 m'); w.click(/ít nhất (\d+) m/.exec(t.text.vi)[1] + ' m'); }
    if (t.id === 'pascal') w.click(/từ (\d+) cm²/.exec(t.text.vi)[1] + ' cm²');
  });
}
test('p8-fluid-pressure widget: real events, each task only when its text is followed, the slider is never rebuilt', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['deep', 'ear', 'pascal']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], 'nothing is done on opening');
  play(w, tasks); assert.deepEqual(w.calls, ['deep', 'ear', 'pascal']);
  play(w, tasks); assert.equal(w.calls.length, 3, 'each task is reported once');

  /* slow drag 0 -> 20 in one go: alert after letting go, same slider element, nothing ticks on the way */
  w = mount(); var el = w.ranges()[0];
  upTo(0, 20).forEach(function (v) { w.drag(0, v); assert.equal(w.ranges()[0], el, 'slider kept'); assert.equal(depthNow(w), v); assert.match(w.says('vi'), /Chưa có báo ù tai/); });
  assert.deepEqual(w.calls, [], 'still holding the slider');
  el.dispatch('change'); assert.deepEqual(w.calls, ['deep', 'ear']); assert.match(w.says('vi'), /Báo ù tai!/); assert.match(w.says('en'), /Ear alert!/);
  w.click('160 cm²'); assert.match(w.says('vi'), /Báo ù tai!/, 'the alert stays until the next change of depth');

  /* one metre at a time (arrow keys): no alert, as in a slow descent */
  w = mount(); upTo(0, 20).forEach(function (v) { pull(w, [v]); assert.match(w.says('vi'), /Chưa có báo ù tai/); }); assert.deepEqual(w.calls, ['deep']);
  /* passing 12 m and coming back is not stopping there; 5 m is not 6 m; 40 cm² is not 80 cm² */
  w = mount(); pull(w, upTo(0, 14).concat(upTo(14, 0))); assert.deepEqual(w.calls, []);
  pull(w, upTo(0, 5)); assert.deepEqual(w.calls, []); w.click('0 m'); assert.deepEqual(w.calls, []);
  w.click('40 cm²'); assert.deepEqual(w.calls, []); w.click('6 m'); assert.deepEqual(w.calls, ['ear']);

  checkControls(mount(), function () {});
  var c = mount(); checkControls(c, function () { c.nudge(0, 1); c.nudge(0, 3); c.click('80 cm²'); c.click('14 m'); c.nudge(0, -1); });
  assert.equal(c.click('6 m').getAttribute('aria-pressed'), 'true'); assert.equal(c.buttons().filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).length, 2);

  /* negative: camel-case events never fire in the app; a slider remade in draw() is caught */
  [[/\bonclick:/g, 'onClick:'], [/\bonchange:/g, 'onChange:']].forEach(function (x) {
    var broken = mount(function (src) { return src.replace(x[0], x[1]); });
    play(broken, tasks); assert.ok(broken.calls.length < 3, x[1]);
  });
  var remade = mount(function (src) { return src.replace('figBox.innerHTML = picture();', 'figBox.innerHTML = picture(); var p = slider.parentNode; p.removeChild(slider); slider = h("input", { type: "range", min: "0", max: "20", step: "1", value: String(state.depth), "aria-label": "Độ sâu lặn", oninput: function () { state.depth = Number(slider.value); draw(); } }); p.appendChild(slider);'); });
  assert.throws(function () { checkControls(remade, function () { remade.nudge(0, 1); }); }, /not rebuilt/);
});

test('p8-fluid-pressure widget: picture, numbers and messages agree in every state', function () {
  var w = mount(), M = w.model, seen = {};
  eachState(w, function (d, S2) {
    var svg = w.svg(), y0 = num(byClass(svg, 'surface'), 'y1'), r = num(byClass(svg, 'diver'), 'r'), top = num(byClass(svg, 'diver'), 'cy') - r, push = arrowsOf(svg, 'water-push');
    near((top - y0) / 8, d, 1e-9, 'diver depth'); assert.ok(svg.includes('>' + d + ' m</text>')); assert.equal(depthNow(w), d);
    assert.equal(push.length, d ? 4 : 0); push.forEach(function (a) { near(a.len, M.arrowLen(d), 0.11, 'four equal arrows'); assert.ok(a.tail.y >= y0 - 0.1, 'water pushes only under water'); });
    var F2 = M.transmit(100, 20, S2).F2, w1 = num(byClass(svg, 'piston-1'), 'width'), w2 = num(byClass(svg, 'piston-2'), 'width');
    near(w2 / w1, S2 / 20, 1e-9, 'piston widths'); near(one(svg, 'push-2').len / one(svg, 'push-1').len, F2 / 100, 1e-6, 'force arrows'); assert.ok(svg.includes('F₂ = ' + F2 + ' N')); assert.ok(svg.includes('S₂ = ' + S2 + ' cm²'));
    seen[S2] = w2; assert.match(w.says('vi'), new RegExp('F₂ gấp ' + S2 / 20 + ' lần F₁')); assert.match(w.says('en'), new RegExp('F₂ is ' + S2 / 20 + ' times F₁'));
  });
  assert.ok(seen[40] < seen[80] && seen[80] < seen[160], '80 and 160 cm² look different');
});

test('p8-fluid-pressure reading order: no result, number set or right option was seen before its question', function () {
  var states = [], w = mount();
  eachState(w, function () { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  var S = readLesson().steps;
  ['vi', 'en'].forEach(function (l) { assert.ok(!plain(S.hook.scenario[l] + svgWords(S.hook.figure.svg, l) + S.hook.figure.alt[l]).includes(plain(S.hook.options[S.hook.answer].text[l]))); });
  checkSeenBefore(readLesson(), states, 'p8fp-p1', 'p8fp-p4');
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 6);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  var w = mount(); eachState(w, function (d, s) { checkRule91Svg(w.svg(), 'widget ' + d + ' m, ' + s); });
});

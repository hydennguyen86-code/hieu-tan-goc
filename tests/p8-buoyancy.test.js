'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'p8-buoyancy';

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

var WIDGET = 'p8-buoyancy/float-sink';
var OBJ = { wood: 'Gỗ', plastic: 'Nhựa', aluminum: 'Nhôm', iron: 'Sắt' }, LIQ = { oil: 'Dầu ăn', water: 'Nước ngọt', brine: 'Nước biển' }, VOL = [60, 150, 300];
/** Every state a pupil can see: the empty tank with 3 liquids and 3 volumes, then 4 objects x 3 liquids x 3 volumes. */
function eachState(visit) {
  [null].concat(Object.keys(OBJ)).forEach(function (o) {
    var w = mount(); if (o) w.click(OBJ[o]);
    Object.keys(LIQ).forEach(function (l) { w.click(LIQ[l]); VOL.forEach(function (v) { w.click(v + ' cm³'); visit(w, o, l, v); }); });
  });
}

test('p8-buoyancy widget model: buoyant force F_A = d*V and weight P = 10*D*V', function () {
  var model = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  assert.equal(readLesson().version, 2);
  assert.equal(model.buoyant(10000, 120), 1.2); assert.equal(model.buoyant(8000, 100), 0.8); assert.equal(model.buoyant(10000, 150), 1.5); assert.equal(model.buoyant(10300, 100), 1.03);
  assert.equal(model.weight(600, 150), 0.9); assert.equal(model.weight(2700, 100), 2.7);
});

test('p8-buoyancy widget model: floats, submergedFraction, and tasksDone', function () {
  var model = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  assert.equal(model.floats(600, 1000), true); assert.equal(model.submergedFraction(600, 1000), 0.6);
  /* Plastic (950) sinks in oil (800) but floats in water (1000) */
  assert.equal(model.floats(950, 800), false); assert.equal(model.submergedFraction(950, 800), 1);
  assert.equal(model.floats(950, 1000), true); assert.equal(model.submergedFraction(950, 1000), 0.95);
  assert.deepEqual(Array.from(model.tasksDone({ sawFloat: true, sawSink: true, plasticInOil: true, plasticInWater: true })), ['float', 'sink', 'switch']);
  assert.deepEqual(Array.from(model.tasksDone({ plasticInOil: true })), []);
});

test('p8-buoyancy figures: spring scales, displaced water, submerged part and every force arrow to scale, starting at the right point', function () {
  var S = readLesson().steps, why = S.why.blocks[0].items, hook = S.hook.figure.svg;
  function H(svg, cls) { return num(byClass(svg, cls), 'height'); }
  function centre(svg, cls) { var r = byClass(svg, cls); return { x: num(r, 'x') + num(r, 'width') / 2, y: num(r, 'y') + num(r, 'height') / 2, top: num(r, 'y'), bottom: num(r, 'y') + num(r, 'height') }; }
  assert.equal(H(hook, 'scale-air') / 30, 3); near(H(hook, 'scale-water') / 30, 1.8, 1e-9);
  assert.doesNotMatch(svgWords(hook, 'vi') + S.hook.figure.alt.vi + S.hook.options.map(function (o) { return o.text.vi; }).join(), /1,2/, 'the drop is not printed before the answer');
  near(H(why[0].svg, 'displaced-water') / 0.8, 120, 1e-9); assert.ok(svgWords(why[0].svg, 'vi').includes('120 cm³'));
  assert.ok(one(why[0].svg, 'block-fa').tip.y < one(why[0].svg, 'block-fa').tail.y, 'F_A points up');

  var f = why[1].svg, water = Array.from(f.matchAll(/<rect class="liquid"([^>]*)\/>/g), function (m) { return num(m[1], 'y'); });
  function floating(svg) {
    var b = centre(svg, 'wood-block'), y0 = water[0], P1 = one(svg, 'wood-p'), F1 = one(svg, 'wood-fa');
    near((b.bottom - y0) / (b.bottom - b.top), 600 / 1000, 1e-9, 'submerged share');
    near(gap(P1.tail, b), 0, 0.01, 'P starts at the centre of the block'); near(F1.tail.x, b.x, 0.01); near(F1.tail.y, (y0 + b.bottom) / 2, 0.01, 'F_A starts at the centre of the submerged part'); near(P1.len, F1.len, 1e-9, 'at rest F_A = P');
    assert.ok(P1.tip.y > P1.tail.y && F1.tip.y < F1.tail.y, 'P down, F_A up');
  }
  floating(f);
  assert.throws(function () { floating(f.replace(/(<rect class="wood-block" x="66" y=")74/, '$164')); }, /submerged share/, 'negative: block 10 px too high');
  assert.throws(function () { floating(f.replace(/(<line class="wood-fa"[^>]*y1=")116/, '$1104')); }, /submerged part/, 'negative: F_A from the block centre');
  var st = centre(f, 'stone-block'), Ps = one(f, 'stone-p'), Fs = one(f, 'stone-fa');
  assert.ok(st.top > water[1], 'stone fully under'); near(gap(Ps.tail, st) + gap(Fs.tail, st), 0, 0.01, 'both forces at the centre'); near(Ps.len / Fs.len, 2, 1e-9);
  assert.match(why[1].alt.vi, /P dài gấp đôi F_A/);

  var c = S.practice.questions[0].figure.svg;
  near(one(c, 'conn-water').len / one(c, 'conn-oil').len, 10000 / 8000, 1e-9);
});

test('p8-buoyancy curriculum: textbook line kept, links cover prerequisites + related, floating at rest is never "F_A > P"', function () {
  var lesson = readLesson(), linked = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  ['p8-fluid-pressure', 'p8-density', 'p8-thermal-expansion'].forEach(function (id) { assert.ok(linked.includes(id)); });
  assert.match(fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, 'lesson.js'), 'utf8').split('\n')[0], /KHTN 8 KNTT · Bài 17/);
  /* every sentence that pairs "nổi" with F_A > P says that the object is fully under; at rest it is F_A = P */
  function state(text) {
    if (/F_A > P/.test(text) && /nổi|float/i.test(text)) { assert.match(text, /chìm hẳn|[Ff]ully (?:submerged|under)/, text); assert.match(text, /F_A = P/, text); }
  }
  var texts = [lesson.steps.why.blocks[0].items[1].text, lesson.steps.why.blocks[1].text, lesson.steps.review.cards.find(function (c) { return c.id === 'p8bu-r4'; }).back].concat(lesson.steps.summary.keyPoints.map(function (k) { return k.text; }));
  texts.forEach(function (t) { state(t.vi); state(t.en); });
  assert.throws(function () { state('Vật nổi khi F_A > P (d_vật < d_lỏng) và chìm khi F_A < P.'); });
  ['vi', 'en'].forEach(function (l) { assert.match(texts[0][l], /F_A > P.*F_A < P.*F_A = P/); assert.match(JSON.stringify(lesson.steps.apply.questions[2].model[l]), /F_A = P/); });
});

test('p8-buoyancy questions: right option in place, results recomputed from the prompts', function () {
  var lesson = readLesson(), M = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  var Q = checkQuestions(lesson, { 'p8bu-chk1': 0, 'p8bu-chk2': 0, 'p8bu-p2': 0, 'p8bu-p3': 0, 'p8bu-a1': 0, 'p8bu-a2': 0 });
  assert.equal(Q['p8bu-p2'].options.length, 4);
  ['vi', 'en'].forEach(function (l) {
    var a = numbersIn(Q['p8bu-p1'].prompt[l]); assert.deepEqual(a, [100, 800, 10]); assert.equal(Q['p8bu-p1'].answer, M.buoyant(a[1] * a[2], a[0]));
    var b = numbersIn(Q['p8bu-p2'].prompt[l]); assert.deepEqual(b, [500, 10000, 350, 10000, 0.0005, 5]);
    assert.equal(M.buoyant(b[1], b[0]), b[5], 'Lan multiplies correctly'); assert.equal(b[0] / 1e6, b[4], 'and converts correctly'); assert.equal(M.buoyant(b[1], b[2]), 3.5); assert.ok(b[2] < b[0]);
    [3.5, 0.00035].forEach(function (x) { assert.ok(numbersIn(Q['p8bu-p2'].explain[l]).includes(x)); assert.ok(numbersIn(Q['p8bu-p2'].options[0].feedback[l]).includes(x)); });
    var c = numbersIn(Q['p8bu-p4'].prompt[l]); assert.deepEqual(c, [3.3, 130, 10000]);
    var F = M.buoyant(c[2], c[1]); near(Q['p8bu-p4'].answer, c[0] - F, 1e-9); assert.ok(numbersIn(Q['p8bu-p4'].explain[l]).includes(F));
    assert.deepEqual(Q['p8bu-p4'].commonErrors.map(function (e) { return e.value; }), [F, Number((c[0] + F).toFixed(3))]);
    Q['p8bu-p4'].commonErrors.forEach(function (e) { assert.ok(numbersIn(e.feedback[l]).includes(e.value)); });
  });
});

/** Plays the tasks as their texts say. */
function play(w, tasks) {
  tasks.forEach(function (t) {
    if (t.id === 'float') { w.click('Nước ngọt'); w.click('Gỗ'); }
    if (t.id === 'sink') w.click('Sắt');
    if (t.id === 'switch') { assert.match(t.text.vi, /dầu ăn rồi sang nước/); w.click('Nhựa'); w.click('Dầu ăn'); w.click('Nước ngọt'); }
  });
}
test('p8-buoyancy widget: real events, each task only when its text is followed, buttons stay and show their state', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['float', 'sink', 'switch']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /Chọn một vật/); assert.doesNotMatch(w.svg(), /class="block"|P = /, 'an empty tank on opening');
  play(w, tasks); assert.deepEqual(w.calls, ['float', 'sink', 'switch']); play(w, tasks); assert.equal(w.calls.length, 3, 'each task is reported once');

  w = mount(); ['300 cm³', 'Dầu ăn', '60 cm³', 'Nước biển'].forEach(function (b) { w.click(b); }); assert.deepEqual(w.calls, [], 'nothing was dropped yet');
  w.click('Gỗ'); assert.deepEqual(w.calls, ['float'], 'one floating object is one task');
  w = mount(); w.click('Nhôm'); assert.deepEqual(w.calls, ['sink']);
  /* plastic in water first, then in oil: not the order of the text; going on to water completes it */
  w = mount(); w.click('Nhựa'); w.click('Dầu ăn'); assert.deepEqual(w.calls, ['float', 'sink']); w.click('Nước biển'); assert.deepEqual(w.calls, ['float', 'sink', 'switch']);
  /* wood in oil, then plastic in water: not the same block */
  w = mount(); w.click('Dầu ăn'); w.click('Gỗ'); w.click('Nước ngọt'); w.click('Nhựa'); assert.deepEqual(w.calls, ['float']);

  checkControls(mount(), function () {});
  var c = mount(); checkControls(c, function () { c.click('Sắt'); c.click('Dầu ăn'); c.click('60 cm³'); });
  assert.deepEqual(c.buttons().filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.getAttribute('data-value'); }).sort(), ['60', 'iron', 'oil']);
  var broken = mount(function (src) { return src.replace(/\bonclick:/g, 'onClick:'); }); play(broken, tasks); assert.deepEqual(broken.calls, [], 'negative: onClick never fires in the app');
});

test('p8-buoyancy widget: picture, numbers and messages agree in every state, decimals written for each language', function () {
  eachState(function (w, o, l, v) {
    var svg = w.svg(), vi = w.says('vi'), en = w.says('en'), M = w.model, D = o && M.OBJECTS[o].D, liq = M.LIQUIDS[l];
    assert.ok(svg.includes('V = ' + v + ' cm³'));
    ['vi', 'en'].forEach(function (g) { var all = w.says(g) + ' ' + svgWords(svg, g); assert.doesNotMatch(all, g === 'vi' ? /\d\.\d/ : /\d,\d/); });
    if (!o) { assert.doesNotMatch(svg, /class="block"/); assert.match(en, /Choose an object/); return; }
    var P1 = M.weight(D, v), full = M.buoyant(liq.d, v), up = D < liq.D, words = svgWords(svg, 'en'), b = byClass(svg, 'block'), top = num(b, 'y'), y0 = num(byClass(svg, 'surface'), 'y1');
    assert.ok(words.includes('P = ' + P1 + ' N')); assert.ok(words.includes('F_A = ' + (up ? P1 : full) + ' N'), 'at rest F_A equals P'); assert.ok(en.includes('F_A = ' + full + ' N')); assert.ok(vi.includes('F_A = ' + String(full).replace('.', ',') + ' N'));
    assert.equal(full > P1, up); near(num(b, 'width') / v, 0.5, 1e-9, 'area grows with V');
    if (up) { near((top + 60 - y0) / 60, D / liq.D, 0.002, 'submerged part'); assert.ok(words.includes('Submerged ' + (D / liq.D * 100 % 1 ? '≈' : '=') + ' ' + Math.round(D / liq.D * 100) + '%')); assert.match(vi, /Vật nổi yên: F_A = P/); assert.match(words, /FLOATS AT REST/); }
    else { assert.ok(top > y0); assert.match(vi, /Vật chìm xuống đáy: P\s>\sF_A/); assert.match(words, /SINKS/); }
  });
});

test('p8-buoyancy reading order: no result, number set or right option was seen before its question', function () {
  var states = [], S = readLesson().steps;
  eachState(function (w) { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  ['vi', 'en'].forEach(function (l) { assert.ok(!plain(S.hook.scenario[l] + svgWords(S.hook.figure.svg, l) + S.hook.figure.alt[l]).includes(plain(S.hook.options[S.hook.answer].text[l]))); });
  checkSeenBefore(readLesson(), states, 'p8bu-p4', 'p8bu-p3');
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 6);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, o, l, v) { checkRule91Svg(w.svg(), 'widget ' + o + ' ' + l + ' ' + v); });
});

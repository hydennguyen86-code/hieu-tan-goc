'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'm8-angle-bisector';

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
function outline(kind, tag) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    var x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    var c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap(function (a, i) { return segment(a, c[(i + 1) % 4]); });
  }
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
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<path|<tspan/, where + ': broken or unmeasured markup');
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
  Array.from(svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)).forEach(function (tok) {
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
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap "' + e.txt + '"');
  }
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\bcm\b/g, ''))), name + ': no vi/en class');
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
  bad(svg(pair(18, 65, 21, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">DE</text>'), /outside bi-svg/);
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
  assert.ok(w.ranges().length && w.ranges().every(function (r) { return (r.attrs['aria-label'] || '').length > 5; }), 'aria-label on every slider');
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
function lengthsIn(s) { return Array.from(new Set(Array.from(plain(s).matchAll(/(?<![\d.])(\d+(?:\.\d+)?) (cm|m)(?![a-z])/g), function (m) { return Number(m[1]); }))); }
function measuresIn(s) { return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)? (?:cm|m)(?![a-z])/g), function (m) { return m[0]; }); }
function numbersIn(s) { return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); }); }
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
/** Lists every question whose result, or whose whole set of given lengths, was already seen earlier. */
function seenBefore(lesson, states) {
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      if (!sc.q || !sc.q.options) return;
      var ans = plain(right(sc.q, lang)), len = /^(\d+(?:\.\d+)?) (cm|m)$/.exec(ans), given = lengthsIn(sc.q.prompt[lang] + ' ' + (sc.q.figure ? svgWords(sc.q.figure.svg, lang) : ''));
      var brace = /(\d+(?:\.\d+)?) (cm|m)\b/.exec(ans), value = len || brace;
      var re = value ? new RegExp('(?<![\\d.])' + value[1].replace('.', '\\.') + '(?:\\.0+)? ' + value[2] + '(?![a-z])') : null;
      var own = plain(sc.q.prompt[lang] + ' ' + (sc.q.figure ? svgWords(sc.q.figure.svg, lang) + ' ' + sc.q.figure.alt[lang] : ''));
      if (re ? re.test(own) : own.includes(ans)) bad.push(lang + ' ' + sc.q.id + ' prints its own answer');
      list.slice(0, i).forEach(function (old) {
        var t = plain(old.text);
        if (re ? re.test(t) : t.includes(ans)) bad.push(lang + ' ' + sc.q.id + ': "' + ans + '" already in ' + old.name);
        /* another question: same lengths in the same unit anywhere in it (prompt, options, explanations); a picture, widget line, chain or callout: the bare numbers are enough */
        var nums = old.q ? measuresIn(old.text) : numbersIn(old.text), mine = old.q ? measuresIn(sc.q.prompt[lang]) : given;
        if (given.length >= 2 && mine.every(function (n) { return nums.includes(n); })) bad.push(lang + ' ' + sc.q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
function checkSeenBefore(lesson, states, lastId) {
  assert.deepEqual(seenBefore(lesson, states), []);
  /* negative cases: a result in a widget line, the data of a question in the callout */
  var q = lesson.steps.practice.questions.find(function (x) { return x.id === lastId; });
  var leak = { vi: 'Kết quả ' + right(q, 'vi'), en: 'Result ' + right(q, 'en') };
  assert.ok(seenBefore(lesson, states.concat([leak])).some(function (m) { return m.includes(lastId) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks[1].text = q.prompt;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(lastId) && /: data /.test(m); }), 'negative: data shown in the callout');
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
/** Angle PVQ in degrees. */
function angleAt(V, P1, Q1) {
  var a = Math.atan2(P1.y - V.y, P1.x - V.x) - Math.atan2(Q1.y - V.y, Q1.x - V.x);
  a = Math.abs(a) * 180 / Math.PI;
  return a > 180 ? 360 - a : a;
}
/** Distance from point p to the line ab. */
function off(p, a, b) { return Math.abs((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x)) / Math.hypot(b.x - a.x, b.y - a.y); }
function gap(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
function polygons(svg) { return tags(svg, 'polygon').map(function (t) { return pts(t).map(P); }); }
function polylines(svg) { return tags(svg, 'polyline').map(function (t) { return pts(t).map(P); }); }
function isTriangle(a, b, c) { return a + b > c && b + c > a && a + c > b; }

/** Every state the pupil can see: 63 slider places (76 to 324) and the three buttons. */
function widgetStates(w, visit) {
  visit();
  for (var x = 76; x <= 324; x += 4) { w.drag(0, x); visit(); }
  ['Đặt tam giác cân', 'AB ngắn hơn AC', 'AB dài hơn AC'].forEach(function (b) { w.click(b); visit(); });
}

test('m8-angle-bisector widget model satisfies DB/DC = AB/AC for any vertex A', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets['m8-angle-bisector/bisector-drag'];
  assert.ok(w && w.model, 'widget and model registered');
  var m = w.model;

  var samples = [
    { x: 100, y: 34 },
    { x: 140, y: 50 },
    { x: 200, y: 34 },
    { x: 290, y: 40 }
  ];
  samples.forEach(function (A) {
    var r = m.bisectorMetrics(A, m.BASE.B, m.BASE.C);
    assert.ok(Math.abs(r.dbOverDc - r.abOverAc) < 1e-9, 'DB/DC === AB/AC at A(' + A.x + ',' + A.y + ')');
    near(angleAt(A, m.BASE.B, r.D), angleAt(A, r.D, m.BASE.C), 1e-9, 'AD bisects angle A');
  });

  var rIso = m.bisectorMetrics({ x: 200, y: 34 }, m.BASE.B, m.BASE.C);
  assert.equal(rIso.isIsosceles, true);
  assert.ok(Math.abs(rIso.D.x - rIso.M.x) < 1e-9);

  var rLeft = m.bisectorMetrics({ x: 100, y: 34 }, m.BASE.B, m.BASE.C);
  assert.equal(rLeft.isIsosceles, false);
  assert.ok(rLeft.db < rLeft.dc && rLeft.D.x < rLeft.M.x);

  assert.deepEqual(Array.from(m.tasksDone({ draggedLeft: false, hitIso: false, draggedRight: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ draggedLeft: true, hitIso: true, draggedRight: true })), ['left', 'iso', 'right']);
});

/** Plays the three tasks exactly as their texts say: by dragging, or with the buttons named in the texts. */
function play(w, tasks, lang, byButton) {
  tasks.forEach(function (t) {
    var name = /"([^"]+)"/.exec(t.text[lang])[1];
    if (t.id === 'iso' || byButton) w.click(name);
    else w.nudge(0, t.id === 'left' ? -1 : 1);
  });
}

test('m8-angle-bisector widget DOM events (click & input) fire ctx.done for all 3 tasks', function () {
  var lesson = readLesson(), tasks = lesson.steps.explore.tasks, ids = tasks.map(function (t) { return t.id; }), w = mount();
  assert.deepEqual(ids, ['left', 'iso', 'right']);
  assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], '0 tasks done before any user interaction');
  assert.ok(w.buttons().every(function (b) { return b.getAttribute('aria-pressed') === 'false'; }), 'no button is pressed on opening');

  ['vi', 'en'].forEach(function (lang) {
    [false, true].forEach(function (byButton) {
      var p = mount(); play(p, tasks, lang, byButton);
      assert.deepEqual(p.calls, ids, lang + (byButton ? ' buttons' : ' drag, one step each'));
      play(p, tasks, lang, byButton);
      assert.deepEqual(p.calls, ids, 'each task reported once');
    });
  });

  /* not what the text says: no tick */
  var n = mount(); n.nudge(0, 1); assert.deepEqual(n.calls, [], 'moving right while AB is still shorter than AC');
  n = mount(); n.drag(0, 200); assert.deepEqual(n.calls, [], 'passing the middle is not pressing the isosceles button');
  n = mount(); n.drag(0, 300); n.calls.length = 0; n.drag(0, 280); assert.deepEqual(n.calls, [], 'moving left while AB is still longer than AC');

  /* messages follow the figure, pressed state follows the place of A */
  w.click('AB dài hơn AC'); assert.match(w.says('vi'), /D lệch về phía C \(DB > DC\)/); assert.match(w.says('en'), /D is closer to C \(DB > DC\)/);
  w.click('AB shorter than AC'); assert.match(w.says('vi'), /D lệch về phía B \(DB < DC\)/);
  var iso = w.click('Set isosceles'); assert.match(w.says('vi'), /AB \/ AC = 1,00 · DB \/ DC = 1,00.*D trùng trung điểm M/);
  assert.equal(iso.getAttribute('aria-pressed'), 'true');
  w.nudge(0, 1); assert.equal(iso.getAttribute('aria-pressed'), 'false');

  /* in every state: the two ratios shown are equal, they never contradict the message, and the drawn AD bisects the drawn angle A */
  widgetStates(w, function () {
    var s = w.says('vi'), r = /AB \/ AC = (\d,\d\d) · DB \/ DC = (\d,\d\d)/.exec(s), q = Number(r[1].replace(',', '.')), svg = w.svg();
    assert.equal(r[1], r[2]);
    assert.ok(/DB < DC/.test(s) ? q < 1 : /DB > DC/.test(s) ? q > 1 : q === 1, s);
    checkBisector(svg, polygons(svg)[0], lineEnds(svg)[0], polylines(svg));
  });

  checkControls(mount(), function () {});
  var c = mount(); checkControls(c, function () { c.nudge(0, -1); c.nudge(0, -1); c.click('AB dài hơn AC'); c.nudge(0, 1); });

  /* negative: onClick / onInput never fire in the app */
  [[/\boninput:/g, 'onInput:'], [/\bonclick:/g, 'onClick:']].forEach(function (x) {
    var broken = mount(function (src) { return src.replace(x[0], x[1]); });
    play(broken, tasks, 'vi', false);
    assert.ok(broken.calls.length < 3, x[1] + ' must fail the play-through');
  });
});

/** T = [A, B, C], ad = drawn bisector, marks = [arc BAD, tick, arc DAC, tick]: all read from the SVG. */
function checkBisector(svg, T, ad, marks) {
  near(gap(ad[0], T[0]), 0, 0.01, 'AD starts at A');
  near(off(ad[1], T[1], T[2]), 0, 0.1, 'D on BC');
  assert.ok(ad[1].x > T[1].x && ad[1].x < T[2].x, 'D between B and C');
  near(angleAt(T[0], T[1], ad[1]), angleAt(T[0], ad[1], T[2]), 0.3, 'AD bisects angle A');
  near(gap(ad[1], T[1]) / gap(ad[1], T[2]), gap(T[0], T[1]) / gap(T[0], T[2]), 0.01, 'DB/DC = AB/AC');
  if (!marks) return;
  assert.equal(marks.length, 4, 'two arcs with one tick each');
  [[marks[0], T[1], ad[1]], [marks[2], ad[1], T[2]]].forEach(function (m) {
    near(off(m[0][0], T[0], m[1]), 0, 0.3, 'arc starts on its side'); near(off(m[0][m[0].length - 1], T[0], m[2]), 0, 0.3, 'arc ends on its side');
  });
  near(gap(marks[0][0], T[0]), gap(marks[2][0], T[0]), 0.2, 'equal radii');
}

test('m8-angle-bisector figures: lengths, bisected angles, D, M, E measured in the SVG', function () {
  var lesson = readLesson(), why = lesson.steps.why.blocks[0].items, Q = questions(lesson), hook = lesson.steps.hook.figure.svg;
  assert.equal(lesson.version, 2, 'upgraded to v2');
  why.forEach(function (item, idx) { assert.notEqual(hook, item.svg, 'hook figure must differ from why item ' + idx); });

  /* hook: 7, 14, 15 m at one scale, D 5 m from B */
  var H = polygons(hook)[0], ad = lineEnds(hook)[0], g = lengthsIn(lesson.steps.hook.scenario.vi), px = gap(H[1], H[2]) / g[2];
  assert.deepEqual(g, [7, 14, 15]);
  near(gap(H[0], H[1]) / px, g[0], 0.02, 'hook AB'); near(gap(H[0], H[2]) / px, g[1], 0.02, 'hook AC'); near(gap(ad[1], H[1]) / px, 5, 0.02, 'hook DB');
  checkBisector(hook, H, ad, polylines(hook));

  checkBisector(why[0].svg, polygons(why[0].svg)[0], lineEnds(why[0].svg)[0], polylines(why[0].svg));

  /* proof: E on ray CA beyond A, AE = AB, BE // AD */
  var pr = why[1].svg, T = polygons(pr)[0], l = lineEnds(pr), E = l[0][1];
  checkBisector(pr, T, l[2], polylines(pr));
  near(off(E, T[2], T[0]), 0, 0.2, 'E on line CA'); assert.ok(gap(E, T[2]) > gap(T[0], T[2]), 'E beyond A');
  near(gap(T[0], E), gap(T[0], T[1]), 0.2, 'AE = AB'); near(gap(l[1][0], T[1]) + gap(l[1][1], E), 0, 0.01, 'line BE');
  near(angleAt({ x: 0, y: 0 }, { x: T[1].x - E.x, y: T[1].y - E.y }, { x: l[2][1].x - T[0].x, y: l[2][1].y - T[0].y }), 0, 0.3, 'BE // AD');

  /* scalene and isosceles pairs: chain 3 and summary; B and C are named */
  [why[2].svg, lesson.steps.summary.figure.svg].forEach(function (svg, k) {
    var t = polygons(svg), ends = lineEnds(svg), ap = function (tri) { return ends.find(function (s) { return gap(s[0], tri[0]) < 0.01; }); }, pl = polylines(svg);
    checkBisector(svg, t[0], ap(t[0]), pl.slice(0, 4)); checkBisector(svg, t[1], ap(t[1]), pl.slice(4));
    near(gap(t[1][0], t[1][1]), gap(t[1][0], t[1][2]), 0.01, 'right triangle is isosceles'); near(ap(t[1])[1].x, (t[1][1].x + t[1][2].x) / 2, 0.01, 'D is the midpoint');
    assert.ok(gap(t[0][0], t[0][2]) > 1.1 * gap(t[0][0], t[0][1]), 'left triangle is scalene');
    ['A', 'B', 'C'].forEach(function (c) { assert.equal(svgWords(svg, 'vi').split(' · ').filter(function (s) { return s === c; }).length, 2, c + ' named in both triangles of figure ' + k); });
  });
  var trap = tags(why[2].svg, 'circle'), tt = polygons(why[2].svg)[0];
  near(num(trap[1], 'cx'), (tt[1].x + tt[2].x) / 2, 0.01, 'M is the midpoint');

  /* p6: 10, 14, 12 cm at one scale, AD bisects, AM is the median, DM = 1 cm */
  var q = Q['m8ab-p6'], f = q.figure.svg, C = polygons(f)[0], s = lineEnds(f), n = lengthsIn(q.prompt.vi), u = gap(C[1], C[2]) / n[2];
  assert.deepEqual(n, [10, 14, 12]);
  near(gap(C[0], C[1]) / u, n[0], 0.02, 'p6 AB'); near(gap(C[0], C[2]) / u, n[1], 0.02, 'p6 AC');
  checkBisector(f, C, s[0]); near(gap(s[1][0], C[0]), 0, 0.01); near(s[1][1].x, (C[1].x + C[2].x) / 2, 0.01, 'M is the midpoint'); near(gap(s[0][1], s[1][1]) / u, 1, 0.02, 'DM');
  assert.doesNotMatch(svgWords(f, 'vi') + q.prompt.vi + q.prompt.en + q.figure.alt.vi + q.figure.alt.en, /AB = AC|≡|1 cm(?! )/, 'the figure and stem do not give the answer away');

  /* negative: the old summary figure had D 1.8 px too far right */
  assert.throws(function () { var o = lesson.steps.summary.figure.svg.replace('x2="93.6"', 'x2="95.4"'); checkBisector(o, polygons(o)[0], lineEnds(o)[0]); }, /bisects/);
});

test('m8-angle-bisector questions: places, triangles exist, every answer and trap recomputed from the prompt', function () {
  var lesson = readLesson();
  var Q = checkQuestions(lesson, { 'm8ab-c1': 0, 'm8ab-p1': 0, 'm8ab-p2': 0, 'm8ab-p3': 0, 'm8ab-p4': 0, 'm8ab-p5': 0, 'm8ab-p6': 0, 'm8ab-a1': 0, 'm8ab-a2': 1 });
  function given(id) { return lengthsIn(Q[id].prompt.vi); }
  function opts(id) { return Q[id].options.map(function (o) { return lengthsIn(o.text.vi)[0]; }); }
  function db(ab, ac, bc) { assert.ok(isTriangle(ab, ac, bc), 'triangle ' + [ab, ac, bc]); return bc * ab / (ab + ac); }
  function same(id, list) { opts(id).forEach(function (v, i) { near(v, list[i], 1e-9, id + ' option ' + i); }); }
  var g, S = lesson.steps, h = lengthsIn(S.hook.scenario.vi);

  near(db(h[0], h[1], h[2]), 5, 1e-9, 'hook DB'); assert.match(S.hook.options[S.hook.answer].text.vi, /^DB = 5 m và DC = 10 m$/);

  g = given('m8ab-c1'); near(g[0] / g[1], 1.6, 1e-9); near(g[0] - g[1], 2.4, 1e-9);
  assert.match(right(Q['m8ab-c1'], 'vi'), /^AB dài gấp 1,6 lần AC$/); assert.match(right(Q['m8ab-c1'], 'en'), /^AB is 1\.6 times as long as AC$/); near(11.2 / 7, 1.6, 1e-9); near(11.2 - 7, 4.2, 1e-9);

  g = given('m8ab-p1'); assert.deepEqual(g, [8, 12, 4]); same('m8ab-p1', [g[2] * g[1] / g[0], g[2] + g[1] - g[0], g[2]]); assert.equal(opts('m8ab-p1')[0], 6);

  g = given('m8ab-p2'); near(db(g[0], g[1], g[2]), 9, 1e-9, 'p2 true DB'); near(g[2] * g[0] / g[1], g[3], 1e-9, 'Huy takes 3/4 of BC'); near(g[2] - 9, 12, 1e-9);

  g = given('m8ab-p3'); same('m8ab-p3', [db(g[0], g[1], g[2]), g[2] / 2, g[2] - db(g[0], g[1], g[2])]); assert.equal(opts('m8ab-p3')[0], 3);

  g = given('m8ab-p4'); assert.deepEqual(g, [14, 18, 22]); near(db(g[0], g[0], g[1]) - db(g[0], g[2], g[1]), opts('m8ab-p4')[0], 1e-9, 'p4 shift'); assert.match(right(Q['m8ab-p4'], 'vi'), /gần B/);

  g = given('m8ab-p5'); assert.deepEqual(g, [12, 15, 8, 10]); near(g[2] / g[3], g[0] / g[1], 1e-9, 'p5 converse ratio'); near(db(g[0], g[1], g[2] + g[3]), g[2], 1e-9);
  assert.match(Q['m8ab-p5'].prompt.vi, /D nằm giữa B và C/); assert.match(Q['m8ab-p5'].prompt.en, /D lies between B and C/);

  g = given('m8ab-p6'); var d = db(g[0], g[1], g[2]); same('m8ab-p6', [g[2] / 2 - d, 0, g[2] - 2 * d]); assert.equal(opts('m8ab-p6')[0], 1);

  g = given('m8ab-a1'); var bc = g[0] - g[1] - g[2]; same('m8ab-a1', [db(g[1], g[2], bc), bc / 2, bc - db(g[1], g[2], bc)]); assert.equal(opts('m8ab-a1')[0], 20);
  g = given('m8ab-a2'); var dc = g[2] * g[1] / g[0]; same('m8ab-a2', [dc, g[2] + dc, 2 * g[2]]); assert.equal(opts('m8ab-a2')[1], 16); near(db(g[0], g[1], 16), g[2], 1e-9);
  g = given('m8ab-a3'); near(db(g[0], g[1], g[2]), 8, 1e-9, 'a3 DB'); assert.match(Q['m8ab-a3'].model.vi, /DB = 22 × 4 : 11 = 8 cm, DC = 14 cm/); assert.match(Q['m8ab-a3'].model.vi, /D nằm giữa B, C/);

  /* the converse is taught (with D between B and C) before p5 uses it, and with other numbers */
  var note = S.why.blocks[1].text;
  assert.match(note.vi, /Chiều đảo: D nằm giữa B và C/); assert.match(note.en, /Converse: if D is between B and C/); near(2 / 5, 4 / 10, 1e-9); assert.ok(isTriangle(4, 10, 2 + 5));
  assert.ok(wordCount(note.vi) <= 45 && wordCount(note.en) <= 45);
  assert.match(S.why.blocks[0].items[0].text.vi, /D thuộc BC/); assert.match(S.why.blocks[0].items[0].text.en, /D on BC/);

  var p6 = Q['m8ab-p6'];
  assert.ok(p6 && p6.kind === 'connect' && p6.figure && p6.figure.svg);
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  var linkIds = S.summary.links.map(function (l) { return l.lesson; });
  assert.ok(linkIds.indexOf('m8-thales') !== -1 && linkIds.indexOf('m7-triangle-medians-bisectors') !== -1);
});

test('m8-angle-bisector: no result, set of data or side ratio was already seen before its question', function () {
  var lesson = readLesson(), w = mount(), states = [], Q = questions(lesson);
  widgetStates(w, function () { states.push({ vi: w.says('vi'), en: w.says('en') }); });
  assert.equal(states.length, 1 + 63 + 3);
  checkSeenBefore(lesson, states, 'm8ab-p6');

  /* each question works with its own ratio AB : AC, different from the hook and the callout */
  function ratio(a, b) { return Math.min(a, b) / Math.max(a, b); }
  function lens(id) { return lengthsIn(Q[id].prompt.vi); }
  var h = lengthsIn(lesson.steps.hook.scenario.vi), all = [ratio(h[0], h[1]), 2 / 5];
  ['m8ab-c1', 'm8ab-p1', 'm8ab-p2', 'm8ab-p3', 'm8ab-p5', 'm8ab-p6', 'm8ab-a2', 'm8ab-a3'].forEach(function (id) { all.push(ratio(lens(id)[0], lens(id)[1])); });
  all.push(ratio(lens('m8ab-p4')[0], lens('m8ab-p4')[2]), ratio(lens('m8ab-a1')[1], lens('m8ab-a1')[2]));
  assert.equal(all.length, 12);
  assert.equal(new Set(all.map(function (r) { return r.toFixed(6); })).size, 12, 'ratios ' + all.map(function (r) { return r.toFixed(3); }).join(' '));
});

test('m8-angle-bisector Rule 91: every figure, every widget state, negative self-tests', function () {
  var svgs = allSvgs(readLesson().steps);
  assert.ok(svgs.length >= 8, 'lesson has SVGs');
  svgs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  var w = mount();
  widgetStates(w, function () { checkRule91Svg(w.svg(), 'widget ' + w.says('vi')); });
  rule91Negatives();
});

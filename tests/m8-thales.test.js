'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'm8-thales';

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
    assert.equal(b.getAttribute('aria-pressed') === 'true', / is-active/.test(b.className));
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

/** Every state the pupil can see: 11 slider places, kept parallel or tilted from any place. */
function widgetStates(w, visit) {
  var v, u;
  visit();
  for (v = 25; v <= 75; v += 5) { w.drag(0, v); visit(); }
  for (u = 25; u <= 75; u += 5) {
    w.click('Giữ DE // BC'); w.drag(0, u); w.click('Làm nghiêng DE'); visit();
    for (v = 25; v <= 75; v += 5) { w.drag(0, v); visit(); }
  }
}

test('m8-thales widget model computes exact ratios and detects parallel vs tilted cuts', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets['m8-thales/thales-slider'];
  assert.ok(w && w.model, 'widget and model registered');
  var m = w.model;

  /* Parallel cut at t = 0.4: all corresponding ratios equal 0.4, AD/DB = AE/EC = 2/3 */
  var rPar = m.ratios(m.TRI.A, m.TRI.B, m.TRI.C, 0.4);
  assert.equal(rPar.parallel, true);
  assert.ok(Math.abs(rPar.adOverAb - 0.4) < 1e-9);
  assert.ok(Math.abs(rPar.aeOverAc - 0.4) < 1e-9);
  assert.ok(Math.abs(rPar.deOverBc - 0.4) < 1e-9);
  assert.ok(Math.abs(rPar.adOverDb - (2 / 3)) < 1e-9);
  assert.ok(Math.abs(rPar.aeOverEc - (2 / 3)) < 1e-9);

  /* Tilted cut t1 = 0.4, t2 = 0.65: not parallel and ratios differ */
  var rTilt = m.ratios(m.TRI.A, m.TRI.B, m.TRI.C, 0.4, 0.65);
  assert.equal(rTilt.parallel, false);
  assert.ok(Math.abs(rTilt.adOverAb - rTilt.aeOverAc) > 0.2);
  assert.ok(Math.abs(rTilt.adOverDb - rTilt.aeOverEc) > 0.5);

  /* tasksDone */
  assert.deepEqual(Array.from(m.tasksDone({ slid: false, tilted: false, hitForty: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ slid: true, tilted: true, hitForty: true })), ['slide', 'tilt', 'ratio']);
});

/** Plays the three tasks exactly as their texts say, with real input and click events. */
function play(w, tasks) {
  w.nudge(0, -1);                                                                 // slide: move D while DE // BC
  var goal = /0,(\d\d)/.exec(tasks[1].text.vi)[1];
  w.drag(0, Number(goal));                                                        // ratio: AD/AB = 0,40
  w.click(/"([^"]+)"/.exec(tasks[2].text.vi)[1]);                                 // tilt: the button named in the task
}

test('m8-thales widget: real events, each task as its text says, controls stay in place', function () {
  var lesson = readLesson(), tasks = lesson.steps.explore.tasks, w = mount();
  assert.deepEqual(w.calls, [], 'nothing is done on opening');
  assert.match(w.says('vi'), /AD \/ AB = 0,50/);
  w.nudge(0, 1); assert.deepEqual(w.calls, ['slide']);
  w.drag(0, 40); assert.deepEqual(w.calls, ['slide', 'ratio']);
  assert.match(w.says('vi'), /AD \/ AB = 0,40.*DE \/ BC = 0,40/);
  assert.match(w.says('en'), /AD \/ AB = 0\.40.*DE \/ BC = 0\.40/);
  var tilt = w.click('Tilt DE');
  assert.deepEqual(w.calls, ['slide', 'ratio', 'tilt']);
  assert.equal(tilt.getAttribute('aria-pressed'), 'true');
  assert.match(w.says('vi'), /không song song/);
  w.click('Keep DE // BC');
  assert.equal(tilt.getAttribute('aria-pressed'), 'false');
  w.drag(0, 60); w.drag(0, 40); w.click('Làm nghiêng DE');
  assert.deepEqual(w.calls, ['slide', 'ratio', 'tilt'], 'each task is reported once');

  var p = mount(); play(p, tasks);
  assert.deepEqual(p.calls.slice().sort(), tasks.map(function (t) { return t.id; }).sort());
  assert.ok(tasks.every(function (t) { return t.auto === true; }));
  var c = mount();
  checkControls(c, function () { c.nudge(0, -1); c.nudge(0, -1); c.click('Làm nghiêng DE'); c.nudge(0, 1); });

  /* dragging while DE is tilted, then "Keep", ticks only the tilt task */
  var s = mount();
  s.click('Làm nghiêng DE'); s.drag(0, 40); s.click('Giữ DE // BC');
  assert.deepEqual(s.calls, ['tilt']);

  /* negative: onClick / onInput never fire in the app */
  [[/\boninput:/g, 'onInput:'], [/\bonclick:/g, 'onClick:']].forEach(function (n) {
    var broken = mount(function (src) { return src.replace(n[0], n[1]); });
    play(broken, tasks);
    assert.ok(broken.calls.length < 3, n[1] + ' must fail the play-through');
  });
});

test('m8-thales figures: to scale, parallel lines parallel, canal away from A, B, D, E', function () {
  var KL = load({ lessons: [ID] }).KL, lesson = readLesson(), m = KL.widgets['m8-thales/thales-slider'].model;
  var why = lesson.steps.why.blocks, Q = questions(lesson);
  assert.equal(lesson.version, 2, 'lesson bumped to version 2');
  why[0].items.forEach(function (item, idx) { assert.notEqual(lesson.steps.hook.figure.svg, item.svg, 'hook figure must differ from why item ' + idx); });

  /* a triangle figure: first unfilled/filled polygon is A,B,C (after the canal), the first lines are the cuts */
  function tri(svg, i) { return pts(tags(svg, 'polygon')[i]).map(P); }
  function cut(svg, T, t, line, tol) {
    var r = m.ratios(T[0], T[1], T[2], t), l = lineEnds(svg)[line];
    near(l[0].x, r.D.x, tol); near(l[0].y, r.D.y, tol); near(l[1].x, r.E.x, tol); near(l[1].y, r.E.y, tol);
    assert.ok(m.isParallel(l[0], l[1], T[1], T[2]), 'cut // base');
    return l;
  }

  /* hook: every labelled length drawn at the same scale */
  var hook = lesson.steps.hook.figure.svg, H = tri(hook, 1), g = lengthsIn(lesson.steps.hook.scenario.vi), ec = g[2] * g[1] / g[0];
  assert.deepEqual(g, [8, 12, 10]);
  var de = cut(hook, H, g[0] / (g[0] + g[1]), 0, 0.1), px = m.dist(H[0], H[1]) / (g[0] + g[1]);
  [[H[0], de[0], g[0]], [de[0], H[1], g[1]], [H[0], de[1], g[2]], [de[1], H[2], ec]].forEach(function (s) { near(m.dist(s[0], s[1]) / px, s[2], 0.05, 'hook length'); });
  var canal = pts(tags(hook, 'polygon')[0]).map(P);
  /* the band is an oblique strip: left bank = side 3-0, right bank = side 1-2 */
  function side(p, a, b) { return Math.sign((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x)); }
  var inside = side({ x: (canal[0].x + canal[2].x) / 2, y: (canal[0].y + canal[2].y) / 2 }, canal[0], canal[3]);
  [H[0], H[1], de[0], de[1]].forEach(function (p) { assert.equal(side(p, canal[0], canal[3]), -inside, 'A, B, D, E on the near bank'); });
  assert.equal(side(H[2], canal[1], canal[2]), -side({ x: (canal[0].x + canal[2].x) / 2, y: (canal[0].y + canal[2].y) / 2 }, canal[1], canal[2]), 'C on the far bank');

  /* chain 1: bars at one scale */
  var bars = lineEnds(why[0].items[0].svg).map(function (l) { return m.dist(l[0], l[1]); });
  [4, 10, 2, 5].forEach(function (cm, i) { near(bars[i] / 14, cm, 1e-9); assert.ok(svgWords(why[0].items[0].svg, 'en').includes('= ' + cm + ' cm')); });
  /* chain 2 and 3 */
  cut(why[0].items[1].svg, tri(why[0].items[1].svg, 0), 1 / 3, 0, 0.1);
  var cv = why[0].items[2].svg, CT = tri(cv, 0), MN = cut(cv, CT, 0.4, 0, 0.1), MK = lineEnds(cv)[1];
  near(m.dist(MK[1], m.pointOn(CT[0], CT[2], 0.7)), 0, 0.1); assert.deepEqual(MK[0], MN[0]);
  assert.equal(m.isParallel(MK[0], MK[1], CT[1], CT[2]), false, 'MK is not parallel');
  /* check */
  cut(Q['m8th-c1'].figure.svg, tri(Q['m8th-c1'].figure.svg, 0), 0.4, 0, 0.1);

  /* p1: 3, 9, 4 and x at one scale */
  var f1 = Q['m8th-p1'].figure.svg, T1 = tri(f1, 0), g1 = lengthsIn(Q['m8th-p1'].prompt.vi), x = g1[1] * g1[2] / g1[0];
  var d1 = cut(f1, T1, g1[0] / (g1[0] + g1[1]), 0, 0.1), k = m.dist(T1[0], T1[1]) / (g1[0] + g1[1]);
  [[T1[0], d1[0], g1[0]], [d1[0], T1[1], g1[1]], [T1[0], d1[1], g1[2]], [d1[1], T1[2], x]].forEach(function (s) { near(m.dist(s[0], s[1]) / k, s[2], 0.05, 'p1 length'); });

  /* p6: parallelogram, PQ // BC, O on AC and PQ, AB = 10 and AC = 20 at one scale */
  var f6 = Q['m8th-p6'].figure.svg, q = tri(f6, 0), l6 = lineEnds(f6), pq = l6[1], dot = tags(f6, 'circle')[0], O = { x: num(dot, 'cx'), y: num(dot, 'cy') };
  near(q[1].x - q[0].x, q[2].x - q[3].x, 1e-6); near(q[1].y - q[0].y, q[2].y - q[3].y, 1e-6);
  near(m.dist(l6[0][0], q[0]) + m.dist(l6[0][1], q[2]), 0, 1e-6, 'diagonal AC');
  assert.ok(m.isParallel(pq[0], pq[1], q[1], q[2]), 'PQ // BC');
  near(m.dist(O, m.pointOn(q[0], q[2], 0.4)), 0, 0.1); near(m.dist(O, m.pointOn(pq[0], pq[1], (O.y - pq[0].y) / (pq[1].y - pq[0].y))), 0, 0.1);
  near(m.dist(q[0], pq[0]) / 13, 4, 0.02); near(m.dist(pq[0], q[1]) / 13, 6, 0.02); near(m.dist(q[0], q[2]) / 13, 20, 0.02);
});

test('m8-thales questions: places, every answer and trap recomputed from the prompt, conditions stated', function () {
  var lesson = readLesson();
  var Q = checkQuestions(lesson, { 'm8th-c1': 1, 'm8th-p1': 1, 'm8th-p2': 1, 'm8th-p3': 0, 'm8th-p4': 0, 'm8th-p5': 0, 'm8th-p6': 0, 'm8th-a1': 1, 'm8th-a2': 0 });
  function given(id) { return lengthsIn(Q[id].prompt.vi); }
  function opts(id) { return Q[id].options.map(function (o) { return lengthsIn(o.text.vi)[0]; }); }
  var g;

  assert.equal(10 * 12 / 8, 15, 'hook EC = 15 m');
  assert.match(lesson.steps.hook.options[lesson.steps.hook.answer].text.vi, /^15 m/);
  g = given('m8th-p1'); assert.deepEqual(opts('m8th-p1'), [g[2] + (g[1] - g[0]), g[2] * g[1] / g[0], g[2] + g[2] * g[1] / g[0]]); assert.equal(opts('m8th-p1')[1], 12);

  /* p2: DE // BC is NOT given (that is the error); 21 cm is only right with it */
  ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(Q['m8th-p2'].prompt[l], /\/\/|song song|parallel/); assert.match(right(Q['m8th-p2'], l), /DE.*(BC)/); });
  assert.deepEqual(given('m8th-p2'), [3, 7, 9, 21]); assert.equal(9 * 7 / 3, 21, 'm8th-p2 EC = 21 only if DE // BC');

  g = given('m8th-p3'); assert.equal(g[0] * g[3], g[1] * g[2], 'm8th-p3 converse: equal ratios'); assert.equal(g[0] / g[1], 5 / 7); assert.equal(g[2] / g[3], 5 / 7);

  g = given('m8th-p4'); assert.deepEqual(g, [10, 40, 5, 7]);
  assert.deepEqual(opts('m8th-p4'), [g[1] * g[3] / g[0], g[1] * g[2] / g[0] + (g[3] - g[2]), g[1] * g[2] / g[0]]); assert.equal(opts('m8th-p4')[0], 28);

  g = given('m8th-p5'); assert.deepEqual(opts('m8th-p5'), [g[2] * g[0] / g[1], g[2] * g[0] / (g[1] - g[0]), g[2] * (g[1] - g[0]) / g[1]]); assert.equal(opts('m8th-p5')[0], 6);
  g = given('m8th-p6'); assert.deepEqual(opts('m8th-p6'), [g[2] * g[0] / (g[0] + g[1]), g[2] * g[1] / (g[0] + g[1]), g[0] + g[1]]); assert.equal(opts('m8th-p6')[0], 8);
  g = given('m8th-a1'); assert.deepEqual(opts('m8th-a1'), [g[2] * g[1] / g[0], g[2] * (g[0] + g[1]) / g[0], g[0] + g[1]]); assert.equal(opts('m8th-a1')[1], 25);
  g = given('m8th-a2'); assert.deepEqual(opts('m8th-a2'), [g[1] * (g[0] - g[2]) / g[0], g[1] * g[2] / g[0], g[1] / 2]); assert.equal(opts('m8th-a2')[0], 180);
  assert.doesNotMatch(Q['m8th-a2'].prompt.vi + Q['m8th-a2'].prompt.en, /180/);

  /* c1: random triangles, exactly one proportion holds */
  var PQ = 7, PR = 11, t = 0.3, v = { PS: t * PQ, SQ: (1 - t) * PQ, PQ: PQ, PT: t * PR, TR: (1 - t) * PR, PR: PR };
  assert.deepEqual(Q['m8th-c1'].options.map(function (o) {
    var s = o.text.vi.match(/[A-Z]{2}/g).map(function (n) { return v[n]; });
    return Math.abs(s[0] / s[1] - s[2] / s[3]) < 1e-9;
  }), [false, true, false]);

  /* the points lie on the sides: said in every stem that uses Thales, in the chain, key points and cards */
  ['m8th-c1', 'm8th-p1', 'm8th-p2', 'm8th-p3', 'm8th-p4', 'm8th-p5', 'm8th-p6', 'm8th-a1', 'm8th-a2'].forEach(function (id) {
    assert.equal((Q[id].prompt.vi.match(/[A-Z] thuộc [A-Z]{2}/g) || []).length, 2, id + ' VI states where the points lie');
    assert.ok((Q[id].prompt.en.match(/[A-Z] (is )?on (side )?[A-Z]{2}/g) || []).length >= 2, id + ' EN states where the points lie');
  });
  var chain = lesson.steps.why.blocks[0].items, cards = lesson.steps.review.cards;
  [chain[1].text.vi, chain[2].text.vi, cards[3].back.vi, cards[4].back.vi].forEach(function (s) { assert.match(s, /M thuộc AB, N thuộc AC/); });
  lesson.steps.summary.keyPoints.slice(1).forEach(function (k) { assert.match(k.text.vi, /M ∈ AB, N ∈ AC/); assert.ok(wordCount(k.text.vi) <= 14 && wordCount(k.text.en) <= 14); });

  var p6 = Q['m8th-p6'];
  assert.ok(p6 && p6.kind === 'connect' && p6.figure && p6.figure.svg);
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  var linkIds = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(linkIds.indexOf('m8-parallelogram') !== -1 && linkIds.indexOf('m7-proportion') !== -1);

  /* safety: dry ground away from the water; an adult sets the ladder */
  assert.match(lesson.steps.hook.scenario.vi, /cách xa mép nước/); assert.match(Q['m8th-a1'].prompt.vi, /cách xa mép nước/);
  assert.match(Q['m8th-a3'].prompt.vi, /người lớn/); assert.match(Q['m8th-a3'].model.vi, /người lớn/);
});

test('m8-thales: no result and no set of data was already seen before its question', function () {
  var lesson = readLesson(), w = mount(), states = [];
  widgetStates(w, function () { states.push({ vi: w.says('vi'), en: w.says('en') }); });
  assert.ok(states.length > 100);
  checkSeenBefore(lesson, states, 'm8th-p6');
});

test('m8-thales Rule 91: every figure, every widget state, negative self-tests', function () {
  var svgs = allSvgs(readLesson().steps);
  assert.ok(svgs.length >= 8, 'lesson has SVGs');
  svgs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  var w = mount();
  widgetStates(w, function () { checkRule91Svg(w.svg(), 'widget ' + w.says('vi')); });
  rule91Negatives();
});

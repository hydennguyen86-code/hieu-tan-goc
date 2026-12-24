'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'm8-midline';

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

/** Every state the pupil can see: 43 x 21 places of A, without and with the median. */
function widgetStates(w, visit) {
  [false, true].forEach(function (on) {
    if (on) w.click('Hiện thêm trung tuyến AM');
    for (var x = 74; x <= 326; x += 6) {
      w.drag(0, x);
      for (var y = 24; y <= 104; y += 4) { w.drag(1, y); visit(); }
    }
  });
}

test('m8-midline widget model keeps DE // BC and DE = 1/2 BC for any vertex A', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets['m8-midline/midline-drag'];
  assert.ok(w && w.model, 'widget and model registered');
  var m = w.model;

  var testVertices = [
    { x: 164, y: 32 },
    { x: 80, y: 24 },
    { x: 310, y: 96 },
    { x: 200, y: 60 }
  ];
  testVertices.forEach(function (A) {
    var r = m.midlineMetrics(A, m.BASE.B, m.BASE.C);
    assert.equal(r.parallel, true, 'DE // BC at A(' + A.x + ',' + A.y + ')');
    assert.ok(Math.abs(r.ratio - 0.5) < 1e-9, 'DE / BC === 0.5');
    assert.ok(Math.abs(r.de * 2 - r.bc) < 1e-6);
  });

  /* Median AM changes length when vertex A moves up/down, unlike DE */
  var rHigh = m.midlineMetrics({ x: 200, y: 24 }, m.BASE.B, m.BASE.C);
  var rLow = m.midlineMetrics({ x: 200, y: 100 }, m.BASE.B, m.BASE.C);
  assert.ok(Math.abs(rHigh.de - rLow.de) < 1e-9, 'DE stays constant when BC is fixed');
  assert.ok(rHigh.am > rLow.am + 50, 'median AM depends on height of A');

  assert.deepEqual(Array.from(m.tasksDone({ movedX: false, movedY: false, comparedMedian: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ movedX: true, movedY: true, comparedMedian: true })), ['move-x', 'move-y', 'median']);
});

/** Plays the three tasks exactly as their texts say, one slider step at a time. */
function play(w, tasks) {
  w.nudge(0, -1);                                       // move-x: A left or right
  w.nudge(1, 1);                                        // move-y: raise or lower A
  w.click(/"([^"]+)"/.exec(tasks[2].text.vi)[1]);       // median: the button named in the task
}

test('m8-midline widget: real events, each task as its text says, controls stay in place', function () {
  var lesson = readLesson(), tasks = lesson.steps.explore.tasks, w = mount();
  assert.deepEqual(w.calls, [], 'nothing is done on opening');
  assert.match(w.says('vi'), /DE = 5,0 cm · BC = 10,0 cm · DE \/ BC = 0,50/);
  assert.match(w.says('en'), /DE = 5\.0 cm · BC = 10\.0 cm · DE \/ BC = 0\.50/);
  w.nudge(0, 1); assert.deepEqual(w.calls, ['move-x'], 'one step is enough');
  w.nudge(1, -1); assert.deepEqual(w.calls, ['move-x', 'move-y'], 'one step is enough');
  var b = w.click('Show median AM');
  assert.deepEqual(w.calls, ['move-x', 'move-y', 'median']);
  assert.equal(b.getAttribute('aria-pressed'), 'true');
  assert.match(w.says('vi'), /AM = \d,\d cm/);
  b.dispatch('click');
  assert.equal(b.getAttribute('aria-pressed'), 'false');
  assert.doesNotMatch(w.says('vi'), /AM/);
  b.dispatch('click'); w.nudge(0, -5); w.nudge(1, 5);
  assert.deepEqual(w.calls, ['move-x', 'move-y', 'median'], 'each task is reported once');

  var p = mount(); play(p, tasks);
  assert.deepEqual(p.calls, tasks.map(function (t) { return t.id; }));
  assert.ok(tasks.every(function (t) { return t.auto === true; }));
  var c = mount();
  checkControls(c, function () { c.nudge(0, -1); c.nudge(0, -1); c.nudge(1, 1); c.click('Hiện thêm trung tuyến AM'); c.nudge(1, 1); });

  /* negative: onClick / onInput never fire in the app */
  [[/\boninput: oninput/g, 'onInput: oninput'], [/\bonclick:/g, 'onClick:']].forEach(function (n) {
    var broken = mount(function (src) { return src.replace(n[0], n[1]); });
    play(broken, tasks);
    assert.ok(broken.calls.length < 3, n[1] + ' must fail the play-through');
  });
});

test('m8-midline figures: exact midpoints, parallels, equal marks square to the sides, pond on BC only', function () {
  var KL = load({ lessons: [ID] }).KL, lesson = readLesson(), m = KL.widgets['m8-midline/midline-drag'].model;
  var why = lesson.steps.why.blocks, Q = questions(lesson), items = why[0].items;
  assert.equal(lesson.version, 2, 'lesson bumped to version 2');
  items.forEach(function (item, idx) { assert.notEqual(lesson.steps.hook.figure.svg, item.svg, 'hook figure must differ from why item ' + idx); });
  function tri(svg, i) { return pts(tags(svg, 'polygon')[i || 0]).map(P); }
  function same(a, b, msg) { near(a.x, b.x, 1e-6, msg); near(a.y, b.y, 1e-6, msg); }
  function midcut(svg, i, line) {
    var T = tri(svg, i), r = m.midlineMetrics(T[0], T[1], T[2]), l = lineEnds(svg)[line];
    same(l[0], r.D, 'D'); same(l[1], r.E, 'E'); assert.ok(m.isParallel(l[0], l[1], T[1], T[2])); near(m.dist(l[0], l[1]) * 2, m.dist(T[1], T[2]), 1e-6);
    return r;
  }

  /* hook: DE is the midline; the pond lies across BC and touches neither A, B, C, D, E nor AB, AC, DE */
  var hook = lesson.steps.hook.figure.svg, H = tri(hook), hr = midcut(hook, 0, 0), e = tags(hook, 'ellipse')[0];
  function wet(p) { return Math.pow((p.x - num(e, 'cx')) / num(e, 'rx'), 2) + Math.pow((p.y - num(e, 'cy')) / num(e, 'ry'), 2) < 1.05; }
  assert.ok(wet(hr.M), 'BC crosses the pond');
  [[H[0], H[1]], [H[0], H[2]], [hr.D, hr.E]].forEach(function (s) { for (var t = 0; t <= 1; t += 0.01) assert.ok(!wet({ x: s[0].x + (s[1].x - s[0].x) * t, y: s[0].y + (s[1].y - s[0].y) * t }), 'measured on dry ground'); });

  /* chain 1: midline on the left, median on the right */
  midcut(items[0].svg, 0, 0);
  var R = tri(items[0].svg, 1), med = lineEnds(items[0].svg)[2]; same(med[0], R[0]); same(med[1], m.midpoint(R[1], R[2]));

  /* chain 2: parallelogram DEMB */
  var pr = midcut(items[1].svg, 0, 0), D2 = tri(items[1].svg, 1), T2 = tri(items[1].svg);
  [pr.D, pr.E, pr.M, T2[1]].forEach(function (p, i) { same(D2[i], p, 'DEMB'); });
  assert.equal(m.isParallel(pr.D, T2[1], pr.E, pr.M), true, 'DB // EM in DEMB');

  /* chain 3 and check: equal marks sit in the middle of the half sides, square to them, one kind per side */
  function marks(svg, T) {
    var r = m.midlineMetrics(T[0], T[1], T[2]), red = [], green = [];
    tags(svg, 'line').forEach(function (t) {
      var a = { x: num(t, 'x1'), y: num(t, 'y1') }, b = { x: num(t, 'x2'), y: num(t, 'y2') };
      if (/#dc2626/.test(t)) red.push([a, b]); if (/#15803d/.test(t)) green.push([a, b]);
    });
    assert.equal(red.length, 2); assert.equal(green.length, 4);
    function check(list, P1, P2) {
      var c = { x: 0, y: 0 };
      list.forEach(function (l) {
        var cos = ((l[1].x - l[0].x) * (P2.x - P1.x) + (l[1].y - l[0].y) * (P2.y - P1.y)) / (m.dist(l[0], l[1]) * m.dist(P1, P2));
        assert.ok(Math.abs(cos) < 0.15, 'mark square to the side, cos = ' + cos.toFixed(2));
        c.x += (l[0].x + l[1].x) / 2 / list.length; c.y += (l[0].y + l[1].y) / 2 / list.length;
      });
      near(m.dist(c, m.midpoint(P1, P2)), 0, 2.5, 'mark in the middle');
    }
    check([red[0]], T[0], r.D); check([red[1]], r.D, T[1]);
    check(green.slice(0, 2), T[0], r.E); check(green.slice(2), r.E, T[2]);
    return r;
  }
  var cv = items[2].svg, cr = marks(cv, tri(cv)), through = lineEnds(cv)[0];
  near(through[0].y, cr.D.y, 1e-6); near(through[1].y, cr.E.y, 1e-6); assert.ok(through[0].x < cr.D.x && through[1].x > cr.E.x);
  assert.throws(function () { marks(cv.replace('x1="217.7" y1="51.7" x2="208.7" y2="62.4"', 'x1="210" y1="55" x2="222" y2="63"'), tri(cv)); }, /square to the side/, 'negative: mark along the side');
  midcut(Q['m8ml-c1'].figure.svg, 0, 0); marks(Q['m8ml-c1'].figure.svg, tri(Q['m8ml-c1'].figure.svg));

  /* p6: Varignon parallelogram in a convex quadrilateral */
  var f = Q['m8ml-p6'].figure.svg, q = tri(f), v = tri(f, 1);
  q.forEach(function (a, i) {
    var b = q[(i + 1) % 4], c = q[(i + 2) % 4];
    same(v[i], m.midpoint(a, b), 'side midpoint');
    assert.ok((b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x) > 0, 'convex');
  });
  assert.equal(m.isParallel(v[0], v[1], v[3], v[2]), true, 'MN // QP'); near(m.dist(v[0], v[1]), m.dist(v[3], v[2]), 1e-9);
  same(lineEnds(f)[0][0], q[0]); same(lineEnds(f)[0][1], q[2]);
});

test('m8-midline questions: places, every answer and trap recomputed from the prompt', function () {
  var lesson = readLesson();
  var Q = checkQuestions(lesson, { 'm8ml-c1': 0, 'm8ml-p1': 0, 'm8ml-p2': 0, 'm8ml-p3': 1, 'm8ml-p4': 0, 'm8ml-p5': 1, 'm8ml-p6': 0, 'm8ml-a1': 1, 'm8ml-a2': 0 });
  function given(id) { return lengthsIn(Q[id].prompt.vi); }
  function opts(id) { return Q[id].options.map(function (o) { return lengthsIn(o.text.vi)[0]; }); }
  var g, h = lengthsIn(lesson.steps.hook.scenario.vi)[0];

  assert.equal(h, 17); assert.deepEqual(lesson.steps.hook.options.map(function (o) { return lengthsIn(o.text.vi)[0]; }), [h, 2 * h, 1.5 * h]); assert.equal(lesson.steps.hook.answer, 1);
  assert.ok(svgWords(lesson.steps.hook.figure.svg, 'en').includes('DE = 17 m'));
  g = given('m8ml-p1'); assert.deepEqual(opts('m8ml-p1'), [g[0] / 2, g[0], g[0] * 2]); assert.equal(opts('m8ml-p1')[0], 12);
  g = given('m8ml-p3'); assert.deepEqual(opts('m8ml-p3'), [g[0], 2 * g[0], g[0] / 2]); assert.equal(opts('m8ml-p3')[1], 14);
  g = given('m8ml-p5'); assert.deepEqual(opts('m8ml-p5'), [(g[0] + g[1] / 2 + g[2] / 2) / 2, g[0] + g[1] / 2 + g[2] / 2, (g[0] + g[1] + g[2]) / 2]); assert.equal(opts('m8ml-p5')[1], 18);
  assert.ok(2 * g[0] + g[1] > g[2] && g[1] + g[2] > 2 * g[0], 'triangle ABC exists');
  g = given('m8ml-a1'); assert.deepEqual(g, [40, 52, 20, 26, 22.5]); assert.ok(g[2] * 2 === g[0] && g[3] * 2 === g[1], 'D, E are midpoints');
  assert.deepEqual(opts('m8ml-a1'), [g[4] / 2, 2 * g[4], 1.5 * g[4]]); assert.equal(opts('m8ml-a1')[1], 45); assert.ok(g[0] + 45 > g[1]);
  assert.doesNotMatch(Q['m8ml-a1'].prompt.vi + Q['m8ml-a1'].prompt.en, /trung điểm|trung bình|midpoint|midline/, 'the pupil finds the midpoints');
  g = given('m8ml-a2'); assert.deepEqual(opts('m8ml-a2'), [g[1] * g[2] / g[0], g[1] * g[3] / g[0], g[2]]); assert.equal(opts('m8ml-a2')[0], 42); assert.equal(g[2] * 2, g[0]);

  /* p2: in an acute triangle the median is longer than half the side; equal only at a right angle */
  var m = load({ lessons: [ID] }).KL.widgets['m8-midline/midline-drag'].model, B = { x: -8, y: 0 }, C = { x: 8, y: 0 };
  assert.match(Q['m8ml-p2'].prompt.vi, /nhọn.*BC = 16 cm/);
  for (var x = -7; x <= 7; x++) for (var y = 1; y <= 20; y++) {
    var A = { x: x, y: y }, dot = (B.x - x) * (C.x - x) + y * y;   // sign of cos A; B and C are acute because |x| < 8
    assert.equal(Math.sign(Math.round((m.dist(A, m.midpoint(B, C)) - 8) * 1e9)), Math.sign(dot));
  }
  /* p4 and p6 on a scalene triangle and a convex quadrilateral */
  var T = [{ x: 1, y: 7 }, { x: 0, y: 0 }, { x: 9, y: 2 }], mid = [m.midpoint(T[0], T[1]), m.midpoint(T[0], T[2]), m.midpoint(T[1], T[2])];
  function per(t) { return m.dist(t[0], t[1]) + m.dist(t[1], t[2]) + m.dist(t[2], t[0]); }
  near(per(mid) / per(T), 1 / 2, 1e-9);
  var q = [{ x: 0, y: 0 }, { x: 7, y: 1 }, { x: 9, y: 8 }, { x: 2, y: 6 }], v = q.map(function (a, i) { return m.midpoint(a, q[(i + 1) % 4]); }), half = m.dist(q[0], q[2]) / 2;
  assert.deepEqual([[0, 1, 3, 2], [0, 1, 1, 2], [0, 2, 1, 3]].map(function (s) {
    return [[s[0], s[1]], [s[2], s[3]]].every(function (l) { return m.isParallel(v[l[0]], v[l[1]], q[0], q[2]) && Math.abs(m.dist(v[l[0]], v[l[1]]) - half) < 1e-9; });
  }), [true, false, false]);
  assert.match(Q['m8ml-p6'].prompt.vi, /tứ giác lồi/); assert.match(Q['m8ml-p6'].prompt.en, /convex/);

  var p6 = Q['m8ml-p6'];
  assert.ok(p6 && p6.kind === 'connect' && p6.figure && p6.figure.svg);
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  var linkIds = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(linkIds.indexOf('m8-thales') !== -1 && linkIds.indexOf('m8-parallelogram') !== -1);
  assert.match(lesson.steps.hook.scenario.vi, /cách xa mép nước/); assert.match(Q['m8ml-a1'].prompt.vi, /cách xa mép ao.*người lớn/);
  /* a3: with B and C at the two ends of a diameter, AB or AC always cuts the round bed, so the bed is no longer called round */
  assert.doesNotMatch(JSON.stringify(Q['m8ml-a3']), /hình tròn|\bround\b|circular/); assert.match(Q['m8ml-a3'].model.vi, /AB, AC không đi qua bồn hoa/);
});

test('m8-midline: no result and no set of data was already seen before its question', function () {
  var lesson = readLesson(), w = mount(), states = [];
  widgetStates(w, function () { states.push({ vi: w.says('vi'), en: w.says('en') }); });
  assert.equal(states.length, 2 * 43 * 21);
  states.forEach(function (s) { assert.doesNotMatch(s.vi, /12,0|24,0|14,0|18,0/); });
  checkSeenBefore(lesson, states, 'm8ml-p5');
});

test('m8-midline Rule 91: every figure, every widget state, negative self-tests', function () {
  var svgs = allSvgs(readLesson().steps);
  assert.ok(svgs.length >= 7, 'lesson has SVGs');
  svgs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  var w = mount();
  widgetStates(w, function () { checkRule91Svg(w.svg(), 'widget ' + w.says('vi')); });
  rule91Negatives();
});

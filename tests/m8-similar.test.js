'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'm8-similar';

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

var WIDGET = 'm8-similar/triangle-scaler';
/** Lets the slider go at a value: every value on the way sends "input", the release sends "change". */
function release(w, value) { w.drag(0, value); w.ranges()[0].dispatch('change'); }
/** Every state the pupil can see: 7 values of k in each of the 3 modes. */
function widgetStates(w, visit) {
  visit();
  ['Kiểm tra c.c.c', 'Kiểm tra c.g.c', 'Kiểm tra g.g'].forEach(function (b) {
    w.click(b); visit();
    for (var k = 0.5; k <= 2; k += 0.25) { w.drag(0, k); visit(); }
  });
}
/** Side lengths of triangle [A, B, C] as [BC, CA, AB]. */
function sides(T) { return [gap(T[1], T[2]), gap(T[2], T[0]), gap(T[0], T[1])]; }
/** Every side of U is k times the matching side of T. */
function checkSimilar(T, U, k, tol, msg) { var t = sides(T); sides(U).forEach(function (s, i) { near(s / t[i], k, tol || 0.01, (msg || 'scale factor') + ', side ' + i); }); }
/** The corner of T where this arc is drawn; the arc must run from one side to the other. */
function arcCorner(line, T) {
  var c = -1;
  T.forEach(function (V, i) {
    var r = line.map(function (p) { return gap(p, V); }), P1 = T[(i + 1) % 3], Q1 = T[(i + 2) % 3], a = line[0], b = line[line.length - 1];
    if (Math.max.apply(null, r) - Math.min.apply(null, r) < 0.2 && Math.min(off(a, V, P1) + off(b, V, Q1), off(a, V, Q1) + off(b, V, P1)) < 0.4) c = i;
  });
  assert.ok(c >= 0, 'arc sits in a corner, from side to side');
  return c;
}
/** Number of arcs in each corner of triangles T1, T2 (same colour only counts once: corners are found by geometry). */
function arcCount(svg, triangles) {
  var n = triangles.map(function () { return [0, 0, 0]; });
  polylines(svg).filter(function (l) { return l.length === 9; }).forEach(function (l) {
    var k = triangles.findIndex(function (T) { return T.some(function (V) { return gap(V, l[0]) < 25; }); });
    n[k][arcCorner(l, triangles[k])]++;
  });
  return n;
}

test('m8-similar: pure model coords, angles, scale, ratios, similarCase, tasksDone', function () {
  var KL = load({ lessons: [ID] }).KL, M = KL.widgets[WIDGET].model;

  var c = M.coords(3, 4, 5);
  assert.equal(c.A[0], 0);
  assert.equal(c.B[0], 5);
  assert.ok(Math.abs(c.C[1] - 2.4) < 1e-6);

  var ang = M.angles(3, 4, 5);
  assert.ok(Math.abs(ang.A + ang.B + ang.C - 180) < 0.2);
  assert.equal(ang.C, 90);

  var t1 = { a: 4, b: 5, c: 6 };
  var t2 = M.scale(t1, 1.5);
  assert.equal(t2.a, 6);
  assert.equal(t2.b, 7.5);
  assert.equal(t2.c, 9);

  var r = M.ratios(t2, t1);
  assert.equal(r[0], 1.5);
  assert.equal(r[1], 1.5);
  assert.equal(r[2], 1.5);

  assert.equal(M.similarCase(t1, t2), 'ccc');
  assert.equal(M.similarCase({ a: 3, b: 4, c: 5 }, { a: 6, b: 8, c: 9 }), null);
  assert.equal(M.similarCase({ s1: 4, angle: 50, s2: 6 }, { s1: 6, angle: 50, s2: 9 }), 'cgc');
  assert.equal(M.similarCase({ s1: 4, angle: 50, s2: 6 }, { s1: 6, angle: 60, s2: 9 }), null);
  assert.equal(M.similarCase({ A: 40, B: 75 }, { A: 40, B: 65 }), 'gg');
  assert.equal(M.similarCase({ A: 40, B: 75 }, { A: 40, B: 70 }), null);

  var done = M.tasksDone({ scaled: true, checkedK1: true, checkedCgc: true, checkedGg: true });
  assert.equal(Object.keys(done).length, 4);
  assert.equal(Object.keys(M.tasksDone({})).length, 0);
  assert.ok(isTriangle(M.BASE.a, M.BASE.b, M.BASE.c));
});

/** Plays the four tasks exactly as their texts say. */
function play(w, tasks, lang) {
  tasks.forEach(function (t) {
    var name = lang === 'vi' ? /Bấm (Kiểm tra \S+)/.exec(t.text.vi) : /Click (Check \S+)/.exec(t.text.en);
    if (name) w.click(name[1]);
    else if (t.id === 't-k1') release(w, Number((lang === 'vi' ? /đúng (\d)/ : /exactly (\d)/).exec(t.text[lang])[1]));
    else { w.nudge(0, 1); w.ranges()[0].dispatch('change'); }
  });
}

test('m8-similar widget: real events, each task as its text says, controls stay in place', function () {
  var lesson = readLesson(), tasks = lesson.steps.explore.tasks, ids = tasks.map(function (t) { return t.id; }), w = mount();
  assert.deepEqual(ids, ['t-scale', 't-k1', 't-cgc', 't-gg']);
  assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], 'nothing is done on opening');
  assert.equal(w.click('Check SSS').getAttribute('aria-pressed'), 'true');
  assert.deepEqual(w.calls, [], 'clicking the mode that is already on does no task');
  ['vi', 'en'].forEach(function (lang) {
    var p = mount(); play(p, tasks, lang);
    assert.deepEqual(p.calls, ids, lang);
    play(p, tasks, lang);
    assert.deepEqual(p.calls, ids, 'each task is reported once');
  });

  /* not what the text says: no tick */
  var n = mount(); [1.25, 1, 0.75].forEach(function (k) { n.drag(0, k); }); n.ranges()[0].dispatch('change');
  assert.deepEqual(n.calls, ['t-scale'], 'dragging past k = 1 is not setting k to 1');
  n = mount(); release(n, 1.25); assert.deepEqual(n.calls, ['t-scale'], 'k = 1.25 is not 1');

  /* in every state: messages, printed lengths and drawn triangles agree */
  var B = w.model.BASE;
  widgetStates(w, function () {
    var vi = w.says('vi'), en = w.says('en'), k = Number(/= (\S+) ·/.exec(vi)[1].replace(',', '.')), svg = w.svg(), T = polygons(svg).filter(function (_, i, all) { return all.length === 2 || i % 2 === 0; });
    assert.equal(Number(w.ranges()[0].value), k, 'k is shown without rounding'); assert.ok(en.includes('= ' + k + ' ·'));
    assert.doesNotMatch(vi, /\d\.\d/); assert.doesNotMatch(en, /\d,\d/);
    assert.equal(T.length, 2);
    [1, k].forEach(function (f, i) {
      near(sides(T[i])[0] / 2.3, B.a * f, 0.1); near(sides(T[i])[1] / 2.3, B.b * f, 0.1); near(sides(T[i])[2] / 2.3, B.c * f, 0.1);
      [B.a, B.b, B.c].forEach(function (s) { assert.ok(Number.isInteger(s * f)); assert.ok(svg.includes('>' + s * f + '</text>')); });
    });
    var a = [0, 1, 2].map(function (i) { return angleAt(T[1][i], T[1][(i + 1) % 3], T[1][(i + 2) % 3]); }), shown = /tròn: (\d+)°, (\d+)°, (\d+)°/.exec(vi).slice(1).map(Number);
    shown.forEach(function (s, i) { near(a[i], s, 0.7); }); assert.equal(shown[0] + shown[1] + shown[2], 180);
    var marks = /c\.c\.c/.test(vi) ? [0, 0, 0] : /c\.g\.c/.test(vi) ? [1, 0, 0] : [1, 2, 0];
    assert.deepEqual(arcCount(svg, T), [marks, marks]);
  });

  checkControls(mount(), function () {});
  var c = mount(); checkControls(c, function () { c.nudge(0, -1); c.nudge(0, -1); c.click('Kiểm tra g.g'); c.nudge(0, 1); });

  /* negative: onClick / onInput / onChange never fire in the app */
  [[/\boninput:/g, 'onInput:'], [/\bonclick:/g, 'onClick:'], [/\bonchange:/g, 'onChange:']].forEach(function (x) {
    var broken = mount(function (src) { return src.replace(x[0], x[1]); });
    play(broken, tasks, 'vi');
    assert.ok(broken.calls.length < 4, x[1] + ' must fail the play-through');
  });
});

test('m8-similar figures: side lengths, scale factors, 50° angles and equal-angle arcs measured in the SVG', function () {
  var lesson = readLesson(), why = lesson.steps.why.blocks[0].items, Q = questions(lesson);
  assert.equal(lesson.version, 2, 'upgraded to v2');

  /* hook: 3-4-5 and 6-8-10 at 14 px per cm */
  var h = polygons(lesson.steps.hook.figure.svg); [[4, 3, 5], [8, 6, 10]].forEach(function (want, i) { sides(h[i]).forEach(function (s, j) { near(s / 14, want[j], 0.02, 'hook side'); }); });

  /* definition: exact k = 2, 1-2-3 arcs in matching corners; all corners named */
  var d = why[0].svg, D = polygons(d); checkSimilar(D[0], D[1], 2, 0.001); assert.deepEqual(arcCount(d, D), [[1, 2, 3], [1, 2, 3]]);
  ['A', 'B', 'C', 'A\'', 'B\'', 'C\''].forEach(function (n) { assert.ok(svgWords(d, 'en').split(' · ').includes(n), n + ' is named'); });

  /* MN // BC, M on AB, N on AC */
  var p = why[1].svg, T = polygons(p)[0], mn = lineEnds(p)[0];
  near(off(mn[0], T[0], T[1]), 0, 0.1); near(off(mn[1], T[0], T[2]), 0, 0.1); near(mn[0].y, mn[1].y, 1e-9); near(T[1].y, T[2].y, 1e-9);

  /* three cases: exact 1.25, no two triangles touch, arcs as in SAS and AA */
  var c = why[2].svg, C = polygons(c); assert.equal(C.length, 6);
  [0, 2, 4].forEach(function (i) { checkSimilar(C[i], C[i + 1], 1.25, 0.001); assert.ok(Math.max.apply(null, C[i].map(function (q) { return q.x; })) + 8 < Math.min.apply(null, C[i + 1].map(function (q) { return q.x; }))); });
  assert.deepEqual(arcCount(c, C), [[0, 0, 0], [0, 0, 0], [1, 0, 0], [1, 0, 0], [1, 2, 0], [1, 2, 0]]);

  /* summary: exact 1.75 */
  var s = polygons(lesson.steps.summary.figure.svg); checkSimilar(s[0], s[1], 1.75, 0.001);

  /* p1: AB : BC = 5 : 7 and NP as long as BC, no word that gives the answer */
  var f1 = Q['m8sm-p1'].figure.svg, t1 = polygons(f1)[0], np = lineEnds(f1)[0], g1 = lengthsIn(Q['m8sm-p1'].prompt.vi), px = gap(t1[1], t1[2]);
  assert.deepEqual(g1, [5, 7]);
  /* polygon order B, C, A */
  near(gap(t1[2], t1[0]) / gap(t1[0], t1[1]), 5 / 7, 0.002, 'p1 AB : BC'); near(gap(np[0], np[1]), gap(t1[0], t1[1]), 0.01, 'NP = BC'); assert.ok(px > 0);
  ['vi', 'en'].forEach(function (l) { assert.doesNotMatch(svgWords(f1, l) + Q['m8sm-p1'].figure.alt[l] + Q['m8sm-p1'].prompt[l], /k = |bằng nhau|congruent|equal/); });

  /* p2: left 4, 6 with 50° not between them; right 9, 6 with 50° between them (law of cosines); the marked corner is the 50° one */
  var f2 = Q['m8sm-p2'].figure.svg, U = polygons(f2);
  near(gap(U[0][0], U[0][2]) / 14, 4, 0.05); near(gap(U[0][2], U[0][1]) / 14, 6, 0.05); near(gap(U[1][0], U[1][1]) / 14, 9, 0.05); near(gap(U[1][0], U[1][2]) / 14, 6, 0.05);
  U.forEach(function (t) { near(angleAt(t[0], t[1], t[2]), 50, 0.3, '50° corner'); });
  assert.ok(angleAt(U[0][2], U[0][0], U[0][1]) > 95, 'left included angle is obtuse'); near(angleAt(U[1][2], U[1][0], U[1][1]), 88.3, 0.3, 'right angle R');
  assert.deepEqual(arcCount(f2, U), [[1, 0, 0], [1, 0, 0]]);
  var u0 = sides(U[0]).sort(function (a, b) { return a - b; }), u1 = sides(U[1]).sort(function (a, b) { return a - b; }), ra = u1.map(function (v, i) { return v / u0[i]; });
  assert.ok(Math.max.apply(null, ra) / Math.min.apply(null, ra) > 1.1, 'visibly not similar');
  assert.doesNotMatch(Q['m8sm-p2'].figure.alt.vi + Q['m8sm-p2'].figure.alt.en, /xen giữa|không đồng dạng|khác dáng|between|included|different/, 'the alt text does not give the answer away');

  /* a1: six lengths at one scale, A-O-C and B-O-D straight, nothing measured inside the fence */
  var f = Q['m8sm-a1'].figure.svg, l = lineEnds(f), o = tags(f, 'circle')[0], O = { x: num(o, 'cx'), y: num(o, 'cy') }, A = l[0][0], Bq = l[0][1], Cq = l[1][1], Dq = l[2][1];
  near(gap(l[1][0], A) + gap(l[2][0], Bq) + gap(l[3][0], Cq) + gap(l[3][1], Dq), 0, 0.01, 'the four corners');
  near(off(O, A, Cq), 0, 0.1, 'A, O, C'); near(off(O, Bq, Dq), 0, 0.1, 'B, O, D');
  var g = lengthsIn(Q['m8sm-a1'].prompt.vi); assert.deepEqual(g, [18, 21, 6, 7, 5]);
  [[O, A, g[0]], [O, Bq, g[1]], [O, Cq, g[2]], [O, Dq, g[3]], [Cq, Dq, g[4]], [A, Bq, 15]].forEach(function (v) { near(gap(v[0], v[1]) / 11 / v[2], 1, 0.01, 'a1 length ' + v[2]); });
  var e = tags(f, 'ellipse')[0];
  function fenced(q) { return Math.pow((q.x - num(e, 'cx')) / num(e, 'rx'), 2) + Math.pow((q.y - num(e, 'cy')) / num(e, 'ry'), 2) < 1.05; }
  assert.ok(fenced({ x: (A.x + Bq.x) / 2, y: (A.y + Bq.y) / 2 }), 'AB crosses the nursery');
  [[A, Cq], [Bq, Dq], [Cq, Dq]].forEach(function (v) { for (var t = 0; t <= 1; t += 0.01) assert.ok(!fenced({ x: v[0].x + (v[1].x - v[0].x) * t, y: v[0].y + (v[1].y - v[0].y) * t }), 'measured outside the fence'); });

  /* negative: the old summary pair (152 px base against 84) was not similar */
  assert.throws(function () { checkSimilar([[32, 150], [116, 150], [68, 86]].map(P), [[212, 150], [364, 150], [278, 36]].map(P), 152 / 84, 0.001); }, /scale factor/);
});

test('m8-similar questions: places, every answer and trap recomputed from the prompt, direction of k the same in VI and EN', function () {
  var lesson = readLesson(), S = lesson.steps, M = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  var Q = checkQuestions(lesson, { 'm8sm-chk1': 0, 'm8sm-p1': 0, 'm8sm-p2': 0, 'm8sm-p3': 0, 'm8sm-p4': 0, 'm8sm-p5': 0, 'm8sm-a1': 0, 'm8sm-a2': 0 });
  function given(id) { return lengthsIn(Q[id].prompt.vi); }
  function opts(id) { return Q[id].options.map(function (o) { return lengthsIn(o.text.vi)[0]; }); }
  function deg(s) { return Array.from(s.matchAll(/(\d+)°/g), function (m) { return Number(m[1]); }); }
  var g, a;

  assert.ok(S.summary.links.length >= 1);
  assert.equal(S.summary.links[0].lesson, 'm7-congruent-triangles');
  assert.ok(Q['m8sm-p1'].kind === 'connect' && Q['m8sm-p1'].figure.svg.includes('<svg'));

  /* chk1: only the second angle fixes the shape. YZ = NP with X = M leaves angle Y free; XY = 2 MN leaves XZ free. */
  a = deg(Q['m8sm-chk1'].prompt.vi); assert.deepEqual(a, [55, 60, 55]); assert.deepEqual(deg(right(Q['m8sm-chk1'], 'vi')), [60]);
  assert.equal(M.similarCase({ A: a[0], B: a[1] }, { A: a[2], B: 60 }), 'gg');
  function rad(x) { return x * Math.PI / 180; }
  var MN = Math.sin(rad(65)), NP = Math.sin(rad(55)), MP = Math.sin(rad(60)), other = { a: NP, b: Math.sin(rad(80)), c: Math.sin(rad(45)) };   // X = 55°, Y = 80°, YZ = NP
  assert.equal(M.similarCase({ a: NP, b: MP, c: MN }, other), null, 'YZ = NP: a different shape is possible');
  var XY = 2 * MN, XZ = 3 * MP, YZ = Math.sqrt(XY * XY + XZ * XZ - 2 * XY * XZ * Math.cos(rad(55)));
  assert.equal(M.similarCase({ a: NP, b: MP, c: MN }, { a: YZ, b: XZ, c: XY }), null, 'XY = 2 MN: a different shape is possible');

  assert.match(Q['m8sm-p1'].prompt.vi, /BC = 7 cm và NP = 7 cm/); assert.match(right(Q['m8sm-p1'], 'en'), /congruent/);

  g = given('m8sm-p3'); assert.deepEqual(g, [8]); assert.deepEqual(opts('m8sm-p3').map(function (v) { return v; }), [8 * 3 / 2, 3, 8 + 3 / 2]); assert.equal(opts('m8sm-p3')[0], 12); near(8 * 2 / 3, 16 / 3, 1e-9);
  g = given('m8sm-p4'); assert.deepEqual(g, [9, 12]); near(g[1] / g[0], 4 / 3, 1e-9); near(g[0] / g[1], 3 / 4, 1e-9); assert.equal(g[1] - g[0], 3);
  assert.deepEqual(Q['m8sm-p4'].options.map(function (o) { return o.text.vi; }), ['4/3', '3/4', '3']);

  a = deg(Q['m8sm-p5'].prompt.vi); assert.deepEqual(a, [40, 75, 40, 65]);
  var X = { A: a[0], B: a[1], C: 180 - a[0] - a[1], D: a[2], E: a[3], F: 180 - a[2] - a[3] };
  assert.deepEqual(Q['m8sm-p5'].options.slice(0, 2).map(function (o) { var t = /△([A-F]{3}) ∽ △([A-F]{3})/.exec(o.text.vi); return [0, 1, 2].every(function (i) { return X[t[1][i]] === X[t[2][i]]; }); }), [true, false]);

  g = given('m8sm-a1'); near(g[0] / g[2], g[1] / g[3], 1e-9, 'a1 equal ratios'); assert.deepEqual(opts('m8sm-a1'), [g[4] * g[0] / g[2], g[4] * (g[0] - g[2]) / g[2], g[4] + g[0] - g[2]]); assert.equal(opts('m8sm-a1')[0], 15);
  assert.ok(isTriangle(g[0], g[1], 15) && isTriangle(g[2], g[3], g[4])); assert.doesNotMatch(Q['m8sm-a1'].prompt.vi, /\/\/|song song/);
  assert.ok(wordCount(Q['m8sm-a1'].prompt.vi) <= 45 && wordCount(Q['m8sm-a1'].prompt.en) <= 45);

  g = given('m8sm-a2'); assert.deepEqual(g, [12, 15, 18, 2.4]); assert.ok(isTriangle(g[0], g[1], g[2]));
  [18 * 240 / 12 / 100, 15 * 240 / 12 / 100, 2.4 + 0.06].forEach(function (v, i) { near(opts('m8sm-a2')[i], v, 1e-9); });
  assert.equal(right(Q['m8sm-a2'], 'en'), (18 * (240 / 12) / 100).toFixed(1) + ' m');

  /* k always is (triangle written first) / (triangle written second), in both languages */
  ['vi', 'en'].forEach(function (l) {
    assert.match(S.why.blocks[0].items[0].text[l], /△A'B'C' ∽ △ABC \(k = A'B'\/AB\)/);
    assert.match(S.why.blocks[2].text[l], /△A'B'C' ∽ △ABC .*k = A'B'\/AB.*△ABC ∽ △A'B'C' .*1\/k/);
    assert.match(Q['m8sm-p3'].prompt[l], /△A'B'C' ∽ △ABC .*k = A'B'\/AB = 3\/2/);
    assert.match(S.review.cards[0].back[l], /△A'B'C' ∽ △ABC.*k = A'B'\/AB/);
    var all = wordsIn(S, l); Array.from(all.matchAll(/k = ([A-Z]'?[A-Z]'?) ?\/ ?([A-Z]'?[A-Z]'?)/g)).forEach(function (m) { assert.ok((m[1] === 'A\'B\'' && m[2] === 'AB') || (m[1] === 'NP' && m[2] === 'BC'), l + ' ' + m[0]); });
  });
  S.summary.keyPoints.forEach(function (k) { assert.ok(wordCount(k.text.vi) <= 14 && wordCount(k.text.en) <= 14); });
  assert.match(S.why.blocks[0].items[1].text.vi, /cắt hai cạnh kia/); assert.match(S.summary.keyPoints[1].text.vi, /cắt hai cạnh kia/); assert.match(S.summary.keyPoints[1].text.en, /cutting the other two/);
});

test('m8-similar: no result and no set of data was already seen before its question', function () {
  var lesson = readLesson(), w = mount(), states = [], Q = questions(lesson);
  widgetStates(w, function () { states.push({ vi: w.says('vi') + ' · ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + svgWords(w.svg(), 'en') }); });
  assert.equal(states.length, 1 + 3 * 8);
  checkSeenBefore(lesson, states, 'm8sm-p4');

  /* unit-free: no widget state shows the numbers of a question, or an answer */
  var sets = { p1: [5, 7], p2: [4, 6, 9], p3: [8, 12], p4: [9, 12], a1: [18, 21, 6, 7, 5], a2: [12, 15, 18], chk1: [55, 60], p5: [40, 75, 65] };
  states.forEach(function (s) {
    var n = numbersIn(s.vi);
    Object.keys(sets).forEach(function (id) { assert.ok(!sets[id].every(function (v) { return n.includes(v); }), id + ' data in widget: ' + s.vi); });
    [12, 15, 3.6].forEach(function (v) { assert.ok(!n.includes(v), 'answer ' + v + ' in widget'); });
    assert.doesNotMatch(s.vi + s.en, /bằng nhau\)|hai tam giác bằng nhau|congruent/);
  });
  var h = lengthsIn(lesson.steps.hook.scenario.vi); Object.keys(sets).forEach(function (id) { assert.ok(!sets[id].every(function (v) { return h.includes(v); }), id + ' data in hook'); });
  ['vi', 'en'].forEach(function (l) {
    scenes(lesson, states, l).some(function (s) {
      if (s.name === 'm8sm-p1') return true;
      assert.doesNotMatch(s.text, /hai tam giác bằng nhau|triangles are congruent|k = 1(?![,.\d])/i, 'p1 answer in ' + s.name); return false;
    });
  });
  assert.ok(Q['m8sm-p1']);
});

test('m8-similar Rule 91: every figure, every widget state, negative self-tests', function () {
  var svgs = allSvgs(readLesson().steps);
  assert.ok(svgs.length >= 8, 'lesson has SVGs');
  svgs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  var w = mount();
  widgetStates(w, function () { checkRule91Svg(w.svg(), 'widget ' + w.says('vi')); });
  rule91Negatives();
});

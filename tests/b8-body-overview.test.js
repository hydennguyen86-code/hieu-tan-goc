'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'b8-body-overview';

/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 23, EN >= 18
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
/** Points along a path of M, L, H, V, Q, C, Z (absolute): one list for each stroke piece. Any other command fails the test. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQCSZ]|-?[\d.]+|[\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = null, start = null, last = null;
  function curve(p) {   // Bézier of degree p.length - 1
    var pts = [];
    for (var i = 0; i <= 60; i++) {
      var q = p, u = i / 60;
      while (q.length > 1) q = q.slice(1).map(function (b, k) { return [q[k][0] + (b[0] - q[k][0]) * u, q[k][1] + (b[1] - q[k][1]) * u]; });
      pts.push(q[0]);
    }
    out.push(pts); last = p[p.length - 2]; at = p[p.length - 1];
  }
  Array.from(d.matchAll(/([MLHVQCSZ])([^MLHVQCSZ]*)/g)).forEach(function (c) {
    var v = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number), k, to, size = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, S: 4, Z: 0 }[c[1]];
    assert.ok(size ? v.length && v.length % size === 0 : !v.length, 'numbers of ' + c[0]);
    if (c[1] === 'Z') { out.push(segment(at, start)); at = start; return; }
    for (k = 0; k < v.length; k += size) {
      if (c[1] === 'M' && k === 0) { at = start = [v[0], v[1]]; continue; }
      if (size <= 2) { to = c[1] === 'H' ? [v[k], at[1]] : c[1] === 'V' ? [at[0], v[k]] : [v[k], v[k + 1]]; out.push(segment(at, to)); at = to; continue; }
      var p = []; for (var n = 0; n < size; n += 2) p.push([v[k + n], v[k + n + 1]]);
      if (c[1] === 'S') p.unshift(last ? [2 * at[0] - last[0], 2 * at[1] - last[1]] : at);
      curve([at].concat(p));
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
    assert.ok(t.fs >= (t.en ? 18 : 23) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\b(?:cm[²³]?|kg|m³|mol|bar|Oxygen)(?![a-z])/g, ''))), name + ': no vi/en class');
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
  function text(x, y, s, extra, size) { return '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 23) + '">' + s + '</text>'; }
  function pair(enSize, enY, viSize, vi, en) {
    return '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 23) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base side') + '</text></g>';
  }
  function bad(s, re) { assert.throws(function () { checkRule91Svg(s, 'neg'); }, re); }
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(382, 56, 'ABCD')), /canvas overflow/);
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
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="23">Đường cao</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Height</text></g>'), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'AB') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<polyline points="180,20 200,50 180,90"/>' + text(200, 56, 'AB')), /over a drawn polyline/);
  bad(svg('<path d="M180,50 H230 V90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg(text(200, 56, '1,2 N')), /no vi\/en class/);
  bad(svg(pair(18, 65, 23, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 23, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 23, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="23">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="23">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  bad(svg(text(200, 56, 'AB', '', 22)), /font-size 22/);
  bad(svg('<path d="M180,20 C200,20 200,90 220,90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<ellipse cx="200" cy="80" rx="60" ry="30"/>' + text(200, 56, 'AB')), /over a drawn ellipse/);
  bad(svg('<path d="M180,50 a10,10 0 0 1 20,20"/>' + text(20, 56, 'AB')), /not measured/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
}
function allSvgs(root) {
  var figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach(function (k) {
      if (typeof v[k] === 'string' && v[k].indexOf('<svg') === 0) { if (!/<image/.test(v[k])) figs.push([trail + '.' + k, v[k]]); }
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root, 'steps');
  return figs;
}

/* ================= The widget with the app's own KL.ui (js/components.js listens to addEventListener(k.slice(2))) on a small DOM ===== */
function makeDoc() {
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; this.hidden = false; this.disabled = false; }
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
    dispatch: function (type) {
      var me = this; if (this.disabled && type === 'click') return;   // as in a browser: a closed button gets no click
      for (var p = this; p; p = p.parentNode) assert.ok(!p.hidden, 'nobody can press a hidden button: ' + this.text('vi'));
      (this.ls[type] || []).forEach(function (f) { f({ type: type, target: me, currentTarget: me }); }); },
    all: function (pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach(function (c) { c.all(pred, out); }); return out; },
    text: function (lang) { return this.hidden || this.className === (lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map(function (c) { return c.text(lang); }).join(''); }
  };
  return {
    createElement: function (t) { return new El(t); }, head: new El('head'), getElementById: function () { return null; },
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
    buttons: function () { return byTag('button'); },
    click: function (label) {
      var b = byTag('button').find(function (x) { return x.text('vi').indexOf(label) === 0 || x.text('en').indexOf(label) === 0; });
      assert.ok(b, 'button "' + label + '"'); b.dispatch('click'); return b;
    },
    /** a button found by its data-* values, clicked like a mouse or the space key does */
    press: function (data) {
      var b = byTag('button').filter(function (x) { return Object.keys(data).every(function (k) { return x.getAttribute('data-' + k) === data[k]; }); });
      assert.equal(b.length, 1, 'one button ' + JSON.stringify(data)); b[0].dispatch('click'); return b[0];
    },
    find: function (data) { return byTag('button').find(function (x) { return Object.keys(data).every(function (k) { return x.getAttribute('data-' + k) === data[k]; }); }); },
    svg: function () {   // the one drawing on screen
      var list = root.all(function (e) { if (e.html.indexOf('<svg') !== 0) return false; for (var p = e; p; p = p.parentNode) if (p.hidden) return false; return true; });
      assert.equal(list.length, 1, 'one drawing on screen'); return list[0].html;
    },
    says: function (lang) { return root.all(function (e) { return /^wk-(value|msg|readout|label)/.test(e.className); }).map(function (e) { return e.text(lang); }).join(' | '); }
  };
}
/** Any widget file: controls built once, mode buttons that tell their state, dead className: attribute and capital event names absent. */
function checkControls(w, use) {
  var before = w.buttons();
  use();
  var after = w.buttons();
  assert.equal(after.length, before.length);
  after.forEach(function (el, i) { assert.equal(el, before[i], 'the control in use is not rebuilt'); });
  after.forEach(function (b) {
    if (b.getAttribute('data-role') === 'reset') return;
    assert.match(b.getAttribute('aria-pressed') || '', /^(true|false)$/, 'aria-pressed on "' + b.text('vi') + '"');
    assert.match(b.parentNode.className, /\bwk-seg\b/, 'the pressed look has CSS only inside .wk-seg');
    assert.equal(b.parentNode.getAttribute('role'), 'group');
    assert.match(b.parentNode.getAttribute('aria-label') || '', /.+ \/ .+/, 'the group is named in both languages');
  });
  ['widgets.js', 'lesson.js'].forEach(function (f) {
    assert.doesNotMatch(fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, f), 'utf8'), /className\s*:|\bon[A-Z]\w*\s*:/, f + ': attribute that KL.ui.h ignores');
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
function numbersIn(s) {   // "1 000" is a thousand; a comma is always the Vietnamese decimal comma: "4,958" = 4.958 (this lesson never groups digits with commas)
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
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
      var q = sc.q; if (!q || (q.type !== 'mcq' && q.type !== 'numeric')) return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + q.unit[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
      var term = q.type === 'mcq' && ans.split(' ').length <= 2;   // the bare name of an organ stands in many places: the lesson test checks the fact itself
      function has(t) { return re ? re.test(t) : !term && t.includes(ans); }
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
function checkSeenBefore(lesson, states, id, skipData, allowed) {
  assert.deepEqual(seenBefore(lesson, states, skipData), allowed || []);
  /* negative cases: a result in a widget line, the numbers of a question in the callout, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  var words = { vi: Q[id].prompt.vi + ' 41 và 57', en: Q[id].prompt.en + ' 41 and 57' };
  copy.steps.why.blocks.unshift({ type: 'text', text: words }); questions(copy)[id].prompt = words;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /: data /.test(m); }), 'negative: data shown in the callout');
  copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks.find(function (b) { return b.items; }).items[0].text = ans;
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
  lesson.steps.why.blocks.forEach(function (b) {
    ['vi', 'en'].forEach(function (l) {
      (b.items || []).forEach(function (it) { assert.ok(wordCount(it.text[l]) <= 24, 'chain line <= 24 words: ' + it.text[l]); });
      if (b.type === 'callout') assert.ok(wordCount(b.text[l]) <= 45, 'callout ' + wordCount(b.text[l]));
      if (b.type === 'text') assert.ok(wordCount(b.text[l]) <= 40, 'text ' + wordCount(b.text[l]));
      if (b.question) assert.ok(wordCount(b.question.prompt[l]) <= 35, b.question.id + ' prompt ' + wordCount(b.question.prompt[l]));
    });
  });
  lesson.steps.summary.keyPoints.forEach(function (k) { assert.ok(wordCount(k.text.vi) <= 14 && wordCount(k.text.en) <= 14, 'key point: ' + k.text.vi); });
  return Q;
}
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
/** A hint after a wrong try, a picture and its description never print the answer. */
function checkHints(lesson) {
  var Q = questions(lesson);
  Object.keys(Q).forEach(function (id) {
    var q = Q[id];
    ['vi', 'en'].forEach(function (l) {
      var hint = q.wrongFeedback ? plain(q.wrongFeedback[l]) : '', fig = q.figure ? plain(svgWords(q.figure.svg, l) + ' ' + q.figure.alt[l]) : '';
      assert.ok(!/→|->/.test(hint), id + ' hint prints a sequence');
      (q.items || []).forEach(function (it) { if (it.text) assert.ok(!hint.includes(plain(it.text[l])), id + ' hint names a step'); });
      (q.options || []).forEach(function (o) {
        if (o.correct) assert.ok(!hint.includes(plain(o.text[l])) && !fig.includes(plain(o.text[l])), id + ' answer printed (' + l + ')');
        else assert.ok(!o.feedback || !plain(o.feedback[l]).includes(plain(right(q, l))) || right(q, l).split(' ').length < 3, id + ' wrong option feedback prints the answer (' + l + ')');
      });
    });
  });
}

/* ================= This lesson ================= */
var ORGANS = ['brain', 'lungs', 'heart', 'stomach', 'pancreas', 'kidneys', 'femur', 'gonads'];
var SYS = ['movement', 'circulation', 'respiration', 'digestion', 'excretion', 'nervous', 'endocrine', 'reproductive'];
var RIGHT = { brain: 'nervous', lungs: 'respiration', heart: 'circulation', stomach: 'digestion', pancreas: 'endocrine', kidneys: 'excretion', femur: 'movement', gonads: 'reproductive' };
function organ(w, id) { return w.press({ role: 'organ-' + id }); }
function system(w, id) { return w.press({ role: 'sys-' + id }); }
function match(w, id, sys) { organ(w, id); system(w, sys || RIGHT[id]); }
function states() {
  var out = [];
  function keep(w) { out.push({ vi: w.says('vi') + ' | ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + svgWords(w.svg(), 'en'), svg: w.svg() }); }
  keep(mount());
  ORGANS.forEach(function (o) { SYS.forEach(function (s) { var w = mount(); organ(w, o); keep(w); system(w, s); keep(w); system(w, RIGHT[o]); keep(w); }); });
  return out;
}

test('rule 91: every figure and every widget state, with a negative case for each defect', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps);
  assert.ok(figs.length >= 9, 'figures ' + figs.length);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  var seen = new Set(states().map(function (s) { return s.svg; }));
  assert.equal(seen.size, 8);
  seen.forEach(function (s) { checkRule91Svg(s, 'widget'); });
});

test('model: 8 systems, 8 organs, cavities, the pancreas alone has two systems', function () {
  var m = mount().model, lesson = readLesson();
  assert.equal(lesson.version, 2);
  assert.equal(m.SYSTEMS.length, 8);
  assert.equal(m.ORGANS.length, 8);
  Object.keys(RIGHT).forEach(function (id) {
    assert.equal(m.systemOf(id), RIGHT[id]);
    SYS.forEach(function (s) { assert.equal(m.acceptsSystem(id, s), s === RIGHT[id] || (id === 'pancreas' && s === 'digestion'), id + ' ' + s); });
  });
  assert.equal(m.systemOf('unknown'), null);
  assert.equal(m.acceptsSystem('unknown', 'nervous'), false);
  var cav = { brain: 'head', lungs: 'thoracic', heart: 'thoracic', stomach: 'abdominal', pancreas: 'abdominal', kidneys: 'abdominal', femur: 'limb', gonads: 'abdominal' };
  Object.keys(cav).forEach(function (id) { assert.equal(m.cavityOf(id), cav[id]); });
  assert.deepEqual(Object.assign({}, m.diaphragmSeparates()), { above: 'thoracic', below: 'abdominal' });
  assert.deepEqual(Array.from(m.tasksDone({ matched: {} })), []);
  assert.deepEqual(Array.from(m.tasksDone({ matched: { heart: 'circulation' } })), ['thoracic']);
  assert.deepEqual(Array.from(m.tasksDone({ matched: { heart: 'circulation', stomach: 'digestion' } })), ['thoracic', 'abdominal']);
  assert.deepEqual(Array.from(m.tasksDone({ matched: { heart: 'circulation', stomach: 'digestion', lungs: 'respiration', brain: 'nervous' } })), ['thoracic', 'abdominal', 'four']);
  var linked = lesson.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(linked.includes('b8-movement') && linked.includes('b8-digestion'));
});

test('real events: each task only when its text is followed', function () {
  var w = mount();
  assert.deepEqual(w.calls, []);
  ORGANS.forEach(function (o) { organ(w, o); });
  assert.deepEqual(w.calls, [], 'choosing organs matches nothing');
  match(w, 'heart'); assert.deepEqual(w.calls, ['thoracic']);
  match(w, 'pancreas', 'digestion'); assert.deepEqual(w.calls, ['thoracic', 'abdominal']);
  match(w, 'brain'); assert.deepEqual(w.calls, ['thoracic', 'abdominal']);
  match(w, 'brain'); assert.deepEqual(w.calls, ['thoracic', 'abdominal'], 'the same organ twice is still one');
  match(w, 'femur'); assert.deepEqual(w.calls, ['thoracic', 'abdominal', 'four']);
  match(w, 'stomach'); match(w, 'lungs');
  assert.deepEqual(w.calls, ['thoracic', 'abdominal', 'four'], 'each task is reported once');
});

test('negative events: a wrong first pick, all eight systems in a row, wrong then reset', function () {
  var w = mount();
  match(w, 'heart', 'digestion'); system(w, 'circulation');
  assert.deepEqual(w.calls, [], 'wrong then right');
  assert.match(w.says('vi'), /chưa tính/);
  w = mount();
  ORGANS.forEach(function (o) { organ(w, o); SYS.filter(function (s) { return !w.model.acceptsSystem(o, s); }).concat(RIGHT[o]).forEach(function (s) { system(w, s); }); });
  assert.deepEqual(w.calls, [], 'pressing every system earns nothing');
  w = mount();
  match(w, 'lungs', 'nervous'); w.press({ role: 'reset' }); match(w, 'lungs');
  assert.deepEqual(w.calls, [], 'reset does not open a missed organ');
  /* the way out that the message tells: another organ first, then come back */
  match(w, 'brain'); assert.deepEqual(w.calls, []);
  match(w, 'lungs'); assert.deepEqual(w.calls, ['thoracic']);
  /* two missed organs can open each other: nobody gets stuck */
  w = mount();
  ORGANS.forEach(function (o) { match(w, o, o === 'movement' || o === 'femur' ? 'digestion' : 'movement'); });
  for (var i = 0; i < 2; i++) ORGANS.forEach(function (o) { match(w, o); });
  assert.deepEqual(w.calls.slice().sort(), ['abdominal', 'four', 'thoracic']);
  /* an already placed organ does not open a missed one */
  w = mount();
  match(w, 'brain'); match(w, 'heart', 'digestion'); match(w, 'brain'); match(w, 'heart');
  assert.deepEqual(w.calls, []);
});

test('messages are true in every state and no hint names the right system before it is found', function () {
  var m = mount().model;
  ORGANS.forEach(function (o) {
    var w = mount(); organ(w, o);
    assert.match(w.says('vi'), /Đã ghép đúng: 0\/8/);
    var name = m.SYSTEMS.find(function (s) { return s.id === RIGHT[o]; });
    SYS.filter(function (s) { return !m.acceptsSystem(o, s); }).forEach(function (s) {
      var x = mount(); organ(x, o); system(x, s);
      assert.match(x.says('vi'), /Chưa khớp\./); assert.match(x.says('en'), /Not a match\./);
      var say = x.root.all(function (e) { return e.getAttribute('data-role') === 'readout'; })[0];
      assert.ok(!say.text('vi').toLowerCase().includes(name.vi.toLowerCase()) && !say.text('en').includes(name.en), o + ' + ' + s + ' names the answer');
      assert.doesNotMatch(say.text('vi'), /ngay lần đầu/);
    });
    match(w, o);
    assert.match(w.says('vi'), /Đúng ngay lần đầu!/);
    assert.match(w.find({ role: 'organ-' + o }).text('vi'), /^✓ /);
  });
  var p = mount(); match(p, 'pancreas', 'digestion');
  assert.match(p.says('vi'), /cả hệ tiêu hoá và hệ nội tiết/);
  readLesson().steps.explore.tasks.forEach(function (t) { assert.doesNotMatch(JSON.stringify(t), /tim|phổi|dạ dày|heart|lung|stomach/i, 'a task names no organ'); });
});

test('controls: built once, pressed state, names in both languages', function () {
  var w = mount();
  checkControls(w, function () { match(w, 'lungs', 'digestion'); match(w, 'heart'); w.press({ role: 'reset' }); });
  organ(w, 'kidneys'); system(w, 'excretion');
  assert.equal(w.find({ role: 'organ-kidneys' }).getAttribute('aria-pressed'), 'true');
  assert.equal(w.find({ role: 'sys-excretion' }).getAttribute('aria-pressed'), 'true');
  assert.equal(w.buttons().filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).length, 2);
});

test('body drawing: liver on the page left, heart and stomach on the page right, diaphragm between, right kidney lower', function () {
  var svg = mount().model.drawBodySvg({ selected: 'heart' });
  function box(cls) {   // all shapes with this class, placed by their enclosing groups
    var out = [], stack = [{ k: 1, x: 0, y: 0 }];
    Array.from(svg.matchAll(/<g\b([^>]*)>|<\/g>|<path\b([^>]*)\/>/g)).forEach(function (t) {
      var top = stack[stack.length - 1];
      if (t[0] === '</g>') { stack.pop(); return; }
      if (t[1] !== undefined) { var v = t[1].match(/-?[\d.]+/g).map(Number); stack.push({ x: top.x + top.k * v[0], y: top.y + top.k * v[1], k: top.k * v[2] }); return; }
      if (attr(t[2], 'class') !== cls) return;
      var p = pathPoints(attr(t[2], 'd')).flat(), xs = p.map(function (q) { return top.x + top.k * q[0]; }), ys = p.map(function (q) { return top.y + top.k * q[1]; });
      out.push({ l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys), x: (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2 });
    });
    assert.ok(out.length, 'shape .' + cls); return out;
  }
  assert.ok(box('liver-shape')[0].x < 130 && box('stomach-shape')[0].x > 130 && box('heart-shape')[0].x > 130);
  var d = box('diaphragm')[0];
  box('lung-shape').concat(box('heart-shape')).forEach(function (o) { assert.ok(o.b < d.b, 'above the diaphragm'); });
  ['liver-shape', 'stomach-shape', 'pancreas-shape', 'kidney-shape', 'gut-shape', 'uterus-shape'].forEach(function (c) { box(c).forEach(function (o) { assert.ok(o.t > d.t + 8, c + ' below the diaphragm'); }); });
  var k = box('kidney-shape'); assert.equal(k.length, 2); assert.ok(k[0].x < 130 && k[1].x > 130 && k[0].t > k[1].t);
  /* the ring goes round its own organ */
  var pairs = { brain: 'brain-shape', heart: 'heart-shape', lungs: 'lung-shape', stomach: 'stomach-shape', pancreas: 'pancreas-shape', kidneys: 'kidney-shape', gonads: 'uterus-shape', femur: 'muscle-shape' };
  Object.keys(pairs).forEach(function (id) {
    var rings = Array.from(mount().model.drawBodySvg({ selected: id }).matchAll(/<ellipse class="organ-ring"([^>]*)\/>/g), function (m) { return m[1]; });
    assert.equal(rings.length, id === 'kidneys' ? 2 : 1);
    box(pairs[id]).forEach(function (b) {
      assert.ok(rings.some(function (r) { return Math.abs(num(r, 'cx') - b.x) < num(r, 'rx') && num(r, 'cy') > b.t && num(r, 'cy') < b.b && num(r, 'ry') >= (b.b - b.t) / 2; }), id + ' inside its ring');
    });
  });
});

test('questions: places, limits, balance, hints', function () {
  var lesson = readLesson();
  checkQuestions(lesson, { 'b8bo-c1': 1, 'b8bo-p1': 1, 'b8bo-p2': 0, 'b8bo-p3': 1, 'b8bo-p4': 2, 'b8bo-p5': 1, 'b8bo-p6': 0, 'b8bo-a2': 1, 'b8bo-a3': 0 });
  checkBalance(lesson);
  checkHints(lesson);
  assert.equal(lesson.steps.hook.answer, 0);
});

test('nothing seen before a question gives it away', function () {
  var lesson = readLesson(), st = states();
  checkSeenBefore(lesson, st, 'b8bo-p5');
  /* b8bo-p1: nothing before it says what the kidneys do with water or blood */
  ['vi', 'en'].forEach(function (l) {
    var list = scenes(lesson, st, l), re = l === 'vi' ? /thận[^.;]*(lọc|nước|máu)/i : /kidneys?[^.;]*(filter|water|blood)/i;
    list.slice(0, list.findIndex(function (s) { return s.name === 'b8bo-p1'; })).forEach(function (s) { assert.doesNotMatch(s.text, re, l + ' ' + s.name); });
    assert.match(questions(lesson)['b8bo-p1'].options[1].feedback[l], re, 'negative: the sentence is recognised');
  });
  /* b8bo-p4 asks for the order of the layers: no picture, line or key point before it may list all of them */
  ['vi', 'en'].forEach(function (l) {
    var list = scenes(lesson, st, l), re = l === 'vi' ? [/\bda\b/i, /mỡ/i, /cơ bám|lớp cơ/i, /xương/i] : [/skin/i, /\bfat\b/i, /muscle/i, /bone/i];
    list.slice(0, list.findIndex(function (s) { return s.name === 'b8bo-p4'; })).forEach(function (s) {
      assert.doesNotMatch(s.text, /→/, s.name);
      if (s.name !== 'chain 1') assert.ok(!re.every(function (r) { return r.test(s.text); }), l + ' ' + s.name + ' lists the layers');
    });
  });
});

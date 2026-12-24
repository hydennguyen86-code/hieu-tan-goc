'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'c8-reaction-rate';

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
/** Points along a path of M, L, H, V, Q, C, Z with absolute numbers (all these figures use): one list for each stroke piece. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQCZ]|[\d.\s,-])+$/, 'path command not measured: ' + d);
  var out = [], at = null, start = null;
  Array.from(d.matchAll(/([MLHVQCZ])([^MLHVQCZ]*)/g)).forEach(function (c) {
    var v = (c[2].match(/-?[\d.]+/g) || []).map(Number);
    if (c[1] === 'M') { at = start = v; return; }
    if (c[1] === 'Z') { out.push(segment(at, start)); at = start; return; }
    if (c[1] === 'H') { out.push(segment(at, [v[0], at[1]])); at = [v[0], at[1]]; return; }
    if (c[1] === 'V') { out.push(segment(at, [at[0], v[0]])); at = [at[0], v[0]]; return; }
    if (c[1] === 'L') { for (var n = 0; n < v.length; n += 2) { out.push(segment(at, [v[n], v[n + 1]])); at = [v[n], v[n + 1]]; } return; }
    var a = at, q = [];
    if (c[1] === 'C') {   // several curves may follow one C
      for (var s = 0; s < v.length; s += 6) {
        for (var j = 0; j <= 100; j++) { var w = j / 100; q.push([0, 1].map(function (k) { return Math.pow(1 - w, 3) * a[k] + 3 * w * Math.pow(1 - w, 2) * v[s + k] + 3 * w * w * (1 - w) * v[s + 2 + k] + Math.pow(w, 3) * v[s + 4 + k]; })); }
        a = [v[s + 4], v[s + 5]];
      }
      out.push(q); at = a; return;
    }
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
        round: tok[2] === 'circle' && fill && fill !== 'none' ? { x: t.x + t.k * num(tok[3], 'cx', 0), y: t.y + t.k * num(tok[3], 'cy', 0), r: t.k * num(tok[3], 'r', 0) } : null,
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
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b || s.round && Math.hypot(Math.max(s.round.x - t.l, t.r - s.round.x), Math.max(s.round.y - t.t, t.b - s.round.y)) <= s.round.r; }).map(function (s) { return s.order; })));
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
  bad(svg('<path d="M180 20 C200 20 210 60 200 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  checkRule91Svg(svg('<line x1="150" y1="50" x2="250" y2="50"/><circle cx="200" cy="50" r="20" fill="#fff"/>' + text(200, 57, 'A')), 'pos');   // a filled disc hides the wire behind its letter
  bad(svg('<line x1="150" y1="50" x2="250" y2="50"/><circle cx="200" cy="50" r="20" fill="none"/>' + text(200, 57, 'A')), /over a drawn line/);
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
    svg: function () { var s = byTag("svg")[0]; return s ? svgText(s) : root.all(function (e) { return e.html.indexOf("<svg") === 0; })[0].html; },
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
var WIDGET = 'c8-reaction-rate/rate-lab';
var PLACES = { 'c8rr-chk1': 0, 'c8rr-p1': 0, 'c8rr-p2': 0, 'c8rr-p3': 0, 'c8rr-a1': 0, 'c8rr-a2': 0 };
var FACTORS = ['conc', 'temp', 'surface', 'catalyst'];
function byClass(svg, c) { return Array.from(svg.matchAll(new RegExp('<(?:circle|rect)[^>]*class="' + c + '"[^>]*>', 'g')), function (m) { return m[0]; }); }
/** Shapes of one kind in the baseline tube (x < 200) and in the test tube, with x measured from the middle of the tube. */
function inTubes(svg, c) {
  var out = [[], []];
  byClass(svg, c).forEach(function (t) { var x = num(t, 'cx', num(t, 'x', 0)), k = x < 200 ? 0 : 1; out[k].push((x - (k ? 295 : 105)) + ',' + num(t, 'cy', num(t, 'y', 0))); });
  return out;
}
/** All 24 settings of the test tube, reached by real clicks. */
function eachState(visit) {
  var w = mount();
  for (var c = 0; c < 2; c++) { for (var t = 0; t < 3; t++) { for (var s = 0; s < 2; s++) { for (var k = 0; k < 2; k++) {
    visit(w, { conc: ['low', 'high'][c], temp: ['cold', 'warm', 'hot'][t], surface: ['chunk', 'powder'][s], catalyst: k === 1 });
    w.press({ factor: 'catalyst' }); } w.press({ factor: 'surface' }); } w.press({ factor: 'temp' }); } w.press({ factor: 'conc' }); }
}

test('c8-reaction-rate/rate-lab: monotonic rate model across all 4 factors, more bubbles only for a faster setting', function () {
  var KL = load({ lessons: [ID] }).KL, M = KL.widgets[WIDGET].model;
  var base = { conc: 'low', temp: 'cold', surface: 'chunk', catalyst: false };
  function change(o) { return Object.assign({}, base, o); }
  assert.equal(M.rate(base), 1);
  assert.equal(M.compare(change({ conc: 'high' }), base), 'faster');
  assert.equal(M.compare(change({ temp: 'warm' }), base), 'faster');
  assert.equal(M.compare(change({ temp: 'hot' }), change({ temp: 'warm' })), 'faster');
  assert.equal(M.compare(change({ surface: 'powder' }), base), 'faster');
  assert.equal(M.compare(change({ catalyst: true }), base), 'faster');
  assert.equal(M.compare(base, base), 'same');
  assert.equal(M.compare(base, change({ catalyst: true })), 'slower');
  assert.deepEqual(Object.keys(M.tasksDone({ testedConc: true, testedSurface: true, testedCatalyst: true })).sort(), ['t-cat', 't-conc', 't-surface']);
  assert.deepEqual(Object.keys(M.tasksDone({})), []);
  var all = []; eachState(function (w, s) { all.push(s); }); assert.equal(all.length, 24);
  all.forEach(function (a) { all.forEach(function (b) { assert.equal(Math.sign(M.bubbles(a) - M.bubbles(b)), Math.sign(M.rate(a) - M.rate(b)), JSON.stringify([a, b])); }); });
});

test('c8-reaction-rate lesson: version, own numbers, bubble counts, equal pieces, black MnO₂, safety, links', function () {
  var env = load({ lessons: [ID] }), L = readLesson(), S = L.steps;
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []);
  assert.equal(L.version, 2);
  /* the SGK note of the first version stays in the widget file */
  assert.ok(fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8').includes('Lưu ý: hệ số × chỉ là mô hình minh hoạ chiều tăng giảm theo SGK, không phải số đo cố định cho mọi phản ứng.'));

  /* Hook: 2 M has more bubbles than 0.2 M; same nail, same liquid level; not the textbook's 5 mL, 0.1 M and 1 M */
  var hook = S.hook.figure.svg, low = byClass(hook, 'bubble-low').length, high = byClass(hook, 'bubble-high').length;
  assert.equal(low, 3); assert.equal(high, 9); assert.ok(high > low); assert.equal((hook.match(/data-nail="1"/g) || []).length, 2);
  assert.doesNotMatch(svgWords(hook, 'vi') + svgWords(hook, 'en'), /nhanh|chậm|fast|slow/i);
  ['vi', 'en'].forEach(function (l) {
    assert.deepEqual(numbersIn(S.hook.scenario[l].replace(/HCl /g, '')), [10, 0.2, 10, 2]); assert.deepEqual(S.hook.options.slice(0, 2).map(function (o) { return numbersIn(o.text[l])[0]; }), [2, 0.2]);
    assert.deepEqual(numbersIn(S.hook.figure.alt[l]), [0.2, 3, 2, 9]);
  });
  assert.equal(S.hook.answer, 0);

  /* Surface area: 1 whole lump and 4 pieces with the same total area */
  var surf = S.why.blocks[0].items[2].svg, whole = byClass(surf, 'piece-whole'), crushed = byClass(surf, 'piece-crushed');
  assert.equal(whole.length, 1); assert.equal(crushed.length, 4);
  function area(list) { return list.reduce(function (a, t) { return a + num(t, 'width') * num(t, 'height'); }, 0); }
  assert.equal(area(whole), area(crushed));

  /* Catalyst: 2.0 g on both scales, MnO₂ drawn black, a language of its own for the decimal comma; "reusable" is left for the check */
  var cat = S.why.blocks[0].items[3], piles = Array.from(cat.svg.matchAll(/<path data-mno2="1"[^>]*fill="([^"]+)"/g), function (m) { return m[1]; });
  assert.deepEqual(piles, ['#1f2937', '#1f2937', '#1f2937']);
  assert.equal(svgWords(cat.svg, 'vi').split('2,0 g').length, 3); assert.equal(svgWords(cat.svg, 'en').split('2.0 g').length, 3);
  assert.doesNotMatch(cat.text.vi + cat.text.en, /dùng lại|reus/);
  assert.doesNotMatch(JSON.stringify(L).replace(/"svg":"(?:[^"\\]|\\.)*"/g, ''), /MnO2|H2O2|CaCO3|CO2/, 'subscripts in every text and alt');

  var warn = S.why.blocks.find(function (b) { return b.type === 'callout' && b.kind === 'warning'; }).text;
  assert.match(warn.vi, /đèn cồn.*than.*H₂O₂ với MnO₂.*HCl chỉ do thầy cô thực hiện.*không bao giờ tự đun hay tự trộn hoá chất/); assert.match(warn.en, /done only by the teacher.*Never heat or mix chemicals/);
  var myth = S.why.blocks.find(function (b) { return b.type === 'callout' && b.kind === 'myth'; }).text;
  assert.doesNotMatch(myth.vi, /1 g|tổng lượng|[Tt]ủ lạnh/, 'does not answer p2 or a3');

  var p1 = S.practice.questions.find(function (q) { return q.kind === 'connect'; });
  assert.ok(p1.figure.svg.includes('<svg')); assert.equal(byClass(p1.figure.svg, 'tablet').length, 2);
  assert.doesNotMatch(p1.figure.alt.vi + p1.figure.alt.en, /chuyển động|faster|moving/); assert.equal((p1.figure.svg.match(/<polygon|<line/g) || []).length, 0, 'no moving particles');
  var red = byClass(p1.figure.svg, 'thermo-level').map(function (t) { return num(t, 'height'); }); assert.ok(red[1] > red[0]);
  assert.match(p1.explain.vi, /chỉ dùng khi người lớn đưa/);
  assert.ok(S.summary.links.some(function (x) { return x.lesson === 'c8-reactions'; })); assert.ok(S.summary.links.some(function (x) { return x.lesson === 'p8-thermal-energy'; }));
});

test('c8-reaction-rate questions: right option in place, amounts recomputed', function () {
  var L = readLesson(), Q = checkQuestions(L, PLACES); checkBalance(L);
  ['vi', 'en'].forEach(function (l) {
    /* p2: 2 g of CaCO₃ = 0.02 mol gives 0.02 mol of CO₂, about 496 mL at 25 °C and 1 bar: neither cup had finished at 1 minute */
    var n = numbersIn(Q['c8rr-p2'].prompt[l]); assert.deepEqual(n, [2, 2, 1, 200, 100]); assert.equal(n[3], 2 * n[4]);
    var total = n[0] / (40 + 12 + 3 * 16) * 24.79 * 1000; near(total, 495.8, 0.1); assert.ok(n[3] < total && n[4] < total);
    /* p4: the same H₂O₂, so the same oxygen; each common error is a real slip with the numbers of the prompt */
    n = numbersIn(Q['c8rr-p4'].prompt[l]); assert.deepEqual(n, [1, 0.5, 0.2, 2, 2]);
    assert.equal(Q['c8rr-p4'].answer, n[1]); assert.notEqual(n[2], Q['c8rr-p4'].answer, 'the mass of MnO₂ is not the answer');
    var slips = Q['c8rr-p4'].commonErrors.map(function (c) { return c.value; }); [n[1] + n[2], n[1] - n[2], 2 * n[1]].forEach(function (v, i) { near(slips[i], v, 1e-9); });
  });
  assert.deepEqual([Q['c8rr-p4'].unit.vi, Q['c8rr-p4'].unit.en], ['g', 'g']);
  assert.doesNotMatch(Q['c8rr-p4'].wrongFeedback.vi + Q['c8rr-p4'].wrongFeedback.en, /0[.,]5|bằng nhau|equal/, 'the hint does not give the answer');
});

test('c8-reaction-rate widget: real events, one task for each button named in its text, nothing is rebuilt', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['t-conc', 't-surface', 't-cat']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], '0 tasks done on initial load'); assert.equal(w.buttons().length, 4);
  w.buttons().forEach(function (b) { assert.equal(b.getAttribute('aria-pressed'), 'false'); });

  /* temperature: three levels, each named on the button; no task */
  ['Ấm', 'Nóng', 'Lạnh'].forEach(function (name, i) { var b = w.press({ factor: 'temp' }); assert.equal(b.text('vi'), 'Nhiệt độ: ' + name); assert.equal(b.text('en'), 'Temperature: ' + ['Warm', 'Hot', 'Cold'][i]); assert.equal(b.getAttribute('aria-pressed'), i < 2 ? 'true' : 'false'); });
  assert.deepEqual(w.calls, []);

  /* each task by the words of its text */
  [['conc', /nồng độ 2 M/], ['surface', /bột mịn/], ['catalyst', /chất xúc tác/]].forEach(function (f, i) {
    assert.match(tasks[i].text.vi, f[1]); assert.match(w.press({ factor: f[0] }).text('vi').toLowerCase(), new RegExp(f[1].source.toLowerCase()));
    assert.deepEqual(w.calls, tasks.slice(0, i + 1).map(function (t) { return t.id; }));
  });
  FACTORS.concat(FACTORS).forEach(function (f) { w.press({ factor: f }); }); assert.equal(w.calls.length, 3, 'each task once');
  var c = mount(); checkControls(c, function () { FACTORS.forEach(function (f) { c.press({ factor: f }); }); });

  /* negative: camel-case events never fire in the app */
  var broken = mount(function (s) { return s.replace(/\bonclick:/g, 'onClick:'); }); FACTORS.forEach(function (f) { broken.press({ factor: f }); }); assert.deepEqual(broken.calls, []);
});

test('c8-reaction-rate widget: tubes and messages true in all 24 states', function () {
  var M = load({ lessons: [ID] }).KL.widgets[WIDGET].model, first = null;
  eachState(function (w, s) {
    var svg = w.svg(), V = w.says('vi'), E = w.says('en'), where = JSON.stringify(s), b = inTubes(svg, 'bubble'), solid = inTubes(svg, 'solid');
    var isBase = s.conc === 'low' && s.temp === 'cold' && s.surface === 'chunk' && !s.catalyst;
    first = first || JSON.stringify(b[0]); assert.equal(JSON.stringify(b[0]), first, 'the baseline tube never changes');
    assert.equal(b[1].length, M.bubbles(s), where); assert.equal(b[1].length > b[0].length, !isBase, where);
    if (isBase) { assert.deepEqual(b[1], b[0], 'equal tubes look equal'); assert.deepEqual(solid[1], solid[0]); }
    assert.equal(/Bằng ống chuẩn/.test(svg), isBase); assert.equal(/Nhanh hơn ống chuẩn/.test(svg), !isBase); assert.equal(/Faster than the baseline/.test(svg), !isBase);
    /* the same amount of solid as a lump and as powder */
    var A = byClass(svg, 'solid').map(function (t) { return [num(t, 'x') > 200, num(t, 'width') * num(t, 'height')]; }), sum = [0, 0]; A.forEach(function (a) { sum[a[0] ? 1 : 0] += a[1]; }); assert.equal(sum[0], sum[1]);
    var grains = byClass(svg, 'catalyst'); assert.equal(grains.length, s.catalyst ? 4 : 0); grains.forEach(function (g) { assert.equal(attr(g, 'fill'), '#111827'); });
    assert.ok(V.includes('Ống thử: ' + (s.conc === 'high' ? '2 M' : '0,2 M') + ', ' + { cold: 'lạnh', warm: 'ấm', hot: 'nóng' }[s.temp] + ', ' + (s.surface === 'powder' ? 'dạng bột mịn' : 'dạng viên')), V);
    assert.equal(/Đã thêm chất xúc tác/.test(V), s.catalyst); assert.equal(/Catalyst added/.test(E), s.catalyst); assert.match(V, /do thầy cô thực hiện/); assert.match(E, /done by the teacher/);
    assert.doesNotMatch(svg + V + E, /gấp|×|times|nguyên|intact|unchanged|dùng lại|SGK/, 'no invented number, no answer of the check');
  });
});

test('c8-reaction-rate reading order: no result, number set or right option was seen before its question', function () {
  var states = []; eachState(function (w) { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  /* p4 states 0.5 g for the first portion on purpose: seeing that the second portion must give the same is the whole question */
  var L = readLesson(), own = ['vi c8rr-p4 prints its own answer', 'en c8rr-p4 prints its own answer'];
  assert.deepEqual(seenBefore(L, states).filter(function (m) { return own.indexOf(m) < 0; }), []);
  /* negative cases */
  var p2 = questions(L)['c8rr-p2'], ans = { vi: right(p2, 'vi'), en: right(p2, 'en') };
  assert.ok(seenBefore(L, states.concat([ans])).some(function (m) { return m.includes('c8rr-p2') && /already in widget/.test(m); }));
  L.steps.why.blocks[1].text = p2.prompt; assert.ok(seenBefore(L, states).some(function (m) { return m.includes('c8rr-p2') && /: data /.test(m); }));
  L.steps.why.blocks[0].items[0].text = { vi: 'Khí nặng 0,5 g.', en: 'The gas weighs 0.5 g.' }; assert.ok(seenBefore(L, states).some(function (m) { return /c8rr-p4.*already in chain 1/.test(m); }));
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 11);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, s) { checkRule91Svg(w.svg(), 'widget ' + JSON.stringify(s)); });
});

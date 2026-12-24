'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('node:fs');
var path = require('node:path');
var vm = require('node:vm');
var load = require('./helpers').load;

var ID = 'c8-lab-safety';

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
var WIDGET = 'c8-lab-safety/lab-check';
var KEY = { 'pour-label-up': true, 'return-leftover': false, 'heat-away': true, 'sniff-direct': false, 'dc-led-resistor': true, 'wet-hands-plug': false };
var PLACES = { 'c8ls-c1': 1, 'c8ls-p1': 1, 'c8ls-p2': 0, 'c8ls-p3': 1, 'c8ls-p4': 1, 'c8ls-p5': 0, 'c8ls-p6': 1, 'c8ls-a1': 1 };
/** Every state a pupil can see: each case open, answered wrong, answered right. */
function eachState(visit) {
  Object.keys(KEY).forEach(function (id) {
    [null, false, true].forEach(function (right) {
      var w = mount(); w.press({ case: id });
      if (right !== null) w.press({ choice: (right ? KEY[id] : !KEY[id]) ? 'safe' : 'unsafe' });
      visit(w, id, right);
    });
  });
}
function judge(w, id, right) { w.press({ case: id }); w.press({ choice: (right === false ? !KEY[id] : KEY[id]) ? 'safe' : 'unsafe' }); }

test('c8-lab-safety widget model validates safety rules and chemical labels', function () {
  var m = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  assert.equal(m.RULES.length, 6);
  Object.keys(KEY).forEach(function (id) { assert.equal(m.isSafe(id), KEY[id], id); });
  assert.equal(m.isSafe('nonexistent'), null);
  assert.equal(m.LABELS.length, 3);
  assert.equal(m.readLabel('naoh').formula, 'NaOH');
  assert.equal(m.readLabel('hcl').formula, 'HCl 37%');
  assert.equal(m.readLabel('o2').name, 'Oxygen');
  assert.equal(m.readLabel('unknown'), null);
  assert.deepEqual(Array.from(m.tasksDone({ checkedChem: 0, checkedElec: 0, correctCount: 0 })), []);
  assert.deepEqual(Array.from(m.tasksDone({ checkedChem: 1, checkedElec: 0, correctCount: 1 })), ['chemical']);
  assert.deepEqual(Array.from(m.tasksDone({ checkedChem: 2, checkedElec: 2, correctCount: 4 })), ['chemical', 'electric', 'four']);
});

test('c8-lab-safety lesson: version, links, counted figures, circuit order and polarity', function () {
  var env = load({ lessons: [ID] }), L = readLesson(), Q = checkQuestions(L, PLACES);
  assert.deepEqual(Array.from(env.KL.validate.lesson(env.KL.lessons[ID])), []);
  assert.equal(L.version, 2);
  assert.ok(L.summary.vi.length <= 140 && L.summary.en.length <= 140, 'summary within 140 chars');
  var targets = L.steps.summary.links.map(function (l) { return l.lesson; });
  assert.ok(targets.indexOf('c8-reactions') !== -1 && targets.indexOf('p8-circuits') !== -1);
  checkBalance(L);

  /* 3 pictograms: flame, corrosion (two tubes, a bar, a hand), skull; concentrated HCl carries the corrosion sign */
  var chain = L.steps.why.blocks[0].items, haz = chain[1].svg;
  assert.deepEqual(Array.from(haz.matchAll(/data-hazard="([^"]+)"/g), function (m) { return m[1]; }), ['flammable', 'corrosive', 'toxic']);
  ['data-sign="flame"', 'data-sign="corrosive"', 'data-part="bar"', 'data-part="hand"', 'data-sign="skull"'].forEach(function (k) { assert.equal(haz.split(k).length, 2, k); });
  assert.equal((haz.match(/<polygon data-hazard="[a-z]+" [^>]*fill="#ffffff" stroke="#dc2626"/g) || []).length, 3, 'red frame, white field');
  var hook = L.steps.hook.figure.svg; assert.ok(hook.includes('data-sign="corrosive"')); assert.ok(!hook.includes('>!<'));
  assert.equal((chain[2].svg.match(/data-tool="/g) || []).length, 4, 'picBench draws exactly 4 lab tools');

  /* p5: from the red + along the top wire, the current meets the LED before the resistor on the bottom wire (right to left) */
  var p5 = Q['c8ls-p5'], c = p5.figure.svg; assert.equal(p5.kind, 'connect');
  assert.ok(c.includes('DC 6 V') && c.includes('>+<') && c.includes('>–<'));
  var plus = /<circle cx="56" cy="(\d+)" r="15" fill="#dc2626"/.exec(c), minus = /<circle cx="56" cy="(\d+)" r="15" fill="#0f172a"/.exec(c); assert.ok(+plus[1] < +minus[1], '+ on the top wire');
  var led = /<circle cx="(\d+)" cy="220" r="18"/.exec(c), res = /<rect x="(\d+)" y="210" width="54"/.exec(c); assert.ok(+led[1] > +res[1] + 54, 'LED first, then the resistor');
  var tri = /<polygon points="300,213 300,227 288,220"/.exec(c); assert.ok(tri, 'the LED points along the current, to the left');

  /* p6: 6 V from cells of 1.5 V; a1: only the 15 V scale holds 6 V */
  ['vi', 'en'].forEach(function (l) {
    var n = numbersIn(Q['c8ls-p6'].prompt[l]); assert.deepEqual(n, [6, 1.5, 0]);
    assert.deepEqual(Q['c8ls-p6'].options.map(function (o) { return numbersIn(o.text[l])[0] * n[1] === n[0] && o.text[l].includes('Reset'); }), [false, true, false]);
    n = numbersIn(Q['c8ls-a1'].prompt[l]); assert.deepEqual(n, [6, 3, 15]);
    assert.deepEqual(Q['c8ls-a1'].options.map(function (o) { return numbersIn(o.text[l].split(/;|,/).pop()).pop() > n[0]; }), [false, true, false]);
    assert.deepEqual(numbersIn(Q['c8ls-p1'].options[1].text[l]).sort(), [100, 37]); assert.equal(numbersIn(Q['c8ls-p1'].options[1].feedback[l]).pop(), 100 - 37);
  });
  assert.match(right(Q['c8ls-p6'], 'vi'), /^4 viên pin/);
});

test('c8-lab-safety safety words: only the teacher, no tasting, no mixing back, skin, eyes, water near 220 V', function () {
  var L = readLesson(), Q = questions(L);
  var warn = L.steps.why.blocks.filter(function (b) { return b.type === 'callout' && b.kind === 'warning'; }).map(function (b) { return b.text; }); assert.equal(warn.length, 2);
  assert.match(warn[0].vi, /Không tự làm thí nghiệm .*hoá chất, đèn cồn hay điện 220 V ở nhà.*Chỉ thầy cô pha loãng acid: rót từ từ acid vào nước, không ngược lại.*báo thầy cô/);
  assert.match(warn[0].en, /Never experiment at home .*alcohol lamps, or 220 V.*Only the teacher dilutes acid: acid slowly into water, never the reverse.*tell the teacher/);
  var r6 = L.steps.review.cards.find(function (c) { return c.id === 'c8ls-r6'; }).back;
  [warn[1], r6, Q['c8ls-p2'].explain].forEach(function (t) {
    assert.match(t.vi, /dưới vòi nước chảy nhiều phút.*mắt: rửa nước sạch ít nhất 15 phút, giữ mi mắt mở, rồi đi khám/); assert.match(t.vi, /thầy cô/);
    assert.match(t.en, /running water for many minutes.*eyes: rinse with clean water for at least 15 minutes, .*eyelids open, then get medical help/); assert.match(t.en, /teacher/);
  });
  assert.match(warn[1].vi, /không tự trung hoà/); assert.match(r6.vi, /chỉ thầy cô rót từ từ acid vào nước, không bao giờ ngược lại/);
  var c2 = L.steps.why.blocks[0].items[1].text; assert.match(c2.vi, /không nếm, không ngửi; không đổ hoá chất thừa lại lọ/); assert.match(c2.en, /Never touch, taste, or sniff/);
  assert.match(L.steps.hook.scenario.vi, /cô giáo rót/);
  assert.match(Q['c8ls-c1'].prompt.vi, /^Thầy cô/); assert.match(Q['c8ls-c1'].explain.vi, /NaOH chỉ do thầy cô lấy/); assert.match(Q['c8ls-c1'].explain.en, /Only the teacher handles NaOH/);
  assert.match(Q['c8ls-p3'].prompt.vi, /^Thầy cô đun/); assert.match(Q['c8ls-p3'].explain.vi, /Đèn cồn chỉ do thầy cô dùng/);
  /* open question: nobody touches the plug, the teacher cuts the power first, NaOH is collected by the teacher */
  var a2 = Q['c8ls-a2']; assert.equal(a2.type, 'open'); assert.equal(a2.points.length, 3);
  assert.match(a2.model.vi, /lùi ra.*gọi thầy cô; thầy cô ngắt điện ở cầu dao trước/); assert.match(a2.model.en, /Step back.*switches off the power at the breaker first/);
  assert.match(a2.points[0].vi, /^Không chạm phích cắm/); assert.match(a2.points[2].vi, /không đổ bồn rửa, không đổ lại lọ/); assert.match(a2.explain.vi, /không chạm vào gì/);
  /* the widget never tells a pupil that dry hands are enough to plug in 220 V */
  var m = load({ lessons: [ID] }).KL.widgets[WIDGET].model, w6 = m.RULES.find(function (r) { return r.id === 'wet-hands-plug'; });
  assert.match(w6.whyVi, /Học sinh không tự cắm: chỉ thầy cô cắm nguồn/); assert.match(w6.whyEn, /Students never plug it in: only the teacher does/);
});

test('c8-lab-safety widget: real events, tasks only for right first answers, nothing is rebuilt', function () {
  var tasks = readLesson().steps.explore.tasks, w = mount();
  assert.deepEqual(tasks.map(function (t) { return t.id; }), ['chemical', 'electric', 'four']); assert.ok(tasks.every(function (t) { return t.auto === true; }));
  assert.deepEqual(w.calls, [], '0 tasks done on initial load');
  Object.keys(KEY).forEach(function (id) { assert.equal(w.press({ case: id }).getAttribute('aria-pressed'), 'true'); }); assert.deepEqual(w.calls, [], 'looking at the cases does nothing');

  /* wrong everywhere: nothing; the other button right after a wrong answer does not count either */
  Object.keys(KEY).forEach(function (id) { judge(w, id, false); assert.match(w.says('vi'), /Chưa đúng/); w.press({ choice: KEY[id] ? 'safe' : 'unsafe' }); assert.match(w.says('vi'), /Chưa đúng/); });
  assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /0\/6/);
  /* opened again later, the right answer counts */
  judge(w, 'pour-label-up'); assert.deepEqual(w.calls, ['chemical']); assert.match(w.says('vi'), /Chính xác!.*1\/6/); assert.match(w.svg(), /data-mark="safe"/);
  judge(w, 'return-leftover'); assert.deepEqual(w.calls, ['chemical']); assert.match(w.svg(), /data-mark="unsafe"/);
  judge(w, 'dc-led-resistor'); assert.deepEqual(w.calls, ['chemical', 'electric']); assert.match(w.says('en'), /3\/6/);
  judge(w, 'wet-hands-plug'); assert.deepEqual(w.calls, ['chemical', 'electric', 'four']);
  judge(w, 'heat-away'); judge(w, 'sniff-direct'); assert.equal(w.calls.length, 3, 'each task once'); assert.match(w.says('en'), /6\/6/);
  w.press({ case: 'pour-label-up' }); assert.match(w.says('vi'), /Chính xác!/); assert.equal(w.press({ choice: 'unsafe' }).getAttribute('aria-pressed'), 'false', 'a solved case stays solved');

  /* four chemical cases alone leave the electrical task open */
  var c = mount(); ['pour-label-up', 'return-leftover', 'heat-away', 'sniff-direct'].forEach(function (id) { judge(c, id); }); assert.deepEqual(c.calls, ['chemical', 'four']);
  c = mount(); checkControls(c, function () { judge(c, 'heat-away'); judge(c, 'wet-hands-plug', false); });

  /* negative: camel-case events never fire in the app */
  var broken = mount(function (s) { return s.replace(/\bonclick:/g, 'onClick:'); }); judge(broken, 'pour-label-up'); assert.deepEqual(broken.calls, []);
  /* negative: the old rule (the second try counts at once) is caught */
  var old = mount(function (s) { return s.replace('if (state.answer !== null) return;', ''); }); old.press({ choice: 'unsafe' }); old.press({ choice: 'safe' }); assert.deepEqual(old.calls, ['chemical']);
});

test('c8-lab-safety widget: no answer on screen before the choice', function () {
  var m = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  eachState(function (w, id, r) {
    var V = w.says('vi'), svg = w.svg(), why = m.RULES.find(function (x) { return x.id === id; }).whyVi;
    assert.equal(V.includes(why), r !== null, id + ' explanation only after a choice');
    assert.equal(/data-mark/.test(svg), r === true, id); assert.match(V, /\d\/6/);
  });
});

test('c8-lab-safety reading order: no result, number set or right option was seen before its question', function () {
  var states = []; eachState(function (w) { states.push({ vi: w.says('vi') + ' ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + svgWords(w.svg(), 'en') }); });
  checkSeenBefore(readLesson(), states, 'c8ls-a1');
});

test('Rule 91: every figure and every widget state (4 edges, sizes, overlaps, strokes) + negative cases', function () {
  rule91Negatives();
  var figs = allSvgs(readLesson().steps); assert.ok(figs.length >= 8);
  figs.forEach(function (f) { checkRule91Svg(f[1], f[0]); });
  eachState(function (w, id, r) { checkRule91Svg(w.svg(), 'widget ' + id + ' ' + r); });
});

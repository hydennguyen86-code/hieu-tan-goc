'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm8-similar-right';
const WIDGET = 'm8-similar-right/shadow-homothety';

/* ================= Rule 91: every figure and widget state is measured from its own SVG. Text width = 0.55 x size x characters; VI and shared
 * text >= 21, EN >= 18 at width 400; 2 px from all four edges; <g translate/scale> measured; no two labels on top of each other in VI, EN or
 * VI+EN mode; no drawn stroke, arc or frame line through a label (EN also at the VI baseline, where css/app.css lifts it in EN mode);
 * text shared by both languages carries no vi/en class, or it would vanish in EN mode. ================= */
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
function seg(a, b) {
  const n = Math.max(1, Math.ceil(dist(a, b) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
/** Circular arc of an SVG path (x-rotation 0), sampled. */
function arc(p, r, large, sweep, q) {
  const h = dist(p, q) / 2; r = Math.max(r, h);
  const m = mid(p, q), s = (large === sweep ? -1 : 1) * Math.sqrt(r * r - h * h) / (2 * h);
  const c = [m[0] - s * (q[1] - p[1]), m[1] + s * (q[0] - p[0])];
  const a0 = Math.atan2(p[1] - c[1], p[0] - c[0]);
  let da = Math.atan2(q[1] - c[1], q[0] - c[0]) - a0;
  if (sweep && da < 0) da += 2 * Math.PI;
  if (!sweep && da > 0) da -= 2 * Math.PI;
  return Array.from({ length: 25 }, (_, i) => [c[0] + r * Math.cos(a0 + da * i / 24), c[1] + r * Math.sin(a0 + da * i / 24)]);
}
const polyPts = (tag) => attr(tag, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number));
function outline(kind, tag, where) {   // list of points every 2 px along the drawn stroke
  if (kind === 'line') return seg([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'circle') { const r = num(tag, 'r', 0); return Array.from({ length: 180 }, (_, i) => [num(tag, 'cx', 0) + r * Math.cos(i * Math.PI / 90), num(tag, 'cy', 0) + r * Math.sin(i * Math.PI / 90)]); }
  if (kind === 'path') {
    const d = attr(tag, 'd'), out = []; let at = [0, 0];
    assert.match(d, /^[MLHVhvAZ\d\s.,-]+$/, where + ': only M L H V h v A paths are measured');
    for (const c of d.matchAll(/([MLHVhvA])([^MLHVhvA]*)/g)) {
      const v = c[2].trim().split(/[\s,]+/).map(Number);
      let to = [v[0], v[1]];
      if (c[1] === 'H') to = [v[0], at[1]]; if (c[1] === 'V') to = [at[0], v[0]];
      if (c[1] === 'h') to = [at[0] + v[0], at[1]]; if (c[1] === 'v') to = [at[0], at[1] + v[0]];
      if (c[1] === 'A') { to = [v[5], v[6]]; out.push(...arc(at, v[0], v[3], v[4], to)); } else if (c[1] !== 'M') out.push(...seg(at, to));
      at = to;
    }
    return out;
  }
  let p;
  if (kind === 'rect') { const x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0); p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; } else p = polyPts(tag);
  return p.flatMap((a, i) => (i + 1 < p.length ? seg(a, p[i + 1]) : kind === 'polyline' ? [a] : seg(a, p[0])));
}
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan|<ellipse/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  const shapes = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0 }];
  let biId = 0, order = 0;
  const shift = (top, tag) => {
    const r = { k: top.k, x: top.x, y: top.y, bi: top.bi };
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.k * v[0]; r.y += r.k * (v[1] || 0); }
      else if (t[1] === 'scale' && v.length === 1 && v[0] > 0) r.k *= v[0];
      else assert.fail(where + ': ' + t[0] + ' is not measured');
    }
    return r;
  };
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|polygon|polyline|path)\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) { const t = shift(top, tok[1]); if (/\bbi-svg\b/.test(attr(tok[1], 'class') || '')) t.bi = ++biId; stack.push(t); }
    else if (tok[2]) {
      const t = shift(top, tok[3]), p = outline(tok[2], tok[3], where).map((q) => [t.x + t.k * q[0], t.y + t.k * q[1]]), xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attr(tok[3], 'fill');
      shapes.push({ order, kind: tok[2], p, drawn: attr(tok[3], 'stroke') !== 'none', l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
    } else {
      const a = tok[4], t = shift(top, a), txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      const cls = (attr(a, 'class') || '').split(' '), size = t.k * num(a, 'font-size', 0), w = txt.length * 0.55 * size, x = t.x + t.k * num(a, 'x', 0), y = t.y + t.k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, y, fs: size, l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: t.bi });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  const lifted = [];
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v && !e) continue;   // one shared text
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    lifted.push(Object.assign({}, e, { y: v.y, t: v.y - 0.76 * e.fs, b: v.y + 0.2 * e.fs, vi: false, en: true, lifted: true }));
  }
  texts.concat(lifted).forEach((t) => {
    const name = where + ' "' + t.txt + '"' + (t.lifted ? ' (EN mode)' : '');
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(/\bcm\b/g, ''))), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.drawn && s.order > back && s.p.some((q) => q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1));
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
  });
  const modes = { vi: texts.filter((t) => !t.en), en: texts.filter((t) => !t.vi && !t.en).concat(lifted), both: texts };
  Object.keys(modes).forEach((m) => modes[m].forEach((a, i) => modes[m].slice(i + 1).forEach((b) => {
    assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
  })));
  return texts;
}
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, size, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 21) + '">' + s + '</text>';
  const pair = (enSize, viSize, vi, en, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 21) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + (enY || 65) + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base edge') + '</text></g>';
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(385, 56, 'ABCD')), /canvas overflow/);                                   // right
  bad(svg(text(15, 56, 'ABCD')), /canvas overflow/);                                    // left
  bad(svg(text(200, 14, 'ABCD')), /vertical overflow/);                                 // top
  bad(svg(text(200, 117, 'ABCD')), /vertical overflow/);                                // bottom
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, 'ABCD') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="translate(0 -30)">' + text(200, 40, 'AB') + '</g>'), /vertical overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'AB') + '</g>'), /font-size/);
  bad(svg(text(200, 56, 'AB', 20)), /font-size 20/);
  bad(svg(pair(18, 20)), /font-size 20/);
  bad(svg(pair(17)), /font-size 17/);
  bad(svg(text(200, 56, 'AB') + text(210, 62, 'CD')), /\(vi\): label overlap/);
  bad(svg(pair(18) + text(100, 72, 'AB')), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'AB') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<rect x="190" y="20" width="100" height="80" fill="none" stroke="#000"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg('<path d="M200,90 v-70" fill="none" stroke="#000"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M170,50 A30,30 0 0,1 230,50" fill="none" stroke="#000"/>' + text(200, 30, 'AB')), /over a drawn path/);
  bad(svg('<line x1="50" y1="66" x2="150" y2="66" stroke="#000"/>' + pair(18)), /"Base edge": text over a drawn line/);
  bad(svg(pair(18, 21, 'DE', 'DE')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">8 cm</text>'), /outside bi-svg|both languages/);   // would vanish in EN mode
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
}
function allSvgs(root) {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach((k) => {
      if (typeof v[k] === 'string' && v[k].startsWith('<svg')) figs.push([trail + '.' + k, v[k]]);
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root, 'steps');
  return figs;
}
/* ---- reading a figure ---- */
const tags = (svg, kind) => Array.from(svg.matchAll(new RegExp('<' + kind + '\\b([^>]*?)/?>', 'g')), (m) => m[1]);
const lines = (svg) => tags(svg, 'line').map((t) => Object.assign([[num(t, 'x1'), num(t, 'y1')], [num(t, 'x2'), num(t, 'y2')]], { stroke: attr(t, 'stroke'), dash: attr(t, 'stroke-dasharray'), w: num(t, 'stroke-width') }));
const polys = (svg) => tags(svg, 'polygon').map(polyPts);
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b);
const same = (p, q, tol, msg) => assert.ok(dist(p, q) <= tol, (msg || '') + ' ' + p + ' vs ' + q);

/* ================= The widget with the app's own KL.ui.h (js/components.js: addEventListener(k.slice(2))) on a small DOM ================= */
function makeDoc() {
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.value = ''; this.parentNode = null; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; },
    get textContent() { return this.own + this.children.map((c) => c.textContent).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener(k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild(c) { if (c.tag === '#frag') { c.children.slice().forEach(this.appendChild, this); return c; } this.children.push(c); c.parentNode = this; return c; },
    removeChild(c) { this.children = this.children.filter((x) => x !== c); c.parentNode = null; return c; },
    dispatch(type) { (this.ls[type] || []).forEach((f) => f({ type, target: this, currentTarget: this })); },
    all(pred, out = []) { if (pred(this)) out.push(this); this.children.forEach((c) => c.all(pred, out)); return out; },
    text(lang) { return this.className === (lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map((c) => c.text(lang)).join(''); },
    html() { return this.tag === '#text' ? this.own : '<' + this.tag + Object.keys(this.attrs).map((k) => ' ' + k + '="' + this.attrs[k] + '"').join('') + '>' + this.own + this.children.map((c) => c.html()).join('') + '</' + this.tag + '>'; }
  };
  return { createElement: (t) => new El(t), createElementNS: (_, t) => new El(t), createTextNode: (s) => { const n = new El('#text'); n.own = String(s); return n; }, createDocumentFragment: () => new El('#frag') };
}
const readLesson = () => JSON.parse(JSON.stringify(load({ lessons: [ID] }).KL.lessons[ID]));
/** Mounts the widget of the lesson; edit(source) lets a negative case break the file first. */
function mount(edit) {
  const env = load({ lessons: [ID] }), KL = env.KL, calls = [];
  env.ctx.document = makeDoc();
  ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach(env.run);
  let src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { const changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete KL.widgets[WIDGET];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  const root = env.ctx.document.createElement('div');
  KL.widgets[WIDGET](root, { done: (t) => calls.push(t) });
  const byTag = (t) => root.all((e) => e.tag === t);
  return {
    root, calls,
    ranges: () => byTag('input'), buttons: () => byTag('button'),
    /** what a mouse, finger or arrow key does to a range input: a new value inside min/max/step, then an "input" event */
    drag(i, value) {
      const r = byTag('input')[i], a = r.attrs;
      assert.ok(value >= +a.min && value <= +a.max && Math.abs((value - a.min) / a.step - Math.round((value - a.min) / a.step)) < 1e-9, 'reachable value ' + value);
      r.value = String(value); r.dispatch('input');
    },
    nudge(i, steps) { const r = byTag('input')[i]; this.drag(i, Number(r.value) + steps * Number(r.attrs.step)); },
    places(i) { const a = byTag('input')[i].attrs, out = []; for (let v = +a.min; v <= +a.max + 1e-9; v += +a.step) out.push(+v.toFixed(4)); return out; },
    click(label) { const b = byTag('button').find((x) => x.text('vi') === label || x.text('en') === label); assert.ok(b, 'button "' + label + '"'); b.dispatch('click'); return b; },
    pressed: () => byTag('button').filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.text('vi')),
    svg: () => byTag('svg')[0].html(),
    says: (lang) => root.all((e) => /^wk-(readout|msg)/.test(e.className)).map((e) => e.text(lang)).join(' | ')
  };
}
/** Labelled sliders, buttons that tell their state, controls that survive use (a drag is not cut off). */
function checkControls(w, use) {
  const before = w.ranges().concat(w.buttons());
  assert.ok(w.ranges().length && w.ranges().every((r) => (r.attrs['aria-label'] || '').length > 5), 'aria-label on every slider');
  use();
  const after = w.ranges().concat(w.buttons());
  assert.equal(after.length, before.length);
  after.forEach((el, i) => assert.equal(el, before[i], 'the control in use is not rebuilt'));
  w.buttons().forEach((b) => { assert.match(b.getAttribute('aria-pressed') || '', /^(true|false)$/); assert.match(b.parentNode.className, /\bwk-seg\b/, 'pressed state has CSS only inside .wk-seg'); });
}

/* ================= Reading order: what a pupil has already seen before each question ================= */
const plain = (s) => s.replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase();
const UNIT = '(cm²|m²|cm³|cm|m|°|lần|times)(?![a-zà-ỹ²³])';
const measures = (s) => Array.from(plain(s).matchAll(new RegExp('(?<![\\d.√])(\\d+(?:\\.\\d+)?)( |(?=°))' + UNIT, 'g')), (m) => m[1] + ' ' + (m[3] === 'times' ? 'lần' : m[3]));
const numbers = (s) => Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), (m) => Number(m[0]));
const svgWords = (svg, lang) => Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter((m) => attr(m[1], 'class') !== (lang === 'vi' ? 'en' : 'vi')).map((m) => m[2]).join(' · ');
function wordsIn(v, lang) {
  const out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.startsWith('<svg')) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach((k) => walk(o[k]));
  })(v);
  return out.join(' · ');
}
const right = (q, lang) => q.options.find((o) => o.correct).text[lang];
/** Scenes in the order of the app. A widget state is { vi, en, results: [numbers shown as results],
 *  inputs: optional (question) => true when the figure on screen has the sizes of that question; without it, all numbers in the text count }. */
function scenes(lesson, states, lang) {
  const S = lesson.steps, out = [];
  const add = (name, v, q, results, inputs) => out.push({ name, text: typeof v === 'string' ? v : wordsIn(v, lang), q: q || null, results, inputs });
  add('hook', S.hook);
  add('explore', [S.explore.intro, S.explore.tasks]);
  states.forEach((s, i) => add('widget state ' + i, s[lang], null, s.results || [], s.inputs));
  S.why.blocks.forEach((b, i) => {
    if (b.type === 'chain') b.items.forEach((it, j) => add('chain ' + (j + 1), it));
    else add(b.question ? b.question.id : 'why ' + i, b.question || b, b.question);
  });
  S.summary.keyPoints.forEach((k, i) => add('key point ' + (i + 1), k));
  add('summary', [S.summary.figure, S.summary.links]);
  S.practice.questions.concat(S.apply.questions).forEach((q) => add(q.id, q, q));
  return out;
}
/** Every question whose result, or whose whole set of given numbers, was already on screen earlier (widget: any state). */
function seenBefore(lesson, states) {
  const bad = [];
  ['vi', 'en'].forEach((lang) => {
    const list = scenes(lesson, states, lang);
    list.forEach((sc, i) => {
      if (!sc.q || !sc.q.options) return;
      const ans = plain(right(sc.q, lang)), res = /[a-zà-ỹ]{3,}/.test(ans.replace(/lần|times/g, '')) ? [] : measures(ans), fig = sc.q.figure ? sc.q.figure : null;
      const own = sc.q.prompt[lang] + ' ' + (fig ? svgWords(fig.svg, lang) + ' ' + fig.alt[lang] : '');
      const holds = (t) => (res.length ? res.every((m) => measures(t).includes(m)) : plain(t).includes(ans));
      if (holds(own)) bad.push(lang + ' ' + sc.q.id + ' prints its own answer');
      const given = [...new Set(measures(own))];
      list.slice(0, i).forEach((old) => {
        if (holds(old.text)) bad.push(lang + ' ' + sc.q.id + ': answer "' + ans + '" already in ' + old.name);
        if (old.results && res.length === 1 && !/ lần$/.test(res[0]) && old.results.some((n) => Math.abs(n - parseFloat(res[0])) < 1e-6)) bad.push(lang + ' ' + sc.q.id + ': result ' + res[0] + ' already in ' + old.name);
        /* a question or the hook writes units; a chain line, callout, figure or widget line may show the bare numbers */
        const has = old.q || old.name === 'hook' ? given.every((m) => measures(old.text).includes(m)) : old.inputs ? old.inputs(sc.q) : given.every((m) => numbers(old.text).includes(parseFloat(m)));
        if (given.length >= 2 && has) bad.push(lang + ' ' + sc.q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
function checkSeenBefore(lesson, states, id) {
  assert.deepEqual(seenBefore(lesson, states), []);
  const q = lesson.steps.practice.questions.concat(lesson.steps.apply.questions).find((x) => x.id === id);
  const caught = (l, s, re) => assert.ok(seenBefore(l, s).some((m) => m.includes(id) && re.test(m)), 'negative case ' + re);
  caught(lesson, states.concat([{ vi: right(q, 'vi'), en: right(q, 'en') }]), /answer .* already in widget/);
  caught(lesson, states.concat([{ vi: '', en: '', results: [parseFloat(plain(right(q, 'vi')))] }]), /result .* already in widget/);
  const copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks[1].text = q.prompt;
  caught(copy, states, /data .* already in why/);
  const twin = JSON.parse(JSON.stringify(lesson));
  twin.steps.why.blocks.find((b) => b.question).question.explain = q.prompt;
  caught(twin, states, /data .* already in/);
}
function questionMap(lesson) {
  const out = {};
  lesson.steps.why.blocks.filter((b) => b.question).map((b) => b.question).concat(lesson.steps.practice.questions, lesson.steps.apply.questions).forEach((q) => { out[q.id] = q; });
  return out;
}
const wordCount = (s) => s.split(/\s+/).filter(Boolean).length;
/** The right option is the first one in every question of this lesson; options differ; VI and EN carry the same numbers. */
function checkQuestions(lesson, ids) {
  const Q = questionMap(lesson), sorted = (s) => numbers(s).sort((a, b) => a - b);
  assert.deepEqual(Object.keys(Q), ids);
  ids.forEach((id) => {
    const q = Q[id];
    assert.deepEqual(q.options.map((o) => !!o.correct), [true, false, false], id + ' correct place');
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 3, id + ' options differ'));
    [q.prompt, q.explain].concat(q.options.map((o) => o.text), q.options.map((o) => o.feedback), q.figure ? [q.figure.alt] : []).forEach((b) => assert.deepEqual(sorted(b.vi), sorted(b.en), id + ' same numbers in VI and EN: ' + b.vi));
  });
  lesson.steps.why.blocks[0].items.forEach((it) => assert.ok(wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 24, 'chain line <= 24 words'));
  lesson.steps.summary.keyPoints.forEach((k) => assert.ok(wordCount(k.text.vi) <= 14 && wordCount(k.text.en) <= 14, 'key point <= 14 words'));
  return Q;
}
const optNum = (q, i) => parseFloat(plain(q.options[i].text.vi));

/* ================= m8-similar-right ================= */
const IDS = ['m8sr-chk1', 'm8sr-p1', 'm8sr-p2', 'm8sr-p3', 'm8sr-p4', 'm8sr-a1', 'm8sr-a2'];
const BTN = { shadow: 'Đo bóng nắng', homo: 'Đồng dạng phối cảnh' };
/** Every state the pupil can see: each pole shadow and each k. visit(mode, value) */
function widgetStates(w, visit) {
  visit('shadow', 4);
  w.places(0).forEach((v) => { w.drag(0, v); visit('shadow', v); });
  w.click(BTN.homo); visit('homo', 1);
  w.places(1).forEach((k) => { w.drag(1, k); visit('homo', k); });
}
function collectStates() {
  const w = mount(), states = [];
  widgetStates(w, (mode, v) => states.push({ vi: w.says('vi'), en: w.says('en'), results: mode === 'shadow' ? [v, +(1.2 * v).toFixed(4)] : [] }));
  return states;
}
/** Side lengths [leg, leg, hypotenuse] of a triangle given as [right-angle vertex, end, end]; fails if the angle is not right. */
function rightAt(p) {
  near((p[1][0] - p[0][0]) * (p[2][0] - p[0][0]) + (p[1][1] - p[0][1]) * (p[2][1] - p[0][1]), 0, 1e-6, 'right angle');
  return [dist(p[0], p[1]), dist(p[0], p[2]), dist(p[1], p[2])];
}

test('m8-similar-right: pure model shadow height, right similarity cases, homothety, rectSimilar', () => {
  const M = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  assert.equal(M.heightFromShadow(1.5, 1.0, 6.0), 9);
  assert.equal(M.heightFromShadow(1.5, 1.6, 8.0), 7.5);
  assert.equal(M.isSimilarRight({ acute: 35 }, { acute: 35 }), 'acute');
  assert.equal(M.isSimilarRight({ acute: 35 }, { acute: 55 }), 'acute');
  assert.equal(M.isSimilarRight({ acute: 35 }, { acute: 40 }), null);
  assert.equal(M.isSimilarRight({ leg1: 3, leg2: 4 }, { leg1: 6, leg2: 8 }), 'legs');
  assert.equal(M.isSimilarRight({ leg1: 3, leg2: 4 }, { leg1: 6, leg2: 9 }), null);
  assert.equal(M.isSimilarRight({ hyp: 5, leg: 3 }, { hyp: 10, leg: 6 }), 'hyp-leg');
  assert.equal(M.isSimilarRight({ hyp: 5, leg: 3 }, { hyp: 10, leg: 7 }), null);
  const pts = M.homothety([[10, 20], [30, 20]], [0, 0], 1.5);
  assert.equal(pts[0][0], 15); assert.equal(pts[0][1], 30); assert.equal(pts[1][0], 45); assert.equal(pts[1][1], 30);
  assert.equal(M.rectSimilar(10, 15, 24, 36), true);
  assert.equal(M.rectSimilar(2, 3, 4, 5), false);
  assert.equal(Object.keys(M.tasksDone({ changedShadow: true, switchedHomo: true, triedShrink: true, triedEnlarge: true })).length, 4);
  assert.equal(Object.keys(M.tasksDone({})).length, 0);
});

test('m8-similar-right widget: real events, each task as its text says, wrong moves do not count', () => {
  assert.ok(readLesson().steps.explore.tasks.every((t) => t.auto === true));
  const only = (moves, done) => { const w = mount(); moves(w); assert.deepEqual(w.calls, done); return w; };
  only(() => {}, []);
  only((w) => w.nudge(0, 1), ['t-shadow']);
  only((w) => w.nudge(0, -1), ['t-shadow']);
  only((w) => w.click(BTN.homo), ['t-homo']);
  only((w) => { w.click('Homothety'); w.drag(1, 0.75); }, ['t-homo', 't-shrink']);
  only((w) => { w.click(BTN.homo); w.drag(1, 1.25); }, ['t-homo', 't-enlarge']);
  /* wrong or empty moves */
  only((w) => w.click(BTN.shadow), []);                                        // the mode that is already open
  only((w) => w.drag(0, 4), []);                                               // slider touched, value unchanged
  only((w) => { w.click(BTN.homo); w.drag(1, 1); }, ['t-homo']);               // k = 1 neither shrinks nor enlarges
  only((w) => { w.click(BTN.homo); w.drag(1, 0.5); w.drag(1, 0.75); w.drag(1, 1); }, ['t-homo', 't-shrink']);   // bigger than before, but k is not > 1
  /* once each, and the pressed button follows the picture */
  const w = only((x) => { x.nudge(0, 1); x.nudge(0, 1); x.click(BTN.homo); x.drag(1, 0.5); x.drag(1, 2); x.click(BTN.shadow); x.click(BTN.homo); x.drag(1, 0.5); }, ['t-shadow', 't-homo', 't-shrink', 't-enlarge']);
  assert.deepEqual(w.pressed(), [BTN.homo]);
  w.nudge(0, 1); assert.deepEqual(w.pressed(), [BTN.shadow]); assert.match(w.says('vi'), /Bóng cột/);
  w.drag(1, 0.75); assert.deepEqual(w.pressed(), [BTN.homo]);
  assert.match(w.says('vi'), /k = 0,75 \(thu nhỏ\)/); assert.match(w.says('en'), /k = 0\.75 \(shrink\)/);
  const c = mount(); checkControls(c, () => { c.nudge(0, 1); c.nudge(0, 1); c.nudge(1, 1); c.click(BTN.shadow); });
  /* negative: onInput / onClick never fire in the app */
  const mute = mount((s) => s.replace(/\boninput:/g, 'onInput:')); mute.nudge(0, 1); mute.drag(1, 0.75); assert.deepEqual(mute.calls, []);
  const dead = mount((s) => s.replace(/\bonclick:/g, 'onClick:')); dead.click(BTN.homo); assert.deepEqual(dead.calls, []);
});

test('m8-similar-right widget: numbers, scale and messages of every state, measured from its SVG', () => {
  const w = mount();
  widgetStates(w, (mode, v) => {
    const svg = w.svg(), where = mode + ' ' + v;
    if (mode === 'shadow') {
      const [a, b] = polys(svg).map(rightAt), hv = +(1.2 * v).toFixed(2);
      near(a[0] / 15, 1.2, 1e-9, where); near(a[1] / 15, 1, 1e-9, where); near(b[0] / 15, 1.2 * v, 1e-6, where + ' height'); near(b[1] / 15, v, 1e-9, where + ' shadow');
      near(Math.atan2(a[0], a[1]), Math.atan2(b[0], b[1]), 1e-9, where + ' parallel rays');
      assert.ok(w.says('vi').includes('Bóng cột = ' + v + ' m ⇒ Chiều cao h = ' + String(hv).replace('.', ',') + ' m'), w.says('vi'));
      assert.ok(w.says('en').includes('Pole shadow = ' + v + ' m ⇒ Height h = ' + hv + ' m'));
      assert.match(w.says('vi'), /Cùng một lúc.*thẳng đứng.*đất phẳng/); assert.match(w.says('en'), /same moment.*upright.*level ground/);
      assert.ok(svgWords(svg, 'en').includes(hv + ' m') && svgWords(svg, 'vi').includes(String(hv).replace('.', ',') + ' m'));
    } else {
      const [old, now] = polys(svg), dot = tags(svg, 'circle')[0], O = [num(dot, 'cx'), num(dot, 'cy')];
      old.forEach((p, i) => same(now[i], [O[0] + v * (p[0] - O[0]), O[1] + v * (p[1] - O[1])], 0.02, where));
      assert.ok(w.says('vi').includes('k = ' + String(v).replace('.', ',') + (v < 1 ? ' (thu nhỏ)' : v > 1 ? ' (phóng to)' : ' (giữ nguyên)')), w.says('vi'));
      assert.ok(w.says('en').includes('k = ' + v + (v < 1 ? ' (shrink)' : v > 1 ? ' (enlarge)' : ' (same size)')));
    }
    assert.doesNotMatch(w.says('en'), /\d,\d/);
  });
});

test('m8-similar-right figures: drawn to scale, angles and labels measured from the SVG', () => {
  const L = readLesson(), Q = questionMap(L), chain = L.steps.why.blocks[0].items;
  /* hook 20 px = 1 m */
  const [s, p] = polys(L.steps.hook.figure.svg).map((t) => t.slice(0, 3)).filter((t) => t[0][1] === 200).map(rightAt);
  [[s[0], 1.5], [s[1], 1], [p[0], 9], [p[1], 6]].forEach(([px, m]) => near(px / 20, m, 1e-9, 'hook'));
  /* chain 1: three pairs, each similar with one ratio, drawn apart */
  const T3 = polys(chain[0].svg); assert.equal(T3.length, 6);
  const sides = (t) => { const c = t.find((q) => t.some((r) => r !== q && r[0] === q[0]) && t.some((r) => r !== q && r[1] === q[1])), o = t.filter((q) => q !== c); return rightAt([c, o.find((q) => q[1] === c[1]), o.find((q) => q[0] === c[0])]); };
  [0, 2, 4].forEach((i) => {
    const a = sides(T3[i]), b = sides(T3[i + 1]);
    [0, 1, 2].forEach((k) => near(b[k] / a[k], 1.25, 1e-3, 'case ' + i / 2));
    assert.ok(Math.max(...T3[i].map((q) => q[0])) + 8 <= Math.min(...T3[i + 1].map((q) => q[0])), 'the two triangles stand apart');
  });
  /* chain 2: altitudes and bases share k */
  const alt = lines(chain[1].svg), tri = polys(chain[1].svg), len = (l) => dist(l[0], l[1]);
  near(len(alt[1]) / len(alt[0]), len(tri[1]) / len(tri[0]), 1e-9, 'h\' / h = k');
  tri.forEach((t, i) => { same(alt[i][0], t[2], 1e-9); near(alt[i][1][1], t[0][1], 1e-9); near(alt[i][0][0], alt[i][1][0], 1e-9, 'altitude is perpendicular'); });
  /* chain 3 and summary: homothety from O */
  const homo = (svg, k) => {
    const [r1, r2] = tags(svg, 'rect').slice(1).map((t) => [[num(t, 'x'), num(t, 'y')], [num(t, 'x') + num(t, 'width'), num(t, 'y') + num(t, 'height')]]), c = tags(svg, 'circle')[0], O = [num(c, 'cx'), num(c, 'cy')];
    r1.forEach((q, i) => same([O[0] + k * (q[0] - O[0]), O[1] + k * (q[1] - O[1])], r2[i], 0.01, 'homothety k = ' + k));
  };
  homo(chain[2].svg, 2); homo(L.steps.summary.figure.svg, 2);
  const sum = L.steps.summary.figure.svg, st = polys(sum), sl = lines(sum);
  const foot = (t, l) => {
    const u = [t[1][0] - t[2][0], t[1][1] - t[2][1]], v = [l[1][0] - l[0][0], l[1][1] - l[0][1]];
    near((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v)), 0, 0.01, 'h is perpendicular to the hypotenuse'); same(l[0], t[0], 0.01, 'h starts at the right angle');
    return len(l);
  };
  near(foot(st[1], sl[1]) / foot(st[0], sl[0]), len(st[1]) / len(st[0]), 0.01, 'summary h\' / h = k');
  /* p1 14 px = 1 cm; the unknown legs are not labelled */
  const f1 = Q['m8sr-p1'].figure.svg, P1 = polys(f1).map((t) => rightAt([t[0], t[2], t[1]]));
  [[P1[0], [3, 4, 5]], [P1[1], [6, 8, 10]]].forEach(([a, b]) => a.forEach((v, i) => near(v / 14, b[i], 1e-9, 'p1')));
  assert.deepEqual(numbers(svgWords(f1, 'vi')), [3, 5, 6, 10]);
  /* p2 30 px = 1 cm, a2 5 px = 1 cm; every measure sits beside the side it names */
  const rects = (svg) => tags(svg, 'rect').slice(1).map((t) => ({ x: num(t, 'x'), y: num(t, 'y'), w: num(t, 'width'), h: num(t, 'height') }));
  const beside = (svg, r, px, wide, high) => {
    const lab = Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)</g), (m) => ({ x: num(m[1], 'x'), y: num(m[1], 'y'), a: attr(m[1], 'text-anchor'), s: m[2] }));
    near(r.w / px, wide[0], 1e-9); near(r.h / px, high[0], 1e-9);
    assert.ok(lab.some((l) => l.s === wide[1] && l.a === 'middle' && Math.abs(l.x - r.x - r.w / 2) <= 1 && (l.y < r.y || l.y > r.y + r.h)), wide[1] + ' above or below the long side');
    assert.ok(lab.some((l) => l.s === high[1] && l.a === 'end' && l.x < r.x && r.x - l.x < 12 && l.y > r.y && l.y < r.y + r.h), high[1] + ' beside the short side');
  };
  const f2 = Q['m8sr-p2'].figure.svg, r2 = rects(f2); beside(f2, r2[0], 30, [3, '3 cm'], [2, '2 cm']); beside(f2, r2[1], 30, [5, '5 cm'], [4, '4 cm']);
  const f3 = Q['m8sr-a2'].figure.svg, r3 = rects(f3); beside(f3, r3[0], 5, [15, '15 cm'], [10, '10 cm']); beside(f3, r3[1], 5, [36, '? cm'], [24, '24 cm']);
  /* a1 mirror: 22 px = 1 m, equal angles with the flat mirror, one straight ray to the treetop and one to the eye */
  const l = lines(Q['m8sr-a1'].figure.svg), rays = l.filter((x) => x.stroke === '#dc2626'), tree = l.find((x) => x.stroke === '#78350f'), glass = l.find((x) => x.stroke === '#0284c7');
  assert.equal(rays.length, 2);
  const [top, mir] = rays[0], eye = rays[1][1];
  same(rays[1][0], mir, 1e-9, 'both rays meet at the mirror'); same(tree[1], top, 1e-9, 'the ray starts at the treetop');
  assert.equal(glass[0][1], glass[1][1], 'flat mirror'); assert.equal(glass[0][1], tree[0][1]); assert.ok(glass[0][0] < mir[0] && mir[0] < glass[1][0]); assert.equal(tree[0][0], tree[1][0], 'upright tree');
  const deg = (q) => Math.atan2(mir[1] - q[1], Math.abs(q[0] - mir[0])) * 180 / Math.PI;
  near(deg(eye), deg(top), 0.3, 'mirror angles'); near(deg(eye), Math.atan2(1.5, 1.6) * 180 / Math.PI, 0.3);
  [[mir[1] - eye[1], 1.5], [mir[0] - eye[0], 1.6], [top[0] - mir[0], 8], [mir[1] - top[1], 7.5]].forEach(([px, m]) => near(px / 22, m, 0.01, 'a1 scale'));
});

test('m8-similar-right questions: every answer and trap recomputed from the prompt', () => {
  const L = readLesson(), Q = checkQuestions(L, IDS), given = (id) => measures(Q[id].prompt.vi).map(parseFloat);
  assert.equal(L.version, 2);
  assert.equal(parseFloat(L.steps.hook.options[L.steps.hook.answer].text.vi), 1.5 * 6 / 1);
  /* chk1: only the first choice keeps DE / AB = DF / AC */
  const [ab, ac] = given('m8sr-chk1');
  const c = Q['m8sr-chk1'].options.map((o) => { const m = o.text.vi.match(/^DE = (\d+) cm, (DF|EF) = (\d+) cm$/); return [+m[1], m[2] === 'DF' ? +m[3] : Math.sqrt(m[3] ** 2 - m[1] ** 2)]; });
  assert.deepEqual(c.map(([de, df]) => de / ab === df / ac), [true, false, false]); assert.equal(c[2][1], 12);
  const [h1, h2, g1, g2] = given('m8sr-p1'), other = [Math.sqrt(h1 * h1 - g1 * g1), Math.sqrt(h2 * h2 - g2 * g2)];
  assert.deepEqual(other, [4, 8]); assert.equal(optNum(Q['m8sr-p1'], 0), other[1] / other[0]); assert.equal(optNum(Q['m8sr-p1'], 1), other[1] ** 2 / other[0] ** 2);
  const r = given('m8sr-p2'); assert.deepEqual(r, [2, 3, 4, 5, 2]); assert.equal(r[2] - r[0], r[4]); assert.equal(r[3] - r[1], r[4]); assert.notEqual(r[2] / r[0], r[3] / r[1]); assert.equal((5 / 3).toFixed(2), '1.67');
  assert.match(Q['m8sr-p3'].prompt.vi, /k = 5\/2 \(tam giác lớn so với tam giác nhỏ\)/); assert.match(Q['m8sr-p3'].prompt.en, /k = 5\/2 \(larger to smaller\)/);
  const [small] = given('m8sr-p3'); assert.deepEqual([0, 1, 2].map((i) => optNum(Q['m8sr-p3'], i)), [small * 5 / 2, small * 25 / 4, small + 5 / 2]);
  const [t1, t2] = given('m8sr-p4'); assert.equal(90 - t1, t2); assert.match(right(Q['m8sr-p4'], 'vi'), /^Có/);
  const [far, close, eyeH] = given('m8sr-a1');
  near(optNum(Q['m8sr-a1'], 0), eyeH * far / close, 1e-9); near(optNum(Q['m8sr-a1'], 1), eyeH + far - close, 1e-9); near(optNum(Q['m8sr-a1'], 2), far * close / eyeH, 0.05);
  const [w, l, W] = given('m8sr-a2');
  assert.deepEqual([0, 1, 2].map((i) => optNum(Q['m8sr-a2'], i)), [l * W / w, l + W - w, 2 * l]);
});

test('m8-similar-right: conditions, direction of k, safety, links, wording', () => {
  const L = readLesson(), Q = questionMap(L), S = L.steps;
  assert.match(S.hook.scenario.vi, /sân phẳng, cùng một lúc.*cọc thẳng đứng.*cột cờ thẳng đứng/); assert.match(S.hook.scenario.en, /level ground, at the same .*upright.*upright/);
  assert.match(S.hook.scenario.vi, /không nhìn thẳng vào Mặt Trời/); assert.match(S.hook.scenario.en, /never look directly at the Sun/);
  assert.match(S.apply.intro.vi, /không nhìn ảnh Mặt Trời trong gương và không hắt nắng vào mắt/); assert.match(S.apply.intro.en, /never look at the Sun’s reflection and never reflect sunlight/);
  assert.match(Q['m8sr-a1'].prompt.vi, /^Giả sử.*thẳng đứng trên sân phẳng.*gương nằm ngang/); assert.match(Q['m8sr-a1'].prompt.en, /^Suppose.*upright on level ground.*mirror flat on the ground/);
  assert.match(S.review.cards[4].back.vi, /Cùng một lúc, trên đất phẳng.*thẳng đứng/); assert.match(S.review.cards[4].back.en, /same moment, on level ground.*upright/);
  [S.why.blocks[0].items[1].text, S.review.cards[1].front].forEach((t) => { assert.match(t.vi, /△A'B'C' ∽ △ABC theo tỉ số k.*h' \/ h/); assert.match(t.en, /△A'B'C' ∽ △ABC with ratio k.*h' \/ h/); });
  assert.doesNotMatch(JSON.stringify([S.why.blocks[0].items.map((i) => i.text), S.summary.keyPoints.map((k) => k.text), S.review.cards]), /cạnh gv/);
  ['m8-similar', 'm8-pythagoras'].forEach((id) => assert.ok(S.summary.links.some((x) => x.lesson === id)));
  const con = S.practice.questions.concat(S.apply.questions).filter((q) => q.kind === 'connect');
  assert.ok(con.length >= 1 && con.every((q) => q.figure && q.figure.svg.includes('<svg')));
});

test('m8-similar-right: no result and no set of data was already seen before its question', () => {
  const states = collectStates(); assert.equal(states.length, 16);
  checkSeenBefore(readLesson(), states, 'm8sr-a1');
});

test('m8-similar-right Rule 91: every figure, every widget state, negative self-tests', () => {
  const svgs = allSvgs(readLesson().steps); assert.ok(svgs.length >= 12, 'figures ' + svgs.length);
  svgs.forEach((f) => checkRule91Svg(f[1], f[0]));
  const w = mount(); widgetStates(w, (m, v) => checkRule91Svg(w.svg(), 'widget ' + m + ' ' + v));
  rule91Negatives();
});

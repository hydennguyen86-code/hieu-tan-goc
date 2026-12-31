'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm8-pyramids';
const WIDGET = 'm8-pyramids/pyramid-builder';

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

/* ================= m8-pyramids ================= */
const IDS = ['m8py-chk1', 'm8py-p1', 'm8py-p2', 'm8py-p3', 'm8py-p4', 'm8py-a1', 'm8py-a2'];
const BTN = { sq: 'Chóp tứ giác đều', tri: 'Chóp tam giác đều', net: 'Đổi 3D / Khai triển' };
/** Every state the pupil can see: both pyramids, 3D and net, every a and every h. visit(kind, view, a, h) */
function widgetStates(w, visit) {
  ['3d', 'net'].forEach((view) => {
    if (view === 'net') w.click(BTN.net);
    ['tri', 'sq'].forEach((kind) => {
      w.click(BTN[kind]);
      w.places(0).forEach((a) => w.places(1).forEach((h) => { w.drag(0, a); w.drag(1, h); visit(kind, view, a, h); }));
    });
  });
}
const inradius = (kind, a) => (kind === 'tri' ? a / (2 * Math.sqrt(3)) : a / 2);
function truth(kind, a, h) {
  const n = kind === 'tri' ? 3 : 4, d = Math.hypot(h, inradius(kind, a)), S = kind === 'tri' ? Math.sqrt(3) / 4 * a * a : a * a;
  return { d, lateral: n * a * d / 2, V: S * h / 3 };
}
/** (question) => is it about base edge a and height h? */
const sameSizes = (a, h) => (q) => { const m = plain(q.prompt.vi).match(/cạnh đáy (?:a = )?([\d.]+) .*chiều cao (?:h = )?([\d.]+) /); return !!m && +m[1] === a && +m[2] === h; };
function collectStates() {
  const w = mount(), states = [];
  widgetStates(w, (kind, view, a, h) => {
    if (view !== '3d') return;
    const t = truth(kind, a, h), say = (l) => 'a = ' + a + ', h = ' + h + ' | ' + w.says(l).split(' | ').slice(0, 3).join(' | ');
    states.push({ vi: say('vi'), en: say('en'), results: [t.d, t.lateral, t.V].map((x) => +x.toFixed(1)), inputs: sameSizes(a, h) });
  });
  return states;
}
/** A drawn square pyramid: the dashed upright line is h, the solid line from the apex to the front edge is d.
 *  Checks that h is upright from the apex to the center of the base and that d ends at the midpoint of a base edge; returns px lengths. */
function squarePyramid(svg, where, colH, colD) {
  const base = polys(svg).find((p) => p.length === 4), all = lines(svg), S0 = all.filter((l) => l.stroke === colH && l.w > 2)[0], S1 = all.filter((l) => l.stroke === colD && l.w > 2 && dist(l[0], S0[0]) < 0.01 && !base.some((b) => dist(b, l[1]) < 0.01))[0];
  assert.ok(S0.dash, where + ': h is inside, so dashed');
  same([base[0][0] - base[1][0], base[0][1] - base[1][1]], [base[3][0] - base[2][0], base[3][1] - base[2][1]], 0.01, where + ' base is a parallelogram');
  near(S0[0][0], S0[1][0], 0.01, where + ' h upright'); same(S0[1], mid(base[0], base[2]), 0.6, where + ' h to the center of the base');
  assert.ok(base.some((b, i) => dist(mid(b, base[(i + 1) % 4]), S1[1]) < 0.6), where + ': d ends at the midpoint of a base edge');
  /* hidden edges dashed: the back corner has three */
  const back = base[3]; assert.equal(all.filter((l) => l.dash && (dist(l[0], back) < 0.6 || dist(l[1], back) < 0.6)).length, 3, where + ' hidden edges');
  return { h: dist(S0[0], S0[1]), a: dist(base[0], base[1]), base };
}

test('m8-pyramids: pure model faces, baseArea, slant, lateralArea, volume, tasksDone', () => {
  const M = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  const fTri = M.faces('tri'), fSq = M.faces('sq');
  assert.deepEqual([fTri.baseSides, fTri.totalFaces, fTri.vertices, fTri.edges], [3, 4, 4, 6]);
  assert.deepEqual([fSq.baseSides, fSq.totalFaces, fSq.vertices, fSq.edges], [4, 5, 5, 8]);
  assert.equal(M.baseArea('sq', 6), 36);
  assert.equal(M.slant('sq', 6, 4), 5);
  assert.equal(M.slant('sq', 8, 3), 5);
  assert.equal(M.slant('sq', 16, 6), 10);
  assert.equal(M.lateralArea('sq', 16, 10), 320);
  assert.equal(M.volume('sq', 4, 9), 48);
  assert.equal(M.slant('sq', 3, 2), 2.5);
  assert.equal(M.lateralArea('sq', 3, 2.5), 15);
  assert.ok(M.slant('tri', 6, 4) > 4);
  assert.ok(Math.abs(M.baseArea('tri', 6) - 9 * Math.sqrt(3)) < 1e-3);
  assert.equal(Object.keys(M.tasksDone({ switchedKind: true, changedEdge: true, changedHeight: true, toggledNet: true })).length, 4);
  assert.equal(Object.keys(M.tasksDone({})).length, 0);
});

test('m8-pyramids widget: real events, each task as its text says, wrong moves do not count', () => {
  assert.ok(readLesson().steps.explore.tasks.every((t) => t.auto === true));
  const only = (moves, done) => { const w = mount(); moves(w); assert.deepEqual(w.calls, done); return w; };
  only(() => {}, []);
  only((w) => w.click(BTN.tri), ['t-switch']);
  only((w) => w.nudge(0, 1), ['t-edge']);
  only((w) => w.nudge(0, -1), ['t-edge']);
  only((w) => w.nudge(1, 1), ['t-height']);
  only((w) => w.click('Toggle 3D / Net'), ['t-net']);
  /* wrong or empty moves */
  only((w) => w.click(BTN.sq), []);                                       // the pyramid that is already open
  only((w) => { w.nudge(1, -1); w.nudge(1, -1); }, []);                   // h lowered, the task says increase
  only((w) => { w.drag(0, 9); w.drag(1, 6); }, []);                       // sliders touched, values unchanged
  /* once each; pressed buttons follow the picture */
  const w = only((x) => { x.click(BTN.tri); x.click(BTN.sq); x.click(BTN.tri); x.nudge(0, 1); x.nudge(0, -1); x.nudge(1, 1); x.nudge(1, 1); x.click(BTN.net); x.click(BTN.net); x.click(BTN.net); }, ['t-switch', 't-edge', 't-height', 't-net']);
  assert.deepEqual(w.pressed(), [BTN.tri, BTN.net]);
  w.click(BTN.net); w.click(BTN.sq); assert.deepEqual(w.pressed(), [BTN.sq]);
  const c = mount(); checkControls(c, () => { c.nudge(0, 1); c.nudge(0, -1); c.nudge(1, 1); c.click(BTN.net); c.nudge(1, -1); });
  /* negative: onInput / onClick never fire in the app */
  const mute = mount((s) => s.replace(/\boninput:/g, 'onInput:')); mute.nudge(0, 1); mute.nudge(1, 1); assert.deepEqual(mute.calls, []);
  const dead = mount((s) => s.replace(/\bonclick:/g, 'onClick:')); dead.click(BTN.tri); dead.click(BTN.net); assert.deepEqual(dead.calls, []);
});

test('m8-pyramids widget: numbers, scale and net of every state, measured from its SVG', () => {
  const w = mount(); let seen = 0;
  widgetStates(w, (kind, view, a, h) => {
    const svg = w.svg(), where = [kind, view, a, h].join(' '), t = truth(kind, a, h), n = kind === 'tri' ? 3 : 4; seen++;
    /* text: exact "=" only for exact values, one decimal otherwise, d > h also as printed */
    ['vi', 'en'].forEach((l) => {
      const shown = plain(w.says(l)).match(/ d ([=≈]) ([\d.]+) \| s_\w+ ([=≈]) ([\d.]+) \| v ([=≈]) ([\d.]+) \|/);
      assert.ok(shown, where + ': ' + w.says(l));
      [t.d, t.lateral, t.V].forEach((x, i) => { near(+shown[2 + 2 * i], x, 0.05 + 1e-9, where); assert.equal(shown[1 + 2 * i], Math.abs(x - +x.toFixed(1)) < 1e-4 ? '=' : '≈', where + ' sign'); });
      assert.ok(+shown[2] > h, where + ' d > h');
    });
    assert.match(w.says('vi'), kind === 'tri' ? /3 mặt bên tam giác cân, 4 đỉnh, 6 cạnh/ : /4 mặt bên tam giác cân, 5 đỉnh, 8 cạnh/);
    if (view === '3d') {
      const base = polys(svg)[0], ln = lines(svg), up = ln.find((l) => l.stroke === '#047857' && l.dash), sl = ln.find((l) => l.stroke === '#c2410c' && l.w === 3), ctr = [0, 1].map((k) => base.reduce((s, p) => s + p[k], 0) / n);
      assert.equal(base.length, n); near(dist(base[0], base[1]) / 14, a, 0.02, where + ' a'); near(dist(up[0], up[1]) / 14, h, 0.02, where + ' h, same scale as a');
      near(up[0][0], up[1][0], 0.01); same(up[1], ctr, 0.1, where + ' foot of h'); same(sl[0], up[0], 0.01); same(sl[1], mid(base[0], base[1]), 0.1, where + ' d to the midpoint');
      assert.ok(svgWords(svg, 'vi').includes('a = ' + a));
      const lead = (l, s, t) => { const u = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return u(l[0], l[1], s) * u(l[0], l[1], t) < 0 && u(s, t, l[0]) * u(s, t, l[1]) < 0; };
      const [ld, lh] = ['#c2410c', '#047857'].map((c) => ln.find((l) => l.stroke === c && l.w < 2));
      assert.ok(!lead(ld, up[0], up[1]) && !lead(lh, sl[0], sl[1]), where + ': a leader line crosses the other segment');
    } else {
      const p = polys(svg), base = p[p.length - 1], faces = p.slice(0, -1), u = dist(base[0], base[1]) / a, sl = lines(svg).find((l) => l.stroke === '#b91c1c' && l.w > 2);
      assert.equal(faces.length, n); assert.equal(base.length, n);
      base.forEach((b, i) => near(dist(b, base[(i + 1) % n]) / u, a, 0.05, where + ' equal base edges'));
      faces.forEach((f) => { near(dist(f[0], f[1]) / u, a, 0.05); near(dist(f[0], f[2]), dist(f[1], f[2]), 0.3, where + ' isosceles'); near(dist(mid(f[0], f[1]), f[2]) / u, t.d, 0.05, where + ' face altitude = d'); });
      near(dist(sl[0], sl[1]) / u, t.d, 0.05, where + ' drawn d'); assert.ok(faces.some((f) => dist(mid(f[0], f[1]), sl[0]) < 0.2 && dist(f[2], sl[1]) < 0.2), where + ' d on a face');
    }
  });
  assert.equal(seen, 2 * 2 * 4 * 7);
});

test('m8-pyramids figures: h to the center, d to a midpoint, one scale, measured from the SVG', () => {
  const L = readLesson(), Q = questionMap(L), chain = L.steps.why.blocks[0].items;
  /* hook: prism and pyramid with the same base and the same height */
  const hk = L.steps.hook.figure.svg, box = tags(hk, 'rect')[1], pyr = polys(hk).find((p) => p[0][0] === 234), hh = lines(hk).find((l) => l.stroke === '#059669');
  near(num(box, 'height'), dist(hh[0], hh[1]), 1e-9, 'hook height'); near(num(box, 'width'), dist(pyr[0], pyr[1]), 1e-9, 'hook base'); same(hh[1], mid(pyr[0], pyr[2]), 0.01, 'hook center');
  /* chain 1: d to midpoints */
  const ds = lines(chain[0].svg).filter((l) => l.stroke === '#c2410c'), bs = polys(chain[0].svg); assert.equal(ds.length, 2);
  ds.forEach((l, i) => same(l[1], mid(bs[i][0], bs[i][1]), 0.6, 'chain 1 d'));
  /* chain 2: net with four equal isosceles faces, d upright to the middle of an edge */
  const net = polys(chain[1].svg), sq = tags(chain[1].svg, 'rect')[1], d2 = lines(chain[1].svg)[0]; assert.equal(net.length, 4); assert.equal(num(sq, 'width'), num(sq, 'height'));
  net.forEach((f) => { near(dist(f[0], f[1]), num(sq, 'width'), 1e-9); near(dist(mid(f[0], f[1]), f[2]), dist(d2[0], d2[1]), 1e-9, 'net d'); near(dist(f[0], f[2]), dist(f[1], f[2]), 1e-9); });
  same(d2[1], mid(net[0][0], net[0][1]), 1e-9);
  /* chain 3: three pyramids and a prism, same base, same height */
  const v3 = chain[2].svg, bases = polys(v3).filter((p) => p[0][1] === 138); assert.equal(bases.length, 4);
  bases.forEach((b) => { near(dist(b[0], b[1]), dist(bases[0][0], bases[0][1]), 1e-9, 'same base'); near(dist(b[1], b[2]), dist(bases[0][1], bases[0][2]), 1e-9); });
  const apexes = [...new Set(lines(v3).filter((l) => l[0][1] === 72).map((l) => l[0].join()))].map((s) => s.split(',').map(Number)), prismTop = polys(v3).find((p) => p[0][1] === 78);
  assert.equal(apexes.length, 3); apexes.forEach((s, i) => { const c = mid(bases[i][0], bases[i][2]); near(s[0], c[0], 1e-9); near(c[1] - s[1], bases[3][0][1] - prismTop[0][1], 1e-9, 'same height'); });
  /* chk1: S, O, M, C, B stand at the points they name */
  const c1 = Q['m8py-chk1'].figure.svg, pc = squarePyramid(c1, 'chk1', '#059669', '#c2410c');
  const at = (s) => { const m = c1.match(new RegExp('<text x="([\\d.]+)" y="([\\d.]+)"[^>]*>' + s + '<')); return [+m[1], +m[2]]; };
  [['O', mid(pc.base[0], pc.base[2])], ['M', mid(pc.base[0], pc.base[1])], ['B', pc.base[0]], ['C', pc.base[1]]].forEach(([s, p]) => assert.ok(dist(at(s), p) < 30, s + ' beside its point'));
  squarePyramid(L.steps.summary.figure.svg, 'summary', '#059669', '#c2410c');
  /* p2 and a1: h : a as in the prompt */
  let g = measures(Q['m8py-p2'].prompt.vi).map(parseFloat), q = squarePyramid(Q['m8py-p2'].figure.svg, 'p2', '#059669', '#c2410c');
  near(q.h / q.a, g[1] / g[0], 1e-9, 'p2 h : a');
  g = measures(Q['m8py-a1'].prompt.vi).map(parseFloat); q = squarePyramid(Q['m8py-a1'].figure.svg, 'a1', '#059669', '#b91c1c');
  near(q.h / q.a, g[1] / g[0], 1e-9, 'a1 h : a');
  /* p1: small pyramid 8 : 3, large right triangle 3 : 4, both with the right angle; d is asked, not printed */
  const f1 = Q['m8py-p1'].figure.svg, [b1, inner, big] = polys(f1), r = (t) => dist(t[0], t[1]) / dist(t[1], t[2]);
  near(dist(inner[0], inner[1]) / dist(b1[0], b1[1]), 3 / 8, 1e-9, 'p1 h : a'); same(inner[1], mid(b1[0], b1[2]), 0.01, 'p1 center'); same(inner[2], mid(b1[1], b1[2]), 0.01, 'p1 midpoint');
  near(r(big), 3 / 4, 1e-9, 'p1 h : a/2'); assert.equal(big[0][0], big[1][0]); assert.equal(big[1][1], big[2][1]);
  assert.ok(f1.includes('d = ?') && !/\b5 cm/.test(f1), 'p1 asks d and does not print it'); assert.deepEqual(numbers(svgWords(f1, 'vi')).filter((x) => x !== 2), [3]);
});

test('m8-pyramids questions: every answer and trap recomputed from the prompt', () => {
  const L = readLesson(), Q = checkQuestions(L, IDS), given = (id) => measures(Q[id].prompt.vi).map(parseFloat), opts = (id) => [0, 1, 2].map((i) => optNum(Q[id], i));
  assert.equal(L.version, 2);
  assert.deepEqual(Q['m8py-chk1'].options.map((o) => o.text.vi), ['Đoạn SM', 'Đoạn SO', 'Đoạn SC']);
  let [a, h, d] = given('m8py-p1');
  assert.equal(Math.hypot(h, a / 2), 5); assert.equal(opts('m8py-p1')[0], Math.hypot(h, a / 2)); assert.equal(opts('m8py-p1')[1], h + a / 2); assert.equal(Q['m8py-p1'].options[2].text.vi, '√' + (h * h + a * a) + ' cm');
  let S;
  [a, h, d, S] = given('m8py-p2');
  assert.equal(d, Math.hypot(h, a / 2)); assert.equal(S, 4 * a * d, 'Bình counts rectangles'); assert.equal(2 * a * d, S / 2);
  assert.ok(measures(Q['m8py-p2'].explain.vi).includes(2 * a * d + ' cm²') && measures(Q['m8py-p2'].explain.vi).includes(a * d / 2 + ' cm²'));
  [a, h] = given('m8py-p3'); assert.deepEqual(opts('m8py-p3'), [a * a * h / 3, a * a * h, a * h / 3]); assert.equal(opts('m8py-p3')[0], 48);
  const V = (x, y) => x * x * y / 3; assert.deepEqual(['4', '2', '8'], Q['m8py-p4'].options.map((o) => o.text.vi.match(/\d/)[0])); near(V(2 * 7, 5) / V(7, 5), 4, 1e-9); near(V(14, 10) / V(7, 5), 8, 1e-9);
  [a, h, d] = given('m8py-a1'); assert.equal(d, Math.hypot(h, a / 2)); assert.deepEqual(opts('m8py-a1'), [2 * a * d, 2 * a * h, 2 * a * d + a * a]); assert.equal(opts('m8py-a1')[0], 15);
  [S, h] = given('m8py-a2'); assert.deepEqual(opts('m8py-a2'), [S * h / 3, S * h, S * h / 2]); assert.equal(opts('m8py-a2')[0], 60);
  assert.match(Q['m8py-a1'].prompt.vi, /^Giả sử/); assert.match(Q['m8py-a2'].prompt.vi, /^Giả sử/);
  /* not the textbook's Example 2 (a = 6, h = 4, d = 5) */
  assert.doesNotMatch(JSON.stringify(Q['m8py-p1']), /6 cm|h = 4/);
});

test('m8-pyramids: p explained before it is used, conditions, links, wording', () => {
  const L = readLesson(), S = L.steps, chain = S.why.blocks[0].items;
  assert.match(chain[1].text.vi, /trung đoạn d.*S_xq = p · d, với p là nửa chu vi đáy/); assert.match(chain[1].text.en, /slant height d.*S_lat = p · d, where p is half the base perimeter/);
  assert.match(S.summary.keyPoints[1].text.vi, /p: nửa chu vi đáy/); assert.match(S.summary.keyPoints[1].text.en, /p: half base perimeter/);
  [chain[2].text.vi, S.hook.reveal.vi, S.summary.keyPoints[2].text.vi, S.review.cards[4].back.vi].forEach((t) => assert.match(t, /cùng (diện tích )?đáy( và|,) cùng chiều cao/));
  [chain[2].text.en, S.hook.reveal.en, S.summary.keyPoints[2].text.en, S.review.cards[4].back.en].forEach((t) => assert.match(t, /same base/));
  assert.match(S.why.blocks[2].text.vi, /^Trong hình chóp tứ giác đều.*d² = h² \+ \(a\/2\)²/);
  assert.doesNotMatch(JSON.stringify(S), /semi-perimeter|apothem|face altitude|\bcenters?\b/i);
  ['m7-prisms', 'm8-pythagoras'].forEach((id) => assert.ok(S.summary.links.some((x) => x.lesson === id)));
  const con = S.practice.questions.concat(S.apply.questions).filter((q) => q.kind === 'connect');
  assert.ok(con.length >= 1 && con.every((q) => q.figure && q.figure.svg.includes('<svg')));
});

test('m8-pyramids: no result and no set of data was already seen before its question', () => {
  const states = collectStates(); assert.equal(states.length, 56);
  checkSeenBefore(readLesson(), states, 'm8py-p3');
  ['m8py-p1', 'm8py-p2', 'm8py-p3', 'm8py-a1'].forEach((id) => { const g = measures(questionMap(readLesson())[id].prompt.vi).map(parseFloat); assert.ok(sameSizes(g[0], g[1])(questionMap(readLesson())[id]), id + ' sizes are read'); });
  /* the old slider places (a = 6, h = 4 and a = 4, h = 9) would be caught */
  const old = (a, h) => { const t = truth('sq', a, h); return { vi: 'a = ' + a + ', h = ' + h, en: 'a = ' + a + ', h = ' + h, results: [t.d, t.lateral, t.V], inputs: sameSizes(a, h) }; };
  const caught = seenBefore(readLesson(), [old(6, 4), old(4, 9)]).join('\n');
  ['m8py-p1: result 5 cm', 'm8py-a2: result 60 cm³', 'm8py-p3: result 48 cm³', 'm8py-p3: data 4 cm, 9 cm'].forEach((s) => assert.ok(caught.includes(s), s));
});

test('m8-pyramids Rule 91: every figure, every widget state, negative self-tests', () => {
  const svgs = allSvgs(readLesson().steps); assert.ok(svgs.length >= 12, 'figures ' + svgs.length);
  svgs.forEach((f) => checkRule91Svg(f[1], f[0]));
  const w = mount(); widgetStates(w, (...s) => checkRule91Svg(w.svg(), 'widget ' + s.join(' ')));
  rule91Negatives();
});

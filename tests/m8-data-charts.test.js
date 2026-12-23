'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm8-data-charts';
const WIDGET = 'm8-data-charts/chart-picker';

/* ================= Rule 91 on every figure and widget state. Width <= 400; VI and neutral text >= 21, EN >= 18; text width 0.55 x size x
 * characters; 2 px from the four canvas edges; inside a box at least 6 px from its sides; no two labels on top of each other in VI, EN or
 * VI+EN mode; <g transform="translate/scale"> measured; VI-EN lines >= 1.1 x size apart; text without a vi/en class must read the same in
 * both languages (it stays visible in EN mode); no text over a drawn stroke, a frame or the edge of a shape ================= */
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
function segment(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
/** Points of a circular arc (SVG "A r,r 0 large,sweep x,y"), centre worked out from the two ends. */
function arc(a, r, large, sweep, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), h = Math.sqrt(Math.max(0, r * r - d * d / 4));
  const side = large !== sweep ? 1 : -1, cx = (a[0] + b[0]) / 2 - side * h * dy / d, cy = (a[1] + b[1]) / 2 + side * h * dx / d;
  const from = Math.atan2(a[1] - cy, a[0] - cx); let turn = Math.atan2(b[1] - cy, b[0] - cx) - from;
  if (sweep && turn < 0) turn += 2 * Math.PI;
  if (!sweep && turn > 0) turn -= 2 * Math.PI;
  return Array.from({ length: 61 }, (_, i) => [cx + r * Math.cos(from + turn * i / 60), cy + r * Math.sin(from + turn * i / 60)]);
}
function outline(kind, tag, where) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    const x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    return [[[x, y], [x + w, y]], [[x + w, y], [x + w, y + h]], [[x + w, y + h], [x, y + h]], [[x, y + h], [x, y]]].flatMap((s) => segment(s[0], s[1]));
  }
  if (kind === 'circle') return Array.from({ length: 72 }, (_, i) => [num(tag, 'cx', 0) + num(tag, 'r', 0) * Math.cos(i * Math.PI / 36), num(tag, 'cy', 0) + num(tag, 'r', 0) * Math.sin(i * Math.PI / 36)]);
  if (kind === 'polygon' || kind === 'polyline') {
    const p = attr(tag, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number));
    return p.flatMap((a, i) => (i === p.length - 1 ? (kind === 'polygon' ? segment(a, p[0]) : []) : segment(a, p[i + 1])));
  }
  const d = attr(tag, 'd'), out = [];
  let at = [0, 0], start = at;
  assert.match(d, /^[MLHVAZlhv\d\s.,-]+$/, where + ': only M L H V A Z (and l h v) paths are measured');
  for (const c of d.matchAll(/([MLHVAZlhv])([^MLHVAZlhv]*)/g)) {
    const v = c[2].trim() ? c[2].trim().split(/[\s,]+/).map(Number) : [];
    if (c[1] === 'M') { at = start = [v[0], v[1]]; continue; }
    const to = { L: [v[0], v[1]], l: [at[0] + v[0], at[1] + v[1]], H: [v[0], at[1]], h: [at[0] + v[0], at[1]], V: [at[0], v[0]], v: [at[0], at[1] + v[0]], Z: start, A: [v[5], v[6]] }[c[1]];
    out.push(...(c[1] === 'A' ? arc(at, v[0], v[3], v[4], to) : segment(at, to)));
    at = to;
  }
  return out;
}
function checkRule91(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;/, where + ': NaN, undefined or a double escape');
  const shift = (top, tag) => {
    const r = { k: top.k, x: top.x, y: top.y, odd: top.odd };
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.k * v[0]; r.y += r.k * (v[1] || 0); }
      else if (t[1] === 'scale' && (v.length === 1 || v[0] === v[1]) && v[0] > 0) r.k *= v[0];
      else r.odd = t[0];
    }
    return r;
  };
  const shapes = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0, odd: '' }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|polygon|polyline|path)\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) {
      const bi = (attr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi;
      stack.push(Object.assign(shift(top, tok[1]), { bi }));
    } else if (tok[2]) {
      const t = shift(top, tok[3]);
      assert.ok(!t.odd, where + ': shape inside ' + t.odd + ' is not measured');
      const p = outline(tok[2], tok[3], where).map(([x, y]) => [t.x + t.k * x, t.y + t.k * y]);
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attr(tok[3], 'fill');
      const s = { order, kind: tok[2], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), solid: ['rect', 'circle'].includes(tok[2]) && !!fill && fill !== 'none' };
      assert.ok(s.l >= -0.01 && s.r <= W + 0.01 && s.t >= -0.01 && s.b <= H + 0.01, where + ': ' + tok[2] + ' outside the canvas');
      shapes.push(s);
    } else {
      const a = tok[4], t = shift(top, a), txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[5], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(!t.odd, where + ' "' + txt + '": text inside ' + t.odd + ' is not measured');
      const cls = (attr(a, 'class') || '').split(' '), size = t.k * num(a, 'font-size', 0), w = txt.length * 0.55 * size;
      const x = t.x + t.k * num(a, 'x', 0), y = t.y + t.k * num(a, 'y', 0), anchor = attr(a, 'text-anchor') || 'start';
      const l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, fs: size, w, l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), swap: cls.includes('en-swap'), bi: top.bi });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v && !e) continue;                                   // KL.svg.biText with the same text in both languages carries no class
    assert.ok(v && e, where + ': a label with only one language: "' + mine[0].txt + '"');
    if (e.swap) assert.ok(e.x === v.x && e.y === v.y, where + ': en-swap text must sit where the VI text is');
    else assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  const boxes = shapes.filter((r) => r.kind === 'rect' && r.r - r.l > 25 && r.b - r.t > 25 && r.r - r.l < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(!VN.test(t.txt) && !/\d[,.]\d/.test(t.txt) && !/[a-z]{2}/i.test(t.txt), name + ': words or decimals without a vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d)/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    if (t.vi) assert.ok(!/\d\.\d/.test(t.txt), name + ': decimal point in VI');
    assert.ok(t.l >= 2, name + ': left edge ' + t.l.toFixed(1));
    assert.ok(t.r <= W - 2, name + ': right edge ' + t.r.toFixed(1));
    assert.ok(t.t >= 2, name + ': top edge ' + t.t.toFixed(1));
    assert.ok(t.b <= H - 2, name + ': bottom edge ' + t.b.toFixed(1));
    const cy = (t.t + t.b) / 2;
    const box = boxes.filter((r) => t.x >= r.l && t.x <= r.r && cy >= r.t && cy <= r.b).sort((a, b) => (a.r - a.l) * (a.b - a.t) - (b.r - b.l) * (b.b - b.t))[0];
    if (box) {
      const pad = box.r - box.l > 60 ? 6 : 2;                  // number chips are only a little wider than their digits
      assert.ok(t.l >= box.l + pad && t.r <= box.r - pad, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.l + ', ' + box.r + ']');
      assert.ok(t.t >= box.t + 2 && t.b <= box.b - 2, name + ': box top/bottom');
    }
    const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && s.p.some(([x, y]) => x > t.l + 1 && x < t.r - 1 && y > t.t + 1 && y < t.b - 1));
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: (t) => !t.swap };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
const shown = (svg, lang) => checkRule91(svg, lang).filter((t) => (lang === 'vi' ? !t.en : !t.vi)).map((t) => t.txt);
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Số thẻ') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Cards') + '</text></g>';
  const box = (x, y, w, h) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fff"/>';
  // correct pictures pass
  checkRule91(svg(box(100, 12, 200, 90) + '<g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91(svg('<line x1="20" y1="50" x2="380" y2="50"/><circle cx="200" cy="50" r="20" fill="#fff"/>' + text(200, 57, '7')), 'pos-backed');
  checkRule91(svg('<g class="bi-svg"><text class="vi" x="9" y="40" font-size="21">0,4</text><text class="en en-swap" x="9" y="40" font-size="21">0.4</text></g>'), 'pos-swap');
  assert.deepEqual(shown(svg(pair(18, 65) + text(300, 56, '12')), 'en'), ['Cards', '12'], 'neutral text stays in EN mode');
  // each kind of defect is caught
  const bad = (s, re) => assert.throws(() => checkRule91(s, 'neg'), re);
  bad(svg(text(15, 56, '1234')), /left edge/);
  bad(svg(text(385, 56, '1234')), /right edge/);
  bad(svg(text(200, 14, '1234')), /top edge/);
  bad(svg(text(200, 117, '1234')), /bottom edge/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /right edge/);
  bad(svg('<g transform="translate(0 -40)">' + text(200, 50, '1234') + '</g>'), /top edge/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg('<text x="200" y="56" font-size="20">12</text>'), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(box(20, 20, 70, 60) + text(55, 56, '123456')), /box overflow/);
  bad(svg(box(20, 20, 100, 60) + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, '1234')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + pair(18, 65).replace('y="40"', 'y="68"').replace('y="65"', 'y="100"')), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'Tháng 9')), /without a vi\/en class/);
  bad(svg(text(200, 56, '2,5')), /without a vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="56" font-size="21">10</text></g>'), /only one language/);
  bad(svg(pair(18, 65, '2,5 g', '2,5 mg')), /decimal comma in EN/);
  bad(svg(pair(18, 65, '2.5 g', '2.5 mg')), /decimal point in VI/);
  bad(svg(text(200, 56, '1234') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<rect x="200" y="10" width="150" height="90" fill="none"/>' + text(196, 56, '1234')), /box|over a drawn rect/);
  bad(svg('<path d="M150,50 A60,60 0 0,1 250,50"/>' + text(200, 34, '1234')), /over a drawn path/);
  bad(svg('<polyline points="150,60 200,45 250,60"/>' + text(200, 56, '1234')), /over a drawn polyline/);
  bad(svg('<circle cx="180" cy="50" r="20" fill="#fff"/>' + text(200, 56, '1234')), /over a drawn circle/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
}
function allSvgs(root) {   // every svg string below the lesson steps, whatever its key path
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (typeof c === 'string' && c.startsWith('<svg')) figs.push([trail + '.' + k, c]); else walk(c, trail + '.' + ((c && c.id) || k));
    }
  })(root, 'steps');
  return figs;
}
/** Everything a child has read before question `id` (picture labels, alt texts, earlier feedback and explanations), one language. */
function readBefore(lesson, id, lang) {
  const out = [];
  let stop = false;
  (function walk(v, key) {
    if (stop || v == null) return;
    if (typeof v === 'string') { if (key === 'svg') out.push(...shown(v, lang)); return; }
    if (typeof v !== 'object') return;
    if (v.id === id) { stop = true; return; }
    if (typeof v[lang] === 'string') { out.push(v[lang]); return; }
    Object.keys(v).forEach((k) => walk(v[k], k));
  })({ summary: lesson.summary, terms: lesson.terms, steps: lesson.steps }, '');
  assert.ok(stop, id + ' not found');
  return out.join(' \n ').replace(/\*\*/g, '');
}

/* ================= The real widget in a small fake DOM, with the repo's own js/i18n.js, js/svg.js and js/components.js ================= */
function fakeDocument() {
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this.raw = ''; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { self.className = (self.className + ' ' + c).trim(); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }   // case-sensitive, like a browser
    set innerHTML(v) { this.raw = String(v); this.children = []; }
    set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    querySelector() { return null; }
  }
  return {
    head: new Node('head'), documentElement: new Node('html'), getElementById() { return null; },
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment')
  };
}
const escXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const serialize = (n) => (n.tag === '#text' ? escXml(n.value) : '<' + n.tag + Object.entries(n.attrs).map(([k, v]) => ' ' + k + '="' + escXml(v) + '"').join('') + '>' + n.children.map(serialize).join('') + (n.children.length || n.tag === 'text' || n.tag === 'g' || n.tag === 'svg' ? '</' + n.tag + '>' : ''));
function mountWidget() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach(env.run);
  const done = [], host = env.ctx.document.createElement('div');
  assert.ok(env.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) }), 'the widget mounts');
  assert.deepEqual(env.warnings, [], 'mounting warns about nothing');
  const all = (pred, n = host, out = []) => { if (n.tag !== '#text') { if (pred(n)) out.push(n); n.children.forEach((c) => all(pred, c, out)); } return out; };
  const buttons = () => all((n) => n.tag === 'button');
  const inLang = (n, lang) => (n.tag === '#text' ? n.value : (n.attrs.class || '').split(' ').includes(lang === 'vi' ? 'en' : 'vi') ? '' : n.children.map((c) => inLang(c, lang)).join(''));
  return {
    done, buttons, host,
    press(value) {
      const b = buttons().filter((n) => n.attrs['data-value'] === value);
      assert.equal(b.length, 1, 'one button ' + value);
      assert.ok((b[0].listeners.click || []).length, value + ' listens to "click"');
      b[0].listeners.click.forEach((fn) => fn({ target: b[0], type: 'click' }));
    },
    pressed: () => buttons().filter((n) => n.attrs['aria-pressed'] === 'true').map((n) => n.attrs['data-value']),
    msg: (lang) => inLang(all((n) => (n.attrs.class || '').split(' ').includes('wk-msg'))[0], lang),
    text: (lang) => all((n) => n.tag !== 'svg' && n.children.some((c) => c.tag === '#text')).map((n) => inLang(n, lang)).join(' \n '),
    svg() { const s = all((n) => n.tag === 'svg')[0]; return s ? serialize(s) : all((n) => n.raw.startsWith('<svg'))[0].raw; }
  };
}

const near = (a, b, eps) => Math.abs(a - b) < (eps || 1e-9);
const lessonOf = () => load({ lessons: [ID] }).KL.lessons[ID];
const modelOf = () => load({ lessons: [ID] }).KL.widgets[WIDGET].model;
const byId = (L, id) => [].concat(L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), L.steps.practice.questions, L.steps.apply.questions).find((q) => q.id === id);
const right = (q) => { const r = q.options.filter((o) => o.correct); assert.equal(r.length, 1, q.id + ': exactly one correct option'); return r[0].text; };
const sum = (a) => a.reduce((x, y) => x + y, 0);
const viNum = (s) => Number(s.replace(',', '.'));
const DATA = ['share', 'trend', 'compare'], TYPES = ['bar', 'double-bar', 'pie', 'line'];

test('m8-data-charts widget model computes exact pieAngles and picks bestChart', () => {
  const m = modelOf();

  /* pieAngles: [40, 25, 20, 15] => 144, 90, 72, 54 deg, sum = 360 */
  const p = m.pieAngles([40, 25, 20, 15]);
  assert.equal(p.total, 100);
  assert.deepEqual(Array.from(p.angles), [144, 90, 72, 54]);
  assert.equal(sum(p.angles), 360);

  /* pieAngles for practice p3: 14 biking out of 40 => 35% and 126 deg */
  const p3 = m.pieAngles([14, 26]);
  assert.ok(near(p3.percents[0], 35));
  assert.ok(near(p3.angles[0], 126));

  /* bestChart routing */
  assert.equal(m.bestChart(m.DATASETS.share).best, 'pie');
  assert.equal(m.bestChart(m.DATASETS.trend).best, 'line');
  assert.equal(m.bestChart(m.DATASETS.compare).best, 'double-bar');
  assert.equal(m.bestChart({ isTimeSeries: false, showsShare: false, seriesCount: 1 }).best, 'bar');
  assert.equal(sum(m.DATASETS.share.values), 100);

  /* evaluateChoice & tasksDone */
  assert.equal(m.evaluateChoice('share', 'pie').ok, true);
  assert.equal(m.evaluateChoice('trend', 'pie').ok, false);
  assert.deepEqual(Array.from(m.tasksDone({ solvedShare: false, solvedTrend: false, solvedCompare: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ solvedShare: true, solvedTrend: true, solvedCompare: true })), ['pick-pie', 'pick-line', 'pick-double']);

  /* a wrong choice never names the right chart */
  const names = { pie: /quạt|\bpie\b/i, line: /đoạn thẳng|\bline\b/i, 'double-bar': /cột|\bbar/i };
  for (const d of DATA) for (const t of TYPES) {
    const e = m.evaluateChoice(d, t);
    if (!e.ok) assert.doesNotMatch(e.feedbackVi + ' ' + e.feedbackEn, names[e.best], d + '/' + t + ' gives the answer away');
  }
});

test('m8-data-charts: every number and answer is recomputed', () => {
  const lesson = lessonOf();
  assert.equal(lesson.version, 2);
  const q = (id) => byId(lesson, id);

  /* Hook figure MUST differ from all why-chain figures */
  const hookSvg = lesson.steps.hook.figure.svg;
  lesson.steps.why.blocks[0].items.forEach((item, idx) => assert.notEqual(hookSvg, item.svg, 'hook figure must differ from why item ' + idx));

  /* picHook bars, measured: from 70 at 9 px a book => 27 and 81 (3x); from 0 at 0.9 px a book => 65.7 and 71.1; same width, same base */
  const bar = (k) => { const t = hookSvg.match(new RegExp('<rect class="bar-' + k + '"[^>]*>'))[0]; return { h: num(t, 'height'), w: num(t, 'width'), base: num(t, 'y') + num(t, 'height') }; };
  const [t1, t2, z1, z2] = ['t1', 't2', 'z1', 'z2'].map(bar);
  assert.equal(t1.h, (73 - 70) * 9);
  assert.equal(t2.h / t1.h, 3, 'truncated axis makes 79 look 3x taller than 73');
  assert.ok(near(z1.h, 73 * 0.9, 1e-6) && near(z2.h, 79 * 0.9, 1e-6));
  assert.ok([t1, t2, z1, z2].every((b) => b.w === t1.w && near(b.base, 162, 1e-6)));
  assert.ok(lesson.steps.hook.prompt.vi.includes('chỉ hơn ' + (79 - 73) + ' quyển'));

  /* chain 2: the pie is 50 % / 25 % / 25 % */
  const pie = lesson.steps.why.blocks[0].items[1].svg;
  const turn = (cls) => { const v = pie.match(new RegExp('class="' + cls + '" d="M([\\d.]+),([\\d.]+) L([\\d.]+),([\\d.]+) A[\\d.]+,[\\d.]+ 0 \\d,1 ([\\d.]+),([\\d.]+)')).slice(1).map(Number);
    const a = Math.atan2(v[3] - v[1], v[2] - v[0]), b = Math.atan2(v[5] - v[1], v[4] - v[0]); return ((b - a) * 180 / Math.PI + 360) % 360; };
  assert.deepEqual(['pie-50', 'pie-25a', 'pie-25b'].map((c) => Math.round(turn(c))), [180, 90, 90]);

  /* p6: bars at 3.5 px a book from one base; totals and the two wrong options */
  const p6 = q('m8dc-p6');
  assert.ok(p6.kind === 'connect' && p6.figure && p6.figure.svg);
  const heights = (c) => [...p6.figure.svg.matchAll(new RegExp('<rect class="' + c + '"[^>]*>', 'g'))].map((m) => { assert.equal(num(m[0], 'y') + num(m[0], 'height'), 160); return num(m[0], 'height'); });
  assert.deepEqual(heights('b8a'), [70, 84, 105]);
  assert.deepEqual(heights('b8b'), [56, 98, 77]);
  const A = heights('b8a').map((h) => h / 3.5), Bk = heights('b8b').map((h) => h / 3.5);
  const drawn = shown(p6.figure.svg, 'vi').filter((t) => /^\d\d$/.test(t)).map(Number);
  assert.deepEqual(drawn, [A[0], Bk[0], A[1], Bk[1], A[2], Bk[2]], 'the numbers above the bars');
  assert.equal(sum(A), 74);
  assert.equal(sum(Bk), 66);
  const gap = A.map((v, i) => v - Bk[i]);
  assert.deepEqual(Array.from(p6.options, (o) => o.text.vi), [sum(gap), gap[0], gap[0] + gap[2]].map((n) => n + ' quyển'));
  assert.equal(right(p6).vi, '8 quyển');

  /* p1: labels, then counts */
  assert.equal(right(q('m8dc-p1')).vi, '(1) định tính, (2) rời rạc');
  /* p2: three shares over 100 % */
  const parts = (s) => s.match(/\d+(?=%)/g).map(Number);
  assert.deepEqual(parts(q('m8dc-p2').prompt.vi), [60, 45, 30]);
  assert.deepEqual(parts(q('m8dc-p2').prompt.en), [60, 45, 30]);
  assert.equal(sum([60, 45, 30]), 135);
  assert.ok(q('m8dc-p2').explain.vi.includes('= 135%') && right(q('m8dc-p2')).vi.includes('vượt quá 100%'));
  /* p3: 14 of 40; wrong options forget 360° or read 14 students as 14 % */
  const ang = (p) => +(p * 3.6).toFixed(6);
  assert.deepEqual(Array.from(q('m8dc-p3').options, (o) => o.text.en), ['35% and ' + ang(100 * 14 / 40) + '°', '35% and 35°', '14% and ' + ang(14) + '°']);
  assert.equal(right(q('m8dc-p3')).vi, '35% và 126°');
  /* p4: from 0 the bars are in proportion; from 7.2 the 8.0 bar is 4x the 7.4 bar */
  const p4 = q('m8dc-p4');
  assert.equal(p4.kind, 'what-if');
  assert.ok(p4.options[0].correct && /từ 0, ghi số/.test(right(p4).vi) && /from 0, value/.test(right(p4).en));
  const marks = p4.prompt.vi.match(/\d,\d/g).map(viNum);
  assert.deepEqual(marks, [7.4, 7.6, 7.8, 8]);
  assert.deepEqual(p4.prompt.en.match(/\d\.\d/g).map(Number), marks);
  const from = viNum(p4.options[1].text.vi.match(/\d,\d/)[0]);
  assert.ok(near((marks[3] - from) / (marks[0] - from), 4), 'm8dc-p4 visual 4x');
  assert.match(p4.options[1].feedback.vi, /gấp bốn lần.*0,8 so với 0,2/);
  marks.slice(1).forEach((v, i) => assert.ok(near(v - marks[i], 0.2)));
  assert.ok(marks[3] / marks[0] < 1.1, 'from 0 the four bars look almost equal');
  /* p5: the right sample is the smallest one, all samples fit in the school */
  const sizes = Array.from(q('m8dc-p5').options, (o) => Number(o.text.vi.match(/^\d+/)[0]));
  assert.ok(right(q('m8dc-p5')).vi.startsWith(String(Math.min(...sizes))) && Math.max(...sizes) < 600);
  /* a1: 2 and 6 squares above 90 */
  const a1 = q('m8dc-a1'), jan = 90 + 2, feb = 90 + 6;
  assert.equal((feb - 90) / (jan - 90), 3, 'm8dc-a1 visual 3x');
  assert.ok(near(((feb - jan) / jan) * 100, 4.3478, 0.01), 'm8dc-a1 true growth ~4.3%');
  assert.deepEqual(Array.from(a1.options, (o) => parts(o.text.vi)[0]), [100 * 4 / jan, 100 * (6 - 2) / 2, 100 * 4 / 6].map(Math.round));
  assert.match(right(a1).vi, /4%/);
  /* a2, a3 */
  assert.equal(right(q('m8dc-a2')).vi, 'Biểu đồ cột kép');
  assert.equal(right(q('m8dc-a2')).en, 'Double bar chart');
  assert.equal(6 * 10, 60);
  assert.ok(q('m8dc-a3').explain.vi.includes('6 × 10 = 60'));

  /* invented data is marked as assumed */
  ['m8dc-p2', 'm8dc-p3', 'm8dc-p4', 'm8dc-p6', 'm8dc-a1', 'm8dc-a3'].forEach((id) => {
    assert.match(q(id).prompt.vi, /giả sử/i, id);
    assert.match(q(id).prompt.en, /suppose|assumed/i, id);
  });
  assert.match(lesson.steps.hook.scenario.vi, /^Giả sử/);
  ['practice', 'apply'].forEach((k) => lesson.steps[k].questions.filter((x) => x.type === 'mcq').forEach((x) => assert.ok(x.prompt.vi.split(/\s+/).length <= 35, x.id + ' prompt ' + x.prompt.vi.split(/\s+/).length)));

  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  const linkIds = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linkIds.indexOf('m7-data') !== -1 && linkIds.indexOf('m7-data-problems') !== -1);
});

test('m8-data-charts: no data set or result of a question is solved or shown before it', () => {
  const L = lessonOf(), M = modelOf();
  /* the hook does not name the trick before the answer */
  const hook = L.steps.hook;
  const before = (lg) => [L.summary[lg], hook.scenario[lg], hook.prompt[lg], hook.figure.alt[lg]].concat(shown(hook.figure.svg, lg)).join(' ');
  assert.doesNotMatch(before('vi'), /trục|từ 0|cắt/i);
  assert.doesNotMatch(before('en'), /axis|from 0|starts at|zero/i);
  /* neither hook chart prints values on its bars (that is the decision of m8dc-p4) */
  assert.deepEqual(shown(hook.figure.svg, 'vi').filter((t) => /^\d+$/.test(t)), ['70', '0']);

  /* widget data sets are not the data of a question */
  const asked = [[60, 45, 30], [14, 26], [7.4, 7.6, 7.8, 8], [20, 24, 30], [16, 28, 22], [92, 96], [73, 79]].map(String);
  for (const d of DATA) [M.DATASETS[d].values, M.DATASETS[d].values2].filter(Boolean).forEach((v) => assert.ok(!asked.includes(String(Array.from(v))), d));

  /* all the widget can say */
  const said = { vi: [], en: [] };
  for (const d of DATA) for (const t of TYPES) {
    const w = mountWidget();
    const keep = () => ['vi', 'en'].forEach((lg) => said[lg].push(w.text(lg), shown(w.svg(), lg).join(' \n ')));
    keep(); w.press(d); keep(); w.press(t); keep(); w.press('lock'); keep();
  }
  const clues = {
    'm8dc-c1': { vi: [/chiều cao (học|của học|\(cm)/i, /\bcm\b/], en: [/student height|heights \(/i, /\bcm\b/] },
    'm8dc-p1': { vi: [/cỡ áo/, /bàn thắng/, /\(1\) định tính/], en: [/shirt/, /\bgoals\b/, /\(1\) qualitative/] },
    'm8dc-p2': { vi: [/135/, /vượt quá/, /cầu lông/, /nhiều môn/], en: [/135/, /over 100%/, /badminton/, /several sports/] },
    'm8dc-p3': { vi: [/\b35%/, /126/, /360/, /xe đạp/], en: [/\b35%/, /126/, /360/, /bike/] },
    'm8dc-p4': { vi: [/ghi số trên/, /7,[2468]/, /điểm trung bình/], en: [/value on each/, /7\.[2468]/, /average 7/] },
    'm8dc-p5': { vi: [/bốc thăm/, /danh sách/, /600/, /trận/], en: [/students drawn|drawing from/, /full school list|full list/, /600/, /final/] },
    'm8dc-p6': { vi: [/\b74\b/, /\b66\b/, /8 quyển/, /mượn/], en: [/\b74\b/, /\b66\b/, /\b8 books/, /borrow/] },
    'm8dc-a1': { vi: [/4,3/, /\b4%/, /doanh thu/i, /90 triệu/], en: [/4\.3/, /\b4%/, /revenue/i, /90 million/] },
    'm8dc-a2': { vi: [/cột kép/i, /\brác\b/, /số kg/], en: [/double bar/i, /\bwaste\b/, /\bkg\b/] }
  };
  for (const [id, c] of Object.entries(clues)) for (const lg of ['vi', 'en']) {
    const seen = readBefore(L, id, lg) + ' \n ' + said[lg].join(' \n ');
    c[lg].forEach((re) => assert.doesNotMatch(seen, re, id + ' ' + lg + ': shown before the question'));
    const own = JSON.stringify(byId(L, id));
    assert.ok(c[lg].some((re) => re.test(own)), id + ' ' + lg + ': the clue list matches the question');
  }
});

test('m8-data-charts widget: neutral on opening, a choice counts only when locked in, tasks done by following their text', () => {
  const tasks = Array.from(lessonOf().steps.explore.tasks, (t) => t.id);
  assert.deepEqual(tasks, ['pick-pie', 'pick-line', 'pick-double']);
  const open = [/chọn một loại biểu đồ/, /Pick a chart type/];
  let w = mountWidget();
  assert.deepEqual(w.done, []);
  assert.deepEqual(w.pressed(), ['share'], 'no chart type is chosen for the learner');
  assert.match(w.msg('vi'), open[0]); assert.match(w.msg('en'), open[1]);
  w.press('lock');
  assert.deepEqual(w.done, [], 'locking nothing does nothing');
  assert.match(w.msg('vi'), open[0]);

  /* each task text quotes the button of its data set, and the button to press */
  const L = lessonOf(), best = { 'pick-pie': ['share', 'pie'], 'pick-line': ['trend', 'line'], 'pick-double': ['compare', 'double-bar'] };
  const label = (v, lg) => modelOf().DATASETS[v][lg];
  L.steps.explore.tasks.forEach((t) => {
    assert.ok(label(best[t.id][0], 'vi').startsWith(t.text.vi.match(/"([^"]+)"/)[1]), t.id + ' names its button');
    assert.ok(label(best[t.id][0], 'en').startsWith(t.text.en.match(/"([^"]+)"/)[1].split(' (')[0]), t.id + ' names its EN button');
    assert.match(t.text.vi, /chốt/); assert.match(t.text.en, /lock in/);
  });
  assert.match(w.text('vi'), /Chốt/); assert.match(w.text('en'), /Lock it in/);

  /* one touch on the right chart is not enough; the message before locking is the same for every chart */
  for (const [task, [d, t]] of Object.entries(best)) {
    w = mountWidget();
    w.press(d); w.press(t);
    assert.deepEqual(w.done, [], task + ' needs a decision');
    w.press('lock');
    assert.deepEqual(w.done, [task]);
    w.press('lock');
    assert.deepEqual(w.done, [task], 'reported once');
    assert.match(w.msg('vi'), /^Hợp lí!/);
    /* every wrong chart */
    const m = mountWidget();
    m.press(d);
    assert.match(m.msg('vi'), open[0], 'a new data set starts neutral');
    TYPES.filter((x) => x !== t).forEach((x) => {
      m.press(x);
      assert.match(m.msg('vi'), /bấm “Chốt”/);
      m.press('lock');
      assert.match(m.msg('vi'), /Em thử loại khác/); assert.match(m.msg('en'), /Try another/);
    });
    assert.deepEqual(m.done, [], task + ': wrong charts tick nothing');
  }
  /* changing the data set drops the old chart, so locking right after it does nothing */
  w = mountWidget();
  w.press('trend'); w.press('line'); w.press('compare');
  assert.deepEqual(w.pressed(), ['compare']);
  w.press('lock');
  assert.deepEqual(w.done, []);
  ['double-bar', 'lock', 'share', 'pie', 'lock', 'trend', 'line', 'lock'].forEach(w.press);
  assert.deepEqual(w.done, ['pick-double', 'pick-pie', 'pick-line']);
});

test('m8-data-charts: rule 91 on every figure and widget state, widget charts to scale, negative cases', () => {
  rule91Negatives();
  const figs = allSvgs(lessonOf().steps);
  assert.ok(figs.length >= 9);
  figs.forEach(([where, svg]) => checkRule91(svg, where));
  const p6 = byId(lessonOf(), 'm8dc-p6').figure.svg;
  assert.deepEqual(['T9', 'T10', 'T11'].filter((t) => !shown(p6, 'vi').includes(t)), []);
  assert.deepEqual(['Sep', 'Oct', 'Nov'].filter((t) => !shown(p6, 'en').includes(t)), []);

  const M = modelOf();
  for (const d of DATA) {
    const ds = M.DATASETS[d], all = Array.from(ds.values), two = Array.from(ds.values2 || []);
    const w = mountWidget();
    w.press(d);
    for (const t of [''].concat(TYPES)) {
      if (t) { w.press(t); w.press('lock'); }
      const svg = w.svg(), where = 'widget ' + d + '/' + (t || 'table');
      checkRule91(svg, where);
      const vi = shown(svg, 'vi').join(' '), en = shown(svg, 'en').join(' ');
      ds.labels.forEach((x) => assert.ok(vi.includes(x), where + ' shows ' + x));
      ds.labelsEn.forEach((x) => assert.ok(en.includes(x), where + ' shows ' + x));
      if (two.length && t && t !== 'double-bar') assert.match(vi + en, /Chỉ vẽ được lớp 8A.*Only class 8A is shown/, where);
      if (!two.length && t === 'double-bar') assert.match(vi + en, /Chỉ có một nhóm.*only one group/, where);
      if (t === 'bar' || t === 'double-bar') {
        const drawn = t === 'double-bar' && two.length ? all.flatMap((v, i) => [v, two[i]]) : all;
        const bars = svg.match(/<rect class="bar"[^>]*>/g);
        assert.equal(bars.length, drawn.length);
        bars.forEach((b, i) => {
          assert.ok(near(num(b, 'height') / num(bars[0], 'height'), drawn[i] / drawn[0], 1e-3), where + ' bar ' + i + ' to scale from 0');
          assert.ok(near(num(b, 'y') + num(b, 'height'), 166, 0.02), where + ' stands on the axis');
        });
      }
      if (t === 'line') {
        const hs = svg.match(/class="trend" points="([^"]+)"/)[1].split(' ').map((p) => 166 - Number(p.split(',')[1]));
        hs.forEach((h, i) => assert.ok(near(h / hs[0], all[i] / all[0], 1e-3), where + ' point ' + i));
      }
      if (t === 'pie') {
        const turns = [...svg.matchAll(/class="slice" d="M86,108 L([\d.]+),([\d.]+) A72,72 0 \d,1 ([\d.]+),([\d.]+)/g)].map((m) => {
          const v = m.slice(1).map(Number); return ((Math.atan2(v[3] - 108, v[2] - 86) - Math.atan2(v[1] - 108, v[0] - 86)) * 180 / Math.PI + 360) % 360;
        });
        turns.forEach((a, i) => assert.ok(near(a, 360 * all[i] / sum(all), 0.05), where + ' slice ' + i));
      }
    }
  }
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm8-probability';
const WIDGET = 'm8-probability/trial-lab';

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

const lessonOf = () => load({ lessons: [ID] }).KL.lessons[ID];
const byId = (L, id) => [].concat(L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), L.steps.practice.questions, L.steps.apply.questions).find((q) => q.id === id);
const right = (q) => { const r = q.options.filter((o) => o.correct); assert.equal(r.length, 1, q.id + ': exactly one correct option'); assert.equal(q.options[0], r[0], q.id + ': the correct option stays first'); return r[0].text; };
const dec = (x) => String(+x.toFixed(6)).replace('.', ',');
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const frac = (a, b) => a / gcd(a, b) + '/' + b / gcd(a, b);
const range = (n) => Array.from({ length: n }, (_, i) => i + 1);

test('m8-probability: pure model outcomes, favourable, probability, deterministic rng & simulate', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.setups().length, 3);
  assert.equal(M.outcomes('die').length, 6);
  assert.equal(M.outcomes('spinner').length, 8);
  assert.equal(M.outcomes('cards').length, 10);

  /* Favourable counts */
  assert.equal(M.favourable('die', 'even').length, 3);
  assert.equal(M.favourable('die', 'mult4').length, 1);     /* 4 */
  assert.equal(M.favourable('spinner', 'mult4').length, 2); /* 4, 8 */
  assert.equal(M.favourable('cards', 'mult4').length, 2);   /* 4, 8 */
  assert.equal(M.favourable('spinner', 'prime').length, 4); /* 2, 3, 5, 7 */
  assert.equal(M.favourable('cards', 'prime').length, 4);   /* 2, 3, 5, 7 */
  assert.equal(M.favourable('die', 'gt4').length, 0, 'the event of m8pr-p1 is not in the widget');

  /* Reduced probability */
  const p1 = M.probability(2, 6);
  assert.equal(p1.num, 1);
  assert.equal(p1.den, 3);
  const p2 = M.probability(4, 8);
  assert.equal(p2.num, 1);
  assert.equal(p2.den, 2);

  /* Deterministic seeded simulation */
  const s1 = M.simulate('die', 'even', 200, 42);
  const s2 = M.simulate('die', 'even', 200, 42);
  assert.equal(s1.hits, s2.hits);
  assert.equal(s1.n, 200);
  assert.ok(s1.pExp >= 0.35 && s1.pExp <= 0.65);

  /* Estimate count */
  assert.equal(M.estimateCount(6 / 200, 5000), 150);
  assert.equal(M.estimateCount(488 / 1000, 1000), 488);

  /* Decimals: '=' only when the decimal is exact */
  assert.deepEqual([M.decimal(0.4, 'vi'), M.decimal(0.4, 'en'), M.decimal(0.405, 'vi'), M.decimal(1, 'vi')], ['0,4', '0.4', '0,405', '1']);
  assert.equal(M.isExact(2 / 5), true);
  assert.equal(M.isExact(1 / 6), false);
  for (let k = 0; k <= 200; k++) assert.ok(M.isExact(k / 200), 'k/200 is written exactly');

  /* Explore tasks */
  const done = M.tasksDone({ changedEvent: true, changedSetup: true, ran20: true, ran200: true });
  assert.equal(Object.keys(done).length, 4);
  assert.deepEqual(Object.keys(M.tasksDone({})), []);
});

test('m8-probability: every answer is recomputed, exactly one option is right', () => {
  const L = lessonOf();
  assert.equal(L.version, 2);
  assert.ok(L.steps.summary.links.length >= 1);
  assert.equal(L.steps.summary.links[0].lesson, 'm7-probability');
  const connects = [].concat(L.steps.practice.questions, L.steps.apply.questions).filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 1);
  connects.forEach((q) => assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg')));
  const q = (id) => byId(L, id);
  const texts = (id) => Array.from(q(id).options, (o) => o.text.vi);
  ['m8pr-p5', 'm8pr-a2'].forEach((id) => q(id).options.forEach((o) => assert.equal(o.text.en, o.text.vi.replace(',', '.'))));

  /* hook: multiples of 3 in 1..10 */
  const three = range(10).filter((x) => x % 3 === 0);
  assert.equal(L.steps.hook.options[L.steps.hook.answer].text.vi, three.length + ' kết quả (' + three.join(', ') + ')');
  /* chk1: half + quarter + quarter = 4 equal parts, red 2 */
  assert.deepEqual([1 / 2, 1 / 4, 1 / 4].map((p) => p * 4), [2, 1, 1]);
  assert.match(right(q('m8pr-chk1')).vi, /4 phần bằng nhau/);
  assert.match(right(q('m8pr-chk1')).en, /4 equal sectors/);
  /* p1: more than 4 on a die; the wrong options are "not greater than 4" and "one face" */
  const big = range(6).filter((x) => x > 4).length;
  right(q('m8pr-p1'));
  assert.deepEqual(texts('m8pr-p1'), [frac(big, 6), frac(6 - big, 6), '1/6']);
  /* p2: 5 green + 2 yellow, wrong answer 2/5 divides by the green ones */
  right(q('m8pr-p2'));
  const n2 = q('m8pr-p2').prompt.vi.match(/(\d+) thẻ xanh lá và (\d+) thẻ vàng.*là (\d+)\/(\d+)/).slice(1).map(Number);
  assert.deepEqual(n2, [5, 2, 2, 5]);
  assert.ok(q('m8pr-p2').explain.vi.includes('xác suất là ' + frac(n2[1], n2[0] + n2[1])) && q('m8pr-p2').explain.en.includes('probability is 2/7'));
  assert.equal((q('m8pr-p2').figure.svg.match(/class="tok-g"/g) || []).length, 5);
  assert.equal((q('m8pr-p2').figure.svg.match(/class="tok-y"/g) || []).length, 2);
  /* p3: divisors of 12 in 1..12; wrong options forget 1 and 12, or one card */
  const div = range(12).filter((x) => 12 % x === 0);
  right(q('m8pr-p3'));
  assert.deepEqual(texts('m8pr-p3'), [frac(div.length, 12), frac(div.length - 2, 12), frac(div.length - 1, 12)]);
  assert.equal(right(q('m8pr-p3')).vi, '1/2');
  assert.ok(q('m8pr-p3').explain.vi.includes(div.join(', ')) && q('m8pr-p3').explain.en.includes(div.join(', ')));
  /* p4: 20 more tosses of a fair coin; "make up for it" would need 20 - 13 = 7 */
  right(q('m8pr-p4'));
  assert.deepEqual(texts('m8pr-p4'), [20 / 2, 13, 40 / 2 - 13].map((x) => 'Khoảng ' + x + ' lần'));
  assert.ok(q('m8pr-p4').explain.vi.includes('23/40 = ' + dec((13 + 10) / 40)) && q('m8pr-p4').explain.vi.includes('13/20 = ' + dec(13 / 20)));
  assert.ok(Math.abs(23 / 40 - 0.5) < Math.abs(13 / 20 - 0.5));
  /* p5: 12 of 50 draws; wrong options 12 : 100 and the theoretical 1 : 4 */
  right(q('m8pr-p5'));
  assert.deepEqual(texts('m8pr-p5'), [dec(12 / 50), dec(12 / 100), dec(1 / (1 + 3))]);
  /* a1: (6/200) * 5000 = 150 */
  assert.ok(right(q('m8pr-a1')).vi.includes(String((6 / 200) * 5000)));
  assert.deepEqual(texts('m8pr-a1'), [150, (6 / 200) * 1000, 2 * 150].map((x) => 'Khoảng ' + x + ' bóng'));
  /* a2: (1000 - 512) / 1000 = 0.488 */
  assert.equal(right(q('m8pr-a2')).en, String((1000 - 512) / 1000));
  assert.deepEqual(texts('m8pr-a2').map((s) => Number(s.replace(',', '.'))), [0.488, 0.512, 0.5]);
  /* a3: one more defective item in a sample of 10 raises the rate by 10% */
  assert.ok(q('m8pr-a3').model.vi.includes(100 / 10 + '%') && q('m8pr-a3').model.en.includes('10%'));
  /* short prompts */
  [].concat(L.steps.practice.questions, L.steps.apply.questions, [q('m8pr-chk1')]).forEach((x) => assert.ok(x.prompt.vi.split(/\s+/).length <= 35, x.id + ' prompt ' + x.prompt.vi.split(/\s+/).length + ' words'));
});

test('m8-probability: no experiment or result of a question is solved or shown before it', () => {
  const L = lessonOf();
  /* the widget: no setup + event has the outcomes and favourable outcomes of a question */
  const M = load({ lessons: [ID] }).KL.widgets[WIDGET].model;
  const inWidget = [];
  for (const s of M.setups()) for (const e of ['even', 'mult4', 'prime']) inWidget.push({ n: s.n, fav: Array.from(M.favourable(s.id, e)) });
  const asked = { 'm8pr-p1': { n: 6, fav: [5, 6] }, 'm8pr-p2': { n: 7, fav: [6, 7] }, 'm8pr-p3': { n: 12, fav: [1, 2, 3, 4, 6, 12] } };
  for (const [id, a] of Object.entries(asked)) for (const w of inWidget) {
    assert.ok(!(w.n === a.n && w.fav.length === a.fav.length), id + ': the widget gives ' + w.fav.length + ' of ' + w.n);
  }
  /* what the widget can say in any state */
  const said = { vi: [], en: [] };
  for (const s of ['die', 'spinner', 'cards']) for (const e of ['even', 'mult4', 'prime']) {
    const w = mountWidget();
    w.press(s); w.press(e); w.press('run20'); w.press('run200');
    ['vi', 'en'].forEach((lg) => said[lg].push(w.text(lg)));
  }
  /* text, picture labels, alt texts, feedback and explanations before each question */
  const clues = {
    'm8pr-chk1': { vi: [/nửa vòng/, /phần bằng nhau/, /một phần tư/], en: [/half red/, /equal sectors/, /quarter/] },
    'm8pr-p1': { vi: [/lớn hơn 4/i, /5 và 6/, /(^|[^\d])[12] ?[/:] ?3(?!\d)/, /2 ?[/:] ?6/], en: [/greater than 4/i, /5 and 6/, /2 ?[/:] ?6/] },
    'm8pr-p2': { vi: [/2 ?[/:] ?7/, /thẻ vàng/], en: [/2 ?[/:] ?7/, /yellow token/] },
    'm8pr-p3': { vi: [/ước của/, /6 ?[/:] ?12/, /từ 1 đến 12/], en: [/divisor/, /6 ?[/:] ?12/, /1 to 12/] },
    'm8pr-p4': { vi: [/đồng xu/, /\bsấp\b/, /13\/20|0,65|23\/40/], en: [/coin/, /tails/, /13\/20|0\.65|23\/40/] },
    'm8pr-p5': { vi: [/0,24/, /12 ?[/:] ?50/, /bi vàng/], en: [/0\.24/, /12 ?[/:] ?50/, /yellow ball/] },
    'm8pr-a1': { vi: [/\b150\b/, /0,03/, /6 ?[/:] ?200/, /bóng/], en: [/\b150\b/, /0\.03/, /6 ?[/:] ?200/, /bulb/] },
    'm8pr-a2': { vi: [/\b488\b/, /0,488/, /\b512\b/], en: [/\b488\b/, /0\.488/, /\b512\b/] }
  };
  for (const [id, c] of Object.entries(clues)) for (const lg of ['vi', 'en']) {
    const seen = readBefore(L, id, lg);
    c[lg].forEach((re) => assert.doesNotMatch(seen, re, id + ' ' + lg + ': shown before the question'));
    /* chance results k/n of the widget may be any number, so only its fixed words are searched */
    const fixed = said[lg].map((t) => t.replace(/k\/n = [\d.,]*\d/g, '').replace(/(xảy ra|happened) \d+/g, '')).join(' \n ');
    c[lg].forEach((re) => assert.doesNotMatch(fixed, re, id + ' ' + lg + ': shown in the widget'));
    /* the right words must be the words of the question itself: at least one clue is found from the question on */
    const own = JSON.stringify(byId(L, id));
    assert.ok(c[lg].some((re) => re.test(own)), id + ' ' + lg + ': the clue list matches the question');
  }
  /* the hook picture does not mark the answer */
  const cards = L.steps.hook.figure.svg.match(/<rect class="hook-card"[^>]*>/g);
  assert.equal(cards.length, 10);
  assert.equal(new Set(cards.map((c) => attr(c, 'fill') + attr(c, 'stroke') + attr(c, 'stroke-width'))).size, 1, 'ten cards alike');
  assert.doesNotMatch(L.steps.hook.figure.alt.vi + L.steps.hook.figure.alt.en, /3, 6/);
  /* the die picture of p1 marks no face */
  const faces = byId(L, 'm8pr-p1').figure.svg;
  assert.equal(new Set(faces.match(/<rect class="die-face"[^>]*>/g).map((c) => attr(c, 'fill') + attr(c, 'stroke'))).size, 1, 'six faces alike');
});

test('m8-probability widget: nothing on opening, each task done by following its text, wrong play does nothing', () => {
  const tasks = Array.from(lessonOf().steps.explore.tasks, (t) => t.id);
  let w = mountWidget();
  assert.deepEqual(w.done, [], 'opening ticks nothing');
  assert.deepEqual(w.pressed(), ['cards', 'prime']);
  w.press('cards'); w.press('prime');
  assert.deepEqual(w.done, [], 'pressing what is already chosen changes nothing');
  assert.match(w.text('vi'), /P\(E\) = 2\/5 = 0,4/);
  assert.match(w.text('en'), /P\(E\) = 2\/5 = 0\.4/);
  w.press('mult4');
  assert.deepEqual(w.done, ['t-list']);
  assert.deepEqual(w.pressed(), ['cards', 'mult4']);
  w.press('die');
  assert.deepEqual(w.done, ['t-list', 't-ratio']);
  assert.match(w.text('vi'), /1\/6 ≈ 0,167/, 'a rounded decimal is written with ≈');
  w.press('run20');
  assert.deepEqual(w.done, ['t-list', 't-ratio', 't-run20']);
  w.press('run20');
  assert.equal(w.done.length, 3, 'a second short run is not a long run');
  w.press('run200');
  assert.deepEqual(w.done, tasks);
  ['spinner', 'even', 'run200', 'run20'].forEach(w.press);
  assert.deepEqual(w.done, tasks, 'each task is reported once');

  /* 200 alone, or 20 and 200 on different events, is no comparison */
  w = mountWidget();
  w.press('run200');
  assert.deepEqual(w.done, []);
  assert.match(w.msg('vi'), /thử thêm 20 lần/);
  w.press('even'); w.press('run20');
  assert.deepEqual(w.done, ['t-list', 't-run20']);
  w = mountWidget();
  w.press('spinner'); w.press('cards');
  assert.deepEqual(w.done, ['t-ratio']);

  /* the message counts what the bars show and promises nothing about one run */
  w = mountWidget();
  for (let i = 0; i < 40; i++) {
    w.press('run20'); w.press('run200');
    const m = w.msg('vi').match(/Thử 20 lần, E xảy ra (\d+) lần: k\/n = ([\d,]+)\. Thử 200 lần, E xảy ra (\d+) lần: k\/n = ([\d,]+)\./);
    assert.equal(Number(m[2].replace(',', '.')), m[1] / 20);
    assert.equal(Number(m[4].replace(',', '.')), m[3] / 200);
    const bars = [...w.svg().matchAll(/class="lab-bar"[^>]*? width="([\d.]+)"/g)].map((x) => Number(x[1]));
    [0.4, m[1] / 20, m[3] / 200].forEach((r, k) => assert.ok(Math.abs(bars[k] - 210 * r) < 1e-6, 'bar ' + k + ' to scale'));
  }
  assert.match(w.msg('vi'), /thường gần P\(E\) hơn, có lúc vẫn lệch/);
  assert.match(w.msg('en'), /usually closer to P\(E\), but it can still be off/);
});

test('m8-probability: rule 91 on every figure and widget state, scales recomputed, negative cases', () => {
  rule91Negatives();
  const L = lessonOf();
  const figs = allSvgs(L.steps);
  assert.ok(figs.length >= 10);
  figs.forEach(([where, svg]) => checkRule91(svg, where));

  /* chain 1: 2 of 5 cards are below 3; chain 3: 125 px per unit, the dashed line at 0.4, the curve ends near it but does not touch it */
  const chain = L.steps.why.blocks[0].items;
  assert.equal((chain[0].svg.match(/<rect [^>]*fill="#dbeafe"/g) || []).length, range(5).filter((x) => x < 3).length);
  assert.ok(shown(chain[1].svg, 'vi').includes('2 : 5 = 2/5 = ' + dec(2 / 5)));
  const line = chain[2].svg.match(/<line class="theory-line"[^>]*>/)[0];
  assert.equal((154 - num(line, 'y1', 0)) / 125, 0.4);
  assert.equal(attr(line, 'y1'), attr(line, 'y2'));
  const pts = chain[2].svg.match(/points="([^"]+)"/)[1].trim().split(/\s+/).map((p) => p.split(',').map(Number));
  assert.ok(Math.abs(pts[pts.length - 1][1] - 104) < Math.abs(pts[0][1] - 104));
  assert.ok(pts.every((p) => (154 - p[1]) / 125 > 0 && (154 - p[1]) / 125 < 1), 'k/n stays between 0 and 1');
  assert.ok(['n', 'k/n'].every((t) => shown(chain[2].svg, 'en').includes(t)), 'both axes are named, also in EN mode');

  /* p1: faces 1..6 carry 1..6 dots */
  const die = byId(L, 'm8pr-p1').figure.svg;
  const faces = [...die.matchAll(/<rect class="die-face" x="(\d+)"/g)].map((m) => +m[1]);
  const pips = [...die.matchAll(/<circle class="die-pip" cx="(\d+)"/g)].map((m) => +m[1]);
  assert.deepEqual(faces.map((x) => pips.filter((c) => c > x && c < x + 52).length), range(6));

  /* every widget state */
  for (const s of ['die', 'spinner', 'cards']) for (const e of ['even', 'mult4', 'prime']) {
    const w = mountWidget();
    w.press(s); w.press(e);
    const states = ['', 'run20', 'run200'].map((r) => { if (r) w.press(r); return w.svg(); });
    states.forEach((svg, i) => {
      checkRule91(svg, 'widget ' + s + '/' + e + ' state ' + i);
      const n = { die: 6, spinner: 8, cards: 10 }[s];
      ['vi', 'en'].forEach((lg) => assert.deepEqual(shown(svg, lg).slice(0, n), range(n).map(String), 'the outcome numbers show in ' + lg));
    });
  }
});

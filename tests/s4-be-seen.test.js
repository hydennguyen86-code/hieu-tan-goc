/* Tests for s4-be-seen v2 (Chương trình GDPT 2018 lớp 4 · Ánh sáng) */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeDoc() {
  class TextNode { constructor(t) { this.nodeType = 3; this.textContent = String(t); } }
  class El {
    constructor(tag) {
      if (typeof tag !== 'string' || !/^[a-z][a-z0-9-]*$/i.test(tag)) {
        const e = new Error('Invalid tag: ' + tag); e.name = 'InvalidCharacterError'; throw e;
      }
      this.nodeType = 1; this.tagName = tag.toUpperCase(); this.className = '';
      this.attrs = {}; this.style = {}; this.children = []; this.listeners = {};
      this._text = ''; this._html = '';
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c && c.nodeType === 11) { c.children.forEach((ch) => this.children.push(ch)); c.children = []; }
      else if (c) this.children.push(c);
      return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; }
    get firstChild() { return this.children[0] || null; }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    click() {
      if (typeof this.onclick === 'function') this.onclick({ target: this });
      (this.listeners.click || []).forEach((fn) => fn({ target: this }));
    }
    set innerHTML(v) { this._html = String(v); this.children = []; }
    get innerHTML() { return this._html; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
  }
  return {
    head: new El('head'), body: new El('body'), documentElement: new El('html'),
    createElement: (t) => new El(t), createElementNS: (_ns, t) => new El(t),
    createTextNode: (s) => new TextNode(s),
    createDocumentFragment: () => ({ nodeType: 11, children: [], appendChild(c) { this.children.push(c); return c; } }),
    getElementById: () => null, querySelector: () => null
  };
}
function find(el, pred) {
  const out = [];
  (function walk(n) { if (!n || typeof n !== 'object') return; if (pred(n)) out.push(n); (n.children || []).forEach(walk); })(el);
  return out;
}

/* ================= Rule 91 on every figure and widget state: width <= 400; VI >= 21, EN >= 18; text width 0.55 x size x characters;
 * 2 px from the four canvas edges; inside a box at most box width - 16 and 6 px off its sides; no two labels on top of each other in
 * VI, EN or VI+EN mode; nested translate/scale added up; VI/EN lines >= 1.1 x size apart; words that are the same in both languages
 * carry no class (css hides .vi in EN mode); no text over a frame line or a drawn stroke; enough contrast, also for the grey EN line ================= */
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const SAME_OK = /^(vitamin A|A|B|C|An|OK)$/i;   // words that are spelled alike in both languages
const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
function segment(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function outline(kind, tag, where) {   // points about every 2 px along the drawn edge
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    const x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    return [[[x, y], [x + w, y]], [[x + w, y], [x + w, y + h]], [[x + w, y + h], [x, y + h]], [[x, y + h], [x, y]]].flatMap((s) => segment(s[0], s[1]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 72 }, (_, i) => [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 36), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 36)]);
  }
  if (kind === 'polygon' || kind === 'polyline') {
    const p = attr(tag, 'points').trim().split(/[\s,]+/).map(Number), q = [];
    for (let i = 0; i < p.length; i += 2) q.push([p[i], p[i + 1]]);
    return q.flatMap((a, i) => (kind === 'polyline' && i === q.length - 1 ? [] : segment(a, q[(i + 1) % q.length])));
  }
  const d = attr(tag, 'd'), out = []; let at = [0, 0], start = at;
  assert.match(d, /^[MLQCZz\d\s.,-]+$/, where + ': only M L Q C Z paths are measured');
  for (const c of d.matchAll(/([MLQCZz])([^MLQCZz]*)/g)) {
    const v = (c[2].match(/-?\d*\.?\d+/g) || []).map(Number), T = Array.from({ length: 25 }, (_, i) => i / 24);
    if (c[1] === 'M') { at = start = [v[0], v[1]]; for (let i = 2; i < v.length; i += 2) { out.push(...segment(at, [v[i], v[i + 1]])); at = [v[i], v[i + 1]]; } }
    else if (c[1] === 'L') for (let i = 0; i < v.length; i += 2) { out.push(...segment(at, [v[i], v[i + 1]])); at = [v[i], v[i + 1]]; }
    else if (c[1] === 'Q') for (let i = 0; i < v.length; i += 4) { const p = v.slice(i, i + 4), a = at; T.forEach((t) => { const u = 1 - t; out.push([0, 1].map((k) => u * u * a[k] + 2 * u * t * p[k] + t * t * p[k + 2])); }); at = [p[2], p[3]]; }
    else if (c[1] === 'C') for (let i = 0; i < v.length; i += 6) { const p = v.slice(i, i + 6), a = at; T.forEach((t) => { const u = 1 - t; out.push([0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * p[k] + 3 * u * t * t * p[k + 2] + t * t * t * p[k + 4])); }); at = [p[4], p[5]]; }
    else { out.push(...segment(at, start)); at = start; }
  }
  return out;
}
function luminance(hex) {
  const h = hex.replace('#', ''), f = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const c = [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const contrast = (a, b) => { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;/, where + ': NaN, undefined or double escape');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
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
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push(Object.assign(shift(top, tok[1]), { bi: / class="[^"]*\bbi-svg\b/.test(' ' + tok[1]) ? ++biId : top.bi }));
    else if (tok[2]) {
      const t = shift(top, tok[3]);
      assert.ok(!t.odd, where + ': shape inside ' + t.odd + ' is not measured');
      const p = outline(tok[2], tok[3], where).map(([x, y]) => [t.x + t.k * x, t.y + t.k * y]);
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attr(tok[3], 'fill');
      shapes.push({ order, kind: tok[2], p, fill, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys),
        solid: ['rect', 'circle'].includes(tok[2]) && /^#/.test(fill || '') && attr(tok[3], 'fill-opacity') === null && attr(tok[3], 'opacity') === null });
    } else {
      const a = tok[4], t = shift(top, a), txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[5], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(!t.odd, where + ' "' + txt + '": text inside ' + t.odd + ' is not measured');
      const cls = (attr(a, 'class') || '').split(' '), size = t.k * num(a, 'font-size', 0), w = txt.length * 0.55 * size, x = t.x + t.k * num(a, 'x', 0), y = t.y + t.k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, order, fs: size, w, l, r: l + w, t: y - 0.85 * size, b: y + 0.25 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, fill: attr(a, 'fill') || '#1e293b' });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (mine.length && !v && !e) continue;   // same words for both languages: no class, always visible
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  const boxes = shapes.filter((r) => r.kind === 'rect' && r.r - r.l > 40 && r.b - r.t > 25 && r.r - r.l < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(SAME_OK.test(t.txt) || !(VN.test(t.txt) || /[a-zà-ỹ]{2}/i.test(t.txt)), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const cy = (t.t + t.b) / 2, cx = (t.l + t.r) / 2;
    const box = boxes.filter((r) => cx >= r.l && cx <= r.r && cy >= r.t && cy <= r.b).sort((a, b) => (a.r - a.l) * (a.b - a.t) - (b.r - b.l) * (b.b - b.t))[0];
    if (box) {
      assert.ok(t.w <= box.r - box.l - 16 + 1e-6, name + ': box overflow, ' + t.w.toFixed(1) + ' > ' + (box.r - box.l) + ' - 16');
      assert.ok(t.l >= box.l + 6 && t.r <= box.r - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.l + ', ' + box.r + ']');
      assert.ok(t.t >= box.t + 2 && t.b <= box.b - 2, name + ': box top/bottom');
    }
    const under = shapes.filter((s) => s.solid && s.order < t.order && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).pop();
    const hit = shapes.find((s) => s.order > (under ? under.order : 0) && s.p.some(([x, y]) => x > t.l + 1 && x < t.r - 1 && y > t.t + 1 && y < t.b - 1));
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
    const bg = under ? under.fill : '#f8fafc';
    [[t.fill, 3]].concat(t.en ? [['#64748b', 3.8]] : []).forEach(([c, min]) => assert.ok(contrast(c, bg) >= min, name + ': contrast ' + contrast(c, bg).toFixed(1) + ' of ' + c + ' on ' + bg));
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l || b.r <= a.l || a.b <= b.t || b.b <= a.t, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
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
test('Rule 91 checker catches every kind of defect, the top edge included', () => {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  const box = (x, y, w, h, fill) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (fill || '#fff') + '"/>';
  checkRule91Svg(svg(box(100, 12, 200, 90) + '<g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg('<line x1="20" y1="50" x2="380" y2="50"/><circle cx="200" cy="50" r="24" fill="#fff"/>' + text(200, 57, '?')), 'pos-backed');
  checkRule91Svg(svg(text(200, 56, 'Vitamin A')), 'pos-same');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<g transform="translate(0 -30)">' + pair(18, 65) + '</g>'), /vertical overflow/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg(box(20, 20, 60, 60) + text(50, 56, '1234')), /- 16/);
  bad(svg(box(20, 20, 100, 60) + text(94, 56, '1234')), /box overflow \[/);
  bad(svg(box(20, 20, 100, 60) + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg(text(200, 56, '1234').replace('font-size="21"', 'font-size="20"')), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, '1234')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="70" text-anchor="middle" font-size="21">Đất</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'Mưa')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">25 m</text></g>'), /without both languages/);
  bad(svg(pair(18, 65, 'Oxi', 'Oxi')), /same text twice/);
  bad(svg(text(200, 56, '1234') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<path d="M150 50 Q200 40 250 50"/>' + text(200, 56, '1234')), /over a drawn path/);
  bad(svg(text(200, 56, '1234') + box(210, 10, 30, 80)), /over a drawn rect/);
  bad(svg(box(10, 10, 300, 100, '#0f172a') + pair(18, 65).replace(/font-size/g, 'fill="#fff" font-size')), /contrast/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
});

const { KL, ctx, run } = load({ lessons: ['s4-be-seen'] });
const L = KL.lessons['s4-be-seen'];
const W = KL.widgets['s4-be-seen/night-road'];
const M = W.model;

test('s4-be-seen: lesson v2 structure, 10 questions, prefix s4sn-, and links', () => {
  assert.ok(L, 'lesson registered');
  assert.deepStrictEqual([...KL.validate.lesson(L)], []);
  assert.equal(L.version, 2);
  assert.equal(L.steps.hook.answer, 1);
  const checks = L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  const allQs = [...checks, ...L.steps.practice.questions, ...L.steps.apply.questions];
  assert.equal(allQs.length, 10, 'must have 10 questions');
  allQs.forEach((q) => assert.ok(q.id.startsWith('s4sn-'), 'prefix s4sn-: ' + q.id));
  const linkIds = L.steps.summary.links.map((x) => x.lesson);
  assert.deepEqual([...linkIds], ['s3-school-route', 'p7-light-shadow']);
  assert.ok(L.steps.apply.questions.some((q) => q.kind === 'connect' && q.figure && q.figure.svg));
  assert.ok(L.steps.apply.questions.some((q) => q.kind === 'real-world'));
  L.videos.forEach((v) => {
    assert.ok(v.kind === 'search' || v.kind === 'video', 'videos are search links or checked videos');
    if (v.kind === 'video') {
      assert.equal(v.lang, 'vi');
      assert.ok(v.source && v.source !== 'YouTube', 'checked video names its channel');
      assert.match(v.verified, /^\d{4}-\d{2}-\d{2}$/);
      assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
    }
  });
  assert.ok(L.videos.some((v) => v.kind === 'video' && v.lang === 'vi'), 'at least one checked Vietnamese video');
});

test('s4-be-seen: grade 4 has no decimals and no percent signs', () => {
  const texts = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string' && typeof v.en === 'string') {
      texts.push(v.vi, v.en);
      return;
    }
    Object.keys(v).forEach((k) => { if (k !== 'svg' && k !== 'url') walk(v[k]); });
  })(L);
  texts.forEach((t) => {
    assert.ok(!/%/.test(t), 'no % in grade 4: ' + t);
    assert.ok(!/\d[.,]\d/.test(t), 'no decimals in grade 4: ' + t);
  });
});

test('s4-be-seen: light ray bounces back toward headlight in both lesson picBounce and widget', () => {
  const chain1 = L.steps.why.blocks.find((b) => b.type === 'chain');
  const bounceSvg = chain1.items[2].svg;
  const rIn = bounceSvg.match(/class="ray-in"[^>]*data-x1="(\d+)"[^>]*data-x2="(\d+)"/);
  const rBack = bounceSvg.match(/class="ray-back"[^>]*data-x1="(\d+)"[^>]*data-x2="(\d+)"/);
  assert.ok(rIn && rBack, 'picBounce has ray-in and ray-back');
  assert.ok(Number(rIn[2]) > Number(rIn[1]), 'incoming ray travels from headlight to reflector');
  assert.ok(Number(rBack[2]) < Number(rBack[1]), 'reflected ray bounces back toward headlight');

  const wRefl = M.renderScene('reflect', 'dark');
  const wBack = wRefl.match(/class="ray-back"[^>]*data-x1="(\d+)"[^>]*data-x2="(\d+)"/);
  assert.ok(wBack && Number(wBack[2]) < Number(wBack[1]), 'widget reflected ray returns toward car headlight');
});

test('s4-be-seen: widget model visibility & proportional bar widths', () => {
  assert.equal(M.visibility('dark', 'dark'), 25);
  assert.equal(M.visibility('light', 'dark'), 60);
  assert.equal(M.visibility('reflect', 'dark'), 125);
  assert.equal(M.visibility('dark', 'lamp'), 25);
  assert.ok(M.renderScene('dark', 'lamp').includes('class="lamp-cone"'));
  assert.equal(M.barWidth(25), 50);
  assert.equal(M.barWidth(60), 120);
  assert.equal(M.barWidth(125), 250);
  const svgDark = M.renderScene('dark', 'dark');
  const svgRefl = M.renderScene('reflect', 'dark');
  const mDark = svgDark.match(/class="dist-bar"[^>]*\swidth="(\d+)"/);
  const mRefl = svgRefl.match(/class="dist-bar"[^>]*\swidth="(\d+)"/);
  assert.ok(mDark && mRefl, 'dist-bar width found');
  assert.equal(Number(mDark[1]), 50);
  assert.equal(Number(mRefl[1]), 250);
  assert.equal(Number(mRefl[1]) / Number(mDark[1]), 125 / 25, 'bar ratio matches distance ratio');
});

test('s4-be-seen: widget mounts and completes all 3 auto tasks via deduplicated ctx.done', () => {
  const doc = makeDoc();
  ctx.document = doc; ctx.window = ctx;
  run('js/i18n.js'); run('js/svg.js'); run('js/components.js');
  const host = doc.createElement('div');
  const rawDone = [];
  W(host, { done: (id) => { rawDone.push(id); } });
  assert.deepEqual(rawDone, [], 'no task is done before the first tap');
  const btns = find(host, (n) => n.tagName === 'BUTTON');
  assert.equal(btns.length, 5, '3 outfit + 2 spot buttons');
  btns[0].click(); // dark clothes, dark spot
  btns[0].click();
  assert.equal(rawDone.filter((x) => x === 'try-dark').length, 1);
  btns[2].click(); // reflect
  btns[2].click(); // click again -> must not duplicate
  btns[4].click(); // lamp
  assert.equal(rawDone.filter((x) => x === 'try-reflect').length, 1);
  assert.equal(rawDone.filter((x) => x === 'try-lamp').length, 1);
  assert.deepEqual([...new Set(rawDone)].sort(), ['try-dark', 'try-lamp', 'try-reflect']);
});

const QS = L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(L.steps.practice.questions, L.steps.apply.questions);
const Q = Object.fromEntries(QS.map((q) => [q.id, q]));
const ok = (q) => q.options.find((o) => o.correct);

test('s4-be-seen: a1 needs both lamps, a2 is computed from the measured distances, neither is printed before', () => {
  const a1 = Q['s4sn-a1'];
  assert.ok(a1.prompt.vi.includes('đèn hậu') && a1.prompt.en.includes('tail light'));
  assert.match(a1.figure.svg, /class="tail-light"/);
  assert.match(a1.figure.svg, /class="front-lamp-off"/);
  assert.doesNotMatch(a1.figure.svg, /<text/, 'the picture prints no answer');
  const a2 = Q['s4sn-a2'];
  assert.doesNotMatch(a2.prompt.vi + a2.prompt.en, /\b(125|60|25) m/, 'a2 prompt must not print the distances');
  const stop = Number(a2.prompt.vi.match(/(\d+) m để dừng/)[1]);
  assert.equal(stop, Number(a2.prompt.en.match(/(\d+) m to stop/)[1]));
  const late = [['An', 'light'], ['Bình', 'dark']].filter(([, o]) => M.visibility(o, 'dark') < stop).map(([n]) => n);
  assert.deepEqual(late, ['Bình']);
  assert.equal(ok(a2).text.vi, 'Chỉ bạn Bình');
  assert.ok(a2.explain.vi.includes('dư khoảng ' + (M.visibility('light', 'dark') - stop) + ' m'));
  assert.doesNotMatch(a2.prompt.vi + JSON.stringify(a2.options), /đâm|tông|va chạm|\b(hit|crash)/i, 'no child is said to be hit');
});

test('s4-be-seen: right options keep their places and were never printed before their question', () => {
  const place = { 's4sn-c1': 0, 's4sn-c2': 1, 's4sn-p1': 0, 's4sn-p3': 1, 's4sn-p4': 0, 's4sn-a1': 0, 's4sn-a2': 1, 's4sn-a3': 1 };
  function readBefore(id, lang) {
    const out = []; let stop = false;
    (function walk(v, key) {
      if (stop || v == null) return;
      if (typeof v === 'string') { if (key === 'svg') out.push(...checkRule91Svg(v, id).filter((t) => (lang === 'vi' ? !t.en : !t.vi)).map((t) => t.txt)); return; }
      if (typeof v !== 'object') return;
      if (v.id === id) { stop = true; return; }
      if (typeof v[lang] === 'string') { out.push(v[lang]); return; }
      Object.keys(v).forEach((k) => walk(v[k], k));
    })(L.steps, '');
    assert.ok(stop, id);
    return out.join(' \n ').toLowerCase();
  }
  QS.filter((q) => q.type === 'mcq').forEach((q) => {
    assert.deepEqual(Array.from(q.options, (o) => o.correct === true), Array.from(q.options, (_, i) => i === place[q.id]), q.id);
    ['vi', 'en'].forEach((lg) => assert.ok(!readBefore(q.id, lg).includes(ok(q).text[lg].toLowerCase()), q.id + ' ' + lg));
  });
  assert.deepEqual(Array.from(Q['s4sn-p2'].items, (it) => it.bucket), ['src', 'src', 'src', 'lit', 'lit', 'lit']);
  assert.deepEqual(Array.from(Q['s4sn-p5'].items, (it) => it.text.vi.match(/còn sáng|tắt đèn|chiếu vào|sáng rực/)[0]), ['còn sáng', 'tắt đèn', 'chiếu vào', 'sáng rực'], 'only one order fits');
});

test('s4-be-seen: safety warnings are there in VI and EN; no source name; distances are "about"', () => {
  const both = (o, vi, en, name) => { assert.match(o.vi, vi, name + ' vi'); assert.match(o.en, en, name + ' en'); };
  both(Q['s4sn-p5'].explain, /Không chiếu đèn vào mắt ai/, /Never shine the torch into anyone’s eyes/, 'p5');
  both(L.steps.apply.mission, /Không chiếu đèn vào mắt ai/, /Never shine the torch into anyone’s eyes/, 'mission');
  both(L.steps.apply.mission, /cùng bố mẹ/, /with a parent/, 'mission with a parent');
  both(Q['s4sn-a2'].explain, /phản quang và đi cùng người lớn/, /reflectors and an adult/, 'a2');
  both(Q['s4sn-a3'].explain, /vẫn cần người lớn và phản quang/, /still needs an adult and a reflector/, 'a3');
  both(ok(Q['s4sn-p3']).feedback, /xa xe, vừa có người lớn/, /away from cars and near an adult/, 'p3');
  const warn = L.steps.why.blocks.find((b) => b.type === 'callout' && b.kind === 'warning').text;
  both(warn, /cùng người lớn/, /with an adult/, 'warning');
  const all = [];
  (function walk(v) { if (!v || typeof v !== 'object') return; Object.keys(v).forEach((k) => { if (typeof v[k] === 'string') all.push(v[k]); else walk(v[k]); }); })(L);
  all.push(...M.OUTFITS.flatMap((o) => M.SPOTS.map((p) => M.renderScene(o.id, p.id))));
  all.forEach((x) => { assert.doesNotMatch(x, /NTF|Thu[ỵy] Điển|Sweden/i); assert.doesNotMatch(x.replace(/<[^>]+>/g, ' '), /~/); });
  const myth = L.steps.why.blocks.find((b) => b.type === 'callout' && b.kind === 'myth').text;
  both(myth, /khoảng 60 m.*khoảng 125 m/, /about 60 m.*about 125 m/, 'myth');
});

test('s4-be-seen: no number under the streetlamp; bars of the lesson are to scale 25 : 60 : 125', () => {
  M.OUTFITS.forEach((o) => {
    assert.doesNotMatch(M.renderScene(o.id, 'lamp'), /\d+ m</, o.id + ': no measured figure under a lamp');
    assert.match(M.renderScene(o.id, 'lamp'), /Dễ thấy hơn ở chỗ tối/);
    assert.ok(M.renderScene(o.id, 'dark').includes('>' + o.dist + ' m<'));
  });
  const w = (svg, re) => Array.from(svg.matchAll(re), (m) => Number(m[1]));
  const bars = w(L.steps.why.blocks.filter((b) => b.type === 'chain')[1].items[0].svg, /class="bar-\w+"[^>]*\swidth="([\d.]+)"/g);
  assert.deepEqual(bars, [25, 60, 125].map((d) => M.barWidth(d)));
  const sum = w(L.steps.summary.figure.svg, /class="sum-bar"[^>]*\swidth="([\d.]+)"/g);
  assert.equal(sum.length, 3);
  [25, 60, 125].forEach((d, i) => assert.ok(Math.abs(sum[i] / sum[0] - d / 25) < 1e-9));
});

test('s4-be-seen: Rule 91 on all lesson figures and all 6 widget states; figures are drawings', () => {
  const figs = allSvgs(L.steps);
  assert.equal(figs.length, 13, 'hook, 6 chain, summary, 4 key points, a1');
  figs.forEach(([where, svg]) => { checkRule91Svg(svg, where); assert.match(svg, /class="obj-/, where + ': a real object is drawn'); });
  M.OUTFITS.forEach((o) => M.SPOTS.forEach((p) => checkRule91Svg(M.renderScene(o.id, p.id), 'widget ' + o.id + ' ' + p.id)));
});

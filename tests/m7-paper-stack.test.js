'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const dir = fs.existsSync(path.join(__dirname, 'lesson.js'))
  ? __dirname
  : path.join(__dirname, '..', 'lessons', 'm7-paper-stack');
const lessonSrc = fs.readFileSync(path.join(dir, 'lesson.js'), 'utf8');
const widgetSrc = fs.readFileSync(path.join(dir, 'widgets.js'), 'utf8');

function makeMiniDom() {
  function El(tag) {
    this.tagName = String(tag).toUpperCase();
    this.className = '';
    this.attrs = {};
    this.style = {};
    this.hidden = false;
    this.children = [];
    this.listeners = {};
    this._text = '';
    this._html = '';
  }
  El.prototype = {
    get textContent() {
      if (this.children.length) return this.children.map((c) => c.textContent).join('');
      return this._text;
    },
    set textContent(v) { this._text = String(v); this.children = []; },
    get innerHTML() { return this._html; },
    set innerHTML(v) { this._html = String(v); },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k] ?? null; },
    appendChild(c) { this.children.push(c); return c; },
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
    click() { (this.listeners.click || []).forEach((fn) => fn({ target: this, currentTarget: this })); },
    findAll(pred, out = []) {
      if (pred(this)) out.push(this);
      for (const c of this.children) if (c && c.findAll) c.findAll(pred, out);
      return out;
    }
  };
  const doc = {
    createElement(tag) { return new El(tag); },
    createElementNS(_ns, tag) { return new El(tag); },
    createTextNode(t) { const n = new El('#text'); n._text = String(t); return n; }
  };
  const host = new El('div');
  host.ownerDocument = doc;
  return { doc, host };
}

/* ================= Rule 91 on EVERY figure and widget state: width <= 400; VI >= 21, EN >= 18; text width 0.55 x size x characters; 2 px
 * from the canvas edges; inside a box at most box width - 16 and 6 px off the sides; no two labels on top of each other in VI, EN or
 * VI+EN mode; nested translate/scale measured; VI/EN lines >= 1.1 x size apart; a "vi" text always has its "en" partner (text that is the
 * same in both languages carries no class, or css/app.css hides it in EN mode); no text over a stroke or the edge of a shape unless a
 * filled shape painted later sits behind it ================= */
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
function segment(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function outline(kind, tag, where) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    const x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    return [[[x, y], [x + w, y]], [[x + w, y], [x + w, y + h]], [[x + w, y + h], [x, y + h]], [[x, y + h], [x, y]]].flatMap((s) => segment(s[0], s[1]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 72 }, (_, i) => [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 36), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 36)]);
  }
  if (kind === 'polygon') { const p = attr(tag, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number)); return p.flatMap((a, i) => segment(a, p[(i + 1) % p.length])); }
  const d = attr(tag, 'd'), out = []; let at = [0, 0], start = at;
  assert.match(d, /^[MLQZ\d\s.,-]+$/, where + ': only M L Q Z paths are measured');
  for (const c of d.matchAll(/([MLQZ])([^MLQZ]*)/g)) {
    const v = c[2].trim().split(/[\s,]+/).map(Number);
    if (c[1] === 'M') { at = start = [v[0], v[1]]; }
    else if (c[1] === 'L') { out.push(...segment(at, [v[0], v[1]])); at = [v[0], v[1]]; }
    else if (c[1] === 'Q') { for (let i = 0; i <= 24; i++) { const t = i / 24, u = 1 - t; out.push([u * u * at[0] + 2 * u * t * v[0] + t * t * v[2], u * u * at[1] + 2 * u * t * v[1] + t * t * v[3]]); } at = [v[2], v[3]]; }
    else { out.push(...segment(at, start)); at = start; }
  }
  return out;
}
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': contains &amp;amp;');
  assert.doesNotMatch(svg, /NaN|undefined/, where + ': NaN or undefined');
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
  const shapes = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0, odd: '' }], groups = {};
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) {
      const cls = (attr(tok[1], 'class') || '').split(' '), bi = cls.includes('bi-svg') ? ++biId : top.bi;
      if (cls.includes('bi-svg')) groups[bi] = cls.includes('bi-same');
      stack.push(Object.assign(shift(top, tok[1]), { bi }));
    } else if (tok[2]) {
      const t = shift(top, tok[3]);
      assert.ok(!t.odd, where + ': shape inside ' + t.odd + ' is not measured');
      const p = outline(tok[2], tok[3], where).map(([x, y]) => [t.x + t.k * x, t.y + t.k * y]);
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attr(tok[3], 'fill');
      shapes.push({ order, kind: tok[2], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), solid: ['rect', 'circle'].includes(tok[2]) && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
    } else {
      const a = tok[4], t = shift(top, a), txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[5], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(!t.odd, where + ' "' + txt + '": text inside ' + t.odd + ' is not measured');
      const cls = (attr(a, 'class') || '').split(' '), size = t.k * num(a, 'font-size', 0), w = txt.length * 0.55 * size, x = t.x + t.k * num(a, 'x', 0), y = t.y + t.k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, fs: size, w, l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (groups[id]) { assert.ok(!v && !e, where + ': bi-same text must carry no vi/en class'); continue; }
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  const boxes = shapes.filter((r) => r.kind === 'rect' && r.r - r.l > 40 && r.b - r.t > 25 && r.r - r.l < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-zà-ỹ]{2}/i.test(t.txt.replace(/\bmm\b/g, ''))), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d)/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    if (t.vi) assert.ok(!/\d\.\d/.test(t.txt), name + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.l && t.x <= r.r && t.y >= r.t && t.y <= r.b).sort((a, b) => (a.r - a.l) * (a.b - a.t) - (b.r - b.l) * (b.b - b.t))[0];
    if (box && !shapes.some((s) => s.kind === 'circle' && s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b)) {
      assert.ok(t.w <= box.r - box.l - 16 + 1e-6, name + ': box overflow, ' + t.w.toFixed(1) + ' > ' + (box.r - box.l) + ' - 16');
      assert.ok(t.l >= box.l + 6 && t.r <= box.r - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.l + ', ' + box.r + ']');
      assert.ok(t.t >= box.t + 2 && t.b <= box.b - 2, name + ': box top/bottom');
    }
    const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && s.p.some(([x, y]) => x > t.l + 1 && x < t.r - 1 && y > t.t + 1 && y < t.b - 1));
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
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
const shown = (svg, lang) => checkRule91Svg(svg, lang).filter((t) => (lang === 'vi' ? !t.en : !t.vi)).map((t) => t.txt);
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  const box = (x, y, w, h, extra) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fff"' + (extra || '') + '/>';
  checkRule91Svg(svg(box(100, 12, 200, 90) + '<g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg('<line x1="20" y1="50" x2="380" y2="50"/><circle cx="200" cy="50" r="20" fill="#fff"/>' + text(200, 57, '?')), 'pos-backed');
  checkRule91Svg(svg('<g class="bi-svg bi-same">' + text(200, 56, 'H = t × n') + '</g>'), 'pos-same');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg(box(20, 20, 60, 60) + text(50, 56, '1234')), /- 16/);
  bad(svg(box(20, 20, 100, 60) + text(94, 56, '1234')), /box overflow \[/);
  bad(svg(box(20, 20, 100, 60) + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, '1234')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="21">Đất</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /\(both\): label overlap/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, 'Mưa nhiều')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10</text></g>'), /without both languages/);
  bad(svg('<g class="bi-svg bi-same"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10</text></g>'), /no vi\/en class/);
  bad(svg(pair(18, 65, '2,5 g', '2,5 mg')), /decimal comma in EN/);
  bad(svg(pair(18, 65, '2.5 g', '2.5 mg')), /decimal point in VI/);
  bad(svg(text(200, 56, '1234') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<path d="M150 50 Q200 40 250 50"/>' + text(200, 56, '1234')), /over a drawn path/);
  bad(svg('<circle cx="180" cy="50" r="20" fill="#fff"/>' + text(200, 56, '1234')), /over a drawn circle/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
}
const wordsOf = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
/** Prompts <= 35 words, correct place fixed, options within 21 % of each other (loose = options this lot did not rewrite). */
function checkQuestions(qs, correct, loose) {
  qs.forEach((q) => {
    assert.ok(wordsOf(q.prompt.vi) <= 35, q.id + ' prompt ' + wordsOf(q.prompt.vi) + ' words');
    if (q.type !== 'mcq') return;
    assert.deepEqual(Array.from(q.options, (o) => o.correct === true), Array.from(q.options, (_, i) => i === correct[q.id]), q.id + ' correct place');
    if (loose.includes(q.id)) return;
    for (const lg of ['vi', 'en']) { const n = Array.from(q.options, (o) => o.text[lg].length); assert.ok(Math.max(...n) <= 1.21 * Math.min(...n), q.id + ' ' + lg + ' ' + n); }
  });
}
/** Everything a child has read before question `id` (answers' feedback and figures included), one language. */
function readBefore(steps, id, lang) {
  const out = [];
  let stop = false;
  (function walk(v, key) {
    if (stop || v == null) return;
    if (typeof v === 'string') { if (key === 'svg') out.push(...shown(v, lang)); return; }
    if (typeof v !== 'object') return;
    if (v.id === id) { stop = true; return; }
    if (typeof v[lang] === 'string') { out.push(v[lang]); return; }
    Object.keys(v).forEach((k) => walk(v[k], k));
  })(steps, '');
  assert.ok(stop, id + ' not found');
  return out.join(' \n ');
}
const numbers = (s) => (s.replace(/(\d) (?=\d{3})/g, '$1').match(/\d+(?:,\d+)?/g) || []).map((x) => Number(x.replace(',', '.')));

test('m7-paper-stack: proportionality vs fixed covers, measurement error, missing data counterexample p5, 2-book diff p6, strict 4-stage DOM gating', () => {
  const registered = {};
  const widgets = {};
  const KL = {
    i18n: {
      node(bi) { return { textContent: bi.vi, bi }; }
    },
    svg: {
      t(x, y, vi, en, opts = {}) {
        return `<text x="${x}" y="${y}" font-size="${opts.size || 21}" text-anchor="${opts.anchor || 'start'}">${vi}</text>`;
      }
    },
    registerLesson(l) { registered[l.id] = l; },
    registerWidget(id, fn) { widgets[id] = fn; },
    models: {}
  };
  const ctx = { window: { KL }, KL, Math, Number, String, Array, Object, Boolean, Set, encodeURIComponent };
  vm.runInNewContext(lessonSrc, ctx);
  vm.runInNewContext(widgetSrc, ctx);

  const lesson = registered['m7-paper-stack'];
  assert.ok(lesson, 'Lesson registered');
  assert.equal(lesson.version, 2, 'Version bumped to 2');
  assert.equal(lesson.grade, 7);
  assert.equal(lesson.steps.hook.answer, 2, 'Hook answer at index 2');
  assert.equal(lesson.steps.practice.questions[0].answer, 0.13, 'p1 answer stays 0.13');
  assert.equal(lesson.steps.practice.questions[5].answer, 0.08, 'p6 answer stays 0.08');

  const { stackThickness, estimatePerSheet, diffEstimate } = KL.models['m7-paper-stack/stack-gauge'];

  // Pure stack is directly proportional: H/n constant
  const pure50 = stackThickness(50, 0.10, 0);
  const pure100 = stackThickness(100, 0.10, 0);
  const pure200 = stackThickness(200, 0.10, 0);
  assert.equal(pure50.totalMm, 5.0);
  assert.equal(pure100.totalMm, 10.0);
  assert.equal(pure200.totalMm, 20.0);
  assert.equal(pure50.ratioPerSheet, 0.10);
  assert.equal(pure100.ratioPerSheet, 0.10);
  assert.equal(pure200.ratioPerSheet, 0.10);
  assert.equal(pure100.isProportional, true);

  // Stack + 2 fixed covers (4.0 mm) is NOT directly proportional: H/n varies with n
  const cov50 = stackThickness(50, 0.10, 4.0);
  const cov100 = stackThickness(100, 0.10, 4.0);
  const cov200 = stackThickness(200, 0.10, 4.0);
  assert.equal(cov50.totalMm, 9.0);
  assert.equal(cov100.totalMm, 14.0);
  assert.equal(cov200.totalMm, 24.0);
  assert.equal(cov50.ratioPerSheet, 0.18);
  assert.equal(cov100.ratioPerSheet, 0.14);
  assert.equal(cov200.ratioPerSheet, 0.12);
  assert.equal(cov100.isProportional, false);

  // Lesson numerical checks
  assert.equal(estimatePerSheet(12, 100, 0), 0.12);
  assert.equal(estimatePerSheet(39, 300, 0), 0.13);
  // Widget stage 4: Book X 13.0 mm and Book Y 15.0 mm share 4.0 mm of covers
  assert.equal(estimatePerSheet(13, 100, 4), 0.09);
  assert.equal(estimatePerSheet(15, 100, 4), 0.11);
  assert.equal(+(estimatePerSheet(15, 100, 4) - estimatePerSheet(13, 100, 4)).toFixed(2), 0.02);
  assert.match(widgetSrc, /X dày 13,0 mm; quyển Y dày 15,0 mm/);

  // Counterexample p5 (missing cover thickness)
  assert.equal(estimatePerSheet(16, 100, 4), 0.12);
  assert.equal(estimatePerSheet(16, 100, 6), 0.10);
  assert.notEqual(estimatePerSheet(16, 100, 4), estimatePerSheet(16, 100, 6));

  // Two matching books p6
  assert.equal(diffEstimate(9.8, 60, 16.2, 140), 0.08);
  assert.equal(+(9.8 - 60 * 0.08).toFixed(2), 5.0);
  assert.equal(+(16.2 - 140 * 0.08).toFixed(2), 5.0);

  // DOM 4-stage widget test (only ctx.done, Rule 81) + exact-scale widget SVG check
  const { host } = makeMiniDom();
  const doneIds = [];
  widgets['m7-paper-stack/stack-gauge'](host, { done(id) { doneIds.push(id); } });

  const stages = host.findAll((el) => el.className && el.className.includes('kl-stage '));
  assert.equal(stages.length, 4);
  const [s1, s2, s3, s4] = stages;

  // Initially stages 2, 3, 4 hidden
  assert.equal(s1.hidden, false);
  assert.equal(s2.hidden, true);
  assert.equal(s3.hidden, true);
  assert.equal(s4.hidden, true);

  // Premature clicks blocked
  s2.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  s3.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  s4.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  assert.deepEqual(doneIds, []);

  // Stage 1: accepts any prediction
  s1.findAll((e) => e.tagName === 'BUTTON')[0].click();
  assert.deepEqual(doneIds, ['predict']);
  assert.equal(s2.hidden, false);
  assert.equal(s3.hidden, true);

  // Stage 2: switch to 100 sheets AND turn on 2 covers -> unlocks Stage 3
  const s2Btns = s2.findAll((e) => e.tagName === 'BUTTON');
  const b100 = s2Btns.find((b) => b.textContent === '100 tờ');
  const bCov = s2Btns.find((b) => b.textContent.includes('Thêm 2 bìa cứng'));
  assert.ok(b100 && bCov, 'Stage 2 sheet and cover buttons exist');
  b100.click();
  assert.equal(s3.hidden, true, 'Need cover toggle too');
  bCov.click();
  assert.deepEqual(doneIds, ['predict', 'try']);
  assert.equal(s3.hidden, false);
  assert.equal(s4.hidden, true);

  // Verify widget SVG exact scale at 100 sheets + 4.0 mm covers (= 14 mm -> 70 px at 5 px/mm)
  const svgWrap = s2.findAll((e) => e.className === 'kl-svg-wrap')[0];
  const wSvg = svgWrap.innerHTML;
  const wRef = wSvg.match(/data-part="ref"[^>]*y="(\d+(?:\.\d+)?)"[^>]*height="(\d+(?:\.\d+)?)"/);
  const wPaper = wSvg.match(/data-part="paper"[^>]*y="(\d+(?:\.\d+)?)"[^>]*height="(\d+(?:\.\d+)?)"/);
  const wTop = wSvg.match(/data-part="cover-top"[^>]*y="(\d+(?:\.\d+)?)"[^>]*height="(\d+(?:\.\d+)?)"/);
  const wBot = wSvg.match(/data-part="cover-bot"[^>]*y="(\d+(?:\.\d+)?)"[^>]*height="(\d+(?:\.\d+)?)"/);
  assert.ok(wRef && wPaper && wTop && wBot, 'Widget SVG has exact-scale stack parts');
  assert.equal(Number(wRef[2]), 5 * 5, 'Ref 5 mm = 25 px at 5 px/mm');
  assert.equal(Number(wTop[2]) + Number(wPaper[2]) + Number(wBot[2]), 14 * 5, '100 sheets + 4 mm covers = 70 px at 5 px/mm');
  assert.equal(Number(wTop[1]), 228 - 14 * 5, 'Top of 14 mm stack at y=158');

  // Stage 3
  const s3Btns = s3.findAll((e) => e.tagName === 'BUTTON');
  s3Btns[0].click();
  assert.equal(s4.hidden, true);
  s3Btns[1].click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain']);
  assert.equal(s4.hidden, false);

  // Stage 4: compare two paper types
  const s4Btns = s4.findAll((e) => e.tagName === 'BUTTON');
  s4Btns[0].click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain']);
  s4Btns[1].click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain', 'solve']);

  // Rule 91: every lesson figure and every state of the widget picture
  const figs = allSvgs(lesson.steps);
  assert.equal(figs.length, 9);
  figs.forEach(([where, svg]) => {
    checkRule91Svg(svg, where);
    assert.ok(/data-part="/.test(svg), where + ': a drawing, not only words in boxes');
  });
  const bPure = s2Btns.find((b) => b.textContent === 'Không bìa');
  for (const n of [50, 100, 200]) for (const cov of [bPure, bCov]) {
    s2Btns.find((b) => b.textContent === n + ' tờ').click(); cov.click();
    const texts = checkRule91Svg(svgWrap.innerHTML, 'widget ' + n);
    assert.ok(texts.filter((t) => /^(\d+|mm)$/.test(t.txt)).every((t) => !t.vi && !t.en), 'ruler numbers stay visible in EN mode');
  }
  assert.deepEqual(doneIds, ['predict', 'try', 'explain', 'solve'], 'each task is reported once');
});


const lesson = (() => {
  const reg = {}, KL = { registerLesson(l) { reg.l = l; } };
  vm.runInNewContext(lessonSrc, { window: { KL }, encodeURIComponent });
  return reg.l;
})();
const QS = [...lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
const Q = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q, lang) => q.options.find((o) => o.correct).text[lang];
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' vs ' + b);

test('m7-paper-stack: prompts, balance, correct places; every number recomputed from the text', () => {
  checkQuestions(QS, { 'm7pk-w1': 1, 'm7pk-p2': 1, 'm7pk-p3': 1, 'm7pk-p4': 1, 'm7pk-p5': 1, 'm7pk-a1': 1, 'm7pk-a2': 0 }, ['m7pk-p4']);
  const w1 = numbers(Q['m7pk-w1'].prompt.vi);
  near(numbers(right(Q['m7pk-w1'], 'vi'))[0], w1[1] * w1[2] / w1[0]);

  const [nA, hA, nB, , hB] = numbers(Q['m7pk-p2'].prompt.vi);
  assert.equal(nA, nB);
  const [sheet, , covers] = numbers(right(Q['m7pk-p2'], 'vi'));
  near(sheet, hA / nA); near(covers, hB - hA);
  const v = Q['m7pk-p2'].variants[0], vn = numbers(v.prompt.vi);   // 100, 2, 12, 100, 7, 200
  near(numbers(right(v, 'vi'))[0], vn[5] * vn[4] / vn[3] + (vn[2] - vn[4]));
  checkQuestions([Object.assign({ id: 'p2v', type: 'mcq' }, v), Object.assign({ id: 'p3v', type: 'mcq' }, Q['m7pk-p3'].variants[0])], { p2v: 0, p3v: 0 }, []);

  const [n, H, one] = numbers(Q['m7pk-p3'].prompt.vi);
  assert.ok(Q['m7pk-p3'].prompt.vi.includes('(' + H + ' − ' + one + ') : ' + n + ' = ' + String((H - one) / n).replace('.', ',')));
  assert.ok(Q['m7pk-p3'].explain.vi.includes(H + ' − 2 × ' + one + ' = ' + (H - 2 * one) + ' mm') && Q['m7pk-p3'].explain.vi.includes(' = ' + String((H - 2 * one) / n).replace('.', ',')));

  const [, err, goal] = numbers(Q['m7pk-p4'].prompt.vi);
  assert.equal(numbers(right(Q['m7pk-p4'], 'vi'))[0], Math.round(err / goal));
  assert.deepEqual(Array.from(Q['m7pk-p4'].options, (o) => numbers(o.text.vi)[0]), [50, 500, 1000, 5000]);
  assert.equal(0.5 / 500, 0.001);

  const a1 = numbers(Q['m7pk-a1'].prompt.vi), rows = [0, 2, 4, 6].map((i) => [a1[i], a1[i + 1]]);
  assert.deepEqual(rows.map((r) => r[0]), [50, 100, 150, 200]);
  assert.equal(rows[1][1] - rows[0][1], rows[2][1] - rows[1][1], 'first three books grow evenly');
  assert.notEqual(rows[3][1] - rows[2][1], rows[2][1] - rows[1][1], 'only the last one jumps');
  assert.ok(rows[0][1] - (rows[1][1] - rows[0][1]) > 0, 'covers have a thickness');
  assert.equal(rows[3][1], 2 * rows[1][1], 'option 3 is a real trap');

  const [, tA, mA, tB, mB] = numbers(Q['m7pk-a2'].prompt.vi);
  near(mA / tA, 0.15); near(mB / tB, 0.104);
  assert.deepEqual(numbers(right(Q['m7pk-a2'], 'vi')), [+(mA / tA).toFixed(2), +(mB / tB).toFixed(2)]);

  const p6 = numbers(Q['m7pk-p6'].prompt.vi);
  near(+((p6[3] - p6[1]) / (p6[2] - p6[0])).toFixed(6), Q['m7pk-p6'].answer);
  const p1 = numbers(Q['m7pk-p1'].prompt.vi);
  near(p1[2] / p1[0], Q['m7pk-p1'].answer);
});

test('m7-paper-stack: nothing read earlier gives an answer; hints and feedback do not print it', () => {
  for (const lang of ['vi', 'en']) {
    for (const id of ['m7pk-w1', 'm7pk-p2', 'm7pk-p3', 'm7pk-p4', 'm7pk-p5', 'm7pk-a1', 'm7pk-a2']) {
      assert.ok(!readBefore(lesson.steps, id, lang).toLowerCase().includes(right(Q[id], lang).toLowerCase()), id + ' ' + lang);
    }
    ['m7pk-p1', 'm7pk-p6'].forEach((id) => assert.doesNotMatch(Q[id].wrongFeedback[lang], /\d/));
    Q['m7pk-w1'].options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback[lang], /4[.,]5/));
    assert.doesNotMatch(readBefore(lesson.steps, 'm7pk-p4', lang), /0[.,]5\s*(mm)?\s*[/:÷]|(?<!\d)500(?!\d)/, 'the ±0.5 mm division is left to the child');
    assert.doesNotMatch(readBefore(lesson.steps, 'm7pk-p5', lang), /thiếu 2c|missing 2c/i);
    assert.doesNotMatch(readBefore(lesson.steps, 'm7pk-p3', lang), /trừ 2c|subtract 2c|sub 2c/i);
  }
  assert.doesNotMatch(readBefore(lesson.steps, 'm7pk-p2', 'vi'), /(?<![\d,])(0,07|7 mm)/);
  assert.doesNotMatch(widgetSrc, /0,07|7,0 mm|12,0 mm|0,11 vs/);
  assert.doesNotMatch(lessonSrc + widgetSrc, /Exact!|Spot on/);
});

test('m7-paper-stack: stacks, books and rulers are drawn to scale', () => {
  const parts = (svg) => Array.from(svg.matchAll(/data-part="([\w-]+)" data-h="([\d.]+)" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g), (m) => ({ role: m[1], h: +m[2], x: +m[3], y: +m[4], w: +m[5], height: +m[6] }));
  const tick = (svg) => Object.fromEntries(Array.from(svg.matchAll(/data-tick="(\d+)"[^>]*y1="([\d.]+)"/g), (m) => [m[1], +m[2]]));
  const by = (svg, role) => parts(svg).filter((p) => p.role === role);
  const all = allSvgs(lesson.steps).flatMap(([, svg]) => parts(svg));
  all.forEach((p) => near(p.h, p.height));

  const hook = lesson.steps.hook.figure.svg, hk = tick(hook), px = (hk[0] - hk[20]) / 20;
  assert.equal(px, 6);
  const t = 12 / 100;   // 100 sheets are 12 mm (hook reveal)
  assert.match(lesson.steps.hook.reveal.vi, /100 tờ = 12 mm/);
  [['one', 1], ['ten', 10], ['hundred', 100]].forEach(([role, n]) => { const p = by(hook, role)[0]; near(p.height, n * t * px); near(+(p.y + p.height).toFixed(6), hk[0]); });
  assert.equal(by(hook, 'cover-bot').length + by(hook, 'cover-top').length, 2);

  const p2 = Q['m7pk-p2'], svg = p2.figure.svg, tk = tick(svg), k = (tk[0] - tk[10]) / 10, [, hA, , , hB] = numbers(p2.prompt.vi);
  assert.equal(k, 7);
  const A = by(svg, 'A')[0], bot = by(svg, 'cover-bot')[0], mid = by(svg, 'book-paper')[0], top = by(svg, 'cover-top')[0];
  near(A.height, hA * k); near(A.y, tk[hA]); near(A.y + A.height, tk[0]);
  near(bot.height + mid.height + top.height, hB * k); near(top.y, tk[hB]); near(bot.y + bot.height, tk[0]);
  near(mid.height, A.height); near(bot.height, top.height); near(top.y + top.height, mid.y); near(mid.y + mid.height, bot.y);
  const labels = shown(svg, 'en');
  ['0', String(hA), String(hB), 'mm'].forEach((x) => assert.ok(labels.includes(x), x + ' visible in EN mode'));

  const [c1, c2] = lesson.steps.why.blocks[0].items.map((it) => it.svg);
  const s = by(c1, 'paper');
  near(s[1].height, 2 * s[0].height); near(s[2].height, 3 * s[0].height);
  const cov = by(c2, 'cover-top').concat(by(c2, 'cover-bot')), pap = by(c2, 'book-paper');
  assert.ok(cov.length === 4 && cov.every((p) => p.height === cov[0].height), 'covers stay the same');
  near(pap[1].height, 2 * pap[0].height);
  const base = by(c2, 'cover-bot')[0].y + cov[0].height, H1 = pap[0].height + 2 * cov[0].height, dashY = Number(c2.match(/data-dash="1"[^>]*y1="([\d.]+)"/)[1]);
  near(dashY, base - 2 * H1);
  assert.ok(by(c2, 'cover-top')[1].y > dashY, 'the 2n book stays below 2H');
  const kp = by(lesson.steps.summary.keyPoints[0].svg, 'paper');
  near(kp[1].height, 2 * kp[0].height);
  ['H = t × n', 'H = t × n + 2c'].forEach((f) => ['vi', 'en'].forEach((lg) => assert.ok(shown(lesson.steps.summary.figure.svg, lg).includes(f), f + ' in ' + lg)));
});

test('m7-paper-stack: Rule 91 validator negative self-tests', rule91Negatives);

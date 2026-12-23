'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const DIR = __dirname;

function makeFakeDoc() {
  function mkEl(tag) {
    return {
      tagName: tag.toUpperCase(),
      className: '',
      hidden: false,
      style: {},
      attributes: {},
      children: [],
      listeners: {},
      _text: '',
      _html: '',
      get textContent() {
        if (this.children.length) return this.children.map((c) => c.textContent || '').join('');
        return this._text;
      },
      set textContent(v) { this._text = String(v); this.children = []; },
      get innerHTML() { return this._html; },
      set innerHTML(v) { this._html = String(v); },
      setAttribute(k, v) { this.attributes[k] = String(v); },
      getAttribute(k) { return this.attributes[k]; },
      appendChild(c) { this.children.push(c); return c; },
      addEventListener(ev, fn) { this.listeners[ev] = fn; },
      click() { if (this.listeners.click) this.listeners.click({}); }
    };
  }
  return { createElement: mkEl, createElementNS: (_ns, tag) => mkEl(tag) };
}

function loadLessonAndWidget() {
  const lessons = {};
  const widgets = {};
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const KL = {
    i18n: {
      node(b) { return { nodeType: 3, textContent: typeof b === 'string' ? b : (b && b.vi) || '' }; }
    },
    svg: {
      t(x, y, vi, en, o = {}) {
        const sz = o.size || 21;
        return `<g class="bi-svg"><text class="vi" x="${x}" y="${y}" font-size="${sz}">${esc(vi)}</text><text class="en" x="${x}" y="${y + 25}" font-size="18">${esc(en)}</text></g>`;
      }
    },
    models: {},
    registerLesson(L) { lessons[L.id] = L; },
    registerWidget(name, fn) { widgets[name] = fn; }
  };

  const doc = makeFakeDoc();
  const sandbox = { KL, document: doc };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  const baseDir = fs.existsSync(path.join(DIR, 'widgets.js'))
    ? DIR
    : path.join(DIR, '..', 'lessons', 'b7-water-budget');
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'widgets.js'), 'utf8'), sandbox);
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'lesson.js'), 'utf8'), sandbox);
  return {
    L: lessons['b7-water-budget'],
    mount: widgets['b7-water-budget/pot-balance'],
    model: KL.models['b7-water-budget/pot-balance'],
    doc
  };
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

test('b7-water-budget: scientific invariants, strict stage gating, ungraded hypothesis, skills & variants', () => {
  const { L, mount, model, doc } = loadLessonAndWidget();
  assert.ok(L && mount && model);
  assert.equal(L.version, 2);
  assert.equal(L.grade, 7);
  assert.equal(L.steps.hook.answer, 2);
  assert.equal(L.steps.practice.questions.length, 5);
  assert.ok(!L.steps.practice.questions.some((q) => q.id === 'b7wb-p6'), 'p6 was removed');
  assert.equal(L.steps.apply.questions.length, 3);
  assert.ok(L.steps.review.cards.length >= 5);

  // Scientific guard: never claim "luôn được giữ lại" or universal "97–99%"
  const p3VarExplain = L.steps.practice.questions[2].variants[0].explain.vi;
  assert.ok(!/luôn được giữ lại/.test(p3VarExplain), 'Must not assert 1-3% is always retained as a constant');
  assert.ok(!/97\s*[–-]\s*99%/.test(JSON.stringify(L)), 'Must not present 97-99% as universal for all plants');
  // At midday a plant can lose more than it takes in: uptake is never said to be always larger
  assert.ok(!/(nước (rễ )?hút|uptake)[^.<"]{0,25}(>|lớn hơn|luôn nhiều hơn|exceeds)/i.test(JSON.stringify(L)), 'uptake is not always larger than loss');
  assert.ok(!/Exact!|Spot on/.test(JSON.stringify(L)));
  // Explicit simplifying assumption in p2 and its variant
  assert.ok(/giả định/i.test(L.steps.practice.questions[1].prompt.vi), 'p2 prompt must state simplifying assumption');
  assert.ok(/giả định/i.test(L.steps.practice.questions[1].variants[0].prompt.vi), 'p2 variant prompt must state simplifying assumption');

  // Skills & variants checks
  const withVariants = L.steps.practice.questions.filter((q) => Array.isArray(q.variants) && q.variants.length > 0);
  assert.ok(withVariants.length >= 2, 'Need >= 2 practice questions with variants');
  for (const q of [...L.steps.practice.questions, ...L.steps.apply.questions]) {
    assert.ok(Array.isArray(q.skills) && q.skills.length >= 1, `${q.id}: missing skills`);
  }

  // Independent math verification
  const p1 = L.steps.practice.questions[0];
  assert.equal(p1.id, 'b7wb-p1');
  assert.equal(p1.type, 'numeric');
  assert.equal((1250 - 1190) / 8, p1.answer);
  assert.equal(p1.answer, 7.5);
  assert.equal(p1.tolerance, 0.1);
  assert.ok(!/7[,.]5/.test(p1.wrongFeedback.vi), 'p1 wrongFeedback must not print answer 7.5');
  assert.equal(Math.round(((80 - 20) / 80) * 100), 75);

  // Widget pure model checks
  const m1 = model.evaluateBalance({ condition: 'mild', weighed: true });
  assert.equal(m1.p1.loss + m1.p2.loss, m1.p3.loss);
  assert.equal(m1.weather.vi, 'nắng nhẹ');
  assert.equal(m1.p1.loss, 32);
  assert.equal(m1.p2.loss, 12);
  const m2 = model.evaluateBalance({ condition: 'windy', weighed: true });
  assert.equal(m2.p1.loss + m2.p2.loss, m2.p3.loss);
  assert.ok(m2.p1.loss > m1.p1.loss && m2.p2.loss > m1.p2.loss);

  // 4-stage widget DOM interaction with strict ordering & ctx.done only (Rule 81)
  const doneIds = new Set();
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  mount(host, { done(id) { doneIds.add(id); } });
  const wrap = host.children[0];
  const [s1, s2, s3, s4] = wrap.children;

  // Initial state: s1 visible; s2, s3, s4 hidden
  assert.equal(s1.hidden, false);
  assert.equal(s2.hidden, true);
  assert.equal(s3.hidden, true);
  assert.equal(s4.hidden, true);

  // Out-of-order clicks BEFORE Step 1 must be blocked
  const condRow = s2.children[2];
  const weighBtn = s2.children[3].children[0];
  weighBtn.click();
  condRow.children[1].click();
  weighBtn.click();
  s3.children[1].children[1].click();
  s4.children[1].children[1].click();
  assert.equal(doneIds.size, 0, 'No stage callback may fire before Step 1 prediction is recorded');

  // Step 1: selecting "Pot 2 loses more" (bare moist soil) must NOT be graded wrong; it records hypothesis & unlocks Step 2
  s1.children[1].children[1].click();
  assert.equal(doneIds.has('predict'), true, 'Any unmeasured prediction must be recorded without grading wrong');
  assert.equal(s2.hidden, false);
  assert.equal(s3.hidden, true);

  // Out-of-order click on s3 before weighing both conditions must be blocked
  s3.children[1].children[1].click();
  assert.equal(doneIds.has('explain'), false);

  // Step 2: test both conditions -> unlocks Step 3 & compares recorded prediction
  const svg = s2.children[1];
  checkRule91Svg(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-init');
  const w0 = checkRule91Svg(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-before').map((t) => t.txt);
  assert.ok(w0.includes('1200 g') && !w0.some((t) => /^−/.test(t)), 'no loss is shown before weighing');
  weighBtn.click(); // mild
  const wMild = checkRule91Svg(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-mild').map((t) => t.txt);
  [m1.p1, m1.p2, m1.p3].forEach((p) => assert.ok(wMild.includes('−' + p.loss + ' g')));
  assert.equal((svg.innerHTML.match(/data-role="film"/g) || []).length, 1, 'only Pot 1 is wrapped');
  assert.equal(doneIds.has('test'), false);
  assert.equal(s3.hidden, true);
  assert.ok(/Đối chiếu/.test(s2.children[4].textContent), 'Step 2 must compare measurement against recorded prediction');
  condRow.children[1].click(); // switch to windy
  weighBtn.click(); // windy
  assert.equal(doneIds.has('test'), true);
  assert.equal(s3.hidden, false);
  assert.equal(s4.hidden, true);
  checkRule91Svg(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-weighed');

  // Out-of-order click on s4 before s3 must be blocked
  s4.children[1].children[1].click();
  assert.equal(doneIds.has('solve'), false);

  // Step 3: Why Pot 3 (plant + bare soil) loses the most -> unlocks Step 4
  assert.ok(m1.p3.loss > m1.p1.loss && m1.p3.loss > m1.p2.loss, 'Pot 3 must lose the most');
  s3.children[1].children[0].click(); // wrong
  assert.equal(doneIds.has('explain'), false);
  assert.equal(s4.hidden, true);
  s3.children[1].children[1].click(); // right
  assert.equal(doneIds.has('explain'), true);
  assert.equal(s4.hidden, false);

  // Step 4: Choose fair control pair (index 1 right, index 0 wrong)
  s4.children[1].children[0].click();
  assert.equal(doneIds.has('solve'), false);
  s4.children[1].children[1].click();
  assert.equal(doneIds.has('solve'), true);

  // Rule 91 SVG checks across every lesson figure
  const figs = allSvgs(L.steps);
  assert.equal(figs.length, 9);
  figs.forEach(([where, svg]) => {
    checkRule91Svg(svg, where);
    assert.ok(/data-role="(?:pot|drop)"|<ellipse|<path/.test(svg), where + ': a drawing, not only words in boxes');
  });
});


const { L } = loadLessonAndWidget();
const QS = [...L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...L.steps.practice.questions, ...L.steps.apply.questions];
const Q = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q, lang) => q.options.find((o) => o.correct).text[lang];

test('b7-water-budget: prompts, balance, correct places; numbers recomputed from the text', () => {
  checkQuestions(QS, { 'b7wb-w1': 1, 'b7wb-w2': 0, 'b7wb-p2': 1, 'b7wb-p3': 0, 'b7wb-p4': 0, 'b7wb-p5': 0, 'b7wb-a1': 1, 'b7wb-a2': 0 }, []);
  const [, up, loss] = numbers(Q['b7wb-w1'].prompt.vi);   // 1 hour, uptake, loss
  assert.ok(loss > up, 'at midday the plant loses more than it takes in');
  assert.deepEqual(Array.from(Q['b7wb-w1'].options, (o) => numbers(o.text.vi)[0]), [loss - up, loss - up, undefined, loss]);
  assert.deepEqual(numbers(Q['b7wb-w1'].options.map((o) => o.text.en).join(' ')), [loss - up, loss - up, loss]);
  assert.ok(Q['b7wb-w1'].explain.vi.includes(`${up} − ${loss} = −${loss - up} g`));

  const p3 = Q['b7wb-p3'], [add, h, drop, kept] = numbers(p3.prompt.vi);
  assert.equal(h, 5);
  assert.equal(add - drop, kept);
  assert.deepEqual(numbers(p3.options[2].text.vi), [add + drop]);
  assert.deepEqual(numbers(p3.explain.vi), [kept]);
  assert.equal(p3.variants.length, 1);
  const v = p3.variants[0], [vAdd, , vDrop] = numbers(v.prompt.vi);
  assert.deepEqual(numbers(v.options[2].text.vi), [vAdd + vDrop]);
  assert.ok(v.explain.vi.includes(`${vAdd} − ${vDrop} = ${vAdd - vDrop} g`));
  checkQuestions([Object.assign({ id: 'p3v', type: 'mcq' }, v), Object.assign({ id: 'p2v', type: 'mcq' }, Q['b7wb-p2'].variants[0])], { p3v: 0, p2v: 1 }, []);

  const p2 = Q['b7wb-p2'], [, m, n] = numbers(p2.prompt.vi);
  assert.deepEqual(numbers(right(p2, 'vi')), [(m - n) / m * 100]);
  const onScale = shown(p2.figure.svg, 'vi');
  [`−${m} g`, `−${n} g`, 'M', 'N', 'Lá: ? %'].forEach((t) => assert.ok(onScale.includes(t), t));
  const p2v = p2.variants[0], [, vm2, vn] = numbers(p2v.prompt.vi);
  assert.deepEqual(numbers(right(p2v, 'vi')), [(vm2 - vn) / vm2 * 100]);

  const [a1g, a1h] = numbers(Q['b7wb-a1'].prompt.vi);
  assert.deepEqual(numbers(Q['b7wb-a1'].options[0].text.vi), [a1g / a1h, 24]);
  assert.deepEqual(numbers(Q['b7wb-a1'].options[2].text.vi), [a1h, 24 / a1h]);

  const hook = shown(L.steps.hook.figure.svg, 'vi'), told = numbers(L.steps.hook.scenario.vi);
  assert.ok(hook.includes(`−${told[1]} g`) && hook.includes(`−${told[2]} g`), 'hook scales show the masses of the text');
});

test('b7-water-budget: nothing read earlier gives an answer; hints and feedback do not print it', () => {
  for (const lang of ['vi', 'en']) {
    for (const id of ['b7wb-w1', 'b7wb-w2', 'b7wb-p2', 'b7wb-p3', 'b7wb-p4', 'b7wb-p5', 'b7wb-a1', 'b7wb-a2']) {
      const before = readBefore(L.steps, id, lang).toLowerCase();
      assert.ok(!before.includes(right(Q[id], lang).toLowerCase()), id + ' ' + lang);
    }
    assert.doesNotMatch(readBefore(L.steps, 'b7wb-p4', lang), /miệng|rộng gấp đôi|twice the opening/i);
    assert.doesNotMatch(readBefore(L.steps, 'b7wb-a1', lang), /ngày đêm|ban đêm|day and night/i);
    assert.doesNotMatch(readBefore(L.steps, 'b7wb-p3', lang), /nằm (lại )?trong đất|lying in the soil/i);
    assert.doesNotMatch(Q['b7wb-p1'].wrongFeedback[lang], /\d/);
    Q['b7wb-p2'].options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback[lang], /75|−|\//));
  }
  // uptake 35 g / loss 52 g and the p3 numbers appear nowhere before their question
  assert.doesNotMatch(readBefore(L.steps, 'b7wb-w1', 'vi'), /(?<!\d)(17|35|52)(?!\d)/);
  assert.doesNotMatch(readBefore(L.steps, 'b7wb-p3', 'vi'), /(?<!\d)(27|63|90)(?!\d)/);
});

test('b7-water-budget: the drawings show what the words say', () => {
  const films = (svg) => (svg.match(/data-role="film"/g) || []).length, pots = (svg) => (svg.match(/data-role="pot"/g) || []).length;
  const hook = L.steps.hook.figure.svg, [c1, c2, c3] = L.steps.why.blocks[0].items.map((it) => it.svg);
  assert.deepEqual([pots(hook), films(hook)], [2, 1], 'hook: A wrapped, B open');
  assert.doesNotMatch(hook, /#38bdf8|data-role="drop"/, 'hook does not show where the water goes');
  assert.deepEqual([pots(c1), films(c1)], [2, 1]);
  assert.equal((c2.match(/data-role="drop"/g) || []).length, 3, 'a little water stays in the stem');
  assert.deepEqual([pots(c3), films(c3)], [3, 3]);
  assert.deepEqual([pots(Q['b7wb-p2'].figure.svg), films(Q['b7wb-p2'].figure.svg)], [2, 0], 'M and N both have open soil');
});

test('b7-water-budget: Rule 91 validator negative self-tests', rule91Negatives);

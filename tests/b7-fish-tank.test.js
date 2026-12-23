'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b7-fish-tank';
const W = ID + '/tank-lab';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  click() { (this.listeners.click || []).forEach((f) => f({ target: this })); }
  get textContent() { return this.nodeType === 3 ? this.data : this.children.map((c) => c.textContent).join(''); }
  set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(Object.assign(new FakeNode('#text', 3), { data: String(v) })); }
}
function makeDoc() {
  const doc = {
    createElement: (t) => new FakeNode(String(t).toUpperCase()),
    createElementNS: (ns, t) => new FakeNode(t),
    createTextNode: (s) => Object.assign(new FakeNode('#text', 3), { data: String(s) }),
    getElementById: () => null
  };
  doc.head = doc.createElement('head');
  return doc;
}
function makeUi(doc) {
  function add(el, ch) {
    if (ch == null) return el;
    (Array.isArray(ch) ? ch : [ch]).forEach((c) => { if (c == null || c === false) return; if (Array.isArray(c)) add(el, c); else el.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c); });
    return el;
  }
  function h(spec, attrs, ch) {
    const parts = spec.split('.'), el = doc.createElement(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    if (attrs) Object.keys(attrs).forEach((k) => {
      const v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'text') el.textContent = v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    return add(el, ch);
  }
  function bi(text, tag, cls) {
    const el = doc.createElement(tag || 'span'); el.className = 'bi' + (cls ? ' ' + cls : '');
    if (typeof text === 'string') text = { vi: text, en: text };
    const vi = doc.createElement('span'), en = doc.createElement('span');
    vi.className = 'vi'; en.className = 'en'; vi.textContent = text.vi; en.textContent = text.en;
    el.appendChild(vi); el.appendChild(en); return el;
  }
  const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  return { h, bi, clear, add, addStyle() {} };
}
function findAll(n, pred, out = []) {
  if (n.nodeType === 1 && pred(n)) out.push(n);
  (n.children || []).forEach((c) => findAll(c, pred, out));
  return out;
}

test('b7-fish-tank: pure model volumeL, surfaceDm2, maxFish and check', () => {
  assert.equal(m.volumeL(5, 3, 3), 45);
  assert.equal(m.volumeL(6, 3, 3), 54);
  assert.equal(m.volumeL(8, 5, 3.5), 140);
  assert.equal(m.surfaceDm2(5, 3), 15);
  assert.equal(m.surfaceDm2(8, 5), 40);
  assert.equal(m.maxFish(45), 9);
  assert.equal(m.check({ kind: 'volume', l: 5, w: 3, h: 3 }, 45), true);
  assert.equal(m.check({ kind: 'wider', a: { l: 6, w: 3 }, b: { l: 3, w: 3 } }, 'a'), true);
});

const allQs = [...lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
const q = (id) => allQs.find((x) => x.id === id);
const CORRECT = { 'b7ft-c1': 0, 'b7ft-c2': 0, 'b7ft-p1': 0, 'b7ft-p3': 0, 'b7ft-p5': 0, 'b7ft-a3': 0 };

test('b7-fish-tank: recompute numeric answers, wrong answers and cross-subject links', () => {
  assert.equal(q('b7ft-p2').answer, m.volumeL(9, 4, 1.5));
  assert.equal(q('b7ft-p2').answer, 54);
  assert.deepEqual(Array.from(q('b7ft-p2').commonErrors, (c) => c.value), [90 * 40 * 15, m.volumeL(9, 4, 15)]);
  assert.match(q('b7ft-p2').prompt.vi, /90 cm.*40 cm.*15 cm/);
  assert.equal(q('b7ft-p4').answer, m.maxFish(65) - 4);
  assert.equal(q('b7ft-p4').answer, 9);
  assert.deepEqual(Array.from(q('b7ft-p4').commonErrors, (c) => c.value), [m.maxFish(65), m.maxFish(65) + 4]);
  assert.match(q('b7ft-p4').prompt.vi, /65 lít.*Giả sử mỗi con cá nhỏ cần 5 lít.*đã có 4 con/);
  assert.equal(q('b7ft-a1').answer, m.volumeL(8, 5, 3.5));
  assert.equal(q('b7ft-a1').answer, 140);
  assert.deepEqual(Array.from(q('b7ft-a1').commonErrors, (c) => c.value), [m.volumeL(8, 5, 4.5), 80 * 50 * 35]);
  assert.equal(q('b7ft-a2').answer, m.surfaceDm2(8, 5));
  assert.equal(q('b7ft-a2').answer, 40);
  assert.deepEqual(Array.from(q('b7ft-a2').commonErrors, (c) => c.value), [80 * 50, 8 * 3.5]);
  const vi = (n) => String(n).replace('.', ',');
  const pair = (v, s) => [vi(v) + ' lít và ' + vi(s) + ' dm²', v + ' L and ' + s + ' dm²'];
  assert.deepEqual(Array.from(q('b7ft-p1').options, (o) => [o.text.vi, o.text.en]), [
    pair(m.volumeL(7, 4, 2.5), m.surfaceDm2(7, 4)), pair(m.volumeL(7, 4, 3.5), m.surfaceDm2(7, 4)), pair(m.volumeL(7, 4, 2.5), m.surfaceDm2(7, 2.5)), pair(m.volumeL(7, 4, 25), 280)]);
  assert.equal(m.volumeL(7, 4, 2.5), 70);
  assert.equal(m.surfaceDm2(7, 4), 28);
  assert.equal(m.volumeL(7, 4, 4), 2 * m.volumeL(7, 4, 2), 'p3: double depth, double volume, same surface');
  const temps = q('b7ft-c2').options.map((o) => parseInt(o.text.vi.match(/\d+/)[0], 10));
  assert.equal(Math.max(...temps), temps[CORRECT['b7ft-c2']]);

  assert.equal(lesson.version, 2);
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b7-animal-exchange'));
  assert.ok(linked.includes('m7-prisms'));
});

test('b7-fish-tank: no question reuses a state or a number the widget shows', () => {
  for (const l of [4, 5, 6]) for (const w of [2, 3, 4]) for (const h of [2, 3, 4]) {
    const s = [l, w, h].join();
    ['9,4,1.5', '7,4,2.5', '8,5,3.5'].forEach((t) => assert.notEqual(s, t));
    assert.ok(![70, 65, 140].includes(m.volumeL(l, w, h)), 'widget volume ' + s);
    assert.ok(![28, 40].includes(m.surfaceDm2(l, w)), 'widget surface ' + s);
  }
});

test(ID + ': option lengths within 21 %, prompts <= 35 words, correct option in its place, hints do not print a numeric answer', () => {
  const hasNumber = (s, n) => new RegExp('(?<![\\d,.])' + n + '(?![\\d]|[,.]\\d)').test(s.replace(/(\d)[ ,](?=\d{3}(?!\d))/g, '$1'));
  assert.ok(hasNumber('= 54 lít', 54) && !hasNumber('54 000 cm³', 54) && !hasNumber('540', 54));
  allQs.forEach((q) => {
    assert.ok(wordsOf(q.prompt.vi) <= 35, q.id + ' prompt ' + wordsOf(q.prompt.vi));
    if (q.type === 'mcq') {
      assert.deepEqual(Array.from(q.options, (o) => o.correct === true), [0, 1, 2, 3].map((i) => i === CORRECT[q.id]), q.id);
      for (const lg of ['vi', 'en']) { const n = q.options.map((o) => o.text[lg].length); assert.ok(Math.max(...n) <= 1.21 * Math.min(...n), q.id + ' ' + lg + ' ' + n); }
    } else {
      [q.wrongFeedback, ...q.commonErrors.map((c) => c.feedback)].forEach((f) => ['vi', 'en'].forEach((lg) => assert.ok(!hasNumber(f[lg], q.answer), q.id + ' hint prints ' + q.answer + ': ' + f[lg])));
      q.commonErrors.forEach((c) => assert.notEqual(c.value, q.answer));
    }
  });
});

/* ================= Rule 91: EVERY figure of the lesson. ViewBox <= 400 wide; VI >= 21, EN >= 18; estimated text width 0.55 x size x characters;
 * four edges of the canvas (2 px) and of the box around the label (6 px); no two labels on top of each other in VI, EN or VI+EN mode;
 * nested <g transform> measured; VI/EN lines >= 1.1 x size apart; words and decimals always as a vi/en pair ================= */
const VN = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const SAME = /^(cm|dm)$/;   // unit alone: the same in both languages
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': contains &amp;amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const shift = (top, tag) => {   // only translate and scale are used here; anything else must fail, not be skipped
    const r = { k: top.k, x: top.x, y: top.y };
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.k * v[0]; r.y += r.k * (v[1] || 0); }
      else if (t[1] === 'scale' && v.length === 1) r.k *= v[0];
      else assert.fail(where + ': transform ' + t[0] + ' is not measured');
    }
    return r;
  };
  const rects = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push(Object.assign(shift(top, tok[1]), { bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi }));
    else if (tok[2] !== undefined) {
      const t = shift(top, tok[2]);
      rects.push({ x: t.x + t.k * num(tok[2], 'x', 0), y: t.y + t.k * num(tok[2], 'y', 0), w: t.k * num(tok[2], 'width', 0), h: t.k * num(tok[2], 'height', 0) });
    } else {
      const a = tok[3], t = shift(top, a), txt = tok[4].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[4], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      const cls = (attr(a, 'class') || '').split(' '), fs = t.k * num(a, 'font-size', 0), w = txt.length * 0.55 * fs, x = t.x + t.k * num(a, 'x', 0), y = t.y + t.k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, fs, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), swap: cls.includes('en-swap'), bi: top.bi });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && t.vi), ens = texts.filter((t) => t.bi === id && t.en);
    assert.ok(vis.length && ens.length, where + ': bi-svg group without both languages');
    const v = vis[vis.length - 1], e = ens[0];
    if (e.swap) assert.equal(e.y, v.y, where + ': en-swap must sit on its VI line');
    else assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.en) assert.ok(t.vi || !(VN.test(t.txt) || /\d,\d/.test(t.txt) || (/[a-zà-ỹ]{2}/i.test(t.txt.replace(/\b(cm|dm)\b/g, '')) && !SAME.test(t.txt))), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d)/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.l >= box.x + 6 && t.r <= box.x + box.w - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.x + ', ' + (box.x + box.w) + ']');
      assert.ok(t.t >= box.y + 2 && t.b <= box.y + box.h - 2, name + ': box top/bottom');
    }
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: (t) => !t.swap };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
function allSvgs() {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (k === 'svg' && typeof c === 'string') figs.push([trail, c]); else walk(c, trail + '.' + ((c && c.id) || k));
    }
  })(lesson.steps, 'steps');
  return figs;
}
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, cls) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">Nước</text><text class="' + (cls || 'en') + '" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Water</text></g>';
  checkRule91Svg(svg('<rect x="100" y="12" width="200" height="90"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg(pair(21, 40, 'en en-swap')), 'pos-swap');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(100, 56, '1234')), /box overflow/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /label overlap/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, 'S = dài × rộng')), /no vi\/en class/);
  bad(svg(text(200, 56, 'V = dai')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5 dm')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">2,5 dm</text></g>'), /without both languages/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">2,5 dm</text><text class="en en-swap" x="200" y="40" text-anchor="middle" font-size="21">2,5 dm</text></g>'), /decimal comma in EN/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
}
const viTexts = (svg) => checkRule91Svg(svg, 'vi').filter((t) => !t.en).map((t) => t.txt);
const enTexts = (svg) => checkRule91Svg(svg, 'en').filter((t) => !t.vi).map((t) => t.txt);
const wordsOf = (s) => s.split(/\s+/).filter(Boolean).length;
const near = (a, b) => Math.abs(a - b) < 0.06;

test('b7-fish-tank: Rule 91 on every figure + negative cases', () => {
  const figs = allSvgs();
  assert.equal(figs.length, 10);
  for (const part of ['steps.hook', 'steps.why', 'steps.summary', 'steps.practice', 'steps.apply']) assert.ok(figs.some(([w]) => w.startsWith(part)), part);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  rule91Negatives();
});

test('b7-fish-tank: tanks are drawn to scale and numbers are there in VI and in EN', () => {
  const fig = { hook: lesson.steps.hook.figure.svg, vol: lesson.steps.why.blocks[1].items[0].svg, p1: q('b7ft-p1').figure.svg, apply: lesson.steps.apply.figure.svg };
  const tanks = (svg) => [...svg.matchAll(/<g data-tank="([^"]+)">([\s\S]*?)<\/g>/g)].map((t) => {
    const [l, w, H, h, s] = t[1].split(' ').map(Number);
    const rect = (part) => { const r = t[2].match(new RegExp('<rect data-part="' + part + '" x="([\\d.]+)" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"')); return r.slice(1).map(Number); };
    const water = rect('water'), wall = rect('wall');
    assert.ok(near(water[2], l * s) && near(water[3], h * s), 'water ' + t[1]);
    assert.ok(near(wall[2], l * s) && near(wall[3], H * s), 'wall ' + t[1]);
    assert.ok(near(water[1] + water[3], wall[1] + wall[3]) && H > h, 'same bottom, wall above water');
    const p = t[2].match(/points="([^"]+)" data-part="surface"/)[1].split(' ').map((c) => c.split(',').map(Number));
    assert.ok(near(p[1][0] - p[0][0], l * s) && Math.abs(p[2][0] - p[1][0] - w * s * 0.3536) < 0.11 && Math.abs(p[1][1] - p[2][1] - w * s * 0.3536) < 0.11, 'surface ' + t[1]);
    return { l, w, H, h, s };
  });
  const [a, b] = tanks(fig.hook);
  assert.deepEqual([a.l, a.w, a.h, b.l, b.w, b.h], [8, 3, 1.5, 4, 3, 3]);
  assert.equal(a.s, b.s, 'hook tanks use one scale');
  assert.equal(m.volumeL(a.l, a.w, a.h), 36); assert.equal(m.volumeL(b.l, b.w, b.h), 36);
  assert.ok(viTexts(fig.hook).includes('8 × 3 × 1,5 dm') && enTexts(fig.hook).includes('8 × 3 × 1.5 dm') && viTexts(fig.hook).includes('4 × 3 × 3 dm'));
  assert.ok(viTexts(fig.hook).includes('Mặt: ' + a.l * a.w + ' dm²') && viTexts(fig.hook).includes('Mặt: ' + b.l * b.w + ' dm²'));
  const [v] = tanks(fig.vol);
  assert.deepEqual([v.l, v.w, v.h], [4, 2.5, 2]);
  assert.equal(m.volumeL(v.l, v.w, v.h), 20);
  ['4 dm', '2,5 dm', '2 dm', '4 × 2,5 × 2 = 20 dm³ = 20 lít', 'V = dài × rộng × mực nước'].forEach((t) => assert.ok(viTexts(fig.vol).includes(t), t));
  ['4 dm', '2.5 dm', '2 dm', '4 × 2.5 × 2 = 20 dm³ = 20 L', 'V = length × width × depth'].forEach((t) => assert.ok(enTexts(fig.vol).includes(t), t));
  const cm = (name, l, w, H, h) => {
    const [t] = tanks(fig[name]);
    assert.deepEqual([t.l, t.w, t.H, t.h], [l, w, H, h], name);
    assert.deepEqual(viTexts(fig[name]).slice(-3), ['Đáy: ' + l + ' × ' + w + ' cm', 'Thành: ' + H + ' cm', 'Nước: ' + h + ' cm']);
    assert.deepEqual(enTexts(fig[name]).slice(-3), ['Base: ' + l + ' × ' + w + ' cm', 'Wall: ' + H + ' cm', 'Water: ' + h + ' cm']);
  };
  cm('p1', 70, 40, 35, 25);
  cm('apply', 80, 50, 45, 35);
  assert.ok(fig.apply.includes('80 × 50 cm') && fig.apply.includes('45 cm') && fig.apply.includes('35 cm'));
  assert.doesNotMatch(viTexts(fig.p1).concat(viTexts(fig.apply)).join(' '), /dm|lít|=/, 'question figures give no conversion and no result');
  const warm = lesson.steps.summary.keyPoints[3].svg.split('fill="#fecaca"');
  const o2 = (s) => (s.match(/data-o2/g) || []).length;
  assert.ok(o2(warm[0]) > 2 * o2(warm[1]) && o2(warm[1]) > 0, 'warm water drawn with fewer oxygen dots');
});

test('b7-fish-tank: widget runs in fake DOM and ticks all 4 explore tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-dim'] === 'l-5')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-dim'] === 'l-6')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-vol'] === '45')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-surf'] === 'a')[0].click();

  assert.equal(done['set-45l'], true);
  assert.equal(done['widen-surface'], true);
  assert.equal(done['check-vol'], true);
  assert.equal(done['check-surf'], true);
});

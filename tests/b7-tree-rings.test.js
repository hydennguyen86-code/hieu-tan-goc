'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b7-tree-rings';
const W = ID + '/tree-ring-lab';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const widget = KL.widgets[W];
const m = widget.model;

class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; this.value = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  click() { (this.listeners.click || []).forEach((f) => f({ target: this })); }
  fire(t) { (this.listeners[t] || []).forEach((f) => f({ target: this })); }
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
function nodeToSvg(n) {
  if (n.nodeType === 3) return n.data;
  const attrs = Object.keys(n.attrs).map((k) => ` ${k}="${n.attrs[k]}"`).join('');
  if (!n.children.length) return `<${n.tagName}${attrs}/>`;
  return `<${n.tagName}${attrs}>${n.children.map(nodeToSvg).join('')}</${n.tagName}>`;
}

/* ================= Rule 91: EVERY figure of the lesson and every widget state. ViewBox <= 400 wide; VI >= 21, EN >= 18; estimated text
 * width 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text is at most box width - 16 and stays 6 px off the
 * left and right sides; no two labels on top of each other in VI, EN or VI+EN mode; nested <g transform> measured (text inside a turned or
 * mirrored group fails); VI/EN lines >= 1.1 x size apart; words and decimals always as a vi/en pair ================= */
const VN = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const UNITS = /\b(kg|mL|mm|cm|L)\b/g;
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': contains &amp;amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const shift = (top, tag) => {
    const r = { k: top.k, x: top.x, y: top.y, odd: top.odd };
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.k * v[0]; r.y += r.k * (v[1] || 0); }
      else if (t[1] === 'scale' && (v.length === 1 || v[0] === v[1]) && v[0] > 0) r.k *= v[0];
      else r.odd = t[0];   // rotate, mirror, skew: allowed for drawings only
    }
    return r;
  };
  const rects = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0, odd: '' }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push(Object.assign(shift(top, tok[1]), { bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi }));
    else if (tok[2] !== undefined) {
      const t = shift(top, tok[2]);
      if (!t.odd) rects.push({ x: t.x + t.k * num(tok[2], 'x', 0), y: t.y + t.k * num(tok[2], 'y', 0), w: t.k * num(tok[2], 'width', 0), h: t.k * num(tok[2], 'height', 0) });
    } else {
      const a = tok[3], t = shift(top, a), txt = tok[4].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[4], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(!t.odd, where + ' "' + txt + '": text inside ' + t.odd + ' is not measured');
      const cls = (attr(a, 'class') || '').split(' '), fs = t.k * num(a, 'font-size', 0), w = txt.length * 0.55 * fs, x = t.x + t.k * num(a, 'x', 0), y = t.y + t.k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, fs, w, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const v = texts.filter((t) => t.bi === id && t.vi).pop(), e = texts.find((t) => t.bi === id && t.en);
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  const boxes = rects.filter((r) => r.w > 40 && r.h > 25 && r.w < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.en) assert.ok(t.vi || !(VN.test(t.txt) || /\d,\d/.test(t.txt) || /[a-zà-ỹ]{2}/i.test(t.txt.replace(UNITS, ''))), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d)/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    if (t.vi) assert.ok(!/\d\.\d(?!\d\d)/.test(t.txt), name + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.w <= box.w - 16, name + ': box overflow, ' + t.w.toFixed(1) + ' > ' + box.w + ' - 16');
      assert.ok(t.l >= box.x + 6 && t.r <= box.x + box.w - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.x + ', ' + (box.x + box.w) + ']');
      assert.ok(t.t >= box.y + 2 && t.b <= box.y + box.h - 2, name + ': box top/bottom');
    }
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
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">Nước</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Water</text></g>';
  checkRule91Svg(svg('<rect x="100" y="12" width="200" height="90"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg('<g transform="translate(9 9) rotate(20) scale(-1 1)"><rect width="90" height="90"/></g>' + text(200, 56, '1234')), 'pos-turned-drawing');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<rect x="20" y="20" width="60" height="60"/>' + text(50, 56, '1234')), /- 16/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(100, 56, '1234')), /box overflow \[/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg('<g transform="scale(-1 1)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /label overlap/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, 'Mưa nhiều')), /no vi\/en class/);
  bad(svg(text(200, 56, 'Tuoi cay')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5 kg')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">2,5 kg</text></g>'), /without both languages/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">2,5 kg</text><text class="en" x="200" y="65" text-anchor="middle" font-size="18">2,5 kg</text></g>'), /decimal comma in EN/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">2.5 kg</text><text class="en" x="200" y="65" text-anchor="middle" font-size="18">2.5 kg</text></g>'), /decimal point in VI/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
}
const viTexts = (svg) => checkRule91Svg(svg, 'vi').filter((t) => !t.en).map((t) => t.txt);
const enTexts = (svg) => checkRule91Svg(svg, 'en').filter((t) => !t.vi).map((t) => t.txt);
const wordsOf = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
/* Options within 21 % of each other (listed exceptions = questions this lot did not rewrite), prompts <= 35 words, correct place fixed. */
function checkQuestions(qs, correct, loose) {
  qs.forEach((q) => {
    assert.ok(wordsOf(q.prompt.vi) <= 35, q.id + ' prompt ' + wordsOf(q.prompt.vi) + ' words');
    if (q.type !== 'mcq') return;
    assert.deepEqual(Array.from(q.options, (o) => o.correct === true), Array.from(q.options, (_, i) => i === correct[q.id]), q.id + ' correct place');
    if (loose.includes(q.id)) return;
    for (const lg of ['vi', 'en']) { const n = Array.from(q.options, (o) => o.text[lg].length); assert.ok(Math.max(...n) <= 1.21 * Math.min(...n), q.id + ' ' + lg + ' ' + n); }
  });
}

test('b7-tree-rings: version bumped to 4 and pure model checks radii, start year, girth age estimate, tasks', () => {
  assert.equal(lesson.version, 4);
  const radii = m.ringRadii();
  assert.equal(radii.length, 6);
  const minRing = radii.slice().sort((a, b) => a.widthMm - b.widthMm)[0];
  assert.equal(minRing.year, 2023);
  assert.equal(m.estimateAge(157, 5), 50);
  assert.equal(m.check('predict-start', 2021), true);
  assert.equal(m.check('predict-start', 2020), false);
  assert.equal(m.check('inspect-years', 4), true);
  assert.equal(m.check('inspect-years', 2), false);
});

test('b7-tree-rings: widget hides mm until start-year prediction, unlocks, tracks 4+ years, exact ring radii & Rule 91 SVG', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const svg = findAll(host, (n) => n.tagName === 'svg')[0];
  assert.equal(svg.attrs.role, 'group');
  checkRule91Svg(nodeToSvg(svg), 'widget-locked');
  assert.ok(svg.textContent.includes('? mm'));

  const ringCircles = findAll(svg, (n) => n.tagName === 'circle' && n.attrs['data-ring-year']);
  assert.equal(ringCircles.length, 6, 'widget must draw exactly 6 ring circles');
  const radii = m.ringRadii();
  ringCircles.forEach((c) => {
    const yr = Number(c.attrs['data-ring-year']);
    const exp = radii.find((r) => r.year === yr);
    const gotR = Number(c.attrs.r);
    assert.equal(gotR, Math.round(exp.outerR * 0.7 * 10) / 10, `ring ${yr} radius mismatch`);
  });

  findAll(host, (n) => n.attrs['data-pred-year'] === '2020')[0].click();
  assert.equal(done['predict-start'], undefined);

  findAll(host, (n) => n.attrs['data-pred-year'] === '2021')[0].click();
  assert.equal(done['predict-start'], true);
  const svgAfter = findAll(host, (n) => n.tagName === 'svg')[0];
  checkRule91Svg(nodeToSvg(svgAfter), 'widget-unlocked');
  assert.ok(svgAfter.textContent.includes('5 mm'));
  assert.ok(svgAfter.textContent.includes('2021: 5 mm'), 'picture shows the predicted year');
  assert.equal(findAll(host, (n) => n.attrs['data-role'] === 'ring-year')[0].value, '2021', 'slider follows the picture');

  ['2023', '2024'].forEach((yr) => {
    const slider = findAll(host, (n) => n.attrs['data-role'] === 'ring-year')[0];
    slider.value = yr;
    slider.fire('input');
  });
  assert.equal(done['inspect-years'], true);
  checkRule91Svg(nodeToSvg(findAll(host, (n) => n.tagName === 'svg')[0]), 'widget-2024');
});

test('b7-tree-rings: independent arithmetic, Rule 52 no-leak, exact hook rings & connect bars, Rule 91 all SVGs', () => {
  assert.equal(lesson.steps.hook.answer, 2);
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['b7tr-p1'].answer, 2026 - 18);
  assert.equal(byId['b7tr-p2'].answer, Math.round(((157 / 3.14) / 2) * 10 / 5));

  const why0Svg = lesson.steps.why.blocks[0].items[0].svg;
  assert.ok(!why0Svg.includes('già nhất'), 'figWhyMeristem must not leak p3 answer');

  const hookSvg = lesson.steps.hook.figure.svg;
  const hookCircles = [...hookSvg.matchAll(/<circle[^>]*r="([\d.]+)"[^>]*data-ring-idx="(\d+)"/g)]
    .map((m) => ({ idx: Number(m[2]), r: Number(m[1]) }))
    .sort((a, b) => a.idx - b.idx);
  assert.equal(hookCircles.length, 6, 'figHook must draw 6 proportional rings');
  const expectedWidths = [5, 6, 2, 5, 6, 5];
  let prevR = 10;
  hookCircles.forEach((c, i) => {
    assert.ok(Math.abs((c.r - prevR) - expectedWidths[i] * 2.5) < 0.05, `figHook ring ${i} width mismatch`);
    prevR = c.r;
  });

  const connSvg = byId['b7tr-p4'].figure.svg;
  const ringBars = [...connSvg.matchAll(/width="([\d.]+)"[^>]*data-ring-bar="(\d+)"/g)];
  assert.equal(ringBars.length, 5, 'figConnect must draw 5 ring bars');
  assert.equal(Number(ringBars.find((b) => b[2] === '17')[1]), 28, '2017 narrow ring bar width must be 2*14=28');

  const figs = allSvgs(lesson.steps);
  assert.equal(figs.length, 8);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b7-growth'));
  assert.ok(linked.includes('m7-data'));
});

const qs = [...lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
const byQ = Object.fromEntries(qs.map((q) => [q.id, q]));

test('b7-tree-rings: a1 is counted from bands, p4 is read from the chart, every number recomputed', () => {
  checkQuestions(qs, { 'b7tr-w1': 2, 'b7tr-p3': 0, 'b7tr-p5': 1, 'b7tr-p4': 0, 'b7tr-p6': 0, 'b7tr-a1': 0, 'b7tr-a2': 2, 'b7tr-a3': 1 }, []);
  const bands = Number(/được (\d+) dải/.exec(byQ['b7tr-a1'].prompt.vi)[1]);
  assert.equal(bands, 26);
  assert.equal(26 / 2, 13);
  const years = Array.from(byQ['b7tr-a1'].options, (o) => Number(/\d+/.exec(o.text.vi)[0]));
  assert.deepEqual(years, [bands / 2, bands, bands + 1, bands * 2]);
  assert.deepEqual(Array.from(byQ['b7tr-a1'].options, (o) => Number(/\d+/.exec(o.text.en)[0])), years);
  const earlier = JSON.stringify([lesson.steps.hook, lesson.steps.explore, lesson.steps.why, lesson.steps.summary, lesson.steps.practice], (k, v) => (k === 'svg' ? viTexts(v).concat(enTexts(v)) : v));
  assert.doesNotMatch(earlier, /(?<!\d)(13|26|27|52)(?!\d)/, 'a1 numbers are new');

  const svg = byQ['b7tr-p4'].figure.svg;
  const val = (kind) => Object.fromEntries([...svg.matchAll(new RegExp('width="([\\d.]+)"[^>]*data-' + kind + '-bar="(\\d+)"/><text[^>]*>(\\d+)</text>', 'g'))].map((m) => [m[2], { w: +m[1], v: +m[3] }]));
  const ring = val('ring'), rain = val('rain');
  assert.deepEqual(Object.keys(ring), ['15', '16', '17', '18', '19']);
  Object.keys(ring).forEach((y) => {
    assert.equal(ring[y].w, ring[y].v * 14, 'ring bar ' + y);
    assert.equal(rain[y].w, Math.round(rain[y].v / 2100 * 96), 'rain bar ' + y);
    ['vi', 'en'].forEach((lg) => assert.ok(byQ['b7tr-p4'].figure.alt[lg].includes('20' + y + ': ' + ring[y].v + ' mm ' + (lg === 'vi' ? 'và ' : 'and ') + rain[y].v + ' mm'), 'alt ' + y));
    assert.ok(viTexts(svg).includes('20' + y) && enTexts(svg).includes('20' + y));
  });
  const ys = Object.keys(ring);
  assert.deepEqual([
    rain[16].v > rain[18].v && ring[16].v === ring[18].v,
    rain[15].v < rain[17].v && ring[15].v < ring[17].v,
    ys.filter((y) => rain[y].v > 1700).every((y) => ring[y].v === 6),
    ys.every((y, i) => !i || ring[y].v > ring[ys[i - 1]].v)
  ], [true, false, false, false], 'exactly one statement fits the chart');
  assert.doesNotMatch(svg, /#dc2626/i, 'no year is painted red');
  assert.equal(new Set([...svg.matchAll(/fill="([^"]+)" data-ring-bar/g)].map((m) => m[1])).size, 1);
  assert.equal(new Set([...svg.matchAll(/fill="([^"]+)" data-rain-bar/g)].map((m) => m[1])).size, 1);
});

test('b7-tree-rings: living trees are never cut or drilled, hints do not print the calculation, a4 fits what is taught', () => {
  const all = JSON.stringify(lesson.steps);
  assert.doesNotMatch(all, /ống khoan|lõi gỗ|khoan lấy|increment borer|wood core|bore hole/i);
  const r5 = lesson.steps.review.cards.find((c) => c.id === 'b7tr-r5');
  assert.match(r5.back.vi, /chu vi.*bán kính.*bề rộng vòng/);
  ['vi', 'en'].forEach((lg) => {
    assert.doesNotMatch(byQ['b7tr-p1'].wrongFeedback[lg], /\d/);
    assert.doesNotMatch(byQ['b7tr-p2'].wrongFeedback[lg], /\d/);
  });
  const a4 = byQ['b7tr-a4'];
  assert.equal(a4.type, 'open');
  assert.equal(a4.points.length, 3);
  assert.match(a4.prompt.vi, /gốc cây đổ.*31.*33/);
  assert.match(a4.prompt.en, /fallen stump.*31.*33/);
});

test('b7-tree-rings: the slice is drawn to scale: 3 rings of light + dark, then the meristem, then the bark', () => {
  const svg = lesson.steps.why.blocks[0].items[0].svg;
  const parts = [...svg.matchAll(/data-role="(\w+)" data-r="(\d+) (\d+)" d="M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+)/g)]
    .map((m) => ({ role: m[1], r0: +m[2], r1: +m[3], x0: +m[4], y0: +m[5], x1: +m[6], y1: +m[7] })).sort((a, b) => a.r0 - b.r0);
  assert.deepEqual(parts.map((p) => p.role), ['pith', 'light', 'dark', 'light', 'dark', 'light', 'dark', 'meristem', 'bark']);
  parts.forEach((p, i) => {
    if (i) assert.equal(p.r0, parts[i - 1].r1, 'no gap before ' + p.role);
    [[p.x0, p.y0, p.r0], [p.x1, p.y1, p.r1]].forEach(([x, y, r]) => assert.ok(Math.abs(Math.hypot(x - 26, y - 118) - r) < 0.12, p.role + ' radius ' + r));
  });
  assert.doesNotMatch(svg, /fill="#ffffff">Tâm/, 'the label Tâm / Pith is on a light ground');
});

test('b7-tree-rings: Rule 91 validator negative self-tests', rule91Negatives);

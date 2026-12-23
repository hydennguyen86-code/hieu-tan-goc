'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b7-height-chart';
const W = ID + '/height-line';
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

const allQs = [...lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
const q = (id) => allQs.find((x) => x.id === id);
const CORRECT = { 'b7hc-c1': 0, 'b7hc-c2': 0, 'b7hc-p1': 0, 'b7hc-p3': 0, 'b7hc-p5': 2, 'b7hc-a3': 0 };
const KHOI = [141, 147, 156, 162, 169];

test('b7-height-chart: model computes gains and fastestYear directly from ROWS (Rule 42)', () => {
  assert.equal(m.ROWS.length, 6);
  assert.equal(m.gain(10, 15), 170 - 138);
  assert.equal(m.gain(12, 13), 159 - 149);
  const best = m.fastestYear(m.ROWS);
  assert.equal(best.from, 12);
  assert.equal(best.to, 13);
  assert.equal(best.gain, 10);
  assert.equal(m.check('check-steepest', '12-13'), true);
  assert.equal(m.check('check-gain', 10), true);
});

test('b7-height-chart: widget plots all 6 points, hides gain initially (Rule 31), font >= 18, completes tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 6);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, 'widget SVG font-size >= 18'));

  const dots = findAll(host, (n) => n.attrs['data-point'] != null);
  assert.equal(dots.length, m.ROWS.length, 'widget plots exact count of ROWS points');

  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  assert.ok(readout.textContent.includes('? cm'), 'initial readout hides max yearly gain');
  assert.ok(!readout.textContent.includes('+10 cm'), 'must not leak +10 cm before check');

  const plusBtn = () => findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('+2 cm'))[0];
  plusBtn().click(); // 155
  plusBtn().click(); // 157
  plusBtn().click(); // 159
  findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('12 → 13'))[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('10 cm'))[0].click();

  assert.equal(done['plot-point'], true);
  assert.equal(done['check-steepest'], true);
  assert.equal(done['check-gain'], true);
});

test('b7-height-chart: picConnect dot count (5 An + 5 Chi), numeric answers & links valid', () => {
  const p1Svg = q('b7hc-p1').figure.svg;
  const anDots = (p1Svg.match(/data-dot="an"/g) || []).length;
  const chiDots = (p1Svg.match(/data-dot="chi"/g) || []).length;
  assert.equal(anDots, 5);
  assert.equal(chiDots, 5);

  const gains = (a) => a.slice(1).map((v, i) => v - a[i]);
  const seriesOf = (id) => Array.from(q(id).prompt.vi.match(/\d{3}(?:; \d{3})+/)[0].split('; '), Number);
  const an = seriesOf('b7hc-p2'), vy = seriesOf('b7hc-p4');
  assert.deepEqual(an, [136, 141, 148, 158, 163]);
  assert.deepEqual(gains(an), [5, 7, 10, 5]);
  assert.equal(q('b7hc-p2').answer, an[4] - an[0]);
  assert.deepEqual(Array.from(q('b7hc-p2').commonErrors, (c) => c.value), [an[4] - an[1], Math.max(...gains(an))]);
  assert.deepEqual(gains(vy), [5, 7, 11, 8]);
  assert.equal(q('b7hc-p4').answer, Math.max(...gains(vy)) - Math.min(...gains(vy)));
  assert.deepEqual(Array.from(q('b7hc-p4').commonErrors, (c) => c.value), [11, 11 + 5]);
  assert.equal(q('b7hc-a1').answer, KHOI[2] - KHOI[1]);
  assert.deepEqual(Array.from(q('b7hc-a1').commonErrors, (c) => c.value), [KHOI[2] - KHOI[0], KHOI[1] - KHOI[0]]);
  assert.equal(q('b7hc-a2').answer, (KHOI[1] - 140) * 4);
  assert.deepEqual(Array.from(q('b7hc-a2').commonErrors, (c) => c.value), [KHOI[1] - 140, KHOI[1] * 4]);
  assert.equal(q('b7hc-a2').unit.vi, 'mm'); assert.equal(q('b7hc-a2').unit.en, 'mm');
  assert.equal((158 - 147) / 2, 5.5);
  assert.ok(5.5 < 147 - 140 && q('b7hc-c1').options[0].text.vi.includes('5,5 cm') && q('b7hc-c1').options[0].text.en.includes('5.5 cm'));
  assert.doesNotMatch(JSON.stringify(q('b7hc-p5')), /Lan/, 'p5 is about Thu: Lan is 158 cm at 14 in the hook');

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b7-growth'));
  assert.ok(linked.includes('m7-data'));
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

test('b7-height-chart: version 2, exact coordinate scale recomputation (picConnect + widget), and Rule 91 on every figure + negative cases', () => {
  assert.equal(lesson.version, 2);

  // Recompute picConnect coordinates (scale: cx = 80 + i*68, cy = 216 - (cm - 130)*3.5)
  const p1Svg = q('b7hc-p1').figure.svg;
  const AN = [136, 141, 148, 158, 163];
  const CHI = [138, 146, 151, 154, 156];
  const anCircles = [...p1Svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"[^>]*data-dot="an"/g)];
  const chiCircles = [...p1Svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"[^>]*data-dot="chi"/g)];
  assert.equal(anCircles.length, 5);
  assert.equal(chiCircles.length, 5);
  AN.forEach((cm, i) => {
    assert.equal(parseFloat(anCircles[i][1]), 80 + i * 68);
    assert.equal(parseFloat(anCircles[i][2]), Math.round((216 - (cm - 130) * 3.5) * 10) / 10);
  });
  CHI.forEach((cm, i) => {
    assert.equal(parseFloat(chiCircles[i][1]), 80 + i * 68);
    assert.equal(parseFloat(chiCircles[i][2]), Math.round((216 - (cm - 130) * 3.5) * 10) / 10);
  });

  // Recompute widget plotted coordinates (scale: x = 62 + i*56, y = 192 - (cm - 130)*3)
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: () => {} });
  const plusBtn = () => findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('+2 cm'))[0];
  plusBtn().click(); plusBtn().click(); plusBtn().click(); // 159
  const wDots = findAll(host, (n) => n.attrs['data-point'] != null);
  m.ROWS.forEach((r, i) => {
    assert.equal(Number(wDots[i].attrs.cx), 62 + i * 56);
    assert.equal(Number(wDots[i].attrs.cy), 192 - (r.cm - 130) * 3);
  });

  const figs = allSvgs();
  assert.equal(figs.length, 11);
  for (const part of ['steps.hook', 'steps.why', 'steps.summary', 'steps.practice', 'steps.apply']) assert.ok(figs.some(([w]) => w.startsWith(part)), part);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  rule91Negatives();
});

test('b7-height-chart: every graph is drawn to scale; numbers are there in VI and EN; the hook graph prints no gain', () => {
  const dotsOf = (svg, name) => [...svg.matchAll(new RegExp('<circle cx="([\\d.]+)" cy="([\\d.]+)"[^>]*data-dot="' + name + '"', 'g'))].map((c) => [+c[1], +c[2]]);
  const onScale = (svg, name, pts, fx, fy) => {
    const d = dotsOf(svg, name);
    assert.equal(d.length, pts.length, name);
    pts.forEach(([age, cm], i) => assert.ok(near(d[i][0], fx(age)) && near(d[i][1], fy(cm)), name + ' ' + age + ' ' + d[i]));
    pts.slice(1).forEach((p, i) => assert.ok(name === 'lan' && i === 1 || svg.includes(d[i].join(',') + ' ' + d[i + 1].join(',')), name + ' segment ' + i));
  };
  const hook = lesson.steps.hook.figure.svg, [slope, axis] = lesson.steps.why.blocks[1].items.map((x) => x.svg);
  onScale(hook, 'lan', [[10, 134], [11, 145], [14, 158], [15, 160]], (a) => 82 + (a - 10) * 55, (c) => 218 - (c - 130) * 3.6);
  ['134', '145', '158', '160'].forEach((n) => assert.ok(viTexts(hook).includes(n) && enTexts(hook).includes(n), n));
  assert.doesNotMatch(viTexts(hook).join(' '), /\+|dốc|nhanh/);
  onScale(slope, 'slope', [[11, 131], [12, 141], [13, 144]], (a) => 92 + (a - 11) * 110, (c) => 214 - (c - 130) * 8);
  assert.ok(viTexts(slope).includes('+' + (141 - 131) + ' cm') && viTexts(slope).includes('+' + (144 - 141) + ' cm'));
  onScale(axis, 'axis', [[10, 133], [11, 141]], (a) => 150 + (a - 10) * 150, (c) => 176 - (c - 130) * 6.5);

  const p3 = q('b7hc-p3').figure.svg, k = (lo, hi) => 120 / (hi - lo);
  onScale(p3, 'van', [[12, 148], [13, 155]], (a) => 80 + (a - 12) * 90, (c) => 204 - (c - 130) * k(130, 170));
  onScale(p3, 'tu', [[12, 141], [13, 145]], (a) => 278 + (a - 12) * 90, (c) => 204 - (c - 140) * k(140, 150));
  assert.ok(155 - 148 > 145 - 141 && (155 - 148) * k(130, 170) < (145 - 141) * k(140, 150), 'Van gains more, Tu looks steeper');
  ['130', '170', '148', '155', '140', '150', '141', '145'].forEach((n) => assert.ok(viTexts(p3).includes(n) && enTexts(p3).includes(n), n));
  assert.doesNotMatch(viTexts(p3).join(' '), /dốc|\+|[^\d]7 cm|[^\d]4 cm/);

  const rows = viTexts(lesson.steps.apply.figure.svg).filter((t) => /^\d+$/.test(t)).map(Number);
  assert.deepEqual(rows, KHOI.flatMap((cm, i) => [11 + i, cm]));
  assert.deepEqual(enTexts(lesson.steps.apply.figure.svg).filter((t) => /^\d+$/.test(t)).map(Number), rows);
  const p1 = q('b7hc-p1').figure.svg;
  [10, 11, 12, 13, 14].forEach((a) => assert.ok(viTexts(p1).includes(a + 't') && enTexts(p1).includes(a + 'y') && !enTexts(p1).includes(a + 't')));
  const habit = lesson.steps.summary.keyPoints[3].svg;
  onScale(habit, 'habit', [[7, 119], [8, 125], [9, 130]], (a) => 262 + (a - 7) * 44, (c) => 124 - (c - 115) * 6.4);
  const x = [...lesson.steps.summary.keyPoints[2].svg.matchAll(/data-spurt="1" x="([\d.]+)"/g)].map((r) => +r[1]);
  assert.equal(new Set(x).size, 3, 'three people, three different spurt times');
});

test('b7-height-chart: highest dot = greatest height measured; fastest growth = steepest segment; 27, 6, 9, 28 recomputed', () => {
  const src = JSON.stringify(lesson);
  ['tổng chiều cao', 'cộng dồn', 'total height', 'only total height'].forEach((bad) => assert.ok(!src.includes(bad), 'no "total height" wording: ' + bad));
  const hook = lesson.steps.hook;
  assert.match(hook.options[hook.answer].text.vi, /chiều cao lớn nhất đã đo/);
  assert.match(hook.options[hook.answer].text.en, /greatest height measured/);
  assert.match(hook.reveal.vi, /chiều cao lớn nhất đã đo/);
  assert.match(hook.reveal.vi, /đoạn dốc nhất/);
  const r1 = lesson.steps.review.cards.find((c) => c.id === 'b7hc-r1');
  assert.match(r1.back.vi, /chiều cao lớn nhất đã đo/);
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  const An = [136, 163], Vy = [137, 142, 149, 160, 168];
  const gains = (a) => a.slice(1).map((v, i) => v - a[i]);
  assert.equal(byId['b7hc-p2'].answer, An[1] - An[0]);
  assert.equal(byId['b7hc-p4'].answer, Math.max(...gains(Vy)) - Math.min(...gains(Vy)));
  assert.equal(byId['b7hc-a1'].answer, Math.max(...gains(KHOI)));
  assert.equal(byId['b7hc-a2'].answer, (KHOI[1] - 140) * 4);
  assert.deepEqual([27, 6, 9, 28], [byId['b7hc-p2'].answer, byId['b7hc-p4'].answer, byId['b7hc-a1'].answer, byId['b7hc-a2'].answer]);
});

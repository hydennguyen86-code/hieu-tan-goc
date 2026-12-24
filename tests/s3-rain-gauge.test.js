'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-rain-gauge';
const W = ID + '/rain-gauge';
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
  keydown(key) { (this.listeners.keydown || []).forEach((f) => f({ key, target: this, preventDefault() {} })); }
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

test('s3-rain-gauge: pure model weekTotal, wettest, diff and check', () => {
  assert.equal(m.weekTotal(m.days), 70);
  assert.equal(m.wettest(m.days).id, 'T6');
  assert.equal(m.wettest(m.days).mm, 25);
  assert.equal(m.diff(25, 18), 7);
  assert.equal(m.check({ kind: 'wettest' }, 'T6'), true);
  assert.equal(m.check({ kind: 'wettest' }, 'T4'), false);
  assert.equal(m.check({ kind: 'sum3', days: ['T4', 'T5', 'T6'] }, 55), true);
  assert.equal(m.check({ kind: 'sum3', days: ['T4', 'T5', 'T6'] }, 45), false);
});

test('s3-rain-gauge: recompute numeric answers, verify SVG water heights (Rule 45) and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3rg-p4').answer, m.diff(36, 19));
  const week2 = [8, 14, 0, 22, 10, 6, 0].map((mm) => ({ mm }));
  assert.equal(aq.find((q) => q.id === 's3rg-a1').answer, m.weekTotal(week2));
  assert.equal(aq.find((q) => q.id === 's3rg-a2').answer, m.diff(22, 8));

  // figHook shows the jars before the rain (rule 51)
  const hookSvg = lesson.steps.hook.figure.svg;
  const waters = [...hookSvg.matchAll(/<rect x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="([\d.]+)" fill="#38bdf8"/g)];
  assert.ok(!hookSvg.includes('#38bdf8'), 'no water of any shape in the hook jars');
  assert.equal(waters.length, 0, 'hook draws empty jars: the equal levels are the answer, shown only in the reveal (rule 51)');

  // Verify picConnect water level aligns with 20 mm tick (y=120)
  const p1Svg = pq.find((q) => q.id === 's3rg-p1').figure.svg;
  assert.ok(p1Svg.includes('y="120" width="80" height="72" fill="#38bdf8"'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-climate-temps'));
  assert.ok(linked.includes('m3-measure'));
});

test('s3-rain-gauge: widget meets Rule 44/46, hides 55 mm before solve, ticks its 3 tasks', () => {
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
  const vbW = Number(svg.attrs.viewBox.split(/\s+/)[2]);
  const minFont = (14 * vbW) / 340;
  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 6);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= minFont, `font ${t.attrs['font-size']} >= ${minFont.toFixed(1)}`));

  // Rule 46: 7 interactive SVG day hit targets with transparent fill & keyboard support
  const bars = findAll(host, (n) => n.tagName === 'rect' && n.attrs.role === 'button');
  assert.equal(bars.length, 7);
  bars.forEach((b) => {
    assert.equal(b.attrs.tabindex, '0');
    assert.equal(b.attrs.fill, 'rgba(255,255,255,0.01)');
    assert.ok(b.attrs['aria-label'] && b.attrs['aria-label'].includes('/'));
  });

  const readout = findAll(host, (n) => n.className === 's3rg-card')[0];
  assert.ok(!readout.textContent.includes('55'), 'must hide 55 mm before solve');

  bars.find((b) => b.attrs['data-bar-day'] === 'T3').keydown('Enter');
  bars.find((b) => b.attrs['data-bar-day'] === 'CN').keydown(' ');
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === 'T6')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === '55')[0].click();

  assert.equal(done['try-dry'], true);
  assert.equal(done['check-wettest'], true);
  assert.equal(done['check-total'], true);
});

/* Rule 91: every label is measured (0.55 x font size per letter) after nested transforms: canvas edges, its own box, borders of
 * other boxes, other labels, font size, VI/EN gap, VI/EN classes. Each condition has a broken example below. */
function checkSvg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1], H = +vb[2];
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  assert.ok(!/&amp;/.test(svg), where + ': &amp; in a label');
  const attr = (tag, k) => { const m = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrix = (tag) => {
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else assert.fail(where + ': transform ' + t[1] + ' is not measured');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const boxes = [], texts = [], groups = {}, stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([^<]*)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrix(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrix(a)), stroke = attr(a, 'stroke');
      if (!stroke || stroke === 'none') continue;   // water, background: not a frame around a label
      const p = at(m, num(a, 'x', 0), num(a, 'y', 0)), q = at(m, num(a, 'x', 0) + num(a, 'width', 0), num(a, 'y', 0) + num(a, 'height', 0));
      if (q[0] - p[0] > 24 && q[1] - p[1] >= 24) boxes.push({ l: p[0], t: p[1], r: q[0], b: q[1] });
    } else {
      const a = tok[3], m = mul(top.m, matrix(a)), txt = tok[4].trim();
      if (!txt) continue;
      const fs = num(a, 'font-size', 16) * m[0], p = at(m, num(a, 'x', 0), num(a, 'y', 0)), w = txt.length * 0.55 * fs;
      const anchor = attr(a, 'text-anchor') || 'start', cls = attr(a, 'class') || '';
      const l = anchor === 'middle' ? p[0] - w / 2 : anchor === 'end' ? p[0] - w : p[0];
      const t = { txt, fs, x: p[0], y: p[1], l, r: l + w, t: p[1] - 0.8 * fs, b: p[1] + 0.25 * fs, cls: /\ben\b/.test(cls) ? 'en' : /\bvi\b/.test(cls) ? 'vi' : '', bi: top.bi };
      texts.push(t);
      if (t.cls) { assert.ok(t.bi, where + ' class outside a bi-svg pair "' + txt + '"'); (groups[t.bi] = groups[t.bi] || {})[t.cls] = t; }
      else assert.ok(!/\p{L}/u.test(txt.replace(/(^|[\d\s?])(mm|cm|ml)(?=$|\s)/g, '$1')), where + ' missing class vi/en "' + txt + '"');
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  Object.values(groups).forEach((g) => {
    assert.ok(g.vi && g.en, where + ' missing class pair "' + (g.vi || g.en).txt + '"');
    assert.ok(g.en.y - g.vi.y >= 1.1 * g.vi.fs - 1e-6, where + ' VI/EN gap "' + g.en.txt + '"');
  });
  texts.forEach((t, i) => {
    const min = t.cls === 'en' ? 18 : 22;
    assert.ok(t.fs >= min - 1e-6, where + ' font-size ' + t.fs + ' < ' + min + ' "' + t.txt + '"');
    assert.ok(t.l >= 2 && t.r <= W - 2 && t.t >= 2 && t.b <= H - 2, where + ' canvas edge "' + t.txt + '"');
    const inside = (b) => t.x >= b.l && t.x <= b.r && t.y >= b.t && t.y <= b.b;
    const own = boxes.filter(inside).sort((a, b) => (a.r - a.l) * (a.b - a.t) - (b.r - b.l) * (b.b - b.t))[0];
    if (own) assert.ok(t.l >= own.l + 8 && t.r <= own.r - 8 && t.t >= own.t + 2 && t.b <= own.b - 2, where + ' own box "' + t.txt + '"');
    boxes.filter((b) => !inside(b)).forEach((b) => assert.ok(t.r <= b.l || t.l >= b.r || t.b <= b.t || t.t >= b.b, where + ' border of another box "' + t.txt + '"'));
    texts.slice(i + 1).forEach((u) => assert.ok(t.r <= u.l || t.l >= u.r || t.b <= u.t || t.t >= u.b, where + ' labels overlap "' + t.txt + '" / "' + u.txt + '"'));
  });
}
/** What a child sees in one language: labels of the other language are hidden by css/app.css. */
function seen(svg, lang) {
  return [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].filter((m) => !new RegExp('class="' + (lang === 'vi' ? 'en' : 'vi') + '"').test(m[1])).map((m) => m[2]).join(' | ');
}
function toSvg(n) {   // fake DOM node -> markup, so widget states go through the same check
  if (n.nodeType === 3) return String(n.data).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const at = Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('');
  return n.children.length || /^(g|svg|text)$/.test(n.tagName) ? '<' + n.tagName + at + '>' + n.children.map(toSvg).join('') + '</' + n.tagName + '>' : '<' + n.tagName + at + '/>';
}

test(ID + ': version 3, every figure passes rule 91', () => {
  assert.equal(lesson.version, 3);
  const svgs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') { svgs.push([p, o.svg]); assert.ok(o.alt && o.alt.vi && o.alt.en, p + ': alt in two languages'); }
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(lesson.steps, 'steps');
  assert.ok(svgs.length >= 10, 'expected >= 10 SVGs');
  svgs.forEach(([p, s]) => checkSvg(s, p));
});

test(ID + ': rule 91 check catches each kind of broken label', () => {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const T = (x, y, txt, fs, cls, anchor) => '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (fs || 22) + '">' + txt + '</text>';
  const pair = (x, y, vi, en, enFs, gap) => '<g class="bi-svg">' + T(x, y, vi, 22, 'vi') + T(x, y + (gap || 26), en, enFs || 18, 'en') + '</g>';
  const R = (x, y, w, h) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" stroke="#000"/>';
  checkSvg(svg(R(100, 20, 200, 80) + '<g transform="translate(100 10)">' + pair(100, 40, 'Rừng', 'Forest') + '</g>' + T(50, 60, '20 mm')), 'good example');
  const bad = (inner, re, w) => assert.throws(() => checkSvg(svg(inner, w), 'neg'), re);
  bad(T(200, 50, '12', 16), /font-size/);
  bad(pair(200, 40, 'Rừng', 'Forest', 17), /font-size/);
  bad('<g transform="scale(0.5)">' + T(200, 90, '12') + '</g>', /font-size/);
  bad(T(8, 60, '1234'), /canvas edge/);
  bad(T(396, 60, '1234'), /canvas edge/);
  bad(T(200, 12, '12'), /canvas edge/);
  bad(T(200, 117, '12'), /canvas edge/);
  bad('<g transform="translate(150 0)"><g transform="translate(200 0)">' + T(0, 60, '123456', 22, '', 'start') + '</g></g>', /canvas edge/);
  bad(R(100, 20, 120, 80) + T(190, 60, '12345'), /own box/);
  bad(R(100, 20, 120, 60) + T(160, 78, '12'), /own box/);
  bad(R(100, 20, 120, 60) + T(90, 60, '12345'), /border of another box/);
  bad(T(180, 60, '12345') + T(220, 66, '12345'), /labels overlap/);
  bad(pair(200, 40, 'Rừng', 'Forest', 18, 23), /VI\/EN gap/);
  bad(T(200, 60, 'Rừng'), /missing class/);
  bad(T(200, 60, '35 phút'), /missing class/);
  bad('<g class="bi-svg">' + T(200, 60, 'Rừng', 22, 'vi') + '</g>', /missing class/);
  bad(T(200, 60, '1 &amp;amp; 2'), /&amp;/);
  bad(T(200, 60, '12'), /width 480/, 480);
});

test(ID + ': wrong-answer replies never print the answer of a number question', () => {
  const flat = (s) => s.replace(/(\d)[ \u00a0\u202f,](?=\d{3}(?!\d))/g, '$1');
  lesson.steps.practice.questions.concat(lesson.steps.apply.questions).filter((q) => q.type === 'numeric').forEach((q) => {
    const re = new RegExp('(^|\\D)' + q.answer + '(?!\\d)');
    [q.prompt, q.wrongFeedback].concat(q.commonErrors.map((e) => e.feedback)).forEach((t) => ['vi', 'en'].forEach((l) => assert.ok(!re.test(flat(t[l])), q.id + ' ' + l + ': ' + t[l])));
  });
});

function widgetHost() {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done() {} });
  const drawn = () => toSvg(findAll(host, (n) => n.tagName === 'svg')[0]);
  const press = (pred) => { const b = findAll(host, (n) => n.tagName === 'BUTTON' && pred(n)); assert.equal(b.length, 1, 'one button'); b[0].click(); };
  return { host, drawn, press };
}

test(ID + ': widget drawing passes rule 91 in every state', () => {
  const { drawn, press } = widgetHost();
  checkSvg(drawn(), 'start');
  m.days.forEach((d) => { press((b) => b.attrs['data-day'] === d.id); checkSvg(drawn(), d.id); });
});

test(ID + ': figures carry the numbers in either language, are drawn to scale and give no hint', () => {
  const s = lesson.steps, p1 = s.practice.questions[0].figure.svg, table = s.apply.figure.svg;
  ['vi', 'en'].forEach((l) => {
    assert.match(seen(p1, l), /0 \| 10 \| 20 \| 30 \| mm/);
    assert.deepEqual(seen(table, l).split(' | ').filter((x) => /^\d+$/.test(x)).map(Number), [8, 14, 0, 22, 10, 6, 0]);
  });
  // p1: every tick and number looks the same, 3.6 px per mm; the water meets the 20 mm tick
  const ticks = [...p1.matchAll(/<path d="M304,([\d.]+) h14"([^>]*)\/>/g)];
  assert.deepEqual(ticks.map((t) => Number(t[1])), [192, 156, 120, 84]);
  assert.equal(new Set(ticks.map((t) => t[2])).size, 1, 'same tick style');
  assert.equal(new Set([...p1.matchAll(/<text[^>]*fill="([^"]+)">(?:\d+|mm)<\/text>/g)].map((t) => t[1])).size, 1, 'same number colour');
  assert.ok(!/20 mm|2 cm/.test(s.practice.questions[0].figure.alt.vi.replace('0, 10, 20, 30 mm', '')), 'alt does not read the level');
  // week 2 bars: 4.5 px per mm, one colour
  const bars = [...table.matchAll(/ h32 v([\d.]+) h-32 Z" fill="([^"]+)"/g)];
  assert.deepEqual(bars.map((b) => Number(b[1]) / 4.5), [8, 14, 22, 10, 6]);
  assert.equal(new Set(bars.map((b) => b[2])).size, 1);
  // the reason asked in c1 is not told before it
  const chain = s.why.blocks.find((b) => b.type === 'chain').items[0];
  assert.ok(!/nhỏ giọt|chắn|mái|drip|block|roof/i.test(chain.text.vi + chain.text.en + seen(chain.svg, 'vi') + seen(chain.svg, 'en')));
  assert.ok(!/ngang mặt nước/.test(JSON.stringify(s.why.blocks.slice(0, 4))), 'eye level is the answer of c2');
});

test(ID + ': game 2, four boxes: levels follow mouth and body, drawing to scale, a real counterexample ticks', () => {
  assert.deepEqual([...m.boxes].map((b) => m.boxLevel(b, 10)), [10, 10, 20, 5]);
  [0, 10, 20].forEach((rain) => {
    const svg = m.boxesSvg(rain);
    checkSvg(svg, 'boxes ' + rain);
    const water = [...svg.matchAll(/class="box-water" data-box="(\d)" x="[\d.]+" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)];
    assert.equal(water.length, rain ? 4 : 0);
    water.forEach((w) => {
      const b = m.boxes.find((x) => x.id === w[1]), mm = m.boxLevel(b, rain);
      assert.ok(Math.abs(Number(w[4]) - mm * 3.2) < 1e-6 && Math.abs(Number(w[2]) + Number(w[4]) - 180) < 1e-6);
      assert.equal(Number(w[3]) * mm, 38 * b.mouth * rain, 'water drawn = rain caught by the mouth');
      assert.ok(180 - mm * 3.2 >= 46, 'water stays below the neck');
    });
  });
  const env = load({ lessons: [ID] }), doc = makeDoc();
  env.ctx.document = doc; env.run('js/svg.js'); env.KL.ui = makeUi(doc);
  const done = {}, host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });
  const press = (k, v) => { const b = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs[k] === v); assert.equal(b.length, 1, k + '=' + v); b[0].click(); };
  const has = (k) => findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs[k]).length;
  press('data-game', 'boxes'); assert.equal(has('data-box'), 0, 'no judging before the rain');
  press('data-rain', '10'); press('data-box', '1'); press('data-box', '2');
  assert.ok(!done['box-odd'] && !has('data-rule'), 'a straight box is no counterexample');
  press('data-box', '4'); assert.equal(done['box-odd'], true);
  press('data-rule', 'big'); press('data-rule', 'thin'); assert.ok(!done['box-rule']);
  press('data-rule', 'same'); assert.equal(done['box-rule'], true);
});

test(ID + ': p6 is drawn to scale with a wider mouth, a4 and a5 stay inside their data', () => {
  const p6 = lesson.steps.practice.questions.find((q) => q.id === 's3rg-p6'), svg = p6.figure.svg;
  assert.ok(svg.includes('M130,92 H190 V176 H130 Z') && 176 - 30 * 2.8 === 92, 'water at the 30 mm tick');
  assert.ok(svg.includes('M100,36 L130,60 V176 H190 V60 L220,36'), 'mouth 120, body 60');
  assert.ok(!/miệng|mouth/i.test(p6.prompt.vi + p6.prompt.en), 'the shape is for the child to notice');
  const a4 = lesson.steps.apply.questions.find((q) => q.id === 's3rg-a4');
  assert.match(a4.prompt.vi, /thẳng đứng/); assert.match(a4.prompt.vi, /không tràn/);
});

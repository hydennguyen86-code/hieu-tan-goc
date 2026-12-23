'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-tap-water';
const W = ID + '/water-bucket';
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

test('s3-tap-water: pure model perBrush, family, saved, fmtVol (no decimals) and check', () => {
  assert.equal(m.perBrush('tap'), 12000);
  assert.equal(m.perBrush('cup'), 250);
  assert.equal(m.family('cup', 4, 1).litres, 2);
  assert.equal(m.family('tap', 4, 1).litres, 96);
  assert.equal(m.saved(4, 1).litres, 94);
  assert.equal(m.saved(4, 7).litres, 658);
  assert.equal(m.fmtVol(500, 'vi'), '500 ml');
  assert.equal(m.fmtVol(1500, 'vi'), '1 lít 500 ml');
  assert.equal(m.fmtVol(1500, 'en'), '1 L 500 ml');
  assert.equal(m.fmtVol(2000, 'vi'), '2 lít');
  assert.equal(m.check({ kind: 'day-cup', people: 4, days: 1 }, 2), true);
  assert.equal(m.check({ kind: 'day-cup', people: 4, days: 1 }, 4), false);
  assert.equal(m.check({ kind: 'saved', people: 4, days: 1 }, 94), true);
  assert.equal(m.check({ kind: 'saved', people: 4, days: 1 }, 84), false);
});

test('s3-tap-water: recompute numeric answers, unified 6 L/min flow rate and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3tw-p2').answer, 4 * 1000 - 3 * 500);
  assert.equal(pq.find((q) => q.id === 's3tw-p4').answer, 2 * 4 + 5);
  assert.equal(aq.find((q) => q.id === 's3tw-a1').answer, 55 - 8);
  assert.equal(aq.find((q) => q.id === 's3tw-a2').answer, (55 - 8) * 5);

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('6 l/phút') && hookSvg.includes('6 L/min') && hookSvg.includes('250 ml'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('55 lít') && applySvg.includes('8 lít'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-home-hygiene'));
  assert.ok(linked.includes('m3-measure'));
});

test('s3-tap-water: widget runs in fake DOM, no decimals (W1), Rule 44 font size, hides answers, ticks all 4 tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const svg = findAll(host, (n) => n.tagName === 'svg')[0];
  const vbW = Number(svg.attrs.viewBox.split(/\s+/)[2]);
  const minFont = (14 * vbW) / 340;
  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 6);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= minFont, 'Rule 44: font-size >= ' + minFont));

  const readout = findAll(host, (n) => n.className === 's3tw-card')[0];
  assert.ok(!/0[.,]5/.test(readout.textContent), 'W1: no decimal 0.5/0,5 in Grade 3 readout');
  assert.ok(!readout.textContent.includes('94 lít'), 'must not leak 94 L before check-saved');

  // Test 1 person 3 days = 1500 ml -> "1 lít 500 ml" (no "1,5" or "1.5")
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-days'] === '3')[0].click();
  assert.ok(readout.textContent.includes('1 lít 500 ml') && !/1[.,]5/.test(readout.textContent), 'W1: 1500 ml shown as 1 lít 500 ml');
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-days'] === '1')[0].click();

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-people'] === '4')[0].click();
  assert.ok(!readout.textContent.includes('2 lít'), 'must hide 2 L at 4 people before check-day');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-way'] === 'tap')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '2')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === '94')[0].click();

  assert.equal(done['try-way'], true);
  assert.equal(done['try-family'], true);
  assert.equal(done['check-day'], true);
  assert.equal(done['check-saved'], true);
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

test(ID + ': version 2, every figure passes rule 91', () => {
  assert.equal(lesson.version, 2);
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

test(ID + ': widget drawing passes rule 91 in every state; water is blue and to one scale', () => {
  const { host, drawn, press } = widgetHost();
  const levels = {};
  ['cup', 'tap'].forEach((w) => [1, 2, 4].forEach((p) => [1, 3, 7].forEach((d) => {
    press((b) => b.attrs['data-way'] === w); press((b) => b.attrs['data-people'] === String(p)); press((b) => b.attrs['data-days'] === String(d));
    const svg = drawn();
    checkSvg(svg, w + p + d);
    const water = svg.match(/height="([\d.]+)" rx="[\d.]+" fill="#7dd3fc"/);
    assert.ok(water, 'blue water');
    levels[w + p + d] = Number(water[1]);
    assert.ok(Math.abs(levels[w + p + d] - Math.min(1, m.family(w, p, d).litres / m.bucketL) * 160) <= 0.05, w + p + d + ' level to scale');
    assert.ok(!/1 people|1 days|day\(s\)/.test(host.textContent), 'English singular');
    assert.ok(!/\d{4,} ml/.test(host.textContent), 'thousands are spaced');
  })));
  assert.ok(levels.cup11 < levels.cup41, '500 ml is drawn lower than 2 litres');
  assert.equal(m.fmtMl(24000), '24 000');
  assert.equal(m.fmtMl(500), '500');
});

test(ID + ': figures carry the numbers in either language and hide the answers', () => {
  const s = lesson.steps, p1 = s.practice.questions[0].figure.svg, table = s.apply.figure.svg;
  assert.match(seen(s.hook.figure.svg, 'vi'), /2 phút \| 6 l\/phút.*250 ml/);
  assert.match(seen(s.hook.figure.svg, 'en'), /2 min \| 6 L\/min.*250 ml/);
  assert.ok(!/12/.test(seen(s.hook.figure.svg, 'vi')), 'hook answer');
  assert.match(seen(p1, 'vi'), /6 lít \| = \? ml/);
  assert.match(seen(p1, 'en'), /6 L \| = \? ml/);
  assert.match(seen(table, 'vi'), /55 lít\/buổi.*8 lít\/buổi/);
  assert.match(seen(table, 'en'), /55 L each time.*8 L each time/);
  assert.ok(!/47/.test(seen(table, 'vi') + seen(table, 'en')), 'a1 answer');
  const a2 = s.apply.questions.find((q) => q.id === 's3tw-a2');
  assert.ok(!/47/.test(a2.prompt.vi + a2.prompt.en), 'a2 must not print the answer of a1');
});

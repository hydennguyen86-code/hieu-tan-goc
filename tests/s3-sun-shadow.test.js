'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-sun-shadow';
const W = ID + '/sun-dial';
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

test('s3-sun-shadow: pure model sunSide, shadowSide, shadowLength and check', () => {
  assert.equal(m.sunSide(7), 'east');
  assert.equal(m.sunSide(12), 'overhead');
  assert.equal(m.sunSide(15), 'west');
  assert.equal(m.shadowSide(7), 'west');
  assert.equal(m.shadowSide(12), 'short');
  assert.equal(m.shadowSide(17), 'east');
  assert.equal(m.shadowLength(7), 150);
  assert.equal(m.shadowLength(9), 80);
  assert.equal(m.shadowLength(12), 20);
  assert.equal(m.shadowLength(17), 160);
  assert.equal(m.check({ kind: 'direction', hour: 15 }, 'east').ok, true);
  assert.equal(m.check({ kind: 'diff', h1: 7, h2: 9 }, 70).ok, true);
});

test('s3-sun-shadow: independently recompute every numeric answer and figure numbers', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3ss-p2').answer, 150 - 80);
  const p5 = pq.find((q) => q.id === 's3ss-p5');
  const [h12, h17] = [...p5.prompt.vi.matchAll(/(\d+) cm/g)].map((x) => +x[1]);
  assert.deepEqual([h12, h17], [3, 24]);
  assert.equal(p5.answer, 24 / 3);
  assert.deepEqual(Array.from(p5.commonErrors, (e) => e.value), [24 - 3, 24 + 3]);
  assert.equal(aq.find((q) => q.id === 's3ss-a1').answer, 12 - 9);
  assert.equal(aq.find((q) => q.id === 's3ss-a2').answer, 80 - 20);

  const barSvg = lesson.steps.why.blocks.find((b) => b.type === 'chain').items[1].svg;
  assert.ok(barSvg.includes('150 cm') && barSvg.includes('80 cm') && barSvg.includes('20 cm') && barSvg.includes('85 cm'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('data-hour="9"') && applySvg.includes('data-hour="12"'));
  assert.ok(applySvg.includes('80 cm') && applySvg.includes('20 cm'));

  const warn = lesson.steps.why.blocks.find((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn && /không bao giờ nhìn thẳng vào Mặt Trời/i.test(warn.text.vi));
});

test('s3-sun-shadow: widget runs in fake DOM and ticks all 4 explore tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-hour'] === '9')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-hour'] === '12')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-hour'] === '15')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-dir'] === 'east')[0].click();

  assert.equal(done['pick-morning'], true);
  assert.equal(done['pick-noon'], true);
  assert.equal(done['pick-afternoon'], true);
  assert.equal(done['check-dir'], true);
});

const allQs = () => [...lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
const byId = (id) => allQs().find((q) => q.id === id);
const right = (q) => Array.from(q.options.filter((o) => o.correct), (o) => o.text.vi);

test('s3-sun-shadow: every direction answer follows from the Sun side by computation', () => {
  // clockwise from north; the shadow is opposite the Sun, the right hand is 90 degrees clockwise from the face
  const DEG = { 'bắc': 0, 'đông': 90, 'nam': 180, 'tây': 270 };
  const VI = { east: 'đông', west: 'tây' };
  const shadowDeg = (h) => (DEG[VI[m.sunSide(h)]] + 180) % 360;
  for (const h of [7, 9, 15, 16, 17]) assert.equal(DEG[VI[m.shadowSide(h)]], shadowDeg(h), 'widget shadow at ' + h);

  const p1 = byId('s3ss-p1');
  assert.match(p1.prompt.vi, /4 giờ chiều.*trước mặt/);
  const where = { 0: 'trước mặt', 90: 'tay phải', 180: 'sau lưng', 270: 'tay trái' };
  p1.options.forEach((o) => {
    const face = DEG[o.text.vi.replace('Phía ', '')];
    const side = where[(shadowDeg(16) - face + 360) % 360];
    assert.equal(!!o.correct, side === 'trước mặt', o.text.vi);
    assert.ok(o.feedback.vi.includes(side), o.text.vi + ': shadow is at ' + side);
  });
  assert.deepEqual(right(p1), ['Phía đông']);
  assert.doesNotMatch(p1.figure.svg + p1.figure.alt.vi, /[Tt]ây|[Đđ]ông|West|East/, 'the figure must not show the Sun or shadow side');

  const a3 = byId('s3ss-a3');
  assert.match(a3.prompt.vi, /^9 giờ sáng.*từ bắc xuống nam/);
  assert.deepEqual(right(a3), ['Bên phía ' + Object.keys(DEG).find((k) => DEG[k] === shadowDeg(9))]);
});

test('s3-sun-shadow: chart, order and wording answers have exactly one solution', () => {
  const chart = lesson.steps.why.blocks.find((b) => b.type === 'chain').items[1].svg;
  const rows = [...chart.matchAll(/>(\d+):00<[\s\S]*?width="(\d+)"[\s\S]*?>(\d+) cm</g)].map((r) => ({ h: +r[1], px: +r[2], cm: +r[3] }));
  assert.equal(rows.length, 4);
  rows.forEach((r) => { assert.equal(r.cm, m.shadowLength(r.h)); assert.equal(r.px, r.cm * 1.2, 'bar to scale'); });
  const c1 = byId('s3ss-c1');
  assert.match(c1.prompt.vi, /Que cao 100 cm.*dài hơn que/);
  c1.options.forEach((o) => {
    const h = +o.text.vi.match(/(\d+) giờ/)[1], row = rows.find((r) => r.h === h);
    assert.doesNotMatch(o.text.vi + o.text.en, /cm/, 'the child reads the length from the chart');
    assert.equal(!!o.correct, row.cm > 100);
    assert.ok(o.feedback.vi.includes(row.cm + ' cm'));
  });
  assert.equal(right(c1).length, 1);

  const items = Array.from(byId('s3ss-p4').items, (i) => i.text.vi), cm = items.map((t) => +t.match(/(\d+) cm/)[1]);
  items.forEach((t) => assert.doesNotMatch(t, /giờ|sáng|trưa|chiều/, 'no time on the cards'));
  assert.deepEqual(items.map((t) => (/tây/.test(t) ? 'W' : /đông/.test(t) ? 'E' : '-')), ['W', 'W', '-', 'E']);
  assert.ok(cm[0] > cm[1] && cm[1] > cm[2] && cm[3] > cm[2]);
  assert.equal(Math.min(...cm), cm[2]);

  assert.deepEqual(right(byId('s3ss-c2')), ['Đo bóng nhiều giờ rồi so số đo']);
  assert.deepEqual(right(byId('s3ss-p3')), ['Qua trưa, bóng lại dài dần ra']);
  assert.deepEqual(right(byId('s3ss-p6')), ['Mờ hoặc không thấy bóng']);
  allQs().filter((q) => q.options).forEach((q) => assert.equal(q.options.findIndex((o) => o.correct), 0, q.id));
  assert.doesNotMatch(byId('s3ss-a2').prompt.vi + byId('s3ss-a2').prompt.en, /\b3\b/, 'a2 must not give the answer of a1');
});

test('s3-sun-shadow: clock hands point at the right time and never cover a number', () => {
  const clocks = (svg) => [...svg.matchAll(/<line class="hand-min" data-min="(\d+)" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*\/><line class="hand-hour" data-hour="(\d+)" x1="[\d.]+" y1="[\d.]+" x2="([\d.]+)" y2="([\d.]+)"/g)]
    .map((r) => r.slice(1).map(Number));
  const check = (svg, times) => {
    const found = clocks(svg);
    assert.equal(found.length, times.length);
    const nums = [...svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>(12|3|6|9)</g)].map((n) => [+n[1], +n[2] - 8]);
    assert.equal(nums.length, 4 * times.length);
    found.forEach(([min, cx, cy, mx, my, , hx, hy], i) => {
      const deg = (x, y) => (Math.atan2(x - cx, cy - y) * 180 / Math.PI + 360) % 360;
      assert.equal(min, 0);
      const off = (a, b) => Math.min((a - b + 360) % 360, (b - a + 360) % 360);
      assert.ok(off(deg(mx, my), 0) < 0.5, 'minute hand at 12');
      assert.ok(off(deg(hx, hy), (times[i] % 12) * 30) < 0.5, 'hour hand at ' + times[i]);
      assert.ok(Math.hypot(hx - cx, hy - cy) < 0.7 * Math.hypot(mx - cx, my - cy), 'hour hand is clearly shorter');
      [[mx, my], [hx, hy]].forEach(([x, y]) => nums.forEach((n) => assert.ok(Math.hypot(x - n[0], y - n[1]) >= 11, 'hand touches a number')));
    });
  };
  check(byId('s3ss-p1').figure.svg, [4]);
  check(lesson.steps.apply.figure.svg, [9, 12]);
});

/* ================= Luật 91: VI >= 22, EN >= 18, khung rộng <= 400, chữ cách mép ô >= 8 theo text-anchor (cộng dồn <g transform>), giãn dòng VI/EN >= 1,1 ================= */
function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': "&amp;amp;" is printed as "&amp;"');
  const attr = (tag, k) => { const m = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {   // translate / scale / rotate, theo thứ tự viết
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [];
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a));
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;   // khung xoay không phải khung chữ
      const p = at(m, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(m, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a));
      const k = Math.hypot(m[0], m[1]), fs = numOf(a, 'font-size', 18), isEn = /\bclass="[^"]*\ben\b/.test(a);
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = numOf(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y += numOf(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, numOf(s.a, 'x', numOf(a, 'x', 0)), y);
        texts.push({ txt, x: p[0], y: p[1], fs: fs * k, isEn, bi: top.bi, anchor: attr(a, 'text-anchor') || 'start' });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);   // chỉ bỏ nền phủ hết khung
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && !t.isEn), ens = texts.filter((t) => t.bi === id && t.isEn);
    if (!vis.length || !ens.length) continue;
    const v = vis[vis.length - 1], e = ens[0];
    if (Math.abs(v.x - e.x) < 40) assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ' VI/EN gap ' + (e.y - v.y) + ' < 1.1 x ' + v.fs + ' "' + e.txt + '"');
  }
  texts.forEach(({ txt, x, y, fs, anchor, isEn }) => {
    assert.ok(fs >= (isEn ? 18 : 22) - 1e-6, where + ' font-size ' + fs + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 8 - 0.05 && right <= box.x + box.w - 8 + 0.05,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    }
  });
}

test('s3-sun-shadow: Rule 91 SVG text (VI >= 22, EN >= 18, inside its box, VI/EN gap >= 1.1) + 8 negative cases', () => {
  assert.equal(lesson.version, 2);
  assert.doesNotMatch(lesson.steps.hook.figure.svg, /Tây \(bóng\)|West \(shadow\)/, 'hook must not spoil shadow direction');
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') figs.push([trail, v.svg]);
    Object.keys(v).forEach((k) => walk(v[k], trail + '.' + k));
  })(lesson, 'lesson');
  assert.equal(figs.length, 10);
  figs.forEach(([trail, s]) => checkSvgTextBounds(s, trail));

  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (en, dy) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="22">Bóng nắng</text><text class="en" x="100" y="' + (40 + dy) + '" text-anchor="middle" font-size="' + en + '">Shadow</text></g>';
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="70"/><g transform="translate(100 10)">' + pair(18, 25) + '</g>'), 'pos');
  assert.throws(() => checkSvgTextBounds(svg(400, '<text x="200" y="50" text-anchor="middle" font-size="24">' + 'A'.repeat(36) + '</text>'), 'neg-overflow'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(480, '<text x="240" y="50" text-anchor="middle" font-size="22">OK</text>'), 'neg-vb'), /width 480/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<text x="30" y="56" text-anchor="middle" font-size="22">Lệch mép</text>'), 'neg-offcentre-canvas'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<rect x="20" y="20" width="180" height="60"/><text x="150" y="56" text-anchor="middle" font-size="22">Lệch mép</text>'), 'neg-offcentre-box'), /box overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, pair(14, 25)), 'neg-en-14'), /font-size 14/);
  assert.throws(() => checkSvgTextBounds(svg(400, pair(18, 23)), 'neg-gap'), /gap 23/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="22">Bóng</text></g></g>'), 'neg-nested-g'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<text x="200" y="56" text-anchor="middle" font-size="22">A &amp;amp; B</text>'), 'neg-amp'), /amp/);
});

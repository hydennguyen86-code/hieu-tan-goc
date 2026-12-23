'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-plant-needs';
const W = ID + '/bean-pots';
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

test('s3-plant-needs: pure model heightAt, grew, fairTest and check', () => {
  assert.equal(m.heightAt('A', 3), 4);
  assert.equal(m.heightAt('A', 9), 19);
  assert.equal(m.heightAt('B', 9), 5);
  assert.equal(m.heightAt('C', 9), 22);
  assert.equal(m.heightAt('D', 9), 12);
  assert.equal(m.grew('A', 3, 9), 15);
  assert.equal(m.grew('B', 3, 9), 3);
  assert.equal(m.grew('C', 3, 9), 17);
  assert.equal(m.grew('D', 3, 9), 8);
  assert.equal(m.fairTest(1), true);
  assert.equal(m.fairTest(2), false);
  assert.equal(m.check({ kind: 'grew', pot: 'A', d1: 3, d2: 9 }, 15), true);
  assert.equal(m.check({ kind: 'grew', pot: 'A', d1: 3, d2: 9 }, 23), false);
  assert.equal(m.check({ kind: 'fair', changes: 1 }, true), true);
});

test('s3-plant-needs: recompute numeric answers, figure numbers and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3pn-p2').answer, 16 - 3);
  assert.equal(pq.find((q) => q.id === 's3pn-p4').answer, m.heightAt('C', 6) - m.heightAt('D', 6));
  assert.equal(aq.find((q) => q.id === 's3pn-a1').answer, 18 - 7);

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('19 cm') && hookSvg.includes('22 cm'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('18 cm') && applySvg.includes('7 cm') && applySvg.includes('13 cm'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-plant-parts'));
  assert.ok(linked.includes('m3-data-tables'));
});

test('s3-plant-needs: widget runs in fake DOM, SVG font-size >= 18, ticks all 4 explore tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 4);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, 'widget font-size >= 18'));
  const readout = findAll(host, (n) => n.className === 's3pn-card')[0];
  assert.ok(!readout.textContent.includes('15 cm'), 'must not leak 15 cm before solving check-grow');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-pot'] === 'A')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-pot'] === 'C')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '15')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === 'one')[0].click();

  assert.equal(done['try-pot-a'], true);
  assert.equal(done['try-pot-c'], true);
  assert.equal(done['check-grow'], true);
  assert.equal(done['check-fair'], true);

  /* after solving, the readout shows the growth only for Pot A on Day 9 */
  const press = (k, v) => findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs[k] === v)[0].click();
  for (const p of ['A', 'B', 'C', 'D']) for (const d of ['3', '6', '9']) {
    press('data-pot', p); press('data-day', d);
    assert.equal(/tăng \d+ cm/.test(readout.textContent), p === 'A' && d === '9', 'growth shown for ' + p + d);
  }
});

function* entries(value, trail = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [trail, value];
  for (const [k, child] of Object.entries(value)) yield* entries(child, `${trail}.${k}`);
}

function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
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
  texts.forEach(({ txt, x, y, fs, anchor }) => {
    assert.ok(fs >= 18 - 1e-6, where + ' font-size ' + fs + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 2 && right <= box.x + box.w - 2,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    }
  });
}

test('s3-plant-needs: version === 2 and Rule 91 SVG fit/font/spacing check (+ negative cases)', () => {
  assert.equal(lesson.version, 2);
  let n = 0;
  for (const [trail, e] of entries(lesson)) {
    if (typeof e.svg !== 'string') continue;
    n++;
    checkSvgTextBounds(e.svg, trail);
    for (const x of e.svg.matchAll(/<text(?! class="en")[^>]*font-size="([\d.]+)"/g)) assert.ok(Number(x[1]) >= 22, trail + ': VI and number font-size ' + x[1] + ' < 22');
  }
  assert.equal(n, 10, 'all 10 figures measured');
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (y2, fsEn) => '<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="22">Nắng</text><text class="en" x="200" y="' + y2 + '" text-anchor="middle" font-size="' + fsEn + '">Sun</text></g>';
  checkSvgTextBounds(svg(400, '<rect x="100" y="10" width="200" height="80"/>' + pair(65, 18)), 'pos');
  assert.throws(() => checkSvgTextBounds(svg(400, '<text x="200" y="50" text-anchor="middle" font-size="22">A very long centered label that overflows 400px easily</text>'), 'neg-overflow'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<rect x="20" y="20" width="180" height="60" rx="8"/><text x="150" y="56" text-anchor="middle" font-size="22">Chữ lệch phải</text>'), 'neg-offcentre'), /box overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<text x="30" y="56" text-anchor="middle" font-size="22">Tràn mép</text>'), 'neg-left'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="22">Chậu đậu</text></g></g>'), 'neg-nested-g'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, pair(63, 18)), 'neg-gap'), /gap/);
  assert.throws(() => checkSvgTextBounds(svg(400, pair(65, 14)), 'neg-en-14'), /font-size 14/);
  assert.throws(() => checkSvgTextBounds(svg(500, '<text x="250" y="50" text-anchor="middle" font-size="22">Wide</text>'), 'neg-wide'), /width 500/);
});

test('s3-plant-needs: tables match the model, and nothing before c1, c2, p1 gives the answer away', () => {
  const nums = (svg) => [...svg.matchAll(/>(\d+)<\/text>/g)].map((x) => Number(x[1]));
  const rows = (pots) => pots.flatMap((p) => m.DAYS.map((d) => m.heightAt(p, d)));
  const chain = lesson.steps.why.blocks.find((b) => b.type === 'chain');
  assert.deepEqual(nums(chain.items[1].svg), rows(['A', 'B', 'C', 'D']));
  const p1 = lesson.steps.practice.questions[0];
  assert.deepEqual(nums(p1.figure.svg), rows(['A', 'D']));
  assert.ok(m.grew('A', 6, 9) > m.grew('A', 3, 6));
  assert.equal(p1.options.find((o) => o.correct).text.en, 'From Day 6 to Day 9');
  p1.options.forEach((o) => assert.doesNotMatch(o.text.vi + o.text.en, /cm/));
  assert.doesNotMatch(chain.items[0].svg + chain.items[0].alt.vi + chain.items[0].alt.en, /A (&amp;|và|and) C/);
  const grown = ['A', 'B', 'C', 'D'].map((p) => m.grew(p, 3, 9));
  assert.equal(Math.min(...grown), m.grew('B', 3, 9));
  assert.match(m.POTS.B.label.vi, /Thiếu nước/);
});

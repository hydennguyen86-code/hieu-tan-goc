'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load } = require('./helpers');

const ID = 'c7-npk-label';
const W = ID + '/npk-bag';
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

test('c7-npk-label: version bumped to 2', () => {
  assert.equal(lesson.version, 2);
});

test('c7-npk-label: pure model kgOf, compare and check', () => {
  assert.equal(m.kgOf(16, 50), 8);
  assert.equal(m.kgOf(20, 25), 5);
  assert.equal(m.kgOf(5, 50), 2.5);
  assert.equal(m.compare('16-16-8', '15-5-20', 'P'), 11);
  assert.equal(m.check({ label: '16-16-8', part: 'N', bagKg: 50 }, 8), true);
  assert.equal(m.check({ label: '16-16-8', part: 'N', bagKg: 50 }, 16), false);
  assert.equal(m.check({ label: '15-5-20', part: 'K', bagKg: 25 }, 5), true);
  assert.equal(m.check({ label: '15-5-20', part: 'K', bagKg: 25 }, 20), false);
});

test('c7-npk-label: recompute numeric answers, figure numbers and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'c7npk-p2').answer, m.kgOf(20, 45));
  assert.equal(pq.find((q) => q.id === 'c7npk-p4').answer, (6 * 100) / 15);
  assert.equal(aq.find((q) => q.id === 'c7npk-a1').answer, 14 - m.kgOf(8, 50));
  assert.deepEqual(Array.from(aq.find((q) => q.id === 'c7npk-a1').commonErrors, (e) => e.value), [m.kgOf(8, 50), 14 - 8]);
  assert.match(aq.find((q) => q.id === 'c7npk-a1').prompt.vi, /14 kg K₂O.*50 kg Loại A \(16-16-8\)/);
  assert.equal(aq.find((q) => q.id === 'c7npk-a2').answer, m.kgOf(16, 50) - m.kgOf(5, 50));

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('16 - 16 - 8') && hookSvg.includes('50 kg'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('16-16-8') && applySvg.includes('15-5-20'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('c7-elements'));
  assert.ok(linked.includes('m7-proportion'));
});

test('c7-npk-label: widget meets Rule 44/45/46, hides 8 kg & 5 kg before solve, ticks all 4 tasks', () => {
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
  assert.ok(texts.length >= 5);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= minFont, `font ${t.attrs['font-size']} >= ${minFont.toFixed(1)}`));

  // Rule 45: stacked bar segment widths match 16%, 16%, 8% of 320 px
  const segs = findAll(host, (n) => n.tagName === 'rect' && n.attrs.role === 'button');
  assert.equal(segs.length, 3);
  assert.equal(Number(segs[0].attrs.width), 16 * 3.2);
  assert.equal(Number(segs[1].attrs.width), 16 * 3.2);
  assert.equal(Number(segs[2].attrs.width), 8 * 3.2);

  // Rule 46: keyboard Enter on SVG segment displays role
  segs.forEach((s) => {
    assert.equal(s.attrs.tabindex, '0');
    assert.ok(s.attrs['aria-label'] && s.attrs['aria-label'].includes('/'));
  });
  const readout = findAll(host, (n) => n.className === 'c7npk-card')[0];
  assert.ok(!readout.textContent.includes('8 kg'), 'must hide 8 kg before solve');
  segs[0].keydown('Enter');
  assert.ok(readout.textContent.includes('Nitrogen'));

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-label'] === '20-20-15')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-kg'] === '25')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '8')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === '5')[0].click();

  assert.equal(done['try-label'], true);
  assert.equal(done['try-bag'], true);
  assert.equal(done['check-n'], true);
  assert.equal(done['check-k'], true);
});

test('c7-npk-label: 16-16-8 alone cannot tell what the other 60% is; P, K are equivalents; no counterfeit or filler claims', () => {
  const src = JSON.stringify(lesson);
  ['chất mang', 'chất độn,', 'hàng giả', 'fake', 'counterfeit', 'phụ gia tạo hạt', 'Carriers, moisture', 'filler;', 'it is carrier']
    .forEach((bad) => assert.ok(!src.includes(bad), 'no stated-as-fact claim about the rest of the bag: ' + bad));
  const c2 = lesson.steps.why.blocks.find((b) => b.question && b.question.id === 'c7npk-c2').question;
  const c2ok = c2.options.filter((o) => o.correct);
  assert.equal(c2ok.length, 1);
  assert.match(c2.prompt.vi, /10-20-10 \(giả sử\) có 20% là P₂O₅.*nguyên tố P/);
  assert.match(c2ok[0].text.vi, /^Ít hơn 20%, vì P₂O₅ có cả oxygen$/);
  const pShare = 20 * (2 * 31) / (2 * 31 + 5 * 16);   // P₂O₅ = 142 amu, trong đó P = 62
  assert.equal(pShare.toFixed(1), '8.7');
  assert.match(c2.explain.vi, /8,7% nguyên tố P/);
  assert.match(c2.explain.en, /8\.7% elemental P/);
  assert.match(c2.explain.vi, /P₂O₅ quy đổi/);
  assert.match(c2.explain.vi, /K₂O quy đổi/);
  const p3 = lesson.steps.practice.questions.find((q) => q.id === 'c7npk-p3');
  assert.equal(p3.prompt.vi, 'Nam cộng ba số trên nhãn 16-16-8 được 40%, rồi nói: “Bao này bị thiếu 60%.” Nam sai ở đâu?');
  const p3ok = p3.options.filter((o) => o.correct);
  assert.equal(p3ok.length, 1);
  assert.match(p3ok[0].text.vi, /không đủ thông tin/);
  assert.match(p3.explain.vi, /không đủ thông tin/);
  const r3 = lesson.steps.review.cards.find((c) => c.id === 'c7npk-r3');
  assert.match(r3.back.vi, /Không đủ thông tin/);
  // the % reading and the 5.5 kg P2O5 (equivalent) example stay
  const a2 = lesson.steps.apply.questions.find((q) => q.id === 'c7npk-a2');
  assert.equal(a2.answer, 0.16 * 50 - 0.05 * 50);
  assert.match(a2.prompt.vi, /quy đổi theo P₂O₅/);
});

test('c7-npk-label: hints and wrong-answer feedback never print the answer; the hook leaves 8 kg for the widget', () => {
  const qs = [].concat(lesson.steps.practice.questions, lesson.steps.apply.questions).filter((q) => q.type === 'numeric');
  assert.deepEqual(Array.from(qs, (q) => q.id), ['c7npk-p2', 'c7npk-p4', 'c7npk-a1', 'c7npk-a2']);
  qs.forEach((q) => {
    const a = { vi: String(q.answer).replace('.', ','), en: String(q.answer) };
    [q.prompt, q.wrongFeedback].concat(Array.from(q.commonErrors, (e) => e.feedback)).forEach((t) => ['vi', 'en'].forEach((l) =>
      assert.doesNotMatch(t[l], new RegExp('(^|[^\\d.,])' + a[l].replace('.', '\\.') + '(?![\\d%]|[.,]\\d)'), q.id + ' ' + l + ': ' + t[l])));
    q.commonErrors.forEach((e) => assert.ok(Math.abs(e.value - q.answer) > q.tolerance, q.id + ' trap ' + e.value));
  });
  const hook = lesson.steps.hook;
  assert.doesNotMatch(JSON.stringify([hook.options, hook.reveal, hook.figure.svg]), /(^|\D)8 kg/);
  // c1: 46-0-0 is not one of the widget's labels
  const c1 = lesson.steps.why.blocks.find((b) => b.question && b.question.id === 'c7npk-c1').question;
  assert.match(c1.prompt.vi, /46-0-0/);
  assert.ok(!('46-0-0' in m.labels));
});

function allSvgStrings() {
  const out = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') out.push([p, o.svg]);
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(lesson.steps, 'steps');
  // no figure of this lesson sits under a photo or in a generated block, so the walk above sees them all
  assert.doesNotMatch(fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), /<anh-ai>|<hinh-tro-choi>/);
  return out;
}
/* Luật 91: đo chữ của MỌI svg trong bài (kể cả hình nằm dưới ảnh): hệ số rộng 0,55, mép trong 2..W-2, trong khung cách viền 6,
 * dòng cuối không tràn đáy, <tspan>, <g transform> lồng nhau (dịch, co, xoay), khoảng dòng VI/EN. */
const VI_MIN = 22;
function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': &amp;amp; hiện thành chữ &amp;');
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
  texts.forEach(({ txt, x, y, fs, anchor, isEn }) => {
    const min = isEn && W === 400 ? 18 : W < 400 ? 28 : VI_MIN;   // EN >= 18 ở khung 400; mọi chữ trong ô 200 >= 28
    assert.ok(fs >= min - 1e-6, where + ' font-size ' + fs + ' < ' + min + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    assert.ok(y - 0.8 * fs >= 2 && y + 0.25 * fs <= +vb[2] - 2, where + ' canvas overflow (vertical) "' + txt + '" y=' + y.toFixed(1) + ' H=' + vb[2]);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 6 && right <= box.x + box.w - 6,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
      assert.ok(y + 0.25 * fs <= box.y + box.h - 2, where + ' box bottom "' + txt + '" y=' + y.toFixed(1) + ' in box to ' + (box.y + box.h));
    }
  });
}

test('c7-npk-label: rule 91, every svg string (also those under a photo) keeps its text inside the picture and its box', () => {
  const all = allSvgStrings();
  assert.ok(all.length >= 10, 'found ' + all.length);
  all.forEach(([where, svg]) => checkSvgTextBounds(svg, where));
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="22">Rừng</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Forest</text></g>';
  // nhãn hợp lệ phải qua, để biết các ca dưới trượt đúng vì lỗi đã cài
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgTextBounds(svg(w, inner), 'neg'), re);
  bad(400, '<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="22">Chuỗi chữ rất dài</text>', /box overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="190" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /box overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="22">Tràn mép</text>', /canvas overflow/);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="22">Rừng xanh</text></g></g>', /canvas overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="130" y="78" text-anchor="middle" font-size="22">Chạm đáy</text>', /box bottom/);
  bad(400, '<text x="200" y="117" text-anchor="middle" font-size="22">Chạm đáy</text>', /vertical/);
  bad(400, pair(17, 65), /font-size 17 < 18/);
  bad(400, pair(18, 63), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="22">Rừng</text></g>', /font-size 11 < 22/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="22">Rừng</text>', /font-size 22 < 28/);
  bad(480, '<text x="200" y="56" text-anchor="middle" font-size="22">Rừng</text>', /width 480/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="22">Cơm &amp;amp; rau</text>', /amp/);
  bad(400, '<text x="6" y="56" text-anchor="end" font-size="22">Rừng</text>', /canvas overflow/);
  bad(400, '<g transform="translate(-60 0)"><text x="100" y="56" text-anchor="middle" font-size="22"><tspan x="70">Rừng xanh</tspan></text></g>', /canvas overflow/);
  bad(400, '<text x="200" y="80" text-anchor="middle" font-size="22"><tspan x="200">Rừng</tspan><tspan x="200" dy="36">Biển</tspan></text>', /vertical/);
});

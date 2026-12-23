'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-eye-care';
const W = ID + '/eye-desk';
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

test('s3-eye-care: pure model checks distanceOk, breaksNeeded, check', () => {
  assert.equal(m.distanceOk(15), false);
  assert.equal(m.distanceOk(25), true);
  assert.equal(m.distanceOk(28), true);
  assert.equal(m.distanceOk(30), true);
  assert.equal(m.distanceOk(42), true);
  assert.equal(m.breaksNeeded(40, 20), 1);
  assert.equal(m.breaksNeeded(60, 20), 2);
  assert.equal(m.breaksNeeded(80, 20), 3);
  assert.equal(m.check('check-dist', 28), true);
  assert.equal(m.check('check-dist', 42), true);
  assert.equal(m.check('check-dist', 15), false);
  assert.equal(m.check('check-lamp', 'left'), true);
  assert.equal(m.check('check-lamp', 'glare'), false);
});

test('s3-eye-care: widget is accessible, proportional, tasks independent', () => {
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
  const distBtns = findAll(svg, (n) => n.attrs['data-dist'] != null);
  assert.equal(distBtns.length, 3);
  distBtns.forEach((b) => {
    assert.equal(b.attrs.role, 'button');
    assert.equal(b.attrs.tabindex, '0');
    assert.ok(b.attrs['aria-label']);
  });
  findAll(svg, (n) => n.tagName === 'text').forEach((t) => {
    assert.ok(Number(t.attrs['font-size']) >= (t.attrs.class === 'en' ? 18 : 22));
  });

  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  assert.ok(readout.textContent.includes('Cự li đã chọn: ?'));
  assert.ok(readout.textContent.includes('Đèn bàn đã chọn: ?'));

  // Solve lamp task FIRST: must NOT leak distance task answer (Rule 53)
  const lampBtns = findAll(host, (n) => n.attrs['data-lamp'] === 'left');
  lampBtns[0].click();
  assert.equal(done['check-lamp'], true);
  assert.ok(readout.textContent.includes('Cự li đã chọn: ?'));

  // Now solve distance task (28 cm or 42 cm both safe — Rule 60)
  distBtns.find((b) => b.attrs['data-dist'] === '28').click();
  assert.equal(done['check-dist'], true);
  assert.ok(readout.textContent.includes('Cự li đã chọn: Đạt'));
});

test('s3-eye-care: Grade-3 constraints (Rule 43), proportional why bars (Rule 42/57), links', () => {
  const raw = JSON.stringify({ summary: lesson.summary, terms: lesson.terms, steps: lesson.steps });
  assert.ok(!/[%≥≤≠]/.test(raw), 'Grade 3 must not use %, >=, <=, !=');
  const textOnly = raw.replace(/<[^>]+>/g, " ");
  assert.ok(!/\d[.,]\d/.test(textOnly), 'Grade 3 must not use decimal numbers');

  const chain = lesson.steps.why.blocks.find((b) => b.type === 'chain');
  const svg1 = chain.items[0].svg;
  const w15 = Number(svg1.match(/width="(\d+)"[^>]*data-bar="15"/)[1]);
  const w28 = Number(svg1.match(/width="(\d+)"[^>]*data-bar="28"/)[1]);
  assert.equal(w15 / 15, 8);
  assert.equal(w28 / 28, 8);

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-nervous'));
  assert.ok(linked.includes('s3-sleep-hours'));
});

test('s3-eye-care: 25 cm is only the lesson\'s mark; c1 asks closest, p4 asks the 7 cm gap', () => {
  assert.equal(m.MARK, 25);
  const raw = JSON.stringify({ summary: lesson.summary, terms: lesson.terms, steps: lesson.steps });
  [/25\s*(–|-|đến|to)\s*30 cm/, /an toàn 25/, /safe 25/i, /khoảng chuẩn/, /safe range/i, /mốc an toàn/, /Bộ Y tế/, /'Safe'/]
    .forEach((re) => assert.ok(!re.test(raw), 'universal-threshold wording still present: ' + re));

  const c1 = lesson.steps.why.blocks.find((b) => b.type === 'check' && b.question.id === 's3ec-c1').question;
  assert.match(c1.prompt.vi, /gần vở nhất/);
  assert.match(c1.prompt.en, /closest/);
  assert.ok(!/lưng/.test(c1.prompt.vi) && !/straight/.test(c1.prompt.en), 'c1 must not infer back posture from distance');
  const cms = c1.options.map((o) => Number(o.text.vi.match(/(\d+) cm/)[1]));
  const right = c1.options.find((o) => o.correct);
  assert.equal(Number(right.text.vi.match(/(\d+) cm/)[1]), Math.min(...cms));
  assert.equal(c1.options.filter((o) => o.correct).length, 1);

  const p4 = lesson.steps.practice.questions.find((q) => q.id === 's3ec-p4');
  assert.equal(p4.answer, 25 - (12 + 6));
  assert.match(p4.prompt.vi, /12 cm.*thêm 6 cm/);
  assert.ok(!/18|(^|\D)7(\D|$)/.test(p4.prompt.vi + p4.prompt.en), 'p4 must not print the middle step or the answer');
  assert.match(p4.prompt.vi, /mốc 25 cm trong bài/);
  assert.match(p4.prompt.en, /lesson\u2019s 25 cm mark/);
  assert.ok(!/an toàn|safe/i.test(p4.prompt.vi + p4.prompt.en + p4.explain.vi + p4.explain.en));

  const chain = lesson.steps.why.blocks.find((b) => b.type === 'chain');
  assert.ok(chain.items[0].svg.includes('data-mark="25"'));
  assert.ok(chain.items[0].svg.includes('x1="236"'), 'mark drawn at 36 + 25 * 8');

  const r1 = lesson.steps.review.cards.find((c) => c.id === 's3ec-r1');
  assert.match(r1.back.vi, /không phải ranh giới an toàn chung/);
});

/* ================= Luật 91: khung rộng <= 400, cỡ chữ, vừa khung và vừa hộp theo text-anchor (cộng dồn <g transform>), giãn dòng VI/EN >= 1,1 ================= */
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
    const min = isEn ? 18 : W < 400 ? 28 : 22;   // EN >= 18; VI >= 22 ở khung 400, >= 28 trong ô 200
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
      assert.ok(left >= box.x + 8 && right <= box.x + box.w - 8,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
      assert.ok(y + 0.25 * fs <= box.y + box.h - 2, where + ' box bottom "' + txt + '" y=' + y.toFixed(1) + ' in box to ' + (box.y + box.h));
    }
  });
}

/** Đổi ngôn ngữ: mọi chữ trong hình là một cặp vi/en trong <g class="bi-svg">, hoặc là số đo / dấu hỏi viết giống nhau ở cả hai thứ tiếng. */
function checkLanguagePairs(svg, where) {
  const pairs = [...svg.matchAll(/<g class="bi-svg"><text\b([^>]*)>([^<]*)<\/text><text\b([^>]*)>([^<]*)<\/text><\/g>/g)];
  pairs.forEach((p) => {
    assert.match(p[1], /\sclass="vi"/, where + ': dòng Việt thiếu class vi');
    assert.match(p[3], /\sclass="en"/, where + ': dòng Anh thiếu class en');
    assert.ok(p[2].trim() && p[4].trim(), where + ': cặp nhãn trống');
    assert.doesNotMatch(p[4], /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i, where + ': dòng Anh có chữ Việt');
  });
  const alone = svg.replace(/<g class="bi-svg"><text\b[^>]*>[^<]*<\/text><text\b[^>]*>[^<]*<\/text><\/g>/g, '');
  [...alone.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].forEach((t) => {
    assert.doesNotMatch(t[1], /\sclass="[^"]*\b(vi|en)\b/, where + ': chữ "' + t[2] + '" có class vi/en mà không có cặp');
    assert.match(t[2], /^(\?|\d+( (cm|mm|m))?)$/, where + ': chữ "' + t[2] + '" không đổi theo ngôn ngữ');
  });
}
/** Các chữ bé thấy trong hình khi chỉ bật một thứ tiếng. */
const seen = (svg, lang) => [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].filter((t) => !new RegExp('\\sclass="' + (lang === 'vi' ? 'en' : 'vi') + '"').test(t[1])).map((t) => t[2]);
function allSvgs(L) {
  const out = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') out.push({ where: p, svg: o.svg });
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '/' + k); });
  })(L, '');
  return out;
}

/** Vẽ cây nút giả của widget thành chuỗi SVG để đo như hình trong bài. */
function toSvg(n) {
  if (n.nodeType === 3) return n.data;
  const { text, ...attrs } = n.attrs;
  return '<' + n.tagName + Object.keys(attrs).map((k) => ' ' + k + '="' + attrs[k] + '"').join('') + '>' + (text || '') + n.children.map(toSvg).join('') + '</' + n.tagName + '>';
}
function widgetStates() {
  const env = load({ lessons: [ID] }), doc = makeDoc(), out = [];
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  [15, 28, 42].forEach((cm) => ['off', 'glare', 'left'].forEach((lamp) => {
    const host = doc.createElement('div');
    env.KL.widgets[W](host, { done() {} });
    findAll(host, (n) => n.attrs['data-dist'] === String(cm))[0].click();
    findAll(host, (n) => n.attrs['data-lamp'] === lamp)[0].click();
    const svg = toSvg(findAll(host, (n) => n.tagName === 'svg')[0]).replace(/<(rect|path|circle|line)\b([^>]*)><\/\1>/g, '<$1$2/>');
    out.push({ where: 'widget ' + cm + ' cm, ' + lamp, svg, cm, lamp });
  }));
  return out;
}

test('s3-eye-care: version 2 và luật 91, đổi ngôn ngữ ở mọi hình của bài', () => {
  assert.equal(lesson.version, 2);
  const svgs = allSvgs(lesson);
  assert.equal(svgs.length, 10);
  svgs.forEach(({ where, svg }) => { checkSvgTextBounds(svg, where); checkLanguagePairs(svg, where); });
});

test('s3-eye-care: 9 trạng thái widget đúng luật 91, đổi được ngôn ngữ, khoảng cách vẽ đúng 6 px cho 1 cm', () => {
  const states = widgetStates();
  assert.equal(states.length, 9);
  states.forEach(({ where, svg, cm, lamp }) => {
    checkSvgTextBounds(svg, where);
    checkLanguagePairs(svg, where);
    assert.ok(seen(svg, 'vi').includes('Mốc 25 cm') && seen(svg, 'en').includes('25 cm mark'), where);
    const mark = +svg.match(/<line x1="([\d.]+)"[^>]*data-mark="25"/)[1], eye = mark - 25 * 6;
    const sight = svg.match(/<path d="M([\d.]+),[\d.]+ H([\d.]+)"[^>]*data-sight="(\d+)"/);
    assert.equal(+sight[3], cm);
    assert.equal(+sight[1], eye + 6, where);
    assert.equal(+sight[2], eye + cm * 6 - 6, where);
    assert.equal(/data-beam="page"/.test(svg), lamp === 'left', where);
    assert.equal(/data-beam="face"/.test(svg), lamp === 'glare', where);
  });
});

test('s3-eye-care: hình của p6 là đồng hồ 7 giờ 10, không chữ; phép tính p6 và a1 khớp mô hình', () => {
  const by = (id) => [...lesson.steps.practice.questions, ...lesson.steps.apply.questions].find((x) => x.id === id);
  const right = (q) => Array.from(q.options.filter((o) => o.correct), (o) => o.text.vi);
  const p6 = by('s3ec-p6'), svg = p6.figure.svg;
  const hand = (k) => {
    const h = svg.match(new RegExp('x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"[^>]*data-hand="' + k + '"')).slice(1).map(Number);
    return (Math.atan2(h[2] - h[0], h[1] - h[3]) * 180 / Math.PI + 360) % 360;
  };
  assert.ok(Math.abs(hand('hour') - (7 * 30 + 10 / 2)) < 0.5);
  assert.ok(Math.abs(hand('minute') - 10 * 6) < 0.5);
  assert.deepEqual(seen(svg, 'vi').map(Number), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  assert.match(p6.prompt.vi, /7 giờ 10 phút, cứ 20 phút/);
  assert.deepEqual(right(p6), ['7 giờ ' + (10 + 20 + 20) + ' phút']);
  assert.equal(by('s3ec-a1').answer, m.breaksNeeded(80, 20));
  // số 80 của a1 phải đọc được trên hình ở từng thứ tiếng
  const apply = lesson.steps.apply.figure.svg;
  assert.ok(seen(apply, 'vi').includes('Minh: 80 phút') && seen(apply, 'en').includes('Minh: 80 min'));
  assert.ok(['15 cm', '28 cm', 'Mốc 25 cm'].every((t) => seen(lesson.steps.why.blocks.find((b) => b.type === 'chain').items[0].svg, 'vi').includes(t)));
});

test('s3-eye-care: hình và gợi ý không nói trước đáp án', () => {
  assert.deepEqual(seen(lesson.steps.hook.figure.svg, 'vi'), ['?']);
  assert.doesNotMatch(JSON.stringify([lesson.terms, lesson.steps.summary]), /báo người lớn|đủ sáng dịu|adult eye check|tell adults/i);
  [...lesson.steps.practice.questions, ...lesson.steps.apply.questions].filter((q) => q.type === 'numeric').forEach((q) => {
    const hints = [q.wrongFeedback, ...q.commonErrors.map((e) => e.feedback)].map((t) => t.vi + ' ' + t.en).join(' ');
    assert.doesNotMatch(hints, new RegExp('(^|\\D)' + q.answer + '(\\D|$)'), q.id);
  });
});

test('s3-eye-care: các phép đo hình bắt được lỗi cài sẵn', () => {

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
  // bộ lọc ngôn ngữ
  checkLanguagePairs(svg(400, pair(18, 65) + '<text x="50" y="50" font-size="22">24 mm</text>'), 'pos');
  assert.throws(() => checkLanguagePairs(svg(400, '<text x="50" y="50" font-size="22">Rừng</text>'), 'neg'), /không đổi theo ngôn ngữ/);
  assert.throws(() => checkLanguagePairs(svg(400, '<text class="vi" x="50" y="50" font-size="22">Rừng</text>'), 'neg'), /không có cặp/);
  assert.throws(() => checkLanguagePairs(svg(400, '<g class="bi-svg"><text x="50" y="50" font-size="22">Rừng</text><text class="en" x="50" y="75" font-size="18">Forest</text></g>'), 'neg'), /thiếu class vi/);
});

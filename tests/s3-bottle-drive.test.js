'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-bottle-drive';
const W = ID + '/bottle-chart';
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

test('s3-bottle-drive: model sums classes, differences, pictograms directly from DATA (Rule 42)', () => {
  assert.equal(m.total('3A'), m.DATA['3A'].reduce((a, b) => a + b, 0));
  assert.equal(m.total('3B'), m.DATA['3B'].reduce((a, b) => a + b, 0));
  assert.equal(m.total('3C'), m.DATA['3C'].reduce((a, b) => a + b, 0));
  assert.equal(m.total('3A'), 160);
  assert.equal(m.total('3B'), 140);
  assert.equal(m.total('3C'), 120);
  assert.equal(m.more('3A', '3C'), 40);
  assert.equal(m.pictogram(50, 10), 5);
  assert.equal(m.check('check-3a', 160), true);
  assert.equal(m.check('check-winner', '3A'), true);
});

test('s3-bottle-drive: widget starts empty, hides total (Rule 31), draws exact tapped bottles (Rule 42), font >= 18', () => {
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
  texts.forEach((t) => {
    assert.ok(Number(t.attrs['font-size']) >= 18, 'widget SVG font-size >= 18');
    assert.ok(!/[%≥≤]/.test(t.textContent), 'no Grade 3 banned symbol in widget SVG');
  });

  const readout = findAll(host, (n) => n.className === 'kl-readout')[0];
  assert.ok(readout.textContent.includes('? chai'), 'initial readout hides class total');
  assert.equal(findAll(host, (n) => n.attrs['data-bottle'] === '1').length, 0, 'starts with 0 icons placed');

  const addT1 = () => findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('+1 hình T1'))[0];
  addT1().click();
  addT1().click();
  addT1().click();
  assert.equal(findAll(host, (n) => n.attrs['data-bottle'] === '1').length, 3, '3 taps draw 3 bottle icons');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('160 chai'))[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes('Lớp 3A')).slice(-1)[0].click();

  assert.equal(done['add-icons'], true);
  assert.equal(done['check-3a'], true);
  assert.equal(done['check-winner'], true);
});

test('s3-bottle-drive: picConnect bottle count matches 5+3+4=12 (Rule 42), numeric answers & links valid', () => {
  const p1Svg = lesson.steps.practice.questions[0].figure.svg;
  const drawn = (p1Svg.match(/data-bottle="1"/g) || []).length;
  assert.equal(drawn, 5 + 3 + 4, 'picConnect must draw exactly 12 bottle icons');

  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['s3bd-p2'].answer, (5 - 3) * 10);
  assert.equal(byId['s3bd-p4'].answer, 175 - (70 + 50));
  assert.match(byId['s3bd-p4'].prompt.vi, /175.*70.*50/);
  assert.equal(byId['s3bd-a1'].answer, 80 / 20);
  assert.equal(byId['s3bd-a2'].answer, 9 * 20);
  assert.equal(byId['s3bd-a2'].answer, 80 + 100, 'two bins hold exactly enough');

  const raw = JSON.stringify({ summary: lesson.summary, terms: lesson.terms, steps: lesson.steps });
  assert.ok(!/[%≥≤]/.test(raw), 'Grade 3 lesson must not contain %, >=, <=');
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-community-action'));
  assert.ok(linked.includes('m3-data-compare'));
});

test('s3-bottle-drive: p4 (other round, 3A 175) and p5 (Explore round, 3A 160) keep consistent data', () => {
  const qs = lesson.steps.practice.questions;
  const p4 = qs.find((q) => q.id === 's3bd-p4');
  const p5 = qs.find((q) => q.id === 's3bd-p5');
  assert.match(p4.prompt.vi, /đợt gom KHÁC/);
  assert.match(p4.prompt.en, /DIFFERENT drive/);
  assert.match(p5.prompt.vi, /Khám phá/);
  assert.match(p5.prompt.vi, /3A gom 160/);
  assert.ok(!/175/.test(p5.prompt.vi + p5.prompt.en), 'p5 must not use the next-month 175 figure');
  const right = p5.options.find((o) => o.correct);
  assert.match(right.text.vi, /^8 hình/);
  assert.equal(m.total('3A') / 20, 8, 'answer comes from the Explore widget data');
  assert.equal(m.pictogram(m.total('3A'), 20), 8);
  assert.equal(m.pictogram(m.total('3A'), 10), 16, 'the old row has 16 icons');
  assert.equal(m.total('3A'), 160);
  assert.equal(m.total('3B'), 140);
  assert.match(p5.explain.vi, /160 : 20 = 8/);
  assert.match(p5.explain.vi, /Trước đây có 16 hình/);
});

const count = (svg, re) => (svg.match(re) || []).length;
const BOTTLE = /data-bottle="1"/g;
const allQs = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
const Q = Object.fromEntries(allQs.map((q) => [q.id, q]));

test('s3-bottle-drive: version 2 and every picture shows the numbers of its text', () => {
  assert.equal(lesson.version, 2);
  const chain = lesson.steps.why.blocks.find((b) => b.type === 'chain').items;
  assert.equal(count(chain[0].svg, BOTTLE), 4, 'picPicto must draw 4 key icons');
  assert.equal(count(chain[0].svg, /fill="#bfdbfe"/g), 10, 'one icon is drawn out as 10 small bottles');
  assert.match(chain[0].svg, /4 × 10 = 40/);
  // the step picture must not show the answer of check c2 (rinsing)
  assert.ok(!/drop|tráng|rửa|rinse/i.test(chain[1].svg + chain[1].alt.vi + chain[1].alt.en));

  const hook = lesson.steps.hook, svg = hook.figure.svg;
  const rows = {};
  [...svg.matchAll(/translate\(\d+ (\d+)\) scale\(1\.35\)/g)].forEach((x) => { rows[x[1]] = (rows[x[1]] || 0) + 1; });
  assert.deepEqual(Object.keys(rows).map(Number).sort((a, b) => a - b).map((y) => rows[y] * 10), [50, 10, 40, 40]);
  assert.match(hook.scenario.vi, /50 chai.*10 chai.*40 chai.*40 chai/);
  const fills = new Set([...svg.matchAll(/fill="([^"]+)"[^>]*data-bottle/g)].map((x) => x[1]));
  assert.equal(fills.size, 1, 'both classes use one colour: no hint about the winner');

  const ap = lesson.steps.apply.figure.svg;
  assert.equal(count(ap, /class="trade"/g), 20, '20 bottles are really drawn');
  assert.match(ap, />80 vỏ chai</); assert.match(ap, />100 vỏ chai</);
  assert.equal(count(lesson.steps.summary.figure.svg, /class="sheet"/g), 4, 'four weeks, four sheets');
  assert.equal(count(lesson.steps.summary.keyPoints[1].svg, /class="sheet"/g), 4);
});

test('s3-bottle-drive: numbers a question needs are in its figure or prompt with only Vietnamese on; answers are not printed', () => {
  const viOnly = (svg) => svg.replace(/<text class="en"[\s\S]*?<\/text>/g, '');
  ['s3bd-p1', 's3bd-p2'].forEach((id) => {
    const svg = Q[id].figure.svg, seen = viOnly(svg);
    assert.match(seen, /1 hình = 10 vỏ chai/, id + ' shows its key');
    ['Tổ 1', 'Tổ 2', 'Tổ 3'].forEach((t) => assert.ok(seen.includes('>' + t + '<'), id + ' ' + t));
    const rows = {};
    [...svg.matchAll(/translate\(\d+ (\d+)\) scale\(1\.45\)/g)].forEach((x) => { rows[x[1]] = (rows[x[1]] || 0) + 1; });
    assert.deepEqual(Object.keys(rows).map(Number).sort((a, b) => a - b).map((y) => rows[y]), [5, 3, 4], id);
    assert.equal(new Set([...svg.matchAll(/fill="([^"]+)"[^>]*data-bottle/g)].map((x) => x[1])).size, 1, 'same colour for every team');
    assert.ok(!/>(12|120|20|2)</.test(seen), id + ' does not print its answer');
  });
  const board = viOnly(lesson.steps.apply.figure.svg);
  ['20 vỏ chai', '1 chậu cây', '80 vỏ chai', '100 vỏ chai', '3K', '3M'].forEach((t) => assert.ok(board.includes('>' + t + '<'), t));
  const words = [...board.matchAll(/<text[^>]*>([^<]*)</g)].map((x) => x[1]).join(' | ');
  assert.ok(!/\b(180|4)\b/.test(words), 'board does not print an answer: ' + words);
  // hints never print the answer
  allQs.filter((q) => q.type === 'numeric').forEach((q) => [q.wrongFeedback].concat(q.commonErrors.map((e) => e.feedback)).forEach((f) => ['vi', 'en'].forEach((l) => {
    assert.ok(!new RegExp('(^|\\D)' + q.answer + '(\\D|$)').test(f[l].replace(/(nhóm|of) 20\b/, '')), q.id + ' hint shows the answer: ' + f[l]);
  })));
});

/* ---------- luật 91: đo chữ trong SVG (hệ số 0,55; bốn mép; viền ô; chữ đè chữ; transform; lớp vi/en) ---------- */
const VI_MARK = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const plainText = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
function checkSvgLabels(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': &amp;amp; hiện thành chữ &amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const x = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return x ? x[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
  const matrixOf = (tag) => {
    let mt = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') mt = mul(mt, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') mt = mul(mt, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        mt = mul(mul(mul(mt, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
    }
    return mt;
  };
  const at = (a, x, y) => [a[0] * x + a[2] * y + a[4], a[1] * x + a[3] * y + a[5]];
  const rects = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*?)(?:\/>|><\/rect>)|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], mt = mul(top.m, matrixOf(a));
      if (Math.abs(mt[1]) > 1e-6 || Math.abs(mt[2]) > 1e-6) continue;
      const p = at(mt, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(mt, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], mt = mul(top.m, matrixOf(a)), txt = plainText(tok[4]);
      if (!txt) continue;
      const cls = (attr(a, 'class') || '').split(/\s+/), p = at(mt, numOf(a, 'x', 0), numOf(a, 'y', 0));
      const lang = cls.includes('en') ? 'en' : cls.includes('vi') ? 'vi' : '';
      if (/\p{L}/u.test(txt) && !/^\d[A-Z]$/.test(txt)) /* tên lớp như 3K giống nhau ở hai tiếng */ assert.ok(lang && top.bi, where + ' missing class vi/en: "' + txt + '"');
      if (lang === 'en') assert.ok(!VI_MARK.test(txt), where + ' EN label has Vietnamese: "' + txt + '"');
      texts.push({ txt, x: p[0], y: p[1], fs: numOf(a, 'font-size', 16) * Math.hypot(mt[0], mt[1]), lang, bi: top.bi, anchor: attr(a, 'text-anchor') || 'start' });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  for (let id = 1; id <= biId; id++) {
    const v = texts.find((t) => t.bi === id && t.lang === 'vi'), e = texts.find((t) => t.bi === id && t.lang === 'en');
    if (!v && !e) continue;
    assert.ok(v && e, where + ' missing pair: "' + (v || e).txt + '"');
    assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ' VI/EN gap ' + (e.y - v.y) + ' < 1.1 x ' + v.fs + ' "' + e.txt + '"');
    const digits = (s) => (s.match(/\d+/g) || []).join(' ');   // chỉ bật tiếng Việt vẫn đủ số
    assert.equal(digits(v.txt), digits(e.txt), where + ' numbers differ between VI and EN: "' + v.txt + '" / "' + e.txt + '"');
  }
  const boxes = rects.filter((r) => r.w > 40 && r.h >= 40 && r.w < W - 1);
  texts.forEach((t) => {
    const min = t.lang === 'en' ? 18 : W < 380 ? 28 : 22;
    assert.ok(t.fs >= min - 1e-6, where + ' font-size ' + t.fs + ' < ' + min + ' for "' + t.txt + '"');
    const w = t.txt.length * 0.55 * t.fs;
    t.l = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x; t.r = t.l + w;
    t.t = t.y - 0.8 * t.fs; t.b = t.y + 0.25 * t.fs;
    assert.ok(t.l >= 2 && t.r <= W - 2, where + ' canvas overflow "' + t.txt + '" [' + t.l.toFixed(1) + ',' + t.r.toFixed(1) + '] W=' + W);
    assert.ok(t.t >= 2 && t.b <= H - 2, where + ' canvas overflow (vertical) "' + t.txt + '" [' + t.t.toFixed(1) + ',' + t.b.toFixed(1) + '] H=' + H);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h + 4).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (!box) return;
    assert.ok(t.l >= box.x + 8 && t.r <= box.x + box.w - 8, where + ' box overflow "' + t.txt + '" [' + t.l.toFixed(1) + ',' + t.r.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    assert.ok(t.t >= box.y + 2 && t.b <= box.y + box.h - 2, where + ' box top/bottom "' + t.txt + '" [' + t.t.toFixed(1) + ',' + t.b.toFixed(1) + '] in [' + box.y + ',' + (box.y + box.h) + ']');
  });
  texts.forEach((a, i) => texts.slice(i + 1).forEach((b) => {   // chế độ VI+EN: mọi chữ cùng hiện
    const dx = Math.min(a.r, b.r) - Math.max(a.l, b.l), dy = Math.min(a.y + 0.2 * a.fs, b.y + 0.2 * b.fs) - Math.max(a.y - 0.72 * a.fs, b.y - 0.72 * b.fs);
    assert.ok(dx <= 0 || dy <= 0, where + ' labels overlap "' + a.txt + '" / "' + b.txt + '"');
  }));
}
test('luật 91: máy đo bắt được từng loại lỗi (mỗi loại một ca hỏng) và cho qua nhãn đúng', () => {
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (vi, en, x, y, size, enSize, gap, anchor) => '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '">' + vi + '</text><text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + enSize + '">' + en + '</text></g>';
  checkSvgLabels(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair('Rừng', 'Forest', 100, 40, 22, 18, 25) + '</g>'), 'đúng');
  const bad = (w, inner, re) => assert.throws(() => checkSvgLabels(svg(w, inner), 'hỏng'), re);
  bad(400, pair('Tràn', 'Left', 14, 50, 22, 18, 26), /canvas overflow "/);                       // mép trái, nhãn căn giữa lệch
  bad(400, pair('Lệch phải', 'Right', 370, 50, 22, 18, 26), /canvas overflow "/);                 // mép phải, nhãn căn giữa lệch
  bad(400, pair('Trên', 'Top', 200, 16, 22, 18, 26), /vertical/);                                 // mép trên
  bad(400, pair('Dưới', 'Low', 200, 91, 22, 18, 26), /vertical/);                                 // mép dưới
  bad(400, '<rect x="100" y="10" width="120" height="90"/>' + pair('Chuỗi chữ dài', 'Long', 160, 50, 22, 18, 26), /box overflow/);
  bad(400, '<rect x="100" y="10" width="200" height="70"/>' + pair('Đáy ô', 'Low', 200, 50, 22, 18, 26), /box top\/bottom/);
  bad(400, pair('Một', 'One', 200, 40, 22, 18, 26) + pair('Hai', 'Two', 200, 70, 22, 18, 26), /labels overlap/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)">' + pair('Rừng', 'Wood', 10, 50, 22, 18, 26, 'start') + '</g></g>', /canvas overflow/);
  bad(400, '<g transform="scale(0.5)">' + pair('Rừng', 'Wood', 200, 80, 22, 18, 26) + '</g>', /font-size 11 < 22/);
  bad(400, '<text x="200" y="50" font-size="22">Rừng</text>', /missing class/);
  bad(400, '<g class="bi-svg"><text class="vi" x="200" y="50" font-size="22">Rừng</text></g>', /missing pair/);
  bad(400, pair('Rừng', 'Forest', 200, 40, 22, 17, 26), /font-size 17 < 18/);
  bad(400, pair('Rừng', 'Forest', 200, 40, 21, 18, 26), /font-size 21 < 22/);
  bad(400, pair('Rừng', 'Forest', 200, 40, 22, 18, 23), /VI\/EN gap/);
  bad(400, pair('Đủ 4 tuần', 'All weeks', 200, 40, 22, 18, 26), /numbers differ/);
  bad(200, pair('Rừng', 'Forest', 100, 40, 22, 18, 26), /font-size 22 < 28/);
  bad(480, pair('Rừng', 'Forest', 200, 40, 22, 18, 26), /width 480/);
  bad(400, pair('Cơm &amp;amp; rau', 'Rice', 200, 40, 22, 18, 26), /amp/);
});

function toSvg(n) {
  if (n.nodeType === 3) return String(n.data).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const a = Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('');
  return '<' + n.tagName + a + '>' + n.children.map(toSvg).join('') + '</' + n.tagName + '>';
}
test('luật 91: mọi hình của bài và mọi trạng thái của biểu đồ đều qua máy đo', () => {
  const all = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') all.push([p, o.svg]);
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(lesson.steps, 'steps');
  assert.ok(all.length >= 10, 'figures: ' + all.length);
  all.forEach(([p, svg]) => checkSvgLabels(svg, p));

  const env = load({ lessons: [ID] }), doc = makeDoc();
  env.ctx.document = doc; env.run('js/svg.js'); env.KL.ui = makeUi(doc);
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done() {} });
  const press = (t) => findAll(host, (n) => n.tagName === 'BUTTON' && n.textContent.includes(t))[0].click();
  const state = (name) => { const l = findAll(host, (n) => n.tagName === 'svg'); assert.equal(l.length, 1); checkSvgLabels(toSvg(l[0]), 'widget ' + name); };
  m.CLASSES.forEach((c) => {
    press('Lớp ' + c); state(c + ' trống');
    for (let w = 1; w <= 4; w++) for (let k = 0; k < 7; k++) press('+1 hình T' + w + ' ');
    state(c + ' đầy');
    // mọi hình chai nằm trong ô của hàng
    const svg = findAll(host, (n) => n.tagName === 'svg')[0];
    const bottles = findAll(svg, (n) => n.attrs['data-bottle'] === '1');
    assert.equal(bottles.length, 24, 'at most 6 icons a row');
    bottles.forEach((b) => assert.ok(+b.attrs.x + 16 <= 366 - 8 && +b.attrs.x >= 110, 'icon inside its row, clear of the label'));
  });
});

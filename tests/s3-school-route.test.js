'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-school-route';
const W = ID + '/street-map';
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
function toMarkup(n) {   // dựng lại chuỗi SVG từ cây giả
  if (n.nodeType === 3) return n.data;
  const at = Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('');
  return '<' + n.tagName + at + (n.children.length || /^(g|svg|text)$/.test(n.tagName) ? '>' + n.children.map(toMarkup).join('') + '</' + n.tagName + '>' : '/>');
}
function findAll(n, pred, out = []) {
  if (n.nodeType === 1 && pred(n)) out.push(n);
  (n.children || []).forEach((c) => findAll(c, pred, out));
  return out;
}

test('s3-school-route: pure model geometry is consistent (Rule 45), dirOf, routeLength, isSafe and check', () => {
  assert.equal(m.dirOf('home', 'market'), 'N');
  assert.equal(m.dirOf('market', 'school'), 'E');
  assert.equal(m.dirOf('home', 'park'), 'E');
  assert.equal(m.dirOf('park', 'corner'), 'N');
  assert.equal(m.dirOf('corner', 'school'), 'W');
  assert.equal(m.routeLength(m.routes.market.segments), 750);
  assert.equal(m.routeLength(m.routes.park.segments), 950);
  // Verify every segment's Euclidean length matches its labelled m
  Object.values(m.routes).forEach((r) => {
    r.segments.forEach((s) => {
      const a = m.nodes[s.from], b = m.nodes[s.to];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      assert.equal(dist, s.m, `Segment ${s.from}->${s.to} must match geometry`);
    });
  });
  assert.equal(m.isSafe('park'), true);
  assert.equal(m.isSafe('market'), false);
  assert.equal(m.check({ kind: 'length', routeId: 'park' }, 950), true);
  assert.equal(m.check({ kind: 'length', routeId: 'park' }, 750), false);
  assert.equal(m.check({ kind: 'safe' }, 'park'), true);
  assert.equal(m.check({ kind: 'safe' }, 'market'), false);
});

test('s3-school-route: recompute numeric answers, picConnect scale ratio (Rule 45), and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 's3sr-p2').answer, 1150 - 920);
  assert.equal(pq.find((q) => q.id === 's3sr-p4').answer, m.routeLength([{ m: 340 }, { m: 470 }]));
  assert.equal(aq.find((q) => q.id === 's3sr-a1').answer, m.routeLength([{ m: 620 }, { m: 500 }]));
  assert.equal(aq.find((q) => q.id === 's3sr-a2').answer, m.routeLength([{ m: 620 }, { m: 500 }]) - m.routeLength([{ m: 480 }, { m: 460 }]));

  // Verify picConnect 380 m vertical leg is drawn proportionally longer than 260 m horizontal leg
  const p1Svg = pq.find((q) => q.id === 's3sr-p1').figure.svg;
  const lines = [...p1Svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)];
  assert.ok(lines.length >= 2);
  const lenH = Math.hypot(Number(lines[0][3]) - Number(lines[0][1]), Number(lines[0][4]) - Number(lines[0][2]));
  const lenV = Math.hypot(Number(lines[1][3]) - Number(lines[1][1]), Number(lines[1][4]) - Number(lines[1][2]));
  assert.ok(lenV > lenH, '380 m leg must be drawn longer than 260 m leg');
  assert.ok(Math.abs(lenV / lenH - 380 / 260) < 0.02, 'picConnect scale ratio matches 380/260');

  // s3sr-p1 hỏi đường VỀ: đi từ Trường (phía trên) xuống là hướng Nam, cả đường 380 + 260; hình không ghi hướng của chặng nào ngoài mũi tên Bắc
  const p1 = pq.find((q) => q.id === 's3sr-p1');
  assert.equal(m.dirOf({ x: 0, y: 380 }, { x: 0, y: 0 }), 'S');
  assert.equal(p1.options.findIndex((o) => o.correct), 0);
  assert.ok(p1.options[0].text.vi.includes('Nam') && p1.options[0].text.vi.includes((380 + 260) + ' m'));
  assert.ok(p1.options[0].text.en.includes('South') && p1.options[0].text.en.includes((380 + 260) + ' m'));
  assert.ok(Number(lines[1][2]) > Number(lines[1][4]), 'Trường nằm phía trên góc rẽ');
  ['vi', 'en'].forEach((lg) => assert.doesNotMatch(seen(p1Svg, lg).join(' | '), /Nam|South|Đông|East|Tây|West|640/));

  // The "Trường/School" label must clear the English title line "Map (↑ North · assumed)" (reviewer: labels touched)
  const enTitleY = Number(p1Svg.match(/<text class="en"[^>]*y="(\d+)"[^>]*>Map \(/)[1]);
  const schoolViY = Number(p1Svg.match(/<text class="vi"[^>]*y="(\d+)"[^>]*>Trường</)[1]);
  assert.ok(schoolViY - 18 - enTitleY >= 24, 'at least 24 px between EN title baseline and top of "Trường" label');
  const vb = Number(p1Svg.match(/viewBox="0 0 400 (\d+)"/)[1]);
  const maxY = Math.max(...[...p1Svg.matchAll(/ y="(\d+)"/g)].map((x) => Number(x[1])));
  assert.ok(maxY < vb - 6, 'all labels stay inside the card');

  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('250 + 350 m') && hookSvg.includes('300 + 400 m'));
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('480 m + 460 m') && applySvg.includes('620 m + 500 m'));

  // Các câu trắc nghiệm có số: tính lại từ đề
  const checks = lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  const right = (q) => q.options.filter((o) => o.correct);
  const [c1, c2] = checks;
  assert.deepEqual([c1.id, c2.id], ['s3sr-c1', 's3sr-c2']);
  assert.ok(c1.prompt.vi.includes('430 m + 390 m') && c1.prompt.vi.includes('B 650 m'));
  assert.equal(right(c1).length, 1);
  assert.equal(right(c1)[0], c1.options[0]);
  assert.equal(right(c1)[0].text.vi, 'Lối B, ngắn hơn ' + (430 + 390 - 650) + ' m');
  assert.equal(right(c2).length, 1);
  assert.equal(right(c2)[0].text.vi, 'Chưa, còn thiếu ' + (1000 - 420 - 380) + ' m');
  // số của c1 không trùng hình ngay trên hay kết quả của widget
  const near = lesson.steps.why.blocks[1].items.map((i) => seen(i.svg, 'vi').join(' ')).join(' ') + ' 750 850 950';
  [430, 390, 650, 820, 170, 220].forEach((n) => assert.doesNotMatch(near, new RegExp('(?<!\\d)' + n + '(?!\\d)')));
  const p3 = pq.find((q) => q.id === 's3sr-p3');
  assert.equal(right(p3)[0].text.vi, 'Quên cộng chặng dài ' + (220 + 310 + 190 - 530) + ' m');

  // Lỗi hay gặp phải đúng là kết quả của lỗi đó, và lời nhắc không in đáp số
  const errs = (q) => [...q.commonErrors.map((e) => e.value)];
  assert.deepEqual(errs(pq.find((q) => q.id === 's3sr-p2')), [920 - 150, 1250 - 920]);
  assert.deepEqual(errs(pq.find((q) => q.id === 's3sr-p4')), [340 + 470 + 290, 340 + 470 - 100, 470 - 340]);
  assert.deepEqual(errs(aq.find((q) => q.id === 's3sr-a1')), [480 + 460, 620 + 500 - 100]);
  assert.deepEqual(errs(aq.find((q) => q.id === 's3sr-a2')), [1120 - 840, 620 - 480]);
  [...pq, ...aq].filter((q) => q.type === 'numeric').forEach((q) => {
    const said = [q.wrongFeedback, ...q.commonErrors.map((e) => e.feedback)].flatMap((f) => [f.vi, f.en]).join(' ').replace(/(\d) (?=\d{3})/g, '$1');
    assert.doesNotMatch(said, new RegExp('(?<!\\d)' + q.answer + '(?!\\d)'), q.id + ': lời nhắc in sẵn đáp số');
  });

  // Mọi số cần lấy từ hình đều có ở chế độ chỉ tiếng Việt và chỉ tiếng Anh
  ['vi', 'en'].forEach((lg) => {
    const need = (svg, list) => list.forEach((t) => assert.ok(seen(svg, lg).some((x) => x.includes(t)), lg + ': hình thiếu ' + t));
    need(p1Svg, ['380 m', '260 m', lg === 'vi' ? 'Bắc' : 'North', lg === 'vi' ? 'Trường' : 'School', lg === 'vi' ? 'Nhà' : 'Home']);
    need(applySvg, ['480 m + 460 m', '620 m + 500 m']);
    need(hookSvg, ['250 + 350 m', '300 + 400 m']);
  });

  // Theo bài m3-km, 1 km đi bộ hết khoảng 15 phút: bỏ các câu ước lượng phút sai
  const all = JSON.stringify(lesson);
  assert.doesNotMatch(all, /100 m hết|11–12|2–3 phút|chừng 2 phút|1 minute per/);

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-directions'));
  assert.ok(linked.includes('m3-km'));
});

test('s3-school-route: widget meets Rule 44/46, hides 950 m before solve, no spoiler labels in Task 2 buttons, ticks all 4 tasks', () => {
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
  assert.equal(vbW, 400);
  const minFont = (14 * vbW) / 340;
  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 6);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= minFont, `font ${t.attrs['font-size']} >= ${minFont.toFixed(1)}`));

  // Rule 46: interactive SVG segments support role="button", tabindex="0", aria-label, and Enter key
  const segBtns = findAll(host, (n) => n.tagName === 'line' && n.attrs.role === 'button');
  assert.ok(segBtns.length === 5, '5 clickable route segments');
  segBtns.forEach((s) => {
    assert.equal(s.attrs.tabindex, '0');
    assert.ok(s.attrs['aria-label'] && s.attrs['aria-label'].includes('/'));
  });

  // Task 2 buttons must not contain sidewalk/traffic light spoilers
  const q2Btns = findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2']);
  q2Btns.forEach((b) => assert.ok(!/vỉa hè|pavement|sidewalk/i.test(b.textContent), 'Task 2 buttons must not spoil safety answer'));

  const readout = findAll(host, (n) => n.className === 's3sr-card')[0];
  // Trigger park via keyboard Enter on SVG segment
  // Mọi trạng thái của sơ đồ: chữ vừa khung, đổi theo ngôn ngữ, không đè nhau; đủ số đo khi chỉ xem tiếng Việt
  const checkStage = (where) => {
    const s = toMarkup(findAll(host, (n) => n.tagName === 'svg')[0]);
    checkFigure(s, 'street-map ' + where);
    ['vi', 'en'].forEach((lg) => assert.deepEqual(seen(s, lg).filter((t) => / m$/.test(t)).sort(), ['100 m', '300 m', '300 m', '450 m', '550 m'], where + ' ' + lg));
  };
  checkStage('mặc định');
  segBtns.find((s) => s.attrs['data-seg-route'] === 'park').keydown('Enter');
  checkStage('qua Công viên');
  assert.ok(!readout.textContent.includes('950'), 'must hide 950 m before check-len');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-route'] === 'market')[0].click();
  checkStage('qua Chợ');
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '950')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === 'park')[0].click();

  assert.equal(done['try-route1'], true);
  assert.equal(done['try-route2'], true);
  assert.equal(done['check-len'], true);
  assert.equal(done['check-safe'], true);
});

/* ================= Luật 91: đo chữ trong mọi SVG (hệ số rộng 0,55; mép 2..W-2; khung bên trong cách 8) ================= */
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

/* ================= Đổi ngôn ngữ: css/app.css chỉ ẩn được chữ có lớp vi / en ================= */
function readTexts(svg, where) {   // mọi <text> cùng lớp và nhóm g.bi-svg chứa nó
  const out = [], stack = [0];
  let id = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    if (tok[0] === '</g>') stack.pop();
    else if (tok[1] !== undefined) stack.push(/\sclass="bi-svg[^"]*"/.test(tok[1]) ? ++id : stack[stack.length - 1]);
    else {
      const num = (k) => parseFloat((tok[2].match(new RegExp('\\s' + k + '="([^"]*)"')) || [])[1]);
      out.push({ cls: (tok[2].match(/\sclass="([^"]*)"/) || [, ''])[1], txt: tok[3].replace(/<[^>]+>/g, '').trim(), bi: stack[stack.length - 1],
        x: num('x'), y: num('y'), fs: num('font-size'), anchor: (tok[2].match(/\stext-anchor="([^"]*)"/) || [, 'start'])[1] });
    }
  }
  assert.ok(out.every((t) => ['', 'vi', 'en'].includes(t.cls)), where + ': lớp chữ lạ');
  return out;
}
const NEUTRAL = /^(?:[\d\s+−×=?]|km|m)+$/;   // số đo dùng chung hai ngôn ngữ
function checkSvgLang(svg, where) {
  const texts = readTexts(svg, where);
  texts.forEach((t) => {
    if (t.cls === '') { assert.match(t.txt, NEUTRAL, where + ': chữ «' + t.txt + '» không có lớp vi/en nên không đổi theo ngôn ngữ'); return; }
    assert.ok(t.bi, where + ': «' + t.txt + '» nằm ngoài g.bi-svg');
    assert.equal(texts.filter((o) => o.bi === t.bi && o.cls === 'vi').length, 1, where + ': cặp của «' + t.txt + '» phải có đúng một dòng vi');
    assert.equal(texts.filter((o) => o.bi === t.bi && o.cls === 'en').length, 1, where + ': cặp của «' + t.txt + '» phải có đúng một dòng en');
  });
  return texts;
}
function seen(svg, lang) {   // chữ bé thấy ở chế độ vi hoặc en
  return readTexts(svg, lang).filter((t) => t.cls === '' || t.cls === lang).map((t) => t.txt);
}
function checkSvgOverlap(svg, where) {   // chế độ VI+EN: không hai dòng chữ nào đè nhau
  const b = readTexts(svg, where).map((t) => {
    const w = t.txt.length * 0.55 * t.fs, l = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x;
    return { txt: t.txt, l, r: l + w, t: t.y - 0.72 * t.fs, b: t.y + 0.2 * t.fs };
  });
  b.forEach((p, i) => b.slice(i + 1).forEach((o) => assert.ok(p.r <= o.l || o.r <= p.l || p.b <= o.t + 0.01 || o.b <= p.t + 0.01, where + ': «' + p.txt + '» đè «' + o.txt + '»')));
}
function checkFigure(svg, where) { checkSvgTextBounds(svg, where); checkSvgLang(svg, where); checkSvgOverlap(svg, where); }
function figuresOf(L) {
  const out = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') { assert.ok(o.alt && o.alt.vi && o.alt.en, p + ': thiếu alt'); out.push({ where: p, svg: o.svg }); }
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '/' + k); });
  })(L.steps, L.id);
  return out;
}

test('s3-school-route: các ca âm của bộ đo chữ, đổi ngôn ngữ và đè chữ', () => {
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
  // đổi ngôn ngữ
  const lang = (inner) => checkSvgLang(svg(400, inner), 'neg');
  lang(pair(18, 65) + '<text x="200" y="100" font-size="22">250 + 350 m</text>');
  assert.throws(() => lang('<text x="100" y="40" font-size="22">Rừng</text><text class="en" x="100" y="65" font-size="18">Forest</text>'), /không có lớp vi\/en/);
  assert.throws(() => lang('<text class="vi" x="100" y="40" font-size="22">Rừng</text><text class="en" x="100" y="65" font-size="18">Forest</text>'), /ngoài g.bi-svg/);
  assert.throws(() => lang('<g class="bi-svg"><text class="vi" x="100" y="40" font-size="22">Rừng</text></g>'), /đúng một dòng en/);
  assert.throws(() => checkSvgOverlap(svg(400, pair(18, 65) + '<text x="110" y="62" text-anchor="middle" font-size="22">1 m</text>'), 'neg'), /đè/);
});

test('s3-school-route: version 2; mọi hình vừa khung, đổi đúng theo ngôn ngữ, không đè chữ', () => {
  assert.equal(lesson.version, 2);
  const figs = figuresOf(lesson);
  assert.equal(figs.length, 10);
  figs.forEach(({ where, svg }) => checkFigure(svg, where));
});

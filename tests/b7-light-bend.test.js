'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b7-light-bend';
const W = ID + '/phototropism-angle';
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

test('b7-light-bend: pure model angleAt, complement, supplement and check', () => {
  assert.equal(lesson.version, 2);
  assert.equal(m.angleAt(2, 'right').deg, 12);
  assert.equal(m.angleAt(4, 'right').deg, 24);
  assert.equal(m.angleAt(5, 'right').deg, 30);
  assert.equal(m.angleAt(6, 'left').deg, 35);
  assert.equal(m.complement(30), 60);
  assert.equal(m.complement(24), 66);
  assert.equal(m.supplement(55), 125);
  assert.equal(m.check({ kind: 'comp', day: 5 }, 60), true);
  assert.equal(m.check({ kind: 'comp', day: 4 }, 66), true);
  assert.equal(m.check({ kind: 'comp', day: 4 }, 24), false);
  assert.equal(m.check({ kind: 'supp', day: 6 }, 125), true);
  assert.equal(m.check({ kind: 'supp', day: 6 }, 35), false);
});

test('b7-light-bend: unified dataset, exact SVG stem angles <= 1 deg (Rule 45), and links', () => {
  const pq = lesson.steps.practice.questions;
  const aq = lesson.steps.apply.questions;
  assert.equal(pq.find((q) => q.id === 'b7lb-p2').answer, m.angleAt(6).deg - m.angleAt(2).deg);
  assert.equal(pq.find((q) => q.id === 'b7lb-p4').answer, m.supplement(63));
  assert.equal(aq.find((q) => q.id === 'b7lb-a1').answer, m.complement(m.angleAt(2).deg));
  assert.equal(aq.find((q) => q.id === 'b7lb-a2').answer, m.supplement(m.complement(m.angleAt(4).deg)));

  // Check figHook stem angle matches 35 deg within <= 1 deg
  const hookSvg = lesson.steps.hook.figure.svg;
  assert.ok(hookSvg.includes('35°') && hookSvg.includes('55°'));
  const hookStem = hookSvg.match(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#15803d"/);
  assert.ok(hookStem, 'figHook green stem present');
  const hookDeg = (Math.atan2(Math.abs(Number(hookStem[3]) - Number(hookStem[1])), Number(hookStem[2]) - Number(hookStem[4])) * 180) / Math.PI;
  assert.ok(Math.abs(hookDeg - 35) <= 1, `figHook angle ${hookDeg.toFixed(2)}° within 1° of 35°`);

  // Check picConnect stem angle matches 34 deg within <= 1 deg
  const p1Svg = pq.find((q) => q.id === 'b7lb-p1').figure.svg;
  const p1Stem = p1Svg.match(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#15803d"/);
  assert.ok(p1Stem, 'picConnect green stem present');
  const p1Deg = (Math.atan2(Math.abs(Number(p1Stem[3]) - Number(p1Stem[1])), Number(p1Stem[2]) - Number(p1Stem[4])) * 180) / Math.PI;
  assert.ok(Math.abs(p1Deg - 34) <= 1, `picConnect angle ${p1Deg.toFixed(2)}° within 1° of 34°`);

  // Check unified table values in applySvg
  const applySvg = lesson.steps.apply.figure.svg;
  assert.ok(applySvg.includes('12°') && applySvg.includes('24°') && applySvg.includes('35°'));

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b7-responses'));
  assert.ok(linked.includes('m7-angles'));
});

test('b7-light-bend: widget meets Rule 91, exact stem angle, hides 60° and 125° before solve, ticks all 4 tasks', () => {
  const env = load({ lessons: [ID] });
  const doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  env.KL.ui = makeUi(doc);
  const done = {};
  const host = doc.createElement('div');
  env.KL.widgets[W](host, { done: (id) => { done[id] = true; } });

  const svg = findAll(host, (n) => n.tagName === 'svg')[0];
  const vb = svg.attrs.viewBox.split(/\s+/).map(Number);
  assert.ok(vb[2] <= 400);
  const texts = findAll(host, (n) => n.tagName === 'text');
  assert.ok(texts.length >= 4);
  texts.forEach((t) => assert.ok(Number(t.attrs['font-size']) >= 18, `font ${t.attrs['font-size']} >= 18`));

  const readout = findAll(host, (n) => n.className === 'b7lb-card')[0];
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-day'] === '5')[0].click();
  assert.ok(!readout.textContent.includes('60°'), 'must hide 60° before check-comp');

  // Verify rendered stem angle on Day 5 equals 30 deg within <= 1 deg
  const stem5 = findAll(host, (n) => n.tagName === 'line' && n.attrs.stroke === '#15803d')[0];
  const deg5 = (Math.atan2(Math.abs(Number(stem5.attrs.x2) - Number(stem5.attrs.x1)), Number(stem5.attrs.y1) - Number(stem5.attrs.y2)) * 180) / Math.PI;
  assert.ok(Math.abs(deg5 - 30) <= 1, `widget Day 5 angle ${deg5.toFixed(2)}° within 1° of 30°`);

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-day'] === '6')[0].click();
  assert.ok(!readout.textContent.includes('125°'), 'must hide 125° before check-supp');

  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-side'] === 'left')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q1'] === '60')[0].click();
  findAll(host, (n) => n.tagName === 'BUTTON' && n.attrs['data-q2'] === '125')[0].click();

  assert.equal(done['try-side'], true);
  assert.equal(done['try-days'], true);
  assert.equal(done['check-comp'], true);
  assert.equal(done['check-supp'], true);
});

test('b7-light-bend: level ground and same-side lean are stated; "two angles summing to 90°" wording; 23, 117, 78, 114', () => {
  const pq = lesson.steps.practice.questions, aq = lesson.steps.apply.questions;
  const p2 = pq.find((q) => q.id === 'b7lb-p2');
  assert.match(p2.prompt.vi, /nền nằm ngang/);
  assert.match(p2.prompt.vi, /cùng một phía/);
  assert.match(p2.prompt.en, /level ground/);
  assert.match(p2.prompt.en, /same side/);
  assert.match(lesson.steps.apply.intro.vi, /nền nằm ngang/);
  assert.match(lesson.steps.apply.intro.vi, /cùng một phía/);
  assert.match(lesson.steps.hook.scenario.vi, /nền nằm ngang/);
  ['b7lb-p3', 'b7lb-p4', 'b7lb-p5'].forEach((id) => assert.match(pq.find((q) => q.id === id).prompt.vi, /nền (vẫn )?nằm ngang|Nền vẫn nằm ngang/i, id));
  const src = JSON.stringify(lesson.steps);
  const term = lesson.terms.find((t) => t.vi === 'hai góc phụ nhau');
  assert.match(term.note.vi, /tổng số đo bằng 90°/);
  for (let i = src.indexOf('phụ nhau'); i >= 0; i = src.indexOf('phụ nhau', i + 1)) {
    const near = src.slice(Math.max(0, i - 900), i + 200);
    assert.match(near, /tổng (số đo bằng )?90°/, near);
  }
  assert.ok(!/góc phụ(?! nhau)/.test(src), 'use "hai góc có tổng 90°" instead of "góc phụ"');
  const hook = lesson.steps.hook;
  assert.match(hook.options[hook.answer].text.vi, /có tổng 90°/);
  assert.ok(hook.figure.svg.includes('Nền nằm ngang'));
  assert.ok(pq.find((q) => q.id === 'b7lb-p1').figure.svg.includes('Nền nằm ngang'));
  assert.equal(pq.find((q) => q.id === 'b7lb-p2').answer, 35 - 12);
  assert.equal(pq.find((q) => q.id === 'b7lb-p4').answer, 180 - 63);
  assert.equal(aq.find((q) => q.id === 'b7lb-a1').answer, 90 - 12);
  assert.equal(aq.find((q) => q.id === 'b7lb-a2').answer, 180 - (90 - 24));
  assert.deepEqual([23, 117, 78, 114], ['b7lb-p2', 'b7lb-p4'].map((id) => pq.find((q) => q.id === id).answer).concat(['b7lb-a1', 'b7lb-a2'].map((id) => aq.find((q) => q.id === id).answer)));
});

/* ================= Rule 91: EVERY figure of the lesson. ViewBox <= 400 wide; VI >= minVi, EN >= 18; estimated text width 0.55 x size x characters;
 * four edges of the canvas (2 px) and of the box around the label (16 px in all = 8 px a side); no two labels on top of each other in VI, EN or VI+EN mode;
 * nested <g transform> and nested <svg> measured (text under a rotation fails); VI/EN lines >= 1.1 x size apart; words and decimals always as a vi/en pair;
 * EN text (painted grey by css/app.css) never on a dark box ================= */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const lum = (hex) => { const c = hex.length === 4 ? hex.replace(/#(.)(.)(.)/, '#$1$1$2$2$3$3') : hex; const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return (0.299 * v[0] + 0.587 * v[1] + 0.114 * v[2]) / 255; };
function checkRule91Svg(svg, where, minVi) {
  minVi = minVi || 21;
  const vb = svg.match(/^<svg[^>]*viewBox="0 0 ([\d.]+) ([\d.]+)"/);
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
      else if (t[1] === 'scale' && v.length === 1 && v[0] > 0) r.k *= v[0];
      else r.odd = t[0];   // a rotation or a mirror: allowed for drawings, never for text
    }
    return r;
  };
  const inner = (top, tag) => {
    const b = attr(tag, 'viewBox').split(/\s+/).map(Number), k = Math.min(num(tag, 'width', b[2]) / b[2], num(tag, 'height', b[3]) / b[3]);
    return { k: top.k * k, x: top.x + top.k * (num(tag, 'x', 0) - b[0] * k), y: top.y + top.k * (num(tag, 'y', 0) - b[1] * k), odd: top.odd, bi: top.bi };
  };
  const rects = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0, odd: '' }];
  let biId = 0;
  for (const tok of svg.slice(vb[0].length).matchAll(/<g\b([^>]*)>|<\/(?:g|svg)>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>|<svg\b([^>]*)>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>' || tok[0] === '</svg>') stack.pop();
    else if (tok[1] !== undefined) stack.push(Object.assign(shift(top, tok[1]), { bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi }));
    else if (tok[5] !== undefined) stack.push(inner(top, tok[5]));
    else if (tok[2] !== undefined) {
      const t = shift(top, tok[2]);
      if (!t.odd) rects.push({ x: t.x + t.k * num(tok[2], 'x', 0), y: t.y + t.k * num(tok[2], 'y', 0), w: t.k * num(tok[2], 'width', 0), h: t.k * num(tok[2], 'height', 0), fill: attr(tok[2], 'fill') });
    } else {
      const a = tok[3], t = shift(top, a), txt = tok[4].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[4], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(!t.odd, where + ': transform ' + t.odd + ' is not measured');
      const cls = (attr(a, 'class') || '').split(' '), fs = t.k * num(a, 'font-size', 0), w = txt.length * 0.55 * fs, x = t.x + t.k * num(a, 'x', 0), y = t.y + t.k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, fs, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
    }
  }
  assert.equal(stack.length, 0, where + ': unbalanced groups');
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && t.vi), ens = texts.filter((t) => t.bi === id && t.en);
    if (!vis.length && !ens.length) { texts.filter((t) => t.bi === id).forEach((t) => assert.match(t.txt, /^[\d\W]+$/, where + ': bi-svg group without both languages')); continue; }
    assert.ok(vis.length && ens.length, where + ': bi-svg group without both languages');
    const v = vis[vis.length - 1], e = ens[0];
    assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : minVi) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(!(VN91.test(t.txt) || /\d,\d/.test(t.txt) || /[a-z]{2}/i.test(t.txt)), name + ': no vi/en class');
    if (t.en) assert.ok(!VN91.test(t.txt) && !/\d,\d/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.l >= box.x + 8 && t.r <= box.x + box.w - 8, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.x + ', ' + (box.x + box.w) + ']');
      assert.ok(t.t >= box.y + 2 && t.b <= box.y + box.h - 2, name + ': box top/bottom');
      if (t.en && /^#/.test(box.fill || '')) assert.ok(lum(box.fill) > 0.6, name + ': EN text on a dark box ' + box.fill);
    }
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
function allSvgs91() {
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
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">Nước</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Water</text></g>';
  checkRule91Svg(svg('<rect x="100" y="12" width="200" height="90" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g><g transform="rotate(20)"><path d="M0,0"/></g>'), 'pos');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);                                  // right edge, centred label
  bad(svg(text(15, 56, '1234')), /canvas overflow/);                                   // left edge
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);              // off-centre anchor
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(93, 56, '1234')), /box overflow/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<svg x="0" y="0" width="200" height="60" viewBox="0 0 400 120">' + text(200, 56, '1234') + '</svg>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /label overlap/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, 'S = dài × rộng')), /no vi\/en class/);
  bad(svg(text(200, 56, 'light')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">Nước</text></g>'), /without both languages/);
  bad(svg('<rect x="20" y="10" width="200" height="90" fill="#1e293b"/>' + pair(18, 65)), /dark box/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
}

/* what a child sees in one language mode */
const shown = (svg, lang) => checkRule91Svg(svg, lang).filter((t) => (lang === 'vi' ? !t.en : !t.vi)).map((t) => t.txt).join(' | ');
/* lean from the vertical of every green stem (stroke-width 6), + = to the right, recomputed from the coordinates */
const stems = (svg) => [...svg.matchAll(/<line x1="(-?[\d.]+)" y1="(-?[\d.]+)" x2="(-?[\d.]+)" y2="(-?[\d.]+)" stroke="#15803d" stroke-width="6"/g)]
  .map((r) => (Math.atan2(r[3] - r[1], r[2] - r[4]) * 180) / Math.PI);

test('b7-light-bend: Rule 91 on every figure (edges, boxes, overlap in 3 modes, transforms, classes) + negative cases', () => {
  const figs = allSvgs91();
  assert.equal(figs.length, 10);
  for (const part of ['steps.hook', 'steps.why', 'steps.summary', 'steps.practice', 'steps.apply']) assert.ok(figs.some(([w]) => w.startsWith(part)), part);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  rule91Negatives();
});

test('b7-light-bend: every stem is drawn to scale and every figure has a real picture', () => {
  const s = lesson.steps, chain = s.why.blocks.find((b) => b.type === 'chain').items;
  const near = (svg, want, where) => {
    const got = stems(svg);
    assert.equal(got.length, want.length, where + ' stems ' + got);
    want.forEach((w, i) => assert.ok(Math.abs(got[i] - w) <= 1, where + ': ' + got[i].toFixed(2) + ' vs ' + w));
  };
  near(s.hook.figure.svg, [35], 'hook');
  near(chain[1].svg, [20, 20], 'angles');
  near(s.practice.questions.find((q) => q.id === 'b7lb-p1').figure.svg, [-34], 'p1');
  near(s.apply.figure.svg, [0, 2, 4, 6].map((d) => m.angleAt(d).deg), 'apply');
  near(s.summary.keyPoints[3].svg, [2, 4, 6].map((d) => m.angleAt(d).deg), 'key point 4');
  allSvgs91().forEach(([where, svg]) => assert.ok((svg.match(/<(path|line)\b/g) || []).length >= 4, where + ' is not only text in boxes'));
  /* the data needed by a1, a2, a3 are there in VI-only and in EN-only mode */
  ['Ngày 0: 0°', 'Ngày 2: 12°', 'Ngày 4: 24°', 'Ngày 6: 35°'].forEach((t) => assert.ok(shown(s.apply.figure.svg, 'vi').includes(t), t));
  ['Day 0: 0°', 'Day 2: 12°', 'Day 4: 24°', 'Day 6: 35°'].forEach((t) => assert.ok(shown(s.apply.figure.svg, 'en').includes(t), t));
  ['vi', 'en'].forEach((lg) => { assert.match(shown(s.hook.figure.svg, lg), /35°.*55°/); assert.match(shown(chain[1].svg, lg), /20° \+ 70° = 90°.*70° \+ 110° = 180°/); });
});

test('b7-light-bend: numbers recomputed; prompts, option lengths, hints and widget values do not give an answer away', () => {
  const s = lesson.steps, checks = s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), pq = s.practice.questions, aq = s.apply.questions;
  const all = checks.concat(pq, aq), by = (id) => all.find((q) => q.id === id);
  const right = (id) => by(id).options.findIndex((o) => o.correct);
  /* c1: the 0° line along the ground, reading 52° */
  assert.equal(right('b7lb-c1'), 0);
  assert.equal(by('b7lb-c1').options[0].text.vi, 'Nghiêng ' + m.complement(52) + '°');
  assert.equal(m.complement(52), 38);
  assert.deepEqual(Array.from(by('b7lb-c1').options, (o) => +o.text.en.match(/\d+/)[0]), [90 - 52, 52, 180 - 52, 90 + 52]);
  /* c2: 64° and 126° cannot be the two sides of one stem */
  assert.equal(right('b7lb-c2'), 0);
  assert.notEqual(64 + 126, 180);
  assert.ok(by('b7lb-c2').options[0].text.vi.includes(String(64 + 126)) && by('b7lb-c2').options[0].text.en.includes('190'));
  /* p3: a centre moved toward the window reads less than the true lean, whatever the lean */
  for (const deg of [12, 24, 35]) { const a = deg * Math.PI / 180, x = 10 * Math.sin(a), y = 10 * Math.cos(a); assert.ok(Math.atan2(x - 3, y) < a, 'reading is smaller at ' + deg); }
  /* the widget prints these; no question may be answered with, or ask, the same calculation */
  const widgetNumbers = [30, 60, 125, 150, 145];
  [52, 38, 64, 126, 190, 63, 23, 117, 78, 114].forEach((n) => assert.ok(!widgetNumbers.includes(n), 'widget prints ' + n));
  const words = (t) => t.split(/\s+/).filter(Boolean).length, has = (t, n) => new RegExp('(?<!\\d)' + n + '(?!\\d)').test(t);
  all.forEach((q) => {
    ['vi', 'en'].forEach((lg) => {
      assert.ok(words(q.prompt[lg]) <= 35, q.id + ' ' + lg + ' prompt ' + words(q.prompt[lg]));
      if (q.type === 'mcq') { const n = q.options.map((o) => o.text[lg].length); assert.ok(Math.max(...n) <= 1.21 * Math.min(...n), q.id + ' ' + lg + ' ' + n); }
      else [q.wrongFeedback].concat(q.commonErrors.map((c) => c.feedback)).forEach((h) => { assert.ok(!has(h[lg], q.answer), q.id + ' hint prints ' + q.answer); assert.ok(!/\d+°?\s*[−+-]\s*\d/.test(h[lg]), q.id + ' hint prints a calculation'); });
    });
    if (q.type === 'mcq') assert.equal(q.options.findIndex((o) => o.correct), 0, q.id + ' correct position');
  });
});

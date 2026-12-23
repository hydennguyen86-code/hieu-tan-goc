'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-museum-visit';
const W = ID + '/visit-planner';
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

test('s3-museum-visit: model computes arrival, opening status, and ticket totals', () => {
  const a1 = m.arrive(7, 30, 45);
  assert.equal(a1.h, 8); assert.equal(a1.m, 15);
  const a2 = m.arrive(10, 55, 45);
  assert.equal(a2.h, 11); assert.equal(a2.m, 40);
  const a3 = m.arrive(13, 15, 45);
  assert.equal(a3.h, 14); assert.equal(a3.m, 0);
  assert.equal(m.isOpen(8, 15), true);
  assert.equal(m.isOpen(11, 40), false);
  assert.equal(m.isOpen(14, 0), true);
  assert.equal(m.ticketTotal(2, 2), 90000);
  assert.equal(m.ticketTotal(1, 3), 75000);
  assert.equal(m.check('check-arrive', '8:15'), true);
  assert.equal(m.check('check-lunch', 'closed'), true);
  assert.equal(m.ticketTotal(1, 2), 60000);
  assert.equal(m.check('check-cost', 60000), true);
  assert.equal(m.check('check-cost', 90000), false, 'widget must not pre-solve s3mv-p2 (2 adults + 2 children)');
});

test('s3-museum-visit: widget hides arrival & total initially (Rule 31), font >= 18, no Grade-3 banned symbols (Rule 43)', () => {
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
  assert.ok(readout.textContent.includes('? giờ ? phút'), 'initial readout hides arrival');
  assert.ok(readout.textContent.includes('? đồng'), 'initial readout hides total cost');
  assert.ok(!readout.textContent.includes('8:15'), 'must not leak 8:15 initially');
  assert.ok(!readout.textContent.includes('60 000'), 'must not leak 60,000 initially');

  const btns = findAll(host, (n) => n.tagName === 'BUTTON');
  btns[1].click(); // 10:55
  btns.find((b) => b.textContent.includes('8 giờ 15')).click();
  btns.find((b) => b.textContent.includes('Trúng giờ nghỉ trưa')).click();
  btns.find((b) => b.textContent.includes('60 000')).click();

  assert.equal(done['try-plan'], true);
  assert.equal(done['check-arrive'], true);
  assert.equal(done['check-lunch'], true);
  assert.equal(done['check-cost'], true);
});

test('s3-museum-visit: numeric answers match formulas, no Grade-3 banned symbols, links exist', () => {
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  assert.equal(byId['s3mv-p2'].answer, 2 * 30000 + 30000);
  assert.equal(byId['s3mv-p2'].answer, 90000);
  assert.match(byId['s3mv-p2'].prompt.vi, /Văn Miếu, giá vé giả sử/);
  assert.match(byId['s3mv-a1'].prompt.vi, /Hoa Lư, giá vé giả sử/);
  all.filter((q) => q.type === 'numeric').forEach((q) => {
    assert.ok(q.answer <= 100000, q.id + ' answer must stay within 100 000 (Toán 3)');
    (q.commonErrors || []).forEach((e) => assert.ok(e.value <= 100000, q.id + ' distractor within 100 000'));
  });
  assert.ok(!/105 000|105,000/.test(JSON.stringify(lesson)), 'no 105 000 left');
  assert.equal(byId['s3mv-p4'].answer, 100000 - (2 * 30000 + 5000));
  assert.equal(byId['s3mv-a1'].answer, 2 * 20000 + 3 * 10000);
  assert.equal(byId['s3mv-a2'].answer, (10 * 60 + 10) - (8 * 60 + 15));
  const raw = JSON.stringify({ summary: lesson.summary, terms: lesson.terms, steps: lesson.steps });
  assert.ok(!/[%≥≤]/.test(raw), 'Grade 3 lesson must not contain %, >=, <=');
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('s3-landmarks'));
  assert.ok(linked.includes('m3-clock'));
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

test(ID + ': widget drawing passes rule 91 in every state', () => {
  const { host, drawn, press } = widgetHost();
  const all = (tag) => { ['Đi 7 giờ 30', 'Đi 10 giờ 55', 'Đi 13 giờ 15'].forEach((s) => { press((b) => b.textContent.startsWith(s)); checkSvg(drawn(), tag + ' ' + s); }); };
  all('start');
  ['8 giờ 15', 'Trúng giờ nghỉ trưa', '60 000 đ'].forEach((s) => press((b) => b.textContent.startsWith(s)));
  all('solved');
  assert.match(seen(drawn(), 'vi'), /Đến 14:00/);
  press((b) => b.textContent.startsWith('1 người lớn, 2 trẻ em'));
  assert.ok(findAll(host, (n) => n.className === 'kl-readout')[0].textContent.includes('60 000 đồng'), 'money has a space, not a dot');
});

test(ID + ': figures carry the numbers in either language and hide the answers', () => {
  const s = lesson.steps, p1 = s.practice.questions[0].figure.svg;
  const need = (svg, vi, en) => { vi.forEach((x) => assert.ok(seen(svg, 'vi').includes(x), 'vi ' + x)); (en || vi).forEach((x) => assert.ok(seen(svg, 'en').includes(x), 'en ' + x)); };
  need(s.hook.figure.svg, ['7:30–11:30', '11:30–13:30', '13:30–17:00', '11:00', '45 phút'], ['7:30–11:30', '11:30–13:30', '13:30–17:00', '11:00', '45 min']);
  need(p1, ['30 000 đồng', '15 000 đồng'], ['30,000', '15,000']);
  need(s.apply.figure.svg, ['20 000 đồng', '10 000 đồng', '8:15', '10:10'], ['20,000', '10,000', '8:15', '10:10']);
  assert.ok(!s.hook.figure.svg.includes('11:45'), 'arrival time is the hook answer');
  assert.ok(!/75[ ,]000/.test(p1), 'p1 total');
  assert.ok(!/90[ ,]000/.test(JSON.stringify(s.practice.questions[0])), 'p1 must not print the answer of p2');
});

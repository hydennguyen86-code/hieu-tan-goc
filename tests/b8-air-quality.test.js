'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b8-air-quality';
const W = ID + '/aqi-day-lab';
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

test('b8-air-quality: pure model checks levelOf, bestHour, peakLevelId, check', () => {
  assert.equal(m.levelOf(48).id, 'good');
  assert.equal(m.levelOf(70).id, 'mod');
  assert.equal(m.levelOf(140).id, 'poor');
  assert.equal(m.levelOf(180).id, 'bad');
  assert.equal(m.levelOf(250).id, 'vbad');
  assert.equal(m.levelOf(350).id, 'haz');
  assert.equal(m.bestHour(), 15);
  assert.equal(m.peakLevelId(), 'bad');
  assert.equal(m.check('pick-run', 15), true);
  assert.equal(m.check('pick-run', 7), false);
  assert.equal(m.check('pick-peak', 'bad'), true);
  assert.equal(m.check('pick-peak', 'poor'), false);
});

test('b8-air-quality: widget hides color bands on wrong guess (Rule 41/60), does not leak Task 2 red band (Rule 53), accessible (Rule 44/46)', () => {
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
  const hourBtns = findAll(svg, (n) => n.attrs['data-hour'] != null);
  assert.equal(hourBtns.length, 6);
  hourBtns.forEach((b) => {
    assert.equal(b.attrs.role, 'button');
    assert.equal(b.attrs.tabindex, '0');
    assert.ok(b.attrs['aria-label']);
  });
  findAll(svg, (n) => n.tagName === 'text').forEach((t) => {
    assert.ok(Number(t.attrs['font-size']) >= 18);
  });

  // Wrong hour click must NOT reveal any VN_AQI color bands (Rule 41 & 60)
  hourBtns.find((b) => b.attrs['data-hour'] === '7').click();
  assert.equal(done['pick-run'], undefined);
  assert.equal(findAll(host, (n) => n.attrs['data-band'] != null).length, 0);

  // Solve Task 1 first: reveals only Moderate band (1), NOT Bad/Poor bands for Task 2 (Rule 53)
  findAll(host, (n) => n.attrs['data-hour'] === '15')[0].click();
  assert.equal(done['pick-run'], true);
  assert.equal(findAll(host, (n) => n.attrs['data-band'] === 'bad').length, 0);
  assert.equal(findAll(host, (n) => n.attrs['data-band'] != null).length, 1);

  // Solve Task 2: now reveals the Bad/Poor bands as well (3 total)
  findAll(host, (n) => n.attrs['data-level'] === 'bad')[0].click();
  assert.equal(done['pick-peak'], true);
  assert.equal(findAll(host, (n) => n.attrs['data-band'] === 'bad').length, 1);
  assert.equal(findAll(host, (n) => n.attrs['data-band'] != null).length, 3);
});

test('b8-air-quality: numeric answers verified, connect SVG dots exact, links both related', () => {
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const byId = Object.fromEntries(all.map((q) => [q.id, q]));
  // QCVN 05:2023/BTNMT: PM2.5 24h limit 45 µg/m³ from 01/01/2026; assumed 90 -> excess 100% (level = 200% of limit)
  const p2 = byId['b8aq-p2'];
  assert.equal(p2.answer, ((90 - 45) / 45) * 100);
  assert.equal(p2.answer, 100);
  assert.match(p2.prompt.vi, /45 µg\/m³/);
  assert.match(p2.prompt.vi, /01\/01\/2026/);
  assert.match(p2.prompt.vi, /90 µg\/m³/);
  assert.match(p2.prompt.vi, /[Gg]iả sử/);
  const e200 = p2.commonErrors.find((e) => e.value === 200);
  assert.ok(e200, '200% confusion must have targeted feedback');
  assert.match(e200.feedback.vi, /200%/);
  assert.match(e200.feedback.vi, /100%/);
  assert.match(p2.explain.vi, /VN_AQI/);
  assert.equal(byId['b8aq-p3'].type, 'mcq');
  // p3: compare two measured readings; correct action re-checks and ventilates; no forecast-based sealing
  const p3ok = byId['b8aq-p3'].options.filter((o) => o.correct);
  assert.equal(p3ok.length, 1);
  assert.match(p3ok[0].text.vi, /xem lại số đo/);
  assert.match(p3ok[0].text.vi, /thông gió/);
  assert.doesNotMatch(byId['b8aq-p3'].prompt.vi, /dự báo/);
  // a3: equally drawn 6h,7h,12h,13h with 1,5,1-hour gaps -> compute ΔAQI/Δt; slope is not banned outright
  assert.match(byId['b8aq-a3'].prompt.vi, /1 giờ, 5 giờ, 1 giờ/);
  assert.match(byId['b8aq-a3'].explain.vi, /ΔAQI\/Δt/);
  assert.match(byId['b8aq-a3'].explain.vi, /tỉ lệ đúng với thời gian/);
  const r5 = lesson.steps.review.cards.find((c) => c.id === 'b8aq-r5');
  assert.match(r5.back.vi, /ΔAQI\/Δt/);
  // No stale limit/answer or absolute-safety wording anywhere in the lesson
  const blob = JSON.stringify(lesson);
  assert.doesNotMatch(blob, /50 µg|150%|tuyệt đối|absolutely|đóng kín|sealed/i);
  assert.equal(byId['b8aq-a1'].type, 'mcq');

  const p1Svg = byId['b8aq-p1'].figure.svg;
  assert.equal((p1Svg.match(/data-aqi="/g) || []).length, 8);

  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('b8-breathing'));
  assert.ok(linked.includes('b8-environment'));
});

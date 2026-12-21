/* Pure model, widget interaction, SVG counts/proportions and answers for m4-century (Toán 4, Thế kỉ). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m4-century'] });
const widgetFactory = KL.widgets['m4-century/century-ruler'];
const M = widgetFactory.model;
const lesson = KL.lessons['m4-century'];
const steps = lesson.steps;
const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const checkOf = (id) => whyChecks.find((q) => q.id === id);
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);

/* ---------- pure model ---------- */
test('centuryOf and isRoundHundred cover boundaries and general years', () => {
  const cases = [
    [1, 1, false],
    [100, 1, true],
    [101, 2, false],
    [200, 2, true],
    [1000, 10, true],
    [1010, 11, false],
    [1148, 12, false],
    [1200, 12, true],
    [1250, 13, false],
    [1325, 14, false],
    [1420, 15, false],
    [1435, 15, false],
    [1500, 15, true],
    [1520, 16, false],
    [1600, 16, true],
    [1605, 17, false],
    [1700, 17, true],
    [1725, 18, false],
    [1784, 18, false],
    [1800, 18, true],
    [1801, 19, false],
    [1900, 19, true],
    [1901, 20, false],
    [2000, 20, true],
    [2001, 21, false],
    [2026, 21, false],
    [2100, 21, true]
  ];
  for (const [y, c, isRound] of cases) {
    assert.equal(M.centuryOf(y), c, 'year ' + y);
    assert.equal(M.isRoundHundred(y), isRound, 'round ' + y);
    const rng = M.centuryRange(c);
    assert.ok(y >= rng.start && y <= rng.end, `${y} inside ${rng.start}..${rng.end}`);
    assert.equal(rng.end - rng.start + 1, 100, 'each century has 100 years');
  }
  assert.throws(() => M.centuryOf(0));
  assert.throws(() => M.centuryOf(-5));
  assert.throws(() => M.centuryOf(19.5));
});

test('toRoman matches I..XXI and throws outside 1..39', () => {
  const want = [
    [1, 'I'], [2, 'II'], [4, 'IV'], [9, 'IX'], [10, 'X'], [11, 'XI'],
    [12, 'XII'], [14, 'XIV'], [15, 'XV'], [16, 'XVI'], [17, 'XVII'],
    [18, 'XVIII'], [19, 'XIX'], [20, 'XX'], [21, 'XXI']
  ];
  for (const [n, rom] of want) assert.equal(M.toRoman(n), rom, 'roman ' + n);
  assert.throws(() => M.toRoman(0));
  assert.throws(() => M.toRoman(40));
});

test('ruler markerX is linear across 1701..2100 and steps clamp cleanly', () => {
  assert.equal(M.markerX(1800), 112);
  assert.equal(M.markerX(1900), 200);
  assert.equal(M.markerX(2000), 288);
  assert.equal(M.markerX(2100), 376);
  assert.ok(M.markerX(1901) > M.markerX(1900) && M.markerX(1901) < M.markerX(2000));
  assert.equal(M.stepYear(1898, 1), 1899);
  assert.equal(M.stepYear(1898, 100), 1998);
  assert.equal(M.stepYear(1701, -100), 1701);
  assert.equal(M.stepYear(2100, 100), 2100);
  assert.equal(M.yearsBetween(1928, 2026), 98);
  assert.equal(M.yearsBetween(1965, 2025), 60);
  assert.equal(M.yearsBetween(1997, 2004), 7);
});

/* ---------- widget runtime test with real API surface and ctx = { done } ---------- */
function makeMockDom() {
  class Node {
    constructor(tag) {
      this.tagName = String(tag || 'div').toLowerCase();
      this.attrs = {};
      this.children = [];
      this.listeners = {};
      this.style = {};
      this._text = '';
      this._html = '';
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) { this.children.push(c); return c; }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; }
    get firstChild() { return this.children[0] || null; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this._html = String(v); }
    get innerHTML() { return this._html; }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    click() { (this.listeners.click || []).forEach((fn) => fn({ preventDefault() {} })); }
    findAll(pred, acc) {
      acc = acc || [];
      if (pred(this)) acc.push(this);
      this.children.forEach((c) => { if (c && c.findAll) c.findAll(pred, acc); });
      return acc;
    }
  }
  const head = new Node('head');
  const doc = {
    head,
    createElement: (t) => new Node(t),
    createElementNS: (_ns, t) => new Node(t),
    createTextNode: (s) => { const n = new Node('#text'); n._text = String(s); return n; },
    createDocumentFragment: () => new Node('#frag'),
    getElementById: () => null
  };
  return { Node, doc };
}

test('century-ruler widget completes all explore tasks via real button clicks and ctx.done', () => {
  const { doc } = makeMockDom();
  const prevUi = KL.ui;
  const prevCreate = KL.svg.create;
  const prevNode = KL.i18n.node;
  const host = doc.createElement('div');
  const doneIds = [];

  KL.i18n.node = (bi) => {
    const el = doc.createElement('span');
    el._text = typeof bi === 'string' ? bi : bi.vi;
    return el;
  };
  KL.svg.create = (w, h) => {
    const s = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    return s;
  };
  KL.ui = {
    addStyle() {},
    bi: (bi) => KL.i18n.node(bi),
    clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; },
    h(spec, attrs, children) {
      const parts = spec.split('.');
      const el = doc.createElement(parts[0] || 'div');
      if (attrs) Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (v == null || v === false) return;
        if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v);
      });
      (Array.isArray(children) ? children : children ? [children] : []).forEach((c) => { if (c) el.appendChild(c); });
      return el;
    }
  };

  try {
    const inst = widgetFactory(host, { done: (id) => { if (!doneIds.includes(id)) doneIds.push(id); } });
    assert.equal(typeof inst.destroy, 'function');
    const btns = host.findAll((n) => n.tagName === 'button');
    assert.equal(btns.length, 4);
    const btn = (delta) => btns.find((b) => b.getAttribute('data-delta') === String(delta));
    assert.ok(btn(-100) && btn(-1) && btn(1) && btn(100));

    // Default year is 1898 -> 2 clicks of +1 reaches 1900 (t-round)
    assert.deepEqual(doneIds, []);
    btn(1).click();
    assert.deepEqual(doneIds, []);
    btn(1).click();
    assert.deepEqual(doneIds, ['t-round']);

    // 1 more click of +1 reaches 1901 (t-cross)
    btn(1).click();
    assert.deepEqual(doneIds, ['t-round', 't-cross']);

    // 1 click of +100 reaches 2001 (t-jump)
    btn(100).click();
    assert.deepEqual(doneIds, ['t-round', 't-cross', 't-jump']);

    // Check widget SVG bands count and width
    const svgEl = host.findAll((n) => n.tagName === 'svg')[0];
    const bands = [...svgEl.innerHTML.matchAll(/class="cent-band[^"]*"[^>]*\swidth="(\d+)"/g)].map((m) => Number(m[1]));
    assert.deepEqual(bands, [88, 88, 88, 88]);
  } finally {
    KL.ui = prevUi;
    KL.svg.create = prevCreate;
    KL.i18n.node = prevNode;
  }

  const taskIds = steps.explore.tasks.map((t) => t.id);
  assert.deepEqual([...doneIds].sort(), [...taskIds].sort());
});

/* ---------- SVG proportions, counts and font sizes ---------- */
test('SVG figures draw exact bar ratios, band counts and readable font sizes', () => {
  const chain1 = steps.why.blocks.filter((b) => b.type === 'chain')[0].items;
  const bar100 = Number(chain1[0].svg.match(/class="bar-100"[^>]*\swidth="(\d+)"/)[1]);
  const bar50 = Number(chain1[0].svg.match(/class="bar-50"[^>]*\swidth="(\d+)"/)[1]);
  assert.equal(bar100, 300);
  assert.equal(bar50, 150);
  assert.equal(bar100 / bar50, 100 / 50, '100-year bar is exactly twice the 50-year bar');

  const bands = [...chain1[1].svg.matchAll(/class="band"[^>]*\swidth="(\d+)"/g)].map((m) => Number(m[1]));
  assert.deepEqual(bands, [160, 160], 'centuries I and II have equal width');

  const cabinets = (steps.hook.figure.svg.match(/class="cabinet"/g) || []).length;
  assert.equal(cabinets, 2);

  const mapBands = (steps.summary.figure.svg.match(/class="map-band"/g) || []).length;
  assert.equal(mapBands, 4);

  const tlCards = (applyOf('m4ct-a3').figure.svg.match(/class="tl-card"/g) || []).length;
  assert.equal(tlCards, 3);

  const svgs = [];
  (function walk(o) {
    if (o && typeof o === 'object') {
      for (const [k, v] of Object.entries(o)) {
        if (k === 'svg' && typeof v === 'string') svgs.push(v);
        else walk(v);
      }
    }
  })(lesson);
  assert.ok(svgs.length >= 8);
  for (const svg of svgs) {
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(vb && Number(vb[1]) === 400, 'viewBox width is 400');
    for (const m of svg.matchAll(/<text([^>]*)>/g)) {
      if (/class="en"/.test(m[1])) continue;
      const fsMatch = m[1].match(/font-size="([\d.]+)"/);
      assert.ok(fsMatch && Number(fsMatch[1]) >= 22, 'VI/number font-size >= 22: ' + m[0]);
    }
  }
});

/* ---------- verify every answer from pure model ---------- */
test('every lesson question answer matches the pure model', () => {
  assert.equal(steps.hook.answer, 1);
  assert.equal(M.toRoman(M.centuryOf(1900)), 'XIX');

  assert.equal(M.toRoman(M.centuryOf(1010)), 'XI');
  assert.ok(checkOf('m4ct-c1').options.find((o) => o.correct).text.vi.includes('XI'));

  assert.equal(M.yearsBetween(1965, 2025), 60);
  assert.ok(checkOf('m4ct-c2').options.find((o) => o.correct).text.vi.includes('60'));

  assert.equal(M.isRoundHundred(1600), true);
  assert.equal(M.toRoman(M.centuryOf(1600)), 'XVI');
  assert.ok(practiceOf('m4ct-p1').options.find((o) => o.correct).text.vi.includes('XVI'));

  const p2 = practiceOf('m4ct-p2');
  const expectedBuckets = { 15: 'c15', 17: 'c17', 18: 'c18' };
  for (const it of p2.items) {
    const yr = Number(it.text.en.match(/\d{4}/)[0]);
    assert.equal(it.bucket, expectedBuckets[M.centuryOf(yr)], 'item year ' + yr);
  }

  const rng12 = { ...M.centuryRange(12) };
  assert.deepEqual(rng12, { start: 1101, end: 1200 });
  assert.equal(M.centuryOf(1148), 12);
  assert.ok(practiceOf('m4ct-p3').options.find((o) => o.correct).text.vi.includes('1101 đến 1200'));

  assert.equal(practiceOf('m4ct-p4').answer, 1954 + 100);
  assert.equal(practiceOf('m4ct-p4').answer, 2054);

  assert.equal(M.toRoman(M.centuryOf(1325)), 'XIV');
  assert.ok(practiceOf('m4ct-p5').options.find((o) => o.correct).text.vi.includes('XIV'));
  assert.equal(practiceOf('m4ct-p5').kind, 'connect');
  assert.ok(practiceOf('m4ct-p5').figure && practiceOf('m4ct-p5').figure.svg);

  assert.equal(M.yearsBetween(1928, 2026), 98);
  assert.ok(M.yearsBetween(1928, 2026) <= 100);
  assert.ok(applyOf('m4ct-a1').options.find((o) => o.correct).text.vi.includes('98'));

  assert.equal(applyOf('m4ct-a2').answer, 1982 + 50);
  assert.equal(applyOf('m4ct-a2').answer, 2032);

  assert.equal(applyOf('m4ct-a3').kind, 'real-world');
  assert.equal(M.toRoman(M.centuryOf(1250)), 'XIII');
  assert.equal(M.toRoman(M.centuryOf(1520)), 'XVI');
  assert.equal(M.toRoman(M.centuryOf(1800)), 'XVIII');
  assert.ok(applyOf('m4ct-a3').options.find((o) => o.correct).text.vi.includes('1520'));

  // 10 total questions, unique ids, all non-open
  const allQs = [...whyChecks, ...steps.practice.questions, ...steps.apply.questions];
  assert.equal(allQs.length, 10);
  assert.equal(new Set(allQs.map((q) => q.id)).size, 10);
  assert.ok(allQs.every((q) => q.type !== 'open'));

  // summary links cover prerequisite and related lessons
  const linked = steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('m4-big-numbers') && linked.includes('m3-roman') && linked.includes('m3-clock'));

  // widget source calls ctx.done for every explore task
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'm4-century', 'widgets.js'), 'utf8');
  const ticked = [...new Set([...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((m) => m[1]))].sort();
  assert.deepEqual(ticked, [...steps.explore.tasks.map((t) => t.id)].sort());
});

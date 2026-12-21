/* Pure model, widget interaction, equal-part coordinate checks, font sizes and answers for m5-difference-ratio (Toán 5). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m5-difference-ratio'] });
const widgetFactory = KL.widgets['m5-difference-ratio/bar-ratio'];
const M = widgetFactory.model;
const lesson = KL.lessons['m5-difference-ratio'];
const steps = lesson.steps;
const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const checkOf = (id) => whyChecks.find((q) => q.id === id);
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);

/* ---------- pure model ---------- */
test('bar-ratio model solves exact difference-ratio cases and rejects invalid/indivisible diagrams', () => {
  // Hook: 1:3, diff 12 -> unit 6, small 6, big 18
  assert.deepEqual({ ...M.solve(1, 3, 12) }, { valid: true, reason: 'ok', diffParts: 2, unit: 6, small: 6, big: 18 });
  // Why worked example: 2:5, diff 21 -> unit 7, small 14, big 35
  assert.deepEqual({ ...M.solve(2, 5, 21) }, { valid: true, reason: 'ok', diffParts: 3, unit: 7, small: 14, big: 35 });
  assert.equal(M.verifyPair(14, 35, 21, 2, 5), true);

  // Widget cases
  assert.deepEqual({ ...M.solve(1, 4, 15) }, { valid: true, reason: 'ok', diffParts: 3, unit: 5, small: 5, big: 20 });
  assert.deepEqual({ ...M.solve(2, 5, 30) }, { valid: true, reason: 'ok', diffParts: 3, unit: 10, small: 20, big: 50 });
  assert.deepEqual({ ...M.solve(2, 5, 42) }, { valid: true, reason: 'ok', diffParts: 3, unit: 14, small: 28, big: 70 });

  // Invalid / indivisible
  assert.equal(M.solve(4, 4, 15).valid, false);
  assert.equal(M.solve(4, 4, 15).reason, 'order');
  assert.equal(M.solve(1, 5, 15).valid, false);
  assert.equal(M.solve(1, 5, 15).reason, 'indivisible');

  // Lesson questions
  assert.equal(M.solve(1, 5, 36).diffParts, 4);
  assert.equal(M.solve(3, 5, 32).small, 48);
  assert.equal(M.solve(3, 5, 32).unit, 16);
  assert.equal(M.solve(3, 5, 40).unit, 20);
  assert.equal(M.solve(2, 5, 27).small * 2, M.solve(2, 5, 54).small);
  assert.equal(M.solve(2, 5, 27).big * 2, M.solve(2, 5, 54).big);
  assert.equal(M.solve(3, 7, 36).big, 63);
  assert.equal(M.solve(2, 5, 33).unit, 11);
  assert.equal(M.solve(1, 4, 135000).small, 45000);
  assert.equal(M.solve(1, 3, 72).small, 36);
  assert.equal(Math.ceil(M.solve(1, 3, 72).small / 5), 8);
  assert.equal(M.solve(1, 3, 24).small, 12);

  // Classify checks (a4)
  assert.equal(M.verifyPair(39, 65, 26, 3, 5), true);
  assert.equal(M.verifyPair(17, 51, 34, 1, 3), true);
  assert.equal(M.verifyPair(15, 25, 26, 3, 5), false);
  assert.equal(M.verifyPair(10, 44, 34, 1, 3), false);
});

/* ---------- widget runtime test (real API surface, ctx = { done }) ---------- */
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
  return {
    doc: {
      head: new Node('head'),
      createElement: (t) => new Node(t),
      createElementNS: (_ns, t) => new Node(t),
      createTextNode: (s) => { const n = new Node('#text'); n._text = String(s); return n; },
      createDocumentFragment: () => new Node('#frag'),
      getElementById: () => null
    }
  };
}

test('bar-ratio widget completes tasks in <= 3 clicks and draws equal parts + exact gap bracket', () => {
  const { doc } = makeMockDom();
  const prevUi = KL.ui, prevCreate = KL.svg.create, prevNode = KL.i18n.node;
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
      const el = doc.createElement(spec.split('.')[0] || 'div');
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

  function bracketSpan(svgHtml) {
    const m = svgHtml.match(/class="gap-bracket" d="M([\d.]+),178 V188 H([\d.]+) V178"/);
    return Number(m[2]) - Number(m[1]);
  }

  try {
    const inst = widgetFactory(host, { done: (id) => { if (!doneIds.includes(id)) doneIds.push(id); } });
    assert.equal(typeof inst.destroy, 'function');
    const svgEl = host.findAll((n) => n.tagName === 'svg')[0];
    const btn = (attr, val) => host.findAll((n) => n.tagName === 'button' && n.getAttribute(attr) === String(val))[0];

    // Default: 1 : 4, diff 15 -> 1 small part + 4 big parts (all 44 px), gap bracket = 3 * 44 = 132 px
    assert.deepEqual(doneIds, []);
    const s0 = [...svgEl.innerHTML.matchAll(/class="part-small"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
    const b0 = [...svgEl.innerHTML.matchAll(/class="part-big[^"]*"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
    assert.deepEqual(s0, [44]);
    assert.deepEqual(b0, [44, 44, 44, 44]);
    assert.equal(bracketSpan(svgEl.innerHTML), 3 * M.PART_PX);

    // 3 clicks: small + (2), big + (5), diff 30 -> t-build-2-5
    btn('data-act', 'small-plus').click();
    btn('data-act', 'big-plus').click();
    btn('data-diff', 30).click();
    assert.deepEqual(doneIds, ['t-build-2-5']);
    const s1 = [...svgEl.innerHTML.matchAll(/class="part-small"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
    const b1 = [...svgEl.innerHTML.matchAll(/class="part-big[^"]*"[^>]*\swidth="([\d.]+)"/g)].map((m) => Number(m[1]));
    assert.deepEqual(s1, [44, 44]);
    assert.deepEqual(b1, [44, 44, 44, 44, 44]);
    assert.equal(bracketSpan(svgEl.innerHTML), 3 * M.PART_PX);

    // 1 click: diff 42 -> t-change-diff
    btn('data-diff', 42).click();
    assert.deepEqual(doneIds, ['t-build-2-5', 't-change-diff']);
  } finally {
    KL.ui = prevUi;
    KL.svg.create = prevCreate;
    KL.i18n.node = prevNode;
  }

  assert.deepEqual([...doneIds].sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
});

/* ---------- SVG equal-part proportions and font sizes ---------- */
test('every bar diagram draws equal segments matching its ratio and uses font-size >= 22', () => {
  const widths = (svg, cls) => [...svg.matchAll(new RegExp('class="' + cls + '[^"]*"[^>]*\\swidth="([\\d.]+)"', 'g'))].map((m) => Number(m[1]));

  // Hook: 1 vs 3 segments of 76 px
  assert.deepEqual(widths(steps.hook.figure.svg, 'hook-s'), [76]);
  assert.deepEqual(widths(steps.hook.figure.svg, 'hook-b'), [76, 76, 76]);

  // Chain 1: 2 vs 5 (50 px), 1 vs 3 (76 px), 2 vs 5 (52 px)
  const chains = steps.why.blocks.filter((b) => b.type === 'chain');
  assert.deepEqual(widths(chains[0].items[0].svg, 'c1-s'), [50, 50]);
  assert.deepEqual(widths(chains[0].items[0].svg, 'c1-b'), [50, 50, 50, 50, 50]);
  assert.deepEqual(widths(chains[0].items[1].svg, 'c1-t-s'), [76]);
  assert.deepEqual(widths(chains[0].items[1].svg, 'c1-t-b'), [76, 76, 76]);
  assert.deepEqual(widths(chains[0].items[2].svg, 'c1-g-s'), [52, 52]);
  assert.deepEqual(widths(chains[0].items[2].svg, 'c1-g-b'), [52, 52, 52, 52, 52]);

  // p1 shelf: 3 vs 5 segments of 50 px
  assert.deepEqual(widths(practiceOf('m5dr-p1').figure.svg, 'p1-s'), [50, 50, 50]);
  assert.deepEqual(widths(practiceOf('m5dr-p1').figure.svg, 'p1-b'), [50, 50, 50, 50, 50]);

  // p5 connect: 2 vs 5 in both boxes (36 px each)
  const cnSvg = practiceOf('m5dr-p5').figure.svg;
  assert.deepEqual(widths(cnSvg, 'cn-ds'), [36, 36]);
  assert.deepEqual(widths(cnSvg, 'cn-db'), [36, 36, 36, 36, 36]);
  assert.deepEqual(widths(cnSvg, 'cn-ss'), [36, 36]);
  assert.deepEqual(widths(cnSvg, 'cn-sb'), [36, 36, 36, 36, 36]);

  // Summary flowchart: 4 steps
  assert.equal((steps.summary.figure.svg.match(/class="flow-step"/g) || []).length, 4);

  // ViewBox width 400 and VI/number font-size >= 22 everywhere
  const svgs = [];
  (function walk(o) {
    if (o && typeof o === 'object') {
      for (const [k, v] of Object.entries(o)) {
        if (k === 'svg' && typeof v === 'string') svgs.push(v);
        else walk(v);
      }
    }
  })(lesson);
  assert.ok(svgs.length >= 12);
  for (const svg of svgs) {
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(vb && Number(vb[1]) === 400, 'viewBox width = 400');
    for (const m of svg.matchAll(/<text([^>]*)>/g)) {
      if (/class="en"/.test(m[1])) continue;
      const fs = m[1].match(/font-size="([\d.]+)"/);
      assert.ok(fs && Number(fs[1]) >= 22, 'VI/number font-size >= 22: ' + m[0]);
    }
  }
});

/* ---------- verify every answer and lesson structure ---------- */
test('every question answer matches independent math and lesson metadata is complete', () => {
  assert.equal(steps.hook.answer, 1);
  assert.ok(checkOf('m5dr-c1').options.find((o) => o.correct).text.vi.startsWith('4 phần'));
  assert.ok(practiceOf('m5dr-p1').options.find((o) => o.correct).text.vi.includes('48 quyển'));
  assert.ok(practiceOf('m5dr-p2').options.find((o) => o.correct).text.vi.includes('5 − 3 = 2'));
  assert.ok(practiceOf('m5dr-p3').options.find((o) => o.correct).text.vi.includes('gấp đôi'));
  assert.equal(practiceOf('m5dr-p4').answer, 63);
  assert.equal(practiceOf('m5dr-p5').kind, 'connect');
  assert.ok(practiceOf('m5dr-p5').options.find((o) => o.correct).text.vi.includes('33 : 3'));
  assert.ok(applyOf('m5dr-a1').options.find((o) => o.correct).text.vi.includes('45 000'));
  assert.equal(applyOf('m5dr-a2').answer, 8);
  assert.ok(applyOf('m5dr-a3').options.find((o) => o.correct).text.vi.includes('12 tuổi'));
  assert.equal(applyOf('m5dr-a4').type, 'classify');
  assert.equal(applyOf('m5dr-a4').items.length, 4);

  const allQs = [...whyChecks, ...steps.practice.questions, ...steps.apply.questions];
  assert.equal(allQs.length, 10);
  assert.equal(new Set(allQs.map((q) => q.id)).size, 10);
  assert.ok(allQs.every((q) => q.type !== 'open'));

  // Rules 17 & 93: neither uniquely longest nor uniquely shortest > 1/3 in VI or EN
  const mcqs = allQs.filter((q) => q.type === 'mcq');
  for (const lang of ['vi', 'en']) {
    let nLong = 0, nShort = 0;
    for (const q of mcqs) {
      const lens = q.options.map((o) => o.text[lang].length);
      const ci = q.options.findIndex((o) => o.correct);
      const mx = Math.max(...lens), mn = Math.min(...lens);
      if (lens[ci] === mx && lens.filter((l) => l === mx).length === 1) nLong++;
      if (lens[ci] === mn && lens.filter((l) => l === mn).length === 1) nShort++;
    }
    assert.ok(nLong / mcqs.length <= 1 / 3 + 1e-9, `${lang}: longest ${nLong}/${mcqs.length}`);
    assert.ok(nShort / mcqs.length <= 1 / 3 + 1e-9, `${lang}: shortest ${nShort}/${mcqs.length}`);
  }

  // Rule 92: no lesson IDs in learner-facing text
  const visible = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') { visible.push(o.vi, o.en); return; }
    for (const [k, v] of Object.entries(o)) {
      if (k === 'lesson' || k === 'id' || k === 'widget' || k === 'url') continue;
      if (k === 'svg' && typeof v === 'string') visible.push(v.replace(/<[^>]+>/g, ' '));
      else walk(v);
    }
  })(steps);
  for (const txt of visible) {
    assert.ok(!/\b[a-z]\d-[a-z0-9-]+\b/.test(txt), 'Rule 92: lesson ID leaked: ' + txt.slice(0, 120));
  }

  const linked = steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('m3-times-more-less') && linked.includes('m7-proportion'));

  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'm5-difference-ratio', 'widgets.js'), 'utf8');
  const ticked = [...new Set([...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((m) => m[1]))].sort();
  assert.deepEqual(ticked, [...steps.explore.tasks.map((t) => t.id)].sort());
});

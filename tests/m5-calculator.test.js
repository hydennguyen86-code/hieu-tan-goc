/* Pure model, widget interaction, proportional bar checks, font sizes, rule 92/93 checks and answers for m5-calculator (Toán 5). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m5-calculator'] });
const widgetFactory = KL.widgets['m5-calculator/calc-lab'];
const M = widgetFactory.model;
const lesson = KL.lessons['m5-calculator'];
const steps = lesson.steps;
const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const checkOf = (id) => whyChecks.find((q) => q.id === id);
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);

/* ---------- pure model ---------- */
test('calc-lab model implements basic vs scientific evaluation, backspace, formatting, estimate check and remainders', () => {
  // Basic (left-to-right) vs Scientific (× ÷ before + −)
  assert.equal(M.evalBasic([6, '+', 2, '×', 5]), 40);
  assert.equal(M.evalSci([6, '+', 2, '×', 5]), 16);
  assert.equal(M.evalBasic([2, '+', 5, '×', 4]), 28);
  assert.equal(M.evalSci([2, '+', 5, '×', 4]), 22);
  assert.equal(M.evalBasic([150, '+', 25, '×', 8]), 1400);
  assert.equal(M.evalSci([150, '+', 25, '×', 8]), 350);

  // Backspace
  assert.equal(M.backspace('300'), '30');
  assert.equal(M.backspace('30'), '3');
  assert.equal(M.backspace('3'), '0');
  assert.equal(M.backspace(''), '0');

  // Screen vs Vietnamese formatting
  assert.equal(M.formatScreen(14.5), '14.5');
  assert.equal(M.formatVi(14.5), '14,5');
  assert.equal(M.formatScreen(462000), '462000');
  assert.equal(M.formatVi(462000), '462 000');
  assert.equal(M.formatScreen(9 / 4), '2.25');
  assert.equal(M.formatVi(9 / 4), '2,25');

  // Estimate check
  assert.equal(M.isNearEstimate(360, 360), true);
  assert.equal(M.isNearEstimate(3600, 360), false);
  assert.equal(M.isNearEstimate(819, 800), true);
  assert.equal(M.isNearEstimate(9880, 1000), false);
  assert.equal(M.isNearEstimate(306, 300), true);
  assert.equal(M.isNearEstimate(2650, 7000), false);
  assert.equal(M.isNearEstimate(5320000, 600000), false);
  assert.equal(M.isNearEstimate(87500, 750000), false);

  // Remainders from calculator
  assert.deepEqual({ ...M.remainderFromCalc(19, 5) }, { quotient: 3, remainder: 4, screen: '3.8' });
  assert.deepEqual({ ...M.remainderFromCalc(25, 4) }, { quotient: 6, remainder: 1, screen: '6.25' });
  assert.deepEqual({ ...M.remainderFromCalc(143, 8) }, { quotient: 17, remainder: 7, screen: '17.875' });

  // Unit prices (a1)
  assert.equal(102000 / 12, 8500);
  assert.equal(126000 / 15, 8400);
  assert.ok(126000 / 15 < 102000 / 12);

  // Pure stepKey transitions
  let s = { mode: 'basic', tokens: [12, '×'], entry: '300', estimate: 360, result: null, evaluated: false };
  s = M.stepKey(s, 'DEL');
  assert.equal(s.entry, '30');
  s = M.stepKey(s, '=');
  assert.equal(s.result, 360);
  assert.equal(s.evaluated, true);
  s = M.stepKey(s, 'AC');
  assert.equal(s.entry, '0');
  assert.deepEqual([...s.tokens], []);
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

test('calc-lab widget completes all 3 explore tasks in <= 3 clicks each via real button clicks', () => {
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

  try {
    const inst = widgetFactory(host, { done: (id) => { if (!doneIds.includes(id)) doneIds.push(id); } });
    assert.equal(typeof inst.destroy, 'function');
    const svgEl = host.findAll((n) => n.tagName === 'svg')[0];
    const btn = (attr, val) => host.findAll((n) => n.tagName === 'button' && n.getAttribute(attr) === String(val))[0];

    // Default: 12 × 300 loaded
    assert.deepEqual(doneIds, []);
    assert.ok(svgEl.innerHTML.includes('>300<'));

    // Task 1 (2 clicks): DEL -> = -> 360
    btn('data-key', 'DEL').click();
    assert.ok(svgEl.innerHTML.includes('>30<'));
    btn('data-key', '=').click();
    assert.ok(svgEl.innerHTML.includes('>360<'));
    assert.deepEqual(doneIds, ['t-fix-del']);

    // Task 2 (2 clicks): preset order (40 in basic) -> switch to sci (16)
    btn('data-preset', 'order').click();
    assert.ok(svgEl.innerHTML.includes('>40<'));
    btn('data-mode', 'sci').click();
    assert.ok(svgEl.innerHTML.includes('>16<'));
    assert.deepEqual(doneIds, ['t-fix-del', 't-switch-mode']);

    // Task 3 (1 click): AC -> 0
    btn('data-key', 'AC').click();
    assert.ok(svgEl.innerHTML.includes('>0<'));
    assert.deepEqual(doneIds, ['t-fix-del', 't-switch-mode', 't-clear-ac']);
  } finally {
    KL.ui = prevUi;
    KL.svg.create = prevCreate;
    KL.i18n.node = prevNode;
  }

  assert.deepEqual([...doneIds].sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
});

/* ---------- SVG proportions, font sizes, and rule 92/93 checks ---------- */
test('SVG figures have proportional bars, font-size >= 22, and no lesson IDs in learner text', () => {
  const chains = steps.why.blocks.filter((b) => b.type === 'chain');
  // Chain 2 item 0: 800 (28 px) vs 7790 (272.65 px) -> exact ratio 7790 / 800
  const estW = Number(chains[1].items[0].svg.match(/class="est-bar"[^>]*\swidth="([\d.]+)"/)[1]);
  const errW = Number(chains[1].items[0].svg.match(/class="err-bar"[^>]*\swidth="([\d.]+)"/)[1]);
  assert.ok(Math.abs(errW / estW - 7790 / 800) < 0.01);

  // Summary grid has 4 tiles
  assert.equal((steps.summary.figure.svg.match(/class="sum-tile"/g) || []).length, 4);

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
  assert.ok(svgs.length >= 10);
  for (const svg of svgs) {
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(vb && Number(vb[1]) === 400, 'viewBox width = 400');
    for (const m of svg.matchAll(/<text([^>]*)>/g)) {
      if (/class="en"/.test(m[1])) continue;
      const fs = m[1].match(/font-size="([\d.]+)"/);
      assert.ok(fs && Number(fs[1]) >= 22, 'VI/number font-size >= 22: ' + m[0]);
    }
  }

  // Rule 92: no lesson IDs like m5-decimals in visible strings
  const visible = [];
  (function walk(o, key) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') { visible.push(o.vi, o.en); return; }
    for (const [k, v] of Object.entries(o)) {
      if (k === 'lesson' || k === 'id' || k === 'widget' || k === 'url') continue;
      if (k === 'svg' && typeof v === 'string') visible.push(v.replace(/<[^>]+>/g, ' '));
      else walk(v, k);
    }
  })(steps);
  for (const txt of visible) {
    assert.ok(!/\b[a-z]\d-[a-z0-9-]+\b/.test(txt), 'Rule 92: lesson ID leaked into learner text: ' + txt.slice(0, 120));
  }
});

/* ---------- verify every answer, metadata and option-length balance (Rules 17 & 93) ---------- */
test('every question answer matches independent math and satisfies Rules 17 and 93', () => {
  assert.equal(steps.hook.answer, 3);
  assert.ok(checkOf('m5ca-c1').options.find((o) => o.correct).text.vi.includes('DEL'));
  assert.ok(checkOf('m5ca-c2').options.find((o) => o.correct).text.vi.includes('dư đúng là 1'));
  assert.ok(practiceOf('m5ca-p1').options.find((o) => o.correct).text.vi.includes('400 000'));
  assert.ok(practiceOf('m5ca-p2').options.find((o) => o.correct).text.vi.includes('1400 (sai)'));
  assert.equal(practiceOf('m5ca-p3').kind, 'connect');
  assert.ok(practiceOf('m5ca-p3').options.find((o) => o.correct).text.vi.startsWith('14,5'));
  assert.equal(practiceOf('m5ca-p4').type, 'classify');
  assert.equal(practiceOf('m5ca-p4').items.length, 4);
  assert.ok(applyOf('m5ca-a1').options.find((o) => o.correct).text.vi.startsWith('Gói B'));
  assert.equal(applyOf('m5ca-a2').answer, 7);
  assert.ok(applyOf('m5ca-a3').options.find((o) => o.correct).text.vi.includes('thiếu một số 0'));
  assert.ok(applyOf('m5ca-a4').options.find((o) => o.correct).text.vi.startsWith('2 m 25 cm'));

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

  const linked = steps.summary.links.map((l) => l.lesson);
  assert.ok(linked.includes('m5-decimals') && linked.includes('m4-compare-round') && linked.includes('m3-expressions'));

  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'm5-calculator', 'widgets.js'), 'utf8');
  const ticked = [...new Set([...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((m) => m[1]))].sort();
  assert.deepEqual(ticked, [...steps.explore.tasks.map((t) => t.id)].sort());
});

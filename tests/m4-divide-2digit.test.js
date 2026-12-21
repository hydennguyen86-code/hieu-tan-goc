/* Pure model, exact vertical-division column alignment checks, recalculated answers,
 * and real-path widget task test for m4-divide-2digit (Toán 4, CT GDPT 2018). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m4-divide-2digit'] });
const M = KL.widgets['m4-divide-2digit/trial-quotient'].model;
const lesson = KL.lessons['m4-divide-2digit'];
const steps = lesson.steps;

const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const allScored = [...steps.practice.questions, ...steps.apply.questions];
const findQ = (id) => [...whyChecks, ...allScored].find((q) => q.id === id);

test('pure model: tryQuotient, divSteps, checkDiv, round10 agree with JS arithmetic', () => {
  assert.equal(M.round10(22), 20);
  assert.equal(M.round10(28), 30);
  assert.equal(M.round10(34), 30);
  assert.equal(M.round10(38), 40);

  // Trial quotient statuses
  assert.equal(M.tryQuotient(162, 27, 5).status, 'too-small');
  assert.equal(M.tryQuotient(162, 27, 6).status, 'ok');
  assert.equal(M.tryQuotient(162, 27, 7).status, 'too-big');

  assert.equal(M.tryQuotient(192, 34, 6).status, 'too-big');
  assert.equal(M.tryQuotient(192, 34, 6).over, 12);
  assert.equal(M.tryQuotient(192, 34, 5).status, 'ok');
  assert.equal(M.tryQuotient(192, 34, 5).rem, 22);

  assert.equal(M.tryQuotient(315, 38, 7).status, 'too-small');
  assert.equal(M.tryQuotient(315, 38, 7).rem, 49);
  assert.equal(M.tryQuotient(315, 38, 8).status, 'ok');
  assert.equal(M.tryQuotient(315, 38, 8).rem, 11);

  const pairs = [
    [215, 28], [176, 22], [234, 39], [172, 24], [165, 29],
    [4896, 24], [288, 32], [218, 36], [335, 43],
    [5185, 17], [713, 23], [247, 33], [835, 25], [670, 46], [882, 21]
  ];
  for (const [a, d] of pairs) {
    const r = M.divSteps(a, d);
    assert.equal(r.quotient, Math.floor(a / d), `${a} / ${d} quotient`);
    assert.equal(r.remainder, a % d, `${a} % ${d} remainder`);
    assert.equal(M.checkDiv(a, d, r.quotient, r.remainder), true);
    assert.equal(M.checkDiv(a, d, r.quotient - 1, r.remainder + d), false, 'rem >= d rejected');
  }
  assert.throws(() => M.divSteps(100, 9));
});

test('vertical division SVGs align every digit cleanly to its column x-coordinate', () => {
  const dgRe = /<text class="dg" data-row="([\w-]+)" data-col="(\d+)" x="([\d.]+)" y="([\d.]+)"[^>]*>(\d+)<\/text>/g;
  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) {
      if (k === 'svg' && typeof v === 'string' && v.includes('class="col-div"')) svgs.push(v);
      else walk(v);
    }
  })(lesson);
  for (const p of M.PRESETS) svgs.push(M.trialSvg(p.a, p.d, p.startQ));
  assert.ok(svgs.length >= 9, 'found vertical division SVGs: ' + svgs.length);

  for (const svg of svgs) {
    const digits = [...svg.matchAll(dgRe)].map((m) => ({
      row: m[1], col: Number(m[2]), x: Number(m[3]), y: Number(m[4]), txt: m[5]
    }));
    // Check dividend-side rows (a, prod, rem, line-*) share exact x-coordinate per data-col
    const leftSide = digits.filter((d) => d.row !== 'd' && d.row !== 'q');
    assert.ok(leftSide.length >= 2);
    const colXs = new Map();
    for (const dg of leftSide) {
      if (colXs.has(dg.col)) {
        assert.equal(dg.x, colXs.get(dg.col), `col ${dg.col} misaligned in ${dg.row}: ${dg.x} vs ${colXs.get(dg.col)}`);
      } else {
        colXs.set(dg.col, dg.x);
      }
    }
    // Quotient digits must increase left-to-right when multi-digit
    const qDigits = digits.filter((d) => d.row === 'q').sort((x, y) => x.col - y.col);
    for (let i = 1; i < qDigits.length; i++) {
      assert.ok(qDigits[i].x > qDigits[i - 1].x, 'quotient digits go left to right');
    }
  }
});

test('font sizes and viewBox width <= 400 across all lesson and widget SVGs (Rules 21, 77)', () => {
  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) {
      if (k === 'svg' && typeof v === 'string') svgs.push(v);
      else walk(v);
    }
  })(lesson);
  svgs.push(M.trialSvg(162, 27, 5));
  for (const svg of svgs) {
    const vb = /viewBox="0 0 (\d+) (\d+)"/.exec(svg);
    assert.ok(vb);
    const w = Number(vb[1]);
    assert.ok(w <= 400, 'viewBox width <= 400');
    for (const m of svg.matchAll(/<text([^>]*)>/g)) {
      if (/class="en"/.test(m[1])) continue;
      const sz = Number(/font-size="([\d.]+)"/.exec(m[1])[1]);
      assert.ok(sz >= 22, 'font-size >= 22, got ' + sz);
      assert.ok(sz * 340 / w >= 17.5);
    }
  }
});

test('recalculate every question answer independently', () => {
  // Hook: 215 ÷ 28 = 7 r 19 (index 0)
  assert.equal(steps.hook.answer, 0);
  assert.equal(Math.floor(215 / 28), 7);
  assert.equal(215 % 28, 19);
  assert.ok(28 * 8 > 215);

  // c1: 288 ÷ 32 -> round 32 -> 30 (32 * 9 = 288)
  assert.equal(M.round10(32), 30);
  assert.equal(288 / 32, 9);
  assert.match(findQ('m4d2-c1').options.find((o) => o.correct).text.vi, /^30/);

  // c2: 218 ÷ 36 try 5 -> 180 rem 38 >= 36 -> raise to 6 (36 * 6 = 216 r 2)
  assert.equal(218 - 36 * 5, 38);
  assert.equal(Math.floor(218 / 36), 6);
  assert.equal(218 % 36, 2);
  assert.match(findQ('m4d2-c2').options.find((o) => o.correct).text.vi, /6/);

  // p1: classify 6 trials
  const p1 = findQ('m4d2-p1');
  assert.equal(p1.type, 'classify');
  assert.equal(M.tryQuotient(130, 23, 6).status, 'too-big');
  assert.equal(M.tryQuotient(150, 24, 6).status, 'ok');
  assert.equal(M.tryQuotient(185, 28, 5).status, 'too-small');
  assert.equal(M.tryQuotient(260, 45, 6).status, 'too-big');
  assert.equal(M.tryQuotient(205, 33, 6).status, 'ok');
  assert.equal(M.tryQuotient(290, 39, 6).status, 'too-small');
  assert.equal(p1.items.filter((i) => i.bucket === 'too-big').length, 2);
  assert.equal(p1.items.filter((i) => i.bucket === 'ok').length, 2);
  assert.equal(p1.items.filter((i) => i.bucket === 'too-small').length, 2);

  // p2: what-if trial quotient 335 ÷ 43 -> try 8 gives 344 > 335 -> lower to 7 (301 r 34)
  assert.equal(M.tryQuotient(335, 43, 8).status, 'too-big');
  assert.equal(43 * 8, 344);
  assert.equal(M.tryQuotient(335, 43, 7).status, 'ok');
  assert.equal(335 - 43 * 7, 34);
  assert.match(findQ('m4d2-p2').options.find((o) => o.correct).text.vi, /\b7\b.*344/);

  // p3: find-error via quotient-digit estimation 5 185 ÷ 17 ≈ 5 000 ÷ 20 = 250 (3 digits) vs 35
  assert.equal(5185 / 17, 305);
  assert.equal(5000 / 20, 250);
  const p3 = findQ('m4d2-p3');
  assert.equal(p3.kind, 'find-error');
  assert.match(p3.options.find((o) => o.correct).text.vi, /250.*35/);

  // p4: numeric 713 ÷ 23 = 31 (< 35)
  assert.equal(713 / 23, 31);
  assert.equal(findQ('m4d2-p4').answer, 31);

  // p5: order estimate-test-lower-check for 247 ÷ 33 = 7 r 16 (trial 8 -> 264 > 247)
  assert.equal(M.tryQuotient(247, 33, 8).status, 'too-big');
  assert.equal(M.tryQuotient(247, 33, 7).status, 'ok');
  assert.equal(247 - 33 * 7, 16);
  assert.equal(findQ('m4d2-p5').type, 'order');
  assert.equal(findQ('m4d2-p5').items.length, 4);

  // a1: connect 835 ÷ 25 = 33 r 10 -> valid!
  const a1 = findQ('m4d2-a1');
  assert.equal(a1.kind, 'connect');
  assert.ok(a1.figure && typeof a1.figure.svg === 'string');
  assert.equal(M.checkDiv(835, 25, 33, 10), true);
  assert.match(a1.options.find((o) => o.correct).text.vi, /^Đúng/);

  // a2: round-up real-world — 670 ÷ 46 = 14 r 26 -> need 14 + 1 = 15 buses
  assert.equal(Math.floor(670 / 46), 14);
  assert.equal(670 % 46, 26);
  assert.equal(Math.ceil(670 / 46), 15);
  assert.match(findQ('m4d2-a2').options.find((o) => o.correct).text.vi, /^15 xe\b.*644.*26/);

  // a3: numeric 882 ÷ 21 = 42 km/day
  assert.equal(882 / 21, 42);
  assert.equal(findQ('m4d2-a3').answer, 42);

  // Summary links point to both related lessons
  const linkIds = steps.summary.links.map((l) => l.lesson);
  assert.ok(linkIds.includes('m3-mul-div'));
  assert.ok(linkIds.includes('m3-muldiv-100000'));
});

test('widget real execution path: button clicks complete all 3 auto tasks via ctx.done (Rules 78, 81)', () => {
  function mkEl(tag) {
    return {
      tagName: String(tag).toUpperCase(),
      attrs: {}, children: [], listeners: {}, style: {}, className: '', disabled: false, _text: '', _inner: '',
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k]; },
      appendChild(c) { this.children.push(c); return c; },
      removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); },
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      click() { if (!this.disabled) (this.listeners.click || []).forEach((fn) => fn({ target: this })); },
      get firstChild() { return this.children[0] || null; },
      get textContent() { return this._text; },
      set textContent(v) { this._text = String(v); this.children = []; },
      get innerHTML() { return this._inner; },
      set innerHTML(v) { this._inner = String(v); }
    };
  }
  function findAll(root, pred, acc) {
    acc = acc || [];
    if (pred(root)) acc.push(root);
    (root.children || []).forEach((c) => findAll(c, pred, acc));
    return acc;
  }
  const fakeDoc = {
    createElement: mkEl,
    createElementNS: (_, tag) => mkEl(tag),
    createTextNode: (t) => ({ nodeType: 3, textContent: String(t), children: [] }),
    createDocumentFragment: () => mkEl('#frag')
  };

  const vm = require('node:vm');
  const box = { document: fakeDoc, Math, JSON, Date, Object, Array, String, Number };
  box.globalThis = box; box.window = box;
  vm.createContext(box);
  const run = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), box, { filename: rel });
  run('js/kl.js');
  run('js/i18n.js');
  run('js/svg.js');
  box.KL.ui = {
    h(spec, attrs, children) {
      const parts = spec.split('.'), el = fakeDoc.createElement(parts[0] || 'div');
      if (parts.length > 1) el.className = parts.slice(1).join(' ');
      if (attrs) Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (v == null || v === false) return;
        if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'text') el.textContent = v;
        else el.setAttribute(k, v);
      });
      if (children != null) (Array.isArray(children) ? children : [children]).forEach((c) => {
        if (c) el.appendChild(typeof c === 'string' ? fakeDoc.createTextNode(c) : c);
      });
      return el;
    },
    bi: (text, tag, cls) => box.KL.i18n.node(text, tag, cls),
    clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; },
    addStyle() {}
  };
  run('lessons/m4-divide-2digit/widgets.js');

  const host = mkEl('div');
  const doneIds = [];
  const ctx = { done(id) { if (!doneIds.includes(id)) doneIds.push(id); } };
  const inst = box.KL.widgets['m4-divide-2digit/trial-quotient'](host, ctx);
  assert.equal(typeof inst.destroy, 'function');
  assert.equal(doneIds.length, 0);

  const btnPlus = findAll(host, (n) => n.attrs && n.attrs['data-role'] === 'q-plus')[0];
  const btnMinus = findAll(host, (n) => n.attrs && n.attrs['data-role'] === 'q-minus')[0];
  const presetBtn = (val) => findAll(host, (n) => n.attrs && n.attrs['data-value'] === val)[0];

  // Task 1: 162 ÷ 27 (start 5 -> +1 -> 6)
  btnPlus.click();
  assert.ok(doneIds.includes('t-162-27'));

  // Task 2: 192 ÷ 34 (start 6 -> -1 -> 5)
  presetBtn('p192').click();
  btnMinus.click();
  assert.ok(doneIds.includes('t-192-34'));

  // Task 3: 315 ÷ 38 (start 7 -> +1 -> 8)
  presetBtn('p315').click();
  btnPlus.click();
  assert.ok(doneIds.includes('t-315-38'));

  assert.deepEqual([...doneIds].sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
});

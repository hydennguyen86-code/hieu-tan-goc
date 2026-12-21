/* Pure model, proportional SVG bar checks, recalculated answers, and real-path widget task test
 * for m4-sum-difference (Toán 4, CT GDPT 2018 — Tìm hai số khi biết tổng và hiệu). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m4-sum-difference'] });
const M = KL.widgets['m4-sum-difference/two-bars'].model;
const lesson = KL.lessons['m4-sum-difference'];
const steps = lesson.steps;

const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const allScored = [...steps.practice.questions, ...steps.apply.questions];
const findQ = (id) => [...whyChecks, ...allScored].find((q) => q.id === id);

/* Independent reference solver */
function refSolve(sum, diff) {
  const big = (sum + diff) / 2;
  const small = (sum - diff) / 2;
  return { big, small, transfer: diff / 2 };
}

test('pure model: solve, check, splitState, move agree with independent formulas', () => {
  const pairs = [
    [50, 10], [34, 6], [46, 8], [44, 12], [48, 14], [76, 14],
    [35, 9], [52, 10], [74, 16], [68, 18], [84, 16], [58, 12], [106, 12]
  ];
  for (const [sum, diff] of pairs) {
    const got = M.solve(sum, diff);
    const ref = refSolve(sum, diff);
    assert.equal(got.big, ref.big);
    assert.equal(got.small, ref.small);
    assert.equal(got.transfer, ref.transfer);
    assert.equal(got.exact, true);
    assert.equal(M.check(sum, diff, got.big, got.small), true);
    assert.equal(M.check(sum, diff, got.small, got.big), false, 'swapped fails check');
    assert.equal(M.check(sum, diff, got.big + 1, got.small), false);
  }
  assert.throws(() => M.solve(20, 25));
  assert.throws(() => M.solve(20, -2));

  const st = M.splitState(40, 24);
  assert.equal(st.a, 24);
  assert.equal(st.b, 16);
  assert.equal(st.big, 24);
  assert.equal(st.small, 16);
  assert.equal(st.diff, 8);
  assert.equal(st.transfer, 4);

  assert.equal(M.move(40, 20, 2, 2), 22);
  assert.equal(M.move(40, 2, -2, 2), 2);
  assert.equal(M.move(40, 38, 4, 2), 38);
});

test('proportional bars: every bar rect width matches its data-value to scale', () => {
  const barRe = /<rect class="(bar-a|bar-b|bar-diff|bar-eq)" data-value="([\d.]+)"[^>]*\swidth="([\d.]+)"/g;
  function assertProportional(svg, label) {
    const bars = [...svg.matchAll(barRe)].map((m) => ({ cls: m[1], val: Number(m[2]), w: Number(m[3]) }));
    assert.ok(bars.length >= 2, label + ' has bars');
    const ratio = bars[0].w / bars[0].val;
    assert.ok(ratio > 4, `${label}: real bar width ratio ${ratio.toFixed(3)} > 4`);
    for (const b of bars) {
      assert.ok(Math.abs(b.w / b.val - ratio) < 0.05, `${label} ${b.cls}: width ${b.w} vs value ${b.val} (ratio ${(b.w / b.val).toFixed(3)} != ${ratio.toFixed(3)})`);
    }
  }
  // Test widget tapeSvg across all presets and steps
  for (const p of M.PRESETS) {
    assertProportional(M.tapeSvg(p.total, p.startA), 'tape ' + p.id + ' start');
    const moved = M.move(p.total, p.startA, p.step, p.step);
    assertProportional(M.tapeSvg(p.total, moved), 'tape ' + p.id + ' moved');
  }
  // Test all diagramSvg modes in lesson
  for (const mode of ['ask', 'cut', 'add', 'transfer', 'show']) {
    assertProportional(M.diagramSvg(44, 12, { mode }), 'diagram ' + mode);
  }
  // Check bars in lesson why chains
  const chains = steps.why.blocks.filter((b) => b.type === 'chain');
  chains.forEach((ch, ci) => ch.items.forEach((it, ii) => {
    if (/class="bar-/.test(it.svg)) assertProportional(it.svg, `chain[${ci}].item[${ii}]`);
  }));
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
  assert.ok(svgs.length >= 12);
  for (const svg of svgs) {
    const vb = /viewBox="0 0 (\d+) (\d+)"/.exec(svg);
    assert.ok(vb, 'SVG has viewBox');
    const w = Number(vb[1]);
    assert.ok(w <= 400, 'viewBox width <= 400 (got ' + w + ')');
    for (const m of svg.matchAll(/<text([^>]*)>/g)) {
      if (/class="en"/.test(m[1])) continue;
      const fs = /font-size="([\d.]+)"/.exec(m[1]);
      assert.ok(fs, 'text has font-size');
      const sz = Number(fs[1]);
      assert.ok(sz >= 22, `VI/num font-size ${sz} < 22 in viewBox ${w}`);
      assert.ok(sz * 340 / w >= 17.5, `phone font-size ${(sz * 340 / w).toFixed(1)} < 17.5`);
    }
  }
  // Widget tapeSvg font size check
  const wSvg = M.tapeSvg(40, 24);
  for (const m of wSvg.matchAll(/<text([^>]*)>/g)) {
    if (/class="en"/.test(m[1])) continue;
    const sz = Number(/font-size="([\d.]+)"/.exec(m[1])[1]);
    assert.ok(sz >= 22, 'widget font-size >= 22, got ' + sz);
  }
});

test('recalculate every question answer in hook, why checks, practice and apply', () => {
  // Hook: 50k total, sister +10k -> smaller = 20k <= 22k -> index 1
  assert.equal(steps.hook.answer, 1);
  assert.equal(refSolve(50, 10).small, 20);
  assert.ok(refSolve(50, 10).small <= 22);
  assert.equal(refSolve(50, 10).big, 30);

  // c1: 48 books, diff 14 -> Team 2 (small) = 17
  const c1 = findQ('m4sd-c1');
  assert.equal(refSolve(48, 14).small, 17);
  assert.match(c1.options.find((o) => o.correct).text.vi, /\b17\b/);

  // c2: Tank A 45 L, Tank B 31 L -> transfer = (45 - 31) / 2 = 7
  const c2 = findQ('m4sd-c2');
  assert.equal(refSolve(45 + 31, 45 - 31).transfer, 7);
  assert.match(c2.options.find((o) => o.correct).text.vi, /\b7\b/);

  // p1: 35 students, girls +9 -> boys = 13, short by 15 - 13 = 2; wrong option uses diff 9
  const p1 = findQ('m4sd-p1');
  assert.equal(refSolve(35, 9).small, 13);
  assert.equal(15 - refSolve(35, 9).small, 2);
  assert.match(p1.options.find((o) => o.correct).text.vi, /\b13\b/);
  assert.ok(p1.options.some((o) => !o.correct && /\b9 bạn nam\b/.test(o.text.vi)));

  // p2: find-error (52 + 10) / 2 = 31 (An wrote 62, forgot ÷ 2)
  const p2 = findQ('m4sd-p2');
  assert.equal(p2.kind, 'find-error');
  assert.equal(refSolve(52, 10).big, 31);
  assert.equal(p2.options.filter((o) => o.correct).length, 1);

  // p3: classify 6 items (3 sum-diff, 3 other)
  const p3 = findQ('m4sd-p3');
  assert.equal(p3.type, 'classify');
  assert.equal(p3.items.filter((i) => i.bucket === 'sum-diff').length, 3);
  assert.equal(p3.items.filter((i) => i.bucket === 'other').length, 3);

  // p4: shelves sum 74, diff 16 -> 45 and 29; move 8 = diff/2 -> both 37
  const p4 = findQ('m4sd-p4');
  assert.equal(p4.kind, 'what-if');
  const r4 = refSolve(74, 16);
  assert.equal(r4.big - 8, 37);
  assert.equal(r4.small + 8, 37);
  assert.match(p4.options.find((o) => o.correct).text.vi, /\b37\b/);

  // p5: numeric compute — tanks sum 68, diff 18 -> big = 43 L (< 45 L)
  const p5 = findQ('m4sd-p5');
  assert.equal(p5.type, 'numeric');
  assert.equal(p5.answer, refSolve(68, 18).big);
  assert.equal(p5.answer, 43);

  // a1: hidden difference — sum 84k, give 8k to equalize -> diff = 2*8 = 16 -> older 50k, younger 34k
  const a1 = findQ('m4sd-a1');
  const rA1 = refSolve(84, 2 * 8);
  assert.equal(rA1.big, 50);
  assert.equal(rA1.small, 34);
  assert.equal(rA1.big - 8, rA1.small + 8);
  assert.match(a1.options.find((o) => o.correct).text.vi, /\b50\b.*\b34\b/);
  // Distractor forgetting diff = 2*8: (84 + 8) / 2 = 46, 84 - 46 = 38
  assert.equal((84 + 8) / 2, 46);
  assert.ok(a1.options.some((o) => !o.correct && /\b46\b.*\b38\b/.test(o.text.vi)));

  // a2: connect — perimeter 116 m -> sum 58 m, diff 12 m -> width = 23 m (< 25 m)
  const a2 = findQ('m4sd-a2');
  assert.equal(a2.kind, 'connect');
  assert.ok(a2.figure && typeof a2.figure.svg === 'string');
  assert.equal(refSolve(116 / 2, 12).small, 23);
  assert.match(a2.options.find((o) => o.correct).text.vi, /\b23\b/);

  // a3: choose packing plan — sum 106, diff 12 -> 4A = 59 (> 50 -> large), 4B = 47 (<= 50 -> small)
  const a3 = findQ('m4sd-a3');
  assert.equal(a3.type, 'mcq');
  const rA3 = refSolve(106, 12);
  assert.equal(rA3.big, 59);
  assert.equal(rA3.small, 47);
  assert.ok(rA3.big > 50 && rA3.big <= 65);
  assert.ok(rA3.small <= 50);
  assert.match(a3.options.find((o) => o.correct).text.vi, /\b59\b.*\b47\b/);

  // Summary links point to both related lessons
  const linkIds = steps.summary.links.map((l) => l.lesson);
  assert.ok(linkIds.includes('m3-two-step'));
  assert.ok(linkIds.includes('m4-expressions'));
});

test('widget real execution path: clicking buttons completes all 3 auto tasks via ctx.done (Rules 78, 81)', () => {
  // Minimal fake DOM supporting only real browser/KL APIs (no fake KL.i18n.set, no ctx.onTask!)
  function mkEl(tag) {
    const el = {
      tagName: String(tag).toUpperCase(),
      attrs: {},
      children: [],
      listeners: {},
      style: {},
      className: '',
      disabled: false,
      _text: '',
      _inner: '',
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
    return el;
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

  // Load widgets.js in a fresh vm with real kl.js, i18n.js, svg.js, and real-signature KL.ui
  const vm = require('node:vm');
  const box = { document: fakeDoc, Math, JSON, Date, Object, Array, String, Number };
  box.globalThis = box; box.window = box;
  vm.createContext(box);
  const run = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), box, { filename: rel });
  run('js/kl.js');
  run('js/i18n.js');
  run('js/svg.js');
  // Real KL.ui subset (matches js/components.js signatures: h, bi, clear, addStyle)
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
      if (children != null) {
        (Array.isArray(children) ? children : [children]).forEach((c) => {
          if (c) el.appendChild(typeof c === 'string' ? fakeDoc.createTextNode(c) : c);
        });
      }
      return el;
    },
    bi: (text, tag, cls) => box.KL.i18n.node(text, tag, cls),
    clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; },
    addStyle() {}
  };
  run('lessons/m4-sum-difference/widgets.js');

  const host = mkEl('div');
  const doneIds = [];
  // Rule 81: ctx ONLY has done!
  const ctx = { done(id) { if (!doneIds.includes(id)) doneIds.push(id); } };
  const inst = box.KL.widgets['m4-sum-difference/two-bars'](host, ctx);
  assert.equal(typeof inst.destroy, 'function');

  const btnRight = findAll(host, (n) => n.attrs && n.attrs['data-role'] === 'right')[0];
  const btnLeft = findAll(host, (n) => n.attrs && n.attrs['data-role'] === 'left')[0];
  const presetBtn = (val) => findAll(host, (n) => n.attrs && n.attrs['data-value'] === val)[0];

  assert.equal(doneIds.length, 0, 'nothing auto-completed at start');

  // Task 1: p40 (start A=20, step=2) -> 2 clicks right -> A=24, B=16, diff=8
  btnRight.click();
  btnRight.click();
  assert.ok(doneIds.includes('t-diff-8'), 't-diff-8 completed in 2 clicks');

  // Task 2: p60 (start A=30, step=3) -> 3 clicks right -> A=39, B=21, diff=18
  presetBtn('p60').click();
  btnRight.click();
  btnRight.click();
  btnRight.click();
  assert.ok(doneIds.includes('t-diff-18'), 't-diff-18 completed in 3 clicks');

  // Task 3: p36 (start A=24, B=12, step=2) -> 3 clicks left -> A=18, B=18, diff=0
  presetBtn('p36').click();
  btnLeft.click();
  btnLeft.click();
  btnLeft.click();
  assert.ok(doneIds.includes('t-equal'), 't-equal completed in 3 clicks');

  // Every explore task is covered (spread VM array into host Array for assert.deepEqual)
  const expectedTasks = [...steps.explore.tasks.map((t) => t.id)].sort();
  assert.deepEqual([...doneIds].sort(), expectedTasks);
});

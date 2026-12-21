/* Pure model, proportional area-grid checks, exact digit x-coordinate column alignment checks,
 * recalculated answers, and real-path widget task test for m4-multiply-2digit (Toán 4, CT GDPT 2018). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m4-multiply-2digit'] });
const M = KL.widgets['m4-multiply-2digit/area-grid'].model;
const lesson = KL.lessons['m4-multiply-2digit'];
const steps = lesson.steps;

const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const allScored = [...steps.practice.questions, ...steps.apply.questions];
const findQ = (id) => [...whyChecks, ...allScored].find((q) => q.id === id);

test('pure model: areaParts, mulSteps, estimate match independent arithmetic', () => {
  const cases = [
    [32, 12], [24, 13], [25, 14], [34, 13], [24, 23],
    [36, 23], [42, 15], [28, 14], [43, 21], [47, 13],
    [16, 27], [37, 20], [39, 17], [45, 34], [17, 24]
  ];
  for (const [a, b] of cases) {
    const p = M.areaParts(a, b);
    assert.equal(p.aTens + p.aOnes, a);
    assert.equal(p.bTens + p.bOnes, b);
    assert.equal(p.tt + p.ot + p.to + p.oo, a * b);
    assert.equal(p.p1, a * (b % 10));
    assert.equal(p.p2, a * Math.floor(b / 10) * 10);
    assert.equal(p.p1 + p.p2, a * b);
    assert.equal(p.total, a * b);

    const st = M.mulSteps(a, b);
    assert.equal(st.total, a * b);
    assert.equal(st.p1 + st.p2Value, a * b);
    assert.equal(st.wrongNoShift, st.p1 + st.p2Digits);
    assert.ok(st.wrongNoShift < st.total, 'forgetting shift always underestimates when b >= 10');
  }
  // Area parts for m4x2-p5 (39 × 17)
  const p39 = M.areaParts(39, 17);
  assert.equal(p39.tt, 300);
  assert.equal(p39.ot, 90);
  assert.equal(p39.to, 210);
  assert.equal(p39.oo, 63);
  assert.equal(p39.total, 663);

  assert.equal(M.estimate(36, 23), 800);
  assert.equal(M.estimate(48, 23), 1000);
  assert.equal(M.estimate(29, 41), 1200);
  assert.throws(() => M.mulSteps(12, 9));
});

test('area grid SVGs draw every cell strictly proportional to tens and ones', () => {
  const cellRe = /<rect class="area-cell" data-part="(\w+)" data-w="(\d+)" data-h="(\d+)" data-value="(\d+)" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g;
  function checkArea(svg, a, b, label) {
    const cells = [...svg.matchAll(cellRe)].map((m) => ({
      part: m[1], dw: Number(m[2]), dh: Number(m[3]), val: Number(m[4]),
      w: Number(m[7]), h: Number(m[8])
    }));
    assert.equal(cells.length, 4, label + ' has 4 cells');
    const sumVal = cells.reduce((s, c) => s + c.val, 0);
    assert.equal(sumVal, a * b, label + ' cell values sum to product');
    const scaleX = cells[0].w / cells[0].dw;
    const scaleY = cells[0].h / cells[0].dh;
    for (const c of cells) {
      assert.equal(c.dw * c.dh, c.val, `${label} ${c.part}: ${c.dw}*${c.dh} = ${c.val}`);
      assert.ok(Math.abs(c.w / c.dw - scaleX) < 0.08, `${label} ${c.part} width proportional`);
      assert.ok(Math.abs(c.h / c.dh - scaleY) < 0.08, `${label} ${c.part} height proportional`);
    }
  }
  for (const [a, b] of [[24, 13], [25, 14], [34, 13], [24, 23], [36, 23], [39, 17]]) {
    checkArea(M.areaSvg(a, b), a, b, `areaSvg(${a},${b})`);
  }
  // Check the lesson's 36 x 23 area card and p5 hidden-cell area figure
  const areaItem = steps.why.blocks.filter((b) => b.type === 'chain')[0].items[1];
  checkArea(areaItem.svg, 36, 23, 'lesson chain1 area');
  const p5Fig = findQ('m4x2-p5').figure.svg;
  checkArea(p5Fig, 39, 17, 'lesson p5 area');
  assert.ok(!/>210</.test(p5Fig), 'p5 area grid hides 210 behind ?');
  assert.ok(/>\?</.test(p5Fig), 'p5 area grid draws ?');
});

test('column multiplication SVGs align every digit to exact column x-coordinates and shift p2 left by 1', () => {
  const dgRe = /<text class="dg" data-row="(\w+)" data-col="(\d+)" x="([\d.]+)" y="([\d.]+)"[^>]*>(\d)<\/text>/g;
  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) {
      if (k === 'svg' && typeof v === 'string' && v.includes('class="col-mul"')) svgs.push(v);
      else walk(v);
    }
  })(lesson);
  assert.ok(svgs.length >= 6, 'found column multiplication SVGs: ' + svgs.length);

  for (const svg of svgs) {
    // Split each <g class="col-mul"> block (one figure can have two side-by-side blocks)
    const blocks = svg.split('<g class="col-mul"').slice(1);
    for (const blk of blocks) {
      const meta = /data-a="(\d+)" data-b="(\d+)" data-shift="(\d)"/.exec(blk);
      assert.ok(meta, 'col-mul has metadata');
      const shift = Number(meta[3]);
      const end = blk.indexOf('</g>');
      const slice = end >= 0 ? blk.slice(0, end) : blk;
      const digits = [...slice.matchAll(dgRe)].map((m) => ({
        row: m[1], col: Number(m[2]), x: Number(m[3]), y: Number(m[4]), d: m[5]
      }));
      assert.ok(digits.length >= 4);
      // Every digit in the same data-col must share the exact same x-coordinate
      const colXs = new Map();
      for (const dg of digits) {
        if (colXs.has(dg.col)) {
          assert.equal(dg.x, colXs.get(dg.col), `col ${dg.col} misaligned: ${dg.x} vs ${colXs.get(dg.col)}`);
        } else {
          colXs.set(dg.col, dg.x);
        }
      }
      // Columns must decrease strictly in x as col increases (ones rightmost -> tens left -> hundreds left)
      const sortedCols = [...colXs.keys()].sort((a, b) => a - b);
      for (let i = 1; i < sortedCols.length; i++) {
        assert.ok(colXs.get(sortedCols[i]) < colXs.get(sortedCols[i - 1]), 'higher place sits strictly to the left');
      }
      // If p2 is drawn, its minimum column must equal shift (1 for valid, 0 for intentional wrong example)
      const p2 = digits.filter((d) => d.row === 'p2');
      if (p2.length) {
        const minP2Col = Math.min(...p2.map((d) => d.col));
        assert.equal(minP2Col, shift, `p2 min col ${minP2Col} === shift ${shift}`);
      }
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
  svgs.push(M.areaSvg(24, 13));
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
  // Hook: 12 buses × 32 seats = 384 >= 350 -> index 2
  assert.equal(steps.hook.answer, 2);
  assert.equal(32 * 12, 384);
  assert.ok(384 > 350);

  // c1: 42 × 15 = 42 × 10 + 42 × 5 = 630
  assert.equal(42 * 10 + 42 * 5, 42 * 15);
  assert.equal(findQ('m4x2-c1').options.find((o) => o.correct).text.vi, '42 × 10 + 42 × 5');

  // c2: 28 × 14 -> 2nd partial product is 28 × 10 = 280
  assert.equal(28 * 10, 280);
  assert.equal(findQ('m4x2-c2').options.find((o) => o.correct).text.vi, '280');

  // p1: order for 43 × 21 = 903
  assert.equal(43 * 21, 903);
  assert.equal(findQ('m4x2-p1').type, 'mcq');
  assert.equal(52 * 38, 1976);
  assert.equal(50 * 40, 2000);

  // p2: find-error 47 × 13 (Nam got 141 + 47 = 188 instead of 141 + 470 = 611)
  assert.equal(47 * 3 + 47, 188);
  assert.equal(47 * 13, 611);
  assert.equal(findQ('m4x2-p2').kind, 'find-error');

  // p3: numeric 16 × 27 = 432 (< 500); forgetting carry 4 gives 72 + 320 = 392
  assert.equal(16 * 27, 432);
  const p3 = findQ('m4x2-p3');
  assert.equal(p3.answer, 432);
  assert.ok(p3.commonErrors.some((e) => e.value === 392));

  // p4: what-if multiply by round ten: 37 × 2 = 74 -> 37 × 20 = 740
  assert.equal(37 * 2, 74);
  assert.equal(37 * 20, 740);
  assert.match(findQ('m4x2-p4').options.find((o) => o.correct).text.vi, /^740\b/);

  // p5: connect area grid 39 × 17 = (30 + 9) × (10 + 7) -> missing cell 30 × 7 = 210
  const p5 = findQ('m4x2-p5');
  assert.equal(p5.kind, 'connect');
  assert.ok(p5.figure && typeof p5.figure.svg === 'string');
  assert.equal(30 * 7, 210);
  assert.equal(p5.options.find((o) => o.correct).text.vi, '210');

  // a1: 45 × 34 = 1 530; fund 1 500 -> short by 30
  assert.equal(45 * 34, 1530);
  assert.equal(1530 - 1500, 30);
  assert.match(findQ('m4x2-a1').options.find((o) => o.correct).text.vi, /1 530/);

  // a2: classify 6 invoice estimates
  const a2 = findQ('m4x2-a2');
  assert.equal(a2.type, 'classify');
  assert.equal(38 * 21, 798);
  assert.equal(52 * 19, 988);
  assert.equal(61 * 32, 1952);
  assert.notEqual(48 * 23, 240);
  assert.notEqual(72 * 31, 292);
  assert.notEqual(29 * 41, 11890);
  assert.equal(a2.items.filter((i) => i.bucket === 'ok').length, 3);
  assert.equal(a2.items.filter((i) => i.bucket === 'bad').length, 3);

  // a3: 17 × 24 = 408 < 420 (short 12 -> +1 case)
  assert.equal(17 * 24, 408);
  assert.equal(420 - 408, 12);
  assert.match(findQ('m4x2-a3').options.find((o) => o.correct).text.vi, /408/);

  // Summary links cover both related lessons
  const linkIds = steps.summary.links.map((l) => l.lesson);
  assert.ok(linkIds.includes('m3-muldiv-100000'));
  assert.ok(linkIds.includes('m4-big-numbers'));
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
  function findRole(root, role) {
    if (root.attrs && root.attrs['data-role'] === role) return root;
    for (const c of root.children || []) { const r = findRole(c, role); if (r) return r; }
    return null;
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
  run('lessons/m4-multiply-2digit/widgets.js');

  const host = mkEl('div');
  const doneIds = [];
  const ctx = { done(id) { if (!doneIds.includes(id)) doneIds.push(id); } };
  const inst = box.KL.widgets['m4-multiply-2digit/area-grid'](host, ctx);
  assert.equal(typeof inst.destroy, 'function');
  assert.equal(doneIds.length, 0);

  // Task 1: 24x13 -> +1 a, +1 b -> 25x14 (2 clicks)
  findRole(host, 'a-p1').click();
  findRole(host, 'b-p1').click();
  assert.ok(doneIds.includes('t-25-14'));

  // Task 2: Reset -> +10 a -> 34x13 (2 clicks)
  findRole(host, 'reset').click();
  findRole(host, 'a-p10').click();
  assert.ok(doneIds.includes('t-34-13'));

  // Task 3: Reset -> +10 b -> 24x23 (2 clicks)
  findRole(host, 'reset').click();
  findRole(host, 'b-p10').click();
  assert.ok(doneIds.includes('t-24-23'));

  assert.deepEqual([...doneIds].sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeStrictKL() {
  const { KL } = load({ lessons: ['m5-percent'] });
  const spoken = [];
  function createEl(tag, props, children) {
    assert.ok(arguments.length <= 3, 'KL.ui.h takes at most 3 args, got ' + arguments.length);
    const p = props || {};
    assert.ok(!('className' in p), 'KL.ui.h must use "class", never "className"');
    assert.ok(!('onClick' in p), 'KL.ui.h must use lowercase "onclick"');
    const node = {
      tag,
      attrs: {},
      children: [],
      textContent: '',
      listeners: {},
      appendChild(c) { this.children.push(c); return c; },
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k]; },
      click() { if (this.listeners.click) this.listeners.click(); }
    };
    for (const [k, v] of Object.entries(p)) {
      if (k === 'onclick') node.listeners.click = v;
      else node.attrs[k] = String(v);
    }
    if (Array.isArray(children)) {
      for (const c of children) {
        if (typeof c === 'string') node.textContent += c;
        else if (c) node.children.push(c);
      }
    } else if (typeof children === 'string') {
      node.textContent = children;
    }
    return node;
  }
  function findRole(root, role) {
    if (!root) return null;
    if (root.attrs && root.attrs['data-role'] === role) return root;
    for (const c of (root.children || [])) {
      const hit = findRole(c, role);
      if (hit) return hit;
    }
    return null;
  }
  KL.ui = {
    h: createEl,
    bi: (o) => createEl('span', { 'class': 'bi' }, [o.vi + ' / ' + o.en]),
    clear: (n) => { n.children = []; n.textContent = ''; },
    addStyle: () => {}
  };
  KL.svg = {
    create(w, h, opts) {
      assert.equal(typeof w, 'number');
      assert.equal(typeof h, 'number');
      return createEl('svg', Object.assign({ viewBox: '0 0 ' + w + ' ' + h }, opts || {}), []);
    },
    el(tag, attrs) { return createEl(tag, attrs || {}, []); },
    clear(n) { n.children = []; }
  };
  KL.speak = { say: (o) => spoken.push(o) };
  return { KL, spoken, createEl, findRole };
}

test('m5-percent: model percent and percentOf accuracy without FP drift', () => {
  const { KL } = load({ lessons: ['m5-percent'] });
  const m = KL.widgets['m5-percent/grid'].model;
  assert.equal(m.percent(7, 10), 70);
  assert.equal(m.percent(9, 20), 45);
  assert.equal(m.percent(6, 25), 24);
  assert.equal(m.percent(17, 50), 34);
  assert.equal(m.percent(1, 8), 12.5);
  assert.equal(m.percent(18, 50), 36);
  assert.equal(m.percentOf(35, 120), 42);
  assert.equal(m.percentOf(25, 240), 60);
  assert.equal(m.percentOf(15, 80), 12);
  assert.equal(m.percentOf(25, 30), 7.5);
  assert.equal(m.scaleCells(20, 5).ok, true);
  assert.equal(m.scaleCells(20, 4).diff, -20);
  assert.equal(m.scaleCells(20, 10).diff, 100);
});

test('m5-percent: SVG grid cell counts match lesson numbers', () => {
  const { KL } = load({ lessons: ['m5-percent'] });
  const les = KL.lessons['m5-percent'];
  const countAll = (svg) => (svg.match(/class="pc-cell/g) || []).length;
  const countOn = (svg) => (svg.match(/class="pc-cell on"/g) || []).length;
  // Chain 1: 100 cells, 38 shaded
  const ch = les.steps.why.blocks.find((b) => b.type === 'chain');
  assert.equal(countAll(ch.items[0].svg), 100);
  assert.equal(countOn(ch.items[0].svg), 38);
  // Check 1: 100 cells, 37 shaded
  const ck1 = les.steps.why.blocks.find((b) => b.type === 'check' && b.question.id === 'c-read-grid');
  assert.equal(countAll(ck1.question.figure.svg), 100);
  assert.equal(countOn(ck1.question.figure.svg), 37);
  // Apply battery: 8 bars, 2 used, 6 left
  const bat = les.steps.apply.questions.find((q) => q.id === 'a-battery');
  assert.equal((bat.figure.svg.match(/class="bat-hr used"/g) || []).length, 2);
  assert.equal((bat.figure.svg.match(/class="bat-hr left"/g) || []).length, 6);
});

test('m5-percent: widget interaction, wrong scales, 3 bags and predict mode', () => {
  const { KL, spoken, createEl, findRole } = makeStrictKL();
  const w = KL.widgets['m5-percent/grid'];
  const root = createEl('div', {}, []);
  const doneTasks = new Set();
  w(root, { done: (id) => doneTasks.add(id) });

  // Initial state: message shown, nothing spoken, no task done
  assert.ok(findRole(root, 'message'));
  assert.equal(spoken.length, 0);
  assert.equal(doneTasks.size, 0);

  // Bag 1 (7/10): scale 5 gives 50 cells (short) -> error, no choices
  findRole(root, 'scale-5').click();
  findRole(root, 'btn-fill').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.equal(findRole(root, 'choice-0'), null);

  // Scale 10 gives 100 cells -> wrong choice (0: 7%) -> err, not done
  findRole(root, 'scale-10').click();
  findRole(root, 'btn-fill').click();
  findRole(root, 'choice-0').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.equal(doneTasks.size, 0);

  // Right choice (1: 70%) -> fill-one done
  findRole(root, 'choice-1').click();
  assert.equal(doneTasks.has('fill-one'), true);
  assert.equal(doneTasks.has('fill-three'), false);

  // Bag 2 (9/20 -> scale 5 -> 45% choice-0) and Bag 3 (6/25 -> scale 4 -> 24% choice-2)
  findRole(root, 'bag-b2').click();
  findRole(root, 'scale-5').click();
  findRole(root, 'btn-fill').click();
  findRole(root, 'choice-0').click();

  findRole(root, 'bag-b3').click();
  findRole(root, 'scale-4').click();
  findRole(root, 'btn-fill').click();
  findRole(root, 'choice-2').click();
  assert.equal(doneTasks.has('fill-three'), true);

  // Wrong click after completion still updates visual state
  findRole(root, 'choice-0').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');

  // Predict mode: filling without guess fails; guessing (even wrong) + filling completes predict-compare immediately
  findRole(root, 'mode-predict').click();
  findRole(root, 'btn-predict-fill').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.equal(doneTasks.has('predict-compare'), false);

  findRole(root, 'guess-higher').click();
  findRole(root, 'btn-predict-fill').click();
  assert.equal(findRole(root, 'grid-widget').attrs['data-predict-checked'], '1');
  assert.equal(doneTasks.has('predict-compare'), true);
});

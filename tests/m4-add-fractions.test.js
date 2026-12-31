'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeStrictKL() {
  const { KL } = load({ lessons: ['m4-add-fractions'] });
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

test('m4-add-fractions: model add, sub, common match cross-multiplication for dens 2..12', () => {
  const { KL } = load({ lessons: ['m4-add-fractions'] });
  const m = KL.widgets['m4-add-fractions/strips'].model;
  for (let b = 2; b <= 12; b++) {
    for (let d = 2; d <= 12; d++) {
      const lcm = m.common(b, d);
      assert.equal(lcm % b, 0);
      assert.equal(lcm % d, 0);
      const a = 1, c = 1;
      const sum = m.add(a, b, c, d);
      assert.equal(sum.num * (b * d), (a * d + c * b) * sum.den);
      if (a * d >= c * b) {
        const diff = m.sub(a, b, c, d);
        assert.equal(diff.num * (b * d), (a * d - c * b) * diff.den);
      }
    }
  }
});

test('m4-add-fractions: SVG strip counts match fractions in lesson figures', () => {
  const { KL } = load({ lessons: ['m4-add-fractions'] });
  const les = KL.lessons['m4-add-fractions'];
  const countPc = (svg) => (svg.match(/class="pc/g) || []).length;
  const countOn = (svg) => (svg.match(/class="pc on"/g) || []).length;
  // Hook: 5 + 10 = 15 pieces, 2 + 3 = 5 shaded
  assert.equal(countPc(les.steps.hook.figure.svg), 15);
  assert.equal(countOn(les.steps.hook.figure.svg), 5);
  // Check 1 (2/7 + 3/7): 7 + 7 + 7 = 21 pieces, 2 + 3 + 0 = 5 shaded
  const ck1 = les.steps.why.blocks.find((b) => b.type === 'check' && b.question.id === 'c-same-add');
  assert.equal(countPc(ck1.question.figure.svg), 21);
  assert.equal(countOn(ck1.question.figure.svg), 5);
  // Practice p-first-step (2/3 + 1/6): 3 + 6 = 9 pieces, 2 + 1 = 3 shaded
  const p1 = les.steps.practice.questions.find((q) => q.id === 'p-first-step');
  assert.equal(countPc(p1.figure.svg), 9);
  assert.equal(countOn(p1.figure.svg), 3);
});

test('m4-add-fractions: widget interaction, wrong clicks, tasks and predict mode', () => {
  const { KL, spoken, createEl, findRole } = makeStrictKL();
  const w = KL.widgets['m4-add-fractions/strips'];
  const root = createEl('div', {}, []);
  const doneTasks = new Set();
  w(root, { done: (id) => doneTasks.add(id) });

  // Initial state: message shown, nothing spoken, no task done
  assert.ok(findRole(root, 'message'));
  assert.equal(spoken.length, 0);
  assert.equal(doneTasks.size, 0);

  // Clicking Join before Split shows error and does not finish task
  findRole(root, 'btn-join').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.equal(doneTasks.size, 0);
  assert.ok(spoken.length >= 1);

  // Problem 1 (1/4 + 2/4): split into 3 fails (uneven)
  findRole(root, 'target-3').click();
  findRole(root, 'btn-split').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');

  // Split into 4 -> Join -> pick wrong choice (0: 3/8) -> does not complete
  findRole(root, 'target-4').click();
  findRole(root, 'btn-split').click();
  findRole(root, 'btn-join').click();
  findRole(root, 'choice-0').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.equal(doneTasks.size, 0);

  // Pick right choice (1: 3/4) -> completes split-and-join
  findRole(root, 'choice-1').click();
  assert.ok(doneTasks.has('split-and-join'));
  assert.ok(!doneTasks.has('solve-three'));

  // Solve problem 2 (5/8 - 2/8 = 3/8) and problem 3 (1/2 + 1/6 = 4/6) -> completes solve-three
  findRole(root, 'prob-p2').click();
  findRole(root, 'target-8').click();
  findRole(root, 'btn-split').click();
  findRole(root, 'btn-join').click();
  findRole(root, 'choice-0').click();

  findRole(root, 'prob-p3').click();
  findRole(root, 'target-6').click();
  findRole(root, 'btn-split').click();
  findRole(root, 'btn-join').click();
  findRole(root, 'choice-1').click();
  assert.ok(doneTasks.has('solve-three'));

  // Wrong click AFTER completion still updates visual state
  findRole(root, 'choice-0').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');

  // Predict mode: joining without guessing fails; guessing wrong fails; guessing 'less' completes predict-one
  findRole(root, 'mode-predict').click();
  findRole(root, 'btn-predict-join').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.ok(!doneTasks.has('predict-one'));

  findRole(root, 'guess-more').click();
  findRole(root, 'btn-predict-join').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.ok(doneTasks.has('predict-one'));   // guessing, then looking, is the task

  findRole(root, 'guess-less').click();
  assert.equal(findRole(root, 'strips-widget').attrs['data-predict-checked'], '0');
  findRole(root, 'btn-predict-join').click();
  assert.equal(findRole(root, 'strips-widget').attrs['data-predict-checked'], '1');
  assert.ok(doneTasks.has('predict-one'));
});

test('m4-add-fractions: the right answer is written in the parts the child chose; subtraction says take away', () => {
  const { KL, createEl, findRole } = makeStrictKL();
  const root = createEl('div', {}, []);
  KL.widgets['m4-add-fractions/strips'](root, { done: () => {} });
  for (const r of ['target-8', 'btn-split', 'btn-join']) findRole(root, r).click();
  assert.equal(findRole(root, 'choice-1').textContent, '6/8');
  findRole(root, 'prob-p2').click();
  assert.match(findRole(root, 'btn-join').children[0].textContent, /^Bớt đi/);
  findRole(root, 'prob-p3').click();
  assert.match(findRole(root, 'btn-join').children[0].textContent, /^Ghép/);
});

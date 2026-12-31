'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeStrictKL() {
  const { KL } = load({ lessons: ['m5-triangle-area'] });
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

test('m5-triangle-area: model triangle/trapezium matches shoelace at every reachable state', () => {
  const { KL } = load({ lessons: ['m5-triangle-area'] });
  const m = KL.widgets['m5-triangle-area/shear'].model;
  for (const tk of m.TASKS) {
    for (let h = 2; h <= 5; h++) {
      for (let apex = -2; apex <= tk.base + 2; apex++) {
        const pts = m.vertices(tk.base, h, apex);
        assert.equal(m.shoelace(pts), m.triangle(tk.base, h));
      }
    }
  }
  assert.equal(m.triangle(8, 5), 20);
  assert.equal(m.triangle(12, 6), 36);
  assert.equal(m.trapezium(5, 9, 4), 28);
  assert.equal(m.trapezium(18, 26, 15), 330);
  assert.equal(m.trapezium(4, 8, 5), 30);
});

test('m5-triangle-area: SVG shape counts match lesson figures', () => {
  const { KL } = load({ lessons: ['m5-triangle-area'] });
  const les = KL.lessons['m5-triangle-area'];
  // Hook has 1 triangle on the sheet, exactly half of it
  assert.equal((les.steps.hook.figure.svg.match(/class="obj-tri"/g) || []).length, 1);
  // Apply pennant has 2 triangles
  const pen = les.steps.apply.questions.find((q) => q.id === 'a-pennant');
  assert.equal((pen.figure.svg.match(/class="obj-tri"/g) || []).length, 2);
  // Apply rice field has 1 trapezium
  const fld = les.steps.apply.questions.find((q) => q.id === 'a-rice-field');
  assert.equal((fld.figure.svg.match(/class="obj-trap"/g) || []).length, 1);
});

test('m5-triangle-area: widget interaction, shifting apex, 4 tasks and predict mode', () => {
  const { KL, spoken, createEl, findRole } = makeStrictKL();
  const w = KL.widgets['m5-triangle-area/shear'];
  const root = createEl('div', {}, []);
  const doneTasks = new Set();
  w(root, { done: (id) => doneTasks.add(id) });

  // Initial state: message shown, nothing spoken, no task done
  assert.ok(findRole(root, 'message'));
  assert.equal(spoken.length, 0);
  assert.equal(doneTasks.size, 0);

  // Task 1 (base 6, initH 3, targetH 4): doubling before matching targetH fails
  findRole(root, 'btn-double').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.equal(findRole(root, 'choice-0'), null);

  // Shift apex right, raise height to 4, double, pick wrong choice (0: 24) -> err
  findRole(root, 'apex-right').click();
  findRole(root, 'h-up').click();
  findRole(root, 'btn-double').click();
  findRole(root, 'choice-0').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.equal(doneTasks.size, 0);

  // Pick right choice (1: 12) -> double-one done
  findRole(root, 'choice-1').click();
  assert.equal(doneTasks.has('double-one'), true);
  assert.equal(doneTasks.has('solve-four'), false);

  // Solve tasks 2, 3, 4 -> solve-four done
  // t2: base 5, initH 2 -> targetH 4 (h-up twice), choice-0 (10)
  findRole(root, 'task-t2').click();
  findRole(root, 'h-up').click();
  findRole(root, 'h-up').click();
  findRole(root, 'btn-double').click();
  findRole(root, 'choice-0').click();

  // t3: base 7, initH 4 -> targetH 2 (h-down twice), choice-2 (7)
  findRole(root, 'task-t3').click();
  findRole(root, 'h-down').click();
  findRole(root, 'h-down').click();
  findRole(root, 'btn-double').click();
  findRole(root, 'choice-2').click();

  // t4: base 6, initH 3 -> targetH 5 (h-up twice), choice-1 (15)
  findRole(root, 'task-t4').click();
  findRole(root, 'h-up').click();
  findRole(root, 'h-up').click();
  findRole(root, 'btn-double').click();
  findRole(root, 'choice-1').click();
  assert.equal(doneTasks.has('solve-four'), true);

  // Wrong click after completion still updates visual state
  findRole(root, 'choice-0').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');

  // Predict mode: checking without guess fails; guessing (even wrong) + check completes predict-shear immediately
  findRole(root, 'mode-predict').click();
  findRole(root, 'btn-predict-check').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.equal(doneTasks.has('predict-shear'), false);

  findRole(root, 'guess-more').click();
  findRole(root, 'btn-predict-check').click();
  assert.equal(findRole(root, 'shear-widget').attrs['data-predict-checked'], '1');
  assert.equal(doneTasks.has('predict-shear'), true);
});

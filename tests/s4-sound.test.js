'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeStrictKL() {
  const { KL } = load({ lessons: ['s4-sound'] });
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

test('s4-sound: model loud and bounce monotonicity and ranking check', () => {
  const { KL } = load({ lessons: ['s4-sound'] });
  const m = KL.widgets['s4-sound/drum'].model;
  // Monotonicity in force and distance
  for (const d of ['near', 'far']) {
    assert.ok(m.loud('hard', d, false) >= m.loud('gentle', d, false));
    assert.equal(m.loud('hard', d, true), 0);
    assert.equal(m.loud('gentle', d, true), 0);
  }
  for (const f of ['gentle', 'hard']) {
    assert.ok(m.loud(f, 'near', false) >= m.loud(f, 'far', false));
  }
  // Strict order for the 4 ranking cases
  const scores = Array.from(m.CASES, (c) => m.loud(c.force, c.distance, c.damped));
  assert.deepEqual(scores, [3, 2, 1, 0]);
  assert.equal(m.checkRank(['hard-near', 'hard-far', 'gentle-far', 'damped']), true);
  assert.equal(m.checkRank(['hard-far', 'hard-near', 'gentle-far', 'damped']), false);
  // Bounce monotonicity
  assert.ok(m.bounce('hard', false) > m.bounce('gentle', false));
  assert.ok(m.bounce('gentle', false) > m.bounce('hard', true));
  assert.equal(m.bounce('hard', true), 0);
});

test('s4-sound: Grade 4 scope guard (no Grade 7 terms) and SVG object counts', () => {
  const { KL } = load({ lessons: ['s4-sound'] });
  const les = KL.lessons['s4-sound'];
  const serialized = JSON.stringify(les).toLowerCase();
  for (const banned of ['tần số', 'biên độ', 'đề-xi-ben', 'decibel', 'frequency', 'amplitude']) {
    assert.ok(!serialized.includes(banned), 'Grade 4 lesson must not contain ' + banned);
  }
  // Hook has 2 people (speaking vs silent)
  assert.equal((les.steps.hook.figure.svg.match(/class="obj-person"/g) || []).length, 2);
  // Chain 2 has 3 media cards (air, water, solid)
  const chain = les.steps.why.blocks.find((b) => b.type === 'chain');
  assert.equal((chain.items[1].svg.match(/class="obj-media"/g) || []).length, 3);
  // Cup phone has 2 people
  const cup = les.steps.apply.questions.find((q) => q.id === 'a-cup-phone');
  assert.equal((cup.figure.svg.match(/class="obj-person"/g) || []).length, 2);
});

test('s4-sound: widget interaction, try-drum, rank-four, predict-hand and wrong clicks', () => {
  const { KL, spoken, createEl, findRole } = makeStrictKL();
  const w = KL.widgets['s4-sound/drum'];
  const root = createEl('div', {}, []);
  const doneTasks = new Set();
  w(root, { done: (id) => doneTasks.add(id) });

  // Initial state: message shown, nothing spoken, no task completed
  assert.ok(findRole(root, 'message'));
  assert.equal(spoken.length, 0);
  assert.equal(doneTasks.size, 0);

  // Try all 3 hit types -> completes try-drum
  findRole(root, 'hit-gentle').click();
  assert.equal(doneTasks.has('try-drum'), false);
  findRole(root, 'hit-hard').click();
  findRole(root, 'dist-far').click();
  assert.equal(findRole(root, 'drum-widget').attrs['data-loud'], '2');
  findRole(root, 'hit-damp').click();
  assert.equal(findRole(root, 'drum-widget').attrs['data-loud'], '0');
  assert.equal(doneTasks.has('try-drum'), true);

  // Rank mode: wrong order shows error and does not finish rank-four
  findRole(root, 'mode-rank').click();
  findRole(root, 'rank-gentle-far').click();
  findRole(root, 'rank-hard-near').click();
  findRole(root, 'rank-hard-far').click();
  findRole(root, 'rank-damped').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.equal(doneTasks.has('rank-four'), false);

  // Reset and rank in right order -> completes rank-four
  findRole(root, 'rank-reset').click();
  findRole(root, 'rank-hard-near').click();
  findRole(root, 'rank-hard-far').click();
  findRole(root, 'rank-gentle-far').click();
  findRole(root, 'rank-damped').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'ok');
  assert.equal(doneTasks.has('rank-four'), true);

  // Wrong click after completion still updates visual state
  findRole(root, 'rank-reset').click();
  findRole(root, 'rank-damped').click();
  findRole(root, 'rank-gentle-far').click();
  findRole(root, 'rank-hard-far').click();
  findRole(root, 'rank-hard-near').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');

  // Predict mode: test without guess fails; wrong guess fails; 'stop' succeeds
  findRole(root, 'mode-predict').click();
  findRole(root, 'btn-predict-test').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.equal(doneTasks.has('predict-hand'), false);

  findRole(root, 'guess-louder').click();
  findRole(root, 'btn-predict-test').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'err');
  assert.equal(doneTasks.has('predict-hand'), true);   // guessing, then looking, is the task

  findRole(root, 'guess-stop').click();
  findRole(root, 'btn-predict-test').click();
  assert.equal(findRole(root, 'message').attrs['data-state'], 'ok');
  assert.equal(doneTasks.has('predict-hand'), true);
});

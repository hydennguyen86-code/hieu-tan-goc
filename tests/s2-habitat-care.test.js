/* [Gemini] Unit tests for s2-habitat-care (grade 2, TN&XH). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeStrictDom(KL) {
  function createEl(tag, attrs, children) {
    const el = {
      tag: String(tag).toLowerCase(),
      attrs: Object.assign({}, attrs || {}),
      children: [],
      _innerHTML: '',
      focused: false,
      focus() { this.focused = true; },
      appendChild(c) { if (c) this.children.push(c); return c; },
      querySelector(sel) {
        const m = sel.match(/^\[data-k="([^"]+)"\]$/);
        if (!m) return null;
        const target = m[1];
        function walk(node) {
          if (!node || typeof node !== 'object') return null;
          if (node.attrs && node.attrs['data-k'] === target) return node;
          for (const ch of (node.children || [])) {
            const found = walk(ch);
            if (found) return found;
          }
          return null;
        }
        return walk(this);
      },
      querySelectorAll(sel) {
        const res = [];
        function walk(node) {
          if (!node || typeof node !== 'object') return;
          if (sel === 'button' && node.tag === 'button') res.push(node);
          for (const ch of (node.children || [])) walk(ch);
        }
        walk(this);
        return res;
      }
    };
    Object.defineProperty(el, 'innerHTML', {
      get() { return el._innerHTML; },
      set(v) { el._innerHTML = String(v); el.children = []; }
    });
    if (Array.isArray(children)) children.forEach((c) => el.appendChild(c));
    else if (children !== undefined && children !== null) el.appendChild(children);
    return el;
  }

  KL.ui = {
    h(tag, attrs, children) {
      assert.ok(arguments.length <= 3, 'KL.ui.h only accepts 3 arguments; wrap multiple children in an array');
      if (attrs) {
        assert.equal('className' in attrs, false, 'use "class", not "className"');
        assert.equal('onClick' in attrs, false, 'use lowercase "onclick", not "onClick"');
      }
      return createEl(tag, attrs, children);
    }
  };
  KL.ui.bi = function (o) { return o.vi + ' / ' + o.en; };
  const spoken = [];
  KL.speak = { say(o) { spoken.push(o); } };
  return { rootEl: createEl('div', {}, []), spoken };
}

test('s2-habitat-care model: bars always stay in 0..4 across all 5-action sequences and good actions never decrease bars', () => {
  const { KL } = load({ lessons: true });
  const w = KL.widgets['s2-habitat-care/pond'];
  assert.ok(w && w.model, 'pond widget model registered');
  const { apply, stay, INIT, ACTIONS } = w.model;
  const keys = Object.keys(ACTIONS);
  const allActions = keys.concat(['reset']);

  // Exhaustively test all 5-step sequences (5^5 = 3125 sequences)
  let checked = 0;
  function dfs(state, depth) {
    if (depth === 5) { checked++; return; }
    for (const act of allActions) {
      const next = apply(state, act);
      for (const bar of ['water', 'shelter', 'food']) {
        assert.ok(Number.isInteger(next[bar]) && next[bar] >= 0 && next[bar] <= 4,
          'bar ' + bar + ' out of 0..4 after ' + act + ': ' + next[bar]);
        if (ACTIONS[act] && ACTIONS[act].good) {
          assert.ok(next[bar] >= state[bar], 'good action ' + act + ' decreased ' + bar);
        }
      }
      dfs(next, depth + 1);
    }
  }
  dfs(INIT, 0);
  assert.equal(checked, 3125);

  // Verify stay() logic: animals stay when pond is healthy, leave when severely harmed
  const healthy = apply(apply(INIT, 'scoop'), 'plant');
  assert.equal(stay('fish', healthy), true);
  assert.equal(stay('frog', healthy), true);
  assert.equal(stay('dragonfly', healthy), true);
  assert.equal(stay('lotus', healthy), true);

  const harmed = apply(apply(INIT, 'soap'), 'fill');
  assert.equal(stay('fish', harmed), false);
  assert.equal(stay('frog', harmed), false);
  assert.equal(stay('dragonfly', harmed), false);
});

test('s2-habitat-care widget: strict 3-arg DOM, real button clicks, focus retention, predict completes even when wrong', () => {
  const { KL } = load({ lessons: true });
  const w = KL.widgets['s2-habitat-care/pond'];
  const { rootEl, spoken } = makeStrictDom(KL);
  const done = new Set();
  w(rootEl, { done(id) { done.add(id); } });

  // Initially nothing done, no speech triggered on mount
  assert.equal(done.size, 0);
  assert.equal(spoken.length, 0);

  // 1. Good action completes help-pond
  const btnScoop = rootEl.querySelector('[data-k="act-scoop"]');
  assert.ok(btnScoop);
  btnScoop.attrs.onclick();
  assert.ok(done.has('help-pond'));
  assert.equal(done.has('harm-pond'), false);
  assert.equal(rootEl.querySelector('[data-k="act-scoop"]').focused, true, 'focus stays on clicked button');
  assert.ok(spoken.length >= 1, 'speech called on click');

  // 2. Reset without harming does NOT complete harm-pond
  rootEl.querySelector('[data-k="act-reset"]').attrs.onclick();
  assert.equal(done.has('harm-pond'), false);

  // 3. Harm then reset completes harm-pond
  rootEl.querySelector('[data-k="act-soap"]').attrs.onclick();
  assert.equal(done.has('harm-pond'), false);
  rootEl.querySelector('[data-k="act-reset"]').attrs.onclick();
  assert.ok(done.has('harm-pond'));

  // 4. Switch to Predict tab; clicking Try it before guessing does NOT complete predict-cut
  rootEl.querySelector('[data-k="tab-predict"]').attrs.onclick();
  rootEl.querySelector('[data-k="pred-run"]').attrs.onclick();
  assert.equal(done.has('predict-cut'), false);

  // 5. Guessing wrong (snail) and clicking Try it STILL completes predict-cut
  rootEl.querySelector('[data-k="pred-snail"]').attrs.onclick();
  rootEl.querySelector('[data-k="pred-run"]').attrs.onclick();
  assert.ok(done.has('predict-cut'));

  // 6. Guessing again hides old result until Try it is clicked again, and survives further clicks
  rootEl.querySelector('[data-k="pred-kingfisher"]').attrs.onclick();
  rootEl.querySelector('[data-k="pred-run"]').attrs.onclick();
  rootEl.querySelector('[data-k="tab-pond"]').attrs.onclick();
  rootEl.querySelector('[data-k="act-fill"]').attrs.onclick();
  rootEl.querySelector('[data-k="act-plant"]').attrs.onclick();
  assert.equal(done.size, 3);
});

test('s2-habitat-care lesson: 9 mcq questions, 3 picture options each, balanced answer positions, linked to s2-habitats', () => {
  const { KL } = load({ lessons: true });
  const l = KL.lessons['s2-habitat-care'];
  assert.ok(l);
  assert.equal(l.steps.summary.links[0].lesson, 's2-habitats');
  const qs = [l.steps.hook]
    .concat(l.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
    .concat(l.steps.practice.questions)
    .concat(l.steps.apply.questions);
  assert.equal(qs.length, 9);
  const posCount = [0, 0, 0];
  for (const q of qs) {
    assert.equal(q.options.length, 3);
    const ans = typeof q.answer === 'number' ? q.answer : q.options.findIndex((o) => o.correct);
    assert.ok(ans >= 0 && ans <= 2);
    posCount[ans]++;
    for (const o of q.options) {
      assert.ok(o.svg && o.alt && o.text, 'every option is a picture button with alt and text');
    }
  }
  assert.deepEqual(posCount, [3, 3, 3]);
});

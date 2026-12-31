'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, assertVideo } = require('./helpers');

function makeDoc() {
  function makeNode(tag) {
    const attrs = {};
    const listeners = {};
    const node = {
      tagName: tag,
      className: '',
      style: {},
      disabled: false,
      value: '',
      children: [],
      _innerHTML: '',
      _textContent: '',
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return attrs[k]; },
      appendChild(c) { this.children.push(c); return c; },
      addEventListener(ev, fn) { listeners[ev] = listeners[ev] || []; listeners[ev].push(fn); },
      click() {
        if (this.disabled) return;
        (listeners.click || []).forEach((fn) => fn({ target: this }));
      },
      triggerInput(val) {
        this.value = String(val);
        (listeners.input || []).forEach((fn) => fn({ target: this }));
      },
      querySelectorAll(sel) {
        const res = [];
        const walk = (n) => {
          for (const c of n.children || []) {
            if (sel.startsWith('[data-role="')) {
              const role = sel.slice(12, -2);
              if (c.getAttribute && c.getAttribute('data-role') === role) res.push(c);
            } else if (sel.includes('.vi') || sel.includes('.en')) {
              if (c.className && (c.className.includes('vi') || c.className.includes('en'))) res.push(c);
            }
            walk(c);
          }
        };
        walk(this);
        return res;
      },
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    };
    Object.defineProperty(node, 'innerHTML', {
      get() { return this._innerHTML; },
      set(v) { this._innerHTML = String(v); this.children = []; }
    });
    Object.defineProperty(node, 'textContent', {
      get() { return this._textContent; },
      set(v) { this._textContent = String(v); }
    });
    return node;
  }
  return {
    createElement: (tag) => makeNode(tag),
    createElementNS: (_ns, tag) => makeNode(tag)
  };
}

function setup() {
  const { ctx, run } = load(['js/core.js', 'js/svg.js']);
  const doc = makeDoc();
  ctx.document = doc;
  run('js/svg.js');
  run('lessons/m5-sum-ratio/widgets.js');
  run('lessons/m5-sum-ratio/lesson.js');
  return { ctx, doc };
}

test('m5-sum-ratio lesson registers cleanly with valid schema and videos', () => {
  const { ctx } = setup();
  const L = ctx.KL.lessons['m5-sum-ratio'];
  assert.ok(L, 'lesson registered');
  assert.equal(L.version, 1);
  assert.ok(L.terms.length >= 3);
  assert.equal(L.steps.summary.keyPoints.length, 4);
  assert.equal(L.steps.practice.questions.length, 4);
  assert.equal(L.steps.apply.questions.length, 2);
  assert.equal(L.steps.review.cards.length, 5);
  for (const v of L.videos) assertVideo(v);
});

test('m5-sum-ratio/bars pure model handles exact, non-divisible, invalid, and equal-parts cases', () => {
  const { ctx } = setup();
  const w = ctx.KL.widgets['m5-sum-ratio/bars'];
  assert.ok(w && w.model);
  const M = w.model;

  assert.deepEqual(Object.assign({}, M.solve(35, 2, 3)), { totalParts: 5, unit: 7, first: 14, second: 21 });
  assert.deepEqual(Object.assign({}, M.solve(24, 1, 3)), { totalParts: 4, unit: 6, first: 6, second: 18 });
  // Equal parts (1 : 1)
  assert.deepEqual(Object.assign({}, M.solve(30, 1, 1)), { totalParts: 2, unit: 15, first: 15, second: 15 });
  // Non-divisible & invalid parts return null
  assert.equal(M.solve(34, 2, 3), null);
  assert.equal(M.solve(35, 0, 3), null);
  assert.equal(M.solve(-10, 2, 3), null);

  assert.deepEqual(Object.assign({}, M.simplify(4, 6)), { a: 2, b: 3 });
  assert.deepEqual(Object.assign({}, M.simplify(15, 15)), { a: 1, b: 1 });
  assert.equal(M.simplify(0, 5), null);

  assert.equal(M.check(14, 21, 35, 2, 3), true);
  assert.equal(M.check(15, 20, 35, 2, 3), false);
  assert.equal(M.check(10, 15, 35, 2, 3), false);
  assert.equal(M.check(15, 15, 30, 1, 1), true);
});

test('m5-sum-ratio/bars completes all 3 explore tasks via ctx.done', () => {
  const { ctx, doc } = setup();
  const w = ctx.KL.widgets['m5-sum-ratio/bars'];
  const host = doc.createElement('div');
  const done = [];

  w(host, {
    lessonId: 'm5-sum-ratio',
    props: {},
    done: (id) => done.push(id),
    grade: 5,
    lang: 'both',
    onLang: () => {}
  });

  // Task 1: 35 seeds, ratio 2 : 3 -> 14 and 21
  host.querySelector('[data-role="ab-check"]').click();
  assert.equal(done.includes('t-ratio-ab'), false);

  host.querySelector('[data-role="ab-a-p1"]').click();
  host.querySelector('[data-role="ab-b-p1"]').click();
  host.querySelector('[data-role="ab-b-p1"]').click();
  host.querySelector('[data-role="ab-deal"]').click();
  host.querySelector('[data-role="ab-ans-a"]').triggerInput('14');
  host.querySelector('[data-role="ab-ans-b"]').triggerInput('21');
  host.querySelector('[data-role="ab-check"]').click();
  assert.equal(done.includes('t-ratio-ab'), true);

  // Task 2: 24 seeds, 1/3 -> 6 and 18
  host.querySelector('[data-role="tab-frac"]').click();
  host.querySelector('[data-role="frac-b-p1"]').click();
  host.querySelector('[data-role="frac-b-p1"]').click();
  host.querySelector('[data-role="frac-ans-a"]').triggerInput('6');
  host.querySelector('[data-role="frac-ans-b"]').triggerInput('18');
  host.querySelector('[data-role="frac-check"]').click();
  assert.equal(done.includes('t-ratio-frac'), true);

  // Task 3: predict adding +2 to both beds (wrong guess still completes, buttons locked)
  host.querySelector('[data-role="tab-pred"]').click();
  host.querySelector('[data-role="run-pred"]').click();
  assert.equal(done.includes('t-predict'), false);

  host.querySelector('[data-role="pred-same"]').click();
  host.querySelector('[data-role="run-pred"]').click();
  assert.equal(done.includes('t-predict'), true);
  assert.equal(host.querySelector('[data-role="pred-same"]').disabled, true);
  assert.equal(host.querySelector('[data-role="pred-diff"]').disabled, true);
});

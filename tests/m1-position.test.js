/* [Gemini] Tests for m1-position · Trái, phải, trên, dưới, trước, sau, ở giữa. */
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeFakeDom(KL) {
  function makeNode(tag) {
    let _html = '';
    return {
      tagName: tag.toUpperCase(),
      attrs: {}, children: [], listeners: {}, className: '', textContent: '', hidden: false, disabled: false,
      get innerHTML() { return _html; },
      set innerHTML(v) { _html = String(v); if (_html === '') this.children = []; },
      setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class' || k === 'className') this.className = String(v); },
      getAttribute(k) { return this.attrs[k] ?? null; },
      appendChild(c) { if (c) this.children.push(c); return c; },
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      click() { if (this.disabled) return; for (const fn of (this.listeners.click || [])) fn({ preventDefault() {}, target: this }); }
    };
  }
  function fakeH(tagSpec, attrs, children) {   // như KL.ui.h: chỉ nhận con ở tham số thứ ba
    const parts = tagSpec.split('.');
    const el = makeNode(parts[0] || 'div');
    if (parts.length > 1) el.setAttribute('class', parts.slice(1).join(' '));
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'text') el.textContent = String(v);
        else if (k === 'html') el.innerHTML = String(v);
        else if (k === 'hidden') el.hidden = !!v;
        else if (k === 'disabled') el.disabled = !!v;
        else if (k === 'className') throw new Error('KL.ui.h dùng class, không dùng className');
        else if (k === 'class') el.setAttribute('class', String(v));
        else if (k.startsWith('on') && k === k.toLowerCase() && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v != null && v !== false) el.setAttribute(k, String(v));
      }
    }
    const list = [].concat(children == null ? [] : children);
    for (const c of list) {
      if (c != null) el.appendChild(typeof c === 'string' ? { nodeType: 3, textContent: c } : c);
    }
    return el;
  }
  const findAll = (root, pred) => {
    const out = [];
    const walk = (n) => {
      if (!n || typeof n !== 'object') return;
      if (pred(n)) out.push(n);
      for (const c of (n.children || [])) walk(c);
    };
    walk(root);
    return out;
  };
  const textOf = (n) => !n ? '' : (n.textContent || '') + (n.children || []).map(textOf).join(' ');
  KL.ui = {
    h: fakeH,
    bi: (obj) => fakeH('span', { text: obj && obj.vi ? obj.vi : '' }),
    clear: (el) => { el.children = []; el.textContent = ''; return el; },
    addStyle: () => {}
  };
  return { makeNode, findAll, textOf };
}

test('m1-position/shelf model: cell, move (clamped), nameVi, between', () => {
  const { KL } = load({ lessons: ['m1-position'] });
  const m = KL.widgets['m1-position/shelf'].model;
  assert.deepEqual(Object.assign({}, m.cell(0, 2)), { row: 0, col: 2 });
  assert.equal(m.cell(-1, 0), null);
  assert.equal(m.cell(3, 0), null);
  assert.deepEqual(Object.assign({}, m.move({ row: 1, col: 1 }, 'right')), { row: 1, col: 2 });
  assert.deepEqual(Object.assign({}, m.move({ row: 1, col: 2 }, 'right')), { row: 1, col: 2 });
  assert.deepEqual(Object.assign({}, m.move({ row: 0, col: 0 }, 'up')), { row: 0, col: 0 });
  assert.deepEqual(Object.assign({}, m.move({ row: 0, col: 0 }, 'left')), { row: 0, col: 0 });
  assert.equal(m.nameVi({ row: 0, col: 2 }), 'tầng trên, bên phải');
  assert.equal(m.nameVi({ row: 1, col: 1 }), 'tầng giữa, ở giữa');
  assert.deepEqual(Object.assign({}, m.between({ row: 1, col: 0 }, { row: 1, col: 2 })), { row: 1, col: 1 });
  assert.deepEqual(Object.assign({}, m.between({ row: 0, col: 1 }, { row: 2, col: 1 })), { row: 1, col: 1 });
  assert.equal(m.between({ row: 0, col: 0 }, { row: 0, col: 1 }), null);
});

test('m1-position/shelf widget: silent initial msg, real clicks complete tasks, wrong cell blocked, resilient after done', () => {
  const { KL } = load({ lessons: ['m1-position'] });
  const { makeNode, findAll, textOf } = makeFakeDom(KL);
  const spoken = [];
  KL.speak = KL.speak || {};
  KL.speak.say = (msg) => spoken.push(msg);

  const el = makeNode('div');
  const done = new Set();
  KL.widgets['m1-position/shelf'](el, { done: (id) => done.add(id) });

  const msgEl = findAll(el, (n) => n.className === 'msg')[0];
  assert.ok(msgEl && textOf(msgEl).trim().length > 5, 'initial guidance message must show on mount');
  assert.equal(spoken.length, 0, 'must not speak automatically on mount');
  assert.equal(done.size, 0, 'no task done before clicking');

  const clickAttr = (attr, val) => {
    const btn = findAll(el, (n) => n.tagName === 'BUTTON' && n.getAttribute(attr) === val)[0];
    assert.ok(btn, `button ${attr}=${val} should exist`);
    btn.click();
  };

  // First target is (0, 2) -> clicking (0, 0) is wrong
  clickAttr('data-cell', '0-0');
  assert.equal(done.has('place-two'), false);
  assert.equal(spoken.length, 1);

  // Correct (0, 2) -> 1 solved
  clickAttr('data-cell', '0-2');
  assert.equal(done.has('place-two'), false);

  // Next target is (2, 0) -> wrong cell (2, 2) blocked
  clickAttr('data-cell', '2-2');
  assert.equal(done.has('place-two'), false);

  // Correct (2, 0) -> 2 solved -> completes place-two
  clickAttr('data-cell', '2-0');
  assert.equal(done.has('place-two'), true);

  // Predict tab: show without guess does NOT complete
  clickAttr('data-tab', 'predict');
  clickAttr('data-action', 'show');
  assert.equal(done.has('predict-move'), false);

  // Guess then show completes predict-move
  clickAttr('data-guess', 'mid');
  clickAttr('data-action', 'show');
  assert.equal(done.has('predict-move'), true);

  // Resilient to further clicks in any order after completion
  clickAttr('data-guess', 'top');
  clickAttr('data-action', 'show');
  clickAttr('data-tab', 'place');
  clickAttr('data-cell', '1-1');
  const finalMsg = findAll(el, (n) => n.className === 'msg')[0];
  assert.ok(finalMsg && textOf(finalMsg).trim().length > 0);
});

test('m1-position SVG coordinates match left/right, above/below, and between', () => {
  const { KL } = load({ lessons: ['m1-position'] });
  const L = KL.lessons['m1-position'];
  const xy = (svg, cls) => {
    const m = svg.match(new RegExp('class="' + cls + '"[^>]*data-x="(\\d+)"[^>]*data-y="(\\d+)"'));
    assert.ok(m, `missing coordinates for ${cls}`);
    return { x: Number(m[1]), y: Number(m[2]) };
  };

  // w-leftright: book left of cup (book.x < cup.x)
  const lr = L.steps.why.blocks[1].question.figure.svg;
  assert.ok(xy(lr, 'obj-book').x < xy(lr, 'obj-cup').x, 'book must be left of cup');

  // w-between: duck strictly between ball and teddy
  const bt = L.steps.why.blocks[4].question.figure.svg;
  const ballPos = xy(bt, 'obj-ball'), duckPos = xy(bt, 'obj-duck'), teddyPos = xy(bt, 'obj-teddy');
  assert.ok(ballPos.x < duckPos.x && duckPos.x < teddyPos.x, 'duck must be between ball and teddy');

  // p-above-below: cat above chair (cat.y < chair.y)
  const ab = L.steps.practice.questions[0].figure.svg;
  assert.ok(xy(ab, 'obj-cat').y < xy(ab, 'obj-chair').y, 'cat must be above chair');

  // p-error: train going right -> car behind engine (car.x < engine.x)
  const tr = L.steps.practice.questions[1].figure.svg;
  assert.ok(xy(tr, 'obj-car').x < xy(tr, 'obj-engine').x, 'green carriage must be behind engine');

  // p-relative: teddy above book (teddy.y < book.y) and below ball (ball.y < teddy.y)
  const rel = L.steps.practice.questions[3].figure.svg;
  assert.ok(xy(rel, 'obj-ball').y < xy(rel, 'obj-teddy').y && xy(rel, 'obj-teddy').y < xy(rel, 'obj-book').y);

  // a-queue: Bin strictly between An and Na
  const aq = L.steps.apply.questions[1].figure.svg;
  assert.ok(xy(aq, 'obj-an').x < xy(aq, 'obj-bin').x && xy(aq, 'obj-bin').x < xy(aq, 'obj-na').x);
});

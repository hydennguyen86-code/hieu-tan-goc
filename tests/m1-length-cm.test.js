/* [Gemini] Tests for m1-length-cm · Dài hơn, ngắn hơn và xăng-ti-mét. */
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

test('m1-length-cm/ruler model: measure, aligned, longer, clampStart', () => {
  const { KL } = load({ lessons: ['m1-length-cm'] });
  const m = KL.widgets['m1-length-cm/ruler'].model;
  assert.equal(m.measure(0, 6), 6);
  assert.equal(m.measure(2, 7), 5);
  assert.equal(m.measure(0, 10), 10);
  assert.equal(m.measure(-1, 5), null);
  assert.equal(m.measure(0, 11), null);
  assert.equal(m.aligned(0), true);
  assert.equal(m.aligned(1), false);
  assert.equal(m.longer(7, 4), 'a');
  assert.equal(m.longer(4, 7), 'b');
  assert.equal(m.longer(5, 5), 'equal');
  assert.equal(m.clampStart(-3, 5), 0);
  assert.equal(m.clampStart(8, 5), 5);
  assert.equal(m.clampStart(2, 5), 2);
});

test('m1-length-cm/ruler widget: silent initial msg, real clicks complete tasks, misaligned read blocked, resilient after done', () => {
  const { KL } = load({ lessons: ['m1-length-cm'] });
  const { makeNode, findAll, textOf } = makeFakeDom(KL);
  const spoken = [];
  KL.speak = KL.speak || {};
  KL.speak.say = (msg) => spoken.push(msg);

  const el = makeNode('div');
  const done = new Set();
  KL.widgets['m1-length-cm/ruler'](el, { done: (id) => done.add(id) });

  const msgEl = findAll(el, (n) => n.className === 'msg')[0];
  assert.ok(msgEl && textOf(msgEl).trim().length > 5, 'initial guidance message must show on mount');
  assert.equal(spoken.length, 0, 'must not speak automatically on mount');
  assert.equal(done.size, 0, 'no task done before clicking');

  const clickAttr = (attr, val) => {
    const btn = findAll(el, (n) => n.tagName === 'BUTTON' && n.getAttribute(attr) === val)[0];
    assert.ok(btn, `button ${attr}=${val} should exist`);
    btn.click();
  };

  // Default start is 2 (not 0) -> reading must NOT complete task
  clickAttr('data-action', 'read');
  assert.equal(done.has('align-read'), false);
  assert.equal(spoken.length, 1);

  // Move left twice (2 -> 1 -> 0) and read -> completes align-read
  clickAttr('data-action', 'left');
  clickAttr('data-action', 'read');
  assert.equal(done.has('align-read'), false);
  clickAttr('data-action', 'left');
  clickAttr('data-action', 'read');
  assert.equal(done.has('align-read'), true);

  // Predict tab: align without guessing does NOT complete predict-longer
  clickAttr('data-tab', 'predict');
  clickAttr('data-action', 'align');
  assert.equal(done.has('predict-longer'), false);

  // Guess then align completes predict-longer
  clickAttr('data-guess', 'green');
  clickAttr('data-action', 'align');
  assert.equal(done.has('predict-longer'), true);

  // Resilient to further clicks in any order after completion
  clickAttr('data-guess', 'red');
  clickAttr('data-action', 'align');
  clickAttr('data-tab', 'measure');
  clickAttr('data-action', 'next');
  clickAttr('data-action', 'right');
  clickAttr('data-action', 'right');
  clickAttr('data-action', 'right');
  clickAttr('data-action', 'left');
  const finalMsg = findAll(el, (n) => n.className === 'msg')[0];
  assert.ok(finalMsg && textOf(finalMsg).trim().length > 0);
});

test('m1-length-cm SVG coordinates match exact cm measurements (1 cm = 32 SVG units)', () => {
  const { KL } = load({ lessons: ['m1-length-cm'] });
  const L = KL.lessons['m1-length-cm'];
  const checkLen = (svg, cls, wantCm) => {
    const m = svg.match(new RegExp('class="' + cls + '"[^>]*data-x0="(\\d+)"[^>]*data-x1="(\\d+)"[^>]*data-cm="(\\d+)"'));
    assert.ok(m, `missing ${cls} coordinates`);
    const x0 = Number(m[1]), x1 = Number(m[2]), cm = Number(m[3]);
    assert.equal(cm, wantCm, `${cls} cm attr`);
    assert.equal(x1 - x0, wantCm * 32, `${cls} SVG width must equal ${wantCm} * 32`);
  };
  checkLen(L.steps.why.blocks[1].question.figure.svg, 'obj-orange-strip', 5);
  checkLen(L.steps.why.blocks[1].question.figure.svg, 'obj-green-strip', 8);
  checkLen(L.steps.why.blocks[4].question.figure.svg, 'obj-clip', 6);
  checkLen(L.steps.practice.questions[0].figure.svg, 'obj-stick', 8);
  checkLen(L.steps.practice.questions[1].figure.svg, 'obj-leaf', 7);
  checkLen(L.steps.practice.questions[3].figure.svg, 'obj-crayon', 7);
  checkLen(L.steps.practice.questions[3].figure.svg, 'obj-rubber', 4);
  checkLen(L.steps.apply.questions[0].figure.svg, 'obj-case', 10);
  checkLen(L.steps.apply.questions[0].figure.svg, 'obj-brush', 9);
});

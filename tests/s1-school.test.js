/* [Gemini] Tests for s1-school · Trường học của em. */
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

test('s1-school/map model: pure where() maps >= 6 needs to 4 places with unique answers', () => {
  const { KL } = load({ lessons: ['s1-school'] });
  const m = KL.widgets['s1-school/map'].model;
  assert.ok(Array.isArray(m.NEEDS) && m.NEEDS.length >= 6);
  assert.deepEqual(Array.from(m.PLACES), ['class', 'library', 'yard', 'nurse']);
  assert.equal(m.where('borrow-book'), 'library');
  assert.equal(m.where('hurt-knee'), 'nurse');
  assert.equal(m.where('play-rope'), 'yard');
  assert.equal(m.where('learn-write'), 'class');
  assert.equal(m.where('read-quiet'), 'library');
  assert.equal(m.where('play-ball'), 'yard');
  assert.equal(m.where('unknown-need'), null);
});

test('s1-school/map widget: silent initial msg, real clicks complete tasks, wrong clicks blocked, resilient after done', () => {
  const { KL } = load({ lessons: ['s1-school'] });
  const { makeNode, findAll, textOf } = makeFakeDom(KL);
  const spoken = [];
  KL.speak = KL.speak || {};
  KL.speak.say = (msg) => spoken.push(msg);

  const el = makeNode('div');
  const done = new Set();
  KL.widgets['s1-school/map'](el, { done: (id) => done.add(id) });

  const msgEl = findAll(el, (n) => n.className === 'msg')[0];
  assert.ok(msgEl && textOf(msgEl).trim().length > 5, 'initial guidance message must show on mount');
  assert.equal(spoken.length, 0, 'must not speak automatically on mount');
  assert.equal(done.size, 0, 'no task done on mount');

  const clickAttr = (attr, val) => {
    const btn = findAll(el, (n) => n.tagName === 'BUTTON' && n.getAttribute(attr) === val)[0];
    assert.ok(btn, `button ${attr}=${val} should exist`);
    btn.click();
  };

  // First need is borrow-book -> yard is wrong
  clickAttr('data-place', 'yard');
  assert.equal(done.has('find-two'), false);
  assert.ok(spoken.length === 1);

  // Correct place for borrow-book -> library (1 solved)
  clickAttr('data-place', 'library');
  assert.equal(done.has('find-two'), false);

  // Next need is hurt-knee -> class is wrong
  clickAttr('data-place', 'class');
  assert.equal(done.has('visit-nurse'), false);

  // Correct place for hurt-knee -> nurse (2 solved + visit-nurse)
  clickAttr('data-place', 'nurse');
  assert.equal(done.has('visit-nurse'), true);
  assert.equal(done.has('find-two'), true);

  // Predict tab: show without guess does not complete
  clickAttr('data-tab', 'predict');
  clickAttr('data-action', 'show');
  assert.equal(done.has('predict-stairs'), false);

  // Guess then show completes predict-stairs
  clickAttr('data-guess', 'stairs');
  clickAttr('data-action', 'show');
  assert.equal(done.has('predict-stairs'), true);

  // Click again in any order after completion -> must not throw
  clickAttr('data-guess', 'yard');
  clickAttr('data-action', 'show');
  clickAttr('data-tab', 'map');
  clickAttr('data-action', 'next-need');
  clickAttr('data-place', 'class');
  const finalMsg = findAll(el, (n) => n.className === 'msg')[0];
  assert.ok(finalMsg && textOf(finalMsg).trim().length > 0);
});

test('s1-school lesson: respectful wording and all MCQs have 2 picture options', () => {
  const { KL } = load({ lessons: ['s1-school'] });
  const L = KL.lessons['s1-school'];
  assert.ok(L);
  const raw = JSON.stringify(L);
  assert.equal(/điểm số|điểm mười|điểm kém/i.test(raw), false);
  const qs = [];
  L.steps.why.blocks.forEach((b) => { if (b.type === 'check') qs.push(b.question); });
  L.steps.practice.questions.forEach((q) => qs.push(q));
  L.steps.apply.questions.forEach((q) => qs.push(q));
  assert.equal(qs.length, 8);
  qs.forEach((q) => {
    assert.equal(q.options.length, 2, q.id + ' must have 2 options');
    q.options.forEach((o) => assert.ok(o.svg && o.alt && o.text, q.id + ' option needs svg, alt, text'));
  });
});

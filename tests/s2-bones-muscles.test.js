'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 's2-bones-muscles';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/arm'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply } = lesson.steps;

function makeFakeDom() {
  function makeEl(tag) {
    const el = {
      tagName: String(tag).toUpperCase(),
      attrs: {},
      children: [],
      listeners: {},
      textContent: '',
      innerHTML: '',
      hidden: false,
      disabled: false,
      setAttribute(k, v) { el.attrs[k] = String(v); },
      getAttribute(k) { return k in el.attrs ? el.attrs[k] : null; },
      appendChild(child) { if (child) el.children.push(child); return child; },
      addEventListener(type, fn) { (el.listeners[type] = el.listeners[type] || []).push(fn); },
      click() {
        if (el.disabled) return;
        if (typeof el.attrs.onclick === 'function') el.attrs.onclick({ target: el, currentTarget: el });
        for (const fn of el.listeners.click || []) fn({ target: el, currentTarget: el });
      }
    };
    return el;
  }
  function findAll(root, pred, out = []) {
    if (pred(root)) out.push(root);
    for (const c of root.children || []) findAll(c, pred, out);
    return out;
  }
  function attach(kl) {
    const spoken = [];
    kl.speak = { say: x => spoken.push(x), textFor: x => (typeof x === 'string' ? x : (x && x.vi) || '') };
    kl.ui = {
      h(sel, attrs, children) {
        const parts = String(sel).split('.');
        const el = makeEl(parts[0] || 'div');
        if (parts.length > 1) el.setAttribute('class', parts.slice(1).join(' '));
        if (attrs && typeof attrs === 'object') {
          for (const [k, v] of Object.entries(attrs)) {
            if (k === 'text') el.textContent = String(v);
            else if (k === 'onclick' && typeof v === 'function') el.attrs.onclick = v;
            else if (v !== undefined && v !== null) el.setAttribute(k, v);
          }
        }
        const list = Array.isArray(children) ? children : (children ? [children] : []);
        for (const ch of list) if (ch) el.appendChild(typeof ch === 'string' ? { nodeType: 3, textContent: ch, children: [] } : ch);
        return el;
      },
      bi(x) { const sp = makeEl('span'); sp.textContent = typeof x === 'string' ? x : (x && (x.vi || x.en) || ''); return sp; },
      clear(el) { el.children = []; el.textContent = ''; return el; },
      addStyle() {}
    };
    kl.svg.create = function (w, h) {
      const s = makeEl('svg');
      s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      return s;
    };
    return spoken;
  }
  return { makeEl, findAll, attach };
}

test('s2-bones-muscles model: both bone lengths stay constant and muscle thickens monotonically on bending', () => {
  const sh = model.SHOULDER;
  let prevThick = 0;
  let prevLen = Infinity;
  for (const angle of model.STEPS) {
    const el = model.elbow(angle);
    const hd = model.hand(angle);
    const l1 = Math.hypot(el.x - sh.x, el.y - sh.y);
    const l2 = Math.hypot(hd.x - el.x, hd.y - el.y);
    assert.ok(Math.abs(l1 - model.L1) < 0.05, 'upper arm length constant at ' + angle);
    assert.ok(Math.abs(l2 - model.L2) < 0.05, 'forearm length constant at ' + angle);
    const mu = model.muscle(angle);
    assert.ok(mu.thick > prevThick, 'muscle thickens at ' + angle);
    assert.ok(mu.len < prevLen, 'muscle shortens at ' + angle);
    prevThick = mu.thick;
    prevLen = mu.len;
  }
  assert.equal(model.canReachMouth(true), true);
  assert.equal(model.canReachMouth(false), false);
});

test('s2-bones-muscles widget DOM: initial prompt visible without auto-speech, tasks require right actions, resilient to extra clicks', () => {
  const dom = makeFakeDom();
  const { KL: kl2 } = load({ lessons: [id] });
  const spoken = dom.attach(kl2);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/arm'](host, { done: t => { if (!done.includes(t)) done.push(t); } });

  const byRole = r => dom.findAll(host, e => e.getAttribute && e.getAttribute('data-role') === r)[0];
  const msgEl = byRole('bm-msg');
  assert.equal(msgEl.getAttribute('aria-live'), 'polite');
  assert.ok(msgEl.children.length > 0 && msgEl.children[0].textContent.length > 0, 'shows initial instruction');
  assert.equal(spoken.length, 0, 'does not auto-speak on initial render');
  assert.deepEqual(done, [], 'no task done before clicking');

  // Straightening at 0 does not throw or complete task
  byRole('straight-arm').click();
  assert.deepEqual(done, []);
  assert.ok(spoken.length > 0);

  // Bend through all steps to complete bend-arm
  for (let i = 0; i < model.STEPS.length - 1; i++) byRole('bend-arm').click();
  assert.deepEqual(done, ['bend-arm']);

  // Extra clicks AFTER completing bend-arm must not throw
  byRole('bend-arm').click();
  byRole('bend-arm').click();
  byRole('straight-arm').click();

  // Tab 2: Check without picking guess must NOT complete guess-joint
  byRole('tab-guess').click();
  byRole('test-joint').click();
  assert.deepEqual(done, ['bend-arm']);

  // Pick guess then Check -> completes guess-joint
  byRole('guess-no').click();
  byRole('test-joint').click();
  assert.deepEqual(done, ['bend-arm', 'guess-joint']);

  // Extra clicks on EVERY button after all tasks done must not throw
  ['tab-arm', 'bend-arm', 'straight-arm', 'tab-guess', 'guess-yes', 'guess-no', 'test-joint'].forEach(r => byRole(r).click());
});

test('s2-bones-muscles all questions have 3 picture options and exact 1 correct answer', () => {
  const qs = [
    ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
    ...practice.questions,
    ...apply.questions
  ];
  assert.equal(hook.options.length, 3);
  for (const q of qs) {
    assert.equal(q.options.length, 3, q.id);
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
  }
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 's2-breathing';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/lungs'].model;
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

test('s2-breathing model: chest expands on inhale, path reverses on exhale, running breaths exceed sitting', () => {
  const cIn = model.chest('in');
  const cOut = model.chest('out');
  assert.ok(cIn.lungRx > cOut.lungRx && cIn.lungRy > cOut.lungRy && cIn.chestW > cOut.chestW);
  assert.deepEqual(Array.from(model.path('in')), ['nose', 'windpipe', 'lungs']);
  assert.deepEqual(Array.from(model.path('out')), ['lungs', 'windpipe', 'nose']);
  assert.ok(model.breaths('run') > model.breaths('sit'));
});

test('s2-breathing widget DOM: initial prompt visible without auto-speech, tasks require right actions, resilient to extra clicks', () => {
  const dom = makeFakeDom();
  const { KL: kl2 } = load({ lessons: [id] });
  const spoken = dom.attach(kl2);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/lungs'](host, { done: t => { if (!done.includes(t)) done.push(t); } });

  const byRole = r => dom.findAll(host, e => e.getAttribute && e.getAttribute('data-role') === r)[0];
  const msgEl = byRole('br-msg');
  assert.equal(msgEl.getAttribute('aria-live'), 'polite');
  assert.ok(msgEl.children.length > 0 && msgEl.children[0].textContent.length > 0, 'shows initial instruction');
  assert.equal(spoken.length, 0, 'does not auto-speak on initial render');
  assert.deepEqual(done, []);

  // Only tapping Breathe in is not enough for watch-breath
  byRole('btn-in').click();
  assert.deepEqual(done, []);
  assert.ok(spoken.length > 0);
  // Tapping Breathe out completes watch-breath
  byRole('btn-out').click();
  assert.deepEqual(done, ['watch-breath']);

  // Tab 2: Check without guess must NOT complete guess-pace
  byRole('tab-pace').click();
  byRole('test-pace').click();
  assert.deepEqual(done, ['watch-breath']);
  byRole('guess-faster').click();
  byRole('test-pace').click();
  assert.deepEqual(done, ['watch-breath', 'guess-pace']);

  // Extra clicks on EVERY button after all tasks done must not throw
  ['tab-lungs', 'btn-in', 'btn-out', 'btn-in', 'tab-pace', 'guess-slower', 'guess-faster', 'test-pace'].forEach(r => byRole(r).click());
});

test('s2-breathing drawn lung figures have exactly 2 lungs and all questions have 3 picture options', () => {
  // Count obj-lung in chain figures
  for (const item of why.blocks[0].items) {
    assert.equal((item.svg.match(/class="obj-lung"/g) || []).length, 2);
  }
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

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 's1-road-safety';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/crossing'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];

test('model.canCross checks all 16 combinations of light, cars and adult', () => {
  const lights = ['red', 'green'];
  const bools = [false, true];
  let count = 0;
  for (const light of lights) {
    for (const carLeft of bools) {
      for (const carRight of bools) {
        for (const withAdult of bools) {
          count++;
          const expected = light === 'green' && !carLeft && !carRight && withAdult;
          assert.equal(
            model.canCross(light, carLeft, carRight, withAdult),
            expected,
            `case ${light}/${carLeft}/${carRight}/${withAdult}`
          );
          if (expected) assert.equal(model.reason(light, carLeft, carRight, withAdult), 'ok');
          else assert.notEqual(model.reason(light, carLeft, carRight, withAdult), 'ok');
        }
      }
    }
  }
  assert.equal(count, 16);
});

test('lesson follows grade-1 safety rules: 2 picture options, version 1, no solo crossing allowed', () => {
  assert.equal(lesson.version, 1);
  assert.equal(hook.options.length, 2);
  assert.equal(questions.length, 8);
  for (const q of questions) {
    assert.equal(q.type, 'mcq', q.id);
    assert.equal(q.options.length, 2, q.id);
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    for (const o of q.options) {
      assert.match(o.svg, /^<svg\b[\s\S]*<\/svg>$/, q.id);
      assert.ok(o.alt?.vi && o.alt?.en, q.id);
    }
  }
});

test('crossing widget tasks complete only on exact actions and reject unsafe crossing or wrong prediction', () => {
  function makeNode(tag) {
    return {
      tagName: tag.toUpperCase(),
      attrs: {}, children: [], listeners: {}, className: '', textContent: '', hidden: false, disabled: false, innerHTML: '',
      setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); },
      getAttribute(k) { return this.attrs[k] ?? null; },
      appendChild(c) { if (c) this.children.push(c); return c; },
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      click() { if (this.disabled) return; for (const fn of (this.listeners.click || [])) fn({ preventDefault() {}, target: this }); },
      querySelectorAll(sel) {
        const out = [];
        const walk = n => {
          if (!n || typeof n !== 'object') return;
          if (sel.startsWith('[data-role=')) {
            const want = sel.match(/\[data-role="?([^"\]]+)"?\]/)?.[1];
            if (n.attrs?.['data-role'] === want) out.push(n);
          }
          for (const c of (n.children || [])) walk(c);
        };
        walk(this);
        return out;
      },
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    };
  }
  const prevDoc = globalThis.document, prevUi = KL.ui;
  globalThis.document = {
    head: makeNode('head'),
    createElement: t => makeNode(t),
    createTextNode: t => ({ nodeType: 3, textContent: String(t) }),
    getElementById: () => null
  };
  function fakeH(tagSpec, attrs, children) {
    const parts = tagSpec.split('.');
    const el = makeNode(parts[0] || 'div');
    if (parts.length > 1) el.setAttribute('class', parts.slice(1).join(' '));
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'text') el.textContent = String(v);
        else if (k === 'hidden') el.hidden = !!v;
        else if (k === 'disabled') el.disabled = !!v;
        else if (k.startsWith('on') && k === k.toLowerCase() && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v != null && v !== false) el.setAttribute(k, String(v));
      }
    }
    const list = Array.isArray(children) ? children : (children != null ? [children] : []);
    for (const c of list) el.appendChild(typeof c === 'string' ? globalThis.document.createTextNode(c) : c);
    return el;
  }
  KL.ui = {
    h: fakeH,
    bi: obj => fakeH('span', { text: obj?.vi || '' }),
    clear: el => { el.children = []; el.textContent = ''; return el; },
    addStyle: () => {}
  };

  try {
    const host = makeNode('div');
    const done = new Set();
    KL.widgets[id + '/crossing'](host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'nothing completed before clicking');

    // Default is red light -> crossing must be rejected
    host.querySelector('[data-role="act-cross"]').click();
    assert.equal(done.has('safe-cross'), false, 'cannot cross on red light');

    // Switch light to green, add car on left -> crossing must be rejected
    host.querySelector('[data-role="toggle-light"]').click();
    host.querySelector('[data-role="cycle-cars"]').click();
    host.querySelector('[data-role="act-cross"]').click();
    assert.equal(done.has('safe-cross'), false, 'cannot cross when car on left');

    // Clear cars (cycle -> right -> none), toggle adult off -> crossing alone must be rejected
    host.querySelector('[data-role="cycle-cars"]').click();
    host.querySelector('[data-role="cycle-cars"]').click();
    host.querySelector('[data-role="toggle-adult"]').click();
    host.querySelector('[data-role="act-cross"]').click();
    assert.equal(done.has('safe-cross'), false, 'cannot cross alone');

    // Toggle adult back on -> now safe!
    host.querySelector('[data-role="toggle-adult"]').click();
    host.querySelector('[data-role="act-cross"]').click();
    assert.equal(done.has('safe-cross'), true, 'safe crossing completes safe-cross');

    // Tab 2: Predict before checking
    host.querySelector('[data-role="tab-predict"]').click();
    assert.equal(host.querySelector('[data-role="check-predict"]').disabled, true, 'check disabled before guessing');
    host.querySelector('[data-role="guess-cross"]').click();
    host.querySelector('[data-role="check-predict"]').click();
    assert.equal(done.has('predict-car'), false, 'wrong guess does not complete predict-car');
    host.querySelector('[data-role="guess-wait"]').click();
    host.querySelector('[data-role="check-predict"]').click();
    assert.equal(done.has('predict-car'), true, 'right guess + check completes predict-car');
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
  }
});

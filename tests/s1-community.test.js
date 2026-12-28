'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 's1-community';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/helpers'].model;
const lesson = KL.lessons[id];
const { hook, explore, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];

test('model has at least 6 needs and each maps to one valid place', () => {
  assert.ok(model.NEEDS.length >= 6);
  const placeIds = new Set(model.PLACES.map(p => p.id));
  assert.equal(placeIds.size, 4);
  for (const n of model.NEEDS) {
    assert.ok(placeIds.has(model.where(n.id)), 'valid place for ' + n.id);
  }
  assert.equal(model.where('cough'), 'clinic');
  assert.equal(model.where('letter'), 'post');
  assert.equal(model.where('veg'), 'market');
  assert.equal(model.where('walk'), 'park');
  assert.equal(model.where('unknown'), null);
});

test('every question has two picture choices and one correct answer', () => {
  assert.equal(hook.options.length, 2);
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

test('widget DOM: strict 3-arg h, silent mount, wrong place ignored, tasks complete on right clicks, resilient after done', () => {
  function makeEl(tag) {
    return {
      tagName: tag.toUpperCase(), attrs: {}, children: [], listeners: {},
      className: '', hidden: false, disabled: false, innerHTML: '', textContent: '',
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k]; },
      appendChild(c) { if (c) this.children.push(c); return c; },
      addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); },
      click() { if (this.disabled) return; (this.listeners.click || []).forEach(fn => fn({ target: this })); }
    };
  }
  function walk(node, out = []) {
    if (!node || typeof node !== 'object') return out;
    out.push(node);
    for (const c of node.children || []) walk(c, out);
    return out;
  }
  const origUi = KL.ui, origSvg = KL.svg, origSpeak = KL.speak;
  let spoken = 0;
  KL.speak = { say() { spoken++; } };
  KL.ui = {
    h(spec, attrs, children) {
      assert.ok(arguments.length <= 3, 'KL.ui.h takes at most 3 arguments');
      const parts = spec.split('.');
      const el = makeEl(parts[0] || 'div');
      if (parts.length > 1) el.className = parts.slice(1).join(' ');
      if (attrs) {
        assert.ok(!('className' in attrs), 'use class instead of className');
        for (const [k, v] of Object.entries(attrs)) {
          if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
          else el.setAttribute(k, v);
        }
      }
      const list = Array.isArray(children) ? children : children != null ? [children] : [];
      for (const c of list) el.appendChild(typeof c === 'string' ? { textContent: c } : c);
      return el;
    },
    bi(b) { return { textContent: b?.vi || '' }; },
    clear(el) { el.children = []; return el; },
    addStyle() {}
  };
  KL.svg = Object.assign({}, origSvg, { create() { return makeEl('svg'); } });
  try {
    const host = makeEl('div'), done = [];
    const inst = KL.widgets[id + '/helpers'](host, { done: t => done.push(t) });
    const byRole = r => walk(host).find(n => n.attrs && n.attrs['data-role'] === r);
    const msgText = () => walk(byRole('cm-msg')).map(n => n.textContent || '').join('');

    assert.deepEqual(done, [], 'no task done on mount');
    assert.equal(spoken, 0, 'mount must not call speak.say');
    assert.ok(msgText().length > 5, 'initial instruction must be visible');

    /* First need is cough -> clinic. Tapping market must not count. */
    byRole('place-market').click();
    assert.deepEqual(done, [], 'wrong place must not complete task');
    byRole('place-clinic').click();
    assert.ok(done.includes('visit-one'));
    assert.ok(!done.includes('visit-two'));

    /* Next job is letter -> post. */
    byRole('place-clinic').click();   // same job again: still one job
    assert.ok(!done.includes('visit-two'));
    byRole('next-need').click();
    byRole('place-park').click();
    assert.ok(!done.includes('visit-two'));
    byRole('place-post').click();
    assert.ok(done.includes('visit-two'));

    /* Extra clicks after completion remain safe */
    byRole('next-need').click();
    byRole('place-market').click();

    /* Predict tab: check disabled before guessing; re-guessing hides old result */
    byRole('tab-predict').click();
    byRole('pred-check').click();
    assert.ok(!done.includes('predict'));
    byRole('guess-clean').click();
    byRole('pred-check').click();
    assert.ok(done.includes('predict'));
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '1');
    byRole('guess-messy').click();
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '0', 'second guess must hide old result');
    byRole('pred-check').click();
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '1');

    for (const t of explore.tasks) assert.ok(done.includes(t.id), 'task completed: ' + t.id);
    inst.destroy();
  } finally {
    KL.ui = origUi; KL.svg = origSvg; KL.speak = origSpeak;
  }
});

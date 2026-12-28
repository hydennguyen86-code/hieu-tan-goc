'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 's1-healthy-body';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/wash'].model;
const lesson = KL.lessons[id];
const { hook, explore, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];

test('model.next returns the next step in the 5-step handwashing order', () => {
  assert.equal(model.next([]), 'wet');
  assert.equal(model.next(['wet']), 'soap');
  assert.equal(model.next(['wet', 'soap']), 'rub');
  assert.equal(model.next(['wet', 'soap', 'rub']), 'rinse');
  assert.equal(model.next(['wet', 'soap', 'rub', 'rinse']), 'dry');
  assert.equal(model.next(['wet', 'soap', 'rub', 'rinse', 'dry']), null);
});

test('model.check accepts valid prefixes and rejects out-of-order steps', () => {
  const step2 = model.check(['wet', 'soap']);
  assert.equal(step2.ok, true);
  assert.equal(step2.complete, false);
  assert.equal(step2.next, 'rub');
  assert.equal(step2.badAt, -1);
  const done5 = model.check(['wet', 'soap', 'rub', 'rinse', 'dry']);
  assert.equal(done5.ok, true);
  assert.equal(done5.complete, true);
  assert.equal(done5.next, null);
  const bad = model.check(['soap']);
  assert.equal(bad.ok, false);
  assert.equal(bad.badAt, 0);
  assert.equal(bad.next, 'wet');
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

test('widget DOM: strict 3-arg h, silent mount, wrong order ignored, tasks complete on right clicks, resilient after done', () => {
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
    const inst = KL.widgets[id + '/wash'](host, { done: t => done.push(t) });
    const byRole = r => walk(host).find(n => n.attrs && n.attrs['data-role'] === r);
    const msgText = () => walk(byRole('hb-msg')).map(n => n.textContent || '').join('');

    assert.deepEqual(done, [], 'no task done on mount');
    assert.equal(spoken, 0, 'mount must not call speak.say');
    assert.ok(msgText().length > 5, 'initial instruction must be visible');

    /* Out-of-order click should not count */
    byRole('step-soap').click();
    assert.deepEqual(done, [], 'soap before wet must not count');
    assert.equal(byRole('wash-svg').getAttribute('data-steps'), '');

    /* Correct order completes step-soap and wash-all */
    byRole('step-wet').click();
    byRole('step-soap').click();
    assert.ok(done.includes('step-soap'));
    byRole('step-dry').click();
    assert.ok(!done.includes('wash-all'), 'dry before rub/rinse must not finish');
    byRole('step-rub').click();
    byRole('step-rinse').click();
    byRole('step-dry').click();
    assert.ok(done.includes('wash-all'));

    /* Clicking again after completion stays safe */
    byRole('step-wet').click();
    byRole('wash-reset').click();
    assert.equal(byRole('wash-svg').getAttribute('data-steps'), '');

    /* Predict tab: cannot check before guessing; re-guessing hides old result */
    byRole('tab-predict').click();
    byRole('pred-check').click();
    assert.ok(!done.includes('predict'), 'check disabled before guessing');
    byRole('guess-water').click();
    byRole('pred-check').click();
    assert.ok(done.includes('predict'));
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '1');
    byRole('guess-soap').click();
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '0', 'second guess must hide old result');
    byRole('pred-check').click();
    assert.equal(byRole('pred-svg').getAttribute('data-revealed'), '1');

    for (const t of explore.tasks) assert.ok(done.includes(t.id), 'task completed: ' + t.id);
    inst.destroy();
  } finally {
    KL.ui = origUi; KL.svg = origSvg; KL.speak = origSpeak;
  }
});

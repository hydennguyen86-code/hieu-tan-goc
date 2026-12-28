'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-lengths';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/ruler'].model;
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
      click() { if (el.disabled) return; for (const fn of el.listeners.click || []) fn({ target: el, currentTarget: el }); }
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

test('m2-lengths model: toCm, measure, compare are exact', () => {
  assert.equal(model.toCm(1, 'cm'), 1);
  assert.equal(model.toCm(1, 'dm'), 10);
  assert.equal(model.toCm(3, 'dm'), 30);
  assert.equal(model.toCm(1, 'm'), 100);
  assert.equal(model.toCm(1, 'km'), 100000);
  assert.equal(model.measure(2, 11), 9);
  assert.equal(model.measure(0, 7), 7);
  assert.equal(model.measure(5, 3), 0);
  assert.equal(model.compare(40, 'cm', 1, 'm'), -1);
  assert.equal(model.compare(10, 'dm', 1, 'm'), 0);
  assert.equal(model.compare(1, 'km', 500, 'm'), 1);
});

test('m2-lengths drawn bars are proportional to stated lengths', () => {
  // Hook pencil: 2..11 on 0..12 ruler (9/12 of 348 = 261)
  const hookW = Number(hook.figure.svg.match(/data-w="([\d.]+)"/)[1]);
  assert.ok(Math.abs(hookW - (9 / 12) * 348) < 0.2, 'hook pencil width proportional');

  // Chain 1 dm = 10 cm on 0..10 ruler (full 348)
  const dmW = Number(why.blocks[0].items[0].svg.match(/data-w="([\d.]+)"/)[1]);
  assert.ok(Math.abs(dmW - 348) < 0.2, '1 dm bar matches 10 cm');

  // Practice rope add: 28 dm and 15 dm bars proportional
  const segs = [...practice.questions[2].figure.svg.matchAll(/data-val="(\d+)"><rect[^>]*\swidth="([\d.]+)"/g)];
  assert.equal(segs.length, 2);
  const ratioVal = Number(segs[0][1]) / Number(segs[1][1]);
  const ratioW = Number(segs[0][2]) / Number(segs[1][2]);
  assert.ok(Math.abs(ratioVal - ratioW) < 0.05, '28 dm and 15 dm bars proportional');
});

test('m2-lengths widget DOM interaction completes tasks only on right actions and speaks', () => {
  const dom = makeFakeDom();
  const { KL: kl2 } = load({ lessons: [id] });
  const spoken = dom.attach(kl2);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/ruler'](host, { done: t => { if (!done.includes(t)) done.push(t); } });
  assert.deepEqual(done, [], 'no task done before clicking');

  const byRole = r => dom.findAll(host, e => e.getAttribute && e.getAttribute('data-role') === r)[0];
  const msgEl = byRole('rl-msg');
  assert.equal(msgEl.getAttribute('aria-live'), 'polite');

  // Reading before aligning to 0 must NOT complete align-zero
  byRole('read-len').click();
  assert.deepEqual(done, []);
  assert.ok(spoken.length > 0);

  // Move left 3 times from start=3 to start=0, then read
  byRole('shift-left').click();
  byRole('shift-left').click();
  byRole('shift-left').click();
  byRole('read-len').click();
  assert.deepEqual(done, ['align-zero']);

  // Tab 2: clicking Check without picking a guess must NOT complete build-meter
  byRole('tab-meter').click();
  byRole('check-meter').click();
  assert.deepEqual(done, ['align-zero']);

  // Pick guess 10 then Check -> completes build-meter
  byRole('guess-10').click();
  byRole('check-meter').click();
  assert.deepEqual(done, ['align-zero', 'build-meter']);
});

test('m2-lengths all questions have 3 picture options and exact 1 correct answer', () => {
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

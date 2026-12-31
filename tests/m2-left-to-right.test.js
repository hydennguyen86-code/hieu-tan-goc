'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-left-to-right';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/bus'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];
const byId = new Map(questions.map(q => [q.id, q]));

function attr(tag, name) {
  return tag?.match(new RegExp('\\s' + name + '\\s*=\\s*([\'"])(.*?)\\1'))?.[2];
}
function labels(svg) {
  return [...svg.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g)].map(([, t]) => t.trim());
}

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
      removeChild(child) { const i = el.children.indexOf(child); if (i >= 0) el.children.splice(i, 1); return child; },
      addEventListener(type, fn) { (el.listeners[type] = el.listeners[type] || []).push(fn); },
      click() { if (el.disabled) return; for (const fn of el.listeners.click || []) fn({ target: el, currentTarget: el }); }
    };
    Object.defineProperty(el, 'firstChild', { get() { return el.children[0] || null; } });
    return el;
  }
  function findAll(root, pred, out = []) {
    if (pred(root)) out.push(root);
    for (const c of root.children || []) findAll(c, pred, out);
    return out;
  }
  const fakeDoc = {
    createElement(tag) { return makeEl(tag); },
    createElementNS(ns, tag) { return makeEl(tag); },
    createTextNode(t) { return { nodeType: 3, textContent: String(t), children: [] }; },
    head: makeEl('head'),
    getElementById() { return null; }
  };
  function attach(kl, vmCtx) {
    vmCtx.document = fakeDoc;
    kl.ui = {
      h(sel, attrs, children) {
        assert.ok(arguments.length <= 3, 'KL.ui.h takes at most 3 arguments');
        const el = makeEl(sel || 'div');
        if (attrs && typeof attrs === 'object') {
          assert.ok(!('className' in attrs), 'use class instead of className');
          for (const [k, v] of Object.entries(attrs)) {
            if (k === 'text') el.textContent = String(v);
            else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
            else if (v !== undefined && v !== null) el.setAttribute(k, v);
          }
        }
        const list = Array.isArray(children) ? children : (children ? [children] : []);
        for (const ch of list) if (ch) el.appendChild(typeof ch === 'string' ? fakeDoc.createTextNode(ch) : ch);
        return el;
      },
      bi(x) {
        const sp = makeEl('span');
        sp.textContent = typeof x === 'string' ? x : (x && (x.vi || x.en) || '');
        return sp;
      },
      clear(el) { el.children = []; el.textContent = ''; return el; },
      addStyle() {}
    };
    kl.svg.create = function (w, h) {
      const s = makeEl('svg');
      s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      return s;
    };
    kl.speak = { say() {} };
  }
  return { makeEl, findAll, attach };
}

test('model.run and model.valid match independent computation across >= 500 triples', () => {
  const ops = ['+', '-'];
  let checked = 0;
  for (let a = 0; a <= 100; a += 10) {
    for (let b = 0; b <= 40; b += 8) {
      for (let c = 0; c <= 40; c += 10) {
        for (const op1 of ops) {
          for (const op2 of ops) {
            const mid = op1 === '+' ? a + b : a - b;
            const end = op2 === '+' ? mid + c : mid - c;
            const ok = mid >= 0 && mid <= 100 && end >= 0 && end <= 100;
            assert.deepEqual({ ...model.run(a, op1, b, op2, c) }, { mid, end });
            assert.equal(model.valid(a, op1, b, op2, c), ok);
            checked++;
          }
        }
      }
    }
  }
  assert.ok(checked >= 500, 'checked ' + checked + ' cases');
  assert.equal(model.valid(10, '+', 5, '-', 20), false);
  assert.equal(model.valid(80, '+', 30, '-', 5), false);
  assert.equal(model.valid(10.5, '+', 2, '+', 1), false);
});

test('all figure numbers match their expressions and never print intermediate or final answers', () => {
  const numericQs = [
    ['hook', hook, 14, '-', 6, '+', 3],
    ['w-compute-plain', byId.get('w-compute-plain'), 48, '-', 12, '+', 3],
    ['p-compute-carry', byId.get('p-compute-carry'), 52, '-', 18, '+', 9],
    ['a-duck-pond', byId.get('a-duck-pond'), 35, '-', 11, '+', 7],
    ['a-apples-two', byId.get('a-apples-two'), 45, '-', 17, '-', 6]
  ];
  for (const [label, q, a, op1, b, op2, c] of numericQs) {
    const svg = q.figure.svg;
    const tag = svg.match(/<g class="(?:story-card|jump-card)"[^>]*>/)?.[0];
    assert.ok(tag, label + ' missing card tag');
    assert.equal(Number(attr(tag, 'data-a')), a, label + ' data-a');
    assert.equal(attr(tag, 'data-op1'), op1, label + ' data-op1');
    assert.equal(Number(attr(tag, 'data-b')), b, label + ' data-b');
    assert.equal(attr(tag, 'data-op2'), op2, label + ' data-op2');
    assert.equal(Number(attr(tag, 'data-c')), c, label + ' data-c');

    const { mid, end } = model.run(a, op1, b, op2, c);
    assert.equal(model.valid(a, op1, b, op2, c), true, label + ' valid');
    const txt = labels(svg);
    assert.ok(!txt.includes(String(mid)), label + ' must not print mid ' + mid);
    assert.ok(!txt.includes(String(end)), label + ' must not print end ' + end);

    if (q === hook) {
      assert.equal(Number(q.options[q.answer].text.vi.match(/\d+/)[0]), end, 'hook answer');
    } else {
      const corr = q.options.find(o => o.correct);
      assert.equal(Number(corr.text.vi.match(/\d+/)[0]), end, label + ' correct answer');
    }
  }
});

test('widget DOM interaction completes tasks strictly and handles repeated clicks', () => {
  const dom = makeFakeDom();
  const { KL: kl2, ctx: vmCtx } = load({ lessons: [id] });
  dom.attach(kl2, vmCtx);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/bus'](host, { done: t => { if (!done.includes(t)) done.push(t); } });
  const byRole = r => dom.findAll(host, e => e.getAttribute && e.getAttribute('data-role') === r)[0];

  assert.deepEqual(done, [], 'no task done on load');
  assert.ok(byRole('lr-msg').children.length > 0, 'initial guidance shown');

  // Wrong expression does not complete 'expr'
  byRole('expr-1').click();
  assert.deepEqual(done, []);

  // Right expression for trip 0 (16 + 5 - 4) completes 'expr'
  byRole('expr-0').click();
  assert.deepEqual(done, ['expr']);

  // Clicking Stop 2 before Stop 1 is ignored
  byRole('btn-stop2').click();
  assert.equal(byRole('bus-board').getAttribute('data-stage'), '0');

  // Clicking answer before Stop 2 does not complete 'stops'
  byRole('ans-0').click();
  assert.deepEqual(done, ['expr']);

  // Stop 1 -> Stop 2 -> wrong answer -> right answer (17) completes 'stops'
  byRole('btn-stop1').click();
  assert.equal(byRole('bus-board').getAttribute('data-stage'), '1');
  byRole('btn-stop2').click();
  assert.equal(byRole('bus-board').getAttribute('data-stage'), '2');
  byRole('ans-1').click();
  assert.deepEqual(done, ['expr']);
  byRole('ans-0').click();
  assert.deepEqual(done, ['expr', 'stops']);

  // Predict tab: running bus before guessing does not complete 'predict'
  byRole('tab-predict').click();
  byRole('pred-run').click();
  assert.deepEqual(done, ['expr', 'stops']);

  // Guessing Lan (wrong) then Run still completes 'predict'
  byRole('pred-lan').click();
  byRole('pred-run').click();
  assert.deepEqual(done, ['expr', 'stops', 'predict']);
  assert.equal(byRole('bus-board').getAttribute('data-pred-revealed'), '1');

  // Re-guessing hides previous reveal cleanly
  byRole('pred-minh').click();
  assert.equal(byRole('bus-board').getAttribute('data-pred-revealed'), '0');
  byRole('pred-run').click();
  assert.equal(byRole('bus-board').getAttribute('data-pred-revealed'), '1');
});

test('option length balance (rule 17 & 93) in both VI and EN', () => {
  for (const lang of ['vi', 'en']) {
    let longest = 0, shortest = 0;
    for (const q of questions) {
      const lens = q.options.map(o => o.text[lang].length);
      const ci = q.options.findIndex(o => o.correct);
      const cLen = lens[ci];
      if (lens.every((l, i) => i === ci || cLen > l)) longest++;
      if (lens.every((l, i) => i === ci || cLen < l)) shortest++;
    }
    assert.ok(longest <= Math.floor(questions.length / 3), lang + ' longest=' + longest);
    assert.ok(shortest <= Math.floor(questions.length / 3), lang + ' shortest=' + shortest);
  }
});

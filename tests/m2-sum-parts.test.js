'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-sum-parts';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/labels'];
const model = widget.model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [k, v] of Object.entries(value)) {
    if (k !== 'svg') yield* lessonEntries(v, `${path}.${k}`);
  }
}

test('model.parts and model.swapSum hold across at least 300 pairs', () => {
  let pairs = 0;
  for (let a = 10; a <= 50; a += 2) {
    for (let b = 0; b <= 30; b += 2) {
      pairs++;
      const add = model.parts(a, '+', b);
      assert.equal(add.result, a + b);
      assert.equal(add.items.map(x => x.role).join(','), 'addend,addend,sum');
      assert.equal(add.items.map(x => x.value).join(','), `${a},${b},${a + b}`);
      const sw = model.swapSum(a, b);
      assert.equal(sw.same, true);
      assert.equal(sw.left, a + b);
      assert.equal(sw.right, a + b);

      if (a >= b) {
        const sub = model.parts(a, '−', b);
        assert.equal(sub.result, a - b);
        assert.equal(sub.items.map(x => x.role).join(','), 'minuend,subtrahend,difference');
        assert.equal(sub.items.map(x => x.value).join(','), `${a},${b},${a - b}`);
      } else {
        assert.equal(model.parts(a, '−', b), null);
      }
    }
  }
  assert.ok(pairs >= 300, `tested ${pairs} pairs`);
  assert.equal(model.parts(10, '−', 20), null);
  assert.equal(model.parts(-1, '+', 5), null);
});

test('widget ROUNDS do not alternate + and − and have no regrouping within 100', () => {
  const ops = model.ROUNDS.map(r => r.op);
  let alt = true;
  for (let i = 1; i < ops.length; i++) if (ops[i] === ops[i - 1]) alt = false;
  assert.equal(alt, false, 'widget ops must not strictly alternate');
  for (const r of model.ROUNDS) {
    const p = model.parts(r.a, r.op, r.b);
    assert.ok(p && p.result >= 0 && p.result <= 100, r.id);
    if (r.op === '+') assert.ok((r.a % 10) + (r.b % 10) < 10, `${r.id} no carry`);
    else assert.ok((r.a % 10) >= (r.b % 10), `${r.id} no borrow`);
  }
});

test('every question has 3 picture options, balanced VI/EN lengths and spread positions', () => {
  const all = [hook, ...questions];
  assert.equal(all.length, 9);
  let viLong = 0, viShort = 0, enLong = 0, enShort = 0;
  const posCount = [0, 0, 0];
  for (const q of all) {
    const label = q.id || 'hook';
    assert.equal(q.options.length, 3, label);
    const ansIdx = q === hook ? q.answer : q.options.findIndex(o => o.correct);
    assert.ok(ansIdx >= 0 && ansIdx <= 2, label);
    posCount[ansIdx]++;
    for (const o of q.options) {
      assert.match(o.svg, /^<svg\b[\s\S]*<\/svg>$/, label);
      assert.ok(o.alt?.vi?.trim() && o.alt?.en?.trim(), label);
    }
    const viLens = q.options.map(o => o.text.vi.trim().length);
    const enLens = q.options.map(o => o.text.en.trim().length);
    const viA = viLens[ansIdx], enA = enLens[ansIdx];
    if (viA > Math.max(...viLens.filter((_, i) => i !== ansIdx))) viLong++;
    if (viA < Math.min(...viLens.filter((_, i) => i !== ansIdx))) viShort++;
    if (enA > Math.max(...enLens.filter((_, i) => i !== ansIdx))) enLong++;
    if (enA < Math.min(...enLens.filter((_, i) => i !== ansIdx))) enShort++;
  }
  const lim = Math.floor(all.length / 3);
  assert.ok(viLong <= lim, `VI longest ${viLong} > ${lim}`);
  assert.ok(viShort <= lim, `VI shortest ${viShort} > ${lim}`);
  assert.ok(enLong <= lim, `EN longest ${enLong} > ${lim}`);
  assert.ok(enShort <= lim, `EN shortest ${enShort} > ${lim}`);
  assert.deepEqual(posCount, [3, 3, 3]);
});

test('English text has no Vietnamese diacritics and spoken VI reads math signs as words', () => {
  const viet = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), viet, `${path}.en`);
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') {
      assert.doesNotMatch(KL.speak.textFor(entry, 'vi'), /[=<>+−×÷]/, path);
    }
  }
});

test('strict fake DOM (3-arg h, rejects className) tests labelling, wrong taps, predict-even-when-wrong, and post-done clicks', () => {
  function makeNode(tag) {
    const el = {
      tagName: tag.toUpperCase(),
      attrs: {}, children: [], listeners: {}, textContent: '', hidden: false, disabled: false, _innerHTML: '',
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k] ?? null; },
      appendChild(c) { if (c) this.children.push(c); return c; },
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      click() {
        if (this.disabled) return;
        for (const fn of (this.listeners.click || [])) fn({ preventDefault() {}, target: this });
      },
      querySelectorAll(sel) {
        const out = [];
        const walk = n => {
          if (!n || typeof n !== 'object') return;
          const m = sel.match(/\[(data-[\w-]+)="?([^"\]]+)"?\]/);
          if (m && n.attrs?.[m[1]] === m[2]) out.push(n);
          for (const c of (n.children || [])) walk(c);
        };
        walk(this);
        return out;
      },
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    };
    Object.defineProperty(el, 'innerHTML', {
      get() { return this._innerHTML; },
      set(html) { this._innerHTML = String(html); }
    });
    return el;
  }

  const prevDoc = globalThis.document, prevUi = KL.ui, prevSvg = KL.svg.create, prevSpeak = KL.speak;
  let spoken = 0;
  const fakeDoc = {
    head: makeNode('head'),
    createElement: t => makeNode(t),
    createElementNS: (_ns, t) => makeNode(t),
    createTextNode: t => ({ nodeType: 3, textContent: String(t) }),
    getElementById: () => null
  };
  globalThis.document = fakeDoc;
  function strictH(tagSpec, attrs, children) {
    assert.ok(arguments.length <= 3, 'KL.ui.h only accepts at most 3 arguments');
    const parts = tagSpec.split('.');
    const el = makeNode(parts[0] || 'div');
    if (parts.length > 1) el.setAttribute('class', parts.slice(1).join(' '));
    if (attrs) {
      assert.equal('className' in attrs, false, 'use "class", not "className"');
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'text') el.textContent = String(v);
        else if (k === 'hidden') el.hidden = !!v;
        else if (k.startsWith('on') && k === k.toLowerCase() && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v != null && v !== false) el.setAttribute(k, String(v));
      }
    }
    const list = Array.isArray(children) ? children : (children != null ? [children] : []);
    for (const c of list) el.appendChild(typeof c === 'string' ? fakeDoc.createTextNode(c) : c);
    return el;
  }
  KL.ui = { h: strictH, bi: o => strictH('span', { text: o?.vi || '' }), clear: el => { el.children = []; el.textContent = ''; return el; }, addStyle: () => {} };
  KL.svg.create = (w, h) => { const s = makeNode('svg'); s.setAttribute('viewBox', `0 0 ${w} ${h}`); return s; };
  KL.speak = { say: () => { spoken++; }, textFor: prevSpeak?.textFor };

  try {
    const host = makeNode('div');
    const done = new Set();
    widget(host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'nothing done before clicking');
    assert.equal(spoken, 0, 'opening message not spoken');
    assert.ok(host.querySelector('[data-role="sp-msg"]').children.length > 0);

    const board = host.querySelector('[data-role="sp-board"]');
    const btnNext = host.querySelector('[data-role="btn-next"]');
    const tabPred = host.querySelector('[data-role="tab-predict"]');
    const tabLabel = host.querySelector('[data-role="tab-label"]');

    // Tapping slot before selecting term does not match
    host.querySelector('[data-role="slot-0"]').click();
    assert.equal(board.getAttribute('data-matched'), '0');

    // Wrong match: select sum, tap slot-0 (addend) -> stays 0
    host.querySelector('[data-role="term-sum"]').click();
    host.querySelector('[data-role="slot-0"]').click();
    assert.equal(board.getAttribute('data-matched'), '0');

    // Match all 3 of Round 1 (+)
    host.querySelector('[data-role="slot-2"]').click();
    host.querySelector('[data-role="term-addend"]').click();
    host.querySelector('[data-role="slot-0"]').click();
    host.querySelector('[data-role="slot-1"]').click();
    assert.equal(done.has('label-add'), true);
    assert.equal(done.has('label-sub'), false);

    // Move to Round 3 (−)
    btnNext.click(); // r2 (+)
    btnNext.click(); // r3 (−)
    assert.equal(board.getAttribute('data-round'), 'r3');
    host.querySelector('[data-role="term-minuend"]').click();
    host.querySelector('[data-role="slot-0"]').click();
    host.querySelector('[data-role="term-subtrahend"]').click();
    host.querySelector('[data-role="slot-1"]').click();
    host.querySelector('[data-role="term-difference"]').click();
    host.querySelector('[data-role="slot-2"]').click();
    assert.equal(done.has('label-sub'), true);

    // Predict tab: Swap disabled before guess
    tabPred.click();
    const btnSwap = host.querySelector('[data-role="btn-swap"]');
    assert.equal(btnSwap.disabled, true);
    btnSwap.click();
    assert.equal(done.has('predict-swap'), false);

    // Wrong guess (bigger) + Swap STILL completes predict-swap
    host.querySelector('[data-role="guess-bigger"]').click();
    assert.equal(btnSwap.disabled, false);
    btnSwap.click();
    assert.equal(board.getAttribute('data-swapped'), '1');
    assert.equal(done.has('predict-swap'), true);

    // Guessing again hides previous swapped result
    host.querySelector('[data-role="guess-same"]').click();
    assert.equal(board.getAttribute('data-swapped'), '0');
    btnSwap.click();
    assert.equal(board.getAttribute('data-swapped'), '1');

    // Post-completion clicks stay safe
    tabLabel.click();
    btnNext.click();
    host.querySelector('[data-role="term-minuend"]').click();
    host.querySelector('[data-role="slot-0"]').click();
    assert.ok(spoken > 10);
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
    KL.svg.create = prevSvg;
    KL.speak = prevSpeak;
  }
});

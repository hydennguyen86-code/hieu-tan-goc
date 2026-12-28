/* [Gemini] Tests for m2-times-parts (grade 2, Toán 2 · Thừa số, tích; số bị chia, số chia, thương).
 * Checks: pure model across ALL equations of ×2, ×5, ÷2, ÷5 tables, addGroup model,
 * non-alternating rounds, shuffled term-card order, strict 3-arg fake DOM, keyboard focus retention,
 * predict tab done even when wrong, option balance, and clean spoken VI.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-times-parts';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/sort'];
const M = widget.model;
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

test('model.parts and model.addGroup hold for ALL equations of ×2, ×5, ÷2, ÷5 tables', () => {
  let tested = 0;
  for (const base of [2, 5]) {
    for (let k = 1; k <= 10; k++) {
      // Multiplication table
      const mul = M.parts(base, '×', k);
      assert.ok(mul);
      assert.equal(mul.result, base * k);
      assert.equal(mul.items.map(x => x.role).join(','), 'factor,factor,product');
      assert.equal(mul.items.map(x => x.value).join(','), `${base},${k},${base * k}`);
      tested++;

      // Division table
      const div = M.parts(base * k, ':', base);
      assert.ok(div);
      assert.equal(div.result, k);
      assert.equal(div.items.map(x => x.role).join(','), 'dividend,divisor,quotient');
      assert.equal(div.items.map(x => x.value).join(','), `${base * k},${base},${k}`);
      tested++;

      // addGroup
      const ag = M.addGroup(base, k);
      assert.equal(ag.before, base * k);
      assert.equal(ag.after, base * (k + 1));
      assert.equal(ag.increase, base);
    }
  }
  assert.equal(tested, 40);
  // Reject division by 0, remainders, negatives
  assert.equal(M.parts(10, ':', 0), null);
  assert.equal(M.parts(11, ':', 2), null);
  assert.equal(M.parts(13, ':', 5), null);
  assert.equal(M.parts(-2, '×', 3), null);
  assert.equal(M.addGroup(5, 0), null);
});

test('widget ROUNDS do not strictly alternate × and :, and stay within ×2, ×5, ÷2, ÷5', () => {
  const ops = M.ROUNDS.map(r => r.op);
  let alt = true;
  for (let i = 1; i < ops.length; i++) if (ops[i] === ops[i - 1]) alt = false;
  assert.equal(alt, false, 'widget ops must not strictly alternate');
  for (const r of M.ROUNDS) {
    const p = M.parts(r.a, r.op, r.b);
    assert.ok(p, r.id);
    if (r.op === '×') {
      assert.ok(r.a === 2 || r.a === 5, `${r.id} mul table 2 or 5`);
      assert.ok(r.b >= 1 && r.b <= 10);
    } else {
      assert.ok(r.b === 2 || r.b === 5, `${r.id} div table 2 or 5`);
      assert.ok(p.result >= 1 && p.result <= 10);
    }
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
  assert.equal(posCount.join(','), '3,3,3');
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

test('strict fake DOM (3-arg h, rejects className) tests shuffled terms, focus retention, predict-even-when-wrong & post-done clicks', () => {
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
    assert.ok(host.querySelector('[data-role="tp-msg"]').children.length > 0);

    // Term cards for × are NOT ordered [factor, product]
    const termRow = host.querySelector('[data-role="term-row"]');
    const visibleMulRoles = termRow.children.filter(c => !c.hidden).map(c => c.getAttribute('data-role'));
    assert.equal(visibleMulRoles.join(','), 'term-product,term-factor');

    const board = host.querySelector('[data-role="tp-board"]');
    const btnNext = host.querySelector('[data-role="btn-next"]');
    const btnProd = host.querySelector('[data-role="term-product"]');
    const btnSlot0 = host.querySelector('[data-role="slot-0"]');

    // Tapping slot before term does not match
    btnSlot0.click();
    assert.equal(board.getAttribute('data-matched'), '0');

    // Wrong match: select product, tap slot-0 (factor) -> stays 0, button stays same node (focus!)
    btnProd.click();
    assert.strictEqual(host.querySelector('[data-role="term-product"]'), btnProd);
    btnSlot0.click();
    assert.equal(board.getAttribute('data-matched'), '0');

    // Match all 3 of Round 1 (×)
    host.querySelector('[data-role="slot-2"]').click();
    host.querySelector('[data-role="term-factor"]').click();
    btnSlot0.click();
    host.querySelector('[data-role="slot-1"]').click();
    assert.equal(done.has('sort-mul'), true);
    assert.equal(done.has('sort-div'), false);

    // Move to Round 3 (:) -> term cards NOT in [dividend, divisor, quotient] order
    btnNext.click(); // r2 (×)
    btnNext.click(); // r3 (:)
    assert.equal(board.getAttribute('data-round'), 'r3');
    const visibleDivRoles = termRow.children.filter(c => !c.hidden).map(c => c.getAttribute('data-role'));
    assert.equal(visibleDivRoles.join(','), 'term-quotient,term-dividend,term-divisor');

    host.querySelector('[data-role="term-dividend"]').click();
    host.querySelector('[data-role="slot-0"]').click();
    host.querySelector('[data-role="term-divisor"]').click();
    host.querySelector('[data-role="slot-1"]').click();
    host.querySelector('[data-role="term-quotient"]').click();
    host.querySelector('[data-role="slot-2"]').click();
    assert.equal(done.has('sort-div'), true);

    // Predict tab: Add group disabled before guess
    host.querySelector('[data-role="tab-predict"]').click();
    const btnAdd = host.querySelector('[data-role="btn-add"]');
    assert.equal(btnAdd.disabled, true);
    btnAdd.click();
    assert.equal(done.has('predict-group'), false);

    // Wrong guess (1) + Add group STILL completes predict-group
    host.querySelector('[data-role="guess-1"]').click();
    assert.equal(btnAdd.disabled, false);
    btnAdd.click();
    assert.equal(board.getAttribute('data-added'), '1');
    assert.equal(done.has('predict-group'), true);

    // Re-guessing hides previous added group
    host.querySelector('[data-role="guess-5"]').click();
    assert.equal(board.getAttribute('data-added'), '0');
    btnAdd.click();
    assert.equal(board.getAttribute('data-added'), '1');

    // Post-completion clicks stay safe
    host.querySelector('[data-role="tab-sort"]').click();
    btnNext.click();
    host.querySelector('[data-role="term-quotient"]').click();
    host.querySelector('[data-role="slot-2"]').click();
    assert.ok(spoken >= 12);
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
    KL.svg.create = prevSvg;
    KL.speak = prevSpeak;
  }
});

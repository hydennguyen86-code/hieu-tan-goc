'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-number-line';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/hop'];
const model = widget.model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, summary } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];
const byId = new Map(questions.map(q => [q.id, q]));

function attr(tag, name) {
  return tag?.match(new RegExp(`\\s${name}\\s*=\\s*(['"])(.*?)\\1`))?.[2];
}

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [k, v] of Object.entries(value)) {
    if (k !== 'svg') yield* lessonEntries(v, `${path}.${k}`);
  }
}

test('model.next, model.prev (null at 0), and model.at hold for all 0..100', () => {
  assert.equal(model.prev(0), null);
  assert.equal(model.prev(-1), null);
  assert.equal(model.next(-1), null);
  for (let n = 0; n <= 100; n++) {
    assert.equal(model.next(n), n + 1, `next(${n})`);
    assert.equal(model.prev(n), n === 0 ? null : n - 1, `prev(${n})`);
  }
  for (const step of [1, 2, 5, 10]) {
    for (let h = -3; h <= 5; h++) {
      assert.equal(model.at(30, step, h), 30 + step * h, `at(30,${step},${h})`);
    }
  }
  assert.equal(model.at(0, 0, 3), null);
  assert.equal(model.at(0, 5, 3), 15);
});

test('shared numberLine draws equally spaced ticks and break mark when start > 0', () => {
  const from0 = widget.art.numberLine({ start: 0, step: 2, count: 6, y: 100 });
  assert.doesNotMatch(from0, /class="line-break"/);
  const xs = [...from0.matchAll(/class="nl-tick"[^>]*data-x="([\d.]+)"/g)].map(m => Number(m[1]));
  assert.equal(xs.length, 7);
  const gap = xs[1] - xs[0];
  assert.ok(gap > 20);
  for (let i = 1; i < xs.length; i++) {
    assert.ok(Math.abs((xs[i] - xs[i - 1]) - gap) < 0.25, `gap ${i}`);
  }
  const seg = widget.art.numberLine({ start: 43, step: 1, count: 5, y: 100, broken: true });
  assert.match(seg, /class="line-break"/);
});

test('widget ROUNDS directions are non-alternating and include a count-by-5 round', () => {
  const dirs = model.ROUNDS.map(r => Math.sign(r.target - r.frogStart));
  let alt = true;
  for (let i = 1; i < dirs.length; i++) if (dirs[i] === dirs[i - 1]) alt = false;
  assert.equal(alt, false, 'round directions must not strictly alternate');
  assert.ok(model.ROUNDS.some(r => r.step === 5), 'must include a count-by-5 round');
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

test('English text has no Vietnamese diacritics and spoken VI has no raw signs', () => {
  const viet = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), viet, `${path}.en`);
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') {
      assert.doesNotMatch(KL.speak.textFor(entry, 'vi'), /[=<>×÷]/, path);
    }
  }
});

test('strict fake DOM (3-arg h, rejects className) tests hopping, wrong moves, predict-even-when-wrong, and post-done clicks', () => {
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
    assert.equal(spoken, 0, 'opening message not spoken automatically');
    assert.ok(host.querySelector('[data-role="nl-msg"]').children.length > 0);

    const btnBack = host.querySelector('[data-role="btn-back"]');
    const btnFwd = host.querySelector('[data-role="btn-forward"]');
    const btnNext = host.querySelector('[data-role="btn-next"]');
    const tabPred = host.querySelector('[data-role="tab-predict"]');
    const tabHop = host.querySelector('[data-role="tab-hop"]');
    const board = host.querySelector('[data-role="nl-board"]');

    // Round 1 (start 4, target 5): wrong direction does not complete
    btnBack.click();
    assert.equal(board.getAttribute('data-pos'), '3');
    assert.equal(done.has('hop-one'), false);
    btnFwd.click();
    btnFwd.click();
    assert.equal(board.getAttribute('data-pos'), '5');
    assert.equal(done.has('hop-one'), false, 'need 2 count-by-1 rounds');

    // Round 2 (start 16, target 17)
    btnNext.click();
    btnFwd.click();
    assert.equal(done.has('hop-one'), true);

    // Jump to Round 4 (step 5, start 25, target 20)
    btnNext.click(); // r3
    btnNext.click(); // r4
    assert.equal(board.getAttribute('data-round'), 'r4');
    btnBack.click();
    assert.equal(board.getAttribute('data-pos'), '20');
    assert.equal(done.has('step-5'), true);

    // Predict tab: Test disabled before guess
    tabPred.click();
    const btnTest = host.querySelector('[data-role="btn-test"]');
    assert.equal(btnTest.disabled, true);
    btnTest.click();
    assert.equal(done.has('predict-5'), false);

    // Wrong guess (3) + Test hop STILL completes predict-5 (per lô 239-242 rule)
    host.querySelector('[data-role="guess-3"]').click();
    assert.equal(btnTest.disabled, false);
    btnTest.click();
    assert.equal(board.getAttribute('data-tested'), '1');
    assert.equal(done.has('predict-5'), true);

    // Guessing again hides previous test result
    host.querySelector('[data-role="guess-15"]').click();
    assert.equal(board.getAttribute('data-tested'), '0');
    btnTest.click();
    assert.equal(board.getAttribute('data-tested'), '1');

    // Post-completion clicks across all buttons stay safe
    tabHop.click();
    for (let i = 0; i < 6; i++) btnBack.click();
    for (let i = 0; i < 10; i++) btnFwd.click();
    btnNext.click();
    assert.ok(spoken > 10);
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
    KL.svg.create = prevSvg;
    KL.speak = prevSpeak;
  }
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm1-add-sub-100';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/bundles'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];
const qById = new Map(questions.map(q => [q.id, q]));

function countClass(svg, cls) {
  return (svg.match(new RegExp(`class="[^"]*\\b${cls}\\b[^"]*"`, 'g')) || []).length;
}

function* lessonStrings(value, path = 'lesson') {
  if (typeof value === 'string') { yield [path, value]; return; }
  if (!value || typeof value !== 'object') return;
  for (const [k, v] of Object.entries(value)) yield* lessonStrings(v, `${path}.${k}`);
}

test('model.add, model.sub, noCarry, noBorrow and readVi work accurately in 0..99', () => {
  assert.equal(model.noCarry(32, 5), true);
  assert.equal(model.noCarry(32, 20), true);
  assert.equal(model.noCarry(34, 25), true);
  assert.equal(model.noCarry(38, 24), false);
  assert.equal(model.noCarry(60, 50), false);

  assert.equal(model.noBorrow(58, 23), true);
  assert.equal(model.noBorrow(87, 24), true);
  assert.equal(model.noBorrow(52, 17), false);
  assert.equal(model.noBorrow(20, 30), false);

  assert.deepEqual({ ...model.add(23, 41) }, { value: 64, tens: 6, ones: 4, noCarry: true });
  assert.deepEqual({ ...model.sub(78, 35) }, { value: 43, tens: 4, ones: 3, noBorrow: true });

  const cases = [
    [0, 'không'], [5, 'năm'], [10, 'mười'], [15, 'mười lăm'], [20, 'hai mươi'],
    [21, 'hai mươi mốt'], [24, 'hai mươi tư'], [25, 'hai mươi lăm'], [44, 'bốn mươi tư'],
    [51, 'năm mươi mốt'], [72, 'bảy mươi hai'], [99, 'chín mươi chín']
  ];
  for (const [n, expected] of cases) assert.equal(model.readVi(n), expected, `readVi(${n})`);
  for (let n = 0; n <= 99; n++) {
    assert.ok(model.readVi(n).length > 0, `readVi(${n})`);
    assert.ok(model.readEn(n).length > 0, `readEn(${n})`);
  }
});

test('every sum and difference in the lesson has no carry, no borrow, and stays within 0..99', () => {
  for (const [path, str] of lessonStrings(lesson)) {
    if (path.endsWith('.url')) continue;
    for (const m of str.matchAll(/(\d+)\s*\+\s*(\d+)/g)) {
      const a = Number(m[1]), b = Number(m[2]);
      assert.equal(model.noCarry(a, b), true, `Carry found at ${path}: ${a} + ${b}`);
    }
    for (const m of str.matchAll(/(\d+)\s*[−-]\s*(\d+)/g)) {
      const a = Number(m[1]), b = Number(m[2]);
      assert.equal(model.noBorrow(a, b), true, `Borrow found at ${path}: ${a} − ${b}`);
    }
  }
});

test('every countable figure has exact bundle, loose stick, box, crayon, stack and book counts', () => {
  // hook: 23 (2 bundles, 3 loose) + 4 loose = 2 bundles, 7 loose, 27 sticks
  assert.equal(countClass(hook.figure.svg, 'obj-bundle'), 2);
  assert.equal(countClass(hook.figure.svg, 'obj-loose'), 7);
  assert.equal(countClass(hook.figure.svg, 'obj-stick'), 27);

  // w-add-ones: 41 + 5 -> 4 bundles, 6 loose, 46 sticks
  const f46 = qById.get('w-add-ones').figure.svg;
  assert.equal(countClass(f46, 'obj-bundle'), 4);
  assert.equal(countClass(f46, 'obj-loose'), 6);
  assert.equal(countClass(f46, 'obj-stick'), 46);

  // w-sub-tens: 64 and 20 -> 8 bundles, 4 loose, 84 sticks
  const f44 = qById.get('w-sub-tens').figure.svg;
  assert.equal(countClass(f44, 'obj-bundle'), 8);
  assert.equal(countClass(f44, 'obj-loose'), 4);
  assert.equal(countClass(f44, 'obj-stick'), 84);

  // p-add-two: 23 + 41 -> 6 bundles, 4 loose, 64 sticks
  const f64 = qById.get('p-add-two').figure.svg;
  assert.equal(countClass(f64, 'obj-bundle'), 6);
  assert.equal(countClass(f64, 'obj-loose'), 4);
  assert.equal(countClass(f64, 'obj-stick'), 64);

  // p-error: 42 + 30 -> 7 bundles, 2 loose, 72 sticks
  const f72 = qById.get('p-error').figure.svg;
  assert.equal(countClass(f72, 'obj-bundle'), 7);
  assert.equal(countClass(f72, 'obj-loose'), 2);
  assert.equal(countClass(f72, 'obj-stick'), 72);

  // p-whatif: 56 and 14 -> 6 bundles, 10 loose, 70 sticks
  const f42 = qById.get('p-whatif').figure.svg;
  assert.equal(countClass(f42, 'obj-bundle'), 6);
  assert.equal(countClass(f42, 'obj-loose'), 10);
  assert.equal(countClass(f42, 'obj-stick'), 70);

  // p-connect: 78 -> 7 bundles, 8 loose, 78 sticks
  const f43 = qById.get('p-connect').figure.svg;
  assert.equal(countClass(f43, 'obj-bundle'), 7);
  assert.equal(countClass(f43, 'obj-loose'), 8);
  assert.equal(countClass(f43, 'obj-stick'), 78);

  // a-crayons: 34 + 25 -> 5 boxes, 9 crayons
  const f59 = qById.get('a-crayons').figure.svg;
  assert.equal(countClass(f59, 'obj-box'), 5);
  assert.equal(countClass(f59, 'obj-crayon'), 9);

  // a-books: 87 -> 8 stacks, 7 single books
  const f63 = qById.get('a-books').figure.svg;
  assert.equal(countClass(f63, 'obj-stack'), 8);
  assert.equal(countClass(f63, 'obj-book'), 7);
});

test('every question has 2 picture choices, 1 correct, and avoids forbidden terms', () => {
  assert.equal(lesson.version, 1);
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
  for (const [path, str] of lessonStrings(lesson)) {
    if (path.endsWith('.url')) continue;
    assert.doesNotMatch(str.toLowerCase(), /hàng chục|có nhớ|giá trị theo vị trí/, path);
  }
});

test('bundles widget handles initial message, exact task completion, clamping, and clicks in any order', () => {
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
  const prevDoc = globalThis.document, prevUi = KL.ui, prevSvgCreate = KL.svg.create, prevSpeak = KL.speak;
  const spoken = [];
  globalThis.document = {
    head: makeNode('head'),
    createElement: t => makeNode(t),
    createElementNS: (_ns, t) => makeNode(t),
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
  KL.svg.create = (w, h) => { const s = makeNode('svg'); s.setAttribute('viewBox', `0 0 ${w} ${h}`); return s; };
  KL.speak = { say: b => spoken.push(b?.vi || '') };

  try {
    const host = makeNode('div');
    const done = new Set();
    KL.widgets[id + '/bundles'](host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'no task done on mount');
    assert.equal(spoken.length, 0, 'no auto-speech on mount');
    const msgEl = host.querySelector('[data-role="as-msg"]');
    assert.ok(msgEl.children.length > 0, 'initial guidance message shown on mount');

    const addOne = host.querySelector('[data-role="add-one"]');
    const subOne = host.querySelector('[data-role="sub-one"]');
    const addTen = host.querySelector('[data-role="add-ten"]');
    const subTen = host.querySelector('[data-role="sub-ten"]');
    const resetBtn = host.querySelector('[data-role="reset-btn"]');

    // Starts at 22: add 3 loose sticks -> 25 completes add-sticks
    addOne.click(); addOne.click();
    assert.equal(done.has('add-sticks'), false);
    addOne.click();
    assert.equal(done.has('add-sticks'), true, '25 completes add-sticks');
    assert.ok(spoken.length >= 3, 'every tap speaks');

    // Take 1 bundle -> 15 completes sub-tens
    subTen.click();
    assert.equal(done.has('sub-tens'), true, '15 completes sub-tens');

    // Verify clamping at 0..99 and ones 0..9
    for (let i = 0; i < 15; i++) addTen.click();
    for (let i = 0; i < 15; i++) addOne.click();
    assert.equal(addTen.disabled, true, 'tens clamped at 9');
    assert.equal(addOne.disabled, true, 'ones clamped at 9');
    for (let i = 0; i < 15; i++) subTen.click();
    for (let i = 0; i < 15; i++) subOne.click();
    assert.equal(subTen.disabled, true, 'tens clamped at 0');
    assert.equal(subOne.disabled, true, 'ones clamped at 0');

    // Tab 2: Predict 31 + 20
    host.querySelector('[data-role="tab-guess"]').click();
    const guessSvg = host.querySelector('[data-role="guess-svg"]');
    assert.doesNotMatch(guessSvg.innerHTML, /51/, 'guess SVG must not leak 51 before Show');
    const revealBtn = host.querySelector('[data-role="reveal-btn"]');
    assert.equal(revealBtn.disabled, true, 'reveal disabled before choosing');

    // Wrong guess does not finish task
    host.querySelector('[data-role="pick-ones"]').click();
    revealBtn.click();
    assert.equal(done.has('predict-tens'), false, 'wrong guess does not complete predict-tens');

    // Right guess completes task
    host.querySelector('[data-role="pick-tens"]').click();
    revealBtn.click();
    assert.equal(done.has('predict-tens'), true, 'right guess + Show completes predict-tens');

    // Keep clicking every button after finishing all tasks (must never throw)
    host.querySelector('[data-role="tab-build"]').click();
    resetBtn.click();
    addOne.click(); subOne.click(); addTen.click(); subTen.click();
    host.querySelector('[data-role="tab-guess"]').click();
    host.querySelector('[data-role="pick-ones"]').click();
    host.querySelector('[data-role="pick-tens"]').click();
    revealBtn.click();
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
    KL.svg.create = prevSvgCreate;
    KL.speak = prevSpeak;
  }
});

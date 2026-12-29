'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm1-numbers-100';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/sticks'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, summary } = lesson.steps;
const questions = [
  ...why.blocks.filter(b => b.type === 'check').map(b => b.question),
  ...practice.questions,
  ...apply.questions
];
const qById = new Map(questions.map(q => [q.id, q]));

function countClass(svg, cls) {
  return (svg.match(new RegExp(`class="[^"]*\\b${cls}\\b[^"]*"`, 'g')) || []).length;
}

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [k, v] of Object.entries(value)) yield* lessonEntries(v, `${path}.${k}`);
}

test('model.value and model.bundle work accurately up to 100', () => {
  assert.equal(model.value(0, 0), 0);
  assert.equal(model.value(3, 4), 34);
  assert.equal(model.value(10, 0), 100);

  const b1 = model.bundle(2, 10);
  assert.deepEqual({ ...b1 }, { tens: 3, ones: 0, bundled: true });
  const b2 = model.bundle(2, 9);
  assert.deepEqual({ ...b2 }, { tens: 2, ones: 9, bundled: false });
  const b3 = model.bundle(10, 10);
  assert.deepEqual({ ...b3 }, { tens: 10, ones: 10, bundled: false });
});

test('model.readVi reads key Vietnamese numbers from 0 to 100 correctly', () => {
  const cases = [
    [0, 'không'], [5, 'năm'], [10, 'mười'], [11, 'mười một'], [14, 'mười bốn'],
    [15, 'mười lăm'], [20, 'hai mươi'], [21, 'hai mươi mốt'], [24, 'hai mươi tư'],
    [25, 'hai mươi lăm'], [31, 'ba mươi mốt'], [44, 'bốn mươi tư'], [55, 'năm mươi lăm'],
    [99, 'chín mươi chín'], [100, 'một trăm']
  ];
  for (const [n, expected] of cases) {
    assert.equal(model.readVi(n), expected, `readVi(${n})`);
  }
  for (let n = 0; n <= 100; n++) {
    assert.ok(model.readVi(n).length > 0, `readVi(${n}) non-empty`);
    assert.ok(model.readEn(n).length > 0, `readEn(${n}) non-empty`);
  }
  assert.equal(model.readEn(21), 'twenty-one');
  assert.equal(model.readEn(100), 'one hundred');
});

test('every countable figure has exact bundle, stick, box and pencil counts', () => {
  // hook: 2 bundles (20 sticks) + 5 loose sticks = 25 sticks
  assert.equal(countClass(hook.figure.svg, 'obj-bundle'), 2);
  assert.equal(countClass(hook.figure.svg, 'obj-loose'), 5);
  assert.equal(countClass(hook.figure.svg, 'obj-stick'), 25);

  // w-bundle: 5 bundles + 4 loose = 54 sticks
  const s54 = qById.get('w-bundle').figure.svg;
  assert.equal(countClass(s54, 'obj-bundle'), 5);
  assert.equal(countClass(s54, 'obj-loose'), 4);
  assert.equal(countClass(s54, 'obj-stick'), 54);

  // w-compare: 19 (1 bundle + 9 loose) and 21 (2 bundles + 1 loose) -> 3 bundles, 10 loose, 40 sticks
  const s21 = qById.get('w-compare').figure.svg;
  assert.equal(countClass(s21, 'obj-bundle'), 3);
  assert.equal(countClass(s21, 'obj-loose'), 10);
  assert.equal(countClass(s21, 'obj-stick'), 40);

  // p-read: 6 bundles + 7 loose = 67 sticks
  const s67 = qById.get('p-read').figure.svg;
  assert.equal(countClass(s67, 'obj-bundle'), 6);
  assert.equal(countClass(s67, 'obj-loose'), 7);
  assert.equal(countClass(s67, 'obj-stick'), 67);

  // p-whatif: 8 + 1 = 9 bundles = 90 sticks
  const s90 = qById.get('p-whatif').figure.svg;
  assert.equal(countClass(s90, 'obj-bundle'), 9);
  assert.equal(countClass(s90, 'obj-stick'), 90);

  // a-pencils: 7 boxes + 3 loose pencils
  const s73 = qById.get('a-pencils').figure.svg;
  assert.equal(countClass(s73, 'obj-box'), 7);
  assert.equal(countClass(s73, 'obj-pencil'), 3);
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
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.vi === 'string') {
      assert.doesNotMatch(entry.vi.toLowerCase(), /hàng chục|giá trị theo vị trí/, path);
    }
  }
});

test('sticks widget DOM tasks complete only on exact actions and never exceed 100', () => {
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
  const prevDoc = globalThis.document, prevUi = KL.ui, prevSvgCreate = KL.svg.create;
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

  try {
    const host = makeNode('div');
    const done = new Set();
    KL.widgets[id + '/sticks'](host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'no task done before clicking');

    const addOne = host.querySelector('[data-role="add-one"]');
    const bundleBtn = host.querySelector('[data-role="bundle-btn"]');
    const addTen = host.querySelector('[data-role="add-ten"]');
    assert.equal(bundleBtn.disabled, true, 'bundle disabled when ones < 10');

    // Starts at 13 (1 ten, 3 ones). Add 7 ones -> 10 ones -> bundle -> 20
    for (let i = 0; i < 7; i++) addOne.click();
    assert.equal(bundleBtn.disabled, false, 'bundle enabled at 10 ones');
    assert.equal(done.has('bundle-ten'), false);
    bundleBtn.click();
    assert.equal(done.has('bundle-ten'), true, 'clicking Bundle finishes bundle-ten');

    // Now at 20. Add 1 ten -> 30, add 6 ones -> 36
    addTen.click();
    for (let i = 0; i < 5; i++) addOne.click();
    assert.equal(done.has('build-36'), false, '35 does not finish build-36');
    addOne.click();
    assert.equal(done.has('build-36'), true, '36 finishes build-36');

    // Verify cap at 100: reset -> 13, sub 3 -> 10, add 9 tens -> 100
    host.querySelector('[data-role="reset-btn"]').click();
    const subOne = host.querySelector('[data-role="sub-one"]');
    for (let i = 0; i < 3; i++) subOne.click();
    for (let i = 0; i < 12; i++) addTen.click();
    assert.equal(addTen.disabled, true, 'addTen disabled at 100');
    assert.equal(addOne.disabled, true, 'addOne disabled at 100');

    // Tab 2: Guess 42
    host.querySelector('[data-role="tab-guess"]').click();
    const guessSvg = host.querySelector('[data-role="guess-svg"]');
    assert.doesNotMatch(guessSvg.innerHTML, /42/, 'guess SVG must not leak answer 42');
    const revealBtn = host.querySelector('[data-role="reveal-btn"]');
    assert.equal(revealBtn.disabled, true, 'reveal disabled before picking');
    // Wrong guess (24) does not finish task
    host.querySelector('[data-role="pick-24"]').click();
    revealBtn.click();
    assert.equal(done.has('guess-42'), false, 'wrong guess does not complete guess-42');
    // Right guess (42) + reveal finishes task
    host.querySelector('[data-role="pick-42"]').click();
    revealBtn.click();
    assert.equal(done.has('guess-42'), true, 'right guess + reveal completes guess-42');
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
    KL.svg.create = prevSvgCreate;
  }
});

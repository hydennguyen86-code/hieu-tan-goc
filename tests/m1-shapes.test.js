'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm1-shapes';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/sort'].model;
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

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [k, v] of Object.entries(value)) yield* lessonEntries(v, `${path}.${k}`);
}

test('model.sides returns exact straight side counts', () => {
  assert.equal(model.sides('circle'), 0);
  assert.equal(model.sides('triangle'), 3);
  assert.equal(model.sides('square'), 4);
  assert.equal(model.sides('rectangle'), 4);
});

test('model.rotate preserves shape kind for triangle, square and rectangle at any angle', () => {
  const tri = model.triPts(100, 100, 60);
  const sq = model.rectPts(100, 100, 80, 80);
  const rect = model.rectPts(100, 100, 120, 60);

  for (const deg of [0, 15, 30, 45, 90, 135, 180, 245, 315]) {
    const rTri = model.rotate(tri, deg);
    const rSq = model.rotate(sq, deg);
    const rRect = model.rotate(rect, deg);
    assert.equal(model.isKind(rTri, 'triangle'), true, `triangle at ${deg}`);
    assert.equal(model.isKind(rTri, 'square'), false, `triangle not square at ${deg}`);
    assert.equal(model.isKind(rSq, 'square'), true, `square at ${deg}`);
    assert.equal(model.isKind(rRect, 'rectangle'), true, `rectangle at ${deg}`);
    assert.equal(model.isKind(rRect, 'square'), false, `oblong rectangle not square at ${deg}`);
  }
  assert.equal(model.isKind('circle', 'circle'), true);
});

test('composite house figure has exact shape counts and no accidental extra squares', () => {
  const houseSvg = qById.get('p-house').figure.svg;
  assert.equal(countClass(houseSvg, 'obj-square'), 2);
  assert.equal(countClass(houseSvg, 'obj-triangle'), 1);
  assert.equal(countClass(houseSvg, 'obj-rectangle'), 2);
  assert.equal(countClass(houseSvg, 'obj-circle'), 1);
});

test('every question has 2 picture choices, 1 correct, and avoids forbidden grade-1 terms', () => {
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
      assert.doesNotMatch(entry.vi.toLowerCase(), /góc vuông|song song|\bđỉnh\b|hình vuông không phải hình chữ nhật/, path);
    }
  }
});

test('sort widget DOM tasks complete only on exact actions and reject wrong boxes/guesses', () => {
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
    KL.widgets[id + '/sort'](host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'no task done before clicking');

    // First selected item is triangle. Wrong bin keeps item enabled and does not finish
    host.querySelector('[data-role="bin-circle"]').click();
    assert.equal(host.querySelector('[data-role="item-triangle"]').disabled, false, 'wrong bin leaves triangle unsorted');
    assert.equal(done.has('sort-all'), false);

    // Sort all 4 shapes correctly
    host.querySelector('[data-role="bin-triangle"]').click();
    assert.equal(host.querySelector('[data-role="item-triangle"]').disabled, true);
    host.querySelector('[data-role="bin-circle"]').click();
    host.querySelector('[data-role="bin-square"]').click();
    assert.equal(done.has('sort-all'), false, '3 of 4 does not finish sort-all');
    host.querySelector('[data-role="bin-rectangle"]').click();
    assert.equal(done.has('sort-all'), true, 'all 4 sorted finishes sort-all');

    // Tab 2: Predict then Rotate
    host.querySelector('[data-role="tab-rot"]').click();
    const rotBtn = host.querySelector('[data-role="rotate-btn"]');
    assert.equal(rotBtn.disabled, true, 'rotate disabled before guessing');
    host.querySelector('[data-role="guess-no"]').click();
    rotBtn.click();
    assert.equal(done.has('predict-rotate'), false, 'wrong guess does not complete predict-rotate');
    host.querySelector('[data-role="guess-yes"]').click();
    rotBtn.click();
    assert.equal(done.has('predict-rotate'), true, 'right guess + rotate completes predict-rotate');
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
    KL.svg.create = prevSvgCreate;
  }
});

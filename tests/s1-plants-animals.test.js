'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 's1-plants-animals';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/care'].model;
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

test('model.plant checks all 6 combinations of water and light with distinct messages', () => {
  const waters = ['none', 'right', 'too-much'];
  const lights = ['sun', 'dark'];
  const seenCodes = new Set();
  let count = 0;
  for (const w of waters) {
    for (const l of lights) {
      count++;
      const res = model.plant(w, l);
      const isHealthy = w === 'right' && l === 'sun';
      assert.equal(res.state, isHealthy ? 'healthy' : 'wilted', `${w}/${l}`);
      assert.ok(res.msg?.vi && res.msg?.en, `message present for ${w}/${l}`);
      seenCodes.add(res.code);
    }
  }
  assert.equal(count, 6);
  assert.equal(seenCodes.size, 6, 'all 6 combinations have distinct codes');
});

test('hen figure has exactly 2 legs and lesson avoids forbidden grade-1 statements', () => {
  assert.equal(lesson.version, 1);
  assert.equal(hook.options.length, 2);
  assert.equal(questions.length, 8);
  assert.equal(countClass(qById.get('p-animal-legs').figure.svg, 'obj-leg'), 2);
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
      assert.doesNotMatch(entry.vi.toLowerCase(), /quang hợp|cây nào cũng có hoa|con vật nào cũng có chân/, path);
    }
  }
});

test('care widget DOM tasks complete only on exact actions and reject wrong care or guess', () => {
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
  const prevDoc = globalThis.document, prevUi = KL.ui;
  globalThis.document = {
    head: makeNode('head'),
    createElement: t => makeNode(t),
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
        else if (k === 'disabled') el.disabled = !!v;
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

  try {
    const host = makeNode('div');
    const done = new Set();
    KL.widgets[id + '/care'](host, { done: k => done.add(k) });
    assert.equal(done.size, 0, 'nothing completed before clicking');

    // Default is none + sun -> waiting must not complete grow-healthy
    host.querySelector('[data-role="wait-days"]').click();
    assert.equal(done.has('grow-healthy'), false, 'dry plant does not complete grow-healthy');

    // Too much water + sun -> must not complete
    host.querySelector('[data-role="water-too-much"]').click();
    host.querySelector('[data-role="wait-days"]').click();
    assert.equal(done.has('grow-healthy'), false, 'flooded plant does not complete grow-healthy');

    // Right water + dark -> must not complete
    host.querySelector('[data-role="water-right"]').click();
    host.querySelector('[data-role="light-dark"]').click();
    host.querySelector('[data-role="wait-days"]').click();
    assert.equal(done.has('grow-healthy'), false, 'dark plant does not complete grow-healthy');

    // Right water + sun -> completes grow-healthy!
    host.querySelector('[data-role="light-sun"]').click();
    host.querySelector('[data-role="wait-days"]').click();
    assert.equal(done.has('grow-healthy'), true, 'healthy plant completes grow-healthy');

    // Tab 2: Predict before checking
    host.querySelector('[data-role="tab-predict"]').click();
    assert.equal(host.querySelector('[data-role="check-predict"]').disabled, true, 'check disabled before guessing');
    host.querySelector('[data-role="guess-green"]').click();
    host.querySelector('[data-role="check-predict"]').click();
    assert.equal(done.has('predict-dark'), false, 'wrong guess does not complete predict-dark');
    host.querySelector('[data-role="guess-pale"]').click();
    host.querySelector('[data-role="check-predict"]').click();
    assert.equal(done.has('predict-dark'), true, 'right guess + check completes predict-dark');
  } finally {
    globalThis.document = prevDoc;
    KL.ui = prevUi;
  }
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeMockKL() {
  const widgets = {};
  function makeEl(tag, props, children) {
    if (arguments.length > 3) throw new Error('KL.ui.h takes at most 3 arguments');
    const p = props || {};
    if ('className' in p) throw new Error('use class, not className');
    const el = {
      tag: tag,
      attrs: {},
      children: [],
      listeners: {},
      setAttribute: function (k, v) { this.attrs[k] = String(v); },
      getAttribute: function (k) { return this.attrs[k]; },
      appendChild: function (c) { if (c) this.children.push(c); return c; }
    };
    Object.keys(p).forEach((k) => {
      if (k.startsWith('on') && typeof p[k] === 'function') el.listeners[k] = p[k];
      else el.attrs[k] = String(p[k]);
    });
    if (Array.isArray(children)) children.forEach((c) => el.appendChild(c));
    else if (children != null) el.appendChild(typeof children === 'string' ? { tag: '#text', text: children } : children);
    return el;
  }
  function findRole(node, role) {
    if (!node || typeof node !== 'object') return null;
    if (node.attrs && node.attrs['data-role'] === role) return node;
    for (const c of (node.children || [])) {
      const f = findRole(c, role);
      if (f) return f;
    }
    return null;
  }
  const KL = {
    registerWidget: (id, fn) => {
      if (typeof id !== 'string' || typeof fn !== 'function') throw new Error('registerWidget requires (string, function)');
      widgets[id] = fn;
    },
    ui: {
      h: makeEl,
      bi: (o) => makeEl('span', { 'class': 'bi' }, [makeEl('span', { 'class': 'vi' }, o.vi), makeEl('span', { 'class': 'en' }, o.en)]),
      clear: (el) => { el.children = []; },
      addStyle: () => {}
    },
    svg: {
      create: (w, h) => {
        if (typeof w !== 'number' || typeof h !== 'number') throw new Error('KL.svg.create needs numeric width and height');
        return makeEl('svg', { viewBox: '0 0 ' + w + ' ' + h });
      },
      el: (tag, attrs, children) => {   // same rules as js/svg.js: children is a list, text goes in attrs.text
        if (children != null && !Array.isArray(children)) throw new Error('KL.svg.el children must be a list');
        const a = Object.assign({}, attrs), text = a.text; delete a.text;
        return makeEl(tag, a, text != null ? [{ tag: '#text', text: String(text) }] : children);
      },
      biText: (x, y, o) => makeEl('g', { 'class': 'bi-svg' }, [makeEl('text', { 'class': 'vi' }, o.vi), makeEl('text', { 'class': 'en' }, o.en)]),
      clear: (el) => { el.children = []; }
    },
    speak: { say: () => {} }
  };
  return { KL, widgets, makeEl, findRole };
}

test('s4-fungi: lesson schema, 9 mcq questions, 3-option checks, safety intact', () => {
  const { KL } = load({ lessons: true });
  const L = KL.lessons['s4-fungi'];
  assert.ok(L, 'lesson s4-fungi must register');
  assert.equal(L.version, 1);
  const s = L.steps;
  assert.equal(s.hook.options.length, 3);
  const checks = s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  assert.equal(checks.length, 2);
  assert.equal(s.practice.questions.length, 4);
  assert.equal(s.apply.questions.length, 2);
  assert.equal(s.summary.keyPoints.length, 4);
  assert.ok(s.review.cards.length >= 5);
  checks.concat(s.practice.questions, s.apply.questions).forEach((q) => {
    assert.equal(q.type, 'mcq', q.id + ' must be mcq');
    assert.equal(q.options.length, 3, q.id + ' must have 3 options');
  });
  assert.ok(s.practice.questions.some((q) => q.kind === 'find-error'));
  assert.ok(s.practice.questions.some((q) => q.kind === 'what-if'));
  assert.ok(s.practice.questions.some((q) => q.kind === 'connect' && q.figure && q.figure.svg));
});

test('s4-fungi/bread model: spots are integers and NEVER decrease when changing places', () => {
  const fs = require('fs');
  const path = require('path');
  const { KL, widgets } = makeMockKL();
  const code = fs.readFileSync(path.join(__dirname, '../lessons/s4-fungi/widgets.js'), 'utf8');
  new Function('window', code)({ KL });
  const m = widgets['s4-fungi/bread'].model;

  /* Warm damp grows faster than fridge, which grows faster than dry */
  const d1Dry = m.grow(0, 'dry', 1);
  const d1Fridge = m.grow(0, 'fridge', 1);
  const d1Warm = m.grow(0, 'warm', 1);
  assert.ok(Number.isInteger(d1Dry) && Number.isInteger(d1Fridge) && Number.isInteger(d1Warm));
  assert.ok(d1Warm > d1Fridge && d1Fridge > d1Dry);

  /* Moving a mouldy slice to fridge or dry NEVER decreases spots */
  const afterWarm = m.grow(0, 'warm', 2);
  assert.ok(afterWarm > 0);
  const movedDry = m.grow(afterWarm, 'dry', 3);
  const movedFridge = m.grow(afterWarm, 'fridge', 2);
  assert.ok(movedDry >= afterWarm, 'moving to dry must not decrease mould spots');
  assert.ok(movedFridge >= afterWarm, 'moving to fridge must not decrease mould spots');
});

test('s4-fungi/bread widget: all 3 tabs, moving slice mid-way never reduces spots, tasks complete properly', () => {
  const fs = require('fs');
  const path = require('path');
  const { KL, widgets, makeEl, findRole } = makeMockKL();
  const code = fs.readFileSync(path.join(__dirname, '../lessons/s4-fungi/widgets.js'), 'utf8');
  new Function('window', code)({ KL });

  const host = makeEl('div', {});
  const done = [];
  widgets['s4-fungi/bread'](host, { done: (id) => done.push(id) });

  /* No task completed on load */
  assert.equal(done.length, 0);
  assert.ok(findRole(host, 'msg'));

  /* Step 2 days, then move slice 1 from warm to dry and step again: spots never drop */
  findRole(host, 'add-day').listeners.onclick();
  assert.equal(done.includes('watch-mold'), false);
  findRole(host, 'add-day').listeners.onclick();
  assert.equal(done.includes('watch-mold'), true);
  const beforeSpots = findRole(host, 'bread-scene').getAttribute('data-spots').split(',').map(Number);
  findRole(host, 'slice-1-dry').listeners.onclick();
  findRole(host, 'add-day').listeners.onclick();
  const afterSpots = findRole(host, 'bread-scene').getAttribute('data-spots').split(',').map(Number);
  assert.ok(afterSpots[1] >= beforeSpots[1], 'slice 1 mould spots must not decrease after moving to dry');

  /* Sort tab: wrong group does not advance; sorting all 6 completes sort-fungi */
  findRole(host, 'tab-sort').listeners.onclick();
  const m = widgets['s4-fungi/bread'].model;
  const firstWrong = m.CARDS[0].group === 'food' ? 'danger' : 'food';
  findRole(host, 'grp-' + firstWrong).listeners.onclick();
  assert.equal(done.includes('sort-fungi'), false);
  m.CARDS.forEach((c) => {
    findRole(host, 'grp-' + c.group).listeners.onclick();
  });
  assert.equal(done.includes('sort-fungi'), true);

  /* Predict tab: reveal without choice -> not done; wrong choice + reveal -> done; re-picking hides result */
  findRole(host, 'tab-predict').listeners.onclick();
  findRole(host, 'pred-reveal').listeners.onclick();
  assert.equal(done.includes('predict-fridge'), false);
  findRole(host, 'pred-gone').listeners.onclick();
  findRole(host, 'pred-reveal').listeners.onclick();
  assert.equal(done.includes('predict-fridge'), true);
  assert.equal(findRole(host, 'fridge-pred-scene').getAttribute('data-shown'), '1');
  findRole(host, 'pred-slow').listeners.onclick();
  assert.equal(findRole(host, 'fridge-pred-scene').getAttribute('data-shown'), '0');
});

test('s4-fungi sorting: six different cards and pictures, two per group, hints do not name the group', () => {
  const fs = require('fs'), path = require('path');
  const { KL, widgets, makeEl, findRole } = makeMockKL();
  new Function('window', fs.readFileSync(path.join(__dirname, '../lessons/s4-fungi/widgets.js'), 'utf8'))({ KL });
  const m = widgets['s4-fungi/bread'].model;
  assert.equal(new Set(m.CARDS.map((c) => JSON.stringify(m.ART[c.id]))).size, 6);
  m.GROUPS.forEach((g) => {
    assert.equal(m.CARDS.filter((c) => c.group === g.id).length, 2, g.id);
    m.CARDS.forEach((c) => assert.ok(!c.hint.vi.toLowerCase().includes(g.vi.toLowerCase()), c.id));
  });
  const host = makeEl('div', {});
  widgets['s4-fungi/bread'](host, { done() {} });
  findRole(host, 'tab-sort').listeners.onclick();
  assert.ok(findRole(host, 'card-art'));
});

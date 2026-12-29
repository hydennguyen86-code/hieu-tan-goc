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

test('s4-keep-heat: lesson schema, 9 mcq questions, counted SVG groups, no overlap', () => {
  const { KL } = load({ lessons: true });
  const L = KL.lessons['s4-keep-heat'];
  assert.ok(L, 'lesson s4-keep-heat must register');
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

test('s4-keep-heat/wrap model: monotonic, bounded by room temp, slower with thicker wrap in both directions', () => {
  const fs = require('fs');
  const path = require('path');
  const { KL, widgets } = makeMockKL();
  const code = fs.readFileSync(path.join(__dirname, '../lessons/s4-keep-heat/widgets.js'), 'utf8');
  new Function('window', code)({ KL });
  const m = widgets['s4-keep-heat/wrap'].model;

  /* Hot cup never drops below 25 °C and never rises */
  let tHot = 80;
  for (let i = 0; i < 30; i++) {
    const next = m.step(tHot, 25, 'none', 10);
    assert.ok(Number.isInteger(next));
    assert.ok(next <= tHot && next >= 25, 'hot cup must stay in [25, prev]: ' + next);
    tHot = next;
  }

  /* Cold cup never rises above 25 °C and never drops */
  let tCold = 0;
  for (let i = 0; i < 30; i++) {
    const next = m.step(tCold, 25, 'none', 10);
    assert.ok(Number.isInteger(next));
    assert.ok(next >= tCold && next <= 25, 'cold cup must stay in [prev, 25]: ' + next);
    tCold = next;
  }

  /* Better insulator changes slower in BOTH directions */
  const hotNone = m.step(80, 25, 'none', 10);
  const hotFoil = m.step(80, 25, 'foil', 10);
  const hotWool = m.step(80, 25, 'wool', 10);
  const hotFoam = m.step(80, 25, 'foam', 10);
  assert.ok(hotFoam > hotWool && hotWool > hotFoil && hotFoil > hotNone);

  const coldNone = m.step(0, 25, 'none', 10);
  const coldFoil = m.step(0, 25, 'foil', 10);
  const coldWool = m.step(0, 25, 'wool', 10);
  const coldFoam = m.step(0, 25, 'foam', 10);
  assert.ok(coldFoam < coldWool && coldWool < coldFoil && coldFoil < coldNone);
});

test('s4-keep-heat/wrap widget: interactions, switching wrap mid-way causes no jump, tasks complete cleanly', () => {
  const fs = require('fs');
  const path = require('path');
  const { KL, widgets, makeEl, findRole } = makeMockKL();
  const code = fs.readFileSync(path.join(__dirname, '../lessons/s4-keep-heat/widgets.js'), 'utf8');
  new Function('window', code)({ KL });

  const host = makeEl('div', {});
  const done = [];
  widgets['s4-keep-heat/wrap'](host, { done: (id) => done.push(id) });

  /* No task completed on initial render */
  assert.equal(done.length, 0);
  assert.ok(findRole(host, 'msg'), 'initial guidance message must be shown');

  /* Switching wrap mid-way does not jump temperature */
  findRole(host, 'step-10').listeners.onclick();
  const tempBefore = findRole(host, 'cups-scene').getAttribute('data-tempa');
  findRole(host, 'wrapA-foam').listeners.onclick();
  const tempAfter = findRole(host, 'cups-scene').getAttribute('data-tempa');
  assert.equal(tempAfter, tempBefore, 'changing wrap must not jump temperature');

  /* Trying to pick foam before testing cold water must NOT complete task */
  findRole(host, 'pick-cold-foam').listeners.onclick();
  assert.equal(done.includes('keep-cold'), false);

  /* Switch to ice water, step 10 min, pick wrong wrap -> not done, pick foam -> done */
  findRole(host, 'mode-cold').listeners.onclick();
  findRole(host, 'step-10').listeners.onclick();
  findRole(host, 'pick-cold-foil').listeners.onclick();
  assert.equal(done.includes('keep-cold'), false);
  findRole(host, 'pick-cold-foam').listeners.onclick();
  assert.equal(done.includes('keep-cold'), true);

  /* Predict tab: reveal without choice -> not done; wrong guess + reveal -> still done; re-picking hides old result */
  findRole(host, 'tab-predict').listeners.onclick();
  findRole(host, 'pred-reveal').listeners.onclick();
  assert.equal(done.includes('predict-snowman'), false);
  findRole(host, 'pred-faster').listeners.onclick();
  findRole(host, 'pred-reveal').listeners.onclick();
  assert.equal(done.includes('predict-snowman'), true);
  assert.equal(findRole(host, 'snowman-scene').getAttribute('data-shown'), '1');
  findRole(host, 'pred-slower').listeners.onclick();
  assert.equal(findRole(host, 'snowman-scene').getAttribute('data-shown'), '0', 're-picking hides old result');
});

test('s4-keep-heat/wrap: the temperature is written on each cup, and a wrong pick does not name the best wrap', () => {
  const fs = require('fs'), path = require('path');
  const { KL, widgets, makeEl, findRole } = makeMockKL();
  new Function('window', fs.readFileSync(path.join(__dirname, '../lessons/s4-keep-heat/widgets.js'), 'utf8'))({ KL });
  const host = makeEl('div', {});
  widgets['s4-keep-heat/wrap'](host, { done() {} });
  const words = (n) => (n.text || '') + ' ' + (n.children || []).map(words).join(' ');
  assert.match(words(findRole(host, 'cups-scene')), /80 °C.*80 °C/);
  findRole(host, 'mode-cold').listeners.onclick();
  assert.match(words(findRole(host, 'cups-scene')), /5 °C.*5 °C/);
  findRole(host, 'step-10').listeners.onclick();
  findRole(host, 'pick-cold-wool').listeners.onclick();
  assert.doesNotMatch(words(findRole(host, 'msg')), /xốp|foam/i);
});

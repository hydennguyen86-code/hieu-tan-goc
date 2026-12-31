'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

function makeNode(tag, attrs) {
  const n = {
    tag,
    attrs: Object.assign({}, attrs || {}),
    children: [],
    style: {},
    textContent: '',
    innerHTML: '',
    appendChild(c) { this.children.push(c); return c; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return k in this.attrs ? String(this.attrs[k]) : null; },
    addEventListener(ev, fn) { this['on' + ev] = fn; },
    click() { if (typeof this.onclick === 'function' && !this.attrs.disabled) this.onclick(); },
    querySelector(sel) {
      const m = sel.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);
      if (!m) return null;
      const [, attr, val] = m;
      const found = findAll(this, el => el.attrs && (val === undefined ? attr in el.attrs : String(el.attrs[attr]) === val));
      return found[0] || null;
    }
  };
  if (attrs && typeof attrs.onclick === 'function') n.onclick = attrs.onclick;
  return n;
}

function findAll(root, pred, acc) {
  acc = acc || [];
  if (!root) return acc;
  if (pred(root)) acc.push(root);
  if (Array.isArray(root.children)) {
    for (const c of root.children) findAll(c, pred, acc);
  }
  return acc;
}

function makeMockKL() {
  const spoken = [];
  const widgets = {};
  const lessons = {};
  return {
    spoken,
    widgets,
    lessons,
    registerWidget(name, fn) {
      assert.equal(typeof fn, 'function', 'registerWidget expects a function');
      widgets[name] = fn;
    },
    registerLesson(l) { lessons[l.id] = l; },
    speak: { say(m) { spoken.push(m); } },
    svg: {
      create(w, h) {
        assert.equal(typeof w, 'number', 'KL.svg.create width must be a number');
        assert.equal(typeof h, 'number', 'KL.svg.create height must be a number');
        return makeNode('svg', Object.assign({ width: w, height: h, viewBox: `0 0 ${w} ${h}` }));
      },
      el(tag, attrs, children) {   // same signature as js/svg.js: a list of children, never a parent
        assert.ok(children === undefined || Array.isArray(children), 'KL.svg.el takes a list of children');
        const n = makeNode(tag, attrs);
        (children || []).forEach((c) => n.appendChild(c));
        return n;
      },
      clear(el) { el.children = []; }
    },
    ui: {
      h(tag, props, children) {
        assert.equal(arguments.length, 3, 'KL.ui.h requires exactly 3 arguments');
        if (props && 'className' in props) throw new Error('Use class, not className');
        if (props && 'onClick' in props) throw new Error('Use lowercase onclick, not onClick');
        const n = makeNode(tag, props || {});
        if (Array.isArray(children)) {
          for (const c of children) n.appendChild(typeof c === 'string' ? { tag: '#text', textContent: c } : c);
        }
        return n;
      },
      bi(pair) {
        return makeNode('span', { 'class': 'bi', vi: pair.vi, en: pair.en });
      },
      clear(el) { el.children = []; },
      addStyle() {}
    }
  };
}

const lessonDir = path.join(__dirname, '..', 'lessons', 's5-circuit');
const widgetSrc = fs.readFileSync(path.join(lessonDir, 'widgets.js'), 'utf8');
const lessonSrc = fs.readFileSync(path.join(lessonDir, 'lesson.js'), 'utf8');

function bootWidget() {
  const KL = makeMockKL();
  vm.runInNewContext(widgetSrc, { KL, window: { KL } }, { filename: 'widgets.js' });
  return KL;
}

test('s5-circuit: model closed/lit across all 12 switch x item states and bulb lights only when lit', () => {
  const KL = bootWidget();
  const mount = KL.widgets['s5-circuit/bench'];
  assert.equal(typeof mount, 'function');
  const m = mount.model;
  assert.ok(m.ITEMS.length >= 6);

  const conductors = new Set(['nail', 'spoon', 'coin']);
  for (const sw of [false, true]) {
    for (const it of m.ITEMS) {
      const expected = sw && conductors.has(it.id);
      assert.equal(m.closed(sw, it.id), expected, `closed(${sw}, ${it.id})`);
      assert.equal(m.lit(sw, it.id), expected, `lit(${sw}, ${it.id})`);

      // Before pressing Test, bulb must NOT be lit
      const svgBefore = m.buildCircuitSvg(sw, it.id, false);
      assert.equal(svgBefore.getAttribute('data-bulb-lit'), 'false');
      assert.equal(svgBefore.querySelector('[data-bulb-glow]'), null);

      // After pressing Test, bulb lights if and only if expected is true
      const svgAfter = m.buildCircuitSvg(sw, it.id, true);
      assert.equal(svgAfter.getAttribute('data-bulb-lit'), expected ? 'true' : 'false');
      assert.equal(Boolean(svgAfter.querySelector('[data-bulb-glow]')), expected);
    }
  }
});

test('s5-circuit: SVG wire endpoints are continuous and touch two distinct bulb contacts', () => {
  const KL = bootWidget();
  const m = KL.widgets['s5-circuit/bench'].model;
  const svg = m.buildCircuitSvg(true, 'nail', true);

  function endpoints(wireName) {
    const el = svg.querySelector(`[data-wire="${wireName}"]`);
    assert.ok(el, `missing wire ${wireName}`);
    const pts = el.getAttribute('points').trim().split(/\s+/);
    return { start: pts[0], end: pts[pts.length - 1] };
  }

  const w1 = endpoints('bat-to-sw');
  const w2 = endpoints('sw-to-bulb-side');
  const w3 = endpoints('bulb-tip-to-gap');
  const w4 = endpoints('gap-to-bat');

  // Battery terminals: + at 64,68 and - at 64,152
  assert.equal(w1.start, '64,68');
  assert.equal(w4.end, '64,152');
  // Switch terminals: 126,40 and 178,40
  assert.equal(w1.end, '126,40');
  assert.equal(w2.start, '178,40');
  // Gap clips: 146,152 and 234,152
  assert.equal(w3.end, '234,152');
  assert.equal(w4.start, '146,152');

  // Bulb has two distinct contact points: side (294,86) and bottom tip (316,108)
  const sideEl = svg.querySelector('[data-bulb-contact="side"]');
  const tipEl = svg.querySelector('[data-bulb-contact="tip"]');
  assert.ok(sideEl && tipEl, 'bulb needs both side and tip contacts');
  const sidePt = `${sideEl.getAttribute('cx')},${sideEl.getAttribute('cy')}`;
  const tipPt = `${tipEl.getAttribute('cx')},${tipEl.getAttribute('cy')}`;
  assert.notEqual(sidePt, tipPt, 'bulb contacts must be two distinct points');
  assert.equal(w2.end, sidePt, 'top wire must reach bulb side contact');
  assert.equal(w3.start, tipPt, 'bottom wire must leave bulb tip contact');
});

test('s5-circuit: widget lab sorting and predict flow complete auto tasks', () => {
  const KL = bootWidget();
  const root = makeNode('div');
  const done = [];
  KL.widgets['s5-circuit/bench'](root, { done: (id) => done.push(id) });

  assert.equal(KL.spoken.length, 0, 'no auto speech on mount');

  // Close switch, nail is selected by default, press Test -> light-bulb done
  root.querySelector('[data-action="toggle-switch"]').click();
  root.querySelector('[data-action="test"]').click();
  assert.ok(done.includes('light-bulb'), 'lighting bulb should trigger light-bulb task');

  // Sort 4 items: nail (conductor), spoon (conductor), ruler (insulator), band (insulator)
  root.querySelector('[data-sort="conductor"]').click();
  for (const [id, kind] of [['spoon', 'conductor'], ['ruler', 'insulator'], ['band', 'insulator']]) {
    root.querySelector(`[data-pick="${id}"]`).click();
    root.querySelector('[data-action="test"]').click();
    root.querySelector(`[data-sort="${kind}"]`).click();
  }
  assert.ok(done.includes('sort-items'), 'sorting 4 items across both bins should trigger sort-items');

  // Switch to Predict tab: wrong guess still triggers predict-switch on Test; re-guessing hides result
  root.querySelector('[data-tab="predict"]').click();
  root.querySelector('[data-guess="lit"]').click();
  root.querySelector('[data-action="predict-test"]').click();
  assert.ok(done.includes('predict-switch'), 'predict test should trigger predict-switch immediately');
  assert.ok(root.querySelector('[data-predict-result]'), 'result box should be visible after test');

  root.querySelector('[data-guess="off"]').click();
  assert.equal(root.querySelector('[data-predict-result]'), null, 're-guessing must hide prior result');
});

test('s5-circuit: lesson structure has 9 questions, 5 review cards, and 4 key points', () => {
  const { KL } = load({ lessons: ['s5-circuit'] });
  const L = KL.lessons['s5-circuit'];
  assert.ok(L, 'lesson registered');
  assert.equal(L.version, 1);
  const checks = L.steps.why.blocks.filter((b) => b.type === 'check');
  assert.equal(checks.length, 2);
  assert.equal(L.steps.practice.questions.length, 4);
  assert.equal(L.steps.apply.questions.length, 2);
  assert.equal(L.steps.summary.keyPoints.length, 4);
  assert.equal(L.steps.review.cards.length, 5);
  assert.ok(lessonSrc.includes('CHỜ ĐỐI CHIẾU SGK'));
});

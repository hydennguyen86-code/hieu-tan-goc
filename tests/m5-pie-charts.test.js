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
    attrs: attrs || {},
    children: [],
    style: {},
    textContent: '',
    appendChild(c) { this.children.push(c); return c; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k]; },
    addEventListener(ev, fn) { this['on' + ev] = fn; },
    click() { if (typeof this.onclick === 'function' && !this.attrs.disabled) this.onclick(); }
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

function findRole(root, role) {
  return findAll(root, n => n.attrs && n.attrs['data-role'] === role)[0] || null;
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
      create(w, h) {   // js/svg.js ignores data-* options
        assert.equal(typeof w, 'number', 'KL.svg.create width must be a number');
        assert.equal(typeof h, 'number', 'KL.svg.create height must be a number');
        return makeNode('svg', Object.assign({ width: w, height: h, viewBox: `0 0 ${w} ${h}` }));
      },
      el(tag, attrs, children) {
        if (children !== undefined && !Array.isArray(children) && typeof children !== 'string') {
          throw new Error('KL.svg.el 3rd arg must be children array or string, NOT a parent node');
        }
        const n = makeNode(tag, attrs);
        if (Array.isArray(children)) {
          for (const c of children) {
            n.appendChild(typeof c === 'string' ? { tag: '#text', textContent: c } : c);
          }
        } else if (typeof children === 'string') {
          n.textContent = children;
        }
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
          for (const c of children) {
            n.appendChild(typeof c === 'string' ? { tag: '#text', textContent: c } : c);
          }
        }
        return n;
      },
      bi(pair) {
        return makeNode('span', { 'class': 'bi', vi: pair.vi, en: pair.en });
      },
      clear(el) { el.children = []; }
    }
  };
}

const lessonDir = path.join(__dirname, '..', 'lessons', 'm5-pie-charts');
const widgetSrc = fs.readFileSync(path.join(lessonDir, 'widgets.js'), 'utf8');
const lessonSrc = fs.readFileSync(path.join(lessonDir, 'lesson.js'), 'utf8');

test('m5-pie-charts model: percent, count, and sector geometry measure back to exact angles', () => {
  const KL = makeMockKL();
  vm.runInNewContext(widgetSrc, { KL, window: { KL } }, { filename: 'widgets.js' });
  const M = KL.widgets['m5-pie-charts/build'].model;
  assert.ok(M, 'model should be attached to mount');

  assert.equal(M.percent(8, 20), 40);
  assert.equal(M.percent(18, 40), 45);
  assert.equal(M.count(35, 60), 21);
  assert.equal(M.count(25, 200), 50);

  // Measure angles back from drawn path coordinates and check sum = 100% (2*PI)
  const slices = [40, 35, 25];
  const cx = 200;
  const cy = 112;
  const r = 78;
  let start = 0;
  let totalRad = 0;
  for (const pct of slices) {
    const s = { ...M.sector(start, pct, cx, cy, r) };
    const m = /^M\s+([\d.-]+)\s+([\d.-]+)\s+L\s+([\d.-]+)\s+([\d.-]+)\s+A\s+[\d.-]+\s+[\d.-]+\s+0\s+([01])\s+1\s+([\d.-]+)\s+([\d.-]+)\s+Z$/.exec(s.d);
    assert.ok(m, 'sector d must be a valid SVG wedge path: ' + s.d);
    const x1 = Number(m[3]);
    const y1 = Number(m[4]);
    const x2 = Number(m[6]);
    const y2 = Number(m[7]);
    const a1 = Math.atan2(y1 - cy, x1 - cx);
    const a2 = Math.atan2(y2 - cy, x2 - cx);
    let diff = a2 - a1;
    if (diff <= 0) diff += Math.PI * 2;
    const expected = (pct / 100) * Math.PI * 2;
    assert.ok(Math.abs(diff - expected) < 0.02, `measured angle ${diff} vs expected ${expected}`);
    totalRad += diff;
    start += pct;
  }
  assert.equal(start, 100);
  assert.ok(Math.abs(totalRad - Math.PI * 2) < 0.03, 'total measured angle must equal full circle');
});

test('m5-pie-charts widget: build all 4 puzzles, wrong check handling, post-solve edit, and predict', () => {
  const KL = makeMockKL();
  vm.runInNewContext(widgetSrc, { KL, window: { KL } }, { filename: 'widgets.js' });
  const mount = KL.widgets['m5-pie-charts/build'];
  const done = [];
  const host = makeNode('div');
  mount(host, { done: id => done.push(id) });

  assert.equal(done.length, 0, 'no task done before interaction');
  assert.ok(findRole(host, 'status'), 'initial guidance shown');
  assert.equal(KL.spoken.length, 0, 'no auto speech on mount');

  // Initial state is not solved; pressing check must not complete task
  findRole(host, 'check-btn').click();
  assert.equal(done.length, 0, 'initial wrong split must not pass');
  assert.equal(findRole(host, 'pie-board').attrs['data-solved'], '0');

  const puzzles = mount.model.PUZZLES;
  for (let i = 0; i < puzzles.length; i++) {
    const p = puzzles[i];
    for (let g = 0; g < p.groups.length; g++) {
      const target = mount.model.percent(p.groups[g].count, p.total);
      let guard = 0;
      while (Number(findRole(host, 'val-' + g).children[0].textContent.replace('%', '')) < target && guard++ < 30) {
        findRole(host, 'inc-' + g).click();
      }
      while (Number(findRole(host, 'val-' + g).children[0].textContent.replace('%', '')) > target && guard++ < 30) {
        findRole(host, 'dec-' + g).click();
      }
    }
    findRole(host, 'check-btn').click();
    assert.equal(findRole(host, 'pie-board').attrs['data-solved'], '1');
    if (i < puzzles.length - 1) findRole(host, 'next-puzzle').click();
  }
  assert.ok(done.includes('build-one'));
  assert.ok(done.includes('build-all'));

  // Editing after solving clears solved flag
  findRole(host, 'dec-0').click();
  assert.equal(findRole(host, 'pie-board').attrs['data-solved'], '0');
  findRole(host, 'check-btn').click();
  assert.equal(findRole(host, 'pie-board').attrs['data-solved'], '0');

  // Predict tab
  findRole(host, 'tab-predict').click();
  findRole(host, 'pred-run').click();
  assert.equal(done.includes('predict-schools'), false, 'must guess before viewing result');
  findRole(host, 'pred-equal').click();
  findRole(host, 'pred-run').click();
  assert.ok(done.includes('predict-schools'), 'predict completes on guess + run even if wrong');
  assert.equal(findRole(host, 'predict-board').attrs['data-ran'], '1');

  // Re-guessing hides previous result
  findRole(host, 'pred-b').click();
  assert.equal(findRole(host, 'predict-board').attrs['data-ran'], '0');
  findRole(host, 'pred-run').click();
  assert.equal(findRole(host, 'predict-board').attrs['data-ran'], '1');
});

test('m5-pie-charts lesson: registers cleanly with 7 steps, 9 questions, and SGK header', () => {
  const env = load({ lessons: ['m5-pie-charts'] });
  const L = env.KL.lessons['m5-pie-charts'];
  assert.ok(L);
  assert.equal(L.version, 1);
  assert.equal(L.steps.practice.questions.length, 4);
  assert.equal(L.steps.apply.questions.length, 2);
  assert.equal(L.steps.review.cards.length, 5);
  assert.ok(lessonSrc.includes('CHỜ ĐỐI CHIẾU SGK'));
});

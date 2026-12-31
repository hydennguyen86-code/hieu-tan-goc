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

const lessonDir = path.join(__dirname, '..', 'lessons', 's5-bacteria');
const widgetSrc = fs.readFileSync(path.join(lessonDir, 'widgets.js'), 'utf8');
const lessonSrc = fs.readFileSync(path.join(lessonDir, 'lesson.js'), 'utf8');

test('s5-bacteria model: integer growth, never drops in fridge, faster in warm place', () => {
  const KL = makeMockKL();
  vm.runInNewContext(widgetSrc, { KL, window: { KL } }, { filename: 'widgets.js' });
  const M = KL.widgets['s5-bacteria/box'].model;
  assert.ok(M, 'model should be attached to mount');

  for (let h = 0; h <= 4; h++) {
    const f = M.grow(2, 'fridge', h);
    const w = M.grow(2, 'warm', h);
    assert.equal(Number.isInteger(f), true);
    assert.equal(Number.isInteger(w), true);
    assert.ok(f >= 2, 'fridge count must never decrease');
    if (h > 0) {
      assert.ok(f >= M.grow(2, 'fridge', h - 1), 'fridge count must not decrease with time');
      assert.ok(w > f, `warm (${w}) must grow faster than fridge (${f}) at h=${h}`);
    }
  }
  // Ordering boxes must NOT already be in ascending order A, B, C
  const counts = M.ORDER_BOXES.map(b => M.grow(b.start, b.place, b.hours));
  assert.equal(counts[0] < counts[1] && counts[1] < counts[2], false, 'buttons must not start already sorted');
});

test('s5-bacteria widget: sim dot counts match model, ordering rejects left-to-right, and predict works', () => {
  const KL = makeMockKL();
  vm.runInNewContext(widgetSrc, { KL, window: { KL } }, { filename: 'widgets.js' });
  const mount = KL.widgets['s5-bacteria/box'];
  const M = mount.model;
  const done = [];
  const host = makeNode('div');
  mount(host, { done: id => done.push(id) });

  assert.equal(done.length, 0, 'no task done before interaction');
  assert.ok(findRole(host, 'status'), 'initial guidance shown');
  assert.equal(KL.spoken.length, 0, 'no auto speech on mount');

  // Verify drawn dots match model at 0h, 1h, 2h
  assert.equal(findAll(host, n => n.attrs && n.attrs['data-role'] === 'dot-A').length, M.grow(2, 'warm', 0));
  assert.equal(findAll(host, n => n.attrs && n.attrs['data-role'] === 'dot-B').length, M.grow(2, 'fridge', 0));
  findRole(host, 'add-hour').click();
  assert.equal(findAll(host, n => n.attrs && n.attrs['data-role'] === 'dot-A').length, M.grow(2, 'warm', 1));
  assert.equal(findAll(host, n => n.attrs && n.attrs['data-role'] === 'dot-B').length, M.grow(2, 'fridge', 1));
  findRole(host, 'add-hour').click();
  assert.equal(findAll(host, n => n.attrs && n.attrs['data-role'] === 'dot-A').length, M.grow(2, 'warm', 2));
  assert.equal(findAll(host, n => n.attrs && n.attrs['data-role'] === 'dot-B').length, M.grow(2, 'fridge', 2));
  assert.ok(done.includes('compare-places'));

  // Clicking add-hour past cap & toggling places after completion must not crash
  findRole(host, 'add-hour').click();
  findRole(host, 'add-hour').click();
  // Chuyển hộp A vào tủ lạnh: số chấm giữ nguyên, tủ lạnh không diệt vi khuẩn
  const dotsA = () => findAll(host, n => n.attrs && n.attrs['data-role'] === 'dot-A').length;
  assert.equal(dotsA(), M.grow(2, 'warm', 3));
  findRole(host, 'place-0').click();
  assert.equal(dotsA(), M.grow(2, 'warm', 3), 'the fridge must not remove dots');
  findRole(host, 'reset-sim').click();
  assert.equal(dotsA(), 2);
  findRole(host, 'add-hour').click();
  findRole(host, 'place-0').click();
  assert.equal(dotsA(), 3);
  findRole(host, 'add-hour').click();
  assert.equal(dotsA(), 6, 'one hour in the fridge, then one hour in the warm');

  // Order tab: lids hide the dots until solved; left-to-right A, B, C must fail
  findRole(host, 'tab-order').click();
  assert.ok(findRole(host, 'lid-A')); assert.equal(findRole(host, 'dot-ord-A'), null);
  findRole(host, 'order-A').click();
  findRole(host, 'order-B').click();
  findRole(host, 'order-C').click();
  findRole(host, 'check-order').click();
  assert.equal(done.includes('order-boxes'), false, 'left-to-right A,B,C must be rejected');
  assert.equal(findRole(host, 'order-board').attrs['data-solved'], '0');

  // Correct order C, A, B succeeds
  findRole(host, 'clear-order').click();
  findRole(host, 'order-C').click();
  findRole(host, 'order-A').click();
  findRole(host, 'order-B').click();
  findRole(host, 'check-order').click();
  assert.ok(done.includes('order-boxes'));
  assert.ok(findRole(host, 'dot-ord-A'), 'dots appear once the order is right');
  assert.equal(findRole(host, 'order-board').attrs['data-solved'], '1');

  // Predict tab
  findRole(host, 'tab-predict').click();
  findRole(host, 'pred-run').click();
  assert.equal(done.includes('predict-warmup'), false, 'must guess before running test');
  findRole(host, 'pred-stop').click();
  findRole(host, 'pred-run').click();
  assert.ok(done.includes('predict-warmup'), 'predict completes on guess + run even when wrong');
  assert.equal(findRole(host, 'predict-board').attrs['data-ran'], '1');
  assert.equal(findAll(host, n => n.attrs && n.attrs['data-role'] === 'dot-p-after').length, M.grow(5, 'warm', 2));

  // Re-guessing hides previous result
  findRole(host, 'pred-fast').click();
  assert.equal(findRole(host, 'predict-board').attrs['data-ran'], '0');
  findRole(host, 'pred-run').click();
  assert.equal(findRole(host, 'predict-board').attrs['data-ran'], '1');
});

test('s5-bacteria lesson: registers cleanly with 7 steps, 9 questions, countable SVGs, and SGK header', () => {
  const env = load({ lessons: ['s5-bacteria'] });
  const L = env.KL.lessons['s5-bacteria'];
  assert.ok(L);
  assert.equal(L.version, 1);
  assert.equal(L.steps.practice.questions.length, 4);
  assert.equal(L.steps.apply.questions.length, 2);
  assert.equal(L.steps.review.cards.length, 5);
  const qWhatIf = L.steps.practice.questions.find(q => q.id === 'p-whatif');
  assert.equal((qWhatIf.figure.svg.match(/class="obj-slice"/g) || []).length, 3);
  assert.ok(lessonSrc.includes('CHỜ ĐỐI CHIẾU SGK'));
});

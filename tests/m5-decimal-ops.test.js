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

const lessonDir = path.join(__dirname, '..', 'lessons', 'm5-decimal-ops');
const widgetSrc = fs.readFileSync(path.join(lessonDir, 'widgets.js'), 'utf8');
const lessonSrc = fs.readFileSync(path.join(lessonDir, 'lesson.js'), 'utf8');

test('m5-decimal-ops model: exact integer-hundredths arithmetic across 0.01..9.99', () => {
  const KL = makeMockKL();
  vm.runInNewContext(widgetSrc, { KL, window: { KL } }, { filename: 'widgets.js' });
  const M = KL.widgets['m5-decimal-ops/align'].model;
  assert.ok(M, 'model should be attached to mount');

  for (let h = 1; h <= 999; h += 37) {
    const a = h / 100;
    const b = ((999 - h) % 250 + 1) / 100;
    const s = { ...M.add(a, b) };
    assert.equal(s.hundredths, h + Math.round(b * 100));
    const d = { ...M.sub(a + b, b) };
    assert.equal(d.hundredths, h);
    const t = { ...M.times(a, 4) };
    assert.equal(t.hundredths, h * 4);
    const q = { ...M.share(t.exact, 4) };
    assert.equal(q.hundredths, h);
  }
  assert.equal(M.add(0.7, 0.6).vi, '1,3');
  assert.equal(M.add(0.7, 0.6).en, '1.3');
  assert.equal(M.sub(6, 1.4).vi, '4,6');
  assert.equal(M.times(0.4, 3).vi, '1,2');
  assert.equal(M.share(9.6, 4).vi, '2,4');
});

test('m5-decimal-ops widget: align board, wrong-click handling, solve all 5, and predict', () => {
  const KL = makeMockKL();
  vm.runInNewContext(widgetSrc, { KL, window: { KL } }, { filename: 'widgets.js' });
  const mount = KL.widgets['m5-decimal-ops/align'];
  const done = [];
  const host = makeNode('div');
  mount(host, { done: id => done.push(id) });

  assert.equal(done.length, 0, 'no task done before interaction');
  assert.ok(findRole(host, 'status'), 'initial guidance shown');
  assert.equal(KL.spoken.length, 0, 'no auto speech on mount');

  // Puzzle 1 starts misaligned (+1)
  findRole(host, 'compute').click();
  assert.equal(findRole(host, 'place-board').attrs['data-shift'], '1');
  findRole(host, 'choice-1').click();
  assert.equal(done.length, 0, 'misaligned choice must not count');

  const puzzles = mount.model.PUZZLES;
  for (let i = 0; i < puzzles.length; i++) {
    const p = puzzles[i];
    while (Number(findRole(host, 'place-board').attrs['data-shift']) > 0) findRole(host, 'shift-left').click();
    while (Number(findRole(host, 'place-board').attrs['data-shift']) < 0) findRole(host, 'shift-right').click();
    findRole(host, 'compute').click();
    if (i === 0) {
      findRole(host, 'choice-0').click();
      assert.equal(done.includes('align-one'), false);
    }
    findRole(host, 'choice-' + p.correct).click();
    assert.equal(findRole(host, 'place-board').attrs['data-solved'], '1');
    if (i < puzzles.length - 1) findRole(host, 'next-puzzle').click();
  }
  assert.ok(done.includes('align-one'));
  assert.ok(done.includes('solve-five'));

  // Clicking wrong choice AFTER solving clears solved flag on board
  findRole(host, 'choice-0').click();
  assert.equal(findRole(host, 'place-board').attrs['data-solved'], '0');

  // Predict tab
  findRole(host, 'tab-predict').click();
  findRole(host, 'pred-run').click();
  assert.equal(done.includes('predict-times'), false, 'must guess before combining');
  findRole(host, 'pred-lt').click();
  findRole(host, 'pred-run').click();
  assert.ok(done.includes('predict-times'), 'predict completes on guess + run even if wrong');
  findRole(host, 'pred-gt').click();
  assert.equal(findRole(host, 'predict-board').attrs['data-ran'], '0');
  findRole(host, 'pred-run').click();
  assert.equal(findRole(host, 'predict-board').attrs['data-ran'], '1');
});

test('m5-decimal-ops widget: every digit of the lower number stays on the board at each shift', () => {
  const KL = makeMockKL();
  vm.runInNewContext(widgetSrc, { KL, window: { KL } }, { filename: 'widgets.js' });
  const host = makeNode('div');
  KL.widgets['m5-decimal-ops/align'](host, { done() {} });
  findRole(host, 'next-puzzle').click(); findRole(host, 'next-puzzle').click();   // 3,5 + 1,24
  const row = () => findAll(findRole(host, 'place-board'), (n) => n.tag === 'text' && n.attrs.y === 154 && /^\d$/.test(n.textContent)).map((n) => n.textContent).join('');
  while (!findRole(host, 'shift-left').attrs.disabled) findRole(host, 'shift-left').click();
  for (let i = 0; i < 3; i++) { assert.equal(row(), '124'); findRole(host, 'shift-right').click(); }
});

test('m5-decimal-ops lesson: registers cleanly with 9 distinct questions and decimal notation', () => {
  const env = load({ lessons: ['m5-decimal-ops'] });
  const L = env.KL.lessons['m5-decimal-ops'];
  assert.ok(L);
  assert.equal(L.version, 1);
  assert.equal(L.steps.practice.questions.length, 4);
  assert.equal(L.steps.apply.questions.length, 2);
  assert.equal(L.steps.review.cards.length, 5);
  const c2 = L.steps.why.blocks.filter(b => b.type === 'check')[1].question;
  assert.equal((c2.figure.svg.match(/class="obj-strip"/g) || []).length, 3);
  assert.ok(lessonSrc.includes('CHỜ ĐỐI CHIẾU SGK'));
});

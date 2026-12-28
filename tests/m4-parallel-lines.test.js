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
    appendChild(c) { this.children.push(c); return c; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return k in this.attrs ? String(this.attrs[k]) : null; },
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

const lessonDir = path.join(__dirname, '..', 'lessons', 'm4-parallel-lines');
const widgetSrc = fs.readFileSync(path.join(lessonDir, 'widgets.js'), 'utf8');
const lessonSrc = fs.readFileSync(path.join(lessonDir, 'lesson.js'), 'utf8');

function bootWidget() {
  const KL = makeMockKL();
  vm.runInNewContext(widgetSrc, { KL, window: { KL } }, { filename: 'widgets.js' });
  return KL;
}

test('m4-parallel-lines model: relation matches slope and dot-product check for every pair', () => {
  const KL = bootWidget();
  const m = KL.widgets['m4-parallel-lines/extend'].model;
  assert.ok(m.PAIRS.length >= 6);

  const allPairs = m.PAIRS.concat([{ id: 'predict', ...m.PREDICT_PAIR }]);
  for (const p of allPairs) {
    const dx1 = p.l1.x2 - p.l1.x1, dy1 = p.l1.y2 - p.l1.y1;
    const dx2 = p.l2.x2 - p.l2.x1, dy2 = p.l2.y2 - p.l2.y1;
    const parallel = dx1 * dy2 === dy1 * dx2;
    const perp = !parallel && (dx1 * dx2 + dy1 * dy2 === 0);
    const expected = parallel ? 'parallel' : (perp ? 'perpendicular' : 'intersect');
    assert.equal(m.relation(p.l1, p.l2), expected, `pair ${p.id}`);

    const inter = m.intersection(p.l1, p.l2);
    if (parallel) {
      assert.equal(inter, null);
    } else {
      assert.ok(inter && typeof inter.x === 'number' && typeof inter.y === 'number');
    }
  }
  // Predict pair meets at (10, 2)
  const pp = { ...m.intersection(m.PREDICT_PAIR.l1, m.PREDICT_PAIR.l2) };
  assert.equal(pp.x, 10);
  assert.equal(pp.y, 2);
});

test('m4-parallel-lines widget: the gap message fits the picture and the set square stays on the board', () => {
  const KL = bootWidget();
  const m = KL.widgets['m4-parallel-lines/extend'].model;
  assert.deepEqual([...m.PAIRS].filter((p) => m.relation(p.l1, p.l2) !== 'parallel' && m.meetsOnSegments(p)).map((p) => p.id), ['tilted-perp', 'axis-perp', 'acute-cross']);
  const host = makeNode('div');
  KL.widgets['m4-parallel-lines/extend'](host, { done() {} });
  for (const p of m.PAIRS) {
    findRole(host, 'tool-setsquare').click();
    for (const s of findAll(host, (n) => n.attrs && n.attrs['data-setsquare-shape'])) {
      for (const pt of s.attrs.points.split(' ')) {
        const [x, y] = pt.split(',').map(Number);
        assert.ok(x >= 0 && x <= 400 && y >= 0 && y <= 248, p.id + ' ' + pt);
      }
    }
    findRole(host, 'tool-measure').click();
    const said = KL.spoken[KL.spoken.length - 1].vi;
    if (m.relation(p.l1, p.l2) === 'parallel') assert.match(said, /bằng nhau/);
    else assert.match(said, m.meetsOnSegments(p) ? /cắt nhau ngay trong hình/ : /tiến lại gần/);
    findRole(host, 'next-pair').click();
  }
});

test('m4-parallel-lines widget: inspect-first guard, solve 4 pairs, wrong-after-solve, and predict flow', () => {
  const KL = bootWidget();
  const mount = KL.widgets['m4-parallel-lines/extend'];
  const host = makeNode('div');
  const done = [];
  mount(host, { done: id => done.push(id) });

  assert.equal(done.length, 0);
  assert.equal(KL.spoken.length, 0, 'no auto speech on mount');
  assert.ok(findRole(host, 'status'), 'initial guidance visible');

  // Answering before inspecting must NOT solve
  findRole(host, 'ans-parallel').click();
  assert.equal(done.length, 0, 'must inspect before answering');

  // Solve first 4 pairs using real tool clicks
  const answers = ['parallel', 'perpendicular', 'intersect', 'perpendicular'];
  for (let i = 0; i < 4; i++) {
    findRole(host, 'tool-extend').click();
    if (i === 1) findRole(host, 'tool-setsquare').click();
    if (i === 0) findRole(host, 'tool-measure').click();
    findRole(host, 'ans-' + answers[i]).click();
    assert.equal(findRole(host, 'grid-board').getAttribute('data-solved'), '1');
    if (i < 3) findRole(host, 'next-pair').click();
  }
  assert.ok(done.includes('check-one'));
  assert.ok(done.includes('solve-four'));

  // Clicking wrong answer after solving resets solved state on board
  findRole(host, 'ans-parallel').click();
  assert.equal(findRole(host, 'grid-board').getAttribute('data-solved'), '0');

  // Predict tab: wrong guess still completes on Extend, re-guessing hides result
  findRole(host, 'tab-predict').click();
  findRole(host, 'pred-run').click();
  assert.equal(done.includes('predict-extend'), false, 'cannot run without guess');
  findRole(host, 'pred-never').click();
  findRole(host, 'pred-run').click();
  assert.ok(done.includes('predict-extend'), 'predict completes immediately upon guess + run');
  assert.ok(findRole(host, 'pred-result'));
  findRole(host, 'pred-meet').click();
  assert.equal(findRole(host, 'pred-result'), null, 're-guessing hides old result');
});

test('m4-parallel-lines lesson: registers cleanly with 9 questions, 5 cards, and countable shapes', () => {
  const { KL } = load({ lessons: ['m4-parallel-lines'] });
  const L = KL.lessons['m4-parallel-lines'];
  assert.ok(L, 'lesson registered');
  assert.equal(L.version, 1);
  assert.equal(L.steps.why.blocks.filter(b => b.type === 'check').length, 2);
  assert.equal(L.steps.practice.questions.length, 4);
  assert.equal(L.steps.apply.questions.length, 2);
  assert.equal(L.steps.review.cards.length, 5);
  assert.ok(lessonSrc.includes('CHỜ ĐỐI CHIẾU SGK'));
  assert.equal((L.steps.apply.questions[0].figure.svg.match(/class="obj-rung"/g) || []).length, 4);
});

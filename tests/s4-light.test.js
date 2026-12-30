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

const lessonDir = path.join(__dirname, '..', 'lessons', 's4-light');
const widgetSrc = fs.readFileSync(path.join(lessonDir, 'widgets.js'), 'utf8');
const lessonSrc = fs.readFileSync(path.join(lessonDir, 'lesson.js'), 'utf8');

function bootWidget() {
  const KL = makeMockKL();
  vm.runInNewContext(widgetSrc, { KL, window: { KL } }, { filename: 'widgets.js' });
  return KL;
}

test('s4-light model: similar-triangles shadow heights match drawn rays, shadow bar, and right-pointing arrows', () => {
  const KL = bootWidget();
  const m = KL.widgets['s4-light/shadow'].model;
  const expected = { far: 80, mid: 96, near: 120 };

  for (const pos of m.POSITIONS) {
    const sh = { ...m.shadow(pos.lampX, m.OBJ_X, m.OBJ_H, m.WALL_X, m.CY) };
    assert.equal(sh.height, expected[pos.id], `shadow height for ${pos.id}`);
    assert.equal(sh.topY, m.CY - sh.height / 2);
    assert.equal(sh.botY, m.CY + sh.height / 2);

    const svg = m.buildShadowSvg(pos.lampX, 'cardboard', { role: 'shadow-stage' });
    const topRay = findAll(svg, n => n.attrs['data-ray'] === 'top')[0];
    const botRay = findAll(svg, n => n.attrs['data-ray'] === 'bottom')[0];
    const bar = findAll(svg, n => n.attrs['data-shadow-bar'] === '1')[0];
    const arrows = findAll(svg, n => n.attrs['data-ray-dir'] === 'right');

    assert.equal(Number(topRay.attrs.x1), pos.lampX);
    assert.equal(Number(topRay.attrs.y2), sh.topY);
    assert.equal(Number(botRay.attrs.y2), sh.botY);
    assert.equal(Number(bar.attrs.height), sh.height);
    assert.equal(arrows.length, 2, 'opaque cardboard has 2 grazing ray arrows pointing right');
  }

  // Transparent glass has no shadow bar and includes a middle ray pointing right
  const glassSvg = m.buildShadowSvg(100, 'glass', { role: 'shadow-stage' });
  assert.equal(findAll(glassSvg, n => n.attrs['data-shadow-bar'] === '1').length, 0);
  assert.equal(findAll(glassSvg, n => n.attrs['data-ray'] === 'middle').length, 1);
  assert.equal(findAll(glassSvg, n => n.attrs['data-ray-dir'] === 'right').length, 3);
});

test('s4-light widget: it is dark behind cardboard, order buttons are not in answer order, and the card shadow shrinks near the wall', () => {
  const KL = bootWidget();
  const m = KL.widgets['s4-light/shadow'].model;
  const behind = (id) => findAll(m.buildShadowSvg(100, id), (n) => n.attrs['data-behind'])[0].attrs.fill;
  assert.notEqual(behind('cardboard'), behind('glass'));
  assert.equal(m.shadow(60, 160, m.OBJ_H, m.WALL_X, m.CY).height, 112);
  assert.equal(m.shadow(60, 260, m.OBJ_H, m.WALL_X, m.CY).height, 56);
  const host = makeNode('div');
  KL.widgets['s4-light/shadow'](host, { done() {} });
  const order = findAll(host, (n) => /^order-/.test((n.attrs && n.attrs['data-role']) || '')).map((n) => n.attrs['data-role']);
  assert.deepEqual(order, ['order-mid', 'order-near', 'order-far']);
  findRole(host, 'tab-predict').click();
  assert.equal(findRole(host, 'predict-stage').attrs['data-shadow-h'], '112');
  findRole(host, 'pred-bigger').click(); findRole(host, 'pred-run').click();
  assert.equal(findRole(host, 'predict-stage').attrs['data-shadow-h'], '56');
  assert.match(findRole(host, 'pred-result').attrs['class'], /warn/);
});

test('s4-light widget: test-materials, order-shadows, and predict-wall flows', () => {
  const KL = bootWidget();
  const mount = KL.widgets['s4-light/shadow'];
  const host = makeNode('div');
  const done = [];
  mount(host, { done: id => done.push(id) });

  assert.equal(done.length, 0);
  assert.equal(KL.spoken.length, 0, 'no auto speech on mount');
  assert.ok(findRole(host, 'status'), 'initial guidance visible');

  // Test all 3 materials
  findRole(host, 'mat-frosted').click();
  assert.equal(done.includes('test-materials'), false);
  findRole(host, 'mat-glass').click();
  assert.ok(done.includes('test-materials'), 'completes after seeing all 3 materials');

  // Wrong shadow order resets and does not complete
  findRole(host, 'order-near').click();
  findRole(host, 'order-mid').click();
  findRole(host, 'order-far').click();
  assert.equal(done.includes('order-shadows'), false);

  // Correct shadow order: far (80) -> mid (96) -> near (120)
  findRole(host, 'order-far').click();
  findRole(host, 'order-mid').click();
  findRole(host, 'order-near').click();
  assert.ok(done.includes('order-shadows'));

  // Predict tab: requires guess first; wrong guess still completes on run; re-guessing hides result
  findRole(host, 'tab-predict').click();
  findRole(host, 'pred-run').click();
  assert.equal(done.includes('predict-wall'), false, 'cannot run without guess');
  findRole(host, 'pred-smaller').click();
  findRole(host, 'pred-run').click();
  assert.ok(done.includes('predict-wall'), 'completes immediately after guess + run');
  assert.ok(findRole(host, 'pred-result'));
  findRole(host, 'pred-bigger').click();
  assert.equal(findRole(host, 'pred-result'), null, 're-guessing hides old result');
});

test('s4-light lesson: registers cleanly with 9 questions, 5 cards, and safety notice', () => {
  const { KL } = load({ lessons: ['s4-light'] });
  const L = KL.lessons['s4-light'];
  assert.ok(L, 'lesson registered');
  assert.equal(L.version, 1);
  assert.equal(L.steps.why.blocks.filter(b => b.type === 'check').length, 2);
  assert.equal(L.steps.practice.questions.length, 4);
  assert.equal(L.steps.apply.questions.length, 2);
  assert.equal(L.steps.review.cards.length, 5);
  assert.ok(lessonSrc.includes('CHỜ ĐỐI CHIẾU SGK'));
  assert.ok(lessonSrc.includes('kính râm'));
  const rays = (L.steps.why.blocks.find((b) => b.question && b.question.id === 'c-ray-to-eye').question.figure.svg.match(/data-ray="[^"]+"/g) || []);
  assert.equal(rays.length, 6, 'two arrows in each of the three pictures');
});

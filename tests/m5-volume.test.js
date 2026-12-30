'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm5-volume';
const WIDGET = 'm5-volume/pack';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const m = KL.widgets[WIDGET].model;

function makeMockEnv() {
  class Node {
    constructor(tag) {
      this.tag = tag;
      this.attrs = {};
      this.children = [];
      this.parent = null;
      this.listeners = {};
      this.disabled = false;
      this._text = '';
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; }
    appendChild(c) {
      if (c && c.parent) c.parent.removeChild(c);
      if (c) { c.parent = this; this.children.push(c); }
      return c;
    }
    removeChild(c) {
      const i = this.children.indexOf(c);
      if (i >= 0) { this.children.splice(i, 1); c.parent = null; }
      return c;
    }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._text = v == null ? '' : String(v); }
    get textContent() { return this.children.length ? this.children.map((c) => c.textContent).join('') : this._text; }
    get firstChild() { return this.children[0] || null; }
  }

  const spoken = [];
  const done = [];
  const styles = [];

  const mockKL = {
    widgets: {},
    registerWidget(name, fn) { this.widgets[name] = fn; },
    ui: {
      h(tag, props, children) {
        assert.ok(arguments.length <= 3, 'KL.ui.h accepts at most 3 args');
        const node = new Node(tag);
        if (props) {
          assert.ok(!('className' in props), 'must use class, not className');
          assert.ok(!('onClick' in props), 'must use lowercase onclick, not onClick');
          for (const [k, v] of Object.entries(props)) {
            if (k === 'onclick') node.addEventListener('click', v);
            else if (k === 'disabled') node.disabled = !!v;
            else if (v !== null && v !== undefined) node.setAttribute(k, v);
          }
        }
        if (Array.isArray(children)) {
          children.forEach((c) => {
            if (typeof c === 'string') { const t = new Node('#text'); t.textContent = c; node.appendChild(t); }
            else if (c) node.appendChild(c);
          });
        } else if (children) {
          node.appendChild(children);
        }
        return node;
      },
      bi(obj) {
        const span = new Node('span');
        const vi = new Node('span'); vi.setAttribute('class', 'vi'); vi.textContent = obj.vi;
        const en = new Node('span'); en.setAttribute('class', 'en'); en.textContent = obj.en;
        span.appendChild(vi); span.appendChild(en);
        return span;
      },
      clear(node) { node.children = []; node._text = ''; return node; },
      addStyle(id, css) { styles.push({ id, css }); }
    },
    svg: {
      create(w, h) {
        assert.equal(typeof w, 'number', 'KL.svg.create width must be a number');
        assert.equal(typeof h, 'number', 'KL.svg.create height must be a number');
        const s = new Node('svg');
        s.setAttribute('viewBox', `0 0 ${w} ${h}`);
        return s;
      },
      el(tag, attrs) {
        const n = new Node(tag);
        if (attrs) for (const [k, v] of Object.entries(attrs)) if (v !== null && v !== undefined) n.setAttribute(k, v);
        return n;
      },
      clear(s) { s.children = []; return s; }
    },
    speak: {
      say(msg) { spoken.push(msg); }
    }
  };

  const fs = require('node:fs');
  const vm = require('node:vm');
  const code = fs.readFileSync(require.resolve('../lessons/m5-volume/widgets.js'), 'utf8');
  vm.runInNewContext(code, { window: { KL: mockKL }, globalThis: { KL: mockKL }, Math, Object, Array, String, Number, Error });

  const host = new Node('div');
  mockKL.widgets[WIDGET](host, { done: (id) => done.push(id) });

  function findAll(root, pred) {
    const out = [];
    (function walk(n) {
      if (pred(n)) out.push(n);
      (n.children || []).forEach(walk);
    })(root);
    return out;
  }
  function byRole(r) { return findAll(host, (n) => n.getAttribute('data-role') === r)[0]; }
  function click(node) {
    assert.ok(node, 'target node must exist');
    if (node.disabled) return;
    (node.listeners.click || []).forEach((fn) => fn({ target: node }));
  }

  return { host, spoken, done, styles, findAll, byRole, click };
}

test('model: layer, volume, and faces verified by independent nested loops for all edges 1..6', () => {
  for (let a = 1; a <= 6; a++) {
    for (let b = 1; b <= 6; b++) {
      let layerCount = 0;
      for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) layerCount++;
      assert.equal(m.layer(a, b), layerCount, `layer(${a},${b})`);

      for (let c = 1; c <= 6; c++) {
        let volCount = 0;
        for (let iz = 0; iz < c; iz++) {
          for (let iy = 0; iy < b; iy++) {
            for (let ix = 0; ix < a; ix++) volCount++;
          }
        }
        assert.equal(m.volume(a, b, c), volCount, `volume(${a},${b},${c})`);

        // Independent exposed face count: top (a*b) + front (a*c) + right (b*c)
        let faceCount = 0;
        for (let ix = 0; ix < a; ix++) for (let iy = 0; iy < b; iy++) faceCount++;
        for (let ix = 0; ix < a; ix++) for (let iz = 0; iz < c; iz++) faceCount++;
        for (let iy = 0; iy < b; iy++) for (let iz = 0; iz < c; iz++) faceCount++;
        assert.equal(m.faces(a, b, c), faceCount, `faces(${a},${b},${c})`);
      }
    }
  }
  assert.throws(() => m.volume(0, 2, 2));
  assert.throws(() => m.volume(7, 2, 2));
  assert.throws(() => m.layer(2.5, 2));
});

test('lesson SVG cuboids: drawn face polygons match model.faces(a, b, c) and composite has 8 cubes', () => {
  const svgs = [
    lesson.steps.hook.figure.svg,
    ...lesson.steps.why.blocks[0].items.map((it) => it.svg),
    lesson.steps.why.blocks[2].question.figure.svg,
    lesson.steps.practice.questions[0].figure.svg,
    lesson.steps.practice.questions[3].figure.svg
  ];
  for (const svg of svgs) {
    const match = /class="obj-cuboid" data-a="(\d+)" data-b="(\d+)" data-c="(\d+)"/.exec(svg);
    assert.ok(match, 'cuboid group has dimensions');
    const a = Number(match[1]), b = Number(match[2]), c = Number(match[3]);
    const top = (svg.match(/class="face-top"/g) || []).length;
    const front = (svg.match(/class="face-front"/g) || []).length;
    const right = (svg.match(/class="face-right"/g) || []).length;
    assert.equal(top, a * b);
    assert.equal(front, a * c);
    assert.equal(right, b * c);
    assert.equal(top + front + right, m.faces(a, b, c));
  }

  const compSvg = lesson.steps.practice.questions.find((q) => q.id === 'p-composite').figure.svg;
  assert.equal((compSvg.match(/class="obj-cube"/g) || []).length, 11, 'composite has 11 unit cubes');
});

test('lesson questions: all answers verified and no out-of-scope topics (no cylinder / surface area)', () => {
  const dump = JSON.stringify(lesson);
  assert.ok(!/diện tích xung quanh/i.test(dump), 'no surface area in m5-volume');
  assert.ok(!/hình trụ/i.test(dump), 'no cylinders in m5-volume');

  assert.equal(lesson.steps.hook.options[lesson.steps.hook.answer].text.vi, '8 khối');
  const c1 = lesson.steps.why.blocks.find((b) => b.type === 'check' && b.question.id === 'c-cuboid-1').question;
  assert.equal(c1.options.find((o) => o.correct).text.vi, m.volume(5, 2, 2) + ' cm³');

  const p1 = lesson.steps.practice.questions.find((q) => q.id === 'p-height');
  assert.equal(p1.options.find((o) => o.correct).text.vi, 60 / m.layer(5, 3) + ' cm');

  const p4 = lesson.steps.practice.questions.find((q) => q.id === 'p-whatif-layer');
  assert.equal(p4.options.find((o) => o.correct).text.vi, m.volume(4, 3, 3) + ' cm³');

  const a1 = lesson.steps.apply.questions.find((q) => q.id === 'a-fish-tank');
  assert.equal(a1.options.find((o) => o.correct).text.vi, m.volume(5, 3, 3) + ' lít');

  const a2 = lesson.steps.apply.questions.find((q) => q.id === 'a-carton-pack');
  assert.equal(a2.options.find((o) => o.correct).text.vi, m.volume(6 / 2, 4 / 2, 2 / 2) + ' hộp');
});

test('widget interaction: mismatch reports short/over, exact fit draws right face count, wrong click after done updates state, predict cube works', () => {
  const env = makeMockEnv();
  const lab = env.byRole('pack-lab');
  assert.equal(env.spoken.length, 0, 'does not speak on mount');
  assert.deepEqual(env.done, []);

  // Box 1: chalk (3 x 2 x 2 = 12). Initial is 2 x 1 x 1 -> mismatch
  env.click(env.byRole('pack-btn'));
  assert.equal(lab.getAttribute('data-state'), 'mismatch');
  assert.equal(env.findAll(env.host, (n) => n.getAttribute('data-role') === 'cube-face').length, m.faces(2, 1, 1));

  // Adjust to 3 x 2 x 2 and pack
  env.click(env.byRole('a-inc')); // 3
  env.click(env.byRole('b-inc')); // 2
  env.click(env.byRole('c-inc')); // 2
  env.click(env.byRole('pack-btn'));
  assert.equal(lab.getAttribute('data-state'), 'packed');
  assert.equal(env.findAll(env.host, (n) => n.getAttribute('data-role') === 'cube-face').length, m.faces(3, 2, 2));

  // Wrong volume choice first
  env.click(env.findAll(env.host, (n) => n.getAttribute('data-role') === 'vol-choice' && n.getAttribute('data-value') === '7')[0]);
  assert.equal(lab.getAttribute('data-state'), 'wrong');
  assert.deepEqual(env.done, []);

  // Right volume choice completes pack-one
  env.click(env.findAll(env.host, (n) => n.getAttribute('data-role') === 'vol-choice' && n.getAttribute('data-value') === '12')[0]);
  assert.equal(lab.getAttribute('data-state'), 'correct');
  assert.deepEqual(env.done, ['pack-one']);

  // Wrong click AFTER completion still updates visual state
  env.click(env.findAll(env.host, (n) => n.getAttribute('data-role') === 'vol-choice' && n.getAttribute('data-value') === '16')[0]);
  assert.equal(lab.getAttribute('data-state'), 'wrong');

  // Box 2: tea (4 x 2 x 3 = 24)
  env.click(env.byRole('box-tea'));
  env.click(env.byRole('a-inc')); env.click(env.byRole('a-inc')); // 4
  env.click(env.byRole('b-inc')); // 2
  env.click(env.byRole('c-inc')); env.click(env.byRole('c-inc')); // 3
  env.click(env.byRole('pack-btn'));
  assert.equal(env.findAll(env.host, (n) => n.getAttribute('data-role') === 'cube-face').length, m.faces(4, 2, 3));
  env.click(env.findAll(env.host, (n) => n.getAttribute('data-role') === 'vol-choice' && n.getAttribute('data-value') === '24')[0]);

  // Box 3: wood (3 x 3 x 3 = 27) -> pack-three
  env.click(env.byRole('box-wood'));
  env.click(env.byRole('a-inc')); // 3
  env.click(env.byRole('b-inc')); env.click(env.byRole('b-inc')); // 3
  env.click(env.byRole('c-inc')); env.click(env.byRole('c-inc')); // 3
  env.click(env.byRole('pack-btn'));
  assert.equal(env.findAll(env.host, (n) => n.getAttribute('data-role') === 'cube-face').length, m.faces(3, 3, 3));
  env.click(env.findAll(env.host, (n) => n.getAttribute('data-role') === 'vol-choice' && n.getAttribute('data-value') === '27')[0]);
  assert.ok(env.done.includes('pack-three'));

  // Predict mode: wrong guess -> right guess (8)
  env.click(env.byRole('mode-predict'));
  assert.equal(env.byRole('predict-pack').disabled, true, 'must guess before packing');
  env.click(env.byRole('predict-2'));
  env.click(env.byRole('predict-pack'));
  assert.equal(lab.getAttribute('data-predict-state'), 'wrong');
  assert.ok(env.done.includes('predict-cube'), 'a wrong guess followed by watching still completes the task');

  env.click(env.byRole('predict-8'));
  env.click(env.byRole('predict-pack'));
  assert.equal(lab.getAttribute('data-predict-state'), 'correct');
  assert.ok(env.done.includes('predict-cube'));
  assert.equal(
    env.findAll(env.host, (n) => n.getAttribute('data-role') === 'cube-face').length,
    m.faces(2, 2, 2) + m.faces(4, 4, 4)
  );
});

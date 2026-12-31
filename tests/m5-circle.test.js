'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm5-circle';
const WIDGET = 'm5-circle/roll';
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
      say(m) { spoken.push(m); }
    }
  };

  const fs = require('node:fs');
  const vm = require('node:vm');
  const code = fs.readFileSync(require.resolve('../lessons/m5-circle/widgets.js'), 'utf8');
  vm.runInNewContext(code, { window: { KL: mockKL }, globalThis: { KL: mockKL }, Math, Object, Array, String, Number, Error, isFinite });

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

test('model: circumference and area are exact without floating-point noise', () => {
  assert.equal(m.circumference(4), 12.56);
  assert.equal(m.circumference(5), 15.7);
  assert.equal(m.circumference(6), 18.84);
  assert.equal(m.circumference(8), 25.12);
  assert.equal(m.circumference(10), 31.4);
  assert.equal(m.circumference(60), 188.4);
  assert.equal(m.circumferenceFromR(2.5), 15.7);
  assert.equal(m.area(2), 12.56);
  assert.equal(m.area(3), 28.26);
  assert.equal(m.area(4), 50.24);
  assert.equal(m.area(5), 78.5);
  assert.equal(m.area(4) / m.area(2), 4);
  assert.equal(m.formatVi(18.84), '18,84');
  assert.equal(m.formatEn(18.84), '18.84');
  assert.throws(() => m.circumference(0));
  assert.throws(() => m.area(-2));
});

test('lesson SVG figures: scale-accurate rolling track and 12 wedges', () => {
  const whyBlocks = lesson.steps.why.blocks;
  const rollFig = whyBlocks.find((b) => b.type === 'figure' && b.svg.includes('roll-track'));
  assert.ok(rollFig, 'rolling wheel figure exists');
  const track = /class="roll-track" x1="([\d.]+)" y1="[\d.]+" x2="([\d.]+)"/.exec(rollFig.svg);
  const wheel = /<g class="obj-wheel"><circle cx="[\d.]+" cy="[\d.]+" r="([\d.]+)"/.exec(rollFig.svg);
  assert.ok(track && wheel);
  const trackLen = Number(track[2]) - Number(track[1]);
  const diam = Number(wheel[1]) * 2;
  assert.ok(Math.abs(trackLen / diam - 3.14) < 1e-6, `track/diam = ${trackLen / diam}`);

  const wedgeFig = whyBlocks.find((b) => b.type === 'figure' && b.svg.includes('obj-wedge'));
  assert.ok(wedgeFig, 'wedges figure exists');
  assert.equal((wedgeFig.svg.match(/class="obj-wedge"/g) || []).length, 12);
  assert.equal((wedgeFig.svg.match(/class="obj-wedge-rect"/g) || []).length, 12);
});

test('lesson questions: all math answers verified independently and no π symbol', () => {
  const allText = JSON.stringify(lesson);
  assert.ok(!allText.includes('π'), 'must not use π symbol in Grade 5');
  assert.ok(!/vô hạn/i.test(allText), 'must not say vô hạn');

  const check1 = lesson.steps.why.blocks.find((b) => b.type === 'check' && b.question.id === 'c-rad-diam').question;
  assert.equal(check1.options.find((o) => o.correct).text.vi, 'Đoạn thẳng BC');

  const check2 = lesson.steps.why.blocks.find((b) => b.type === 'check' && b.question.id === 'c-circ-1').question;
  assert.equal(check2.options.find((o) => o.correct).text.vi, m.formatVi(m.circumference(6)) + ' cm');

  const p1 = lesson.steps.practice.questions.find((q) => q.id === 'p-circ-r');
  assert.equal(p1.options.find((o) => o.correct).text.vi, m.formatVi(m.circumferenceFromR(2.5)) + ' cm');

  const p2 = lesson.steps.practice.questions.find((q) => q.id === 'p-area-1');
  assert.equal(p2.options.find((o) => o.correct).text.vi, m.formatVi(m.area(3)) + ' cm²');

  const a1 = lesson.steps.apply.questions.find((q) => q.id === 'a-pizza');
  assert.equal(a1.options.find((o) => o.correct).text.vi, '1 bánh 20 cm');
  assert.ok(m.area(10) > 2 * m.area(5));
  assert.match(a1.explain.vi, /314 cm².*157 cm²/);
  assert.equal(m.area(10), 314); assert.equal(2 * m.area(5), 157);
  const radii = [...a1.figure.svg.matchAll(/class="obj-pizza"><circle [^>]*? r="(\d+)"/g)].map((x) => Number(x[1]));
  assert.deepEqual(radii, [70, 35, 35], 'pizzas are drawn to one scale');

  const a2 = lesson.steps.apply.questions.find((q) => q.id === 'a-wheel-turns');
  assert.equal(a2.options.find((o) => o.correct).text.vi, m.formatVi(m.circumference(60) * 10 / 100) + ' m');
});

test('widget interaction: roll 3 objects, exact SVG scale, wrong click updates state even after done, and predict mode', () => {
  const env = makeMockEnv();
  const lab = env.byRole('roll-lab');
  assert.equal(env.spoken.length, 0, 'does not speak on initial mount');
  assert.equal(lab.getAttribute('data-state'), 'idle');
  assert.deepEqual(env.done, []);

  // Roll object 1 (lid, d = 4)
  env.click(env.byRole('roll-btn'));
  assert.equal(lab.getAttribute('data-rolled'), 'true');
  const track = env.byRole('track');
  const wheelCircle = env.findAll(env.byRole('wheel'), (n) => n.tag === 'circle')[0];
  const trackLen = Number(track.getAttribute('x2')) - Number(track.getAttribute('x1'));
  const diamPx = Number(wheelCircle.getAttribute('r')) * 2;
  assert.ok(Math.abs(trackLen / diamPx - 3.14) < 1e-6, 'widget track length = 3.14 * drawn diameter');

  // Wrong choice first
  const wrongBtn = env.findAll(env.host, (n) => n.getAttribute('data-role') === 'choice-btn' && n.getAttribute('data-value') === '6.28')[0];
  env.click(wrongBtn);
  assert.equal(lab.getAttribute('data-state'), 'wrong');
  assert.deepEqual(env.done, []);

  // Right choice completes roll-one
  const rightBtn = env.findAll(env.host, (n) => n.getAttribute('data-role') === 'choice-btn' && n.getAttribute('data-value') === '12.56')[0];
  env.click(rightBtn);
  assert.equal(lab.getAttribute('data-state'), 'correct');
  assert.deepEqual(env.done, ['roll-one']);

  // Wrong click AFTER completion still updates visual state to wrong
  const wrongBtnAfter = env.findAll(env.host, (n) => n.getAttribute('data-role') === 'choice-btn' && n.getAttribute('data-value') === '12')[0];
  env.click(wrongBtnAfter);
  assert.equal(lab.getAttribute('data-state'), 'wrong');

  // Solve 2 more objects -> roll-three
  env.click(env.byRole('obj-plate'));
  env.click(env.byRole('roll-btn'));
  env.click(env.findAll(env.host, (n) => n.getAttribute('data-role') === 'choice-btn' && n.getAttribute('data-value') === '15.7')[0]);

  env.click(env.byRole('obj-wheel'));
  env.click(env.byRole('roll-btn'));
  env.click(env.findAll(env.host, (n) => n.getAttribute('data-role') === 'choice-btn' && n.getAttribute('data-value') === '25.12')[0]);
  assert.ok(env.done.includes('roll-three'));

  // Predict mode: wrong guess first, then right guess
  env.click(env.byRole('mode-predict'));
  assert.equal(env.byRole('predict-roll').disabled, true, 'must guess before rolling');
  env.click(env.byRole('predict-4'));
  env.click(env.byRole('predict-roll'));
  assert.equal(lab.getAttribute('data-predict-state'), 'wrong');
  assert.ok(env.done.includes('predict-double'), 'a wrong guess followed by watching still completes the task');

  // Verify predict tracks scale: track 2 = 2 * track 1
  const t1 = env.byRole('predict-track-1');
  const t2 = env.byRole('predict-track-2');
  const len1 = Number(t1.getAttribute('x2')) - Number(t1.getAttribute('x1'));
  const len2 = Number(t2.getAttribute('x2')) - Number(t2.getAttribute('x1'));
  assert.ok(Math.abs(len2 / len1 - 2) < 1e-6, 'doubled diameter doubles track');

  env.click(env.byRole('predict-2'));
  env.click(env.byRole('predict-roll'));
  assert.equal(lab.getAttribute('data-predict-state'), 'correct');
  assert.ok(env.done.includes('predict-double'));
});

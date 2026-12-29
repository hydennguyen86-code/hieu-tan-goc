/* Tests for m4-multiply-fractions: pure model, SVG object counts, Rule 91, and real widget interactions. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m4-multiply-fractions'] });
const m = KL.widgets['m4-multiply-fractions/area'].model;
const lesson = KL.lessons['m4-multiply-fractions'];
const steps = lesson.steps;

test('model: product, divide, and simplify match integer arithmetic and reverse check', () => {
  assert.deepEqual({ ...m.simplify(6, 12) }, { n: 1, d: 2, text: '1/2' });
  assert.deepEqual({ ...m.simplify(20, 2) }, { n: 10, d: 1, text: '10' });
  assert.deepEqual({ ...m.product(2, 3, 4, 5) }, { rawN: 8, rawD: 15, rawText: '8/15', n: 8, d: 15, text: '8/15' });
  assert.deepEqual({ ...m.product(3, 5, 1, 2) }, { rawN: 3, rawD: 10, rawText: '3/10', n: 3, d: 10, text: '3/10' });
  assert.deepEqual({ ...m.product(3, 4, 1, 4) }, { rawN: 3, rawD: 16, rawText: '3/16', n: 3, d: 16, text: '3/16' });
  assert.deepEqual({ ...m.product(4, 1, 2, 9) }, { rawN: 8, rawD: 9, rawText: '8/9', n: 8, d: 9, text: '8/9' });
  assert.deepEqual({ ...m.product(5, 6, 1, 2) }, { rawN: 5, rawD: 12, rawText: '5/12', n: 5, d: 12, text: '5/12' });

  const divCases = [
    [2, 1, 1, 3, '6'],
    [3, 1, 1, 4, '12'],
    [7, 2, 1, 4, '14'],
    [3, 5, 2, 7, '21/10'],
    [3, 4, 1, 8, '6']
  ];
  for (const [a, b, c, d, exp] of divCases) {
    const q = m.divide(a, b, c, d);
    assert.equal(q.text, exp, `${a}/${b} : ${c}/${d}`);
    /* Reverse check: quotient * divisor = dividend */
    const back = m.product(q.n, q.d, c, d);
    const orig = m.simplify(a, b);
    assert.equal(back.n, orig.n);
    assert.equal(back.d, orig.d);
  }

  assert.ok(m.PROBLEMS.length >= 5, 'at least 5 widget problems');
  for (const p of m.PROBLEMS) {
    const res = m.product(p.a, p.b, p.c, p.d);
    assert.equal(res.rawN, p.a * p.c);
    assert.equal(res.rawD, p.b * p.d);
    assert.ok(res.rawD <= 48);
  }
});

test('lesson SVG figures draw exact cell and piece counts matching model', () => {
  const count = (svg, re) => (svg.match(re) || []).length;
  const checkOf = (id) => steps.why.blocks.find((b) => b.type === 'check' && b.question.id === id).question;
  const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);

  /* c-mul-grid: 3/5 * 1/2 = 3/10 */
  const cMul = checkOf('c-mul-grid');
  assert.equal(count(cMul.figure.svg, /class="obj-cell/g), 10);
  assert.equal(count(cMul.figure.svg, /class="obj-cell both"/g), 3);
  assert.equal(cMul.options.find((o) => o.correct).text.vi, m.product(3, 5, 1, 2).text);

  /* c-div-pic: 3 : 1/4 = 12 pieces */
  const cDiv = checkOf('c-div-pic');
  assert.equal(count(cDiv.figure.svg, /class="obj-pc/g), 12);
  assert.ok(cDiv.options.find((o) => o.correct).text.vi.startsWith(m.divide(3, 1, 1, 4).text));

  /* p-mul-connect: 2/3 * 3/4 = 6/12 = 1/2 */
  const pConn = practiceOf('p-mul-connect');
  assert.equal(count(pConn.figure.svg, /class="obj-cell/g), 12);
  assert.equal(count(pConn.figure.svg, /class="obj-cell both"/g), 6);
  assert.equal(pConn.options.find((o) => o.correct).text.vi, m.product(2, 3, 3, 4).text);
});

function runStrictWidget() {
  class El {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.kids = []; this.on = {}; this.style = {}; this.own = ''; }
    get firstChild() { return this.kids[0] || null; }
    get textContent() { return this.own + this.kids.map((c) => c.textContent).join(''); }
    set textContent(v) { this.own = String(v); this.kids = []; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) { this.kids.push(c); return c; }
    removeChild(c) { this.kids = this.kids.filter((x) => x !== c); return c; }
    addEventListener(k, fn) { this.on[k] = fn; }
    click() { if (this.on.click) this.on.click({ preventDefault() {} }); }
    all(pred) { return (pred(this) ? [this] : []).concat(this.kids.flatMap((c) => c.all(pred))); }
    role(r) { return this.all((e) => e.attrs['data-role'] === r)[0]; }
  }
  const make = (tag, attrs, kids) => {
    const n = new El(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'className') throw new Error('className is forbidden; use class');
        if (/^on[A-Z]/.test(k)) throw new Error('uppercase event handler forbidden: ' + k);
        if (v == null || v === false) continue;
        if (k === 'text') n.textContent = v;
        else if (k.startsWith('on')) n.on[k.slice(2)] = v;
        else n.setAttribute(k, v === true ? '' : v);
      }
    }
    if (Array.isArray(kids)) {
      kids.forEach((c) => {
        if (c == null || c === false) return;
        n.appendChild(typeof c === 'object' ? c : Object.assign(new El('span'), { own: String(c) }));
      });
    }
    return n;
  };
  const clear = (n) => { n.kids = []; n.own = ''; return n; };
  const { KL: K } = load({ lessons: ['m4-multiply-fractions'] });
  const spoken = [];
  K.speak = { say: (m) => spoken.push(m) };
  K.ui = {
    h: function (spec, attrs, kids) {
      assert.ok(arguments.length <= 3, 'KL.ui.h takes at most 3 args');
      return make(spec.split('.')[0], attrs, kids);
    },
    bi: function (t, tag) {
      assert.equal(typeof t, 'object', 'KL.ui.bi takes bilingual object');
      return make(tag || 'span', { text: t.vi });
    },
    clear,
    addStyle() {}
  };
  K.svg = Object.assign({}, K.svg, {
    el: make,
    clear,
    create: function (w, h, opts) {
      assert.equal(typeof w, 'number', 'create w must be number');
      assert.equal(typeof h, 'number', 'create h must be number');
      /* Mirror real js/svg.js: ignores data-* in opts */
      return make('svg', { viewBox: '0 0 ' + w + ' ' + h, role: 'img' });
    },
    biText: function (x, y, biObj) {
      return make('g', { class: 'bi-svg' }, [make('text', { class: 'vi', x, y, text: biObj.vi })]);
    }
  });
  const host = new El('div');
  const done = [];
  K.widgets['m4-multiply-fractions/area'](host, { done: (id) => done.push(id) });
  return { host, done, spoken };
}

test('widget: area tasks, wrong clicks, SVG cell counts, and predict-first flow', () => {
  const w = runStrictWidget();
  assert.equal(w.done.length, 0, 'no task done at start');
  assert.equal(w.spoken.length, 0, 'initial message shown, not spoken');
  assert.ok(w.host.role('msg').textContent.length > 10, 'initial message visible');

  /* Clicking answer before matching bar does not solve */
  w.host.role('ans-1_10').click();
  assert.equal(w.done.length, 0);

  /* The hint names the side that does not match yet */
  w.host.role('cols-2').click(); w.host.role('takec-1').click(); w.host.role('ans-1_10').click();
  assert.match(w.host.role('msg').textContent, /Chiều dọc đã khớp.*1\/5/);

  /* Solve problem 1: 1/2 * 1/5 = 1/10 */
  w.host.role('cols-2').click();
  w.host.role('takec-1').click();
  w.host.role('rows-5').click();
  w.host.role('taker-1').click();
  const svg1 = w.host.role('area-svg');
  assert.equal(svg1.getAttribute('data-both'), '1');
  assert.equal(svg1.getAttribute('data-total'), '10');
  assert.equal(svg1.all((e) => e.attrs.class === 'cell both').length, 1);
  assert.equal(svg1.all((e) => (e.attrs.class || '').startsWith('cell')).length, 10);

  /* Click wrong answer first -> not solved */
  const wrongBtn = w.host.role('ans-group').all((e) => e.tag === 'button' && e.attrs['data-value'] !== '1/10')[0];
  wrongBtn.click();
  assert.equal(w.done.length, 0);

  /* Click right answer */
  w.host.role('ans-1_10').click();
  assert.equal(w.done.length, 0, 'need 2 problems solved');

  /* Next problem: 2/3 * 1/5 = 2/15 */
  w.host.role('next-prob').click();
  w.host.role('cols-3').click();
  w.host.role('takec-2').click();
  w.host.role('rows-5').click();
  w.host.role('taker-1').click();
  w.host.role('ans-2_15').click();
  assert.ok(w.done.includes('make-two'), 'make-two done after 2 solved');

  /* Switch to Predict first */
  w.host.role('tab-predict').click();
  w.host.role('pred-view').click();
  assert.ok(!w.done.includes('predict-smaller'), 'must pick prediction before viewing');

  /* Wrong prediction still completes task once viewed */
  w.host.role('pred-bigger').click();
  assert.ok(w.host.role('pred-pre-svg'), 'result hidden before view');
  w.host.role('pred-view').click();
  assert.ok(w.done.includes('predict-smaller'), 'predict-smaller done even on wrong guess');
  assert.ok(w.host.role('pred-svg'), 'result svg shown after view');

  /* Picking again hides old result */
  w.host.role('pred-smaller').click();
  assert.ok(!w.host.role('pred-svg'), 'old result hidden when guessing again');
  w.host.role('pred-view').click();
  assert.ok(w.host.role('pred-svg'), 'result shown again');
});

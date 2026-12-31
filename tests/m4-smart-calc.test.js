'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm4-smart-calc';

function makeDoc() {
  function El(tag) {
    this.tag = tag;
    this.attrs = {};
    this.children = [];
    this.className = '';
    this.own = '';
    this.html = '';
    this.parentNode = null;
    this.style = { cssText: '', color: '' };
    this._listeners = {};
  }
  El.prototype = {
    get textContent() { return this.own + this.children.map(c => c.textContent).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get innerHTML() { return this.html; },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute(k, v) {
      this.attrs[k] = String(v);
      if (k === 'class') this.className = String(v);
      if (k === 'style') this.style.cssText = String(v);
    },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener(ev, fn) {
      this._listeners[ev] = this._listeners[ev] || [];
      this._listeners[ev].push(fn);
    },
    click() {
      const fns = this._listeners.click || [];
      fns.slice().forEach(fn => fn({ target: this, currentTarget: this }));
    },
    appendChild(c) {
      if (c.tag === '#frag') { c.children.slice().forEach(ch => this.appendChild(ch)); return c; }
      this.children.push(c);
      c.parentNode = this;
      return c;
    },
    all(pred, out) {
      out = out || [];
      if (pred(this)) out.push(this);
      this.children.forEach(c => c.all(pred, out));
      return out;
    },
    matches(sel) {
      return sel.split(',').some(part => {
        const s = part.trim();
        if (s.startsWith('.')) return this.className.split(/\s+/).includes(s.slice(1));
        const m = s.match(/^\[([^=\]]+)="([^"]*)"\]$/);
        if (m) return this.getAttribute(m[1]) === m[2];
        return this.tag.toLowerCase() === s.toLowerCase();
      });
    },
    querySelectorAll(sel) { return this.all(e => e.matches(sel)); },
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  };
  return {
    createElement: t => new El(t),
    createElementNS: (_, t) => new El(t),
    createTextNode: s => { const n = new El('#text'); n.own = String(s); return n; },
    createDocumentFragment: () => new El('#frag'),
    head: new El('head'),
    body: new El('body'),
    documentElement: new El('html')
  };
}

function boot() {
  const env = load({ lessons: [ID] });
  const KL = env.KL;
  const document = makeDoc();
  env.ctx.document = document;
  env.run('js/i18n.js');
  env.run('js/svg.js');
  const origEl = KL.svg.el;
  KL.svg.el = function (tag, attrs, children) {
    if (children !== undefined && !Array.isArray(children)) {
      throw new TypeError('KL.svg.el: third argument must be an array');
    }
    return origEl.call(KL.svg, tag, attrs, children);
  };
  delete KL.widgets['m4-smart-calc/pairs'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return { document, KL, widget: KL.widgets['m4-smart-calc/pairs'] };
}

describe('m4-smart-calc', () => {
  it('registers widget and pure model with >= 5 pair sets and >= 3 rectangles', () => {
    const { widget } = boot();
    const M = widget.model;
    assert.equal(typeof widget, 'function');
    assert.ok(M);
    assert.equal(typeof M.value, 'function');
    assert.equal(typeof M.pairValue, 'function');
    assert.equal(typeof M.isRound, 'function');
    assert.equal(typeof M.split, 'function');
    assert.ok(M.PAIRS_PROBLEMS.length >= 5);
    assert.ok(M.RECT_PROBLEMS.length >= 3);
  });

  it('every pairing order gives the exact same final result', () => {
    const { widget } = boot();
    const M = widget.model;
    function reduceAllOrders(op, arr) {
      if (arr.length === 1) return [arr[0]];
      const results = new Set();
      for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
          const merged = M.pairValue(op, arr[i], arr[j]);
          const next = [merged];
          for (let k = 0; k < arr.length; k++) {
            if (k !== i && k !== j) next.push(arr[k]);
          }
          for (const r of reduceAllOrders(op, next)) results.add(r);
        }
      }
      return Array.from(results);
    }

    assert.deepEqual(Array.from(M.PAIRS_PROBLEMS, (p) => M.fewestHard(p.op, p.nums)), [0, 1, 0, 0, 0]);
    for (const prob of M.PAIRS_PROBLEMS) {
      const expected = M.value(prob.op, prob.nums);
      const allOutcomes = reduceAllOrders(prob.op, prob.nums);
      assert.deepEqual(allOutcomes, [expected], `Problem ${prob.id} must yield ${expected} in all orders`);
    }
  });

  it('isRound and split parts match whole rectangle', () => {
    const { widget } = boot();
    const M = widget.model;
    assert.equal(M.isRound(100), true);
    assert.equal(M.isRound(1000), true);
    assert.equal(M.isRound(37), false);
    assert.equal(M.isRound(0), false);
    for (const r of M.RECT_PROBLEMS) {
      for (let cut = 1; cut < r.cols; cut++) {
        const sp = M.split(r.rows, r.cols, cut);
        assert.ok(sp);
        assert.equal(sp.left + sp.right, sp.total);
        assert.equal(sp.total, r.rows * r.cols);
      }
      assert.equal(M.split(r.rows, r.cols, 0), null);
      assert.equal(M.split(r.rows, r.cols, r.cols), null);
    }
  });

  it('mounts with real ctx shape, unique data-role >= 44px, and completes all 3 tasks', () => {
    const { document, widget } = boot();
    const host = document.createElement('div');
    const doneTasks = [];
    const ctx = {
      lessonId: ID,
      props: {},
      done: (id) => doneTasks.push(id),
      grade: 4,
      lang: 'vi',
      onLang: () => {}
    };
    widget(host, ctx);

    const checkButtons = () => {
      const btns = host.querySelectorAll('button');
      const roles = new Set();
      for (const b of btns) {
        const r = b.getAttribute('data-role');
        assert.ok(r, 'every button needs data-role');
        assert.ok(!roles.has(r), `duplicate data-role ${r}`);
        roles.add(r);
        assert.ok(b.style.cssText.includes('min-height:44px') || b.style.cssText.includes('min-height:48px'), `button ${r} >= 44px`);
      }
    };

    checkButtons();
    const press = (...roles) => roles.forEach((r) => host.querySelector(`[data-role="${r}"]`).click());
    press('card-0', 'card-1', 'card-0', 'card-1', 'card-0', 'card-1');
    assert.deepEqual(doneTasks, [], 'a clumsy order gives the right sum but not the task');
    press('pairs-reset', 'card-0', 'card-2', 'card-1', 'card-2', 'card-0', 'card-1');
    assert.ok(doneTasks.includes('t-pairs'), 'should complete t-pairs');

    host.querySelector('[data-role="mode-rect"]').click();
    checkButtons();
    const leftBtns = [0, 1, 2].map((i) => host.querySelector(`[data-role="left-${i}"]`));
    const rightBtns = [0, 1, 2].map((i) => host.querySelector(`[data-role="right-${i}"]`));
    leftBtns.find((b) => b.textContent.trim() === '30').click();
    rightBtns.find((b) => b.textContent.trim() === '54').click();
    assert.ok(doneTasks.includes('t-rect'), 'should complete t-rect');

    host.querySelector('[data-role="mode-predict"]').click();
    checkButtons();
    host.querySelector('[data-role="pred-minus"]').click();
    assert.ok(doneTasks.includes('t-predict'), 'should complete t-predict');
  });
});

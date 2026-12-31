'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm5-measure-decimals';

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
  delete KL.widgets['m5-measure-decimals/ruler'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return { document, KL, widget: KL.widgets['m5-measure-decimals/ruler'] };
}

describe('m5-measure-decimals', () => {
  it('registers widget and pure model with >= 6 problems covering forward and reverse', () => {
    const { widget } = boot();
    const M = widget.model;
    assert.equal(typeof widget, 'function');
    assert.ok(M);
    assert.equal(typeof M.toDecimal, 'function');
    assert.equal(typeof M.fromDecimal, 'function');
    assert.equal(typeof M.position, 'function');
    assert.ok(M.PROBLEMS.length >= 6);
    assert.ok(M.PROBLEMS.filter(p => p.kind === 'forward').length >= 4);
    assert.ok(M.PROBLEMS.filter(p => p.kind === 'reverse').length >= 2);
  });

  it('round-trips toDecimal and fromDecimal accurately for every problem and unit', () => {
    const { widget } = boot();
    const M = widget.model;
    for (const prob of M.PROBLEMS) {
      const dec = M.toDecimal(prob.parts, prob.unit);
      assert.equal(typeof dec, 'number');
      const back = M.fromDecimal(dec, prob.unit);
      assert.ok(back);
      if (prob.unit === 'm') {
        assert.equal(back.m, prob.parts.m || 0);
        assert.equal(back.dm, prob.parts.dm || 0);
        assert.equal(back.cm, prob.parts.cm || 0);
        assert.equal(M.toDecimal(back, 'm'), dec);
      } else if (prob.unit === 'kg') {
        assert.equal(back.kg, prob.parts.kg || 0);
        assert.equal(back.hg, prob.parts.hg || 0);
        assert.equal(back.dag, prob.parts.dag || 0);
        assert.equal(back.g, prob.parts.g || 0);
        assert.equal(M.toDecimal(back, 'kg'), dec);
      }
    }
    for (const p of M.PROBLEMS.filter((x) => x.ask)) {
      const back = M.fromDecimal(M.toDecimal(p.parts, p.unit), p.unit);
      assert.equal(p.ask.big, p.unit === 'm' ? back.m : back.kg);
      assert.equal(p.ask.small, p.unit === 'm' ? back.dm * 10 + back.cm : back.remG);
      assert.ok(Array.from(p.ask.choices).includes(p.ask.small));
    }
    /* Extra units: km and l, plus integer precision check (no float drift) */
    assert.equal(M.toDecimal({ km: 1, m: 25 }, 'km'), 1.025);
    assert.deepEqual(Object.assign({}, M.fromDecimal(1.025, 'km')), { km: 1, m: 25, totalM: 1025 });
    assert.equal(M.toDecimal({ l: 2, ml: 50 }, 'l'), 2.05);
    assert.deepEqual(Object.assign({}, M.fromDecimal(2.05, 'l')), { l: 2, ml: 50, totalMl: 2050 });
    assert.equal(M.position(0, 3), 0);
    assert.equal(M.position(1.5, 3), 0.5);
    assert.equal(M.position(3, 3), 1);
    assert.equal(M.position(4, 3), 1);
  });

  it('mounts with real ctx shape, unique data-role >= 44px, and completes all 3 tasks', () => {
    const { document, widget } = boot();
    const host = document.createElement('div');
    const doneTasks = [];
    const ctx = {
      lessonId: ID,
      props: {},
      done: (id) => doneTasks.push(id),
      grade: 5,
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
        assert.ok(b.style.cssText.includes('min-height:44px'), `button ${r} >= 44px`);
      }
    };

    checkButtons();
    /* Task 1: p0 = 2 m 6 cm -> digits [2, 0, 6] */
    host.querySelector('[data-role="col-inc-0"]').click();
    host.querySelector('[data-role="col-inc-0"]').click();
    host.querySelector('[data-role="col-zero-1"]').click();
    for (let k = 0; k < 6; k++) host.querySelector('[data-role="col-inc-2"]').click();
    host.querySelector('[data-role="check-btn"]').click();
    assert.ok(doneTasks.includes('t-forward'), 'should complete t-forward');

    /* Task 2: p4 = reverse 1,8 m -> digits [1, 8, 0] */
    host.querySelector('[data-role="prob-4"]').click();
    checkButtons();
    host.querySelector('[data-role="col-inc-0"]').click();
    for (let k = 0; k < 8; k++) host.querySelector('[data-role="col-inc-1"]').click();
    host.querySelector('[data-role="col-zero-2"]').click();
    host.querySelector('[data-role="check-btn"]').click();
    assert.ok(!doneTasks.includes('t-reverse'), 'the columns alone are not enough');
    host.querySelector('[data-role="small-8"]').click();
    assert.ok(!doneTasks.includes('t-reverse'));
    host.querySelector('[data-role="small-80"]').click();
    assert.ok(doneTasks.includes('t-reverse'), 'should complete t-reverse');

    /* Task 3: predict tab */
    host.querySelector('[data-role="tab-predict"]').click();
    checkButtons();
    host.querySelector('[data-role="pred-b"]').click();
    host.querySelector('[data-role="pred-reveal"]').click();
    assert.ok(doneTasks.includes('t-predict'), 'should complete t-predict');
  });
});

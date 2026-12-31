'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm4-even-odd';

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
  delete KL.widgets['m4-even-odd/pairs'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return { document, KL, widget: KL.widgets['m4-even-odd/pairs'] };
}

describe('m4-even-odd', () => {
  it('registers widget and pure model with isEven, pairs, sumParity', () => {
    const { widget } = boot();
    const M = widget.model;
    assert.equal(typeof widget, 'function');
    assert.ok(M);
    assert.equal(typeof M.isEven, 'function');
    assert.equal(typeof M.pairs, 'function');
    assert.equal(typeof M.sumParity, 'function');
  });

  it('tests isEven and pairs for 0..200 and sumParity for all pairs 1..19', () => {
    const { widget } = boot();
    const M = widget.model;
    for (let n = 0; n <= 200; n++) {
      assert.equal(M.isEven(n), n % 2 === 0);
      const p = M.pairs(n);
      assert.equal(p.pairs * 2 + p.left, n);
      assert.equal(p.left, n % 2);
    }
    for (let a = 1; a <= 19; a++) {
      for (let b = 1; b <= 19; b++) {
        const expected = (a + b) % 2 === 0 ? 'even' : 'odd';
        assert.equal(M.sumParity([a, b]), expected);
      }
    }
    /* 3 odd numbers always sum to odd */
    assert.equal(M.sumParity([3, 5, 7]), 'odd');
    assert.equal(M.sumParity([1, 9, 13]), 'odd');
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
        assert.ok(b.style.cssText.includes('min-height:44px'), `button ${r} >= 44px`);
      }
    };

    checkButtons();
    /* Default is countA=5, countB=4 -> make countB=5 (odd) then pair & merge */
    host.querySelector('[data-role="merge-btn"]').click();
    assert.ok(!doneTasks.includes('t-merge'), 'only one odd basket is not enough');
    host.querySelector('[data-role="b-inc"]').click();
    host.querySelector('[data-role="pair-btn"]').click();
    host.querySelector('[data-role="merge-btn"]').click();
    assert.ok(doneTasks.includes('t-merge'), 'should complete t-merge');

    /* Task 2: street sorting (327 odd, 14 even, 806 even, 1045 odd, 2530 even) */
    host.querySelector('[data-role="tab-street"]').click();
    checkButtons();
    host.querySelector('[data-role="house-0-odd"]').click();
    host.querySelector('[data-role="house-1-even"]').click();
    host.querySelector('[data-role="house-2-even"]').click();
    host.querySelector('[data-role="house-3-odd"]').click();
    host.querySelector('[data-role="house-4-even"]').click();
    host.querySelector('[data-role="street-check"]').click();
    assert.ok(doneTasks.includes('t-street'), 'should complete t-street');

    /* Task 3: predict 3 odd numbers */
    host.querySelector('[data-role="tab-predict"]').click();
    checkButtons();
    host.querySelector('[data-role="pred-odd"]').click();
    host.querySelector('[data-role="pred-reveal"]').click();
    assert.ok(doneTasks.includes('t-predict'), 'should complete t-predict');
  });
});

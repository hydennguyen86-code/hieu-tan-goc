'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm4-compare-fractions';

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
  delete KL.widgets['m4-compare-fractions/bars'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return { document, KL, widget: KL.widgets['m4-compare-fractions/bars'] };
}

describe('m4-compare-fractions', () => {
  it('registers widget and pure model with equal, split, compare, simplify', () => {
    const { widget } = boot();
    assert.equal(typeof widget, 'function');
    assert.ok(widget.model);
    assert.equal(typeof widget.model.equal, 'function');
    assert.equal(typeof widget.model.split, 'function');
    assert.equal(typeof widget.model.compare, 'function');
    assert.equal(typeof widget.model.simplify, 'function');
  });

  it('tests equal, split, compare, simplify across all pairs with denominators 2..12', () => {
    const { widget } = boot();
    const { equal, split, compare, simplify } = widget.model;

    const fracs = [];
    for (let d = 2; d <= 12; d++) {
      for (let n = 1; n <= d; n++) {
        fracs.push([n, d]);
        for (const k of [2, 3, 4]) {
          const sp = Array.from(split([n, d], k));
          assert.deepEqual(sp, [n * k, d * k]);
          assert.equal(equal([n, d], sp), true);
          assert.equal(compare([n, d], sp), 0);
        }
        const sim = Array.from(simplify([n, d]));
        assert.equal(equal([n, d], sim), true);
        assert.ok(sim[1] <= d);
      }
    }

    for (let i = 0; i < fracs.length; i++) {
      for (let j = 0; j < fracs.length; j++) {
        const a = fracs[i], b = fracs[j];
        const diff = a[0] * b[1] - b[0] * a[1];
        const exp = diff < 0 ? -1 : (diff > 0 ? 1 : 0);
        assert.equal(compare(a, b), exp);
        assert.equal(equal(a, b), exp === 0);
      }
    }

    assert.deepEqual(Array.from(simplify([16, 20])), [4, 5]);
    assert.deepEqual(Array.from(simplify([12, 18])), [2, 3]);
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

    /* Task 1: split 2/3 into 2 distinct equivalent fractions */
    checkButtons();
    const shade = (k, n) => {
      host.querySelector(`[data-role="split-${k}"]`).click();
      for (let i = 0; i < n; i++) host.querySelector('[data-role="shade-inc"]').click();
      host.querySelector('[data-role="shade-check"]').click();
    };
    shade(2, 4);
    shade(2, 4);
    assert.ok(!doneTasks.includes('t-equiv'), 'the same cut twice counts once');
    shade(3, 5);
    assert.ok(!doneTasks.includes('t-equiv'), '5/9 is not 2/3');
    shade(3, 6);
    assert.ok(doneTasks.includes('t-equiv'));

    /* Task 2: compare both pairs after matching denominators */
    host.querySelector('[data-role="tab-compare"]').click();
    checkButtons();
    // Pair 1: 2/3 vs 5/6 -> split top x2 -> 4/6 vs 5/6 -> bottom is larger
    host.querySelector('[data-role="sa-2"]').click();
    host.querySelector('[data-role="pick-bot"]').click();
    host.querySelector('[data-role="cmp-check"]').click();
    assert.ok(!doneTasks.includes('t-compare'));

    // Pair 2: 3/4 vs 2/3 -> split top x3 (9/12), bottom x4 (8/12) -> top is larger
    host.querySelector('[data-role="pair-1"]').click();
    host.querySelector('[data-role="sa-3"]').click();
    host.querySelector('[data-role="sb-4"]').click();
    host.querySelector('[data-role="pick-top"]').click();
    host.querySelector('[data-role="cmp-check"]').click();
    assert.ok(doneTasks.includes('t-compare'));

    /* Task 3: predict 3/4 vs 5/6 (even wrong guess completes on reveal, buttons lock after reveal) */
    host.querySelector('[data-role="tab-predict"]').click();
    checkButtons();
    host.querySelector('[data-role="pred-reveal"]').click();
    assert.ok(!doneTasks.includes('t-predict'));
    host.querySelector('[data-role="pred-a"]').click();
    host.querySelector('[data-role="pred-reveal"]').click();
    assert.ok(doneTasks.includes('t-predict'));
    assert.equal(host.querySelector('[data-role="pred-a"]').getAttribute('disabled'), 'disabled');
  });
});

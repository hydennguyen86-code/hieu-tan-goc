'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm5-round-decimals';

function makeDoc() {
  function El(tag) {
    this.tag = tag;
    this.attrs = {};
    this.children = [];
    this.className = '';
    this.own = '';
    this.html = '';
    this.parentNode = null;
    this.disabled = false;
    this.style = { cssText: '', color: '', minHeight: '' };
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
      if (k === 'disabled') this.disabled = true;
    },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener(ev, fn) {
      this._listeners[ev] = this._listeners[ev] || [];
      this._listeners[ev].push(fn);
    },
    click() {
      if (this.disabled) return;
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
  delete KL.widgets['m5-round-decimals/zoom'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return { document, KL, widget: KL.widgets['m5-round-decimals/zoom'] };
}

describe('m5-round-decimals', () => {
  it('registers widget and pure integer-thousandths model', () => {
    const { widget } = boot();
    assert.equal(typeof widget, 'function');
    assert.ok(widget.model);
    assert.equal(typeof widget.model.round, 'function');
    assert.equal(typeof widget.model.chain, 'function');
    assert.equal(typeof widget.model.candidates, 'function');
  });

  it('tests round, chain, and candidates across all 10,000 numbers from 0.000 to 9.999', () => {
    const { widget } = boot();
    const { round, chain, candidates } = widget.model;

    for (let n = 0; n <= 9999; n++) {
      /* Exact integer expectation for places = 0, 1, 2 */
      const r0 = Math.floor((n + 500) / 1000);
      assert.equal(round(n, 0), String(r0));

      const r1t = Math.floor((n + 50) / 100);
      const exp1 = Math.floor(r1t / 10) + '.' + (r1t % 10);
      assert.equal(round(n, 1), exp1);

      const r2h = Math.floor((n + 5) / 10);
      const exp2 = Math.floor(r2h / 100) + '.' + String(r2h % 100).padStart(2, '0');
      assert.equal(round(n, 2), exp2);

      /* Chained rounding expectation */
      const c2 = Math.floor((n + 5) / 10) * 10;
      const c1 = Math.floor((c2 + 50) / 100) * 100;
      const c0 = Math.floor((c1 + 500) / 1000);
      assert.equal(chain(n), String(c0));
    }

    /* Key edge cases */
    assert.equal(round('7,96', 1), '8.0');
    assert.equal(round('2,449', 0), '2');
    assert.equal(chain('2,449'), '3');
    assert.equal(round('1,448', 0), '1');
    assert.equal(chain('1,448'), '2');

    const cands = Array.from(candidates('6.4', 1));
    assert.equal(cands.length, 10);
    assert.equal(cands[0], '6.35');
    assert.equal(cands[cands.length - 1], '6.44');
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
        assert.equal(b.style.minHeight, '44px', `button ${r} >= 44px`);
      }
    };

    /* Task 1: Flag 5.368 at all 3 levels (5, 5.4, 5.37) */
    checkButtons();
    // Level 0: 5.368 -> 5 (low)
    host.querySelector('[data-role="flag-low"]').click();
    host.querySelector('[data-role="check-zoom"]').click();
    assert.ok(!doneTasks.includes('t-zoom'));
    // Level 1: 5.368 -> 5.4 (high)
    host.querySelector('[data-role="level-1"]').click();
    host.querySelector('[data-role="flag-high"]').click();
    host.querySelector('[data-role="check-zoom"]').click();
    assert.ok(!doneTasks.includes('t-zoom'));
    // Level 2: 5.368 -> 5.37 (high)
    host.querySelector('[data-role="level-2"]').click();
    host.querySelector('[data-role="flag-high"]').click();
    host.querySelector('[data-role="check-zoom"]').click();
    assert.ok(doneTasks.includes('t-zoom'));

    /* Task 2: Save 3 numbers rounding to 6.4 (below and above 6.40) */
    host.querySelector('[data-role="tab-find"]').click();
    checkButtons();
    // Starts at 6.32 -> +0.05 = 6.37 (below 6.40)
    host.querySelector('[data-role="step-p5"]').click();
    host.querySelector('[data-role="save-cand"]').click();
    // +0.01 = 6.38
    host.querySelector('[data-role="step-p1"]').click();
    host.querySelector('[data-role="save-cand"]').click();
    assert.ok(!doneTasks.includes('t-find'), 'need one number above 6.40');
    // +0.05 = 6.43 (above 6.40)
    host.querySelector('[data-role="step-p5"]').click();
    host.querySelector('[data-role="save-cand"]').click();
    assert.ok(doneTasks.includes('t-find'));

    /* Task 3: Predict direct vs chained rounding (wrong guess still completes; locks after reveal) */
    host.querySelector('[data-role="tab-predict"]').click();
    checkButtons();
    host.querySelector('[data-role="pred-reveal"]').click();
    assert.ok(!doneTasks.includes('t-predict'));
    host.querySelector('[data-role="pred-always"]').click();
    host.querySelector('[data-role="pred-reveal"]').click();
    assert.ok(doneTasks.includes('t-predict'));
    assert.equal(host.querySelector('[data-role="pred-always"]').disabled, true);
    assert.equal(host.querySelector('[data-role="pred-depends"]').disabled, true);
  });
});

'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 's5-life-cycles';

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

function permutations(arr) {
  if (arr.length <= 1) return [arr.slice()];
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = arr.slice(0, i).concat(arr.slice(i + 1));
    for (const p of permutations(rest)) out.push([arr[i]].concat(p));
  }
  return out;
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
  delete KL.widgets['s5-life-cycles/wheel'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return { document, KL, widget: KL.widgets['s5-life-cycles/wheel'] };
}

describe('s5-life-cycles', () => {
  it('registers widget and pure model with isCycle and next', () => {
    const { widget } = boot();
    assert.equal(typeof widget, 'function');
    assert.ok(widget.model);
    assert.equal(typeof widget.model.isCycle, 'function');
    assert.equal(typeof widget.model.next, 'function');
  });

  it('tests all 24 permutations for each of the 3 species in isCycle and next', () => {
    const { widget } = boot();
    const { CYCLES, isCycle, next, wrongLinks } = widget.model;
    const speciesList = ['butterfly', 'frog', 'bean'];

    for (const sp of speciesList) {
      const seq = Array.from(CYCLES[sp]);
      assert.equal(seq.length, 4);

      /* next() wraps around cleanly */
      for (let i = 0; i < 4; i++) {
        assert.equal(next(sp, seq[i]), seq[(i + 1) % 4]);
      }
      assert.equal(next(sp, 'unknown'), null);
      assert.equal(next('unknown', seq[0]), null);

      /* Test all 4! = 24 permutations: exactly 4 cyclic rotations must be true */
      const perms = permutations(seq);
      assert.equal(perms.length, 24);
      let trueCount = 0;
      for (const perm of perms) {
        const expected =
          [0, 1, 2, 3].some(rot =>
            perm.every((st, idx) => st === seq[(rot + idx) % 4])
          );
        const actual = isCycle(sp, perm);
        assert.equal(actual, expected, `isCycle(${sp}, ${perm.join(',')})`);
        if (actual) {
          trueCount++;
          assert.equal(wrongLinks(sp, perm), 0);
        } else {
          assert.ok(wrongLinks(sp, perm) > 0);
        }
      }
      assert.equal(trueCount, 4);

      /* Reversed cycle must be false */
      assert.equal(isCycle(sp, seq.slice().reverse()), false);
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

    /* Task 1: Complete 2 species starting from rotated slot */
    checkButtons();
    // Butterfly rotated by 1 slot: caterpillar -> chrysalis -> butterfly -> egg
    host.querySelector('[data-role="card-caterpillar"]').click();
    host.querySelector('[data-role="slot-0"]').click();
    host.querySelector('[data-role="card-chrysalis"]').click();
    host.querySelector('[data-role="slot-1"]').click();
    host.querySelector('[data-role="card-butterfly"]').click();
    host.querySelector('[data-role="slot-2"]').click();
    host.querySelector('[data-role="card-egg"]').click();
    host.querySelector('[data-role="slot-3"]').click();
    host.querySelector('[data-role="check-wheel"]').click();
    assert.ok(!doneTasks.includes('t-cycles'), 'need 2 species for t-cycles');

    // Frog starting from slot 2
    host.querySelector('[data-role="species-frog"]').click();
    host.querySelector('[data-role="card-egg"]').click();
    host.querySelector('[data-role="slot-2"]').click();
    host.querySelector('[data-role="card-tadpole"]').click();
    host.querySelector('[data-role="slot-3"]').click();
    host.querySelector('[data-role="card-froglet"]').click();
    host.querySelector('[data-role="slot-0"]').click();
    host.querySelector('[data-role="card-frog"]').click();
    host.querySelector('[data-role="slot-1"]').click();
    host.querySelector('[data-role="check-wheel"]').click();
    assert.ok(doneTasks.includes('t-cycles'));

    /* Task 2: Sort all 5 shuffled young-animal cards */
    host.querySelector('[data-role="tab-young"]').click();
    checkButtons();
    host.querySelector('[data-role="young-tadpole-diff"]').click();
    host.querySelector('[data-role="young-chick-same"]').click();
    host.querySelector('[data-role="young-caterpillar-diff"]').click();
    host.querySelector('[data-role="young-nymph-same"]').click();
    host.querySelector('[data-role="young-wriggler-diff"]').click();
    host.querySelector('[data-role="check-young"]').click();
    assert.ok(doneTasks.includes('t-young'));

    /* Task 3: Predict covered water jar (wrong guess still completes; locks after reveal) */
    host.querySelector('[data-role="tab-predict"]').click();
    checkButtons();
    host.querySelector('[data-role="pred-reveal"]').click();
    assert.ok(!doneTasks.includes('t-predict'));
    host.querySelector('[data-role="pred-stay"]').click();
    host.querySelector('[data-role="pred-reveal"]').click();
    assert.ok(doneTasks.includes('t-predict'));
    assert.equal(host.querySelector('[data-role="pred-stay"]').disabled, true);
    assert.equal(host.querySelector('[data-role="pred-fly"]').disabled, true);
  });
});

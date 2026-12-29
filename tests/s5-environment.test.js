'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 's5-environment';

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
  delete KL.widgets['s5-environment/valley'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return { document, KL, widget: KL.widgets['s5-environment/valley'] };
}

describe('s5-environment', () => {
  it('registers widget and pure model with run(state) and cause(before, after)', () => {
    const { widget } = boot();
    const M = widget.model;
    assert.equal(typeof widget, 'function');
    assert.ok(M);
    assert.equal(typeof M.run, 'function');
    assert.equal(typeof M.cause, 'function');
  });

  it('tests all 16 combinations of the 4 valley toggles and cause() transitions', () => {
    const { widget } = boot();
    const M = widget.model;
    const forests = ['keep', 'cut'];
    const factories = ['filter', 'dump'];
    const litters = ['collect', 'stream'];
    const ferts = ['balanced', 'excess'];

    let count = 0;
    const validWater = new Set(['clean', 'littered', 'muddy', 'algae', 'polluted']);
    const validSoil = new Set(['held', 'washed']);
    const validFish = new Set(['healthy', 'stressed', 'gone']);
    const validLitter = new Set(['clean', 'downstream']);

    for (const forest of forests) {
      for (const factory of factories) {
        for (const litter of litters) {
          for (const fertilizer of ferts) {
            const st = { forest, factory, litter, fertilizer };
            const out = M.run(st);
            count++;
            assert.ok(validWater.has(out.water), `water valid for ${JSON.stringify(st)}`);
            assert.ok(validSoil.has(out.soil), `soil valid for ${JSON.stringify(st)}`);
            assert.ok(validFish.has(out.fish), `fish valid for ${JSON.stringify(st)}`);
            assert.ok(validLitter.has(out.litter), `litter valid for ${JSON.stringify(st)}`);
            assert.equal(out.soil, forest === 'cut' ? 'washed' : 'held');
            assert.equal(out.litter, litter === 'stream' ? 'downstream' : 'clean');
            if (factory === 'dump') {
              assert.equal(out.water, 'polluted');
              assert.equal(out.fish, 'gone');
            }
          }
        }
      }
    }
    assert.equal(count, 16, 'must test all 16 states');

    /* Verify cause() detects single-variable improvement */
    const muddy = { forest: 'cut', factory: 'filter', litter: 'collect', fertilizer: 'balanced' };
    const clean = { forest: 'keep', factory: 'filter', litter: 'collect', fertilizer: 'balanced' };
    const diff = M.cause(muddy, clean);
    assert.deepEqual(Array.from(diff.changed), ['forest']);
    assert.ok(diff.improved.includes('water'));
    assert.ok(diff.improved.includes('soil'));
    assert.ok(diff.improved.includes('fish'));
    assert.deepEqual(Array.from(diff.worsened), []);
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
    /* Task 1: explore rain */
    host.querySelector('[data-role="run-rain"]').click();
    host.querySelector('[data-role="run-rain"]').click();
    assert.ok(!doneTasks.includes('t-rain'), 'the same valley twice is not a comparison');
    host.querySelector('[data-role="exp-factory-bad"]').click();
    host.querySelector('[data-role="run-rain"]').click();
    assert.ok(doneTasks.includes('t-rain'), 'should complete t-rain');

    /* Task 2: detective find single cause (forest) */
    host.querySelector('[data-role="tab-detective"]').click();
    checkButtons();
    for (const r of ['det-litter-good', 'det-rain']) host.querySelector(`[data-role="${r}"]`).click();
    assert.ok(!doneTasks.includes('t-detective'), 'less litter does not stop the mud');
    host.querySelector('[data-role="det-litter-bad"]').click();
    host.querySelector('[data-role="det-forest-good"]').click();
    host.querySelector('[data-role="det-rain"]').click();
    assert.ok(doneTasks.includes('t-detective'), 'should complete t-detective');

    /* Task 3: predict upstream litter */
    host.querySelector('[data-role="tab-predict"]').click();
    checkButtons();
    host.querySelector('[data-role="pred-down"]').click();
    host.querySelector('[data-role="pred-reveal"]').click();
    assert.ok(doneTasks.includes('t-predict'), 'should complete t-predict');
  });
});

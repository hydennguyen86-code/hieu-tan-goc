'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 's5-fuels';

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
  delete KL.widgets['s5-fuels/kitchen'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return { document, KL, widget: KL.widgets['s5-fuels/kitchen'] };
}

describe('s5-fuels', () => {
  it('registers widget and pure model with boil and stateOf', () => {
    const { widget } = boot();
    assert.equal(typeof widget, 'function');
    assert.ok(widget.model);
    assert.equal(typeof widget.model.boil, 'function');
    assert.equal(typeof widget.model.stateOf, 'function');
  });

  it('tests all 8 states of boil and verifies lid-on saves fuel and closed window refuses', () => {
    const { widget } = boot();
    const { boil, stateOf, CARDS } = widget.model;
    const flames = ['fit', 'wide'];
    const lids = ['on', 'off'];
    const wins = ['open', 'closed'];

    let statesChecked = 0;
    for (const flame of flames) {
      for (const lid of lids) {
        for (const win of wins) {
          statesChecked++;
          const r = boil({ flame, lid, window: win });
          if (win === 'closed') {
            assert.equal(r.ok, false);
          } else {
            assert.equal(r.ok, true);
            assert.ok(r.minutes > 0 && r.fuel > 0);
          }
        }
      }
    }
    assert.equal(statesChecked, 8);

    for (const flame of flames) {
      const onRes = boil({ flame, lid: 'on', window: 'open' });
      const offRes = boil({ flame, lid: 'off', window: 'open' });
      assert.ok(onRes.fuel < offRes.fuel);
      assert.ok(onRes.minutes < offRes.minutes);
    }

    assert.equal(CARDS.length, 6);
    assert.equal(stateOf('cui'), 'solid');
    assert.equal(stateOf('Than đá'), 'solid');
    assert.equal(stateOf('xang'), 'liquid');
    assert.equal(stateOf('Dầu hoả'), 'liquid');
    assert.equal(stateOf('khi-ga'), 'gas');
    assert.equal(stateOf('Biogas'), 'gas');
    assert.equal(stateOf('other'), null);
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
    /* Closed window refuses to boil and does not complete t-save */
    host.querySelector('[data-role="win-closed"]').click();
    host.querySelector('[data-role="boil-btn"]').click();
    assert.ok(!doneTasks.includes('t-save'));

    /* The best way needs another way to compare with */
    host.querySelector('[data-role="win-open"]').click();
    host.querySelector('[data-role="flame-fit"]').click();
    host.querySelector('[data-role="lid-on"]').click();
    host.querySelector('[data-role="boil-btn"]').click();
    assert.ok(!doneTasks.includes('t-save'), 'one way alone is no comparison');
    host.querySelector('[data-role="lid-off"]').click();
    host.querySelector('[data-role="boil-btn"]').click();
    host.querySelector('[data-role="lid-on"]').click();
    host.querySelector('[data-role="boil-btn"]').click();
    assert.ok(doneTasks.includes('t-save'));

    /* Sort tab */
    host.querySelector('[data-role="tab-sort"]').click();
    checkButtons();
    host.querySelector('[data-role="sort-cui-gas"]').click();
    host.querySelector('[data-role="check-sort"]').click();
    assert.ok(!doneTasks.includes('t-sort'));

    host.querySelector('[data-role="sort-cui-solid"]').click();
    host.querySelector('[data-role="sort-than-da-solid"]').click();
    host.querySelector('[data-role="sort-xang-liquid"]').click();
    host.querySelector('[data-role="sort-dau-hoa-liquid"]').click();
    host.querySelector('[data-role="sort-khi-ga-gas"]').click();
    host.querySelector('[data-role="sort-biogas-gas"]').click();
    host.querySelector('[data-role="check-sort"]').click();
    assert.ok(doneTasks.includes('t-sort'));

    /* Predict tab */
    host.querySelector('[data-role="tab-predict"]').click();
    checkButtons();
    host.querySelector('[data-role="pred-reveal"]').click();
    assert.ok(!doneTasks.includes('t-predict'));
    host.querySelector('[data-role="pred-a"]').click();
    host.querySelector('[data-role="pred-reveal"]').click();
    assert.ok(doneTasks.includes('t-predict'));
  });
});

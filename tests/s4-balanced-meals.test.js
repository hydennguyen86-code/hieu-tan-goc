'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 's4-balanced-meals';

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
  delete KL.widgets['s4-balanced-meals/week'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return { document, KL, widget: KL.widgets['s4-balanced-meals/week'] };
}

describe('s4-balanced-meals', () => {
  it('registers widget and pure model with > 20 valid 3-day menus', () => {
    const { widget } = boot();
    assert.equal(typeof widget, 'function');
    assert.ok(widget.model);
    const { FOODS, groups, mealOk, weekOk } = widget.model;

    assert.equal(FOODS.length, 14);
    assert.deepEqual(Array.from(groups('com')), ['carb']);
    assert.deepEqual(Array.from(groups('trung')), ['protein', 'fat']);
    assert.deepEqual(Array.from(groups('khoai')), ['carb', 'vit']);
    assert.deepEqual(Array.from(groups('unknown')), []);

    assert.equal(mealOk([]).ok, false);
    assert.equal(mealOk(['com', 'rau']).ok, false);
    assert.equal(mealOk(['com', 'ca', 'rau']).ok, true);
    assert.equal(mealOk(['khoai', 'lac']).ok, true);
    assert.equal(mealOk(['com', 'ca', 'rau', 'chuoi', 'cam']).ok, false);

    // Repeated dish on all 3 days fails
    const repFail = weekOk([
      ['com', 'ca', 'rau'],
      ['com', 'dau', 'lac', 'carot'],
      ['com', 'trung', 'bi']
    ]);
    assert.equal(repFail.ok, false);
    assert.equal(repFail.noDishOver2Days, false);
    assert.equal(repFail.unmetCount, 1);

    // Only animal protein fails
    const animalOnly = weekOk([
      ['com', 'ca', 'rau'],
      ['bun', 'trung', 'carot'],
      ['khoai', 'ca', 'bi']
    ]);
    assert.equal(animalOnly.ok, false);
    assert.equal(animalOnly.bothProteinSources, false);
    assert.equal(animalOnly.unmetCount, 1);

    // Prove > 20 valid 3-day menus exist
    const carbs = ['com', 'bun', 'khoai'];
    const animalPF = ['ca', 'trung'];
    const plantPF = ['lac'];
    const vegs = ['rau', 'carot', 'bi', 'chuoi', 'cam'];
    let validCount = 0;
    for (const c1 of carbs) {
      for (const c2 of carbs) {
        if (c1 === c2) continue;
        for (const a1 of animalPF) {
          for (const p1 of plantPF) {
            for (const v1 of vegs) {
              for (const v2 of vegs) {
                if (v1 === v2) continue;
                const menu = [
                  [c1, a1, v1],
                  [c2, p1, v2],
                  [c1, a1, v2]
                ];
                if (weekOk(menu).ok) validCount++;
              }
            }
          }
        }
      }
    }
    assert.ok(validCount > 20, `expected > 20 valid 3-day menus, got ${validCount}`);
  });

  it('mounts with real ctx shape, no pre-filled answer, unique data-role >= 44px, completes all 3 tasks, locks predict', () => {
    const { document, widget } = boot();
    const host = document.createElement('div');
    const doneIds = [];
    const ctx = {
      lessonId: ID,
      props: {},
      done: (id) => { if (!doneIds.includes(id)) doneIds.push(id); },
      grade: 4,
      lang: 'vi',
      onLang: () => {}
    };
    widget(host, ctx);

    const q = (role) => host.querySelector('[data-role="' + role + '"]');
    const checkButtons = () => {
      const btns = host.querySelectorAll('button');
      assert.ok(btns.length >= 4);
      const roles = new Set();
      for (const b of btns) {
        const r = b.getAttribute('data-role');
        assert.ok(r, 'button missing data-role');
        assert.ok(!roles.has(r), 'duplicate data-role: ' + r);
        roles.add(r);
        assert.ok((b.style.cssText || '').includes('min-height:44px'), 'button < 44px: ' + r);
      }
    };

    checkButtons();

    // No pre-filled default answer
    q('check-meal').click();
    assert.equal(doneIds.includes('t-meal'), false);
    assert.ok(q('status-msg'));

    // Inspector mode clears status and displays panel
    q('inspect-toggle').click();
    assert.equal(q('status-msg'), null);
    q('food-trung').click();
    assert.ok(q('inspect-panel'));
    q('inspect-toggle').click();

    // Task 1: complete 1 lunch
    q('food-com').click();
    q('food-ca').click();
    q('food-rau').click();
    q('check-meal').click();
    assert.equal(doneIds.includes('t-meal'), true);

    // Task 2: complete 3-day menu
    q('tab-week').click();
    assert.equal(q('status-msg'), null);
    checkButtons();
    q('day-1').click();
    q('food-bun').click();
    q('food-lac').click();
    q('food-carot').click();
    q('day-2').click();
    q('food-khoai').click();
    q('food-trung').click();
    q('food-dau').click();
    q('check-week').click();
    assert.equal(doneIds.includes('t-week'), true);

    // Task 3: predict locks after reveal
    q('tab-predict').click();
    assert.equal(q('status-msg'), null);
    checkButtons();
    q('pred-dau').click();
    q('pred-reveal').click();
    assert.equal(doneIds.includes('t-predict'), true);
    assert.equal(q('pred-dau').disabled, true);
    assert.equal(q('pred-trung').disabled, true);
    assert.equal(q('pred-suachua').disabled, true);
    assert.equal(q('pred-reveal').disabled, true);
  });
});

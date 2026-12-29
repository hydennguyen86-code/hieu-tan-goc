'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm4-area-units';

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
  env.run('js/speak.js');
  const origEl = KL.svg.el;
  KL.svg.el = function (tag, attrs, children) {
    if (children !== undefined && !Array.isArray(children)) {
      throw new TypeError('KL.svg.el: third argument must be an array');
    }
    return origEl.call(KL.svg, tag, attrs, children);
  };
  delete KL.widgets['m4-area-units/tiles'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return { document, KL, widget: KL.widgets['m4-area-units/tiles'], lesson: KL.lessons[ID] };
}

describe('m4-area-units', () => {
  it('registers widget and pure model with 4 units and >= 6 objects', () => {
    const { widget } = boot();
    const M = widget.model;
    assert.equal(typeof widget, 'function');
    assert.ok(M);
    assert.equal(M.UNITS.length, 4);
    assert.ok(M.OBJECTS.length >= 6);
    assert.equal(typeof M.convert, 'function');
    assert.equal(typeof M.fits, 'function');
  });

  it('converts forward and reverse accurately and returns null for non-integer results', () => {
    const { widget } = boot();
    const M = widget.model;
    assert.equal(M.convert(1, 'cm²', 'mm²'), 100);
    assert.equal(M.convert(4, 'dm²', 'cm²'), 400);
    assert.equal(M.convert(8, 'm²', 'dm²'), 800);
    assert.equal(M.convert(1, 'm²', 'cm²'), 10000);
    assert.equal(M.convert(700, 'mm²', 'cm²'), 7);
    assert.equal(M.convert(300, 'cm²', 'dm²'), 3);
    assert.equal(M.convert(500, 'dm²', 'm²'), 5);
    assert.equal(M.convert(250, 'cm²', 'dm²'), null);
    assert.equal(M.convert(50, 'mm²', 'cm²'), null);
    assert.equal(M.convert(5, 'km²', 'm²'), null);
  });

  it('accepts multiple fitting units where appropriate', () => {
    const { widget } = boot();
    const M = widget.model;
    assert.equal(M.fits('sesame', 'mm²'), true);
    assert.equal(M.fits('sesame', 'm²'), false);
    assert.equal(M.fits('notebook', 'cm²'), true);
    assert.equal(M.fits('notebook', 'dm²'), true);
    assert.equal(M.fits('desk', 'dm²'), true);
    assert.equal(M.fits('desk', 'm²'), false);
    assert.equal(M.misfit('desk', 'm²'), 1);
    assert.equal(M.misfit('desk', 'cm²'), -1);
    assert.equal(M.misfit('door', 'dm²'), 0);
    assert.equal(M.fits('floor', 'm²'), true);
    assert.equal(M.fits('floor', 'mm²'), false);
  });

  it('reads mm², cm², dm², m² cleanly in Vietnamese via KL.speak.textFor', () => {
    const { KL, lesson } = boot();
    assert.ok(lesson);
    const spokenNotes = lesson.terms.map((t) => KL.speak.textFor(t.note, 'vi')).join(' | ');
    assert.ok(spokenNotes.includes('mi-li-mét vuông'));
    assert.ok(spokenNotes.includes('đề-xi-mét vuông'));
    assert.ok(spokenNotes.includes('mét vuông'));
    const checks = lesson.steps.why.blocks.filter((b) => b.type === 'check');
    const c1Prompt = KL.speak.textFor(checks[0].question.prompt, 'vi');
    assert.ok(c1Prompt.includes('đề-xi-mét vuông'));
    assert.ok(c1Prompt.includes('xăng-ti-mét vuông'));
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
    host.querySelector('[data-role="tile-fill"]').click();
    checkButtons();
    const totalBtns = [0, 1, 2].map((i) => host.querySelector(`[data-role="total-${i}"]`));
    totalBtns.find((b) => b.textContent.trim() === '100').click();
    assert.ok(doneTasks.includes('t-tile'), 'should complete t-tile');

    host.querySelector('[data-role="mode-unit"]').click();
    checkButtons();
    const press = (...roles) => roles.forEach((r) => host.querySelector(`[data-role="${r}"]`).click());
    press('unit-0', 'unit-1', 'obj-2', 'unit-1', 'unit-2');
    assert.ok(!doneTasks.includes('t-unit'), 'two objects are not enough');
    press('obj-5', 'unit-3');
    assert.ok(doneTasks.includes('t-unit'), 'should complete t-unit');

    host.querySelector('[data-role="mode-predict"]').click();
    checkButtons();
    host.querySelector('[data-role="pred-bigger"]').click();
    assert.ok(doneTasks.includes('t-predict'), 'should complete t-predict');
  });
});

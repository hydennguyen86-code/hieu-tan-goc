/* s4-body-exchange.test.js — Unit tests for s4-body-exchange widget, model, safety & SVG counts. */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 's4-body-exchange';

function makeDoc() {
  function El(tag) {
    this.tag = tag;
    this.attrs = {};
    this.children = [];
    this.className = '';
    this.own = '';
    this.html = '';
    this.parentNode = null;
    this.style = { cssText: '' };
    this.onclick = null;
  }
  El.prototype = {
    get textContent() { return this.own + this.children.map(c => c.textContent).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get innerHTML() { return this.html; },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute(k, v) {
      this.attrs[k] = String(v);
      if (k === 'class') this.className = String(v);
    },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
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
      if (sel.startsWith('.')) return this.className.split(/\s+/).includes(sel.slice(1));
      const m = sel.match(/^\[([^=\]]+)="([^"]*)"\]$/);
      if (m) return this.getAttribute(m[1]) === m[2];
      return this.tag.toLowerCase() === sel.toLowerCase();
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
  delete KL.widgets['s4-body-exchange/arrows'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return {
    document,
    KL,
    widget: KL.widgets['s4-body-exchange/arrows'],
    lesson: JSON.parse(JSON.stringify(KL.lessons[ID]))
  };
}

describe('s4-body-exchange', () => {
  it('model FLOWS and check() cover all 4 organisms accurately', () => {
    const { widget } = boot();
    const { FLOWS, check } = widget.model;
    for (const id of ['cow', 'fish', 'plant-day', 'plant-night']) {
      assert.ok(FLOWS[id] && Array.isArray(FLOWS[id].in) && Array.isArray(FLOWS[id].out), id);
    }
    // Animals
    for (const a of ['cow', 'fish']) {
      assert.equal(check(a, 'o2', 'in'), true);
      assert.equal(check(a, 'water', 'in'), true);
      assert.equal(check(a, 'food', 'in'), true);
      assert.equal(check(a, 'co2', 'out'), true);
      assert.equal(check(a, 'waste', 'out'), true);
      assert.equal(check(a, 'light', 'none'), true);
      assert.equal(check(a, 'o2', 'out'), false);
    }
    // Plants: water accepted on both 'in' and 'out'; plant-night strictly o2 in, co2 out
    assert.equal(check('cow', 'water', 'out'), true);
    assert.ok(!widget.model.cardsFor('cow').some(t => t.id === 'minerals'));
    assert.equal(widget.model.cardsFor('plant-day').length, 7);
    assert.equal(check('plant-day', 'water', 'in'), true);
    assert.equal(check('plant-day', 'water', 'out'), true);
    assert.equal(check('plant-day', 'minerals', 'in'), true);
    assert.equal(check('plant-day', 'light', 'in'), true);
    assert.equal(check('plant-day', 'o2', 'out'), true);
    assert.equal(check('plant-day', 'food', 'none'), true);
    assert.equal(check('plant-day', 'waste', 'none'), true);

    assert.equal(check('plant-night', 'o2', 'in'), true);
    assert.equal(check('plant-night', 'o2', 'out'), false);
    assert.equal(check('plant-night', 'co2', 'out'), true);
    assert.equal(check('plant-night', 'co2', 'in'), false);
    assert.equal(check('plant-night', 'water', 'in'), true);
    assert.equal(check('plant-night', 'water', 'out'), true);
    assert.equal(check('plant-night', 'light', 'none'), true);
  });

  it('mounts with real ctx shape, unique data-role >= 44px, and completes all 3 tasks via ctx.done', () => {
    const { document, widget } = boot();
    const host = document.createElement('div');
    const done = [];
    const ctx = {
      lessonId: ID,
      props: {},
      done: id => done.push(id),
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

    // Place 3 cards on cow -> completes t-animal
    host.querySelector('[data-role="card-o2"]').onclick();
    host.querySelector('[data-role="place-in"]').onclick();
    host.querySelector('[data-role="card-water"]').onclick();
    host.querySelector('[data-role="place-in"]').onclick();
    host.querySelector('[data-role="card-co2"]').onclick();
    host.querySelector('[data-role="place-out"]').onclick();
    assert.deepEqual(done, []);
    assert.equal(host.querySelectorAll('.obj-arrow-in').length, 2);
    assert.equal(host.querySelectorAll('.obj-arrow-out').length, 2, 'water goes in and out');
    host.querySelector('[data-role="card-food"]').onclick();
    host.querySelector('[data-role="place-in"]').onclick();
    host.querySelector('[data-role="card-waste"]').onclick();
    host.querySelector('[data-role="place-out"]').onclick();
    assert.ok(done.includes('t-animal'));

    // Switch to plant-night and place 3 cards -> completes t-plant
    host.querySelector('[data-role="org-plant-night"]').onclick();
    host.querySelector('[data-role="card-o2"]').onclick();
    host.querySelector('[data-role="place-in"]').onclick();
    host.querySelector('[data-role="card-co2"]').onclick();
    host.querySelector('[data-role="place-out"]').onclick();
    host.querySelector('[data-role="card-light"]').onclick();
    host.querySelector('[data-role="place-none"]').onclick();
    host.querySelector('[data-role="card-water"]').onclick();
    host.querySelector('[data-role="place-in"]').onclick();
    host.querySelector('[data-role="card-minerals"]').onclick();
    host.querySelector('[data-role="place-in"]').onclick();
    assert.ok(done.includes('t-plant'));

    // Predict tab: wrong guess still completes t-predict after reveal
    host.querySelector('[data-role="tab-predict"]').onclick();
    checkButtons();
    host.querySelector('[data-role="pred-no"]').onclick();
    host.querySelector('[data-role="pred-reveal"]').onclick();
    assert.ok(done.includes('t-predict'));
    assert.equal(host.querySelectorAll('.obj-arrow-in').length, 1);
    assert.equal(host.querySelectorAll('.obj-arrow-out').length, 1);
  });

  it('has no forbidden out-of-grade terms and countable SVGs match expected counts', () => {
    const { lesson } = boot();
    const raw = JSON.stringify(lesson).toLowerCase();
    for (const bad of ['quang hợp', 'tế bào', 'trao đổi chất', 'chuyển hoá', 'chuyển hóa', 'atp']) {
      assert.equal(raw.includes(bad), false, `forbidden term: ${bad}`);
    }
    assert.equal((lesson.steps.hook.figure.svg.match(/class="obj-tomato"/g) || []).length, 3);
    assert.equal((lesson.steps.practice.questions[2].figure.svg.match(/class="obj-fish"/g) || []).length, 6);
    assert.equal((lesson.steps.apply.questions[0].figure.svg.match(/class="obj-flower"/g) || []).length, 2);
  });
});

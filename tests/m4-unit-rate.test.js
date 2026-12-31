/* m4-unit-rate.test.js — Unit tests for m4-unit-rate widget, model & lesson SVG. */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm4-unit-rate';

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
  delete KL.widgets['m4-unit-rate/bars'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return {
    document,
    KL,
    widget: KL.widgets['m4-unit-rate/bars'],
    lesson: JSON.parse(JSON.stringify(KL.lessons[ID]))
  };
}

describe('m4-unit-rate', () => {
  it('model has >= 5 problems (including 2 inverse) with exact integer divisions and round-trip checks', () => {
    const { widget } = boot();
    const { PROBLEMS, one, forMany, howMany } = widget.model;
    assert.ok(PROBLEMS.length >= 5);
    const inv = PROBLEMS.filter(p => p.kind === 'inverse');
    assert.ok(inv.length >= 2);
    for (const p of PROBLEMS) {
      const u = one(p.total, p.n);
      assert.equal(Number.isInteger(u), true);
      assert.equal(u * p.n, p.total);
      if (p.kind === 'forward') {
        const res = forMany(p.total, p.n, p.targetN);
        assert.equal(Number.isInteger(res), true);
        assert.equal(res / p.targetN, u);
      } else {
        const cnt = howMany(p.total, p.n, p.targetTotal);
        assert.equal(Number.isInteger(cnt), true);
        assert.equal(cnt * u, p.targetTotal);
      }
    }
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
    host.querySelector('[data-role="split-btn"]').onclick();
    checkButtons();
    const uBtn = host.querySelectorAll('button').find(b => (b.getAttribute('data-role') || '').startsWith('unit-') && b.querySelector('.vi').textContent === '120 g');
    assert.ok(uBtn, 'unit choice 120 g exists');
    uBtn.onclick();
    const press = (r) => host.querySelector(`[data-role="${r}"]`).onclick();
    const final840 = () => host.querySelectorAll('button').find(b => (b.getAttribute('data-role') || '').startsWith('final-') && b.querySelector('.vi').textContent === '840 g');
    final840().onclick();
    assert.deepEqual(done, [], 'the bar must have 7 parts first');
    for (let i = 0; i < 3; i++) press('part-plus');
    final840().onclick();
    assert.ok(done.includes('t-forward'));

    host.querySelector('[data-role="prob-3"]').onclick();
    host.querySelector('[data-role="split-btn"]').onclick();
    host.querySelectorAll('button').find(b => (b.getAttribute('data-role') || '').startsWith('unit-') && b.querySelector('.vi').textContent === '12 quả').onclick();
press('final-check');
    assert.ok(!done.includes('t-inverse'));
    for (let i = 0; i < 4; i++) press('part-plus');
    press('final-check');
    assert.ok(done.includes('t-inverse'));

    host.querySelector('[data-role="tab-predict"]').onclick();
    checkButtons();
    host.querySelector('[data-role="pred-8"]').onclick();
    host.querySelector('[data-role="pred-reveal"]').onclick();
    assert.ok(done.includes('t-predict'));
    assert.equal(host.querySelectorAll('.obj-bucket').length, 12);
  });

  it('lesson countable SVGs match expected counts', () => {
    const { lesson } = boot();
    assert.equal((lesson.steps.hook.figure.svg.match(/class="obj-box"/g) || []).length, 10);
    assert.equal((lesson.steps.why.blocks[2].question.figure.svg.match(/class="obj-box"/g) || []).length, 10);
    assert.equal((lesson.steps.practice.questions[0].figure.svg.match(/class="obj-box"/g) || []).length, 10);
  });
});

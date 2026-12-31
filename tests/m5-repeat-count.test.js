/* m5-repeat-count.test.js — Unit tests for m5-repeat-count widget, model & lesson SVG. */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm5-repeat-count';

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
  delete KL.widgets['m5-repeat-count/toss'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return {
    document,
    KL,
    widget: KL.widgets['m5-repeat-count/toss'],
    lesson: JSON.parse(JSON.stringify(KL.lessons[ID]))
  };
}

describe('m5-repeat-count', () => {
  it('model.toss respects injectable rnd for coin and 4-part spinner', () => {
    const { widget } = boot();
    const { toss } = widget.model;
    const seq = [0.1, 0.4, 0.6, 0.2, 0.9, 0.05, 0.3, 0.8, 0.24, 0.51];
    let i = 0;
    const rCoin = toss('coin', 10, () => seq[i++]);
    assert.equal(rCoin.total, 10);
    assert.equal(rCoin.hits, 6);
    i = 0;
    const rSpin = toss('spinner', 10, () => seq[i++]);
    assert.equal(rSpin.total, 10);
    assert.equal(rSpin.hits, 4);
  });

  it('makeChoices returns 3 unique ratios including exact hits/total', () => {
    const { widget } = boot();
    const { makeChoices } = widget.model;
    for (const [h, t] of [[0, 10], [5, 10], [7, 10], [10, 10], [13, 20]]) {
      const c = makeChoices(h, t);
      assert.equal(c.options.length, 3);
      assert.equal(new Set(c.options).size, 3);
      assert.ok(c.options.includes(`${h}/${t}`));
    }
  });

  it('renderMainSvg draws exact tally strokes and does not print numeric counts', () => {
    const { widget } = boot();
    const svg = widget.model.renderMainSvg('coin', 13, 20);
    assert.equal(svg.querySelector('.tally-hit').querySelectorAll('.obj-tally').length, 13);
    assert.equal(svg.querySelector('.tally-miss').querySelectorAll('.obj-tally').length, 7);
    assert.ok(!svg.textContent.includes('13'));
    assert.ok(!svg.textContent.includes('20'));
  });

  it('mounts with real ctx shape, unique data-role >= 44px, and completes tasks via ctx.done', () => {
    const { document, widget } = boot();
    const host = document.createElement('div');
    const done = [];
    const ctx = {
      lessonId: ID,
      props: {},
      done: id => done.push(id),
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
    host.querySelector('[data-role="toss-10"]').onclick();
    checkButtons();
    const tallyHit = host.querySelector('.tally-hit').querySelectorAll('.obj-tally').length;
    const expected = `${tallyHit}/10`;
    const choiceBtn = host.querySelectorAll('button').find(b => (b.getAttribute('data-role') || '').startsWith('choice-') && b.textContent === expected);
    assert.ok(choiceBtn, 'matching ratio button exists');
    choiceBtn.onclick();
    assert.ok(done.includes('t-coin'));

    host.querySelector('[data-role="tab-predict"]').onclick();
    checkButtons();
    host.querySelector('[data-role="pred-same"]').onclick();
    host.querySelector('[data-role="pred-reveal"]').onclick();
    assert.ok(done.includes('t-predict'), 'wrong guess still completes predict task after viewing');
    assert.equal(host.querySelectorAll('.obj-run').length, 6);
  });

  it('lesson countable SVGs match expected counts', () => {
    const { lesson } = boot();
    assert.equal((lesson.steps.hook.figure.svg.match(/class="obj-marble"/g) || []).length, 3);
    const c1Svg = lesson.steps.why.blocks[2].question.figure.svg;
    assert.equal((c1Svg.match(/class="obj-tally"/g) || []).length, 25);
    assert.equal((lesson.steps.practice.questions[1].figure.svg.match(/class="obj-coin"/g) || []).length, 5);
  });
});

/* m5-box-surface.test.js — Unit tests for m5-box-surface widget, model & lesson SVG. */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm5-box-surface';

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
  delete KL.widgets['m5-box-surface/wrap'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return {
    document,
    KL,
    widget: KL.widgets['m5-box-surface/wrap'],
    lesson: JSON.parse(JSON.stringify(KL.lessons[ID]))
  };
}

describe('m5-box-surface', () => {
  it('lateral and total match summing faces vs perimeter times height', () => {
    const { widget } = boot();
    const { faces, lateral, total } = widget.model;
    const cases = [[5, 3, 2], [6, 4, 2], [7, 3, 4], [6, 6, 6], [8, 5, 3], [9, 4, 2]];
    for (const [a, b, c] of cases) {
      const f = faces(a, b, c);
      assert.equal(f.length, 6);
      const sumSides = f.filter(x => x.id !== 'top' && x.id !== 'bot').reduce((s, x) => s + x.area, 0);
      const sumAll = f.reduce((s, x) => s + x.area, 0);
      assert.equal(lateral(a, b, c), sumSides, `lateral ${a}x${b}x${c}`);
      assert.equal(total(a, b, c), sumAll, `total ${a}x${b}x${c}`);
    }
  });

  it('has at least 5 problems covering all6, open5, and side4; check catches missing and extra faces', () => {
    const { widget } = boot();
    const { PROBLEMS, check } = widget.model;
    assert.ok(PROBLEMS.length >= 5);
    const modes = new Set(PROBLEMS.map(p => p.mode));
    assert.ok(modes.has('all6') && modes.has('open5') && modes.has('side4'));
    const open = PROBLEMS.find(p => p.mode === 'open5');
    assert.equal(check(open, open.required).ok, true);
    assert.equal(check(open, ['bot', 'front', 'back', 'left']).ok, false);
    assert.equal(check(open, [...open.required, 'top']).ok, false);
  });

  it('predict mode draws exact unit squares (24 for 2 cm cube, 96 for 4 cm cube)', () => {
    const { widget } = boot();
    const svg = widget.model.renderPredictSvg(true);
    const small = svg.querySelector('.net-small');
    const large = svg.querySelector('.net-large');
    assert.equal(small.querySelectorAll('.unit-sq').length, 24);
    assert.equal(large.querySelectorAll('.unit-sq').length, 96);
  });

  it('mounts widget with unique data-role buttons >= 44px and completes tasks', () => {
    const { document, widget } = boot();
    const host = document.createElement('div');
    const done = [];
    widget(host, { done: id => done.push(id) });
    const btns = host.querySelectorAll('button');
    const roles = new Set();
    for (const b of btns) {
      const r = b.getAttribute('data-role');
      assert.ok(r, 'every button needs data-role');
      assert.ok(!roles.has(r), `duplicate data-role ${r}`);
      roles.add(r);
      assert.ok(b.style.cssText.includes('min-height:44px'), `button ${r} height >= 44px`);
    }
    for (const g of host.querySelectorAll('.obj-face')) g.onclick();
    host.querySelector('[data-role="check-btn"]').onclick();
    assert.ok(done.includes('t-wrap-all'));
  });

  it('tells how much paper each task needs, and never prints the number of faces on the buttons', () => {
    const { widget } = boot();
    const { PROBLEMS, paper, faces } = widget.model;
    for (const p of PROBLEMS) {
      const sum = faces(p.a, p.b, p.c).filter((f) => p.required.includes(f.id)).reduce((s, f) => s + f.area, 0);
      assert.equal(paper(p).area, sum, p.id);
      assert.ok(paper(p).vi.includes(sum + ' cm²'), p.id);
      assert.doesNotMatch(p.name.vi + p.short.vi + p.name.en + p.short.en, /\d/, p.id);
    }
  });

  it('a wrong guess still finishes the prediction task, but only after looking', () => {
    const { document, widget } = boot();
    const host = document.createElement('div');
    const done = [];
    widget(host, { done: id => done.push(id) });
    const press = (r) => host.querySelector('[data-role="' + r + '"]').onclick();
    press('tab-predict'); press('pred-reveal');
    assert.ok(!done.includes('t-predict'));
    press('pred-2');
    assert.ok(!done.includes('t-predict'));
    press('pred-reveal');
    assert.ok(done.includes('t-predict'));
  });

  it('the six cards in the find-error question have exactly one wrong card', () => {
    const { lesson } = boot();
    const svg = lesson.steps.practice.questions.find((x) => x.id === 'm5bs-p2').figure.svg;
    const n = (t) => svg.split('>' + t + '<').length - 1;
    assert.deepEqual([n('6 × 4'), n('6 × 3'), n('4 × 3')], [2, 3, 1]);
  });

  it('lesson countable SVG faces match expected counts', () => {
    const { lesson } = boot();
    const hookFaces = (lesson.steps.hook.figure.svg.match(/class="obj-face"/g) || []).length;
    assert.equal(hookFaces, 3);
    const chainItems = lesson.steps.why.blocks[0].items;
    assert.equal((chainItems[0].svg.match(/class="obj-face"/g) || []).length, 6);
    assert.equal((chainItems[1].svg.match(/class="obj-face"/g) || []).length, 4);
    assert.equal((chainItems[3].svg.match(/class="obj-face"/g) || []).length, 6);
  });
});

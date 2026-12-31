/* s5-animal-young.test.js — Unit tests for s5-animal-young widget, model & lesson SVG. */
'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 's5-animal-young';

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
  delete KL.widgets['s5-animal-young/nursery'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return {
    document,
    KL,
    widget: KL.widgets['s5-animal-young/nursery'],
    lesson: JSON.parse(JSON.stringify(KL.lessons[ID]))
  };
}

describe('s5-animal-young', () => {
  it('has at least 8 animals including dolphin, bat, turtle, penguin; clues do not leak answer; non-alternating', () => {
    const { widget } = boot();
    const { ANIMALS, check } = widget.model;
    assert.ok(ANIMALS.length >= 8);
    const ids = new Set(ANIMALS.map(a => a.id));
    for (const req of ['dolphin', 'bat', 'turtle', 'penguin']) {
      assert.ok(ids.has(req), `missing ${req}`);
    }
    assert.equal(check('dolphin', 'live'), true);
    assert.equal(check('bat', 'live'), true);
    assert.equal(check('turtle', 'egg'), true);
    assert.equal(check('penguin', 'egg'), true);
    assert.equal(check('dolphin', 'egg'), false);
    for (const a of ANIMALS) {
      assert.ok(!/đẻ trứng|đẻ con/i.test(a.clueVi), `clueVi leaks on ${a.id}`);
      assert.ok(!/lays? eggs|live birth/i.test(a.clueEn), `clueEn leaks on ${a.id}`);
    }
    const allAlt = ANIMALS.every((a, i) => i === 0 || a.kind !== ANIMALS[i - 1].kind);
    assert.equal(allAlt, false, 'animal order should not strictly alternate');
  });

  it('hatch model only hatches fertilised eggs at day 21', () => {
    const { widget } = boot();
    const { hatch } = widget.model;
    assert.equal(hatch(true, 0).hatched, false);
    assert.equal(hatch(true, 14).hatched, false);
    assert.equal(hatch(true, 21).hatched, true);
    assert.equal(hatch(false, 21).hatched, false);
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
      assert.ok(r, 'button needs data-role');
      assert.ok(!roles.has(r), `duplicate data-role ${r}`);
      roles.add(r);
      assert.ok(b.style.cssText.includes('min-height:44px'), `button ${r} height >= 44px`);
    }
    host.querySelector('[data-role="animal-dolphin"]').onclick();
    host.querySelector('[data-role="pick-live"]').onclick();
    host.querySelector('[data-role="animal-turtle"]').onclick();
    host.querySelector('[data-role="pick-egg"]').onclick();
    host.querySelector('[data-role="animal-penguin"]').onclick();
    host.querySelector('[data-role="pick-egg"]').onclick();
    host.querySelector('[data-role="animal-bat"]').onclick();
    host.querySelector('[data-role="pick-live"]').onclick();
    assert.ok(done.includes('t-sort-4'));
    assert.ok(done.includes('t-tricky-4'));
  });

  it('a wrong guess still finishes the prediction task, but only after watching', () => {
    const { document, widget } = boot();
    const host = document.createElement('div');
    const done = [];
    widget(host, { done: id => done.push(id) });
    const press = (r) => host.querySelector('[data-role="' + r + '"]').onclick();
    press('tab-predict'); press('pred-both');
    assert.ok(!done.includes('t-predict'));
    press('pred-reveal');
    assert.ok(done.includes('t-predict'));
  });

  it('lesson countable SVG elements match expected counts', () => {
    const { lesson } = boot();
    const hookWhales = (lesson.steps.hook.figure.svg.match(/class="obj-whale"/g) || []).length;
    assert.equal(hookWhales, 2);
    const a2Ducks = (lesson.steps.apply.questions[1].figure.svg.match(/class="obj-duck"/g) || []).length;
    assert.equal(a2Ducks, 4);
  });
});

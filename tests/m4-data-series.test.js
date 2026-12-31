'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm4-data-series';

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
  delete KL.widgets['m4-data-series/strip'];
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return { document, KL, widget: KL.widgets['m4-data-series/strip'] };
}

describe('m4-data-series', () => {
  it('tests pure model with repeats, zero, sorted, and descending series', () => {
    const { widget } = boot();
    assert.equal(typeof widget, 'function');
    const { count, distinct, times, sortAsc, position } = widget.model;

    const withZero = [3, 5, 0, 4, 5, 2, 6, 3];
    assert.equal(count(withZero), 8);
    assert.equal(distinct(withZero), 6);
    assert.equal(times(withZero, 5), 2);
    assert.equal(times(withZero, 0), 1);
    assert.equal(times(withZero, 9), 0);
    assert.deepEqual(Array.from(position(withZero, 5)), [2, 5]);
    assert.deepEqual(Array.from(position(withZero, 0)), [3]);

    const sorted = Array.from(sortAsc(withZero));
    assert.deepEqual(sorted, [0, 2, 3, 3, 4, 5, 5, 6]);
    // Original must NOT be mutated
    assert.deepEqual(withZero, [3, 5, 0, 4, 5, 2, 6, 3]);

    // Already sorted and descending series
    assert.deepEqual(Array.from(sortAsc([1, 2, 3, 4])), [1, 2, 3, 4]);
    assert.deepEqual(Array.from(sortAsc([9, 7, 5, 0])), [0, 5, 7, 9]);
  });

  it('mounts with real ctx shape, unique data-role >= 44px, completes all 3 tasks, locks predict', () => {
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

    // Checking with blanks reminds rather than completing
    q('check-record').click();
    assert.equal(doneIds.includes('t-record'), false);
    assert.ok(q('status-msg'));

    // Task 1: record all 8 gate counts
    const counts = Array.from(widget.model.GATE_COUNTS);
    for (let i = 0; i < counts.length; i++) {
      q('turn-' + i).click();
      // Reset to 0 then increment to counts[i]
      for (let m = 0; m < 12; m++) q('val-minus').click();
      for (let p = 0; p < counts[i]; p++) q('val-plus').click();
      q('save-turn').click();
    }
    q('check-record').click();
    assert.equal(doneIds.includes('t-record'), true);

    // Task 2: sort cards ascending via swaps & answer both questions
    q('tab-sort').click();
    assert.equal(q('status-msg'), null);
    checkButtons();
    // Bubble sort via UI card swaps
    const cur = Array.from(widget.model.SORT_SERIES);
    for (let i = 0; i < cur.length; i++) {
      let minIdx = i;
      for (let j = i + 1; j < cur.length; j++) {
        if (cur[j] < cur[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        q('card-' + i).click();
        q('card-' + minIdx).click();
        const tmp = cur[i]; cur[i] = cur[minIdx]; cur[minIdx] = tmp;
      }
    }
    q('q1-orig').click();
    q('q1-ans-t2').click();
    q('q2-sorted').click();
    q('q2-ans-3').click();
    q('check-sort').click();
    assert.equal(doneIds.includes('t-sort'), true);

    // Task 3: predict locks after reveal
    q('tab-predict').click();
    assert.equal(q('status-msg'), null);
    checkButtons();
    q('pred-reveal').click();
    assert.equal(doneIds.includes('t-predict'), false);
    q('pred-max').click();
    q('pred-reveal').click();
    assert.equal(doneIds.includes('t-predict'), true);
    assert.equal(q('pred-max').disabled, true);
    assert.equal(q('pred-count').disabled, true);
    assert.equal(q('pred-both').disabled, true);
    assert.equal(q('pred-reveal').disabled, true);
  });
});

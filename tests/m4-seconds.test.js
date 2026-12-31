'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, assertVideo } = require('./helpers');

function makeDoc() {
  function makeNode(tag) {
    const attrs = {};
    const listeners = {};
    const node = {
      tagName: tag,
      className: '',
      style: {},
      disabled: false,
      children: [],
      _innerHTML: '',
      _textContent: '',
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return attrs[k]; },
      appendChild(c) { this.children.push(c); return c; },
      addEventListener(ev, fn) { listeners[ev] = listeners[ev] || []; listeners[ev].push(fn); },
      click() {
        if (this.disabled) return;
        (listeners.click || []).forEach((fn) => fn({ target: this }));
      },
      querySelectorAll(sel) {
        const res = [];
        const walk = (n) => {
          for (const c of n.children || []) {
            if (sel.startsWith('[data-role="')) {
              const role = sel.slice(12, -2);
              if (c.getAttribute && c.getAttribute('data-role') === role) res.push(c);
            } else if (sel.includes('.vi') || sel.includes('.en')) {
              if (c.className && (c.className.includes('vi') || c.className.includes('en'))) res.push(c);
            }
            walk(c);
          }
        };
        walk(this);
        return res;
      },
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    };
    Object.defineProperty(node, 'innerHTML', {
      get() { return this._innerHTML; },
      set(v) { this._innerHTML = String(v); this.children = []; }
    });
    Object.defineProperty(node, 'textContent', {
      get() { return this._textContent; },
      set(v) { this._textContent = String(v); }
    });
    return node;
  }
  return {
    createElement: (tag) => makeNode(tag),
    createElementNS: (_ns, tag) => makeNode(tag)
  };
}

function setup() {
  const { ctx, run } = load(['js/core.js', 'js/svg.js']);
  const doc = makeDoc();
  ctx.document = doc;
  run('js/svg.js');
  run('lessons/m4-seconds/widgets.js');
  run('lessons/m4-seconds/lesson.js');
  return { ctx, doc };
}

test('m4-seconds lesson registers cleanly with valid schema and videos', () => {
  const { ctx } = setup();
  const L = ctx.KL.lessons['m4-seconds'];
  assert.ok(L, 'lesson registered');
  assert.equal(L.version, 1);
  assert.ok(L.terms.length >= 3);
  assert.equal(L.steps.summary.keyPoints.length, 4);
  assert.equal(L.steps.practice.questions.length, 4);
  assert.equal(L.steps.apply.questions.length, 2);
  assert.equal(L.steps.review.cards.length, 5);
  for (const v of L.videos) assertVideo(v);
});

test('m4-seconds/clock pure model handles boundary values 0, 59, 60, 61, 119, 600', () => {
  const { ctx } = setup();
  const w = ctx.KL.widgets['m4-seconds/clock'];
  assert.ok(w && w.model);
  const M = w.model;

  assert.equal(M.toSeconds(0, 0), 0);
  assert.equal(M.toSeconds(0, 59), 59);
  assert.equal(M.toSeconds(1, 0), 60);
  assert.equal(M.toSeconds(1, 1), 61);
  assert.equal(M.toSeconds(1, 59), 119);
  assert.equal(M.toSeconds(10, 0), 600);

  assert.deepEqual(Object.assign({}, M.toMinSec(0)), { m: 0, s: 0 });
  assert.deepEqual(Object.assign({}, M.toMinSec(59)), { m: 0, s: 59 });
  assert.deepEqual(Object.assign({}, M.toMinSec(60)), { m: 1, s: 0 });
  assert.deepEqual(Object.assign({}, M.toMinSec(61)), { m: 1, s: 1 });
  assert.deepEqual(Object.assign({}, M.toMinSec(119)), { m: 1, s: 59 });
  assert.deepEqual(Object.assign({}, M.toMinSec(600)), { m: 10, s: 0 });

  assert.equal(M.handAngle(0), 0);
  assert.equal(M.handAngle(15), 90);
  assert.equal(M.handAngle(30), 180);
  assert.equal(M.handAngle(59), 354);
  assert.equal(M.handAngle(60), 0);

  assert.equal(M.compare(125, 130), -1);
  assert.equal(M.compare(130, 125), 1);
  assert.equal(M.compare(60, 60), 0);
});

test('m4-seconds/clock completes all 3 explore tasks via ctx.done', () => {
  const { ctx, doc } = setup();
  const w = ctx.KL.widgets['m4-seconds/clock'];
  const host = doc.createElement('div');
  const done = [];
  let fakeTime = 1000;

  w(host, {
    lessonId: 'm4-seconds',
    props: { now: () => fakeTime },
    done: (id) => done.push(id),
    grade: 4,
    lang: 'both',
    onLang: () => {}
  });

  // Task 1: estimate 10s twice using fakeTime
  host.querySelector('[data-role="est-btn"]').click();
  fakeTime += 9000;
  host.querySelector('[data-role="est-btn"]').click();
  assert.equal(done.includes('t-estimate'), false);
  host.querySelector('[data-role="est-btn"]').click();
  fakeTime += 11000;
  host.querySelector('[data-role="est-btn"]').click();
  assert.equal(done.includes('t-estimate'), true);

  // Task 2: set hand for 85s (1 turn + 25s) and 148s (2 turns + 28s)
  host.querySelector('[data-role="tab-set"]').click();
  // Clicking check without moving reminds child, does not complete
  host.querySelector('[data-role="check-set"]').click();
  assert.equal(done.includes('t-set-hand'), false);

  host.querySelector('[data-role="turn-p1"]').click();
  for (let i = 0; i < 5; i++) host.querySelector('[data-role="sec-p5"]').click();
  host.querySelector('[data-role="check-set"]').click();
  assert.equal(done.includes('t-set-hand'), false);

  host.querySelector('[data-role="turn-p1"]').click();
  host.querySelector('[data-role="turn-p1"]').click();
  for (let i = 0; i < 5; i++) host.querySelector('[data-role="sec-p5"]').click();
  for (let i = 0; i < 3; i++) host.querySelector('[data-role="sec-p1"]').click();
  host.querySelector('[data-role="check-set"]').click();
  assert.equal(done.includes('t-set-hand'), true);

  // Task 3: predict candle race (even wrong guess completes t-predict, and locks predict buttons)
  host.querySelector('[data-role="tab-pred"]').click();
  host.querySelector('[data-role="run-pred"]').click();
  assert.equal(done.includes('t-predict'), false);

  host.querySelector('[data-role="pred-b"]').click();
  host.querySelector('[data-role="run-pred"]').click();
  assert.equal(done.includes('t-predict'), true);
  assert.equal(host.querySelector('[data-role="pred-a"]').disabled, true);
  assert.equal(host.querySelector('[data-role="pred-b"]').disabled, true);
});

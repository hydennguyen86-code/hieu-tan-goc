'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var H = require('./helpers');

function countClass(svg, cls) {
  var re = new RegExp('<g\\s+class="' + cls + '"', 'g');
  return (String(svg).match(re) || []).length;
}

function makeFakeDOM() {
  function El(tag) {
    this.tagName = String(tag).toUpperCase();
    this.attrs = {};
    this.children = [];
    this.listeners = {};
    this.hidden = false;
    this.innerHTML = '';
    this.textContent = '';
  }
  El.prototype.setAttribute = function (k, v) { this.attrs[k] = String(v); };
  El.prototype.getAttribute = function (k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; };
  El.prototype.appendChild = function (c) { this.children.push(c); return c; };
  El.prototype.addEventListener = function (ev, fn) {
    if (!this.listeners[ev]) this.listeners[ev] = [];
    this.listeners[ev].push(fn);
  };
  El.prototype.click = function () {
    var fns = this.listeners.click || [];
    for (var i = 0; i < fns.length; i++) fns[i]({ target: this });
  };
  function findAll(root, pred, acc) {
    acc = acc || [];
    if (pred(root)) acc.push(root);
    for (var i = 0; i < (root.children || []).length; i++) findAll(root.children[i], pred, acc);
    return acc;
  }
  function byRole(root, role) {
    return findAll(root, function (n) { return n.getAttribute && n.getAttribute('data-role') === role; })[0] || null;
  }
  function textOf(node) {
    if (!node) return '';
    if (typeof node === 'string') return node;
    var out = node.textContent || '';
    for (var i = 0; i < (node.children || []).length; i++) out += ' ' + textOf(node.children[i]);
    return out.trim();
  }
  // Strict 3-argument h matching KL.ui.h; rejects className!
  function h(tag, attrs, children) {
    assert.ok(arguments.length <= 3, 'KL.ui.h takes at most 3 arguments, got ' + arguments.length);
    var el = new El(tag.split('.')[0]);
    if (attrs && typeof attrs === 'object') {
      assert.equal('className' in attrs, false, 'Do not use className in KL.ui.h; use "class"');
      Object.keys(attrs).forEach(function (k) {
        if (k === 'text') el.textContent = String(attrs[k]);
        else if (k === 'onclick' && typeof attrs[k] === 'function') el.addEventListener('click', attrs[k]);
        else if (k === 'onClick') assert.fail('Use lowercase onclick, not onClick');
        else el.setAttribute(k, attrs[k]);
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (c) { if (c) el.appendChild(c); });
    } else if (children) {
      el.appendChild(children);
    }
    return el;
  }
  return { El: El, h: h, byRole: byRole, textOf: textOf };
}

test('m2-pictograph pure model functions work accurately', function () {
  var ctx = H.load({ lessons: ['m2-pictograph'] });
  var M = ctx.KL.widgets['m2-pictograph/build'].model;

  var c1 = M.tally(['pencil', 'eraser', 'eraser', 'ruler', 'eraser']);
  assert.equal(c1.pencil, 1);
  assert.equal(c1.eraser, 3);
  assert.equal(c1.ruler, 1);

  var cDefault = M.tally(M.ITEMS);
  assert.equal(cDefault.pencil, 3);
  assert.equal(cDefault.eraser, 5);
  assert.equal(cDefault.ruler, 2);

  var top1 = Array.from(M.most(cDefault));
  assert.deepEqual(top1, ['eraser']);

  var topTie = Array.from(M.most({ a: 4, b: 4, c: 2 }));
  assert.deepEqual(topTie, ['a', 'b']);

  assert.deepEqual(Array.from(M.most({})), []);
  assert.equal(M.diff(cDefault, 'eraser', 'ruler'), 3);
  assert.equal(M.diff(cDefault, 'ruler', 'eraser'), 3);
  assert.equal(M.diff(cDefault, 'pencil', 'missing'), 3);

  var m0 = M.marks(0);
  assert.equal(m0.fives, 0); assert.equal(m0.ones, 0);
  var m5 = M.marks(5);
  assert.equal(m5.fives, 1); assert.equal(m5.ones, 0);
  var m7 = M.marks(7);
  assert.equal(m7.fives, 1); assert.equal(m7.ones, 2);
  var m9 = M.marks(9);
  assert.equal(m9.fives, 1); assert.equal(m9.ones, 4);
});

test('m2-pictograph countable SVGs match exact item and tally counts', function () {
  var ctx = H.load({ lessons: ['m2-pictograph'] });
  var L = ctx.KL.lessons['m2-pictograph'];
  assert.ok(L, 'lesson m2-pictograph must be registered');

  // Hook: 4 mangoes, 6 guavas, 3 melons
  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-mango'), 4);
  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-guava'), 6);
  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-melon'), 3);

  // Why checks
  var checks = L.steps.why.blocks.filter(function (b) { return b.type === 'check'; });
  assert.equal(countClass(checks[0].question.figure.svg, 'obj-tally'), 7);
  assert.equal(countClass(checks[1].question.figure.svg, 'obj-shoe'), 16); // 3 + 8 + 5

  // Practice figures
  var pq = L.steps.practice.questions;
  assert.equal(countClass(pq[0].figure.svg, 'obj-cake'), 6);
  assert.equal(countClass(pq[0].figure.svg, 'obj-tally'), 5);
  assert.equal(countClass(pq[1].figure.svg, 'obj-child'), 12); // 4 + 5 + 3
  assert.equal(countClass(pq[2].figure.svg, 'obj-hen'), 9);
  assert.equal(countClass(pq[2].figure.svg, 'obj-duck'), 4);
  assert.equal(countClass(pq[2].figure.svg, 'obj-rabbit'), 2);
  assert.equal(countClass(pq[3].figure.svg, 'obj-flower'), 12); // 4 + 6 + 2

  // Apply figures
  var aq = L.steps.apply.questions;
  assert.equal(countClass(aq[0].figure.svg, 'obj-cup'), 12); // 5 + 3 + 0 + 4
  assert.equal(countClass(aq[1].figure.svg, 'obj-book'), 14); // 7 + 4 + 3
});

test('m2-pictograph/build widget DOM, tasks, no-double-count, and re-guess', function () {
  var ctx = H.load({ lessons: ['m2-pictograph'] });
  var dom = makeFakeDOM();
  var spoken = [];
  var doneTasks = [];

  ctx.KL.ui = {
    h: dom.h,
    bi: function (x) {
      var sp = new dom.El('span');
      sp.textContent = (x && x.vi) ? x.vi : String(x || '');
      return sp;
    },
    clear: function (el) { el.children = []; el.textContent = ''; return el; },
    addStyle: function () {}
  };
  ctx.KL.svg.create = function () { return new dom.El('svg'); };
  ctx.KL.speak = { say: function (x) { spoken.push(x); } };

  var host = new dom.El('div');
  var widgetFn = ctx.KL.widgets['m2-pictograph/build'];
  widgetFn(host, { done: function (id) { doneTasks.push(id); } });

  // On mount: visible instruction in wk-msg, NO speech, NO done task
  var msgEl = dom.byRole(host, 'pg-msg');
  assert.ok(dom.textOf(msgEl).length > 5, 'Initial instruction must be visible');
  assert.equal(spoken.length, 0, 'Must not speak on mount');
  assert.equal(doneTasks.length, 0, 'Must not complete tasks before interaction');

  // Checking predict without picking a guess does not complete task
  var checkBtn = dom.byRole(host, 'check-predict');
  checkBtn.click();
  assert.equal(doneTasks.length, 0);
  assert.equal(spoken.length, 1);

  // Pick a guess, then check -> completes 'predict-most'
  var gEraser = dom.byRole(host, 'guess-eraser');
  gEraser.click();
  checkBtn.click();
  assert.ok(doneTasks.includes('predict-most'));
  var board = dom.byRole(host, 'pg-board');
  assert.equal(board.getAttribute('data-revealed'), '1');

  // Re-guessing hides previous revealed result
  var gPencil = dom.byRole(host, 'guess-pencil');
  gPencil.click();
  assert.equal(board.getAttribute('data-revealed'), '0', 'Re-guessing must hide previous revealed result');

  // Switch to Sort tab
  dom.byRole(host, 'tab-sort').click();
  assert.equal(board.getAttribute('data-sorted-count'), '0');

  // Tap item-0 twice: must not double-count!
  var item0 = dom.byRole(host, 'item-0');
  item0.click();
  assert.equal(board.getAttribute('data-sorted-count'), '1');
  item0.click();
  assert.equal(board.getAttribute('data-sorted-count'), '1', 'Re-tapping sorted item must not double-count');

  // Sort remaining 9 items -> completes 'sort-all'
  for (var i = 1; i < 10; i++) {
    dom.byRole(host, 'item-' + i).click();
  }
  assert.equal(board.getAttribute('data-sorted-count'), '10');
  assert.ok(doneTasks.includes('sort-all'));
  assert.equal(countClass(board.innerHTML, 'obj-tally'), 10);

  // Survives clicking reset and all buttons after completion
  dom.byRole(host, 'reset-sort').click();
  assert.equal(board.getAttribute('data-sorted-count'), '0');
  dom.byRole(host, 'tab-predict').click();
  checkBtn.click();
  assert.ok(spoken.length >= 14);
});

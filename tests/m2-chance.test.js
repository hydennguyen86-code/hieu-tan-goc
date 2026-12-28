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

test('m2-chance pure model draw and judge cover all cases', function () {
  var ctx = H.load({ lessons: ['m2-chance'] });
  var M = ctx.KL.widgets['m2-chance/box'].model;

  assert.equal(M.judge({ blue: 4, yellow: 0 }, 'blue'), 'sure');
  assert.equal(M.judge({ blue: 0, yellow: 4 }, 'blue'), 'never');
  assert.equal(M.judge({ blue: 1, yellow: 5 }, 'blue'), 'maybe');
  assert.equal(M.judge({ blue: 0, yellow: 0 }, 'blue'), 'never');

  assert.equal(M.draw({ blue: 0, yellow: 0 }, 0.5), null);
  assert.equal(M.draw({ blue: 3, yellow: 0 }, 0.0), 'blue');
  assert.equal(M.draw({ blue: 3, yellow: 0 }, 0.99), 'blue');
  assert.equal(M.draw({ blue: 2, yellow: 3 }, 0.0), 'blue');
  assert.equal(M.draw({ blue: 2, yellow: 3 }, 0.39), 'blue');
  assert.equal(M.draw({ blue: 2, yellow: 3 }, 0.4), 'yellow');
  assert.equal(M.draw({ blue: 2, yellow: 3 }, 0.99), 'yellow');
});

test('m2-chance countable SVGs match exact item counts and balanced 3-word answers', function () {
  var ctx = H.load({ lessons: ['m2-chance'] });
  var L = ctx.KL.lessons['m2-chance'];
  assert.ok(L, 'lesson m2-chance must be registered');

  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-ball'), 6);
  var checks = L.steps.why.blocks.filter(function (b) { return b.type === 'check'; });
  assert.equal(countClass(checks[0].question.figure.svg, 'obj-ball'), 4);
  assert.equal(countClass(checks[1].question.figure.svg, 'obj-sector'), 4);

  var pq = L.steps.practice.questions;
  assert.equal(countClass(pq[0].figure.svg, 'obj-ball'), 4);
  assert.equal(countClass(pq[1].figure.svg, 'obj-ball'), 4);
  assert.equal(countClass(pq[2].figure.svg, 'obj-card'), 4);
  assert.equal(countClass(pq[3].figure.svg, 'obj-sector'), 4);

  var aq = L.steps.apply.questions;
  assert.equal(countClass(aq[0].figure.svg, 'obj-crayon'), 5);
  assert.equal(countClass(aq[1].figure.svg, 'obj-sweet'), 5);

  // The three words are the right answer equally often (option order: certain, possible, impossible)
  var counts = [0, 0, 0];
  counts[L.steps.hook.answer] += 1;
  checks.map(function (b) { return b.question; }).concat(pq, aq).forEach(function (qq) {
    counts[qq.options.findIndex(function (o) { return o.correct; })] += 1;
  });
  assert.deepEqual(counts, [3, 3, 3]);
});

test('m2-chance/box widget DOM, empty box, tasks, re-guess, and arbitrary clicks', function () {
  var ctx = H.load({ lessons: ['m2-chance'] });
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
  var widgetFn = ctx.KL.widgets['m2-chance/box'];
  widgetFn(host, { done: function (id) { doneTasks.push(id); } });

  // On mount: visible instruction, NO speech, NO completed tasks
  var msgEl = dom.byRole(host, 'ch-msg');
  assert.ok(dom.textOf(msgEl).length > 5);
  assert.equal(spoken.length, 0);
  assert.equal(doneTasks.length, 0);

  // Wrong answer on mixed box (2 blue, 2 yellow) must not complete tasks
  dom.byRole(host, 'pick-sure').click();
  dom.byRole(host, 'draw-build').click();
  assert.equal(doneTasks.length, 0);

  // Make blue certain (remove 2 yellow), pick 'sure', draw -> completes 'make-blue-sure'
  dom.byRole(host, 'sub-yellow').click();
  dom.byRole(host, 'sub-yellow').click();
  dom.byRole(host, 'pick-sure').click();
  dom.byRole(host, 'draw-build').click();
  assert.ok(doneTasks.includes('make-blue-sure'));

  // Empty the box completely -> cannot draw, gentle message, does not complete 'make-blue-never'
  dom.byRole(host, 'sub-blue').click();
  dom.byRole(host, 'sub-blue').click();
  dom.byRole(host, 'pick-never').click();
  dom.byRole(host, 'draw-build').click();
  assert.equal(doneTasks.includes('make-blue-never'), false);
  assert.ok(dom.textOf(msgEl).indexOf('trống') !== -1);

  // Add 2 yellow (0 blue, box not empty), pick 'never', draw -> completes 'make-blue-never'
  dom.byRole(host, 'add-yellow').click();
  dom.byRole(host, 'add-yellow').click();
  dom.byRole(host, 'pick-never').click();
  dom.byRole(host, 'draw-build').click();
  assert.ok(doneTasks.includes('make-blue-never'));

  // Predict tab: draw without picking does not complete
  dom.byRole(host, 'tab-predict').click();
  var board = dom.byRole(host, 'ch-board');
  dom.byRole(host, 'draw-predict').click();
  assert.equal(doneTasks.includes('predict-mixed'), false);

  // Pick 'maybe', draw twice -> completes 'predict-mixed'
  dom.byRole(host, 'pred-maybe').click();
  dom.byRole(host, 'draw-predict').click();
  assert.equal(doneTasks.includes('predict-mixed'), false);
  dom.byRole(host, 'draw-predict').click();
  assert.ok(doneTasks.includes('predict-mixed'));
  assert.equal(board.getAttribute('data-predict-draws'), '2');

  // Re-guessing hides previous drawn result and resets draw count
  dom.byRole(host, 'pred-sure').click();
  assert.equal(board.getAttribute('data-drawn'), '');
  assert.equal(board.getAttribute('data-predict-draws'), '0');

  // Survives clicking after completion
  dom.byRole(host, 'tab-build').click();
  dom.byRole(host, 'add-blue').click();
  dom.byRole(host, 'draw-build').click();
  assert.ok(spoken.length >= 16);
});

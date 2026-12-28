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

test('m2-add-sub-1000 pure model: 350+ pairs verified independently for add, sub, estimate', function () {
  var ctx = H.load({ lessons: ['m2-add-sub-1000'] });
  var M = ctx.KL.widgets['m2-add-sub-1000/blocks'].model;

  function indepCarries(a, b) {
    var c1 = ((a % 10) + (b % 10)) >= 10 ? 1 : 0;
    var c2 = ((Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) + c1) >= 10 ? 1 : 0;
    var c3 = ((Math.floor(a / 100) % 10) + (Math.floor(b / 100) % 10) + c2) >= 10 ? 1 : 0;
    return c1 + c2 + c3;
  }
  function indepRegroups(a, b) {
    var r1 = (a % 10) < (b % 10) ? 1 : 0;
    var r2 = ((Math.floor(a / 10) % 10) - r1) < (Math.floor(b / 10) % 10) ? 1 : 0;
    return r1 + r2;
  }

  var tested = 0;
  for (var a = 105; a <= 700; a += 37) {
    for (var b = 14; b <= 300; b += 13) {
      if (a + b <= 1000) {
        var rAdd = M.add(a, b);
        assert.equal(rAdd.sum, a + b);
        assert.equal(rAdd.carries, indepCarries(a, b), a + '+' + b);
        var est = M.estimate(a, b);
        assert.equal(est.sum, Math.round(a / 100) * 100 + Math.round(b / 100) * 100);
        tested++;
      }
      if (a >= b) {
        var rSub = M.sub(a, b);
        assert.equal(rSub.diff, a - b);
        assert.equal(rSub.regroups, indepRegroups(a, b), a + '-' + b);
      }
    }
  }
  assert.ok(tested >= 300, 'Must test at least 300 pairs, tested ' + tested);
});

test('m2-add-sub-1000 countable blocks SVGs and 3/3/3 answer balance', function () {
  var ctx = H.load({ lessons: ['m2-add-sub-1000'] });
  var L = ctx.KL.lessons['m2-add-sub-1000'];
  assert.ok(L, 'lesson m2-add-sub-1000 must be registered');

  // Hook: 325 + 147 -> 4 flats, 6 rods, 12 cubes
  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-flat'), 4);
  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-rod'), 6);
  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-cube'), 12);

  var checks = L.steps.why.blocks.filter(function (b) { return b.type === 'check'; });
  // w-add: 254 + 138 -> 3 flats, 8 rods, 12 cubes
  assert.equal(countClass(checks[0].question.figure.svg, 'obj-flat'), 3);
  assert.equal(countClass(checks[0].question.figure.svg, 'obj-rod'), 8);
  assert.equal(countClass(checks[0].question.figure.svg, 'obj-cube'), 12);
  // w-sub: 452 -> 4 flats, 5 rods, 2 cubes
  assert.equal(countClass(checks[1].question.figure.svg, 'obj-flat'), 4);
  assert.equal(countClass(checks[1].question.figure.svg, 'obj-rod'), 5);
  assert.equal(countClass(checks[1].question.figure.svg, 'obj-cube'), 2);

  var pq = L.steps.practice.questions;
  // p-whatif: 462 + 150 -> 5 flats, 11 rods, 2 cubes
  assert.equal(countClass(pq[1].figure.svg, 'obj-flat'), 5);
  assert.equal(countClass(pq[1].figure.svg, 'obj-rod'), 11);
  assert.equal(countClass(pq[1].figure.svg, 'obj-cube'), 2);

  var aq = L.steps.apply.questions;
  // a-books: 345 + 238 -> 5 flats, 7 rods, 13 cubes
  assert.equal(countClass(aq[0].figure.svg, 'obj-flat'), 5);
  assert.equal(countClass(aq[0].figure.svg, 'obj-rod'), 7);
  assert.equal(countClass(aq[0].figure.svg, 'obj-cube'), 13);

  var pos = [0, 0, 0];
  pos[L.steps.hook.answer] += 1;
  checks.map(function (b) { return b.question; }).concat(pq, aq).forEach(function (qq) {
    var idx = qq.options.findIndex(function (o) { return o.correct; });
    assert.ok(idx >= 0 && idx <= 2);
    pos[idx] += 1;
  });
  assert.deepEqual(pos, [3, 3, 3]);
});

test('m2-add-sub-1000/blocks widget DOM, premature swap guard, tasks, re-guess and post-completion', function () {
  var ctx = H.load({ lessons: ['m2-add-sub-1000'] });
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
  ctx.KL.widgets['m2-add-sub-1000/blocks'](host, { done: function (id) { doneTasks.push(id); } });

  // Mount: visible instruction, 0 speech, 0 tasks done
  var msgEl = dom.byRole(host, 'ab-msg');
  assert.ok(dom.textOf(msgEl).length > 5);
  assert.equal(spoken.length, 0);
  assert.equal(doneTasks.length, 0);

  // Tapping Swap before Combine -> does NOT complete task
  dom.byRole(host, 'swap').click();
  assert.equal(doneTasks.length, 0);
  assert.equal(dom.byRole(host, 'ab-board').getAttribute('data-phase'), 'split');

  // Combine then Swap -> completes combine-swap
  dom.byRole(host, 'combine').click();
  assert.equal(dom.byRole(host, 'ab-board').getAttribute('data-phase'), 'combined');
  dom.byRole(host, 'swap').click();
  assert.ok(doneTasks.includes('combine-swap'));
  assert.equal(dom.byRole(host, 'ab-board').getAttribute('data-phase'), 'swapped');

  // Predict tab: Calculate without guess does NOT complete
  dom.byRole(host, 'tab-predict').click();
  dom.byRole(host, 'calc-predict').click();
  assert.equal(doneTasks.includes('predict-est'), false);

  // Guess 'more' then Calculate -> completes predict-est
  dom.byRole(host, 'guess-more').click();
  dom.byRole(host, 'calc-predict').click();
  assert.ok(doneTasks.includes('predict-est'));
  assert.equal(dom.byRole(host, 'ab-board').getAttribute('data-predict-shown'), '1');

  // Re-guessing hides previous reveal
  dom.byRole(host, 'guess-less').click();
  assert.equal(dom.byRole(host, 'ab-board').getAttribute('data-predict-shown'), '0');

  // Survives arbitrary clicks after completion
  dom.byRole(host, 'calc-predict').click();
  dom.byRole(host, 'tab-build').click();
  dom.byRole(host, 'next-sum').click();
  dom.byRole(host, 'combine').click();
  dom.byRole(host, 'swap').click();
  dom.byRole(host, 'reset-build').click();
  assert.equal(dom.byRole(host, 'ab-board').getAttribute('data-phase'), 'split');
  assert.ok(spoken.length >= 10);
});

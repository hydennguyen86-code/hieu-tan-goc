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

test('s2-urinary pure model: path order and urine monotonicity with drink and sweat', function () {
  var ctx = H.load({ lessons: ['s2-urinary'] });
  var M = ctx.KL.widgets['s2-urinary/path'].model;

  assert.equal(M.next(null), 'kidney');
  assert.equal(M.next('kidney'), 'ureter');
  assert.equal(M.next('ureter'), 'bladder');
  assert.equal(M.next('bladder'), 'urethra');
  assert.equal(M.next('urethra'), null);

  assert.equal(M.isPath(['kidney', 'ureter', 'bladder', 'urethra']), true);
  assert.equal(M.isPath(['kidney', 'bladder', 'ureter', 'urethra']), false);
  assert.equal(M.isPath(['kidney', 'ureter', 'bladder']), false);

  var ALLOWED = ['ít', 'vừa', 'nhiều'];
  var LEVELS = ['ít', 'vừa', 'nhiều'];
  function rank(v) {
    var idx = ALLOWED.indexOf(v);
    assert.ok(idx >= 0, 'urine() must return only ít / vừa / nhiều, got ' + v);
    return idx;
  }

  // Increasing drink never decreases urine; increasing sweat never increases urine
  for (var s = 0; s < LEVELS.length; s++) {
    for (var d = 0; d < LEVELS.length - 1; d++) {
      var u1 = M.urine({ drink: LEVELS[d], sweat: LEVELS[s] });
      var u2 = M.urine({ drink: LEVELS[d + 1], sweat: LEVELS[s] });
      assert.ok(rank(u2) >= rank(u1), 'More drink must not decrease urine');
    }
  }
  for (var d2 = 0; d2 < LEVELS.length; d2++) {
    for (var s2 = 0; s2 < LEVELS.length - 1; s2++) {
      var v1 = M.urine({ drink: LEVELS[d2], sweat: LEVELS[s2] });
      var v2 = M.urine({ drink: LEVELS[d2], sweat: LEVELS[s2 + 1] });
      assert.ok(rank(v2) <= rank(v1), 'More sweat must not increase urine');
    }
  }
  assert.equal(M.urine({ drink: 'ít', sweat: 'nhiều' }), 'ít');
  assert.equal(M.urine({ drink: 'nhiều', sweat: 'ít' }), 'nhiều');
});

test('s2-urinary countable SVGs and 3/3/3 answer position balance', function () {
  var ctx = H.load({ lessons: ['s2-urinary'] });
  var L = ctx.KL.lessons['s2-urinary'];
  assert.ok(L, 'lesson s2-urinary must be registered');

  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-person'), 1);
  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-glass'), 1);

  var checks = L.steps.why.blocks.filter(function (b) { return b.type === 'check'; });
  assert.equal(countClass(checks[0].question.figure.svg, 'obj-kidney'), 2);
  assert.equal(countClass(checks[1].question.figure.svg, 'obj-kidney'), 2);

  var pq = L.steps.practice.questions;
  assert.equal(countClass(pq[0].figure.svg, 'obj-kidney'), 2);
  assert.equal(countClass(pq[1].figure.svg, 'obj-person'), 1);
  assert.equal(countClass(pq[1].figure.svg, 'obj-glass'), 2);
  assert.equal(countClass(pq[2].figure.svg, 'obj-person'), 1);
  assert.equal(countClass(pq[3].figure.svg, 'obj-glass'), 1);

  var aq = L.steps.apply.questions;
  assert.equal(countClass(aq[1].figure.svg, 'obj-person'), 2);

  var pos = [0, 0, 0];
  pos[L.steps.hook.answer] += 1;
  checks.map(function (b) { return b.question; }).concat(pq, aq).forEach(function (qq) {
    var idx = qq.options.findIndex(function (o) { return o.correct; });
    assert.ok(idx >= 0 && idx <= 2);
    pos[idx] += 1;
  });
  assert.deepEqual(pos, [3, 3, 3]);
});

test('s2-urinary/path widget DOM, wrong taps, tasks, re-guess and post-completion clicks', function () {
  var ctx = H.load({ lessons: ['s2-urinary'] });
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
  ctx.KL.widgets['s2-urinary/path'](host, { done: function (id) { doneTasks.push(id); } });

  // Mount: visible instruction, 0 speech, 0 tasks done
  var msgEl = dom.byRole(host, 'ur-msg');
  assert.ok(dom.textOf(msgEl).length > 5);
  assert.equal(spoken.length, 0);
  assert.equal(doneTasks.length, 0);

  // Wrong first tap (bladder) -> does not advance
  dom.byRole(host, 'pick-bladder').click();
  assert.equal(dom.byRole(host, 'ur-board').getAttribute('data-step'), '0');
  assert.equal(doneTasks.length, 0);

  // Follow correct order with a wrong tap in the middle
  dom.byRole(host, 'pick-kidney').click();
  dom.byRole(host, 'pick-urethra').click();
  assert.equal(dom.byRole(host, 'ur-board').getAttribute('data-step'), '1');
  dom.byRole(host, 'pick-ureter').click();
  dom.byRole(host, 'pick-bladder').click();
  assert.equal(doneTasks.length, 0);
  dom.byRole(host, 'pick-urethra').click();
  assert.ok(doneTasks.includes('guide-drop'));
  assert.equal(dom.byRole(host, 'ur-board').getAttribute('data-step'), '4');

  // Predict tab: check without guess does not complete
  dom.byRole(host, 'tab-predict').click();
  dom.byRole(host, 'check-predict').click();
  assert.equal(doneTasks.includes('predict-hot'), false);

  // Guess 'less' and check -> completes predict-hot
  dom.byRole(host, 'guess-less').click();
  dom.byRole(host, 'check-predict').click();
  assert.ok(doneTasks.includes('predict-hot'));
  assert.equal(dom.byRole(host, 'ur-board').getAttribute('data-predict-shown'), '1');

  // Re-guessing hides previous reveal
  dom.byRole(host, 'guess-more').click();
  assert.equal(dom.byRole(host, 'ur-board').getAttribute('data-predict-shown'), '0');

  // Survives arbitrary clicks after completion
  dom.byRole(host, 'check-predict').click();
  dom.byRole(host, 'tab-path').click();
  dom.byRole(host, 'pick-kidney').click();
  dom.byRole(host, 'reset-path').click();
  assert.equal(dom.byRole(host, 'ur-board').getAttribute('data-step'), '0');
  assert.ok(spoken.length >= 10);
});

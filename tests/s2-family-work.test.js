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
  // Strict 3-argument h matching KL.ui.h; rejects className and onClick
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

test('s2-family-work pure model: adding a sibling keeps generations, adding great-grandparent increases by 1', function () {
  var ctx = H.load({ lessons: ['s2-family-work'] });
  var M = ctx.KL.widgets['s2-family-work/tree'].model;

  assert.equal(M.gen({ role: 'great' }), 0);
  assert.equal(M.gen({ role: 'grand' }), 1);
  assert.equal(M.gen({ role: 'parent' }), 2);
  assert.equal(M.gen({ role: 'child' }), 3);
  assert.equal(M.gen({ role: 'unknown' }), -1);

  var fam = [
    { id: 'grandpa', role: 'grand' },
    { id: 'dad', role: 'parent' },
    { id: 'mum', role: 'parent' },
    { id: 'brother', role: 'child' }
  ];
  assert.equal(M.generations(fam), 3);

  // Adding a sibling (same generation) does NOT change generation count
  var withSibling = M.add(fam, { id: 'baby', role: 'child' });
  assert.equal(withSibling.length, 5);
  assert.equal(fam.length, 4); // pure, non-mutating
  assert.equal(M.generations(withSibling), 3);

  // Adding a great-grandparent (cụ) increases generation count by 1
  var withGreat = M.add(withSibling, { id: 'great-grandma', role: 'great' });
  assert.equal(M.generations(withGreat), 4);
});

test('s2-family-work countable SVGs and 3/3/3 answer position balance', function () {
  var ctx = H.load({ lessons: ['s2-family-work'] });
  var L = ctx.KL.lessons['s2-family-work'];
  assert.ok(L, 'lesson s2-family-work must be registered');

  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-person'), 4);
  var checks = L.steps.why.blocks.filter(function (b) { return b.type === 'check'; });
  assert.equal(countClass(checks[0].question.figure.svg, 'obj-person'), 2);
  assert.equal(countClass(checks[1].question.figure.svg, 'obj-person'), 1);

  var pq = L.steps.practice.questions;
  assert.equal(countClass(pq[0].figure.svg, 'obj-person'), 4);
  assert.equal(countClass(pq[1].figure.svg, 'obj-person'), 4);
  assert.equal(countClass(pq[2].figure.svg, 'obj-person'), 2);
  assert.equal(countClass(pq[3].figure.svg, 'obj-person'), 2);

  var aq = L.steps.apply.questions;
  assert.equal(countClass(aq[0].figure.svg, 'obj-person'), 3);
  assert.equal(countClass(aq[1].figure.svg, 'obj-person'), 3);

  // Check answer positions spread 3/3/3 across all 9 questions
  var pos = [0, 0, 0];
  pos[L.steps.hook.answer] += 1;
  checks.map(function (b) { return b.question; }).concat(pq, aq).forEach(function (qq) {
    var idx = qq.options.findIndex(function (o) { return o.correct; });
    assert.ok(idx >= 0 && idx <= 2);
    pos[idx] += 1;
  });
  assert.deepEqual(pos, [3, 3, 3]);
});

test('s2-family-work/tree widget DOM, wrong rows, tasks, re-guess and post-completion clicks', function () {
  var ctx = H.load({ lessons: ['s2-family-work'] });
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
  var widgetFn = ctx.KL.widgets['s2-family-work/tree'];
  widgetFn(host, { done: function (id) { doneTasks.push(id); } });

  // Mount: visible instruction, 0 speech, 0 tasks done
  var msgEl = dom.byRole(host, 'fw-msg');
  assert.ok(dom.textOf(msgEl).length > 5);
  assert.equal(spoken.length, 0);
  assert.equal(doneTasks.length, 0);

  // Wrong row for Grandma (row 2) -> does not advance, asks guiding question
  dom.byRole(host, 'row-2').click();
  assert.equal(doneTasks.length, 0);
  assert.equal(dom.byRole(host, 'fw-board').getAttribute('data-placed'), '1');

  // Place Grandma (row 1), Dad (wrong row 3 then right row 2), Brother (row 3), Sister (row 3)
  dom.byRole(host, 'row-1').click();
  dom.byRole(host, 'row-3').click();
  assert.ok(dom.textOf(msgEl).indexOf('con của ai') !== -1);
  dom.byRole(host, 'row-2').click();
  dom.byRole(host, 'row-3').click();
  assert.equal(doneTasks.length, 0);
  dom.byRole(host, 'row-3').click();
  assert.ok(doneTasks.includes('place-family'));
  assert.equal(dom.byRole(host, 'fw-board').getAttribute('data-placed'), '5');
  assert.equal(dom.byRole(host, 'fw-board').getAttribute('data-gens'), '3');

  // Predict tab: tapping Check without guessing does not complete task
  dom.byRole(host, 'tab-predict').click();
  dom.byRole(host, 'check-predict').click();
  assert.equal(doneTasks.includes('predict-baby'), false);

  // Guess 'Still 3' and tap Check -> completes 'predict-baby'
  dom.byRole(host, 'guess-3').click();
  dom.byRole(host, 'check-predict').click();
  assert.ok(doneTasks.includes('predict-baby'));
  assert.equal(dom.byRole(host, 'fw-board').getAttribute('data-predict-shown'), '1');
  assert.equal(dom.byRole(host, 'fw-board').getAttribute('data-gens'), '3');

  // Re-guessing hides previous reveal
  dom.byRole(host, 'guess-4').click();
  assert.equal(dom.byRole(host, 'fw-board').getAttribute('data-predict-shown'), '0');

  // Survives arbitrary clicks after completion
  dom.byRole(host, 'check-predict').click();
  dom.byRole(host, 'tab-build').click();
  dom.byRole(host, 'row-1').click();
  dom.byRole(host, 'reset-build').click();
  assert.equal(dom.byRole(host, 'fw-board').getAttribute('data-placed'), '1');
  assert.ok(spoken.length >= 12);
});

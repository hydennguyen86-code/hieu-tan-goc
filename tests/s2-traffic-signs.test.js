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

test('s2-traffic-signs pure model: kind uses only shape/border/fill and ignores name', function () {
  var ctx = H.load({ lessons: ['s2-traffic-signs'] });
  var M = ctx.KL.widgets['s2-traffic-signs/sort'].model;

  assert.equal(M.kind({ shape: 'circle', border: 'red', fill: 'white', name: 'Bệnh viện' }), 'prohibit');
  assert.equal(M.kind({ shape: 'triangle', border: 'red', fill: 'yellow', name: 'Cấm đi bộ' }), 'warning');
  assert.equal(M.kind({ shape: 'square', border: 'blue', fill: 'blue', name: 'Nguy hiểm trẻ em' }), 'guide');
  assert.equal(M.kind({ shape: 'rect', border: 'blue', fill: 'blue', name: 'Cấm xe đạp' }), 'guide');
  assert.equal(M.kind({ shape: 'octagon', border: 'white', fill: 'red', name: 'Dừng lại' }), 'other');

  var res = M.sort([
    { id: 'a', shape: 'circle', border: 'red', fill: 'white' },
    { id: 'b', shape: 'triangle', border: 'red', fill: 'yellow' },
    { id: 'c', shape: 'square', border: 'blue', fill: 'blue' },
    { id: 'd', shape: 'rect', border: 'blue', fill: 'blue' }
  ]);
  assert.equal(res.prohibit.length, 1);
  assert.equal(res.warning.length, 1);
  assert.equal(res.guide.length, 2);
  assert.equal(res.other.length, 0);
});

test('s2-traffic-signs countable SVGs and 3/3/3 answer position balance', function () {
  var ctx = H.load({ lessons: ['s2-traffic-signs'] });
  var L = ctx.KL.lessons['s2-traffic-signs'];
  assert.ok(L, 'lesson s2-traffic-signs must be registered');

  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-sign'), 1);
  var checks = L.steps.why.blocks.filter(function (b) { return b.type === 'check'; });
  assert.equal(countClass(checks[0].question.figure.svg, 'obj-sign'), 1);
  assert.equal(countClass(checks[1].question.figure.svg, 'obj-sign'), 1);

  var pq = L.steps.practice.questions;
  assert.equal(countClass(pq[0].figure.svg, 'obj-sign'), 1);
  assert.equal(countClass(pq[1].figure.svg, 'obj-sign'), 1);
  assert.equal(countClass(pq[2].figure.svg, 'obj-vehicle'), 1);
  assert.equal(countClass(pq[3].figure.svg, 'obj-vehicle'), 1);

  var aq = L.steps.apply.questions;
  assert.equal(countClass(aq[0].figure.svg, 'obj-vehicle'), 1);
  assert.equal(countClass(aq[1].figure.svg, 'obj-sign'), 1);

  // Check 3/3/3 answer position balance
  var pos = [0, 0, 0];
  pos[L.steps.hook.answer] += 1;
  checks.map(function (b) { return b.question; }).concat(pq, aq).forEach(function (qq) {
    var idx = qq.options.findIndex(function (o) { return o.correct; });
    assert.ok(idx >= 0 && idx <= 2);
    pos[idx] += 1;
  });
  assert.deepEqual(pos, [3, 3, 3]);
});

test('s2-traffic-signs/sort widget DOM, wrong sorts, tasks, re-guess and post-completion clicks', function () {
  var ctx = H.load({ lessons: ['s2-traffic-signs'] });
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
  var widgetFn = ctx.KL.widgets['s2-traffic-signs/sort'];
  widgetFn(host, { done: function (id) { doneTasks.push(id); } });

  // Mount: visible instruction, 0 speech, 0 tasks done
  var msgEl = dom.byRole(host, 'ts-msg');
  assert.ok(dom.textOf(msgEl).length > 5);
  assert.equal(spoken.length, 0);
  assert.equal(doneTasks.length, 0);

  // Wrong sort for sign 1 (no-bike = prohibit) -> does not advance
  dom.byRole(host, 'sort-warning').click();
  assert.equal(doneTasks.length, 0);
  assert.equal(dom.byRole(host, 'ts-board').getAttribute('data-sorted'), '0');

  // Sort all 4 signs: prohibit, warning, guide, prohibit -> completes 'sort-signs'
  dom.byRole(host, 'sort-prohibit').click();
  dom.byRole(host, 'sort-warning').click();
  dom.byRole(host, 'sort-guide').click();
  assert.equal(doneTasks.length, 0);
  dom.byRole(host, 'sort-prohibit').click();
  assert.ok(doneTasks.includes('sort-signs'));
  assert.equal(dom.byRole(host, 'ts-board').getAttribute('data-sorted'), '4');

  // Predict tab: tapping Reveal without guessing does not complete
  dom.byRole(host, 'tab-predict').click();
  dom.byRole(host, 'reveal-sign').click();
  assert.equal(doneTasks.includes('predict-unknown'), false);

  // Guess 'warning' and tap Reveal -> completes 'predict-unknown'
  dom.byRole(host, 'pred-warning').click();
  dom.byRole(host, 'reveal-sign').click();
  assert.ok(doneTasks.includes('predict-unknown'));
  assert.equal(dom.byRole(host, 'ts-board').getAttribute('data-revealed'), '1');

  // Re-guessing hides revealed sign again
  dom.byRole(host, 'pred-prohibit').click();
  assert.equal(dom.byRole(host, 'ts-board').getAttribute('data-revealed'), '0');

  // Survives arbitrary clicks after completion
  dom.byRole(host, 'reveal-sign').click();
  dom.byRole(host, 'tab-sort').click();
  dom.byRole(host, 'sort-guide').click();
  dom.byRole(host, 'reset-sort').click();
  assert.equal(dom.byRole(host, 'ts-board').getAttribute('data-sorted'), '0');
  assert.ok(spoken.length >= 12);
});

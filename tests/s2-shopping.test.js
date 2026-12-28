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

test('s2-shopping pure model: expired or torn pack is never chosen, cheaper usable pack wins', function () {
  var ctx = H.load({ lessons: ['s2-shopping'] });
  var M = ctx.KL.widgets['s2-shopping/choose'].model;

  var expiredCheap = { id: 'exp', expMonth: 3, intact: true, torn: false, price: 1 };
  var tornCheap = { id: 'torn', expMonth: 10, intact: false, torn: true, price: 1 };
  var goodPricey = { id: 'good-hi', expMonth: 8, intact: true, torn: false, price: 50 };
  var goodFair = { id: 'good-lo', expMonth: 6, intact: true, torn: false, price: 12 };

  assert.equal(M.usable(expiredCheap, 5), false);
  assert.equal(M.usable(tornCheap, 5), false);
  assert.equal(M.usable(goodPricey, 5), true);
  assert.equal(M.usable(goodFair, 5), true);
  // Same-month expiry is still usable
  assert.equal(M.usable({ expMonth: 5, intact: true, torn: false, price: 10 }, 5), true);

  // Expired or torn pack is NEVER chosen no matter how cheap
  assert.equal(M.better(expiredCheap, goodPricey, 5), goodPricey);
  assert.equal(M.better(goodPricey, expiredCheap, 5), goodPricey);
  assert.equal(M.better(tornCheap, goodPricey, 5), goodPricey);
  assert.equal(M.better(goodPricey, tornCheap, 5), goodPricey);
  assert.equal(M.better(expiredCheap, tornCheap, 5), null);

  // Between two usable packs, the cheaper one is chosen
  assert.equal(M.better(goodPricey, goodFair, 5), goodFair);
  assert.equal(M.better(goodFair, goodPricey, 5), goodFair);
});

test('s2-shopping countable SVGs and 3/3/3 answer position balance', function () {
  var ctx = H.load({ lessons: ['s2-shopping'] });
  var L = ctx.KL.lessons['s2-shopping'];
  assert.ok(L, 'lesson s2-shopping must be registered');

  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-person'), 2);
  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-pack'), 2);

  var checks = L.steps.why.blocks.filter(function (b) { return b.type === 'check'; });
  assert.equal(countClass(checks[0].question.figure.svg, 'obj-person'), 3);
  assert.equal(countClass(checks[1].question.figure.svg, 'obj-pack'), 2);

  var pq = L.steps.practice.questions;
  assert.equal(countClass(pq[1].figure.svg, 'obj-pack'), 1);
  assert.equal(countClass(pq[2].figure.svg, 'obj-person'), 3);
  assert.equal(countClass(pq[2].figure.svg, 'obj-apple'), 3);

  var aq = L.steps.apply.questions;
  assert.equal(countClass(aq[0].figure.svg, 'obj-pack'), 3);
  assert.equal(countClass(aq[1].figure.svg, 'obj-person'), 3);

  var pos = [0, 0, 0];
  pos[L.steps.hook.answer] += 1;
  checks.map(function (b) { return b.question; }).concat(pq, aq).forEach(function (qq) {
    var idx = qq.options.findIndex(function (o) { return o.correct; });
    assert.ok(idx >= 0 && idx <= 2);
    pos[idx] += 1;
  });
  assert.deepEqual(pos, [3, 3, 3]);
});

test('s2-shopping/choose widget DOM, inspection, wrong picks, tasks, re-guess and post-completion', function () {
  var ctx = H.load({ lessons: ['s2-shopping'] });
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
  ctx.KL.widgets['s2-shopping/choose'](host, { done: function (id) { doneTasks.push(id); } });

  // Mount: visible instruction, 0 speech, 0 tasks done
  var msgEl = dom.byRole(host, 'sh-msg');
  assert.ok(dom.textOf(msgEl).length > 5);
  assert.equal(spoken.length, 0);
  assert.equal(doneTasks.length, 0);

  // Inspect date, pack, price on Item 1 (Milk: B is right, A is expired)
  dom.byRole(host, 'check-date').click();
  dom.byRole(host, 'check-pack').click();
  dom.byRole(host, 'check-price').click();
  dom.byRole(host, 'pick-a').click(); // wrong: expired
  assert.equal(dom.byRole(host, 'sh-board').getAttribute('data-done-count'), '0');
  dom.byRole(host, 'pick-b').click(); // right
  assert.equal(dom.byRole(host, 'sh-board').getAttribute('data-done-count'), '1');

  // Item 2 (Bread: A is right, B is torn). Picking before all three checks is not accepted.
  dom.byRole(host, 'pick-a').click();
  assert.equal(dom.byRole(host, 'sh-board').getAttribute('data-done-count'), '1');
  ['check-date', 'check-pack', 'check-price'].forEach(function (r) { dom.byRole(host, r).click(); });
  dom.byRole(host, 'pick-b').click(); // wrong: torn
  assert.equal(dom.byRole(host, 'sh-board').getAttribute('data-done-count'), '1');
  dom.byRole(host, 'pick-a').click(); // right
  assert.equal(dom.byRole(host, 'sh-board').getAttribute('data-done-count'), '2');

  // Item 3 (Notebook: A is cheaper, B is pricier, no expiry date)
  ['check-date', 'check-pack', 'check-price'].forEach(function (r) { dom.byRole(host, r).click(); });
  dom.byRole(host, 'check-date').click();
  assert.match(dom.byRole(host, 'sh-board').innerHTML, /Không có hạn/);
  dom.byRole(host, 'pick-b').click(); // wrong: pricier
  assert.equal(doneTasks.length, 0);
  dom.byRole(host, 'pick-a').click(); // right -> completes choose-items
  assert.ok(doneTasks.includes('choose-items'));
  assert.equal(dom.byRole(host, 'sh-board').getAttribute('data-done-count'), '3');

  // Predict tab: flipping without guess does not complete
  dom.byRole(host, 'tab-predict').click();
  dom.byRole(host, 'flip-carton').click();
  assert.equal(doneTasks.includes('predict-milk'), false);

  // Guess 'no' and flip -> completes predict-milk
  dom.byRole(host, 'guess-no').click();
  dom.byRole(host, 'flip-carton').click();
  assert.ok(doneTasks.includes('predict-milk'));
  assert.equal(dom.byRole(host, 'sh-board').getAttribute('data-predict-shown'), '1');

  // Re-guessing hides previous reveal
  dom.byRole(host, 'guess-buy').click();
  assert.equal(dom.byRole(host, 'sh-board').getAttribute('data-predict-shown'), '0');

  // Survives arbitrary clicks after completion
  dom.byRole(host, 'flip-carton').click();
  dom.byRole(host, 'tab-choose').click();
  dom.byRole(host, 'pick-a').click();
  dom.byRole(host, 'reset-choose').click();
  assert.equal(dom.byRole(host, 'sh-board').getAttribute('data-done-count'), '0');
  assert.ok(spoken.length >= 14);
});

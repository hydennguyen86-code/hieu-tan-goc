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

test('m2-money pure model: total, more, and all ways(target) up to 1 000 verified independently', function () {
  var ctx = H.load({ lessons: ['m2-money'] });
  var M = ctx.KL.widgets['m2-money/wallet'].model;

  assert.equal(M.total([500, 200, 100]), 800);
  assert.equal(M.total([]), 0);
  assert.equal(M.more([100, 100, 100], [500]), 'b');
  assert.equal(M.more([200, 200, 200], [500]), 'a');
  assert.equal(M.more([500, 500], [1000]), 'equal');

  // Independent DP count of combinations using {100, 200, 500, 1000}
  var dp = new Array(11).fill(0);
  dp[0] = 1;
  [1, 2, 5, 10].forEach(function (coin) {
    for (var s = coin; s <= 10; s++) dp[s] += dp[s - coin];
  });

  for (var t = 100; t <= 1000; t += 100) {
    var list = M.ways(t);
    assert.equal(list.length, dp[t / 100], 'Number of ways for ' + t);
    var seen = new Set();
    list.forEach(function (combo) {
      assert.equal(M.total(combo), t);
      combo.forEach(function (d) {
        assert.ok([100, 200, 500, 1000].includes(d), 'Invalid denom ' + d);
      });
      var key = combo.slice().sort(function (x, y) { return y - x; }).join('+');
      assert.equal(seen.has(key), false, 'Duplicate combo ' + key);
      seen.add(key);
    });
  }
  assert.equal(M.ways(1000).length, 11);
});

test('m2-money countable notes SVGs and 3/3/3 answer balance', function () {
  var ctx = H.load({ lessons: ['m2-money'] });
  var L = ctx.KL.lessons['m2-money'];
  assert.ok(L, 'lesson m2-money must be registered');

  // Hook: 2 notes (An) + 1 note (Binh) = 3 notes
  assert.equal(countClass(L.steps.hook.figure.svg, 'obj-note'), 3);

  var checks = L.steps.why.blocks.filter(function (b) { return b.type === 'check'; });
  assert.equal(countClass(checks[0].question.figure.svg, 'obj-note'), 2);
  assert.equal(countClass(checks[1].question.figure.svg, 'obj-note'), 1);

  var pq = L.steps.practice.questions;
  assert.equal(countClass(pq[0].figure.svg, 'obj-note'), 3); // 1x500 + 2x100
  assert.equal(countClass(pq[1].figure.svg, 'obj-note'), 3); // 2x200 + 1x100
  assert.equal(countClass(pq[2].figure.svg, 'obj-note'), 1); // 1x500
  assert.equal(countClass(pq[3].figure.svg, 'obj-note'), 4); // 3x200 + 1x500

  var aq = L.steps.apply.questions;
  assert.equal(countClass(aq[1].figure.svg, 'obj-person'), 1);
  assert.equal(countClass(aq[1].figure.svg, 'obj-note'), 1);

  var pos = [0, 0, 0];
  pos[L.steps.hook.answer] += 1;
  checks.map(function (b) { return b.question; }).concat(pq, aq).forEach(function (qq) {
    var idx = qq.options.findIndex(function (o) { return o.correct; });
    assert.ok(idx >= 0 && idx <= 2);
    pos[idx] += 1;
  });
  assert.deepEqual(pos, [3, 3, 3]);
});

test('m2-money/wallet widget DOM, multiple valid ways, empty/wrong guard, re-guess and post-completion', function () {
  var ctx = H.load({ lessons: ['m2-money'] });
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
  ctx.KL.widgets['m2-money/wallet'](host, { done: function (id) { doneTasks.push(id); } });

  // Mount: visible instruction, 0 speech, 0 tasks done
  var msgEl = dom.byRole(host, 'mn-msg');
  assert.ok(dom.textOf(msgEl).length > 5);
  assert.equal(spoken.length, 0);
  assert.equal(doneTasks.length, 0);

  // Tapping Check on empty wallet -> does not complete
  dom.byRole(host, 'check-build').click();
  assert.equal(doneTasks.length, 0);

  // Wrong total (500 + 100 = 600) -> does not complete
  dom.byRole(host, 'add-500').click();
  dom.byRole(host, 'add-100').click();
  dom.byRole(host, 'check-build').click();
  assert.equal(doneTasks.length, 0);

  // Add another 100 -> 700 -> Check -> completes build-700
  dom.byRole(host, 'add-100').click();
  assert.equal(dom.byRole(host, 'mn-board').getAttribute('data-total'), '700');
  dom.byRole(host, 'check-build').click();
  assert.ok(doneTasks.includes('build-700'));

  // Predict tab: Count without guessing does not complete
  dom.byRole(host, 'tab-predict').click();
  dom.byRole(host, 'count-predict').click();
  assert.equal(doneTasks.includes('predict-wallet'), false);

  // Guess Wallet B and Count -> completes predict-wallet
  dom.byRole(host, 'guess-b').click();
  dom.byRole(host, 'count-predict').click();
  assert.ok(doneTasks.includes('predict-wallet'));
  assert.equal(dom.byRole(host, 'mn-board').getAttribute('data-predict-shown'), '1');

  // Re-guessing hides previous reveal
  dom.byRole(host, 'guess-a').click();
  assert.equal(dom.byRole(host, 'mn-board').getAttribute('data-predict-shown'), '0');

  // Survives arbitrary clicks after completion
  dom.byRole(host, 'count-predict').click();
  dom.byRole(host, 'tab-build').click();
  dom.byRole(host, 'pop-note').click();
  dom.byRole(host, 'clear-wallet').click();
  dom.byRole(host, 'next-target').click();
  assert.equal(dom.byRole(host, 'mn-board').getAttribute('data-total'), '0');
  assert.ok(spoken.length >= 12);
});

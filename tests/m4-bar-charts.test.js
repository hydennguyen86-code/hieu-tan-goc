'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'm4-bar-charts';

function makeDoc() {
  function El(tag) {
    this.tag = tag; this.attrs = {}; this.children = []; this.ls = {};
    this.className = ''; this.own = ''; this.html = ''; this.style = {};
    this.parentNode = null;
  }
  El.prototype = {
    get firstChild() { return this.children[0] || null; },
    get textContent() { return this.own + this.children.map(function (c) { return c.textContent; }).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get innerHTML() { return this.html; },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener: function (k, f) { (this.ls[k] = this.ls[k] || []).push(f); },
    appendChild: function (c) { this.children.push(c); c.parentNode = this; return c; },
    dispatch: function (type) { var me = this; (this.ls[type] || []).forEach(function (f) { f({ type: type, target: me, currentTarget: me }); }); },
    all: function (pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach(function (c) { c.all(pred, out); }); return out; }
  };
  var doc = {
    createElement: function (t) { var e = new El(t); e.ownerDocument = doc; return e; },
    createElementNS: function (_, t) { var e = new El(t); e.ownerDocument = doc; return e; },
    createTextNode: function (s) { var n = new El('#text'); n.own = String(s); return n; },
    createDocumentFragment: function () { return new El('#frag'); },
    body: new El('body'), head: new El('head'), documentElement: new El('html')
  };
  return doc;
}

function mount() {
  var env = load({ lessons: [ID] });
  var KL = env.KL;
  var doc = makeDoc();
  env.ctx.document = doc;
  env.run('js/svg.js');
  // Strict KL.svg.el check: 3rd argument MUST be an array when provided
  var origEl = KL.svg.el;
  KL.svg.el = function (tag, attrs, children) {
    if (children !== undefined && !Array.isArray(children)) {
      throw new Error('KL.svg.el 3rd argument must be an array');
    }
    return origEl.call(KL.svg, tag, attrs, children);
  };
  var root = doc.createElement('div');
  var calls = [];
  KL.widgets['m4-bar-charts/build'](root, { done: function (id) { calls.push(id); } });
  function role(r) { return root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === r; })[0]; }
  function buttons() { return root.all(function (e) { return e.tag === 'button'; }); }
  return { root: root, calls: calls, role: role, buttons: buttons, model: KL.widgets['m4-bar-charts/build'].model, KL: KL };
}

test('model: TABLES has 4 distinct steps (2, 5, 10, 20) and each has a midway bar', function () {
  var M = mount().model;
  assert.equal(M.TABLES.length, 4);
  assert.deepEqual(Array.from(M.TABLES.map(function (t) { return t.step; })), [2, 5, 10, 20]);
  M.TABLES.forEach(function (tb) {
    if (tb.step !== 5) assert.ok(tb.rows.some(function (r) { return r.target % tb.step === tb.step / 2; }), tb.id + ' needs a midway bar');
    tb.rows.forEach(function (r) { assert.ok((r.target - r.start) % tb.delta === 0 && r.target <= tb.max, tb.id + ' reachable by whole presses'); });
    assert.ok(M.check(tb, tb.rows.map(function (r) { return r.start; })).length > 0, tb.id + ' must not start solved');
    assert.deepEqual(Array.from(M.check(tb, tb.rows.map(function (r) { return r.target; }))), []);
  });
});

test('model: height(value, step, px) is strictly proportional', function () {
  var M = mount().model;
  assert.equal(M.height(0, 10, 20), 0);
  assert.equal(M.height(10, 10, 20), 20);
  assert.equal(M.height(15, 10, 20), 30);
  assert.equal(M.height(35, 10, 40), 140);
  assert.equal(M.height(70, 20, 30), 105);
});

test('widget: drawn SVG bar heights match value proportions and all buttons have unique data-role >= 44px', function () {
  var w = mount();
  var roles = w.buttons().map(function (b) { return b.getAttribute('data-role'); });
  assert.equal(new Set(roles).size, roles.length, 'every button has unique data-role');
  w.buttons().forEach(function (b) {
    assert.ok(parseInt(b.style.minHeight, 10) >= 44, b.getAttribute('data-role') + ' minHeight >= 44');
  });
  var pic = w.role('picture');
  var bars = pic.all(function (e) { return e.getAttribute && e.getAttribute('class') === 'chart-bar'; });
  assert.equal(bars.length, 4);
  // Start values for table 0 (step 2, max 12): [2, 4, 8, 4] -> bar 1 height = 2 * bar 0 height, bar 2 = 4 * bar 0
  var hs = bars.map(function (b) { return parseFloat(b.getAttribute('height')); });
  assert.ok(Math.abs(hs[1] / hs[0] - 2) < 0.05);
  assert.ok(Math.abs(hs[2] / hs[0] - 4) < 0.05);
  assert.ok(Math.abs(hs[3] / hs[0] - 2) < 0.05);
});

test('widget: the bar value is never written out, so the child has to read the axis', function () {
  var w = mount();
  assert.equal(w.role('val-0').textContent, 'Tổ 1Team 1');
});

test('widget: both prediction charts use the same squares, so 40 is 8 squares at step 5 and 2 at step 20', function () {
  var w = mount(), P = w.model.PREDICT_DATA;
  var hs = w.model.drawPredictSvg(true).all(function (e) { return e.getAttribute('class') === 'pred-bar'; }).map(function (e) { return parseFloat(e.getAttribute('height')); });
  assert.equal(hs.length, 6);
  assert.ok(Math.abs(hs[1] / hs[4] - P.rightStep / P.leftStep) < 0.01);
  assert.ok(40 / P.leftStep <= P.cells);
});

test('widget: a wrong guess still completes the prediction, and its message stays in its own tab', function () {
  var w = mount();
  w.role('tab-predict').dispatch('click');
  w.role('pred-2').dispatch('click');
  assert.deepEqual(Array.from(w.calls), ['t-predict']);
  assert.match(w.role('msg').textContent, /Khác với con đoán/);
  w.role('tab-milk').dispatch('click');
  assert.match(w.role('msg').textContent, /Mỗi vạch là 5 hộp/);
});

test('widget: solving small-step, large-step and predict completes all 3 auto tasks', function () {
  var w = mount();
  var M = w.model;
  // Solve table 0 (paintings: start [2,4,8,4], target [4,7,10,6], delta 1)
  [2, 3, 2, 2].forEach(function (clicks, col) {
    for (var i = 0; i < clicks; i++) w.role('plus-' + col).dispatch('click');
  });
  w.role('check-btn').dispatch('click');
  assert.ok(w.calls.includes('t-build-small'));

  // Switch to step 10 (paper: start [10,20,40,20], target [20,35,50,30], delta 5)
  w.role('tab-paper').dispatch('click');
  [2, 3, 2, 2].forEach(function (clicks, col) {
    for (var i = 0; i < clicks; i++) w.role('plus-' + col).dispatch('click');
  });
  w.role('check-btn').dispatch('click');
  assert.ok(w.calls.includes('t-build-large'));

  // Switch to predict and answer right on first try
  w.role('tab-predict').dispatch('click');
  w.role('pred-' + M.PREDICT_DATA.answer).dispatch('click');
  assert.ok(w.calls.includes('t-predict'));
  assert.equal(w.calls.length, 3);
});

test('lesson validates cleanly, has 8 questions with balanced lengths, and figures have exact bar counts', function () {
  var env = load({ lessons: [ID] });
  var L = env.KL.lessons[ID];
  assert.deepEqual(Array.from(env.KL.validate.lesson(L)), []);
  assert.equal(L.version, 1);

  var checks = L.steps.why.blocks.filter(function (b) { return b.type === 'check'; }).map(function (b) { return b.question; });
  var allQ = checks.concat(L.steps.practice.questions, L.steps.apply.questions);
  assert.equal(allQ.length, 8);

  ['vi', 'en'].forEach(function (lang) {
    var longest = 0, shortest = 0;
    allQ.forEach(function (q) {
      var rightLen = q.options.find(function (o) { return o.correct; }).text[lang].length;
      var rest = q.options.filter(function (o) { return !o.correct; }).map(function (o) { return o.text[lang].length; });
      if (rest.every(function (r) { return r < rightLen; })) longest++;
      if (rest.every(function (r) { return r > rightLen; })) shortest++;
    });
    assert.ok(longest <= Math.floor(allQ.length / 3), lang + ' longest ' + longest);
    assert.ok(shortest <= Math.floor(allQ.length / 3), lang + ' shortest ' + shortest);
  });

  // Bar counts in key figures
  assert.equal((L.steps.hook.figure.svg.match(/class="obj-bar"/g) || []).length, 3);
  assert.equal((checks[0].figure.svg.match(/class="obj-bar"/g) || []).length, 4);
  assert.equal((L.steps.practice.questions[1].figure.svg.match(/class="obj-bar"/g) || []).length, 2);
  assert.equal((L.steps.summary.figure.svg.match(/class="sum-box"/g) || []).length, 4);
});

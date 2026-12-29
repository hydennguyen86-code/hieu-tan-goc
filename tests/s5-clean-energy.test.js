'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 's5-clean-energy';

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
  var origEl = KL.svg.el;
  KL.svg.el = function (tag, attrs, children) {
    if (children !== undefined && !Array.isArray(children)) {
      throw new Error('KL.svg.el 3rd argument must be an array');
    }
    return origEl.call(KL.svg, tag, attrs, children);
  };
  var root = doc.createElement('div');
  var calls = [];
  KL.widgets['s5-clean-energy/village'](root, { done: function (id) { calls.push(id); } });
  function role(r) { return root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === r; })[0]; }
  function buttons() { return root.all(function (e) { return e.tag === 'button'; }); }
  return { root: root, calls: calls, role: role, buttons: buttons, model: KL.widgets['s5-clean-energy/village'].model, KL: KL };
}

test('model: power(source, time, wind) returns integers 0..4 and cloudy solar is non-zero', function () {
  var M = mount().model;
  assert.equal(M.power('solar', 'noon', 'calm'), 4);
  assert.ok(M.power('solar', 'cloudy', 'calm') > 0 && M.power('solar', 'cloudy', 'calm') < 4, 'cloudy solar still makes some power');
  assert.equal(M.power('solar', 'night', 'strong'), 0);
  assert.equal(M.power('wind', 'noon', 'calm'), 0);
  assert.equal(M.power('wind', 'night', 'moderate'), 2);
  assert.equal(M.power('wind', 'night', 'strong'), 4);
  assert.equal(M.power('water', 'night', 'calm'), 2);
  assert.equal(M.lampsLit('night', 'calm'), 2);
  assert.equal(M.lampsLit('noon', 'strong'), 8);
});

test('widget: opens on Predict; buttons have unique data-role >= 44px; a wrong guess still completes', function () {
  var w = mount();
  assert.equal(w.calls.length, 0, 'must not start already solved');
  assert.equal(w.role('picture'), undefined, 'the answer scene is hidden before the guess');
  w.role('pred-0').dispatch('click');
  assert.deepEqual(Array.from(w.calls), ['t-predict']);
  assert.ok(w.role('picture'));
  w.role('tab-sim').dispatch('click');
  var roles = w.buttons().map(function (b) { return b.getAttribute('data-role'); });
  assert.equal(new Set(roles).size, roles.length, 'every button has unique data-role');
  w.buttons().forEach(function (b) {
    assert.ok(parseInt(b.style.minHeight, 10) >= 44, b.getAttribute('data-role') + ' minHeight >= 44');
  });
  var on = w.role('picture').all(function (e) { return e.getAttribute && e.getAttribute('class') === 'obj-lamp-on'; });
  assert.equal(on.length, 3);
});

test('widget: only a strong wind lights 6 lamps at night; 8 lamps need sun and wind together', function () {
  var w = mount();
  w.role('tab-sim').dispatch('click');
  w.role('time-night').dispatch('click');
  w.role('wind-moderate').dispatch('click');
  assert.equal(w.calls.length, 0);
  w.role('wind-strong').dispatch('click');
  assert.deepEqual(Array.from(w.calls), ['t-night-wind']);
  w.role('time-cloudy').dispatch('click');
  assert.equal(w.calls.length, 1);
  w.role('time-noon').dispatch('click');
  assert.deepEqual(Array.from(w.calls), ['t-night-wind', 't-all-lamps']);
});

test('lesson validates cleanly, balances option lengths, and has 4 summary boxes', function () {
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

  assert.equal((L.steps.summary.figure.svg.match(/class="sum-box"/g) || []).length, 4);
});

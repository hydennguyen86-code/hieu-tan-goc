'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'b9-evolution';

test(ID + ': model.survive favors camouflaged moth matching bark color', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets[ID + '/moth-bark'];
  assert.ok(w && w.model, 'widget model missing');

  var ll = w.model.survive('light', 'light');
  assert.equal(ll.camouflaged, true);
  assert.equal(ll.outcome, 'higher');
  assert.equal(ll.dominantAfterGenerations, 'light');

  var ld = w.model.survive('light', 'dark');
  assert.equal(ld.camouflaged, false);
  assert.equal(ld.outcome, 'lower');
  assert.equal(ld.dominantAfterGenerations, 'light');

  var dd = w.model.survive('dark', 'dark');
  assert.equal(dd.camouflaged, true);
  assert.equal(dd.outcome, 'higher');
  assert.equal(dd.dominantAfterGenerations, 'dark');

  var dl = w.model.survive('dark', 'light');
  assert.equal(dl.camouflaged, false);
  assert.equal(dl.outcome, 'lower');
  assert.equal(dl.dominantAfterGenerations, 'dark');
});

test(ID + ': lesson has >= 9 non-open questions and broiler math matches textbook', function () {
  var KL = load({ lessons: [ID] }).KL;
  var L = KL.lessons[ID];
  assert.ok(L, 'lesson missing');

  var nonOpen = 0;
  L.steps.why.blocks.forEach(function (b) { if (b.type === 'check') nonOpen++; });
  L.steps.practice.questions.forEach(function (q) { if (q.type !== 'open') nonOpen++; });
  L.steps.apply.questions.forEach(function (q) { if (q.type !== 'open') nonOpen++; });
  assert.ok(nonOpen >= 9, 'expected >= 9 non-open questions, got ' + nonOpen);

  assert.equal(4200 - 905, 3295);
  var p5 = L.steps.practice.questions[4];
  assert.match(p5.options[2].text.vi, /3 295/);
  assert.equal(p5.options[2].correct, true);
});

'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'b9-human-genetics';

test(ID + ': model.riskLevel orders consanguinity risk strictly from unrelated to close', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets[ID + '/consanguinity-risk'];
  assert.ok(w && w.model, 'widget model missing');

  var low = w.model.riskLevel('unrelated');
  var mid = w.model.riskLevel('distant');
  var high = w.model.riskLevel('close');

  assert.equal(low.level, 'low');
  assert.equal(mid.level, 'medium');
  assert.equal(high.level, 'high');
  assert.ok(low.rank < mid.rank && mid.rank < high.rank);
  assert.ok(low.bars < mid.bars && mid.bars < high.bars);
  assert.equal(low.prohibited, false);
  assert.equal(high.prohibited, true);
});

test(ID + ': lesson has >= 9 non-open questions and figures match textbook numbers', function () {
  var KL = load({ lessons: [ID] }).KL;
  var L = KL.lessons[ID];
  assert.ok(L, 'lesson missing');

  var nonOpen = 0;
  L.steps.why.blocks.forEach(function (b) { if (b.type === 'check') nonOpen++; });
  L.steps.practice.questions.forEach(function (q) { if (q.type !== 'open') nonOpen++; });
  L.steps.apply.questions.forEach(function (q) { if (q.type !== 'open') nonOpen++; });
  assert.ok(nonOpen >= 9, 'expected >= 9 non-open questions, got ' + nonOpen);

  var marriageSvg = L.steps.why.blocks[0].items[1].svg;
  assert.match(marriageSvg, /3/);
  assert.match(marriageSvg, /20/);
  assert.match(marriageSvg, /18/);
});

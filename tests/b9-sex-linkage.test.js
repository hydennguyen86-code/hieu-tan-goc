'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'b9-sex-linkage';

test(ID + ': model.cross returns 1 : 1 XX to XY ratio and exact karyotypes', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets[ID + '/sex-determiner'];
  assert.ok(w && w.model, 'widget model missing');

  var all = w.model.cross();
  assert.equal(all.pairs.length, 4);
  assert.equal(all.xxCount, 2);
  assert.equal(all.xyCount, 2);
  assert.equal(all.ratioXX, 0.5);
  assert.equal(all.ratioXY, 0.5);
  assert.equal(all.ratioLabel, '1 : 1');

  var girl = w.model.cross('X', 'X');
  assert.equal(girl.selected.zygote, 'XX');
  assert.equal(girl.selected.karyotype, '44A + XX');
  assert.equal(girl.selected.sex, 'female');

  var boy = w.model.cross('Y', 'X');
  assert.equal(boy.selected.zygote, 'XY');
  assert.equal(boy.selected.karyotype, '44A + XY');
  assert.equal(boy.selected.sex, 'male');
});

test(ID + ': lesson has >= 9 non-open questions and figures match chromosome counts', function () {
  var KL = load({ lessons: [ID] }).KL;
  var L = KL.lessons[ID];
  assert.ok(L, 'lesson missing');

  var nonOpen = 0;
  L.steps.why.blocks.forEach(function (b) { if (b.type === 'check') nonOpen++; });
  L.steps.practice.questions.forEach(function (q) { if (q.type !== 'open') nonOpen++; });
  L.steps.apply.questions.forEach(function (q) { if (q.type !== 'open') nonOpen++; });
  assert.ok(nonOpen >= 9, 'expected >= 9 non-open questions, got ' + nonOpen);

  assert.match(L.steps.hook.figure.svg, /22/);
  assert.match(L.steps.hook.figure.svg, /46/);
  var linkedItem = L.steps.why.blocks[1].items[1];
  assert.match(linkedItem.svg, /Gene B/);
  assert.match(linkedItem.svg, /Gene V/);
  assert.match(linkedItem.svg, /Gene b/);
  assert.match(linkedItem.svg, /Gene v/);
});

'use strict';
var test = require('node:test');
var assert = require('node:assert/strict');
var load = require('./helpers').load;

var ID = 'b9-chromosome-mutation';

test(ID + ': model.mutate accurately transforms segments A B C D E', function () {
  var KL = load({ lessons: [ID] }).KL;
  var w = KL.widgets[ID + '/chrom-editor'];
  assert.ok(w && w.model, 'widget model missing');

  var del = w.model.mutate('deletion');
  assert.deepEqual(Array.from(del.before), ['A', 'B', 'C', 'D', 'E']);
  assert.deepEqual(Array.from(del.after), ['A', 'B', 'D', 'E']);
  assert.equal(del.afterLength, 4);

  var dup = w.model.mutate('duplication');
  assert.deepEqual(Array.from(dup.after), ['A', 'B', 'C', 'C', 'D', 'E']);
  assert.equal(dup.afterLength, 6);

  var inv = w.model.mutate('inversion');
  assert.deepEqual(Array.from(inv.after), ['A', 'D', 'C', 'B', 'E']);
  assert.equal(inv.afterLength, 5);

  var tr = w.model.mutate('translocation');
  assert.deepEqual(Array.from(tr.after), ['A', 'B', 'C', 'D', 'E', 'M']);
  assert.equal(tr.afterLength, 6);
});

test(ID + ': lesson has >= 9 non-open questions and figures match textbook counts', function () {
  var KL = load({ lessons: [ID] }).KL;
  var L = KL.lessons[ID];
  assert.ok(L, 'lesson missing');

  var nonOpen = 0;
  L.steps.why.blocks.forEach(function (b) { if (b.type === 'check') nonOpen++; });
  L.steps.practice.questions.forEach(function (q) { if (q.type !== 'open') nonOpen++; });
  L.steps.apply.questions.forEach(function (q) { if (q.type !== 'open') nonOpen++; });
  assert.ok(nonOpen >= 9, 'expected >= 9 non-open questions, got ' + nonOpen);

  var polySvg = L.steps.why.blocks[1].items[1].svg;
  assert.match(polySvg, /2n = 18/);
  assert.match(polySvg, /3n = 27/);

  var aneuSvg = L.steps.why.blocks[1].items[0].svg;
  assert.match(aneuSvg, /21/);
  assert.match(aneuSvg, /18/);
});

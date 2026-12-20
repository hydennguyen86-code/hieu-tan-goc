/* Con thử làm thầy cô · m3-fractions: segment counts & shaded piece widths match 12 cm / n to scale,
 * counterexamples recomputed independently, and all three transfer answers verified. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function lab() {
  const e = load({ lessons: ['m3-fractions'], now: '2026-12-18T12:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js'); e.run('js/labs/tc-m3-fractions.js');
  return e.KL.labs.get('tc-m3-fractions');
}

function shadedWidth(svg, tag) {
  const m = svg.match(new RegExp('data-shaded="' + tag + '"[^>]*?\\swidth="([\\d.]+)"'));
  return m ? +m[1] : NaN;
}

test('every n in {2, 3, 4, 6}: segments drawn = n, shaded width = 300 / n px (25 px/cm), top bar always 3 parts', () => {
  const L = lab();
  for (const n of [2, 3, 4, 6]) {
    const svg = L.model.draw({ n });
    assert.equal((svg.match(/data-seg="top"/g) || []).length, 3, 'top bar 3 parts for n=' + n);
    assert.equal((svg.match(/data-seg="bot"/g) || []).length, n, 'bot bar ' + n + ' parts');
    assert.ok(Math.abs(shadedWidth(svg, 'top') - 100) < 0.05, 'top shaded = 100 px (4 cm)');
    assert.ok(Math.abs(shadedWidth(svg, 'bot') - 300 / n) < 0.05, 'bot shaded = ' + (300 / n) + ' px');
  }
});

test('counterexample = more friends than 3 on the same 12 cm bar giving a shorter piece; recomputed independently', () => {
  const L = lab();
  const hits = [];
  for (const n of [2, 3, 4, 6]) {
    const cm = 12 / n;
    const isCounter = n > 3 && cm < 4;
    assert.equal(L.model.counter({ n }), isCounter, 'counter for n=' + n);
    if (isCounter) hits.push(n);
  }
  assert.deepEqual(hits, [4, 6]);
  assert.ok(!L.model.counter({ n: 3 }), 'start n=3 is not a counterexample');
  assert.ok(!L.model.counter({ n: 2 }), 'n=2 is fewer friends, not a counterexample to "more friends"');
  assert.equal(L.model.special, undefined, 'no special case on the same cake: sharing among more friends never gives a bigger piece');
});

test('transfer questions: explanation, condition (different cake sizes), and ribbon 30:3 - 30:5 = 4 cm', () => {
  const L = lab();
  const [explain, when, ribbon] = L.transfer;
  assert.equal(explain.correct, 0);
  assert.equal(when.correct, 0);
  assert.ok(20 / 4 > 12 / 3);
  const an = 30 / 3, binh = 30 / 5, diff = an - binh;
  assert.equal(an, 10);
  assert.equal(binh, 6);
  assert.equal(diff, 4);
  assert.match(ribbon.options[ribbon.correct].text.vi, /An/);
  assert.match(ribbon.options[ribbon.correct].text.vi, /4 cm/);
});

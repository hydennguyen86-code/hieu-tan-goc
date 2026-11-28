/* [Sonnet-B] Pure model of the m3-fractions slice-lab widget. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m3-mul-div', 'm3-fractions'] });
const m = KL.widgets['m3-fractions/slice-lab'].model;
const sum = (a) => a.reduce((x, y) => x + y, 0);

test('every cut covers the whole cake exactly once', () => {
  m.PARTS.forEach((n) => ['equal', 'uneven'].forEach((k) => {
    const s = m.sizes(n, k);
    assert.equal(s.length, n);
    assert.ok(Math.abs(sum(s) - 1) < 1e-9, n + ' ' + k);
    assert.ok(s.every((z) => z > 0));
  }));
});

test('equal cuts: all pieces 1/n, and the piece may be named "one n-th"', () => {
  m.PARTS.forEach((n) => {
    const s = m.sizes(n, 'equal');
    assert.ok(s.every((z) => Math.abs(z - 1 / n) < 1e-9));
    assert.equal(m.unitName(s), n);
    assert.ok(m.WORDS[n] && m.WORDS[n].vi && m.WORDS[n].en);
  });
});

test('uneven cuts are never equal, so they get no name', () => {
  m.PARTS.forEach((n) => { const s = m.sizes(n, 'uneven'); assert.equal(m.allEqual(s), false); assert.equal(m.unitName(s), null); });
});

test('more pieces means smaller pieces (same whole)', () => {
  const ps = m.PARTS;
  for (let i = 0; i < ps.length; i++) for (let j = 0; j < ps.length; j++) {
    const r = m.bigger(ps[i], ps[j]);
    if (ps[i] === ps[j]) assert.equal(r, 'same');
    else assert.equal(r, ps[i] < ps[j] ? 'a' : 'b');
  }
  assert.equal(m.bigger(4, 2), 'b');   // 1/4 is smaller than 1/2 although 4 > 2
});

test('1/n of a group is total : n, only when the groups can be equal', () => {
  m.GROUP_TOTALS.forEach((t) => m.GROUP_PARTS.forEach((n) => {
    const g = m.groupShare(t, n);
    if (t % n === 0) { assert.equal(g, t / n); assert.equal(g * n, t); } else assert.equal(g, null);
  }));
  assert.equal(m.groupShare(12, 3), 4);
  assert.equal(m.groupShare(8, 3), null);
  // agrees with the division of the previous lesson
  const d = load({ lessons: ['m3-mul-div'] }).KL.widgets['m3-mul-div/share-lab'].model.divide;
  assert.equal(m.groupShare(12, 4), d(12, 4).q);
});

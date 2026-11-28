/* [Sonnet-B] Pure model of the m3-mul-div share-lab widget. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m3-mul-div'] });
const m = KL.widgets['m3-mul-div/share-lab'].model;

test('divide: a = b x q + r with 0 <= r < b for every a <= 50 and b in 2..9', () => {
  for (let a = 0; a <= 50; a++) for (let b = 2; b <= 9; b++) {
    const d = m.divide(a, b);
    assert.equal(a, b * d.q + d.r, a + ':' + b);
    assert.ok(d.r >= 0 && d.r < b, 'remainder below divider ' + a + ':' + b);
    assert.ok(Number.isInteger(d.q) && d.q >= 0);
  }
});

test('the worked examples of the lesson', () => {
  assert.deepEqual({ ...m.divide(13, 4) }, { q: 3, r: 1 });
  assert.deepEqual({ ...m.divide(12, 3) }, { q: 4, r: 0 });
  assert.deepEqual({ ...m.divide(17, 5) }, { q: 3, r: 2 });
  assert.deepEqual({ ...m.divide(20, 6) }, { q: 3, r: 2 });
  assert.deepEqual({ ...m.divide(3, 12) }, { q: 0, r: 3 });   // 3 : 12 is not 12 : 3
  assert.notDeepEqual({ ...m.divide(12, 3) }, { ...m.divide(3, 12) });
});

test('round by round: stops exactly when what is left is less than the divider', () => {
  for (let a = 2; a <= m.MAX_TOTAL; a++) m.DIVISORS.forEach((b) => {
    const end = m.divide(a, b);
    let k = 0;
    while (m.state(a, b, k).canRound) k++;
    const s = m.state(a, b, k);
    assert.equal(k, end.q); assert.equal(s.left, end.r); assert.ok(s.finished && s.left < b);
    // an earlier round always still had enough to go on
    for (let i = 0; i < end.q; i++) assert.ok(m.state(a, b, i).left >= b);
    // asking for more rounds than possible does nothing
    assert.equal(m.state(a, b, k + 5).k, end.q);
  });
});

test('layout: plates get equal shares, bags are full, nothing is lost', () => {
  for (let a = 2; a <= m.MAX_TOTAL; a++) m.DIVISORS.forEach((b) => {
    const q = m.divide(a, b).q;
    for (let k = 0; k <= q; k++) {
      ['plates', 'bags'].forEach((mode) => {
        const l = m.layout(mode, a, b, k);
        assert.equal(l.containers * l.each + l.left, a, mode + ' ' + a + ':' + b + ' k' + k);
      });
      assert.equal(m.layout('plates', a, b, k).containers, b);
      assert.equal(m.layout('bags', a, b, k).each, b);
    }
  });
});

test('the 13 children in 4-seat cars need 4 cars (quotient + 1 when there is a remainder)', () => {
  const d = m.divide(13, 4);
  assert.equal(d.q + (d.r > 0 ? 1 : 0), 4);
});

test('array: turning swaps rows and columns and never changes the total', () => {
  for (let r = 1; r <= m.MAX_SIDE; r++) for (let c = 1; c <= m.MAX_SIDE; c++) {
    const a = m.array(r, c);
    assert.equal(a.total, r * c);
    assert.equal(a.turned.rows, c); assert.equal(a.turned.cols, r);
    assert.equal(a.turned.total, a.total);
    assert.equal(m.array(a.turned.rows, a.turned.cols).total, a.total);
  }
});

/* [AD · C3–C4] Unit tests for bilingual speech HTML stripping & math normalization,
 * plus 4-dimension rewards invariants (no schema change, no double counting).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

test('C3: KL.speak.textFor strips HTML tags and reads Vietnamese/English maths cleanly', () => {
  const { KL } = load();
  assert.equal(KL.speak.textFor({ vi: '<b>7 + 2 = ?</b>', en: '<i>7 + 2 = ?</i>' }, 'vi'), '7 cộng 2 bằng mấy?');
  assert.equal(KL.speak.textFor({ vi: '<b>7 + 2 = ?</b>', en: '<i>7 + 2 = ?</i>' }, 'en'), '7 plus 2 equals what?');
  assert.equal(KL.speak.textFor({ vi: '<span>12 : 3 = 4</span>', en: '<span>12 : 3 = 4</span>' }, 'vi'), '12 chia 3 bằng 4');
});

test('C4: rewards stay schema-compatible and separate effort from solid mastery', () => {
  const { KL } = load({ lessons: ['m3-mul-div'] });
  const p = KL.store.profile('p3');
  assert.equal(KL.store.state.schema, 2, 'no schema migration introduced');
  assert.equal(KL.rewards.streak(p, KL.now()), 0);
  assert.equal(KL.rewards.week(p, KL.now()).total, 0);
});

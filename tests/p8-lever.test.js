'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p8-lever'] });
const m = KL.widgets['p8-lever/lever-lab'].model;

test('perpendicular arms, opposing moments and balanced load', () => {
  assert.equal(m.arm(0.4, 0), 0);
  assert.equal(m.arm(0.4, 90), 0.4);
  assert.ok(Math.abs(m.arm(0.4, 30) - 0.2) < 1e-12);
  assert.equal(m.moment(6, 0), 0);
  assert.ok(Math.abs(m.needed(6, 0.2, 0.3) - 4) < 1e-12);
  assert.equal(m.needed(6, 0.2, 0), null);
  for (const d of [0, 0.1, 0.2, 0.3, 0.4]) {
    const net = Math.round(100 * (4 * d - 6 * 0.2));
    assert.equal(m.balance(6, 0.2, 4, d).turn, net < 0 ? 'left' : net > 0 ? 'right' : 'level');
  }
});

test('the figures show the correct lever-arm scale and answers', () => {
  const s = KL.lessons['p8-lever'].steps;
  const svg = s.why.blocks[3].items[1].svg;
  const lengths = [...svg.matchAll(/M(\d+),163H(\d+)/g)].map(match => Number(match[2]) - Number(match[1]));
  assert.deepEqual(lengths, [70, 105]);
  assert.equal(lengths[0] / lengths[1], 2 / 3);
  const expected = ['The perpendicular distance from the pivot to the force’s line.', 'The lever arm is zero.',
    'It doubles.', '0.3 m', 'Clockwise.', 'Perpendicular to the door.', 'Closer to the wheel axle.'];
  const questions = [...s.why.blocks.filter(b => b.type === 'check').map(b => b.question), ...s.practice.questions, ...s.apply.questions];
  for (const [i, q] of questions.entries()) {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, expected[i], q.id);
  }
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons['p8-lever'])), []);
});

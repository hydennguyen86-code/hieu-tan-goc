'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p8-circuits'] });
const m = KL.widgets['p8-circuits/circuit-lab'].model;

test('lamp needs a continuous loop, and reversing the source reverses current', () => {
  for (const closed of [false, true]) {
    for (const connected of [false, true]) {
      for (const reversed of [false, true]) {
        const result = m.state(closed, connected, reversed);
        assert.equal(result.lit, closed && connected);
        assert.equal(result.positive, reversed ? 'right' : 'left');
        assert.equal(result.trace.length, result.lit ? 4 : 0);
        if (result.lit) {
          assert.equal(result.direction, reversed ? 'anticlockwise' : 'clockwise');
          assert.equal(result.trace[0][0] < result.trace[3][0], !reversed);
        } else {
          assert.equal(result.direction, null);
        }
      }
    }
  }
});

test('component drawings and lesson answers agree with the circuit', () => {
  assert.match(m.symbolCell(200, 175, false), /M191,159v32 M209,166v18/);
  assert.match(m.symbolCell(200, 175, true), /M191,166v18 M209,159v32/);
  assert.match(m.symbolSwitch(146, 64, false), /M127,64L165,42/);
  assert.match(m.symbolSwitch(146, 64, true), /M127,64L165,64/);
  assert.match(m.schematic(true, false, false, true), /M76,175H114M149,175H191/);
  assert.match(m.schematic(true, true, false, true), /fill="#fde68a"/);
  assert.doesNotMatch(m.schematic(true, false, false, true), /fill="#fde68a"/);
  const s = KL.lessons['p8-circuits'].steps;
  const expected = ['It goes out.', 'A path back to the other terminal.', 'They reverse.', 'The positive terminal.',
    'In the opposite direction.', 'Close the switch.', 'The power source.'];
  const questions = [...s.why.blocks.filter(b => b.type === 'check').map(b => b.question), ...s.practice.questions, ...s.apply.questions];
  for (const [i, q] of questions.entries()) {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, expected[i], q.id);
  }
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons['p8-circuits'])), []);
});

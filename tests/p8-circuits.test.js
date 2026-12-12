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
    'In the opposite direction.', 'The other bulb goes out because the circuit opens', 'Close the switch.', 'The power source.',
    'Reverse the battery terminals or the two LED legs'];
  const questions = [...s.why.blocks.filter(b => b.type === 'check').map(b => b.question), ...s.practice.questions, ...s.apply.questions];
  for (const [i, q] of questions.entries()) {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, expected[i], q.id);
  }
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons['p8-circuits'])), []);
});

/* Nguồn mở đợt 3 nhóm O (12/12/2026): PhET "Circuit Construction Kit: DC" và OpenSciEd MS v2.0 (CC BY-NC 4.0), chỉ lấy ý. */
const viFontsAtLeast18 = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: remove one of two bulbs on one loop, LED wired the wrong way; pictures hide the answers, no unsafe choice', () => {
  const L = KL.lessons['p8-circuits'], s = L.steps;
  assert.equal(L.version, 7);
  const P = s.practice.questions.map((q) => q.id), A = s.apply.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('electrons') + 1], 'p8-cir-whatif-remove-bulb');
  assert.equal(A[A.indexOf('power') + 1], 'p8-cir-apply-led-polarity');
  assert.ok(P.length <= 8 && A.length <= 5);
  const w = s.practice.questions.find((q) => q.id === 'p8-cir-whatif-remove-bulb');
  const a = s.apply.questions.find((q) => q.id === 'p8-cir-apply-led-polarity');
  assert.equal(w.kind, 'what-if'); assert.equal(a.kind, 'real-world');
  // the model agrees: an open loop (empty holder) carries no current, so nothing on the loop lights
  assert.equal(m.state(true, false, false).lit, false);
  assert.match(a.prompt.vi, /người lớn/);
  // no dangerous or out-of-lesson choices: no short-circuit, no mains, no volts
  [w, a].forEach((q) => q.options.forEach((o) => assert.doesNotMatch(o.text.vi, /nối tắt|nối thẳng|điện lưới|\d\s?V\b/)));
  assert.doesNotMatch(w.prompt.vi + a.prompt.vi, /nối tiếp|\d\s?V\b/);
  // remove-bulb picture: empty holder = two open contacts, bulb 2 neither lit (#fde68a) nor plain white, shown with "?"
  const sw = w.figure.svg;
  assert.match(sw, /<circle cx="172" cy="64" r="4"/); assert.match(sw, /<circle cx="208" cy="64" r="4"/);
  assert.doesNotMatch(sw, /#fde68a/);
  assert.match(sw, /cx="286" cy="64" r="18" fill="#ffedd5"/);
  assert.match(sw, />Đ2: \?</);
  // LED picture: two cells, closed switch, the LED drawn with two equal legs (direction not given away), "?"
  const sl = a.figure.svg;
  assert.equal((sl.match(/v32 M/g) || []).length, 2, 'two cell symbols');
  assert.match(sl, /M190,86V100 M210,86V100/);
  assert.match(sl, />Đèn LED: \?</); assert.match(sl, />Hai pin mới</);
  [sw, sl].forEach(viFontsAtLeast18);
});

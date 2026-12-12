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
    'It doubles.', '0.3 m', 'Clockwise.', 'Tilts down on the right', 'Perpendicular to the door.', 'Closer to the wheel axle.', '2 m'];
  const questions = [...s.why.blocks.filter(b => b.type === 'check').map(b => b.question), ...s.practice.questions, ...s.apply.questions];
  for (const [i, q] of questions.entries()) {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, expected[i], q.id);
  }
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons['p8-lever'])), []);
});

/* Nguồn mở đợt 3 nhóm O (12/12/2026): PhET "Balancing Act" (CC BY-NC 4.0), chỉ lấy ý. */
const viFontsAtLeast18 = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: 6 N moved to 0,1 m tips right; seesaw 500 N · 1,2 m needs 2 m, pictures hide the answers', () => {
  const L = KL.lessons['p8-lever'], s = L.steps;
  assert.equal(L.version, 8);
  const P = s.practice.questions.map((q) => q.id), A = s.apply.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-direction') + 1], 'p8-lev-whatif-left-closer');
  assert.equal(A[A.indexOf('a-wheelbarrow') + 1], 'p8-lev-apply-park-seesaw');
  assert.ok(P.length <= 8 && A.length <= 5);
  const w = s.practice.questions.find((q) => q.id === 'p8-lev-whatif-left-closer');
  const a = s.apply.questions.find((q) => q.id === 'p8-lev-apply-park-seesaw');
  assert.equal(w.kind, 'what-if'); assert.equal(a.kind, 'real-world');
  // physics: left 6 × 0,1 = 0,6 < right 4 × 0,3 = 1,2 -> right side down (widget model agrees)
  assert.equal(m.balance(6, 0.1, 4, 0.3).turn, 'right');
  assert.equal(m.balance(6, 0.2, 4, 0.3).turn, 'level');
  // seesaw: 500 × 1,2 = 300 × d -> d = 2; distractors 0,72 (ratio upside down) and 1,2 (same seat)
  assert.ok(Math.abs(500 * 1.2 / 300 - 2) < 1e-9);
  assert.ok(Math.abs(300 * 1.2 / 500 - 0.72) < 1e-9);
  assert.equal(a.options.find((o) => o.correct).text.vi, '2 m');
  assert.equal(a.options.filter((o) => !o.correct).map((o) => o.text.vi).join('|'), '0,72 m|1,2 m');
  // what-if picture: 400 px per metre from O at x = 200: old 6 N at 120 (dashed), new at 160, 4 N at 320; bar level, "?" shown
  const svg = w.figure.svg;
  const arrowsX = [...svg.matchAll(/<path d="M(\d+),(\d+) L(\d+),(\d+) M/g)].filter((p) => p[1] === p[3]).map((p) => +p[1]);
  assert.deepEqual(arrowsX.sort((x, y) => x - y), [120, 160, 320]);
  assert.match(svg, /M120,69 L120,107[^>]*stroke-dasharray/);
  assert.equal((200 - 160) / 400, 0.1); assert.equal((200 - 120) / 400, 0.2); assert.equal((320 - 200) / 400, 0.3);
  assert.match(svg, /M38,113H362/, 'bar drawn level: no tilt given away');
  assert.match(svg, />\?</);
  ['>6 N<', '>4 N<', '>0,1 m<', '>0,3 m<', '>trước: 0,2 m<'].forEach((t) => assert.ok(svg.includes(t), t));
  // seesaw picture: the sister is off the beam (x = 370 > right end 324); the only bracket on the right spans the whole half
  const sv = a.figure.svg;
  assert.match(sv, /M36,130H324/);
  assert.match(sv, /<circle cx="370" cy="140"/);
  assert.match(sv, /M184,196V204H324V196/);
  assert.match(sv, /M36,196V204H176V196/, 'equal bracket on the left half');
  assert.match(sv, />d = \?</); assert.match(sv, />1,2 m</); assert.match(sv, /Hình không theo tỉ lệ/);
  assert.doesNotMatch(sv, />2 m</);
  [svg, sv].forEach(viFontsAtLeast18);
});

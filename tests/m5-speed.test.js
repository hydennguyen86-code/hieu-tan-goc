'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m5-speed'] });
const model = KL.widgets['m5-speed/travel-lab'].model;
const lesson = KL.lessons['m5-speed'];

test('the gap shrinks by the sum or difference of the speeds', () => {
  for (let hours = 0; hours <= 2; hours++) {
    assert.equal(model.state(hours, false).gap, 66 - 30 * hours);
    assert.equal(model.state(hours, true).gap, 66 - 6 * hours);
  }
  assert.equal(model.metresPerMinute(12), 12000 / 60);
  assert.equal(model.metresPerMinute(3), 3000 / 60);
});

test('answers match the units and motion and the first diagram counts both tracks', () => {
  const steps = lesson.steps;
  const all = [...steps.practice.questions, ...steps.apply.questions];
  const answers = { double: 'Twice the distance', units: 'Convert both kilometres and hours',
    time: '3 hours', hours: 'Hours', meet: '30 km', catch: '6 km',
    'm5-sp-whatif-less-time': '18 km/h', 'm5-sp-apply-compare': 'An' };
  for (const q of all) {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, answers[q.id], q.id);
  }
  const svg = steps.hook.figure.svg;
  assert.equal((svg.match(/<circle[^>]+cy="89"/g) || []).length, 6);
  assert.equal((svg.match(/<circle[^>]+cy="139"/g) || []).length, 4);
});

/* nguồn mở đợt 3 (12/12/2026): idea only from Illustrative Mathematics K–5, Grade 5, CC BY 4.0; words and pictures our own */
test('nguồn mở đợt 3: same-12-km lines, 36 km in 2 hours what-if, 14 km/2 h vs 18 km/3 h; drawn to scale, answers hidden', () => {
  const steps = lesson.steps;
  assert.equal(lesson.version, 6);
  const blocks = steps.why.blocks;
  assert.ok(blocks.length <= 14);
  const fig = blocks.find((b) => b.id === 'm5-sp-chain-double-line');
  assert.equal(blocks[blocks.indexOf(fig) + 1].question.id, 'check-speed');
  const ticks = (svg) => [...svg.matchAll(/class="tick" x1="([\d.]+)" y1="([\d.]+)"/g)].map((m) => [+m[1], +m[2] + 9]);
  const t = ticks(fig.svg);
  const an = t.filter((p) => p[1] === 88).map((p) => p[0]), binh = t.filter((p) => p[1] === 192).map((p) => p[0]);
  assert.deepEqual(an, [150, 258, 366]);          // 12 km in 2 equal hours, 18 px per km
  assert.deepEqual(binh, [150, 222, 294, 366]);   // 12 km in 3 equal hours
  assert.equal((an[1] - an[0]) / 18, 12 / 2);
  assert.equal((binh[1] - binh[0]) / 18, 12 / 3);
  assert.ok(fig.caption.vi.split(/\s+/).length <= 14);

  const p = steps.practice.questions, ids = p.map((q) => q.id);
  assert.equal(ids[ids.indexOf('m5-sp-whatif-less-time') - 1], 'hours');
  assert.ok(p.length <= 8);
  const w = p.find((q) => q.id === 'm5-sp-whatif-less-time');
  assert.equal(w.kind, 'what-if');
  assert.equal(w.options.find((o) => o.correct).text.vi, (36 / 2) + ' km/giờ');
  assert.deepEqual(ticks(w.figure.svg).map((q) => q[0]), [60, 200, 340]);   // two equal hour parts
  assert.equal((w.figure.svg.match(/\? km\/giờ/g) || []).length, 1);
  assert.ok(!/>18\b|18 km/.test(w.figure.svg), 'the what-if picture does not show 18');

  const a = steps.apply.questions, aids = a.map((q) => q.id);
  assert.equal(aids[aids.indexOf('m5-sp-apply-compare') - 1], 'catch');
  assert.ok(a.filter((q) => q.type !== 'open').length <= 5);
  const c = a.find((q) => q.id === 'm5-sp-apply-compare');
  assert.equal(c.kind, 'real-world');
  assert.ok(14 / 2 > 18 / 3);
  assert.equal(c.options.find((o) => o.correct).text.vi, 'An');
  const bars = [...c.figure.svg.matchAll(/<line x1="(\d+)" y1="(\d+)" x2="(\d+)"[^>]*stroke-width="7"/g)].map((m) => +m[3] - +m[1]);
  assert.deepEqual(bars, [14 * 12, 18 * 12]);   // 12 px per km
  assert.ok(!/7 km\/|6 km\/|>7<|>6</.test(c.figure.svg), 'no speeds in the apply picture');

  for (const svg of [fig.svg, w.figure.svg, c.figure.svg]) {
    const vi = [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].map((m) => +m[1]);
    assert.ok(vi.length && vi.every((n) => n >= 22), 'Vietnamese text in pictures is at least 22');
  }
});

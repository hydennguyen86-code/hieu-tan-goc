'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b9-mendel'] });
const { cross } = KL.widgets['b9-mendel/cross-lab'].model;

test('each parent gives one allele and AA × aa is uniformly heterozygous', () => {
  const f1 = cross('AA', 'aa');
  assert.deepEqual({ ...f1.counts }, { AA: 0, Aa: 4, aa: 0 });
  assert.equal(f1.yellow, 4);
  assert.equal(f1.green, 0);
  const f2 = cross('Aa', 'Aa');
  assert.deepEqual({ ...f2.counts }, { AA: 1, Aa: 2, aa: 1 });
  assert.equal(f2.yellow / f2.green, 3);
  const back = cross('Aa', 'aa');
  assert.equal(back.yellow, back.green);
  assert.deepEqual({ ...back.counts }, { ...cross('aa', 'Aa').counts });
});

test('the F₂ artwork shows three yellow seeds and one green and the choices teach expected ratios', () => {
  const { steps } = KL.lessons['b9-mendel'];
  const svg = steps.why.blocks[1].items[1].svg;
  assert.equal((svg.match(/<circle[^>]+fill="#fbbf24"/g) || []).length, 3);
  assert.equal((svg.match(/<circle[^>]+fill="#65a30d"/g) || []).length, 1);
  const expected = ['AA (homozygous)', 'Aa still carries allele a', 'One yellow to one green', 'A is completely dominant over a', '1 AA : 1 Aa',
    'The offspring receives a from each parent', 'No, it is an expected ratio'];
  [...steps.practice.questions, ...steps.apply.questions].forEach((q, i) => {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, expected[i], q.id);
  });
});

/* Nguồn mở đợt 3 (ý từ OpenSciEd 8.3, CC BY-NC 4.0, chỉ lấy ý): đổi một cây bố mẹ thành AA. */
test('nguồn mở đợt 3: AA × Aa gives 1 AA : 1 Aa; the Punnett square leaves all four cells as "?"', () => {
  const L = KL.lessons['b9-mendel'];
  assert.ok(L.version >= 5);
  const q = L.steps.practice.questions.find((x) => x.id === 'b9-men-whatif-parent-dominant');
  assert.equal(q.kind, 'what-if');
  const r = cross('AA', 'Aa');
  assert.deepEqual({ ...r.counts }, { AA: 2, Aa: 2, aa: 0 });
  assert.equal(r.green, 0);
  assert.equal(q.options.find((o) => o.correct).text.vi, '1 AA : 1 Aa');
  const svg = q.figure.svg;
  assert.equal((svg.match(/class="men-cell"/g) || []).length, 4);
  const texts = [...svg.matchAll(/<text(?![^>]*class="en")[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
  assert.equal(texts.filter((t) => t === '?').length, 4);
  const top = [...svg.matchAll(/<g class="men-top"><g class="bi-svg"><text[^>]*>([^<]*)</g)].map((m) => m[1]);
  const side = [...svg.matchAll(/<g class="men-side"><g class="bi-svg"><text[^>]*>([^<]*)</g)].map((m) => m[1]);
  assert.deepEqual(top, ['A', 'A']); assert.deepEqual(side, ['A', 'a']);
  assert.ok(!/1 AA : 1 Aa|50%/.test(svg), 'the answer is not in the picture');
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => { if (!/class="en"/.test(t[1])) assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]); });
});

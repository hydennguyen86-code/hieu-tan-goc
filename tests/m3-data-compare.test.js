'use strict';
/* m3-data-compare (Nhận xét về số liệu trong bảng): widget model, recomputed answers, numbers drawn in the pictures. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm3-data-compare';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/compare-table'].model;
const L = KL.lessons[id];
const { why, practice, apply } = L.steps;
const all = [...why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...practice.questions, ...apply.questions];
const byId = Object.fromEntries(all.map((q) => [q.id, q]));
const right = (qid) => byId[qid].options.find((o) => o.correct).text.vi;
const numsIn = (svg) => [...svg.matchAll(/<text[^>]*>(\d+)<\/text>/g)].map((m) => +m[1]);

test('widget: each data set has one greatest and one smallest, and the greatest group changes between sets', () => {
  const tops = model.SETS.map((d) => {
    assert.equal(new Set(d).size, d.length);
    assert.equal(d[model.maxIndex(d)], Math.max(...d));
    assert.equal(d[model.minIndex(d)], Math.min(...d));
    return model.maxIndex(d);
  });
  for (let i = 1; i < tops.length; i++) assert.notEqual(tops[i], tops[i - 1]);
});

test('widget: the statements sort into the right boxes for every set', () => {
  model.SETS.forEach((d, s) => {
    const st = model.statements(d);
    assert.deepEqual(Array.from(st, (x) => x.box), ['yes', 'no', 'no']);
    st.forEach((x) => assert.equal(model.boxOf(s, x.id), x.box));
    const hi = model.maxIndex(d), lo = model.minIndex(d);
    assert.ok(st[0].text.vi.startsWith(model.GROUPS[hi].vi));
    assert.ok(d[lo] < d[hi]);
  });
  assert.equal(model.boxOf(0, 'nope'), null);
});

test('answers recomputed', () => {
  assert.equal(right('c-books-total'), (6 + 9 + 4) + ' quyển');
  assert.equal(right('p-notebooks'), (31 - 19) + ' quyển');
  assert.match(right('p-flowers'), new RegExp('^Tổ 3 có ' + Math.max(14, 10, 16)));
  assert.equal(right('p-trees-more'), 'Tổ 3 với ' + (15 + 5) + ' cây');
  assert.ok(15 + 5 > 18);
  assert.match(right('p-school-way'), new RegExp(String(15 - 8) + ' bạn'));
  assert.equal(right('p-oranges'), (25 + 18) + ' quả');
  assert.equal(right('a-reading'), (25 - 15) + ' phút');
  assert.match(right('a-canteen'), /^Sữa/);
  assert.match(right('a-sport'), /^Bơi/);
  assert.equal(Math.min(14, 9, 11), 9);
  assert.equal(L.steps.hook.options[L.steps.hook.answer].text.vi, 'Tổ 2 trồng nhiều cây nhất');
});

test('pictures draw the numbers of the text, font at least 22', () => {
  assert.deepEqual(numsIn(L.steps.hook.figure.svg), [12, 18, 15]);
  assert.deepEqual(numsIn(byId['p-notebooks'].figure.svg), [24, 31, 19]);
  assert.deepEqual(numsIn(byId['p-school-way'].figure.svg), [15, 8, 12]);
  assert.deepEqual(numsIn(byId['a-canteen'].figure.svg), [32, 20, 15]);
  const chain = why.blocks.find((b) => b.type === 'chain').items;
  assert.deepEqual(numsIn(chain[0].svg), [6, 9, 4]);
  const diff = chain[1].svg;
  assert.equal((diff.match(/class="unit minh"/g) || []).length, 9);
  assert.equal((diff.match(/class="unit hoa"/g) || []).length, 4);
  assert.ok(diff.includes('9 − 4 = 5'));
  assert.ok(chain[2].svg.includes('= 19'));
  const svgs = [L.steps.hook.figure.svg, L.steps.summary.figure.svg, ...chain.map((c) => c.svg), ...all.filter((q) => q.figure).map((q) => q.figure.svg)];
  svgs.forEach((s) => [...s.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 22, m[0])));
});

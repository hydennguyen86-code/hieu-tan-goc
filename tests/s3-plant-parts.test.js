/* [Sonnet-C] Pure model behind s3-plant-parts/plant-lab: what a plant needs to make food and stay healthy. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s3-plant-parts'] });
const m = KL.widgets['s3-plant-parts/plant-lab'].model;
const all = { light: true, water: true, roots: true };

test('with light, water and roots the plant is healthy and makes food', () => {
  const r = m.evaluate(all);
  assert.equal(r.status, 'healthy'); assert.equal(r.waterUp, true); assert.equal(r.foodMade, true); assert.equal(r.foodDown, true); assert.equal(r.key, 'healthy');
});

test('no light: water still reaches the leaves but no food is made (the plant gets weak, it does not wilt at once)', () => {
  const r = m.evaluate({ light: false, water: true, roots: true });
  assert.equal(r.waterUp, true); assert.equal(r.foodMade, false); assert.equal(r.status, 'weak'); assert.equal(r.key, 'dark');
});

test('no water: nothing goes up, no food, the plant wilts', () => {
  const r = m.evaluate({ light: true, water: false, roots: true });
  assert.equal(r.waterUp, false); assert.equal(r.foodMade, false); assert.equal(r.status, 'wilting'); assert.equal(r.key, 'dry');
});

test('cut roots: wet soil does not help, because only roots take water in', () => {
  const r = m.evaluate({ light: true, water: true, roots: false });
  assert.equal(r.waterUp, false); assert.equal(r.foodMade, false); assert.equal(r.status, 'wilting'); assert.equal(r.key, 'cut');
});

test('food needs ALL of light, water and roots (checked over all 8 combinations)', () => {
  [true, false].forEach((light) => [true, false].forEach((water) => [true, false].forEach((roots) => {
    const r = m.evaluate({ light, water, roots });
    assert.equal(r.foodMade, light && water && roots);
    assert.equal(r.waterUp, water && roots);
    assert.equal(r.status === 'healthy', light && water && roots);
  })));
});

test('the five parts exist, each with a bilingual job; leaves are the ones that make food', () => {
  assert.deepEqual([...m.PARTS.map((p) => p.id)], ['root', 'stem', 'leaf', 'flower', 'fruit']);
  m.PARTS.forEach((p) => { assert.ok(p.job.vi && p.job.en && p.name.vi && p.name.en, p.id); });
  assert.match(m.part('leaf').job.vi, /làm ra thức ăn/);
  assert.doesNotMatch(m.part('root').job.vi, /làm ra thức ăn/);
  assert.equal(m.part('nope'), null);
});

test('the lesson is registered with a task id for every widget-driven task', () => {
  const ids = [...KL.lessons['s3-plant-parts'].steps.explore.tasks.map((t) => t.id)];
  assert.deepEqual(ids, ['parts', 'dark', 'dry', 'cut']);
});

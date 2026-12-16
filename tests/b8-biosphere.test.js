'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-biosphere'] });
const m = KL.widgets['b8-biosphere/biome-trek'].model;
const lesson = KL.lessons['b8-biosphere'];

test('b8-biosphere biome-trek maps terrestrial biomes and marine depth zones accurately', () => {
  assert.equal(m.biomeOf('polar', 'wet').id, 'tundra');
  assert.equal(m.biomeOf('subpolar', 'wet').id, 'taiga');
  assert.equal(m.biomeOf('temperate', 'wet').id, 'temperate-forest');
  assert.equal(m.biomeOf('temperate', 'medium').id, 'temperate-grassland');
  assert.equal(m.biomeOf('temperate', 'dry').id, 'desert');
  assert.equal(m.biomeOf('tropical', 'wet').id, 'tropical-rainforest');
  assert.equal(m.biomeOf('tropical', 'medium').id, 'savanna');
  assert.equal(m.biomeOf('tropical', 'dry').id, 'desert');

  assert.equal(m.marineZone(0).id, 'surface');
  assert.equal(m.marineZone(200).id, 'surface');
  assert.equal(m.marineZone(201).id, 'middle');
  assert.equal(m.marineZone(1500).id, 'middle');
  assert.equal(m.marineZone(1501).id, 'bottom');
  assert.equal(m.marineZone(10000).id, 'bottom');
});

test('b8-biosphere tasksDone and summary links are complete', () => {
  assert.deepEqual(Array.from(m.tasksDone({})), []);
  assert.deepEqual(
    Array.from(m.tasksDone({ foundVietnam: true, foundDryOrPolar: true, checkedDeepOcean: false })),
    ['rainforest', 'extreme']
  );
  assert.deepEqual(
    Array.from(m.tasksDone({ foundVietnam: true, foundDryOrPolar: true, checkedDeepOcean: true })),
    ['rainforest', 'extreme', 'marine']
  );

  const linked = new Set(lesson.steps.summary.links.map(l => l.lesson));
  assert.ok(linked.has('b8-ecosystem'));
  assert.ok(linked.has('b8-ecological-factors'));
});

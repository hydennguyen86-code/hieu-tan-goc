'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s3-landforms'] });
const lesson = KL.lessons['s3-landforms'];
const steps = lesson.steps;
const model = KL.widgets['s3-landforms/surface-lab'].model;

test('terrain profiles show a higher mountain, a rounded hill, and a high flat plateau', () => {
  const { mountain, hill, plain, plateau } = model.profiles;
  assert.ok(mountain.top < hill.top && hill.top < plain.top);
  assert.ok(plateau.top < plain.top);
  assert.equal(mountain.flat, false);
  assert.equal(hill.flat, false);
  assert.equal(plain.flat, true);
  assert.equal(plateau.flat, true);
  const peak = Math.min(...[...mountain.path.matchAll(/L\d+ (\d+)/g)].map((m) => Number(m[1])));
  assert.equal(peak, mountain.top);
  assert.match(hill.path, /C.+/);
  assert.match(plateau.path, new RegExp('L\\d+ ' + plateau.top + ' H\\d+'));
});

test('water drawings distinguish a channel, an enclosed lake, and an open coast', () => {
  assert.equal(model.waters.river.flowing, true);
  assert.equal(model.waters.lake.enclosed, true);
  assert.equal(model.waters.sea.openSea, true);
  assert.match(model.draw.water('river'), /data-part="water"[^>]*fill="none"/);
  assert.match(model.draw.water('lake'), /data-part="water"[^>]*Z" fill="#0284c7"/);
  assert.match(model.draw.water('sea'), /data-part="water"[^>]*H400 V0Z"/);
});

test('map has six continent groups and the ocean bar independently measures 71 percent', () => {
  assert.deepEqual([...model.draw.world().matchAll(/data-continent="([^"]+)"/g)].map((m) => m[1]).sort(),
    ['africa', 'americas', 'antarctica', 'asia', 'europe', 'oceania']);
  assert.ok(Math.abs(model.oceanShare(100) - 71) < 1e-9);
  const whole = Number(model.draw.shareBar().match(/<rect x="35" y="229" width="([^"]+)"/)[1]);
  const water = Number(model.draw.shareBar().match(/data-part="ocean-share" x="35" y="229" width="([^"]+)"/)[1]);
  assert.ok(Math.abs(water / whole - .71) < 1e-9);
  assert.ok(whole - water < water);
});

test('landforms lesson is bilingual and answer keys match the concepts and diagrams', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(steps.hook.options[steps.hook.answer].text.vi, 'Đại dương');
  const answers = {
    'c-flat': 'Cao nguyên',
    'p-area': 'Đại dương rộng hơn',
    'p-hill': 'Đồi',
    'p-flat': 'Độ cao',
    'p-flow': 'Sông',
    'a-lake': 'Hồ',
    'a-asia': 'Châu Á'
  };
  const qs = [...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...steps.practice.questions, ...steps.apply.questions].filter((q) => !['open', 'classify', 'order'].includes(q.type));
  assert.equal(qs.length, Object.keys(answers).length);
  assert.doesNotMatch(qs.find((q) => q.id === 'p-hill').figure.svg, /<text/);
  for (const question of qs) {
    const correct = question.options.filter((option) => option.correct);
    assert.equal(correct.length, 1, question.id);
    assert.equal(correct[0].text.vi, answers[question.id], question.id);
  }
});

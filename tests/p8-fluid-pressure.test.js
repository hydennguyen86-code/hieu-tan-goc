'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p8-fluid-pressure'] });
const model = KL.widgets['p8-fluid-pressure/diver-depth'].model;
const lesson = KL.lessons['p8-fluid-pressure'];

test('p8-fluid-pressure widget model: depthLevel and proportional arrowLen', () => {
  assert.equal(model.depthLevel(0).code, 'surface');
  assert.equal(model.depthLevel(4).code, 'low');
  assert.equal(model.depthLevel(10).code, 'medium');
  assert.equal(model.depthLevel(15).code, 'high');

  assert.equal(model.arrowLen(0), 12);
  assert.equal(model.arrowLen(10), 32);
  assert.equal(model.arrowLen(20), 52);
  assert.ok(model.arrowLen(15) > model.arrowLen(5));
});

test('p8-fluid-pressure widget model: earAlert on rapid depth jump', () => {
  assert.equal(model.earAlert(0, 2), false);
  assert.equal(model.earAlert(5, 10), false);
  assert.equal(model.earAlert(0, 6), true);
  assert.equal(model.earAlert(14, 4), true);
});

test('p8-fluid-pressure widget model: Pascal transmit and tasksDone', () => {
  const res = model.transmit(100, 20, 80);
  assert.equal(res.ratio, 4);
  assert.equal(res.p, 5);
  assert.equal(res.F2, 400);

  const res2 = model.transmit(60, 10, 50);
  assert.equal(res2.F2, 300);

  assert.deepEqual(Array.from(model.tasksDone({ reachedDeep: true, triggeredEar: false, testedPascal: true })), ['deep', 'pascal']);
});

test('p8-fluid-pressure SVG scale verification: hook bottle holes (1:2:3) and jets (1:2:3)', () => {
  const svg = lesson.steps.hook.figure.svg;
  const holes = [...svg.matchAll(/class="jet-hole"[^>]*cy="(\d+)"/g)].map(m => Number(m[1]));
  assert.equal(holes.length, 3);
  /* Water surface at y=44 -> depths 50, 100, 150 px (1:2:3) */
  const depths = holes.map(y => y - 44);
  assert.deepEqual(depths, [50, 100, 150]);

  /* Jet endpoints x=194, 224, 254 from bottle wall x=164 -> reaches 30, 60, 90 px (1:2:3) */
  const reaches = [...svg.matchAll(/class="water-jet"[^>]*d="M 164 \d+ Q \d+ \d+ (\d+) 224"/g)].map(m => Number(m[1]) - 164);
  assert.deepEqual(reaches, [30, 60, 90]);
});

test('p8-fluid-pressure SVG scale verification: Pascal press 1:4 and connect press 1:5', () => {
  const pascalSvg = lesson.steps.why.blocks[0].items[1].svg;
  const w1 = Number(pascalSvg.match(/class="piston-small"[^>]*width="(\d+)"/)[1]);
  const w2 = Number(pascalSvg.match(/class="piston-large"[^>]*width="(\d+)"/)[1]);
  assert.equal(w2 / w1, 4);

  const f1Match = pascalSvg.match(/class="force-f1"[^>]*y1="(\d+)"[^>]*y2="(\d+)"/);
  const f2Match = pascalSvg.match(/class="force-f2"[^>]*y1="(\d+)"[^>]*y2="(\d+)"/);
  const len1 = Math.abs(Number(f1Match[2]) - Number(f1Match[1]));
  const len2 = Math.abs(Number(f2Match[2]) - Number(f2Match[1]));
  assert.equal(len2 / len1, 4);

  const connSvg = lesson.steps.practice.questions[0].figure.svg;
  const cw1 = Number(connSvg.match(/class="connect-s1"[^>]*width="(\d+)"/)[1]);
  const cw2 = Number(connSvg.match(/class="connect-s2"[^>]*width="(\d+)"/)[1]);
  assert.equal(cw2 / cw1, 5);
});

test('p8-fluid-pressure curriculum check: no p = d*h formula and links cover prerequisites + related', () => {
  const fullText = JSON.stringify(lesson);
  assert.equal(/p\s*=\s*d\s*[·*×.]?\s*h/i.test(fullText), false);

  const linked = new Set(lesson.steps.summary.links.map(l => l.lesson));
  assert.ok(linked.has('p8-pressure'));
  assert.ok(linked.has('p8-density'));

  const p1 = lesson.steps.practice.questions.find(q => q.id === 'p8fp-p1');
  assert.equal(p1.answer, model.transmit(60, 10, 50).F2);
});

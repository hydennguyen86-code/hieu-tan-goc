const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadModule(filePath, sandbox) {
  const code = fs.readFileSync(filePath, 'utf8');
  vm.runInNewContext(code, sandbox, { filename: filePath });
}

const dir = fs.existsSync(path.join(__dirname, 'widgets.js')) ? __dirname : path.join(__dirname, '..', 'lessons', 'm3-angles-shapes');
const widgets = {};
const lessons = {};

const sandbox = {
  KL: {
    registerWidget: (id, def) => { widgets[id] = def; },
    registerLesson: (def) => { lessons[def.id] = def; },
    svg: {
      card: (inner, h) => `<svg viewBox="0 0 400 ${h}">${inner}</svg>`,
      t: (x, y, vi, en) => `<text class="vi">${vi}</text><text class="en">${en}</text>`
    }
  }
};

loadModule(path.join(dir, 'widgets.js'), sandbox);
loadModule(path.join(dir, 'lesson.js'), sandbox);

const model = widgets['m3-angles-shapes/set-square'].model;
const lesson = lessons['m3-angles-shapes'];

test('m3-angles-shapes: angleAt, isRight, countRight, classify on all 4 widget polygons', () => {
  const shapes = model.shapes();
  assert.equal(shapes.length, 4);

  const byId = Object.fromEntries(shapes.map((s) => [s.id, s]));

  /* Right triangle ABC: angle A = 90 deg, total 1 right angle */
  assert.equal(model.isRight(model.angleAt(byId.tri.pts, 0)), true);
  assert.equal(model.countRight(byId.tri.pts), 1);
  assert.equal(model.classify(byId.tri.pts), 'triangle');

  /* Rectangle ABCD: 4 right angles */
  assert.equal(model.countRight(byId.rect.pts), 4);
  assert.equal(model.classify(byId.rect.pts), 'rectangle');

  /* 30-degree rotated square MNPQ: still 4 right angles and classified as square */
  for (let i = 0; i < 4; i++) {
    assert.ok(Math.abs(model.angleAt(byId.sqRot.pts, i) - 90) < 0.1);
  }
  assert.equal(model.countRight(byId.sqRot.pts), 4);
  assert.equal(model.classify(byId.sqRot.pts), 'square');

  /* Non-right quadrilateral PQRS: 0 right angles */
  assert.equal(model.countRight(byId.quad.pts), 0);
  assert.equal(model.classify(byId.quad.pts), 'quad');
});

test('m3-angles-shapes: angleAt computes 60 and 120 degrees accurately', () => {
  const h = Math.sqrt(3) * 50;
  const eqTri = [
    { x: 0, y: 0 },
    { x: 100, y: 0 },
    { x: 50, y: h }
  ];
  assert.ok(Math.abs(model.angleAt(eqTri, 0) - 60) < 0.05);
  assert.equal(model.isRight(model.angleAt(eqTri, 0)), false);

  const rhombus = [
    { x: 0, y: 0 },
    { x: 100, y: 0 },
    { x: 150, y: h },
    { x: 50, y: h }
  ];
  assert.ok(Math.abs(model.angleAt(rhombus, 0) - 60) < 0.05);
  assert.ok(Math.abs(model.angleAt(rhombus, 1) - 120) < 0.05);
  assert.equal(model.countRight(rhombus), 0);
  assert.equal(model.classify(rhombus), 'quad');
});

test('m3-angles-shapes: tasksDone tracks vertex inspections', () => {
  assert.deepEqual(Array.from(model.tasksDone({})), []);
  const done = model.tasksDone({
    'tri:0': true,
    'sqRot:0': true,
    'sqRot:1': true,
    'sqRot:2': true,
    'sqRot:3': true,
    'quad:0': true,
    'quad:2': true
  });
  assert.deepEqual(Array.from(done), ['t-tri', 't-sqrot', 't-quad']);
});

test('m3-angles-shapes: lesson has summary.links and connect questions with SVG', () => {
  assert.ok(Array.isArray(lesson.steps.summary.links));
  assert.ok(lesson.steps.summary.links.length >= 2);
  const allQs = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const connects = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg);
  assert.ok(connects.length >= 2);
});

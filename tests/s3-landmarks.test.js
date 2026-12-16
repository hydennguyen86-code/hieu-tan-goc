const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadModule(filePath, sandbox) {
  const code = fs.readFileSync(filePath, 'utf8');
  vm.runInNewContext(code, sandbox, { filename: filePath });
}

const dir = fs.existsSync(path.join(__dirname, 'widgets.js')) ? __dirname : path.join(__dirname, '..', 'lessons', 's3-landmarks');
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

const model = widgets['s3-landmarks/site-sort'].model;
const lesson = lessons['s3-landmarks'];

test('s3-landmarks: widget model has 4 heritage and 4 nature sites', () => {
  const places = model.places();
  assert.equal(places.length, 8);
  assert.equal(places.filter((p) => p.kind === 'heritage').length, 4);
  assert.equal(places.filter((p) => p.kind === 'nature').length, 4);
  assert.equal(model.kindOf('van-mieu'), 'heritage');
  assert.equal(model.kindOf('vinh-ha-long'), 'nature');
  assert.equal(model.kindOf('missing'), null);
});

test('s3-landmarks: check() and tasksDone() verify sorting and visitor actions', () => {
  const placement = {
    'van-mieu': 'heritage',
    'co-do-hue': 'heritage',
    'ben-nha-rong': 'heritage',
    'pho-co-hoi-an': 'heritage',
    'vinh-ha-long': 'nature',
    'phong-nha': 'nature',
    'fansipan': 'nature',
    'thac-ban-gioc': 'nature'
  };
  const r1 = model.check(placement, ['act-bin']);
  assert.equal(r1.correctPlaces, 8);
  assert.equal(r1.actionsOk, false);
  assert.deepEqual(Array.from(model.tasksDone(placement, ['act-bin'])), ['t-heritage', 't-nature']);

  const r2 = model.check(placement, ['act-bin', 'act-quiet']);
  assert.equal(r2.actionsOk, true);
  assert.deepEqual(
    Array.from(model.tasksDone(placement, ['act-bin', 'act-quiet'])),
    ['t-heritage', 't-nature', 't-behave']
  );

  const rBad = model.check(placement, ['act-bin', 'act-quiet', 'act-carve']);
  assert.equal(rBad.actionsOk, false);
});

test('s3-landmarks: lesson has summary.links and connect questions with SVG', () => {
  assert.ok(Array.isArray(lesson.steps.summary.links));
  assert.ok(lesson.steps.summary.links.length >= 2);
  const allQs = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const connects = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg);
  assert.ok(connects.length >= 2);
});

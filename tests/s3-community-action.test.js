const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadModule(filePath, sandbox) {
  const code = fs.readFileSync(filePath, 'utf8');
  vm.runInNewContext(code, sandbox, { filename: filePath });
}

const dir = fs.existsSync(path.join(__dirname, 'widgets.js')) ? __dirname : path.join(__dirname, '..', 'lessons', 's3-community-action');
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

const model = widgets['s3-community-action/good-deeds'].model;
const lesson = lessons['s3-community-action'];

test('s3-community-action: widget model has 8 cards (4 good, 4 bad)', () => {
  const cards = model.cards();
  assert.equal(cards.length, 8);
  assert.equal(cards.filter((c) => c.good).length, 4);
  assert.equal(cards.filter((c) => !c.good).length, 4);
  assert.equal(model.isGood('plant-tree'), true);
  assert.equal(model.isGood('go-alone'), false);
  assert.equal(model.isGood('unknown-card'), null);
});

test('s3-community-action: check() and tasksDone() track partial and full sorting', () => {
  const empty = model.check({});
  assert.equal(empty.placed, 0);
  assert.equal(empty.correct, 0);
  assert.deepEqual(Array.from(model.tasksDone({})), []);

  const onlyGood = {
    'plant-tree': 'good',
    'sort-trash': 'good',
    'donate-books': 'good',
    'visit-elders': 'good'
  };
  const rGood = model.check(onlyGood);
  assert.equal(rGood.goodCorrect, 4);
  assert.equal(rGood.allPlaced, false);
  assert.deepEqual(Array.from(model.tasksDone(onlyGood)), ['t-good']);

  const allRight = Object.assign({}, onlyGood, {
    'litter-park': 'bad',
    'break-branch': 'bad',
    'go-alone': 'bad',
    'push-crowd': 'bad'
  });
  const rAll = model.check(allRight);
  assert.equal(rAll.allPlaced, true);
  assert.equal(rAll.allCorrect, true);
  assert.equal(rAll.wrong.length, 0);
  assert.deepEqual(Array.from(model.tasksDone(allRight)), ['t-good', 't-bad', 't-all']);
});

test('s3-community-action: wrong placement is reported in wrong[]', () => {
  const res = model.check({ 'go-alone': 'good', 'plant-tree': 'bad' });
  assert.equal(res.correct, 0);
  assert.deepEqual(Array.from(res.wrong), ['plant-tree', 'go-alone']);
});

test('s3-community-action: lesson has connect question with SVG and summary.links', () => {
  assert.ok(Array.isArray(lesson.steps.summary.links));
  assert.ok(lesson.steps.summary.links.length >= 2);
  const allQs = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const connects = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg);
  assert.ok(connects.length >= 2);
});

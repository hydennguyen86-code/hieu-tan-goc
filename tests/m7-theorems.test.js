const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadModule(filePath, sandbox) {
  const code = fs.readFileSync(filePath, 'utf8');
  vm.runInNewContext(code, sandbox, { filename: filePath });
}

const dir = fs.existsSync(path.join(__dirname, 'widgets.js')) ? __dirname : path.join(__dirname, '..', 'lessons', 'm7-theorems');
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

const model = widgets['m7-theorems/proof-order'].model;
const lesson = lessons['m7-theorems'];

test('m7-theorems: widget exposes 2 theorems with 4 ordered steps and valid reasons', () => {
  const ths = model.theorems();
  assert.equal(ths.length, 2);
  assert.equal(model.steps('perp-parallel').length, 4);
  assert.equal(model.steps('linpair-eq').length, 4);
  assert.equal(model.reasonOf('pp3'), 'r-corr');
  assert.equal(model.reasonOf('lp1'), 'r-lin');
  assert.equal(model.reasonOf('missing'), null);
});

test('m7-theorems: checkOrder, checkReasons, and tasksDone verify proof chains', () => {
  const badOrder = model.checkOrder('perp-parallel', ['pp3', 'pp1', 'pp4', 'pp2']);
  assert.equal(badOrder.ok, false);

  const okOrder1 = ['pp1', 'pp2', 'pp3', 'pp4'];
  const okReasons1 = { pp1: 'r-gt', pp2: 'r-perp', pp3: 'r-corr', pp4: 'r-concl' };
  const okOrder2 = ['lp1', 'lp2', 'lp3', 'lp4'];
  const okReasons2 = { lp1: 'r-lin', lp2: 'r-gt', lp3: 'r-alg', lp4: 'r-concl' };

  assert.equal(model.checkOrder('perp-parallel', okOrder1).ok, true);
  assert.equal(model.checkReasons('perp-parallel', okReasons1).ok, true);
  assert.equal(model.checkOrder('linpair-eq', okOrder2).ok, true);
  assert.equal(model.checkReasons('linpair-eq', okReasons2).ok, true);

  const donePartial = model.tasksDone({ order1: okOrder1, reasons1: {} });
  assert.deepEqual(Array.from(donePartial), ['t-order1']);

  const doneAll = model.tasksDone({
    order1: okOrder1,
    reasons1: okReasons1,
    order2: okOrder2,
    reasons2: okReasons2
  });
  assert.deepEqual(Array.from(doneAll), ['t-order1', 't-reason1', 't-thm2']);
});

test('m7-theorems: lesson has summary.links and connect questions with SVG', () => {
  assert.ok(Array.isArray(lesson.steps.summary.links));
  assert.ok(lesson.steps.summary.links.length >= 2);
  const allQs = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const connects = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg);
  assert.ok(connects.length >= 2);
});

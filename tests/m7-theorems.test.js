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
  assert.equal(lesson.version, 2);
  assert.ok(Array.isArray(lesson.steps.summary.links));
  assert.ok(lesson.steps.summary.links.length >= 2);
  const allQs = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const connects = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg);
  assert.ok(connects.length >= 2);
});

function checkSvgTextFit(svg) {
  const num = (tag, attr) => {
    const m = tag.match(new RegExp(attr + '="([\\d.]+)"'));
    return m ? parseFloat(m[1]) : NaN;
  };
  const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((m) => ({
    x: num(m[0], 'x'), y: num(m[0], 'y'), w: num(m[0], 'width'), h: num(m[0], 'height')
  })).filter((r) => !Number.isNaN(r.w) && r.w < 350);
  const overflows = [];
  for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const attrs = m[1];
    const txt = m[2].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) continue;
    const x = num(attrs, 'x'), y = num(attrs, 'y'), fs = num(attrs, 'font-size') || 16;
    const isEn = /class="[^"]*\ben\b/.test(attrs);
    const box = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (!box) continue;
    const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
    if (est >= box.w - 16) overflows.push({ txt, est: Math.round(est), avail: box.w - 16 });
  }
  return overflows;
}

test('m7-theorems: Rule 91 SVG text fits inside boxes (+ negative self-test)', () => {
  const synthetic = '<svg><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="20">CHU QUA DAI</text></svg>';
  assert.ok(checkSvgTextFit(synthetic).length > 0, 'negative self-test must detect overflow');

  const realSandbox = {
    KL: {
      registerWidget: () => {},
      registerLesson: (def) => { realSandbox._lesson = def; },
      svg: {
        card: (inner, h) => `<svg viewBox="0 0 400 ${h}">${inner}</svg>`,
        t: (x, y, vi, en, opts = {}) => {
          const fs = opts.size || 18;
          return `<text class="vi" x="${x}" y="${y}" font-size="${fs}">${vi}</text><text class="en" x="${x}" y="${y}" font-size="${fs}">${en}</text>`;
        }
      }
    }
  };
  loadModule(path.join(dir, 'lesson.js'), realSandbox);
  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push(o.svg);
    for (const v of Object.values(o)) walk(v);
  })(realSandbox._lesson);
  assert.ok(svgs.length > 0);
  for (const s of svgs) {
    assert.deepEqual(checkSvgTextFit(s), []);
  }
});

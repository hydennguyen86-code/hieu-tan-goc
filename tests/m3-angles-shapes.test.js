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
      // same markup as KL.svg.t in js/svg.js, so the size and fit checks below see real attributes
      t: (x, y, vi, en, o = {}) => {
        const size = o.size || 16, at = ` x="${x}" text-anchor="${o.anchor || 'middle'}"`;
        if (!en || en === vi) return `<g class="bi-svg"><text${at} y="${y}" font-size="${size}">${vi}</text></g>`;
        return `<g class="bi-svg"><text class="vi"${at} y="${y}" font-size="${size}">${vi}</text>` +
          `<text class="en"${at} y="${y + Math.round(size * 1.05)}" font-size="${Math.round(size * 0.8)}">${en}</text></g>`;
      }
    }
  }
};

loadModule(path.join(dir, 'widgets.js'), sandbox);
loadModule(path.join(dir, 'lesson.js'), sandbox);

const model = widgets['m3-angles-shapes/set-square'].model;
const lesson = lessons['m3-angles-shapes'];

test('m3-angles-shapes: lesson version', () => {
  assert.equal(lesson.version, 2);
});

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

test('m3-angles-shapes: SVG text fits enclosing rect (Rule 91)', () => {
  function checkSvgTextInBox(svg) {
    const num = (s, k) => +(s.match(new RegExp('\\b' + k + '="([\\d.]+)"')) || [])[1];
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)]
      .map((m) => ({ x: num(m[0], 'x') || 0, y: num(m[0], 'y') || 0, w: num(m[0], 'width'), h: num(m[0], 'height') }))
      .filter((r) => r.w && r.h);
    const errs = [];
    let viFs = 0;   // size of the last VI (non-en) line; KL.svg.t draws its EN line right after it at 0.8x
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]+)<\/text>/g)) {
      const a = m[1], tx = num(a, 'x'), ty = num(a, 'y'), fs = num(a, 'font-size') || 18, txt = m[2].trim();
      const isEn = /\bclass="[^"]*\ben\b/.test(a);
      // A class="en" line already drawn smaller than its VI line has its real size in font-size: no extra factor.
      // Only a full-size en-swap label (EN as big as its VI line) gets 0.8 for the narrower English letters.
      const factor = isEn && fs >= viFs - 0.5 ? 0.8 : 1;
      if (!isEn) viFs = fs;
      if (!txt || Number.isNaN(tx) || Number.isNaN(ty)) continue;
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h)
        .sort((p, q) => p.w * p.h - q.w * q.h)[0];
      if (!box) continue;
      const est = txt.length * 0.55 * fs * factor;
      if (est >= box.w - 16) errs.push(`"${txt}" est=${est.toFixed(1)} >= boxW-16=${box.w - 16}`);
    }
    return errs;
  }
  const bad = '<svg viewBox="0 0 400 100"><rect x="10" y="10" width="80" height="50"/><text x="50" y="40" font-size="20">CHỮ RẤT DÀI TRÀN KHUNG</text></svg>';
  assert.ok(checkSvgTextInBox(bad).length > 0, 'negative self-test must catch overflowing text');
  const svgs = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push(v.svg);
    Object.values(v).forEach(walk);
  })(lesson);
  assert.ok(svgs.length > 0);
  svgs.forEach((s, i) => [...s.matchAll(/<text\b([^>]*)>/g)].filter((m) => !/\bclass="[^"]*\ben\b/.test(m[1])).forEach((m) => {
    const f = +(m[1].match(/\bfont-size="([\d.]+)"/) || [])[1];
    assert.ok(f >= 18, 'svg #' + i + ': VI figure text must be >= 18: ' + m[0]);
  }));
  svgs.forEach((s, i) => assert.deepEqual(checkSvgTextInBox(s), [], 'svg #' + i));
});


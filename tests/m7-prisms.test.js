/* [GPT] Check right-prism models against arithmetic and verify diagram geometry. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const id = 'm7-prisms';
const { KL } = load({ lessons: [id] });
const lesson = KL.lessons[id], steps = lesson.steps;
const model = KL.widgets[steps.explore.widget].model;
const questions = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question)
  .concat(steps.practice.questions, steps.apply.questions);
const plain = (x) => JSON.parse(JSON.stringify(x));
const answer = (id) => questions.find((q) => q.id === id).options.find((o) => o.correct).text.vi;

test('rectangular, square, triangle and trapezium bases give the expected perimeter and area', () => {
  const expected = {
    box: [2 * (4 + 3), 4 * 3, [4, 3, 4, 3]],
    cube: [4 * 3, 3 ** 2, [3, 3, 3, 3]],
    triangle: [4 + 3 + Math.sqrt(4 ** 2 + 3 ** 2), 4 * 3 / 2, [4, 3, 5]],
    trapezoid: [6 + 4 + 3 + Math.sqrt(3 ** 2 + 4 ** 2), (6 + 3) * 4 / 2, [6, 4, 3, 5]]
  };
  for (const [name, [perimeter, area, sides]] of Object.entries(expected)) {
    const base = model.bases[name];
    for (const height of [2, 3, 4, 5, 6, 7, 8]) {
      assert.deepEqual(plain(model.measure(base.points, height)), {
        perimeter, baseArea: area, sides, lateralArea: perimeter * height, volume: area * height
      }, name + ' at height ' + height);
    }
  }
});

test('triangle strip depicts exactly the three side faces, with common height and correct width ratios', () => {
  const svg = steps.practice.questions.find((q) => q.id === 'p-net').figure.svg;
  const rectangles = Array.from(svg.matchAll(/<rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"[^>]+data-side="([^"]+)"/g),
    (m) => m.slice(1).map(Number));
  assert.deepEqual(rectangles.map((r) => r[4]), [4, 3, 5]);
  const scale = rectangles[0][3] / 4;
  for (const [i, [x, y, width, height, side]] of rectangles.entries()) {
    assert.equal(y, rectangles[0][1]);
    assert.equal(height, rectangles[0][3]);
    assert.equal(width, side * scale);
    if (i) assert.ok(Math.abs(x - (rectangles[i - 1][0] + rectangles[i - 1][2])) < 1e-8);
  }
  assert.match(svg, /12 cm × 4 cm/);
});

test('the right-angle marker sits just inside the corner between the 4 cm and 3 cm edges', () => {
  const svg = steps.why.blocks.filter((b) => b.type === 'chain')[1].items[0].svg;
  const vertices = svg.match(/<polygon points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map(Number));
  const [, corner] = vertices;
  const [, x, y] = svg.match(/<path d="M([\d.]+),([\d.]+)v-13h13"/);
  assert.equal(Number(x) + 13, corner[0]);
  assert.equal(Number(y), corner[1]);
});

test('unit layers and visible wire-frame vertices agree with their captions', () => {
  const cube = steps.practice.questions.find((q) => q.id === 'p-cube-volume').figure.svg;
  assert.equal((cube.match(/stroke-dasharray="5 4"/g) || []).length, 2 * (3 - 1) + 1,
    'two visible faces have two division lines each; one dashed line labels the height');
  const wire = steps.why.blocks.find((b) => b.type === 'figure').svg;
  assert.equal((wire.match(/<circle /g) || []).length, 2 * 4);
  assert.match(wire, /12 cạnh/);
});

test('all exercise answers, bilingual schema and choice uniqueness', () => {
  assert.equal(answer('c-count'), (3 + 2) + ' mặt');
  assert.match(answer('p-cube'), /hình vuông cũng là hình chữ nhật/);
  assert.match(answer('p-double'), /đều gấp đôi/);
  assert.match(answer('p-net'), /một cạnh đáy/);
  assert.equal(answer('p-cube-volume'), 3 ** 3 + ' cm³');
  assert.equal(answer('a-cover'), 'Diện tích hai mặt đáy.');
  assert.equal(answer('a-trapezium'), ((6 + 3) * 4 / 2 * 5) + ' cm³');
  assert.match(answer('p-box-parts'), /Có 4 đường/);
  assert.equal(answer('a-box-paper'), 2 * (20 + 10) * 8 + ' cm²');
  assert.equal(answer('p-lateral-box'), 2 * (4 + 3) * 5 + ' cm²');
  assert.match(answer('p-lateral-err'), new RegExp('4 × 9 = ' + 4 * 3 ** 2));
  assert.match(answer('p-lateral-shape'), new RegExp(String(2 * (5 + 2) * 5)));
  assert.equal(2 * (5 + 2), 2 * (4 + 3), 'same base perimeter');
  assert.equal(answer('a-lateral-prism'), (3 + 4 + 5) * 7 + ' cm²');
  assert.equal(answer('a-lateral-cube'), 4 * 7 ** 2 + ' cm²');
  const box = model.measure(model.bases.box.points, 5), tri = model.measure(model.bases.triangle.points, 7);
  assert.equal(box.lateralArea, 70, 'figBox draws the 4 × 3 × 5 box of p-lateral-box');
  assert.equal(tri.lateralArea, 84, 'figTri7 draws the 3-4-5 prism of a-lateral-prism');
  assert.match(questions.find((q) => q.id === 'a-lateral-prism').figure.svg, />7 cm</);
  assert.equal(steps.hook.answer, 1);
  assert.deepEqual(plain(KL.validate.lesson(lesson)), []);
  for (const q of questions) {
    if (['open', 'classify', 'order'].includes(q.type)) continue;   // drag games and own-words questions have no options
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id);
  }
});

/* Đợt nguồn mở 3 (IM 6–8 v3, chỉ lấy ý): hình khai triển hộp 4 × 3 × 2 cm và câu kiểm m7-pri-chk-net-prism. Kích thước đo lại từ toạ độ. */
test('nguồn mở đợt 3: box net at 24 px/cm and the 3-face strip at 20 px/cm', () => {
  const rects = (svg, cls) => [...svg.matchAll(new RegExp('class="' + cls + '" x="([\\d.]+)" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"', 'g'))].map((m) => m.slice(1).map(Number));
  const fig = steps.why.blocks.find((b) => b.type === 'figure' && /class="side"/.test(b.svg));
  assert.ok(fig);
  const side = rects(fig.svg, 'side'), base = rects(fig.svg, 'base');
  assert.deepEqual(side.map((r) => r[2] / 24), [4, 3, 4, 3]);
  side.forEach((r) => assert.equal(r[3] / 24, 2));
  for (let i = 1; i < side.length; i++) assert.equal(side[i][0], side[i - 1][0] + side[i - 1][2], 'faces touch');
  assert.equal(side.reduce((t, r) => t + r[2], 0) / 24, 2 * (4 + 3));
  assert.equal(base.length, 2); base.forEach((r) => assert.deepEqual([r[2] / 24, r[3] / 24], [4, 3]));
  assert.equal(14 * 2, 28); assert.match(fig.svg, /14 × 2 = 28 cm²/);
  assert.equal(answer('m7-pri-chk-net-prism'), 'Dài 9 cm, rộng 5 cm (chu vi đáy × chiều cao)');
  const q = questions.find((x) => x.id === 'm7-pri-chk-net-prism');
  const strip = rects(q.figure.svg, 'strip');
  assert.equal(strip.length, 3);
  assert.equal(strip.reduce((t, r) => t + r[2], 0) / 20, 3 * 3); strip.forEach((r) => assert.equal(r[3] / 20, 5));
  [fig.svg, q.figure.svg].forEach((svg) => [...svg.matchAll(/font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18)));
});

test('m7-prisms: version and SVG text fits enclosing rect (Rule 91)', () => {
  assert.equal(lesson.version, 8);
  const checkSvg = (svg, label) => {
    const flat = svg.replace(/<g\s+transform="[^"]*">[\s\S]*?<\/g>/g, '');
    const rects = [...flat.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => {
      const a = Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((r) => [r[1], r[2]]));
      return { x: +(a.x || 0), y: +(a.y || 0), w: +(a.width || 0), h: +(a.height || 0) };
    }).filter((r) => r.w > 0 && r.h > 0 && !(r.x === 0 && r.y === 0 && r.w >= 390));
    for (const m of flat.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((r) => [r[1], r[2]]));
      const txt = m[2].replace(/<[^>]+>/g, '').replace(/&(gt|lt|amp);/g, 'x').trim();
      if (!txt) continue;
      const x = +(a.x || 0), y = +(a.y || 0), fs = +(a['font-size'] || 18);
      const isEn = /\ben\b/.test(a.class || '');
      const box = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h).sort((u, v) => u.w * u.h - v.w * v.h)[0];
      if (!box) continue;
      const est = txt.length * 0.55 * fs;
      if (!isEn && /viewBox="0 0 400 /.test(svg)) assert.ok(fs >= 18, `${label}: VI font ${fs} < 18 "${txt}"`);
      assert.ok(est < box.w - 16, `${label}: "${txt}" (${est.toFixed(1)}) >= boxW-16 (${box.w - 16})`);
    }
  };
  const svgs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push([p, o.svg]);
    for (const k of Object.keys(o)) walk(o[k], p + '.' + k);
  })(lesson.steps, 'steps');
  assert.ok(svgs.length > 0);
  svgs.forEach(([p, svg]) => checkSvg(svg, p));
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 220"><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="20">Quá dài vượt khung</text></svg>', 'neg'));
});

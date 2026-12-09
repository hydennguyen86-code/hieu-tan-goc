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
  assert.equal(answer('c-count'), '4 mặt bên');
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
  assert.equal(answer('a-lateral-prism'), (3 + 4 + 5) * 4 + ' cm²');
  assert.equal(answer('a-lateral-cube'), 4 * 7 ** 2 + ' cm²');
  const box = model.measure(model.bases.box.points, 5), tri = model.measure(model.bases.triangle.points, 4);
  assert.equal(box.lateralArea, 70, 'figBox draws the 4 × 3 × 5 box of p-lateral-box');
  assert.equal(tri.lateralArea, 48, 'figTri draws the 3-4-5 prism of a-lateral-prism');
  assert.equal(steps.hook.answer, 1);
  assert.deepEqual(plain(KL.validate.lesson(lesson)), []);
  for (const q of questions) {
    if (['open', 'classify', 'order'].includes(q.type)) continue;   // drag games and own-words questions have no options
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id);
  }
});

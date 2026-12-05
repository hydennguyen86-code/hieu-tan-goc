'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm1-numbers-10';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/tap-count'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, summary } = lesson.steps;
const questions = [
  ...why.blocks.filter(block => block.type === 'check').map(block => block.question),
  ...practice.questions,
  ...apply.questions
];
const questionsById = new Map(questions.map(question => [question.id, question]));

function attr(tag, name) {
  return tag?.match(new RegExp(`\\s${name}\\s*=\\s*(['"])(.*?)\\1`))?.[2];
}

function objects(svg, kind) {
  return Array.from(svg.matchAll(/<[a-z][\w:-]*\b[^>]*>/gi)).filter(([tag]) =>
    (attr(tag, 'class') || '').split(/\s+/).includes('obj-' + kind)
  );
}

function objectRows(svg, kind, child, yAttr) {
  const rows = new Map();
  for (const object of objects(svg, kind)) {
    const rest = svg.slice(object.index + object[0].length);
    const firstChild = rest.match(new RegExp(`^\\s*<${child}\\b[^>]*>`))?.[0];
    const y = Number(attr(firstChild, yAttr));
    assert.ok(Number.isFinite(y), `Missing ${yAttr} for obj-${kind}`);
    rows.set(y, (rows.get(y) || 0) + 1);
  }
  return [...rows.keys()].sort((a, b) => a - b).map(y => rows.get(y));
}

function frameCells(svg) {
  return Array.from(svg.matchAll(/<rect\b[^>]*>/g), ([tag]) => ({
    x: Number(attr(tag, 'x')),
    y: Number(attr(tag, 'y')),
    size: Number(attr(tag, 'width')),
    height: Number(attr(tag, 'height'))
  })).filter(cell => Number.isFinite(cell.x) && Number.isFinite(cell.y) && cell.size === cell.height);
}

function pictureNumber(svg, label) {
  const numerals = [...svg.matchAll(/<text\b[^>]*>\s*(\d+)\s*<\/text>/g)];
  assert.equal(numerals.length, 1, `${label} should show one number`);
  return Number(numerals[0][1]);
}

function assertPictureChoices(options, label) {
  assert.equal(options.length, 2, label);
  for (const [i, option] of options.entries()) {
    const choice = `${label} option ${i + 1}`;
    assert.match(option.svg, /^<svg\b[\s\S]*<\/svg>$/, choice);
    for (const lang of ['vi', 'en']) assert.ok(option.alt?.[lang]?.trim(), `${choice} alt.${lang}`);
  }
}

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [key, child] of Object.entries(value)) yield* lessonEntries(child, `${path}.${key}`);
}

test('number words cover zero to ten', () => {
  const vi = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  const en = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  for (let n = 0; n <= 10; n++) {
    assert.equal(model.wordVi(n), vi[n], `Vietnamese ${n}`);
    assert.equal(model.wordEn(n), en[n], `English ${n}`);
  }
});

test('a seed repeats the random sequence', () => {
  for (const seed of [0, 3, 10, 12345]) {
    const first = model.rng(seed);
    const second = model.rng(seed);
    for (let draw = 0; draw < 20; draw++) assert.equal(first(), second(), `seed ${seed}, draw ${draw}`);
  }
});

test('layouts keep all apples inside the board', () => {
  const { W, H, R } = model;
  assert.equal(W, 400);
  assert.equal(H, 260);
  assert.ok(R > 0);
  for (let n = 0; n <= 10; n++) {
    for (let seed = 0; seed < 25; seed++) {
      const points = model.layout(n, seed);
      assert.equal(points.length, n, `${n} apples, seed ${seed}`);
      for (const { x, y } of points) {
        assert.ok(x >= R && x <= W - R && y >= R && y <= H - R,
          `Apple at (${x}, ${y}) is outside the board for seed ${seed}`);
      }
    }
  }
});

test('apples never touch in a layout', () => {
  for (let n = model.MIN; n <= 10; n++) {
    for (let seed = 0; seed < 25; seed++) {
      const points = model.layout(n, seed);
      for (const [i, a] of points.entries()) {
        for (const b of points.slice(i + 1)) {
          assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 2 * model.R,
            `Apples touch with ${n} apples and seed ${seed}`);
        }
      }
    }
  }
});

test('the same seed repeats the layout', () => {
  assert.deepEqual(model.layout(10, 3), model.layout(10, 3));
});

test('mixing changes positions and keeps the number of apples', () => {
  const positions = points => Array.from(points, ({ x, y }) => `${x},${y}`).sort();
  for (let n = model.MIN; n <= 10; n++) {
    const before = model.layout(n, 3);
    const after = model.layout(n, 10);
    assert.equal(after.length, n);
    assert.notDeepEqual(positions(after), positions(before), `${n} apples should move`);
  }
});

test('first taps number apples in tap order', () => {
  for (let n = model.MIN; n <= 10; n++) {
    let marks = {};
    for (let i = n - 1; i >= 0; i--) {
      const result = model.tap(marks, i);
      assert.equal(result.again, false);
      assert.equal(result.number, n - i);
      assert.deepEqual({ ...result.marks }, { ...marks, [i]: n - i });
      marks = result.marks;
    }
  }
});

test('repeat taps keep the existing marks', () => {
  const marks = { 4: 1, 2: 2, 0: 3 };
  for (const [i, number] of Object.entries(marks)) {
    const result = model.tap({ ...marks }, Number(i));
    assert.equal(result.again, true);
    assert.equal(result.number, number);
    assert.deepEqual({ ...result.marks }, marks);
  }
});

test('the count never exceeds the number of apples', () => {
  for (let n = model.MIN; n <= 10; n++) {
    let marks = {};
    assert.equal(model.countMarks(marks), 0);
    for (let i = 0; i < n; i++) {
      marks = model.tap(marks, i).marks;
      assert.equal(model.countMarks(marks), i + 1);
      for (let repeated = 0; repeated <= i; repeated++) {
        marks = model.tap(marks, repeated).marks;
        assert.equal(model.countMarks(marks), i + 1);
      }
    }
  }
});

test('the total appears only after the last apple is counted', () => {
  for (let n = model.MIN; n <= 10; n++) {
    let marks = {};
    for (let i = 0; i < n; i++) {
      assert.equal(model.total(n, marks), null, `${i} of ${n} apples counted`);
      marks = model.tap(marks, i).marks;
    }
    assert.equal(model.total(n, marks), n);
  }
});

test('the ten frame fills two rows of five', () => {
  for (let n = 0; n <= 10; n++) {
    const { rows, filled } = model.tenFrame(n);
    assert.equal(rows.length, 2);
    for (const row of rows) assert.equal(row.length, 5);
    assert.equal(rows.flat().filter(on => on === true).length, n);
    assert.equal(filled, n);
  }
});

test('the ten frame flags ten as full and zero as empty', () => {
  for (let n = 0; n <= 10; n++) {
    const { full, none } = model.tenFrame(n);
    assert.equal(full, n === 10);
    assert.equal(none, n === 0);
  }
});

test('the ten frame clamps to zero and ten', () => {
  assert.deepEqual(model.tenFrame(-1), model.tenFrame(0));
  assert.deepEqual(model.tenFrame(11), model.tenFrame(10));
});

test('the hook shows five apples in a row and five in a pile', () => {
  const svg = hook.figure.svg;
  assert.equal(objects(svg, 'apple').length, 10);
  const [top, ...pile] = objectRows(svg, 'apple', 'circle', 'cy');
  assert.equal(top, 5);
  assert.ok(pile.length > 1, 'The second group is a pile');
  assert.equal(pile.reduce((sum, count) => sum + count, 0), 5);
});

test('the hook marks five apples as the right choice', () => {
  assert.equal(hook.answer, 0);
  assert.deepEqual(Array.from(hook.options, option => objects(option.svg, 'apple').length), [5, 4]);
  assert.deepEqual(Array.from(hook.options, option => pictureNumber(option.svg, 'hook')), [5, 4]);
});

test('number choices show as many frame dots as the printed number', () => {
  const frameQuestions = new Set(['w-six', 'w-eight', 'p-plus-one', 'a-fingers']);
  for (const question of [{ id: 'hook', options: hook.options }, ...questions]) {
    for (const [i, { svg }] of question.options.entries()) {
      const cells = frameCells(svg);
      const dots = objects(svg, 'dot');
      if (!frameQuestions.has(question.id) && cells.length === 0 && dots.length === 0) continue;
      const label = `${question.id} option ${i + 1}`;
      assert.equal(cells.length, 10, label);
      assert.equal(dots.length, pictureNumber(svg, label), label);
    }
  }
});

for (const [questionId, kind, count] of [
  ['w-six', 'apple', 6],
  ['w-eight', 'dot', 8],
  ['p-plus-one', 'apple', 9],
  ['a-fingers', 'finger', 8]
]) {
  test(`${questionId} shows ${count} ${kind}s`, () => {
    assert.equal(objects(questionsById.get(questionId).figure.svg, kind).length, count);
  });
}

test('p-stars shows five stars and labels both choices correctly', () => {
  const question = questionsById.get('p-stars');
  assert.equal(objects(question.figure.svg, 'star').length, 5);
  for (const option of question.options) {
    const count = option.correct ? 5 : 6;
    assert.equal(pictureNumber(option.svg, 'p-stars'), count);
    assert.equal(objects(option.svg, 'star').length, count);
  }
});

test('p-long-row shows six flowers above seven', () => {
  const svg = questionsById.get('p-long-row').figure.svg;
  assert.equal(objects(svg, 'flower').length, 13);
  assert.deepEqual(objectRows(svg, 'flower', 'line', 'y1'), [6, 7]);
});

test('p-long-row marks seven flowers as correct and six as wrong', () => {
  for (const option of questionsById.get('p-long-row').options) {
    assert.equal(objects(option.svg, 'flower').length, option.correct ? 7 : 6);
  }
});

test('a-spoons shows four spoons and offers four versus three', () => {
  const question = questionsById.get('a-spoons');
  assert.equal(objects(question.figure.svg, 'spoon').length, 4);
  for (const option of question.options) {
    assert.equal(objects(option.svg, 'spoon').length, option.correct ? 4 : 3);
  }
});

test('the summary shows five objects in each group', () => {
  const svg = summary.figure.svg;
  const cells = frameCells(svg);
  assert.equal(cells.length, 10);
  const dots = objects(svg, 'dot').map(([tag]) => ({ x: Number(attr(tag, 'cx')), y: Number(attr(tag, 'cy')) }));
  const inFrame = ({ x, y }) => cells.some(cell =>
    x > cell.x && x < cell.x + cell.size && y > cell.y && y < cell.y + cell.size
  );
  assert.equal(dots.filter(inFrame).length, 5, 'dots in the ten frame');
  const row = dots.filter(dot => !inFrame(dot));
  assert.equal(row.length, 5, 'dots outside the ten frame');
  assert.equal(new Set(row.map(dot => dot.y)).size, 1, 'dots share one row');
  assert.equal(objects(svg, 'finger').length, 5, 'raised fingers');
  assert.equal(objects(svg, 'apple').length, 5, 'apples in the pile');
});

test('every question has two picture choices and one correct answer', () => {
  for (const question of questions) {
    assert.equal(question.type, 'mcq', question.id);
    assertPictureChoices(question.options, question.id);
    assert.equal(question.options.filter(option => option.correct).length, 1, question.id);
  }
});

test('the hook has two picture choices', () => {
  assertPictureChoices(hook.options, 'hook');
});

test('English text has no Vietnamese diacritics', () => {
  const vietnamese = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), vietnamese, `${path}.en`);
    for (const [, label] of (entry.svg || '').matchAll(/<text\b[^>]*\sclass="en"[^>]*>([^<]*)<\/text>/g)) {
      assert.doesNotMatch(label.normalize(), vietnamese, `${path}.svg`);
    }
  }
});

test('Vietnamese read-aloud text has no raw maths signs', () => {
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') {
      assert.doesNotMatch(KL.speak.textFor(entry, 'vi'), /[=<>+]/, path);
    }
  }
});

test('the textbook reference is marked pending', () => {
  assert.match(KL.nodes[id].ref.vi, /chờ đối chiếu SGK/);
});

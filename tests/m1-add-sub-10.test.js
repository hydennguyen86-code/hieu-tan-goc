'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm1-add-sub-10';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/number-line'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, summary } = lesson.steps;
const questions = [
  ...why.blocks.filter(block => block.type === 'check').map(block => block.question),
  ...practice.questions,
  ...apply.questions
];
const questionsById = new Map(questions.map(question => [question.id, question]));
const [adding, subtracting, family] = why.blocks.filter(block => block.type === 'chain').map(block => block.items);

function attr(tag, name) {
  return tag?.match(new RegExp(`\\s${name}\\s*=\\s*(['"])(.*?)\\1`))?.[2];
}

function withClass(svg, className) {
  return Array.from(svg.matchAll(/<[a-z][\w:-]*\b[^>]*>/gi)).filter(([tag]) =>
    (attr(tag, 'class') || '').split(/\s+/).includes(className)
  );
}

function objects(svg, kind) {
  return withClass(svg, 'obj-' + kind);
}

function ellipseX(svg, object) {
  const group = svg.slice(object.index + object[0].length).split('</g>', 1)[0];
  const x = Number(attr(group.match(/<ellipse\b[^>]*>/)?.[0], 'cx'));
  assert.ok(Number.isFinite(x), 'The object must have a readable x position');
  return x;
}

function numerals(text) {
  return Array.from(text.matchAll(/\d+/g), ([n]) => Number(n));
}

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [key, child] of Object.entries(value)) yield* lessonEntries(child, `${path}.${key}`);
}

test('add and sub return the result within zero to ten and reject overflow or underflow', () => {
  for (let a = 0; a <= 10; a++) {
    for (let b = 0; b <= 10; b++) {
      assert.equal(model.add(a, b), a + b <= 10 ? a + b : null, `${a} + ${b}`);
      assert.equal(model.sub(a, b), a >= b ? a - b : null, `${a} − ${b}`);
    }
  }
});

test('hops lists every landing in order and rejects a hop past either endpoint', () => {
  for (let start = 0; start <= 10; start++) {
    for (let delta = -11; delta <= 11; delta++) {
      const label = `start ${start}, delta ${delta}`;
      const landings = model.hops(start, delta);
      if (start + delta < 0 || start + delta > 10) {
        assert.equal(landings, null, label);
      } else {
        assert.deepEqual([...landings], Array.from({ length: Math.abs(delta) },
          (_, i) => start + (i + 1) * Math.sign(delta)), label);
      }
    }
  }
});

test('the number line places all eleven ticks in order at equal intervals inside the board', () => {
  assert.ok(model.DX > 0);
  for (let n = 0; n <= 10; n++) {
    const x = model.x(n);
    assert.ok(x > 0 && x < model.W, `tick ${n}`);
    if (n > 0) assert.equal(x - model.x(n - 1), model.DX, `tick spacing at ${n}`);
  }
});

test('every fact family contains exactly the distinct, true additions and subtractions for its parts', () => {
  for (let whole = 0; whole <= 10; whole++) {
    for (let a = 0; a <= whole; a++) {
      const b = whole - a;
      const label = `parts ${a} and ${b}, whole ${whole}`;
      const facts = model.factFamily(a, b);
      assert.equal(facts.length, a === b ? 2 : 4, label);
      const parsed = new Set();
      for (const fact of facts) {
        const match = /^(\d+) ([+−]) (\d+) = (\d+)$/.exec(fact);
        assert.ok(match, `A fact must use + or the Unicode minus sign: ${fact}`);
        const [, lhs, op, rhs, answer] = match;
        const [left, right, result] = [Number(lhs), Number(rhs), Number(answer)];
        assert.equal(op === '+' ? left + right : left - right, result, fact);
        parsed.add(`${left} ${op} ${right} = ${result}`);
      }
      assert.equal(parsed.size, facts.length, label);
      assert.deepEqual(parsed, new Set([
        `${a} + ${b} = ${whole}`, `${b} + ${a} = ${whole}`,
        `${whole} − ${a} = ${b}`, `${whole} − ${b} = ${a}`
      ]), label);
    }
  }
});

test('the hook draws 3 and 4 ducks at the left pond, then 4 and 3 at the right pond', () => {
  const { svg } = hook.figure;
  const ducks = objects(svg, 'duck');
  const coming = objects(svg, 'coming');
  const counts = [0, 0, 0, 0];
  const comingIndices = new Set(coming.map(duck => duck.index));
  for (const duck of ducks) {
    const pond = ellipseX(svg, duck) < 200 ? 0 : 2;
    counts[pond + (comingIndices.has(duck.index) ? 1 : 0)]++;
  }
  assert.deepEqual(counts, [3, 4, 4, 3]);
  assert.equal(coming.length, 7);
  assert.deepEqual(counts, numerals(hook.scenario.vi));
  assert.deepEqual(counts, numerals(hook.scenario.en));
  assert.equal(counts[0] + counts[1], counts[2] + counts[3]);
  assert.equal(hook.options[hook.answer].text.en, 'The same');
  for (const option of hook.options) {
    assert.equal([...option.svg.matchAll(/<ellipse\b[^>]*>/g)].length, 2, option.alt.en);
  }
});

test('the adding chain shows three ducks and four arriving, then seven together', () => {
  const { svg, text } = adding[0];
  const ducks = objects(svg, 'duck').length;
  const coming = objects(svg, 'coming').length;
  assert.deepEqual([ducks - coming, coming], [3, 4]);
  assert.deepEqual(numerals(text.vi), [ducks - coming, coming]);
  const together = objects(adding[1].svg, 'duck').length;
  assert.equal(together, ducks);
  assert.equal(objects(adding[1].svg, 'coming').length, 0);
  assert.deepEqual(numerals(adding[1].text.vi), [ducks - coming, coming, together]);
});

test('the subtracting chain shows two of seven balloons going away, five left, then five plus two', () => {
  const [away, left, check] = subtracting;
  const total = objects(away.svg, 'balloon').length;
  const removed = objects(away.svg, 'away').length;
  assert.deepEqual([total, removed], [7, 2]);
  assert.deepEqual(numerals(away.text.vi), [total, removed]);
  const remaining = objects(left.svg, 'balloon').length;
  assert.equal(remaining, total - removed);
  assert.equal(objects(left.svg, 'away').length, 0);
  const checkBalloons = objects(check.svg, 'balloon');
  const checkLeft = checkBalloons.filter(balloon => ellipseX(check.svg, balloon) < 225).length;
  assert.deepEqual([checkLeft, checkBalloons.length - checkLeft], [remaining, removed]);
  assert.deepEqual(numerals(check.text.vi), [remaining, removed, total]);
});

test('w-cakes and a-sweets show the starting total, the amount removed and the remainder', () => {
  for (const [questionId, kind, removedKind, expected] of [
    ['w-cakes', 'cake', 'eaten', [6, 2, 4]],
    ['a-sweets', 'candy', 'given', [9, 4, 5]]
  ]) {
    const { figure, prompt, options } = questionsById.get(questionId);
    const total = objects(figure.svg, kind).length;
    const removed = objects(figure.svg, removedKind).length;
    assert.deepEqual([total, removed, total - removed], expected, questionId);
    assert.deepEqual(numerals(prompt.vi), [total, removed], questionId);
    assert.deepEqual(numerals(options.find(option => option.correct).text.vi), [total - removed], questionId);
  }
});

test('a-bus draws five people on the bus and three getting on', () => {
  const { figure, prompt, options } = questionsById.get('a-bus');
  const groups = ['on-bus', 'getting-on'].map(kind => objects(figure.svg, kind).length);
  assert.deepEqual(groups, [5, 3]);
  assert.deepEqual(numerals(prompt.vi), groups);
  const total = objects(figure.svg, 'person').length;
  assert.equal(total, groups[0] + groups[1]);
  assert.deepEqual(numerals(options.find(option => option.correct).text.vi), [total]);
});

test('p-swap-sub draws three apples and p-plus-zero draws six fish', () => {
  const apples = questionsById.get('p-swap-sub');
  assert.equal(objects(apples.figure.svg, 'apple').length, numerals(apples.prompt.vi)[0]);
  assert.equal(objects(apples.figure.svg, 'apple').length, 3);
  const fish = questionsById.get('p-plus-zero');
  const count = objects(fish.figure.svg, 'fish').length;
  assert.equal(count, 6);
  assert.deepEqual(numerals(fish.prompt.vi), [count, 0]);
  assert.deepEqual(numerals(fish.options.find(option => option.correct).text.vi), [count]);
});

test('p-equals draws seven dots on one side and groups of three and four on the other', () => {
  const { figure, prompt } = questionsById.get('p-equals');
  const groups = ['seven', 'three', 'four'].map(kind => objects(figure.svg, kind).length);
  assert.deepEqual(groups, [7, 3, 4]);
  assert.deepEqual(numerals(prompt.vi), groups);
  assert.equal(objects(figure.svg, 'dot').length, 14);
  assert.equal(groups[0], groups[1] + groups[2]);
});

test('the commutative and equality pictures preserve each group of dots', () => {
  const swap = objects(family[0].svg, 'dot');
  const top = swap.filter(([tag]) => Number(attr(tag, 'cy')) < 100);
  const bottom = swap.filter(([tag]) => Number(attr(tag, 'cy')) > 100);
  const countLeft = row => row.filter(([tag]) => Number(attr(tag, 'cx')) < 120).length;
  assert.deepEqual([countLeft(top), top.length - countLeft(top)], [3, 4]);
  assert.deepEqual([countLeft(bottom), bottom.length - countLeft(bottom)], [4, 3]);
  const { svg } = family[2];
  assert.deepEqual(['left', 'right'].map(kind => objects(svg, kind).length), [7, 7]);
});

test('number-line figures draw one arc per step, joining the stated start and landings', () => {
  const hopQuestion = questionsById.get('w-hop');
  const [start, steps] = numerals(hopQuestion.prompt.vi);
  assert.deepEqual([start, steps], [5, 2]);
  const [countOnStart, ...countOnLandings] = numerals(adding[2].text.vi);
  const keyPoint = summary.keyPoints[2];
  const [keyPointStart, ...keyPointLandings] = numerals(keyPoint.alt.vi);
  for (const [label, svg, stops] of [
    ['w-hop', hopQuestion.figure.svg, [start, 6, 7]],
    ['count-on chain', adding[2].svg, [countOnStart, ...countOnLandings]],
    ['count-on key point', keyPoint.svg, [keyPointStart, ...keyPointLandings]],
    ['summary number line', summary.figure.svg, [4, 5, 6]]
  ]) {
    const arcs = withClass(svg, 'hop');
    assert.equal(arcs.length, label === 'w-hop' ? steps : stops.length - 1, label);
    const ticks = new Map(Array.from(svg.matchAll(/(<text\b[^>]*>)(\d+)<\/text>/g),
      ([, tag, n]) => [Number(n), Number(attr(tag, 'x'))]));
    for (const [i, [tag]] of arcs.entries()) {
      const ends = attr(tag, 'd')?.match(/^M(-?\d+(?:\.\d+)?),\S+\s+Q\S+\s+(-?\d+(?:\.\d+)?),\S+$/);
      assert.ok(ends, label);
      assert.deepEqual([Number(ends[1]), Number(ends[2])], [ticks.get(stops[i]), ticks.get(stops[i + 1])], label);
    }
  }
  assert.deepEqual(numerals(hopQuestion.options.find(option => option.correct).text.vi), [start + steps]);
});

test('number-line pictures that describe a frog draw one frog', () => {
  for (const figure of [adding[2], questionsById.get('w-hop').figure, summary.keyPoints[2], summary.figure]) {
    assert.equal(objects(figure.svg, 'frog').length, /frog/i.test(figure.alt.en) ? 1 : 0, figure.alt.en);
  }
  assert.ok([adding[2], questionsById.get('w-hop').figure, summary.keyPoints[2]].every(figure => /frog/i.test(figure.alt.en)));
});

test('number choices show as many frame dots as the printed number and both option texts', () => {
  const frameQuestions = new Set(['w-hop', 'w-cakes', 'p-plus-zero', 'p-family', 'a-bus', 'a-sweets']);
  for (const question of [hook, ...questions]) {
    for (const [i, option] of question.options.entries()) {
      const label = `${question.id || 'hook'} option ${i + 1}`;
      const dots = objects(option.svg, 'dot').length;
      if (!frameQuestions.has(question.id) && dots === 0) continue;
      const cells = [...option.svg.matchAll(/<rect\b[^>]*>/g)].filter(([tag]) =>
        attr(tag, 'x') !== undefined && Number(attr(tag, 'width')) === Number(attr(tag, 'height'))
      );
      const printed = [...option.svg.matchAll(/<text\b[^>]*>\s*(\d+)\s*<\/text>/g)].map(([, n]) => Number(n));
      assert.equal(cells.length, 10, label);
      assert.deepEqual(printed, [dots], label);
      assert.deepEqual(numerals(option.text.vi), [dots], label);
      assert.deepEqual(numerals(option.text.en), [dots], label);
    }
  }
});

test('every question has two picture choices and one correct answer', () => {
  for (const question of [hook, ...questions]) {
    const label = question.id || 'hook';
    assert.equal(question.options.length, 2, label);
    if (question === hook) {
      assert.ok(Number.isInteger(hook.answer) && hook.answer >= 0 && hook.answer < hook.options.length);
      assert.ok(hook.options.every((option, i) => !option.correct || i === hook.answer));
    } else {
      assert.equal(question.type, 'mcq', label);
      assert.equal(question.options.filter(option => option.correct).length, 1, label);
    }
    for (const [i, option] of question.options.entries()) {
      const choice = `${label} option ${i + 1}`;
      assert.match(option.svg, /^<svg\b[\s\S]*<\/svg>$/, choice);
      for (const lang of ['vi', 'en']) assert.ok(option.alt?.[lang]?.trim(), `${choice} alt.${lang}`);
    }
  }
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
  const unspoken = [];
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.vi !== 'string' || typeof entry.en !== 'string') continue;
    const spoken = KL.speak.textFor(entry, 'vi');
    if (/[=<>+−]/.test(spoken)) unspoken.push(`${path}.vi: ${spoken}`);
  }
  assert.deepEqual(unspoken, []);
});

test('worked subtraction checks use the label Thử lại: before their inverse addition', () => {
  const label = /Thử lại:\s*(\d+)\s*\+\s*(\d+)\s*=\s*(\d+)/;
  const sweets = questionsById.get('a-sweets');
  for (const [text, expected] of [
    [subtracting[2].text.vi, [5, 2, 7]],
    ...Array.from(sweets.options, option => [option.feedback.vi, [5, 4, 9]])
  ]) {
    const match = text.match(label);
    assert.ok(match, text);
    assert.deepEqual(match.slice(1).map(Number), expected);
  }
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.vi !== 'string') continue;
    for (const match of entry.vi.matchAll(/Thử lại/g)) {
      assert.match(entry.vi.slice(match.index), /^Thử lại:/, path);
    }
  }
});

test('the pending textbook reference and the link to the number-bonds prerequisite are present', () => {
  const node = KL.nodes[id];
  assert.match(node.ref.vi, /chờ đối chiếu SGK/);
  assert.deepEqual(Array.from(node.prerequisites), ['m1-part-whole']);
  for (const prerequisite of node.prerequisites) assert.ok(summary.links.some(link => link.lesson === prerequisite));
  assert.ok([...practice.questions, ...apply.questions].some(question => question.kind === 'connect'));
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm2-more-less';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/bars'].model;
const lesson = KL.lessons[id];
const { hook, why, practice, apply, summary } = lesson.steps;
const questions = [
  ...why.blocks.filter(block => block.type === 'check').map(block => block.question),
  ...practice.questions,
  ...apply.questions
];
const questionsById = new Map(questions.map(question => [question.id, question]));
const chains = why.blocks.filter(block => block.type === 'chain').map(block => block.items);

function attr(tag, name) {
  return tag?.match(new RegExp('\\s' + name + '\\s*=\\s*([\'"])(.*?)\\1'))?.[2];
}

function hasClass(tag, name) {
  return (attr(tag, 'class') || '').split(/\s+/).includes(name);
}

function withClass(svg, name) {
  return [...svg.matchAll(/<[a-z][\w:-]*\b[^>]*>/gi)].filter(([tag]) => hasClass(tag, name));
}

function numerals(text) {
  return [...text.matchAll(/\d+/g)].map(([number]) => Number(number));
}

function labels(svg) {
  return [...svg.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g)].map(([, label]) => label);
}

function* lessonEntries(value, path = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [path, value];
  for (const [key, child] of Object.entries(value)) {
    if (key !== 'svg') yield* lessonEntries(child, path + '.' + key);
  }
}

function count(svg, kind) {
  return withClass(svg, 'obj-' + kind).length;
}

function rows(svg, kind) {
  const objects = withClass(svg, 'obj-' + kind);
  const counts = ['obj-top', 'obj-bottom'].map(side => objects.filter(([tag]) => hasClass(tag, side)).length);
  assert.equal(counts[0] + counts[1], objects.length, kind);
  assert.ok(objects.every(([tag]) => !(hasClass(tag, 'obj-top') && hasClass(tag, 'obj-bottom'))), kind);
  return counts;
}

test('diff and bracket describe both bars for every pair from 0 to 20', () => {
  for (let a = 0; a <= 20; a++) {
    for (let b = 0; b <= 20; b++) {
      const [from, to] = [a, b].sort((x, y) => x - y);
      const side = from === to ? null : to === a ? 'a' : 'b';
      const label = a + ' and ' + b;
      assert.equal(model.diff(a, b), to - from, label);
      assert.deepEqual({ ...model.bracket(a, b) }, { side, from, to, n: to - from }, label);
    }
  }
});

test('every widget problem has the operation, equation and starting bars implied by its wording', () => {
  const stories = {
    more: { wording: /Bin nhiều hơn An/, op: '+' },
    trap: { wording: /An nhiều hơn Bin/, op: '−' },
    less: { wording: /Bin ít hơn An/, op: '−' },
    compare: { wording: /An nhiều hơn Bin mấy/, op: '−' }
  };
  assert.deepEqual(Array.from(model.PROBLEMS, p => p.id).sort(), Object.keys(stories).sort());
  for (const problem of model.PROBLEMS) {
    const { id: key, text } = problem;
    const { wording, op } = stories[key];
    assert.match(text.vi, wording, key);
    const [a, b] = numerals(text.vi);
    assert.deepEqual(numerals(text.en), [a, b], key);
    const comparing = key === 'compare';
    const start = comparing ? [a, b] : [a, a];
    const left = comparing ? Math.max(a, b) : a;
    const right = comparing ? Math.min(a, b) : b;
    const answer = op === '+' ? left + right : left - right;
    assert.equal(model.diff(a, comparing ? b : answer), comparing ? answer : b, key);
    assert.equal(model.solve(problem), answer, key);
    assert.equal(model.opFor(problem), op, key);
    assert.equal(model.sumFor(problem), left + ' ' + op + ' ' + right + ' = ' + answer, key);
    assert.deepEqual([...model.start(problem)], start, key);
  }
});

test('the hook and trap check show the known marbles and ask for the shorter bar', () => {
  const trap = questionsById.get('w-trap');
  for (const [figure, story] of [[hook.figure, hook.scenario], [trap.figure, trap.prompt]]) {
    const [known, gap] = numerals(story.vi);
    assert.equal(count(figure.svg, 'marble'), known);
    assert.equal(count(figure.svg, 'block'), 0);
    assert.deepEqual(numerals(figure.alt.vi), [known, gap]);
  }
  const [known, gap] = numerals(hook.scenario.vi);
  assert.deepEqual(numerals(hook.options[hook.answer].text.vi), [known - gap]);
});

test('the worked bars draw six and nine, eight and six, and eleven and seven blocks', () => {
  const [more, less, compare] = chains;
  const [sweets] = numerals(more[0].text.vi);
  assert.equal(count(more[0].svg, 'candy'), sweets);
  assert.deepEqual(rows(more[0].svg, 'block'), [sweets, 0]);
  const [extra] = numerals(more[1].text.vi);
  for (const figure of [more[1], more[2], summary.keyPoints[1]]) {
    assert.deepEqual(rows(figure.svg, 'block'), [sweets, sweets + extra]);
  }
  const [known, fewer] = numerals(less[0].text.vi);
  for (const figure of [...less, summary.keyPoints[2]]) {
    assert.deepEqual(rows(figure.svg, 'block'), [known, known - fewer]);
  }
  const both = numerals(compare[0].text.vi);
  assert.deepEqual(rows(compare[0].svg, 'marble'), both);
  for (const figure of [compare[1], summary.keyPoints[3]]) {
    assert.deepEqual(rows(figure.svg, 'block'), both);
  }
  const keyPoint = summary.keyPoints[0];
  assert.deepEqual(rows(keyPoint.svg, 'block'), numerals(keyPoint.alt.vi));
});

test('the flower and team figures show both given groups', () => {
  const { figure, prompt } = questionsById.get('w-diff');
  const byRow = new Map();
  for (const flower of withClass(figure.svg, 'obj-flower')) {
    const petal = figure.svg.slice(flower.index + flower[0].length).match(/^<circle\b[^>]*>/)?.[0];
    const y = Number(attr(petal, 'cy'));
    assert.ok(Number.isFinite(y));
    byRow.set(y, (byRow.get(y) || 0) + 1);
  }
  const flowerCounts = [...byRow.keys()].sort((a, b) => a - b).map(y => byRow.get(y));
  assert.deepEqual(flowerCounts, numerals(prompt.vi));

  const teams = questionsById.get('p-teams');
  assert.deepEqual(rows(teams.figure.svg, 'kid'), numerals(teams.prompt.vi));
});

test('the pictured oranges, books and hens match the known quantities in the prompts', () => {
  for (const [questionId, kind] of [
    ['p-oranges', 'orange'], ['p-pomelo', 'orange'], ['a-books', 'book'], ['a-ducks', 'hen']
  ]) {
    const { figure, prompt } = questionsById.get(questionId);
    const [known] = numerals(prompt.vi);
    assert.equal(count(figure.svg, kind), known, questionId);
  }
});

test('the shorter-bar options draw the stated relationship and the number options draw their values', () => {
  const { figure, prompt, options } = questionsById.get('p-shorter');
  const [known] = numerals(figure.alt.vi);
  const [fewer] = numerals(prompt.vi);
  assert.deepEqual(rows(figure.svg, 'block'), [known, 0]);
  for (const option of options) {
    const pictured = rows(option.svg, 'block');
    assert.deepEqual(pictured, numerals(option.alt.vi));
    const [, other] = pictured;
    const gap = known - other;
    if (gap === 0) assert.match(option.text.vi, /Dài bằng/);
    else assert.match(option.text.vi, gap > 0 ? /^Ngắn hơn/ : /^Dài hơn/);
    assert.deepEqual(numerals(option.text.vi), gap === 0 ? [] : [Math.abs(gap)]);
    assert.equal(Boolean(option.correct), gap === fewer);
  }
  for (const question of [hook, ...questions]) {
    if (question.id === 'p-shorter') continue;
    for (const option of question.options) {
      const shown = labels(option.svg).map(Number);
      assert.deepEqual(shown, numerals(option.text.vi), question.id);
      assert.deepEqual(shown, numerals(option.text.en), question.id);
    }
  }
});

test('the marked numerical answers use the direction of comparison in the prompts', () => {
  const adding = new Set(['p-pomelo', 'a-ducks']);
  for (const question of questions) {
    if (question.id === 'p-shorter') continue;
    for (const lang of ['vi', 'en']) {
      const [a, b] = numerals(question.prompt[lang]);
      const answer = adding.has(question.id) ? a + b : a - b;
      const matching = question.options.filter(option => numerals(option.text[lang]).join(',') === String(answer));
      assert.equal(matching.length, 1, question.id);
      assert.equal(matching[0].correct, true, question.id);
    }
  }
});

test('each question has two or three bilingual picture options and one correct answer', () => {
  for (const question of [hook, ...questions]) {
    const label = question.id || 'hook';
    assert.ok(question.options.length >= 2 && question.options.length <= 3, label);
    const correct = question.options.filter(option => option.correct);
    if (question === hook) {
      assert.ok(Number.isInteger(hook.answer) && !!hook.options[hook.answer], label);
      assert.ok(correct.every(option => option === hook.options[hook.answer]), label);
    } else {
      assert.equal(question.type, 'mcq', label);
      assert.equal(correct.length, 1, label);
      assert.equal(correct[0].correct, true, label);
    }
    for (const [i, option] of question.options.entries()) {
      const choice = label + ' option ' + (i + 1);
      assert.match(option.svg, /^<svg\b[\s\S]*<\/svg>$/, choice);
      for (const lang of ['vi', 'en']) {
        assert.ok(option.text?.[lang]?.trim(), choice + ' text.' + lang);
        assert.ok(option.alt?.[lang]?.trim(), choice + ' alt.' + lang);
      }
    }
    if (question === hook) continue;
    const wrong = question.options.filter(option => !option.correct);
    for (const lang of ['vi', 'en']) {
      const feedback = wrong.map(option => option.feedback?.[lang]?.normalize().trim());
      assert.ok(feedback.every(Boolean), label + ' feedback.' + lang);
      assert.equal(new Set(feedback).size, wrong.length, label + ' feedback.' + lang);
    }
  }
});

test('English content has no Vietnamese diacritics and Vietnamese speech reads maths as words', () => {
  const vietnamese = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  for (const [path, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), vietnamese, path + '.en');
    for (const [, label] of (entry.svg || '').matchAll(/<text\b[^>]*\sclass="en"[^>]*>([^<]*)<\/text>/g)) {
      assert.doesNotMatch(label.normalize(), vietnamese, path + '.svg');
    }
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') {
      const spoken = KL.speak.textFor(entry, 'vi');
      assert.doesNotMatch(spoken, /[+=<>×−]|\bchia\b/i, path + '.vi');
    }
  }
});

test('feedback that checks subtraction labels a true inverse addition', () => {
  const inverse = /^Thử lại:\s*(\d+)\s*\+\s*(\d+)\s*=\s*(\d+)(?!\d)/;
  const required = new Set([]);
  for (const { id: questionId, prompt, options } of questions) {
    for (const { correct, feedback } of options) {
      const checks = [...feedback.vi.matchAll(/\bThử lại\b/gi)];
      assert.equal(checks.length, [...feedback.en.matchAll(/\bCheck:/gi)].length, questionId);
      if (correct && required.has(questionId)) assert.equal(checks.length, 1, questionId);
      for (const { index } of checks) {
        const match = inverse.exec(feedback.vi.slice(index));
        assert.ok(match, questionId + ' feedback: ' + feedback.vi);
        const [a, b, total] = match.slice(1).map(Number);
        assert.equal(a + b, total, questionId);
        if (required.has(questionId)) {
          const [start, removed] = numerals(prompt.vi);
          assert.deepEqual([a, b, total], [start - removed, removed, start], questionId);
        }
      }
    }
  }
});

test('the manifest marks the textbook reference pending and explains every prerequisite', () => {
  const node = KL.nodes[id];
  assert.equal(node.grade, 2);
  assert.match(node.ref.vi, /chờ đối chiếu SGK/);
  assert.deepEqual([...node.prerequisites], ['m2-add-sub-20']);
  assert.deepEqual(Array.from(summary.links, link => link.lesson), [...node.prerequisites]);
  for (const { note } of summary.links) {
    assert.match(note.vi, /cộng, trừ qua 10/);
    assert.match(note.en, /adding or subtracting across 10/);
    assert.ok(questions.some(question => question.kind === 'connect'));
  }
});

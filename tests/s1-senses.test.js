'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 's1-senses';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/dark-room'].model;
const lesson = KL.lessons[id];
const { hook, explore, why, practice, apply } = lesson.steps;
const questions = [
  ...why.blocks.filter(block => block.type === 'check').map(block => block.question),
  ...practice.questions,
  ...apply.questions
];
const questionsById = new Map(questions.map(question => [question.id, question]));

function assertPictureChoices(options, label) {
  assert.equal(options.length, 2, label);
  for (const [i, option] of options.entries()) {
    const choice = `${label} option ${i + 1}`;
    assert.match(option.svg, /^<svg\b[\s\S]*<\/svg>$/, choice);
    for (const lang of ['vi', 'en']) assert.ok(option.alt?.[lang]?.trim(), `${choice} alt.${lang}`);
  }
}

function* lessonEntries(value, trail = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [trail, value];
  for (const [key, child] of Object.entries(value)) yield* lessonEntries(child, `${trail}.${key}`);
}

test('the room light reveals all three objects', () => {
  assert.deepEqual(Array.from(model.visible(true, null)).sort(), ['ball', 'bear', 'book']);
});

test('nothing is visible in the unlit room', () => {
  assert.deepEqual(Array.from(model.visible(false, null)), []);
});

test('the torch on the right reveals the ball and hides the bear', () => {
  const visible = model.visible(false, { x: model.AIMS.right, y: 180 });
  assert.ok(visible.includes('ball'));
  assert.ok(!visible.includes('bear'));
});

test('each torch aim reveals exactly one object', () => {
  const expected = { left: 'bear', mid: 'book', right: 'ball' };
  assert.deepEqual(Object.keys(model.AIMS).sort(), Object.keys(expected).sort());
  for (const [aim, x] of Object.entries(model.AIMS)) {
    assert.deepEqual(Array.from(model.visible(false, { x, y: 180 })), [expected[aim]], aim);
  }
});

test('the torch reveals nothing when aimed at empty space', () => {
  assert.deepEqual(Array.from(model.visible(false, { x: 200, y: 40 })), []);
});

test('a stronger drum hit makes the rice bounce higher', () => {
  const soft = model.bounce('soft');
  assert.ok(soft > 0);
  assert.ok(model.bounce('strong') > soft);
});

test('the rice stays still without a drum hit', () => {
  assert.equal(model.bounce('none'), 0);
});

test('the drum is silent without a hit', () => {
  assert.equal(model.sound('none'), 'none');
});

test('the hook says the ball cannot be seen in the dark', () => {
  assert.equal(hook.answer, 0);
  assert.equal(hook.options[hook.answer].text.vi, 'Không thấy');
});

for (const [questionId, answer, title] of [
  ['w-bell', 'Tai', 'ears hear the bell'],
  ['w-still', 'Không kêu', 'a still drum is silent'],
  ['a-candy', 'Báo bố mẹ', 'tell a parent about strange candy'],
  ['a-sun', 'Không nhìn', 'look away from the Sun']
]) {
  test(title, () => {
    const correct = questionsById.get(questionId).options.filter(option => option.correct);
    assert.deepEqual(Array.from(correct, option => option.text.vi), [answer], questionId);
  });
}

test('a safety callout warns against looking straight at the Sun', () => {
  const warnings = why.blocks.filter(block => block.type === 'callout' && block.kind === 'warning');
  assert.ok(warnings.some(block => /không (?:được )?nhìn thẳng (?:vào )?Mặt Trời/i.test(block.text.vi)));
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
  for (const [trail, entry] of lessonEntries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), vietnamese, `${trail}.en`);
    for (const [, label] of (entry.svg || '').matchAll(/<text\b[^>]*\sclass="en"[^>]*>([^<]*)<\/text>/g)) {
      assert.doesNotMatch(label.normalize(), vietnamese, `${trail}.svg`);
    }
  }
});

test('Vietnamese read-aloud text has no raw maths signs', () => {
  for (const [trail, entry] of lessonEntries(lesson)) {
    if (typeof entry.vi === 'string' && typeof entry.en === 'string') {
      assert.doesNotMatch(KL.speak.textFor(entry, 'vi'), /[=<>+]/, trail);
    }
  }
});

test('the textbook reference is marked pending', () => {
  assert.match(KL.nodes[id].ref.vi, /chờ đối chiếu SGK/);
});

test('the lesson credits CK-12', () => {
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8');
  assert.match(source, /\bCK-12\b/);
});

test('the widget completes every explore task', () => {
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'widgets.js'), 'utf8');
  const calls = new Set(Array.from(source.matchAll(/\bctx\s*\.\s*done\s*\(\s*(['"])([^'"]+)\1\s*\)/g), match => match[2]));
  for (const taskId of ['dark', 'torch', 'drum', ...explore.tasks.map(task => task.id)]) {
    assert.ok(calls.has(taskId), `Missing ctx.done('${taskId}')`);
  }
});

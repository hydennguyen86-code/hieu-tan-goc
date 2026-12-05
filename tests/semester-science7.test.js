/* Đề ôn học kỳ 1 · KHTN 7 (KL.semesterExams.science7): mượn câu của bài học, có hai nhóm tuỳ chọn (Nam châm, Sinh). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, run } = load({ lessons: true });
['js/components.js', 'js/semester-math7.js', 'js/semester-review.js'].forEach(run);
const exam = KL.semesterExams.science7;
const groups = exam.groups();
const pairs = (g) => Array.from(g.items, (it) => it.lesson + '/' + it.question.id);   // plain arrays (vm objects live in another realm)
const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

test('20 câu đề chính + 3 câu Nam châm + 6 câu Sinh = 29 câu', () => {
  assert.equal(groups.length, 5);
  assert.deepEqual(Array.from(groups, (g) => g.items.length), [8, 8, 4, 3, 6]);
  assert.deepEqual(Array.from(groups, (g) => g.optional), [false, false, false, true, true]);
  assert.equal(groups.filter((g) => !g.optional).reduce((n, g) => n + g.items.length, 0), 20);
  assert.equal(groups.reduce((n, g) => n + g.items.length, 0), 29);
  assert.match(exam.entry.vi, /20 câu/);
});

test('mỗi câu có thật trong practice/apply của bài, là mcq, đúng một đáp án, không trùng', () => {
  const seen = new Set();
  groups.forEach((g) => g.items.forEach(({ lesson, question }) => {
    const s = KL.lessons[lesson].steps;
    const own = s.practice.questions.concat(s.apply.questions).find((q) => q.id === question.id);
    assert.equal(own, question, lesson + '/' + question.id + ' is the lesson question itself, not a copy');
    assert.equal(question.type, 'mcq', lesson + '/' + question.id);
    assert.equal(question.options.filter((o) => o.correct).length, 1, lesson + '/' + question.id);
    const key = lesson + '/' + question.id;
    assert.ok(!seen.has(key), 'duplicate ' + key);
    seen.add(key);
  }));
});

test('các câu đã có giữ nguyên thứ tự và id', () => {
  assert.deepEqual(Array.from(groups.slice(0, 4), pairs), [
    ['c7-atom/p-neutral', 'c7-elements/p-same-element', 'c7-atom/p-aluminium', 'c7-molecules/p-ion-error', 'c7-molecules/p-fluorine', 'c7-molecules/p-na2o', 'c7-valence/p-copper', 'c7-valence/a-hematite'],
    ['p7-speed/p-error', 'p7-speed/p-late', 'p7-speed/a-sign', 'p7-braking/p-phone', 'p7-sound/p-wind', 'p7-sound/p-louder-faster', 'p7-sound-reflection/p-close', 'p7-sound-reflection/p-surface'],
    ['p7-light-shadow/p-energy', 'p7-light-shadow/p-dark', 'p7-reflection/p-straight', 'p7-reflection/p-diffuse-law'],
    ['p7-magnet/p-two-s', 'p7-magnet/p-distance', 'p7-magnet/p-compass-end']
  ]);
});

test('nhóm Sinh: câu tự đứng được (không hình, không widget, không nhắc câu hay bài khác)', () => {
  const sinh = groups[4];
  assert.match(sinh.title.vi, /^Ôn thêm · Sinh/);
  assert.deepEqual(pairs(sinh), ['b7-photosynthesis/p-soil-error', 'b7-photosynthesis/p-lamp', 'b7-plant-transport/p-error',
    'b7-plant-transport/a-transplant', 'b7-respiration/p-where', 'b7-respiration/a-bedroom']);
  sinh.items.forEach(({ lesson, question }) => {
    assert.equal(question.figure, undefined, question.id);
    assert.equal(question.widget, undefined, question.id);
    assert.doesNotMatch(question.prompt.vi, /câu trên|câu trước|ở bài|Ở bài/, question.id);
    assert.equal(KL.nodes[lesson].grade, 7);
  });
});

test('mỗi nhóm tuỳ chọn có nhãn riêng, song ngữ; câu giới thiệu nói rõ phần Sinh là tuỳ chọn', () => {
  const labels = groups.filter((g) => g.optional).map((g) => g.optionalLabel);
  assert.equal(labels.length, 2);
  labels.forEach((l) => {
    assert.ok(l && l.vi && l.en, 'bilingual label');
    assert.doesNotMatch(l.en, VI);
  });
  assert.notEqual(labels[0].vi, labels[1].vi);
  assert.match(labels[0].vi, /3 câu Nam châm/);
  assert.match(labels[1].vi, /6 câu Sinh/);
  assert.match(labels[1].en, /6 biology questions/);
  const intro = exam.intro[1];
  assert.match(intro.vi, /Lý và Hoá/);
  assert.match(intro.vi, /Sinh ở học kỳ 1/);
  assert.match(intro.en, /biology in semester 1/);
  assert.doesNotMatch(intro.en, VI);
  exam.intro.concat([exam.title, exam.entry]).concat(groups.map((g) => g.title)).forEach((t) => assert.doesNotMatch(t.en, VI));
});

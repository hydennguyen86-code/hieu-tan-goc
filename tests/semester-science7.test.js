/* Đề ôn học kỳ 1 · KHTN 7 (KL.semesterExams.science7): mượn câu của bài học, có hai nhóm tuỳ chọn (Nam châm, Sinh). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, run } = load({ lessons: true });
['js/components.js', 'js/semester-math7.js', 'js/semester-review.js', 'js/semester-khtn7-tuluan.js', 'js/semester-khtn7-moi.js'].forEach(run);
const exam = KL.semesterExams.science7;
const groups = exam.groups();
const pairs = (g) => Array.from(g.items, (it) => it.lesson + '/' + it.question.id);   // plain arrays (vm objects live in another realm)
const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

test('20 câu đề chính + 3 câu Nam châm + 6 câu Sinh + 12 câu mới = 41 câu', () => {
  assert.equal(groups.length, 6);
  assert.deepEqual(Array.from(groups, (g) => g.items.length), [8, 8, 4, 3, 6, 12]);
  assert.deepEqual(Array.from(groups, (g) => g.optional), [false, false, false, true, true, true]);
  assert.equal(groups.filter((g) => !g.optional).reduce((n, g) => n + g.items.length, 0), 20);
  assert.equal(groups.reduce((n, g) => n + g.items.length, 0), 41);
  assert.match(exam.entry.vi, /20 câu/);
});

test('mỗi câu có thật trong practice/apply của bài, là mcq, đúng một đáp án, không trùng', () => {
  const seen = new Set();
  groups.slice(0, 5).forEach((g) => g.items.forEach(({ lesson, question }) => {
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

/* Chữ nhắc ngữ cảnh riêng của bài: thí nghiệm, trò chơi, câu trước. Bé chưa học bài trong app sẽ không hiểu. */
const LESSON_CONTEXT = /câu (trên|trước)|(?<!\p{L})(ở|trong) bài(?!\p{L})|thí nghiệm (của bài|với|trong)|trong chuông|chuông thuỷ tinh|nhà máy lá|ở trò|trò chơi|question above|previous question|in the (jar|practical|lesson|game|experiment)|leaf factory|weighed-pot/iu;

test('nhóm Sinh: Bài 22–27, câu tự đứng được (không hình, không widget, cả đề, phản hồi và lời giải không nhắc ngữ cảnh của bài)', () => {
  const sinh = groups[4];
  assert.match(sinh.title.vi, /^Ôn thêm · Sinh/);
  assert.deepEqual(pairs(sinh), ['b7-photosynthesis/p-saturate', 'b7-photosynthesis/a-shade', 'b7-photosynthesis/a-density',
    'b7-respiration/p-wet', 'b7-respiration/a-bedroom', 'b7-respiration/a-soil']);
  sinh.items.forEach(({ lesson, question }) => {
    assert.equal(question.figure, undefined, question.id);
    assert.equal(question.widget, undefined, question.id);
    assert.equal(KL.nodes[lesson].grade, 7);
    const texts = [question.prompt, question.explain].concat(Array.from(question.options, (o) => o.text), Array.from(question.options, (o) => o.feedback).filter(Boolean));
    texts.forEach((t) => ['vi', 'en'].forEach((lang) => assert.doesNotMatch(t[lang], LESSON_CONTEXT, question.id + ' ' + lang + ': ' + t[lang])));
  });
});

test('mẫu chữ ngữ cảnh bắt được đúng các câu đã bị loại khỏi nhóm Sinh', () => {
  const s = (id) => { const st = KL.lessons[id].steps; return st.practice.questions.concat(st.apply.questions); };
  const hits = (q) => [q.prompt, q.explain].concat(Array.from(q.options, (o) => o.feedback).filter(Boolean)).some((t) => LESSON_CONTEXT.test(t.vi) || LESSON_CONTEXT.test(t.en));
  ['p-lamp', 'p-soil-error', 'a-fishtank'].forEach((id) => assert.ok(hits(s('b7-photosynthesis').find((q) => q.id === id)), id));
  ['p-where', 'p-error', 'p-photo'].forEach((id) => assert.ok(hits(s('b7-respiration').find((q) => q.id === id)), id));
});

test('mỗi nhóm tuỳ chọn có nhãn riêng, song ngữ; câu giới thiệu nói rõ phần Sinh là tuỳ chọn', () => {
  const labels = groups.filter((g) => g.optional).map((g) => g.optionalLabel);
  assert.equal(labels.length, 3);
  assert.match(labels[2].vi, /12 câu mới/);
  labels.forEach((l) => {
    assert.ok(l && l.vi && l.en, 'bilingual label');
    assert.doesNotMatch(l.en, VI);
  });
  assert.notEqual(labels[0].vi, labels[1].vi);
  assert.match(labels[0].vi, /3 câu Nam châm/);
  assert.match(labels[1].vi, /6 câu Sinh/);
  assert.match(labels[1].en, /6 biology questions/);
  const intro = exam.intro[1];
  assert.match(intro.vi, /^Đề này ôn phần Lý và Hoá\./);
  assert.match(intro.vi, /Sinh ở học kỳ 1/);
  assert.match(intro.en, /biology in semester 1/);
  assert.doesNotMatch(intro.en, VI);
  exam.intro.concat([exam.title, exam.entry]).concat(groups.map((g) => g.title)).forEach((t) => assert.doesNotMatch(t.en, VI));
});

test('4 bài tự luận (3 điểm), đáp số tính lại được (js/semester-khtn7-tuluan.js, LO-35)', () => {
  const w = exam.written;
  assert.equal(w.length, 4);
  assert.equal(w.reduce((n, x) => n + x.points, 0), 3);
  const sol = (i) => w[i].solution.vi;
  assert.match(sol(0), /SO₂/); assert.match(sol(0), new RegExp('\\*\\*' + (32 + 2 * 16) + ' amu')); assert.match(sol(0), new RegExp('\\*\\*' + 32 / 64 * 100 + '%'));
  assert.match(sol(1), new RegExp('\\*\\*' + 54 / 1.5 + ' km/h')); assert.match(sol(1), new RegExp('\\*\\*' + 36 / 3.6 + ' m/s'));
  assert.match(sol(2), new RegExp('\\*\\*' + 2200 / 10 + ' Hz')); assert.match(sol(2), new RegExp('\\*\\*' + 4400 / 10 + ' Hz'));
  assert.match(sol(3), new RegExp('\\*\\*' + (90 - 35) + '°'));
  assert.match(exam.intro[1].vi, /4 bài tự luận/);
});

test('12 câu mới (js/semester-khtn7-moi.js, LO-36): không trùng câu bài học, đúng một đáp án, đáp số tính lại được', () => {
  const extra = groups[5];
  assert.match(extra.title.vi, /12 câu mới/);
  const ids = new Set();
  extra.items.forEach(({ lesson, question }) => {
    assert.equal(KL.nodes[lesson].grade, 7, lesson);
    const s = KL.lessons[lesson].steps;
    assert.ok(!s.practice.questions.concat(s.apply.questions).some((q) => q.prompt.vi === question.prompt.vi), question.id + ' copies a lesson question');
    assert.equal(question.options.filter((o) => o.correct).length, 1, question.id);
    assert.ok(!ids.has(question.id)); ids.add(question.id);
  });
  const right = (id) => extra.items.find((it) => it.question.id === id).question.options.find((o) => o.correct).text.vi;
  assert.match(right('k7m-c3'), new RegExp('^' + (40 + 12 + 3 * 16) + ' amu'));
  assert.match(right('k7m-s2'), new RegExp('^' + 18 / 72 * 60 + ' phút'));
  assert.match(right('k7m-a2'), new RegExp(1650 / 3 + ' Hz.*' + 500 / 2 + ' Hz'));
  assert.match(right('k7m-a3'), /11,3 m/);   // 340 m/s × 1/15 s : 2
  assert.match(right('k7m-l2'), new RegExp('^' + 110 / 2 + '°'));
});

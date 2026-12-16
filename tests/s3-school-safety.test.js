'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 's3-school-safety';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/school-tour'];
const model = widget.model;
const lesson = KL.lessons[id];
const { hook, explore, why, summary, practice, apply, review } = lesson.steps;
const questions = [
  ...why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
  ...practice.questions,
  ...apply.questions
];
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

function* entries(value, trail = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [trail, value];
  for (const [key, child] of Object.entries(value)) yield* entries(child, `${trail}.${key}`);
}

const SAFE_CHOICES = {
  stairs: 'walk',
  yard: 'play-fair',
  toilet: 'flush-wash',
  classroom: 'tidy-bin'
};

test('school-tour widget model has 4 places, each with 1 safe and 2 unsafe choices', () => {
  assert.deepEqual(Array.from(model.places()), ['stairs', 'yard', 'toilet', 'classroom']);
  for (const [place, safeId] of Object.entries(SAFE_CHOICES)) {
    const ch = model.choices(place);
    assert.equal(ch.length, 3, place);
    const safeOnes = ch.filter((c) => c.safe);
    assert.equal(safeOnes.length, 1, place);
    assert.equal(safeOnes[0].id, safeId, place);
    assert.equal(model.isSafe(place, safeId), true, place);
    for (const bad of ch.filter((c) => !c.safe)) {
      assert.equal(model.isSafe(place, bad.id), false, `${place}/${bad.id}`);
    }
  }
  assert.equal(model.isSafe('unknown', 'walk'), false);
});

test('explore tasks match model.TASKS and tick only when required places are safe', () => {
  assert.deepEqual(Array.from(model.TASKS), ['safe-stairs', 'safe-hygiene', 'safe-all']);
  assert.deepEqual(Array.from(explore.tasks, (t) => t.id), Array.from(model.TASKS));
  assert.ok(explore.tasks.every((t) => t.auto));
  assert.deepEqual(Array.from(model.tasksDone({})), []);
  assert.deepEqual(Array.from(model.tasksDone({ stairs: 'slide' })), []);
  assert.deepEqual(Array.from(model.tasksDone({ stairs: 'walk' })), ['safe-stairs']);
  assert.deepEqual(Array.from(model.tasksDone({ toilet: 'flush-wash', classroom: 'tidy-bin' })), ['safe-hygiene']);
  assert.deepEqual(Array.from(model.tasksDone(SAFE_CHOICES)), ['safe-stairs', 'safe-hygiene', 'safe-all']);
});

test('lesson schema, summary length <= 140, unique prefixed IDs, and real-world apply check', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.ok(lesson.summary.vi.length <= 140, 'vi summary > 140');
  assert.ok(lesson.summary.en.length <= 140, 'en summary > 140');
  assert.equal(lesson.version, 1);
  assert.equal(lesson.videos.length, 5);
  lesson.videos.forEach((v) => require('./helpers').assertVideo(v));
  assert.equal(lesson.videos.filter((v) => v.kind === 'video' && v.lang === 'vi').length, 3);
  assert.equal(practice.questions.length, 6);
  assert.equal(apply.questions.length, 5);
  assert.ok(apply.questions.some((q) => q.kind === 'real-world'));
  assert.equal(apply.questions[4].type, 'open');
  assert.equal(review.cards.length, 6);
  for (const q of questions) assert.ok(q.id.startsWith('s3ss-'), q.id);
  for (const c of review.cards) assert.ok(c.id.startsWith('s3ss-'), c.id);
});

test('answer keys, distinct wrong feedbacks, and option-length balance', () => {
  assert.equal(hook.options[hook.answer].text.vi, 'Đi chậm từng bậc, bám tay vịn');
  const expected = {
    's3ss-c1': 'Dễ mất thăng bằng và rơi ngã',
    's3ss-c2': 'Đặt gọn sang bên và báo thầy cô',
    's3ss-p1': 'Sai vì rất dễ mất thăng bằng ngã nặng',
    's3ss-p2': 'Xô đẩy dễ gây trầy xước hoặc chấn thương',
    's3ss-p3': 'Kẹt tay, rơi kính hoặc ngã nguy hiểm',
    's3ss-p4': 'Quét gọn, bỏ rác đúng thùng, xếp bàn ngay ngắn',
    's3ss-p5': 'Xả nước → Rửa tay xà phòng → Lau khô',
    's3ss-p6': 'Dễ trượt chân ngã và làm ướt bẩn quần áo',
    's3ss-a1': 'Nhắc bạn tránh và báo thầy cô hoặc cô lao công',
    's3ss-a2': 'Tránh xa, nhắc bạn không chạm và báo thầy cô',
    's3ss-a3': 'Cầm mang tới thùng rác khác còn trống gần đó',
    's3ss-a-connect': 'Cầu thang bộ, đi theo hàng và theo cô'
  };
  const mcqs = questions.filter((q) => q.type === 'mcq');
  assert.equal(mcqs.length, Object.keys(expected).length);
  let longestCount = 0;
  for (const q of mcqs) {
    const rightOpts = q.options.filter((o) => o.correct);
    assert.equal(rightOpts.length, 1, q.id);
    assert.equal(rightOpts[0].text.vi, expected[q.id], q.id);
    assert.doesNotMatch(rightOpts[0].feedback.vi, /^Đúng rồi/, q.id);
    const wrongFb = q.options.filter((o) => !o.correct).map((o) => o.feedback.vi);
    assert.equal(new Set(wrongFb).size, wrongFb.length, q.id);
    const lens = q.options.map((o) => o.text.vi.length);
    const maxLen = Math.max(...lens);
    const rIdx = q.options.findIndex((o) => o.correct);
    if (lens[rIdx] === maxLen && lens.filter((l) => l === maxLen).length === 1) longestCount++;
  }
  assert.ok(longestCount / mcqs.length <= 0.4, `longest share ${longestCount}/${mcqs.length} > 40%`);
});

test('grade-3 word limits and SVG picture facts (4 school map pins, ok/no compare marks)', () => {
  for (const b of why.blocks) {
    if (b.type === 'chain') for (const it of b.items) assert.ok(words(it.text.vi) <= 14, it.text.vi);
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 20, b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, b.question.prompt.vi);
  }
  for (const k of summary.keyPoints) assert.ok(words(k.text.vi) <= 8, k.text.vi);
  const chains = why.blocks.filter((b) => b.type === 'chain');
  const mapSvg = chains[0].items[0].svg;
  assert.equal((mapSvg.match(/class="spot-pin"/g) || []).length, 4);
  const stairsSvg = chains[0].items[1].svg;
  assert.equal((stairsSvg.match(/class="ok-mark"/g) || []).length, 1);
  assert.equal((stairsSvg.match(/class="no-mark"/g) || []).length, 1);
});

test('SVG font sizes >= 22 for Vietnamese labels and no Vietnamese diacritics in English', () => {
  for (const [trail, e] of entries(lesson)) {
    if (typeof e.en === 'string') assert.doesNotMatch(e.en, VI, trail + '.en');
    if (typeof e.svg !== 'string') continue;
    const vbw = +((e.svg.match(/viewBox="0 0 (\d+)/) || [])[1] || 400);
    const min = Math.ceil(22 * vbw / 400);
    for (const [, size] of e.svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)) {
      assert.ok(+size >= min, `${trail}: size ${size} < ${min}`);
    }
    for (const [, txt] of e.svg.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)) {
      assert.doesNotMatch(txt, VI, trail);
    }
  }
});

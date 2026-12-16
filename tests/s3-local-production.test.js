'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 's3-local-production';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/where-from'];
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

const RIGHT_MAP = {
  rice: 'agri',
  greens: 'agri',
  fish: 'agri',
  basket: 'craft',
  vase: 'craft',
  hat: 'craft',
  notebook: 'industry',
  bike: 'industry',
  fan: 'industry'
};

test('where-from widget model classifies all 9 cards into 3 balanced groups and checks accurately', () => {
  assert.deepEqual(Array.from(model.cards()), Object.keys(RIGHT_MAP));
  assert.deepEqual(Array.from(model.groups()), ['agri', 'craft', 'industry']);
  for (const [card, grp] of Object.entries(RIGHT_MAP)) {
    assert.equal(model.groupOf(card), grp, card);
  }
  assert.equal(model.groupOf('unknown'), null);
  assert.deepEqual(JSON.parse(JSON.stringify(model.check({}))), { right: 0, total: 9, wrongIds: [] });
  assert.deepEqual(JSON.parse(JSON.stringify(model.check({ rice: 'agri', vase: 'industry' }))), { right: 1, total: 9, wrongIds: ['vase'] });
  assert.deepEqual(JSON.parse(JSON.stringify(model.check(RIGHT_MAP))), { right: 9, total: 9, wrongIds: [] });
});

test('explore tasks match model.TASKS and tick only when required groups are sorted right', () => {
  assert.deepEqual(Array.from(model.TASKS), ['sort-agri', 'sort-craft', 'sort-all']);
  assert.deepEqual(Array.from(explore.tasks, (t) => t.id), Array.from(model.TASKS));
  assert.ok(explore.tasks.every((t) => t.auto));
  assert.deepEqual(Array.from(model.tasksDone({})), []);
  assert.deepEqual(Array.from(model.tasksDone({ rice: 'agri', greens: 'agri', fish: 'agri' })), ['sort-agri']);
  assert.deepEqual(Array.from(model.tasksDone({ basket: 'craft', vase: 'craft', hat: 'craft' })), ['sort-craft']);
  assert.deepEqual(Array.from(model.tasksDone(RIGHT_MAP)), ['sort-agri', 'sort-craft', 'sort-all']);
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
  for (const q of questions) assert.ok(q.id.startsWith('s3lp-'), q.id);
  for (const c of review.cards) assert.ok(c.id.startsWith('s3lp-'), c.id);
});

test('answer keys, distinct wrong feedbacks, and option-length balance', () => {
  assert.equal(hook.options[hook.answer].text.vi, 'Nông nghiệp vì lúa trồng ngoài ruộng');
  const expected = {
    's3lp-c1': 'Trồng lúa, nuôi gà và nuôi cá ao',
    's3lp-c2': 'Thủ công dùng tay tỉ mỉ, công nghiệp dùng máy hàng loạt',
    's3lp-p1': 'Sai vì rau quả được trồng từ nông nghiệp',
    's3lp-p2': 'Đồ thủ công tinh xảo, bền đẹp, thân thiện môi trường',
    's3lp-p3': 'Nón lá, rổ tre đan và bình gốm nặn tay',
    's3lp-p4': 'Quạt điện, xe đạp và vở học sinh',
    's3lp-p5': 'Nước sông bị ô nhiễm, hại cá và cây trồng',
    's3lp-p6': 'Ăn hết phần cơm, giữ gìn sách vở đồ dùng',
    's3lp-a1': 'Nông nghiệp và thủ công',
    's3lp-a2': 'Giữ lại làm vở nháp hoặc ghi chép hè',
    's3lp-a3': 'Quan sát nhẹ nhàng, hỏi phép trước khi chạm',
    's3lp-a-connect': 'Hạt'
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

test('grade-3 word limits and SVG picture facts (3 production columns)', () => {
  for (const b of why.blocks) {
    if (b.type === 'chain') for (const it of b.items) assert.ok(words(it.text.vi) <= 14, it.text.vi);
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 20, b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, b.question.prompt.vi);
  }
  for (const k of summary.keyPoints) assert.ok(words(k.text.vi) <= 8, k.text.vi);
  const chains = why.blocks.filter((b) => b.type === 'chain');
  const colsSvg = chains[0].items[1].svg;
  assert.equal((colsSvg.match(/class="prod-col"/g) || []).length, 3);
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

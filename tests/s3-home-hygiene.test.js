'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 's3-home-hygiene';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/yard-clean'];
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
  bucket: 'overturn',
  tire: 'overturn',
  peel: 'organic',
  leaves: 'organic',
  bottle: 'recycle',
  wrapper: 'other'
};

test('yard-clean widget model maps all 6 items to correct actions and scores accurately', () => {
  assert.deepEqual(Array.from(model.items()), Object.keys(RIGHT_MAP));
  for (const [item, act] of Object.entries(RIGHT_MAP)) {
    assert.equal(model.rightAction(item), act, item);
  }
  assert.equal(model.rightAction('unknown'), null);
  assert.deepEqual(JSON.parse(JSON.stringify(model.score({}))), { right: 0, total: 6, wrongIds: [] });
  assert.deepEqual(JSON.parse(JSON.stringify(model.score({ bucket: 'overturn', peel: 'recycle' }))), { right: 1, total: 6, wrongIds: ['peel'] });
  assert.deepEqual(JSON.parse(JSON.stringify(model.score(RIGHT_MAP))), { right: 6, total: 6, wrongIds: [] });
});

test('explore tasks match model.TASKS and tick only when required items are handled right', () => {
  assert.deepEqual(Array.from(model.TASKS), ['clear-water', 'sort-organic', 'clean-all']);
  assert.deepEqual(Array.from(explore.tasks, (t) => t.id), Array.from(model.TASKS));
  assert.ok(explore.tasks.every((t) => t.auto));
  assert.deepEqual(Array.from(model.tasksDone({})), []);
  assert.deepEqual(Array.from(model.tasksDone({ bucket: 'overturn', tire: 'overturn' })), ['clear-water']);
  assert.deepEqual(Array.from(model.tasksDone({ peel: 'organic', leaves: 'organic' })), ['sort-organic']);
  assert.deepEqual(Array.from(model.tasksDone(RIGHT_MAP)), ['clear-water', 'sort-organic', 'clean-all']);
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
  for (const q of questions) assert.ok(q.id.startsWith('s3hh-'), q.id);
  for (const c of review.cards) assert.ok(c.id.startsWith('s3hh-'), c.id);
});

test('answer keys, distinct wrong feedbacks, and option-length balance', () => {
  assert.equal(hook.options[hook.answer].text.vi, 'Đổ hết nước rồi úp ngược xô');
  const expected = {
    's3hh-c1': 'Vật chứa nước đọng quanh nhà',
    's3hh-c2': 'Rửa tay sạch bằng xà phòng',
    's3hh-p1': 'Lăng quăng (bọ gậy)',
    's3hh-p2': 'Sai vì sân bẩn sinh ruồi muỗi bay vào nhà',
    's3hh-p3': 'Gây ô nhiễm và thu hút ruồi chuột',
    's3hh-p4': 'Chai nhựa rỗng đã đổ hết nước',
    's3hh-p5': 'Muỗi đẻ trứng, nở nhiều lăng quăng',
    's3hh-p6': 'Xả nước và rửa tay sau khi dùng',
    's3hh-a1': 'Đổ nước đi, cọ rửa đĩa và để khô',
    's3hh-a2': 'Vỏ cam hữu cơ, chai tái chế, hộp xốp rác khác',
    's3hh-a3': 'Báo người lớn gom bằng chổi, hót rác',
    's3hh-a-connect': 'Để vi khuẩn không theo thức ăn vào bụng'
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

test('grade-3 word limits and SVG picture facts (4 mosquito stages, 3 trash bins)', () => {
  for (const b of why.blocks) {
    if (b.type === 'chain') for (const it of b.items) assert.ok(words(it.text.vi) <= 14, it.text.vi);
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 20, b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, b.question.prompt.vi);
  }
  for (const k of summary.keyPoints) assert.ok(words(k.text.vi) <= 8, k.text.vi);
  const chains = why.blocks.filter((b) => b.type === 'chain');
  const cycleSvg = chains[0].items[1].svg;
  assert.equal((cycleSvg.match(/class="stage-node"/g) || []).length, 4);
  const binsSvg = chains[1].items[0].svg;
  assert.equal((binsSvg.match(/class="trash-bin"/g) || []).length, 3);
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

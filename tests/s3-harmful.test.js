'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 's3-harmful';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/shield'];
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

const EXPECTED = { sleep: 'good', water: 'good', readsport: 'good', games: 'bad', energy: 'bad', smoke: 'bad' };

test('the shield widget sorts six cards into the two baskets', () => {
  assert.deepEqual(Array.from(model.ITEMS, (it) => it.id).sort(), Object.keys(EXPECTED).sort());
  for (const [card, basket] of Object.entries(EXPECTED)) {
    assert.equal(model.basketOf(card), basket, card);
    assert.equal(model.check(card, basket), true, card);
    assert.equal(model.check(card, basket === 'good' ? 'bad' : 'good'), false, card);
    for (const b of [model.rightOf(card), model.hintOf(card)]) assert.ok(b.vi.trim() && b.en.trim() && !VI.test(b.en), card);
    assert.match(model.rightOf(card).vi, /^Đúng rồi\./, card);
  }
  assert.equal(model.check('beer', 'bad'), false);
  assert.equal(model.check('water', 'sky'), false);
  assert.equal(model.basketOf('beer'), null);
});

test('tasks tick only when their cards are in the right basket, and "all" needs all six', () => {
  assert.deepEqual(Array.from(model.TASKS), ['energy', 'games', 'sleep-water', 'all']);
  assert.deepEqual(Array.from(model.tasksDone({})), []);
  assert.deepEqual(Array.from(model.tasksDone({ energy: 'good' })), []);
  assert.deepEqual(Array.from(model.tasksDone({ energy: 'bad' })), ['energy']);
  assert.deepEqual(Array.from(model.tasksDone({ sleep: 'good' })), []);
  assert.deepEqual(Array.from(model.tasksDone({ sleep: 'good', water: 'good', games: 'bad' })), ['games', 'sleep-water']);
  assert.deepEqual(Array.from(model.tasksDone(EXPECTED)), ['energy', 'games', 'sleep-water', 'all']);
  const five = Object.assign({}, EXPECTED); delete five.smoke;
  assert.ok(!model.tasksDone(five).includes('all'));
  assert.deepEqual(Array.from(explore.tasks, (t) => t.id), Array.from(model.TASKS));
  assert.ok(explore.tasks.every((t) => t.auto));
});

test('lesson validates clean, with the prerequisite link and a connect question', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.deepEqual(Array.from(summary.links, (l) => l.lesson), ['s3-nervous']);
  assert.ok(questions.some((q) => q.kind === 'connect'));
  assert.equal(practice.questions.length, 8);   // 6 + two drag games
  assert.deepEqual(Array.from(practice.questions.slice(6), (q) => q.type), ['classify', 'order']);
  assert.equal(apply.questions.length, 4);   // 3 + the own-words question
  assert.equal(apply.questions[3].type, 'open');
  assert.equal(review.cards.length, 6);
});

test('answer keys match the draft', () => {
  assert.equal(hook.options[hook.answer].text.vi, 'Có hại, con nên tránh ra xa');
  const answers = {
    'c-drink': 'Nước lọc mát sạch',
    'c-stranger': 'Từ chối, đi xa và báo bố mẹ',
    'p-group': 'Rượu, bia, khói thuốc lá, ma tuý',
    'p-tuan-smoke': 'Sai, hít khói thuốc vẫn có hại',
    'p-worry': 'Thần kinh mệt, khó ngủ ngon',
    'p-activity': 'Chơi điện tử nhiều giờ liền không nghỉ',
    'p-beer-party': 'Sai, trẻ em không được uống bia',
    'p-energy-night': 'Khó ngủ và sáng mai mệt mỏi',
    'a-restaurant': 'Nói bố mẹ đổi sang bàn thoáng hơn',
    'a-tablet': 'Chơi ngắn đúng giờ rồi ra ngoài chơi',
    'a-worry-home': 'Kể bố mẹ nghe để cùng giải quyết'
  };
  const choice = questions.filter((q) => !['open', 'classify', 'order'].includes(q.type));   // games and the own-words question have no options
  assert.equal(choice.length, Object.keys(answers).length);
  for (const q of choice) {
    const correct = q.options.filter((o) => o.correct);
    assert.equal(correct.length, 1, q.id);
    assert.equal(correct[0].text.vi, answers[q.id], q.id);
    assert.doesNotMatch(correct[0].feedback.vi, /^Đúng rồi/, q.id); // app shows its own "Đúng rồi!" heading
    const fb = q.options.filter((o) => !o.correct).map((o) => o.feedback.vi);
    assert.equal(new Set(fb).size, fb.length, q.id + ' wrong options keep their own feedback');
  }
  assert.match(questions.find((q) => q.id === 'p-beer-party').options[2].feedback.en, /Both alcohol and beer/);
});

test('grade-3 word limits (chain 14, text 20, callout 32, check 22, key point 8)', () => {
  for (const b of why.blocks) {
    if (b.type === 'chain') for (const it of b.items) assert.ok(words(it.text.vi) <= 14, it.text.vi);
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 20, b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, b.question.prompt.vi);
  }
  for (const k of summary.keyPoints) assert.ok(words(k.text.vi) <= 8, k.text.vi);
  assert.ok(why.blocks.length <= 14);
});

test('chain picture 1 crosses out exactly three things and draws no needle', () => {
  const first = why.blocks.find((b) => b.type === 'chain').items[0];
  assert.equal((first.svg.match(/class="no-mark"/g) || []).length, 3);
  for (const [, e] of entries(lesson)) if (typeof e.svg === 'string') assert.doesNotMatch(e.svg + (e.alt ? e.alt.vi + e.alt.en : ''), /kim tiêm|needle|syringe/i);
});

test('the late-night clocks show 11 o\'clock', () => {
  const svgs = [...entries(lesson)].map(([, e]) => e.svg).filter((s) => typeof s === 'string' && s.includes('class="clock"'));
  assert.ok(svgs.length >= 2);
  const lateNight = why.blocks.filter((b) => b.type === 'chain')[0].items[2];
  assert.match(lateNight.svg, /data-time="11:00"/);
  assert.match(lateNight.svg, /11 giờ đêm/);
});

test('pictures: Vietnamese labels at least size 22, English has no Vietnamese letters', () => {
  for (const [trail, e] of entries(lesson)) {
    if (typeof e.en === 'string') assert.doesNotMatch(e.en, VI, trail + '.en');
    if (typeof e.svg !== 'string') continue;
    // 22 in a 400-wide frame; a 200×140 answer tile is drawn at half the scale, so the same rule there is 11 (real size: tests/e2e/fig-font.js)
    const vbw = +((e.svg.match(/viewBox="0 0 (\d+)/) || [])[1] || 400), min = Math.ceil(22 * vbw / 400);
    for (const [, size] of e.svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)) assert.ok(+size >= min, `${trail}: size ${size} < ${min}`);
    for (const [, label] of e.svg.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)) assert.doesNotMatch(label, VI, trail);
  }
});

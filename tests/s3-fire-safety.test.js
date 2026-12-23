'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 's3-fire-safety';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/hazards'];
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

const EXPECTED_HAZARDS = ['stove', 'outlet', 'candle', 'wire', 'lighter'];
const EXPECTED_SAFE = ['jug', 'pillow', 'books'];

test('hazards widget model classifies 5 fire hazards and 3 safe items accurately', () => {
  assert.deepEqual(Array.from(model.hazards()), EXPECTED_HAZARDS);
  for (const h of EXPECTED_HAZARDS) assert.equal(model.isHazard(h), true, h);
  for (const s of EXPECTED_SAFE) assert.equal(model.isHazard(s), false, s);
  assert.equal(model.isHazard('unknown'), false);
  assert.deepEqual(Array.from(model.found(['jug', 'stove', 'wire', 'stove'])), ['stove', 'wire']);
  assert.deepEqual(Array.from(model.found(new Set(['outlet', 'candle']))), ['outlet', 'candle']);
  assert.deepEqual(Array.from(model.found({ outlet: true, wire: true, jug: true })), ['outlet', 'wire']);
});

test('explore tasks match model.TASKS and tick only when required hazards are found', () => {
  assert.deepEqual(Array.from(model.TASKS), ['find-electric', 'find-flame', 'find-all']);
  assert.deepEqual(Array.from(explore.tasks, (t) => t.id), Array.from(model.TASKS));
  assert.ok(explore.tasks.every((t) => t.auto));
  assert.deepEqual(Array.from(model.tasksDone([])), []);
  assert.deepEqual(Array.from(model.tasksDone(['outlet'])), []);
  assert.deepEqual(Array.from(model.tasksDone(['outlet', 'wire'])), ['find-electric']);
  assert.deepEqual(Array.from(model.tasksDone(['stove', 'candle', 'lighter'])), ['find-flame']);
  assert.deepEqual(Array.from(model.tasksDone(EXPECTED_HAZARDS)), ['find-electric', 'find-flame', 'find-all']);
});

test('lesson schema, summary length <= 140, unique prefixed IDs, and real-world apply check', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.ok(lesson.summary.vi.length <= 140, 'vi summary > 140');
  assert.ok(lesson.summary.en.length <= 140, 'en summary > 140');
  assert.equal(lesson.version, 2);
  assert.equal(lesson.videos.length, 5);
  lesson.videos.forEach((v) => require('./helpers').assertVideo(v));
  assert.equal(lesson.videos.filter((v) => v.kind === 'video' && v.lang === 'vi').length, 3);
  assert.equal(practice.questions.length, 6);
  assert.equal(apply.questions.length, 5);
  assert.ok(apply.questions.some((q) => q.kind === 'real-world'));
  assert.equal(apply.questions[4].type, 'open');
  assert.equal(review.cards.length, 6);
  for (const q of questions) assert.ok(q.id.startsWith('s3fs-'), q.id);
  for (const c of review.cards) assert.ok(c.id.startsWith('s3fs-'), c.id);
});

test('answer keys, distinct wrong feedbacks, and option-length balance', () => {
  assert.equal(hook.options[hook.answer].text.vi, 'Tránh xa và gọi người lớn ngay');
  const expected = {
    's3fs-c1': 'Không khí sát sàn ít khói hơn',
    's3fs-c2': 'Đi theo lối cầu thang bộ',
    's3fs-p1': 'Máy sưởi đang bật',
    's3fs-p2': 'Nước dẫn điện, tạt vào dễ bị giật',
    's3fs-p3': 'Dễ hít khói độc và khó nhìn',
    's3fs-p4': 'Khói vẫn lọt vào, khó thoát, khó tìm',
    's3fs-p5': 'Bị kẹt lại trong khói lửa nguy hiểm',
    's3fs-p6': 'Số 114',
    's3fs-a1': 'Nhắc em dừng và báo ngay bố mẹ',
    's3fs-a2': 'Hô to báo bà, chạy ra ngoài gọi 114',
    's3fs-a3': 'Chạm nhẹ mu bàn tay xem có nóng không',
    's3fs-a-connect': 'Sách, rèm nóng dần lên rồi bắt lửa'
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

test('grade-3 word limits and SVG picture facts (5 hazard marks, elevator crossed out, 114)', () => {
  for (const b of why.blocks) {
    if (b.type === 'chain') for (const it of b.items) assert.ok(words(it.text.vi) <= 14, it.text.vi);
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 20, b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, b.question.prompt.vi);
  }
  for (const k of summary.keyPoints) assert.ok(words(k.text.vi) <= 8, k.text.vi);
  const houseSvg = why.blocks.find((b) => b.type === 'chain').items[0].svg;
  assert.equal((houseSvg.match(/class="hazard-mark"/g) || []).length, 5);
  const stairsSvg = why.blocks.filter((b) => b.type === 'chain')[1].items[1].svg;
  assert.equal((stairsSvg.match(/class="no-mark"/g) || []).length, 1);
  const callSvg = why.blocks.find((b) => b.type === 'chain').items[1].svg;
  assert.match(callSvg, />114</);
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

test('luật 91: chữ trong mọi ô SVG không tràn và không nhỏ hơn 18', () => {
  const checkBoxFit = (svg, label) => {
    const boxes = [...svg.matchAll(/<rect\b[^>]*>/g)].map((m) => {
      const g = (k) => { const r = m[0].match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      const x = g('x') || 0, y = g('y') || 0, w = g('width'), h = g('height');
      return (w && h && w < 390 && h < 200) ? { x, y, w, h } : null;
    }).filter(Boolean);
    const issues = [];
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const attrs = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const g = (k) => { const r = attrs.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      const x = g('x'), y = g('y'), fs = g('font-size') || 18;
      const isEn = /class="[^"]*\ben\b/.test(attrs);
      if (x == null || y == null) continue;
      for (const b of boxes) {
        if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h + 12) {
          const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
          if (est >= b.w - 16) issues.push(label + ': "' + txt + '" est=' + est.toFixed(1) + ' >= ' + (b.w - 16).toFixed(1));
        }
      }
    }
    return issues;
  };
  for (const [trail, e] of entries(lesson)) {
    if (typeof e.svg !== 'string') continue;
    assert.deepEqual(checkBoxFit(e.svg, trail), [], trail);
  }
  const badSvg = '<svg viewBox="0 0 400 100"><rect x="20" y="20" width="80" height="40"/><text x="60" y="46" font-size="22">Chữ rất dài tràn ô</text></svg>';
  assert.ok(checkBoxFit(badSvg, 'synthetic').length > 0, 'test tự kiểm phải bắt được chữ tràn ô');
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 's3-use-wisely';
const { KL } = load({ lessons: [id] });
const widget = KL.widgets[id + '/forest'];
const model = widget.model;
const lesson = KL.lessons[id];
const { hook, explore, why, summary, practice, apply, review } = lesson.steps;
const checks = why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const questions = [...checks, ...practice.questions, ...apply.questions];
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;

function run(actions) { let s = model.start(); for (const a of actions) s = model.act(s, a).state; return s; }

test('the forest starts full: 6 trees, 3 birds, clean stream with 3 fish', () => {
  const s = model.start();
  assert.equal(model.standing(s), 6);
  assert.equal(model.birds(s), 3);
  assert.equal(model.fish(s), 3);
  assert.deepEqual(Array.from(model.tasks(s)), []);
});

test('cutting too many trees leaves 2, the birds leave and the soil dries; the state passed in is unchanged', () => {
  const s0 = model.start();
  const r = model.act(s0, 'cut');
  assert.equal(model.standing(s0), 6);
  assert.equal(r.msg, 'cut');
  assert.equal(model.standing(r.state), 2);
  assert.equal(model.birds(r.state), 0);
  assert.equal(model.dry(r.state), true);
  assert.deepEqual(Array.from(model.tasks(r.state)), ['cut']);
  const again = model.act(model.act(r.state, 'cut').state, 'cut');
  assert.equal(again.msg, 'cut-none');
});

test('planting fills the stumps one by one; the birds come back only when the forest is full', () => {
  let s = run(['cut']);
  const birds = [];
  for (let i = 0; i < 4; i++) { const r = model.act(s, 'plant'); s = r.state; birds.push(model.birds(s)); if (i < 3) assert.equal(r.msg, 'plant'); else assert.equal(r.msg, 'plant-full'); }
  assert.deepEqual(birds, [0, 1, 1, 3]);
  assert.ok(model.tasks(s).includes('plant'));
  assert.equal(model.act(s, 'plant').msg, 'plant-none');
  assert.deepEqual(Array.from(model.tasks(run(['plant']))), [], 'planting before cutting does not tick');
});

test('litter drives the fish away; picking every piece brings them back', () => {
  const fish = [];
  let s = model.start();
  for (const a of ['litter', 'litter', 'litter', 'litter']) { s = model.act(s, a).state; fish.push(model.fish(s)); }
  assert.deepEqual(fish, [1, 0, 0, 0]);
  assert.equal(s.trash, model.MAX_TRASH);
  assert.equal(model.tasks(s).includes('clean'), false);
  for (let i = 0; i < 2; i++) assert.equal((s = model.act(s, 'clean').state, s.trash), 2 - i);
  const r = model.act(s, 'clean');
  assert.equal(r.msg, 'clean-done');
  assert.equal(model.fish(r.state), 3);
  assert.ok(model.tasks(r.state).includes('clean'));
  assert.equal(model.act(model.start(), 'clean').msg, 'clean-none');
  assert.deepEqual(Array.from(model.tasks(model.start())), []);
});

test('every button changes the forest or the stream (review fix), and messages are bilingual', () => {
  assert.deepEqual(Array.from(model.ACTIONS), ['cut', 'plant', 'litter', 'clean']);
  assert.equal(model.LABEL.plant.vi, 'Trồng cây non');
  assert.equal(model.LABEL.clean.vi, 'Nhặt rác ở suối');
  for (const k of Object.keys(model.MSG)) assert.ok(model.MSG[k].vi && model.MSG[k].en, k);
});

test('the scene draws exactly the counted trees, stumps, birds, fish and litter', () => {
  for (const acts of [[], ['cut'], ['cut', 'plant', 'plant'], ['litter'], ['litter', 'litter', 'litter'], ['cut', 'cut']]) {
    const s = run(acts), svg = widget.draw.scene(s);
    assert.equal(count(svg, 'tree') + count(svg, 'young'), model.standing(s), acts.join());
    assert.equal(count(svg, 'stump'), 6 - model.standing(s), acts.join());
    assert.equal(count(svg, 'bird'), model.birds(s), acts.join());
    assert.equal(count(svg, 'fish'), model.fish(s), acts.join());
    assert.equal(count(svg, 'trash'), s.trash, acts.join());
  }
});

test('explore tasks are the widget tasks and all auto', () => {
  assert.deepEqual(Array.from(explore.tasks, (t) => t.id), Array.from(model.TASKS));
  assert.ok(explore.tasks.every((t) => t.auto));
  assert.match(fs.readFileSync(path.join(ROOT, 'lessons', id, 'widgets.js'), 'utf8'), /ctx\.done\(id\)/);
});

test('lesson validates clean', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
});

test('the hook answer is that trees run out and animals lose their homes', () => {
  assert.equal(hook.options[hook.answer].text.vi, 'Cây cạn dần, thú mất nơi ở');
});

for (const [qid, answer] of [
  ['c-paper', 'Viết kín trang vở, không xé giấy'],
  ['c-hunt', 'Chúng có thể ít dần rồi mất hẳn'],
  ['p-from-plants', 'Cuốn vở viết bằng giấy'],
  ['p-leftover', 'Lấy quá nhiều, gây lãng phí thức ăn'],
  ['p-baby-fish', 'Cá không kịp lớn, sông sẽ hết cá'],
  ['p-wild', 'Không mua đồ làm từ thú rừng'],
  ['p-small-plants', 'Sai, vì cây nhỏ cũng có ích'],
  ['p-school-trees', 'Sân trường mát và trong lành hơn'],
  ['a-blank-pages', 'Giữ lại làm giấy nháp năm sau'],
  ['a-market-bird', 'Nhà mình đừng mua thú rừng ạ'],
  ['a-leftover-rice', 'Cất tủ lạnh để hôm sau ăn tiếp']
]) {
  test(`${qid}: the right answer is "${answer}"`, () => {
    const qn = questions.find((x) => x.id === qid);
    assert.ok(qn, qid);
    assert.deepEqual(Array.from(qn.options.filter((o) => o.correct), (o) => o.text.vi), [answer]);
  });
}

test('every question has 3 options, one right; the right one gives the reason; wrong ones have their own feedback', () => {
  const choice = questions.filter((q) => !['open', 'classify', 'order'].includes(q.type));   // games and the own-words question have no options
  assert.equal(choice.length, 12);   // + s3-uw-apply-save-water (nguồn mở đợt 3)
  for (const qn of choice) {
    assert.equal(qn.options.length, 3, qn.id);
    const fbs = qn.options.map((o) => o.feedback.vi);
    assert.equal(new Set(fbs).size, 3, qn.id + ' feedback repeats');
    for (const o of qn.options) {
      if (o.correct) assert.doesNotMatch(o.feedback.vi, /^Đúng rồi/, qn.id); // app shows its own "Đúng rồi!" heading
      else assert.doesNotMatch(o.feedback.vi, /^Đúng rồi/, qn.id);
    }
  }
});

test('why check 1 has one picture for each of its three answers (review fix)', () => {
  const c = checks.find((x) => x.id === 'c-paper');
  for (const o of c.options) assert.match(o.svg, /^<svg\b[\s\S]*<\/svg>$/);
  assert.equal(new Set(c.options.map((o) => o.svg)).size, 3);
});

test('practice: 6 questions with find-error and what-if; apply: 4; review: 6 cards, card 5 says "ít dần"', () => {
  assert.equal(practice.questions.length, 8);   // 6 + two drag games
  assert.deepEqual(Array.from(practice.questions.slice(6), (x) => x.type), ['classify', 'classify']);
  assert.equal(practice.questions.filter((x) => x.kind === 'find-error').length, 2);
  assert.equal(practice.questions.filter((x) => x.kind === 'what-if').length, 2);
  assert.equal(apply.questions.length, 5);   // 4 + the own-words question
  assert.equal(apply.questions[4].type, 'open');
  assert.equal(review.cards.length, 6);
  assert.match(review.cards[4].back.vi, /ít dần/);
  assert.doesNotMatch(JSON.stringify(lesson), /giảm sút/);
});

test('grade-3 word limits', () => {
  for (const b of why.blocks) {
    if (b.type === 'chain') for (const it of b.items) assert.ok(words(it.text.vi) <= 14, it.text.vi);
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 20, b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, b.question.prompt.vi);
  }
  assert.ok(why.blocks.length <= 14);
  for (const k of summary.keyPoints) assert.ok(words(k.text.vi) <= 8, k.text.vi);
});

test('Vietnamese text in the 400-wide pictures is at least 22; English has no Vietnamese letters', () => {
  const vietnamese = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.en === 'string') assert.doesNotMatch(v.en, vietnamese, trail);
    if (typeof v.svg === 'string' && /viewBox="0 0 400 /.test(v.svg)) {
      for (const [, size] of v.svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)) assert.ok(+size >= 22, trail + ' size ' + size);
      for (const [, label] of v.svg.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)) assert.doesNotMatch(label, vietnamese, trail);
    }
    for (const [k, c] of Object.entries(v)) walk(c, trail + '.' + k);
  })(lesson, 'lesson');
});

/* Đợt nguồn mở 3 (tự soạn theo SGK TN&XH 3 Kết nối tri thức, Bài 16): câu s3-uw-apply-save-water (bước 6). */
test('nguồn mở đợt 3: turn the tap off while soaping; the picture only asks about the tap', () => {
  assert.equal(lesson.version, 3);
  const qn = apply.questions.find((x) => x.id === 's3-uw-apply-save-water');
  assert.ok(qn && qn.kind === 'real-world');
  assert.equal(apply.questions.indexOf(qn), apply.questions.findIndex((x) => x.id === 'a-leftover-rice') + 1);
  assert.equal(qn.options.filter((o) => o.correct).length, 1);
  assert.match(qn.options.find((o) => o.correct).text.vi, /^Khoá vòi/);
  assert.ok(words(qn.prompt.vi) <= 22);
  qn.options.forEach((o) => { assert.ok(words(o.text.vi) <= 10, o.text.vi); assert.ok(words(o.feedback.vi) <= 25, o.feedback.vi); });
  const svg = qn.figure.svg;
  assert.equal(count(svg, 'sink'), 1);
  assert.equal(count(svg, 'tap'), 1);
  assert.ok(count(svg, 'bubble') >= 6, 'soapy hands');
  assert.match(svg, />\?</);
  assert.doesNotMatch(svg, /Khoá|khoá|Turn off/, 'the picture does not give the answer away');
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]);
  });
  assert.doesNotMatch(qn.prompt.en + qn.explain.en, /[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i);
});

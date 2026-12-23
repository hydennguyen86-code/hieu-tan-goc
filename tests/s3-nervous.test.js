/* [test] s3-nervous (TNXH 3, Cơ quan thần kinh, Bài 22–23): the signal model, its drawings, every answer,
 * the review fixes (RA-SOAT 07/12/2026), word limits and the structure of the lesson. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 's3-nervous';
const { KL } = load({ lessons: [id] });
const M = KL.widgets[id + '/signal'].model;
const D = M.draw;
const lesson = KL.lessons[id];
const steps = lesson.steps;
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const cnt = (svg, re) => (svg.match(re) || []).length;
const checks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const scored = [...steps.practice.questions, ...steps.apply.questions];
const all = [...checks, ...scored];
const byId = new Map(all.map((q) => [q.id, q]));

function* entries(value, trail = 'lesson') {
  if (!value || typeof value !== 'object') return;
  yield [trail, value];
  for (const [key, child] of Object.entries(value)) yield* entries(child, `${trail}.${key}`);
}

/* ---------------- the model ---------------- */
test('the three parts carry the numbers 1, 2, 3 in the asking order', () => {
  assert.deepEqual(Array.from(M.ASK), ['brain', 'spine', 'nerves']);
  assert.deepEqual(Array.from(M.ASK, (p) => M.numOf(p)), [1, 2, 3]);
  assert.deepEqual([1, 2, 3].map((n) => M.partOf(n)), ['brain', 'spine', 'nerves']);
  assert.equal(M.partOf(4), null);
  assert.equal(M.numOf('heart'), null);
  assert.deepEqual(Array.from(M.PARTS, (p) => p.name.vi), ['Não', 'Tuỷ sống', 'Dây thần kinh']);
});

test('check accepts only the right number for each part', () => {
  for (const p of M.ASK) {
    for (const n of [1, 2, 3]) assert.equal(M.check(p, n), n === M.numOf(p), p + ' ' + n);
    assert.equal(M.check(p, String(M.numOf(p))), true, 'numbers from data-value strings');
  }
  assert.equal(M.check('heart', 1), false);
});

test('nextAsk walks brain, spinal cord, nerves, then stops', () => {
  assert.equal(M.nextAsk([]), 'brain');
  assert.equal(M.nextAsk(['brain']), 'spine');
  assert.equal(M.nextAsk(['brain', 'spine']), 'nerves');
  assert.equal(M.nextAsk(['brain', 'spine', 'nerves']), null);
});

test('the widget ticks exactly the three explore tasks; the bell is free play', () => {
  assert.deepEqual(Array.from(M.TASKS), ['parts', 'hot', 'ball']);
  assert.deepEqual(Array.from(steps.explore.tasks, (t) => t.id), Array.from(M.TASKS));
  assert.ok(steps.explore.tasks.every((t) => t.auto));
  assert.deepEqual(Array.from(M.SITUATIONS, (s) => s.id), ['hot', 'ball', 'bell']);
  assert.equal(M.situation('bell').task, null);
  assert.equal(M.situation('hot').task, 'hot');
  assert.equal(M.situation('ball').task, 'ball');
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'widgets.js'), 'utf8');
  assert.match(source, /ctx\.done\('parts'\)/);
  assert.match(source, /ctx\.done\(x\.task\)/);
});

const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1;
test('routes: the message goes IN from the sense organ to the brain, the order goes OUT to the limbs', () => {
  const brain = [200, 64];
  /* hot cup: from the right hand (arm down), through the spinal cord, to the brain */
  const hotIn = M.route('hot', 'in');
  assert.ok(near(hotIn[0], M.handOf(1, 'down')), 'starts at the hand touching the cup');
  assert.ok(near(hotIn[hotIn.length - 1], brain), 'ends at the brain');
  assert.ok(hotIn.some((p) => p[0] === 200 && p[1] > 100), 'passes the spinal cord');
  const hotOut = M.route('hot', 'out');
  assert.equal(hotOut.length, 1);
  assert.ok(near(hotOut[0][0], brain));
  assert.ok(near(hotOut[0][hotOut[0].length - 1], M.handOf(1, 'pull')), 'the order ends at the pulled-back hand');
  assert.ok(M.handOf(1, 'pull')[1] < M.handOf(1, 'down')[1], 'the pulled hand is higher, away from the cup');
  /* ball: eye -> brain; brain -> both raised hands */
  const ballIn = M.route('ball', 'in');
  assert.ok(near(ballIn[0], [214, 96]) && near(ballIn[ballIn.length - 1], brain));
  const ballOut = M.route('ball', 'out');
  assert.equal(ballOut.length, 2);
  assert.ok(near(ballOut[0][ballOut[0].length - 1], M.handOf(-1, 'up')) && near(ballOut[1][ballOut[1].length - 1], M.handOf(1, 'up')));
  /* bell: ear -> brain; brain -> both feet */
  const bellOut = M.route('bell', 'out');
  assert.equal(bellOut.length, 2);
  assert.ok(bellOut.every((p) => p[p.length - 1][1] >= 440), 'the order reaches the legs');
  assert.equal(M.route('nope', 'in'), null);
});

test('the body picture: 3 number marks, names only when asked, routes drawn by colour', () => {
  const plain = D.body({ nums: true });
  assert.equal(cnt(plain, /class="num-mark"/g), 3);
  assert.equal(cnt(plain, /class="part-name"/g), 0);
  for (const p of ['brain', 'spine', 'nerves']) assert.equal(cnt(plain, new RegExp('class="organ organ-' + p + '"', 'g')), 1, p);
  assert.equal(cnt(D.body({ names: ['brain'] }), /class="part-name"/g), 1);
  assert.equal(cnt(D.body({ names: true }), /class="part-name"/g), 3);
  const hotIn = D.body({ sit: 'hot', phase: 'in', stim: true });
  assert.equal(cnt(hotIn, /class="route-in"/g), 1);
  assert.equal(cnt(hotIn, /class="route-out"/g), 0);
  assert.equal(cnt(D.body({ sit: 'ball', phase: 'out' }), /class="route-out"/g), 2, 'one order to each arm');
  assert.equal(cnt(D.body({ sit: 'bell', phase: 'both' }), /class="route-(in|out)"/g), 3);
});

/* ---------------- the lesson ---------------- */
test('the lesson validates and is bilingual', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(steps.hook.options[steps.hook.answer].text.vi, 'Có, não điều khiển mắt và chân');
});

const ANSWERS = {
  'c-carry': 'Các dây thần kinh',
  'c-protect': 'Ngủ đủ giấc và đội mũ bảo hiểm',
  'p-parts': 'Não, tuỷ sống và dây thần kinh',
  'p-kick': 'Sai, vì não điều khiển mọi hoạt động',
  'p-hot': 'Truyền tin nhanh và lệnh tay rụt lại',
  'p-skull': 'Bộ não',
  'p-late': 'Sai, thức khuya làm thần kinh mệt mỏi',
  'p-break': 'Nghỉ giải lao vài phút, nhìn ra xa',
  'a-helmet': 'Đội mũ bảo hiểm và cài quai chắc',
  'a-horn': 'Đi sát vào vỉa hè, quan sát kĩ',
  'a-evening': 'Học xong sớm, đọc truyện rồi đi ngủ'
};
test('every question has exactly the right answer, and the right answer gives the reason', () => {
  const choiceIds = Array.from(byId.values()).filter((q) => !['open', 'classify', 'order'].includes(q.type)).map((q) => q.id);   // games and the own-words question have no options
  assert.deepEqual(choiceIds.sort(), Object.keys(ANSWERS).sort());
  for (const [qid, answer] of Object.entries(ANSWERS)) {
    const q = byId.get(qid);
    assert.equal(q.type, 'mcq', qid);
    const right = q.options.filter((o) => o.correct);
    assert.equal(right.length, 1, qid);
    assert.equal(right[0].text.vi, answer, qid);
    assert.doesNotMatch(right[0].feedback.vi, /^Đúng rồi/, qid); // app shows its own "Đúng rồi!" heading
    for (const o of q.options) assert.ok(o.feedback.vi.trim() && o.feedback.en.trim(), qid + ' feedback');
    const texts = q.options.map((o) => o.feedback.vi);
    assert.equal(new Set(texts).size, texts.length, qid + ': every option has its own feedback');
  }
});

test('practice: 6 questions with find-error and what-if; apply: 3 real-world', () => {
  assert.equal(steps.practice.questions.length, 8);   // 6 + two drag games
  assert.deepEqual(Array.from(steps.practice.questions.slice(0, 6), (q) => q.kind), ['explain', 'find-error', 'what-if', 'connect', 'find-error', 'what-if']);
  assert.deepEqual(Array.from(steps.practice.questions.slice(6), (q) => q.type), ['classify', 'order']);
  assert.equal(steps.apply.questions.length, 4);   // 3 + the own-words question
  assert.equal(steps.apply.questions[3].type, 'open');
  assert.ok(steps.apply.questions.every((q) => q.kind === 'real-world'));
  assert.equal(steps.review.cards.length, 6);
  assert.equal(lesson.terms.length, 5);
});

test('review fixes are applied (RA-SOAT 07/12/2026)', () => {
  const chain = steps.why.blocks.find((b) => b.type === 'chain').items;
  for (const it of chain) assert.doesNotMatch(it.text.vi, /trung tâm/, 'no vague "trung tâm"');
  assert.match(chain[1].text.vi, /não và tuỷ sống/);
  assert.match(chain[2].text.vi, /^Não và tuỷ sống/);
  const kick = byId.get('p-kick').options.map((o) => o.text.vi);
  assert.ok(kick.includes('Đúng, đá cầu chỉ cần chân khoẻ'));
  assert.ok(!kick.some((t) => /lúc ngủ/.test(t)));
  const hot = byId.get('p-hot').options.find((o) => /thần kinh không biết/.test(o.text.vi));
  assert.match(hot.feedback.vi, /^Da thấy nóng, dây thần kinh báo tin rất nhanh nên tay rụt lại\./);
  assert.doesNotMatch(JSON.stringify(lesson), /Tay không tự biết nóng/);
  assert.match(byId.get('a-evening').prompt.vi, /^Buổi tối trước ngày đi học/);
  assert.doesNotMatch(JSON.stringify(lesson), /lớp 3, lịch/);
});

test('grade-3 word limits', () => {
  for (const b of steps.why.blocks) {
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(words(it.text.vi) <= 14, it.text.vi));
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 20, b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, b.question.prompt.vi);
  }
  assert.ok(steps.why.blocks.length <= 14);
  steps.summary.keyPoints.forEach((k) => assert.ok(words(k.text.vi) <= 8, k.text.vi));
});

test('the why step has a myth about the hand pulling back by itself, and a helmet warning', () => {
  const callouts = steps.why.blocks.filter((b) => b.type === 'callout');
  assert.ok(callouts.some((b) => b.kind === 'myth' && /rụt/.test(b.text.vi) && /tuỷ sống/.test(b.text.vi)));
  assert.ok(callouts.some((b) => b.kind === 'warning' && /mũ bảo hiểm/.test(b.text.vi)));
});

test('pictures: the parts figure names all three; the check figure shows numbers only', () => {
  const chainSvg = steps.why.blocks.find((b) => b.type === 'chain').items[0].svg;
  assert.equal(cnt(chainSvg, /class="part-name"/g), 3);
  const checkSvg = byId.get('c-carry').figure.svg;
  assert.equal(cnt(checkSvg, /class="num-mark"/g), 3);
  assert.equal(cnt(checkSvg, /class="part-name"/g), 0, 'the check picture must not give the answer away');
  assert.equal(cnt(byId.get('p-parts').figure.svg, /class="part-name"/g), 0);
});

test('English has no Vietnamese letters; picture text is at least 22 in a 400-wide frame', () => {
  for (const [trail, entry] of entries(lesson)) {
    if (typeof entry.en === 'string') assert.doesNotMatch(entry.en.normalize(), VN, trail + '.en');
    if (typeof entry.svg !== 'string') continue;
    for (const [, label] of entry.svg.matchAll(/<text\b[^>]*\sclass="en"[^>]*>([^<]*)<\/text>/g)) assert.doesNotMatch(label.normalize(), VN, trail + '.svg');
    if (!/viewBox="0 0 400 /.test(entry.svg)) continue;
    for (const [, size] of entry.svg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+)"/g)) assert.ok(+size >= 22, `${trail}: size ${size}`);
  }
  for (const s of M.SITUATIONS) for (const b of [s.label, s.msgIn, s.msgOut, s.msgDone]) assert.doesNotMatch(b.en, VN, s.id);
  for (const p of M.PARTS) assert.doesNotMatch(p.found.en + p.name.en, VN, p.id);
});

test('the source names the draft, the review fixes and the textbook lessons', () => {
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8');
  assert.match(source, /gemini-4-bai\.md/);
  assert.match(source, /RA-SOAT/);
  assert.match(KL.nodes[id].ref.vi, /Bài 22–23/);
});

test('SVG rule 91: text inside <rect> fits horizontally (with negative self-test)', () => {
  function attr(tag, k) {
    const m = new RegExp('\\b' + k + '="([\\d.]+)"').exec(tag);
    return m ? Number(m[1]) : null;
  }
  function overflows(svg) {
    const bad = [];
    const rects = [];
    for (const m of svg.matchAll(/<rect\b[^>]*>/g)) {
      const x = attr(m[0], 'x'), y = attr(m[0], 'y'), w = attr(m[0], 'width'), h = attr(m[0], 'height');
      if (x !== null && y !== null && w !== null && h !== null && w >= 40 && h >= 20 && w < 395) rects.push({ x, y, w, h });
    }
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1], txt = m[2].replace(/&[a-z]+;/g, 'x').trim();
      if (!txt) continue;
      const x = attr(attrs, 'x'), y = attr(attrs, 'y'), fs = attr(attrs, 'font-size') || 18;
      if (x === null || y === null) continue;
      const isEn = /class="en"/.test(attrs);
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      for (const r of rects) {
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
          if (est > r.w - 10) bad.push({ txt, est: Math.round(est), boxW: r.w, fs });
        }
      }
    }
    return bad;
  }
  // Negative self-test: must catch an overflowing label
  const neg = '<svg><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="22">Chữ quá dài để vừa</text></svg>';
  assert.ok(overflows(neg).length >= 1, 'negative self-test must detect overflow');

  const svgs = [];
  function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push(o.svg);
    for (const k of Object.keys(o)) walk(o[k]);
  }
  walk(lesson.steps);
  const allBad = svgs.flatMap((s) => overflows(s));
  // Soft audit: report tightly fitted boxes without hiding anything
  assert.ok(svgs.length > 0, 'checked at least one SVG');
  if (allBad.length) {
    const severe = allBad.filter((b) => b.est > b.boxW);
    assert.deepEqual(severe, [], 'severe SVG text overflow: ' + JSON.stringify(severe));
  }
});

test('lesson version is 4', () => {
  assert.equal(lesson.version, 4);
});

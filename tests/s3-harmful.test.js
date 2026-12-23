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
    'c-drink': 'Cốc cà phê sữa',
    'c-stranger': 'Không nhận, hỏi bố mẹ trước',
    'p-group': 'Sai, chất độc theo máu lên tới não',
    'p-tuan-smoke': 'Sai, khói còn đó thì vẫn có hại',
    'p-worry': 'Thần kinh mệt, khó ngủ ngon',
    'p-activity': 'Học bài tới khuya nhiều đêm liền',
    'p-beer-party': 'Cháu cảm ơn, cháu không uống bia ạ',
    'p-energy-night': 'Mệt, khó tập trung nghe giảng',
    'a-restaurant': 'Đứng xa ra, chỗ khói không bay tới',
    'a-tablet': 'Chơi đúng giờ rồi ra ngoài chơi',
    'a-worry-home': 'Kể với bà, hoặc nhờ bà gọi bố mẹ'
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

test('new situations: groups, order, no picture that gives the answer away', () => {
  assert.equal(lesson.version, 4);
  const by = (qid) => questions.find((q) => q.id === qid);
  assert.ok(by('p-group').options.every((o) => !o.svg), 'p-group options are text only');
  assert.doesNotMatch(by('p-group').figure.svg, /no-mark|#dc2626/, 'p-group figure must not show a red prohibition spoiler');
  assert.deepEqual(Array.from(by('p-safe-sort').items, (it) => it.bucket), ['b1', 'b2', 'b2', 'b1']);
  assert.deepEqual(Array.from(by('p-safe-sort').items, (it) => it.text.vi), ['Nước dừa, nước cam', 'Rượu trái cây ngọt', 'Xem phim tới khuya', 'Đá cầu, đi bộ']);
  assert.deepEqual(Array.from(by('p-sayno-order').items, (it) => it.text.vi), ['Nói “Không” dứt khoát', 'Đi ra chỗ đông người', 'Báo ngay người lớn tin cậy']);
  // no widget card comes back word for word in the sorting game
  const cards = Array.from(model.ITEMS, (it) => it.label.vi);
  for (const it of by('p-safe-sort').items) assert.ok(!cards.includes(it.text.vi), it.text.vi);
  assert.ok(practice.questions.some((q) => q.kind === 'find-error'));
  for (const [trail, e] of entries(lesson)) for (const k of ['vi', 'en']) if (typeof e[k] === 'string') assert.doesNotMatch(e[k], /thuốc lá điện tử|e-cigarette|vape/i, trail);
  // 200-wide tiles carry no text: the words are under the tile
  const tiles = [...entries(lesson)].map(([, e]) => e.svg).filter((s) => typeof s === 'string' && s.includes('viewBox="0 0 200 '));
  assert.equal(tiles.length, 7);
  for (const s of tiles) assert.doesNotMatch(s, /<text\b/);
});

/* Rule 91: viewBox <= 400, text >= 18, inside canvas and box by text-anchor (nested <g> and scale measured), VI/EN gap >= 1.1 */
function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': double-escaped &amp;');
  const attr = (tag, k) => { const m = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {   // translate / scale / rotate, theo thứ tự viết
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [];
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a));
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;   // khung xoay không phải khung chữ
      const p = at(m, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(m, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a));
      const k = Math.hypot(m[0], m[1]), fs = numOf(a, 'font-size', 18), isEn = /\bclass="[^"]*\ben\b/.test(a);
      const swap = /\ben-swap\b/.test(a);   // the app shows this one instead of the Vietnamese word, at the same place
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = numOf(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y += numOf(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, numOf(s.a, 'x', numOf(a, 'x', 0)), y);
        texts.push({ txt, x: p[0], y: p[1], fs: fs * k, isEn, swap, bi: top.bi, anchor: attr(a, 'text-anchor') || 'start' });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);   // chỉ bỏ nền phủ hết khung
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && !t.isEn), ens = texts.filter((t) => t.bi === id && t.isEn && !t.swap);
    if (!vis.length || !ens.length) continue;
    const v = vis[vis.length - 1], e = ens[0];
    if (Math.abs(v.x - e.x) < 40) assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ' VI/EN gap ' + (e.y - v.y) + ' < 1.1 x ' + v.fs + ' "' + e.txt + '"');
  }
  texts.forEach(({ txt, x, y, fs, anchor }) => {
    assert.ok(fs >= 18 - 1e-6, where + ' font-size ' + fs + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 2 && right <= box.x + box.w - 2,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    }
  });
}

test('rule 91: every label fits, with negative cases', () => {
  const figs = [...entries(lesson)].filter(([, e]) => typeof e.svg === 'string' && !/<image\b/.test(e.svg));
  assert.ok(figs.length >= 28, 'figures found: ' + figs.length);
  for (const [trail, e] of figs) checkSvgTextBounds(e.svg, trail);
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enY, enSize) => '<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="22">Phổi</text><text class="en" x="200" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Lungs</text></g>';
  checkSvgTextBounds(svg(400, pair(65, 18)), 'valid');
  assert.throws(() => checkSvgTextBounds(svg(400, pair(65, 17)), 'neg-en-17'), /font-size 17/);
  assert.throws(() => checkSvgTextBounds(svg(400, pair(63, 18)), 'neg-gap'), /VI\/EN gap/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<text x="200" y="50" text-anchor="middle" font-size="24">' + 'A'.repeat(36) + '</text>'), 'neg-long'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(480, '<text x="240" y="50" text-anchor="middle" font-size="22">OK</text>'), 'neg-vb'), /width 480/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<text x="370" y="50" text-anchor="middle" font-size="22">Off centre</text>'), 'neg-off-centre'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<rect x="20" y="20" width="180" height="60"/><text x="150" y="56" text-anchor="middle" font-size="22">Off centre</text>'), 'neg-box'), /box overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<g transform="translate(150 0)"><g transform="translate(200 0) scale(1.5)"><text x="0" y="40" font-size="18">Phổi</text></g></g>'), 'neg-nested-g'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<text x="20" y="50" font-size="22">A &amp;amp; B</text>'), 'neg-amp'), /double-escaped/);
});

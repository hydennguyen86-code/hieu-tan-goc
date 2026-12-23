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
  assert.equal(lesson.version, 2);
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
    's3lp-c1': 'Nuôi ong lấy mật, trồng rừng lấy gỗ',
    's3lp-c2': 'Bát B, vì máy làm ra các bát giống nhau',
    's3lp-p1': 'Nhà máy đã nấu chín và đóng hộp cá',
    's3lp-p2': 'Đồ thủ công tinh xảo, bền đẹp, thân thiện môi trường',
    's3lp-p3': 'Chiếu cói dệt tay, khăn thêu và tượng gỗ',
    's3lp-p4': 'Bóng đèn điện, hộp sữa giấy và dép nhựa',
    's3lp-p5': 'Nước sông bị ô nhiễm, hại cá và cây trồng',
    's3lp-p6': 'Ăn được, đừng phí công người trồng',
    's3lp-a1': 'Nông nghiệp và thủ công',
    's3lp-a2': 'Nhờ người lớn buộc lại để dùng tiếp',
    's3lp-a3': 'Quan sát nhẹ nhàng, hỏi phép trước khi chạm',
    's3lp-a-connect': 'Nông nghiệp, rồi công nghiệp'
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

/* Rule 91: measures every label with its nested <g transform>, <tspan> lines and text-anchor, against the canvas and its own box (8 px). */
function checkSvgTextBounds(svg, where) {
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': double-escaped &');
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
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
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = numOf(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y += numOf(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, numOf(s.a, 'x', numOf(a, 'x', 0)), y);
        texts.push({ txt, x: p[0], y: p[1], fs: fs * k, isEn, bi: top.bi, anchor: attr(a, 'text-anchor') || 'start' });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);   // chỉ bỏ nền phủ hết khung
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && !t.isEn), ens = texts.filter((t) => t.bi === id && t.isEn);
    if (!vis.length || !ens.length) continue;
    const v = vis[vis.length - 1], e = ens[0];
    if (Math.abs(v.x - e.x) < 40) assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ' VI/EN gap ' + (e.y - v.y) + ' < 1.1 x ' + v.fs + ' "' + e.txt + '"');
  }
  texts.forEach(({ txt, x, y, fs, isEn, anchor }) => {
    const least = isEn ? 18 : 22;
    assert.ok(fs >= least - 1e-6, where + ' font-size ' + fs + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 8 && right <= W - 8, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 8 && right <= box.x + box.w - 8,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    }
  });
}

test('Rule 91 SVG: width <= 400, VI >= 22, EN >= 18, labels 8 px inside canvas and box, VI/EN gap >= 1.1, hook hides answer (+ negative cases)', () => {
  assert.doesNotMatch(hook.figure.svg, /Ruộng đồng|Rice field/, 'hook figure must not spoil the answer');
  let figures = 0;
  for (const [trail, e] of entries(lesson)) if (typeof e.svg === 'string') { figures++; checkSvgTextBounds(e.svg, trail); }
  assert.ok(figures >= 10, 'figures found: ' + figures);
  const svg = (inner, w = 400) => `<svg viewBox="0 0 ${w} 120">${inner}</svg>`;
  const txt = (x, s, size = 22, more = '') => `<text x="${x}" y="56" text-anchor="middle" font-size="${size}"${more}>${s}</text>`;
  const pair = (dy, en = 18) => '<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="22">Nông</text>' +
    `<text class="en" x="200" y="${40 + dy}" text-anchor="middle" font-size="${en}">Farm</text></g>`;
  checkSvgTextBounds(svg('<rect x="100" y="20" width="200" height="70"/>' + pair(25)), 'pos');
  assert.throws(() => checkSvgTextBounds(svg(txt(200, 'A'.repeat(36))), 'neg-long'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(txt(240, 'OK'), 480), 'neg-w'), /width 480/);
  assert.throws(() => checkSvgTextBounds(svg('<rect x="20" y="20" width="180" height="60"/>' + txt(150, 'Lệch mép phải')), 'neg-offcentre'), /box overflow/);
  assert.throws(() => checkSvgTextBounds(svg('<g transform="translate(150 0)"><g transform="translate(200 0) scale(1)">' + txt(10, 'Áo len') + '</g></g>'), 'neg-g'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg('<g transform="scale(0.8)">' + txt(200, 'Áo len') + '</g>'), 'neg-scale'), /font-size/);
  assert.throws(() => checkSvgTextBounds(svg(pair(25, 17)), 'neg-en-17'), /font-size 17/);
  assert.throws(() => checkSvgTextBounds(svg(pair(23)), 'neg-gap'), /gap/);
  assert.throws(() => checkSvgTextBounds(svg(txt(200, 'A &amp;amp; B')), 'neg-amp'), /double-escaped/);
});

test('wool figure: a four-legged sheep, two question marks, and no group name', () => {
  const svg = apply.questions.find((q) => q.id === 's3lp-a-connect').figure.svg;
  assert.equal((svg.match(/class="leg"/g) || []).length, 4);
  assert.equal((svg.match(/>\?</g) || []).length, 2);
  assert.doesNotMatch(svg, /nghiệp|Thủ|Nhà máy|Farm|craft|Industry|Factory/i);
});

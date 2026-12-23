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
  ['c-hunt', 'Có hại, vì hươu con khó sống sót'],
  ['p-from-plants', 'Chiếc khăn mặt bằng vải'],
  ['p-leftover', 'Lấy quá nhiều, gây lãng phí thức ăn'],
  ['p-baby-fish', 'Cá không kịp lớn, sông sẽ hết cá'],
  ['p-wild', 'Ngắm thú rừng từ xa, không bắt'],
  ['p-small-plants', 'Sai, vì cây nhỏ cũng có ích'],
  ['p-school-trees', 'Sân trường mát và trong lành hơn'],
  ['a-blank-pages', 'Giữ lại làm giấy nháp năm sau'],
  ['a-market-bird', 'Bán được chim, họ lại bắt thêm'],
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
  assert.equal(lesson.version, 5);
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

test('hình đề không lộ đáp án: mở bài, cơm thừa, quả bông, rau sắp héo, chim ở chợ', () => {
  assert.doesNotMatch(hook.figure.svg, /class="stump"/, 'hook must not spoil deforested stumps');
  const by = (id) => questions.find((x) => x.id === id);
  assert.doesNotMatch(by('a-leftover-rice').figure.alt.vi, /tủ lạnh/i, 'a-leftover-rice figure must not spoil fridge');
  assert.doesNotMatch(by('p-from-plants').figure.svg + by('p-from-plants').figure.alt.vi, /vải|khăn|dệt|cloth|towel|wov/i);
  const own = by('a-own');
  assert.deepEqual([...own.figure.svg.matchAll(/<text[^>]*>([^<]*)</g)].map((t) => t[1]), ['?']);
  assert.equal(count(own.figure.svg, 'veg'), 5);
  assert.doesNotMatch(own.prompt.vi, /vừa đủ|nấu|cho gà|phân bón|vở/);
  assert.match(own.points[0].vi, /Nấu ăn trước/); assert.match(own.points[1].vi, /vừa đủ/);
  assert.match(own.model.vi, /nấu canh.*vừa đủ/);
  // lí do "họ lại bắt thêm chim" chỉ được nói từ câu a-market-bird trở đi
  const before = JSON.stringify([hook, explore, why, summary, practice, apply.questions[0]]);
  assert.doesNotMatch(before, /bắt thêm|săn bắt thêm|thôi săn bắt|catch more|more hunting|stop hunting/);
});

test('ô hình 200 (p-wild, p-source-sort, p-save-sort): không chữ trong ô, con vật đủ chân', () => {
  const by = (id) => practice.questions.find((x) => x.id === id);
  const tiles = [...by('p-wild').options, ...by('p-source-sort').items, ...by('p-save-sort').items];
  assert.equal(tiles.length, 11);
  tiles.forEach((t) => { assert.match(t.svg, /viewBox="0 0 200 140"/); assert.doesNotMatch(t.svg, /<text/, t.text.vi); });
  const [caged, watch, turtle] = by('p-wild').options;
  for (const t of [caged, watch, by('p-save-sort').items[3]]) { assert.equal(count(t.svg, 'bird'), 1); assert.equal(count(t.svg, 'leg'), 2); }
  assert.equal(count(turtle.svg, 'leg'), 4);
  assert.match(watch.alt.vi, /ống nhòm/);
});

/* ================= Luật 91: khung rộng <= 400, cỡ chữ, vừa khung theo text-anchor (cộng dồn <g transform>), giãn dòng VI/EN >= 1,1 ================= */
function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': &amp;amp; hiện thành chữ &amp;');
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
  texts.forEach(({ txt, x, y, fs, anchor, isEn }) => {
    const min = isEn ? 18 : W < 400 ? 28 : 22;   // EN >= 18; VI >= 22 ở khung 400, >= 28 trong ô 200
    assert.ok(fs >= min - 1e-6, where + ' font-size ' + fs + ' < ' + min + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 8 && right <= box.x + box.w - 8,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    }
  });
}

test('luật 91: chữ SVG đủ cỡ, vừa khung theo text-anchor, giãn dòng VI/EN (+ các ca phủ định)', () => {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string' && !/<image\b/.test(v.svg)) figs.push([trail, v.svg]);
    for (const [k, c] of Object.entries(v)) walk(c, trail + '.' + k);
  })(lesson, 'lesson');
  assert.ok(figs.length >= 34, 'figures found: ' + figs.length);
  figs.forEach(([trail, svg]) => checkSvgTextBounds(svg, trail));
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="22">Rừng</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Forest</text></g>';
  // nhãn hợp lệ phải qua, để biết các ca dưới trượt đúng vì lỗi đã cài
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgTextBounds(svg(w, inner), 'neg'), re);
  bad(400, '<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="22">Chuỗi chữ rất dài</text>', /box overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="190" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /box overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="22">Tràn mép</text>', /canvas overflow/);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="22">Rừng xanh</text></g></g>', /canvas overflow/);
  bad(400, pair(17, 65), /font-size 17 < 18/);
  bad(400, pair(18, 63), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="22">Rừng</text></g>', /font-size 11 < 22/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="22">Rừng</text>', /font-size 22 < 28/);
  bad(480, '<text x="200" y="56" text-anchor="middle" font-size="22">Rừng</text>', /width 480/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="22">Cơm &amp;amp; rau</text>', /amp/);
});

/* [Claude] m3-mental-math: the place-lab model, every right answer re-computed from the numbers in its prompt, the wrong options
 * are the "one zero too few / too many" mistakes they say they are, the pictures draw the cards and hops their words count,
 * registration, skills and the three exam questions (tháng 3, tháng 4). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const id = 'm3-mental-math';
const { KL, run } = load({ lessons: true, exams: ['toan3-t3', 'toan3-t4'] });
pathScripts().forEach(run);
const lesson = KL.lessons[id];
const steps = lesson.steps;
const M = KL.widgets[id + '/place-lab'].model;
const checks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const questions = checks.concat(steps.practice.questions, steps.apply.questions);
const question = (qid) => { const q = questions.find((x) => x.id === qid); assert.ok(q, qid); return q; };
const right = (q) => q.options.find((o) => o.correct);
const val = (s) => Number(String(s).replace(/[^\d]/g, ''));
const count = (svg, re) => (svg.match(re) || []).length;
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

test('model: compute, choices and missions', () => {
  deq(M.compute('+', 3, 4), { value: 7000, ok: true });
  assert.equal(M.compute('−', 9, 5).value, 4000);
  assert.equal(M.compute('−', 2, 5).ok, false);
  assert.equal(M.compute('×', 4, 2).value, 8000);
  assert.equal(M.compute(':', 8, 4).value, 2000);
  assert.equal(M.compute(':', 7, 2).ok, false);
  deq(M.choices(7000), [700, 7000, 70000]);
  assert.equal(M.mission('line', '+', 2, 5), 'add');
  assert.equal(M.mission('cards', '+', 2, 5), null, 'the addition mission is on the number line');
  assert.equal(M.mission('cards', '×', 2, 3), 'mul');
  assert.equal(M.mission('line', ':', 8, 4), 'div');
  for (const op of M.OPS) for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) {
    const r = M.compute(op, a, b);
    if (!r.ok) continue;
    assert.ok(r.value <= 100000 && Number.isInteger(r.value / 10), op + a + b);
    const line = M.lineSvg(op, a, b), cards = M.cardsSvg(op, a, b);
    if (op === '+') { assert.equal(count(line, /class="hop"/g), 1 + b); assert.equal(count(cards, /class="th"/g), a + b); }
    if (op === '−') { assert.equal(count(cards, /class="th"/g), a); assert.equal(count(cards, /data-crossed="true"/g), b); }
    if (op === '×') { assert.equal(count(line, /class="hop"/g), b); assert.equal(count(cards, /class="th"/g), a * b); assert.equal(count(cards, /class="group"/g), b); }
    if (op === ':') { assert.equal(count(cards, /class="tray"/g), b); assert.equal(count(cards, /class="th"/g), a); }
  }
});

test('explore: three auto missions that the widget ticks', () => {
  deq(steps.explore.tasks.map((t) => [t.id, t.auto]), [['add', true], ['mul', true], ['div', true]]);
});
function deq(a, b) { assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b))); }

test('every right answer is the sum, difference, product or quotient in the prompt', () => {
  const want = {
    'c-sub': 9000 - 5000, 'c-double': 4000 * 2, 'p-add': 50000 + 30000, 'p-whatif-div': 60000 / 3, 'p-hundreds': 800 * 5,
    'p-whatif-zero': 1200 / 4, 'a-shop': 2000 + 3000, 'a-notebooks': 6000 * 3, 'a-share': 12000 / 3
  };
  for (const [qid, v] of Object.entries(want)) assert.equal(val(right(question(qid)).text.vi), v, qid);
  assert.equal(steps.hook.options[steps.hook.answer].text.vi, '7 000');
  assert.match(right(question('p-error')).text.vi, /thừa một chữ số 0/);
  assert.match(question('p-error').prompt.vi, /300 × 3 = 9 000/);
  assert.equal(300 * 3 * 10, 9000, 'An\'s board has exactly one zero too many');
  assert.match(question('p-error').explain.vi, /900/);
});

test('wrong "zero" options are exactly ten times too small or too big', () => {
  const zeroWrong = { 'c-sub': [400], 'c-double': [80000], 'p-add': [8000], 'p-hundreds': [400, 40000], 'p-whatif-zero': [30, 30000],
    'a-shop': [500], 'a-notebooks': [1800], 'a-share': [400] };
  for (const [qid, list] of Object.entries(zeroWrong)) {
    const q = question(qid), r = val(right(q).text.vi), wrong = q.options.filter((o) => !o.correct).map((o) => val(o.text.vi));
    for (const w of list) { assert.ok(wrong.includes(w), qid + ' has ' + w); assert.ok(w * 10 === r || w === r * 10 || w * 100 === r || w === r * 100, qid + ': ' + w + ' vs ' + r); }
  }
  for (const q of questions.filter((x) => x.type === 'mcq')) {   // the drag games and the own-words question have no options
    const texts = q.options.map((o) => o.text.vi);
    assert.equal(new Set(texts).size, texts.length, q.id + ': options differ');
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
  }
});

test('pictures draw exactly what their words count', () => {
  const chain = steps.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
  const [line, take, dbl] = chain.map((c) => c.svg);
  assert.equal(count(line, /class="hop"/g), 5, '1 blue arc + 4 orange hops');
  assert.match(line, /data-from="0" data-to="3"/);
  assert.match(line, /data-from="6" data-to="7"/);
  assert.equal(count(take, /class="th"/g), 9);
  assert.equal(count(take, /data-crossed="true"/g), 5);
  assert.equal(count(dbl, /class="frame"/g), 3);
  assert.equal(count(dbl, /class="th"/g), 2 + 2 + 2 + 6);
  assert.equal(count(steps.hook.figure.svg, /class="th"/g), 3 + 4);
  assert.equal(count(question('a-notebooks').figure.svg, /class="notebook"/g), 3);
  assert.doesNotMatch(question('p-error').figure.svg, /circle/, 'An\'s board does not mark the wrong zero');
  assert.doesNotMatch(question('a-shop').figure.svg, /5 000/, 'the price picture does not show the total');
});

test('every question has one skill of this lesson; skills carry T3-PT-3', () => {
  const skills = KL.skillMap.toan3.filter((s) => s.lesson === id);
  deq(skills.map((s) => [s.id, s.yccd]), [['mm-add-sub', 'T3-PT-3'], ['mm-mul-div', 'T3-PT-3'], ['mm-zeros', 'T3-PT-3']]);
  const tagged = skills.flatMap((s) => s.qs).sort();
  deq(tagged, questions.map((q) => q.id).sort());
  skills.forEach((s) => assert.ok(s.qs.length >= 3, s.id + ' has enough questions to practise and re-check'));
});

test('validator, manifest and course', () => {
  deq(KL.validate.lesson(lesson), []);
  assert.equal(lesson.version, 4);
  deq(KL.nodes[id].prerequisites, ['m3-ops-10000', 'm3-ops-100000']);
  assert.match(KL.nodes[id].ref.vi, /cần kiểm/, 'SGK lesson numbers are not guessed');
});

test('grade-3 word limits (picture first)', () => {
  steps.why.blocks.forEach((b) => {
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(words(it.text.vi) <= 14, it.text.vi));
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 20, b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, b.question.prompt.vi);
  });
  steps.summary.keyPoints.forEach((k) => assert.ok(words(k.text.vi) <= 8, k.text.vi));
});

test('bilingual text: English without Vietnamese marks, numbers space-grouped and within 100 000', () => {
  const all = [];
  (function walk(x) { if (x && typeof x === 'object') { if (typeof x.en === 'string' && typeof x.vi === 'string') all.push(x); Object.values(x).forEach(walk); } })(steps);
  all.forEach((t) => {
    assert.doesNotMatch(t.en, /[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i, t.en);
    assert.doesNotMatch(t.en + t.vi, /\d,\d{3}/, 'space-grouped: ' + t.en);
    (t.vi.match(/\d{1,3}(?: \d{3})+|\d+/g) || []).forEach((n) => assert.ok(Number(n.replace(/ /g, '')) <= 100000, n));
  });
});

test('exam questions: tháng 3 t3-mm-add, tháng 4 t3-mm-zeros and t3-mm-milk, right answers re-computed, skill and review link', () => {
  const find = (exam, qid) => KL.mockExams.items(KL.mockExams.get(exam)).find((it) => it.key === qid).question;
  const add = find('toan3-t3', 't3-mm-add'), zeros = find('toan3-t4', 't3-mm-zeros'), milk = find('toan3-t4', 't3-mm-milk');
  assert.equal(val(right(add).text.vi), 6000 + 3000);
  assert.match(right(zeros).text.vi, new RegExp(String(30000 / 3).replace(/\B(?=(\d{3})+$)/g, ' ')));
  assert.equal(val(right(milk).text.vi), 30000 - 7000 * 4);
  assert.equal(count(milk.figure.svg, /class="milk"/g), 4);
  assert.doesNotMatch(milk.figure.svg, /28 000|2 000 đ/, 'the picture does not give the answer away');
  [add, zeros, milk].forEach((q) => assert.equal(q.review, id));
  assert.equal(KL.skillMap.tags['exam:toan3-t3']['t3-mm-add'], 'mm-add-sub');
  assert.equal(KL.skillMap.tags['exam:toan3-t4']['t3-mm-zeros'], 'mm-zeros');
  assert.equal(KL.skillMap.tags['exam:toan3-t4']['t3-mm-milk'], 'mm-mul-div');
  ['toan3-t3', 'toan3-t4'].forEach((e) => deq(KL.mockExams.validate(KL.mockExams.get(e)), []));
});

/* Đợt nguồn mở 3 (Illustrative Mathematics K–5, Grade 3 Unit 3, CC BY 4.0, chỉ lấy ý): hình tách số m3-mm-chain-split (bước 3)
 * và câu m3-mm-apply-way (bước 6). */
test('nguồn mở đợt 3: split 1 400 to pair round thousands; two ways to add 2 700 + 300', () => {
  const blocks = steps.why.blocks;
  assert.ok(blocks.length <= 14);
  const i = blocks.findIndex((b) => b.id === 'm3-mm-chain-split');
  assert.equal(i, blocks.length - 1, 'after the division text');
  assert.equal(blocks[i - 1].type, 'text');
  const svg = blocks[i].svg;
  assert.equal(1000 + 400, 1400); assert.equal(400 + 600, 1000); assert.equal(1400 + 600, 2000);
  ['1 400', '600', '1 000', '400', '400 + 600 = 1 000', '1 000 + 1 000 = 2 000'].forEach((t) => assert.ok(svg.includes('>' + t + '<'), t));
  assert.ok(words(blocks[i].caption.vi) <= 14);

  const q = question('m3-mm-apply-way');
  assert.equal(q.kind, 'real-world');
  assert.ok(steps.apply.questions.indexOf(q) === steps.apply.questions.findIndex((x) => x.id === 'a-share') + 1);
  assert.match(right(q).text.vi, /700 với 300/);
  assert.equal(2700 + 300, 3000);
  assert.match(right(q).text.vi, /3 000/);
  assert.equal(27 + 3, 30, 'the "300" option is 30 hundreds with a zero missing');
  assert.match(q.figure.svg, /Truyện: 2 700/);
  assert.equal(count(q.figure.svg, /class="book"/g), 9 + 1, 'one drawn book = 300: 9 for 2 700, 1 for 300');
  assert.match(q.figure.svg, /Báo: 300/);
  assert.match(q.figure.svg, /Tổng = \?/);
  assert.doesNotMatch(q.figure.svg, /3 000/, 'the picture does not show the total');
  [svg, q.figure.svg].forEach((s) => [...s.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]);
  }));
  const nonOpen = steps.apply.questions.filter((x) => x.type !== 'open');
  assert.ok(nonOpen.length <= 5);
});

test('SVG chữ nằm gọn trong ô chữ nhật và test tự bắt lỗi tràn ô (Luật 91)', () => {
  const checkSvg = (svg, label) => {
    const attr = (s, k) => { const m = s.match(new RegExp(k + '="([\\d.]+)"')); return m ? Number(m[1]) : null; };
    const rects = [...svg.matchAll(/<rect([^>]*)>/g)].map((m) => ({
      x: attr(m[1], 'x'), y: attr(m[1], 'y'), w: attr(m[1], 'width'), h: attr(m[1], 'height')
    })).filter((r) => r.x !== null && r.y !== null && r.w > 0 && r.h > 0);
    const texts = [...svg.matchAll(/<text([^>]*)>([\s\S]*?)<\/text>/g)].map((m) => ({
      attrs: m[1], x: attr(m[1], 'x'), y: attr(m[1], 'y'), fs: attr(m[1], 'font-size') || 18,
      str: m[2].replace(/<[^>]+>/g, '').trim()
    })).filter((t) => t.x !== null && t.y !== null && t.str && !/class="en"/.test(t.attrs));
    const bad = [];
    for (const t of texts) {
      const box = rects.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h)
        .sort((a, b) => (a.w * a.h) - (b.w * b.h))[0];
      if (!box) continue;
      const w = t.str.length * t.fs * 0.6;
      if (w > box.w - 8) bad.push(label + ': "' + t.str + '" (' + Math.round(w) + ' > ' + (box.w - 8) + ')');
    }
    return bad;
  };
  const svgs = [];
  (function walk(x, p) {
    if (!x) return;
    if (typeof x === 'string' && x.includes('<svg')) svgs.push([p, x]);
    else if (typeof x === 'object') Object.entries(x).forEach(([k, v]) => walk(v, p + '.' + k));
  })(steps, 'steps');
  svgs.push(['widget.line', M.lineSvg('+', 3, 4)], ['widget.cards', M.cardsSvg('+', 3, 4)]);
  const bad = svgs.flatMap(([p, s]) => checkSvg(s, p));
  assert.deepEqual(bad, [], 'SVG chữ tràn ô: ' + bad.join('; '));
  const fake = '<svg viewBox="0 0 200 80"><rect x="10" y="10" width="60" height="36"/><text x="40" y="34" font-size="22">Chữ quá dài</text></svg>';
  assert.ok(checkSvg(fake, 'fake').length > 0, 'test tự kiểm phải bắt được ô tràn chữ');
});

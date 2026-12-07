/* b8-skin-temperature: the items added from open-source idea batch 1 (OpenSciEd 6.2 / 6.3, idea only).
 * Checks the new ids exist where the proposal put them, each new mcq has exactly one right answer, vi + en are present,
 * en has no Vietnamese letters, and the pictures draw what the words say. Older questions keep their ids. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-skin-temperature'] });
const lesson = KL.lessons['b8-skin-temperature'];
const s = lesson.steps;
const blocks = s.why.blocks;
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

const bi = (x, where) => {
  assert.ok(x && typeof x.vi === 'string' && x.vi.trim() && typeof x.en === 'string' && x.en.trim(), where + ' has vi and en');
  assert.ok(!VN.test(x.en), where + ' en has Vietnamese letters: ' + x.en);
  assert.notEqual(x.vi, x.en, where + ' en is not a copy of vi');
};
const count = (svg, re) => (svg.match(re) || []).length;
const texts = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
const fontSizes = (svg) => [...svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"|<text (?!class="en")[^>]*font-size="(\d+)"/g)].map((m) => +(m[1] || m[2]));

const checkIdx = (id) => blocks.findIndex((b) => b.type === 'check' && b.question.id === id);
const compare = blocks.find((b) => b.type === 'figure' && b.id === 'b8-st-hot-cold-compare');
const model = blocks[checkIdx('b8-st-c3-model')] && blocks[checkIdx('b8-st-c3-model')].question;
const humid = s.practice.questions.find((q) => q.id === 'b8-st-p7-humid');
const fan = s.apply.questions.find((q) => q.id === 'b8-st-a5-fan');
const NEW_MCQ = () => [model, humid, fan];

test('lesson validates, version bumped, why step stays within 14 blocks', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.version, 3);
  assert.equal(blocks.length, 10);
  assert.ok(blocks.length <= 14);
});

test('new items exist in the places the proposal chose', () => {
  assert.ok(compare, 'figure b8-st-hot-cold-compare in why');
  const chainIdx = blocks.findIndex((b) => b.type === 'chain' && /nóng và khi lạnh/.test(b.title.vi));
  assert.equal(blocks.indexOf(compare), chainIdx + 1, 'compare figure right after the hot/cold chain');
  assert.equal(blocks[blocks.indexOf(compare) + 1].kind, 'myth', 'and before the sweat myth');
  assert.equal(checkIdx('b8-st-c3-model'), checkIdx('b8-st-c2') + 1, 'model check right after b8-st-c2');
  const p = s.practice.questions.map((q) => q.id);
  assert.equal(p.indexOf('b8-st-p7-humid'), p.indexOf('b8-st-p3') + 1);
  assert.equal(humid.kind, 'what-if');
  const a = s.apply.questions.map((q) => q.id);
  assert.equal(a.indexOf('b8-st-a5-fan'), a.indexOf('b8-st-a3') + 1);
});

test('older ids and answers are unchanged', () => {
  same(blocks.filter((b) => b.type === 'check').map((b) => b.question.id), ['b8-st-c1', 'b8-st-c2', 'b8-st-c3-model']);
  same(s.practice.questions.map((q) => q.id), ['b8-st-p1', 'b8-st-p2', 'b8-st-p3', 'b8-st-p7-humid', 'b8-st-p4', 'b8-st-p5', 'b8-st-p6']);
  same(s.apply.questions.map((q) => q.id), ['b8-st-a1', 'b8-st-a2', 'b8-st-a3', 'b8-st-a5-fan', 'b8-st-a4']);
  const right = (q) => q.options.findIndex((o) => o.correct);
  const all = {};
  blocks.filter((b) => b.type === 'check').forEach((b) => { all[b.question.id] = b.question; });
  s.practice.questions.concat(s.apply.questions).forEach((q) => { all[q.id] = q; });
  same({ c1: right(all['b8-st-c1']), c2: right(all['b8-st-c2']), p2: right(all['b8-st-p2']), p3: right(all['b8-st-p3']), p4: right(all['b8-st-p4']),
    p5: right(all['b8-st-p5']), p6: right(all['b8-st-p6']), a1: right(all['b8-st-a1']), a2: right(all['b8-st-a2']), a3: right(all['b8-st-a3']), a4: right(all['b8-st-a4']) },
  { c1: 1, c2: 1, p2: 0, p3: 1, p4: 0, p5: 0, p6: 0, a1: 1, a2: 0, a3: 1, a4: 0 });
  assert.equal(s.explore.widget, 'b8-skin-temperature/thermo-lab');
});

test('each new mcq: exactly one right answer, vi + en everywhere, no Vietnamese letters in en', () => {
  NEW_MCQ().forEach((q) => {
    assert.ok(q, 'question exists');
    assert.equal(q.type, 'mcq');
    assert.equal(q.options.length, 3, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' has exactly one right answer');
    assert.equal(q.options.findIndex((o) => o.correct), 0, q.id + ' right answer is the first option (as proposed)');
    bi(q.prompt, q.id + '.prompt'); bi(q.explain, q.id + '.explain'); bi(q.figure.alt, q.id + '.figure.alt');
    q.options.forEach((o, i) => { bi(o.text, q.id + '.options[' + i + ']'); bi(o.feedback, q.id + '.feedback[' + i + ']'); });
  });
  bi(compare.alt, 'compare.alt'); bi(compare.caption, 'compare.caption');
});

test('new pictures: labels are bilingual, text size >= 18, English labels have no Vietnamese letters', () => {
  [compare.svg].concat(NEW_MCQ().map((q) => q.figure.svg)).forEach((svg, i) => {
    assert.match(svg, /^<svg viewBox="0 0 400 \d+"/);
    fontSizes(svg).forEach((f) => assert.ok(f >= 18, 'figure ' + i + ' font ' + f));
    [...svg.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].forEach((m) => assert.ok(!VN.test(m[1]), 'en label ' + m[1]));
  });
});

test('hot | cold picture: same parts at the same height in both columns, drawn the right way round', () => {
  const svg = compare.svg;
  const cols = svg.split('<g class="col" data-env=').slice(1);
  assert.equal(cols.length, 2);
  const [hot, cold] = cols;
  assert.match(hot, /^"hot"/); assert.match(cold, /^"cold"/);
  const capW = (c) => +/stroke-width="([\d.]+)"[^>]*class="capillary"/.exec(c)[1];
  assert.ok(capW(hot) > capW(cold) * 2, 'hot capillary drawn much wider');
  assert.match(hot, /class="capillary" data-state="dilated"/); assert.match(cold, /class="capillary" data-state="constricted"/);
  assert.match(hot, /class="hair" data-state="relaxed"/); assert.match(cold, /class="hair" data-state="upright"/);
  assert.equal(count(cold, /class="goosebump"/g), 1); assert.equal(count(hot, /class="goosebump"/g), 0);
  assert.equal(count(hot, /class="sweat-drop"/g), 3); assert.equal(count(cold, /class="sweat-drop"/g), 0);
  assert.equal(count(hot, /class="heat-out"/g), 3); assert.equal(count(cold, /class="heat-out"/g), 1);
  const ys = (c) => [/d="M[\d.]+,(\d+)[^"]*"[^>]*class="capillary"/.exec(c)[1], /<circle class="gland" cx="[\d.]+" cy="([\d.]+)"/.exec(c)[1], /<ellipse cx="[\d.]+" cy="([\d.]+)"/.exec(c)[1]];
  same(ys(hot), ys(cold));
  const t = texts(svg);
  ['Trời nóng (38 °C)', 'Hot (38 °C)', 'Trời lạnh (10 °C)', 'Cold (10 °C)', 'Mạch dãn,', 'đổ mồ hôi', 'Wide, sweat', 'Mạch co,', 'nổi da gà', 'Narrow, goosebumps',
    'Toả nhiều nhiệt', 'More heat out', 'Giữ nhiệt', 'Save heat'].forEach((l) => assert.ok(t.includes(l), 'label ' + l));
});

test('dry | damp picture: both 33 °C, damp air full of vapour, sweat sits on the skin, evaporation slower', () => {
  const [dry, damp] = humid.figure.svg.split('<g class="day" data-air=').slice(1);
  assert.match(dry, /^"dry"/); assert.match(damp, /^"damp"/);
  assert.ok(/>33 °C</.test(dry) && />33 °C</.test(damp));
  assert.equal(count(dry, /class="vapour"/g), 0); assert.ok(count(damp, /class="vapour"/g) >= 20);
  assert.equal(count(dry, /class="sweat-drop"/g), 2); assert.equal(count(damp, /class="sweat-drop"/g), 4);
  assert.equal(count(dry, /class="evap"/g), 3); assert.equal(count(damp, /class="evap"/g), 1);
  assert.match(damp, /stroke-dasharray/);
});

test('fan picture: 3 wind lines, sweat on the skin, vapour blown off, heat leaving', () => {
  const svg = fan.figure.svg;
  assert.equal(count(svg, /class="wind"/g), 3);
  assert.equal(count(svg, /class="sweat-drop"/g), 3);
  assert.equal(count(svg, /class="vapour-cloud"/g), 1);
  assert.equal(count(svg, /class="heat-out"/g), 1);
  const t = texts(svg);
  ['Gió quạt', 'Fan breeze', 'Hơi nước bị thổi đi', 'Vapour blown away', 'Mồ hôi bay hơi nhanh', 'Faster evaporation'].forEach((l) => assert.ok(t.includes(l), l));
});

test('sweat model picture: both clues and the corrected model are labelled', () => {
  const t = texts(model.figure.svg);
  ['Mồ hôi ấm ~37 °C', 'Sweat ~37 °C', 'Ngày ẩm: vẫn nóng', 'Damp day: still hot', 'Bay hơi mới mang nhiệt đi', 'Evaporation removes heat'].forEach((l) => assert.ok(t.includes(l), l));
});

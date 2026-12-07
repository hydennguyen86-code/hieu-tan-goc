'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 's2-seasons';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/wardrobe'].model;
const lesson = KL.lessons[id];
const { hook, explore, why, practice, apply, review } = lesson.steps;
const checks = why.blocks.filter(block => block.type === 'check').map(block => block.question);
const questions = [...checks, ...practice.questions, ...apply.questions];
const byId = new Map(questions.map(question => [question.id, question]));

function assertPictureChoices(options, label) {
  assert.ok(options.length >= 2 && options.length <= 3, label + ' has 2–3 options');
  for (const [i, option] of options.entries()) {
    const choice = `${label} option ${i + 1}`;
    assert.match(option.svg, /^<svg\b[^>]*viewBox="0 0 160 120"[\s\S]*<\/svg>$/, choice);
    for (const lang of ['vi', 'en']) assert.ok(option.alt?.[lang]?.trim(), `${choice} alt.${lang}`);
  }
}

test('the lesson passes the schema validator', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
});

test('the North has four seasons and the South two', () => {
  assert.deepEqual(Array.from(model.seasonsOf('north')), ['spring', 'summer', 'autumn', 'winter']);
  assert.deepEqual(Array.from(model.seasonsOf('south')), ['rainy', 'dry']);
  assert.deepEqual(Array.from(model.seasonsOf('moon')), []);
});

test('each season has its weather; a season of the other region has none', () => {
  assert.equal(model.weatherOf('north', 'winter'), 'cold');
  assert.equal(model.weatherOf('north', 'summer'), 'hot');
  assert.equal(model.weatherOf('south', 'rainy'), 'rain');
  assert.equal(model.weatherOf('south', 'dry'), 'sunny');
  assert.equal(model.weatherOf('south', 'winter'), null);
  assert.equal(model.fits('south', 'winter', 'coat'), false);
});

test('the three explore combinations fit and tick their task', () => {
  for (const [task, region, season, clothes] of [['winter', 'north', 'winter', 'coat'], ['rainy', 'south', 'rainy', 'raincoat'], ['summer', 'north', 'summer', 'tshirt']]) {
    assert.ok(model.fits(region, season, clothes), task);
    assert.equal(model.taskFor(region, season, clothes), task);
  }
  assert.deepEqual(Array.from(explore.tasks, t => t.id).sort(), Object.keys(model.TASKS).sort());
  assert.ok(explore.tasks.every(t => t.auto === true));
});

test('wrong clothes are rejected and tick nothing', () => {
  for (const [region, season, clothes] of [
    ['north', 'winter', 'tshirt'], ['north', 'winter', 'raincoat'],
    ['south', 'rainy', 'coat'], ['south', 'rainy', 'tshirt'],
    ['north', 'summer', 'coat'], ['north', 'summer', 'raincoat'],
    ['south', 'dry', 'coat'], ['south', 'dry', 'raincoat']
  ]) {
    assert.equal(model.fits(region, season, clothes), false, `${region} ${season} ${clothes}`);
    assert.equal(model.taskFor(region, season, clothes), null);
  }
});

test('spring and autumn accept a T-shirt or a coat, never the raincoat (documented choice)', () => {
  for (const season of ['spring', 'autumn']) {
    assert.deepEqual(Array.from(model.fitting('north', season)).sort(), ['coat', 'tshirt']);
    assert.equal(model.fits('north', season, 'raincoat'), false);
  }
  assert.deepEqual(Array.from(model.fitting('south', 'dry')), ['tshirt']);
});

test('every combination has a spoken praise or hint in both languages', () => {
  for (const region of model.REGIONS) for (const season of model.seasonsOf(region)) {
    const w = model.weatherSay(region, season);
    assert.ok(w && w.vi && w.en, `${region} ${season} weather`);
    for (const clothes of model.CLOTHES) {
      const m = model.message(region, season, clothes);
      assert.ok(m && m.vi && m.en, `${region} ${season} ${clothes}`);
    }
  }
});

test('the scene never shows snow; it changes with the season', () => {
  const scenes = new Set();
  for (const region of model.REGIONS) for (const season of model.seasonsOf(region)) {
    const svg = KL.widgets[id + '/wardrobe'].art.scene(region, season, 'none', 'ok');
    assert.doesNotMatch(svg, /#38bdf8"\/>/, 'no snowflake centre in a scene');
    scenes.add(svg);
  }
  assert.equal(scenes.size, 6);
});

test('the hook answer is "regions differ"', () => {
  assert.equal(hook.options[hook.answer].text.vi, 'Không, mỗi miền khác nhau');
  assertPictureChoices(hook.options, 'hook');
});

test('every question has 2–3 picture options with alt and exactly one right answer', () => {
  for (const question of questions) {
    assert.equal(question.type, 'mcq', question.id);
    assertPictureChoices(question.options, question.id);
    assert.equal(question.options.filter(o => o.correct).length, 1, question.id);
  }
});

for (const [questionId, answer] of [
  ['w-south', 'Mùa mưa và mùa khô'], ['w-winter', 'Lạnh, có gió rét'], ['p-four', 'Xuân, hạ, thu, đông'], ['p-snow', 'Minh nói sai'],
  ['p-thin', 'Con dễ bị cảm lạnh'], ['p-summer', 'Đi bơi cùng bố mẹ'], ['a-rain', 'Áo mưa hoặc ô'], ['a-winter', 'Áo khoác ấm và mũ']
]) {
  test(`${questionId}: the right answer is "${answer}"`, () => {
    assert.deepEqual(Array.from(byId.get(questionId).options.filter(o => o.correct), o => o.text.vi), [answer]);
  });
}

test('the right answer is not always in the same place', () => {
  const places = new Set(questions.map(q => q.options.findIndex(o => o.correct)));
  assert.ok(places.size >= 2);
});

test('find-error marks are neutral grey, never red or green', () => {
  for (const o of byId.get('p-snow').options) {
    assert.doesNotMatch(o.svg, /#dc2626|#ef4444|#16a34a|#15803d|#22c55e"[^>]*stroke-width="8"/i);
    assert.match(o.svg, /stroke="#475569" stroke-width="8"/);
  }
});

test('lesson shape for grade 2: 3–6 why blocks, 4 practice (find-error + what-if), 2 apply, 5 cards', () => {
  assert.ok(why.blocks.length >= 3 && why.blocks.length <= 6);
  assert.ok(why.blocks.some(b => b.type === 'chain'));
  assert.ok(why.blocks.some(b => b.type === 'callout' && b.kind === 'myth' && /tuyết/.test(b.text.vi)));
  assert.equal(practice.questions.length, 4);
  const kinds = practice.questions.map(q => q.kind);
  assert.ok(kinds.includes('find-error') && kinds.includes('what-if'));
  assert.equal(apply.questions.length, 2);
  assert.equal(review.cards.length, 5);
});

test('snow is never denied outright: "hầu như không", never "không bao giờ"', () => {
  const text = JSON.stringify(lesson);
  assert.doesNotMatch(text, /không bao giờ có tuyết|(?<!almost )never snows/i);
  assert.match(text, /hầu như không có tuyết/);
});

test('no month names: the lesson does not say which months each season covers', () => {
  const text = JSON.stringify(lesson);
  assert.doesNotMatch(text, /tháng \d|tháng (một|hai|ba|tư|năm|sáu|bảy|tám|chín|mười)|January|February|March|April|June|July|August|September|October|November|December/i);
});

test('English text has no Vietnamese diacritics', () => {
  const vietnamese = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.en === 'string') assert.doesNotMatch(v.en.normalize(), vietnamese, trail);
    for (const [k, c] of Object.entries(v)) walk(c, trail + '.' + k);
  })(lesson, 'lesson');
});

test('the textbook reference is marked pending', () => {
  assert.match(KL.nodes[id].ref.vi, /chờ đối chiếu SGK/);
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8');
  assert.match(source, /CHỜ ĐỐI CHIẾU SGK/);
});

test('the widget completes every explore task and marks its buttons for taps', () => {
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'widgets.js'), 'utf8');
  assert.match(source, /ctx\.done\(task\)/);
  for (const role of ['region', 'season', 'clothes', 'ws-scene', 'ws-msg']) assert.match(source, new RegExp(`'data-role'[,:] ?'${role}'|'data-role', '${role}'`), role);
  assert.match(source, /min-height:56px/);
});

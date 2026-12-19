/* 21 bài liên môn #162–168: đáp án dự đoán (hook) không được dồn về một vị trí.
 * lesson-view lưu rec.hook = { choice: i } theo vị trí hiển thị (hk.options giữ thứ tự gốc), nên đáp án đúng
 * phải nằm rải ở cả ba vị trí, không theo quy luật tuần tự dễ đoán. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const EXPECT = {
  'b7-cutting-roots': 1, 'b7-height-chart': 2, 'b7-light-bend': 1,
  'b8-air-quality': 1, 'b8-uv-index': 0,
  'c7-npk-label': 0,
  'p7-noise-map': 1, 'p7-periscope': 2, 'p7-trip-expression': 1,
  's3-bottle-drive': 0, 's3-day-length': 0, 's3-eye-care': 2, 's3-leaf-area': 0, 's3-museum-visit': 0, 's3-pet-food': 1,
  's3-plant-needs': 0, 's3-rain-gauge': 2, 's3-ruler-catch': 2, 's3-school-route': 1, 's3-tap-water': 2, 's3-weather-chance': 2
};
const IDS = Object.keys(EXPECT);

test('21 bài liên môn: 12 lớp 3, 7 lớp 7, 2 lớp 8, mỗi bài đúng một lần trong manifest', () => {
  const { KL } = load({ lessons: IDS });
  const grades = { 3: 0, 7: 0, 8: 0 };
  IDS.forEach((id) => {
    const m = KL.manifest.lessons.filter((x) => x.id === id);
    assert.equal(m.length, 1, id + ' appears once in the manifest');
    grades[m[0].grade] = (grades[m[0].grade] || 0) + 1;
  });
  assert.deepEqual(grades, { 3: 12, 7: 7, 8: 2 });
});

test('hook answers are spread 7/7/7 over three positions with no long run', () => {
  const { KL } = load({ lessons: IDS });
  const count = [0, 0, 0];
  IDS.forEach((id) => {
    const hk = KL.lessons[id].steps.hook;
    assert.equal(hk.options.length, 3, id);
    assert.equal(hk.answer, EXPECT[id], id + ' hook answer');
    assert.equal(new Set(hk.options.map((o) => o.text.vi)).size, 3, id + ' distinct VI options');
    assert.equal(new Set(hk.options.map((o) => o.text.en)).size, 3, id + ' distinct EN options');
    count[hk.answer]++;
  });
  assert.deepEqual(count, [7, 7, 7]);
  const seq = IDS.map((id) => EXPECT[id]);
  for (let i = 2; i < seq.length; i++) assert.ok(!(seq[i] === seq[i - 1] && seq[i] === seq[i - 2]), 'no three equal answers in a row at ' + IDS[i]);
  for (let i = 3; i < seq.length; i++) {
    [1, 2].forEach((d) => assert.ok(![i - 2, i - 1, i].every((j) => seq[j] === (seq[j - 1] + d) % 3), 'no rotating 0-1-2 run at ' + IDS[i]));
    assert.ok(!(seq[i] === seq[i - 2] && seq[i - 1] === seq[i - 3]), 'no a-b-a-b run at ' + IDS[i]);
  }
});

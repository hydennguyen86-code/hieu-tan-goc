'use strict';
/* m3-data-compare (Nhận xét về số liệu trong bảng): widget model, recomputed answers, numbers drawn in the pictures. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm3-data-compare';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/compare-table'].model;
const L = KL.lessons[id];
const { why, practice, apply } = L.steps;
const all = [...why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...practice.questions, ...apply.questions];
const byId = Object.fromEntries(all.map((q) => [q.id, q]));
const right = (qid) => byId[qid].options.find((o) => o.correct).text.vi;
const numsIn = (svg) => [...svg.matchAll(/<text[^>]*>(\d+)<\/text>/g)].map((m) => +m[1]);

test('m3-data-compare: lesson version', () => {
  assert.equal(L.version, 3);
});

test('widget: each data set has one greatest and one smallest, and the greatest group changes between sets', () => {
  const tops = model.SETS.map((d) => {
    assert.equal(new Set(d).size, d.length);
    assert.equal(d[model.maxIndex(d)], Math.max(...d));
    assert.equal(d[model.minIndex(d)], Math.min(...d));
    return model.maxIndex(d);
  });
  for (let i = 1; i < tops.length; i++) assert.notEqual(tops[i], tops[i - 1]);
});

test('widget: the statements sort into the right boxes for every set', () => {
  model.SETS.forEach((d, s) => {
    const st = model.statements(d);
    assert.deepEqual(Array.from(st, (x) => x.box), ['yes', 'no', 'no']);
    st.forEach((x) => assert.equal(model.boxOf(s, x.id), x.box));
    const hi = model.maxIndex(d), lo = model.minIndex(d);
    assert.ok(st[0].text.vi.startsWith(model.GROUPS[hi].vi));
    assert.ok(d[lo] < d[hi]);
  });
  assert.equal(model.boxOf(0, 'nope'), null);
});

test('answers recomputed', () => {
  assert.equal(right('c-books-total'), (6 + 9 + 4) + ' quyển');
  assert.equal(right('p-notebooks'), (31 - 19) + ' quyển');
  assert.match(right('p-flowers'), new RegExp('^Tổ 3 có ' + Math.max(14, 10, 16)));
  assert.equal(right('p-trees-more'), 'Tổ 3 với ' + (15 + 5) + ' cây');
  assert.ok(15 + 5 > 18);
  assert.match(right('p-school-way'), new RegExp(String(15 - 8) + ' bạn'));
  assert.equal(right('p-oranges'), (25 + 18) + ' quả');
  assert.equal(right('a-reading'), (25 - 15) + ' phút');
  assert.match(right('a-canteen'), /^Sữa/);
  assert.match(right('a-sport'), /^Bơi/);
  assert.equal(Math.min(14, 9, 11), 9);
  assert.equal(L.steps.hook.options[L.steps.hook.answer].text.vi, 'Tổ 2 trồng nhiều cây nhất');
});

test('pictures draw the numbers of the text, font at least 22', () => {
  assert.deepEqual(numsIn(L.steps.hook.figure.svg), [12, 18, 15]);
  assert.deepEqual(numsIn(byId['p-notebooks'].figure.svg), [24, 31, 19]);
  assert.deepEqual(numsIn(byId['p-school-way'].figure.svg), [15, 8, 12]);
  assert.deepEqual(numsIn(byId['a-canteen'].figure.svg), [32, 20, 15]);
  const chain = why.blocks.find((b) => b.type === 'chain').items;
  assert.deepEqual(numsIn(chain[0].svg), [6, 9, 4]);
  const diff = chain[1].svg;
  assert.equal((diff.match(/class="unit minh"/g) || []).length, 9);
  assert.equal((diff.match(/class="unit hoa"/g) || []).length, 4);
  assert.ok(diff.includes('9 − 4 = 5'));
  assert.ok(chain[2].svg.includes('= 17'));
  const svgs = [L.steps.hook.figure.svg, L.steps.summary.figure.svg, ...chain.map((c) => c.svg), ...all.filter((q) => q.figure).map((q) => q.figure.svg)];
  svgs.forEach((s) => [...s.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 22, m[0])));
});

/* 3 câu luyện thêm của bài (drills/toan3-bang-so-lieu.js; trước định đặt vào đề tháng 5): tính lại đáp án, kiểm cách js/drills.js đăng ký. */
test('drill set luyen-bang-so-lieu: answers recomputed, registered after the old Toán 3 set, review links this lesson', () => {
  const env = load({ manifest: false });
  ['drills/toan-ky-nang-them.js', 'drills/toan3-bang-so-lieu.js', 'js/drills.js'].forEach(env.run);
  const K = env.KL;
  assert.deepEqual([...K.drillSets.toan3], ['luyen-them-toan3', 'luyen-bang-so-lieu']);
  const e = K.semesterExams['luyen-bang-so-lieu'];
  assert.equal(e.grade, 3);
  const items = e.groups.flatMap((g) => g.items), byQ = Object.fromEntries(items.map((it) => [it.question.id, it.question]));
  assert.deepEqual(Object.keys(byQ).sort(), ['t3-dc-conclude', 't3-dc-fewest', 't3-dc-savings']);
  items.forEach((it) => assert.equal(it.review, id));
  const ans = (q) => q.options.find((o) => o.correct).text.vi;
  const nums = Array.from(byQ['t3-dc-fewest'].figure.svg.matchAll(/>(\d+)<\/text>/g), (m) => +m[1]);
  assert.deepEqual(nums, [12, 17, 9, 14]);
  assert.equal(ans(byQ['t3-dc-fewest']), ['Đỏ', 'Xanh', 'Vàng', 'Tím'][nums.indexOf(Math.min(...nums))]);
  assert.match(ans(byQ['t3-dc-conclude']), /học sinh/);
  assert.equal(ans(byQ['t3-dc-savings']), '60 000 đồng'); assert.equal(15000 + 20000 + 25000, 60000);
});

test('m3-data-compare: SVG text fits enclosing rect (Rule 91)', () => {
  function checkSvgTextInBox(svg) {
    const num = (s, k) => +(s.match(new RegExp('\\b' + k + '="([\\d.]+)"')) || [])[1];
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)]
      .map((m) => ({ x: num(m[0], 'x') || 0, y: num(m[0], 'y') || 0, w: num(m[0], 'width'), h: num(m[0], 'height') }))
      .filter((r) => r.w && r.h);
    const errs = [];
    let viFs = 0;   // size of the last VI (non-en) line; KL.svg.t draws its EN line right after it at 0.8x
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]+)<\/text>/g)) {
      const a = m[1], tx = num(a, 'x'), ty = num(a, 'y'), fs = num(a, 'font-size') || 18, txt = m[2].trim();
      const isEn = /\bclass="[^"]*\ben\b/.test(a);
      // A class="en" line already drawn smaller than its VI line has its real size in font-size: no extra factor.
      // Only a full-size en-swap label (EN as big as its VI line) gets 0.8 for the narrower English letters.
      const factor = isEn && fs >= viFs - 0.5 ? 0.8 : 1;
      if (!isEn) viFs = fs;
      if (!txt || Number.isNaN(tx) || Number.isNaN(ty)) continue;
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h)
        .sort((p, q) => p.w * p.h - q.w * q.h)[0];
      if (!box) continue;
      const est = txt.length * 0.55 * fs * factor;
      if (est >= box.w - 16) errs.push(`"${txt}" est=${est.toFixed(1)} >= boxW-16=${box.w - 16}`);
    }
    return errs;
  }
  const bad = '<svg viewBox="0 0 400 100"><rect x="10" y="10" width="80" height="50"/><text x="50" y="40" font-size="20">CHỮ RẤT DÀI TRÀN KHUNG</text></svg>';
  assert.ok(checkSvgTextInBox(bad).length > 0, 'negative self-test must catch overflowing text');
  const svgs = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push(v.svg);
    Object.values(v).forEach(walk);  
  })(L);
  assert.ok(svgs.length > 0);
  svgs.forEach((s, i) => [...s.matchAll(/<text\b([^>]*)>/g)].filter((m) => !/\bclass="[^"]*\ben\b/.test(m[1])).forEach((m) => {
    const f = +(m[1].match(/\bfont-size="([\d.]+)"/) || [])[1];
    assert.ok(f >= 18, 'svg #' + i + ': VI figure text must be >= 18: ' + m[0]);
  }));
  svgs.forEach((s, i) => assert.deepEqual(checkSvgTextInBox(s), [], 'svg #' + i));
});

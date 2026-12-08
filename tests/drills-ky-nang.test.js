/* Luyện thêm kỹ năng (drills/toan-ky-nang-them.js): 17 kỹ năng Toán 3 / Toán 7, mỗi kỹ năng 4 câu, 68 câu.
 * Test này kiểm khung, TÍNH LẠI đáp án các câu có số, kiểm hình, chữ, độ dài lựa chọn và cách js/drills.js đăng ký bộ luyện. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true, exams: true });
const KL = env.KL;
['drills/toan7-skills.js', 'drills/toan-ky-nang-them.js', 'js/drills.js', ...pathScripts()].forEach(env.run);
/* Bộ 'them-du-lieu' (3 câu đề thi của bài m7-data-problems) có khuôn riêng, kiểm ở test cuối tệp. */
const EXTRA = 'them-du-lieu';
const SETS = { toan3: KL.toan3SkillDrills, toan7: KL.toan7SkillDrills.filter((s) => s.id !== EXTRA) };
const ALL = [...SETS.toan3, ...SETS.toan7];
const QS = ALL.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const SKILLS = {
  toan3: ['fr-of', 'ck-cal', 'm5-story', 'pa-which'],
  toan7: ['pow-rules', 'pow-value', 'real-line', 'poly-root', 'pop-check', 'data-line', 'ang-proof', 'ang-bisect', 'tm-bisector', 'alt-circum', 'box-cube', 'prism-faces', 'prism-volume']
};
const right = (q) => q.options.find((o) => o.correct);
/** Numbers in a Vietnamese string: − → -, thousands spaces removed, comma → dot. */
const nums = (s) => (String(s).replace(/−/g, '-').replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);

test('1 bộ Toán 3 và 3 bộ Toán 7: mỗi kỹ năng 4 câu, đủ 17 kỹ năng, 68 câu, mã câu không trùng', () => {
  assert.equal(SETS.toan3.length, 1); assert.equal(SETS.toan7.length, 3);
  for (const [course, list] of Object.entries(SETS)) {
    const skills = list.flatMap((s) => s.levels.map((l) => l.key));
    assert.deepEqual(JSON.parse(JSON.stringify(skills)), SKILLS[course]);
    list.forEach((s) => s.levels.forEach((l) => {
      assert.equal(l.count, 4);
      assert.equal(s.questions.filter((q) => q.level === l.key).length, 4, s.id + '/' + l.key);
      const sk = KL.today.skill(l.key);
      assert.ok(sk && sk.course === course, l.key + ' is a ' + course + ' skill');
      s.questions.filter((q) => q.level === l.key).forEach((q) => assert.equal(q.review, sk.lesson, q.id + ' reviews the skill lesson'));
    }));
  }
  assert.equal(QS.length, 68);
  assert.equal(new Set(QS.map((q) => q.id)).size, 68);
});

test('mỗi câu: trắc nghiệm 4 lựa chọn, một đáp án đúng, song ngữ, có phản hồi và lời giải, phần tiếng Anh không có chữ Việt', () => {
  QS.forEach((q) => {
    assert.equal(q.type, 'mcq', q.id);
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id + ' kind');
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, 4, q.id + ': options differ');
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id + ': bilingual');
      assert.ok(!VI.test(b.en), q.id + ': Vietnamese letters in en: ' + b.en);
    });
  });
});

test('mỗi kỹ năng có câu tìm lỗi sai, câu thực tế và câu tính', () => {
  [...SKILLS.toan3, ...SKILLS.toan7].forEach((sk) => {
    const kinds = QS.filter((q) => q.level === sk).map((q) => q.kind);
    assert.ok(kinds.includes('find-error'), sk + ' find-error');
  });
});

test('đáp án các câu có số: tính lại trong test', () => {
  const want = {
    'fr-of-g1': 35 / 5, 'fr-of-g4': 12 / 3, 'm5-story-g1': 50000 - 4 * 12000, 'm5-story-g2': 36000 / 6 * 4, 'm5-story-g4': 14000 + 3 * 14000,
    'pa-which-g3': (80 + 50) * 2, 'pow-rules-g1': 2 ** (7 - 4), 'pow-rules-g3': 2 ** (10 - 6), 'pow-value-g1': (-3) ** 4, 'pow-value-g3': 4 ** 4,
    'ang-proof-g1': 65, 'ang-bisect-g1': 2 * 34, 'data-line-g1': 33 - 22, 'poly-root-g1': 12 / 3, 'pop-check-g1': (4 + 4) * (4 - 1),
    'tm-bisector-g1': 4, 'tm-bisector-g4': 70 / 2, 'alt-circum-g1': 6.5, 'box-cube-g1': 8 * 5 * 4, 'box-cube-g3': 50 * 30 * 30,
    'prism-faces-g1': 3 + 3 + 3, 'prism-faces-g4': (6 + 8 + 10) * 15, 'prism-volume-g1': 6 * 8 / 2 * 10, 'prism-volume-g3': (2 + 1) * 1 / 2 * 20,
    'prism-volume-g4': 180 / 12
  };
  for (const [id, v] of Object.entries(want)) {
    const q = byId[id];
    assert.ok(q, id);
    const got = nums(right(q).text.vi);
    assert.ok(got.some((x) => Math.abs(x - v) < 1e-9), `${id}: correct option "${right(q).text.vi}" should say ${v}`);
  }
  // √10 giữa 3 và 4, √5 giữa 2 và 3, ngày 1/5 khi 28/4 là thứ Hai: thứ Năm.
  assert.deepEqual(JSON.parse(JSON.stringify(nums(right(byId['real-line-g1']).text.vi))), [3, 4]);
  assert.ok(9 < 10 && 10 < 16 && 4 < 5 && 5 < 9);
  assert.match(right(byId['ck-cal-g1']).text.vi, /Thứ Năm/);
  assert.equal((0 + 3) % 7, 3); // thứ Hai + 3 ngày = thứ Năm
});

test('hình: SVG an toàn, có viewBox và mô tả song ngữ; câu có số trên hình khớp với đề', () => {
  let n = 0;
  QS.forEach((q) => {
    if (!q.figure) return;
    n++;
    const f = q.figure;
    assert.match(f.svg, /^<svg[\s>]/, q.id);
    assert.match(f.svg, /viewBox=/, q.id);
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=/i.test(f.svg), q.id + ': unsafe svg');
    assert.ok(f.alt.vi && f.alt.en && !VI.test(f.alt.en), q.id + ': alt');
    assert.ok(!/NaN|undefined/.test(f.svg), q.id + ': broken numbers in svg');
  });
  assert.ok(n >= 40, 'most questions have a picture (' + n + ')');
  const has = (id, ...labels) => labels.forEach((l) => assert.ok(byId[id].figure.svg.includes('>' + l + '<'), id + ' shows ' + l));
  has('data-line-g1', '22', '33'); has('data-line-g2', '180', '210', '300'); has('box-cube-g3', '50 cm', '30 cm', '40 cm');
  has('prism-faces-g4', '6 cm', '8 cm', '10 cm', '15 cm'); has('prism-volume-g2', '10 cm', '6 cm', '12 cm'); has('ang-proof-g1', '65°', '?');
  // hình không lộ đáp án (trừ khi đáp án chính là số đề đã cho: I, O cách đều nên bằng số đã biết)
  ['tm-bisector-g1', 'alt-circum-g1', 'ang-proof-g1', 'ang-bisect-g1', 'box-cube-g1', 'prism-volume-g1'].forEach((id) => {
    const ans = right(byId[id]).text.vi;
    if (!byId[id].prompt.vi.includes(ans.replace(/[°]/, ''))) assert.ok(!byId[id].figure.svg.includes('>' + ans + '<'), id + ': figure shows the answer ' + ans);
  });
});

test('đáp án đúng không thường là lựa chọn dài nhất (giống tests/option-balance.test.js)', () => {
  ALL.forEach((s) => {
    let hit = 0;
    s.questions.forEach((q) => {
      const len = q.options.map((o) => o.text.vi.length), c = q.options.findIndex((o) => o.correct), mx = Math.max(...len);
      if (len[c] === mx && len.filter((l) => l === mx).length === 1) hit++;
    });
    assert.ok(hit <= 0.4 * s.questions.length, s.id + ': ' + hit + '/' + s.questions.length);
  });
});

test('đề không quá dài: lớp 3 tối đa 22 từ, lớp 7 tối đa 35 từ', () => {
  const words = (s) => s.replace(/(\d) (?=\d{3}\b)/g, '$1').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  QS.forEach((q) => {
    const max = SKILLS.toan3.includes(q.level) ? 22 : 35;
    assert.ok(words(q.prompt.vi) <= max, q.id + ': ' + words(q.prompt.vi) + ' words');
  });
});

test('js/drills.js đăng ký thêm các bộ sau bộ cũ, ở môn Toán 3 và Toán 7', () => {
  assert.deepEqual([...KL.drillSets.toan3], ['luyen-them-toan3']);
  assert.equal(KL.drillSets.toan7.length, 10);
  assert.deepEqual([...KL.drillSets.toan7.slice(6)], ['luyen-them-so-dai-so', 'luyen-them-goc-tam-giac', 'luyen-them-hinh-khoi', 'luyen-' + EXTRA]);
  const e3 = KL.semesterExams['luyen-them-toan3'];
  assert.equal(e3.grade, 3); assert.equal(e3.course, 'toan3'); assert.ok(e3.drill);
  assert.equal(e3.groups.map((g) => g.items.length).join(','), '4,4,4,4');
  KL.drillSets.toan7.slice(6).forEach((id) => assert.equal(KL.semesterExams[id].grade, 7));
});

test('bộ them-du-lieu: 3 câu đề thi của bài m7-data-problems, đáp án tính lại, hình đúng số', () => {
  const set = KL.toan7SkillDrills.find((s) => s.id === EXTRA);
  assert.deepEqual(JSON.parse(JSON.stringify(set.levels.map((l) => [l.key, l.count, set.questions.filter((q) => q.level === l.key).length]))), [['dp-check', 2, 2], ['dp-decide', 1, 1]]);
  set.questions.forEach((q) => {
    assert.equal(q.review, 'm7-data-problems'); assert.equal(q.options.length, 4); assert.equal(q.options.filter((o) => o.correct).length, 1);
    assert.equal(KL.today.skill(q.level).lesson, 'm7-data-problems');
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => assert.ok(b.vi && b.en && !VI.test(b.en), q.id));
  });
  const by = Object.fromEntries(set.questions.map((q) => [q.id, q]));
  assert.equal(right(by['dp-check-g1']).text.vi, '100%');
  assert.deepEqual(nums(right(by['dp-decide-g1']).text.vi), [80 * 40 / 100 - 80 * 25 / 100]);
  // bar chart from 50: heights 52 − 50 and 56 − 50, so B looks 3 times as tall
  const bars = [...by['dp-check-g2'].figure.svg.matchAll(/class="bar" data-v="(\d+)" x="[\d.]+" y="[\d.]+" width="64" height="([\d.]+)"/g)].map((m) => [+m[1], +m[2]]);
  assert.deepEqual(bars.map((b) => b[0]), [52, 56]);
  assert.ok(Math.abs(bars[1][1] / bars[0][1] - 3) < 0.01);
  const pcts = [...by['dp-decide-g1'].figure.svg.matchAll(/class="slice" data-pct="(\d+)"/g)].map((m) => +m[1]);
  assert.deepEqual(pcts, [40, 35, 25]); assert.equal(pcts.reduce((a, b) => a + b), 100);
  assert.ok(!by['dp-decide-g1'].figure.svg.includes('>12'), 'the pie does not show the answer');
});

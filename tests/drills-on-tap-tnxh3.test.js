/* Ôn tập Tự nhiên và Xã hội 3 bản hình (drills/tnxh3-on-tap.js + hình drills/tnxh3-hinh-1..4.js): 15 bộ, 43 kỹ năng, 86 câu, 12 trò chơi.
 * Kiểm khung, luật lớp 3 "hình là chính" (đề ≤ 14 tiếng, lựa chọn ≤ 6, phản hồi ≤ 20; câu nào cũng có hình; đáp án bằng hình không có chữ),
 * độ dài đáp án đúng không thành mẹo đoán, hình an toàn và đủ cỡ chữ, cách js/drills.js đăng ký (kèm trò chơi) và js/skill-map.js gắn kỹ năng. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true, exams: true });
const KL = env.KL;
['drills/toan7-skills.js', 'drills/toan-ky-nang-them.js', 'drills/tnxh3-hinh-1.js', 'drills/tnxh3-hinh-2.js', 'drills/tnxh3-hinh-3.js', 'drills/tnxh3-hinh-4.js',
  'drills/tnxh3-on-tap.js', 'js/drills.js', ...pathScripts()].forEach(env.run);
const SETS = KL.tnxh3ReviewDrills;
const QS = SETS.flatMap((s) => s.questions);
const GAMES = SETS.flatMap((s) => s.games);
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const words = (s) => s.trim().split(/\s+/).length;
const SAFE = /<script|\son\w+=|javascript:|<foreignObject|<image|href=/i;

test('15 bộ (mỗi bài một bộ), 43 kỹ năng, mỗi kỹ năng 2 câu đúng bài của kỹ năng, 86 câu, id không trùng', () => {
  assert.equal(SETS.length, 15);
  const skills = SETS.flatMap((s) => s.levels.map((l) => l.key));
  assert.equal(skills.length, 43);
  assert.equal(new Set(skills).size, 43);
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key);
    assert.deepEqual([...qs.map((q) => q.id)], [l.key + '-de1', l.key + '-de2']);
    const sk = KL.today.skill(l.key);
    assert.ok(sk, l.key);
    assert.deepEqual([...s.reviews], [sk.lesson], s.id);
    qs.forEach((q) => { assert.equal(q.review, sk.lesson, q.id); assert.ok(KL.lessons[q.review], q.review); });
  }));
  assert.equal(QS.length, 86);
  const all = Object.values(KL.semesterExams).flatMap((e) => e.groups.flatMap((g) => g.items.map((i) => i.question.id)));
  QS.forEach((q) => assert.equal(all.filter((x) => x === q.id).length, 1, q.id + ' unique across drills'));
});

test('mỗi câu: 3 lựa chọn, một đáp án đúng, song ngữ, tiếng Anh không có chữ Việt, ít chữ (đề ≤ 14, lựa chọn ≤ 6, phản hồi ≤ 20)', () => {
  const pos = [0, 0, 0];
  QS.forEach((q) => {
    assert.ok(['explain', 'find-error', 'what-if', 'real-world', 'connect'].includes(q.kind), q.id);
    assert.equal(q.options.length, 3, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, 3, q.id);
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
    });
    assert.ok(words(q.prompt.vi) <= 14, q.id + ' đề ' + words(q.prompt.vi));
    q.options.forEach((o) => { assert.ok(words(o.text.vi) <= 6, q.id + ' ' + o.text.vi); assert.ok(words(o.feedback.vi) <= 20, q.id + ' phản hồi'); });
    assert.ok(words(q.explain.vi) <= 20, q.id + ' giải thích');
    pos[q.options.findIndex((o) => o.correct)]++;
  });
  assert.deepEqual(pos, [29, 29, 28]);
  assert.ok(QS.filter((q) => q.kind === 'connect').length >= 20, 'câu kết nối kiến thức');
});

test('độ dài không lộ đáp án: đáp án đúng ngắn nhất hay dài nhất (duy nhất) ở rất ít câu', () => {
  const only = (q, pick) => {
    const w = q.options.map((o) => words(o.text.vi)), c = q.options.findIndex((o) => o.correct), m = pick(...w);
    return w[c] === m && w.filter((x) => x === m).length === 1;
  };
  assert.ok(QS.filter((q) => only(q, Math.min)).length <= 8, 'ngắn nhất: ' + QS.filter((q) => only(q, Math.min)).map((q) => q.id));
  assert.ok(QS.filter((q) => only(q, Math.max)).length <= 8, 'dài nhất: ' + QS.filter((q) => only(q, Math.max)).map((q) => q.id));
});

test('hình: câu nào cũng có hình 400 × 220; 28 câu trả lời bằng hình 200 × 140 không có chữ; an toàn, chữ đủ to, mô tả song ngữ', () => {
  const alt = (a, id) => { assert.ok(a && a.vi && a.en && !VI.test(a.en), id + ' alt'); };
  const fontOk = (s, id) => (s.match(/font-size="([\d.]+)"/g) || []).forEach((m) => assert.ok(+m.match(/[\d.]+/)[0] >= 17, id + ' ' + m));
  QS.forEach((q) => {
    assert.ok(q.figure, q.id + ' thiếu hình đề');
    assert.match(q.figure.svg, /^<svg viewBox="0 0 400 220"/, q.id);
    assert.ok(!SAFE.test(q.figure.svg) && !/NaN|undefined/.test(q.figure.svg), q.id);
    fontOk(q.figure.svg, q.id);
    alt(q.figure.alt, q.id);
  });
  const picQ = QS.filter((q) => q.options.some((o) => o.svg));
  assert.equal(picQ.length, 28);
  picQ.forEach((q) => q.options.forEach((o) => {
    assert.match(o.svg || '', /^<svg viewBox="0 0 200 140"/, q.id + ' mọi lựa chọn đều có hình');
    assert.ok(!/<text/.test(o.svg), q.id + ' hình đáp án không có chữ (chữ in dưới hình)');
    assert.ok(!SAFE.test(o.svg) && !/NaN|undefined/.test(o.svg), q.id);
    alt(o.alt, q.id);
  }));
});

test('12 trò chơi (6 xếp nhóm, 6 sắp thứ tự): thẻ nào cũng có hình không chữ, nhóm hợp lệ, phản hồi song ngữ', () => {
  assert.equal(GAMES.length, 12);
  assert.equal(GAMES.filter((g) => g.type === 'classify').length, 6);
  assert.equal(GAMES.filter((g) => g.type === 'order').length, 6);
  GAMES.forEach((g) => {
    [g.prompt, g.explain].forEach((b) => assert.ok(b.vi && b.en && !VI.test(b.en), g.id));
    g.items.forEach((it) => {
      assert.match(it.svg || '', /^<svg viewBox="0 0 200 140"/, g.id);
      assert.ok(!/<text/.test(it.svg) && !SAFE.test(it.svg), g.id);
      assert.ok(it.text.vi && it.text.en && !VI.test(it.text.en), g.id);
      assert.ok(words(it.text.vi) <= 5, g.id + ' ' + it.text.vi);
    });
    if (g.type === 'classify') {
      assert.ok(g.buckets.length >= 2 && g.buckets.length <= 3, g.id);
      assert.ok(g.items.length >= 4 && g.items.length <= 8, g.id);
      g.buckets.forEach((b) => assert.ok(g.items.some((it) => it.bucket === b.id), g.id + ' nhóm rỗng ' + b.id));
      g.items.forEach((it) => assert.ok(it.feedback.vi && it.feedback.en && !VI.test(it.feedback.en), g.id));
    } else {
      assert.ok(g.items.length >= 3 && g.items.length <= 6, g.id);
      assert.ok(g.wrongFeedback.vi && g.wrongFeedback.en, g.id);
    }
    assert.ok(SETS.find((s) => s.games.includes(g)).levels.some((l) => l.key === g.id.replace(/-game\d$/, '')), g.id + ' nằm trong bộ của kỹ năng');
  });
});

test('mọi hình đã vẽ đều được dùng, không thiếu không thừa', () => {
  const used = new Set();
  QS.forEach((q) => { used.add(q.id); q.options.forEach((o, i) => { if (o.svg) used.add(q.id + ':' + 'ABC'[i]); }); });
  GAMES.forEach((g) => g.items.forEach((it, i) => used.add(g.id + ':' + (i + 1))));
  assert.deepEqual(Object.keys(KL.tnxh3Art).filter((k) => !used.has(k)), []);
  assert.equal(Object.keys(KL.tnxh3Art).length, used.size);
});

test('js/drills.js đăng ký 15 bộ cho TNXH 3 (lớp 3, kèm trò chơi); js/skill-map.js gắn đủ 86 câu', () => {
  const ids = SETS.map((s) => 'luyen-' + s.id);
  assert.deepEqual([...KL.drillSets.tnxh3], [...ids]);
  ids.forEach((id, i) => {
    const e = KL.semesterExams[id];
    assert.equal(e.grade, 3); assert.equal(e.course, 'tnxh3');
    assert.equal(e.groups.reduce((a, g) => a + g.items.length, 0), SETS[i].questions.length);
    assert.equal(e.games, SETS[i].games);
  });
  SETS.forEach((s) => s.questions.forEach((q) => assert.equal(KL.skillMap.tags['luyen-' + s.id][q.id], q.level, q.id)));
});

/* Bộ luyện cho bốn bài lớp 2 mới, phần 5 (drills/toan2-bai-moi-5.js, tnxh2-bai-moi-5.js): 8 kĩ năng × 4 câu, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-5.js', 'drills/tnxh2-bai-moi-5.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan2BaiMoi5Drills, ...KL.tnxh2BaiMoi5Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const ok = (q) => q.options.find((o) => o.correct);
const say = (id) => ok(byId[id]).text.vi;
const D = (id) => byId[id].data;
const words = (s) => s.trim().split(/\s+/).length;
const num = (s) => +/\d+/.exec(s.replace(/(\d) (?=\d{3})/g, '$1'))[0];
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
/** Đáp án và hai lỗi hay gặp, tính bằng số. */
const is = (id, v, sai) => {
  assert.equal(num(say(id)), v, id);
  assert.deepEqual(byId[id].options.filter((o) => !o.correct).map((o) => num(o.text.vi)).sort((a, b) => a - b), sai.slice().sort((a, b) => a - b), id);
};

test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m2-(nl|sp)|s2-(hs|ev))-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.equal(l.count, 4); assert.deepEqual(qs.map((q) => q.id), ['de1', 'de2', 'tt1', 'tt2'].map((k) => l.key + '-' + k));
    qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
  }));
});

test('câu ngắn, 3 đáp án, song ngữ, chữ trong hình to; gợi ý không đọc ra đáp án', () => {
  QS.forEach((q) => {
    assert.equal(q.options.length, 3, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.ok(words(q.prompt.vi) <= 22, q.id); assert.ok(words(q.explain.vi) <= 25, q.id);
    q.options.forEach((o) => { assert.ok(words(o.text.vi) <= 6, q.id + ' ' + o.text.vi); assert.ok(words(o.feedback.vi) <= 25, q.id); });
    ['vi', 'en'].forEach((g) => {
      assert.equal(new Set(q.options.map((o) => o.text[g])).size, 3, q.id);
      [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[g] && t[g].trim(), q.id); assert.doesNotMatch(t[g], /[<>]|Con đã|113|114|115/, q.id); if (g === 'en') assert.doesNotMatch(t.en.replace(/Tú|Bình/g, ''), VI, q.id); });
      const re = new RegExp('(^|[^\\dA-Za-zÀ-ỹ])' + ok(q).text[g].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\dA-Za-zÀ-ỹ])', 'i');
      q.options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback[g], re, q.id));
    });
    if (q.figure) { assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 22), q.id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, q.id); }
  });
  assert.equal(QS.filter((q) => q.figure).length, 23);
});

test('đáp án đúng rải đều ba chỗ, không luôn dài nhất hay ngắn nhất', () => {
  const at = [0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); at.forEach((n) => assert.ok(n >= 9 && n <= 12, at.join()));
  ['vi', 'en'].forEach((g) => {
    let dài = 0, ngắn = 0;
    QS.forEach((q) => { const a = ok(q).text[g].length, b = q.options.filter((o) => !o.correct).map((o) => o.text[g].length); if (a > Math.max(...b)) dài++; if (a < Math.min(...b)) ngắn++; });
    assert.ok(dài <= 32 / 3 && ngắn <= 32 / 3, g + ' ' + dài + ' ' + ngắn);
  });
});

const ô = (c) => (c.vi || c);
const số = (c) => +ô(c).replace(/\D/g, '');
const cột = (id) => D(id).hang.map((r) => số(r[1]));
const vạch = (id) => D(id).o.map(ô);
const verdict = (id) => assert.match(say(id), /^Sai/, id);

test('tia số: các vạch cách đều, đáp án tính lại từ các vạch đã cho', () => {
  /** Tìm số ở ô trống: thử mọi số, chỉ giữ số làm cho các vạch cách đều. */
  const điền = (id) => { const v = vạch(id), i = v.indexOf('…'), r = []; for (let x = 0; x <= 100; x++) { const a = v.map((c, k) => (k === i ? x : số(c))); if (a.every((n, k) => !k || (n - a[k - 1] === a[1] - a[0] && n > a[k - 1]))) r.push(x); } assert.equal(r.length, 1, id); return r[0]; };
  const bước = vạch('m2-nl-read-de1').map(Number); assert.ok(bước.every((n, i) => !i || n - bước[i - 1] === 10)); is('m2-nl-read-de1', 10, [1, bước.length]);
  is('m2-nl-read-de2', điền('m2-nl-read-de2'), [26, 28]); is('m2-nl-read-tt1', điền('m2-nl-read-tt1'), [37, 40]);
  const ai = Object.fromEntries(D('m2-nl-read-tt2').hang.map((r) => [ô(r[0]), số(r[1])])); assert.ok(ai['Đức'] > ai.Huy); assert.equal(say('m2-nl-read-tt2'), 'Đúng, vì ' + ai['Đức'] + ' lớn hơn ' + ai.Huy);
  is('m2-nl-next-de1', điền('m2-nl-next-de1'), [29, 18]); assert.equal(num(say('m2-nl-next-de1')), 28 - 1); is('m2-nl-next-de2', 73 + 1, [72, 83]);
  const vé = D('m2-nl-next-tt1').hang.map((r) => ô(r[1])); assert.equal(+vé[2] - +vé[0], 2); is('m2-nl-next-tt1', +vé[0] + 1, [18, 29]);
  is('m2-nl-next-tt2', 60 - 1, [+vạch('m2-nl-next-tt2')[vạch('m2-nl-next-tt2').indexOf('60') - 1], 60 + 1]); verdict('m2-nl-next-tt2');
});

test('tổng, hiệu: đáp án và lỗi làm nhầm phép tính, không nhớ, không vượt 100', () => {
  const thẳng = (a, b, op) => (op === '+' ? a % 10 + b % 10 < 10 && a + b <= 100 : a % 10 >= b % 10 && a > b);
  const phép = byId['m2-sp-sum-de1'].options.map((o) => { const m = /(\d+) ([+−]) (\d+)/.exec(o.text.vi); assert.ok(thẳng(+m[1], +m[3], m[2])); return [o, m[2], m[2] === '+' ? +m[1] + +m[3] : m[1] - m[3]]; });
  assert.deepEqual(phép.filter((p) => p[1] === '+' && p[2] === 76).map((p) => p[0].correct), [true]); assert.equal(phép.filter((p) => p[2] === 76).length, 2);
  const [a, b] = cột('m2-sp-sum-tt1'), [c, d] = cột('m2-sp-sum-tt2'), [e, f] = cột('m2-sp-diff-de1'), [g, h] = cột('m2-sp-diff-tt1'), [k, l] = cột('m2-sp-diff-tt2');
  [[a, b], [c, d]].forEach((p) => assert.ok(thẳng(...p, '+'))); [[e, f], [g, h], [k, l]].forEach((p) => assert.ok(thẳng(...p, '−')));
  is('m2-sp-sum-tt1', a + b, [b - a, 28]); is('m2-sp-sum-tt2', c + d, [Math.max(c, d), d - c]); verdict('m2-sp-sum-tt2');
  is('m2-sp-diff-de1', e - f, [e + f, 67]); is('m2-sp-diff-tt1', g, [h, g - h]); is('m2-sp-diff-tt2', k - l, [k + l, k - l - 10]); verdict('m2-sp-diff-tt2');
  assert.equal(41 + 36, 77); assert.equal(say('m2-sp-sum-de2'), 'Số hạng'); assert.equal(96 - 42, 54); assert.equal(say('m2-sp-diff-de2'), 'Số bị trừ');
});

test('nhà sạch, phòng ngộ độc: đáp án là việc an toàn, không việc nào bắt bé tự chạm chất tẩy hay thuốc', () => {
  assert.deepEqual(D('s2-hs-poison-de1').hang.filter((r) => ô(r[1]) === 'Cạnh bánh').map((r) => ô(r[0])), [say('s2-hs-poison-de1')]);
  assert.deepEqual(D('s2-hs-clean-de1').hang.filter((r) => ô(r[1]) === 'Để hở').map((r) => ô(r[0])), [say('s2-hs-clean-de1')]);
  const [nhãn, ăn] = cột('s2-hs-poison-tt2'); assert.ok(ăn > nhãn); verdict('s2-hs-poison-tt2');
  Object.entries({ 'poison-de2': 'Báo bà cất lên cao', 'poison-tt1': 'Chưa, em bé với tới được', 'clean-de2': 'Giặt khăn rồi phơi khô', 'clean-tt1': 'Đổ rác bếp gọn gàng', 'clean-tt2': 'Nhanh bị ôi thiu hơn' }).forEach(([k, v]) => assert.equal(say('s2-hs-' + k), v));
});

test('sự kiện ở trường: việc hợp với bạn đọc được từ bảng, gặp dây điện thì báo thầy cô', () => {
  assert.deepEqual(D('s2-ev-purpose-tt1').hang.filter((r) => ô(r[1]) === 'Chữ đẹp').map((r) => ô(r[0])), [say('s2-ev-purpose-tt1')]);
  assert.deepEqual(D('s2-ev-safety-de1').hang.filter((r) => /^Chen/.test(ô(r[1]))).map((r) => ô(r[0])), [say('s2-ev-safety-de1')]);
  Object.entries({ 'purpose-de1': 'Giúp các bạn có đồ học', 'purpose-de2': 'Chia nhau tưới cây', 'purpose-tt2': 'Sai, góp ít vẫn quý', 'safety-de2': 'Đi chậm từng bậc, không đẩy', 'safety-tt1': 'Ngồi gọn đúng hàng ghế', 'safety-tt2': 'Chưa, cần báo thầy cô' }).forEach(([k, v]) => assert.equal(say('s2-ev-' + k), v));
});

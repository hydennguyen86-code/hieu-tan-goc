/* Bộ luyện cho bốn bài lớp 2 mới, phần 6 (drills/toan2-bai-moi-6.js, tnxh2-bai-moi-6.js): 8 kĩ năng × 4 câu, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-6.js', 'drills/tnxh2-bai-moi-6.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan2BaiMoi6Drills, ...KL.tnxh2BaiMoi6Drills]);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m2-(pt|tp)|s2-(hc|tr))-/.test(s.id));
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
  assert.equal(QS.filter((q) => q.figure).length, 26);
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
const bảng = (id) => Object.fromEntries(D(id).hang.map((r) => r.map(ô)));
const verdict = (id) => assert.match(say(id), /^Sai/, id);

test('điểm và đường: tính lại từ toạ độ, mỗi câu đúng một đáp án', () => {
  const P = (id) => Object.fromEntries(D(id).diem.map((p) => [p[0], p]));
  const hàng = (m, [a, b, c]) => { const [x, y, z] = [m[a], m[b], m[c]]; return (y[1] - x[1]) * (z[2] - x[2]) === (y[2] - x[2]) * (z[1] - x[1]); };
  const bộ = (s) => s.match(/[A-Z]/g);
  ['de1', 'de2'].forEach((k) => { const id = 'm2-pt-collinear-' + k, m = P(id); byId[id].options.forEach((o) => assert.equal(hàng(m, bộ(o.text.vi)), (k === 'de1') === !!o.correct, o.text.vi)); });
  const đinh = P('m2-pt-collinear-tt1'); byId['m2-pt-collinear-tt1'].options.forEach((o) => assert.equal(hàng(đinh, ['P', 'Q', o.text.vi.slice(-1)]), !!o.correct, o.text.vi));
  assert.ok(hàng(P('m2-pt-collinear-tt2'), ['E', 'G', 'H']) && hàng(P('m2-pt-collinear-tt2'), ['E', 'G', 'K']));
  QS.filter((q) => /^m2-pt-collinear/.test(q.id)).forEach((q) => assert.doesNotMatch(q.figure.svg, /data-part="(doan|duong|cong)"/, q.id));
  const TÊN = { doan: 'Đoạn thẳng', duong: 'Đường thẳng', cong: 'Đường cong' };
  [['de1', 'CD'], ['de2', 'PQ'], ['tt1', 'KL']].forEach(([k, n]) => assert.equal(say('m2-pt-identify-' + k), TÊN[D('m2-pt-identify-' + k).net.find((x) => x[1] + x[2] === n)[0]] + ' ' + n));
  assert.equal(D('m2-pt-identify-tt2').net[0][0], 'duong'); verdict('m2-pt-identify-tt2');
});

test('hình điểm: đoạn thẳng dừng ở hai chấm, đường thẳng chạm hai mép khung', () => {
  QS.filter((q) => q.data && q.data.loai === 'diem').forEach((q) => {
    const svg = q.figure.svg, at = Object.fromEntries(q.data.diem.map((p) => [p[0], [20 + p[1] * 30, 212 - p[2] * 32]]));
    assert.equal((svg.match(/data-part="dot"/g) || []).length, q.data.diem.length, q.id);
    q.data.net.filter((n) => n[0] !== 'cong').forEach((n) => {
      const l = [...svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*data-part="(doan|duong)"/g)].filter((m) => m[5] === n[0]);
      assert.equal(l.length, 1, q.id); const [x1, y1, x2, y2] = l[0].slice(1, 5).map(Number);
      if (n[0] === 'doan') assert.deepEqual([x1, y1, x2, y2], [...at[n[1]], ...at[n[2]]], q.id);
      else [[x1, y1], [x2, y2]].forEach(([x, y]) => assert.ok([16, 384].includes(x) || [10, 206].includes(y), q.id));
    });
  });
});

test('nhân, chia: đáp án và lỗi làm nhầm phép tính, chỉ dùng bảng 2 và bảng 5', () => {
  const thẻ = (id) => bảng(id)['Thẻ B'].match(/\d+/g).map(Number);
  const [a, b, c] = thẻ('m2-tp-mul-de1'); assert.equal(a * b, c); assert.equal(say('m2-tp-mul-de1'), 'Tích');
  const [d, e, f] = thẻ('m2-tp-div-de1'); assert.equal(d / e, f); assert.notEqual(e, f); assert.equal(say('m2-tp-div-de1'), 'Số bị chia');
  const [g, h] = D('m2-tp-mul-de2').hang[1].map(số); is('m2-tp-mul-de2', g * h, [g + h, g * (h - 1)]);
  const nhóm = (id) => { const k = D(id).hang.map((r) => r.soHinh); assert.equal(new Set(k).size, 1, id); return [k[0], k.length]; };
  const [i, j] = nhóm('m2-tp-mul-tt1'); is('m2-tp-mul-tt1', i * j, [i + j, i * (j - 1)]);
  const [k, l] = nhóm('m2-tp-mul-tt2'); is('m2-tp-mul-tt2', k * l, [k + l, k * (l - 1)]); verdict('m2-tp-mul-tt2');
  const q = bảng('m2-tp-div-de2'); is('m2-tp-div-de2', q['Số bị chia'] / q['Số chia'], [q['Số bị chia'] - q['Số chia'], q['Số bị chia'] / q['Số chia'] - 1]);
  const [m, n, o] = D('m2-tp-div-tt1').hang.map((r) => số(r[1])); assert.equal(m / n, o); is('m2-tp-div-tt1', o, [m, n]);
  assert.equal(say('m2-tp-div-tt2'), 'Sai, 8 là thương'); [a, g, i, k, e, n].forEach((x) => assert.ok([2, 5].includes(x)));
});

test('nơi sống và giao thông: đáp án đọc được từ bảng, không bảo bé tự nhặt kính hay thả vật nuôi', () => {
  assert.equal(bảng('s2-hc-impact-de1')[say('s2-hc-impact-de1')], 'Mương nước'); assert.equal(bảng('s2-hc-impact-tt2')['Ngừng đổ nước bẩn'], 'Chưa');
  const xe = bảng('s2-tr-classify-de1'); byId['s2-tr-classify-de1'].options.forEach((o) => assert.equal(xe[o.text.vi] === 'Có' && o.text.vi !== 'Xe đạp', !!o.correct));
  assert.equal(D('s2-tr-classify-tt1').o.length, num(say('s2-tr-classify-tt1'))); assert.equal(bảng('s2-tr-choose-de2')['Đảo nhỏ'], 'Đường thuỷ'); assert.equal(bảng('s2-tr-choose-de1')['?'], 'Đường ray');
  Object.entries({ 's2-hc-impact-de2': 'Đất trôi, nước đục', 's2-hc-impact-tt1': 'Đốt túi nhựa', 's2-hc-impact-tt2': 'Chưa, nước còn bẩn', 's2-hc-action-de1': 'Để hoa trên cây nhé', 's2-hc-action-de2': 'Báo người lớn dọn', 's2-hc-action-tt1': 'Gửi người biết chăm', 's2-hc-action-tt2': 'Sai, cần rửa xà phòng', 's2-tr-classify-de2': 'Tàu hoả', 's2-tr-classify-tt2': 'Sai, là đường thuỷ', 's2-tr-choose-de1': 'Nhà ga', 's2-tr-choose-de2': 'Tàu thuỷ', 's2-tr-choose-tt1': 'Ghe chở hàng', 's2-tr-choose-tt2': 'Xe tải thùng kín' }).forEach(([k, v]) => assert.equal(say(k), v));
});

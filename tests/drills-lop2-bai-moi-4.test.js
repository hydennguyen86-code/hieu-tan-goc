/* Bộ luyện cho bốn bài lớp 2 mới, phần 4 (drills/toan2-bai-moi-4.js, tnxh2-bai-moi-4.js): 8 kĩ năng × 4 câu, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-4.js', 'drills/tnxh2-bai-moi-4.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan2BaiMoi4Drills, ...KL.tnxh2BaiMoi4Drills]);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m2-(at|mo)|s2-(ur|sh))-/.test(s.id));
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
  assert.equal(QS.filter((q) => q.figure).length, 28);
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
const tổng = (a) => a.reduce((x, y) => x + y, 0);
const cộtSố = (id) => D(id).hang.map((r) => số(r[1]));

test('cộng, trừ trong 1 000: đáp án và lỗi hay gặp tính lại từ bảng, đổi nhiều nhất một lần', () => {
  const ghép = (id) => D(id).hang.map((r) => +r.map(ô).join('')), chữ = (n) => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
  const lầnNhớ = (a, b) => { let n = 0, c = 0; [2, 1, 0].forEach((i) => { c = chữ(a)[i] + chữ(b)[i] + c >= 10 ? 1 : 0; n += c; }); return n; };
  const lầnĐổi = (a, b) => { let n = 0, c = 0; [2, 1, 0].forEach((i) => { c = chữ(a)[i] - c < chữ(b)[i] ? 1 : 0; n += c; }); return n; };
  const ngược = (a, b) => +chữ(a).map((x, i) => Math.abs(x - chữ(b)[i])).join('');
  const [a1, b1] = ghép('m2-at-add-de1'), [a2, b2] = cộtSố('m2-at-add-de2'), [a3, b3] = cộtSố('m2-at-add-tt1'), [a4, b4] = cộtSố('m2-at-add-tt2');
  [[a1, b1], [a2, b2], [a3, b3], [a4, b4]].forEach(([a, b]) => assert.ok(a + b <= 1000 && lầnNhớ(a, b) <= 1));
  is('m2-at-add-de1', a1 + b1, [a1 + b1 - 10, a1 + b1 + 90]); is('m2-at-add-de2', a2 + b2, [a2 + b2 - 100, a2 + b2 + 10]);
  const tròn = (n) => Math.round(n / 100) * 100; is('m2-at-add-tt1', tròn(a3) + tròn(b3), [600, 800]);
  assert.equal(a4 + b4, 694); assert.match(say('m2-at-add-tt2'), /^Đúng/);
  const [c1, d1] = ghép('m2-at-sub-de1'), [c2, d2] = cộtSố('m2-at-sub-de2'), [c3, d3] = cộtSố('m2-at-sub-tt1');
  assert.deepEqual([lầnĐổi(c1, d1), lầnĐổi(c2, d2), lầnĐổi(c3, d3)], [1, 0, 1]);
  is('m2-at-sub-de1', c1 - d1, [c1 - d1 + 10, ngược(c1, d1)]); is('m2-at-sub-de2', c2 - d2, [c2 - d2 - 10, c2 - d2 - 100]); is('m2-at-sub-tt1', c3 - d3, [c3 - d3 + 10, ngược(c3, d3)]);
  assert.equal(ngược(673, 249), 436); assert.notEqual(673 - 249 + 10, 436); assert.equal(say('m2-at-sub-tt2'), 'Lấy 9 trừ 3 đơn vị');   // đúng một lỗi ra được 436
});

test('tiền tập đếm: tổng tính lại từ loại tờ và số tờ, không quá 1 000 đồng', () => {
  const tiền = (id) => Object.fromEntries(D(id).hang.map((r) => { const g = r.slice(-2).map(số); return [ô(r[0]), g[0] * g[1]]; }));
  const hơn = (h) => Object.keys(h).filter((k) => h[k] === Math.max(...Object.values(h)));
  ['read-de1', 'read-de2', 'read-tt1', 'read-tt2', 'count-tt2'].forEach((k) => Object.values(tiền('m2-mo-' + k)).forEach((v) => assert.ok(v > 0 && v <= 1000, k)));
  assert.deepEqual(hơn(tiền('m2-mo-read-de1')).map((k) => 'Loại ' + k), [say('m2-mo-read-de1')]);
  assert.equal(hơn(tiền('m2-mo-read-de2')).length, 2); assert.equal(say('m2-mo-read-de2'), 'Hai khay bằng nhau');
  ['read-tt1', 'read-tt2'].forEach((k) => assert.deepEqual(hơn(tiền('m2-mo-' + k)).map((x) => x + ' nhiều hơn'), [say('m2-mo-' + k)]));
  const tờ = tổng(D('m2-mo-count-de1').hang.map((r) => r.soHinh)); assert.equal(D('m2-mo-count-de1').moiHinh, 1); is('m2-mo-count-de1', tờ * 200, [(tờ - 1) * 200, tờ * 100]);
  is('m2-mo-count-de2', 1000 / 200, [2, 4]);
  const GỒM = { 'Một': 1, 'Hai': 2 }, giá = (s) => tổng(s.toLowerCase().split(',').map((x) => { const m = /(một|hai) tờ (\d+)/.exec(x.trim()); return (m[1] === 'hai' ? GỒM.Hai : GỒM['Một']) * +m[2]; }));
  const chong = cộtSố('m2-mo-count-tt1')[0]; assert.deepEqual(byId['m2-mo-count-tt1'].options.filter((o) => giá(o.text.vi) === chong).map((o) => o.text.vi), [say('m2-mo-count-tt1')]);
  is('m2-mo-count-tt2', tổng(Object.values(tiền('m2-mo-count-tt2'))), [800, 900]); assert.match(say('m2-mo-count-tt2'), /^Sai/);
});

test('nước tiểu: ô trống đúng thứ tự thận, ống dẫn, bóng đái, ống đái', () => {
  const ĐƯỜNG = ['Hai quả thận', 'Hai ống dẫn', 'Bóng đái', 'Ống đái'], dãy = (id) => D(id).o.map((x) => x.vi);
  assert.deepEqual(dãy('s2-ur-organs-de1').map((x) => (x === '…' ? say('s2-ur-organs-de1') : x)), ĐƯỜNG);
  assert.deepEqual(dãy('s2-ur-organs-tt2'), ĐƯỜNG); assert.match(say('s2-ur-organs-tt2'), /^Đúng/);
  assert.equal(D('s2-ur-organs-de2').hang.find((r) => ô(r[1]) === '…')[0].vi, 'Bóng đái'); assert.equal(say('s2-ur-organs-de2'), 'Chứa nước tiểu'); assert.equal(say('s2-ur-organs-tt1'), 'Vào máu trước');
  Object.entries({ de1: 'Cách 1', de2: 'Đi tiểu trước khi ngủ', tt1: 'Uống thêm nước lọc', tt2: 'Đúng, mầm bệnh rất nhỏ' }).forEach(([k, v]) => assert.equal(say('s2-ur-care-' + k), v));
});

test('mua hàng: hạn dùng, bao bì, giá tính lại từ bảng và tháng trong đề', () => {
  const mua = (id) => { const nay = +/tháng (\d+)/.exec(byId[id].prompt.vi)[1], cột = D(id).cot.map((c) => c.vi); let r = D(id).hang.map((h) => Object.fromEntries(h.map((c, i) => [cột[i], ô(c)])));
    r.forEach((x) => assert.notEqual(số(x['Hạn dùng']), nay, id)); r = r.filter((x) => số(x['Hạn dùng']) > nay && (!x['Bao bì'] || x['Bao bì'] === 'Nguyên'));
    if (cột.includes('Giá')) r = r.filter((x) => số(x['Giá']) === Math.min(...r.map((y) => số(y['Giá'])))); return r.map((x) => x[cột[0]]); };
  assert.deepEqual(mua('s2-sh-select-de1'), [say('s2-sh-select-de1')]); assert.deepEqual(mua('s2-sh-select-de2'), [say('s2-sh-select-de2')]);
  assert.deepEqual(mua('s2-sh-select-tt1'), []); assert.equal(say('s2-sh-select-tt1'), 'Không chọn hộp nào'); assert.match(say('s2-sh-select-tt2'), /^Được/);
  Object.entries({ de1: 'Ghi món đang cần', de2: 'Áo mưa vì đang cần', tt1: 'Thước kẻ để dùng học', tt2: 'Sai, trả tiền rồi mới ra' }).forEach(([k, v]) => assert.equal(say('s2-sh-order-' + k), v));
});

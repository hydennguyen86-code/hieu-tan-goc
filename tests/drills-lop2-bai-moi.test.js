/* Bộ luyện cho bốn bài lớp 2 mới (drills/toan2-bai-moi-1.js, tnxh2-bai-moi-1.js): 8 kĩ năng × 4 câu, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-1.js', 'drills/tnxh2-bai-moi-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan2BaiMoi1Drills, ...KL.tnxh2BaiMoi1Drills]);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m2-(tm|nk|ck)|s2-fl)-/.test(s.id));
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

test('nhân, chia bảng 2 và bảng 5: tính lại từ hình', () => {
  const hàng = (id, tên) => D(id).hang.find((r) => r.nhan.vi === tên).soHinh, cột = (id, tên) => D(id).cot.find((c) => c.nhan.vi === tên).so;
  is('m2-tm-mul-de1', D('m2-tm-mul-de1').moiHinh * hàng('m2-tm-mul-de1', 'Giỏ B'), [2 + 6, 6]);
  is('m2-tm-mul-de2', D('m2-tm-mul-de2').moiHinh * hàng('m2-tm-mul-de2', 'Vườn Mai'), [5 + 7, 5 * 6]);
  is('m2-tm-mul-tt1', 2 * 9, [9 + 2, 2 * 8]);
  const khay = D('m2-tm-mul-tt2').hang.map((r) => +(r[1].vi || r[1])); assert.deepEqual(khay, [5, 5, 5, 5]); assert.equal(khay.reduce((a, b) => a + b), 5 * 4); assert.equal(say('m2-tm-mul-tt2'), 'Đúng, và bằng 5 × 4');
  is('m2-tm-div-de1', cột('m2-tm-div-de1', 'Rổ B') / 5, [cột('m2-tm-div-de1', 'Rổ C') / 5, 25 - 5]);
  is('m2-tm-div-de2', 16 / 2, [16 - 2, 7]);
  is('m2-tm-div-tt1', cột('m2-tm-div-tt1', 'Lớp 2B') / 5, [cột('m2-tm-div-tt1', 'Lớp 2C') / 5, cột('m2-tm-div-tt1', 'Lớp 2A') / 5]);
  const [trước, sau] = D('m2-tm-div-tt2').hang.map((r) => 20 / num(r[1].vi)); assert.ok(sau < trước); assert.equal(say('m2-tm-div-tt2'), 'Ít hộp hơn');
});

test('số đến 1 000: ghép trăm, chục, đơn vị và so sánh', () => {
  const [t, c, d] = D('m2-nk-read-de1').hang.map((r) => r.soHinh); is('m2-nk-read-de1', 100 * t + 10 * c + d, [680, 68]);
  const thẻ = D('m2-nk-read-de2').hang[1].map((x) => x.vi || x); assert.deepEqual(thẻ, ['B', '7', '0', '3']); assert.equal(say('m2-nk-read-de2'), 'Bảy trăm linh ba');
  is('m2-nk-read-tt1', 800 + 40 + 5, [854, 8045]); assert.match(say('m2-nk-read-tt2'), /1 000/); assert.match(ok(byId['m2-nk-read-tt2']).text.en, /1,000/);
  const bảng = (id) => D(id).hang.map(([a, b]) => [a.vi, +(b.vi || b)]).sort((x, y) => x[1] - y[1]);
  assert.equal(say('m2-nk-cmp-de1'), bảng('m2-nk-cmp-de1').pop()[0]); assert.equal(say('m2-nk-cmp-tt1'), bảng('m2-nk-cmp-tt1')[0][0]);
  const ô = D('m2-nk-cmp-de2').o.map((x) => +x.vi); is('m2-nk-cmp-de2', ô[1] + 100, [ô[1] + 10, ô[1] + 110]); assert.equal(ô[3], ô[1] + 200);
  assert.ok(683 > 638); assert.match(say('m2-nk-cmp-tt2'), /^Đúng/);
});

test('đồng hồ: kim vẽ đúng góc; tờ lịch khớp lịch thật', () => {
  QS.filter((q) => q.data && q.data.loai === 'dong-ho').forEach((q) => q.data.mat.forEach((m, i) => {
    const góc = (tay) => { const L = [...q.figure.svg.matchAll(/<line[^>]*data-hand="(\w+)"[^>]*>/g)].filter((x) => x[1] === tay)[i][0], v = (k) => +new RegExp(' ' + k + '="([-\\d.]+)"').exec(L)[1]; return (Math.atan2(v('x2') - v('x1'), v('y1') - v('y2')) * 180 / Math.PI + 360) % 360; };
    assert.ok(Math.abs(góc('hour') - ((m.gio % 12) * 30 + m.phut / 2)) < 1, q.id); assert.ok(Math.abs(góc('minute') - m.phut * 6) < 1, q.id);
  }));
  const giờ = (id, k = 0) => D(id).mat[k];
  assert.equal(say('m2-ck-time-de1'), `${giờ('m2-ck-time-de1').gio} giờ ${giờ('m2-ck-time-de1').phut} phút`);
  assert.equal(say('m2-ck-time-de2'), `${giờ('m2-ck-time-de2').gio + 12} giờ 30 phút`);
  assert.deepEqual([0, 1].map((k) => giờ('m2-ck-time-tt1', k).gio + 12 === 19), [false, true]); assert.equal(say('m2-ck-time-tt1'), 'Chuyến B');
  assert.deepEqual([giờ('m2-ck-time-tt2').gio, giờ('m2-ck-time-tt2').phut], [1, 30]); assert.equal(say('m2-ck-time-tt2'), 'Đúng, 1 giờ rưỡi');
  const THU = { CN: 0, T2: 1, T3: 2, T4: 3, T5: 4, T6: 5, T7: 6 };
  [['m2-ck-calendar-de1', 3], ['m2-ck-calendar-de2', 8]].forEach(([id, tháng]) => D(id).hang.forEach((r) => r.forEach((n, i) => assert.equal(new Date(2025, tháng, +(n.vi || n)).getDay(), THU[D(id).cot[i].vi], id))));
  assert.equal(new Date(2025, 3, 16).getDay(), 3); assert.equal(say('m2-ck-calendar-de1'), 'Thứ Tư');
  is('m2-ck-calendar-de2', 13 + 7, [14, 19]); is('m2-ck-calendar-tt1', 5 + 4, [8, 10]);
  assert.equal(new Date(2025, 4, 0).getDate(), 30); assert.equal(say('m2-ck-calendar-tt2'), 'Sai, chỉ có 30 ngày');
});

test('lũ và sạt lở: đáp án khớp bài, luôn chọn chỗ cao và gọi người lớn', () => {
  const đồi = D('s2-fl-cause-de1').hang; assert.equal(đồi.filter((r) => r.soHinh === 0).length, 1); assert.equal(say('s2-fl-cause-de1'), đồi.find((r) => r.soHinh === 0).nhan.vi);
  Object.entries({ 's2-fl-cause-de2': 'Nước đổ xuống sông', 's2-fl-cause-tt1': 'Đất đỡ bị trôi hơn', 's2-fl-cause-tt2': 'Nguy cơ tăng cao', 's2-fl-safety-de1': 'Bờ suối', 's2-fl-safety-de2': 'Nơi C', 's2-fl-safety-tt1': 'Bỏ lại, gọi người lớn', 's2-fl-safety-tt2': 'Bước 2 chưa an toàn' }).forEach(([k, v]) => assert.equal(say(k), v));
  assert.equal(D('s2-fl-safety-de2').hang[2][1].vi, 'Nhà tầng cao');
});

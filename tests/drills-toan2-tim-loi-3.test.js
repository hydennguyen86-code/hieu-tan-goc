/* Bộ luyện Toán 2 tìm chỗ nhầm và đổi một dữ kiện, phần 3 (drills/toan2-tim-loi-3.js): 8 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-tim-loi-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan2TimLoi3Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m2-(ck|le|pg|ch)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.equal(l.count, 4); assert.deepEqual(qs.map((q) => q.id), ['tt5', 'tt6', 'tt7', 'tt8'].map((k) => l.key + '-' + k));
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
  const at = [0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); at.forEach((n) => assert.ok(n >= 10 && n <= 11, at.join()));
  ['vi', 'en'].forEach((g) => {
    let dài = 0, ngắn = 0;
    QS.forEach((q) => { const a = ok(q).text[g].length, b = q.options.filter((o) => !o.correct).map((o) => o.text[g].length); if (a > Math.max(...b)) dài++; if (a < Math.min(...b)) ngắn++; });
    assert.ok(dài <= 32 / 3 && ngắn <= 32 / 3, g + ' ' + dài + ' ' + ngắn);
  });
});

const ô = (c) => (c.vi || c);
const các = (s) => (ô(s).replace(/(\d) (?=\d{3}(\D|$))/g, '$1').match(/\d+/g) || []).map(Number);
const cột = (id) => D(id).hang.map((r) => các(r[1])[0]);
const tổng = (x) => x.reduce((a, b) => a + b, 0);
const đề = (id) => các(byId[id].prompt.vi);

test('bài của bạn: 3 câu đúng hết, 5 câu có đúng một ô nhầm; ô đem làm phương án sai tự nó đúng', () => {
  const T = QS.filter((q) => q.id.endsWith('tt5')), đếm = {}; assert.equal(T.length, 8);
  T.forEach((q) => { assert.equal(q.data.loai, 'day'); assert.deepEqual(q.data.o.map((x) => ô(x).slice(0, 2)), ['1)', '2)', '3)'], q.id); q.options.forEach((o) => assert.match(o.text.vi, /^(Đúng cả ba ô|Nhầm ở ô [123])$/)); assert.ok(q.options.some((o) => o.text.vi === 'Đúng cả ba ô')); const k = ok(q).text.vi; đếm[k] = (đếm[k] || 0) + 1; });
  assert.deepEqual(đếm, { 'Đúng cả ba ô': 3, 'Nhầm ở ô 1': 1, 'Nhầm ở ô 2': 2, 'Nhầm ở ô 3': 2 });
  /* Mọi phép tính viết trong ô được tính lại; ô nào sai phải là ô đã nhầm hoặc ô theo sau nó. */
  const xét = (s) => { const m = /(\d+) ([+−×:]) (\d+) = (\d+)/.exec(s.replace(/(\d) (?=\d{3}(\D|$))/g, '$1')); if (!m) return true; const [a, b, c] = [+m[1], +m[3], +m[4]]; return { '+': a + b, '−': a - b, '×': a * b, ':': a / b }[m[2]] === c; };
  T.forEach((q) => q.data.o.forEach((x, i) => { const n = các(say(q.id))[0]; if (!n || i + 1 < n) assert.ok(xét(ô(x)), q.id + ' ô ' + (i + 1)); }));
  assert.equal(16 - 12, các(byId['m2-ck-time-tt5'].explain.vi).at(-1)); assert.ok(!/100/.test(ô(D('m2-le-units-tt5').o[0])));
  const vạch = D('m2-le-measure-tt5').o.map((x) => các(x).at(-1)); assert.notEqual(vạch[2], vạch[1] - vạch[0]);
  const [mèo, chó, con] = đề('m2-pg-compare-tt5'); assert.notEqual(các(D('m2-pg-compare-tt5').o[2]).at(-1), (mèo - chó) * con); assert.match(byId['m2-pg-compare-tt5'].explain.vi, new RegExp('= ' + (mèo - chó) * con + ' con'));
});

test('đồng hồ và lịch: tính lại từ mặt đồng hồ và từ ngày', () => {
  const m = D('m2-ck-time-tt6').mat[0]; assert.equal(say('m2-ck-time-tt6'), m.gio + ' giờ ' + 6 * 5 + ' phút'); assert.ok(m.phut < 30);
  is('m2-ck-time-tt7', 17 - 12, [17 - 10, 12]);
  const [a, b] = D('m2-ck-time-tt8').mat.map((x) => x.gio * 60 + x.phut); is('m2-ck-time-tt8', b - a, [30, (b - a) / 5]);
  const TÊN = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  assert.equal((17 - 10) % 7, 0); assert.equal(say('m2-ck-calendar-tt6'), TÊN[(TÊN.indexOf('Thứ Ba') + 8) % 7]);
  const [đi, chờ] = cột('m2-ck-calendar-tt7'); is('m2-ck-calendar-tt7', đi - chờ, [đi + chờ, đi - chờ + 1]);
  let n = 7, t = TÊN.indexOf('Thứ Sáu'); do { n++; t = (t + 1) % 7; } while (!['Thứ Hai', 'Thứ Năm'].includes(TÊN[t])); is('m2-ck-calendar-tt8', n, [13, 8]);
});

test('độ dài: tính lại từ thước và từ đơn vị', () => {
  const dài = (id) => D(id).den - D(id).tu, cm = (s) => { const [n] = các(s); return /dm/.test(ô(s)) ? n * 10 : n; };
  is('m2-le-units-tt6', cm(D('m2-le-units-tt6').hang[0][1]), [4, 14]);
  assert.deepEqual(D('m2-le-units-tt7').hang.filter((r) => cm(r[1]) <= 20).map((r) => ô(r[0])), [say('m2-le-units-tt7')]);
  is('m2-le-units-tt8', 10 + 2, [3, 102]);
  is('m2-le-measure-tt6', dài('m2-le-measure-tt6'), [7, 6]);
  const [cả] = đề('m2-le-measure-tt7'); is('m2-le-measure-tt7', cả - dài('m2-le-measure-tt7'), [cả - D('m2-le-measure-tt7').den, dài('m2-le-measure-tt7')]);
  const [hộp] = đề('m2-le-measure-tt8'); assert.equal(say('m2-le-measure-tt8'), 'Không, dài hơn ' + (dài('m2-le-measure-tt8') - hộp) + ' cm');
});

test('biểu đồ tranh: tính lại từ số hình', () => {
  const hình = (id) => D(id).hang.map((r) => r.soHinh), mỗi = (id) => D(id).moiHinh;
  const dâu = hình('m2-pg-read-tt6')[0]; is('m2-pg-read-tt6', dâu / 2, [dâu * 2, dâu]);
  const [A] = hình('m2-pg-read-tt7'), k = mỗi('m2-pg-read-tt7'), [chanh] = đề('m2-pg-read-tt7'); is('m2-pg-read-tt7', chanh / k - A, [chanh - A * k, chanh / k]);
  const truyện = tổng(hình('m2-pg-read-tt8')) * mỗi('m2-pg-read-tt8'), [bạn] = đề('m2-pg-read-tt8'); assert.equal(say('m2-pg-read-tt8'), 'Thừa ' + (truyện - bạn) + ' quyển');
  const [x, y] = hình('m2-pg-compare-tt6'); is('m2-pg-compare-tt6', x - y, [x + 2 - y, x - y - 2]);
  const [K] = hình('m2-pg-compare-tt7'); is('m2-pg-compare-tt7', K + 4 / mỗi('m2-pg-compare-tt7'), [K + 4, 4 / mỗi('m2-pg-compare-tt7')]);
  const mâm = hình('m2-pg-compare-tt8'); is('m2-pg-compare-tt8', tổng(mâm.map((v) => mâm[0] - v)), [mâm[0] - mâm[1], mâm[1] + mâm[2]]);
});

test('khả năng: đúng lời theo đồ trong hộp', () => {
  const lời = (được, tất) => (được === 0 ? 'Không thể' : được === tất ? 'Chắc chắn' : 'Có thể');
  const [sen, đỗ] = cột('m2-ch-judge-tt6'); assert.equal(say('m2-ch-judge-tt6'), lời(sen, sen + đỗ + 9));
  assert.deepEqual(D('m2-ch-judge-tt7').hang.filter((r) => lời(+r[1], +r[1] + +r[2]) === 'Có thể').map((r) => 'Hộp ' + r[0]), [say('m2-ch-judge-tt7')]);
  assert.ok(!đề('m2-ch-judge-tt8').slice(0, 4).includes(num(say('m2-ch-judge-tt8'))));
  const [đỏ, vàng] = cột('m2-ch-reason-tt6'); assert.equal(vàng, 1); assert.equal(say('m2-ch-reason-tt6'), lời(đỏ + 1, đỏ + vàng));
  assert.match(say('m2-ch-reason-tt7'), /^Lấy hết nơ hồng/); assert.match(say('m2-ch-reason-tt8'), /^Chắc chắn là “hát”/);
});

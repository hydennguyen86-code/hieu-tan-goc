/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 9 (drills/toan4-bai-moi-9.js, toan5-bai-moi-9.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-9', 'toan5-bai-moi-9'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi9Drills, KL.toan5BaiMoi9Drills].flat());
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const wrong = (q) => q.options.filter((o) => !o.correct);
const say = (id) => right(byId[id]).text.vi;
const D = (id) => byId[id].data;
/** Mọi số trong chuỗi; dấu cách nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân. */
const nums = (s) => ((s.vi || s).match(/\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, msg + ': ' + a + ' ≠ ' + b);
/** Đáp án đúng và các đáp án sai (không kể thứ tự) theo số đầu tiên, ở cả hai thứ tiếng. */
const is = (id, ok, bad) => ['vi', 'en'].forEach((l) => {
  near(nums(right(byId[id]).text[l])[0], ok, id);
  const a = wrong(byId[id]).map((o) => nums(o.text[l])[0]).sort((x, y) => x - y), b = [...bad].sort((x, y) => x - y);
  assert.equal(a.length, b.length); a.forEach((x, i) => near(x, b[i], id + ' sai'));
});
test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-ds|m4-se|m5-ne|m5-sr)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key);
    assert.deepEqual(qs.map((q) => q.id), ['de1', 'de2', 'tt1', 'tt2'].map((k) => l.key + '-' + k)); assert.equal(l.count, 4);
    qs.forEach((q) => assert.equal(q.review, skills.find((x) => x.id === l.key).lesson, q.id));
  }));
  QS.forEach((q) => {
    assert.equal(q.options.length, 4, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => {
      assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id);
      [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[l] && t[l].trim(), q.id); assert.doesNotMatch(t[l], /[<>]/, q.id); });
    });
    const en = JSON.stringify([q.prompt.en, q.explain.en, q.data || '', q.options.map((o) => [o.text.en, o.feedback.en])]);
    assert.doesNotMatch(JSON.stringify([q.prompt.en, q.explain.en, q.figure ? q.figure.alt.en : '', q.options.map((o) => o.feedback.en)]), /\d : \d|\d,\d/, q.id + ' tiếng Anh dùng ÷ và dấu chấm');
    assert.doesNotMatch(en, /\b(he|she|his|her|erred)\b/i, q.id);
    wrong(q).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /con đã/i, q.id); assert.ok(!o.feedback.vi.includes(right(q).text.vi), q.id + ' lộ đáp án'); });
    if (q.figure) { assert.match(q.figure.svg, /^<svg viewBox="0 0 400 [\d.]+"/); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, q.id); }
  });
});

test('câu có hình thì đề nhắc tới hình, câu không hình thì không nhắc', () => {
  QS.forEach((q) => assert.equal(!!q.figure, /[Bb]ảng (ghi|này|cho)|trong bảng|[Ss]ơ đồ|[Ll]ưới|[Bb]iểu đồ|trong hình|theo sơ đồ/.test(q.prompt.vi), q.id));
});

test('đáp án đúng rải đều bốn chỗ, không lộ qua độ dài', () => {
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); assert.deepEqual(at, [8, 8, 8, 8]);
  ['vi', 'en'].forEach((l) => {
    const len = (q) => [right(q).text[l].length, wrong(q).map((o) => o.text[l].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, l + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, l + ' ngắn nhất');
  });
});

const P = (id) => nums(byId[id].prompt);
const row = (id, i) => D(id).hang[i];
const txt = (id) => [right(byId[id]), ...wrong(byId[id])].map((o) => o.text.vi);
const chuoi = (h) => h.vi || h;

test('dãy số liệu: đếm, sắp lại từ hình và bảng', () => {
  const hai = (id, a) => { const v = nums(a.join(' ')); return assert.deepEqual(nums(say(id)), v.length === 2 ? v : a, id); };
  const p = D('m4-ds-read-de1'), trung = p.hang.map((h) => h.soHinh * p.moiHinh); hai('m4-ds-read-de1', [trung.length, new Set(trung).size]);
  const pin = D('m4-ds-read-tt1').hang.map((h) => chuoi(h[1])).filter((x) => /^\d+$/.test(x)).map(Number); assert.deepEqual(nums(say('m4-ds-read-tt1')), [pin.filter((x) => x === 0).length, 0, pin.length]);
  const [tran, a, b, , ban] = P('m4-ds-read-de2'); assert.deepEqual([tran, a, b, ban], [6, 1, 3, 10]); is('m4-ds-read-de2', (ban - tran * a) / (b - a), [3, 1, 4]);
  const cam = [12, 15, 12, 0, 18]; assert.deepEqual(P('m4-ds-read-tt2').slice(1, 6), cam); hai('m4-ds-read-tt2', [[...cam, 15].length, new Set([...cam, 15]).size]);
  const cot = D('m4-ds-order-de1').cot.map((c) => c.so), sap = [...cot].sort((x, y) => x - y); is('m4-ds-order-de1', sap[2], [cot[2], sap[1], sap[3]]);
  const banh = D('m4-ds-order-tt1').hang.map((h) => +h[1]), sua = banh.map((x) => (x === 400 ? 40 : x)); assert.ok(banh.includes(400));
  assert.deepEqual(nums(say('m4-ds-order-tt1')), [Math.max(...sua), Math.min(...sua)]); assert.ok(txt('m4-ds-order-tt1').includes('Lớn nhất ' + banh[4] + ', bé nhất ' + banh[0])); assert.ok(txt('m4-ds-order-tt1').includes('Lớn nhất ' + Math.max(...banh) + ', bé nhất ' + Math.min(...banh)));
  const ngay = nums(row('m4-ds-order-de2', 0)[1]), day = nums(row('m4-ds-order-de2', 1)[1]); ngay.forEach((x) => day.splice(day.indexOf(x), 1)); assert.equal(day.length, 1); is('m4-ds-order-de2', day[0], [5, 3, 4]);
  const d = Object.fromEntries(D('m4-ds-order-tt2').hang.map((h) => [h[0].vi, +h[1]])), bac = () => Object.values(d).filter((x) => x > d['Đức']).length; assert.equal(bac(), 2); d['Lâm'] = 26; assert.equal(say('m4-ds-order-tt2'), ['Thứ nhất', 'Thứ hai', 'Thứ ba', 'Thứ tư'][bac()]);
});

/** Đọc "x phút y giây" hay "y giây" thành giây. */
const giay = (s) => { const v = chuoi(s), p = v.match(/(\d+) phút/), g = v.match(/(\d+) giây/); return (p ? +p[1] * 60 : 0) + (g ? +g[1] : 0); };
test('giây: đổi, cộng trừ, so sánh lại', () => {
  const [d1, d2] = D('m4-se-convert-de1').hang.map((h) => giay(h[1])); is('m4-se-convert-de1', d1 + d2, [d1 + d2 + 40, d1 + d2 - 60, d1 - d2]);
  const [bd, , kt] = P('m4-se-convert-tt1'); is('m4-se-convert-tt1', (12 - bd + kt) * 5, [(bd - kt) * 5, kt * 5, (bd + kt) * 5]);
  assert.match(D('m4-se-convert-de2').o[0].vi, /3 × 100 = 300/); assert.match(say('m4-se-convert-de2'), /bước 1/);
  const phim = giay('2 phút 40 giây'); assert.deepEqual(txt('m4-se-convert-tt2').map(giay), [phim - 55, 135, 145, phim + 55]);
  const dung = D('m4-se-compare-de1').hang.map((h) => [h[0].vi, giay(h[1])]).sort((x, y) => y[1] - x[1]); assert.equal(say('m4-se-compare-de1'), 'Bạn ' + dung[1][0]);
  const con = giay('2 phút 10 giây'); is('m4-se-compare-tt1', 85 + 50 - con, [210 - 135, 5, 135 - 120]); assert.ok(135 > con); assert.match(say('m4-se-compare-tt1'), /^Không kịp/);
  const [quan, thang] = D('m4-se-compare-de2').hang.map((h) => giay(h[1])); assert.deepEqual(txt('m4-se-compare-de2').map((x) => giay(x) > quan && giay(x) < thang), [true, false, false, false]);
  const [va, vb] = D('m4-se-compare-tt2').hang.map((h) => giay(h[1])); assert.equal(vb - va, 7); is('m4-se-compare-tt2', va - (vb - 15), [8, 22, 15]); assert.ok(vb - 15 < va); assert.match(say('m4-se-compare-tt2'), /^Vòi B/);
});

/** Gấp lưới ô vuông: mỗi ô nhận một hướng mặt (pháp tuyến); trả về hướng theo "hàng,cột". */
const gap = (dong) => {
  const o = new Set(dong.flatMap((r, i) => [...r].map((c, j) => (c === '#' ? i + ',' + j : '')).filter(Boolean))), neg = (v) => v.map((x) => -x), ra = {};
  const di = (i, j, n, x, y) => { const k = i + ',' + j; if (!o.has(k) || ra[k]) return; ra[k] = n; di(i, j + 1, x, neg(n), y); di(i, j - 1, neg(x), n, y); di(i + 1, j, y, x, neg(n)); di(i - 1, j, neg(y), x, n); };
  const [i, j] = [...o][0].split(',').map(Number); di(i, j, [0, 0, 1], [1, 0, 0], [0, 1, 0]); return ra;
};
const doi = (m, a) => Object.keys(m).filter((k) => m[k].every((x, i) => x === -m[a][i] || (x === 0 && m[a][i] === 0)));
const kin = (m) => new Set(Object.values(m).map((v) => v.map((x) => x + 0).join())).size === 6;
test('hình khai triển: gấp thử bằng máy, tính lại kích thước', () => {
  const a = gap(D('m5-ne-cube-de1').dong); assert.ok(kin(a)); assert.deepEqual(doi(a, '0,0'), ['2,2']); assert.equal(say('m5-ne-cube-de1'), 'Ô ở hàng 3');
  const b = gap(D('m5-ne-cube-de2').dong); assert.ok(kin(b)); assert.deepEqual(doi(b, '0,1'), ['1,3']); assert.equal(say('m5-ne-cube-de2'), 'Ô thứ hai của hàng 2');
  const luoi = D('m5-ne-cube-tt1').dong; assert.ok(kin(gap(luoi))); const [dai, rong] = P('m5-ne-cube-tt1'), h = luoi.length, c = luoi[0].length, ngang = Math.min(Math.floor(dai / c), Math.floor(rong / h)), doc = Math.min(Math.floor(dai / h), Math.floor(rong / c)); is('m5-ne-cube-tt1', Math.max(ngang, doc), [Math.floor(rong / h), doc, Math.floor(dai / 6)]);
  const cu = gap(['.#..', '####', '.#..']), moi = gap(['.#...', '.####', '.#...']); assert.ok(kin(cu) && kin(moi)); assert.deepEqual(doi(cu, '1,0'), ['1,2']); assert.deepEqual(doi(moi, '1,4'), ['1,2']); assert.match(say('m5-ne-cube-tt2'), /mặt 3/);
  const mat = D('m5-ne-box-de1').hang.slice(0, 5).map((r) => r[1] + ' × ' + r[2]), le = mat.filter((x) => mat.filter((y) => y === x).length === 1); assert.deepEqual(le, [say('m5-ne-box-de1')]);
  const tam = D('m5-ne-box-tt1').hang.filter((r) => Math.abs(nums(r[1])[0] - 10 * 3.14) < 1e-9); assert.deepEqual(tam.map((r) => r[0].vi), [say('m5-ne-box-tt1')]);
  const bo = D('m5-ne-box-de2').hang.filter((r) => r.slice(1).join() === '1,2,2'); assert.deepEqual(bo.map((r) => r[0].vi), [say('m5-ne-box-de2')]);
  const hop = (l, w, c2) => [[l, w], [l, w], [l, c2], [l, c2], [w, c2], [w, c2]].map(String), h1 = hop(12, 7, 3), h2 = hop(12, 7, 5); is('m5-ne-box-tt2', h1.filter((x, i) => x !== h2[i]).length, [6, 2, 3]);
});

test('tổng và tỉ số: chia phần, thử lại', () => {
  const chia = (tong, x, y) => [tong / (x + y) * x, tong / (x + y) * y];
  const [be, lon] = chia(nums(row('m5-sr-solve-de1', 0)[1])[0], ...nums(row('m5-sr-solve-de1', 1)[1])); is('m5-sr-solve-de1', lon - be, [be, lon, 108 / 4]);
  const [doc, ve] = chia(90, 2, 3); assert.deepEqual(txt('m5-sr-solve-tt1').map((x) => nums(x)[1]), [doc, 45, ve, 18]);
  const [s, l] = chia(72, 4, 5); assert.deepEqual([s, l], [32, 40]); assert.match(D('m5-sr-solve-de2').o[2].vi, /= 40/); assert.match(say('m5-sr-solve-de2'), /Đúng/);
  const c1 = chia(60, 2, 3)[0], c2 = chia(60, 1, 3)[0]; assert.equal(c1, 24); assert.deepEqual(txt('m5-sr-solve-tt2').map(nums), [[c1 - c2, c2], [4, 20], [12, 12], [9, 33]]);
  assert.deepEqual(txt('m5-sr-reason-de1').map((x) => { const [a, b] = nums(x); return 35 % (a + b) === 0; }), [true, false, false, false]);
  const siro = chia(1500, 1, 4)[0]; assert.equal(siro, 300); assert.equal(say('m5-sr-reason-tt1'), 'Thừa ' + (375 - siro) + ' ml si-rô');
  const o = D('m5-sr-reason-de2').o; assert.match(o[1].vi, /48 : 3 = 16/); assert.deepEqual(chia(48, 1, 3), [12, 36]); assert.match(say('m5-sr-reason-de2'), /bước 2/);
  assert.equal(chia(32, 3, 5)[0], 12); is('m5-sr-reason-tt2', 32 / (5 - 3) * 3, [12, 16, 80]);
});

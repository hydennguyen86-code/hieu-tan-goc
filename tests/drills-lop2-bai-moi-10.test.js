/* Bộ luyện cho bốn bài Toán 2, phần 10 (drills/toan2-bai-moi-10.js): 8 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-10.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan2BaiMoi10Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m2-(mo|ls|ch|pt)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.equal(l.count, 4); assert.deepEqual(qs.map((q) => q.id), ['de3', 'de4', 'tt3', 'tt4'].map((k) => l.key + '-' + k));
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
  assert.equal(QS.filter((q) => q.figure).length, 24);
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
const số = (c) => +ô(c).replace(/\D/g, '');
const cột = (id) => D(id).hang.map((r) => số(r[1]));
const hình = (id) => D(id).hang.map((r) => r.soHinh);
const các = (s) => (ô(s).match(/\d+/g) || []).map(Number);
const chữ = (id) => [say(id), ...byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi)];
const cộng = (x) => x.reduce((p, q) => p + q, 0);
/** Đáp án 'Nhóm B' phải là hàng duy nhất đúng điều kiện. */
const hàng = (id, tên, f) => assert.deepEqual(D(id).hang.filter(f).map((r) => tên + ' ' + ô(r[0])), [say(id)], id);
const đc = (id) => Object.fromEntries(D(id).diem.map((p) => [p[0], p]));
const thẳng = (p, q, r) => (q[1] - p[1]) * (r[2] - p[2]) === (q[2] - p[2]) * (r[1] - p[1]);
const bộBa = (P) => P.flatMap((p, i) => P.slice(i + 1).flatMap((q, j) => P.slice(i + j + 2).map((r) => [p, q, r]))).filter((b) => thẳng(...b));

test('tiền: đáp án tính lại từ các tờ', () => {
  const [A, B] = hình('m2-mo-read-de3').map((n) => n * 100); is('m2-mo-read-de3', A - B, [100, B]);
  const nhóm = D('m2-mo-read-de4').hang.map((r) => cộng(các(r[1]))); hàng('m2-mo-read-de4', 'Nhóm', (r) => cộng(các(r[1])) === Math.min(...nhóm));
  const tổ = (r) => { const [n, t] = các(r[1]); return n * t; }; hàng('m2-mo-read-tt3', 'Tổ', (r) => D('m2-mo-read-tt3').hang.every((x) => x === r || tổ(x) < tổ(r)));
  const [đưa, nhận] = D('m2-mo-read-tt4').hang.map((r) => cộng(các(r[1]))); assert.equal(đưa, nhận); assert.equal(say('m2-mo-read-tt4'), 'Vẫn như lúc đầu');
  const [có, giá] = hình('m2-mo-count-de3').map((n) => n * 100); is('m2-mo-count-de3', giá - có, [giá, 200]);
  const món = Object.fromEntries(D('m2-mo-count-de4').hang.map((r) => [ô(r[0]).toLowerCase(), số(r[1])])); chữ('m2-mo-count-de4').forEach((s, i) => assert.equal(cộng(s.toLowerCase().split(' và ').map((x) => món[x])) === 700, i === 0, s));
  is('m2-mo-count-tt3', 1000 - 600, [500, 600]);
  const [đầu, thêm] = D('m2-mo-count-tt4').o.map((x) => các(x)[0]); is('m2-mo-count-tt4', (đầu + thêm) / 100, [thêm / 100, 2]);
});

test('đường gấp khúc, khối: đáp án tính lại từ hình', () => {
  const [M, N] = D('m2-ls-lines-de3').duong.map((d) => d.chang.map((c) => các(c)[0])); is('m2-ls-lines-de3', cộng(M) - cộng(N), [M[2], cộng(M)]);
  const d = D('m2-ls-lines-de4').duong[0], cả = các(d.ten)[0], biết = d.chang.flatMap(các); is('m2-ls-lines-de4', cả - cộng(biết), [cộng(biết), cả - biết[0]]);
  const que = D('m2-ls-lines-tt3').net.map((n) => n[1] + n[2]); chữ('m2-ls-lines-tt3').forEach((s, i) => { const bậc = {}; [...que, s.match(/[A-D]/g).join('')].forEach((q) => [...q].forEach((c) => { bậc[c] = (bậc[c] || 0) + 1; })); assert.equal(Object.values(bậc).join() === '2,2,2,2', i === 0, s); });
  assert.equal(say('m2-ls-lines-tt4'), 'Vẫn là 26 cm');
  const trụ = { 'Lon sữa': 1, 'Quả bóng': 0, 'Hộp giày': 0, 'Pin tròn': 1 }; is('m2-ls-solids-de3', cộng(D('m2-ls-solids-de3').hang.map((r) => trụ[ô(r[1])])), [3, 1]);
  hàng('m2-ls-solids-de4', 'Vật', (r) => ô(r[1]) === 'Có' && ô(r[2]) === 'Có'); assert.equal(say('m2-ls-solids-tt3'), 'Hình tròn'); assert.match(say('m2-ls-solids-tt4'), /^Sai/);
});

test('khả năng: thử hết mọi cách lấy', () => {
  const [đen, trắng] = hình('m2-ch-judge-de3'), sỏi = [...Array(đen).fill('đen'), ...Array(trắng).fill('trắng')], cặp = sỏi.flatMap((a, i) => sỏi.slice(i + 1).map((b) => [a, b]));
  assert.ok(cặp.every((c) => c.includes('đen')) && cặp.some((c) => c.includes('trắng')) && !cặp.every((c) => c.includes('trắng'))); assert.equal(say('m2-ch-judge-de3'), 'Chắc chắn có viên đen');
  hàng('m2-ch-judge-de4', 'Túi', (r) => +r[1] > 0 && +r[2] === 0); assert.equal(say('m2-ch-judge-tt3'), 'Chiều mai trời mưa');
  assert.ok(cột('m2-ch-judge-tt4').every((n) => n < 10)); assert.match(say('m2-ch-judge-tt4'), /^Đúng/);
  const [vàng, xanh] = hình('m2-ch-reason-de3'); is('m2-ch-reason-de3', xanh, [xanh - 1, vàng]);
  const [đỏ, v] = D('m2-ch-reason-de4').o.slice(0, 2).map((x) => các(x)[0]); assert.ok(đỏ > 0 && v > 0); assert.match(say('m2-ch-reason-de4'), /^Có thể/);
  assert.equal(cột('m2-ch-reason-tt3')[0] - 1, 0); assert.equal(say('m2-ch-reason-tt3'), 'Không thể'); assert.ok(cột('m2-ch-reason-tt4')[1] > 0); assert.match(say('m2-ch-reason-tt4'), /^Sai, còn bi xanh/);
});

test('điểm, đường: đáp án tính lại từ toạ độ', () => {
  const nét = D('m2-pt-identify-de3').net; is('m2-pt-identify-de3', nét.filter((n) => n[0] === 'doan').length, [nét.length, 1]);
  const P = D('m2-pt-identify-de4').diem; assert.equal(bộBa(P).length, 0); is('m2-pt-identify-de4', P.length * (P.length - 1) / 2, [2, P.length * (P.length - 1)]);
  assert.equal(say('m2-pt-identify-tt3'), 'Đường thẳng AB'); assert.match(say('m2-pt-identify-tt4'), /^Đúng/);
  const Q = D('m2-pt-collinear-de3').diem; Q.forEach((p) => assert.equal(thẳng(...Q.filter((x) => x !== p)), 'Chấm ' + p[0] === say('m2-pt-collinear-de3'), p[0]));
  is('m2-pt-collinear-de4', bộBa(D('m2-pt-collinear-de4').diem).length, [1, 4]); assert.equal(say('m2-pt-collinear-tt3'), 'Đứng thẳng hàng');
  const { X, Y, Z } = đc('m2-pt-collinear-tt4'); assert.ok(!thẳng(X, Y, Z) && thẳng(X, ['Y', Y[1], X[2]], Z)); assert.equal(say('m2-pt-collinear-tt4'), 'Thẳng hàng');
});

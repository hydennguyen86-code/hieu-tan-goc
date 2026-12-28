/* Bộ luyện lớp 2 trong đời thực (drills/toan2-ung-dung-1.js, drills/tnxh2-ung-dung-1.js): 12 kĩ năng × 2 câu, mỗi câu 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-ung-dung-1.js', 'drills/tnxh2-ung-dung-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan2UngDung1Drills, ...KL.tnxh2UngDung1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const words = (s) => s.trim().split(/\s+/).length;
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 3 bộ, 12 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^(toan2|tnxh2)$/.test(s.course) && !/^(m2-(tm|nk|ck|le|ls|pg|ch|at|mo|nl|sp|pt|tp|et|lr)|s2-(fl|bm|br|fw|ts|ur|sh|hs|ev|hc|tr))-/.test(s.id));
  assert.equal(SETS.length, 3); assert.equal(QS.length, 24); assert.equal(new Set(QS.map((q) => q.id)).size, 24); assert.equal(skills.length, 12);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt1', l.key + '-tt2']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
  }));
});

test('câu chữ cho bé lớp 2: ngắn, 3 đáp án, đủ hai thứ tiếng, chữ trong hình to', () => {
  QS.forEach((q) => {
    assert.equal(q.options.length, 3, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.ok(words(q.prompt.vi) <= 22, q.id + ' ' + words(q.prompt.vi)); assert.ok(words(q.explain.vi) <= 25, q.id);
    q.options.forEach((o) => { assert.ok(words(o.text.vi) <= 6, q.id); assert.ok(words(o.feedback.vi) <= 25, q.id); });
    ['vi', 'en'].forEach((g) => { assert.equal(new Set(q.options.map((o) => o.text[g])).size, 3, q.id); [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[g] && t[g].trim(), q.id); assert.doesNotMatch(t[g], /[<>]/, q.id); }); });
    if (q.figure) { assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 22), q.id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, q.id); }
  });
  const at = [0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); at.forEach((n) => assert.ok(n >= 5 && n <= 10, at.join()));
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân, "−" là số âm. */
const nums = (c) => (String(c.vi || c).match(/−?\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace('−', '-').replace(',', '.'));
const D = (id) => byId[id].data;
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const bar = (id) => D(id).cot.map((c) => c.so);
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
const kq = (ans) => Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => { const x = nums(right(byId[id]).text[g])[0]; assert.ok(Math.abs(x - v) < 1e-9, id + ' ' + g + ' ' + x + ' ≠ ' + v); }));

test('Toán 2: tính lại đáp án từ số liệu của hình và của đề', () => {
  const o = (id) => D(id).dong.join('').match(/#/g).length, hinh = (id) => D(id).hang.map((r) => r.soHinh * D(id).moiHinh);
  const g = bar('m2-ml-who-tt1'), sao = hinh('m2-ml-who-tt2'), b = col('m2-a100-sub-tt1', 1), l = hinh('m2-kl-litre-tt1');
  kq({
    'm2-a20-add-tt1': 6 - (10 - o('m2-a20-add-tt1')), 'm2-a20-sub-tt1': o('m2-a20-sub-tt1') + 3 - 5, 'm2-a20-sub-tt2': sum(hinh('m2-a20-sub-tt2')) - 6,
    'm2-ml-find-tt1': sum(hinh('m2-ml-find-tt1')) + 5, 'm2-ml-find-tt2': 9 + 4 - 10, 'm2-ml-who-tt1': g[0] - g[1], 
    'm2-a100-add-tt1': sum(col('m2-a100-add-tt1', 1)) - 64, 'm2-a100-sub-tt1': b[0] - b[1], 'm2-kl-mass-tt1': 5 + 2, 'm2-kl-litre-tt1': l[0] - l[1], 'm2-kl-litre-tt2': 20 - sum(bar('m2-kl-litre-tt2'))
  });
  assert.equal(sao.indexOf(Math.max(...sao)), 0); assert.equal(Math.max(...sao) - Math.min(...sao), 6); say('m2-ml-who-tt2', /^Tổ Một, hơn 6 sao$/); say('m2-kl-mass-tt1', /^Nặng hơn/);
  const [x, y, z] = col('m2-a100-add-tt2', 1); assert.deepEqual([x + y, x + z, y + z].map((n) => n === 50), [true, false, false]); say('m2-a100-add-tt2', /^Khay A và khay B$/);
  assert.deepEqual(col('m2-kl-mass-tt2', 1).map((n) => 7 + n <= 10), [true, false, false]); say('m2-kl-mass-tt2', /^Túi cam$/);
});

test('Tự nhiên và Xã hội 2: đáp án khớp nhiệt kế và điều đã dạy', () => {
  const C = (id) => D(id).cot.map((c) => c.do);
  assert.ok(C('s2-se-know-tt1')[1] < 18); say('s2-se-know-tt1', /^Mùa đông$/); assert.ok(C('s2-se-wear-tt1')[0] >= 36); say('s2-se-wear-tt1', /trong nhà/);
  const [s, t, c] = C('s2-se-wear-tt2'); assert.ok(s < 18 && c < 18 && t > 25); say('s2-se-wear-tt2', /áo khoác/); say('s2-se-know-tt2', /^Mùa xuân$/); say('s2-hb-home-tt1', /cá rô/); say('s2-hb-home-tt2', /nước/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(+x.height, h.cot[i].so / h.vach * 26, id)); }
  });
  assert.deepEqual(dem, { luoi: 2, day: 2, tranh: 4, cot: 2, bang: 5, 'nhiet-ke': 3 });
});

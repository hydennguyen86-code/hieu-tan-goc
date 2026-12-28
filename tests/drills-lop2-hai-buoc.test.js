/* Bộ luyện lớp 2 hai bước (drills/toan2-hai-buoc-1.js, drills/tnxh2-hai-buoc-1.js): 12 kĩ năng × 2 câu, mỗi câu 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-hai-buoc-1.js', 'drills/tnxh2-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan2HaiBuoc1Drills, ...KL.tnxh2HaiBuoc1Drills]);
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
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt3', l.key + '-tt4']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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

const nums = (c) => (String(c.vi || c).match(/\d+/g) || []).map(Number);
const D = (id) => byId[id].data;
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const bar = (id) => D(id).cot.map((c) => c.so);
const hinh = (id) => D(id).hang.map((r) => r.soHinh * D(id).moiHinh);
const kin = (id) => D(id).dong.join('').match(/#/g).length;
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
const kq = (id, v) => ['vi', 'en'].forEach((g) => assert.ok(nums(right(byId[id]).text[g]).includes(v), id + ' ' + g + ' ≠ ' + v));
/** Chỉ một dòng của bảng đạt điều kiện. */
const mot = (id, c, f, i) => assert.deepEqual(col(id, c).map(f), col(id, c).map((_, k) => k === i), id);

test('Toán 2: tính lại đáp án từ số liệu của hình và của đề', () => {
  kq('m2-a20-add-tt3', 16 - kin('m2-a20-add-tt3')); kq('m2-a20-sub-tt3', kin('m2-a20-sub-tt3') + 7);
  const [b1, b2] = D('m2-a20-sub-tt4').o.map(nums); assert.equal(b1[0] - b1[1], b1[2]); assert.equal(b2[0] - b2[1], b2[2]); assert.notEqual(b1[1] + b2[1], 7); say('m2-a20-sub-tt4', /^Bước 2$/);
  kq('m2-a20-add-tt4', 8 + 7 - (8 + 2));
  kq('m2-ml-find-tt3', hinh('m2-ml-find-tt3')[0] + 5);
  assert.deepEqual(byId['m2-ml-find-tt4'].options.map((o) => nums(o.text)[0]).filter((n) => n > 9 && n < 12), [nums(right(byId['m2-ml-find-tt4']).text)[0]]);
  const n = hinh('m2-ml-who-tt3'); kq('m2-ml-who-tt3', n[1] - n[2]);
  const [a, b, c] = bar('m2-ml-who-tt4'); assert.equal(a - b, b - c); kq('m2-ml-who-tt4', b - c); say('m2-ml-who-tt4', /^Đúng/);
  const h = bar('m2-a100-add-tt3'); kq('m2-a100-add-tt3', 75 - h[0] - h[1]);
  kq('m2-a100-add-tt4', 48 + 25); say('m2-a100-add-tt4', /^Đúng/);
  const s = col('m2-a100-sub-tt3', 1); kq('m2-a100-sub-tt3', s[0] - s[1]);
  mot('m2-a100-sub-tt4', 1, (x) => x - 35 > 20, 1); say('m2-a100-sub-tt4', /đỏ/);
  const d = hinh('m2-kl-mass-tt3'); kq('m2-kl-mass-tt3', d[1] - d[0]);
  const [g, bi, cam] = col('m2-kl-mass-tt4', 1); assert.deepEqual([bi + cam, g + cam, g + bi].map((x) => x <= 10), [true, false, false]); say('m2-kl-mass-tt4', /bí và túi cam/);
  const l = hinh('m2-kl-litre-tt3'); kq('m2-kl-litre-tt3', l[0] + l[1]);
  const [x, r, v] = col('m2-kl-litre-tt4', 1); assert.deepEqual([r + v, x + v, x + r].map((k) => k === 10), [true, false, false]); say('m2-kl-litre-tt4', /đỏ và xô vàng/);
});

test('Tự nhiên và Xã hội 2: đáp án khớp bảng, nhiệt kế và điều đã dạy', () => {
  const nuoc = ['Cá chép', 'Con tôm'], cot = D('s2-hb-home-tt3').hang.map((r) => r[0].vi);
  assert.deepEqual(cot.filter((c) => !nuoc.includes(c)), [right(byId['s2-hb-home-tt3']).text.vi]);
  say('s2-hb-home-tt4', /sai/); say('s2-hb-keep-tt3', /^Mang về nhà/); say('s2-hb-keep-tt4', /^Nơi B$/); assert.match(D('s2-hb-keep-tt4').hang[1][1].vi, /Ao sạch/);
  assert.ok(D('s2-se-know-tt3').cot[0].do >= 35); say('s2-se-know-tt3', /^Mùa hạ$/); say('s2-se-know-tt4', /Tú/); assert.match(D('s2-se-know-tt4').hang[1][1].vi, /Nắng/);
  say('s2-se-wear-tt3', /lạnh/); say('s2-se-wear-tt4', /^Áo ấm và áo mưa$/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(+x.height, h.cot[i].so / h.vach * 26, id)); }
  });
  assert.equal(Object.values(dem).reduce((x, y) => x + y, 0), 18); assert.deepEqual([dem.luoi, dem.tranh, dem.cot, dem.day, dem['nhiet-ke']], [2, 4, 2, 1, 1]);
});

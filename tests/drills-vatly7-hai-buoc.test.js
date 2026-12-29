/* Bộ luyện Vật lý 7 hai bước (drills/vatly7-hai-buoc-1.js): 30 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm bước sai.
 * Kiểm khung, cân bằng đáp án; tính lại mọi số đo; mỗi bảng chỉ một dòng đạt; gợi ý không lộ bước sai; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/vatly7-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.vatly7HaiBuoc1Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 30 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 60); assert.equal(new Set(QS.map((q) => q.id)).size, 60);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 30);
  SETS.forEach((s) => {
    assert.match(s.id, /^vatly7-hb-[a-z-]+$/); assert.match(s.title.vi, /^Vật lý 7 · /); assert.match(s.title.en, /^Physics 7 · /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt3', l.key + '-tt4']);
      assert.ok(sk, l.key); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
    });
  });
  QS.forEach((q) => {
    assert.equal(q.options.length, 4, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((g) => {
      assert.equal(new Set(q.options.map((o) => o.text[g])).size, 4, q.id);
      [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[g] && t[g].trim(), q.id); assert.doesNotMatch(t[g], /[<>]/, q.id); });
    });
    q.options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi, /con đã/i, q.id));
  });
});

test('đáp án đúng rải đều bốn chỗ, không lộ qua độ dài', () => {
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; });
  at.forEach((n) => assert.ok(n >= 11 && n <= 19, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân, "−" là số âm. */
const nums = (c) => (String(c.vi || c).match(/−?\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace('−', '-').replace(',', '.'));
const D = (id) => byId[id].data;
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const bar = (id) => D(id).cot.map((c) => c.so);
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
const kq = (ans) => Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => { const x = nums(right(byId[id]).text[g])[0]; assert.ok(Math.abs(x - v) < 1e-9, id + ' ' + g + ' ' + x + ' ≠ ' + v); }));

/** Câu "dòng nào trong bảng": đúng một dòng thoả điều kiện và dòng đó là đáp án đúng. */
const dong = (id, dat) => { const ds = D(id).hang, ok = ds.filter((r) => dat(r.slice(1).map((c) => nums(c)[0]), r)); assert.equal(ok.length, 1, id); assert.equal(right(byId[id]).text.vi, ok[0][0].vi || ok[0][0], id); };

test('nghĩ ngược: tính lại từ số liệu trong đề và trong hình', () => {
  const g = (id) => D(id).diem.map((d) => d.so), v = 340, sg = g('p7-speed-graph-tt3'), ng = g('p7-nm-graph-tt3');
  kq({
    'p7-method-data-tt3': (9 - 2.5) * 2, 'p7-force-friction-tt3': bar('p7-force-friction-tt3')[1] * 2, 'p7-speed-calc-tt3': (600 + 3000) / ((8 + 7) * 60), 'p7-speed-graph-tt3': (sg[3] - sg[2]) * 6, 'p7-te-expr-tt3': 0.25 * 60, 'p7-te-value-tt3': (12 - 2.4) / 0.6, 'p7-road-safety-tt3': 36 - 20,
    'p7-sound-travel-tt3': (170 / v + 0.6) * v, 'p7-tp-scale-tt3': 24 * 60 / 15, 'p7-echo-tt3': v * (0.7 - 0.4) / 2, 'p7-er-angle-tt3': 15 - 6, 'p7-er-compute-tt3': 40000 * 18 / 360, 'p7-reflect-law-tt3': 2 * (90 - 38), 'p7-mirror-tt3': (1.8 / 2 - 0.3) * 2, 'p7-ps-path-tt3': 90 - 90 / 2, 'p7-ps-tilt-tt3': 14 / 2, 'p7-et-ratio-tt3': 25 / 5 * 11
  });
  assert.equal(bar('p7-sound-pitch-tt3').indexOf(1500 / 3) + 1, nums(right(byId['p7-sound-pitch-tt3']).text.vi)[0]);
  const no = g('p7-nm-threshold-tt3').filter((x) => x > 70); assert.deepEqual(nums(right(byId['p7-nm-threshold-tt3']).text.vi), [no.length, Math.max(...no) - 70]);
  assert.deepEqual(ng.slice(1).map((x, i) => x - ng[i]).filter((x) => x < 0), [-20]); say('p7-nm-graph-tt3', /^Từ 7h đến 8h, giảm 20 dB$/);
  say('p7-tp-independent-tt3', /^60 BPM và 640 Hz$/);
  const tron = [...Array(20).keys()].map((x) => x * 100).filter((x) => x > 450 - 320 && x < 450 + 320); kq({ 'p7-cw-triangle-tt3': Math.max(...tron) });
});

test('bảng bốn lựa chọn: đúng một dòng đạt cả hai điều kiện', () => {
  dong('p7-method-data-tt4', ([max, chia]) => max >= 85 && chia === 1);
  dong('p7-speed-calc-tt4', ([x]) => x * 3.6 > 45 && x * 3.6 <= 60);
  dong('p7-te-value-tt4', ([x]) => x === 0.5 * 14 + 0.25 * 32);
  const ds = D('p7-road-safety-tt4').hang.filter((r) => nums(r[1])[0] + nums(r[2])[0] > 40); assert.equal(ds.length, 1); assert.equal(right(byId['p7-road-safety-tt4']).text.vi, ds[0][0].vi || ds[0][0]);
  const f = D('p7-sound-pitch-tt4').hang.map((r) => nums(r[1])[0] / nums(r[2])[0]); dong('p7-sound-pitch-tt4', ([n, s]) => n / s === Math.max(...f));
  dong('p7-tp-scale-tt4', ([n, s]) => n / s * 60 === 120); dong('p7-echo-tt4', ([d]) => Math.abs(2 * d / 340 - 0.1) < 1e-9);
  const duoi = D('p7-nm-threshold-tt4').hang.map((r) => [nums(r[1])[0], nums(r[2])[0]]).filter((r) => Math.max(...r) < 70); dong('p7-nm-threshold-tt4', ([a, b]) => a < 70 && b === Math.min(...duoi.map((r) => r[1])));
  const cv = D('p7-er-compute-tt4').hang.map((r) => Math.abs(nums(r[1])[0] * 360 / nums(r[2])[0] - 40000)); dong('p7-er-compute-tt4', ([d, a]) => Math.abs(d * 360 / a - 40000) === Math.min(...cv));
  dong('p7-reflect-law-tt4', ([a, b]) => a + b === 90); dong('p7-ps-path-tt4', ([a, b]) => a === 45 && b === 45); dong('p7-em-design-tt3', ([a, b]) => a === 60 && b === 2);
  dong('p7-shadow-tt4', (_, r) => /^Một phần đèn$/.test(r[1].vi)); dong('p7-et-limits-tt4', (_, r) => /^1 pin/.test(r[1].vi));
  const gh = D('p7-et-ratio-tt4').diem.map((d) => d.so), t = gh.slice(1).map((x, i) => x - gh[i]); assert.deepEqual(t, [3, 3, 3, 1]); say('p7-et-ratio-tt4', /^Từ 60 vòng lên 75 vòng$/);
  const goc = D('p7-cw-triangle-tt4').goc; assert.equal(goc.indexOf(Math.min(...goc)), 1); say('p7-cw-triangle-tt4', /CA$/);
});

test('xét lời nói và tìm bước sai: lời gợi ý không chỉ ra bước sai', () => {
  const buoc = { 'p7-method-plan-tt4': [3, /nâng máng/], 'p7-te-expr-tt4': [1, /24 phút = 0,24 giờ/], 'p7-sound-travel-tt4': [2, /Gió/], 'p7-noise-tt4': [2, /Mở cửa/], 'p7-er-angle-tt4': [2, /10h, B 12h/], 'p7-ps-tilt-tt4': [2, /lại 8°/] };
  Object.entries(buoc).forEach(([id, [n, re]]) => { say(id, new RegExp('^Bước ' + n + '$')); assert.deepEqual(D(id).o.map((x) => re.test(x.vi)).indexOf(true), n - 1, id); assert.equal(new Set(byId[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi)).size, 1, id); });
  assert.ok(4 / 10 < 3 / 5); say('p7-speed-graph-tt4', /^Sai, vì xe B/); assert.ok((66 - 54) / 1 > (82 - 66) / 2); say('p7-nm-graph-tt4', /^Sai, đoạn 11h–12h/);
  ['p7-force-friction-tt4', 'p7-tp-independent-tt4', 'p7-light-beam-tt4', 'p7-mirror-tt4', 'p7-em-design-tt4', 'p7-em-poles-tt4', 'p7-cw-compass-tt4'].forEach((id) => say(id, /^Sai, /));
  say('p7-em-poles-tt3', /^Hút cực Bắc/); say('p7-shadow-tt3', /gần bức tường/); say('p7-light-beam-tt3', /đường thẳng/); say('p7-noise-tt3', /cửa kính hai lớp/); say('p7-method-plan-tt3', /^10 g muối mịn và khuấy giống hệt/);
});

test('hình vẽ đúng số liệu', () => {
  const PT = (s) => s.split(' ').map((p) => p.split(',').map(Number)), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const angle = (a, b, c) => Math.acos(((b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1])) / dist(a, b) / dist(a, c)) * 180 / Math.PI;
  const huong = (l) => (Math.atan2(l.y1 - l.y2, l.x2 - l.x1) * 180 / Math.PI + 360) % 180;
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'truc') { const t = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(t.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +t[d.vach].x1, id)); }
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'quat') { let a = -90; parts(q, 'data-part="slice"').forEach((s, i) => { const n = s.d.match(/-?[\d.]+/g).map(Number), g = Math.atan2(n[3] - n[1], n[2] - n[0]) * 180 / Math.PI; near(((g - a) % 360 + 540) % 360, 180, id, 1); a += h.phan[i].so * 3.6; }); }
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'goc-giao') near(huong(parts(q, 'data-part="cut"')[0]), h.goc, id, 0.5);
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { day: 6, bang: 14, thuoc: 1, cot: 2, duong: 2, gap: 4, 'tam-giac': 1, 'tam-giac-goc': 1 });
});

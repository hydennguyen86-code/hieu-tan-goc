/* Bộ luyện Khoa học 4, Toán 5 ghép hai bài (drills/khoahoc4-ket-hop-1.js, toan5-ket-hop-1.js): 22 + 16 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/khoahoc4-ket-hop-1.js', 'drills/toan5-ket-hop-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.khoahoc4KetHop1Drills, ...KL.toan5KetHop1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 7 bộ, 38 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 7); assert.equal(QS.length, 76); assert.equal(new Set(QS.map((q) => q.id)).size, 76);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 38);
  SETS.forEach((s) => {
    assert.match(s.id, /^(khoahoc4|toan5)-kh-[a-z-]+$/); assert.match(s.title.vi, /^(Khoa học 4|Toán 5) · Ghép hai bài: /); assert.match(s.title.en, /^(Science 4|Maths 5) · Two lessons in one: /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt5', l.key + '-tt6']);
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
  at.forEach((n) => assert.ok(n >= 16 && n <= 22, at.join()));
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

const n0 = (c) => nums(c)[0];
/** Bảng có đúng một dòng đạt và dòng đó là đáp án. */
const mot = (id, dat) => { const r = D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.includes(r[0][0]), id + ' ' + r[0][0]); };

const clock = (id) => D(id).mat.map((m) => m.gio * 60 + m.phut);
const allNums = (id) => nums(right(byId[id]).text.vi);

const so = (id) => D(id).diem.map((d) => d.so);
const pic = (id) => D(id).hang.map((h) => h.soHinh * D(id).moiHinh);
const dem1 = (id, dat) => assert.equal(nums(right(byId[id]).text.vi)[0], D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat).length, id);
const buoc = (o) => Object.entries(o).forEach(([id, [k, re]]) => { say(id, new RegExp('^Bước ' + k + '$')); assert.match(D(id).o[k - 1].vi, re, id); });

const tb = (a) => sum(a) / a.length;
/** Đổi "2 tấn 3 tạ", "345 yến", "3 250 kg" ra ki-lô-gam. */
const kg = (c) => sum([...String(c.vi || c).matchAll(/(\d+(?: \d{3})*) (tấn|tạ|yến|kg)/g)].map((m) => +m[1].replace(/ /g, '') * { 'tấn': 1000, 'tạ': 100, 'yến': 10, kg: 1 }[m[2]]));
const tron = (x, h) => Math.round(x / h) * h;

test('Khoa học 4: tính lại đáp án từ hình, bảng có đúng một dòng đạt', () => {
  const oxy = bar('s4-ar-burn-tt6').map((v) => v / 5); assert.equal(oxy.filter((v) => v === 6).length, 1); say('s4-ar-burn-tt6', new RegExp('^' + D('s4-ar-burn-tt6').cot[oxy.indexOf(6)].nhan.vi + '$'));
  const nuoc = D('s4-wc-clean-tt6').hang, k = nuoc.filter((h) => !/Giếng/.test(h.nhan.vi)), hop = bar('s4-nd-act-tt6'), nong = bar('s4-hc-heat-tt6');
  kq({ 's4-wc-clean-tt6': sum(k.map((h) => h.soHinh * 10)), 's4-nd-act-tt6': hop[0] + hop[3], 's4-hc-heat-tt6': nong[2] - Math.min(...nong) });
  const [ma, xe] = D('s4-wt-state-tt5').cot.map((c) => c.do); assert.ok(xe > ma && ma > 0); say('s4-wt-state-tt5', /^Viên trong ô tô, vì khí nóng hơn/);
  const [hl, san] = D('s4-wn-cause-tt5').cot.map((c) => c.do); assert.ok(san > hl); say('s4-wn-cause-tt5', /^Từ hành lang râm sang mặt sân nắng$/);
  const ngay = (c) => { const [d, m] = c.split('/').map(Number); return m * 100 + d; };
  mot('s4-wt-apply-tt6', (r) => r[1] === 'Ni lông' && r[2] === 'Phản quang'); mot('s4-wn-apply-tt6', (r) => ngay(r[1]) >= 815 && r[2] === 'Thường' && r[3] === 'Kín');
  mot('s4-nd-act-tt5', (r) => /^(Thịt|Cá)/.test(r[1]) && r[2] === 'Mắt trong'); mot('s4-fl-label-tt6', (r) => ngay(r[2]) >= 910 && /bí đỏ|cà rốt/.test(r[1]));
  mot('s4-dr-risk-tt5', (r) => r[1] === 'Đỏ–vàng' && r[2] === 'Gió nhẹ'); mot('s4-dr-act-tt6', (r) => { const [a, b] = r[1].match(/\d+/g).map(Number); return a <= 32 && 32 <= b && r[2] === 'Phản quang'; });
  // phép thử chưa công bằng: ngoài điều cần so sánh, chỉ lệch đúng một cột, và đáp án sửa cột đó
  [['s4-wt-props-tt6', 1, 2, /hở cổ/], ['s4-wc-apply-tt6', 1, 3, /cùng lượng nước/], ['s4-wn-role-tt6', 1, 2, /cùng chỗ nắng hoặc cùng chỗ râm/], ['s4-sn-light-tt6', 1, 2, /khoảng bằng nhau/]].forEach(([id, so1, lech, re]) => {
    const [a, b] = D(id).hang.map((r) => r.map((c) => c.vi || c)); assert.deepEqual(a.map((v, i) => i).filter((i) => i && a[i] !== b[i]), [so1, lech], id); say(id, re);
  });
  buoc({ 's4-ar-apply-tt6': [2, /quạt mạnh vào lửa/], 's4-wc-cycle-tt6': [1, /sôi mới bay hơi/], 's4-fl-choose-tt6': [3, /đã mở ngoài bàn nắng/], 's4-hc-act-tt6': [2, /Chờ thêm 15 phút/] });
});

test('Khoa học 4: câu an toàn không dạy trẻ tự cứu hay chờ đợi', () => {
  say('s4-dr-act-tt5', /^Hô to gọi người lớn/); assert.match(byId['s4-dr-act-tt5'].explain.vi, /không tự cứu một mình/); say('s4-wn-role-tt5', /tuyệt đối không xuống tắm/); say('s4-sn-safe-tt6', /^Sai, vì không đứng sau xe đỗ/);
  say('s4-hc-heat-tt5', /^Sai, vì hé cửa kính gần như không/); assert.match(byId['s4-hc-act-tt6'].explain.vi, /nhanh gấp 3 đến 5 lần người lớn/); say('s4-wc-apply-tt5', /^Không, vì đun sôi không loại được hoá chất độc$/); say('s4-fl-label-tt5', /^Không,/); say('s4-ar-props-tt6', /^Sai,.*phải bỏ$/);
});

test('Toán 5: tính lại đáp số', () => {
  const ha = (c) => n0(c) / (/m²/.test(c) ? 10000 : 1), cd = (id) => D(id).duong.map((d) => sum(d.chang.map((c) => n0(c)))), g = clock('m5-sp-calc-tt5'), ruong = bar('m5-au-apply-tt5');
  assert.equal(String(3450 / 10000)[3], '4'); say('m5-dc-place-tt5', /^Hàng phần trăm$/); near(0.75 * 1000, 750, 'gam'); say('m5-dc-place-tt6', /^Sai, vì 5,75 kg bằng 5 kg 750 g/);
  const v = D('m5-dc-cmp-tt5').hang.map((r) => [ha(r[1].vi || r[1]), r[0].vi]).sort((a, b) => b[0] - a[0]); assert.ok(v[0][0] > v[1][0]); assert.ok(right(byId['m5-dc-cmp-tt5']).text.vi === v[0][1]);
  const [t1, t2] = cd('m5-dc-cmp-tt6'); near(allNums('m5-dc-cmp-tt6')[0], (t2 - t1) * 10000 / 100, 'bản đồ', 1e-6);
  const vt = [25.7 / 2, 6.45 / 0.5, 38.4 / 3]; assert.equal(vt.indexOf(Math.max(...vt)), 1); say('m5-dc-apply-tt5', /^Xe B$/); assert.ok(84 * 4 < 5.8 * 60); say('m5-dc-apply-tt6', /^Đúng/);
  kq({ 'm5-au-units-tt5': 180 / 3 * 5 / 100, 'm5-au-calc-tt5': (9 * 50) * (4 * 50) / 10000, 'm5-sc-real-tt5': cd('m5-sc-real-tt5')[0] * 0.5 / 12 * 60, 'm5-sc-draw-tt5': 15 * 72 / 60 / 3, 'm5-dr-solve-tt5': 18 / 3 / 2 * 3, 'm5-dr-apply-tt5': 16000 / 4 * 3, 'm5-ca-keys-tt5': 198 % 12, 'm5-sp-calc-tt5': 18 / ((g[1] - g[0]) / 60), 'm5-sp-motion-tt5': 16 * 5 / (18 + 22) });
  const gio = (id, p) => { const [a, b] = allNums(id); assert.equal(a * 60 + b, p, id); };
  gio('m5-au-apply-tt5', (ruong[1] + ruong[3]) * 80); gio('m5-tc-mul-tt5', clock('m5-tc-mul-tt5')[0] + 3 * 45); gio('m5-tc-div-tt5', 455 / sum(pic('m5-tc-div-tt5'))); gio('m5-sp-motion-tt6', 465 + 15 / (18 - 12) * 60);
  assert.equal(2.5 * 100 - 180, 70); say('m5-au-apply-tt6', /^Đúng/); near(19 / 5, 3.8, 'dây'); near(15 / 4, 3.75, 'dây'); say('m5-ca-keys-tt6', /^Sai, vì 3,8 bằng 3,80/); near(12.4 * 50000, 620000, 'cm'); say('m5-ca-check-tt6', /^Sai, vì ước lượng phải khoảng 600 000 cm$/); assert.equal(4 * 105, 420); say('m5-tc-mul-tt6', /^Đúng/);
});

test('Toán 5: bảng có đúng một dòng đạt, bước sai', () => {
  const giay = (c) => { const [a, b] = nums(c); return a * 60 + b; };
  mot('m5-au-calc-tt6', (r) => { const [a, b] = r[1].match(/\d+/g).map(Number); return a * b / 10000 !== n0(r[2]); });
  mot('m5-sc-real-tt6', (r) => { const [a, b] = [n0(r[1]), n0(r[2])].map((m) => m / 100); return a - b === 4 && Math.abs(a / b - 5 / 3) < 1e-9; });
  mot('m5-dr-apply-tt6', (r) => n0(r[2]) === 4 * n0(r[1]) && n0(r[2]) - n0(r[1]) === 165000); mot('m5-ca-check-tt5', (r) => Math.abs(n0(r[1]) * n0(r[2]) - n0(r[3])) > 1e-6);
  mot('m5-tc-div-tt6', (r) => giay(r[1]) / 4 < 105); mot('m5-sp-calc-tt6', (r) => n0(r[1]) / n0(r[2]) > 14.5 + 1e-9);
  buoc({ 'm5-au-units-tt6': [2, /600 × 4$/], 'm5-sc-draw-tt6': [3, /200 : 2 500$/], 'm5-dr-solve-tt6': [1, /2 \+ 5 = 7$/] });
});

test('gợi ý của câu tìm bước sai không chỉ thẳng ra bước đó', () => {
  QS.filter((q) => q.data && q.data.loai === 'day').forEach((q) => q.options.filter((o) => !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /bước (đầu|cuối|giữa|mở đầu|\d)|ở giữa|là đúng/i, q.id); assert.doesNotMatch(o.feedback.en, /(first|last|middle|final|opening) step|step \d/i, q.id); }));
});

test('câu đúng hay sai: không để đáp án lúc nào cũng là "Sai"', () => {
  const x = QS.map((q) => right(q).text.vi), d = x.filter((v) => /^Đúng,/.test(v)).length, s = x.filter((v) => /^Sai,/.test(v)).length;
  assert.ok(d >= 7 && Math.abs(d - s) <= 3, d + ' đúng, ' + s + ' sai');
});

test('hình vẽ đúng số liệu', () => {
  const PT = (s) => s.split(' ').map((p) => p.split(',').map(Number)), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const angle = (a, b, c) => Math.acos(((b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1])) / dist(a, b) / dist(a, c)) * 180 / Math.PI;
  const huong = (l) => (Math.atan2(l.y1 - l.y2, l.x2 - l.x1) * 180 / Math.PI + 360) % 180;
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'luoi') assert.equal(parts(q, 'data-cell="#"').length, h.dong.join('').split('#').length - 1, id);
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'nhiet-ke') parts(q, 'data-part="level"').forEach((b, i) => near((226 - b.y) / 4, h.cot[i].do, id));
    if (h.loai === 'duong') { const d = parts(q, 'data-part="leg"').map((l) => l.x2 - l.x1), c = h.duong.flatMap((x) => x.chang.map((y) => n0(y))); assert.equal(d.length, c.length, id); d.forEach((x, i) => near(x / d[0], c[i] / c[0], id, 0.02)); }
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'hop') [h.dai, h.rong, h.cao].forEach((x) => assert.ok(q.figure.svg.includes('>' + x + ' ' + (h.donVi.vi || h.donVi) + '<'), id + ' ' + x));
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((x) => x.so)), 100, id);
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { bang: 17, 'nhiet-ke': 2, cot: 4, day: 7, tranh: 2, duong: 2, 'dong-ho': 2 });
});

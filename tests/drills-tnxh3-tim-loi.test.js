/* Bộ luyện TNXH 3 tìm chỗ nhầm và đổi một dữ kiện (drills/tnxh3-tim-loi-1.js, -2.js): 59 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình, bảng và đồng hồ; đối chiếu ô sai với kiến thức; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-tim-loi-1.js', 'drills/tnxh3-tim-loi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.tnxh3TimLoi1Drills, ...KL.tnxh3TimLoi2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
test('khung: 10 bộ, 59 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 10); assert.equal(QS.length, 118); assert.equal(new Set(QS.map((q) => q.id)).size, 118);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 59);
  SETS.forEach((s) => {
    assert.match(s.id, /^tnxh3-tl-[a-z-]+$/); assert.match(s.title.vi, /^TNXH 3 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^Science 3 · Spot the slip, try a change: /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt9', l.key + '-tt10']);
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
  at.forEach((n) => assert.ok(n >= 25 && n <= 33, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

const D = (id) => byId['s3-' + id].data;
const cell = (c) => (c && c.vi) || c;
const cot = (id, k) => D(id).hang.map((r) => cell(r[k]));
const say = (id, re) => assert.match(right(byId['s3-' + id]).text.vi, re, id);
const nums = (s) => (String(s).match(/\d+(?: \d{3})*/g) || []).map((x) => +x.replace(/ /g, ''));
const sum = (a) => a.reduce((x, y) => x + y, 0);
const DUNG_HET = ['pp-care', 'ap-move', 'dg-habit', 'nv-protect', 'cz-map', 'lf-water', 'mt-props', 'dn-spin', 'dr-map', 'st-three', 'sc-storm', 'hf-fit', 'hm-apply', 'uw-apply', 'pc-count'];

test('lời hỏi không báo trước bài làm đúng hay sai; khoảng 1/4 số bài làm là đúng; vị trí chỗ sai không cố định', () => {
  const T9 = QS.filter((q) => /-tt9$/.test(q.id)), at = {}; assert.equal(T9.length, 59);
  T9.forEach((q) => {
    assert.equal(q.kind, 'find-error'); assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id);
    const dv = q.data && q.data.loai === 'bang' ? ['dòng', 'in row'] : null, o = q.options.map((x) => x.text);
    o.forEach((x) => {
      assert.match(x.vi, /^(Đúng hết, không (bước|dòng|ý) nào sai$|Sai (bước|dòng|ý) \d, vì )/, q.id); assert.match(x.en, /^(All correct, no (step|row|point) is wrong$|Wrong (at step|in row|at point) \d, because )/, q.id);
      if (dv) { assert.ok(x.vi.includes(dv[0]), q.id); assert.ok(/row/.test(x.en), q.id); }
      assert.equal((x.vi.match(/^Sai \S+ (\d)/) || [])[1], (x.en.match(/^Wrong \w+ \w+ (\d)/) || [])[1], q.id);
    });
    assert.equal(o.filter((x) => /^Đúng hết/.test(x.vi)).length, 1, q.id);
    const k = o.filter((x) => /^Sai/.test(x.vi)).map((x) => x.vi.match(/\d/)[0]); assert.equal(new Set(k).size, q.id === 's3-mt-test-tt9' ? 2 : 3, q.id); /* bảng ấy chỉ có 2 dòng */
    const m = right(q).text.vi.match(/^Sai \S+ (\d)/); at[m ? m[1] : 0] = (at[m ? m[1] : 0] || 0) + 1;
  });
  assert.deepEqual(T9.filter((q) => /^Đúng hết/.test(right(q).text.vi)).map((q) => q.level.slice(3)).sort(), [...DUNG_HET].sort());
  Object.values(at).forEach((n) => assert.ok(n <= 24, JSON.stringify(at)));
  QS.filter((q) => /-tt10$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

test('gợi ý không chỉ thẳng vào chỗ sai', () => {
  QS.filter((q) => /-tt9$/.test(q.id)).forEach((q) => q.options.filter((o) => /^Đúng hết/.test(o.text.vi) && !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /(bước|dòng|ý) (\d|cuối|đầu)/, q.id); assert.doesNotMatch(o.feedback.en, /(step|row|point) \d|last (step|row|point)/, q.id); }));
});

test('bảng: dòng trái với kiến thức đúng là dòng đáp án nêu', () => {
  /** Cột k của bảng so với giá trị đúng; trả về các dòng lệch. */
  const lech = (id, k, dung) => { const c = cot(id, k); assert.equal(c.length, dung.length, id); return c.flatMap((x, i) => (x === dung[i] ? [] : [i + 1])); };
  Object.entries({
    'pp-needs': [1, ['Rễ', 'Lá', 'Rễ'], 2], 'ap-cover': [1, ['Lông vũ', 'Vảy', 'Lông mao'], 3], 'ap-move': [1, ['Cánh', 'Vây, đuôi', 'Bốn chân'], 0],
    'cr-flow': [1, ['Đẩy máu đi', 'Đưa máu từ tim đi', 'Đưa máu về tim'], 2], 'cz-map': [1, ['Đới nóng', 'Bán cầu Bắc', 'Đới lạnh'], 0], 'cz-zones': [1, ['Nóng quanh năm', 'Bốn mùa', 'Rét quanh năm'], 2],
    'lf-water': [1, ['Nước chảy', 'Đất bao quanh', 'Nước mặn'], 0], 'mt-props': [1, ['Không', 'Không', 'Có'], 0], 'dl-season': [1, ['Dài', 'Ngắn', 'Ngày+đêm=24h'], 2],
    'ss-shadow': [1, ['Hướng Tây', 'Rất ngắn', 'Hướng Đông'], 3], 'dr-four': [1, ['Bắc', 'Nam', 'Đông', 'Tây'], 3], 'sr-safe': [1, ['Có', 'Có', 'Không'], 3], 'st-three': [1, ['Xác định', 'Theo vật chứa', 'Lan toả khắp'], 0],
    'hf-protect': [1, ['Thay mũ mới', 'Thay mũ mới', 'Thay mũ mới'], 2], 'hm-know': [1, ['Nên uống', 'Không nên', 'Uống được'], 2], 'uw-use': [1, ['Thực vật', 'Động vật', 'Thực vật'], 2],
  }).forEach(([id, [k, dung, dong]]) => { assert.deepEqual(lech(id + '-tt9', k, dung), dong ? [dong] : [], id); say(id + '-tt9', dong ? new RegExp('^Sai dòng ' + dong + ',') : /^Đúng hết/); });
  const r = cot('bt-count-tt9', 1); assert.deepEqual([r[0], r[2]], [20, 32]); assert.equal(r[1], r[0] / 4); assert.notEqual(r[3], r[2] / 4); say('bt-count-tt9', /^Sai dòng 4.*= 8 /);
  const m = D('pc-table-tt9').hang.map((x) => [+cell(x[1]), +cell(x[2])]); assert.deepEqual(m.flatMap(([a, b], i) => (a * 4 === b ? [] : [i + 1])), [2]); say('pc-table-tt9', /^Sai dòng 2, vì 26 × 4 = 104/);
  const n = cot('sh-enough-tt9', 1).map((x) => nums(x)[0]); assert.deepEqual(n.flatMap((x, i) => (x >= 9 ? [] : [i + 1])), [2]); say('sh-enough-tt9', /^Sai dòng 2/);
  const t = cot('mt-test-tt9', 1).map((x) => nums(x)[0]); assert.deepEqual([t[1] / t[0], cell(D('mt-test-tt9').hang[0][2]) === cell(D('mt-test-tt9').hang[1][2])], [2, true]); say('mt-test-tt9', /^Sai dòng 2.*gấp đôi/);
});

test('sơ đồ: bước trái với kiến thức đúng là bước đáp án nêu', () => {
  Object.entries({ 'pp-parts': [2, /Hạt rơi/], 'ap-apply': [2, /lúc mèo đang ăn/], 'dg-path': [3, /Ruột già/], 'dg-care': [3, /Chạy đua/], 'bt-care': [3, /sữa ngọt rồi ngủ/], 'nv-parts': [2, /^Tim/], 'mt-apply': [2, /Hơ sát bếp/], 'ht-safe': [2, /tay trần/], 'dn-apply': [2, /Giữ yên quả cầu/], 'st-change': [3, /thành đá/], 'sc-rub': [2, /vào chậu nước/], 'hm-say-no': [2, /Nếm thử/], 'rc-react': [1, /Tay kẹp/] })
    .forEach(([id, [k, re]]) => { const o = D(id + '-tt9').o.map(cell); assert.match(o[k - 1], re, id); assert.equal(o.filter((x) => re.test(x)).length, 1, id); say(id + '-tt9', new RegExp('^Sai bước ' + k + ',')); });
  Object.entries({ 'dn-time': 'bước 2', 'sr-length': 'bước 2', 'ht-flow': 'ý 2', 'cr-pulse': 'ý 3', 'nv-apply': 'ý 3', 'cz-apply': 'ý 3', 'ht-apply': 'ý 3', 'ss-clock': 'ý 3', 'dr-apply': 'ý 3', 'st-apply': 'ý 3', 'sc-apply': 'ý 3', 'uw-save': 'ý 3', 'sh-hours': 'bước 3', 'rc-read': 'bước 3' }).forEach(([id, x]) => say(id + '-tt9', new RegExp('^Sai ' + x + ',')));
  say('dl-time-tt9', /^Sai (bước|ý) 3, vì 24 − 12 = 12/);
});

/** Số phút từ mặt đồng hồ tối đến mặt đồng hồ sáng hôm sau; hoặc từ sáng tới tối. */
const phut = (m) => (m.gio % 12) * 60 + m.phut;
const chu = (p) => Math.floor(p / 60) + ' giờ' + (p % 60 ? ' ' + (p % 60) + ' phút' : '');

test('đồng hồ: tính cả trước và sau khi đổi', () => {
  const ngu = D('sh-hours-tt10').mat.map(phut), a = 720 - ngu[0] + ngu[1]; assert.equal(right(byId['s3-sh-hours-tt10']).text.vi, 'Từ ' + chu(a) + ' lên ' + chu(a + 30));
  const mt = D('dl-time-tt10').mat.map(phut), b = 720 - mt[0] + mt[1]; assert.equal(right(byId['s3-dl-time-tt10']).text.vi, 'Từ ' + chu(b) + ' còn ' + chu(b - 15));
  const an = D('dg-habit-tt10').mat.map(phut); assert.deepEqual(nums(right(byId['s3-dg-habit-tt10']).text.vi), [an[1] - an[0], an[1] - an[0] + 15]);
  const nn = D('sh-hours-tt9').mat.map(phut); assert.equal(720 - nn[0], 180); assert.equal(nn[1], 390); assert.match(byId['s3-sh-hours-tt9'].prompt.vi, /3 giờ.*6 giờ 30 phút/);
  const v = D('dn-time-tt10').mat.map(phut); assert.equal(v[0], v[1]); assert.equal((v[1] + 180) % 720, 0); say('dn-time-tt10', /^12 giờ đêm$/);
  assert.equal(D('ss-clock-tt10').mat[0].gio, 2);
});

test('biểu đồ, nhiệt kế, thước, đường đi: tính lại đáp án', () => {
  const den = (id, a, b) => ['vi', 'en'].forEach((g) => assert.deepEqual(nums(right(byId['s3-' + id]).text[g]), [].concat(a, b), id + ' ' + g));
  const c = D('ap-apply-tt10'), s = sum(c.hang.map((h) => h.soHinh)) * c.moiHinh; den('ap-apply-tt10', c.moiHinh, [s, s + c.moiHinh]);
  const g = D('uw-save-tt10'), t = sum(g.hang.map((h) => h.soHinh)) * g.moiHinh; den('uw-save-tt10', t, t + 2 * g.moiHinh);
  const r = sum(D('bt-count-tt10').cot.map((x) => x.so)); den('bt-count-tt10', r, r + 1);
  const p = D('pc-table-tt10').cot.map((x) => x.so); assert.equal(p[1] - 40, p[2]); den('pc-table-tt10', p[2], []);
  const n = D('sh-enough-tt10').cot.map((x) => x.so), du = (a) => a.filter((x) => x >= 9).length; den('sh-enough-tt10', du(n), du([n[0], n[1], n[2] + 2]));
  const m = D('cr-pulse-tt10').cot.map((x) => x.so); den('cr-pulse-tt10', m[2], m[0]);
  const z = D('cz-apply-tt10').cot.map((x) => x.do); den('cz-apply-tt10', z[0] - z[1], z[0] - (z[1] - 6));
  const h = D('ht-flow-tt10').cot[0].do; say('ht-flow-tt10', new RegExp('dưới ' + h + ' °C|' + h + ' °C')); den('ht-apply-tt10', 2, D('ht-apply-tt10').cot[0].do);
  const l = D('sr-length-tt10').duong[0].chang.map((x) => nums(cell(x))[0]); den('sr-length-tt10', sum(l), sum(l) + 150);
  const e = D('sr-safe-tt10').duong.map((d) => sum(d.chang.map((x) => nums(cell(x))[0]))); den('sr-safe-tt10', 2, e[0] - e[1]);
  assert.deepEqual(D('sr-length-tt9').duong[0].chang.map((x) => nums(cell(x))[0]), [450, 380]);
  const w = D('rc-read-tt9'); assert.deepEqual([w.tu, w.den], [2, 9]); say('rc-read-tt9', /7 cm = 70 mm/);
  const y = D('rc-read-tt10'); den('rc-read-tt10', y.den * 10 + 30, y.den + 3);
  const f = D('hf-fit-tt10'); assert.equal(f.den - f.tu, 3); den('hf-fit-tt10', 7 - 3, []);
  den('pc-count-tt10', 31 * 4 - 21 * 4, []); den('uw-apply-tt10', 20 * 4 - 4 * 4, []); den('dl-season-tt10', 24 - 13, 24 - 11); den('sc-storm-tt10', 9 / 3, 3 / 3);
});

test('hình đã vẽ: đủ số hình tròn trong biểu đồ tranh, đủ ô trong bảng và sơ đồ', () => {
  QS.filter((q) => q.figure).forEach((q) => {
    const d = q.data, svg = q.figure.svg;
    if (d.loai === 'tranh') assert.equal((svg.match(/<circle/g) || []).length, sum(d.hang.map((h) => h.soHinh)) + 1, q.id);
    if (d.loai === 'bang') d.hang.flat().forEach((c) => assert.ok(svg.includes('>' + (c.vi || c)), q.id + ' ' + (c.vi || c)));
    if (d.loai === 'day') d.o.forEach((c) => ['vi', 'en'].forEach((g) => assert.ok(svg.includes(c[g]), q.id + ' ' + c[g])));
  });
  assert.equal(QS.filter((q) => q.figure).length, 61);
});

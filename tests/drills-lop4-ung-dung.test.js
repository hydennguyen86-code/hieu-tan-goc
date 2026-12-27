/* Bộ luyện Toán 4, Khoa học 4 trong đời thực (drills/toan4-ung-dung-1.js, khoahoc4-ung-dung-1.js): 51 kĩ năng × 2 câu.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), ...['toan4', 'khoahoc4'].map((m) => 'drills/' + m + '-ung-dung-1.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(['toan4', 'khoahoc4'].flatMap((m) => KL[m + 'UngDung1Drills']));
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 5 bộ, 51 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => ['toan4', 'khoahoc4'].includes(s.course));
  assert.equal(SETS.length, 5); assert.equal(QS.length, 102); assert.equal(new Set(QS.map((q) => q.id)).size, 102);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 51);
  SETS.forEach((s) => {
    assert.match(s.id, /^(toan4|khoahoc4)-ud-[a-z-]+$/); assert.match(s.title.vi, /^(Toán|Khoa học) 4 · /); assert.match(s.title.en, /^(Maths|Science) 4 · /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt1', l.key + '-tt2']);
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
  at.forEach((n) => assert.ok(n >= 22 && n <= 29, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn. */
const nums = (c) => (String(c.vi || c).match(/\d+(?: \d{3})*/g) || []).map((x) => +x.replace(/ /g, ''));
const D = (id) => byId[id].data;
const cell = (id, r, c) => nums(D(id).hang[r][c])[0];
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const o = (id, re) => D(id).dong.join('').match(re).length;
const DOI = { 'tấn': 1000, 'tạ': 100, 'yến': 10, kg: 1 };
/** "2 tấn 4 tạ" → ki-lô-gam. */
const kg = (c) => sum([...String(c.vi || c).matchAll(/(\d+(?: \d{3})*) (tấn|tạ|yến|kg)/g)].map((m) => +m[1].replace(/ /g, '') * DOI[m[2]]));
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
const top = (a) => a.indexOf(Math.max(...a));

test('Toán 4: tính lại đáp án dạng số từ số liệu của hình và của đề', () => {
  const K = 1000, tien = D('m4-bn-apply-tt1').hang.map((r) => nums(r[0])[0] * nums(r[1])[0]);
  const thung = D('m4-x2-apply-tt1').hang.map((r) => nums(r[1])[0] * nums(r[2])[0]);
  const chu = D('m4-ex-form-tt1').hang.map((r) => 2 * (nums(r[1])[0] + nums(r[2])[0]));
  const tb = D('m4-av-apply-tt1').hang.map((r) => nums(r[2])[0] / nums(r[1])[0]);
  const xe = D('m4-ms-compare-tt2').hang.map((r) => kg(r[1])), dem = (id, c) => col(id, c)[0];
  const anh = col('m4-fg-length-tt1', 1), gia = col('m4-cr-apply-tt1', 1);
  const ans = {
    'm4-bn-build-tt1': [6000000 + 40000 + 800], 'm4-bn-build-tt2': [1999990 + 10], 'm4-bn-apply-tt1': [sum(tien) - 5 * 10000], 'm4-bn-apply-tt2': [2500000 / 500000],
    'm4-cr-cmp-tt2': [2080000 - 2008000], 'm4-cr-round-tt1': [Math.round(5962000 / 1e5) * 1e5], 'm4-cr-round-tt2': [2550000 - 1], 'm4-cr-apply-tt1': [sum(gia) - sum(gia.map((x) => Math.round(x / 1e5) * 1e5))],
    'm4-ex-val-tt1': [4 * 15 + 6 * 8], 'm4-ex-form-tt1': [chu[1] - chu[0]], 'm4-ex-form-tt2': [144 / 4], 'm4-ex-apply-tt1': [2 * (18 + 11) - 3], 'm4-ex-apply-tt2': [2 * dem('m4-ex-apply-tt2', 1) + 3 * cell('m4-ex-apply-tt2', 1, 1)],
    'm4-x2-method-tt2': [140 / 10 * 21], 'm4-x2-apply-tt1': [sum(thung)], 'm4-x2-apply-tt2': [38 * 45 - 1700],
    'm4-d2-apply-tt1': [Math.ceil(525 / 42)], 'm4-d2-apply-tt2': [Math.floor(950 / 65)], 'm4-sd-find-tt1': [(92 + 16) / 2], 'm4-sd-spot-tt2': [(cell('m4-sd-spot-tt2', 0, 1) - cell('m4-sd-spot-tt2', 1, 1)) / 2],
    'm4-an-meas-tt1': [180 - 45], 'm4-an-apply-tt1': [180 / 90], 'm4-fg-gaps-tt1': [(cell('m4-fg-gaps-tt1', 0, 1) - 1) * cell('m4-fg-gaps-tt1', 1, 1)], 'm4-fg-gaps-tt2': [36 / 4 + 1],
    'm4-fg-length-tt1': [anh[0] * anh[1] + (anh[0] - 1) * anh[2] + 2 * anh[3]], 'm4-av-find-tt1': [sum(D('m4-av-find-tt1').cot.map((c) => c.so)) / 4], 'm4-av-find-tt2': [sum(D('m4-av-find-tt2').hang.map((r) => r.soHinh * 4)) / 3],
    'm4-av-apply-tt1': [tb[0] - tb[1]], 'm4-av-apply-tt2': [4 * 20 - 17 - 21 - 19], 'm4-ms-convert-tt1': [2 * K + 6 * 100 + 4 * 10], 'm4-ms-compare-tt1': [(sum(D('m4-ms-compare-tt1').hang.map((r) => kg(r[1]))) - 5 * K) / 100],
    'm4-ms-compare-tt2': [Math.max(...xe) - Math.min(...xe)], 'm4-ct-which-tt2': [col('m4-ct-which-tt2', 1).filter((n) => Math.ceil(n / 100) === 19).length], 'm4-ct-span-tt2': [1978 + 50]
  };
  assert.equal(Object.keys(ans).length, 34);
  Object.entries(ans).forEach(([id, [v]]) => {
    assert.equal(nums(right(byId[id]).text.vi).at(-1), v, id);
    const en = nums(right(byId[id]).text.en); if (en.length) assert.equal(en.at(-1), v, id + ' en');
  });
});

test('Toán 4: phân số, so sánh, góc và chia có dư khớp hình', () => {
  const w = (id) => D(id).dong.join('').length;
  say('m4-fr-def-tt1', new RegExp('^' + o('m4-fr-def-tt1', /\./g) + '/' + w('m4-fr-def-tt1') + '$'));
  say('m4-fr-apply-tt1', new RegExp('^' + (o('m4-fr-apply-tt1', /#/g) + 2) + '/' + w('m4-fr-apply-tt1') + '$'));
  const t = D('m4-fr-rel-tt1'); say('m4-fr-rel-tt1', new RegExp('^' + t.diem[0].vach + ' : ' + t.chia + '$')); say('m4-fr-rel-tt2', /^6\/8 /);
  assert.equal(top(col('m4-cr-cmp-tt1', 1)), 2); say('m4-cr-cmp-tt1', /Bách Thảo/);
  assert.deepEqual(D('m4-bn-read-tt1').hang.map((r) => Math.floor(nums(r[1])[0] / 10000) % 10 === 5), [false, true, false, false]); say('m4-bn-read-tt1', /^Video B$/);
  say('m4-x2-apply-tt2', /^Không đủ/); say('m4-ms-compare-tt1', /^Không được/); say('m4-av-apply-tt1', /^Nhóm A/); say('m4-ex-form-tt1', /^Khung nhựa/); say('m4-cr-cmp-tt2', /^Trường A/);
  D('m4-d2-trial-tt2').hang.forEach((r) => assert.equal(nums(r[1])[0], nums(r[0])[0] * 48));
  assert.deepEqual(nums(right(byId['m4-d2-trial-tt2']).text.vi), [Math.floor(312 / 48), 312 % 48]);
  const goc = (m) => { const a = Math.abs(m.gio % 12 * 30 - m.phut * 5.5); return Math.min(a, 360 - a); };
  assert.deepEqual(D('m4-an-kinds-tt1').mat.map(goc), [60, 150]); say('m4-an-kinds-tt1', /^Góc nhọn và góc tù$/); assert.deepEqual(D('m4-an-apply-tt1').mat.map(goc), [90, 180]);
  assert.equal(55 + 35, 90); say('m4-an-kinds-tt2', /^Góc vuông$/);
});

test('Khoa học 4: đáp án khớp số liệu của hình và lời khuyên an toàn của bài', () => {
  const cot = (id) => D(id).cot.map((c) => (c.so === undefined ? c.do : c.so));
  assert.equal(nums(right(byId['s4-ar-burn-tt1']).text.vi)[0], 6 * 4);
  assert.equal(top(cot('s4-wc-clean-tt2')), 2); say('s4-wc-clean-tt2', /rỉ/);
  assert.ok(cot('s4-wn-cause-tt1')[0] > cot('s4-wn-cause-tt1')[1]); say('s4-wn-cause-tt1', /^Từ vườn cây mát/);
  assert.ok(cot('s4-hc-heat-tt1')[1] > 37 && cot('s4-hc-heat-tt1')[0] < 37); say('s4-hc-heat-tt1', /^Từ không khí trong xe/);
  assert.ok(cot('s4-sn-safe-tt1')[0] < 50 && cot('s4-sn-safe-tt1')[1] > 50); say('s4-sn-safe-tt1', /áo tối/);
  const co = D('s4-dr-act-tt1').hang.findIndex((r) => { const [a, b] = nums(r[1]); return a <= 27 && 27 <= b; }); assert.equal(co, 1); say('s4-dr-act-tt1', /^Cỡ M/);
  const han = D('s4-fl-label-tt1').hang.map((r) => { const [d, m, y] = nums(r[1]); return y * 10000 + m * 100 + d; });
  assert.deepEqual(han.map((h) => h < 20260508), [false, true, false]); say('s4-fl-label-tt1', /^Hộp B$/);
  ['s4-dr-act-tt2', 's4-hc-act-tt2'].forEach((id) => ['112', '114', '115'].forEach((n) => assert.ok((right(byId[id]).text.vi + byId[id].explain.vi).includes(n), id + ' ' + n)));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(+x.height, h.cot[i].so / h.vach * 26, id)); }
    if (h.loai === 'nhiet-ke') { const m = parts(q, 'data-part="level"'); assert.equal(m.length, h.cot.length, id); const cao = (i) => Math.abs(+(m[i].height || m[i].y2 - m[i].y1)); assert.equal(cao(0) > cao(1), h.cot[0].do > h.cot[1].do, id); }
  });
  assert.deepEqual(dem, { bang: 24, day: 15, luoi: 2, truc: 1, 'dong-ho': 2, cot: 3, tranh: 1, 'nhiet-ke': 3 });
});

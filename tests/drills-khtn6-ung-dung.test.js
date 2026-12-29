/* Bộ luyện Vật lí, Hoá học, Sinh học 6 trong đời thực (drills/vatly6-, hoahoc6-, sinhhoc6-ung-dung-*.js): 74 kĩ năng × 2 câu.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const PHAN = [['vatly6', 1], ['vatly6', 2], ['hoahoc6', 1], ['sinhhoc6', 1], ['sinhhoc6', 2]];
[...pathScripts(), ...PHAN.map(([m, i]) => 'drills/' + m + '-ung-dung-' + i + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(PHAN.flatMap(([m, i]) => KL[m + 'UngDung' + i + 'Drills']));
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 10 bộ, 74 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => ['vatly6', 'hoahoc6', 'sinhhoc6'].includes(s.course));
  assert.equal(SETS.length, 10); assert.equal(QS.length, 148); assert.equal(new Set(QS.map((q) => q.id)).size, 148);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 74);
  SETS.forEach((s) => {
    assert.match(s.id, /^(vatly|hoahoc|sinhhoc)6-ud-[a-z-]+$/); assert.match(s.title.vi, /^(Vật lí|Hoá học|Sinh học) 6 · /); assert.match(s.title.en, /^(Physics|Chemistry|Biology) 6 · /);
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
  at.forEach((n) => assert.ok(n >= 30 && n <= 44, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân. */
const nums = (c) => (String(c.vi || c).match(/\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const D = (id) => byId[id].data;
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const chu = (id, c) => D(id).hang.map((r) => r[c].vi || r[c]);
const cot = (id) => D(id).cot.map((c) => c.so), nhan = (id, i) => D(id).cot[i].nhan.vi, nhiet = (id) => D(id).cot.map((c) => c.do);
const sum = (x) => x.reduce((p, q) => p + q, 0);
const min = (x) => x.indexOf(Math.min(...x)), max = (x) => x.indexOf(Math.max(...x));
const phut = (m) => m.gio * 60 + m.phut;
const say = (id, x) => { const t = right(byId[id]).text.vi; assert.ok(x instanceof RegExp ? x.test(t) : t.startsWith(x), id + ': ' + t); };
const one = (id, list) => { assert.equal(list.filter(Boolean).length, 1, id); return list.indexOf(true); };

test('tính lại đáp án dạng số từ số liệu của hình và của đề', () => {
  const lx = D('p6-sp-scale-tt1').hang.map((r) => [nums(r[0])[0], nums(r[1])[0]]), nang = col('p6-wg-compute-tt2', 1), hieu = (x) => Math.max(...x) - Math.min(...x);
  const ans = {
    'p6-ms-read-tt1': D('p6-ms-read-tt1').den - D('p6-ms-read-tt1').tu, 'p6-ms-apply-tt1': hieu(nhiet('p6-ms-apply-tt1')), 'p6-ms-apply-tt2': 690 - 240,
    'p6-tm-measure-tt1': phut(D('p6-tm-measure-tt1').mat[1]) - phut(D('p6-tm-measure-tt1').mat[0]), 'p6-sp-scale-tt1': lx[0][1] + 250 * (lx[1][1] - lx[0][1]) / 100,
    'p6-wg-compute-tt2': (nang[0] / 1000 + nang[1]) * 10, 'p6-es-convert-tt2': 100 - cot('p6-es-convert-tt2')[2], 'p6-mm-magnifier-tt1': 1.5 * 6, 'p6-mm-magnifier-tt2': 10 / 2,
    'p6-em-model-tt2': 5 * 30 / 100, 'c6-ox-comp-tt1': 500 * 0.78, 'c6-mt-raw-tt2': cot('c6-mt-raw-tt2')[0] - cot('c6-mt-raw-tt2')[3],
    'b6-cl-size-tt1': 10000 / 200, 'b6-cd-math-tt1': cot('b6-cd-math-tt1')[3] * 2, 'b6-cd-math-tt2': Math.log2(40 / 5),
    'b6-cf-ranks-tt2': new Set(D('b6-cf-ranks-tt2').hang.map((r) => (r[1].vi || r[1]).split(' ')[0])).size
  };
  Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => assert.ok(Math.abs(nums(right(byId[id]).text[g])[0] - v) < 1e-9, id + ' ' + g + ' ' + v)));
  assert.ok(lx.every(([m, l]) => l === lx[0][1] + m * (lx[1][1] - lx[0][1]) / 100)); assert.equal(sum(cot('p6-es-convert-tt2')), 100);
  const cb = cot('b6-cd-math-tt1'); assert.ok(cb.slice(1).every((n, i) => n === 2 * cb[i]));
  assert.equal(hieu(nhiet('b6-pl-roles-tt1')), 6); say('b6-pl-roles-tt1', /^Mát hơn 6 °C/); const ch = cot('b6-bd-protect-tt1'); assert.equal(ch[3] - ch[0], 12); say('b6-bd-protect-tt1', /^Nhiều hơn 12 loài/);
  assert.ok(Math.abs(nums(chu('p6-mn-phases-tt2', 1)[0])[0] + 29.5 / 2 - 18) < 1); say('p6-mn-phases-tt2', /18$/);
});

test('Vật lí, Hoá học: chọn dòng, chọn cột khớp số liệu của hình', () => {
  const cm = (x) => nums(x)[0] * (/ mm$/.test(x) ? 0.1 : / m$/.test(x) ? 100 : 1);
  const t = one('p6-ms-tool-tt1', D('p6-ms-tool-tt1').hang.map((r) => cm(r[1].vi || r[1]) >= 140 && Math.abs(cm(r[2].vi || r[2]) - 0.1) < 1e-9)); say('p6-ms-tool-tt1', chu('p6-ms-tool-tt1', 0)[t]);
  say('p6-tm-convert-tt2', chu('p6-tm-convert-tt2', 0)[min(chu('p6-tm-convert-tt2', 2).map((x) => nums(x)[0] * (/phút/.test(x) ? 60 : 1)))]);
  say('p6-wg-compute-tt1', nhan('p6-wg-compute-tt1', one('p6-wg-compute-tt1', cot('p6-wg-compute-tt1').map((n) => n === 20))));
  say('p6-fd-friction-tt2', nhan('p6-fd-friction-tt2', max(cot('p6-fd-friction-tt2')))); assert.equal(max(col('p6-fd-drag-tt2', 2)), 0); say('p6-fd-drag-tt2', /^Mũi nhọn/);
  assert.ok(nhiet('p6-ef-transfer-tt1')[0] > nhiet('p6-ef-transfer-tt1')[1]); say('p6-ef-transfer-tt1', /cốc A sang .*cốc B$/);
  const k = D('p6-mm-microscope-tt1').hang.map((r) => nums(r[1])[0] * nums(r[2])[0]); assert.equal(Math.max(...k), 300); say('p6-mm-microscope-tt1', chu('p6-mm-microscope-tt1', 0)[max(k)]);
  say('p6-ss-sun-tt2', 'Lúc ' + nhan('p6-ss-sun-tt2', min(cot('p6-ss-sun-tt2')))); say('p6-sn-height-tt1', nhan('p6-sn-height-tt1', min(cot('p6-sn-height-tt1'))));
  say('p6-em-ratio-tt1', chu('p6-em-ratio-tt1', 0)[min(col('p6-em-ratio-tt1', 1).map((d) => Math.abs(d - 24 * 0.27)))]);
  assert.deepEqual(nhiet('c6-st-change-tt1').map((d) => d > 32), [false, true]); say('c6-st-change-tt1', /hiên nắng/);
  say('c6-st-apply-tt2', nhan('c6-st-apply-tt2', min(cot('c6-st-apply-tt2')))); say('c6-ox-apply-tt1', nhan('c6-ox-apply-tt1', max(cot('c6-ox-apply-tt1'))));
  assert.ok(nhiet('c6-mx-dissolve-tt1')[1] > nhiet('c6-mx-dissolve-tt1')[0]); say('c6-mx-dissolve-tt1', /^Cốc 2/);
  assert.equal(max(col('c6-ff-food-tt1', 1)), 0); assert.equal(max(col('c6-ff-food-tt1', 2)), 1); say('c6-ff-food-tt1', /^Lạc cho nhiều chất béo hơn/);
});

test('Sinh học: chọn dòng khớp đặc điểm trong bảng', () => {
  const chon = (id, dk) => say(id, chu(id, 0)[one(id, D(id).hang.map((r) => dk(r.map((c) => c.vi || c))))]);
  chon('b6-cl-parts-tt1', (r) => r[1] === 'Vùng nhân'); chon('b6-cl-plant-animal-tt1', (r) => r[1] === 'Không'); chon('b6-cf-kingdoms-tt1', (r) => /1 TB nhân thực/.test(r[1]));
  chon('b6-ba-structure-tt1', (r) => r[1] === 'Hình xoắn' && r[2] === 'Có'); chon('b6-vi-structure-tt1', (r) => r[2] === 'Chưa TB'); chon('b6-pf-protists-tt1', (r) => /^1 TB.*lục lạp/.test(r[1]));
  chon('b6-pl-groups-tt1', (r) => r[1] === 'Có' && r[2] === 'Bào tử'); chon('b6-an-groups-tt1', (r) => r[1] === 'Có' && r[2] === 'Da ẩm'); chon('b6-lf-groups-tt1', (r) => r[1] === '6 chân');
  assert.deepEqual(chu('b6-lc-organisms-tt1', 1).map((x) => x === '1 tế bào'), [true, false, true]); say('b6-lc-organisms-tt1', /^Mẫu 1 và mẫu 3$/);
  say('b6-an-roles-tt1', nhan('b6-an-roles-tt1', max(cot('b6-an-roles-tt1'))));
  const cum = cot('b6-vi-roles-tt1'); assert.ok(cum[0] > cum[1] && cum[1] > cum[2] && cum[2] > 0); say('b6-vi-roles-tt1', /giảm dần nhưng vẫn còn/);
  const sua = nhiet('b6-lm-yoghurt-tt1'); assert.ok(sua[0] >= 40 && sua[0] <= 45 && sua[1] < 40); say('b6-lm-yoghurt-tt1', /giảm quá thấp/);
  assert.ok(!chu('b6-lf-fieldwork-tt2', 0).includes('Nơi lấy mẫu')); say('b6-lf-fieldwork-tt2', /^Nơi lấy mẫu$/);
});

test('vết chó cắn: rửa xà phòng 15 phút rồi đi khám', () => {
  const q = byId['b6-vi-roles-tt2']; assert.match(right(q).text.vi, /xà phòng.*15 phút.*đi khám/); assert.match(right(q).text.en, /soap.*15 minutes.*doctor/); assert.match(q.explain.vi, /15 phút.*đi khám/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'nhiet-ke') { const v = parts(q, 'data-part="level"'), y0 = +parts(q, 'data-deg="0"')[0].y1; assert.equal(v.length, h.cot.length, id); v.forEach((x, i) => near((y0 - x.y) / 4, h.cot[i].do, id)); }
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(+x.height, h.cot[i].so / h.vach * 26, id)); }
    if (h.loai === 'thuoc') { const v = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+v.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
  });
  assert.deepEqual(dem, { bang: 33, day: 24, cot: 12, 'nhiet-ke': 6, thuoc: 1, 'dong-ho': 1 });
});

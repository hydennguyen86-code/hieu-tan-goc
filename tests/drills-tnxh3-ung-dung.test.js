/* Bộ luyện TNXH 3 trong đời thực (drills/tnxh3-ung-dung-1.js … -5.js): 101 kĩ năng × 2 câu.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), ...[1, 2, 3, 4, 5].map((i) => 'drills/tnxh3-ung-dung-' + i + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([1, 2, 3, 4, 5].flatMap((i) => KL['tnxh3UngDung' + i + 'Drills']));
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 10 bộ, 101 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => s.course === 'tnxh3');
  assert.equal(SETS.length, 10); assert.equal(QS.length, 202); assert.equal(new Set(QS.map((q) => q.id)).size, 202);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 101);
  SETS.forEach((s) => {
    assert.match(s.id, /^tnxh3-ud-[a-z-]+$/); assert.match(s.title.vi, /^TNXH 3 · /); assert.match(s.title.en, /^Science 3 · /);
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
  at.forEach((n) => assert.ok(n >= 44 && n <= 57, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn. */
const nums = (c) => (String(c.vi || c).match(/\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const D = (id) => byId[id].data;
const cell = (id, r, c) => nums(D(id).hang[r][c])[0];
const bar = (id, i) => (D(id).cot[i].so === undefined ? D(id).cot[i].do : D(id).cot[i].so);
const pic = (id) => D(id).hang.map((r) => r.soHinh * D(id).moiHinh);
const phut = (id, i) => D(id).mat[i].gio * 60 + D(id).mat[i].phut;
const chang = (id, i) => sum(D(id).duong[i].chang.map((c) => nums(c)[0]));
const o = (id, re) => D(id).dong.join('').match(re).length;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const all = (id) => D(id).cot.map((c, i) => bar(id, i));

test('tính lại đáp án dạng số từ số liệu của hình và của đề', () => {
  // mã câu: [giá trị tính lại, số thứ mấy trong đáp án (−1: số cuối)]
  const T = (id) => ((phut(id, 1) - phut(id, 0)) % 720 + 720) % 720;
  const ans = {
    's3-ap-apply-tt1': [pic('s3-ap-apply-tt1')[0] + pic('s3-ap-apply-tt1')[1]], 's3-bt-count-tt1': [sum(all('s3-bt-count-tt1'))], 's3-bt-count-tt2': [4 * 7 - 20],
    's3-cr-pulse-tt1': [bar('s3-cr-pulse-tt1', 1) - bar('s3-cr-pulse-tt1', 0)], 's3-ht-flow-tt1': [bar('s3-ht-flow-tt1', 0) - bar('s3-ht-flow-tt1', 2)], 's3-sc-storm-tt1': [9 / 3],
    's3-uw-save-tt1': [sum(pic('s3-uw-save-tt1'))], 's3-ss-clock-tt1': [T('s3-ss-clock-tt1') / 60], 's3-ct-read-tt1': [bar('s3-ct-read-tt1', 1) - bar('s3-ct-read-tt1', 0)],
    's3-sr-length-tt1': [chang('s3-sr-length-tt1', 0) - chang('s3-sr-length-tt1', 1)], 's3-sr-length-tt2': [1120 - 870], 's3-sr-safe-tt1': [chang('s3-sr-safe-tt1', 1) - chang('s3-sr-safe-tt1', 0)],
    's3-pc-count-tt1': [26 * 4], 's3-pc-table-tt1': [bar('s3-pc-table-tt1', 1) - bar('s3-pc-table-tt1', 0)], 's3-pc-table-tt2': [cell('s3-pc-table-tt2', 1, 2) - cell('s3-pc-table-tt2', 1, 1)],
    's3-sh-hours-tt1': [T('s3-sh-hours-tt1') / 60], 's3-sh-hours-tt2': [24 - 20 + 5, -1], 's3-sh-enough-tt1': [T('s3-sh-enough-tt1') / 60],
    's3-la-count-tt1': [o('s3-la-count-tt1', /#/g)], 's3-la-shade-tt1': [18 - o('s3-la-shade-tt1', /#/g), -1], 's3-wc-tally-tt1': [pic('s3-wc-tally-tt1')[0] - pic('s3-wc-tally-tt1')[2]], 's3-rg-data-tt1': [sum(all('s3-rg-data-tt1'))], 's3-rg-data-tt2': [27 - 11],
    's3-mh-numbers-tt1': [bar('s3-mh-numbers-tt1', 2) - bar('s3-mh-numbers-tt1', 0)], 's3-pn-table-tt1': [bar('s3-pn-table-tt1', 2) - bar('s3-pn-table-tt1', 0)],
    's3-rc-read-tt1': [(D('s3-rc-read-tt1').den - D('s3-rc-read-tt1').tu) * 10], 's3-rc-read-tt2': [(D('s3-rc-read-tt2').den - D('s3-rc-read-tt2').tu) * 10],
    's3-bb-money-tt1': [40000 - cell('s3-bb-money-tt1', 0, 1) - cell('s3-bb-money-tt1', 1, 1) - cell('s3-bb-money-tt1', 2, 1)], 's3-bb-money-tt2': [50000 - 21000 - 7000 - 4000],
    's3-pf-grams-tt1': [1000 - 6 * cell('s3-pf-grams-tt1', 0, 1)], 's3-pf-grams-tt2': [400 - 5 * 75], 's3-ec-habit-tt1': [25 - bar('s3-ec-habit-tt1', 1)],
    's3-tw-convert-tt1': [(bar('s3-tw-convert-tt1', 0) + bar('s3-tw-convert-tt1', 2)) / 1000], 's3-tw-save-tt1': [4 * (bar('s3-tw-save-tt1', 1) - bar('s3-tw-save-tt1', 0))],
    's3-bd-picto-tt1': [pic('s3-bd-picto-tt1')[0] + pic('s3-bd-picto-tt1')[1]], 's3-bd-recycle-tt2': [(25 + 15) / 5], 's3-ca-join-tt1': [sum(pic('s3-ca-join-tt1'))], 's3-mv-time-tt2': [T('s3-mv-time-tt2')],
    's3-mv-ticket-tt1': [70000 - 2 * cell('s3-mv-ticket-tt1', 0, 1) - cell('s3-mv-ticket-tt1', 1, 1)], 's3-st-know-tt1': [2026 - cell('s3-st-know-tt1', 0, 1)]
  };
  assert.ok(Object.keys(ans).length >= 38);
  Object.entries(ans).forEach(([id, [v, i]]) => ['vi', 'en'].forEach((g) => near(nums(right(byId[id]).text[g]).at(i || 0), v, id + ' ' + g + ' = ' + right(byId[id]).text[g], 1e-6)));
});

test('đáp án có giờ phút và đáp án bằng chữ khớp số liệu của hình', () => {
  const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
  const gio = (m) => Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + m % 60 + ' phút' : '');
  const co = (id, s) => assert.ok(right(byId[id]).text.vi.includes(s), id + ': ' + s);
  co('s3-dl-time-tt1', gio(phut('s3-dl-time-tt1', 1) + 720 - phut('s3-dl-time-tt1', 0))); co('s3-dl-time-tt2', gio(17 * 60 + 20 - 6 * 60 - 50));
  co('s3-ec-plan-tt1', gio(phut('s3-ec-plan-tt1', 0) + 20)); co('s3-mv-time-tt1', gio(phut('s3-mv-time-tt1', 0) + 45)); assert.ok(phut('s3-mv-time-tt1', 0) + 45 > 11 * 60 + 30); co('s3-sh-enough-tt2', gio(24 * 60 - 4 * 60));
  co('s3-ss-clock-tt1', '85 cm');
  const min = (id) => all(id).indexOf(Math.min(...all(id))), max = (id) => all(id).indexOf(Math.max(...all(id)));
  assert.equal(min('s3-ec-habit-tt1'), 1); say('s3-ec-habit-tt1', /^Bình/); assert.equal(min('s3-ss-shadow-tt1'), 1); say('s3-ss-shadow-tt1', /12 giờ/);
  assert.equal(max('s3-ct-zones-tt1'), 1); assert.equal(min('s3-ct-zones-tt1'), 0); say('s3-ct-zones-tt1', /Vùng B.*Vùng C.*Vùng A/);
  const nam = D('s3-st-know-tt1').hang.map((r) => nums(r[1])[0]); assert.equal(nam.indexOf(Math.min(...nam)), 0); say('s3-st-know-tt1', /^Tiểu học Tre/);
  const tang = D('s3-pc-table-tt2').hang.map((r) => nums(r[2])[0] - nums(r[1])[0]); assert.equal(tang.indexOf(Math.max(...tang)), 1); say('s3-pc-table-tt2', /^Diệp/);
  const mu = D('s3-hf-fit-tt2').hang.findIndex((r) => { const [a, b] = nums(r[1]); return a <= 51 && 51 <= b; }); assert.equal(mu, 1); say('s3-hf-fit-tt2', /cỡ M/);
  assert.ok(2027 - cell('s3-hf-protect-tt1', 1, 1) < 5 && 2027 - cell('s3-hf-protect-tt1', 2, 1) > 5); say('s3-hf-protect-tt1', /^Mũ B/);
  assert.ok(sum([0, 1, 2].map((r) => cell('s3-bb-groups-tt1', r, 1))) <= 35000); say('s3-bb-groups-tt1', /^Cháo yến mạch \+ Sữa tươi \+ Quả quýt$/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(+x.height, h.cot[i].so / h.vach * 26, id)); }
    if (h.loai === 'thuoc') { const v = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+v.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
  });
  assert.deepEqual(dem, { day: 22, cot: 13, bang: 33, tranh: 6, 'dong-ho': 10, 'nhiet-ke': 6, thuoc: 3, duong: 2, luoi: 2 });
});

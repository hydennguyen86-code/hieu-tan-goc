/* Bộ luyện Sinh học 7 "Sinh học quanh con" (drills/sinh7-doi-song.js): 28 kĩ năng × 2 câu, 5 bộ.
 * Tự nạp tệp của mình (không cần nối sẵn vào js/): kiểm khung, phủ kĩ năng, TÍNH LẠI đáp số và phương án sai, đo hình từ SVG, cân bằng đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const LESSONS = ['b7-sweat-refill', 'b7-meal-energy', 'b7-height-chart', 'b7-leaf-water', 'b7-water-budget', 'b7-cutting-roots', 'b7-light-bend', 'b7-dragonfruit-lights', 'b7-tree-rings',
  'b7-seed-germination', 'b7-egg-incubator', 'b7-fish-tank', 'b7-dog-bite', 'b7-sting-insects'];
const env = load();
const KL = env.KL;
['js/skill-map.js', 'js/skill-map-sinh7.js', 'drills/sinh7-doi-song.js'].forEach(env.run);
const SETS = [...KL.sinh7DoiSongDrills];
const QS = SETS.flatMap((s) => [...s.questions]);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const right = (q) => q.options.find((o) => o.correct);
const wrong = (q) => [...q.options].filter((o) => !o.correct);
const nums = (s) => (String(s).replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d),(\d)/g, '$1.$2').match(/\d+(?:\.\d+)?/g) || []).map(Number);
const near = (a, b, msg, eps = 0.06) => assert.ok(Math.abs(a - b) <= eps, `${msg}: ${a} ≠ ${b}`);
const plain = (x) => JSON.parse(JSON.stringify(x));

test('5 bộ, 28 kĩ năng của 14 bài, mỗi kĩ năng 2 câu, xem lại đúng bài gốc', () => {
  assert.equal(SETS.length, 5);
  assert.equal(QS.length, 56);
  assert.equal(new Set(QS.map((q) => q.id)).size, 56);
  const skills = [...KL.skillMap.sinhhoc7].filter((s) => LESSONS.includes(s.lesson));
  assert.equal(skills.length, 28);
  assert.deepEqual(SETS.flatMap((s) => [...s.levels].map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => {
    assert.match(s.id, /^sinh7(-[a-z]+)+$/);
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    [s.title, s.goal, ...[...s.levels].map((l) => l.title)].forEach((b) => assert.ok(b.vi && b.en && !VI.test(b.en), s.id));
    assert.deepEqual([...new Set([...s.questions].map((q) => q.review))].sort(), [...s.reviews].sort());
    s.levels.forEach((l) => {
      assert.equal(l.count, 2);
      const qs = [...s.questions].filter((q) => q.level === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-de1', l.key + '-de2']);
      qs.forEach((q) => { assert.equal(q.review, skills.find((k) => k.id === l.key).lesson); assert.ok(KL.nodes[q.review], q.id); });
    });
  });
});

test('mỗi câu: 4 lựa chọn khác nhau, một đáp án đúng, song ngữ, dấu thập phân đúng, giọng phản hồi đúng', () => {
  const pos = [0, 0, 0, 0];
  QS.forEach((q) => {
    assert.equal(q.type, 'mcq');
    assert.ok(['compute', 'explain', 'real-world', 'find-error', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal([...q.options].filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => { assert.equal(new Set([...q.options].map((o) => o.text[l])).size, 4, q.id); assert.equal(new Set([...q.options].map((o) => o.feedback[l])).size, 4, q.id); });
    [q.prompt, q.explain, ...[...q.options].flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi), q.id + ': ' + b.vi);
      assert.ok(!/\d,\d/.test(b.en), q.id + ': ' + b.en);
    });
    wrong(q).forEach((o) => {
      assert.ok(!/^Con đã|Con đã |^Sai/.test(o.feedback.vi), q.id + ': ' + o.feedback.vi);
      assert.ok(!o.feedback.vi.includes(right(q).text.vi) && !o.feedback.en.includes(right(q).text.en), q.id + ' lộ đáp án: ' + o.feedback.vi);
    });
    pos[[...q.options].findIndex((o) => o.correct)]++;
  });
  assert.deepEqual(pos, [14, 14, 14, 14]);
  assert.ok(QS.filter((q) => q.kind === 'find-error').length >= 14, 'đủ câu tìm lỗi, thiếu dữ kiện');
});

test('đáp án đúng không lộ vì dài nhất hay ngắn nhất: mỗi loại ≤ 1/3, tính riêng vi và en', () => {
  ['vi', 'en'].forEach((l) => {
    let long = 0, short = 0;
    QS.forEach((q) => { const c = right(q).text[l].length, r = wrong(q).map((o) => o.text[l].length); if (c > Math.max(...r)) long++; if (c < Math.min(...r)) short++; });
    assert.ok(long <= QS.length / 3, l + ' dài nhất: ' + long);
    assert.ok(short <= QS.length / 3, l + ' ngắn nhất: ' + short);
  });
});

/* [đáp số đúng, các phương án sai tính từ đúng lỗi của chúng] */
const E = (p, c, g) => 4 * p + 4 * c + 9 * g;
test('câu có số: tính lại đáp án đúng và từng phương án sai', () => {
  const drop = 56.0 - 55.3;
  const want = {
    'b7-sr-calc-de1': [drop + 0.6, drop - 0.6, drop, (drop + 0.6) * 1.5],
    'b7-me-expr-de1': [E(6, 22, 5), 6 + 22 + 5, 4 * 33, 9 * 33],
    'b7-lw-ratio-de1': [4.2 * 35 / 14, 4.2 + (35 - 14), 4.2 * 14 / 35, 4.2 * 2],
    'b7-wb-split-de1': [(96 - 24) / 8, 96 / 8, (96 + 24) / 8, 24 / 8],
    'b7-wb-uptake-de1': [14 - 5, 14, 5, 14 + 5],
    'b7-lb-angle-de1': [90 - 31, 31, 90 + 31, 180 - 31],
    'b7-dl-schedule-de2': [(3.5 + 3.5) * 14, 9 * 14, 3.5 * 14, 7],
    'b7-tr-read-de1': [7, 14, 8, 6],
    'b7-tr-read-de2': [2024 - 4, 2024 - 5, 2024 - 19 + 4, 2024 + 4],
    'b7-tr-climate-de1': [62.8 / 3.14 / 2 * 10 / 4, 62.8 / 3.14 * 10 / 4, 628 / 4, 62.8 / 3.14 / 2],
    'b7-sg-chance-de1': [200 * 42 / 50, 42 / 50 * 100, 200 - 8, 42 * 3],
    'b7-ft-volume-de1': [10 * 3 * 3.2, 10 * 3 * 4.5, 10 * 3, 960]
  };
  Object.entries(want).forEach(([id, [good, ...bad]]) => {
    ['vi', 'en'].forEach((l) => {
      const val = (s) => l === 'vi' ? nums(s)[0] : Number(s.match(/\d+(?:\.\d+)?/)[0]);
      near(val(right(byId[id]).text[l]), good, id, 1e-6);
      const got = wrong(byId[id]).map((o) => val(o.text[l])).sort((a, b) => a - b);
      bad.sort((a, b) => a - b).forEach((v, i) => near(got[i], v, id + ' sai', 1e-6));
    });
  });
  // ngày tháng
  const day = (d, m, plus) => { const t = new Date(Date.UTC(2026, m - 1, d + plus)); return t.getUTCDate() + '/' + (t.getUTCMonth() + 1); };
  assert.ok(right(byId['b7-dl-schedule-de1']).text.vi.endsWith(' ' + day(20, 10, 15)));
  assert.deepEqual(wrong(byId['b7-dl-schedule-de1']).map((o) => o.text.vi), ['Tối ' + day(20, 10, 16), 'Tối ' + day(20, 10, 14), 'Tối ' + (20 + 16 - 30) + '/11']);
  assert.ok(right(byId['b7-ei-stages-de1']).text.vi.endsWith(' ' + day(10, 4, 18)));
  assert.deepEqual(wrong(byId['b7-ei-stages-de1']).map((o) => o.text.vi), [14, 17, 21].map((n) => 'Ngày ' + day(10, 4, n)));
});

test('câu lập luận có số: kiểm lại phép tính đằng sau đáp án', () => {
  const says = (id, re) => { assert.match(right(byId[id]).text.vi, re, id); };
  assert.equal(395 - 15 - 50, 330); assert.equal(E(15, 50, 15), 395); says('b7-me-expr-de2', /chưa nhân p và c với 4/);
  assert.ok(9 * 12 > 4 * 12); says('b7-me-compare-de1', /chất béo nhiều nhất, hai túi kia bằng nhau/);
  const H = [141, 146, 155, 161, 164], up = H.slice(1).map((h, i) => h - H[i]);
  assert.equal(up.indexOf(Math.max(...up)), 1); assert.equal(up.filter((x) => x === Math.max(...up)).length, 1); says('b7-hc-graph-de1', /Từ 12 đến 13/);
  assert.equal((158 - 150) / 2, 4); assert.equal((152 - 150) / 2, 1); says('b7-hc-graph-de2', /bắt đầu từ 150 cm/);
  assert.ok(8 / 20 > 3 / 10 && 8 / 20 / 2 < 3 / 10); says('b7-lw-ratio-de2', /Thời gian/);          // bọc 1 giờ hay 2 giờ thì kết luận khác nhau
  const rate = { A: 16 / 20, B: 45 / 50, C: 46 / 60 }, top = Object.keys(rate).sort((a, b) => rate[b] - rate[a])[0];
  assert.equal(top, 'B'); assert.equal(Math.round(rate.C * 100), 77); assert.ok(20 - 16 < 50 - 45 && 46 > 45); says('b7-cr-percent-de1', /^Cách B/);
  assert.ok((27 - 15) / 2 > 15 / 3 && 15 > 12); assert.equal((27 - 15) / 2, 6); says('b7-lb-tropism-de2', /ngày 3 đến ngày 5, vì mỗi ngày tăng 6°/);
  const dark = [[0, 4], [4, 8], [8, 12]].map(([a, b]) => Math.max(a, 12 - b));
  assert.deepEqual(dark, [8, 4, 8]); says('b7-dl-photoperiod-de1', /^Lịch 2/);
  assert.ok(Math.abs(41 - 37.5) > Math.abs(36 - 37.5)); says('b7-ei-conditions-de1', /^Máy Y/);
  assert.equal(6 * 4 * 4.5, 108); says('b7-ft-volume-de2', /Mực nước/);
  [[3, 5], [5, 3], [10, 1.5]].forEach(([d, s]) => assert.equal(d * 3 * s, 45)); says('b7-ft-gas-de2', /^Bể 3/);
});

test('an toàn: đúng lời khuyên và số điện thoại của bài gốc, luôn nhắc báo người lớn', () => {
  const s5 = [...SETS[4].questions];
  s5.forEach((q) => assert.match(q.explain.vi, /người lớn|cửa lưới/, q.id));
  assert.match(byId['b7-db-rabies-de1'].explain.vi, /xà phòng ít nhất 15 phút, đi khám ngay/);
  assert.match(right(byId['b7-db-rabies-de2']).text.vi, /115 hoặc 112/);
  assert.match(right(byId['b7-si-bee-de2']).text.vi, /báo người lớn, gọi 115/);
  assert.match(byId['b7-si-beetle-de1'].explain.vi, /nước sạch và xà phòng, không dụi mắt/);
  assert.match(byId['b7-sr-refill-de1'].explain.vi, /dừng ngay, vào chỗ mát, gọi người lớn/);
  assert.match(byId['b7-hc-puberty-de1'].explain.vi, /không so sánh hay chê chiều cao/);
  JSON.stringify(QS.map((q) => [q.prompt, q.explain, q.options])).match(/gọi (?:số )?\d+/g).forEach((m) => assert.match(m, /115$/));
});

/* ---------- hình ---------- */
const FIG = QS.filter((q) => q.figure);
const tag = (svg, name) => [...svg.matchAll(new RegExp('<(?:rect|circle|ellipse) data-n="' + name + '"([^>]*)>', 'g'))].map((m) => Object.fromEntries([...m[1].matchAll(/\s([a-z]+)="([^"]*)"/g)].map((a) => [a[1], isNaN(a[2]) ? a[2] : +a[2]])));
const S = (id) => byId[id].figure.svg;
const labels = (id) => [...S(id).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]);

test('hình: ít nhất 1/3 số câu; khung 400, chữ ≥ 20 trong khung, song ngữ, không lộ đáp án', () => {
  assert.ok(FIG.length >= Math.ceil(QS.length / 3), String(FIG.length));
  FIG.forEach((q) => {
    const s = q.figure.svg, h = +s.match(/^<svg viewBox="0 0 400 (\d+)"/)[1];
    assert.ok(!/NaN|undefined|<script|href=|<image/.test(s), q.id);
    [...s.matchAll(/<text(?: class="([^"]+)")? x="([\d.-]+)" y="([\d.-]+)"[^>]*font-size="(\d+)"[^>]*>([^<]*)</g)].forEach((m) => {
      assert.ok(+m[4] >= 20, q.id + ' cỡ chữ ' + m[4]);
      assert.ok(+m[2] >= 4 && +m[2] <= 396 && +m[3] >= 18 && +m[3] <= h - 4, q.id + ' chữ ngoài khung: ' + m[5]);
      if (VI.test(m[5])) assert.equal(m[1], 'vi', q.id + ': ' + m[5] + ' thiếu bản en');
      if (/^en/.test(m[1] || '')) assert.ok(!VI.test(m[5]), q.id);
    });
    assert.equal((s.match(/class="vi"/g) || []).length, (s.match(/class="en/g) || []).length, q.id);
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    const ans = right(q).text;
    [...labels(q.id), q.figure.alt.vi, q.figure.alt.en].forEach((t) => assert.ok(t !== ans.vi && t !== ans.en && !(ans.vi.length > 3 && t.includes(ans.vi)), q.id + ' lộ: ' + t));
  });
  assert.ok(!/59/.test(S('b7-lb-angle-de1').replace(/<[^>]*>/g, ' ')));
  assert.ok(!/%/.test(labels('b7-cr-percent-de1').join('')));
});

test('hình: đo lại số đo từ toạ độ', () => {
  tag(S('b7-sr-refill-de2'), 'ml900').forEach((r) => near(r.height / 0.15, 900, 'A', 1));
  assert.equal(tag(S('b7-sr-refill-de2'), 'ml300').length, 3); tag(S('b7-sr-refill-de2'), 'ml300').forEach((r) => near(r.height * 3, 135, 'B', 0.2));
  const g = tag(S('b7-hc-graph-de1'), 'dot'); assert.deepEqual(g.map((d) => (220 - d.cy) / 6 + 140), [141, 146, 155, 161, 164]);
  g.forEach((d, i) => near(d.cx, 95 + 64 * i, 'tuổi'));
  assert.deepEqual(tag(S('b7-hc-graph-de2'), 'dot').map((d) => (200 - d.cy) / 30), [1, 4]);
  assert.equal(tag(S('b7-lw-transpire-de2'), 'leaf').length, 12);
  assert.deepEqual(tag(S('b7-wb-split-de1'), 'loss').map((r) => r.height / 1.5), [96, 24]);
  assert.deepEqual(tag(S('b7-cr-percent-de1'), 'total').map((r) => r.width / 4), [20, 50, 60]);
  assert.deepEqual(tag(S('b7-cr-percent-de1'), 'rooted').map((r) => r.width / 4), [16, 45, 46]);
  // góc: thân cây (nét 8) lệch 31° so với phương thẳng đứng, sang phải
  const m = S('b7-lb-angle-de1').match(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#16a34a" stroke-width="8"/).slice(1).map(Number);
  near(Math.atan2(m[2] - m[0], m[1] - m[3]) * 180 / Math.PI, 31, 'góc nghiêng', 0.1);
  assert.deepEqual(tag(S('b7-lb-tropism-de2'), 'dot').map((d) => [Math.round((d.cx - 75) / 56), Math.round((215 - d.cy) / 5.5)]), [[0, 0], [3, 15], [5, 27]]);
  assert.equal(tag(S('b7-tr-read-de1'), 'dark').length, 7); assert.equal(tag(S('b7-tr-read-de1'), 'light').length, 7);
  assert.deepEqual(tag(S('b7-tr-climate-de2'), 'ring').map((r) => r.height / 30), [4, 4, 1.5, 3.5, 4]);
  const lit = (id) => tag(S(id), 'lit').map((r) => [(r.x - 38) / 27, r.width / 27].map((v) => Math.round(v * 100) / 100));
  assert.deepEqual(lit('b7-dl-photoperiod-de1'), [[0, 4], [4, 4], [8, 4]]);
  assert.deepEqual(lit('b7-dl-schedule-de2'), [[1.5, 3.5], [7, 3.5]]);
  tag(S('b7-dl-photoperiod-de1'), 'night').forEach((r) => assert.equal(r.width / 27, 12));
  assert.deepEqual(tag(S('b7-ei-conditions-de1'), 'mercury').map((r) => (190 - r.y) / 20 + 35), [36, 41]);
  const w = tag(S('b7-ft-volume-de1'), 'water')[0], wall = tag(S('b7-ft-volume-de1'), 'wall')[0];
  near(w.width / 2.3, 100, 'dài'); near(w.height / 2.3, 32, 'mực nước'); near(wall.height / 2.3, 45, 'thành bể');
  assert.deepEqual(tag(S('b7-ft-gas-de2'), 'water').map((r) => [r.width / 15, r.height / 15]), [[3, 5], [5, 3], [10, 1.5]]);
});

test('js/drills.js nhận được 5 bộ làm trang luyện', () => {
  env.run('js/drills.js');
  const ids = plain(KL.drills.register('sinhhoc7', KL.sinh7DoiSongDrills));
  assert.deepEqual(ids, SETS.map((s) => 'luyen-' + s.id));
  ids.forEach((id, i) => assert.equal([...KL.semesterExams[id].groups].flatMap((g) => [...g.items]).length, SETS[i].questions.length, id));
});

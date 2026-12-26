/* Ôn tập kĩ năng Sinh học 8, phần cơ thể người (drills/sinh8-co-the.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
 * Kiểm khung và phủ kĩ năng, TÍNH LẠI đáp án và phương án sai dạng số, đọc lại bảng và đo hình từ SVG rồi suy ra đáp án,
 * đối chiếu mốc y tế với bài gốc, cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/sinh8-co-the.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.sinh8CoTheDrills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const LESSONS = ['b8-body-overview', 'b8-movement', 'b8-digestion', 'b8-circulation', 'b8-breathing', 'b8-excretion', 'b8-homeostasis', 'b8-nerves-senses', 'b8-hormones', 'b8-skin-temperature', 'b8-reproduction'];
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const svg = (id) => byId[id].figure.svg;
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.11), (msg || '') + ' ' + a + ' ≠ ' + b);
const val = (s) => +/\d+(?:,\d+)?/.exec(s)[0].replace(',', '.');
const lessonText = (id) => fs.readFileSync(path.join(__dirname, '..', 'lessons', id, 'lesson.js'), 'utf8');

const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, re) => (svg(id).match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const points = (id, part) => tags(id, 'data-part="' + part + '"')[0].points.split(' ').map((p) => p.split(',').map(Number));
const bars = (id) => Object.fromEntries(tags(id, 'data-bar=').map((t) => [t['data-bar'], +t.height]));
/** Các ô của bảng: chữ hiện ở chế độ tiếng Việt, theo thứ tự vẽ, bỏ hàng tiêu đề. */
const cells = (id, cols) => {
  const all = [...svg(id).matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
  assert.equal(all.length % cols, 0, id);
  return Array.from({ length: all.length / cols - 1 }, (_, r) => all.slice(cols * (r + 1), cols * (r + 2)));
};
const only = (list, msg) => { assert.equal(list.length, 1, msg); return list[0]; };

test('khung: 6 bộ, mỗi bộ 8–15 câu, phủ mọi kĩ năng của 11 bài, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.sinhhoc8).filter((s) => LESSONS.includes(s.lesson));
  assert.deepEqual([...new Set(skills.map((s) => s.lesson))].sort(), LESSONS.slice().sort());
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  assert.equal(SETS.length, 6);
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^sinh8-ct-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Sinh học 8 · /); assert.match(s.title.en, /^Biology 8 · /);
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    assert.deepEqual(s.questions.map((q) => q.level), s.levels.flatMap((l) => [l.key, l.key]));
    s.levels.forEach((l) => {
      assert.equal(l.count, 2);
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-de1', l.key + '-de2']);
      qs.forEach((q) => { assert.equal(q.review, sk.lesson, q.id); assert.ok(KL.lessons[q.review]); });
    });
  });
  assert.equal(new Set(QS.map((q) => q.id)).size, QS.length);
});

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, dấu thập phân đúng, giọng văn đúng quy ước', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi), q.id + ' vi decimal: ' + b.vi);
      assert.ok(!/\d,\d/.test(b.en), q.id + ' en decimal: ' + b.en);
      assert.ok(!/Con đã/i.test(b.vi), q.id);
      const nums = (s) => (s.replace(/(\d),(\d)/g, '$1.$2').match(/\d+\.\d+/g) || []).sort();
      assert.deepEqual(nums(b.vi), nums(b.en), q.id + ' vi/en numbers');
    });
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$/, q.id);
  });
  ['find-error', 'what-if', 'compute'].forEach((k) => assert.ok(QS.filter((q) => q.kind === k).length >= 3, k));
});

test('phản hồi của phương án sai không đọc ra đáp số', () => {
  QS.forEach((q) => {
    const ok = q.options.find((o) => o.correct);
    ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => {
      const re = new RegExp('(^|[^\\d,.A-Za-zÀ-ỹ])' + ok.text[l].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\d,A-Za-zÀ-ỹ])', 'i');
      assert.ok(!re.test(o.feedback[l]), q.id + ' (' + l + '): ' + o.feedback[l]);
    }));
  });
});

test('đáp án đúng rải đều bốn vị trí; dài nhất / ngắn nhất duy nhất ≤ 1/3 số câu ở cả vi và en', () => {
  const pos = [0, 0, 0, 0];
  QS.forEach((q) => { pos[q.options.findIndex((o) => o.correct)]++; });
  assert.ok(Math.max(...pos) - Math.min(...pos) <= 1, pos.join(' '));
  ['vi', 'en'].forEach((l) => {
    let long = 0, short = 0;
    QS.forEach((q) => {
      const r = q.options.find((o) => o.correct).text[l].length, w = q.options.filter((o) => !o.correct).map((o) => o.text[l].length);
      if (r > Math.max(...w)) long++;
      if (r < Math.min(...w)) short++;
    });
    assert.ok(long <= QS.length / 3 && short <= QS.length / 3, l + ' ' + long + ' ' + short);
  });
});

test('câu có đáp số: tính lại đáp án và từng phương án sai', () => {
  const numeric = (id, answer, errors) => {
    near(val(right(id)), answer, id, 1e-9);
    const got = byId[id].options.filter((o) => !o.correct).map((o) => val(o.text.vi)).sort((a, b) => a - b);
    errors.slice().sort((a, b) => a - b).forEach((e, i) => near(got[i], e, id + ' wrong', 1e-9));
    assert.equal(new Set([answer, ...errors]).size, 4, id);
  };
  numeric('b8-dg-process-de2', 90 / 20, [1, 90 - 20, 90 + 20]);
  numeric('b8-cr-blood-de1', 200 * 55 / 100, [55, 200 * 45 / 100, 200 - 55]);
  numeric('b8-ex-pathway-de2', 200 - 3, [3, 200, 200 + 3]);
  numeric('b8-hm-health-de2', 400 / 100 * 9, [9, 400 / 100 + 9, 400 * 9]);
  assert.deepEqual(QS.filter((q) => q.kind === 'compute').map((q) => q.id).sort(), ['b8-cr-blood-de1', 'b8-dg-process-de2', 'b8-ex-pathway-de2', 'b8-hm-health-de2']);
});

test('mốc y tế có trong bài gốc', () => {
  const has = (lesson, s) => assert.ok(lessonText(lesson).includes(s), lesson + ': ' + s);
  const uses = (id, s) => assert.ok(JSON.stringify(byId[id]).includes(s), id + ': ' + s);
  has('b8-homeostasis', '3,9–6,4'); uses('b8-ho-tests-de1', '3,9–6,4');
  ['210–420', '150–350'].forEach((s) => { has('b8-homeostasis', s); uses('b8-ho-tests-de2', s); });
  has('b8-skin-temperature', 'xả nước mát sạch 20 phút'); uses('b8-st-care-de1', '20 phút');
  has('b8-skin-temperature', '37 °C'); uses('b8-st-thermo-de2', '37 °C');
  has('b8-nerves-senses', '25–30 cm'); has('b8-nerves-senses', '20 phút'); uses('b8-ns-protect-de1', '25–30 cm');
  has('b8-circulation', '55%'); has('b8-circulation', '45%');
  has('b8-reproduction', '111'); uses('b8-rp-health-de2', '111');
  has('b8-movement', '115'); uses('b8-mv-health-de1', '115');
  // số điện thoại khẩn cấp: chỉ 115 và 111
  QS.forEach((q) => [...JSON.stringify([q.explain, q.options]).matchAll(/(?:gọi|call)(?: ngay)?(?: người lớn (?:và|hoặc))? (\d{3})\b/g)].forEach((m) => assert.ok(['115', '111'].includes(m[1]), q.id)));
});

test('hình: ít nhất 1/3 số câu, khung 400, chữ ≥ 20, an toàn, nhãn và mô tả song ngữ', () => {
  const figs = QS.filter((q) => q.figure);
  assert.ok(figs.length >= QS.length / 3);
  figs.forEach((q) => {
    const s = q.figure.svg, h = +/^<svg viewBox="0 0 400 (\d+)"/.exec(s)[1];
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=/i.test(s), q.id);
    assert.ok(!/NaN|undefined/.test(s), q.id);
    (s.match(/font-size="(\d+)"/g) || []).forEach((m) => assert.ok(+m.match(/\d+/)[0] >= 20, q.id + ' ' + m));
    [...s.matchAll(/<text[^>]* x="([\d.]+)" y="([\d.]+)"/g)].forEach((m) => assert.ok(+m[1] > 0 && +m[1] < 400 && +m[2] > 15 && +m[2] < h, q.id));
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    [...s.matchAll(/<g class="bi-svg"><text class="vi"[^>]*>([^<]*)<\/text><text class="en(?: en-swap)?"[^>]*>([^<]*)<\/text><\/g>/g)].forEach((p) => assert.ok(!VI.test(p[2]), p[2]));
    [...s.replace(/<g class="bi-svg">.*?<\/g>/g, '').matchAll(/<text[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1]) && !/\d,\d/.test(m[1]), q.id + ': ' + m[1]));
  });
});

test('bảng: đọc lại từ hình rồi suy ra đáp án', () => {
  const system = { 'Tuỷ sống': 'Thần kinh', 'Khí quản': 'Hô hấp', 'Mạch máu': 'Tuần hoàn', 'Ruột già': 'Tiêu hoá' };
  assert.equal(right('b8-bo-organs-de2'), 'Dòng ' + only(cells('b8-bo-organs-de2', 3).filter((r) => system[r[1]] !== r[2]))[0]);
  const [a, b, c] = cells('b8-bo-systems-de2', 3).map((r) => r.slice(1).map(Number));
  [0, 1].forEach((i) => assert.ok(b[i] > a[i] * 1.5 && Math.abs(c[i] - a[i]) < (b[i] - a[i]) * 0.1));
  assert.match(right('b8-bo-systems-de2'), /cùng tăng khi nhảy, cùng giảm khi nghỉ/);
  // mất chất hữu cơ: vẫn cứng (còn khoáng) mà nứt vỡ (hết đàn hồi)
  assert.equal(right('b8-mv-structure-de2'), 'Mẫu ' + only(cells('b8-mv-structure-de2', 3).filter((r) => r[1] === 'vẫn cứng' && r[2] === 'nứt vỡ'))[0]);
  const group = { 'cơm': 't', 'bánh mì': 't', 'bún': 't', 'tôm': 'd', 'trứng': 'd', 'đậu phụ': 'd', 'cam': 'r', 'rau muống': 'r', 'rau cải': 'r' };
  const full = cells('b8-dg-nutrition-de1', 2).filter((r) => { const g = r[1].toLowerCase().split(', ').map((x) => { assert.ok(group[x], x); return group[x]; }); return new Set(g).size === 3; });
  assert.equal(right('b8-dg-nutrition-de1'), 'Khay ' + only(full)[0]);
  const internal = ['Máu', 'Nước mô', 'Bạch huyết'];
  assert.equal(right('b8-ho-internal-de2'), only(cells('b8-ho-internal-de2', 2).flatMap((r) => [[r[0], true], [r[1], false]]).filter(([f, inn]) => internal.includes(f) !== inn))[0]);
  const air = cells('b8-br-airway-de2', 4);
  assert.match(right('b8-br-airway-de2'), new RegExp('^Mẫu ' + only(air.filter((r) => r[2] === 'ít' && r[3] === 'nhiều' && val(r[1]) === Math.max(...air.map((x) => val(x[1])))))[0]));
  assert.equal(only(cells('b8-ex-role-de1', 4).filter((r) => r[3] === 'nhiều'))[0], 'R'); assert.equal(right('b8-ex-role-de1'), 'Thận');
  assert.equal(right('b8-ex-health-de1'), only(cells('b8-ex-health-de1', 4).filter((r) => r[1] === 'đủ' && r[2] === 'vừa' && r[3] === 'không'))[0]);
  const job = { 'Tuyến yên': 'giúp tăng trưởng', 'Tuyến giáp': 'tạo hormone TH', 'Tuyến trên thận': 'tiết adrenaline', 'Tuyến sinh dục': 'điều hoà dậy thì' };
  assert.equal(right('b8-hm-glands-de1'), only(cells('b8-hm-glands-de1', 2).filter((r) => job[r[0]] !== r[1]))[0]);
  const [P, Q] = cells('b8-hm-compare-de1', 3);
  assert.ok(val(P[1]) < val(Q[1]) && val(P[2]) < val(Q[2]) * 60); assert.equal(right('b8-hm-compare-de1'), 'P là xung thần kinh, Q là hormone');
  ['400 mL', '100 mL có 9 g'].forEach((t) => assert.ok(svg('b8-hm-health-de2').includes(t)));
  assert.ok(420 >= 380 && 380 >= 210 && 380 > 350); assert.ok(svg('b8-ho-tests-de2').includes('380 μmol/L')); assert.match(right('b8-ho-tests-de2'), /nam hay nữ/);
});

test('đo hình: biểu đồ và đồ thị khớp số liệu, đáp án suy ra từ hình', () => {
  const m = bars('b8-mv-lever-de2');
  assert.deepEqual(m, { front1: 25 * 6, front2: 21 * 6, back1: 22 * 6, back2: 27 * 6 });
  assert.ok(m.front2 < m.front1 && m.back2 > m.back1); assert.equal(right('b8-mv-lever-de2'), 'Gập lại, nhờ cơ trước kéo');
  const len = (p) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
  near(len(points('b8-dg-process-de2', 'fold')) / len(points('b8-dg-process-de2', 'flat')), 4.5, 'gấp nếp', 0.01);
  const [pl, ce] = ['plasma', 'cells'].map((k) => +tags('b8-cr-blood-de1', 'data-part="' + k + '"')[0].height);
  near(pl / (pl + ce), 0.55, 'huyết tương', 1e-9);
  const p = bars('b8-cr-vessels-de1'); assert.ok(p.X > p.Z && p.Z > p.Y); assert.equal(right('b8-cr-vessels-de1'), 'Tĩnh mạch');
  const v = points('b8-br-ventilate-de1', 'vol').map(([x, y]) => [(x - 66) / 58, 2.4 + (250 - y) / 280]);
  near(v[0][1], 2.4, '', 0.002); near(v[v.length - 1][1], 2.4, '', 0.002);
  const top = v.reduce((a, b) => (b[1] > a[1] ? b : a)); near(top[0], 2, 'đỉnh ở giây 2', 0.01); near(top[1], 2.9, '', 0.002);
  assert.equal(right('b8-br-ventilate-de1'), 'Co và hạ xuống');
  const u = points('b8-ex-role-de2', 'urea').map(([x, y]) => [Math.round((x - 40) / 47), (246 - y) / 1.2]);
  u.slice(1).forEach((q, i) => { if (q[0] > u[i][0]) near((q[1] - u[i][1]) / (q[0] - u[i][0]), 25, 'urea mỗi ngày'); else assert.ok(q[1] < u[i][1]); });
  assert.deepEqual(tags('b8-ex-role-de2', 'data-dialysis').map((t) => +t['data-dialysis']), u.slice(1).filter((q, i) => q[0] === u[i][0]).map((q) => q[0]));
  const w = bars('b8-ho-balance-de1'); assert.deepEqual(w, { 7: 30, 8: 150, 9: 175, 10: 60, 11: 30 });
  assert.ok((w[8] + w[9] + w[10] - 3 * w[7]) * 2 <= 600, 'không thải nhiều hơn lượng đã uống');
  const g = {}; tags('b8-ho-tests-de1', 'data-g=').forEach((t) => { g[t['data-g']] = 3 + (+/^M([\d.]+)/.exec(t.d)[1] - 40) / 64; });
  Object.entries({ A: 6.8, B: 3.4, C: 4.6, D: 7.2 }).forEach(([k, x]) => near(g[k], x, 'kim ' + k, 0.01));
  assert.equal(right('b8-ho-tests-de1'), 'Kim ' + only(Object.keys(g).filter((k) => g[k] >= 3.9 && g[k] <= 6.4)));
  const f = bars('b8-st-thermo-de1'); [[10, 150], [25, 400], [38, 1500]].forEach(([t, x]) => near(f[t] / 0.11, x, 'máu qua da', 1));
  const T = (k) => points('b8-st-thermo-de2', k).map(([x, y]) => [Math.round((x - 86) / 11 + 12), Math.round((236 - y) / 4.8 + 10)]);
  assert.deepEqual(T('t1'), [[12, 37], [24, 37], [36, 37]]); assert.deepEqual(T('t2'), [[12, 22], [24, 30], [36, 35]]); assert.match(right('b8-st-thermo-de2'), /^Đường 1, vì giữ quanh 37/);
  const H = (k) => points('b8-hm-glands-de2', k).map(([x, y]) => [(x - 40) / 54, (242 - y) / 1.7]);
  const at = (l, t) => l.find((q) => Math.abs(q[0] - t) < 0.02)[1];
  assert.ok(at(H('X'), 2) > at(H('X'), 1) && at(H('X'), 6) < at(H('X'), 2)); assert.ok(at(H('Y'), 2) < at(H('Y'), 1) && at(H('Y'), 6) > at(H('Y'), 3)); assert.equal(right('b8-hm-glands-de2'), 'Glucagon');
  near((tags('b8-hm-glands-de2', 'data-part="meal"')[0].x1 - 40) / 54, 1, 'bữa cơm', 0.01);
  const L = (k) => points('b8-rp-process-de1', k).map(([x, y]) => [(x - 34) / 9.4, (246 - y) / 14]);
  near(L('both').slice(-1)[0][0], 28, 'tách ở ngày 28'); assert.ok(L('A').slice(-1)[0][1] < 3 && L('B').slice(-1)[0][1] > 10);
  near((tags('b8-rp-process-de1', 'data-part="ovulation"')[0].x1 - 34) / 9.4, 14, 'rụng trứng');
});

test('đo hình: sơ đồ cơ thể đúng vị trí, số đánh đúng chỗ', () => {
  const ring = tags('b8-bo-parts-de1', 'data-ring=').map((t) => +t.r), tips = tags('b8-bo-parts-de1', 'data-tip=');
  tips.forEach((t, i) => { const d = Math.hypot(t.cx - 150, t.cy - 130); assert.ok(d < ring[i] && d > (ring[i + 1] || 0), 'mũi số ' + (i + 1)); });
  assert.equal(right('b8-bo-parts-de1'), 'Số 3');
  const organ = (k) => { const m = new RegExp('data-organ="' + k + '">.*?x="([\\d.]+)" y="([\\d.]+)"').exec(svg('b8-bo-parts-de2')); return [+m[1], +m[2]]; };
  const above = (k) => organ(k)[1] < 120, wrong = [['kidney', false], ['heart', true], ['liver', false], ['stomach', false]].filter(([k, up]) => above(k) !== up);
  assert.deepEqual(wrong.map((x) => x[0]), ['kidney']); assert.equal(right('b8-bo-parts-de2'), 'Thận');
  assert.ok(organ('liver')[0] < 145 && organ('stomach')[0] > 145 && organ('heart')[0] > 145, 'trái phải theo người trong hình');
  const pt = tags('b8-mv-lever-de1', 'data-pt=').reduce((o, t) => ({ ...o, [t['data-pt']]: [+t.cx, +t.cy] }), {}), fa = tags('b8-mv-lever-de1', 'data-part="forearm"')[0];
  assert.deepEqual(pt[1], [+fa.x1, +fa.y1]); assert.deepEqual(pt[3], [+fa.x2, +fa.y2]); assert.ok(pt[2][0] > pt[1][0] && pt[2][0] - pt[1][0] < (pt[3][0] - pt[1][0]) / 4); assert.equal(right('b8-mv-lever-de1'), 'Số 1');
  const gas = (k) => tags('b8-br-exchange-de1', 'data-gas="' + k + '"').length;
  assert.deepEqual([gas('air'), gas('blood')], [2, 7]); assert.equal(right('b8-br-exchange-de1'), 'CO₂, từ máu ra phế nang');
  const oil = tags('b8-dg-process-de1', 'data-part="oil"'), drops = tags('b8-dg-process-de1', 'data-part="drop"');
  assert.ok(oil.length === 1 && +oil[0].x < 200 && drops.length > 20 && drops.every((d) => +d.cx > 200));
  const N = Object.fromEntries(tags('b8-cr-loops-de1', 'data-tag=').map((t) => [t['data-tag'], [+t.cx, +t.cy]]));
  // nửa phải của tim ở bên trái hình: mạch 1, 4 bên trái; mạch 2, 3 bên phải; vòng nhỏ (1, 2) ở trên
  assert.ok(N[1][0] < 200 && N[4][0] < 200 && N[2][0] > 200 && N[3][0] > 200 && N[1][1] < N[4][1] && N[2][1] < N[3][1]); assert.equal(right('b8-cr-loops-de1'), 'Mạch 2 và mạch 3');
  const ur = tags('b8-ex-pathway-de1', 'data-tag=').map((t) => +t.cy); assert.deepEqual(ur, ur.slice().sort((a, b) => a - b)); assert.equal(right('b8-ex-pathway-de1'), 'Số 3');
  const ball = tags('b8-ns-eye-ear-de1', 'data-part="ball"')[0], focus = tags('b8-ns-eye-ear-de1', 'data-part="focus"')[0];
  assert.ok(+focus.cx > +ball.cx + +ball.r, 'hội tụ sau màng lưới');
  tags('b8-ns-eye-ear-de1', 'data-ray="in"').forEach((r) => { near(Math.hypot(r.x2 - ball.cx, r.y2 - ball.cy), +ball.r, 'tia chạm màng lưới', 0.2); near((r.y2 - r.y1) / (r.x2 - r.x1), (focus.cy - r.y1) / (focus.cx - r.x1), 'thẳng hàng', 0.002); });
  assert.match(right('b8-ns-eye-ear-de1'), /^Kính hội tụ, giữa dày/);
  const lay = tags('b8-st-skin-de1', 'data-layer=').map((t) => [+t.y, +t.height]); assert.ok(lay[0][1] < lay[1][1] && lay[0][0] < lay[1][0] && lay[1][0] < lay[2][0]); assert.equal(right('b8-st-skin-de1'), 'Lớp 2');
  assert.ok(/2\. Nắn nhẹ/.test(svg('b8-mv-health-de1'))); assert.equal(right('b8-mv-health-de1'), 'Dòng 2');
  assert.ok(/2\. Thụ tinh/.test(svg('b8-rp-health-de1'))); assert.equal(right('b8-rp-health-de1'), 'Khâu 2');
});

test('hình và mô tả không ghi đáp án', () => {
  const none = (id, words) => { const s = [...svg(id).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' ' + byId[id].figure.alt.vi + ' ' + byId[id].figure.alt.en; words.forEach((w) => assert.ok(!s.toLowerCase().includes(w), id + ': ' + w)); };
  none('b8-bo-parts-de1', ['cơ', 'muscle']);
  none('b8-mv-lever-de1', ['điểm tựa', 'fulcrum']);
  none('b8-mv-lever-de2', ['gập', 'bend', 'kéo']);
  none('b8-dg-organs-de1', ['thực quản', 'oesophagus']);
  none('b8-dg-process-de2', ['4,5', '4.5']);
  none('b8-dg-nutrition-de1', ['chất đạm', 'protein']);
  none('b8-cr-blood-de1', ['110']);
  none('b8-ho-internal-de1', ['nước mô', 'tissue fluid']);
  none('b8-cr-vessels-de1', ['tĩnh mạch', 'vein']);
  none('b8-cr-loops-de1', ['giàu', 'oxygen', 'o₂']);
  none('b8-br-ventilate-de1', ['cơ hoành', 'diaphragm']);
  none('b8-br-exchange-de1', ['co₂', 'o₂']);
  none('b8-ex-role-de1', ['thận', 'kidney']);
  none('b8-ex-pathway-de1', ['bóng đái', 'bladder']);
  none('b8-ho-tests-de2', ['nam', 'nữ', 'giới', 'woman', 'sex']);
  none('b8-ns-pathway-de1', ['tuỷ sống', 'spinal']);
  none('b8-ns-eye-ear-de1', ['kính', 'converging']);
  none('b8-st-skin-de1', ['bì', 'dermis', 'mồ hôi']);
  none('b8-st-thermo-de1', ['dãn', 'widen']);
  none('b8-hm-glands-de2', ['glucagon', 'insulin']);
  none('b8-hm-compare-de1', ['thần kinh', 'nerve']);
  none('b8-hm-health-de2', ['36']);
  none('b8-rp-organs-de1', ['ống dẫn trứng', 'fallopian']);
  none('b8-rp-process-de1', ['làm tổ', 'implant']);
});

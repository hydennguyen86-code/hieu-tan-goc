/* Ôn tập kỹ năng Vật lý 7 (drills/vatly7-on-tap.js): 30 kỹ năng, mỗi kỹ năng 2 câu, 60 câu.
 * Kiểm khung, TÍNH LẠI đáp án, đo hình (khung 400, chữ ≥ 18, góc và tỉ lệ vẽ đúng), hình không ghi đáp án, cách js/drills.js đăng ký. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true, exams: true });
const KL = env.KL;
['drills/toan7-skills.js', 'drills/toan-ky-nang-them.js', 'drills/vatly7-on-tap.js', 'js/drills.js', 'js/skill-map.js', ...pathScripts()].forEach(env.run);
const SETS = KL.vatly7ReviewDrills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const right = (q) => q.options.find((o) => o.correct);
const nums = (s) => (String(s).replace(/−/g, '-').replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);

test('4 bộ, 36 kỹ năng Vật lý 7, mỗi kỹ năng 2 câu (de1, de2), 72 câu, mã không trùng, Xem lại bài đúng bài của kỹ năng', () => {
  assert.equal(SETS.length, 4);
  const skills = SETS.flatMap((s) => s.levels.map((l) => l.key));
  assert.equal(skills.length, 36);
  assert.deepEqual([...skills].sort(), [...KL.today.SKILLS.filter((s) => s.course === 'vatly7').map((s) => s.id)].sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    assert.equal(l.count, 2);
    assert.deepEqual([...s.questions.filter((q) => q.level === l.key).map((q) => q.id)], [l.key + '-de1', l.key + '-de2']);
    const sk = KL.today.skill(l.key);
    s.questions.filter((q) => q.level === l.key).forEach((q) => { assert.equal(q.review, sk.lesson, q.id); assert.ok(KL.nodes[q.review], q.id); });
  }));
  assert.equal(QS.length, 72);
  const all = Object.values(KL.semesterExams).flatMap((e) => (typeof e.groups === 'function' ? [] : e.groups).flatMap((g) => g.items.map((i) => i.question.id)));
  QS.forEach((q) => assert.equal(all.filter((x) => x === q.id).length, 1, q.id + ' unique across drills'));
});

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, tiếng Anh không có chữ Việt; vị trí đáp án đúng trải đều', () => {
  const pos = [0, 0, 0, 0];
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, 4, q.id);
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
    });
    pos[q.options.findIndex((o) => o.correct)]++;
  });
  assert.deepEqual([...pos], [18, 18, 18, 18]);
});

test('đáp án: tính lại trong test', () => {
  const want = {
    'p7-method-data-de1': (4.1 + 3.9 + 4.0) / 3, 'p7-tb-cone-de1': 25 * 300 / 50, 'p7-speed-calc-de1': 400 / 50 * 3.6, 'p7-speed-calc-de2': 3 / (15 / 60),
    'p7-road-safety-de1': 10 * 1.2, 'p7-et-ratio-de1': 4 / 20 * 30, 'p7-cw-triangle-de1': 650, 'p7-te-value-de1': 0.5 * 14 + 3, 'p7-te-value-de2': 30 * 1.2 + 2, 'p7-nm-graph-de1': 78 - 60, 'p7-ps-tilt-de1': 2 * 6, 'p7-sound-pitch-de1': 600 / 2, 'p7-echo-de1': 1500 * 0.4 / 2, 'p7-mirror-de1': 2 * (1.5 + 0.5), 'p7-ma-count-de1': 360 / 45 - 1, 'p7-er-compute-de1': 500 * 360 / 4.5, 'p7-tp-scale-de1': 150 / 60
  };
  for (const [id, v] of Object.entries(want)) {
    const got = nums(right(byId[id]).text.vi);
    assert.ok(got.some((x) => Math.abs(x - v) < 1e-9), id + ': "' + right(byId[id]).text.vi + '" should say ' + v);
  }
  assert.equal(36 / 3.6, 10);                                             // road-safety-de1: 36 km/h = 10 m/s
  assert.ok(500 / 2 < 600 / 2);                                           // sound-pitch-de1: dây A cao hơn
  assert.match(right(byId['p7-sound-pitch-de1']).text.vi, /Dây A/);
  assert.deepEqual([...nums(right(byId['p7-reflect-law-de2']).text.vi)], [80 / 2, 80 / 2]);
  assert.match(right(byId['p7-reflect-law-de1']).text.vi, new RegExp((90 - 35) + '°'));
  assert.match(right(byId['p7-speed-graph-de1']).text.vi, new RegExp('^' + 8 / 2 + ' km/h rồi đứng yên'));
  assert.ok(120 / 2 > 120 / 4); assert.match(right(byId['p7-speed-graph-de2']).text.vi, /xe A nhanh hơn/);
  const tEcho = 2 * 10 / 340; assert.ok(tEcho < 1 / 15); assert.equal(Math.round(340 / 15 / 2 * 10) / 10, 11.3); // echo-de2
});

test('hình: khung rộng 400, chữ ≥ 18, an toàn, có mô tả song ngữ; 15 câu có hình', () => {
  const ids = QS.filter((q) => q.figure).map((q) => q.id);
  assert.deepEqual([...ids], ['p7-speed-graph-de1', 'p7-speed-graph-de2', 'p7-shadow-de1', 'p7-shadow-de2', 'p7-reflect-law-de1', 'p7-reflect-law-de2', 'p7-mirror-de1', 'p7-mirror-de2',
    'p7-magnet-poles-de1', 'p7-magnet-poles-de2', 'p7-magnet-field-de1', 'p7-magnet-field-de2', 'p7-em-design-de1', 'p7-em-poles-de1', 'p7-em-poles-de2']);
  QS.filter((q) => q.figure).forEach((q) => {
    const s = q.figure.svg;
    assert.match(s, /^<svg viewBox="0 0 400 \d+"/, q.id);
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=/i.test(s), q.id);
    assert.ok(!/NaN|undefined/.test(s), q.id);
    (s.match(/font-size="(\d+)"/g) || []).forEach((m) => assert.ok(+m.match(/\d+/)[0] >= 18, q.id + ' ' + m));
    const h = +s.match(/viewBox="0 0 400 (\d+)"/)[1];
    [...s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"/g)].forEach((m) => { assert.ok(+m[1] >= 0 && +m[1] <= 400 && +m[2] > 12 && +m[2] <= h, q.id + ' text inside'); });
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
  });
});

test('hình không ghi đáp án; nhãn khớp đề', () => {
  const shows = (id, l) => byId[id].figure.svg.includes('>' + l + '<');
  [['p7-speed-graph-de1', '4 km/h'], ['p7-speed-graph-de2', '60 km/h'], ['p7-speed-graph-de2', '30 km/h'], ['p7-reflect-law-de1', '55°'], ['p7-reflect-law-de2', '40°'],
    ['p7-mirror-de1', '2,0 m'], ['p7-mirror-de1', '4,0 m'], ['p7-shadow-de1', 'Vùng tối'], ['p7-shadow-de1', 'Vùng nửa tối']].forEach(([id, l]) => assert.ok(!shows(id, l), id + ' shows ' + l));
  assert.ok(!/>[NS]</.test(byId['p7-magnet-poles-de1'].figure.svg.split('Thanh 1')[0].slice(-1)), 'bar 2 unmarked');
  ['p7-em-poles-de1', 'p7-em-poles-de2'].forEach((id) => assert.equal((byId[id].figure.svg.match(/>[NS]</g) || []).length, 1, id + ': only the compass tip is lettered'));
  assert.equal((byId['p7-magnet-poles-de1'].figure.svg.match(/>[NS]</g) || []).length, 2);
  assert.ok(!/>(Sắt|Đồng|Nhôm|Thép)/.test(byId['p7-magnet-poles-de2'].figure.svg));
  [['p7-reflect-law-de1', '35°'], ['p7-reflect-law-de2', '80°'], ['p7-mirror-de1', '1,5 m'], ['p7-mirror-de1', '+0,5 m'], ['p7-mirror-de2', '10 cm'], ['p7-speed-graph-de2', 'Xe A'], ['p7-speed-graph-de2', 'Xe B'],
    ['p7-shadow-de1', 'Vùng 1'], ['p7-shadow-de1', 'Vùng 2'], ['p7-shadow-de1', 'Vùng 3'], ['p7-magnet-poles-de1', 'X'], ['p7-magnet-poles-de1', 'Y'], ['p7-magnet-field-de1', 'M'],
    ['p7-magnet-field-de2', 'Giữa thanh'], ['p7-magnet-field-de2', 'Hai đầu cực'], ['p7-em-poles-de1', 'N'], ['p7-em-poles-de2', 'S']]
    .forEach(([id, l]) => assert.ok(shows(id, l), id + ' shows ' + l));
});

test('hình vẽ đúng số đo: đo lại trên toạ độ SVG', () => {
  const lines = (id) => [...byId[id].figure.svg.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]+)" stroke-width="([\d.]+)"/g)]
    .map((m) => ({ A: [+m[1], +m[2]], B: [+m[3], +m[4]], color: m[5], w: +m[6] }));
  const near = (x, v, msg) => assert.ok(Math.abs(x - v) < 0.6, msg + ': ' + x.toFixed(2) + ' should be ' + v);
  // Gương: tia tới (cam, nét 3) hợp với mặt gương 35° / hai tia hợp nhau 80°
  [['p7-reflect-law-de1', 35, 110], ['p7-reflect-law-de2', 50, 80]].forEach(([id, withMirror, between]) => {
    const rays = lines(id).filter((l) => l.color === '#ea580c' && l.w === 3);
    assert.equal(rays.length, 2, id);
    const deg = (l) => Math.atan2(Math.abs(l.B[1] - l.A[1]), Math.abs(l.B[0] - l.A[0])) * 180 / Math.PI;
    near(deg(rays[0]), withMirror, id + ' SI vs mirror'); near(deg(rays[1]), withMirror, id + ' IR vs mirror');
    near(180 - 2 * withMirror, between, id + ' SIR');
  });
  // Đồ thị s–t: các đỉnh đúng ô lưới (t: 70 px/h từ x = 60; s: trục 0..max từ y = 190 tới 40)
  const g1 = lines('p7-speed-graph-de1').filter((l) => l.color === '#2563eb');
  assert.deepEqual(g1.map((l) => [l.A, l.B]), [[[60, 190], [200, 70]], [[200, 70], [270, 70]]]); // (0;0) → (2;8) → (3;8)
  const g2 = lines('p7-speed-graph-de2').filter((l) => l.w === 4);
  assert.deepEqual(g2.map((l) => l.B), [[200, 40], [340, 40]]);                                    // A: (2;120), B: (4;120)
  // Gương phẳng de1: 1,5 m = 120 px, mũi tên lùi 0,5 m = 40 px (tính tới đầu mũi tên)
  const ls = lines('p7-mirror-de1').filter((l) => l.color === '#dc2626');
  near(Math.abs(ls[0].A[0] - ls[0].B[0]) + 4, 40, 'back arrow (from the body to the tip)');
  // Nến và ảnh cao bằng nhau, cách gương bằng nhau
  const svg = byId['p7-mirror-de2'].figure.svg, rects = [...svg.matchAll(/<rect x="([\d.]+)" y="90" width="22" height="110"/g)].map((m) => +m[1] + 11);
  assert.deepEqual(rects, [110, 290]); near(200 - rects[0], rects[1] - 200, 'image distance');
});

test('js/drills.js đăng ký 4 bộ cho Vật lý 7; js/skill-map.js gắn đủ 44 câu đúng kỹ năng', () => {
  const ids = SETS.map((s) => 'luyen-' + s.id);
  assert.deepEqual([...KL.drillSets.vatly7], [...ids]);
  ids.forEach((id) => { assert.equal(KL.semesterExams[id].grade, 7); assert.equal(KL.semesterExams[id].course, 'vatly7'); });
  SETS.forEach((s) => s.questions.forEach((q) => {
    assert.equal(KL.skillMap.tags['luyen-' + s.id][q.id], q.level, q.id);
    assert.equal(KL.today.skillOf('luyen-' + s.id, q.id).id, q.level, q.id);
  }));
  KL.today.SKILLS.filter((s) => s.course === 'vatly7').forEach((s) => assert.equal(KL.today.poolOf(s).filter((x) => x.src === 'drill').length, 2, s.id));
});

test('p7-nm-threshold: 70 dB is a comparison mark, not a safety limit; level and listening time both matter', () => {
  const set = SETS.find((s) => s.levels.some((l) => l.key === 'p7-nm-threshold'));
  assert.match(set.levels.find((l) => l.key === 'p7-nm-threshold').title.vi, /mốc so sánh 70 dB/);
  const qs = ['p7-nm-threshold-de1', 'p7-nm-threshold-de2'].map((id) => byId[id]);
  const txt = JSON.stringify(qs);
  assert.ok(!/ngưỡng|70 dB limit|harmful level|harmful limit/.test(txt), 'drills must not call 70 dB a safety limit');
  assert.match(txt, /thời gian nghe/);
  assert.match(txt, /listening time/);
  assert.ok(!/ngưỡng/.test(JSON.stringify(KL.today.skill('p7-nm-threshold'))));
});

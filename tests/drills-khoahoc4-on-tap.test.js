/* Ôn tập kĩ năng Khoa học 4 (drills/khoahoc4-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
 * Kiểm khung và phủ kĩ năng, TÍNH LẠI đáp án và phương án sai dạng số, đọc lại bảng và đo hình từ SVG rồi suy ra đáp án,
 * đối chiếu điều dùng trong câu với bài gốc, kiểm lời dặn an toàn, cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/khoahoc4-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.khoahoc4OnTapDrills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const svg = (id) => byId[id].figure.svg;
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.11), (msg || '') + ' ' + a + ' ≠ ' + b);
const val = (s) => +/\d+/.exec(s)[0];
const lessonText = (id) => fs.readFileSync(path.join(__dirname, '..', 'lessons', id, 'lesson.js'), 'utf8');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, re) => (svg(id).match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const one = (id, part) => { const l = tags(id, 'data-part="' + part + '"'); assert.equal(l.length, 1, id + ' ' + part); return l[0]; };
const pts = (s) => s.split(' ').map((p) => p.split(',').map(Number));
/** Các ô của bảng: chữ hiện ở chế độ tiếng Việt, theo thứ tự vẽ, bỏ hàng tiêu đề. */
const cells = (id, cols) => {
  const all = [...svg(id).matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
  assert.equal(all.length % cols, 0, id);
  return Array.from({ length: all.length / cols - 1 }, (_, r) => all.slice(cols * (r + 1), cols * (r + 2)));
};
const only = (list, msg) => { assert.equal(list.length, 1, msg); return list[0]; };

test('khung: mỗi bộ 8–15 câu, phủ mọi kĩ năng s4-*, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.khoahoc4).filter((s) => /^s4-/.test(s.id) && !/^s4-(so|li|fc|kh|fu|bx|bm)-/.test(s.id));   // Âm thanh: bài mới, chưa có câu luyện
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^khoahoc4-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Khoa học 4 · /); assert.match(s.title.en, /^Science 4 · /);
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

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, vừa sức lớp 4, giọng văn đúng quy ước', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d[.,]\d|%|−\d/.test((b.vi + ' ' + b.en).replace(/\d+ − \d+/g, '')), q.id + ' lớp 4 chưa học: ' + b.vi);
      assert.ok(!/Con đã|câu trên|như trên/i.test(b.vi), q.id);
      // tháng: vi viết số, en viết tên tháng
      const nums = (s) => (s.replace(/tháng \d+/g, '').match(/\d+/g) || []).sort();
      if (b !== q.prompt) assert.deepEqual(nums(b.vi).filter((n) => +n > 9), nums(b.en).filter((n) => +n > 9), q.id + ' số vi/en');
    });
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$|\?”.*\?$/, q.id);
    assert.ok(q.prompt.vi.split(/\s+/).length <= 45, q.id + ' đề dài ' + q.prompt.vi.split(/\s+/).length);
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
    assert.equal(val(right(id)), answer, id);
    assert.deepEqual(byId[id].options.filter((o) => !o.correct).map((o) => val(o.text.vi)).sort((a, b) => a - b), errors.slice().sort((a, b) => a - b), id);
    assert.equal(new Set([answer, ...errors]).size, 4, id);
  };
  const nam = 6 * 3, ha = 6 * 1;
  numeric('s4-wc-clean-de2', nam - ha, [ha, nam, nam + ha]);
  numeric('s4-ar-burn-de1', 10 / 5 * 4, [10 / 5, 4, 10 / 2]);
  // khoảng cách đọc từ độ dài thanh trong hình: 2 đơn vị vẽ cho 1 m
  const [dark, light, strip] = tags('s4-sn-safe-de1', 'data-bar=').map((b) => { assert.equal(b.width / 2, +b['data-bar']); return b.width / 2; });
  numeric('s4-sn-safe-de1', strip - light, [strip - dark, light - dark, strip + light]);
  assert.deepEqual(QS.filter((q) => q.kind === 'compute').map((q) => q.id).sort(), ['s4-ar-burn-de1', 's4-sn-safe-de1', 's4-wc-clean-de2']);
});

test('điều dùng trong câu có trong bài gốc', () => {
  const has = (lesson, s) => assert.ok(lessonText(lesson).includes(s), lesson + ': ' + s);
  has('s4-water', 'Cát lắng xuống đáy, dầu ăn nổi lên trên'); has('s4-water', 'không thấm qua ni lông');
  has('s4-water-cycle', 'không loại được hoá chất độc'); has('s4-air', 'Khoảng 4/5 không khí là khí nitrogen');
  has('s4-drowning-safety', 'cờ đỏ: sóng mạnh, không xuống nước'); has('s4-drowning-safety', 'gọi 112, 114 hoặc 115');
  has('s4-be-seen', 'Áo tối khoảng 25 m, áo sáng 60 m, phản quang 125 m'); has('s4-nutrition-diseases', 'Thịt, trứng, cá, đậu giàu sắt');
  has('s4-hot-car', 'giữ còi, bấm nút tam giác đỏ'); has('s4-hot-car', 'hé kính hay đỗ râm gần như không làm xe mát');
});

test('an toàn: lời dặn giữ đúng bài gốc, phương án nguy hiểm đều bị bác rõ', () => {
  const rescue = byId['s4-dr-act-de2'];
  assert.match(rescue.explain.vi, /112, 114 hoặc 115.*không xuống nước/);
  rescue.options.filter((o) => /bơi ra|Lội/.test(o.text.vi)).forEach((o) => assert.match(o.feedback.vi, /không xuống nước|giữ khoảng cách/));
  byId['s4-hc-act-de1'].options.filter((o) => !o.correct).forEach((o) => assert.match(o.text.vi, /^Ngồi lại/));
  assert.match(byId['s4-hc-act-de1'].explain.vi, /Không bao giờ ngồi lại trong xe/);
  assert.match(byId['s4-hc-act-de2'].options.find((o) => /cốp/.test(o.text.vi)).feedback.vi, /Tuyệt đối không/);
  assert.match(byId['s4-fl-choose-de2'].explain.vi, /không nếm, không ngửi sát, báo bố mẹ/);
  assert.match(byId['s4-nd-act-de2'].explain.vi, /Không tự uống thuốc bổ/);
  // không câu nào nêu số khẩn cấp khác bài gốc, không tả hậu quả gây sợ
  QS.forEach((q) => { const s = JSON.stringify([q.prompt, q.options.map((o) => [o.text, o.feedback]), q.explain]); assert.ok(!/chết|tử vong|\bdie[ds]?\b(?! )|death/i.test(s.replace(/fire dies|it dies/g, '')), q.id); (s.match(/\b11\d\b/g) || []).forEach((n) => assert.ok(['112', '114', '115'].includes(n), q.id)); });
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
    [...s.replace(/<g class="bi-svg">.*?<\/g>/g, '').matchAll(/<text[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1]), q.id + ': ' + m[1]));
  });
});

test('chữ trong ô bảng và ô sơ đồ nằm giữa ô, thẳng hàng, ở cả ba chế độ song ngữ, chỉ vi, chỉ en', () => {
  const shown = { both: (c) => !/en-swap/.test(c), vi: (c) => !/\ben\b/.test(c), en: (c) => !/\bvi\b/.test(c) };
  QS.filter((q) => q.figure).forEach((q) => {
    const texts = (svg(q.id).match(/<text[^>]*>/g) || []).map(attrs);
    tags(q.id, 'data-mid=').forEach((b) => Object.keys(shown).forEach((mode) => {
      const inside = texts.filter((t) => shown[mode](t.class || '') && +t.x > +b.x && +t.x < +b.x + +b.width && +t.y > +b.y && +t.y < +b.y + +b.height);
      assert.ok(inside.length, q.id + ' ' + mode + ': ô trống');
      // chữ cỡ 20: đường chân chữ ở dưới giữa ô 7 đơn vị
      inside.forEach((t) => { near(+t.y, +b.y + b.height / 2 + 7, q.id + ' ' + mode, 0.6); assert.equal(+t['font-size'], 20); });
      assert.equal(new Set(inside.map((t) => t.x)).size, inside.length, q.id + ' ' + mode + ': hai dòng chồng trong một ô');
    }));
  });
});

test('bảng: đọc lại từ hình rồi suy ra đáp án', () => {
  const lv = cells('s4-wc-apply-de1', 3).map((r) => r.slice(1).map(val));
  assert.ok(lv[1][0] < lv[0][0] && lv[1][1] === lv[0][1]); assert.match(right('s4-wc-apply-de1'), /bay hơi/);
  assert.equal(only(cells('s4-wn-apply-de1', 2).filter((r) => r[1] === 'gió nhẹ'))[0], 'Buổi sáng'); assert.match(right('s4-wn-apply-de1'), /^Buổi sáng/);
  const lack = { 'Khó nhìn chập tối': 'vitamin A', 'Da xanh, hay mệt': 'sắt', 'Bé có chân cong': 'vitamin D' };
  assert.equal(right('s4-nd-sign-de1'), 'Dòng ' + only(cells('s4-nd-sign-de1', 3).filter((r) => lack[r[1]] !== r[2]))[0]);
  const g = cells('s4-nd-sign-de2', 3).map((r) => r.slice(1).map(val));
  [1, 2].forEach((i) => assert.deepEqual([g[i][0] - g[i - 1][0], g[i][1] - g[i - 1][1]], [1, 4]));
  const key = (d) => { const [a, b, c] = d.split('/').map(Number); return c * 10000 + b * 100 + a; };
  const dates = cells('s4-fl-label-de1', 2).sort((a, b) => key(a[1]) - key(b[1])); assert.equal(right('s4-fl-label-de1'), 'Hộp ' + dates[0][0]);
  const us = (d) => { const [a, b, c] = d.split('/').map(Number); return b <= 12 && a <= 12 ? c * 10000 + a * 100 + b : Infinity; };
  assert.equal(dates.slice().sort((a, b) => us(a[1]) - us(b[1]))[0][0], '4', 'đọc tháng trước thì ra hộp khác');
  assert.equal(right('s4-dr-risk-de2'), 'Chỗ ' + only(cells('s4-dr-risk-de2', 4).filter((r) => r[2] === 'có' && ['cứu hộ', 'bố'].includes(r[3])))[0]);
  assert.equal(right('s4-sn-safe-de2'), 'Bạn ' + only(cells('s4-sn-safe-de2', 4).filter((r) => r[1] === 'có' && r[2] === 'có'))[0]);
});

test('đo hình: lớp cát ở đáy, dầu trên mặt, mái dốc, chỗ lấy nước, lỗ ở cốc', () => {
  const W = tags('s4-wt-props-de1', 'data-part="water"'), low = one('s4-wt-props-de1', 'bottom'), top = one('s4-wt-props-de1', 'top');
  assert.equal(+low.x, +W[0].x); assert.equal(+low.y + +low.height, +W[0].y + +W[0].height); assert.equal(+top.x, +W[2].x); assert.equal(+top.y, +W[2].y);
  assert.equal(right('s4-wt-props-de1'), '1 cát, 2 đường, 3 dầu ăn');
  // mái thoát nước: đi từ mọi điểm đều xuống được tới một mép, không có đoạn ngang hay chỗ trũng
  const drains = tags('s4-wt-apply-de1', 'data-roof=').filter((r) => { const y = pts(r.points).map((p) => p[1]); return y.every((v, i) => i === 0 || v > y[i - 1]) || y.every((v, i) => i === 0 || v < y[i - 1]); });
  assert.equal(right('s4-wt-apply-de1'), 'Kiểu ' + only(drains)['data-roof']);
  const flow = one('s4-wc-clean-de1', 'flow'), pipe = one('s4-wc-clean-de1', 'pipe'), px = +pipe.x + pipe.width / 2; assert.ok(+flow.x2 < +flow.x1, 'nước chảy sang trái');
  assert.equal(right('s4-wc-clean-de1'), 'Chỗ ' + only(tags('s4-wc-clean-de1', 'data-tag=').filter((t) => +t.cx > px))['data-tag']);
  const hole = one('s4-ar-props-de2', 'hole'), cup = tags('s4-ar-props-de2', 'data-tag=').sort((a, b) => Math.abs(a.cx - hole.x) - Math.abs(b.cx - hole.x))[0];
  assert.equal(right('s4-ar-props-de2'), 'Chỉ cốc ' + cup['data-tag']);
  const span = (d) => { const n = d.match(/-?[\d.]+/g).map(Number), x = n.filter((_, i) => i % 2 === 0), y = n.filter((_, i) => i % 2); return (Math.max(...x) - Math.min(...x)) * (Math.max(...y) - Math.min(...y)); };
  const [j1, j2, j3] = tags('s4-ar-burn-de2', 'data-jar='); assert.ok(span(j1.d) > 2.5 * span(j3.d)); assert.ok(+j2.y2 < 189, 'ống kê cao khỏi bàn'); assert.equal(right('s4-ar-burn-de2'), 'Tắt đầu: nến 3; lâu nhất: nến 2');
  assert.match(tags('s4-fl-choose-de1', 'data-part="bulge"')[0].d, /^M20 /); assert.ok(tags('s4-fl-choose-de1', 'data-part="rust"').every((r) => +r.cx > 302));
  assert.equal(one('s4-dr-risk-de1', 'flag').fill, '#dc2626');
});

test('đo hình: biểu đồ, đồ thị, nhiệt độ và chỗ đứng khớp đáp án', () => {
  const b = tags('s4-wn-role-de1', 'data-bar=').map((t) => [t['data-bar'], t.height / 3.4]);
  [30, 24, 2, 36].forEach((v, i) => near(b[i][1], v, '', 0.05)); assert.equal(b.slice().sort((x, y) => x[1] - y[1])[0][0], 'T4'); assert.equal(right('s4-wn-role-de1'), 'Thứ Tư');
  const t = [...svg('s4-wn-cause-de2').matchAll(/x="([\d.]+)"[^>]*>(\d+) °C/g)].map((m) => [+m[1], +m[2]]); assert.ok(t[0][0] < t[1][0] && t[0][1] < t[1][1]); assert.match(right('s4-wn-cause-de2'), /^Từ bãi cát/);
  const h = [...svg('s4-hc-heat-de1').matchAll(/>(\d+) °C/g)].map((m) => +m[1]); assert.deepEqual(h, [43, 37]); assert.match(right('s4-hc-heat-de1'), /^Từ không khí/);
  const c = pts(one('s4-hc-heat-de2', 'car').points).map(([x, y]) => [Math.round((x - 64) / 7.4), 25 + (224 - y) / 7]);
  assert.deepEqual(c.map((p) => [p[0], Math.round(p[1])]), [[0, 27], [10, 38], [20, 43], [30, 46], [40, 48]]);
  const rise = c.slice(1).map((p, i) => p[1] - c[i][1]), k = rise.indexOf(Math.max(...rise)); assert.equal(right('s4-hc-heat-de2'), 'Từ ' + c[k][0] + ' đến ' + c[k + 1][0] + ' phút');
  const car = one('s4-sn-light-de2', 'car'), strip = one('s4-sn-light-de2', 'strip'), child = one('s4-sn-light-de2', 'child');
  assert.ok(+strip.x1 < +child.cx && +car.x + +car.width < +strip.x1, 'dải quay về phía xe');
  assert.equal(right('s4-sn-light-de2'), 'Người số ' + only(tags('s4-sn-light-de2', 'data-tag=').filter((p) => +p.cx > +car.x && +p.cx < +car.x + +car.width && +p.cy > +car.y && +p.cy < +car.y + +car.height))['data-tag']);
});

test('hình và mô tả không ghi đáp án', () => {
  const none = (id, words) => { const s = [...svg(id).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' ' + byId[id].figure.alt.vi + ' ' + byId[id].figure.alt.en; words.forEach((w) => assert.ok(!s.toLowerCase().includes(w), id + ': ' + w)); };
  none('s4-wt-props-de1', ['cát', 'đường', 'dầu', 'sand', 'sugar', 'oil']);
  none('s4-wt-state-de1', ['nóng chảy', 'bay hơi', 'melt', 'evapor']);
  none('s4-wc-cycle-de1', ['ngưng tụ', 'bay hơi', 'condens', 'evapor']);
  none('s4-wc-clean-de1', ['sạch', 'clean']);
  none('s4-wc-apply-de1', ['bay hơi', 'evapor']);
  none('s4-ar-burn-de2', ['tắt', 'oxygen']);
  none('s4-dr-risk-de1', ['sóng mạnh', 'nguy hiểm', 'strong', 'danger']);
  none('s4-sn-safe-de1', ['65']);
  none('s4-wn-role-de1', ['lặng', 'no wind']);
});

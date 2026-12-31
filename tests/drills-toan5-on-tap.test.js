/* Ôn tập kĩ năng Toán 5 (drills/toan5-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
 * Kiểm khung và phủ kĩ năng, TÍNH LẠI đáp án và phương án sai dạng số, đọc lại bảng và đo hình từ SVG rồi suy ra đáp án,
 * cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan5-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan5OnTapDrills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const wrong = (id) => byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi);
const svg = (id) => byId[id].figure.svg;
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.11), (msg || '') + ' ' + a + ' ≠ ' + b);
/** Số đầu tiên trong chuỗi, bỏ khoảng trắng nhóm nghìn, dấu phẩy thập phân. */
const val = (s) => +/\d+(?: \d{3})*(?:,\d+)?/.exec(s)[0].replace(/ /g, '').replace(',', '.');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, re) => (svg(id).match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const texts = (id) => [...svg(id).matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
/** Các ô của bảng ở chế độ tiếng Việt, bỏ hàng tiêu đề. */
const cells = (id, cols) => {
  const all = texts(id);
  assert.equal(all.length % cols, 0, id);
  return Array.from({ length: all.length / cols - 1 }, (_, r) => all.slice(cols * (r + 1), cols * (r + 2)));
};
const only = (list, msg) => { assert.equal(list.length, 1, msg); return list[0]; };

test('khung: 3 bộ, mỗi bộ 8–15 câu, phủ mọi kĩ năng m5-* của Toán 5, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.toan5).filter((s) => /^m5-/.test(s.id) && !/^m5-(ci|vo|pc|ta|do|pi|mn|bs|rc|md|rd|ne|sr)-/.test(s.id));   // Hình tròn, Thể tích, Phần trăm, Tam giác, Phép tính số thập phân: bài mới, chưa có câu luyện
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  assert.equal(SETS.length, 3);
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan5-ot-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Toán 5 · /); assert.match(s.title.en, /^Maths 5 · /);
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
      assert.ok(!/\d\.\d|%/.test(b.vi), q.id + ' vi: ' + b.vi);
      assert.ok(!/\d,\d|%/.test(b.en), q.id + ' en: ' + b.en);
      const nums = (s) => (s.replace(/(\d),(\d)/g, '$1.$2').match(/\d+\.\d+/g) || []).sort();
      assert.deepEqual(nums(b.vi), nums(b.en), q.id);
      assert.ok(!/Con đã|(câu|như) trên/i.test(b.vi), q.id + ': ' + b.vi);
    });
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$/, q.id);
  });
  ['find-error', 'real-world', 'explain', 'compute'].forEach((k) => assert.ok(QS.filter((q) => q.kind === k).length >= 3, k));
});

test('phản hồi của phương án sai không đọc ra đáp số', () => {
  QS.forEach((q) => {
    const ok = q.options.find((o) => o.correct);
    ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => {
      const re = new RegExp('(^|[^\\d/A-Za-zÀ-ỹ])' + ok.text[l].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\d/A-Za-zÀ-ỹ])', 'i');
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

/** Đáp án và ba phương án sai dạng số: tính lại theo đúng lỗi ghi ở chú thích. */
const seen = new Set();
const numeric = (id, answer, errors) => {
  seen.add(id);
  assert.equal(val(right(id)), answer, id);
  assert.deepEqual(wrong(id).map(val).sort((a, b) => a - b), errors.slice().sort((a, b) => a - b), id + ' wrong');
  assert.equal(new Set([answer, ...errors]).size, 4, id);
};
const ha = { m2: 1 / 10000, ha: 1, km2: 100 };

test('số thập phân, diện tích: tính lại đáp án và phương án sai', () => {
  const on = tags('m5-dc-place-de1', 'data-on="1"').length, off = tags('m5-dc-place-de1', 'data-on="0"').length;
  assert.equal(on + off, 100); numeric('m5-dc-place-de1', on / 100, [on / 10, on / 1000, off / 100]);
  numeric('m5-dc-place-de2', (6000 + 20 + 5) / 1000, [6.25, 6.205, 6.052]);
  assert.equal(right('m5-dc-cmp-de1'), only(byId['m5-dc-cmp-de1'].options.filter((o) => val(o.text.vi) > 3.4 && val(o.text.vi) < 3.5)).text.vi); seen.add('m5-dc-cmp-de1');
  const fr = (s) => (s.includes('/') ? s.split('/')[0] / s.split('/')[1] : val(s)), vals = byId['m5-dc-cmp-de2'].options.map((o) => fr(o.text.vi));
  assert.equal(fr(right('m5-dc-cmp-de2')), Math.max(...vals)); assert.equal(new Set(vals).size, 4);
  const sw = cells('m5-dc-apply-de1', 2).map((r) => [r[0], val(r[1])]), min = Math.min(...sw.map((r) => r[1]));
  assert.equal(right('m5-dc-apply-de1'), only(sw.filter((r) => r[1] === min))[0]);
  const tick = tags('m5-dc-apply-de2', 'data-part="tick"').map((t) => +t.x1), needle = +tags('m5-dc-apply-de2', 'data-part="needle"')[0].points.split(',')[0], k = tick.indexOf(needle);
  assert.equal(tick.length, 11); tick.slice(1).forEach((x, i) => near(x - tick[i], 32)); numeric('m5-dc-apply-de2', (20 + k) / 10, [(20 + k + 1) / 10, (200 + k) / 100, 3 + (10 - k) / 10]);
  numeric('m5-au-units-de1', 6 * 10000 + 500, [6 * 1000 + 500, 6 * 100 + 500, 60000 + 5000]);
  numeric('m5-au-units-de2', 2500 / 100, [2500 / 10, 2500 / 1000, 2500 * 100]);
  const f = tags('m5-au-calc-de1', 'data-part="field"')[0]; near(f.width / 0.6, 400); near(f.height / 0.6, 250);
  numeric('m5-au-calc-de1', 400 * 250 * ha.m2, [400 * 250 / 1000, 400 * 250 / 100000, 2 * (400 + 250)]);
  const size = (s) => [...s.matchAll(/(\d+(?: \d{3})*(?:,\d+)?) (km²|ha|m²)/g)].reduce((t, m) => t + val(m[1]) * ha[m[2].replace('²', '2')], 0);
  const plots = cells('m5-au-calc-de2', 2).map((r) => [r[0], size(r[1])]); [90, 120, 8.5, 105].forEach((x, i) => near(plots[i][1], x, '', 1e-9));
  const top = Math.max(...plots.map((r) => r[1])); assert.equal(right('m5-au-calc-de2'), 'Khu ' + only(plots.filter((r) => r[1] === top))[0]);
  numeric('m5-au-apply-de1', Math.round(1.2 * 10000) / 40, [120 / 40, 1200 / 40, 12000]);
  const g = tags('m5-au-apply-de2', 'data-part="garden"')[0], p = tags('m5-au-apply-de2', 'data-part="pond"')[0];
  near(g.width / 3.4, 80); near(g.height / 3.4, 50); near(p.width / 3.4, 20); near(p.height / 3.4, 20); assert.ok(+p.x > +g.x && +p.y > +g.y && +p.x + +p.width < +g.x + +g.width && +p.y + +p.height < +g.y + +g.height);
  numeric('m5-au-apply-de2', 80 * 50 - 20 * 20, [80 * 50, 80 * 50 - 4 * 20, 80 * 50 + 20 * 20]);
});

test('bản đồ, hiệu – tỉ, máy tính: tính lại đáp án và phương án sai', () => {
  const cm = 4.5 * 200000; numeric('m5-sc-real-de1', cm / 100000, [cm / 10000, cm / 1000000, cm / 1000]);
  const bar = tags('m5-sc-real-de2', 'data-part="bar"')[0], u = bar.x2 - bar.x1, l1 = tags('m5-sc-real-de2', 'data-part="leg1"')[0], l2 = tags('m5-sc-real-de2', 'data-part="leg2"')[0];
  const a = (l1.x2 - l1.x1) / u, b = (l2.y1 - l2.y2) / u, marks = tags('m5-sc-real-de2', 'data-part="mark"').length;
  assert.deepEqual([a, b, marks], [3, 2, 6]); numeric('m5-sc-real-de2', (a + b) * 100, [a * 100, marks * 100, 100]);
  numeric('m5-sc-draw-de1', 240000 / 40000, [24000 / 40000, 2400000 / 40000, 2.4 * 40]);
  const scale = (o) => +o.text.vi.split(' : ')[1].replace(/ /g, ''), fits = byId['m5-sc-draw-de2'].options.filter((o) => 30000 / scale(o) <= 20), big = Math.max(...fits.map((o) => 30000 / scale(o)));
  assert.equal(right('m5-sc-draw-de2'), only(fits.filter((o) => 30000 / scale(o) === big)).text.vi);
  const small = tags('m5-dr-solve-de1', 'data-bar="small"'), large = tags('m5-dr-solve-de1', 'data-bar="large"'), one = 40 / (large.length - small.length);
  assert.equal(new Set([...small, ...large].map((t) => t.width)).size, 1); assert.deepEqual([small.length, large.length], [3, 8]);
  numeric('m5-dr-solve-de1', one * small.length, [one, one * large.length, 40 / 8 * 3]);
  assert.match(right('m5-dr-solve-de2'), new RegExp('^Lấy 42 : ' + (11 - 5) + ',')); assert.equal(42 / 6 * 11 - 42 / 6 * 5, 42);
  assert.ok(10 === 5 * 2 && 15 === 5 * 3 && 10 - 2 !== 15 - 3); assert.match(right('m5-dr-apply-de1'), /nhiều hơn cá bảy màu bao nhiêu con/);
  const child = 30 / (4 - 1); assert.equal(child * 4 - child, 30); numeric('m5-dr-apply-de2', child + 5, [child, 30 + 5, child * 4 + 5]);
  assert.equal((90 - 12) * 5, 390); assert.equal(90 - 12 * 5, 30); assert.match(right('m5-ca-keys-de1'), /^Bấm 12 × 5 = trước, rồi bấm 90 trừ/);
  const scr = texts('m5-ca-keys-de2'); assert.equal(+scr[1], 250 / 16); assert.equal(Math.floor(250 / 16), 15); numeric('m5-ca-keys-de2', 250 - 15 * 16, [625, 6, 15]);
  const ops = { '×': (x, y) => x * y, '÷': (x, y) => x / y, '+': (x, y) => x + y };
  const bad = cells('m5-ca-check-de1', 3).filter((r) => { const m = /^([\d ]+) ([×÷+]) ([\d ]+)$/.exec(r[1]); return ops[m[2]](+m[1].replace(/ /g, ''), +m[3].replace(/ /g, '')) !== +r[2]; });
  assert.equal(right('m5-ca-check-de1'), 'Dòng ' + only(bad)[0]);
  assert.equal(+texts('m5-ca-check-de2')[1], 36 * 25); assert.equal(3.6 * 25, 90); assert.match(right('m5-ca-check-de2'), /^Quên phím dấu chấm/);
});

test('thời gian, vận tốc: tính lại đáp án và phương án sai', () => {
  const time = (s, big, base) => { const m = s.match(/\d+/g).map(Number); return m[0] * base + (m[1] || 0); }, T = (id, base) => ({ ok: time(right(id), '', base), bad: wrong(id).map((s) => time(s, '', base)).sort((x, y) => x - y) });
  let t = T('m5-tc-mul-de1', 60); assert.equal(t.ok, (2 * 60 + 25) * 3); assert.deepEqual(t.bad, [6 * 60 + 15, 6 * 60 + 25, 7 * 60 + 75]);
  const hand = (k) => { const h = tags('m5-tc-mul-de2', 'data-hand="' + k + '"')[0]; return (Math.atan2(h.x2 - h.x1, h.y1 - h.y2) * 180 / Math.PI + 360) % 360; };
  const min = Math.round(hand('minute') / 6) % 60, hour = Math.floor(hand('hour') / 30); near(hand('hour'), hour * 30 + min / 2, 'kim giờ', 0.3); assert.deepEqual([hour, min], [7, 30]);
  const start = hour * 60 + min; t = T('m5-tc-mul-de2', 60); assert.equal(t.ok, start + 3 * 100); assert.deepEqual(t.bad, [start + 100, start + 180, start + 180 + 80]);
  t = T('m5-tc-div-de1', 60); assert.equal(t.ok, (9 * 60 + 20) / 4); assert.deepEqual(t.bad, [2 * 60 + 5, 2 * 60 + (100 + 20) / 4, 2 * 60 + 80]);
  t = T('m5-tc-div-de2', 24); assert.equal(t.ok, (7 * 24 + 9) / 3); assert.deepEqual(t.bad, [2 * 24 + 3, 2 * 24 + (60 + 9) / 3, 2 * 24 + 33]);
  const v = cells('m5-sp-calc-de1', 3).map((r) => [r[0], val(r[1]) / val(r[2])]), max = Math.max(...v.map((r) => r[1])); assert.deepEqual(v.map((r) => r[1]), [15, 13, 14, 12]);
  assert.equal(right('m5-sp-calc-de1'), 'Xe ' + only(v.filter((r) => r[1] === max))[0]);
  numeric('m5-sp-calc-de2', 3 / (15 / 60), [3 * 15, 15 / 3, 3 / 15]);
  const [a, b, d] = texts('m5-sp-motion-de1').map(val); numeric('m5-sp-motion-de1', d / (a + b), [d / (a - b), d / a, d - (a + b)]);
  const [c, e, g] = texts('m5-sp-motion-de2').map(val); assert.deepEqual([c, e, g], [14, 9, 40]); numeric('m5-sp-motion-de2', g - 2 * (c - e), [g - (c - e), g - 2 * c, g + 2 * (c - e)]);
  const s = tags('m5-sp-motion-de2', 'data-part="span"')[0]; assert.equal((s.x2 - s.x1) / 5, 40);
});

test('mọi câu dạng số đều được tính lại', () => {
  QS.filter((q) => q.options.every((o) => /^[\d ,]+( (cm|m|kg|m²|ha|km²|km|km\/giờ|con|tuổi|nhãn|giờ))?$/.test(o.text.vi))).forEach((q) => assert.ok(seen.has(q.id), q.id));
  assert.ok(seen.size >= 18);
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

test('chữ trong ô bảng và ô sơ đồ nằm giữa ô, thẳng hàng, ở cả ba chế độ song ngữ, chỉ vi, chỉ en', () => {
  const shown = { both: (c) => !/en-swap/.test(c), vi: (c) => !/\ben\b/.test(c), en: (c) => !/\bvi\b/.test(c) };
  let n = 0;
  QS.filter((q) => q.figure).forEach((q) => {
    const boxes = tags(q.id, 'data-mid='), list = (svg(q.id).match(/<text[^>]*>/g) || []).map(attrs);
    boxes.forEach((b) => Object.keys(shown).forEach((mode) => {
      n++;
      const inside = list.filter((t) => shown[mode](t.class || '') && +t.x > +b.x && +t.x < +b.x + +b.width && +t.y > +b.y && +t.y < +b.y + +b.height);
      assert.ok(inside.length, q.id + ' ' + mode + ': ô trống');
      inside.forEach((t) => { near(+t.y, +b.y + b.height / 2 + 7, q.id + ' ' + mode, 0.6); assert.equal(+t['font-size'], 20); });
      if (b['data-mid'] === 'cell') { assert.equal(inside.length, 1, q.id); near(+inside[0].x, +b.x + b.width / 2, q.id, 0.6); }
      assert.equal(new Set(inside.map((t) => t.x)).size, inside.length, q.id + ' ' + mode + ': hai dòng chồng trong một ô');
    }));
  });
  assert.ok(n > 40);
});

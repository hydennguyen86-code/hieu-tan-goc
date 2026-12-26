/* Luyện bổ sung Sinh học 7 (drills/sinh7-bo-sung.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
 * Kiểm khung và phủ kĩ năng, đọc số từ bảng, đồ thị, đo hình trong SVG rồi TÍNH LẠI đáp án và phương án sai, cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/sinh7-bo-sung.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.sinh7BoSungDrills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const wrong = (id) => byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi);
const svg = (id) => byId[id].figure.svg;
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.11), (msg || '') + ' ' + a + ' ≠ ' + b);
/** Số đầu tiên trong chuỗi: dấu trừ −, dấu phẩy thập phân, phân số, khoảng trắng nhóm nghìn. */
const val = (s) => { const m = /(−?)(\d+(?: \d{3})*(?:,\d+)?)(?:\/(\d+))?/.exec(s); return (m[1] ? -1 : 1) * +m[2].replace(/ /g, '').replace(',', '.') / (m[3] ? +m[3] : 1); };
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, re) => (svg(id).match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const texts = (id) => [...svg(id).matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
const rows = (id, cols) => { const all = texts(id); assert.equal(all.length % cols, 0, id); return Array.from({ length: all.length / cols }, (_, r) => all.slice(cols * r, cols * (r + 1))); };
const only = (list, msg) => { assert.equal(list.length, 1, msg); return list[0]; };
test('khung: 5 bộ, mỗi bộ 8–15 câu, 24 kĩ năng có thật của Sinh 7, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.sinhhoc7), keys = SETS.flatMap((s) => s.levels.map((l) => l.key));
  assert.deepEqual(keys.slice().sort(), 'b7-mt-exchange b7-mt-energy b7-ps-equation b7-ps-leaf b7-ps-factors b7-resp-process b7-resp-link b7-resp-store b7-wn-water b7-wn-diet b7-pt-vessels b7-pt-stomata b7-ae-gas b7-ae-matter b7-cu-plant b7-cu-behaviour b7-gr-define b7-gr-meristem b7-gr-factors b7-rp-asexual b7-rp-flower b7-rp-control b7-wb-organs b7-wb-whole'.split(' ').sort());
  assert.equal(SETS.length, 5);
  SETS.forEach((s) => {
    assert.match(s.id, /^sinh7-bs-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Luyện bổ sung · /); assert.match(s.title.en, /^More practice · /);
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

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, dấu thập phân đúng kiểu, giọng văn đúng quy ước', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi) && !/\d,\d/.test(b.en), q.id + ': ' + b.vi);
      assert.ok(!/Con đã|(câu|như) trên/i.test(b.vi), q.id + ': ' + b.vi);
      assert.ok(!/(^| )-\d/.test(b.vi + b.en), q.id + ': dấu trừ phải là −');
    });
    assert.match(q.prompt.vi, /[?.]$/, q.id);
  });
  ['find-error', 'what-if', 'compute', 'real-world', 'explain'].forEach((k) => assert.ok(QS.filter((q) => q.kind === k).length >= 2, k));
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
  near(val(right(id)), answer, id, 1e-6);
  const w = wrong(id).filter((t) => /\d/.test(t)).map(val).sort((a, b) => a - b), e = errors.slice().sort((a, b) => a - b);
  assert.equal(w.length, e.length, id); w.forEach((x, i) => near(x, e[i], id + ' wrong', 1e-6));
  assert.equal(new Set([answer, ...errors]).size, errors.length + 1, id);
};

/** Đọc lại đồ thị: giá trị từng chấm, suy từ hai vạch chia có nhãn số trên trục đứng. */
const graph = (id) => {
  const ticks = [...svg(id).matchAll(/<text x="62" y="([\d.]+)" text-anchor="end"[^>]*>(\d+)<\/text>/g)].map((m) => [+m[1] - 7, +m[2]]);
  const [a, b] = [ticks[0], ticks[ticks.length - 1]];
  return tags(id, 'data-v=').map((d) => Math.round((a[1] + (d.cy - a[0]) * (b[1] - a[1]) / (b[0] - a[0])) * 10) / 10);
};
const argmax = (l) => { const m = Math.max(...l); assert.equal(l.filter((x) => x === m).length, 1); return l.indexOf(m); };

test('trao đổi chất, quang hợp: đọc hình rồi tính lại', () => {
  assert.deepEqual(rows('b7-mt-exchange-de1', 3).slice(1), [['Carbon dioxide', '×', '–'], ['Oxygen', '–', '×'], ['Nước', '×', '×'], ['Thức ăn', '–', '–']]);
  assert.match(right('b7-mt-exchange-de1'), /Cây ngô/);
  const bar = Object.fromEntries(tags('b7-mt-energy-de2', 'data-bar=').map((b) => [b['data-bar'], b.width / 2.7]));
  near(bar.all, 120); near(bar.move, 30); near(bar.heat, 90); near(bar.move + bar.heat, bar.all);
  numeric('b7-mt-energy-de2', 120 - 30, [120 + 30, 30, 120 / 30]);
  const c = graph('b7-ps-equation-de2'); assert.deepEqual(c, [40, 35, 15, 10, 10]);
  const at = 6 + 2 * argmax(c.slice(1).map((v, i) => c[i] - v)); assert.equal(right('b7-ps-equation-de2'), 'Từ ' + at + ' giờ đến ' + (at + 2) + ' giờ');
  const area = tags('b7-ps-leaf-de1', 'data-leaf=').map((r) => (r.width / 18) * (r.height / 18)); assert.deepEqual(area.map(Math.round), [14, 15, 16, 10]); assert.equal(right('b7-ps-leaf-de1'), 'Mảnh ' + (argmax(area) + 1));
  const pots = rows('b7-ps-factors-de1', 4).slice(1), pair = [];
  pots.forEach((a, i) => pots.slice(i + 1).forEach((b) => { if (a[2] !== b[2] && a[1] === b[1] && a[3] === b[3]) pair.push('Chậu ' + a[0] + ' và chậu ' + b[0]); })); assert.equal(right('b7-ps-factors-de1'), only(pair));
  const lim = tags('b7-ps-factors-de2', 'data-limit='); lim.forEach((r) => near(r.width / 13, +r['data-limit'])); const [sun, co2, water] = lim.map((r) => +r['data-limit']);
  numeric('b7-ps-factors-de2', Math.min(sun, 2 * co2, water), [2 * co2, Math.min(sun, co2, water), water]);
});

test('hô hấp, nước, dinh dưỡng: đọc bảng rồi tính lại', () => {
  const jar = rows('b7-resp-process-de2', 2).slice(1).map((r) => r.map(Number)); jar.forEach(([h, p]) => assert.equal(p, 20 - h));
  numeric('b7-resp-process-de2', 20 - 5, [20, 14 - 5, (20 - 5) / 2]);
  const net = rows('b7-resp-link-de1', 3).slice(1); assert.equal(right('b7-resp-link-de1'), 'Lúc ' + net[argmax(net.map((r) => r[1] - r[2]))][0]); assert.equal(net[argmax(net.map((r) => +r[1]))][0], '13 giờ');
  const cab = rows('b7-resp-store-de1', 3).slice(1); assert.equal(right('b7-resp-store-de1'), only(cab.filter((r) => r[2] === 'tươi'))[0]); assert.equal(cab[argmax(cab.map((r) => parseInt(r[1], 10)))][0], '−5 °C');
  const w = rows('b7-wn-water-de1', 3).slice(1), out = w.filter((r) => r[1] !== '–').map((r) => val(r[1])), sum = out.reduce((a, b) => a + b, 0); assert.equal(sum, 1900);
  numeric('b7-wn-water-de1', sum - 700, [sum, out[0] + out[1] - 700, sum + 700]);
  const f = rows('b7-wn-diet-de1', 4).slice(1).map((r) => r.map(Number)); assert.equal(right('b7-wn-diet-de1'), 'Món ' + only(f.filter((r) => r[1] >= 15 && r[3] <= 5))[0]);
});

test('vận chuyển các chất: đọc hình rồi tính lại', () => {
  const flow = tags('b7-pt-vessels-de1', 'data-flow='); assert.equal(flow.length, 4);
  const fromLeaf = flow.filter((l) => +l.y1 < 80 && +l.x1 > 150 && +l.x1 < 250).map((l) => l['data-flow']).sort(); assert.equal(right('b7-pt-vessels-de1'), 'Mũi tên ' + fromLeaf.join(' và '));
  numeric('b7-pt-vessels-de2', 40 * 30 / 12, [40 + 30 - 12, 40 * 12 / 30, 40 + 30]);
  const p = graph('b7-pt-stomata-de1'); assert.deepEqual(p, [2, 8, 3, 7, 1]); assert.ok(p[2] < p[1] && p[2] < p[3]);
  const s = rows('b7-pt-stomata-de2', 3).slice(1); assert.match(right('b7-pt-stomata-de2'), new RegExp('^Lá ' + only(s.filter((r) => +r[1] > 0))[0] + ','));
  assert.deepEqual(texts('b7-ae-gas-de1'), ['Tế bào', 'Máu', '?', 'Phế quản', 'Khí quản', 'Mũi']); assert.equal(right('b7-ae-gas-de1'), 'Phế nang');
  numeric('b7-ae-gas-de2', 400 * (21 - 17) / 100 * 15, [400 * 21 / 100 * 15, 400 * 17 / 100 * 15, 400 * (21 - 17) / 100]);
  const [cool, hot] = rows('b7-ae-matter-de2', 3).slice(1), total = val(cool[1]) + val(cool[2]);
  numeric('b7-ae-matter-de2', total - val(hot[1]), [val(cool[2]), val(cool[2]) + val(hot[1]) - val(cool[1]), total]);
});

test('cảm ứng, sinh trưởng: đọc hình rồi tính lại', () => {
  const m = texts('b7-cu-plant-de1'), side = [0, 1, 2, 3].map((i) => [m[2 * i], parseInt(m[2 * i + 1], 10)]); assert.equal(right('b7-cu-plant-de1'), 'Phía ' + side[argmax(side.map((x) => x[1]))][0]);
  assert.equal(right('b7-cu-behaviour-de1'), only(rows('b7-cu-behaviour-de1', 2).slice(1).filter((r) => r[1] === '0'))[0]);
  const t = graph('b7-cu-behaviour-de2'); assert.deepEqual(t, [60, 45, 30, 20, 15]);
  const st = tags('b7-gr-define-de1', 'data-stage='); st.forEach((r) => near(r.width / 9, +r['data-stage'])); const [egg, larva, pupa] = st.map((r) => +r['data-stage']);
  const day = (30 - 3) + 1; assert.equal(day, Math.round((Date.UTC(2026, 4, 1) - Date.UTC(2026, 3, 3)) / 864e5)); assert.ok(day > egg + larva && day < egg + larva + pupa); assert.equal(right('b7-gr-define-de1'), 'Nhộng');
  const root = (k) => tags('b7-gr-meristem-de1', 'data-seg="' + k + '"').map((r) => r.width / 16); assert.deepEqual(root('a'), [2, 2, 2, 2]); assert.deepEqual(root('b'), [2, 2, 3, 9]); assert.equal(argmax(root('b')), 3);
  const h = graph('b7-gr-factors-de1'); assert.deepEqual(h, [20, 30, 35, 25]); assert.ok(h[3] < h[1] && h[3] !== h[2] && h[0] > 0);
});

test('sinh sản, cơ thể thống nhất: đọc hình rồi tính lại', () => {
  const [mum, ...kids] = rows('b7-rp-asexual-de1', 3).slice(1); assert.equal(right('b7-rp-asexual-de1'), 'Cây ' + only(kids.filter((r) => r[1] === mum[1] && r[2] === mum[2]))[0]);
  numeric('b7-rp-asexual-de2', 2 ** (12 / 3), [1 + 12 / 3, 2 ** 3, 12]);
  assert.equal(right('b7-rp-flower-de1'), 'Hoa ' + only(rows('b7-rp-flower-de1', 3).slice(1).filter((r) => r[2] === 'không'))[0]);
  numeric('b7-rp-flower-de2', 28 / 40 * 100, [(40 - 28) / 40 * 100, 28, 40 - 28]);
  const pond = graph('b7-rp-control-de1'); assert.deepEqual(pond, [12, 14, 18, 22, 26]); assert.equal(right('b7-rp-control-de1'), 'Tháng ' + (pond.findIndex((x) => x > 15) + 1));
  const hr = graph('b7-wb-organs-de1'); assert.deepEqual(hr, [80, 80, 140, 140, 100, 80]); const at = 2 * argmax(hr.slice(1).map((v, i) => v + hr[i])); assert.equal(right('b7-wb-organs-de1'), 'Từ phút ' + at + ' đến phút ' + (at + 2));
  const [rest, run] = rows('b7-wb-organs-de2', 3).slice(1).map((r) => r.slice(1).map(Number)); assert.equal(rest[0] * rest[1], 4200); assert.equal(run[0] * run[1], 12600);
  numeric('b7-wb-organs-de2', (run[0] * run[1]) / (rest[0] * rest[1]), [run[0] / rest[0], run[1] / rest[1], run[0] / rest[0] + run[1] / rest[1]]);
});

test('mọi câu dạng số đều được tính lại', () => {
  QS.filter((q) => q.kind === 'compute' && q.options.every((o) => /^−?\d[\d ,]*( ?(g|mL|kcal|giờ|phút|con|lần|%))$/.test(o.text.vi))).forEach((q) => assert.ok(seen.has(q.id), q.id));
  assert.ok(seen.size >= 10);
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
  assert.ok(n > 30);
});

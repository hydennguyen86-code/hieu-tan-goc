/* Luyện kĩ năng Toán 6 học kì 2 (drills/toan6-hoc-ki-2.js): 18 kĩ năng × 3 câu.
 * Kiểm khung, cân bằng đáp án, TÍNH LẠI mọi lựa chọn từ dữ kiện, đo hình từ toạ độ SVG. Việc nối vào js/, tools/ có test khác lo. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan6-hoc-ki-2.js', ...pathScripts()].forEach(env.run);
const SETS = KL.toan6HocKi2Drills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const LESSONS = ['m6-fractions', 'm6-fraction-ops', 'm6-decimals', 'm6-percent', 'm6-lines', 'm6-angles', 'm6-data', 'm6-chance'];
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const plain = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, msg, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${msg}: ${a} ≠ ${b}`);
/** Số trong một chuỗi: "−11/24", "1 4/5 lít" (hỗn số), "72 000 đồng" (nhóm nghìn), "0,45 giây", "3/8 m²". */
const vals = (s) => [...s.replace(/(\d) (?=\d{3}(\D|$))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-').matchAll(/(-?)(?:(\d+) (?=\d+\/))?(\d+(?:\.\d+)?)(?:\/(\d+))?/g)]
  .map((m) => (m[1] ? -1 : 1) * ((m[2] ? +m[2] : 0) + +m[3] / (m[4] ? +m[4] : 1)));
const val = (s) => vals(s)[0];
const right = (id) => byId[id].options.find((o) => o.correct).text;
const RAD = Math.PI / 180;

test('khung: mỗi kĩ năng của 8 bài có đúng 3 câu de1, de2, de3; mỗi bộ 8–15 câu; mã không trùng', () => {
  const skills = plain(KL.skillMap.toan6.filter((s) => LESSONS.includes(s.lesson)).map((s) => [s.id, s.lesson]));
  assert.deepEqual(plain(SETS.flatMap((s) => s.levels.map((l) => l.key))).sort(), skills.map((s) => s[0]).sort());
  assert.deepEqual([...new Set(skills.map((s) => s[1]))].sort(), [...LESSONS].sort());
  const old = new Set(Object.values(KL.lessons).flatMap((l) => KL.mastery.scoredQuestions(l).map((q) => q.id)));
  SETS.forEach((s) => {
    assert.match(s.id, /^toan6-[a-z-]+$/);
    assert.ok(s.title.vi && s.title.en && s.goal.vi && s.goal.en && !VI.test(s.title.en + s.goal.en));
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    assert.deepEqual(plain(s.questions.map((q) => q.id)), plain(s.levels.flatMap((l) => [1, 2, 3].map((i) => l.key + '-de' + i))));
    s.levels.forEach((l) => { assert.equal(l.count, 3); assert.ok(l.title.vi && l.title.en && !VI.test(l.title.en)); });
    assert.deepEqual(plain(s.reviews).sort(), [...new Set(s.questions.map((q) => q.review))].sort());
  });
  const lessonOf = Object.fromEntries(skills);
  QS.forEach((q) => { assert.equal(q.review, lessonOf[q.level], q.id); assert.ok(!old.has(q.id), q.id); });
  assert.equal(new Set(QS.map((q) => q.id)).size, QS.length);
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
});

test('mỗi câu: 4 lựa chọn khác nhau, một đáp án đúng, đủ song ngữ, số thập phân đúng kiểu, giọng phản hồi', () => {
  QS.forEach((q) => {
    assert.equal(q.type, 'mcq'); assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => {
      assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id);
      assert.equal(new Set(q.options.map((o) => o.feedback[l])).size, 4, q.id);
    });
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi), q.id + ' vi: ' + b.vi); assert.ok(!/\d,\d/.test(b.en), q.id + ' en: ' + b.en);
      assert.ok(!/câu trên|như trên|Con đã/.test(b.vi), q.id + ': ' + b.vi);
      assert.ok(!/\b(his|her|he|she)\b/i.test(b.en), q.id + ': ' + b.en);
    });
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$/, q.id);
    // phản hồi của lựa chọn sai không đọc ra đáp số
    const ans = q.options.find((o) => o.correct).text;
    q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.ok(ans[l].length < 3 || !o.feedback[l].includes(ans[l]), `${q.id} lộ đáp số: ${o.feedback[l]}`)));
  });
});

test('đáp án đúng rải đều 4 vị trí; dài nhất hoặc ngắn nhất duy nhất không quá 1/3 số câu, vi và en', () => {
  SETS.forEach((s) => {
    const pos = [0, 0, 0, 0];
    s.questions.forEach((q) => pos[q.options.findIndex((o) => o.correct)]++);
    assert.ok(Math.max(...pos) - Math.min(...pos) <= 1, s.id + ' ' + pos);
  });
  ['vi', 'en'].forEach((l) => [Math.max, Math.min].forEach((pick) => {
    const hits = QS.filter((q) => {
      const len = q.options.map((o) => o.text[l].length), c = q.options.findIndex((o) => o.correct), m = pick(...len);
      return len[c] === m && len.filter((x) => x === m).length === 1;
    }).map((q) => q.id);
    assert.ok(hits.length <= QS.length / 3, l + ' ' + pick.name + ': ' + hits.join(', '));
  }));
});

test('câu một đáp số: tính lại đáp số và lỗi sinh ra từng lựa chọn sai', () => {
  const swim = [48.3, 48.27, 48.05, 48.5], prices = [12800, 29500, 8700, 19900], sum = (a) => a.reduce((x, y) => x + y, 0);
  const k = (n) => Math.round(n / 1000) * 1000, floor = (n) => Math.floor(n / 1000) * 1000;
  const tally = [8, 11, 4, 7], rows = [3, 2.5, 4], trips = [25, 40, 15, 35], light = { green: 12, yellow: 2, red: 11 };
  const cards = [...'NHATRANG'], once = cards.filter((c) => cards.filter((d) => d === c).length === 1);
  const divs = [1, 2, 3, 4, 5, 6].filter((n) => 4 % n === 0);
  // id: [đáp số đúng, các giá trị sai theo lỗi, đúng thứ tự lựa chọn]
  const want = {
    'm6-fr-cmp-de1': [8 / 18, [8 / 10, (8 / 4) / (18 / 2), 10 / 18]],
    'm6-fr-mixed-de1': [9 / 5, [1 + 4 / 6, 2 + 1 / 5, 1 + 4 / 15]],
    'm6-fr-apply-de1': [9 * 5 / 60, [1 - 45 / 60, 50 / 60, 45 / 100]],
    'm6-fo-calc-de1': [1 / 6 - 5 / 8, [5 / 8 - 1 / 6, -(4 + 15) / 24, (1 - 5) / (6 - 8)]],
    'm6-fo-calc-de2': [9 / 10 * 5 / 12, [9 / 10 * 12 / 5, 2 * (9 / 10 + 5 / 12), (9 + 5) / (10 + 12)]],
    'm6-fo-problems-de1': [56 * 5 / 8, [56 * 3 / 8, 56 / 8, 56 - 5]],
    'm6-fo-problems-de2': [28 * 7 / 4, [28 * 4 / 7, 28 * 7 / 4 - 28, 28 * 7]],
    'm6-de-calc-de1': [-2.7 - 0.65, [-2.7 + 0.65, -(27 + 65) / 100, 2.7 + 0.65]],
    'm6-de-calc-de2': [Math.max(...swim) - Math.min(...swim), [swim[1] - swim[2], 10 * (48.5 - 48.05), swim[0] - swim[1]]],
    'm6-de-round-de2': [sum(prices.map(k)), [sum(prices), sum(prices.map(floor)), sum(prices.map(k)) - 1000]],
    'm6-pc-def-de1': [40 / 90, [90 / 40, 40 / 1.5, 40 / 150]],
    'm6-pc-def-de2': [9 / 25 * 100, [9, 16 / 25 * 100, 9 / 16 * 100]],
    'm6-pc-calc-de1': [140 * 15 / 100, [15, 140 - 15, 140 * 85 / 100]],
    'm6-pc-calc-de2': [63 * 100 / 35, [63 + 35, 180 - 63, 63 * 35 / 100]],
    'm6-pc-apply-de2': [350000 * 1.08, [350000 * 0.08, 350000 + 8000, 350000 * 0.92]],
    'm6-li-objects-de2': [4 * 3 / 2, [4, 3, 4 * 3]],
    'm6-li-segments-de1': [14 - 5.6, [14 + 5.6, 14 / 2, 14 - 2 * 5.6]],
    'm6-li-segments-de2': [3.2 - 3.2 / 4, [3.2 / 4, 3.2 / 2, 3.2 + 3.2 / 4]],
    'm6-an-kinds-de2': [3 * 360 / 8, [360 / 8, 2 * 360 / 8, 4 * 360 / 8]],
    'm6-an-measure-de1': [148 - 63, [148 + 63, 180 - 63, 148 / 2]],
    'm6-an-measure-de2': [110 - 30, [110, 110 + 30, 180 - 110]],
    'm6-da-collect-de2': [32 - sum(tally), [32 - sum(tally.map((n) => n - Math.floor(n / 5))), sum(tally), 32 - sum(tally.map((n) => Math.floor(n / 5) + n % 5))]],
    'm6-da-charts-de1': [8 * sum(rows), [8 * sum(rows.map(Math.floor)), 8 * sum(rows.map(Math.ceil)), 8 * 9 + 1]],
    'm6-da-charts-de2': [Math.max(...trips) - Math.min(...trips), [40 - 10, 40 - 20, 40 - 35]],
    'm6-ch-outcomes-de1': [new Set(cards).size, [cards.length, once.length, 1]],
    'm6-ch-outcomes-de2': [divs.length, [4, divs.length - 1, 1]],
    'm6-ch-experimental-de1': [light.red / 25, [11 / 100, 14 / 25, light.green / 25]],
    'm6-ch-experimental-de2': [60 * 0.35, [35, 60 - 60 * 0.35, 60 - 35]]
  };
  for (const [id, [ok, bad]] of Object.entries(want)) {
    const opts = byId[id].options;
    ['vi', 'en'].forEach((l) => {
      near(val(opts.find((o) => o.correct).text[l]), ok, id);
      opts.filter((o) => !o.correct).forEach((o, i) => { near(val(o.text[l]), bad[i], id + ' lựa chọn sai ' + i); assert.ok(Math.abs(bad[i] - ok) > 1e-6, id); });
    });
  }
  assert.equal(light.green + light.yellow + light.red, 25);
  assert.deepEqual(plain(byId['m6-an-kinds-de2'].options.map((o) => o.text.vi.split(', ')[1])), ['góc nhọn', 'góc vuông', 'góc bẹt', 'góc tù']);
  { const o = byId['m6-pc-apply-de1'].options.map((x) => val(x.text.vi)); near(o[0], 36 / 240 * 100, 'giảm'); near(o[1], 204 / 240 * 100, 'giá mới so với giá cũ'); near(o[2], 240 - 204, 'nghìn đồng'); near(o[3], 36 / 204 * 100, 'chia cho giá mới', 0.05); assert.ok(byId['m6-pc-apply-de1'].options[0].correct); }
  // dữ kiện nằm đúng trong đề (dữ kiện chỉ có trong hình được kiểm ở phần hình)
  const has = (id, ...ns) => ['vi', 'en'].forEach((l) => { const v = vals(byId[id].prompt[l]); ns.forEach((n) => assert.ok(v.some((x) => Math.abs(x - n) < 1e-9), id + ' thiếu ' + n + ': ' + v)); });
  has('m6-fo-calc-de1', 1 / 6, 5 / 8); has('m6-fo-problems-de1', 56, 5 / 8); has('m6-fo-problems-de2', 28, 4 / 7); has('m6-de-calc-de1', -2.7, 0.65); has('m6-pc-def-de1', 40, 1.5); has('m6-pc-calc-de1', 140, 15); has('m6-pc-calc-de2', 63, 35);
  has('m6-pc-apply-de2', 350000, 8); has('m6-li-segments-de2', 3.2); has('m6-an-kinds-de2', 8, 3); has('m6-an-measure-de1', 148); has('m6-an-measure-de2', 30, 10); has('m6-da-collect-de2', 32); has('m6-ch-outcomes-de2', 4); has('m6-ch-experimental-de2', 60, 0.35);
});

test('phân số: thử từng lựa chọn bằng số', () => {
  const pipe = { A: -3 / 5, B: -7 / 10, C: -2 / 3 }, order = Object.keys(pipe).sort((a, b) => pipe[a] - pipe[b]).join(', ');
  byId['m6-fr-cmp-de2'].options.forEach((o) => { assert.equal(o.text.vi === order, !!o.correct); assert.equal(o.text.en, o.text.vi); });
  ['−3/5', '−7/10', '−2/3'].forEach((t) => assert.ok(byId['m6-fr-cmp-de2'].prompt.vi.includes(t) && byId['m6-fr-cmp-de2'].prompt.en.includes(t)));
  assert.ok(5 / 9 < 4 / 7); near(35 / 63, 5 / 9, 'quy đồng'); near(36 / 63, 4 / 7, 'quy đồng'); assert.match(right('m6-fr-cmp-de3').vi, /sai, vì 5\/9 = 35\/63 còn 4\/7 = 36\/63/);
  near(24 / -42 * 7, -4, 'vạch thứ 4 bên trái'); assert.equal(right('m6-fr-mixed-de2').vi, 'Vạch thứ 4 bên trái số 0'); assert.equal(right('m6-fr-mixed-de2').en, 'The 4th mark left of 0');
  near(3 + 11 / 6, 29 / 6, '3 11/6 đúng giá trị'); near(4 + 5 / 6, 29 / 6, '4 5/6'); assert.ok(11 / 6 > 1); assert.equal(29 % 6, 5); assert.match(right('m6-fr-mixed-de3').vi, /lớn hơn 1/);
  assert.ok(5 / 8 > 3 / 5 && 5 / 3 > 8 / 5 && 3 / 5 > 1 / 2); near(5 / 8 - 3 / 5, 1 / 40, 'hơn nhau'); assert.match(right('m6-fr-apply-de2').vi, /^Nhóm 2, vì 5\/8 > 3\/5/);
  assert.ok(5 / 6 > 4 / 5); assert.match(right('m6-fr-apply-de3').vi, /^Chưa biết/);
  near(7 / 10 - (2 / 5 - 3 / 10), 3 / 5, 'Hiếu'); near(7 / 10 - 2 / 5 - 3 / 10, 0, 'dòng 1 của Hiếu'); assert.match(right('m6-fo-calc-de3').vi, /^Bước 1/);
  near(36 / (3 / 4), 48, '36 : 3/4'); assert.deepEqual([36 * 3 / 4, 36 * 4, 36 / 4].map((x) => x === 48), [false, false, false]); assert.match(right('m6-fo-problems-de3').vi, /^Đã xếp 36 ghế, bằng 3\/4/);
});

test('số thập phân, phần trăm: thử từng lựa chọn', () => {
  const tenth = (x) => Math.round(x * 10 + 1e-9) / 10;
  near(4.8 / 0.16, 30, 'số đoạn dây'); assert.match(right('m6-de-calc-de3').vi, /nhân hai số với hai số khác nhau/);
  ['vi', 'en'].forEach((l) => byId['m6-de-round-de1'].options.forEach((o) => assert.equal(tenth(val(o.text[l])) === 5.3, !!o.correct, o.text[l])));
  near(tenth(Math.round(5.249 * 100) / 100), 5.3, 'bẫy làm tròn hai lần');
  assert.equal(tenth(2.54), 2.5); assert.equal(tenth(2.48), 2.5); assert.equal(tenth(2.53), 2.5); assert.equal(tenth(2.56), 2.6); assert.match(right('m6-de-round-de3').vi, /2,54/);
  const run = { 'Hà': 0.45, 'Mi': 0.42, 'Tú': 11 / 25, 'Vy': 3 / 8 }, far = Object.keys(run).sort((a, b) => run[b] - run[a])[0]; assert.equal(right('m6-pc-def-de3').vi, 'Bạn ' + far);
  near(75 * 0.4, 40 * 0.75, 'hai số bằng nhau'); near(75 * 0.4, 30, '30'); assert.match(right('m6-pc-calc-de3').vi, /bằng nhau/);
  assert.ok(200000 * 0.8 < 250000 * 0.7 && 200000 * 0.8 > 200000 * 0.7, 'thiếu giá niêm yết thì kết luận có thể theo cả hai chiều'); assert.match(right('m6-pc-apply-de3').vi, /^Chưa biết/);
});

test('hình học, dữ liệu, xác suất: kiểm lí lẽ bằng số', () => {
  byId['m6-li-segments-de3'].options.forEach((o, i) => { const [a, b, c] = [[5, 5, 8], [3, 6, 9], [4, 4, 8], [8, 4, 4]][i]; assert.equal(a === b && a + b === c, !!o.correct, o.text.vi); assert.equal(val(o.text.vi), i + 1); });
  assert.equal(62 + 118, 180); assert.match(right('m6-an-measure-de3').vi, /vòng số ngược/); assert.match(right('m6-an-kinds-de3').vi, /góc bẹt 180° không phải góc tù/);
  const c = { '6A': [12, 16], '6B': [18, 14], '6C': [14, 10] }, tot = (x) => c[x][0] + c[x][1], sumBy = (i) => Object.values(c).reduce((s, v) => s + v[i], 0);
  assert.deepEqual(plain(byId['m6-da-charts-de3'].options.map((o) => !!o.correct)), [tot('6B') > tot('6A') && tot('6B') > tot('6C'), Object.values(c).every(([a, b]) => a > b), sumBy(1) === 44, tot('6A') - tot('6C') === 2]);
  assert.equal(sumBy(0), 44); assert.equal(sumBy(1), 40);
  assert.equal(right('m6-da-collect-de1').vi, 'Số giờ ngủ mỗi đêm của từng bạn'); assert.match(right('m6-da-collect-de3').vi, /sổ xem lại số đo của tuần 3/);
  assert.equal(right('m6-ch-outcomes-de3').vi, 'Bút xanh hoặc bút đỏ'); assert.match(right('m6-ch-experimental-de3').vi, /^Chưa tính được, vì thiếu tổng số lần quay/);
});

/* ---------- hình ---------- */
const figs = QS.filter((q) => q.figure);
const all = (s, re) => [...s.matchAll(re)].map((m) => m.slice(1));
const pairs = (p) => p.split(' ').map((x) => x.split(',').map(Number));
const svgOf = (id) => byId[id].figure.svg;
const polys = (id) => all(svgOf(id), /<polygon points="([^"]+)"/g).map(([p]) => pairs(p));
const curves = (id) => all(svgOf(id), /<polyline points="([^"]+)"/g).map(([p]) => pairs(p));
const lines = (s, cls) => all(s, /<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"( class="(\w+)")?/g).filter((a) => (cls ? a[5] === cls : a[5] !== 'grid')).map((a) => a.slice(0, 4).map(Number));
const circles = (s) => all(s, /<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)"/g).map((a) => a.map(Number));
const texts = (s) => all(s, /<text x="([\d.-]+)" y="([\d.-]+)" text-anchor="(\w+)" font-size="(\d+)" font-weight="700" fill="[^"]*"( class="[^"]*")?>([^<]+)</g).map(([x, y, a, z, c, t]) => {
  const w = [...t].reduce((n, ch) => n + (/[ .,;1I]/.test(ch) ? 0.45 : /[mM%]/.test(ch) ? 0.92 : /[A-Z]/.test(ch) ? 0.75 : 0.58), 0) * z, l = a === 'end' ? x - w : a === 'middle' ? x - w / 2 : +x;
  return { t, c: c || '', l, r: l + w, top: y - 0.75 * z, bottom: +y, size: +z, x: +x, y: +y };
});
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const angle = (V, P, Q) => { const d = Math.abs(Math.atan2(P[1] - V[1], P[0] - V[0]) - Math.atan2(Q[1] - V[1], Q[0] - V[0])) / RAD; return d > 180 ? 360 - d : d; };
const ratio = (px, real, msg) => { const u = px[0] / real[0]; px.forEach((p, i) => near(p / u, real[i], msg, 0.02 * Math.max(1, real[i] / 5))); };
const onRing = (P, [x, y, r], msg) => near(dist(P, [x, y]), r, msg, 0.1);

test('hình: đủ 1/3 số câu, khung 400, chữ ≥ 20, không tràn, chữ không đè chữ hay nét; chữ và alt song ngữ', () => {
  assert.ok(figs.length >= QS.length / 3, 'số hình ' + figs.length);
  figs.forEach((q) => {
    const s = q.figure.svg, h = +s.match(/^<svg viewBox="0 0 400 (\d+)"/)[1];
    assert.ok(!/NaN|undefined|<script|\son\w+=|<image|href=/.test(s), q.id);
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    const T = texts(s), segs = lines(s);
    assert.equal(T.length, (s.match(/<text/g) || []).length, q.id);
    T.forEach((t) => { if (VI.test(t.t)) assert.match(t.c, /"vi"/, q.id + ' thiếu bản en: ' + t.t); });
    assert.equal((s.match(/class="vi"/g) || []).length, (s.match(/class="en en-swap"/g) || []).length, q.id);
    polys(q.id).forEach((p) => p.forEach((P, i) => segs.push([...P, ...p[(i + 1) % p.length]])));
    curves(q.id).forEach((p) => p.slice(1).forEach((P, i) => segs.push([...p[i], ...P])));
    circles(s).filter((c) => c[2] > 10).forEach(([x, y, r]) => { for (let a = 0; a < 360; a += 2) segs.push([x + r * Math.cos(a * RAD), y - r * Math.sin(a * RAD), x + r * Math.cos((a + 2) * RAD), y - r * Math.sin((a + 2) * RAD)]); });
    T.forEach((a, i) => {
      assert.ok(a.size >= 20 && a.l >= 0 && a.r <= 400 && a.top >= 0 && a.bottom <= h - 4, `${q.id} chữ tràn: ${a.t} ${a.l}–${a.r}`);
      T.slice(i + 1).filter((b) => !(/vi/.test(a.c) && /en/.test(b.c))).forEach((b) => assert.ok(a.r <= b.l || b.r <= a.l || a.bottom <= b.top || b.bottom <= a.top, `${q.id}: "${a.t}" đè "${b.t}"`));
      segs.forEach(([x1, y1, x2, y2]) => {
        for (let k = 0; k <= 200; k++) {
          const x = x1 + (x2 - x1) * k / 200, y = y1 + (y2 - y1) * k / 200;
          assert.ok(!(x > a.l && x < a.r && y > a.top && y < a.bottom), `${q.id}: nét đè chữ "${a.t}" tại ${x.toFixed(0)},${y.toFixed(0)}`);
        }
      });
    });
    segs.forEach(([x1, y1, x2, y2]) => assert.ok(Math.min(x1, x2) >= 2 && Math.max(x1, x2) <= 398 && Math.min(y1, y2) >= 2 && Math.max(y1, y2) <= h - 2, q.id + ' nét tràn'));
  });
});

test('hình số học: đếm và đo lại từ toạ độ SVG', () => {
  { const s = svgOf('m6-fr-cmp-de1'); assert.equal(polys('m6-fr-cmp-de1').length, 18); assert.equal((s.match(/<polygon[^>]*fill="#2563eb"/g) || []).length, 8); polys('m6-fr-cmp-de1').forEach((p) => { near(dist(p[0], p[1]), 50, 'ô vuông'); near(dist(p[1], p[2]), 50, 'ô vuông'); }); }
  { const s = svgOf('m6-fr-mixed-de1'), T = lines(s, 'tick').sort((a, b) => b[1] - a[1]), [w] = polys('m6-fr-mixed-de1'); assert.equal(T.length, 16); T.slice(1).forEach((t, i) => near(T[i][1] - t[1], 14, 'khoảng đều'));
    near((T[0][1] - w[0][1]) / 14 / 5, 1.8, 'mực nước'); [0, 1, 2, 3].forEach((n) => { near(texts(s).find((t) => t.t === String(n)).y - 7, T[5 * n][1], 'vạch ' + n); assert.ok(T[5 * n][2] - T[5 * n][0] > 30); }); }
  { const s = svgOf('m6-fr-mixed-de2'), T = lines(s, 'tick').map((t) => t[0]), L = (t) => texts(s).find((x) => x.t === t).x; assert.equal(T.length, 15); T.slice(1).forEach((x, i) => near(x - T[i], 24, 'khoảng')); assert.deepEqual([L('−1'), L('0'), L('1')], [T[0], T[7], T[14]]); }
  { const s = svgOf('m6-fr-apply-de1'), C = circles(s)[0], m = s.match(/<path d="M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) A(\d+) \d+ 0 1 0 ([\d.]+) ([\d.]+) Z"/).slice(1).map(Number), O = [m[0], m[1]], at = (n) => { const t = texts(s).find((x) => x.t === String(n)); return [t.x, t.y - 7]; };
    near(angle(O, [m[2], m[3]], [m[5], m[6]]), 90, 'phần không tô là 90°', 0.05); for (let n = 1; n < 12; n++) near(angle(O, at(n), at(n + 1)), 30, 'mặt số', 0.05);
    near(angle(O, at(10), [m[2], m[3]]), 0, 'mép ở số 10', 0.05); near(angle(O, at(1), [m[5], m[6]]), 0, 'mép ở số 1', 0.05); near(at(12)[0], O[0], 'số 12 ở trên'); assert.ok(at(3)[0] > O[0]); texts(s).forEach((t) => assert.ok(dist([Math.min(Math.max(O[0], t.l), t.r), Math.min(Math.max(O[1], t.top), t.bottom)], O) > m[4] && Math.max(...[[t.l, t.top], [t.r, t.top], [t.l, t.bottom], [t.r, t.bottom]].map((P) => dist(P, O))) < C[2], 'số ' + t.t + ' không chạm phần tô, viền')); }
  { const [p] = polys('m6-fo-calc-de2'); ratio([dist(p[0], p[1]), dist(p[1], p[2])], [9 / 10, 5 / 12], 'tấm gỗ'); }
  { const s = svgOf('m6-fo-problems-de2'), p = polys('m6-fo-problems-de2'), sp = lines(s, 'span'); assert.equal(p.length, 7); assert.equal((s.match(/<polygon[^>]*fill="#fde68a"/g) || []).length, 4); p.forEach((x) => near(dist(x[0], x[1]), 48, 'phần bằng nhau')); near(sp[0][2] - sp[0][0], 4 * 48, '28 hạt'); near(sp[1][2] - sp[1][0], 7 * 48, 'cả vòng'); }
  { const s = svgOf('m6-pc-def-de2'); assert.equal(polys('m6-pc-def-de2').length, 25); assert.equal(circles(s).length, 9); const rows = [0, 0, 0, 0, 0]; circles(s).forEach((c) => rows[(c[1] - 30) / 40]++); assert.deepEqual(rows, [3, 2, 2, 1, 1]); }
  { const [all1, part] = polys('m6-pc-calc-de2'), sp = lines(svgOf('m6-pc-calc-de2'), 'span'); near(dist(part[0], part[1]) / dist(all1[0], all1[1]), 0.35, '35%'); near(sp[0][2], part[1][0], 'vạch 63 kg'); near(sp[1][2] - sp[1][0], dist(all1[0], all1[1]), 'vạch cả kho'); }
});

test('hình hình học: đo lại từ toạ độ SVG', () => {
  { const s = svgOf('m6-li-objects-de1'), P = circles(s).map((c) => c.slice(0, 2)), n = texts(s).map((t) => t.t), g = Object.fromEntries(n.map((k, i) => [k, P[i]])), flat = (a, b, c) => { const x = angle(g[b], g[a], g[c]); return Math.min(x, 180 - x) < 0.1; };
    byId['m6-li-objects-de1'].options.forEach((o) => assert.equal(flat(...o.text.vi.split(', ')), !!o.correct, o.text.vi)); assert.ok(flat('C', 'K', 'D')); texts(s).forEach((t, i) => assert.ok(dist([t.x, t.y - 7], P[i]) < 36, 'nhãn ' + t.t)); }
  { const P = circles(svgOf('m6-li-objects-de2')).map((c) => c.slice(0, 2)); assert.equal(P.length, 4); P.forEach((a, i) => P.forEach((b, j) => P.forEach((c, k) => { if (i < j && j < k) [angle(a, b, c), angle(b, a, c), angle(c, a, b)].forEach((x) => assert.ok(x > 10 && x < 170, 'không thẳng hàng')); }))); }
  { const [a, b] = lines(svgOf('m6-li-objects-de3')), gapL = b[1] - a[1], gapR = b[3] - a[3]; assert.ok(gapL > 100 && gapR > 20 && gapR < gapL / 2, 'gần nhau dần về bên phải, chưa gặp nhau trong hình'); }
  { const s = svgOf('m6-li-segments-de1'), [g] = lines(s, 'seg'), P = circles(s).map((c) => c[0]), sp = lines(s, 'span'), u = (g[2] - g[0]) / 14; near((P[2] - P[1]) / u, 5.6, 'MB', 0.01); assert.deepEqual([P[0], P[2]], [g[0], g[2]]); near(sp[2][2] - sp[2][0], 5.6 * u, 'vạch MB', 0.02); near(sp[1][2] - sp[1][0], 8.4 * u, 'vạch AM', 0.02); near(sp[0][2] - sp[0][0], 14 * u, 'vạch AB'); }
  { const [[A, B, C, D]] = polys('m6-an-kinds-de1'), g = [angle(A, B, D), angle(B, A, C), angle(C, B, D), angle(D, C, A)]; [90, 125, 80, 65].forEach((x, i) => near(g[i], x, 'góc ' + 'ABCD'[i], 0.05)); byId['m6-an-kinds-de1'].options.forEach((o, i) => { assert.equal(o.text.vi, 'Đỉnh ' + 'ABCD'[i]); assert.equal(g[i] > 91, !!o.correct); }); }
  { const s = svgOf('m6-an-kinds-de2'), L = lines(s, 'cut'), C = circles(s)[0]; assert.equal(L.length, 8); L.forEach((l, i) => { const n = L[(i + 1) % 8]; onRing([l[2], l[3]], C, 'mép bánh'); near(angle(C, [l[2], l[3]], [n[2], n[3]]), 45, 'miếng', 0.05); }); const m = s.match(/<path d="M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) A\d+ \d+ 0 0 0 ([\d.]+) ([\d.]+) Z"/).slice(1).map(Number); near(angle([m[0], m[1]], [m[2], m[3]], [m[4], m[5]]), 135, 'phần tô', 0.05); }
  { const [x, z, y] = lines(svgOf('m6-an-measure-de1'), 'ray').map((l) => [l.slice(0, 2), l.slice(2)]); near(angle(x[0], x[1], z[1]), 63, 'xOz', 0.05); near(angle(x[0], x[1], y[1]), 148, 'xOy', 0.05); near(angle(x[0], z[1], y[1]), 85, 'zOy', 0.05); }
  { const s = svgOf('m6-an-measure-de2'), [x, y] = lines(s, 'ray').map((l) => [l.slice(0, 2), l.slice(2)]), O = x[0], T = lines(s, 'tick'), E = [O[0] + 100, O[1]]; assert.deepEqual(O, y[0]); near(angle(O, E, x[1]), 30, 'Ox', 0.05); near(angle(O, E, y[1]), 110, 'Oy', 0.05); near(angle(O, x[1], y[1]), 80, 'xOy', 0.05); assert.equal(T.length, 19); T.forEach((t, i) => near(angle(O, E, [t[2], t[3]]), 10 * i, 'vạch', 0.05));
    texts(s).filter((t) => /\d/.test(t.t)).forEach((t) => near(angle(O, E, [t.x, t.y - 7]), +t.t, 'số ' + t.t, 0.05)); }
});

test('hình thống kê: đếm vạch, đếm hình, đo cột', () => {
  { const L = lines(svgOf('m6-da-collect-de2'), 'tally'), n = [0, 0, 0, 0], slant = [0, 0, 0, 0]; L.forEach((l) => { const r = Math.floor((Math.min(l[1], l[3]) - 8) / 44); n[r]++; if (l[0] !== l[2]) slant[r]++; }); assert.deepEqual(n, [8, 11, 4, 7]); assert.deepEqual(slant, [1, 2, 0, 1]); }
  { const s = svgOf('m6-da-charts-de1'), full = [0, 0, 0], half = [0, 0, 0]; const row = (y) => (y - 30) / 44; circles(s).filter((c) => c[1] < 150).forEach((c) => full[row(c[1])]++); all(s, /<path d="M(\d+) (\d+) A15 15/g).forEach(([, y]) => half[row(+y + 15)]++); assert.deepEqual(full, [3, 2, 4]); assert.deepEqual(half, [0, 1, 0]); assert.equal((s.match(/class="key"/g) || []).length, 1); }
  const bars = (id, u) => polys(id).map((p) => (p[2][1] - p[1][1]) / u), scale = (id, step, max) => { const T = texts(svgOf(id)).filter((t) => t.t !== '' && t.x < 60 && /^\d+$/.test(t.t)), y = Object.fromEntries(T.map((t) => [t.t, t.y])); for (let v = 0; v <= max; v += step) assert.ok(String(v) in y); return (y[0] - y[max]) / max; };
  assert.deepEqual(bars('m6-da-charts-de2', scale('m6-da-charts-de2', 10, 40)), [25, 40, 15, 35]);
  assert.deepEqual(bars('m6-da-charts-de3', scale('m6-da-charts-de3', 4, 20)), [12, 16, 18, 14, 14, 10]);
  { const s = svgOf('m6-da-charts-de3'), c = all(s, /<polygon[^>]*fill="([^"]+)"/g).flat(), k = all(s, /<rect[^>]*fill="([^"]+)"/g).flat(); assert.deepEqual(c, [k[0], k[1], k[0], k[1], k[0], k[1]]); assert.ok(s.indexOf('Nam') < s.indexOf('Nữ')); }
  assert.equal(texts(svgOf('m6-ch-outcomes-de1')).map((t) => t.t).join(''), 'NHATRANG');
  { const w = all(svgOf('m6-ch-experimental-de3'), /<path d="M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) A\d+ \d+ 0 0 0 ([\d.]+) ([\d.]+) Z"/g).map((m) => m.map(Number)); assert.equal(w.length, 4); w.forEach((m) => near(angle([m[0], m[1]], [m[2], m[3]], [m[4], m[5]]), 90, 'phần đĩa', 0.05)); }
});

test('hình ghi đủ dữ kiện, không ghi đáp số', () => {
  const show = {
    'm6-fr-cmp-de1': [], 'm6-fr-mixed-de1': ['0', '1', '2', '3'], 'm6-fr-mixed-de2': ['−1', '0', '1'], 'm6-fr-apply-de1': ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
    'm6-fo-calc-de2': ['9/10 m', '5/12 m'], 'm6-fo-calc-de3': ['7/10 − (2/5 − 3/10)', 'Bước 1', 'Bước 2', 'Bước 3', '= 7/10 − 2/5 − 3/10', '= 7/10 − 4/10 − 3/10', '= 0'], 'm6-fo-problems-de2': ['28 hạt', '?'],
    'm6-de-calc-de2': ['48,3', '48,27', '48,05', '48,5'], 'm6-de-round-de2': ['12 800', '29 500', '8 700', '19 900'], 'm6-pc-def-de2': [], 'm6-pc-def-de3': ['0,45', '42%', '11/25', '3/8'], 'm6-pc-calc-de2': ['63 kg', '35%', '?'], 'm6-pc-apply-de1': ['240 000 đồng', '204 000 đồng'],
    'm6-li-objects-de1': [], 'm6-li-objects-de2': [], 'm6-li-objects-de3': [], 'm6-li-segments-de1': ['14 cm', '5,6 cm', '?'], 'm6-li-segments-de3': ['Trường hợp 1', '5', '5', '8', 'Trường hợp 2', '3', '6', '9', 'Trường hợp 3', '4', '4', '8', 'Trường hợp 4', '8', '4', '4'],
    'm6-an-kinds-de1': [], 'm6-an-kinds-de2': [], 'm6-an-measure-de1': ['63°', '?'], 'm6-an-measure-de2': ['0', '30', '60', '90', '120', '150', '180'],
    'm6-da-collect-de2': [], 'm6-da-collect-de3': ['1', '4,5', '2', '8', '3', '115', '4', '15,5'], 'm6-da-charts-de1': ['Tổ 1', 'Tổ 2', 'Tổ 3', '= 8 cây'], 'm6-da-charts-de2': ['0', '10', '20', '30', '40', '1', '2', '3', '4'], 'm6-da-charts-de3': ['0', '4', '8', '12', '16', '20', '6A', '6B', '6C'],
    'm6-ch-outcomes-de1': [], 'm6-ch-experimental-de1': ['12', '2', '11'], 'm6-ch-experimental-de3': []
  };
  assert.deepEqual(plain(figs.map((q) => q.id)).sort(), Object.keys(show).sort());
  for (const [id, ls] of Object.entries(show)) assert.deepEqual(texts(svgOf(id)).filter((t) => !/en-swap/.test(t.c)).map((t) => t.t).filter((t) => /\d|\?/.test(t)).sort(), [...ls].sort(), id);
  // bản en trong hình khớp số với bản vi
  figs.forEach((q) => { const T = texts(q.figure.svg), v = T.filter((t) => /"vi"/.test(t.c)), e = T.filter((t) => /en-swap/.test(t.c)); v.forEach((t, i) => assert.equal(t.t.replace(/[^\d,]/g, '').replace(',', '.'), e[i].t.replace(/[^\d.]/g, ''), q.id + ' ' + t.t)); });
  const leak = { 'm6-fr-cmp-de1': /4\/9|\b8\b|18/, 'm6-fr-mixed-de1': /4\/5|1[,.]8/, 'm6-fr-mixed-de2': /4|trái|left/, 'm6-fr-apply-de1': /3\/4|45/, 'm6-fo-calc-de2': /3\/8/, 'm6-fo-calc-de3': /sai|wrong|3\/5/, 'm6-fo-problems-de2': /49|21/, 'm6-de-calc-de2': /0[,.]45|nhất|fastest/, 'm6-de-round-de2': /72/, 'm6-pc-def-de2': /36|25|\b9\b/, 'm6-pc-def-de3': /nhất|farthest/, 'm6-pc-calc-de2': /180/, 'm6-pc-apply-de1': /15|36/,
    'm6-li-objects-de1': /thẳng hàng|collinear/, 'm6-li-objects-de2': /\b6\b/, 'm6-li-objects-de3': /cắt|cross|song song|parallel/, 'm6-li-segments-de1': /8[,.]4/, 'm6-li-segments-de3': /trung điểm|midpoint/, 'm6-an-kinds-de1': /tù|obtuse|125/, 'm6-an-kinds-de2': /135|tù|obtuse/, 'm6-an-measure-de1': /85/, 'm6-an-measure-de2': /80°|110/, 'm6-da-collect-de2': /\b(8|11|7|30|32)\b/, 'm6-da-collect-de3': /sai|wrong/, 'm6-da-charts-de1': /76/, 'm6-da-charts-de2': /25|15|35/, 'm6-da-charts-de3': /32|28|nhất|most/, 'm6-ch-outcomes-de1': /\b6\b|sáu|six/i, 'm6-ch-experimental-de1': /0[,.]44|25/, 'm6-ch-experimental-de3': /0[,.]25/ };
  assert.deepEqual(Object.keys(leak).sort(), Object.keys(show).sort());
  for (const [id, re] of Object.entries(leak)) ['vi', 'en'].forEach((l) => assert.ok(!re.test(byId[id].figure.alt[l]), id + ' alt ' + l));
});

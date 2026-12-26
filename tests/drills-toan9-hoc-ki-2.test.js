/* Luyện kĩ năng Toán 9 học kì 2 (drills/toan9-hoc-ki-2.js): 24 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án, TÍNH LẠI mọi lựa chọn từ dữ kiện, đo hình từ toạ độ SVG. Việc nối vào js/, tools/ có test khác lo. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan9-hoc-ki-2.js', ...pathScripts()].forEach(env.run);
const SETS = KL.toan9HocKi2Drills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const LESSONS = ['m9-parabola', 'm9-quadratic', 'm9-vieta', 'm9-quadratic-problems', 'm9-frequency', 'm9-sample-space', 'm9-inscribed-angles', 'm9-circum-incircle', 'm9-cyclic-quad', 'm9-regular-polygons', 'm9-cylinder-cone', 'm9-sphere'];
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const plain = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, msg, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${msg}: ${a} ≠ ${b}`);
/** Giá trị các số trong lựa chọn: "−9,5", "11/8", "√69 cm", "20√2 m", "180π dm³" (tính theo π). */
const vals = (s) => [...s.replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-').matchAll(/(-?)(\d+(?:\.\d+)?)?(√\d+)?(?:\/(\d+))?/g)].filter((m) => m[2] || m[3])
  .map((m) => (m[1] ? -1 : 1) * (m[2] ? +m[2] : 1) * (m[3] ? Math.sqrt(+m[3].slice(1)) : 1) / (m[4] ? +m[4] : 1));
const val = (s) => vals(s)[0];
const right = (id) => byId[id].options.find((o) => o.correct).text;
const roots = (a, b, c) => { const d = b * b - 4 * a * c; assert.ok(d >= 0); return [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)].sort((x, y) => x - y); };
const range = (n) => Array.from({ length: n }, (_, i) => i + 1);
const RAD = Math.PI / 180;

test('khung: mỗi kĩ năng của 12 bài có đúng 2 câu de1, de2; mỗi bộ 8–15 câu; mã không trùng', () => {
  const skills = plain(KL.skillMap.toan9.filter((s) => LESSONS.includes(s.lesson)).map((s) => [s.id, s.lesson]));
  assert.deepEqual(plain(SETS.flatMap((s) => s.levels.map((l) => l.key))).sort(), skills.map((s) => s[0]).sort());
  assert.deepEqual([...new Set(skills.map((s) => s[1]))].sort(), [...LESSONS].sort());
  const old = new Set(Object.values(KL.lessons).flatMap((l) => KL.mastery.scoredQuestions(l).map((q) => q.id)));
  SETS.forEach((s) => {
    assert.match(s.id, /^toan9-[a-z-]+$/);
    assert.ok(s.title.vi && s.title.en && s.goal.vi && s.goal.en && !VI.test(s.title.en + s.goal.en));
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    assert.deepEqual(plain(s.questions.map((q) => q.id)), plain(s.levels.flatMap((l) => [l.key + '-de1', l.key + '-de2'])));
    s.levels.forEach((l) => { assert.equal(l.count, 2); assert.ok(l.title.vi && l.title.en && !VI.test(l.title.en)); });
    assert.deepEqual(plain(s.reviews).sort(), [...new Set(s.questions.map((q) => q.review))].sort());
  });
  const lessonOf = Object.fromEntries(skills);
  QS.forEach((q) => { assert.equal(q.review, lessonOf[q.level], q.id); assert.ok(q.id.startsWith(q.level + '-de')); assert.ok(!old.has(q.id), q.id); });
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
      assert.ok(!/\d\.\d/.test(b.vi), q.id + ' vi: ' + b.vi); assert.ok(!/\d,\d(?!\d\d)/.test(b.en), q.id + ' en: ' + b.en);
      assert.ok(!/câu trên|như trên|Con đã/.test(b.vi), q.id + ': ' + b.vi);
    });
    assert.ok(q.prompt.vi.trim().endsWith('?') || /\?$/.test(q.prompt.vi.trim()), q.id + ' đề kết thúc bằng dấu hỏi');
    // phản hồi của lựa chọn sai không đọc ra đáp số
    const ans = q.options.find((o) => o.correct).text;
    q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.ok(ans[l].length < 3 || !o.feedback[l].includes(ans[l]), `${q.id} lộ đáp số: ${o.feedback[l]}`)));
  });
});

test('đáp án đúng rải đều 4 vị trí; dài nhất hoặc ngắn nhất duy nhất không quá 1/3 số câu, vi và en', () => {
  SETS.forEach((s) => {
    const pos = [0, 0, 0, 0];
    s.questions.forEach((q) => pos[q.options.findIndex((o) => o.correct)]++);
    pos.forEach((n) => assert.equal(n, s.questions.length / 4, s.id + ' ' + pos));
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
  const a1 = 14 / (-2) ** 2, a2 = 1.2 / 2 ** 2, k = Math.sqrt(10.8 / 1.2);
  const fly = roots(-0.1, 0.8, 2);                                  // hai lúc bóng ở mặt đất
  const S = 11 / 2, vyAge = roots(1, -14, 10 * 4 - 16);
  const divs = range(10).filter((n) => 10 % n === 0);
  const D = [2, 4, 5, 7], drawn = D.flatMap((x) => D.filter((y) => y !== x).map((y) => 10 * x + y)), withBack = D.flatMap((x) => D.map((y) => 10 * x + y));
  const m3 = (list) => list.filter((n) => n % 3 === 0).length;
  assert.equal(drawn.length, 12); assert.equal(m3(drawn), 8);
  const arc = [2, 3, 4].map((p) => 360 * p / 9);                    // cung AB, BC, CA
  const ball = 4 / 3 * 6 ** 3, base = 12 ** 2;
  // id: [đáp số đúng, các giá trị sai theo lỗi, đúng thứ tự lựa chọn]
  const want = {
    'm9-pb-values-de1': [a1 * 4 ** 2, [14 * (4 / -2), 14 * 2, (a1 * 4) ** 2]],
    'm9-pb-values-de2': [Math.sqrt(10.8 / a2), [2 * 10.8 / 1.2, 10.8 / a2, k]],
    'm9-qd-apply-de2': [fly[1], [0.8 / 0.1, 0.8 / 0.2, fly[1] - fly[0]]],
    'm9-vt-sumprod-de1': [S - 4, [11 - 4, -S - 4, S / 4]],
    'm9-qp-solve-de2': [vyAge[1], [vyAge[1] - 4, vyAge[0], vyAge[0]]],
    'm9-fq-relative-de1': [54 / 360 * 100, [54 / 180 * 100, 54, 6.7]],
    'm9-ss-space-de2': [3 * 5, [3 + 5, 8 * 7 / 2, 2 * 3 * 5]],
    'm9-ss-prob-de1': [divs.length / 10, [2 / 10, 3 / 10, 1 - divs.length / 10]],
    'm9-ss-prob-de2': [m3(drawn) / 12, [m3(drawn) / 2 / 12, m3(withBack) / 16, 0]],
    'm9-ia-def-de2': [arc[1] / 2, [arc[1], arc[0] / 2, arc[2] / 2]],
    'm9-ia-apply-de1': [180 - 2 * 37, [2 * 37, 90 - 37, 180 - 37]],
    'm9-cic-circum-de1': [Math.sqrt(26 ** 2 - 10 ** 2), [26 - 10, Math.sqrt(13 ** 2 - 10 ** 2), Math.sqrt(13 ** 2 - 5 ** 2)]],
    'm9-cic-in-de1': [3 * 5, [2 * 5, 1.5 * 5, 5 * Math.sqrt(3)]],
    'm9-cic-in-de2': [2 * 84 / (10 + 17 + 21), [84 / 48, 2 * 84 / 21, 4 * 84 / 48]],
    'm9-cq-angles-de2': [180 - (90 - 32), [90 - 32, 180 - 32, 90]],
    'm9-cq-shapes-de2': [Math.sqrt(34 ** 2 - 16 ** 2), [34 - 16, Math.sqrt(17 ** 2 - 16 ** 2), Math.hypot(34, 16)]],
    'm9-rp-angles-de2': [360 - (180 - 360 / 5) - 180, [360 - 108 - 90, 180 - 360 / 5, 360 - (180 - 360 / 6) - 180]],
    'm9-cc-cylinder-de1': [84 / (2 * 6), [84 / 6, 84 / (2 * 12), 84 / 6 ** 2]],
    'm9-cc-cylinder-de2': [(5 ** 2 - 4 ** 2) * 20, [5 ** 2 * 20, (10 ** 2 - 8 ** 2) * 20, (5 - 4) ** 2 * 20]],
    'm9-cc-cone-de1': [6 ** 2 * 4 / 3, [4 ** 2 * 6 / 3, 6 ** 2 * 4, 6 * 4 / 3]],
    'm9-cc-cone-de2': [24 * 150 / 360, [24, 2 * 24 * 150 / 360, 24 * 210 / 360]],
    'm9-sp-formulas-de1': [4 * 7 ** 2, [7 ** 2, 4 * 14 ** 2, 4 * 7]],
    'm9-sp-formulas-de2': [Math.sqrt(16) ** 3, [16, Math.sqrt(16), 16 ** 3]],
    'm9-sp-apply-de1': [Math.sqrt(15 ** 2 - 9 ** 2), [15 - 9, 15, 2 * Math.sqrt(15 ** 2 - 9 ** 2)]],
    'm9-sp-apply-de2': [ball / base, [6 ** 3 / base, 4 * 6 ** 3 / base, 2 * 6]]
  };
  for (const [id, [ok, bad]] of Object.entries(want)) {
    const opts = byId[id].options;
    ['vi', 'en'].forEach((l) => {
      near(val(opts.find((o) => o.correct).text[l]), ok, id);
      opts.filter((o) => !o.correct).forEach((o, i) => { near(val(o.text[l]), bad[i], id + ' lựa chọn sai ' + i); assert.ok(Math.abs(bad[i] - ok) > 1e-6, id); });
    });
  }
  near(360 / 54, 6.7, 'làm tròn 360 : 54', 0.05);
  // dữ kiện nằm đúng trong đề (dữ kiện chỉ có trong hình được kiểm ở phần hình)
  const has = (id, ...ns) => ['vi', 'en'].forEach((l) => { const p = byId[id].prompt[l].replace(/(\d),(\d)/g, '$1.$2'); ns.forEach((n) => assert.match(p, new RegExp('(^|[^\\d.])' + String(n).replace('.', '\\.') + '([^\\d]|$)'), id + ' ' + n)); });
  has('m9-pb-values-de2', 2, 1.2, 10.8); has('m9-qd-apply-de2', 0.1, 0.8, 2); has('m9-vt-sumprod-de1', 2, 11, 4); has('m9-qp-solve-de2', 10, 4, 16); has('m9-ss-space-de2', 3, 5);
  has('m9-ss-prob-de1', 10); has('m9-ss-prob-de2', 2, 4, 5, 7, 3); has('m9-ia-def-de2', 2, 3, 4); has('m9-ia-apply-de1', 37); has('m9-ia-apply-de2', 40, 30); has('m9-cic-circum-de1', 13, 10); has('m9-cic-in-de1', 5);
  has('m9-cic-in-de2', 10, 17, 21, 84); has('m9-cq-angles-de2', 32); has('m9-cq-shapes-de2', 34, 16); has('m9-cc-cylinder-de1', '84π', 6); has('m9-cc-cylinder-de2', 20, 10, 8); has('m9-sp-formulas-de1', '14π'); has('m9-sp-formulas-de2', 16); has('m9-sp-apply-de1', 15, 9); has('m9-sp-apply-de2', 12, 6);
  { const s = 24; near(Math.sqrt(s * (s - 10) * (s - 17) * (s - 21)), 84, 'Heron: vườn có diện tích đúng 84 m²'); }
  assert.ok(vyAge[0] < 10 && vyAge[1] > 10);
});

test('hàm số bậc hai, phương trình bậc hai, Viète: thử từng lựa chọn', () => {
  byId['m9-pb-graph-de1'].options.forEach((o) => { const a = o.text.en.includes('−x²') ? -1 : +o.text.en.match(/= (−?[\d.]+)x²/)[1].replace('−', '-'); assert.equal(Math.abs(a * 4 - -2) < 1e-9, !!o.correct, o.text.en); });
  [0.3, 1, 1.25, 5].forEach((a) => { const [n, m] = roots(a, 0, -5); near(m + n, 0, 'm + n'); }); assert.match(right('m9-pb-graph-de2').vi, /luôn bằng 0$/);
  assert.equal(right('m9-qd-disc-de1').vi, 'Δ = 0');
  { const count = (m) => (m === 0 ? 1 : Math.sign(16 - 4 * m) + 1); assert.deepEqual([-3, 0, 3, 4, 5].map(count), [2, 1, 2, 1, 0]); assert.match(right('m9-qd-disc-de2').vi, /m ≠ 0/); }
  { const [x, y] = roots(5, -14, -3); ['vi', 'en'].forEach((l) => byId['m9-qd-apply-de1'].options.forEach((o) => {
    const v = vals(o.text[l]).sort((p, r) => p - r); assert.equal(v.length, 2); assert.equal(Math.abs(v[0] - x) + Math.abs(v[1] - y) < 1e-9, !!o.correct, o.text[l]);
    if (!o.correct) assert.ok(v.some((t) => Math.abs(5 * t * t - 14 * t - 3) > 1e-9)); })); }
  near(2 * 16 - 44 + 12, 0, 'c = 12'); near(2 * 1.5 ** 2 - 11 * 1.5 + 12, 0, 'nghiệm 1,5');
  { const [x, y] = roots(1, 5, -7); near(x * x * y + x * y * y, 35, 'x₁²x₂ + x₁x₂²'); assert.match(right('m9-vt-sumprod-de2').vi, /sai tổng/); assert.match(byId['m9-vt-sumprod-de2'].explain.vi, /= 35\./); }
  byId['m9-vt-twonums-de1'].options.filter((o) => /\d/.test(o.text.vi)).forEach((o) => { const [x, y] = vals(o.text.vi); assert.equal(x + y === 3 && x * y === -28, !!o.correct, o.text.vi); });
  byId['m9-vt-twonums-de2'].options.forEach((o) => { const t = o.text.vi.match(/u² ([−+]) (\d+)u \+ (\d+) = 0/), v = (u) => u * u + (t[1] === '−' ? -1 : 1) * t[2] * u + +t[3]; assert.equal(v(12) === 0 && v(35) === 0, !!o.correct, o.text.vi); });
  assert.equal(Math.hypot(12, 35), 37); assert.equal(12 + 35 + 37, 84);
});

test('lập phương trình: thay nghiệm thật vào từng phương trình', () => {
  const js = (s) => s.replace(/−/g, '-').replace(/(\d)\(/g, '$1*(').replace(/(\d)x/g, '$1*x').replace(/x\(/g, 'x*(');
  const holds = (s, x) => { const [l, r] = js(s).split('='); return Math.abs(new Function('x', 'return (' + l + ')-(' + r + ')')(x)) < 1e-9; };
  byId['m9-qp-setup-de1'].options.forEach((o) => assert.equal(holds(o.text.vi, 16), !!o.correct, o.text.vi));
  assert.deepEqual([112 % 16, 112 % 14, 112 / 14 - 112 / 16], [0, 0, 1]);
  byId['m9-qp-setup-de2'].options.forEach((o) => {
    const [eq, cond] = o.text.vi.split(', '), okEq = holds(eq, 8) && holds(eq, 10), tight = cond === '0 < x < 18';
    assert.equal(okEq && tight, !!o.correct, o.text.vi);
  });
  assert.deepEqual(roots(1, 2, -195), [-15, 13]); assert.equal(13 * 15, 195); assert.equal(right('m9-qp-solve-de1').vi, 'Hai số là 13 và 15');
  [[8, false], [12, true], [2, false]].forEach(([x, ok]) => assert.equal((x - 10) * (x - 4) === 16 && x > 10, ok));
});

test('thống kê, xác suất: đếm thật', () => {
  assert.ok(0.12 * 100 < 0.08 * 1000 && 0.12 * 100 > 0.08 * 100, 'thiếu tổng số đơn thì kết luận có thể theo cả hai chiều'); assert.match(right('m9-fq-relative-de2').vi, /thiếu tổng số đơn/);
  { const g = [[14, 16, 10], [16, 18, 35], [18, 20, 40], [20, 22, 15]]; assert.equal(g.reduce((s, x) => s + x[2], 0), 100); assert.equal(right('m9-fq-grouped-de1').vi, `Cột ${g.find(([a, b]) => a <= 18 && 18 < b)[2]}%`); }
  { const m = [6, 10, 16, 8]; assert.equal(m.reduce((a, b) => a + b), 40); assert.deepEqual(m.map((x) => x / 40 * 100), [15, 25, 40, 20]); assert.match(right('m9-fq-grouped-de2').vi, /chính giữa/); }
  { const om = [1, 2].flatMap((x) => [2, 3].map((y) => [x, y])); ['vi', 'en'].forEach((l) => byId['m9-ss-space-de1'].options.forEach((o) => assert.equal(o.text[l] === '{' + om.map(([x, y]) => `(${x}${l === 'vi' ? ';' : ','} ${y})`).join('; ') + '}', !!o.correct, o.text[l]))); }
});

test('hình học suy luận: thử từng lựa chọn', () => {
  { const tri = 60 * RAD; near(40 / (2 * Math.sin(tri / 2)), 40, 'R khi góc ở tâm 60°'); near(val(right('m9-ia-apply-de2').vi), 40, 'R');
    const v = byId['m9-ia-apply-de2'].options.map((o) => vals(o.text.vi)[0]); near(v[1], 40 / 2, 'AB là đường kính'); near(v[2], 40 / Math.sqrt(2), 'góc ở tâm 90°'); }
  assert.equal(82 + 98, 180); assert.equal(180 - 67, 113); assert.match(right('m9-cq-angles-de1').vi, /∠D = 113°/);
  assert.match(right('m9-cq-shapes-de1').vi, /hình chữ nhật/);
  assert.equal(7 * 180 / 9, 180 - 360 / 9); assert.equal(8 * 180 / 9, 160); assert.match(right('m9-rp-angles-de1').vi, /7 tam giác/);
  ['vi', 'en'].forEach((l) => byId['m9-rp-rotate-de1'].options.forEach((o) => assert.equal(val(o.text[l]) % 45 === 0, !!o.correct, o.text[l])));
  { const go = (steps) => 'ABCDEF'[(1 + steps + 12) % 6]; assert.deepEqual(plain(byId['m9-rp-rotate-de2'].options.map((o) => o.text.vi.slice(-1))), [go(4), go(-3), go(-4), go(-5)]); assert.match(right('m9-rp-rotate-de2').vi, /D$/); }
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

test('hình đại số, thống kê: đo lại từ toạ độ SVG', () => {
  { const s = svgOf('m9-pb-graph-de1'), g = lines(s, 'grid'), xs = [...new Set(g.filter((l) => l[0] === l[2]).map((l) => l[0]))].sort((a, b) => a - b), u = xs[1] - xs[0], X = xs[4], ys = [...new Set(g.filter((l) => l[1] === l[3]).map((l) => l[1]))].sort((a, b) => a - b), Y = ys[1];
    near(ys[1] - ys[0], u, 'ô vuông'); curves('m9-pb-graph-de1')[0].forEach(([x, y]) => near((Y - y) / u, -0.5 * ((x - X) / u) ** 2, 'y = −0,5x²', 0.01));
    const [cx, cy] = circles(s)[0]; near((cx - X) / u, 2, 'điểm đỏ x', 0.01); near((Y - cy) / u, -2, 'điểm đỏ y', 0.01);
    texts(s).filter((t) => /^−?\d$/.test(t.t)).forEach((t) => { const v = +t.t.replace('−', '-'); if (t.y === 68) near((t.x - X) / u, v, 'vạch Ox', 0.01); else near((Y - (t.y - 7)) / u, v, 'vạch Oy', 0.01); }); }
  { const c = curves('m9-qd-disc-de1')[0], axis = lines(svgOf('m9-qd-disc-de1'))[0][1], low = Math.max(...c.map((p) => p[1])); near(low, axis, 'đỉnh chạm trục Ox', 0.01); assert.equal(c.filter((p) => Math.abs(p[1] - axis) < 0.01).length, 1); }
  { const c = curves('m9-qd-apply-de2')[0], L = lines(svgOf('m9-qd-apply-de2')), Y = L[0][1], u = (L[1][1] - L[1][3]) / 2, X = c[0][0]; c.forEach(([x, y]) => { const t = (x - X) / u; near((Y - y) / u, -0.1 * t * t + 0.8 * t + 2, 'đường bay', 0.01); });
    const sp = lines(svgOf('m9-qd-apply-de2'), 'span')[0]; near((sp[2] - sp[0]) / u, 10, 'chỗ chạm đất', 0.01); near(c.at(-1)[1], Y, 'chạm đất', 0.01); }
  { const [[A, B, C]] = polys('m9-vt-twonums-de2'); ratio([dist(B, C), dist(A, B), dist(A, C)], [37, 12, 35], 'ê-ke'); near(angle(A, B, C), 90, 'góc vuông'); }
  { const s = svgOf('m9-qp-setup-de2'), [sh] = lines(s, 'sheet'), L = lines(s).filter((l) => l[1] > 100 || l[3] > 100), u = (sh[2] - sh[0]) / 36; assert.equal(L.length, 3);
    near((L[0][3] - L[0][1]) / u, 8, 'thành trái', 0.01); near((L[2][1] - L[2][3]) / u, 8, 'thành phải', 0.01); near((L[1][2] - L[1][0]) / u, 36 - 16, 'đáy máng', 0.01); }
  { const s = svgOf('m9-fq-relative-de1'), m = s.match(/<path d="M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) A\d+ \d+ 0 0 0 ([\d.]+) ([\d.]+) Z"/).slice(1).map(Number); near(angle([m[0], m[1]], [m[2], m[3]], [m[4], m[5]]), 54, 'quạt', 0.02); onRing([m[2], m[3]], circles(s)[0], 'mép quạt'); }
  { const p = polys('m9-fq-grouped-de1'), hs = p.map((c) => c[2][1] - c[1][1]); ratio(hs, [10, 35, 40, 15], 'chiều cao cột'); p.slice(1).forEach((c, i) => near(c[0][0], p[i][1][0], 'cột sát nhau')); assert.equal(new Set(p.map((c) => c[1][0] - c[0][0])).size, 1);
    const T = texts(svgOf('m9-fq-grouped-de1')); [14, 16, 18, 20, 22].forEach((v, i) => near(T.find((t) => t.t === String(v)).x, i < 4 ? p[i][0][0] : p[3][1][0], 'mút nhóm ' + v)); }
  { const s = svgOf('m9-fq-grouped-de2'), T = texts(s), X = (v) => T.find((t) => t.t === String(v) && t.y > 200).x, Y = (v) => T.find((t) => t.t === String(v) && t.y < 200).y - 7, x0 = X(0), ux = (X(5) - x0) / 5, uy = (Y(10) - Y(40)) / 30, y0 = Y(10) + 10 * uy;
    assert.deepEqual(curves('m9-fq-grouped-de2')[0].map(([x, y]) => [Math.round((x - x0) / ux * 100) / 100, Math.round((y0 - y) / uy * 100) / 100]), [[5, 15], [10, 25], [15, 40], [20, 20]]); }
  { const s = svgOf('m9-ss-prob-de1'), C = circles(s)[0], L = lines(s); assert.equal(L.length, 10); L.forEach((l, i) => { onRing([l[2], l[3]], C, 'vạch'); const n = L[(i + 1) % 10]; near(angle(C, [l[2], l[3]], [n[2], n[3]]), 36, 'phần đĩa', 0.02); }); assert.deepEqual(texts(s).map((t) => +t.t), range(10)); }
  assert.deepEqual(texts(svgOf('m9-pb-values-de1')).map((t) => t.t), ['x', '−2', '0', '4', 'y', '14', '0', '?']);
});

test('hình hình học: đo lại từ toạ độ SVG', () => {
  { const [[A, B, C, D]] = polys('m9-ia-def-de1'), R = circles(svgOf('m9-ia-def-de1'))[0]; [A, B, C, D].forEach((P) => onRing(P, R, 'đỉnh trên đường tròn'));
    const g = { '∠ACD': angle(C, A, D), '∠CAB': angle(A, C, B), '∠CBD': angle(B, C, D), '∠ADB': angle(D, A, B) }, red = angle(C, A, B); byId['m9-ia-def-de1'].options.forEach((o) => assert.equal(Math.abs(g[o.text.vi] - red) < 0.05, !!o.correct, o.text.vi + ' ' + g[o.text.vi])); }
  { const [[A, B, C]] = polys('m9-ia-apply-de1'), R = circles(svgOf('m9-ia-apply-de1'))[0], O = R.slice(0, 2); [A, B, C].forEach((P) => onRing(P, R, 'trên đường tròn')); near(dist(A, B), 2 * R[2], 'đường kính', 0.05); near(angle(A, C, B), 37, 'góc A', 0.05); near(angle(O, A, C), 106, 'cung AC', 0.05); }
  { const s = svgOf('m9-ia-apply-de2'), L = lines(s), R = circles(s)[0], C = L[0].slice(0, 2), A = L[0].slice(2), B = L[1].slice(2); [A, B, C].forEach((P) => onRing(P, R, 'trên bờ')); near(angle(C, A, B), 30, 'góc C', 0.05); near(dist(A, B), R[2], 'cầu bằng bán kính', 0.05); assert.deepEqual(lines(s, 'bridge')[0], [...A, ...B]); }
  { const s = svgOf('m9-cic-circum-de2'), [[A, B, C]] = polys('m9-cic-circum-de2'), g = lines(s, 'grid'), u = g[1][0] - g[0][0], pts = circles(s).map((c) => c.slice(0, 2)), names = texts(s).map((t) => t.t).slice(0, 4);
    assert.deepEqual(names, ['M', 'N', 'P', 'Q']); [A, B, C, ...pts].forEach((P) => P.forEach((v, i) => near(((v - g[0][i ? 1 : 0]) / u) % 1, 0, 'nằm ở nút lưới', 1e-6)));
    pts.forEach((P, i) => { const d = [A, B, C].map((V) => dist(P, V) / u), ok = Math.max(...d) - Math.min(...d) < 1e-6; assert.equal(ok, right('m9-cic-circum-de2').vi === 'Điểm ' + names[i], names[i]); if (ok) near(d[0], Math.sqrt(10), 'R'); });
    const [M, N, , Q] = pts; near(dist(M, A), dist(M, B), 'M trung điểm AB'); near(dist(Q, B), dist(Q, C), 'Q trung điểm BC'); near((N[0] - A[0]) * (C[0] - B[0]) + (N[1] - A[1]) * (C[1] - B[1]), 0, 'AN vuông góc BC'); near((N[0] - C[0]) * (B[0] - A[0]) + (N[1] - C[1]) * (B[1] - A[1]), 0, 'CN vuông góc AB'); }
  { const s = svgOf('m9-cic-in-de2'), [[A, B, C]] = polys('m9-cic-in-de2'), I = circles(s)[0].slice(0, 2), u = dist(B, C) / 21; ratio([dist(B, C), dist(A, B), dist(A, C)], [21, 10, 17], 'vườn');
    const far = (P, Q) => Math.abs((Q[0] - P[0]) * (P[1] - I[1]) - (P[0] - I[0]) * (Q[1] - P[1])) / dist(P, Q) / u; [[A, B], [B, C], [C, A]].forEach(([P, Q]) => near(far(P, Q), 3.5, 'I cách đều', 0.01)); }
  { const [[A, B, C, D]] = polys('m9-cq-angles-de2'), R = circles(svgOf('m9-cq-angles-de2'))[0]; [A, B, C, D].forEach((P) => onRing(P, R, 'nội tiếp')); near(dist(A, B), 2 * R[2], 'đường kính', 0.05); near(angle(A, B, C), 32, 'BAC', 0.05); near(angle(D, A, C), 122, 'ADC', 0.05); }
  { const s = svgOf('m9-cq-shapes-de2'), [[A, B, C]] = polys('m9-cq-shapes-de2'), R = circles(s)[0]; onRing(A, R, 'đỉnh'); onRing(C, R, 'đỉnh'); ratio([2 * R[2], dist(B, C), dist(A, B)], [34, 16, 30], 'mặt cắt gỗ'); const sp = lines(s, 'span')[0]; near(sp[2] - sp[0], 2 * R[2], 'vạch 34 cm'); }
  { const [five, q1, q2] = polys('m9-rp-angles-de2'), P = five[0], sides = (p) => p.map((V, i) => dist(V, p[(i + 1) % p.length])); assert.equal(five.length, 5); [...sides(five), ...sides(q1), ...sides(q2)].forEach((d) => near(d, dist(P, five[1]), 'cạnh bằng nhau', 0.05));
    five.forEach((V, i) => near(angle(V, five[(i + 4) % 5], five[(i + 1) % 5]), 108, 'góc ngũ giác', 0.05)); near(angle(P, q1[3], q2[1]), 72, 'khe hở', 0.05); near(angle(P, q1[1], q1[3]), 90, 'gạch vuông', 0.05); near(angle(P, q2[1], q2[3]), 90, 'gạch vuông', 0.05); }
  { const s = svgOf('m9-rp-rotate-de2'), [v] = polys('m9-rp-rotate-de2'), O = circles(s)[0].slice(0, 2), T = texts(s); assert.equal(v.length, 6); v.forEach((V, i) => { near(dist(V, O), dist(v[0], O), 'cách đều O', 0.05); near(angle(O, V, v[(i + 1) % 6]), 60, 'bước', 0.05); const t = T.find((x) => x.t === 'ABCDEF'[i]); assert.ok(dist([t.x, t.y - 7], V) < 25, 'nhãn ' + t.t); });
    assert.ok(v[1][0] > v[0][0] && v[1][1] > v[0][1], 'thuận chiều kim đồng hồ'); }
  { const s = svgOf('m9-cc-cylinder-de2'), [big, small] = circles(s), sp = lines(s, 'span'); ratio([2 * big[2], 2 * small[2]], [10, 8], 'hai đường kính'); near(sp[0][2] - sp[0][0], 2 * small[2], 'vạch 8 dm'); near(sp[1][2] - sp[1][0], 2 * big[2], 'vạch 10 dm'); const len = lines(s).at(-1); near(Math.hypot(len[2] - len[0], len[3] - len[1]) / (2 * big[2] / 10), 10, 'chiều dài vẽ thu một nửa', 0.5); }
  { const [[A, B, C]] = polys('m9-cc-cone-de1'); ratio([dist(A, B), dist(A, C)], [4, 6], 'tam giác quay'); near(angle(A, B, C), 90, 'góc A'); near(lines(svgOf('m9-cc-cone-de1'), 'axis')[0][0], A[0], 'trục qua A'); near(A[0], B[0], 'trục qua B'); }
  { const m = svgOf('m9-cc-cone-de2').match(/<path d="M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) A(\d+) \d+ 0 0 0 ([\d.]+) ([\d.]+) Z"/).slice(1).map(Number); near(angle([m[0], m[1]], [m[2], m[3]], [m[5], m[6]]), 150, 'quạt 150°', 0.02); near(dist([m[0], m[1]], [m[2], m[3]]), m[4], 'bán kính', 0.02); }
  { const s = svgOf('m9-sp-apply-de1'), R = circles(s)[0], [w] = lines(s, 'water'), u = R[2] / 15; near((R[1] - w[1]) / u, 9, 'mặt nước cách tâm', 0.01); near((w[2] - w[0]) / 2 / u, 12, 'bán kính mặt nước', 0.01); onRing(w.slice(0, 2), R, 'mép nước'); }
});

test('hình ghi đủ dữ kiện, không ghi đáp số', () => {
  const show = {
    'm9-pb-values-de1': ['−2', '0', '4', '14', '0', '?'], 'm9-pb-graph-de1': ['2', '−2', '−2', '−4'], 'm9-qd-disc-de1': [], 'm9-qd-apply-de2': ['2 m', '?'], 'm9-vt-twonums-de2': ['37 cm'], 'm9-qp-setup-de2': ['36 cm'],
    'm9-fq-relative-de1': ['54°'], 'm9-fq-grouped-de1': ['10%', '35%', '40%', '15%', '14', '16', '18', '20', '22'], 'm9-fq-grouped-de2': ['10', '20', '30', '40', '0', '5', '10', '15', '20'], 'm9-ss-prob-de1': range(10).map(String),
    'm9-ia-def-de1': [], 'm9-ia-apply-de1': ['37°'], 'm9-ia-apply-de2': ['30°', '40 m'], 'm9-cic-circum-de2': [], 'm9-cic-in-de2': ['10 m', '17 m', '21 m', '?'], 'm9-cq-angles-de2': ['32°', '?'], 'm9-cq-shapes-de2': ['16 cm', '34 cm', '?'],
    'm9-rp-angles-de2': ['?'], 'm9-rp-rotate-de2': [], 'm9-cc-cylinder-de2': ['8 dm', '10 dm', '20 dm'], 'm9-cc-cone-de1': ['4 cm', '6 cm'], 'm9-cc-cone-de2': ['150°', '24 cm'], 'm9-sp-apply-de1': ['9 cm', '15 cm', '?']
  };
  assert.deepEqual(plain(figs.map((q) => q.id)).sort(), Object.keys(show).sort());
  for (const [id, ls] of Object.entries(show)) assert.deepEqual(texts(svgOf(id)).map((t) => t.t).filter((t) => /\d|\?/.test(t)).sort(), [...ls].sort(), id);
  const leak = { 'm9-pb-values-de1': /56/, 'm9-pb-graph-de1': /0[,.]5/, 'm9-qd-disc-de1': /Δ|nghiệm|root/, 'm9-qd-apply-de2': /\b10\b/, 'm9-vt-twonums-de2': /\b(12|35|47|420)\b/, 'm9-qp-setup-de2': /2x|18/, 'm9-fq-relative-de1': /15/, 'm9-fq-grouped-de2': /giữa|middle|mút/, 'm9-ss-prob-de1': /ước|divisor/,
    'm9-ia-def-de1': /ADB|bằng|equal/, 'm9-ia-apply-de1': /53|106/, 'm9-ia-apply-de2': /60|đều|equilateral/, 'm9-cic-circum-de2': /tâm|centre|cách đều/, 'm9-cic-in-de2': /3[,.]5/, 'm9-cq-angles-de2': /122|58/, 'm9-cq-shapes-de2': /\b30\b/, 'm9-rp-angles-de2': /72|108/, 'm9-rp-rotate-de2': /240|120/, 'm9-cc-cylinder-de2': /180/, 'm9-cc-cone-de1': /48/, 'm9-cc-cone-de2': /\b10\b/, 'm9-sp-apply-de1': /\b12\b/ };
  for (const [id, re] of Object.entries(leak)) ['vi', 'en'].forEach((l) => assert.ok(!re.test(byId[id].figure.alt[l]), id + ' alt ' + l));
});

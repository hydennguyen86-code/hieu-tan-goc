'use strict';
/* Đề thi thử tháng 1 Khoa học tự nhiên 9 (exams/khtn9-t1.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

// Tự nạp tệp đề, không dựa vào danh sách FILES trong js/mock-exams.js.
const ID = 'khtn9-t1';
const { KL, run } = load({ lessons: true, exams: [], now: '2026-05-10T08:00:00' });
if (!KL.mockExams.get(ID)) run(`exams/${ID}.js`);
// Bản sao thường, vì đề được nạp trong một ngữ cảnh vm khác.
const M = KL.mockExams, E = JSON.parse(JSON.stringify(M.get(ID)));
const items = E.groups.flatMap((g) => g.items), byId = (id) => items.find((x) => x.id === id) || E.written.find((x) => x.id === id);
const right = (x) => x.options.find((a) => a.correct), svg = (id) => byId(id).figure.svg, alt = (id) => byId(id).figure.alt;
const num = (s) => Number((/-?\d+(?:,\d+)?/.exec(String(s).replace(/(\d) (?=\d{3})/g, '$1')) || ['NaN'])[0].replace(',', '.'));
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-6, `${msg || ''} ${a} khác ${b}`);
/** Đáp số đúng và ba số sai, mỗi số sai tính từ đúng một lỗi. */
const nums = (id, ok, wrong) => {
  near(num(right(byId(id)).text.vi), ok, id); near(Number(/\d+(?:\.\d+)?/.exec(right(byId(id)).text.en.replace(/(\d) (?=\d{3})/g, '$1'))[0]), ok, id);
  const got = byId(id).options.filter((a) => !a.correct).map((a) => num(a.text.vi)).sort((a, b) => a - b);
  wrong.slice().sort((a, b) => a - b).forEach((v, i) => near(got[i], v, id));
  assert.equal(new Set(got.concat(ok)).size, 4, id);
};
/** Số trong đề bài tiếng Việt, theo thứ tự (bỏ chỉ số dưới của công thức). */
const given = (id) => [...byId(id).prompt.vi.replace(/(\d) (?=\d{3})/g, '$1').matchAll(/(?<![A-Za-zÀ-ỹ])\d+(?:,\d+)?/g)].map((m) => num(m[0]));
const heights = (id, cls) => [...svg(id).matchAll(new RegExp(`<rect class="${cls}[^"]*"[^>]* height="([\\d.]+)"`, 'g'))].map((m) => Number(m[1]));
/** Bảng trong hình: rows[hàng][cột] là chữ tiếng Việt đầu tiên của ô. */
const cells = (id) => {
  const rows = [];
  [...svg(id).matchAll(/<g class="cell" data-row="(\d)" data-col="(\d)">(.*?)<\/text>/g)].forEach((m) => { (rows[m[1]] = rows[m[1]] || [])[m[2]] = m[3].replace(/<[^>]+>/g, ''); });
  return rows;
};
const figures = items.concat(E.written).filter((x) => x.figure);

const LESSONS = ['p9-energy-sources', 'c9-organic-alkanes', 'c9-alkenes', 'c9-fuels'], SCOPE = LESSONS, GROUPS = [6, 6, 5, 5];
const TAGS = { 'p9-es-fossil': 'q01 q02 q03', 'p9-es-renew': 'q04 q05 q06', 'c9-oa-organic': 'q07 q08 q09', 'c9-oa-alkanes': 'q10 q11 q12',
  'c9-al-structure': 'q13 q14 q15', 'c9-al-reactions': 'q16 q17', 'c9-fu-sources': 'q18 q19 q20', 'c9-fu-use': 'q21 q22' };

test('khung đề: 22 câu + 2 tự luận, 7 + 3 điểm, 45 phút', () => {
  assert.equal(E.course, 'khtn9'); assert.equal(E.grade, 9); assert.equal(E.month, 1); assert.equal(E.minutes, 45); assert.equal(E.final, undefined);
  assert.deepEqual(E.groups.map((g) => g.items.length), GROUPS);
  assert.deepEqual([...M.validate(M.get(ID))], []);
  const p = M.points(E);
  assert.equal(p.written, 3); assert.equal(p.mcq, 7);
  assert.deepEqual(items.map((x) => x.id), items.map((_, i) => 'q' + String(i + 1).padStart(2, '0')));
  items.concat(E.written).forEach((x) => assert.ok(LESSONS.includes(x.review), `${x.id} ${x.review}`));
});

test('bốn phương án, đáp án đúng rải đều bốn vị trí, độ dài không mách nước', () => {
  const pos = [0, 0, 0, 0];
  items.forEach((x) => { assert.equal(x.options.length, 4, x.id); assert.equal(x.options.filter((a) => a.correct).length, 1, x.id); pos[x.options.findIndex((a) => a.correct)]++; });
  pos.forEach((n) => assert.ok(n === 5 || n === 6, pos.join('/')));
  ['vi', 'en'].forEach((l) => {
    let long = 0, short = 0;
    items.forEach((x) => {
      const n = right(x).text[l].length, rest = x.options.filter((a) => !a.correct).map((a) => a.text[l].length);
      if (n > Math.max(...rest)) long++;
      if (n < Math.min(...rest)) short++;
      assert.equal(new Set(x.options.map((a) => a.text[l])).size, 4, `${x.id} ${l} trùng phương án`);
    });
    assert.ok(long <= 7 && short <= 7, `${l}: dài nhất ${long}, ngắn nhất ${short}`);
  });
});

test('phản hồi câu sai không đọc ra đáp án; giọng văn, thuật ngữ và dấu thập phân đúng', () => {
  items.forEach((x) => x.options.filter((a) => !a.correct).forEach((a) => ['vi', 'en'].forEach((l) => {
    assert.ok(!a.feedback[l].toLowerCase().includes(right(x).text[l].toLowerCase()), `${x.id} ${l}: phản hồi lộ đáp án`);
  })));
  const walk = (v, path) => {
    if (v && typeof v.vi === 'string') {
      assert.doesNotMatch(v.vi, /\d\.\d/, `${path} vi`); assert.doesNotMatch(v.en, /\d,\d/, `${path} en`);
      assert.doesNotMatch(v.vi, /Con đã|lũy|ôxi|oxi\b|thủy|tủy|tụy|hóa /, path);
    } else if (v && typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k], `${path}.${k}`));
  };
  walk({ t: E.title, s: E.scope, i: E.intro, g: E.groups, w: E.written }, 'đề');
});

/* ---------- tính lại từ hình và đề ---------- */
test('q02: phần trăm tăng giá tính từ bảng', () => {
  const c = cells('q02').slice(1).map((r) => num(r[1])), sum = c.reduce((a, b) => a + b), up = given('q02').find((v) => v === 40);
  assert.equal(cells('q02')[1][0], 'Đào than');
  nums('q02', c[0] * up / sum, [up, c[0] / sum * 100, up / c.length]);
});

test('q04: cột đúng tỉ lệ 1 g = 0,22, CO₂ bớt được', () => {
  const [coal, solar, wind] = heights('q04', 'co2').map((h) => h / 0.22), kwh = given('q04')[0];
  near(coal, 820); near(solar, 48); near(wind, 11);
  [820, 48, 11].forEach((v) => assert.ok(alt('q04').vi.includes(`${v} g`) && svg('q04').includes(`>${v}<`)));
  nums('q04', kwh * 809 / 1000, [kwh * 820 / 1000, kwh * (820 - 48) / 1000, kwh * (820 + 11) / 1000]);
});

test('q05: chỉ một nơi gió mạnh, ít chim, dây ngắn', () => {
  const ok = cells('q05').slice(1).filter((r) => num(r[1]) >= 8 && r[2] === 'ít' && num(r[3]) <= 10).map((r) => r[0]);
  assert.deepEqual(ok, ['3']); assert.equal(right(byId('q05')).text.vi, 'Nơi 3');
});

test('q06: điện bớt được khi thay bóng', () => {
  const [n, old, , led, h, days] = given('q06'), k = (w) => w * h * days / 1000;
  nums('q06', k(n * (old - led)), [k(n * old), k(n * led), k(old - led)]);
});

/** Đếm nguyên tử trong một công thức có chỉ số dưới. */
const atoms = (f) => {
  const c = {};
  [...f.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)].forEach((m) => { c[m[1]] = (c[m[1]] || 0) + (m[2] ? Number([...m[2]].map((d) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(d)).join('')) : 1); });
  return c;
};
test('q07: chỉ đáp án không có ngoại lệ vô cơ', () => {
  const bad = byId('q07').options.map((x) => x.text.vi.split(', ').some((f) => ['CO', 'CO₂', 'CaCO₃'].includes(f)));
  assert.equal(bad.filter((b) => !b).length, 1); assert.equal(byId('q07').options[bad.indexOf(false)].correct, true);
});

test('q08: đếm liên kết trong hình để tính số H', () => {
  const H = {};
  [...svg('q08').matchAll(/<g class="frame" data-n="(\w)">(.*?)<\/g>/g)].forEach((m) => {
    const p = [...m[2].matchAll(/class="atom" cx="([\d.]+)" cy="([\d.]+)"/g)].map((z) => [+z[1], +z[2]]), b = [...m[2].matchAll(/class="bond" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].map((z) => z.slice(1).map(Number));
    assert.equal(p.length, 5);
    b.forEach((l) => [[l[0], l[1]], [l[2], l[3]]].forEach((e) => assert.ok(p.some((q) => Math.hypot(q[0] - e[0], q[1] - e[1]) < 0.02))));
    H[m[1]] = 4 * p.length - 2 * b.length;
  });
  assert.deepEqual(H, { X: 12, Y: 12, Z: 12, T: 10 }); assert.equal(right(byId('q08')).text.vi, 'Chất T');
});

test('q10, q12, q13: công thức chung của alkane, alkene', () => {
  const [a, co2] = given('q10'), n = co2 / a;
  near(n, 4); nums('q10', a * (n + 1), [co2, a * (2 * n + 2), co2 - a]);
  const pts = [...svg('q12').matchAll(/class="point" cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [(m[1] - 60) / 60, (208 - m[2]) / 2]);
  assert.deepEqual(pts, [1, 2, 3, 4].map((k) => [k, 14 * k + 2]));
  const k = given('q12')[0], mass = (z) => 14 * z + 2;
  nums('q12', mass(k), [mass(k - 1), 14 * k, 16 * k]);
  const h = given('q13')[0], x = (h - 2) / 2, y = h / 2;
  nums('q13', (12 * y + h) - (12 * x + h), [14, 2, 0]);
});

test('q14: X là C₅H₈, có hai nối đôi', () => {
  const s = svg('q14'), f = [...s.matchAll(/>([^<>]*C[^<>]*)</g)].map((m) => atoms(m[1]));
  assert.equal((s.match(/class="double"/g) || []).length, 2); assert.equal((s.match(/class="single"/g) || []).length, 2);
  assert.equal(f.reduce((a, c) => a + c.C, 0), 5); assert.equal(f.reduce((a, c) => a + c.H, 0), 8);
});

test('q15, q16, q17: đếm cặp electron, nguyên tử, khối lượng', () => {
  const c = atoms('CH₂=CH–CH₃'), pairs = (4 * c.C + c.H) / 2;
  nums('q15', pairs, [pairs - 1, c.H, 2 * pairs]);
  const fit = byId('q16').options.filter((x) => { const z = atoms(x.text.vi); return z.C === c.C && z.H === c.H && z.Br === 2 && !x.text.vi.includes('='); });
  assert.deepEqual(fit.map((x) => x.text.vi).sort(), ['CH₂Br–CHBr–CH₃', 'CH₂Br–CH₂–CH₂Br'].sort());
  // nối đôi ở C1–C2 nên hai Br phải nằm trên hai C đầu
  assert.equal(right(byId('q16')).text.vi.split('–').findIndex((g) => !g.includes('Br')), 2);
  nums('q17', 56, [56 / 2, 56 / 28, 56 * 2]);
});

test('q18: đầu giếng nằm trong lớp nào', () => {
  const lay = [...svg('q18').matchAll(/class="layer" x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="([\d.]+)"/g)].map((m) => [+m[1], +m[1] + +m[2]]);
  const got = [...svg('q18').matchAll(/class="tip" cx="[\d.]+" cy="([\d.]+)"/g)].map((m) => ['Khí mỏ dầu', 'dầu thô', 'nước mặn'][lay.findIndex((l) => m[1] > l[0] + 6 && m[1] < l[1] - 6)]);
  assert.equal(right(byId('q18')).text.vi, got.join(', '));
});

test('q19, q20: xếp theo nhiệt độ sôi; chỉ một dòng sai thể', () => {
  const bp = { 'C₈H₁₈': 126, 'C₁₂H₂₆': 216, 'C₃H₈': -42 };
  Object.keys(bp).forEach((f) => assert.ok(byId('q19').prompt.vi.includes(`${f} (sôi ở ${String(bp[f]).replace('-', '−')} °C)`)));
  assert.equal(right(byId('q19')).text.vi, Object.keys(bp).sort((a, b) => bp[a] - bp[b]).join(', '));
  const truth = { 'Than đá': 'Rắn', 'Ethanol': 'Lỏng', 'Khí thiên nhiên': 'Khí', 'Dầu diesel': 'Lỏng' };
  assert.deepEqual(cells('q20').slice(1).filter((r) => truth[r[1]] !== r[2]).map((r) => 'Dòng ' + r[0]), [right(byId('q20')).text.vi]);
});

test('q21: gas bớt được trong 30 ngày', () => {
  const [kg, d1, d2, d] = given('q21');
  nums('q21', kg / d1 * d - kg / d2 * d, [kg / d2 * (d2 - d1), kg / d2 * d, kg / d1 - kg / d2]);
});

test('tl1: phương trình cân bằng, số mol CO₂ và H₂O', () => {
  const s = byId('tl1').solution.vi;
  ['2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O', 'C₂H₄ + 3O₂ → 2CO₂ + 2H₂O'].forEach((eq) => {
    const side = (t) => t.split(' + ').reduce((a, z) => { const m = /^(\d*)(.+)$/.exec(z), c = atoms(m[2]); Object.keys(c).forEach((k) => { a[k] = (a[k] || 0) + c[k] * (m[1] || 1); }); return a; }, {});
    const [l, r] = eq.split(' → ').map(side);
    assert.ok(s.includes(eq)); assert.deepEqual({ C: l.C, H: l.H, O: l.O }, { C: r.C, H: r.H, O: r.O });
  });
  const n = 0.5;
  near(n * 2, 1); near(n * 3 - n * 2, 0.5); assert.match(s, /0,5 · 3 = 1,5 \(mol\) H₂O, ethylene cho 0,5 · 2 = 1 \(mol\)\. Ethane cho nhiều hơn 0,5 mol/);
});

test('tl2: cột đúng tỉ lệ 1 kWh = 0,3; điện thiếu và dầu diesel', () => {
  const hy = heights('tl2', 'hydro').map((h) => h / 0.3), so = heights('tl2', 'solar').map((h) => h / 0.3), s = byId('tl2').solution.vi, need = 500, per = 2.5;
  [420, 120].forEach((v, i) => near(hy[i], v)); [80, 200].forEach((v, i) => near(so[i], v));
  near(hy[0] + so[0], need);
  const miss = need - hy[1] - so[1], L = miss / per, all = need / per;
  assert.ok(s.includes(`500 − 320 = ${Math.round(miss)} (kWh)`) && s.includes(`180 : 2,5 = ${Math.round(L)} (L)`) && s.includes(`${all} − 72 = ${Math.round(all - L)} (L)`));
});

const COMPUTED = ['q02', 'q04', 'q05', 'q06', 'q07', 'q08', 'q10', 'q12', 'q13', 'q15', 'q16', 'q17', 'q18', 'q19', 'q20', 'q21'];
const ANSWERS = { q01: 'Mũi tên 4', q03: 'Than mỏ', q09: 'Các nguyên tử ấy có thể nối theo trật tự khác nhau', q11: 'Khí, lỏng, rắn',
  q14: 'My sai, vì alkene chỉ có một nối đôi', q22: 'Đựng trong bình đúng chuẩn, để nơi thoáng, xa lửa' };

test('câu kiến thức: khoá đáp án đúng; mọi câu đều được kiểm', () => {
  Object.keys(ANSWERS).forEach((id) => assert.equal(right(byId(id)).text.vi, ANSWERS[id], id));
  assert.deepEqual(Object.keys(ANSWERS).concat(COMPUTED).sort(), items.map((x) => x.id));
});

test('tự luận: điểm từng ý cộng đủ, vi và en khớp nhau, có phần tự chấm', () => {
  assert.equal(E.written.length, 2);
  E.written.forEach((w) => {
    const vi = [...w.solution.vi.matchAll(/\((\d,\d+) điểm\)/g)].map((m) => num(m[1])), en = [...w.solution.en.matchAll(/\((\d\.\d+) pts\)/g)].map((m) => Number(m[1]));
    near(vi.reduce((a, b) => a + b), w.points, w.id); assert.deepEqual(vi, en);
    ['Đúng hết', 'Đúng một phần', 'Chưa đúng'].forEach((s) => assert.ok(w.solution.vi.includes(`**${s}**`), w.id));
    ['All right', 'Partly right', 'Not yet right'].forEach((s) => assert.ok(w.solution.en.includes(`**${s}**`), w.id));
  });
});

/* ---------- hình ---------- */
test('hình: ít nhất 8, khung 400, có alt, chữ cỡ 20 trở lên, không tràn, không đè chữ', () => {
  assert.ok(figures.length >= 8);
  const width = (t, size) => [...t].reduce((a, ch) => a + (/[iIl.,:;'|!tjfr ]/.test(ch) ? 0.34 : /[mwMW%]/.test(ch) ? 0.9 : 0.6), 0) * size;
  figures.forEach((x) => {
    const s = x.figure.svg, H = +/viewBox="0 0 400 ([\d.]+)"/.exec(s)[1];
    assert.ok(x.figure.alt.vi && x.figure.alt.en, x.id);
    ['vi', 'en en-swap'].forEach((lang) => {
      const box = [...s.matchAll(/<text( class="([^"]+)")? x="([\d.]+)" y="([\d.]+)" text-anchor="(\w+)" font-size="(\d+)"[^>]*>([^<]+)</g)].filter((m) => !m[2] || m[2] === lang).map((m) => {
        const size = +m[6], w = width(m[7], size), left = m[5] === 'start' ? +m[3] : m[5] === 'end' ? +m[3] - w : +m[3] - w / 2;
        assert.ok(size >= 20, `${x.id} ${m[7]}`);
        assert.ok(left >= 4 && left + w <= 396 && +m[4] - size * 0.75 >= 2 && +m[4] <= H - 4, `${x.id} ${lang}: "${m[7]}" ra ngoài khung (${left}…${left + w}, y ${m[4]}/${H})`);
        return { t: m[7], l: left, r: left + w, top: +m[4] - size * 0.75, bot: +m[4] + 1 };
      });
      box.forEach((a, i) => box.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l || b.r <= a.l || a.bot <= b.top || b.bot <= a.top, `${x.id} ${lang}: "${a.t}" đè "${b.t}"`)));
      // chữ trong ô bảng không tràn mép ô
      [...s.matchAll(/<rect x="([\d.]+)"[^>]*? width="([\d.]+)"[^>]*\/><g class="cell"[^>]*>(.*?)(?=<rect|<\/svg>)/g)].forEach((c) => {
        [...c[3].matchAll(/<text( class="([^"]+)")?[^>]*font-size="(\d+)"[^>]*>([^<]+)</g)].filter((m) => !m[2] || m[2] === lang).forEach((m) => assert.ok(width(m[4], +m[3]) <= +c[2] - 4, `${x.id} ${lang}: "${m[4]}" tràn ô`));
      });
    });
  });
});

/* ---------- kĩ năng (điều phối chép bảng này vào js/skill-map.js) ---------- */
test('bảng kĩ năng phủ đủ mọi câu và mọi kĩ năng trong phạm vi, mã có thật và cùng bài', () => {
  const ids = Object.values(TAGS).join(' ').split(' ');
  assert.deepEqual([...ids].sort(), items.map((x) => x.id).sort());
  if (!KL.today) ['js/skill-map.js', 'js/today.js'].forEach(run);
  const skills = KL.today.SKILLS;
  Object.keys(TAGS).forEach((k) => { const s = skills.find((z) => z.id === k); assert.ok(s, k); TAGS[k].split(' ').forEach((id) => assert.equal(s.lesson, byId(id).review, `${k} ${id}`)); });
  skills.filter((s) => SCOPE.includes(s.lesson)).forEach((s) => assert.ok(TAGS[s.id], `thiếu kĩ năng ${s.id}`));
});

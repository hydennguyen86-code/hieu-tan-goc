/* Bộ luyện bổ sung Toán 3 (drills/toan3-bo-sung.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
 * Kiểm khung và phủ kĩ năng, TÍNH LẠI đáp án và phương án sai dạng số theo đúng lỗi, đọc lại bảng và đo hình từ SVG rồi suy ra đáp án,
 * cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan3-bo-sung.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan3BoSungDrills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const SKILLS = ('n4-read n4-compare n4-round n5-read n5-compare n5-round o4-addsub o4-muldiv o5-add o5-sub m5-mul m5-div o5-story ex-order mm-add-sub mm-mul-div mm-zeros ' +
  'mo-count mo-change ck-read ck-dur ms-convert ms-unit pa-peri pa-area sm-tools sm-circle sm-compose dt-read ch-kind ro-read ro-clock').split(' ');
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const wrong = (id) => byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi);
const svg = (id) => byId[id].figure.svg;
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.11), (msg || '') + ' ' + a + ' ≠ ' + b);
/** Số đầu tiên trong chuỗi, bỏ khoảng trắng nhóm nghìn. */
const val = (s) => +/\d+(?: \d{3})*/.exec(s)[0].replace(/ /g, '');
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
const round = (n, p) => Math.floor(n / p + 0.5) * p;
const seen = new Set();
/** Đáp án và các phương án sai (theo thứ tự viết trong tệp) đúng bằng các số tính lại. */
const numeric = (id, ok, bad) => { seen.add(id); assert.equal(val(right(id)), ok, id); assert.deepEqual(wrong(id).map(val), bad, id); };
/** Cộng, nhân không nhớ; trừ lấy chữ số lớn trừ bé; trừ có mượn mà quên nhớ. */
const digits = (n) => String(n).split('').reverse().map(Number);
const join = (d) => +d.reverse().join('');
const addNo = (a, b) => join(digits(a).map((x, i) => (x + (digits(b)[i] || 0)) % 10));
const mulNo = (a, k) => join(digits(a).map((x) => x * k % 10));
const subFlip = (a, b) => join(digits(a).map((x, i) => Math.abs(x - (digits(b)[i] || 0))));
const subForget = (a, b) => join(digits(a).map((x, i) => (x - (digits(b)[i] || 0) + 10) % 10));

test('khung: 6 bộ, mỗi bộ 8–15 câu, phủ đúng 32 kĩ năng còn thiếu, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.toan3);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), SKILLS.slice().sort());
  assert.equal(SETS.length, 6);
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan3-bs-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Toán 3 · /); assert.match(s.title.en, /^Maths 3 · /);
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

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, chỉ số tự nhiên, câu ngắn, giọng văn đúng quy ước', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      // các bài gốc ở đây không có số thập phân, phân số, phần trăm
      assert.ok(!/\d[.,]\d|%|\d\/\d/.test(b.vi + ' ' + b.en), q.id + ': ' + b.vi);
      assert.ok(!/Con đã|(câu|như) trên/i.test(b.vi), q.id + ': ' + b.vi);
      (b.vi.match(/\d{1,3}(?: \d{3})+|\d+/g) || []).forEach((n) => assert.ok(+n.replace(/ /g, '') <= 142000, q.id + ': ' + n));
    });
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$/, q.id);
    assert.ok(q.prompt.vi.split(/\s+/).length <= 36, q.id + ': đề dài');
  });
  ['find-error', 'what-if', 'compute', 'real-world'].forEach((k) => assert.ok(QS.filter((q) => q.kind === k).length >= 4, k));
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

test('số đến 100 000: đọc bảng, so sánh, làm tròn', () => {
  assert.equal(cells('n4-read-de1', 4)[0].join(''), '6084'); assert.match(right('n4-read-de1'), /^sáu nghìn không trăm tám mươi tư$/);
  assert.equal(4702, 4000 + 700 + 2); assert.match(right('n4-read-de2'), /700$/);
  const max = (rows, s) => rows.slice().sort((a, b) => s * (val(b[1]) - val(a[1])))[0][0];
  assert.equal(right('n4-compare-de1'), max(cells('n4-compare-de1', 2), 1));
  assert.equal(right('n5-compare-de1'), 'Hồ ' + max(cells('n5-compare-de1', 2), -1));
  assert.deepEqual(texts('n4-compare-de2'), ['7', '?', '4', '0']);
  const big = byId['n4-compare-de2'].options.filter((o) => +('7' + o.text.vi + '40') > 7640); assert.equal(only(big).correct, true);
  [['n4-round-de1', 8130, 100, [8200, 8000, 8130]], ['n5-round-de1', 74600, 10000, [80000, 75000, 74000]]].forEach(([id, x, p, bad]) => {
    numeric(id, round(x, p), bad);
    const ax = tags(id, 'data-part="axis"')[0], ar = tags(id, 'data-part="arrow"')[0], [lo, hi] = texts(id).map(val);
    near(lo + (hi - lo) * (ar.x1 - ax.x1) / (ax.x2 - ax.x1), x, id, 0.5); assert.equal(tags(id, 'data-tick=').length, 11);
  });
  assert.equal(round(8130, 1000), 8000); assert.equal(round(74600, 1000), 75000);
  numeric('n4-round-de2', 5676, [5686, 5674, 5608]);
  assert.equal(only(byId['n4-round-de2'].options.filter((o) => round(val(o.text.vi), 10) === 5680)).correct, true);
  assert.deepEqual([5686, 5674, 5608].map((x) => round(x, 10)), [5690, 5670, 5610]);
  assert.equal(texts('n5-read-de1').slice(1).join(''), '27063'); assert.equal(right('n5-read-de1'), 'hai mươi bảy nghìn không trăm sáu mươi ba');
  numeric('n5-read-de2', 54129, [45129, 51429, 51942]);
  const worth = (x) => { const s = String(x); return 4 * 10 ** (s.length - 1 - s.indexOf('4')); }; assert.deepEqual([54129, 45129, 51429, 51942].map(worth), [4000, 40000, 400, 40]);
  assert.deepEqual([62380, 62830, 62308].sort(), [62308, 62380, 62830]); assert.equal(val(right('n5-compare-de2')), 62308);
  assert.deepEqual([1000, 10000, 100, 10].map((p) => round(45289, p)), [45000, 50000, 45300, 45290]); assert.equal(right('n5-round-de2'), 'Hàng nghìn');
});

test('đặt tính: hình đúng số, đáp án và phương án sai tính lại theo lỗi', () => {
  const put = (id) => texts(id).filter((t) => /^[\d?]$/.test(t)).join('');
  assert.equal(put('o4-addsub-de1'), '8473' + '6251' + '4?25'); assert.equal(3748 + 1526, 5274); numeric('o4-addsub-de1', 7, [6, 8, 2]);
  numeric('o4-addsub-de2', 6005 - 2478, [subFlip(6005, 2478), subForget(6005, 2478), 6005 + 2478]);
  assert.equal(put('o4-muldiv-de1'), '8132' + '4' + '2429'); assert.equal(2318 * 4, 9272); assert.match(right('o4-muldiv-de1'), /chục.*nhớ/);
  assert.equal(602 * 7 + 1, 4215); numeric('o4-muldiv-de2', Math.floor(4215 / 7), [603, 62, 4215 - 7]);
  numeric('o5-add-de1', 28675 + 6148, [addNo(28675, 6148), 28675 + 61480, 28675 + 6148 - 10000]);
  const [a, b] = cells('o5-add-de2', 2).map((r) => val(r[1])); numeric('o5-add-de2', a + b, [addNo(a, b), a + b - 10000, b - a]);
  assert.equal(put('o5-sub-de1'), '00009' + '25163' + '8?835'); assert.equal(90000 - 36152, 53848); numeric('o5-sub-de1', 4, [5, 6, 0]);
  assert.equal(63200 - 8450, 54750); numeric('o5-sub-de2', 63200, [54750, 63200 + 8450, 54750 - 8450]);
  numeric('m5-mul-de1', 14036 * 5, [mulNo(14036, 5), 14036 * 5 - 30, 14036 + 5]);
  numeric('m5-mul-de2', 12300 * 4, [12300 + 4, 12300 * 4 - 1000, 12300 * 5]);
  const river = tags('m5-mul-de2', 'data-part="river"'), stream = only(tags('m5-mul-de2', 'data-part="stream"')); assert.equal(river.length, 4); river.forEach((r) => assert.equal(r.width, stream.width));
  numeric('m5-div-de1', 24018 / 3, [8060, 86, 80006]); assert.equal(806 * 3, 2418); assert.equal(8060 * 3, 24180); assert.equal(86 * 3, 258);
  assert.equal(7885 * 6 + 5, 47315); numeric('m5-div-de2', 47315 % 6, [47315 - 7884 * 6, 0, Math.floor(47315 / 6)]);
});

test('tính nhẩm, biểu thức, chọn phép tính', () => {
  numeric('o5-story-de1', 14500 + 21700, [21700 - 14500, 14500 + 21700 - 1000, 21700]);
  const w = (k) => +tags('o5-story-de1', 'data-part="' + k + '"')[0].width; near(w('sold') / w('left'), 14500 / 21700, 'thanh', 0.01);
  assert.match(right('o5-story-de2'), /đã dỡ/);
  numeric('ex-order-de1', 50 - 8 * 3, [(50 - 8) * 3, 8 * 3, 50 + 8 * 3]);
  const price = cells('ex-order-de2', 2).map((r) => val(r[1])); assert.deepEqual(price, [6000, 9000]); assert.equal(right('ex-order-de2'), '50 000 − 6 000 × 4'); assert.equal(50000 - 6000 * 4, 26000);
  numeric('mm-add-sub-de1', 1400, [140, 14000, 200]);
  assert.deepEqual(texts('mm-add-sub-de2').map(val), [4000, 5000, 6000, 7000]);
  const pair = byId['mm-add-sub-de2'].options.map((o) => ({ ok: !!o.correct, sum: o.text.vi.split(' và ').reduce((t, x) => t + val(x), 0) }));
  assert.deepEqual(pair.filter((p) => p.sum === 10000), pair.filter((p) => p.ok)); assert.equal(pair.filter((p) => p.ok).length, 1);
  numeric('mm-mul-div-de1', 40000 / 8, [500, 50000, 40000 - 8]);
  const packs = tags('mm-mul-div-de2', 'data-pack=').length; assert.equal(packs, 6); numeric('mm-mul-div-de2', 300 * packs, [300 * 3, 180, 18000]);
  numeric('mm-zeros-de1', String(600 * 5).split('0').length - 1, [2, 1, 4]);
  const rows = texts('mm-zeros-de2'), calc = (s) => { const [l, r] = s.replace(/(\d) (?=\d{3})/g, '$1').split(' = '), [x, op, y] = l.split(' '); return { ':': x / y, '×': x * y, '−': x - y }[op] === +r; };
  const bad = [0, 2, 4, 6].filter((i) => !calc(rows[i + 1])).map((i) => rows[i]); assert.equal(right('mm-zeros-de2'), 'Phép tính ' + only(bad));
});

test('tiền, đồng hồ, đo lường: đọc lại từ hình', () => {
  const notes = (id) => tags(id, 'data-note=').map((t) => t['data-note']);
  const w = notes('mo-count-de1').map(val), kinds = [...new Set(w)], sum = (l) => l.reduce((a, b) => a + b, 0);
  numeric('mo-count-de1', sum(w), [sum(kinds), sum(w) - 5000, w.length * 1000]);
  assert.deepEqual(notes('mo-count-de2'), ['50 000', '20 000', '20 000', '?']); numeric('mo-count-de2', 50000 - 2 * 20000, [5000, 20000, 50000 - 20000]);
  const paid = sum(notes('mo-change-de1').map(val)); assert.equal(paid, 100000); numeric('mo-change-de1', paid - 42000, [50000 - 42000, 68000, paid + 42000]);
  numeric('mo-change-de2', 43000 + 7000, [43000 - 7000, 43000, 40000]);
  // kim: góc theo chiều kim đồng hồ từ vị trí số 12
  const turn = (h) => (Math.atan2(h.x2 - h.x1, h.y1 - h.y2) * 180 / Math.PI + 360) % 360;
  const time = (id, name) => {
    const h = tags(id, 'data-of="' + name + '"').reduce((a, t) => Object.assign(a, { [t['data-hand']]: turn(t) }), {}), m = Math.round(h.minute / 6) % 60, H = Math.floor(h.hour / 30 + 0.02);
    near(h.minute, m * 6, id, 0.6); near(h.hour, H * 30 + m / 2, id + ' ' + name, 0.6); return [H || 12, m];
  };
  const say = (t) => t[0] + ' giờ ' + t[1] + ' phút';
  assert.equal(right('ck-read-de1'), say(time('ck-read-de1', 'O'))); assert.equal(right('ro-clock-de1'), say(time('ro-clock-de1', 'O')));
  const faces = ['A', 'B', 'C', 'D'].map((k) => [k, say(time('ck-read-de2', k))]); assert.equal(right('ck-read-de2'), 'Đồng hồ ' + only(faces.filter((f) => f[1] === say([16 - 12, 40])))[0]);
  assert.deepEqual(faces.map((f) => f[1]), ['4 giờ 40 phút', '6 giờ 40 phút', '8 giờ 20 phút', '5 giờ 40 phút']);
  const ms = tags('ck-dur-de1', 'data-min='), px = (ms[1].x1 - ms[0].x1) / 5, span = tags('ck-dur-de1', 'data-part="span"')[0];
  near((span.x - ms[0].x1) / px, 20); near(span.width / px, 45); numeric('ck-dur-de1', 45, [40, 20 + 5, 45 / 5]);
  const back = 10 * 60 + 15 - 25; assert.equal(right('ck-dur-de2'), say([Math.floor(back / 60), back % 60]));
  const cm = (id) => { const t = tags(id, 'data-cm='); return { x0: +t[0].x1, u: t[1].x1 - t[0].x1 }; };
  const r = cm('ms-convert-de1'), xs = tags('ms-convert-de1', 'data-part="nail"')[0].points.split(' ').map((p) => +p.split(',')[0]);
  near(Math.min(...xs), r.x0); near((Math.max(...xs) - r.x0) / r.u * 10, 68); numeric('ms-convert-de1', 6 * 10 + 8, [6 + 8, 608, 60]);
  assert.equal(tags('ms-convert-de2', 'data-part="cup"').length, 3); numeric('ms-convert-de2', 2000 - 300 * 3, [2000 - 300, 900, 1000 - 900]);
  const ml = tags('ms-unit-de1', 'data-ml='), top = +tags('ms-unit-de1', 'data-part="water"')[0].y; numeric('ms-unit-de1', +only(ml.filter((t) => Math.abs(t.y1 - top) < 0.2))['data-ml'], [520, 600, 1000]);
  assert.match(right('ms-unit-de2'), /thuốc nhỏ mắt.*10 l$/);
});

test('chu vi, diện tích, vẽ hình: đo từ SVG', () => {
  const box = (id, k) => tags(id, 'data-part="' + k + '"')[0], R = box('pa-peri-de1', 'rect'); near(R.width / 28, 11); near(R.height / 28, 4);
  numeric('pa-peri-de1', (11 + 4) * 2, [11 + 4, 11 * 4, 11 + 11 + 4]); numeric('pa-peri-de2', 32 / 4, [32 * 4, 32 / 2, 32 - 4]);
  const sq = tags('pa-area-de1', 'data-sq='), blot = box('pa-area-de1', 'blot'), hid = sq.filter((s) => +s.x >= +blot.x - 0.1 && +s.x + +s.width <= +blot.x + +blot.width + 0.1 && +s.y >= +blot.y - 0.1 && +s.y + +s.height <= +blot.y + +blot.height + 0.1).length;
  const cols = new Set(sq.map((s) => s.x)).size, rows = new Set(sq.map((s) => s.y)).size; assert.equal(cols * rows, sq.length);
  numeric('pa-area-de1', sq.length, [sq.length - hid, (cols + rows) * 2, cols + rows]);
  numeric('pa-area-de2', 5 * 3 * 5, [5 * 3, (5 + 3) * 5, 5 * 3 + 5]);
  const t = tags('sm-tools-de1', 'data-cm='), u = t[1].x1 - t[0].x1, seg = box('sm-tools-de1', 'seg'), A = (seg.x1 - t[0].x1) / u, B = (seg.x2 - t[0].x1) / u; near(A, 3); near(B, 10);
  numeric('sm-tools-de1', Math.round(B - A), [10, 10 + 3, 10 - 3 + 1]);
  const c = box('sm-circle-de1', 'circle'), on = (x, y) => Math.abs(Math.hypot(x - c.cx, y - c.cy) - c.r) < 0.3, s = tags('sm-circle-de1', 'data-seg='), through = (l) => Math.abs((l.x2 - l.x1) * (c.cy - l.y1) - (l.y2 - l.y1) * (c.cx - l.x1)) / Math.hypot(l.x2 - l.x1, l.y2 - l.y1);
  assert.equal(right('sm-circle-de1'), only(s.filter((l) => on(l.x1, l.y1) && on(l.x2, l.y2) && through(l) < 0.3))['data-seg']); assert.ok(through(s.find((l) => l['data-seg'] === 'MN')) > 40);
  const b = box('sm-circle-de2', 'box'), p = box('sm-circle-de2', 'plate'); near(p.r * 2, +b.width); near(+p.cx - p.r, +b.x); near(+p.cy - p.r, +b.y); near(b.width / 10, 18);
  numeric('sm-circle-de2', 18 / 2, [18, 18 * 2, 18 - 2]);
  const full = tags('sm-compose-de1', 'data-tile="full"'), half = tags('sm-compose-de1', 'data-tile="half"');
  half.forEach((h) => { const q = h.points.split(' ').map((x) => x.split(',').map(Number)); near(Math.abs((q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[2][0] - q[0][0]) * (q[1][1] - q[0][1])) / 2, full[0].width * full[0].height / 2); });
  numeric('sm-compose-de1', full.length + half.length / 2, [full.length + half.length, full.length, full.length + 1]);
  const st = tags('sm-compose-de2', 'data-part="strip"'); assert.equal(st.length, 3); st.forEach((x) => { near(x.width / 30, 6); near(x.height / 30, 2); }); assert.equal(st.length * 2, 6); assert.equal(right('sm-compose-de2'), 'Hình vuông cạnh 6 cm');
});

test('bảng số liệu, khả năng, số La Mã', () => {
  const lib = cells('dt-read-de1', 3), row = lib.find((r) => r[0] === 'Cổ tích').slice(1).map(Number); numeric('dt-read-de1', row[1], [row[0], +lib[0][2], row[0] + row[1]]);
  assert.equal(right('dt-read-de2'), only(cells('dt-read-de2', 3).filter((r) => r[1] === r[2]))[0]);
  const c = texts('ch-kind-de1').map(Number); assert.deepEqual(c, [12, 14, 17, 19]); assert.ok(c.every((x) => x > 10)); assert.match(right('ch-kind-de1'), /Chắc chắn.*lớn hơn 10/);
  const bags = {}; tags('ch-kind-de2', 'data-ball=').forEach((t) => { (bags[t['data-ball'][0]] = bags[t['data-ball'][0]] || []).push(t['data-ball'][1]); });
  assert.equal(right('ch-kind-de2'), 'Túi ' + only(Object.keys(bags).filter((k) => bags[k].includes('V') && bags[k].some((x) => x !== 'V'))));
  const V = { I: 1, V: 5, X: 10 }, rom = (s) => [...s].reduce((t, x, i, a) => t + (V[a[i + 1]] > V[x] ? -V[x] : V[x]), 0);
  assert.equal(rom(right('ro-read-de1')), 16); assert.deepEqual([rom('XIV'), rom('XIX')], [14, 19]);
  const big = byId['ro-read-de2'].options.map((o) => o.text.vi).sort((x, y) => rom(y) - rom(x)); assert.equal(right('ro-read-de2'), big[0]);
  ['ro-clock-de1', 'ro-clock-de2'].forEach((id) => assert.deepEqual(texts(id), ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']));
  const h = only(tags('ro-clock-de2', 'data-hand=')); assert.equal(h['data-hand'], 'minute'); assert.ok(+h.x2 > +h.x1); near(+h.y1, +h.y2);
  numeric('ro-clock-de2', 8 * 5 - 3 * 5, [8 - 3, 8 * 5, 8 * 5 + 3 * 5]);
});

test('mọi câu dạng số đều được tính lại', () => {
  QS.filter((q) => q.options.every((o) => /^[\d ]+( (cm²?|mm|ml|m|đồng|quả|hộp|hạt|phút|quyển|ô vuông))?$/.test(o.text.vi))).forEach((q) => assert.ok(seen.has(q.id) || q.id === 'n4-compare-de2', q.id));
});

test('hình: ít nhất 1/2 số câu, khung 400, chữ ≥ 20, an toàn, nhãn và mô tả song ngữ', () => {
  const figs = QS.filter((q) => q.figure);
  assert.ok(figs.length >= QS.length / 2);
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
  assert.ok(n > 60);
});

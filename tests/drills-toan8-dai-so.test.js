/* Bộ luyện Toán 8 học kỳ 2, phần đại số (drills/toan8-dai-so.js): 21 kỹ năng, mỗi kỹ năng 2 câu, 42 câu, 4 bộ.
 * Kiểm khung theo KL.skillMap, cân bằng vị trí và độ dài, TÍNH LẠI đáp án và mọi lựa chọn sai từ toán, đo hình từ SVG. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan8-dai-so.js', 'js/courses.js', ...pathScripts()].forEach(env.run);
const SETS = KL.toan8AlgebraDrills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const LESSONS = ['m8-fractions-alg', 'm8-fractions-alg-ops', 'm8-linear-eq', 'm8-word-problems', 'm8-functions-graphs', 'm8-linear-function', 'm8-slope'];
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const plain = (x) => JSON.parse(JSON.stringify(x));
const rightAt = (q) => q.options.findIndex((o) => o.correct);

/* ---------- đọc biểu thức ghi trong câu ---------- */
/** "2(x − 5)/x" -> hàm số của x. Chỉ nhận số, x, + − · : / ( ) và ². */
function fn(s) {
  const js = String(s).replace(/−/g, '-').replace(/·/g, '*').replace(/ : /g, ' / ').replace(/(\d),(\d)/g, '$1.$2').replace(/²/g, '**2')
    .replace(/(\d|x|\))\s*(?=\()/g, '$1*').replace(/(\d)(?=x)/g, '$1*').replace(/\)(?=x|\d)/g, ')*').replace(/-(x|\d+(?:\.\d+)?)\*\*2/g, '-($1**2)');
  assert.match(js, /^[\dx+\-*/(). ]+$/, 'biểu thức lạ: ' + s);
  return new Function('x', 'return ' + js);
}
const POINTS = [0.7, 1.3, 2.5, 3.6, 4.4, 6.1, 9.2];
const same = (f, g, pts) => (pts || POINTS).every((x) => Math.abs(f(x) - g(x)) < 1e-9 * Math.max(1, Math.abs(f(x))));
const num = (s) => { const m = String(s).replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?(?:\/\d+)?/); return m[0].split('/').map(Number).reduce((a, b) => a / b); };
/** Đúng một lựa chọn thoả pred, và đó là lựa chọn được đánh dấu đúng. Đọc cả vi lẫn en. */
function only(id, pred) {
  for (const l of ['vi', 'en']) {
    const ok = byId[id].options.map((o) => !!pred(o.text[l]));
    assert.deepEqual(plain(ok), plain(byId[id].options.map((o) => !!o.correct)), id + ' ' + l + ': ' + ok);
  }
}
const onlyExpr = (id, f, pts) => only(id, (t) => same(fn(t), f, pts));
const onlyNum = (id, v) => only(id, (t) => Math.abs(num(t) - v) < 1e-9);
const says = (id, re, lang) => assert.match(byId[id].options[rightAt(byId[id])].text[lang || 'vi'], re, id);
const asks = (id, ...parts) => parts.forEach((p) => assert.ok(byId[id].prompt.vi.includes(p), id + ' đề có "' + p + '"'));

const DONE = new Set();
const calc = (ids, name, body) => { [].concat(ids).forEach((i) => DONE.add(i)); test(name, body); };

/* ---------- khung ---------- */
test('mỗi kỹ năng của 7 bài đúng 2 câu (de1, de2), mỗi bộ 8–16 câu, mã không trùng', () => {
  const skills = KL.skillMap.toan8.filter((s) => LESSONS.includes(s.lesson));
  assert.equal(skills.length, 21);
  const levels = SETS.flatMap((s) => s.levels.map((l) => l.key));
  assert.deepEqual(plain(levels).sort(), plain(skills.map((s) => s.id)).sort());
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan8-[a-z-]+$/);
    [s.title, s.goal, ...s.levels.map((l) => l.title)].forEach((b) => assert.ok(b.vi && b.en && !VI.test(b.en), s.id));
    assert.ok(s.questions.length >= 8 && s.questions.length <= 16, s.id);
    assert.deepEqual(plain(s.questions.map((q) => q.id)), plain(s.levels.flatMap((l) => [l.key + '-de1', l.key + '-de2'])));
    s.levels.forEach((l) => assert.equal(l.count, 2));
    s.questions.forEach((q) => {
      assert.equal(q.level, q.id.replace(/-de[12]$/, ''));
      assert.equal(q.review, skills.find((k) => k.id === q.level).lesson, q.id);
      assert.ok(s.reviews.includes(q.review), q.id);
    });
  });
  assert.equal(new Set(QS.map((q) => q.id)).size, 42);
  const old = new Set(KL.nodeOrder.filter((id) => KL.lessons[id]).flatMap((id) => { const t = KL.lessons[id].steps; return [...t.practice.questions, ...t.apply.questions].map((q) => q.id); }));
  QS.forEach((q) => assert.ok(!old.has(q.id), q.id));
});

test('mỗi câu: 4 lựa chọn khác nhau, một đáp án đúng, song ngữ, phản hồi riêng từng lựa chọn', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => {
      assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id);
      assert.equal(new Set(q.options.map((o) => o.feedback[l])).size, 4, q.id);
    });
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/[^\d]\d+\.\d/.test(' ' + b.vi), q.id + ': tiếng Việt dùng dấu phẩy thập phân: ' + b.vi);
      assert.ok(!/\d,\d(?!\d\d)/.test(b.en), q.id + ': tiếng Anh dùng dấu chấm thập phân: ' + b.en);
      assert.ok(!/(^|\s)-\d/.test(b.vi + ' ' + b.en), q.id + ': dấu trừ phải là −');
    });
    assert.ok(!/\bmấy\b/.test(q.prompt.vi), q.id);
  });
});

test('phản hồi của lựa chọn sai không đọc ra đáp số', () => {
  QS.forEach((q) => ['vi', 'en'].forEach((l) => {
    const t = q.options[rightAt(q)].text[l];
    if (t.length < 4) return;   // "3x" quá ngắn, hay gặp trong lời giải bước
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!o.feedback[l].includes(t), q.id + ' ' + l + ': ' + o.feedback[l]));
  }));
});

test('đáp án đúng rải đều 4 vị trí; dài nhất hoặc ngắn nhất duy nhất mỗi loại ≤ 1/3, tính riêng vi và en', () => {
  const pos = [0, 1, 2, 3].map((p) => QS.filter((q) => rightAt(q) === p).length);
  pos.forEach((n) => assert.ok(n >= 9 && n <= 12, 'vị trí ' + pos));
  SETS.forEach((s) => [0, 1, 2, 3].forEach((p) => assert.ok(s.questions.some((q) => rightAt(q) === p), s.id)));
  for (const l of ['vi', 'en']) {
    for (const [name, group] of [['tất cả', QS], ...SETS.map((s) => [s.id, s.questions])]) {
      let long = 0, short = 0;
      group.forEach((q) => {
        const len = q.options.map((o) => o.text[l].length), c = len[rightAt(q)], rest = len.filter((_, i) => i !== rightAt(q));
        if (c > Math.max(...rest)) long++;
        if (c < Math.min(...rest)) short++;
      });
      assert.ok(long <= group.length / 3, name + ' ' + l + ' dài nhất ' + long);
      assert.ok(short <= group.length / 3, name + ' ' + l + ' ngắn nhất ' + short);
    }
  }
});

/* ---------- tính lại: phân thức ---------- */
const int = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const denom = (s) => { const m = s.match(/^(.*)\/(\(.*\)|x)$/); return fn(m[2]); };
calc(['m8-fa-cond-de1', 'm8-fa-cond-de2'], 'điều kiện xác định: tìm số làm mẫu bằng 0', () => {
  only('m8-fa-cond-de1', (t) => int(-50, 50).every((x) => denom(t)(x) !== 0));
  asks('m8-fa-cond-de2', '(x − 4)/(x² − 5x)', 'x ≠ 4, x ≠ 0 và x ≠ 5');
  const zero = int(-50, 50).filter((x) => fn('x² − 5x')(x) === 0);
  assert.deepEqual(zero, [0, 5]);
  const extra = [4, 0, 5].filter((x) => !zero.includes(x));
  assert.deepEqual(extra, [4]); says('m8-fa-cond-de2', /thừa x ≠ 4/); says('m8-fa-cond-de2', /not list x ≠ 4/, 'en');
});
calc(['m8-fa-equal-de1', 'm8-fa-equal-de2', 'm8-fa-apply-de1', 'm8-fa-apply-de2'], 'phân thức bằng nhau và rút gọn: so giá trị ở nhiều điểm', () => {
  asks('m8-fa-equal-de1', '3/(x − 2) = ?/(x² − 2x)');
  only('m8-fa-equal-de1', (t) => same((x) => fn(t)(x) / (x * x - 2 * x), fn('3/(x − 2)')));
  asks('m8-fa-equal-de2', '(5 − x)/(2 − x) = (x − 5)/(x − 2)');
  assert.ok(same(fn('(5 − x)/(2 − x)'), fn('(x − 5)/(x − 2)'), [-3, 0, 1, 3, 4, 5, 8]));   // đúng cả khi x ≤ 5: bác bỏ "chỉ khi x > 5"
  assert.ok(!same(fn('(5 − x)/(2 − x)'), fn('(5 − x)/(x − 2)')));                             // chỉ đổi dấu mẫu thì sai
  says('m8-fa-equal-de2', /^Tú đúng, vì cả tử và mẫu/);
  asks('m8-fa-apply-de1', '(x² − 4x + 4)/(3x − 6)');
  onlyExpr('m8-fa-apply-de1', fn('(x² − 4x + 4)/(3x − 6)'));
  asks('m8-fa-apply-de2', '2x² + 14x', '2x (m)', 'x = 2,5');
  onlyNum('m8-fa-apply-de2', fn('(2x² + 14x)/(2x)')(2.5));
});
calc(['m8-fo-addsub-de1', 'm8-fo-addsub-de2', 'm8-fo-muldiv-de1', 'm8-fo-muldiv-de2'], 'cộng, trừ, nhân, chia phân thức: so giá trị ở nhiều điểm', () => {
  asks('m8-fo-addsub-de1', '4/(x − 1) − 4/(x + 1)');
  onlyExpr('m8-fo-addsub-de1', fn('4/(x − 1) − 4/(x + 1)'));
  asks('m8-fo-addsub-de2', '5/(2x) + 3/x² = 5x/(2x²) + 3/(2x²) = (5x + 3)/(2x²)');
  assert.ok(same(fn('5/(2x)'), fn('5x/(2x²)')));                            // bước nhân 5 với x đúng
  assert.ok(!same(fn('3/x²'), fn('3/(2x²)')) && same(fn('3/x²'), fn('6/(2x²)')));   // lỗi ở phân thức thứ hai, nhân tử phụ 2
  assert.ok(same(fn('5x/(2x²) + 3/(2x²)'), fn('(5x + 3)/(2x²)')));          // cộng tử cùng mẫu đúng
  assert.ok(same(fn('5/(2x) + 3/x²'), fn('(5x + 6)/(2x²)')));
  says('m8-fo-addsub-de2', /tử 3 .* 2$/);
  asks('m8-fo-muldiv-de1', '(x² − 25)/(4x) · 8/(x + 5)');
  onlyExpr('m8-fo-muldiv-de1', fn('(x² − 25)/(4x) · (8/(x + 5))'));
  asks('m8-fo-muldiv-de2', '(x + 4)/x : A = (x + 4)/(x − 3)');
  only('m8-fo-muldiv-de2', (t) => same((x) => ((x + 4) / x) / fn(t)(x), fn('(x + 4)/(x − 3)')));
});
calc(['m8-fo-apply-de1', 'm8-fo-apply-de2'], 'bài toán chuyển động và vòi nước: tính lại từ đề', () => {
  asks('m8-fo-apply-de1', '3 km', '12 km', 'gấp 3 lần');
  onlyExpr('m8-fo-apply-de1', (x) => 3 / x + 12 / (3 * x));
  onlyExpr('m8-fo-apply-de2', (x) => 1 / (1 / x + 1 / (x + 3)));
});

/* ---------- tính lại: phương trình ---------- */
const sides = (s) => s.split(' = ').map(fn);
const root = (l, r) => { const g = (x) => l(x) - r(x); const b = g(0), a = g(1) - b; assert.ok(Math.abs(g(2) - 2 * a - b) < 1e-9 && a !== 0, 'phải là bậc nhất'); return -b / a; };
const near = (a, b) => Math.abs(a - b) < 1e-9;
calc(['m8-le-form-de1', 'm8-le-form-de2', 'm8-le-solve-de1', 'm8-le-solve-de2'], 'phương trình: thử nghiệm và giải lại', () => {
  only('m8-le-form-de1', (t) => { const [l, r] = sides(t); return near(l(-4), r(-4)); });
  asks('m8-le-form-de2', 'x(x + 2) = x² − 6');
  only('m8-le-form-de2', (t) => { const m = t.match(/2x [+−] 6 = 0/); return m && POINTS.every((x) => near(x * (x + 2) - (x * x - 6), fn(m[0].split(' = ')[0])(x))); });
  asks('m8-le-solve-de1', '4(x − 2) = x + 7');
  onlyNum('m8-le-solve-de1', root(...sides('4(x − 2) = x + 7')));
  const lines = [...byId['m8-le-solve-de2'].prompt.vi.matchAll(/\((\d)\) ([^;]+ = [^;.]+)/g)].map((m) => root(...sides(m[2])));
  const x0 = root((x) => (2 * x - 1) / 3 - (x - 5) / 6, () => 3);
  assert.equal(lines.length, 4); assert.equal(x0, 5);
  onlyNumLine('m8-le-solve-de2', lines.findIndex((v) => !near(v, x0)) + 1);
  assert.ok(near(lines[2], lines[1]) && near(lines[3], lines[1]), 'dòng 3 và 4 suy ra đúng từ dòng 2');
});
function onlyNumLine(id, n) { only(id, (t) => t.includes('(' + n + ')')); }
calc(['m8-le-apply-de1', 'm8-le-apply-de2'], 'phương trình trong đời sống: tính lại từ đề', () => {
  asks('m8-le-apply-de1', '45 lít', '2,5 lít', '10 lít');
  only('m8-le-apply-de1', (t) => near(45 - 2.5 * num(t), 10));
  asks('m8-le-apply-de2', '36 nghìn', '3 nghìn', '4,5 nghìn');
  only('m8-le-apply-de2', (t) => near(36 + 3 * num(t), 4.5 * num(t)));
});
calc(['m8-wp-setup-de1', 'm8-wp-setup-de2'], 'chọn ẩn: tuổi mẹ; quãng đường chỉ tìm được khi biết tổng thời gian', () => {
  onlyExpr('m8-wp-setup-de1', (x) => (x + 26) - 5, [6, 8, 14]);
  const avg = (d) => 2 * d / (d / 30 + d / 40), total = (d) => d / 30 + d / 40;
  assert.ok(near(avg(12), avg(24)) && near(avg(12), avg(90)), 'vận tốc trung bình không phụ thuộc quãng đường');
  assert.ok(total(12) < total(24)); assert.equal(root((x) => 30 * x, (x) => 40 * x) + 0, 0);
  says('m8-wp-setup-de2', /^Tổng thời gian/); says('m8-wp-setup-de2', /^The total time/, 'en');
});
calc(['m8-wp-solve-de1', 'm8-wp-solve-de2'], 'lập phương trình: chu vi và nồng độ', () => {
  only('m8-wp-solve-de1', (t) => { const [l, r] = sides(t); return POINTS.every((x) => near(l(x), 2 * (x + (x + 8)))) && r(0) === 56; });
  assert.equal(root(...sides('2(x + x + 8) = 56')), 10);
  asks('m8-wp-solve-de2', '300 g', '4%', '2,5%');
  only('m8-wp-solve-de2', (t) => Math.abs(300 * 0.04 / (300 + num(t)) - 0.025) < 1e-9);
});
calc(['m8-wp-check-de1', 'm8-wp-check-de2'], 'đối chiếu điều kiện: dò mọi số; vé người lớn và trẻ em', () => {
  const fits = int(10, 99).filter((n) => { const a = Math.floor(n / 10), b = n % 10; return a + b === 14 && b === a + 8; });
  assert.equal(fits.length, 0); assert.equal(root((x) => x + (x - 8), () => 14), 11);
  says('m8-wp-check-de1', /^Không có số nào/); says('m8-wp-check-de1', /no such number/, 'en');
  const adult = int(0, 35).filter((x) => 50 * x + 30 * (35 - x) === 1290);
  assert.deepEqual(adult, [12]);                       // x = 12 giải đúng, đúng điều kiện
  assert.notEqual(12 * 30 + 23 * 50, 1290);            // câu trả lời của An không khớp
  says('m8-wp-check-de2', /Nhầm loại vé/);
});

/* ---------- tính lại: hàm số ---------- */
const svgOf = (id) => byId[id].figure.svg;
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, name) => [...svgOf(id).matchAll(new RegExp('<' + name + ' [^>]*>', 'g'))].map((m) => attrs(m[0]));
const texts = (id) => [...svgOf(id).matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), s: m[2] }));
/** Hệ trục đọc từ hình: gốc là chỗ hai trục (nét 2) cắt nhau, đơn vị là khoảng cách hai đường lưới. */
function axes(id) {
  const ax = tags(id, 'line').filter((l) => l['stroke-width'] === '2');
  const h = ax.find((l) => l.y1 === l.y2), v = ax.find((l) => l.x1 === l.x2);
  const O = [+v.x1, +h.y1], gx = [...new Set(tags(id, 'line').filter((l) => l['stroke-width'] === '1.5' && l.x1 === l.x2).map((l) => +l.x1))].sort((a, b) => a - b);
  const gy = [...new Set(tags(id, 'line').filter((l) => l['stroke-width'] === '1.5' && l.y1 === l.y2).map((l) => +l.y1))].sort((a, b) => a - b);
  const ux = gx[1] - gx[0], uy = gy[1] - gy[0];
  return { O, ux, uy, to: (x, y) => [(x - O[0]) / ux, (O[1] - y) / uy] };
}
const graphs = (id, ky) => { const A = axes(id); return tags(id, 'line').filter((l) => l.class === 'graph').map((l) => { const p = A.to(+l.x1, +l.y1), r = A.to(+l.x2, +l.y2); return { p: [p[0], p[1] * (ky || 1)], r: [r[0], r[1] * (ky || 1)], color: l.stroke }; }).map((g) => { const a = (g.r[1] - g.p[1]) / (g.r[0] - g.p[0]); return { ...g, a, b: g.p[1] - a * g.p[0] }; }); };
const dots = (id, ky) => { const A = axes(id); return tags(id, 'circle').map((c) => { const p = A.to(+c.cx, +c.cy); return [p[0], p[1] * (ky || 1)]; }); };
const close = (a, b, e) => assert.ok(Math.abs(a - b) < (e || 0.02), a + ' ≠ ' + b);
/** Điểm mang tên L: chấm gần chữ L nhất. */
function named(id, L) {
  const t = texts(id).find((x) => x.s === L), c = tags(id, 'circle').map((k) => [Math.hypot(k.cx - t.x, k.cy - (t.y - 7)), +k.cx, +k.cy]).sort((a, b) => a[0] - b[0])[0];
  assert.ok(c[0] < 30, id + ' ' + L); return axes(id).to(c[1], c[2]).map((v) => Math.round(v * 100) / 100 + 0);
}

calc(['m8-fg-func-de1', 'm8-fg-func-de2'], 'khái niệm hàm số: tính f(1), f(−5); dò m trùng x mà khác y (đọc bảng trên hình)', () => {
  const g = fn('12/(x + 2)'); asks('m8-fg-func-de1', '12/(x + 2)', 'f(1)', 'f(−5)');
  assert.equal(g(1), -g(-5)); assert.ok(g(1) > g(-5) && g(1) !== g(-5) && Number.isFinite(g(-5)));
  says('m8-fg-func-de1', /đối nhau/); says('m8-fg-func-de1', /opposites/, 'en');
  const cells = texts('m8-fg-func-de2').map((t) => t.s), xs = cells.slice(1, 5), ys = cells.slice(6, 10);
  assert.deepEqual([cells[0], cells[5]], ['x', 'y']);
  only('m8-fg-func-de2', (t) => { const m = String(num(t)), X = xs.map((v) => (v === 'm' ? m : v)); return X.some((v, i) => X.some((w, j) => v === w && ys[i] !== ys[j])); });
});
calc(['m8-fg-coords-de1', 'm8-fg-coords-de2'], 'toạ độ: đọc lại điểm từ hình; đỉnh D từ ba đỉnh', () => {
  only('m8-fg-coords-de1', (t) => { const p = named('m8-fg-coords-de1', t.slice(-1)); return p[0] === -3 && p[1] === 1; });
  const id = 'm8-fg-coords-de2', A = named(id, 'A'), B = named(id, 'B'), C = named(id, 'C');
  assert.deepEqual([A, B, C], [[-2, 3], [4, 3], [4, -1]]);
  assert.ok(near((A[0] - B[0]) * (C[0] - B[0]) + (A[1] - B[1]) * (C[1] - B[1]), 0), "góc B vuông");
  const D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
  only(id, (t) => { const p = t.replace(/−/g, '-').match(/-?\d+/g).map(Number); return p[0] === D[0] && p[1] === D[1]; });
  assert.equal(tags(id, 'circle').length, 3); assert.ok(!texts(id).some((t) => t.s === 'D'));
});
calc(['m8-fg-apply-de1', 'm8-fg-apply-de2'], 'đọc đồ thị: bốn câu nói so với đường vẽ; hoành độ giao điểm', () => {
  const g = graphs('m8-fg-apply-de1'); assert.equal(g.length, 3);
  [[0, 1, 3, 4], [3, 4, 5, 4], [5, 4, 8, 0]].forEach((w, i) => [...g[i].p, ...g[i].r].forEach((v, k) => close(v, w[k])));
  const truth = [Math.abs(g[1].a) < 1e-6, Math.abs(g[1].b) < 0.01, Math.abs(g[0].p[1]) < 0.01, g[2].a > 0];
  const said = [/3 giờ đến 5 giờ, lượng nước giữ nguyên/, /3 giờ đến 5 giờ, trong bể không có nước/, /Lúc bắt đầu .* không có nước/, /5 giờ đến 8 giờ, nước chảy thêm/];
  byId['m8-fg-apply-de1'].options.forEach((o, i) => { assert.match(o.text.vi, said[i]); assert.equal(!!o.correct, truth[i]); });
  const L = graphs('m8-fg-apply-de2'); close(L[0].a, 2); close(L[0].b, -1); close(L[1].a, -1); close(L[1].b, 5);
  const xI = root(fn('2x − 1'), fn('−x + 5')); const I = named('m8-fg-apply-de2', 'I');
  assert.deepEqual(I, [xI, 2 * xI - 1]);
  only('m8-fg-apply-de2', (t) => near(root(...sides(t)), xI));
});
calc(['m8-lf-form-de1', 'm8-lf-form-de2'], 'dạng y = ax + b: khai triển; sai phân bậc nhất', () => {
  const g = fn('3(2 − x) + 1'); asks('m8-lf-form-de1', 'y = 3(2 − x) + 1');
  only('m8-lf-form-de1', (t) => { const [a, b] = t.replace(/−/g, '-').match(/-?\d+/g).map(Number); return POINTS.every((x) => near(a * x + b, g(x))); });
  const F = [(x) => 2 * (x + 5), (x) => x * x, (x) => 60 / x, (x) => x ** 3], said = [/Chu vi hình chữ nhật .* 5 cm/, /Diện tích hình vuông/, /60 km/, /Thể tích hình lập phương/];
  byId['m8-lf-form-de2'].options.forEach((o, i) => { assert.match(o.text.vi, said[i]); assert.equal(!!o.correct, near(F[i](3) - F[i](2), F[i](7) - F[i](6))); });
});
calc(['m8-lf-graph-de1', 'm8-lf-graph-de2'], 'đồ thị bậc nhất: công thức khớp đường vẽ; điểm sai của Hân', () => {
  const rhs = (t) => fn(t.replace('y = ', '')), [g] = graphs('m8-lf-graph-de1');
  only('m8-lf-graph-de1', (t) => [-1, 0, 3, 4].every((x) => Math.abs(rhs(t)(x) - (g.a * x + g.b)) < 0.05));
  asks('m8-lf-graph-de2', 'y = 2x − 6', 'P(0; −6)', 'Q(−3; 0)');
  const h = fn('2x − 6'), P = named('m8-lf-graph-de2', 'P'), Q = named('m8-lf-graph-de2', 'Q');
  assert.deepEqual([P, Q], [[0, -6], [-3, 0]]);
  assert.equal(h(P[0]), P[1]); assert.notEqual(h(Q[0]), Q[1]); assert.notEqual(h(0), 0); assert.equal(h(3), 0);
  const [k] = graphs('m8-lf-graph-de2'); close(k.a, -2); close(k.b, -6);
  says('m8-lf-graph-de2', /^Q không thuộc/);
});
calc(['m8-lf-apply-de1', 'm8-lf-apply-de2'], 'lập công thức: cây nến, lò xo', () => {
  asks('m8-lf-apply-de1', '24 cm', '3 cm');
  only('m8-lf-apply-de1', (t) => int(0, 8).every((x) => near(fn(t.replace('y = ', ''))(x), 24 - 3 * x)));
  asks('m8-lf-apply-de2', '2 kg thì dài 15 cm', '6 kg thì dài 23 cm');
  onlyNum('m8-lf-apply-de2', 15 - 2 * (23 - 15) / (6 - 2));
});
calc(['m8-sl-calc-de1', 'm8-sl-calc-de2'], 'hệ số góc: từ hai điểm trên hình; lỗi thay số của Vy', () => {
  const A = named('m8-sl-calc-de1', 'A'), B = named('m8-sl-calc-de1', 'B'), a = (B[1] - A[1]) / (B[0] - A[0]);
  const [g] = graphs('m8-sl-calc-de1'); close(g.a, a); close(g.a * A[0] + g.b, A[1]);
  onlyNum('m8-sl-calc-de1', a);
  asks('m8-sl-calc-de2', 'A(−1; 2)', 'B(3; −6)', '(−6 − 2)/(3 − 1) = −4');
  assert.equal((-6 - 2) / (3 - 1), -4); assert.equal((-6 - 2) / (3 - -1), -2); assert.equal(-2 * -1, 2); assert.equal(-2 * 3, -6);
  says('m8-sl-calc-de2', /Hoành độ của A là −1/);
});
calc(['m8-sl-lines-de1', 'm8-sl-lines-de2'], 'song song: cùng a, khác b; thứ tự hệ số góc đo trên hình', () => {
  const g = fn('4 − 3x'); asks('m8-sl-lines-de1', 'y = 4 − 3x');
  only('m8-sl-lines-de1', (t) => { const k = fn(t.replace('y = ', '')); return near(k(1) - k(0), g(1) - g(0)) && !near(k(0), g(0)); });
  const L = graphs('m8-sl-lines-de2'), T = texts('m8-sl-lines-de2'), a = {};
  ['d₁', 'd₂', 'd₃'].forEach((n) => { a['a' + n[1]] = L.find((l) => l.color === T.find((t) => t.s === n).fill).a; });
  L.forEach((l) => close(l.b, 1)); close(a['a₁'], 2); close(a['a₂'], 0.5); close(a['a₃'], -1);
  only('m8-sl-lines-de2', (t) => { const v = t.split(' < ').map((n) => a[n]); return v[0] < v[1] && v[1] < v[2]; });
});
calc(['m8-sl-apply-de1', 'm8-sl-apply-de2'], 'ý nghĩa của a và b: học bơi; hai đồ thị quãng đường', () => {
  const y = fn('150x + 200'); asks('m8-sl-apply-de1', 'y = 150x + 200');
  assert.equal(y(0), 200); assert.notEqual(y(1), 200); assert.notEqual(y(1) - y(0), 200);
  says('m8-sl-apply-de1', /cố định/);
  const id = 'm8-sl-apply-de2', G = graphs(id, 6), T = texts(id), of = (n) => G.find((l) => l.color === T.find((t) => t.s === n).fill), lan = of('Lan'), huy = of('Huy');
  close(lan.a, 4, 0.05); close(lan.b, 6, 0.05); close(huy.a, 8, 0.05); close(huy.b, 0, 0.05);
  assert.ok(huy.a > lan.a && lan.b > huy.b); says(id, /Mai sai, .*Huy dốc hơn/); says(id, /Huy’s line is steeper/, 'en');
});
test('câu nào cũng có phép tính lại', () => QS.forEach((q) => assert.ok(DONE.has(q.id), q.id)));

/* ---------- hình ---------- */
const FIGS = QS.filter((q) => q.figure);
const W = (t) => [...t.s].reduce((w, c) => w + (/[ .,;1Iil()|]/.test(c) ? 0.38 : /[²³₁₂₃]/.test(c) ? 0.42 : /[mWM]/.test(c) ? 0.92 : 0.64), 0) * +t['font-size'];
const box = (t) => { const w = W(t), x = +t.x - (t['text-anchor'] === 'middle' ? w / 2 : t['text-anchor'] === 'end' ? w : 0), s = +t['font-size']; return [x, +t.y - 0.74 * s, x + w, +t.y + 0.04 * s]; };
test('hình: 1/4 đến 1/3 số câu, khung 400, chữ ≥ 20, an toàn, mô tả song ngữ, không tràn, chữ không chồng nhau', () => {
  assert.ok(FIGS.length >= QS.length / 4 && FIGS.length <= QS.length / 3, FIGS.length + ' hình');
  FIGS.forEach((q) => {
    const s = q.figure.svg, h = +s.match(/^<svg viewBox="0 0 400 (\d+(?:\.\d+)?)"/)[1];
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=|NaN|undefined/i.test(s), q.id);
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    const T = texts(q.id), B = T.map(box);
    T.forEach((t, i) => {
      assert.ok(+t['font-size'] >= 20, q.id + ' ' + t.s); assert.ok(!VI.test(t.s), q.id + ' nhãn dùng chung hai ngôn ngữ: ' + t.s);
      assert.ok(B[i][0] >= 0 && B[i][2] <= 400 && B[i][1] >= 0 && B[i][3] <= h, q.id + ' tràn: ' + t.s + ' ' + B[i]);
      B.forEach((b, j) => { if (j > i) assert.ok(B[i][2] <= b[0] || b[2] <= B[i][0] || B[i][3] <= b[1] || b[3] <= B[i][1], q.id + ' chồng: ' + t.s + ' / ' + T[j].s); });
    });
    [...tags(q.id, 'line').flatMap((l) => [[l.x1, l.y1], [l.x2, l.y2]]), ...tags(q.id, 'circle').map((c) => [c.cx, c.cy])].forEach(([x, y]) => assert.ok(x >= 0 && x <= 400 && y >= 0 && y <= h, q.id + ' nét tràn ' + x + ',' + y));
  });
});
test('nét đồ thị và nét đậm không cắt qua chữ; chấm không đè chữ', () => {
  FIGS.forEach((q) => {
    const lines = tags(q.id, 'line').filter((l) => +l['stroke-width'] >= 2);
    texts(q.id).forEach((t) => {
      const b = box(t);
      lines.forEach((l) => { for (let k = 0; k <= 400; k++) { const x = +l.x1 + (l.x2 - l.x1) * k / 400, y = +l.y1 + (l.y2 - l.y1) * k / 400; assert.ok(!(x > b[0] && x < b[2] && y > b[1] && y < b[3]), q.id + ': nét qua chữ ' + t.s); } });
      tags(q.id, 'circle').forEach((c) => { const dx = Math.max(b[0] - c.cx, 0, c.cx - b[2]), dy = Math.max(b[1] - c.cy, 0, c.cy - b[3]); assert.ok(Math.hypot(dx, dy) > +c.r - 1, q.id + ': chấm đè chữ ' + t.s); });
    });
  });
});
test('hình đúng tỉ lệ và không ghi đáp số', () => {
  FIGS.filter((q) => /class="graph"/.test(q.figure.svg) && !/m8-(fg-apply-de1|sl-apply-de2)/.test(q.id)).forEach((q) => { const A = axes(q.id); close(A.ux, A.uy, 0.11); });
  const r = tags('m8-fa-apply-de2', 'rect')[0]; close(r.width / r.height, 9.5 / 5, 0.001);
  const len = [...svgOf('m8-lf-apply-de2').matchAll(/class="spring" points="([^"]+)"/g)].map((m) => { const p = m[1].split(' ').map((a) => +a.split(',')[1]); return p[p.length - 1] - p[0]; });
  close(len[0] / len[1], 15 / 23, 0.001);
  const shown = (id) => texts(id).map((t) => t.s);
  [['m8-fa-apply-de2', '9,5', '9.5', 'x + 7'], ['m8-lf-apply-de2', '11 cm', '11'], ['m8-lf-graph-de1', 'y = −x + 3'], ['m8-sl-calc-de1', '−3/2'], ['m8-fg-func-de2', 'm = 5']]
    .forEach(([id, ...no]) => no.forEach((v) => assert.ok(!shown(id).includes(v), id + ' lộ ' + v)));
  FIGS.forEach((q) => ['vi', 'en'].forEach((l) => assert.ok(!q.figure.alt[l].includes(q.options[rightAt(q)].text[l]), q.id + ' alt lộ đáp án')));
});

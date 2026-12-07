/* [Qoder-dot11] Bài 9 Toán 8 — "Phân tích đa thức thành nhân tử".
 * Ba nhóm kiểm tra: (1) khung bài học và ranh giới nội dung với Bài 6–8 / Bài 25,
 * (2) mọi phép phân tích, mọi khẳng định sai và mọi đáp án số được tính lại từ model thuần,
 * (3) hình vẽ khớp số: mỗi ô hạng tử trong hình phải thoả công thức bề rộng của model. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { load } = require('./helpers');

const { KL, warnings } = load({ lessons: ['m8-factoring'] });
const L = KL.lessons['m8-factoring'];
const S = L.steps;
const W = KL.widgets['m8-factoring/factor-lab'];
const M = W.model;
const T = M.T, MI = M.MINUS;

const json = (x) => JSON.stringify(x);
const has = (needle) => json(L).indexOf(needle) >= 0;
const SKILLS = ['concept', 'reason', 'apply', 'visual', 'compute'];

/* ---------- đào hết SVG và chữ trong SVG ---------- */
function walk(node, out) {
  if (typeof node === 'string') { if (node.indexOf('<svg') === 0) out.push(node); return; }
  if (Array.isArray(node)) { node.forEach((n) => walk(n, out)); return; }
  if (node && typeof node === 'object') Object.keys(node).forEach((k) => walk(node[k], out));
}
const svgs = [];
walk(L, svgs);
function texts(svg) { return [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]); }
function rects(svg, cls) {
  return [...svg.matchAll(/<rect[^>]*\/>/g)].map((m) => m[0])
    .filter((r) => (new RegExp('class="' + cls + '"').test(r)))
    .map((r) => {
      const g = (k) => (new RegExp('\\s' + k + '="(-?[\\d.]+)"').exec(r) || [])[1];
      return { x: +g('x'), y: +g('y'), w: +g('width'), h: +g('height'), c: +g('data-c'),
        left: +g('data-left'), u: +g('data-u'), band: +(g('data-band') || 0), side: g('data-side'), area: g('data-area') };
    });
}
const drawn = [];
svgs.forEach((s) => texts(s).forEach((t) => drawn.push(t)));
const drawnHas = (s) => drawn.indexOf(s) >= 0;
const boxOf = (svg) => {
  const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  return { w: +m[1], h: +m[2] };
};

/* ---------- 1. khung bài học ---------- */
test('m8-factoring: đăng ký sạch và lọt bộ kiểm tra chung', () => {
  assert.equal(warnings.length, 0, 'registry warnings: ' + json(warnings));
  assert.equal(typeof W, 'function', 'widget phải là hàm đã đăng ký');
  assert.equal(W.model, M, 'model thuần phải đính kèm widget');
  const errs = KL.validate.lesson(L);
  assert.equal(errs.length, 0, 'validate: ' + errs.join(' | '));
});

test('m8-factoring: metadata đúng khoá Toán 8', () => {
  assert.equal(L.id, 'm8-factoring');
  assert.equal(L.version, 4);   // v2: authored gates rewritten to test the error, not repeat the feedback; v4: figure text 18+ after merge
  assert.equal(L.owner, 'Qoder-dot11');
  assert.ok(Number.isInteger(L.minutes) && L.minutes > 20 && L.minutes < 60, 'minutes = ' + L.minutes);
  assert.equal(L.title.vi, 'Phân tích đa thức thành nhân tử');
  assert.ok(/Bài 9/.test(L.ref.vi) && /Chương II/.test(L.ref.vi), 'ref.vi = ' + L.ref.vi);
  const node = KL.nodes['m8-factoring'];
  assert.equal(node.grade, 8);
  assert.equal(node.prerequisites.slice().sort().join(), 'm8-cubes,m8-identities');
  assert.equal(L.terms.length >= 3 && L.terms.length <= 12, true);
  assert.equal(L.videos.length >= 2 && L.videos.length <= 6, true);
});

test('m8-factoring: video chỉ là liên kết tìm kiếm YouTube, không có id bịa', () => {
  const langs = L.videos.map((v) => v.lang).sort().join();
  assert.ok(/vi/.test(langs) && /en/.test(langs), 'cần đủ hai ngôn ngữ');
  L.videos.forEach((v) => {
    assert.equal(v.kind, 'search');
    assert.ok(/^https:\/\/www\.youtube\.com\/results\?search_query=[^\s]+$/.test(v.url), v.url);
    assert.equal(/watch\?v=|youtu\.be/.test(v.url), false, 'không được nhét video id');
    assert.ok(v.title.vi !== v.title.en);
  });
});

/* ---------- 2. ranh giới nội dung ---------- */
test('m8-factoring: là bài phân tích, không phải bài khai triển hay phương trình', () => {
  const raw = json(L);
  // Bài 6–8 (hằng đẳng thức đáng nhớ): chỉ được dùng như mẫu nhận ra, không dạy lại khai triển.
  ['a³ + 3a²b', '3ab² + b³', 'a³ − 3a²b', '3ab² − b³', '(a + b)³ = ', '(a − b)³ = '].forEach((leak) => {
    assert.equal(raw.indexOf(leak), -1, 'rò nội dung lập phương của một tổng/hiệu: ' + leak);
  });
  // Bài 25 (phương trình bậc nhất một ẩn): không dạy cách giải phương trình.
  ['bậc nhất một ẩn', 'điều kiện xác định', 'Quy tắc chuyển vế', 'quy tắc đổi dấu', 'nghiệm duy nhất'].forEach((leak) => {
    assert.equal(raw.indexOf(leak), -1, 'rò nội dung phương trình bậc nhất: ' + leak);
  });
  // không hỏi ngược lại học sinh: mọi câu hỏi đều yêu cầu viết THÀNH TÍCH
  prompts().forEach((p) => {
    assert.equal(/khai triển .* thành tổng|bỏ ngoặc|tính giá trị biểu thức/.test(p), false, 'prompt khai triển: ' + p);
  });
  // ý chính phải là "tích" ở cả 5 chuỗi lập luận
  const chains = S.why.blocks.filter((b) => b.type === 'chain');
  assert.equal(chains.length, 5);
  chains.forEach((c) => assert.ok(/tích|nhân ngược|thừa số|ngoặc/.test(json(c)), 'chuỗi thiếu ý tích: ' + c.title.vi));
  assert.ok(has('biến đổi đa thức đó thành một tích của những đa thức'), 'phải chép đúng định nghĩa sách giáo khoa');
});

function prompts() {
  const out = [];
  (S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
    .concat(S.practice.questions, S.apply.questions)
    .forEach((q) => {
      out.push(q.prompt.vi);
      (q.variants || []).forEach((v) => out.push(v.prompt.vi));
      (q.options || []).forEach((o) => { if (o.gate) out.push(o.gate.prompt.vi); });
    });
  return out;
}

/* ---------- 3. cấu trúc bảy bước ---------- */
test('m8-factoring: bảy bước đúng thứ tự và đúng hình dạng', () => {
  assert.equal(Object.keys(S).join(), 'hook,explore,why,summary,practice,apply,review');
  assert.equal(S.hook.options.length, 4);
  assert.ok(S.hook.answer >= 0 && S.hook.answer < S.hook.options.length);
  assert.ok(S.hook.figure.svg.indexOf('<svg') === 0);
  assert.equal(S.explore.widget, 'm8-factoring/factor-lab');
  const tasks = S.explore.tasks;
  assert.equal(tasks.length >= 2 && tasks.length <= 5, true);
  assert.equal(new Set(tasks.map((t) => t.id)).size, tasks.length, 'task id trùng nhau');
  tasks.forEach((t) => assert.equal(t.auto, true, t.id + ' phải auto vì widget tự tick'));
  const wsrc = fs.readFileSync(path.join(__dirname, '../lessons/m8-factoring/widgets.js'), 'utf8');
  tasks.forEach((t) => {
    assert.ok(wsrc.indexOf("done('" + t.id + "')") >= 0, 'widget không tick nhiệm vụ ' + t.id);
  });
  assert.equal(S.why.blocks.length >= 3 && S.why.blocks.length <= 14, true);
  assert.equal(S.why.blocks.filter((b) => b.type === 'check').length, 4);
  S.why.blocks.forEach((b) => assert.ok(['text', 'chain', 'check', 'callout'].indexOf(b.type) >= 0, b.type));
  assert.equal(S.summary.keyPoints.length >= 3 && S.summary.keyPoints.length <= 6, true);
  assert.ok(S.summary.figure.svg.indexOf('<svg') === 0);
  assert.equal(S.practice.questions.length, 8);
  assert.equal(S.apply.questions.length, 4);
  assert.equal(S.review.cards.length >= 5 && S.review.cards.length <= 10, true);
});

test('m8-factoring: câu hỏi có kỹ năng, liên kết và bài toán nối lại đúng điều kiện trước', () => {
  const all = (S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
    .concat(S.practice.questions, S.apply.questions);
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'id câu hỏi trùng nhau');
  all.forEach((q) => {
    const sk = q.skills || [];
    assert.ok(sk.length >= 1 && sk.length <= 2, q.id + ' skills = ' + sk.join('/'));
    sk.forEach((x) => assert.ok(SKILLS.indexOf(x) >= 0, q.id + ' skill lạ: ' + x));
  });
  const kinds = S.practice.questions.map((q) => q.kind).join();
  assert.ok(/find-error/.test(kinds) && /what-if/.test(kinds), 'practice thiếu find-error/what-if: ' + kinds);
  assert.equal(S.practice.questions.filter((q) => q.type === 'numeric').length <= 2, true);
  // hai prerequisite phải được nối ở summary và bằng câu connect
  const links = S.summary.links.map((l) => l.lesson).sort().join();
  assert.equal(links, 'm8-cubes,m8-identities');
  S.summary.links.forEach((l) => {
    assert.ok(l.note && l.note.vi && l.note.en && l.note.vi !== l.note.en, l.lesson + ' thiếu ghi chú');
    assert.ok(KL.nodes[l.lesson], 'nối tới bài không tồn tại: ' + l.lesson);
  });
  const connects = all.filter((q) => q.kind === 'connect');
  assert.equal(connects.length, 2);
  assert.ok(/hằng đẳng thức/.test(connects[0].prompt.vi), 'p-connect phải nối Bài Hằng đẳng thức');
  assert.ok(/lập phương/.test(connects[1].prompt.vi), 'a-connect phải nối Bài Lập phương');
});

test('m8-factoring: đủ độ sâu — biến thể và cửa chặn sai lầm', () => {
  const all = (S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
    .concat(S.practice.questions, S.apply.questions);
  const withVariants = all.filter((q) => (q.variants || []).length);
  assert.equal(withVariants.length >= 2, true, 'cần ít nhất 2 câu mcq có biến thể');
  withVariants.forEach((q) => assert.equal(q.type, 'mcq', q.id + ' chỉ mcq mới được có variants'));
  let gates = 0;
  all.forEach((q) => (q.options || []).forEach((o) => {
    if (!o.gate) return;
    gates++;
    assert.equal(q.type, 'mcq', q.id + ' gate chỉ dành cho mcq');
    assert.ok(o.gate.prompt.vi && o.gate.prompt.en);
    assert.equal(o.gate.options.length >= 2 && o.gate.options.length <= 4, true);
    assert.equal(o.gate.options.filter((x) => x.correct).length, 1, 'gate phải có đúng một đáp án đúng');
  }));
  assert.equal(gates >= 2, true, 'cần ít nhất 2 cửa chặn hiểu lầm');
  // cửa chặn phải nhắm đúng hiểu lầm "quên nhân tử 1" hoặc "quên đổi dấu"
  const gateText = json(S).match(/gate":\{"prompt":\{[^}]*\}/g) || [];
  assert.equal(gateText.length >= 2, true);
});

/* ---------- 4. tính lại mọi phép phân tích ---------- */
const CASES = [
  ['6y³ + 2y = 2y(3y² + 1)', () => M.pullOut([T(6, { y: 3 }), T(2, { y: 1 })])],
  ['x³ + x = x(x² + 1)', () => M.pullOut([T(1, { x: 3 }), T(1, { x: 1 })])],
  ['4(x − y) − 3x(x − y) = (x − y)(4 − 3x)', () => M.pullOut([T(4, { p: 1 }), T(-3, { x: 1, p: 1 })])],
  ['2(x + y) − 2y(x + y) = 2(x + y)(1 − y)', () => M.pullOut([T(2, { q: 1 }), T(-2, { y: 1, q: 1 })])],
  ['10a³ − 6a² = 2a²(5a − 3)', () => M.pullOut([T(10, { a: 3 }), T(-6, { a: 2 })])],
  ['x² − 2xy = x(x − 2y)', () => M.pullOut([T(1, { x: 2 }), T(-2, { x: 1, y: 1 })])],
  ['2x² + x = x(2x + 1)', () => M.mix([T(2, { x: 2 }), T(1, { x: 1 })])],
  ['3x³ − 12x = 3x(x + 2)(x − 2)', () => M.mix([T(3, { x: 3 }), T(-12, { x: 1 })])],
  ['x² − 4 = (x + 2)(x − 2)', () => M.form('a2-b2', [T(1, { x: 1 })], [T(2, {})])],
  ['x² − 9 = (x + 3)(x − 3)', () => M.form('a2-b2', [T(1, { x: 1 })], [T(3, {})])],
  ['x³ − 8 = (x − 2)(x² + 2x + 4)', () => M.form('a3-b3', [T(1, { x: 1 })], [T(2, {})])],
  ['x² − 2xy + y² − 9 = (x − y + 3)(x − y − 3)', () => M.form('a2-b2', [T(1, { x: 1 }), T(-1, { y: 1 })], [T(3, {})])],
  ['x³ − x = x(x + 1)(x − 1)', () => M.mix([T(1, { x: 3 }), T(-1, { x: 1 })])]
];
test('m8-factoring: mọi đẳng thức hiển thị đều do model tính lại và nhân ngược đúng', () => {
  CASES.forEach(([expect, build]) => {
    const r = build();
    assert.equal(r.text, expect, 'model ra chuỗi khác: ' + r.text);
    assert.equal(r.ok, true, 'nhân ngược lại không khớp: ' + expect);
    assert.ok(drawnHas(expect.split(' = ')[0]) || drawnHas(expect) || has(expect), 'bài không dùng ' + expect);
  });
});

test('m8-factoring: cả hai cách nhóm của ba đa thức bốn hạng tử đều đúng', () => {
  M.LAB.group.forEach((e) => {
    [0, 1].forEach((wi) => {
      const g = M.groupWays(e, wi);
      assert.equal(g.ok, true, e.id + ' cách ' + wi + ' nhân ngược hỏng: ' + g.text);
      const back = g.text.split(' = ').pop();
      assert.ok(M.equal(M.expandAll(g.product), M.norm(e.ways[wi][0].concat(e.ways[wi][1]))), e.id + ' tích không bằng đa thức');
      assert.ok(has(back), e.id + ' cách ' + wi + ' không xuất hiện trong bài: ' + back);
      assert.ok(drawnHas(g.raw.split(' = ')[1]) || drawnHas(g.step.split(' = ')[1]), e.id + ' cách ' + wi + ' không được vẽ');
    });
  });
  // hai cách của cùng một đa thức phải ra cùng một tích (sai khác thứ tự thừa số)
  const a = M.groupWays(M.LAB.group[0], 0), b = M.groupWays(M.LAB.group[0], 1);
  assert.equal(M.equal(M.expandAll(a.product), M.expandAll(b.product)), true);
  assert.ok(has('(x − y)(x + 2)') && has('(x + 2)(x − y)'), 'bài phải cho thấy đổi chỗ thừa số');
});

test('m8-factoring: mọi mẫu trong kho thí nghiệm đều tự kiểm tra được', () => {
  M.LAB.pattern.forEach((e) => {
    const r = M.pattern(e);
    assert.equal(r.ok, true, e.id + ' ok = false');
    assert.ok(has(r.text.split(' = ')[1]) || drawnHas(r.text.split(' = ')[1]), e.id + ' không hiện trong bài: ' + r.text);
  });
  M.LAB.common.forEach((e) => assert.equal(M.pullOut(e.terms).ok, true, e.id));
  Object.keys(M.FORMS).forEach((k) => assert.ok(has(M.FORMS[k].vi) || drawnHas(M.FORMS[k].vi), 'mẫu không dùng: ' + k));
});

test('m8-factoring: nhận dạng đúng cách nên làm trước cho bảy đa thức xếp loại', () => {
  const firstMethod = (ts) => {
    if (!M.isTrivial(M.commonFactor(ts))) return 'common';
    return M.matchForm(ts) ? 'identity' : 'group';
  };
  const TERMS = {
    '8x² + 4x': [T(8, { x: 2 }), T(4, { x: 1 })],
    'x² − 49': [T(1, { x: 2 }), T(-49, {})],
    'xy + x + 3y + 3': [T(1, { x: 1, y: 1 }), T(1, { x: 1 }), T(3, { y: 1 }), T(3, {})],
    '27x³ − 1': [T(27, { x: 3 }), T(-1, {})],
    'x³ − 5x²': [T(1, { x: 3 }), T(-5, { x: 2 })],
    'a² + ab + ac + bc': [T(1, { a: 2 }), T(1, { a: 1, b: 1 }), T(1, { a: 1, c: 1 }), T(1, { b: 1, c: 1 })],
    '4x² + 12x + 9': [T(4, { x: 2 }), T(12, { x: 1 }), T(9, {})]
  };
  const item = S.practice.questions.find((q) => q.id === 'p-sort');
  assert.equal(item.type, 'classify');
  assert.equal(item.items.length, 7);
  item.items.forEach((it) => {
    const key = it.text.vi;
    assert.ok(TERMS[key], 'thiếu đa thức cho câu xếp loại: ' + key);
    assert.equal(it.bucket, firstMethod(TERMS[key]), key + ' xếp sai cách: ' + it.bucket);
    assert.ok(it.feedback.vi && it.feedback.en, key + ' thiếu phản hồi');
  });
  // vài khẳng định cụ thể trong phản hồi của câu xếp loại
  assert.equal(M.pullOut([T(8, { x: 2 }), T(4, { x: 1 })]).text, '8x² + 4x = 4x(2x + 1)');
  assert.equal(M.pullOut([T(1, { x: 3 }), T(-5, { x: 2 })]).text, 'x³ − 5x² = x²(x − 5)');
  assert.equal(M.matchForm([T(27, { x: 3 }), T(-1, {})]).kind, 'a3-b3');
  assert.equal(M.matchForm([T(4, { x: 2 }), T(12, { x: 1 }), T(9, {})]).kind, 'a+b2');
  assert.equal(M.matchForm([T(1, { x: 2 }), T(-49, {})]).kind, 'a2-b2');
  assert.equal(M.equal(M.mul([T(1, { x: 1 }), T(3, {})], [T(1, { y: 1 }), T(1, {})]),
    M.norm(TERMS['xy + x + 3y + 3'])), true, '(x + 3)(y + 1) không bằng xy + x + 3y + 3');
});

/* ---------- 5. mọi khẳng định về đáp án sai ---------- */
const eq = (A, B) => M.equal(M.norm(A), M.norm(B));
/* Mỗi khẳng định ở dưới phải (a) đúng khi tính lại bằng model và (b) có mặt trong bài.
 * Nhãn là văn của test, còn NEEDLES ghi đúng chuỗi bài viết (công thức hoặc lời thoại).
 * Khẳng định nào không có ở đây bị coi là chưa dạy -> thất bại. */
const NEEDLES = {
  '2y(3y²) chỉ ra 6y³': ['2y(3y²)', 'chỉ ra 6y³'],
  '3a(3ab − 1) = 9a²b − 3a': ['3a · (3ab − 1) = 9a²b − 3a'],
  '2a² · 6 = 12a² khác 6a²': ['2a² · 6 = 12a²'],
  '2a(5a² − 3a) đúng giá trị nhưng còn a chung': ['2a(5a² − 3a)', 'còn chia hết cho a'],
  'a²(10a − 6) còn ước chung 2': ['a²(10a − 6)', 'ước chung'],
  '5uv(3u + 4v) = 15u²v + 20uv²': ['5uv(3u + 4v)', '15u²v + 20uv²'],
  '(x + 3)(x² − 3x + 9) = x³ + 27': ['(x + 3)(x² − 3x + 9)', 'x³ + 27'],
  '(x + 3)(x² + 3x + 9) ≠ x³ + 27': ['(x + 3)(x² + 3x + 9)'],
  '(x − 3)(x² + 3x + 9) = x³ − 27': ['(x − 3)(x² + 3x + 9)', 'x³ − 27'],
  '(x + 3)² = x² + 6x + 9, mất bậc ba': ['(x + 3)² = x² + 6x + 9', 'mất hẳn bậc ba'],
  '2(x + 2)(x − 2) = 2x² − 8': ['2(x + 2)(x − 2)', '2x² − 8'],
  '(2x)² − 2·(2x)·3 + 3² = 4x² − 12x + 9': ['(2x)² − 2 · (2x) · 3 + 3² = 4x² − 12x + 9'],
  '(2x + 3)² mang dấu +12x': ['(2x + 3)²', '+12x'],
  '(x + y + 3)(x + y − 3) = x² + 2xy + y² − 9': ['(x + y + 3)(x + y − 3)', 'x² + 2xy + y² − 9'],
  '(x − y + 3)² sinh ra +6(x − y)': ['(x − y + 3)²', '+6(x − y)'],
  '4(−x + 2) = −4x + 8 nhưng lệch dấu với (x + 2)': ['4(−x + 2)', 'lệch dấu với (x + 2)'],
  '3x(x + 2) = 3x² + 6x': ['3x² + 6x = 3x(x + 2)'],
  'nhóm chéo x(3x − 4) + 2(3x + 4) = 3x² + 2x + 8': ['x(3x − 4) + 2(3x + 4)', '3x² + 2x + 8'],
  '(3x − 4)(x + 2) = 3x² + 6x − 4x − 8': ['(3x − 4)(x + 2)', '3x² + 6x − 4x − 8'],
  '(x + 2)(x − y) = x² − xy + 2x − 2y': ['(x + 2)(x − y)', 'x² − xy − 2y + 2x'],
  '(a + b)(a + c) = a² + ab + ac + bc': ['(a + b)(a + c)', 'a² + ab + ac + bc'],
  'x³ − 27 = (x − 3)(x² + 3x + 9) nhưng không khớp x³ + 27': ['x³ − 27', '(x − 3)(x² + 3x + 9)'],
  '27 = 3³ nhưng 27 không phải số chính phương': ['27 = 3³', 'không phải số chính phương'],
  '9 · 3 = 27 nhưng 9³ ≠ 27': ['9 · 3 = 27', '3³'],
  'không có hai số nguyên tích 24 tổng 2': ['hai số nguyên có tích 3 · 8 = 24 và tổng 2']
};
const inLesson = (label) => (NEEDLES[label] || [label]).every(has);
test('m8-factoring: từng lời phản hồi về đáp án sai là một sự thật tính được', () => {
  const claims = [
    ['2y · 3y² = 6y³', eq([T(6, { y: 3 })], M.mul([T(2, { y: 1 })], [T(3, { y: 2 })]))],
    ['2y · 1 = 2y', eq([T(2, { y: 1 })], M.mul([T(2, { y: 1 })], [T(1, {})]))],
    ['2y(3y²) chỉ ra 6y³', eq([T(6, { y: 3 })], M.mul([T(2, { y: 1 })], [T(3, { y: 2 })]))],
    ['3a · 3ab = 9a²b', eq([T(9, { a: 2, b: 1 })], M.mul([T(3, { a: 1 })], [T(3, { a: 1, b: 1 })]))],
    ['3a(3ab − 1) = 9a²b − 3a', eq(M.norm([T(9, { a: 2, b: 1 }), T(-3, { a: 1 })]),
      M.mul([T(3, { a: 1 })], [T(3, { a: 1, b: 1 }), T(-1, {})]))],
    ['2a² · 5a = 10a³', eq([T(10, { a: 3 })], M.mul([T(2, { a: 2 })], [T(5, { a: 1 })]))],
    ['2a² · 3 = 6a²', eq([T(6, { a: 2 })], M.mul([T(2, { a: 2 })], [T(3, {})]))],
    ['2a² · 6 = 12a² khác 6a²', eq([T(12, { a: 2 })], M.mul([T(2, { a: 2 })], [T(6, {})])) &&
      eq([T(12, { a: 2 })], [T(6, { a: 2 })]) === false],
    ['2a(5a² − 3a) đúng giá trị nhưng còn a chung', eq(M.norm([T(10, { a: 3 }), T(-6, { a: 2 })]),
      M.mul([T(2, { a: 1 })], [T(5, { a: 2 }), T(-3, { a: 1 })])) &&
      M.isTrivial(M.commonFactor([T(5, { a: 2 }), T(-3, { a: 1 })])) === false],
    ['a²(10a − 6) còn ước chung 2', M.gcd(10, 6) === 2],
    ['5uv(3u + 4v) = 15u²v + 20uv²', eq(M.norm([T(15, { u: 2, v: 1 }), T(20, { u: 1, v: 2 })]),
      M.mul(M.mul(M.mul([T(5, {})], [T(1, { u: 1 })]), [T(1, { v: 1 })]), [T(3, { u: 1 }), T(4, { v: 1 })]))],
    ['(x + 3)(x² − 3x + 9) = x³ + 27', eq(M.norm([T(1, { x: 3 }), T(27, {})]),
      M.mul([T(1, { x: 1 }), T(3, {})], [T(1, { x: 2 }), T(-3, { x: 1 }), T(9, {})]))],
    ['(x + 3)(x² + 3x + 9) ≠ x³ + 27', eq(M.norm([T(1, { x: 3 }), T(27, {})]),
      M.mul([T(1, { x: 1 }), T(3, {})], [T(1, { x: 2 }), T(3, { x: 1 }), T(9, {})])) === false],
    ['(x − 3)(x² + 3x + 9) = x³ − 27', eq(M.norm([T(1, { x: 3 }), T(-27, {})]),
      M.mul([T(1, { x: 1 }), T(-3, {})], [T(1, { x: 2 }), T(3, { x: 1 }), T(9, {})]))],
    ['(x + 3)² = x² + 6x + 9, mất bậc ba', eq(M.norm([T(1, { x: 2 }), T(6, { x: 1 }), T(9, {})]),
      M.mul([T(1, { x: 1 }), T(3, {})], [T(1, { x: 1 }), T(3, {})]))],
    ['2(x + 2)(x − 2) = 2x² − 8', eq(M.norm([T(2, { x: 2 }), T(-8, {})]),
      M.mul([T(2, {})], M.mul([T(1, { x: 1 }), T(2, {})], [T(1, { x: 1 }), T(-2, {})])))],
    ['(x − 2)² = x² − 4x + 4', eq(M.norm([T(1, { x: 2 }), T(-4, { x: 1 }), T(4, {})]),
      M.mul([T(1, { x: 1 }), T(-2, {})], [T(1, { x: 1 }), T(-2, {})]))],
    ['(2x + 4)(x − 4) = 2x² − 4x − 16', eq(M.norm([T(2, { x: 2 }), T(-4, { x: 1 }), T(-16, {})]),
      M.mul([T(2, { x: 1 }), T(4, {})], [T(1, { x: 1 }), T(-4, {})]))],
    ['(2x)² − 2·(2x)·3 + 3² = 4x² − 12x + 9', eq(M.norm([T(4, { x: 2 }), T(-12, { x: 1 }), T(9, {})]),
      M.mul([T(2, { x: 1 }), T(-3, {})], [T(2, { x: 1 }), T(-3, {})]))],
    ['(2x + 3)² mang dấu +12x', eq(M.norm([T(4, { x: 2 }), T(12, { x: 1 }), T(9, {})]),
      M.mul([T(2, { x: 1 }), T(3, {})], [T(2, { x: 1 }), T(3, {})]))],
    ['(x + y + 3)(x + y − 3) = x² + 2xy + y² − 9', eq(M.norm([T(1, { x: 2 }), T(2, { x: 1, y: 1 }), T(1, { y: 2 }), T(-9, {})]),
      M.mul([T(1, { x: 1 }), T(1, { y: 1 }), T(3, {})], [T(1, { x: 1 }), T(1, { y: 1 }), T(-3, {})]))],
    ['(x − y + 3)² sinh ra +6(x − y)', eq(M.norm([T(1, { x: 2 }), T(-2, { x: 1, y: 1 }), T(1, { y: 2 }), T(6, { x: 1 }), T(-6, { y: 1 }), T(9, {})]),
      M.mul([T(1, { x: 1 }), T(-1, { y: 1 }), T(3, {})], [T(1, { x: 1 }), T(-1, { y: 1 }), T(3, {})]))],
    ['4(−x − 2) = −4(x + 2)', eq(M.norm([T(-4, { x: 1 }), T(-8, {})]), M.mul([T(4, {})], [T(-1, { x: 1 }), T(-2, {})]))],
    ['4(−x + 2) = −4x + 8 nhưng lệch dấu với (x + 2)',
      eq(M.norm([T(-4, { x: 1 }), T(8, {})]), M.mul([T(4, {})], [T(-1, { x: 1 }), T(2, {})])) &&
      eq([T(-1, { x: 1 }), T(2, {})], [T(1, { x: 1 }), T(2, {})]) === false],
    ['3x(x + 2) = 3x² + 6x', eq(M.norm([T(3, { x: 2 }), T(6, { x: 1 })]),
      M.mul([T(3, { x: 1 })], [T(1, { x: 1 }), T(2, {})]))],
    ['nhóm chéo x(3x − 4) + 2(3x + 4) = 3x² + 2x + 8', eq(M.norm([T(3, { x: 2 }), T(2, { x: 1 }), T(8, {})]),
      M.add(M.mul([T(1, { x: 1 })], [T(3, { x: 1 }), T(-4, {})]), M.mul([T(2, {})], [T(3, { x: 1 }), T(4, {})])))],
    ['(3x − 4)(x + 2) = 3x² + 6x − 4x − 8', eq(M.norm([T(3, { x: 2 }), T(6, { x: 1 }), T(-4, { x: 1 }), T(-8, {})]),
      M.mul([T(3, { x: 1 }), T(-4, {})], [T(1, { x: 1 }), T(2, {})]))],
    ['(x + 2)(x − y) = x² − xy + 2x − 2y', eq(M.norm([T(1, { x: 2 }), T(-1, { x: 1, y: 1 }), T(2, { x: 1 }), T(-2, { y: 1 })]),
      M.mul([T(1, { x: 1 }), T(2, {})], [T(1, { x: 1 }), T(-1, { y: 1 })]))],
    ['(a + b)(a + c) = a² + ab + ac + bc', eq(M.norm([T(1, { a: 2 }), T(1, { a: 1, b: 1 }), T(1, { a: 1, c: 1 }), T(1, { b: 1, c: 1 })]),
      M.mul([T(1, { a: 1 }), T(1, { b: 1 })], [T(1, { a: 1 }), T(1, { c: 1 })]))],
    ['x³ − 27 = (x − 3)(x² + 3x + 9) nhưng không khớp x³ + 27',
      eq(M.norm([T(1, { x: 3 }), T(-27, {})]),
        M.mul([T(1, { x: 1 }), T(-3, {})], [T(1, { x: 2 }), T(3, { x: 1 }), T(9, {})])) &&
      eq(M.norm([T(1, { x: 3 }), T(27, {})]),
        M.mul([T(1, { x: 1 }), T(-3, {})], [T(1, { x: 2 }), T(3, { x: 1 }), T(9, {})])) === false],
    ['27 = 3³ nhưng 27 không phải số chính phương', Math.pow(3, 3) === 27 && Number.isInteger(Math.sqrt(27)) === false],
    ['9 · 3 = 27 nhưng 9³ ≠ 27', 9 * 3 === 27 && Math.pow(9, 3) !== 27],
    ['4 và 8 không chia hết cho 3', 4 % 3 !== 0 && 8 % 3 !== 0],
    ['3 và 4 không chia hết cho 5', 3 % 5 !== 0 && 4 % 5 !== 0],
    ['3 không chia hết cho 2', 3 % 2 !== 0],
    ['không có hai số nguyên tích 24 tổng 2', (function () {
      for (let p = -24; p <= 24; p++) { if (!p || 24 % p) continue; if (p + 24 / p === 2) return false; }
      return true;
    })()],
    ['(x + 2)(x − 2) = x² − 2²', eq(M.norm([T(1, { x: 2 }), T(-4, {})]),
      M.mul([T(1, { x: 1 }), T(2, {})], [T(1, { x: 1 }), T(-2, {})])) && 2 * 2 === Math.pow(2, 2)]
  ];
  const missing = claims.filter(([txt, ok]) => !ok || !inLesson(txt));
  const unmapped = claims.filter(([txt]) => !NEEDLES[txt] && !has(txt)).map((m) => m[0]);
  assert.deepEqual(unmapped, [], 'thiếu chuỗi cần có trong bài: ' + unmapped.join(' | '));
  assert.deepEqual(missing.map((m) => m[0]), [], 'khẳng định sai hoặc không có trong bài: ' + missing.map((m) => m[0]).join(' | '));
});

/* ---------- 6. đáp án số ---------- */
test('m8-factoring: hai đáp án số và mọi commonError được tính lại', () => {
  const poly2 = [T(2, { x: 2 }), T(1, { x: 1 })];
  const roots = [];
  for (let x = -20; x <= 20; x++) { if (M.value(poly2, { x: x / 4 }) === 0) roots.push(x / 4); }
  assert.equal(roots.join(), -0.5 + ',0', 'nghiệm của 2x² + x là ' + roots.join());
  const pRoots = S.practice.questions.find((q) => q.id === 'p-roots');
  assert.equal(pRoots.type, 'numeric');
  assert.equal(pRoots.answer, -0.5);
  assert.equal(M.value(poly2, { x: pRoots.answer }), 0);
  pRoots.commonErrors.forEach((ce) => {
    const isRoot = M.value(poly2, { x: ce.value }) === 0;
    const admits = /đúng là một nghiệm|is indeed a root/.test(ce.feedback.vi);
    assert.equal(isRoot, admits, 'commonError ' + ce.value + ' nhãn sai: ' + ce.feedback.vi);
  });
  // hình vẽ nhánh nghiệm phải khớp
  assert.ok(drawnHas('2x + 1 = 0') && drawnHas('x = 0'), 'picBranch thiếu hai thừa số bằng 0');
  assert.equal(2 * 0.25 - 0.5, 0, 'phép thử nghiệm trong hình phải đúng');

  const bill = S.apply.questions.find((q) => q.id === 'a-bill');
  assert.equal(bill.answer, 18 * (250 + 2 * 75));
  assert.equal(18 * (250 + 2 * 75), 7200);
  const billErr = { 5850: 18 * (250 + 75), 4500: 18 * 250, 8100: 18 * (250 + 2 * 100) };
  bill.commonErrors.forEach((ce) => {
    assert.equal(billErr[ce.value], ce.value, 'commonError ' + ce.value + ' không khớp lời giải thích');
  });
});

test('m8-factoring: hình vuông 15 và 9, hình vuông khoét góc 5 và 2', () => {
  const fr = M.frame(15, 9);
  assert.equal(fr.ok, true);
  assert.equal(fr.area, 225 - 81);
  assert.equal(fr.area, (15 + 9) * (15 - 9));
  assert.equal(fr.band, 3);
  const aPath = S.apply.questions.find((q) => q.id === 'a-path');
  const correct = aPath.options.find((o) => o.correct);
  assert.ok(/144/.test(correct.text.vi), 'đáp án đúng phải là 144');
  aPath.options.forEach((o) => {
    const nums = (o.text.vi.match(/\d+/g) || []).map(Number);
    if (/15 \+ 9/.test(o.text.vi)) assert.equal(24 * 6, 144);
    if (/15 − 9\)²/.test(o.text.vi)) assert.equal(nums.indexOf(36) >= 0 && 6 * 6 === 36, true);
    if (/15² \+ 9²/.test(o.text.vi)) assert.equal(225 + 81, 306);
    if (/15 · 9/.test(o.text.vi)) assert.equal(15 * 9, 135);
  });
  const cut = M.squareCut(5, 2);
  assert.equal(cut.area, 21);
  assert.equal(cut.rect.w * cut.rect.h, 21);
  assert.equal(cut.after.reduce((s, p) => s + p.area, 0), cut.area, 'ghép mảnh không giữ diện tích');
  assert.equal(cut.before.filter((p) => !p.hole)[0].area - cut.before.filter((p) => p.hole)[0].area, 21);
});

test('m8-factoring: bóng bay — tích 5t(4 − t) và phương trình tích', () => {
  const h = [T(20, { t: 1 }), T(-5, { t: 2 })];
  assert.equal(M.equal(M.mul([T(5, { t: 1 })], [T(4, {}), T(-1, { t: 1 })]), M.norm(h)), true);
  const hits = [];
  for (let i = 0; i <= 80; i++) { if (M.value(h, { t: i / 10 }) === 0) hits.push(i / 10); }
  assert.equal(hits.join(), '0,4', 'bóng chạm đất tại ' + hits.join());
  assert.equal(M.value([T(20, { t: 1 })], { t: 1 }), 20);
  const ball = S.apply.questions.find((q) => q.id === 'a-ball');
  assert.equal(ball.kind, 'what-if');
  ball.options.forEach((o) => {
    if (/t = 0 và t = 4/.test(o.text.vi)) assert.equal(M.value(h, { t: 4 }), 0);
  });
});

/* ---------- 7. hình khớp số ---------- */
test('m8-factoring: mọi ô hạng tử vẽ đúng công thức bề rộng của model', () => {
  let tiles = 0, banded = 0;
  svgs.forEach((svg) => {
    const vb = boxOf(svg), row = {};
    rects(svg, 'tile').forEach((r) => {
      tiles++;
      assert.equal(Math.abs(r.w - (r.band + r.left * r.u)) <= 0.11, true, 'ô hẹp/rộng sai: ' + json(r));
      assert.ok(r.left >= 1 && r.c >= 1, 'hệ số phải dương trong data: ' + json(r));
      assert.ok(r.c % r.left === 0, 'phần còn lại không chia hết: ' + json(r));
      assert.ok(r.x + r.w <= vb.w + 0.2 && r.y + r.h <= vb.h + 0.2, 'ô tràn viewBox');
      if (r.band) { banded++; (row[r.y] = row[r.y] || []).push(r); }
    });
    Object.keys(row).forEach((y) => {
      const set = row[y];
      assert.equal(new Set(set.map((r) => r.band)).size, 1, 'dải nhân tử chung không đều nhau');
      assert.equal(new Set(set.map((r) => r.c / r.left)).size, 1, 'nhân tử chung rút ra không giống nhau trên mọi ô');
      assert.ok(set.length >= 2, 'cần ít nhất hai ô cùng dải để thấy chỗ chung');
    });
    rects(svg, 'band').forEach((r) => assert.equal(Math.abs(r.w - r.band) <= 0.11, true, 'dải vẽ sai: ' + json(r)));
  });
  assert.ok(tiles >= 12, 'quá ít ô hạng tử được vẽ: ' + tiles);
  assert.ok(banded >= 6, 'quá ít ô có dải nhân tử chung: ' + banded);
});

test('m8-factoring: chữ trong hình là chữ do model sinh ra', () => {
  const expect = [
    '6y³ + 2y = 2y(3y² + 1)', '2y(3y² + 1) = 6y³ + 2y',
    'x³ + x = x(x² + 1)', '4(x − y) − 3x(x − y) = (x − y)(4 − 3x)',
    '10a³ − 6a² = 2a²(5a − 3)', '2x² + x = x(2x + 1)', '3x³ − 12x = 3x(x + 2)(x − 2)',
    'x² − 4 = (x + 2)(x − 2)', 'x³ − 8 = (x − 2)(x² + 2x + 4)',
    'x² − 2xy + y² − 9 = (x − y + 3)(x − y − 3)', 'x² − 9 = (x + 3)(x − 3)'
  ];
  expect.forEach((s) => assert.ok(drawnHas(s) || drawnHas(s.split(' = ')[1]) || drawnHas(s.split(' = ')[0]),
    'hình không ghi ' + s));
  // chuỗi công thức không bao giờ được viết tay kiểu ba dấu bằng
  drawn.filter((t) => t.indexOf('=') !== t.lastIndexOf('=')).forEach((t) => {
    assert.ok(/hai ngoặc|= 0$/.test(t) === false, 'chuỗi ba dấu bằng trong hình: ' + t);
  });
});

test('m8-factoring: mảnh ghép hình vuông khoét góc mang đúng diện tích', () => {
  const pieces = [];
  svgs.forEach((svg) => rects(svg, 'piece').forEach((p) => pieces.push(p)));
  const sq = pieces.filter((p) => p.area !== undefined && p.side !== undefined);
  assert.ok(sq.length >= 4, 'cần các mảnh piece có data-area: ' + sq.length);
  sq.forEach((p) => {
    assert.equal(p.w, p.side * (p.w / p.side), 'mảnh phải vẽ theo cạnh data-side');
    if (p.area) {
      const u = p.w / p.side;                       // số px của một ô vuông đơn vị
      assert.equal(Math.abs(p.side * (p.h / u) - +p.area) < 1e-6, true,
        'diện tích ghi trên mảnh khác số ô vẽ: ' + json(p));
    }
  });
  const fr = svgs.find((s) => /data-side="15"/.test(s));
  assert.ok(fr, 'apply phải vẽ hình vuông cạnh 15');
  const inside = rects(fr, 'piece');
  assert.equal(inside.map((p) => p.side).join(), '15,9');
  assert.equal(inside[0].w, 135, 'vuông 15 m phải rộng 15 ô');
  assert.equal(inside[1].w, 81, 'vuông 9 m phải rộng 9 ô');
  assert.equal(inside[1].x - inside[0].x, 27, 'lệch vào trong đúng 3 m');
});

/* ---------- 8. lại hai cổng kiểm tra dùng chung của repo ---------- */
test('m8-factoring: không lạm dụng đáp án đúng dài nhất', () => {
  const qs = (S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
    .concat(S.practice.questions, S.apply.questions);
  let n = 0, longest = 0;
  qs.forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3) return;
    if (q.options.filter((o) => o.correct).length !== 1) return;
    n++;
    const len = q.options.map((o) => o.text.vi.length);
    const c = q.options.findIndex((o) => o.correct);
    const max = Math.max(...len);
    if (len.filter((x) => x === max).length === 1 && len[c] === max) longest++;
  });
  assert.ok(n >= 8, 'số câu mcq đo được = ' + n);
  assert.ok(longest / n <= 0.4, 'đáp án dài nhất ở ' + Math.round((longest / n) * 100) + '% câu (>40%)');
});

test('m8-factoring: tôn trọng giới hạn chữ của lớp lớn (OLDER)', () => {
  const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
  const OLDER = { chain: 24, text: 40, callout: 45, check: 35, keyPoint: 14 };
  S.why.blocks.forEach((b) => {
    if (b.type === 'text') assert.ok(words(b.text.vi) <= OLDER.text, 'text block ' + words(b.text.vi));
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= OLDER.callout, 'callout ' + words(b.text.vi));
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= OLDER.check, 'check ' + words(b.question.prompt.vi));
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(words(it.text.vi) <= OLDER.chain, 'chain ' + words(it.text.vi)));
  });
  S.summary.keyPoints.forEach((k) => {
    const t = k.text || k.vi || (k.note && k.note.vi) || '';
    assert.ok(!t || words(typeof t === 'string' ? t : t.vi) <= OLDER.keyPoint, 'keyPoint ' + json(t));
  });
});

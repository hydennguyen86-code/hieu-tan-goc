/* [Qoder-dot11] Bài kiểm tra cho m8-linear-function (Toán 8 · Bài 28: hàm số bậc nhất và đồ thị).
 * Bốn việc chính:
 *  1) Khung bài hợp lệ: validate sạch, metadata song ngữ, 7 bước, links đủ hai bài trước.
 *  2) Năm cụm kỹ năng kiểu IXL phủ đủ 13 câu được chấm, mỗi câu có q.skills, đủ 7 kind,
 *     có q.variants và o.gate tự soạn (hai cơ chế chống đoán mò).
 *  3) Mọi con số được tính lại độc lập từ dữ liệu thô (d = 7 + 60t, y = −2x + 5, taxi, in áo,
 *     điện thoại) và mọi hình vẽ kiểm được bằng số (ô bảng, toạ độ điểm, đầu đoạn thẳng).
 *  4) Luật hiển thị: không glyph U+1D400–U+1D7FF, dấu trừ U+2212 trong công thức, chữ SVG ≥ 16,
 *     widget đăng ký đúng tên bài, ba task khám phá đều tick bằng ctx.done.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm8-linear-function';
const { KL, warnings } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const M = KL.widgets[ID + '/line-lab'].model;
const steps = lesson.steps;
const fs = require('fs');
const path = require('path');
const widgetSrc = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8');

/* ---------- helpers ---------- */
function walk(node, key, out) {
  if (typeof node === 'string') { if (key === 'svg') out.push(node); return out; }
  if (!node || typeof node !== 'object') return out;
  Object.keys(node).forEach((k) => walk(node[k], k, out));
  return out;
}
const allSvgs = walk(steps, null, []).concat(walk({ t: lesson.terms, v: lesson.videos }, null, []));
const scored = [];
steps.why.blocks.forEach((b) => { if (b.type === 'check') scored.push(b.question); });
steps.practice.questions.forEach((q) => scored.push(q));
steps.apply.questions.forEach((q) => scored.push(q));
const textOf = (o) => (o && o.vi !== undefined ? o.vi : String(o));
const allText = JSON.stringify({ l: lesson, w: widgetSrc });

/* ============================ 1. khung bài ============================ */
test('lesson validates with zero errors and no registry warnings', () => {
  assert.equal(KL.validate.lesson(lesson).length, 0, KL.validate.lesson(lesson).join('\n'));
  assert.equal(warnings.filter((w) => String(w).indexOf(ID) >= 0).length, 0, warnings.join('\n'));
});

test('metadata: id, version, owner, SGK reference, terms, videos', () => {
  assert.equal(lesson.id, ID);
  assert.ok(lesson.version >= 1);
  const node = KL.nodes[ID];
  assert.equal(node.owner, 'Qoder-dot11');
  assert.equal(node.prerequisites.join(), 'm8-functions-graphs');
  assert.ok(KL.util.isBi(node.title) && KL.util.isBi(node.ref));
  assert.match(node.ref.vi, /Bài 28/);
  assert.ok(lesson.minutes >= 15 && lesson.minutes <= 40);
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12);
  lesson.terms.forEach((t) => { assert.ok(KL.util.isBi(t) && KL.util.isBi(t.note || { vi: 'x', en: 'x' }), t.vi); });
  assert.ok(lesson.terms.map(textOf).join(' ').indexOf('hàm số bậc nhất') >= 0);
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  lesson.videos.forEach((v) => assert.match(v.url, /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//));
  assert.ok(lesson.videos.filter((v) => v.lang === 'vi').length >= 2);
  lesson.videos.forEach((v) => require('./helpers').assertVideo(v));
});

test('seven steps present, explore drives the real widget, summary links both prior lessons', () => {
  KL.STEPS.forEach((s) => assert.ok(steps[s], 'thiếu bước ' + s));
  assert.equal(steps.explore.widget, ID + '/line-lab');
  assert.equal(steps.explore.tasks.length, 3);
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true, t.id));
  const linked = steps.summary.links.map((l) => l.lesson);
  assert.equal(linked.slice().sort().join(), 'm8-functions-graphs,m8-linear-eq');
  assert.ok(steps.summary.keyPoints.length >= 3 && steps.summary.keyPoints.length <= 6);
  assert.ok(steps.review.cards.length >= 5 && steps.review.cards.length <= 10);
});

/* ============================ 2. cơ chế chống đoán mò ============================ */
test('five IXL clusters partition every scored question', () => {
  const CLUSTERS = {
    'nhan-dien-dang-y-=-ax-+-b': ['check-linear-form', 'which-linear'],
    'chi-ra-a-va-b': ['coefficients', 'taxi'],
    'tinh-f-x': ['value', 'bus-distance', 'shirts', 'm8-lf-whatif-value-a'],
    'tim-x-khi-biet-f-x': ['solve-for-x', 'phone-bill'],
    'diem-thuoc-do-thi-va-ve-hai-diem': ['table-error', 'on-graph', 'tilt-what-if', 'bus-graph']
  };
  const listed = [];
  Object.keys(CLUSTERS).forEach((k) => {
    CLUSTERS[k].forEach((id) => {
      assert.ok(scored.some((q) => q.id === id), k + ': không tìm thấy câu ' + id);
      listed.push(id);
    });
  });
  assert.equal(listed.length, scored.length, 'số câu xếp cụm phải bằng số câu được chấm');
  assert.equal(listed.slice().sort().join(), scored.map((q) => q.id).slice().sort().join());
});

test('every scored question carries one or two skills from the fixed list', () => {
  const ALLOWED = ['concept', 'reason', 'apply', 'visual', 'compute', 'care'];
  scored.forEach((q) => {
    assert.ok(Array.isArray(q.skills), q.id + ': thiếu q.skills');
    assert.ok(q.skills.length >= 1 && q.skills.length <= 2, q.id + ': skills phải 1–2 nhãn');
    q.skills.forEach((s) => assert.ok(ALLOWED.indexOf(s) >= 0, q.id + ': skill ' + s));
  });
  const used = scored.reduce((a, q) => a.concat(q.skills), []);
  ['concept', 'reason', 'apply', 'visual', 'compute'].forEach((s) => assert.ok(used.indexOf(s) >= 0, 'chưa dùng skill ' + s));
});

test('all seven question kinds appear, including connect to both earlier lessons', () => {
  const kinds = scored.reduce((a, q) => { a[q.kind] = (a[q.kind] || 0) + 1; return a; }, {});
  ['explain', 'find-error', 'what-if', 'real-world', 'connect', 'predict', 'compute'].forEach((k) => {
    assert.ok(kinds[k] >= 1, 'thiếu kind ' + k);
  });
  const connects = scored.filter((q) => q.kind === 'connect').map((q) => q.id).sort().join();
  assert.equal(connects, 'bus-graph,solve-for-x');
  assert.match(JSON.stringify(scored.filter((q) => q.id === 'solve-for-x')[0]), /equation|ph\u01b0\u01a1ng tr\u00ecnh/i);
  assert.match(scored.filter((q) => q.id === 'bus-graph')[0].prompt.en, /belongs|lies on|graph/i);
});

test('at least two questions rotate variants; each variant is a complete mcq', () => {
  const withVariants = scored.filter((q) => q.variants && q.variants.length);
  assert.ok(withVariants.length >= 2, 'cần ≥ 2 câu có variants');
  assert.equal(withVariants.map((q) => q.id).sort().join(), 'coefficients,shirts,value,which-linear');
  withVariants.forEach((q) => {
    q.variants.forEach((v, i) => {
      const tag = q.id + '.variants[' + i + ']';
      assert.ok(v.prompt && v.prompt.vi && v.prompt.en, tag + ': thiếu prompt');
      assert.ok(v.explain && v.explain.vi, tag + ': thiếu explain');
      assert.ok(v.options.length >= 3 && v.options.length <= 5, tag + ': số phương án');
      assert.equal(v.options.filter((o) => o.correct).length, 1, tag + ': đáp án đúng');
      v.options.forEach((o) => assert.ok(o.feedback && o.feedback.vi, tag + ': thiếu feedback'));
    });
  });
  // các variants phải đổi cách biểu diễn (công thức ↔ bảng ↔ lời văn), không chỉ đổi số
  const prompts = withVariants.map((q) => q.variants.map((v) => textOf(v.prompt)).join(' ')).join(' ');
  assert.match(prompts, /bảng|dùng điện|in áo|viết là|tăng 1/i);
});

test('at least two options carry an authored gate, each gate has exactly one correct answer', () => {
  const gated = [];
  scored.forEach((q) => {
    (q.options || []).forEach((o) => {
      if (!o.gate) return;
      gated.push(q.id);
      assert.ok(o.gate.prompt && o.gate.prompt.vi && o.gate.prompt.en, q.id + ': gate thiếu prompt');
      assert.ok(o.gate.options.length >= 2 && o.gate.options.length <= 4, q.id + ': gate 2–4 phương án');
      assert.equal(o.gate.options.filter((g) => g.correct).length, 1, q.id + ': gate phải có đúng một đáp án');
      o.gate.options.forEach((g) => assert.ok(g.text && g.text.vi && g.text.en, q.id + ': gate.option thiếu text'));
    });
  });
  assert.ok(gated.length >= 2, 'cần ≥ 2 o.gate tự soạn, hiện chỉ có ' + gated.length);
  assert.equal(gated.slice().sort().join(), 'coefficients,taxi,value,which-linear');
});

/* ============================ 3. số liệu tính lại độc lập ============================ */
test('the opening bus ride: d = 7 + 60t gives the SGK table 67, 127, 187, 247, 307', () => {
  const got = [1, 2, 3, 4, 5].map((t) => M.distance(t));
  assert.equal(got.join(), '67,127,187,247,307');
  assert.equal(M.distance(0), 7);
  assert.equal(M.distance(2), 127);
  const table = steps.why.blocks[0].items[0].svg;
  [67, 127, 187, 247, 307].forEach((d) => assert.ok(table.includes('>' + d + '</text>'), 'bảng thiếu ô ' + d));
  assert.ok((table.match(/<text/g) || []).length === 12, 'bảng 2 hàng × 6 ô = 12 chữ');
});

test('values, coefficients and points agree with the formula in every question', () => {
  assert.equal(M.valueAt(-2, 5, -3), 11);
  assert.equal(M.valueAt(-2, 5, 4), -3);
  assert.equal(M.valueAt(3, 4, 2), 10);
  assert.equal(M.onLine(-3, 1, { x: -1, y: 4 }), true);
  assert.equal(M.onLine(-3, 1, { x: 1, y: 4 }), false);
  assert.equal(M.onLine(2, 3, { x: 1, y: 5 }), true);
  const lf = M.lineFrom({ x: 0, y: 3 }, { x: 1, y: 5 });
  assert.equal(lf.a, 2);
  assert.equal(lf.b, 3);
  assert.equal(M.lineFrom({ x: 2, y: 0 }, { x: 2, y: 5 }), null);
  // bảng y = 2x − 1 có đúng một ô sai, ô x = 1
  const xs = [-1, 0, 1, 2], ys = [-3, -1, 2, 3];
  const wrong = xs.map((x, i) => (M.valueAt(2, -1, x) === ys[i] ? null : x)).filter((v) => v !== null);
  assert.equal(wrong.join(), '1');
  const bad = steps.practice.questions.filter((q) => q.id === 'table-error')[0].figure.svg;
  assert.ok(bad.includes('>2</text>') && bad.includes('stroke="#dc2626"'), 'ô sai phải khoanh đỏ');
});

test('real situations: taxi, T-shirts, phone bill all recompute', () => {
  assert.equal(M.fare(0), 11000);
  assert.equal(M.fare(3), 51500);
  assert.equal(M.cost(8), 860000);
  assert.equal((635000 - 500000) / 45000, 3);
  assert.equal(M.minutes(92000), 90);
  assert.equal(M.minutes(20000), 0);
  const taxi = steps.apply.figure.svg;
  assert.ok(taxi.includes('11 000') && taxi.includes('13 500'), 'hoá đơn phải hiện hai con số');
  assert.match(steps.apply.questions[0].options[0].text.vi, /y = 13 500x \+ 11 000/);
});

test('formula writer keeps the definition honest: a = 1, a = −1, a = 0, decimal comma', () => {
  assert.equal(M.formula(1, 1, true), 'y = x + 1');
  assert.equal(M.formula(-1, 0, true), 'y = −x');
  assert.equal(M.formula(0, 5, true), 'y = 5');
  assert.equal(M.formula(0, -3, true), 'y = −3');
  assert.equal(M.formula(0.5, 0.5, true), 'y = 0,5x + 0,5');
  assert.equal(M.formula(2, -1, true), 'y = 2x − 1');
  assert.equal(M.formula(2, -1, false), 'y = 2x − 1');
  assert.equal(M.formula(60, 7, false), 'y = 60x + 7');
  assert.equal(M.snapA(1.49), 1.5);
  assert.equal(M.snapB(-0.4), 0);
});

test('pointer pixels map to the grid column the learner sees (origin at x = 200)', () => {
  assert.equal(M.colAt(200), 0);
  assert.equal(M.colAt(300), 4);
  assert.equal(M.colAt(100), -4);
  assert.equal(M.colAt(0), M.XMIN);
  assert.equal(M.colAt(400), M.XMAX);
  assert.equal(M.rowAt(165), 0);
  assert.equal(M.rowAt(40), 5);
  assert.equal(M.rowAt(300), M.YMIN);
});

test('the Q handle always stays inside the canvas for every allowed a and b', () => {
  let off = 0;
  for (let ai = M.AMIN * 2; ai <= M.AMAX * 2; ai++) {
    for (let b = M.BMIN; b <= M.BMAX; b++) {
      const a = ai / 2;
      [1, -1].forEach((sign) => {
        const p = M.safePoint(a, b, sign);
        if (!M.inSafe(M.px(p.x), M.py(p.y))) off++;
        if (!M.onLine(a, b, { x: p.x, y: p.y }, 1e-6)) off++;
      });
      const xi = M.handleX(a, b, 1);
      if (Math.abs(xi) < 2) off++;
    }
  }
  assert.equal(off, 0, 'có điểm kéo lọt ra ngoài khung hoặc lệch đường thẳng');
});

/* ============================ 4. luật hiển thị ============================ */
test('no math-alphabet glyphs (U+1D400–U+1D7FF) anywhere in the lesson or the widget', () => {
  const bad = allText.match(/[\uD835][\uDC00-\uDFFF]/g);
  assert.equal(bad, null, (bad || []).join(' '));
});

test('formulas use U+2212 minus, never an ASCII hyphen between digits', () => {
  const texts = [];
  allSvgs.forEach((svg) => {
    const re = />([^<]*)</g;
    let m;
    while ((m = re.exec(svg))) texts.push(m[1]);
  });
  scored.forEach((q) => {
    texts.push(textOf(q.prompt));
    (q.options || []).forEach((o) => texts.push(textOf(o.text)));
  });
  steps.review.cards.forEach((c) => { texts.push(textOf(c.front), textOf(c.back)); });
  const hyphen = texts.filter((t) => /(^|[0-9\s])-[0-9]/.test(String(t)));
  assert.equal(hyphen.join(' | '), '', 'dùng − (U+2212) thay vì dấu gạch nối');
  assert.ok(texts.join(' ').indexOf('\u2212') >= 0, 'chưa thấy U+2212');
});

test('every svg label is at least 16px and the widget frame is 400 wide', () => {
  // dòng EN do KL.svg.t vế nhỏ hơn (0,8 lần) — chỉ kiểm chữ VI và số trung tính
  const sizes = [];
  allSvgs.forEach((svg) => {
    const re = /<text([^>]*)>/g;
    let m;
    while ((m = re.exec(svg))) {
      if (/class="en"/.test(m[1])) continue;
      const f = /font-size="([\d.]+)"/.exec(m[1]);
      if (f) sizes.push(Number(f[1]));
    }
  });
  assert.ok(sizes.length > 60, 'quét được ' + sizes.length + ' nhãn');
  const small = sizes.filter((s) => s < 16);
  assert.equal(small.length, 0, 'chữ nhỏ nhất: ' + Math.min.apply(null, sizes));
  assert.match(widgetSrc, /W: 400, H: 330/);
  const wSizes = (widgetSrc.match(/size: (\d+)/g) || []).map((s) => Number(s.match(/\d+/)[0]));
  assert.ok(wSizes.every((s) => s >= 16), 'widget: ' + wSizes.join(','));
});

test('widget: registered under the lesson id, three explore tasks tick from real interactions', () => {
  assert.ok(KL.widgets[ID + '/line-lab'], 'widget chưa đăng ký');
  assert.equal(typeof KL.widgets[ID + '/line-lab'], 'function');
  steps.explore.tasks.forEach((t) => {
    assert.ok(widgetSrc.includes("ctx.done('" + t.id + "')"), 'thiếu ctx.done cho ' + t.id);
  });
  assert.equal((widgetSrc.match(/ctx\.done\(/g) || []).length, 3);
  assert.ok(widgetSrc.includes("'handle-a'") && widgetSrc.includes("'handle-b'"), 'hai điểm kéo phải có data-role');
  assert.ok(widgetSrc.includes('S.drag(svg, handleP') && widgetSrc.includes('S.drag(svg, handleQ'), 'phải dùng KL.svg.drag thật');
  assert.equal(widgetSrc.includes('fetch(') || widgetSrc.includes('XMLHttpRequest'), false);
  assert.ok(widgetSrc.includes('data-hit'), 'nút kiểm tra điểm phải trả kết quả tức thì');
});

test('vi and en share the same numbers in every prompt, option and figure alt', () => {
  const digits = (raw) => {
    let t = String(raw);
    while (/(\d) (\d)/.test(t)) t = t.replace(/(\d) (\d)/g, '$1$2');   // 13 500 = 13500
    t = t.replace(/(\d),(\d)/g, '$1.$2');                                // 0,5 = 0.5
    return (t.match(/\d+(?:\.\d+)?/g) || []).join('#');
  };
  scored.forEach((q) => {
    assert.equal(digits(q.prompt.vi), digits(q.prompt.en), q.id + ': prompt lệch số');
    (q.options || []).forEach((o, i) => {
      assert.equal(digits(o.text.vi), digits(o.text.en), q.id + '[' + i + ']: option lệch số');
    });
    if (q.figure) assert.equal(digits(q.figure.alt.vi), digits(q.figure.alt.en), q.id + ': alt lệch số');
  });
});

/* ================= nguồn mở đợt 3 (nhóm N) ================= */
const bigFonts = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: why figure m8-lf-chain-table-line — the table of y = 2x + 1 and the same four points, 26 px per unit, on one line', () => {
  assert.ok(lesson.version >= 5);
  const blocks = steps.why.blocks;
  assert.ok(blocks.length <= 14);
  const i = blocks.findIndex((b) => b.type === 'figure' && b.id === 'm8-lf-chain-table-line');
  assert.ok(i > 0);
  assert.equal(blocks[i - 1].type, 'check'); assert.equal(blocks[i - 1].question.id, 'check-linear-form');
  const svg = blocks[i].svg;
  const rows = [...svg.matchAll(/class="row" data-x="(-?\d+)" data-y="(-?\d+)"/g)].map((m) => [+m[1], +m[2]]);
  assert.deepEqual(rows, [[-1, -1], [0, 1], [1, 3], [2, 5]]);
  rows.forEach(([x, y]) => assert.equal(y, 2 * x + 1));
  const pts = [...svg.matchAll(/class="lf-pt" data-x="(-?\d+)" data-y="(-?\d+)" cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
  assert.deepEqual(pts.map((p) => [p[0], p[1]]), rows, 'one point per row of the table');
  pts.forEach(([x, y, cx, cy]) => { assert.equal(cx, 268 + 26 * x); assert.equal(cy, 152 - 26 * y); });
  // the four points are collinear and the drawn line passes through them
  const [x1, y1, x2, y2] = svg.match(/class="lf-line" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/).slice(1).map(Number);
  pts.forEach(([, , cx, cy]) => assert.ok(Math.abs((x2 - x1) * (cy - y1) - (y2 - y1) * (cx - x1)) / Math.hypot(x2 - x1, y2 - y1) < 0.5, 'on the line'));
  assert.ok(Math.min(...pts.map((p) => p[3])) >= 18, 'inside the card');
  assert.match(svg, />\(0; 1\)</);
  bigFonts(svg);
});

test('nguồn mở đợt 3: m8-lf-whatif-value-a — g(x) = 2x + 5 gives g(−3) = −1 (11 is the old f(−3), −11 flips everything); the picture keeps "?"', () => {
  const q = scored.find((x) => x.id === 'm8-lf-whatif-value-a');
  assert.ok(q && q.kind === 'what-if');
  const pq = steps.practice.questions;
  assert.equal(pq.indexOf(q), pq.findIndex((x) => x.id === 'solve-for-x') + 1);
  assert.ok(pq.length <= 8);
  const f = (x) => -2 * x + 5, g = (x) => 2 * x + 5;
  assert.equal(f(-3), 11); assert.equal(g(-3), -1);
  assert.equal(-6 - 5, -11, 'the trap −11');
  const ok = q.options.filter((o) => o.correct);
  assert.equal(ok.length, 1); assert.equal(ok[0].text.en, '−1');
  const svg = q.figure.svg;
  assert.match(svg, />g\(−3\) = \?</); assert.match(svg, />f\(−3\) = 11</);
  assert.doesNotMatch(svg, />[^<]*= −1</, 'the answer is not drawn');
  bigFonts(svg);
});

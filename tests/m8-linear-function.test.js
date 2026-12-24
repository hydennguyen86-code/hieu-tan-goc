/* [Qoder-dot11] Bài kiểm tra cho m8-linear-function (Toán 8 · Bài 28: hàm số bậc nhất và đồ thị).
 * Bốn việc chính:
 *  1) Khung bài hợp lệ: validate sạch, metadata song ngữ, 7 bước, links đủ hai bài trước.
 *  2) Năm cụm kỹ năng kiểu IXL phủ đủ 13 câu được chấm, mỗi câu có q.skills, đủ 7 kind,
 *     có q.variants và o.gate tự soạn (hai cơ chế chống đoán mò).
 *  3) Mọi con số được tính lại độc lập từ dữ liệu thô (d = 9 + 50t, d = 7 + 60t, y = −2x + 5, taxi, in áo,
 *     điện thoại) và mọi hình vẽ kiểm được bằng số (ô bảng, toạ độ điểm, đầu đoạn thẳng, hệ số góc).
 *  4) Luật hiển thị: không glyph U+1D400–U+1D7FF, dấu trừ U+2212 trong công thức, luật 91 SVG (cỡ chữ, 4 mép, chồng chữ),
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
  assert.equal(lesson.version, 6);
  const node = KL.nodes[ID];
  assert.equal(node.owner, 'Qoder-dot11');
  assert.equal(node.prerequisites.join(), 'm8-functions-graphs');
  assert.ok(KL.util.isBi(node.title) && KL.util.isBi(node.ref));
  assert.match(node.ref.vi, /Bài 28/);
  /* nguồn sách ghi ở đầu hai tệp và ở hai thẻ ôn */
  const lessonSrc = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(lessonSrc.slice(0, 600), /SGK Toán 8 tập hai, Chương VII Bài 28: trang in 47–50 = trang PDF 48–51/);
  assert.match(widgetSrc.slice(0, 300), /SGK Toán 8 tập hai, Bài 28, trang in 47–50 = PDF 48–51/);
  const card = (id) => steps.review.cards.find((c) => c.id === id).back;
  assert.match(card('dang-chung').vi, /SGK Toán 8 tr\. 47/); assert.match(card('dang-chung').en, /p\. 47/);
  assert.match(card('ve-bao-nhieu-diem').vi, /SGK tr\. 49/); assert.match(card('ve-bao-nhieu-diem').en, /p\. 49/);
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
test('opening coach d = 9 + 50t and apply bus d = 7 + 60t both recompute cleanly', () => {
  const hookGot = [1, 2, 3, 4, 5].map((t) => 9 + 50 * t);
  assert.equal(hookGot.join(), '59,109,159,209,259');
  assert.equal(9 + 50 * 2, 109);
  const table = steps.why.blocks[0].items[0].svg;
  hookGot.forEach((d) => assert.ok(table.includes('>' + d + '</text>'), 'bảng thiếu ô ' + d));
  assert.ok((table.match(/<text/g) || []).length === 12, 'bảng 2 hàng × 6 ô = 12 chữ');
  // apply bus ride d = 7 + 60t
  const got = [1, 2, 3, 4, 5].map((t) => M.distance(t));
  assert.equal(got.join(), '67,127,187,247,307');
  assert.equal(M.distance(0), 7);
  assert.equal(M.distance(2), 127);
  assert.equal(M.distance(3), 187);
  // bus-distance: xe tải lúc 8 giờ cách 52 km, 45 km/h, hỏi lúc 11 giờ
  const bd = steps.apply.questions.find((q) => q.id === 'bus-distance');
  const n = bd.prompt.vi.match(/\d+/g).map(Number);
  assert.deepEqual(n, [8, 52, 45, 11]);
  assert.deepEqual(Array.from(bd.options, (o) => o.text.vi), [n[1] + n[2] * (n[3] - n[0]), n[2] * (n[3] - n[0]), n[1] + n[2] * n[3]].map((k) => k + ' km'));
  assert.match(bd.prompt.vi, /^Giả sử/); assert.match(bd.prompt.en, /^Suppose/);
  // bus-graph SVG line matches slope 60 km/h on (sx=86, sy=0.72)
  const bgSvg = steps.apply.questions.find((q) => q.id === 'bus-graph').figure.svg;
  const mLine = bgSvg.match(/class="bg-line" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/);
  assert.ok(mLine, 'bus-graph phải vẽ đường thẳng thật');
  const dx = Number(mLine[3]) - Number(mLine[1]);
  const dy = Number(mLine[2]) - Number(mLine[4]);
  assert.ok(Math.abs((dy / 0.72) / (dx / 86) - 60) < 0.05, 'độ dốc đồ thị d = 7 + 60t phải là 60');
  assert.equal(bgSvg.includes('127'), false, 'hình bus-graph không lộ đáp án 127');
  assert.equal(steps.hook.figure.svg.includes('9 + 50t'), false, 'hình mở bài không viết sẵn công thức');
});

test('values, coefficients and points agree with the formula in every question', () => {
  const Q = (id) => scored.find((q) => q.id === id), right = (q) => q.options.find((o) => o.correct).text.vi, neg = (n) => String(n).replace('-', '−');
  // value: f(x) = −4x − 1 tại −3 và 4; lựa chọn sai đúng là lỗi mà phản hồi nói tới
  const v = Q('value');
  assert.match(v.prompt.vi, /f\(x\) = −4x − 1\. Tính f\(−3\)/);
  assert.deepEqual(Array.from(v.options, (o) => o.text.vi), [-4 * -3 - 1, -4 * 3 - 1, -4 * -3 + 1].map(neg));
  assert.deepEqual(Array.from(v.variants[0].options, (o) => o.text.vi), [-4 * 4 - 1, 4 * 4 - 1, -4 * 4 + 1, 4 * 4 + 1].map(neg));
  assert.equal(right(v), '11'); assert.equal(right(v.variants[0]), '−17');
  // tilt-what-if: b = −2, a từ 1 lên 3, x = 2
  const t = Q('tilt-what-if');
  assert.match(t.prompt.vi, /b = −2 và tăng a từ 1 lên 3.*hoành độ 2/);
  assert.equal(right(t), 'Lên cao thêm ' + (M.valueAt(3, -2, 2) - M.valueAt(1, -2, 2)) + ' đơn vị');
  assert.equal(M.valueAt(3, -2, 0), M.valueAt(1, -2, 0), 'chỉ điểm trên trục tung đứng yên');
  // solve-for-x
  assert.equal(-2 * -3.5 + 5, 12);
  // check-linear-form: chỉ m ≠ 2 đúng với mọi m; "m ≠ 0" loại nhầm m = 0 và nhận nhầm m = 2
  const chk = Q('check-linear-form'), rule = { 'm ≠ 2': (m) => m !== 2, 'm = 2': (m) => m === 2, 'm ≠ 0': (m) => m !== 0 };
  chk.options.forEach((o) => assert.equal([-3, 0, 1, 2, 5].every((m) => rule[o.text.vi](m) === (m - 2 !== 0)), !!o.correct, o.text.vi));
  assert.equal(M.valueAt(3, 4, 2), 10);
  // on-graph: y = −3x + 2, point (−2; 8)
  assert.equal(M.onLine(-3, 2, { x: -2, y: 8 }), true);
  assert.equal(M.onLine(-3, 2, { x: 2, y: 8 }), false);
  assert.equal(M.onLine(-3, 2, { x: -2, y: 4 }), false);
  assert.equal(M.onLine(-3, 2, { x: 2, y: -8 }), false);
  assert.equal(M.onLine(2, 3, { x: 1, y: 5 }), true);
  const lf = M.lineFrom({ x: 0, y: 3 }, { x: 1, y: 5 });
  assert.equal(lf.a, 2);
  assert.equal(lf.b, 3);
  assert.equal(M.lineFrom({ x: 2, y: 0 }, { x: 2, y: 5 }), null);
  // bảng y = 4x − 3 có đúng một ô sai, đọc từ chính hình; hình không tô hay khoanh ô nào
  const te = Q('table-error'), bad = te.figure.svg;
  const cells = [...bad.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1].replace('−', '-'));
  const xs = cells.slice(2).filter((_, k) => k % 2 === 0).map(Number), ys = cells.slice(2).filter((_, k) => k % 2 === 1).map(Number);
  assert.deepEqual(xs, [0, 1, 2, 3]); assert.deepEqual(ys, [-3, 1, 6, 9]);
  const wrong = xs.filter((x, k) => M.valueAt(4, -3, x) !== ys[k]);
  assert.deepEqual(wrong, [2]); assert.equal(right(te), 'Ô x = ' + wrong[0]);
  assert.doesNotMatch(bad, /#dc2626|#fee2e2/, 'hình không được tô đỏ ô sai');
  assert.doesNotMatch(te.figure.alt.vi + te.figure.alt.en, /đỏ|khoanh|red|ring/i, 'lời tả hình không chỉ ra ô sai');
  assert.equal((bad.match(/<rect/g) || []).length, 2, 'chỉ có nền thẻ và một khung bảng');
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
  assert.equal(taxi.includes('13 500x'), false, 'hoá đơn không in sẵn công thức đáp án');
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

/* ============================ 4. luật hiển thị & Luật 91 SVG ============================ */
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

/* ================= Luật 91: đo MỌI hình của bài và các trạng thái chính của thí nghiệm =================
 * Bề rộng chữ = số kí tự × 0,55 × cỡ chữ. Đo riêng ba chế độ: chỉ Việt, chỉ Anh (js/svg.js kéo dòng Anh lên chỗ dòng Việt), cả hai.
 * Bắt: khung rộng quá 400; tràn bốn mép (cộng cả <g transform="translate">); chữ Việt < 21, chữ Anh và công thức < 18; hai dòng Việt, Anh
 * sát nhau; hai nhãn đè nhau; chữ đè nét vẽ hoặc đè khung; chữ sát mép ô; chữ trung lập có tiếng Việt hoặc số thập phân dấu phẩy.
 * Dòng Anh lớp en-swap nằm đúng chỗ dòng Việt và chỉ hiện ở chế độ chỉ tiếng Anh (css/app.css).
 * Đường kẻ ô nhạt của mặt phẳng toạ độ (GRID91) được phép đi sau số có viền trắng; trục và đồ thị thì không. */
const GRID91 = ['#dbe3ec', '#e2e8f0'];
const VN91 = /[ăâđêôơưàáảãạắằẳẵặấầẩẫậèéẻẽẹếềểễệìíỉĩịòóỏõọốồổỗộớờởỡợùúủũụứừửữựỳýỷỹỵ]/i;
const attr91 = (tag, k) => { const m = new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(tag); return m ? m[1] : null; };
const num91 = (tag, k, d) => { const v = parseFloat(attr91(tag, k)); return Number.isNaN(v) ? d : v; };
function seg91(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function path91(d) {   // điểm cách nhau khoảng 2 px dọc theo đường M L H V C Q T A Z (tuyệt đối và tương đối)
  const tk = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)/g) || [], out = [];
  let i = 0, at = [0, 0], start = at, q = null, cmd = '';
  const n = () => parseFloat(tk[i++]);
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
    const up = cmd.toUpperCase(), o = cmd !== up ? at : [0, 0], pt = () => [o[0] + n(), o[1] + n()];
    let to, q2 = null;
    if (up === 'Z') { out.push(...seg91(at, start)); at = start; q = null; continue; }
    if (up === 'M') { at = start = pt(); q = null; cmd = cmd === 'm' ? 'l' : 'L'; continue; }
    if (up === 'L') { to = pt(); out.push(...seg91(at, to)); }
    else if (up === 'H') { to = [o[0] + n(), at[1]]; out.push(...seg91(at, to)); }
    else if (up === 'V') { to = [at[0], o[1] + n()]; out.push(...seg91(at, to)); }
    else if (up === 'Q' || up === 'T') {
      const c = up === 'Q' ? pt() : (q ? [2 * at[0] - q[0], 2 * at[1] - q[1]] : at); to = pt(); q2 = c;
      for (let k = 0; k <= 30; k++) { const t = k / 30, u = 1 - t; out.push([0, 1].map((j) => u * u * at[j] + 2 * u * t * c[j] + t * t * to[j])); }
    } else if (up === 'C') {
      const c = pt(), e = pt(); to = pt();
      for (let k = 0; k <= 40; k++) { const t = k / 40, u = 1 - t; out.push([0, 1].map((j) => u * u * u * at[j] + 3 * u * u * t * c[j] + 3 * u * t * t * e[j] + t * t * t * to[j])); }
    } else if (up === 'A') {                      // cung tròn (hai bán kính bằng nhau): tâm tính từ hai đầu cung và hai cờ
      const r = n(), r2 = n(); n(); const large = n(), sweep = n(); to = pt();
      if (Math.abs(r - r2) > 1e-9) throw new Error('path91: chỉ đo cung tròn');
      const dx = to[0] - at[0], dy = to[1] - at[1], c = Math.hypot(dx, dy), k = Math.sqrt(Math.max(0, r * r - c * c / 4)) * (large === sweep ? -1 : 1);
      const cx = (at[0] + to[0]) / 2 - k * dy / c, cy = (at[1] + to[1]) / 2 + k * dx / c, a0 = Math.atan2(at[1] - cy, at[0] - cx);
      let da = Math.atan2(to[1] - cy, to[0] - cx) - a0;
      if (sweep && da < 0) da += 2 * Math.PI; if (!sweep && da > 0) da -= 2 * Math.PI;
      const steps = Math.max(4, Math.ceil(Math.abs(da) * r / 2));
      for (let j = 0; j <= steps; j++) out.push([cx + r * Math.cos(a0 + da * j / steps), cy + r * Math.sin(a0 + da * j / steps)]);
    } else throw new Error('path91: chưa đo lệnh ' + cmd);
    at = to; q = q2;
  }
  return out;
}
function outline91(kind, a) {
  if (kind === 'line') return seg91([num91(a, 'x1', 0), num91(a, 'y1', 0)], [num91(a, 'x2', 0), num91(a, 'y2', 0)]);
  if (kind === 'rect') {
    const x = num91(a, 'x', 0), y = num91(a, 'y', 0), r = x + num91(a, 'width', 0), b = y + num91(a, 'height', 0);
    return [[[x, y], [r, y]], [[r, y], [r, b]], [[r, b], [x, b]], [[x, b], [x, y]]].flatMap((s) => seg91(s[0], s[1]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = num91(a, kind === 'circle' ? 'r' : 'rx', 0), ry = num91(a, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 72 }, (_, i) => [num91(a, 'cx', 0) + rx * Math.cos(i * Math.PI / 36), num91(a, 'cy', 0) + ry * Math.sin(i * Math.PI / 36)]);
  }
  if (kind === 'polygon') { const p = attr91(a, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number)); return p.flatMap((v, i) => seg91(v, p[(i + 1) % p.length])); }
  return path91(attr91(a, 'd'));
}
function scan91(svg) {
  const shapes = [], texts = [], groups = [], stack = [{ x: 0, y: 0, bi: null }];
  const re = /<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|path)\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g;
  let m, order = 0;
  const move = (top, tag) => {
    const tr = attr91(tag, 'transform');
    if (!tr) return { x: top.x, y: top.y };
    const v = /^translate\((-?[\d.]+)(?:[\s,]+(-?[\d.]+))?\)$/.exec(tr.trim());
    if (!v) throw new Error('scan91: chưa đo transform ' + tr);
    return { x: top.x + parseFloat(v[1]), y: top.y + parseFloat(v[2] || 0) };
  };
  while ((m = re.exec(svg))) {
    const top = stack[stack.length - 1];
    order++;
    if (m[0] === '</g>') { stack.pop(); continue; }
    if (m[1] !== undefined) {
      const cls = (attr91(m[1], 'class') || '').split(/\s+/);
      const bi = cls.includes('bi-svg') ? { same: cls.includes('bi-same'), texts: [] } : top.bi;
      if (bi && bi !== top.bi) groups.push(bi);
      stack.push(Object.assign(move(top, m[1]), { bi }));
    } else if (m[2]) {
      const o = move(top, m[3]), p = outline91(m[2], m[3]).map((v) => [v[0] + o.x, v[1] + o.y]);
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attr91(m[3], 'fill');
      shapes.push({ order, kind: m[2], a: m[3], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), paper: m[2] === 'rect' && fill === '#ffffff' && !attr91(m[3], 'stroke'), faint: m[2] === 'line' && GRID91.includes(attr91(m[3], 'stroke')),
        solid: (m[2] === 'rect' || m[2] === 'circle') && fill && fill !== 'none', half: attr91(m[3], 'stroke') && attr91(m[3], 'stroke') !== 'none' ? num91(m[3], 'stroke-width', 1) / 2 : 0 });
    } else {
      const o = move(top, m[4]), txt = m[5].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
      if (/<tspan[^>]*\s(?:x|y|dx|dy)=/.test(m[5])) throw new Error('scan91: chưa đo tspan nhiều dòng "' + txt + '"');
      if (!txt) continue;
      const cls = (attr91(m[4], 'class') || '').split(/\s+/);
      const t = { txt, x: o.x + num91(m[4], 'x', 0), y: o.y + num91(m[4], 'y', 0), fs: num91(m[4], 'font-size', 16), anchor: attr91(m[4], 'text-anchor') || 'start',
        lang: cls.includes('vi') ? 'vi' : cls.includes('en') ? 'en' : '', bi: top.bi, swap: cls.includes('en-swap') };
      texts.push(t);
      if (top.bi) top.bi.texts.push(t);
    }
  }
  return { shapes, texts, groups };
}
function checkSvgRule91(svg, name) {
  const errs = [], add = (s) => { if (!errs.includes(name + ': ' + s)) errs.push(name + ': ' + s); };
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  if (!vb) return [name + ': missing viewBox'];
  const W = +vb[1], H = +vb[2], { shapes, texts, groups } = scan91(svg);
  if (W > 400.01) add('viewBox width ' + W + ' > 400');
  if (/NaN|undefined|&amp;amp;/.test(svg)) add('NaN, undefined or double-escaped &');
  groups.forEach((g) => {
    const vi = g.texts.find((t) => t.lang === 'vi'), en = g.texts.find((t) => t.lang === 'en');
    if (!vi && !en) return;                       // cùng một chữ cho cả hai thứ tiếng: không mang lớp, hiện ở mọi chế độ
    if (!vi || !en) { add('bi-svg missing .vi or .en "' + g.texts.map((t) => t.txt).join('|') + '"'); return; }
    if (vi.txt === en.txt) add('same text twice "' + vi.txt + '"');
    if (en.swap ? en.y !== vi.y || en.x !== vi.x : en.y - vi.y < 1.15 * vi.fs - 0.01) add('bi-svg gap ' + (en.y - vi.y) + ' "' + vi.txt + '"');
    en.pair = vi;
  });
  texts.forEach((t) => {
    if (t.lang && !t.bi) add('vi/en class outside bi-svg "' + t.txt + '"');
    if (t.fs < (t.lang === 'vi' ? 21 : 18) - 1e-6) add((t.lang || 'neutral') + ' font ' + t.fs + ' too small "' + t.txt + '"');
    if (!t.lang && (VN91.test(t.txt) || /\d,\d/.test(t.txt) || /[a-z]{2}/i.test(t.txt.replace(/(?<![a-z])(?:km\/h|km|cm|AD|BC|AC|BD|xy|ax|đ)\b/gi, '')))) add('neutral text needs vi/en "' + t.txt + '"');
    if (t.lang === 'en' && (VN91.test(t.txt) || /\d,\d(?!\d\d)/.test(t.txt))) add('Vietnamese or decimal comma in EN "' + t.txt + '"');
    if (t.lang === 'vi' && /\d\.\d/.test(t.txt)) add('decimal point in VI "' + t.txt + '"');
  });
  const walls = shapes.filter((s) => s.kind === 'rect' && s.r - s.l > 24 && s.b - s.t > 20 && s.r - s.l < W - 1 && !s.paper);
  const drawn = shapes.filter((s) => !s.faint && !(s.kind === 'rect' && (s.r - s.l >= W - 1 || s.paper)));   // nền trắng không viền của lưới không phải là nét
  ['vi', 'en', 'both'].forEach((mode) => {
    const on = texts.filter((t) => mode === 'both' ? !t.swap : !t.lang || t.lang === mode).map((t) => {
      const up = mode === 'en' && t.pair, y = up ? t.pair.y : t.y, fs = up ? t.pair.fs : t.fs, w = t.txt.length * t.fs * 0.55;
      const l = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x;
      return { t, txt: t.txt, y, fs, l, r: l + w, top: y - fs * 0.85, bot: y + fs * 0.25, hi: y - fs * 0.74, lo: y + fs * 0.2 };
    });
    on.forEach((a, i) => {
      if (a.l < 2) add('clip left "' + a.txt + '" ' + a.l.toFixed(1));
      if (a.r > W - 2) add('clip right "' + a.txt + '" ' + a.r.toFixed(1));
      if (a.top < 2) add('clip top "' + a.txt + '" ' + a.top.toFixed(1));
      if (a.bot > H - 2) add('clip bottom "' + a.txt + '" ' + a.bot.toFixed(1));
      on.slice(i + 1).forEach((b) => {
        if (a.l < b.r - 0.5 && b.l < a.r - 0.5 && a.top < b.bot - 0.5 && b.top < a.bot - 0.5) add('overlap (' + mode + ') "' + a.txt + '" & "' + b.txt + '"');
      });
      const cx = (a.l + a.r) / 2, cy = (a.hi + a.lo) / 2;
      const box = walls.filter((s) => cx > s.l && cx < s.r && cy > s.t && cy < s.b).sort((p, q) => (p.r - p.l) * (p.b - p.t) - (q.r - q.l) * (q.b - q.t))[0];
      if (box && (a.l < box.l + 4 || a.r > box.r - 4)) add('too close to its box (' + mode + ') "' + a.txt + '"');
      const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= a.l && s.r >= a.r && s.t <= a.hi && s.b >= a.lo).map((s) => s.order));
      const hit = drawn.find((s) => s.order > back && s.p.some((p) => p[0] > a.l + 1 - s.half && p[0] < a.r - 1 + s.half && p[1] > a.hi + 1 - s.half && p[1] < a.lo - 1 + s.half));
      if (hit) add('text over a drawn ' + hit.kind + ' (' + mode + ') "' + a.txt + '"');
    });
  });
  return errs;
}
function allSvgs91(root) {
  const out = [];
  (function walk(node, key) {
    if (!node || typeof node !== 'object') return;
    if (typeof node.svg === 'string') out.push([key, node.svg]);
    Object.keys(node).forEach((k) => { if (k !== 'svg') walk(node[k], key + '.' + ((node[k] && node[k].id) || k)); });
  })(root, 'L');
  return out;
}
function negatives91() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const tx = (x, y, s, fs, an) => '<text x="' + x + '" y="' + y + '" font-size="' + (fs || 21) + '" text-anchor="' + (an || 'middle') + '">' + (s || '1234') + '</text>';
  const bi = (viFs, enFs, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="200" y="40" font-size="' + viFs + '" text-anchor="middle">' + (vi || 'Nước') + '</text><text class="en" x="200" y="' + enY + '" font-size="' + enFs + '" text-anchor="middle">' + (en || 'Water') + '</text></g>';
  const box = (x, y, w, h) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#000" stroke-width="2"/>';
  assert.deepEqual(checkSvgRule91(svg(box(100, 10, 200, 90) + '<g transform="translate(0,6)">' + bi(21, 18, 66) + '</g>'), 'pos'), [], 'a good figure passes');
  assert.deepEqual(checkSvgRule91(svg('<line x1="10" y1="50" x2="390" y2="50" stroke="#000"/><circle cx="200" cy="50" r="24" fill="#fff"/>' + tx(200, 57, '7')), 'pos2'), [], 'a filled plate hides the line under the text');
  const bad = (s, re, why) => { const e = checkSvgRule91(s, 'neg'); assert.ok(e.some((x) => re.test(x)), why + ' was not caught: ' + JSON.stringify(e)); };
  bad(svg(tx(200, 50), 420), /viewBox width/, 'wide viewBox');
  bad(svg(bi(16, 18, 66)), /vi font 16/, 'small VI');
  bad(svg(bi(21, 16, 66)), /en font 16/, 'small EN');
  bad(svg(tx(200, 50, '12', 17)), /neutral font 17/, 'small neutral text');
  bad(svg(bi(21, 18, 55)), /bi-svg gap/, 'tight VI-EN gap');
  bad(svg(tx(395, 50)), /clip right/, 'right edge');
  bad(svg(tx(10, 50)), /clip left/, 'left edge');
  bad(svg(tx(200, 14)), /clip top/, 'top edge');
  bad(svg(tx(200, 117)), /clip bottom/, 'bottom edge');
  bad(svg('<g transform="translate(180,0)"><g transform="translate(200,0)">' + tx(5, 50) + '</g></g>'), /clip right/, 'text inside translated groups');
  bad(svg(tx(200, 50) + tx(200, 55)), /overlap \(vi\)/, 'two labels on top of each other');
  bad(svg(bi(21, 18, 66, 'Nước', 'Water in the river') + tx(300, 40)), /overlap \(en\)/, 'overlap seen in EN-only mode');
  bad(svg(bi(21, 18, 66) + tx(200, 70)), /overlap \(both\)/, 'overlap seen only in VI+EN mode');
  bad(svg(tx(200, 50) + '<line x1="190" y1="10" x2="205" y2="90" stroke="#000"/>'), /over a drawn line/, 'text over a line');
  bad(svg(tx(200, 50) + '<path d="M150 46 Q200 40 250 46"/>'), /over a drawn path/, 'text over a curve');
  bad(svg('<path d="M180,46 A20,20 0 0 1 220,46" fill="none" stroke="#000"/>' + tx(200, 40, '7')), /over a drawn path/, 'text over an angle arc');
  assert.deepEqual(checkSvgRule91(svg('<line x1="10" y1="45" x2="390" y2="45" stroke="#dbe3ec"/>' + tx(200, 50)), 'pos3'), [], 'a pale grid line may pass behind a number');
  bad(svg(box(180, 20, 40, 60) + tx(200, 50, '123456')), /over a drawn rect/, 'text over its frame');
  bad(svg(box(170, 20, 50, 60) + tx(195, 50)), /too close to its box/, 'text too close to its frame');
  bad(svg(tx(200, 50, 'Nước lặng')), /neutral text/, 'Vietnamese without vi/en class');
  bad(svg(tx(200, 50, 'hai')), /neutral text/, 'Vietnamese word without marks');
  bad(svg(tx(200, 50, '2,5')), /neutral text/, 'decimal comma in neutral text');
  bad(svg(bi(21, 18, 66, '2,5 g', '2,5 grams')), /decimal comma in EN/, 'decimal comma in EN');
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="50" font-size="21" text-anchor="middle">Nước</text></g>'), /missing .vi or .en/, 'no English twin');
}

/* ================= Chạy thí nghiệm thật trong DOM giả ================= */
function fakeDocument() {
  const TextNode = function (t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; };
  Object.defineProperty(TextNode.prototype, 'textContent', { get() { return this.value; } });
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = { setProperty() {}, removeProperty() {} }; this.html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get childNodes() { return this.children; }
    get parentNode() { return this.parent; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const s = this, has = (c) => s.className.split(' ').includes(c), set = (c, on) => { s.className = s.className.split(' ').filter((x) => x && x !== c).concat(on ? [c] : []).join(' '); }; return { add: (c) => set(c, true), remove: (c) => set(c, false), contains: has, toggle: (c, on) => set(c, on === undefined ? !has(c) : on) }; }
    get innerHTML() { return this.html; }
    set innerHTML(v) { this.children = []; this.html = String(v); }
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'disabled') this.disabled = true; }
    removeAttribute(k) { delete this.attrs[k]; if (k === 'disabled') this.disabled = false; }
    hasAttribute(k) { return k in this.attrs; }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { this.appendChild(c); if (ref) this.children.splice(this.children.indexOf(ref), 0, this.children.pop()); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this.html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    querySelector() { return null; }
    focus() {} setPointerCapture() {}
    getScreenCTM() { return { inverse: () => null }; }             // 1 px màn hình = 1 đơn vị viewBox
    createSVGPoint() { return { x: 0, y: 0, matrixTransform() { return { x: this.x, y: this.y }; } }; }
    /** kéo thật: nhấn đúng tay cầm, đi qua các điểm, thả ở điểm cuối */
    pointer(pts) {
      const at = [+this.attrs.cx, +this.attrs.cy], fire = (t, p) => (this.listeners[t] || []).forEach((f) => f({ pointerId: 1, clientX: p[0], clientY: p[1], preventDefault() {} }));
      fire('pointerdown', at); pts.forEach((p) => fire('pointermove', p)); fire('pointerup', pts[pts.length - 1] || at);
    }
    key(k) { (this.listeners.keydown || []).forEach((f) => f({ key: k, preventDefault() {} })); }
    release() { (this.listeners.change || []).forEach((f) => f({ target: this })); }
  }
  return { createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t), createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'), getElementById: () => null, head: new Node('head') };
}
function findAll(node, pred, out) {
  out = out || [];
  if (node.tag !== '#text' && pred(node)) out.push(node);
  node.children.forEach((c) => findAll(c, pred, out));
  return out;
}
function markup(n) {   // cây DOM giả -> chuỗi SVG, để đo bằng cùng một phép kiểm
  if (n.tag === '#text') return String(n.value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return '<' + n.tag + Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('') + '>' + n.html + n.children.map(markup).join('') + '</' + n.tag + '>';
}
function mount(name) {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach(env.run);
  const done = [], host = env.ctx.document.createElement('div');
  env.ctx.KL.widgets[ID + '/' + name](host, { lessonId: ID, props: {}, done: (id) => done.push(id), grade: 8 });
  const by = (k, v) => { const r = findAll(host, (n) => n.getAttribute(k) === v); assert.equal(r.length, 1, k + '=' + v + ' x' + r.length); return r[0]; };
  const click = (n, target) => { assert.ok(!n.disabled, 'the button is disabled'); assert.ok(!n.hidden, 'the button is hidden'); (n.listeners.click || []).concat(n.onclick || []).forEach((fn) => fn({ target: target || n, currentTarget: n, preventDefault() {} })); };
  return { done, host, by, click, all: (pred) => findAll(host, pred),
    slide: (n, v) => { n.value = String(v); (n.listeners.input || []).forEach((fn) => fn({ target: { value: String(v) } })); },
    svg: () => { const s = findAll(host, (n) => n.tag === 'svg' || /^<svg/.test(n.html)); assert.equal(s.length, 1); return /^<svg/.test(s[0].html) ? s[0].html : markup(s[0]); },
    say: (role) => by('data-role', role).textContent };
}


test('luật 91: mọi hình của bài sạch ở ba chế độ', () => {
  const figs = allSvgs91(steps);
  assert.ok(figs.length >= 15 && figs.length === allSvgs.length, 'quét được ' + figs.length + ' hình');
  assert.deepEqual(figs.flatMap((f) => checkSvgRule91(f[1], f[0])), []);
  const labels = figs.flatMap((f) => scan91(f[1]).texts).filter((t) => t.lang !== 'en');
  assert.ok(labels.length > 60, 'quét được ' + labels.length + ' nhãn');
});
test('luật 91: ca hỏng mẫu cho từng loại lỗi, đủ bốn mép', negatives91);
test('luật 91: thí nghiệm ở trạng thái đầu, sau từng nhiệm vụ và ở mọi a, b', () => {
  assert.match(widgetSrc, /W: 400, H: 330/);
  const wSizes = (widgetSrc.match(/size: (\d+)/g) || []).map((x) => +x.match(/\d+/)[0]);
  assert.ok(wSizes.length >= 1 && wSizes.every((x) => x >= 18), 'widget: ' + wSizes.join(','));
  const w = mount('line-lab'), errs = [], see = (k) => errs.push(...checkSvgRule91(w.svg(), k));
  see('open');
  w.by('data-role', 'handle-a').pointer([[300, 90]]); see('drag-line');
  w.by('data-role', 'handle-a').pointer([[350, 140]]); see('flat-line');
  w.click(w.by('data-test', 'A')); see('test-point');
  assert.deepEqual(errs, []);
  let n = 0, dirty = 0;
  for (let a = -3; a <= 3; a += 0.5) for (let b = -4; b <= 4; b++) {
    w.slide(w.by('data-role', 'a'), a); w.slide(w.by('data-role', 'b'), b); n++;
    const e = checkSvgRule91(w.svg(), 'a=' + a + ' b=' + b);
    if (e.length) dirty++;
    assert.deepEqual(e.filter((x) => !/over a drawn/.test(x)), [], 'không tràn mép, không đè chữ');
    scan91(w.svg()).texts.filter((t) => /^[PQABC]/.test(t.txt)).forEach((t) => assert.equal(t.fs, 21, t.txt));
  }
  assert.equal(n, 117); assert.ok(dirty <= 1, 'chữ chạm nét ở ' + dirty + ' trạng thái');
});

/* vị trí trên lưới của thí nghiệm */
const at = (x, y) => [M.px(x), M.py(y)];
test('thí nghiệm: làm đúng lời nhiệm vụ thì ctx.done gọi đúng một lần, làm sai thì không gọi', () => {
  const lab = () => { const w = mount('line-lab'); w.P = w.by('data-role', 'handle-b'); w.Q = w.by('data-role', 'handle-a'); return w; };
  let w = lab();
  assert.deepEqual(w.done, [], 'vừa mở thì chưa xong gì');
  w.P.pointer([]); w.Q.pointer([]); assert.deepEqual(w.done, [], 'chạm mà không kéo');
  /* drag-line: kéo P chỉ nâng đường, không nghiêng */
  w.P.pointer([at(0, 3)]); assert.equal(w.say('coef-b').includes('b = 3'), true); assert.deepEqual(w.done, [], 'kéo P không làm đường nghiêng');
  w.P.key('ArrowUp'); assert.deepEqual(w.done, []);
  w = lab(); w.Q.pointer([at(4, 3), at(4, 5)]); assert.deepEqual(w.done, [], 'kéo đi rồi trả về chỗ cũ');
  w.slide(w.by('data-role', 'a'), 2); w.by('data-role', 'a').release(); assert.deepEqual(w.done, [], 'thanh trượt không phải là kéo điểm');
  w = lab(); w.Q.pointer([at(4, 3)]); assert.deepEqual(w.done, ['drag-line']); w.Q.pointer([at(6, 5)]); assert.deepEqual(w.done, ['drag-line'], 'chỉ một lần');
  w = lab(); w.Q.key('ArrowUp'); assert.match(w.say('formula'), /y = 1,5x \+ 1/, 'phím Lên nâng Q, a tăng'); assert.deepEqual(w.done, ['drag-line']);
  w.Q.key('ArrowDown'); assert.match(w.say('formula'), /y = x \+ 1/);
  /* flat-line: phải dừng ở a = 0 */
  w = lab(); const a = w.by('data-role', 'a');
  w.slide(a, 0); w.slide(a, -1); a.release(); assert.deepEqual(w.done, [], 'lướt qua a = 0 chưa tính');
  w.slide(a, 0); a.release(); a.release(); assert.deepEqual(w.done, ['flat-line']);
  assert.match(w.say('not-linear'), /không phải hàm bậc nhất/);
  w = lab(); w.Q.pointer([at(4, 1), at(4, -3)]); assert.deepEqual(w.done, ['drag-line']);
  w = lab(); w.Q.pointer([at(4, 1)]); assert.deepEqual(w.done, ['drag-line', 'flat-line']);
  /* test-point: nút và chấm trên hình; câu trả lời đúng, và mất đi khi đường đổi */
  w = lab(); w.click(w.by('data-test', 'A')); w.click(w.by('data-test', 'B')); assert.deepEqual(w.done, ['test-point']);
  assert.match(w.say('msg'), /không thuộc đồ thị vì 0 ≠ 3/);
  w.Q.pointer([at(2, 5)]); assert.equal(w.say('msg'), '', 'câu trả lời về đường cũ được xoá');
  w.click(w.by('data-role', 'test-A')); assert.match(w.say('msg'), /y = 2x \+ 1 được y = 5\. Điểm A thuộc đồ thị/); assert.equal(w.by('data-role', 'msg').getAttribute('data-hit'), 'yes');
  w = lab(); w.click(w.by('data-role', 'reset')); assert.deepEqual(w.done, []);
});
test('thí nghiệm: đúng các bước của trình lái tests/e2e/drivers-89.js thì xong cả ba nhiệm vụ', () => {
  const w = mount('line-lab'), Q = w.by('data-role', 'handle-a'), pY = +w.by('data-role', 'handle-b').getAttribute('cy');
  Q.pointer([[+Q.getAttribute('cx'), +Q.getAttribute('cy') + 50]]);
  Q.pointer([[+Q.getAttribute('cx'), pY]]);
  w.click(w.by('data-test', 'A'));
  assert.deepEqual(w.done, Array.from(steps.explore.tasks, (t) => t.id));
});
test('thí nghiệm: số đọc được không lẫn dấu phẩy và dấu chấm, không có đuôi số lẻ', () => {
  const w = mount('line-lab');
  w.slide(w.by('data-role', 'a'), 0.5);
  const f = findAll(w.by('data-role', 'formula'), (n) => ['vi', 'en'].includes(n.className)).map((n) => [n.className, n.textContent]);
  assert.deepEqual(f, [['vi', 'y = 0,5x + 1'], ['en', 'y = 0.5x + 1']]);
  for (let a = -3; a <= 3; a += 0.5) for (let b = -4; b <= 4; b++) {
    w.slide(w.by('data-role', 'a'), a); w.slide(w.by('data-role', 'b'), b);
    scan91(w.svg()).texts.forEach((t) => assert.doesNotMatch(t.txt, /[.,]\d{3}/, t.txt));
  }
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
    while (/(\d) (\d)/.test(t)) t = t.replace(/(\d) (\d)/g, '$1$2');
    t = t.replace(/(\d),(\d)/g, '$1.$2');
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
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: why figure m8-lf-chain-table-line — the table of y = 2x + 1 and the same four points, 22 px per unit, on one line', () => {
  assert.ok(lesson.version >= 6);
  const blocks = steps.why.blocks;
  assert.ok(blocks.length <= 14);
  const i = blocks.findIndex((b) => b.type === 'figure' && b.id === 'm8-lf-chain-table-line');
  assert.ok(i > 0);
  assert.equal(blocks[i - 1].type, 'check'); assert.equal(blocks[i - 1].question.id, 'check-linear-form');
  const svg = blocks[i].svg;
  const rows = [...svg.matchAll(/class="row" data-x="(-?\d+)" data-y="(-?\d+)"/g)].map((m) => [+m[1], +m[2]]);
  assert.deepEqual(rows, [[0, 1], [1, 3], [2, 5], [3, 7]]);
  rows.forEach(([x, y]) => assert.equal(y, 2 * x + 1));
  const pts = [...svg.matchAll(/class="lf-pt" data-x="(-?\d+)" data-y="(-?\d+)" cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
  assert.deepEqual(pts.map((p) => [p[0], p[1]]), rows, 'one point per row of the table');
  pts.forEach(([x, y, cx, cy]) => { assert.equal(cx, 244 + 22 * x); assert.equal(cy, 186 - 22 * y); });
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

/* ================= hình: đường, chấm và số trong hình tính lại từ nét vẽ ================= */
test('mọi đường trên lưới 16 px đúng hệ số, mọi chấm có toạ độ nằm trên đường của nó', () => {
  const kp = steps.summary.keyPoints, ch = steps.why.blocks[3].items, tilt = scored.find((q) => q.id === 'tilt-what-if');
  const want = [[steps.why.blocks[0].items[2].svg, [[0, 5]], 1], [ch[0].svg, [[2, 3]], 2], [ch[1].svg, [[1, 2], [2, 2], [3, 2]], 1], [ch[2].svg, [[2, 3]], 1],
    [kp[1].svg, [[2, 3]], 1], [kp[2].svg, [[-2, 2]], 2], [kp[3].svg, [[0.5, 1]], 1], [tilt.figure.svg, [[1, -2]], 2]];
  want.forEach(([svg, abs, nDots], k) => {
    const got = staticLines(svg);
    assert.equal(got.length, abs.length, 'hình ' + k);
    abs.forEach((ab, i) => { assert.ok(Math.abs(got[i].a - ab[0]) < 0.02 && Math.abs(got[i].b - ab[1]) < 0.05, 'hình ' + k + ': ' + JSON.stringify(got[i])); });
    const dots = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [(m[1] - 200) / 16, (112 - m[2]) / 16]);
    assert.equal(dots.length, nDots, 'hình ' + k);
    dots.forEach((p) => assert.ok(abs.some((ab) => Math.abs(ab[0] * p[0] + ab[1] - p[1]) < 1e-9), 'hình ' + k + ' chấm ' + p));
    /* nhãn toạ độ trong hình cũng phải nằm trên đường */
    [...svg.matchAll(/\((−?\d); (−?\d)\)</g)].map((m) => m.slice(1).map((x) => +x.replace('−', '-'))).forEach((p) => assert.ok(dots.some((d) => d[0] === p[0] && d[1] === p[1]), 'hình ' + k + ' nhãn ' + p));
  });
  assert.match(ch[1].alt.vi, /Ba đường thẳng/);
  assert.match(steps.hook.figure.svg, /Hình không theo tỉ lệ/); assert.match(steps.hook.figure.svg, /Not to scale/);
  /* nhãn của ba mốc nằm ngay dưới chấm */
  ['Trung tâm', 'Bến xe', 'Bến sau'].forEach((name) => {
    const x = steps.hook.figure.svg.match(new RegExp('x="(\\d+)"[^>]*>' + name))[1];
    assert.ok(steps.hook.figure.svg.includes('<circle cx="' + x + '" cy="138"'), name);
  });
});

/* ================= Không hàm số hay kết quả nào của câu hỏi đã vẽ hoặc giải ở phần trước ================= */
function staticLines(svg) {   // y = ax + b của các đường trên lưới 16 px, gốc (200; 112)
  return [...svg.matchAll(/class="lf-static-line" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].map((m) => m.slice(1).map(Number))
    .map((l) => { const a = -(l[3] - l[1]) / (l[2] - l[0]); return { a, b: (112 - l[1]) / 16 - a * (l[0] - 200) / 16 }; });
}
/** mọi vế phải bậc nhất viết trong chữ: "y = 5 − 2x", "d = 52 + 45t", "f(x) = −4x − 1" */
function linears(text) {
  return [...String(text).matchAll(/= ?((?:−?\d[\d ,]*(?:· )?[xt]?|−?[xt])(?: ?[+−] \d[\d ,]*[xt]?)?)/g)].filter((m) => /[xt]/.test(m[1])).map((m) => {
    const t = m[1].replace(/[ ·]/g, '').replace(/−/g, '-').replace(/,$/, '').replace(/,/g, '.');
    let a = 0, b = 0;
    (t.match(/[+-]?[\d.]*[xt]|[+-]?[\d.]+/g) || []).forEach((p) => { if (/[xt]/.test(p)) { const c = p.replace(/[xt]/, ''); a += /^[+-]?$/.test(c) ? +(c + '1') : +c; } else b += +p; });
    return { a, b };
  });
}
test('không hàm số hay đáp số nào của câu hỏi đã vẽ hoặc giải trước câu đó', () => {
  const key = (l) => l.a.toFixed(1) + '|' + l.b.toFixed(1), seen = new Set(), texts = [], before = {};
  const eat = (t) => { texts.push(t); linears(t).forEach((l) => seen.add(key(l))); };
  const w = mount('line-lab');                       // trạng thái lúc mở thí nghiệm
  eat(w.say('formula')); ['A', 'B', 'C'].forEach((k) => { w.click(w.by('data-test', k)); eat(w.say('msg')); });
  (function walk(v, k) {
    if (v == null) return;
    if (typeof v === 'string') { if (k === 'svg') { staticLines(v).forEach((l) => seen.add(key(l))); scan91(v).texts.forEach((t) => { if (t.lang !== 'en') eat(t.txt); }); } return; }
    if (typeof v !== 'object') return;
    if (typeof v.vi === 'string') { eat(v.vi); return; }
    if (v.id && v.prompt) before[v.id] = { seen: new Set(seen), text: texts.join(' \n ') };
    Object.keys(v).forEach((x) => walk(v[x], x));
  })(steps, '');
  const own = { 'which-linear': [-2, 5], coefficients: [-3, 1], value: [-4, -1], 'table-error': [4, -3], 'on-graph': [-3, 2], 'tilt-what-if': [1, -2], 'm8-lf-whatif-value-a': [2, 5],
    taxi: [13500, 11000], 'bus-distance': [45, 52], shirts: [45000, 500000], 'phone-bill': [800, 20000], 'bus-graph': [60, 7] };
  Object.keys(own).forEach((id) => assert.equal(before[id].seen.has(key({ a: own[id][0], b: own[id][1] })), false, id + ' dùng lại hàm số đã có'));
  assert.equal(before['tilt-what-if'].seen.has(key({ a: 3, b: -2 })), false);
  const answer = { 'check-linear-form': /m ≠ 2/, value: /(?<![\d−])11(?!\d| 0)/, 'table-error': /Ô x = 2/, 'on-graph': /\(−2; 8\)/, 'tilt-what-if': /thêm 4/, 'solve-for-x': /−3,5|−2x \+ 5 = 12/,
    'm8-lf-whatif-value-a': /\+ 5 = −1|g\(−3\) = −1/, taxi: /13 500x/, 'bus-distance': /187/, shirts: /860 000/, 'phone-bill': /90 phút/, 'bus-graph': /127\)|= 127/ };
  Object.keys(answer).forEach((id) => assert.equal(answer[id].test(before[id].text), false, id + ' đã in trước: ' + (before[id].text.match(answer[id]) || [''])[0]));
  /* −1 không còn là lựa chọn của value */
  assert.equal(scored.find((q) => q.id === 'value').options.some((o) => o.text.vi === '−1'), false);
  assert.deepEqual(linears('y = 5 − 2x')[0], { a: -2, b: 5 }); assert.deepEqual(linears('d = 52 + 45t')[0], { a: 45, b: 52 }); assert.deepEqual(linears('y = 0,5x + 1')[0], { a: 0.5, b: 1 }); assert.deepEqual(linears('g(x) = −x − 3')[0], { a: -1, b: -3 });
});

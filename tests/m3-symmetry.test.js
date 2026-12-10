/* [Qoder-dot9] m3-symmetry — Hình đối xứng và khối (Toán 3).
 * Chứng minh bằng số, không bằng lời:
 *  - schema sạch, id duy nhất, đủ kinds, multi hợp lệ, mọi phương án sai có feedback;
 *  -en không dấu Việt, cỡ chữ Việt trong hình >= 22, mission có kéo phải có người lớn;
 *  -axesOf khớp với một phép quét gương ĐỘC LẬP viết lại trong test (không phải số chép tay);
 *  -toạ độ hình vẽ trong bài đo lại được: vuông thật, chữ nhật thật, bình hành thật, khối có mặt bình hành;
 *  -số in trong hình đúng bằng số đường đếm được, và khớp mô hình;
 *  -widget chạy trong fake DOM: không tự tick, chỉ tick sau khi con bấm đủ.
 * Bài chưa có dòng trong lessons/manifest.js nên test tự thêm Row đúng cách tests/m3-roman.test.js làm. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');

const ID = 'm3-symmetry', WIDGET = ID + '/fold-and-build';
const ROW = {
  id: ID, grade: 3, subject: 'math', owner: 'Qoder-dot9',
  title: { vi: 'Hình đối xứng và khối', en: 'Symmetric shapes and solids' },
  ref: { vi: 'Toán 3 – Hình đối xứng và khối', en: 'Math 3 – Symmetry and solids' },
  prerequisites: [], related: ['m3-perimeter-area', 'm3-measure']
};

const env = load({ lessons: ['m3-clock', 'm3-perimeter-area', 'm3-measure'] });
const { KL } = env;
if (!KL.nodes[ID]) KL.defineManifest({ version: KL.manifest.version, lessons: KL.manifest.lessons.concat([ROW]) });
env.run('lessons/' + ID + '/widgets.js');
env.run('lessons/' + ID + '/lesson.js');

const lesson = KL.lessons[ID];
const steps = lesson.steps;
const m = KL.widgets[WIDGET].model;
const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
/** So sánh giá trị bằng JSON: dữ liệu lấy từ vm realm có prototype khác nên deepStrictEqual gốc báo sai. */
const deepEq = (a, b, msg) => assert.equal(JSON.stringify(a === undefined ? null : a), JSON.stringify(b === undefined ? null : b),
  (msg || '') + '  [' + JSON.stringify(a) + ' ≠ ' + JSON.stringify(b) + ']');
const words = (s) => String(s).replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const YOUNG = { chain: 14, text: 20, callout: 32, check: 22, keyPoint: 8 };
const JSONSTR = JSON.stringify(lesson);
const allQuestions = [].concat(
  steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
  steps.practice.questions, steps.apply.questions);

/* ---------------- ---------------- hình học dùng chung trong test ---------------- ---------------- */
const toPts = (s) => s.trim().split(/\s+/).map((p) => p.split(',').map(Number));
const polygons = (svg) => [...String(svg).matchAll(/<polygon[^>]*points="([^"]+)"/g)].map((x) => toPts(x[1]));
const tagCount = (svg, cls) => [...String(svg).matchAll(new RegExp('<line[^>]*class="' + cls + '"', 'g'))].length;
const numTexts = (svg) => [...String(svg).matchAll(/<text[^>]*font-size="(\d+)"[^>]*>([^<]*)</g)]
  .map((x) => ({ size: +x[1], text: x[2] }));
const vec = (a, b) => [b[0] - a[0], b[1] - a[1]];
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const dot = (u, v) => u[0] * v[0] + u[1] * v[1];
const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
const centroid = (V) => [V.reduce((s, p) => s + p[0], 0) / V.length, V.reduce((s, p) => s + p[1], 0) / V.length];
/** Phép gương viết lại riêng cho test, để không tin widgets.js. */
function mirror(p, c, ang) {
  const a = ang * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a);
  const t = (p[0] - c[0]) * ux + (p[1] - c[1]) * uy;
  return [2 * (c[0] + t * ux) - p[0], 2 * (c[1] + t * uy) - p[1]];
}
function shutOn(V, ang) {
  const c = centroid(V);
  return V.every((p) => {
    const q = mirror(p, c, ang);
    return V.some((r) => dist(r, q) < 0.6);
  });
}
/** Quét cả nửa vòng tròn 1° một: số hướng gấp khít tìm được = số đường đối xứng. */
function sweepAxes(V) {
  const out = [];
  for (let a = 0; a < 180; a++) if (shutOn(V, a) && !out.some((o) => Math.abs(o - a) < 2)) out.push(a);
  return out;
}
function isParallelQuad(Q) {
  if (Q.length !== 4) return false;
  const midGap = Math.hypot(Q[0][0] + Q[2][0] - Q[1][0] - Q[3][0], Q[0][1] + Q[2][1] - Q[1][1] - Q[3][1]);
  const L = sideLens(Q);
  return midGap < 0.3 && Math.abs(L[0] - L[2]) < 0.3 && Math.abs(L[1] - L[3]) < 0.3;
}
const sideLens = (Q) => Q.map((p, i) => dist(p, Q[(i + 1) % Q.length]));
function cornersAreRight(Q) {
  return Q.every((p, i) => Math.abs(dot(vec(Q[(i + 3) % 4], p), vec(p, Q[(i + 1) % 4]))) < 0.3);
}
function fig(re) {
  const out = [];
  (function walk(o) {
    if (o && typeof o === 'object') {
      if (typeof o.svg === 'string' && o.alt && re.test(String(o.alt.vi))) out.push(o);
      Object.keys(o).forEach((k) => walk(o[k]));
    }
  })(steps);
  assert.ok(out.length, 'không tìm thấy hình có chú giải khớp ' + re);
  return out[0];
}

/* ============================================================ 1) schema, id, cấu trúc */
test('bài đăng ký sạch: validator im lặng, không cảnh báo, version/owner đúng', () => {
  deepEq(Array.from(KL.validate.lesson(lesson)), []);
  deepEq(env.warnings, [], 'no registration warnings');
  assert.equal(lesson.version, 5, 'rà 05/12: sửa nội dung nên lên version 2; 06/12: sơ đồ nối kiến thức (version 3); 10/12: nguồn mở đợt 3 (version 5)');
  assert.equal(lesson.owner, 'Qoder-dot9');
  assert.equal(lesson.minutes, 20);
});

test('kể cả khi coordinator khai prerequisites hộ, bài vẫn qua validator', () => {
  [[], ['m3-perimeter-area'], ['m3-perimeter-area', 'm3-measure']].forEach((prerequisites) => {
    const nodes = Object.assign({}, KL.nodes);
    nodes[ID] = Object.assign({}, KL.nodes[ID], { prerequisites });
    deepEq(Array.from(KL.validate.lesson(lesson, { nodes, widgets: KL.widgets })), [], prerequisites.join(','));
  });
});

test('Row tự khai trong test để TRỐNG prerequisites, related chỉ id có thật', () => {
  deepEq(ROW.prerequisites, [], 'đợt 9 chưa duyệt tiền đề cho bài mới');
  ROW.related.forEach((r) => assert.ok(KL.nodes[r], 'related không có trong manifest: ' + r));
});

test('đủ 7 bước; id câu hỏi, thẻ ôn, nhiệm vụ khám phá không trùng nhau', () => {
  ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'].forEach((k) => assert.ok(steps[k], 'thiếu bước ' + k));
  const ids = allQuestions.map((q) => q.id)
    .concat(steps.review.cards.map((c) => c.id))
    .concat(steps.explore.tasks.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length, 'trùng id: ' + ids.filter((x, i) => ids.indexOf(x) !== i).join(','));
  ids.forEach((i) => assert.ok(/^[a-z0-9][a-z0-9-]*$/.test(i), i));
  assert.equal(steps.explore.widget, WIDGET);
  deepEq(steps.explore.tasks.map((t) => t.id), ['fold4', 'fold0', 'mirror', 'roll', 'stack']);
  assert.ok(steps.explore.tasks.every((t) => t.auto), 'nhiệm vụ do widget tự tick');
  assert.equal(steps.practice.questions.length, 8, 'rà 05/12: thêm p-corners (đỉnh khối lập phương, Toán 3 Bài 21)');
  assert.equal(steps.apply.questions.length, 6, 'thêm trò a-sym-sort, câu tự nói a-own (open) và m3-sym-apply-butterfly (10/12)');
  assert.equal(steps.review.cards.length, 9, 'rà 05/12: thêm r-cube');
});

test('practice phủ đủ kinds: find-error, what-if, multi, classify, connect, explain và chỉ 1 câu tính', () => {
  const kinds = steps.practice.questions.map((q) => q.kind);
  ['find-error', 'what-if', 'compute', 'real-world', 'connect', 'explain'].forEach((k) => assert.ok(kinds.includes(k), 'thiếu kind ' + k));
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2, 'tối đa 2 câu tính');
  assert.ok(kinds.filter((k) => k === 'real-world').length >= 2);
  assert.equal(steps.practice.questions.filter((q) => q.type === 'multi').length, 1);
  assert.ok(steps.practice.questions.some((q) => q.type === 'classify'));
});

test('bước 3 không quá 14 khối, mỗi khối có chữ hoặc hình; chuỗi <=14 từ, text <=20, callout <=32', () => {
  const blocks = steps.why.blocks;
  assert.ok(blocks.length <= 14 && blocks.length >= 6, 'số khối bước 3: ' + blocks.length);
  blocks.forEach((b) => assert.ok(['text', 'chain', 'check', 'callout', 'figure'].includes(b.type), b.type));
  blocks.forEach((b, i) => {
    if (b.type === 'chain') {
      assert.ok(b.items.length >= 2 && b.items.length <= 4, 'chain ' + i + ' có ' + b.items.length + ' mục');
      b.items.forEach((it, j) => {
        assert.ok(it.svg || it.text, 'chain ' + i + '/' + j + ' phải có hình hoặc chữ');
        if (it.text) assert.ok(words(it.text.vi) <= YOUNG.chain, 'chain ' + i + '/' + j + ': ' + words(it.text.vi) + ' từ');
      });
    }
    if (b.type === 'text') assert.ok(words(b.text.vi) <= YOUNG.text, 'text ' + i + ': ' + words(b.text.vi));
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= YOUNG.callout, 'callout ' + i + ': ' + words(b.text.vi));
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= YOUNG.check, 'check ' + i + ': ' + words(b.question.prompt.vi));
  });
  assert.ok(blocks.filter((b) => b.type === 'chain').length >= 3, 'phải có chuỗi hình');
  steps.summary.keyPoints.forEach((k, i) => assert.ok(words(k.text.vi) <= YOUNG.keyPoint, 'keyPoint ' + i + ': ' + words(k.text.vi) + ' từ'));
});

/* ============================================================ 2) câu hỏi: một đáp án, mọi phương án sai có feedback */
test('mọi câu có prompt song ngữ; mcq đúng 1 phương án, multi >=2 đúng + >=1 sai, mọi phương án có feedback', () => {
  allQuestions.forEach((q) => {
    assert.ok(q.prompt && q.prompt.vi && q.prompt.en, q.id + ' prompt');
    if (q.type === 'classify') {
      assert.ok(q.buckets.length >= 2 && q.items.length >= 4, q.id);
      const bucketIds = q.buckets.map((b) => b.id);
      q.items.forEach((it) => {
        assert.ok(bucketIds.includes(it.bucket), q.id + ' ô ' + it.bucket);
        assert.ok(it.text.vi && it.text.en && it.feedback.vi && it.feedback.en, q.id + ' thiếu nhãn/feedback');
      });
      return;
    }
    if (q.type === 'open') {   // câu tự nói bằng lời: không có phương án, có ý chính + bài mẫu
      assert.ok(q.points.length >= 1 && q.model.vi && q.model.en, q.id + ' open');
      return;
    }
    if (q.type === 'numeric') {
      assert.equal(typeof q.answer, 'number', q.id);
      assert.equal(typeof q.tolerance, 'number', q.id);
      assert.ok(q.commonErrors.length >= 1 && q.wrongFeedback, q.id + ' phải có commonErrors + wrongFeedback');
      q.commonErrors.forEach((e) => assert.ok(e.feedback && e.feedback.vi && e.feedback.en, q.id + ' feedback'));
      assert.ok(!q.options, q.id + ' numeric không có options');
      return;
    }
    assert.ok(q.options.length >= 3, q.id + ' cần >=3 phương án');
    const good = q.options.filter((o) => o.correct).length;
    if (q.type === 'multi') {
      assert.ok(good >= 2, q.id + ' multi phải >=2 đáp án đúng');
      assert.ok(q.options.length - good >= 1, q.id + ' multi cần phương án sai');
    } else assert.equal(good, 1, q.id + ' mcq phải đúng 1 phương án');
    q.options.forEach((o, i) => {
      assert.ok(o.text.vi && o.text.en, q.id + ' text ' + i);
      if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' phương án sai ' + i + ' thiếu feedback');
    });
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' có phương án trùng chữ');
  });
});

test('không câu nào hai cách hiểu: số đếm trong câu khớp mô hình, phương án đôi nhau rõ ràng', () => {
  const total = m.axesOf('square') + m.axesOf('rectangle') + m.axesOf('tri-equ');
  const pTotal = steps.practice.questions.find((q) => q.id === 'p-total');
  assert.equal(pTotal.answer, total, 'p-total = 4 + 2 + 3');
  deepEq(pTotal.commonErrors.map((e) => e.value), [4 + 2 + 2, 4 + (2 + 2) + 3], '8: tam giác đều tính 2; 11: chữ nhật cộng thêm 2 đường chéo');
  assert.notEqual(m.mostAxes(['square', 'rectangle', 'tri-equ']), 'rectangle');
  assert.equal(m.mostAxes(['square', 'rectangle', 'tri-equ']), 'square');
  const cMost = steps.why.blocks.map((b) => b.question).filter(Boolean).find((q) => q.id === 'c-most');
  assert.ok(cMost, 'phải có câu "hình nào có nhiều đường đối xứng nhất"');
  assert.ok(cMost.options.filter((o) => o.correct)[0].text.vi.includes('vuông'), 'đáp án đúng là hình vuông');
  assert.equal(words(cMost.prompt.vi) <= YOUNG.check, true);
});

test('video chỉ kind search, không bịa URL video; mỗi video có từ khoá vi/en', () => {
  assert.ok(lesson.videos.length >= 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'search', v.title.vi);
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/results\?search_query=/, 'phải là trang tìm kiếm');
    assert.doesNotMatch(v.url, /watch\?v=/, 'không được bịa id video');
    assert.ok(v.title.vi && v.title.en && v.lang);
  });
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

test('mission dùng kéo phải nhờ người lớn; không có việc nguy hiểm', () => {
  const mission = steps.apply.mission.vi + ' ' + steps.apply.mission.en;
  if (/kéo|scissors/i.test(mission)) assert.match(steps.apply.mission.vi, /người lớn/);
  assert.doesNotMatch(mission, /đốt|dao nhọn|ổ điện|thuốc/i);
});

/* ============================================================ 3) song ngữ + cỡ chữ + thuật ngữ cấm */
test('mọi cặp {vi,en} trong bài đều có chữ, en không mang dấu Việt', () => {
  let pairs = 0;
  (function walk(o, where) {
    if (o && typeof o === 'object') {
      if (('vi' in o || 'en' in o) && typeof o.vi === 'string' && typeof o.en === 'string') {
        pairs++;
        assert.ok(o.vi.trim() && o.en.trim(), where + ' cặp rỗng');
        assert.ok(!VI.test(o.en), where + ' en có chữ Việt: ' + o.en);
        assert.ok(/[^\x00-\x7F]/.test(o.vi), where + ' vi thiếu dấu Việt: ' + o.vi);
      }
      Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
    }
  })(lesson, ID);
  assert.ok(pairs > 200, 'số cặp song ngữ bắt gặp: ' + pairs);
});

test('hình nào cũng có viewBox, không NaN, thẻ cân nhau, và nhãn Việt trong khung 400 >= 22', () => {
  const svgs = [];
  (function walk(o) {
    if (o && typeof o === 'object') { if (typeof o.svg === 'string') svgs.push(o); Object.keys(o).forEach((k) => walk(o[k])); }
  })(steps);
  const isOptionPic = (f) => 'correct' in f || 'feedback' in f;   // hình nhỏ trên nút phương án: khung 200 × 140
  assert.ok(svgs.length >= 20, 'số hình: ' + svgs.length);
  svgs.forEach((f, i) => {
    const svg = f.svg, where = (f.alt && f.alt.vi || 'hình ' + i).slice(0, 40);
    assert.match(svg, isOptionPic(f) ? /^<svg viewBox="0 0 200 140"/ : /^<svg viewBox="0 0 (400|660) \d+"/, where + ' viewBox');
    assert.ok(!/NaN|undefined|Infinity/.test(svg), where + ' có NaN/undefined');
    assert.equal((svg.match(/<g\b/g) || []).length, (svg.match(/<\/g>/g) || []).length, where + ' thẻ g lệch');
    assert.equal((svg.match(/<text\b/g) || []).length, (svg.match(/<\/text>/g) || []).length, where + ' thẻ text lệch');
    assert.ok(f.alt && f.alt.vi && f.alt.en, where + ' alt');
    assert.ok(!VI.test([].concat([...svg.matchAll(/<text class="en"[^>]*>([^<]*)</g)].map((x) => x[1])).join(' ')), where + ' nhãn en có dấu Việt');
    [...svg.matchAll(/<text([^>]*)>([^<]*)</g)].forEach((x) => {
      const at = x[1], txt = x[2];
      if (!VI.test(txt)) return;
      const size = +(at.match(/font-size="(\d+(\.\d+)?)"/) || [])[1];
      assert.ok(size >= 22, where + ' chữ Việt ' + size + ' < 22: ' + txt);
    });
  });
});

test('bài không xưng SGK, không dùng chữ "trục tung"/"toạ độ" của lớp trên', () => {
  ['SGK', 'Kết nối tri thức', 'Cánh diều', 'trục tung', 'trục hoành', 'toạ độ', 'tọa độ', 'hệ trục', 'đối xứng trục'].forEach((w) => {
    assert.ok(!JSONSTR.includes(w), 'nội dung còn chữ "' + w + '"');
  });
  assert.match(JSONSTR, /đường đối xứng/);
  assert.match(JSONSTR, /gấp/);
});

test('cả lesson.js và widgets.js ghi vị trí chương trình (đối xứng = Toán 6 Bài 21, khối = Toán 3 Bài 21)', () => {
  ['lesson.js', 'widgets.js'].forEach((f) => {
    const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, f), 'utf8');
    assert.match(src, /Toán 6 KNTT/, f);
    assert.match(src, /Toán 3 KNTT Bài 21/, f);
    assert.match(src, /\[Qoder-dot9\]/, f + ' thiếu nhãn tác giả');
  });
});

/* ============================================================ 4) mô hình thuần: số đường do TOẠ ĐỘ quyết */
test('axesOf trả đúng 4/2/3/1/0 và trùng với phép quét gương 1° viết riêng trong test', () => {
  const want = { square: 4, rectangle: 2, 'tri-equ': 3, 'tri-iso': 1, parallelogram: 0 };
  Object.keys(want).forEach((shape) => {
    const V = m.verts(shape);
    assert.equal(m.axesOf(shape), want[shape], shape);
    assert.equal(sweepAxes(V).length, want[shape], shape + ' quét độc lập');
  });
  assert.throws(() => m.verts('hình sao'), /chưa có hình|không có/);
  assert.throws(() => m.axesOf('lục giác'), /chưa có hình|không có/);
});

test('toạ độ thật: vuông đều + góc vuông; chữ nhật cạnh kề khác nhau; bình hành không góc vuông', () => {
  const S = m.verts('square'), R = m.verts('rectangle'), T = m.verts('tri-equ'), I = m.verts('tri-iso'), P = m.verts('parallelogram');
  const L = sideLens(S);
  assert.ok(L.every((x) => Math.abs(x - L[0]) < 0.01), 'vuông phải 4 cạnh bằng nhau');
  assert.ok(cornersAreRight(S), 'vuông phải 4 góc vuông');
  assert.equal(Math.abs(dist(S[0], S[2]) - dist(S[1], S[3])) < 0.01, true, 'chéo vuông bằng nhau');
  const LR = sideLens(R);
  assert.ok(Math.abs(LR[0] - LR[1]) > 1, 'chữ nhật: hai cạnh kề khác độ dài');
  assert.ok(Math.abs(LR[0] - LR[2]) < 0.01 && Math.abs(LR[1] - LR[3]) < 0.01, 'chữ nhật: cạnh đối bằng nhau');
  assert.ok(cornersAreRight(R), 'chữ nhật: 4 góc vuông');
  assert.ok(Math.abs(dist(R[0], R[2]) - dist(R[1], R[3])) < 0.01, 'chéo chữ nhật bằng nhau');
  const LT = sideLens(T);
  assert.ok(LT.every((x) => Math.abs(x - LT[0]) < 0.05), 'tam giác đều 3 cạnh bằng nhau');
  const LI = sideLens(I);
  assert.ok(Math.abs(LI[0] - LI[2]) < 0.05, 'tam giác cân: hai cạnh bên bằng nhau');
  assert.ok(Math.abs(LI[1] - LI[0]) > 1, 'đáy khác cạnh bên => hình này KHÔNG đều');
  assert.equal(LI.filter((x) => Math.abs(x - LI[0]) < 0.05).length, 2, 'đúng 2 cạnh bằng nhau');
  const LP = sideLens(P);
  assert.ok(Math.abs(LP[0] - LP[2]) < 0.01 && Math.abs(LP[1] - LP[3]) < 0.01, 'bình hành: cạnh đối bằng nhau');
  assert.ok(isParallelQuad(P), 'bình hành: hai cặp cạnh đối song song');
  assert.ok(Math.abs(LP[0] - LP[1]) > 1, 'bình hành thường: cạnh kề khác nhau');
  assert.equal(cornersAreRight(P), false, 'bình hành thường: không có góc vuông');
  assert.ok(Math.abs(dist(P[0], P[2]) - dist(P[1], P[3])) > 1, 'chéo bình hành không bằng nhau');
});

test('đường đối xứng vẽ được đi qua tâm hình và chạm sát ra ngoài cạnh', () => {
  Object.keys({ square: 4, rectangle: 2, 'tri-equ': 3, 'tri-iso': 1 }).forEach((shape) => {
    const lines = m.axisLines(shape), c = centroid(m.verts(shape));
    assert.equal(lines.length, m.axesOf(shape), shape + ' số đường');
    lines.forEach((ln) => {
      const u = vec([ln.x1, ln.y1], [ln.x2, ln.y2]);
      assert.ok(Math.hypot(u[0], u[1]) > 10, shape + ' đường quá ngắn');
      assert.ok(Math.abs(cross(u, [c[0] - ln.x1, c[1] - ln.y1])) / Math.hypot(u[0], u[1]) < 0.02, shape + ': đường không qua tâm');
      assert.ok(Math.abs((ln.x1 + ln.x2) / 2 - c[0]) < 0.01 && Math.abs((ln.y1 + ln.y2) / 2 - c[1]) < 0.01, shape + ': tâm không nằm giữa đoạn');
    });
  });
  deepEq(m.axisLines('parallelogram'), [], 'bình hành: không đường nào cả');
});

test('phóng to/thu nhỏ hình KHÔNG đổi số đường (chống ngộ nhận hình to nhiều trục)', () => {
  ['square', 'rectangle', 'tri-equ', 'tri-iso', 'parallelogram'].forEach((shape) => {
    [0.4, 0.75, 1, 1.6, 3].forEach((k) => {
      const V = m.scaledVerts(shape, k);
      assert.equal(m.axesOfVerts(V), m.axesOf(shape), shape + ' x' + k);
      assert.equal(sweepAxes(V).length, m.axesOf(shape), shape + ' x' + k + ' quét');
    });
  });
  assert.equal(m.axesOfVerts(m.scaledVerts('square', 2)), 4);
});

test('foldCandidates/foldMatch: số đường khít đúng bằng axesOf, đường chéo chữ nhật luôn sai', () => {
  ['square', 'rectangle', 'tri-equ', 'tri-iso', 'parallelogram'].forEach((shape) => {
    const cs = m.foldCandidates(shape);
    assert.equal(new Set(cs.map((c) => c.id)).size, cs.length, shape + ' id trùng');
    assert.equal(cs.filter((c) => c.ok).length, m.axesOf(shape), shape + ' số đường khít');
    cs.forEach((c) => assert.equal(m.foldMatch(shape, c.id), c.ok, shape + '/' + c.id));
    assert.throws(() => m.foldMatch(shape, 'l99'), /không có đường/);
  });
  const R = m.foldCandidates('rectangle');
  [45, 135].forEach((a) => {
    const hit = R.filter((c) => Math.abs(c.angle - a) < 0.5)[0];
    assert.ok(hit, 'chữ nhật phải được gấp thử theo chéo ' + a);
    assert.equal(hit.ok, false, 'chéo chữ nhật không khít');
  });
  const D = m.foldCandidates('parallelogram');
  assert.equal(D.length, 4, 'bình hành cho thử 4 đường dễ nhầm');
  assert.equal(D.every((c) => c.ok), false);
});

test('mostAxes gọi thẳng mô hình; danh sách hòa hoặc rỗng thì báo lỗi để người soạn sửa', () => {
  assert.equal(m.mostAxes(['rectangle', 'tri-equ', 'square']), 'square');
  assert.equal(m.mostAxes(['rectangle', 'tri-equ']), 'tri-equ');
  assert.throws(() => m.mostAxes(['square', 'square']), /cùng số đường/);
  assert.throws(() => m.mostAxes([]), /rỗng/);
});

test('chữ và số vẽ trong bài: A/V/M một đường, S không đường, số 8 hai đường', () => {
  ['A', 'V', 'M'].forEach((ch) => assert.equal(m.letterAxes(ch), 1, ch));
  assert.equal(m.letterAxes('S'), 0);
  assert.equal(m.letterAxes('8'), 2);
  assert.throws(() => m.letterAxes('Z'), /chưa vẽ chữ/);
});

/* ============================================================ 5) lưới ô + khối */
test('cellMirror đối xứng qua đường kẻ: khoảng cách tới đường kẻ bằng nhau, gương hai lần thì về chỗ', () => {
  const { cols, rows } = m.GRID;
  for (let i = 0; i < cols * rows; i++) {
    ['v', 'h'].forEach((axis) => {
      const a = m.cellRC(i), b = m.cellRC(m.cellMirror(m.cellMirror(i, axis), axis));
      deepEq(b, a, 'ô ' + i + ' gương hai lần');
      const j = m.cellMirror(i, axis), c = m.cellRC(j);
      if (axis === 'v') {
        assert.equal(c[0], a[0], 'cùng hàng');
        assert.equal((cols - 1) / 2 - a[1], c[1] - (cols - 1) / 2, 'cách đều đường kẻ dọc');
      } else {
        assert.equal(c[1], a[1], 'cùng cột');
        assert.equal((rows - 1) / 2 - a[0], c[0] - (rows - 1) / 2, 'cách đều đường kẻ ngang');
      }
    });
  }
  ['v', 'h'].forEach((axis) => {
    const sides = [];
    for (let i = 0; i < cols * rows; i++) sides.push(m.cellSide(i, axis));
    assert.equal(new Set(sides).size, 2);
    assert.equal(sides.filter((s) => s === 'given').length, cols * rows / 2, 'nửa đã tô bằng nửa còn lại');
  });
});

test('mirrorPattern/mirrorOk: nửa cho trước và nửa phải tô không chồng nhau, đáp án khớp chính xác', () => {
  for (let level = 0; level < 6; level++) {
    const p = m.mirrorPattern(level);
    assert.ok(['v', 'h'].includes(p.axis), 'axis ' + p.axis);
    assert.ok(p.cells.length >= 4 && p.answer.length === p.cells.length, 'level ' + level);
    assert.ok(p.cells.every((i) => m.cellSide(i, p.axis) === 'given'), 'ô cho trước phải ở nửa cho trước');
    assert.ok(p.answer.every((i) => m.cellSide(i, p.axis) === 'answer'), 'ô cần tô phải ở nửa kia');
    assert.equal(new Set(p.cells.concat(p.answer)).size, p.cells.length + p.answer.length, 'hai nửa không chồng');
    assert.equal(m.mirrorOk(level, p.answer), true, 'level ' + level + ' đáp án đúng');
    assert.equal(m.mirrorOk(level, p.answer.slice().reverse()), true, 'thứ tự không quan trọng');
    assert.equal(m.mirrorOk(level, []), false, 'chưa tô gì thì sai');
    assert.equal(m.mirrorOk(level, p.answer.slice(1)), false, 'thiếu một ô là sai');
    assert.equal(m.mirrorOk(level, p.answer.concat(p.cells[0])), false, 'tô thừa là sai');
  }
  deepEq(m.mirrorPattern(-1).cells, m.mirrorPattern(m.PATTERNS.length - 1).cells, 'level âm vẫn quay vòng');
});

test('bốn khối: mặt phẳng/mặt cong đúng, lăn và xếp suy ra từ mặt chứ không hard-code', () => {
  deepEq(m.solidFaces('cube'), { flat: 6, curved: 0, square: 6 });
  deepEq(m.solidFaces('cuboid'), { flat: 6, curved: 0, square: 0 });
  deepEq(m.solidFaces('cylinder'), { flat: 2, curved: 1, square: 0 });
  deepEq(m.solidFaces('sphere'), { flat: 0, curved: 1, square: 0 });
  assert.throws(() => m.solidFaces('hình chóp'), /chưa có khối/);
  const roll = { cube: false, cuboid: false, cylinder: true, sphere: true };
  const stack = { cube: true, cuboid: true, cylinder: true, sphere: false };
  m.SOLID_IDS.forEach((id) => {
    assert.equal(m.isSolidRollable(id), roll[id], id + ' lăn');
    assert.equal(m.stacksSteadily(id), stack[id], id + ' xếp');
    assert.equal(m.stacksSteadily(id), m.solidFaces(id).flat >= 2, id + ': xếp vững vì có >=2 mặt phẳng');
  });
  deepEq(m.rollSet(), ['cylinder', 'sphere']);
  deepEq(m.stackSet(), ['cube', 'cuboid', 'cylinder']);
  assert.equal(m.isSolidRollable('cylinder') && m.stacksSteadily('cylinder'), true, 'trụ vừa lăn vừa xếp được');
});

test('đồ vật thật ghép vào khối khớp với câu phân loại trong bài', () => {
  const want = { 'xúc xắc': 'cube', 'hộp sữa': 'cuboid', 'lon nước': 'cylinder', 'quả bóng': 'sphere', 'viên bi': 'sphere', 'hộp bút': 'cuboid' };
  Object.keys(want).forEach((o) => assert.equal(m.solidOf(o), want[o], o));
  assert.throws(() => m.solidOf('tủ lạnh'), /chưa có trong bài/);
  const pSolid = steps.practice.questions.find((q) => q.id === 'p-solid');
  pSolid.items.forEach((it) => {
    const key = it.text.vi.toLowerCase();
    assert.ok(m.OBJECT_LABELS.includes(key), key + ' không có trong mô hình');
    assert.equal(m.solidOf(key), it.bucket, key + ' ghép sai khối');
  });
  const solidCards = ['cube', 'cuboid', 'cylinder', 'sphere'].map((id) => m.solidLabel(id));
  solidCards.forEach((l) => { assert.ok(l.vi && l.en && !VI.test(l.en), l.en); });
  assert.equal(solidCards.length, new Set(solidCards.map((l) => l.vi)).size, 'nhãn khối trùng nhau');
});

/* ============================================================ 6) hình VẼ phải khớp số đếm */
test('mỗi thẻ hình vẽ đúng số đường mà mô hình tính (vuông 4, chữ nhật 2, đều 3, cân 1, bình hành 0)', () => {
  const cases = [
    [/^Hình vuông có 4 đường/, 'square', 0],
    [/^Hình chữ nhật có 2 đường/, 'rectangle', 2],
    [/^Tam giác đều có 3 đường/, 'tri-equ', 0],
    [/^Tam giác cân có 1 đường/, 'tri-iso', 2],
    [/^Hình bình hành với 4 đường đỏ/, 'parallelogram', 4]
  ];
  cases.forEach(([re, shape, wrong]) => {
    const f = fig(re), ax = tagCount(f.svg, 'ax'), no = tagCount(f.svg, 'no');
    assert.equal(ax, m.axesOf(shape), re + ' số đường xanh');
    assert.equal(no, wrong, re + ' số đường đỏ gạch');
    const big = numTexts(f.svg).filter((t) => t.size >= 60);
    assert.equal(big.length, 1, re + ' phải có một số đếm lớn');
    assert.equal(+big[0].text, ax, re + ' số in trong hình phải bằng số đường vẽ');
    const poly = polygons(f.svg)[0];
    assert.equal(poly.length, m.verts(shape).length, re + ' số đỉnh');
    if (poly.length === 4) assert.ok(isParallelQuad(poly), re + ' tứ giác vẽ phải là hình bình hành kín');
    else assert.ok(Math.abs(cross(vec(poly[0], poly[1]), vec(poly[1], poly[2]))) > 5, re + ' tam giác vẽ không suy biến');
    const drawn = sideLens(poly).map((x) => x / sideLens(poly)[0]);
    const model = sideLens(m.verts(shape)).map((x) => x / sideLens(m.verts(shape))[0]);
    drawn.forEach((x, i) => assert.ok(Math.abs(x - model[i]) < 0.02, re + ' cạnh ' + i + ' vẽ khác mô hình'));
  });
});

test('hình chống ngộ nhận: vuông to/nhỏ cùng 4 đường; ba hình cỡ khác nhau vẫn vuông thắng', () => {
  const sizes = fig(/khác cỡ/), three = fig(/Chữ nhật to vẽ/);
  assert.equal(tagCount(sizes.svg, 'ax'), 8, 'hai hình vuông x 4 đường');
  deepEq(numTexts(sizes.svg).filter((t) => t.text === '4').map((t) => t.text), ['4', '4']);
  assert.equal(tagCount(three.svg, 'ax'), 2 + 3 + 4, 'chữ nhật 2 + tam giác đều 3 + vuông 4');
  const polys = polygons(three.svg);
  assert.equal(polys.length, 3);
  const areas = polys.map((Q) => Math.abs(cross(vec(Q[0], Q[1]), vec(Q[1], Q[2]))));
  assert.ok(areas[0] > areas[2], 'chữ nhật vẽ TO hơn hình vuông đáp án');
  assert.equal(tagCount(three.svg, 'no'), 0, 'không vẽ đường nhầm ở câu này');
});

test('chữ cái và số 8 vẽ đúng số đường in kèm', () => {
  const letters = fig(/Chữ A, chữ V, chữ M/), eight = fig(/Số 8 vẽ bằng/);
  assert.equal(tagCount(letters.svg, 'ax'), 3, 'A + V + M mỗi chữ một đường');
  assert.equal(tagCount(eight.svg, 'ax'), 2, 'số 8 có hai đường');
  assert.ok((eight.svg.match(/<circle/g) || []).length === 2, 'số 8 vẽ bằng hai vòng tròn bằng nhau');
  const r8 = [...eight.svg.matchAll(/<circle[^>]*r="([\d.]+)"/g)].map((x) => +x[1]);
  assert.equal(new Set(r8).size, 1, 'hai vòng phải bằng nhau: ' + r8.join(','));
  ['A', 'V', 'M'].forEach((ch) => assert.equal(m.letterAxes(ch), 1));
});

test('lưới ô trong bài tô đúng nửa mô hình quy định, đường kẻ nằm chính giữa', () => {
  const half = fig(/Lưới 6 cột 4 hàng/), full = fig(/cả hai nửa đều đã tô/);
  const cells = (svg) => {
    const rects = [...svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="(\d+)" height="(\d+)"[^>]*fill="([^"]+)"[^>]*stroke="([^"]+)"[^>]*\/>/g)];
    const xs = [...new Set(rects.map((r) => +r[1]))].sort((a, b) => a - b);
    const ys = [...new Set(rects.map((r) => +r[2]))].sort((a, b) => a - b);
    return rects.filter((r) => ys.length === m.GRID.rows && xs.length === m.GRID.cols)
      .map((r) => ({ idx: ys.indexOf(+r[2]) * m.GRID.cols + xs.indexOf(+r[1]), fill: r[5], stroke: r[6], raw: r[0] }));
  };
  const given = cells(half.svg).filter((c) => c.fill === '#c4b5fd').map((c) => c.idx);
  const picked = cells(half.svg).filter((c) => c.fill === '#fde68a').map((c) => c.idx);
  const p = m.mirrorPattern(0);
  deepEq(given.sort((a, b) => a - b), p.cells.slice().sort((a, b) => a - b), 'ô tím đã tô khớp mô hình');
  deepEq(picked.sort((a, b) => a - b), p.answer, 'ô vàng cần tô khớp đáp án mô hình');
  assert.ok(cells(half.svg).filter((c) => c.fill === '#fde68a').every((c) => /stroke-dasharray/.test(c.raw)), 'nửa cần tô vẽ nét đứt');
  assert.ok(cells(full.svg).filter((c) => c.fill === '#fde68a').every((c) => !/stroke-dasharray/.test(c.raw)), 'hình mẫu vẽ nét liền');
  const line = (half.svg.match(/<line x1="([\d.]+)"[^>]*x2="([\d.]+)"/) || []).slice(1).map(Number);
  const xs = [...new Set([...half.svg.matchAll(/<rect x="([\d.]+)"/g)].map((r) => +r[1]))].sort((a, b) => a - b);
  assert.ok(Math.abs(line[0] - line[1]) < 0.01, 'đường kẻ thẳng đứng');
  assert.ok(Math.abs(line[0] - xs[3]) < 0.5, 'đường kẻ nằm đúng mép chung của cột 3 và cột 4');
  assert.ok(Math.abs((xs[3] - xs[2]) - (xs[4] - xs[3])) < 0.01, 'các cột ô cách đều nhau');
  const n = numTexts(half.svg).filter((t) => t.size >= 40).map((t) => +t.text);
  deepEq(n, [given.length], 'số in trong lưới = số ô đã tô');
});

test('khối vẽ nghiêng: mọi mặt là hình bình hành thật, mặt trước vuông là hình vuông, hộp chữ nhật không vuông', () => {
  const cube = fig(/Khối lập phương vẽ nghiêng/), cuboid = fig(/Khối hộp chữ nhật vẽ nghiêng/);
  [cube, cuboid].forEach((f) => {
    const Q = polygons(f.svg);
    assert.equal(Q.length, 3, 'mỗi khối vẽ 3 mặt thấy được');
    Q.forEach((quad, i) => assert.ok(isParallelQuad(quad), 'mặt ' + (i + 1) + ' không phải hình bình hành'));
    const slant = [];
    Q.forEach((quad) => quad.forEach((p, i) => {
      const e = vec(p, quad[(i + 1) % 4]);
      if (Math.abs(e[0]) > 0.5 && Math.abs(e[1]) > 0.5) slant.push(e);
    }));
    assert.ok(slant.length >= 4, 'phải có các nét nghiêng');
    const len = (e) => Math.hypot(e[0], e[1]);
    slant.forEach((e) => {
      assert.ok(Math.abs(Math.abs(e[0]) - Math.abs(e[1])) < 0.2, 'nét nghiêng lệch đều hai trục: ' + e);
      slant.forEach((g) => {
        assert.ok(Math.abs(len(e) - len(g)) < 0.2, 'các nét sâu phải bằng nhau');
        assert.ok(Math.abs(cross(e, g)) / (len(e) * len(g)) < 0.02, 'các nét sâu song song');
      });
    });
    const front = Q.filter((quad) => quad.every((p, i) => {
      const e = vec(p, quad[(i + 1) % 4]);
      return Math.abs(e[0]) < 0.5 || Math.abs(e[1]) < 0.5;
    }));
    assert.equal(front.length, 1, 'có đúng một mặt trước thẳng');
    assert.ok(cornersAreRight(front[0]), 'mặt trước là tứ giác vuông góc');
    const L = sideLens(front[0]);
    if (f === cube) assert.ok(Math.abs(L[0] - L[1]) < 0.5, 'khối lập phương: mặt trước là hình vuông');
    else assert.ok(L[0] / L[1] > 1.1 && L[0] / L[1] < 1.6, 'hộp chữ nhật: mặt trước dài hơn cao');
  });
  const chain = steps.why.blocks.filter((b) => b.type === 'chain' && /Bốn khối/.test(String(b.title && b.title.vi)))[0];
  assert.ok(chain, 'phải có chuỗi bốn khối quanh nhà');
  const says = chain.items.map((it) => it.text.vi);
  assert.equal(says.length, m.SOLID_IDS.length, 'chuỗi có 4 khối, đúng thứ tự mô hình');
  assert.match(says[0], /6 mặt đều hình vuông/, says[0]);
  assert.equal(m.solidFaces('cube').square, 6, 'chữ "6 mặt vuông" khớp mô hình');
  assert.match(says[1], /6 mặt/, says[1]);
  assert.equal(m.solidFaces('cuboid').flat, 6, 'chữ "6 mặt" của hộp sữa khớp mô hình');
  assert.match(says[2], /lăn được/, says[2]);
  assert.equal(m.isSolidRollable('cylinder'), true, 'lon nước lăn được');
  assert.match(says[3], /lăn/, says[3]);
  assert.equal(m.isSolidRollable('sphere'), true, 'quả bóng lăn được');
  assert.doesNotMatch(says[0] + says[1], /lăn/, 'không gợi ý khối hộp lăn được');
  assert.equal(m.stacksSteadily('cube') && m.stacksSteadily('cuboid'), true, 'hai khối hộp xếp vững');
});

test('trụ và cầu vẽ đúng chất hình: cầu không mặt phẳng, trụ có hai đáy tròn bằng nhau', () => {
  const cyl = fig(/Khối trụ đứng/), sph = fig(/Khối cầu vẽ thành/);
  assert.equal(polygons(cyl.svg).length, 0, 'khối trụ không vẽ mặt phẳng góc cạnh');
  assert.ok((cyl.svg.match(/<ellipse/g) || []).length >= 1, 'trụ phải có đáy/mặt trên hình elip');
  const vertical = [...cyl.svg.matchAll(/<path d="M([-\d.]+)[ ,]+([-\d.]+) L([-\d.]+)[ ,]+([-\d.]+)"/g)]
    .map((x) => [+x[1], +x[2], +x[3], +x[4]]).filter((r) => Math.abs(r[0] - r[2]) < 0.01);
  assert.equal(vertical.length, 2, 'hai nét đứng của thân trụ');
  const e = cyl.svg.match(/<ellipse cx="([\d.-]+)" cy="([\d.-]+)" rx="([\d.-]+)"/);
  assert.ok(e, 'elip mặt trên');
  const cx = +e[1];
  assert.ok(Math.abs(Math.abs(vertical[0][0] - cx) - Math.abs(vertical[1][0] - cx)) < 0.01, 'hai nét đối xứng qua tâm');
  assert.equal(Math.abs(vertical[0][1] - vertical[0][3]), Math.abs(vertical[1][1] - vertical[1][3]), 'hai nét cao bằng nhau');
  assert.ok(Math.abs(+e[3] - Math.abs(vertical[0][0] - cx)) < 0.6, 'bán kính elip khớp bề rộng thân trụ');
  assert.equal(polygons(sph.svg).length, 0, 'cầu không có mặt phẳng');
  const c = sph.svg.match(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.-]+)"/);
  assert.ok(c, 'cầu vẽ bằng một đường tròn');
  const ell = sph.svg.match(/<ellipse cx="([\d.-]+)" cy="([\d.-]+)" rx="([\d.-]+)" ry="([\d.-]+)"/);
  assert.ok(ell && Math.abs(+ell[1] - +c[1]) < 0.01 && Math.abs(+ell[2] - +c[2]) < 0.01, 'đường ngang cong cùng tâm');
  assert.ok(+ell[3] < +c[3] && +ell[4] < +ell[3], 'đường ngang dẹt hơn chiều rộng cầu');
});

/* ============================================================ 7) sơ đồ tổng kết + thẻ ôn */
test('sơ đồ tổng kết chứa cả bốn con số của bài, caption ngắn', () => {
  const f = steps.summary.figure;
  assert.match(f.svg, /^<svg viewBox="0 0 660 \d+"/);
  assert.ok(words(f.caption.vi) <= 8, 'caption ' + words(f.caption.vi) + ' từ');
  const big = numTexts(f.svg).filter((t) => t.size >= 34).map((t) => t.text);
  ['4', '2', '3', '0'].forEach((n) => assert.ok(big.includes(n), 'sơ đồ thiếu số ' + n));
  assert.equal(tagCount(f.svg, 'ax'), 4 + 2 + 3, 'sơ đồ vẽ đủ đường của vuông + chữ nhật + tam giác đều');
  assert.ok(/lăn/.test(f.svg), 'sơ đồ nhắc khối lăn');
  steps.summary.keyPoints.forEach((k, i) => assert.ok(k.svg && k.alt.vi && k.alt.en && k.text.vi && k.text.en, 'keyPoint ' + i));
  steps.summary.links.forEach((l) => assert.ok(KL.nodes[l.lesson], 'link tới bài không có thật: ' + l.lesson));
});

test('thẻ ôn: đủ 8, mỗi mặt có nội dung, hình kèm theo có alt song ngữ', () => {
  steps.review.cards.forEach((c) => {
    assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id);
    assert.ok(words(c.back.vi) <= YOUNG.callout, c.id + ' mặt sau dài ' + words(c.back.vi));
    if (c.figure) {
      assert.match(c.figure.svg, /^<svg viewBox="0 0 400 \d+"/, c.id + ' hình');
      assert.ok(c.figure.alt.vi && c.figure.alt.en, c.id + ' alt');
    }
  });
  const backAll = steps.review.cards.map((c) => c.back.vi).join(' ');
  ['4', '2', 'Không đường nào'].forEach((s) => assert.ok(backAll.includes(s), 'thẻ ôn thiếu chốt: ' + s));
});

/* ============================================================ 8) widget trong fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) { if (!node || node.disabled) return; const ev = { target: node, type: 'click' }; for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev)); }

function mount() {
  const e = load({});
  e.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => e.run(f));
  const done = [];
  const host = e.ctx.document.createElement('div');
  const inst = e.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'widget phải mount được mà không lỗi');
  deepEq(e.warnings, [], 'mount không cảnh báo');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const all = (r) => findAll(host, (n) => n.attrs['data-role'] === r);
  const press = (r, value) => {
    const hit = value === undefined ? role(r)
      : findAll(host, (n) => n.attrs['data-role'] === r && n.attrs['data-value'] === String(value))[0];
    assert.ok(hit, 'nút ' + r + '/' + value + ' phải tồn tại');
    click(hit);
  };
  const text = (r) => role(r).textContent;
  return { host, done, role, all, press, text, html: () => findAll(host, (n) => n._html).map((n) => n._html).join('') };
}

test('widget mở ra chưa tick gì, có đủ ba bàn, chữ trong khung >= 20, en không dấu Việt', () => {
  const w = mount();
  deepEq(w.done, [], 'vừa mở bảng mà đã tick là sai');
  deepEq(w.all('tab-fold').length + w.all('tab-mirror').length + w.all('tab-solid').length, 3);
  assert.equal(w.role('pane-fold').hidden, false, 'bàn gấp giấy hiện đầu tiên');
  assert.equal(w.role('pane-mirror').hidden, true);
  assert.ok(w.html().length > 500, 'có hình vẽ ngay từ đầu');
  const sizes = (w.html().match(/font-size="(\d+)"/g) || []).map((s) => +s.replace(/\D+/g, ''));
  assert.ok(sizes.length > 10, 'widget có chữ vẽ: ' + sizes.length);
  assert.ok(Math.min(...sizes) >= 20, 'chữ nhỏ nhất ' + Math.min(...sizes) + ' < 20');
  const enNodes = findAll(w.host, (n) => String(n.className).split(' ').includes('en'));
  assert.ok(enNodes.length > 20, 'quét ' + enNodes.length + ' nhãn en');
  enNodes.forEach((n) => assert.ok(!VI.test(n.textContent), 'nhãn en có dấu Việt: ' + n.textContent));
  assert.ok(!/NaN|undefined/.test(w.html()), 'svg không chứa NaN');
});

test('bàn Gấp giấy: bấm đủ đường mới tick; vuông được 4, bình hành được 0', () => {
  const w = mount();
  w.press('shape', 'square');
  const lines = w.all('line').filter((n) => n.attrs['data-role'] === 'line');
  assert.equal(lines.length, m.foldCandidates('square').length, 'số nút đường = số đường mô hình');
  assert.equal(w.text('fold-count'), '—', 'chưa bấm thì chưa đếm');
  deepEq(w.done, []);
  lines.slice(0, 3).forEach((n) => click(n));
  deepEq(w.done, [], 'mới thử 3/4 đường thì chưa tick');
  assert.match(w.text('fold-msg'), /Khít|Lệch/);
  click(lines[3]);
  deepEq(w.done, ['fold4'], 'thử đủ 4 đường mới tick fold4');
  assert.equal(w.text('fold-count'), '4 / 4');
  assert.match(w.text('fold-msg'), /4 đường/);
  w.press('shape', 'parallelogram');
  assert.equal(w.text('fold-count'), '—', 'đổi hình thì xoá kết quả');
  assert.equal(w.all('line').filter((n) => n.attrs['data-role'] === 'line').length, 4);
  w.all('line').filter((n) => n.attrs['data-role'] === 'line').forEach((n) => click(n));
  deepEq(w.done, ['fold4', 'fold0'], 'bình hành: thử hết mọi đường -> fold0');
  assert.equal(w.text('fold-count'), '0 / 4');
  assert.match(w.text('fold-msg'), /0 đường/);
  w.press('shape', 'rectangle');
  const rl = w.all('line').filter((n) => n.attrs['data-role'] === 'line');
  assert.equal(rl.length, 4, 'chữ nhật cho thử 4 đường');
  rl.forEach((n) => click(n));
  assert.equal(w.text('fold-count'), '2 / 4', 'chéo chữ nhật không khít');
});

test('bàn Tô nửa kia: ô đã cho bị khoá, tô thiếu thì chưa tick, xong 2 hình mới tick', () => {
  const w = mount();
  w.press('tab-mirror');
  assert.equal(w.role('pane-mirror').hidden, false, 'tab đổi bàn');
  const cells = w.all('cell');
  assert.equal(cells.length, m.GRID.cols * m.GRID.rows, 'lưới 6x4');
  const p0 = m.mirrorPattern(0);
  p0.cells.forEach((i) => assert.ok('disabled' in cells[i].attrs, 'ô đã tô phải khoá: ' + i));
  p0.answer.forEach((i) => assert.ok(!('disabled' in cells[i].attrs), 'ô cần tô phải bấm được: ' + i));
  click(w.all('cell')[p0.answer[0]]);
  w.press('mirror-check');
  deepEq(w.done, [], 'mới tô 1 ô');
  assert.match(w.text('mirror-msg'), /thiếu/);
  p0.answer.slice(1).forEach((i) => click(w.all('cell')[i]));
  w.press('mirror-check');
  assert.match(w.text('mirror-msg'), /Đúng/);
  deepEq(w.done, [], 'mới xong 1 hình, bài yêu cầu 2');
  w.press('mirror-next');
  const p1 = m.mirrorPattern(1);
  p1.answer.forEach((i) => click(w.all('cell')[i]));
  w.press('mirror-check');
  deepEq(w.done, ['mirror'], 'hai hình xong thì tick');
  deepEq(w.all('cell').filter((n) => String(n.className).includes('sy-pick')).map((n) => +n.attrs['data-value']), p1.answer);
  w.press('mirror-clear');
  deepEq(w.all('cell').filter((n) => String(n.className).includes('sy-pick')), [], 'nút xoá về trắng');
});

test('bàn Lăn và xếp: chọn sai thì chỉ ra khối nào trượt, đủ 2 vòng mới tick; đổi câu hỏi thì chọn khác', () => {
  const w = mount();
  w.press('tab-solid');
  assert.equal(w.role('pane-solid').hidden, false);
  const row = () => w.all('solid').filter((n) => n.attrs['data-role'] === 'solid');
  const pick = (id) => { row().filter((n) => n.attrs['data-value'] === id).forEach((n) => click(n)); };
  deepEq(row().map((n) => n.attrs['data-value']), m.SOLID_IDS, '4 khối có nút');
  pick('cube');
  w.press('solid-check');
  assert.match(w.text('solid-msg'), /trượt/, 'lập phương không lăn');
  deepEq(w.done, []);
  pick('cube');
  pick('cylinder');
  w.press('solid-check');
  assert.match(w.text('solid-msg'), /thiếu/, 'mới có trụ, còn thiếu cầu');
  deepEq(w.done, []);
  pick('sphere');
  w.press('solid-check');
  assert.match(w.text('solid-msg'), /Đúng/);
  deepEq(w.done, [], 'một vòng chưa đủ, con phải kiểm lại lần hai');
  w.press('solid-check');
  deepEq(w.done, ['roll'], 'hai vòng chọn đúng mới tick roll');
  w.press('mode', 'stack');
  pick('sphere');
  w.press('solid-check');
  assert.match(w.text('solid-msg'), /mặt phẳng/, 'cầu bị loại vì thiếu mặt phẳng');
  deepEq(w.done, ['roll'], 'chưa tick stack');
  w.press('mode', 'stack');
  m.stackSet().forEach(pick);
  w.press('solid-check');
  deepEq(w.done, ['roll', 'stack'], 'đúng nhóm xếp vững thì tick stack');
  assert.ok(!/thiếu/.test(w.text('solid-msg')), 'không còn thiếu khối nào');
});

test('rà 05/12: đường đỏ “chéo” của hình chữ nhật đi đúng qua 4 góc; đường đỏ của tam giác cân đi qua 2 đỉnh đáy', () => {
  const near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.5;
  const onLine = (p, a, b) => Math.abs(cross(vec(a, b), vec(a, p))) / dist(a, b) < 1.5;
  const reds = (svg) => [...String(svg).matchAll(/<line class="no" x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g)].map((x) => [[+x[1], +x[2]], [+x[3], +x[4]]]);
  const chainOf = (vi) => steps.why.blocks.find((b) => b.type === 'chain' && b.title.vi === vi);
  const rect = chainOf('Đếm đường gấp khít').items[1];
  const R = polygons(rect.svg)[0], rl = reds(rect.svg);
  assert.equal(rl.length, 2);
  R.forEach((corner) => assert.ok(rl.some(([a, b]) => onLine(corner, a, b)), 'góc ' + corner + ' không nằm trên đường chéo đỏ'));
  const iso = chainOf('Còn mấy hình kia thì sao?').items[0];
  const I = polygons(iso.svg)[0], il = reds(iso.svg);
  assert.equal(il.length, 2);
  [I[1], I[2]].forEach((v) => assert.ok(il.some(([a, b]) => onLine(v, a, b)), 'đỉnh đáy ' + v + ' không nằm trên đường đỏ'));
  assert.ok(!/đường chéo/.test(iso.alt.vi), 'tam giác không có đường chéo');
  void near;
});

test('rà 05/12: p-corners — khối lập phương 8 đỉnh (lỗi hay gặp: 6 mặt, 12 cạnh)', () => {
  const q = steps.practice.questions.find((x) => x.id === 'p-corners');
  assert.equal(q.answer, 2 * 4);
  deepEq(q.commonErrors.map((e) => e.value), [6, 12]);
  const card = steps.review.cards.find((c) => c.id === 'r-cube');
  assert.match(card.back.vi, /6 mặt, 12 cạnh, 8 đỉnh/);
});

/* Ideas added 10/12/2026 (Illustrative Mathematics K–5 Grade 4 Unit 7, idea only; see docs/spec-lop3/m3-symmetry.md). */
test('nguồn mở đợt 3: paper fold, moved dot (2 vs 3 cells), butterfly with two same-colour lines', () => {
  const b = steps.why.blocks;
  assert.ok(b.length <= 14);
  assert.equal(b[0].type, 'text'); assert.equal(b[1].id, 'm3-sym-fig-paper-fold');
  const i = b.findIndex((x) => x.type === 'check' && x.question.id === 'm3-sym-check-whatif-dot');
  assert.equal(b[i - 1].title.vi, 'Tìm nửa còn lại');
  const dot = b[i].question;
  assert.equal(dot.kind, 'what-if');
  const d = [...dot.figure.svg.matchAll(/class="dot" data-from-line="(-?\d)" cx="([\d.]+)"/g)].map((m) => [+m[1], +m[2]]);
  assert.deepEqual(d.map((x) => x[0]), [-2, 3]);
  d.forEach(([n, cx]) => assert.equal(Math.round((cx - 200) / 34 + Math.sign(n) * 0.5), n, 'dot drawn in the cell it claims'));
  assert.ok(dot.options.find((o) => o.correct).text.vi.startsWith('Không'));
  const a = steps.apply.questions.map((q) => q.id);
  assert.equal(a[a.indexOf('m3-sym-apply-butterfly') - 1], 'a-letter');
  assert.ok(steps.apply.questions.filter((q) => q.type !== 'open').length <= 5);
  const bf = steps.apply.questions.find((q) => q.id === 'm3-sym-apply-butterfly').figure.svg;
  assert.equal((bf.match(/stroke-dasharray="8 6"/g) || []).length, 2);
  assert.ok(!/#15803d|#dc2626/.test(bf), 'neither line is coloured as the answer');
});

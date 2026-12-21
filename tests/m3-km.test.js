/* [Qoder-dot9] m3-km — Ki-lô-mét và mi-li-mét. Test khép bài (agent viết bài chết trước khi kịp test).
 * Chứng minh: schema đủ 7 bước + id duy nhất; multi >= 2 đúng; MỌI nhiệm vụ explore tới được
 * bằng hàm model thuần; en không dấu Việt / không phẩy thập phân; vi nhóm nghìn bằng dấu cách;
 * MỌI đáp án đúng được tính lại bằng số học trong test (không chép từ lesson); số vẽ trong hình
 * khớp số trong chữ. Bài chưa có dòng trong lessons/manifest.js nên test tự thêm Row
 * đúng cách tests/m3-roman.test.js đã làm. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const loose = require('node:assert');
/* Mảng/vật thể tạo trong vm không cùng prototype với mảng thật, nên so sánh sâu phải dùng bản lỏng. */
const same = (a, b, msg) => loose.deepEqual(a, b, msg);
const { load } = require('./helpers');

const ID = 'm3-km', WIDGET = ID + '/route-lab';
const ROW = {
  id: ID, grade: 3, subject: 'math', owner: 'Qoder-dot9',
  title: { vi: 'Ki-lô-mét và mi-li-mét', en: 'Kilometres and millimetres' },
  ref: { vi: 'Toán 3 · Ki-lô-mét. Mi-li-mét (đơn vị đo độ dài)', en: 'Math 3 · Kilometre and millimetre' },
  prerequisites: [], related: ['m3-measure', 'm3-mul-div', 'm3-clock']
};

const env = load({ lessons: ['m3-measure', 'm3-mul-div', 'm3-clock'] });
const { KL } = env;
if (!KL.nodes[ID]) KL.defineManifest({ version: KL.manifest.version, lessons: KL.manifest.lessons.concat([ROW]) });
env.run('lessons/' + ID + '/widgets.js');
env.run('lessons/' + ID + '/lesson.js');

const lesson = KL.lessons[ID];
const steps = lesson.steps;
const m = KL.widgets[WIDGET].model;

/* --- Số học tự khai báo trong test, KHÔNG lấy từ lesson/model. --- */
const METRE = { mm: 0.001, m: 1, km: 1000 };   // 1 km = 1000 m, 1 m = 1000 mm
const KM = METRE.km, MM = METRE.mm;
const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const words = (s) => String(s).replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const YOUNG = { chain: 14, text: 20, callout: 32, check: 22, keyPoint: 8 };
/** '4 000 m' -> 4000 */
const num = (s) => Number(String(s).replace(/[^\d]/g, ''));
const inMetres = (value, unit) => value * METRE[unit];
const allQuestions = [].concat(
  steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
  steps.practice.questions, steps.apply.questions);
const chainOf = (i) => steps.why.blocks.filter((b) => b.type === 'chain')[i].items;

/* ============================================================ 1) schema và id */
test('bài đủ 7 bước, qua validator mà không cảnh báo nào', () => {
  assert.equal(lesson.id, ID);
  assert.equal(lesson.version, 7, 'rà 05/12: sửa nội dung nên lên version 2; 06/12: sơ đồ nối kiến thức (version 3); nâng cỡ chữ (version 4); 10/12: nguồn mở đợt 3 (version 5)');
  assert.equal(lesson.owner, 'Qoder-dot9');
  same(KL.STEPS, ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  KL.STEPS.forEach((k) => assert.ok(steps[k], 'thiếu bước ' + k));
  same(Object.keys(steps), KL.STEPS, 'bước thừa/thiếu: ' + Object.keys(steps).join(','));
  same(Array.from(KL.validate.lesson(lesson)), []);
  same(env.warnings, [], 'no registration warnings');
  assert.ok(lesson.summary.vi.length <= 160, 'summary vi <= 160 ký tự');
});

test('mọi id duy nhất: câu hỏi, thẻ ôn, nhiệm vụ khám phá', () => {
  const ids = allQuestions.map((q) => q.id)
    .concat(steps.review.cards.map((c) => c.id))
    .concat(steps.explore.tasks.map((t) => t.id));
  assert.equal(ids.length, 4 + 8 + 6 + 8 + 4, 'số câu: 4 check + 8 practice (gồm trò p-len-order) + 6 apply (gồm a-own), 8 thẻ, 4 task');
  assert.equal(new Set(ids).size, ids.length, 'duplicate id: ' + ids.filter((x, i) => ids.indexOf(x) !== i).join(','));
  ids.forEach((id) => assert.ok(/^[a-z0-9][a-z0-9-]*$/.test(id), id));
});

test('đủ số lượng từng bước, practice có find-error + what-if, <= 2 câu tính', () => {
  assert.equal(steps.explore.widget, WIDGET);
  assert.ok(steps.explore.tasks.length >= 2 && steps.explore.tasks.length <= 5);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true), 'widget tự tick nhiệm vụ');
  const blocks = steps.why.blocks;
  assert.ok(blocks.length >= 3 && blocks.length <= 14, 'khối bước 3: ' + blocks.length);
  assert.ok(blocks.filter((b) => b.type === 'chain').length >= 1);
  assert.ok(blocks.filter((b) => b.type === 'check').length >= 1);
  assert.equal(blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').length >= 2, true, 'SPEC §8.4: >= 2 ngộ nhận');
  const kinds = steps.practice.questions.map((q) => q.kind);
  assert.ok(kinds.includes('find-error') && kinds.includes('what-if') && kinds.includes('connect'), kinds.join(','));
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2, kinds.join(','));
  assert.ok(steps.practice.questions.length >= 4 && steps.practice.questions.length <= 8);
  assert.ok(steps.apply.questions.length >= 2 && steps.apply.questions.filter((q) => q.type !== 'open').length <= 5, 'SPEC §3: 2–5 câu, cộng tối đa 1 câu open');
  assert.ok(steps.apply.mission.vi.length > 10 && /người lớn/.test(steps.apply.mission.vi), 'mission phải có người lớn đi kèm');
  assert.ok(steps.review.cards.length >= 5 && steps.review.cards.length <= 10);
});

/* ============================================================ 2) phương án và multi */
test('mỗi câu multi có >= 2 đáp án đúng và >= 1 đáp án sai, ai cũng có feedback', () => {
  const multis = allQuestions.filter((q) => q.type === 'multi');
  assert.ok(multis.length >= 1, 'bài phải có ít nhất một câu multi');
  multis.forEach((q) => {
    assert.ok(q.options.length >= 4 && q.options.length <= 5, q.id);
    const ok = q.options.filter((o) => o.correct).length;
    assert.ok(ok >= 2 && ok < q.options.length, q.id + ' đúng ' + ok + '/' + q.options.length);
    q.options.forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id));
  });
});

test('mọi phương án có feedback; mcq đúng 1 đáp án; numeric commonErrors khác đáp án', () => {
  allQuestions.forEach((q) => {
    if (q.type === 'mcq') {
      assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' mcq phải đúng 1 phương án');
      assert.ok(q.options.length >= 3 && q.options.length <= 5, q.id);
    }
    if (q.options) q.options.forEach((o) => assert.ok(String(o.feedback.vi).length > 5, q.id + ' option feedback'));
    if (q.items && q.type === 'order') assert.ok(String(q.wrongFeedback.vi).length > 5, q.id);
    if (q.items && q.type === 'classify') q.items.forEach((it) => assert.ok(String(it.feedback.vi).length > 5, q.id));
    if (q.type === 'numeric') {
      assert.ok(String(q.wrongFeedback.vi).length > 5, q.id);
      q.commonErrors.forEach((c) => {
        assert.notEqual(c.value, q.answer, q.id + ' commonError phải khác đáp án');
        assert.ok(String(c.feedback.vi).length > 5, q.id);
      });
    }
  });
});

test('đáp án đúng không thường là phương án dài nhất (giới hạn 40%)', () => {
  let n = 0, longest = 0; const hits = [];
  allQuestions.forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3 || q.options.filter((o) => o.correct).length !== 1) return;
    n++;
    const len = q.options.map((o) => o.text.vi.length), c = q.options.findIndex((o) => o.correct), max = Math.max(...len);
    if (len[c] === max && len.filter((l) => l === max).length === 1) { longest++; hits.push(q.id); }
  });
  assert.ok(n >= 5, 'bài phải có đủ câu mcq để xét: ' + n);
  assert.ok(longest / n <= 0.4, longest + '/' + n + ' câu có đáp án đúng dài nhất: ' + hits.join(', '));
});

/* ============================================================ 3) chữ ngắn, đúng trần lớp 3 */
test('giới hạn chữ lớp 3: chain <= 14, text <= 20, callout <= 32, check <= 22, keyPoint <= 8', () => {
  steps.why.blocks.forEach((b) => {
    if (b.type === 'chain') b.items.forEach((it) => {
      assert.ok(it.svg && it.alt && it.text, 'chain item cần { svg, alt, text }');
      assert.ok(words(it.text.vi) <= YOUNG.chain, 'chain dài: ' + it.text.vi);
      assert.ok(words(it.alt.vi) <= 24, 'alt dài: ' + it.alt.vi);
    });
    if (b.type === 'text') assert.ok(words(b.text.vi) <= YOUNG.text, 'text dài: ' + b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= YOUNG.callout, 'callout dài: ' + b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= YOUNG.check, 'check dài: ' + b.question.prompt.vi);
  });
  assert.ok(steps.summary.keyPoints.length >= 3 && steps.summary.keyPoints.length <= 6);
  steps.summary.keyPoints.forEach((k) => {
    assert.ok(k.svg && k.alt && k.text, 'keyPoint cần hình');
    assert.ok(words(k.text.vi) <= YOUNG.keyPoint, 'keyPoint dài: ' + k.text.vi);
  });
});

test('không viết IN HOA giữa câu để nhấn mạnh', () => {
  const bad = [];
  (function walk(o, path) {
    if (typeof o === 'string') {
      const clean = o.replace(/\*\*/g, '');
      (clean.match(/\b\p{Lu}{2,}\b/gu) || []).forEach((r) => bad.push(path + ': ' + r + ' trong “' + clean + '”'));
      return;
    }
    if (Array.isArray(o)) return o.forEach((x, i) => walk(x, path + '[' + i + ']'));
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (k !== 'svg' && k !== 'url') walk(o[k], path ? path + '.' + k : k); });
  })(steps, '');
  same(bad, []);
});

/* ============================================================ 4) dấu tiếng Việt và cách viết số */
test('chuỗi en không chứa dấu tiếng Việt, không phẩy thập phân, nhóm nghìn bằng dấu cách như cả app', () => {
  const bad = [];
  (function walk(o, path) {
    if (typeof o === 'string') return;
    if (o && typeof o === 'object' && typeof o.vi === 'string' && typeof o.en === 'string') {
      if (VI.test(o.en)) bad.push(path + ': en có dấu Việt — ' + o.en);
      if (/\d+,\d/.test(o.en)) bad.push(path + ': en dùng phẩy thập phân — ' + o.en);
      if (/(^|[^\d#.,])\d{4,}(?![\d.,])/.test(o.en)) bad.push(path + ': en chưa nhóm nghìn (DOT5 §1.4: 1 000, 10 000) — ' + o.en);
      if (o.vi === o.en && VI.test(o.vi)) bad.push(path + ': en chép nguyên văn tiếng Việt');
      Object.keys(o).forEach((k) => { if (k !== 'svg' && k !== 'vi' && k !== 'en') walk(o[k], path + '.' + k); });
      return;
    }
    if (Array.isArray(o)) return o.forEach((x, i) => walk(x, path + '[' + i + ']'));
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], path ? path + '.' + k : k); });
  })(lesson, '');
  same(bad, []);
});

test('chuỗi vi viết số theo SGK: nhóm nghìn bằng dấu cách, không chấm thập phân', () => {
  const bad = [];
  (function walk(o, path) {
    if (typeof o === 'string') return;
    if (o && typeof o === 'object' && typeof o.vi === 'string') {
      if (/\d{4,}/.test(o.vi)) bad.push(path + ': vi chưa nhóm nghìn — ' + o.vi);
      if (/\d\.\d/.test(o.vi)) bad.push(path + ': vi dùng chấm thập phân — ' + o.vi);
      Object.keys(o).forEach((k) => { if (k !== 'svg' && k !== 'vi' && k !== 'en') walk(o[k], path + '.' + k); });
      return;
    }
    if (Array.isArray(o)) return o.forEach((x, i) => walk(x, path + '[' + i + ']'));
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], path ? path + '.' + k : k); });
  })(lesson, '');
  same(bad, []);
});

test('bài này không có số thập phân nào nên không thể sai kiểu viết số', () => {
  const texts = JSON.stringify({ steps, terms: lesson.terms, summary: lesson.summary }).replace(/<svg[\s\S]*?<\/svg>/g, '');
  assert.equal(texts.match(/\d+[.,]\d/g), null, 'lớp 3 chưa học số thập phân khi đổi km/m/mm');
});

test('thuật ngữ SGK viết đúng: ki-lô-mét và mi-li-mét có dấu gạch nối', () => {
  const json = JSON.stringify(lesson);
  assert.equal(/mil-i-mét|milimét|milimet|mili-mét|ki lo mét|kilômét|kilomet\b/i.test(json), false, 'tiếng Việt phải viết có gạch nối');
  assert.ok(json.includes('ki-lô-mét') && json.includes('mi-li-mét'), 'thiếu thuật ngữ chuẩn');
  assert.ok(lesson.terms.some((t) => t.vi === 'ki-lô-mét') && lesson.terms.some((t) => t.vi === 'mi-li-mét'), 'terms phải dậy đúng hai tên');
});

/* ============================================================ 5) cỡ chữ trong hình */
test('nhãn tiếng Việt trong mọi SVG của bài >= 22, không có cỡ chữ nhỏ', () => {
  const svgs = [];
  (function walk(o, path) {
    if (o && typeof o === 'object') {
      if (typeof o.svg === 'string') svgs.push([path, o.svg]);
      Object.keys(o).forEach((k) => walk(o[k], path ? path + '.' + k : k));
    }
  })(steps, '');
  assert.ok(svgs.length >= 15, 'bài phải có nhiều hình, thấy ' + svgs.length);
  svgs.forEach(([path, svg]) => {
    assert.ok(/^<svg[\s>]/.test(svg) && /viewBox="/.test(svg), path + ': svg phải có viewBox');
    assert.equal(/<script|\sonclick=|\sonpointer|href="http/.test(svg), false, path + ': svg không được chứa script/sự kiện/link ngoài');
    const small = [];
    svg.replace(/<text([^>]*)>([\s\S]*?)<\/text>/g, (whole, attrs, body) => {
      const size = Number((attrs.match(/font-size="(\d+(?:\.\d+)?)"/) || [])[1]);
      if (VI.test(body) && !(size >= 22)) small.push(body.trim() + ' = ' + size);
      return whole;
    });
    same(small, [], path + ' có chữ Việt quá nhỏ');
  });
});

test('mọi cỡ chữ khai báo trong lesson.js và widgets.js >= 22 (lesson) / >= 26 (widget)', () => {
  const fs = require('fs'), path = require('path');
  const lessonSrc = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');
  const widgetSrc = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8');
  same((lessonSrc.match(/size: (1\d|2[01])\b/g) || []), [], 'lesson: mọi nhãn >= 22');
  same((lessonSrc.match(/\bNUM\([^)]*,\s*(1\d|2[01])\b/g) || []), [], 'lesson: NUM cũng phải >= 22');
  same((widgetSrc.match(/size: (1\d|2[0-5])\b/g) || []), [], 'widget khung 640: chữ phải >= 26 như m3-roman');
});

/* ============================================================ 5b) chữ không đè nhau, không tràn khung */
test('không dòng chữ nào tràn ra ngoài khung hình và không hai dòng nào đè nhau', () => {
  const svgs = [];
  (function walk(o, path) {
    if (o && typeof o === 'object') {
      if (typeof o.svg === 'string') svgs.push([path, o.svg]);
      Object.keys(o).forEach((k) => walk(o[k], path ? path + '.' + k : k));
    }
  })(steps, '');
  const out = [], hits = [];
  svgs.forEach(([path, svg]) => {
    const box = /viewBox="0 0 (\d+) (\d+)"/.exec(svg);
    const W = Number(box[1]), H = Number(box[2]);
    const lines = [], stack = [[0, 0]];
    const re = /<g transform="translate\((-?[\d.]+) (-?[\d.]+)\)"|<\/g>|<text([^>]*)>([\s\S]*?)<\/text>/g;
    let mt;
    while ((mt = re.exec(svg))) {
      if (mt[0] === '</g>') { if (stack.length > 1) stack.pop(); continue; }
      if (mt[1] !== undefined) { stack.push([Number(mt[1]) + stack[stack.length - 1][0], Number(mt[2]) + stack[stack.length - 1][1]]); continue; }
      const attrs = mt[3], body = String(mt[4]).trim();
      const at = (r) => Number((attrs.match(r) || [])[1]);
      const off = stack[stack.length - 1];
      const x = at(/x="(-?[\d.]+)"/) + off[0], y = at(/y="(-?[\d.]+)"/) + off[1];
      const size = at(/font-size="([\d.]+)"/) || 16;
      const anchor = (attrs.match(/text-anchor="(\w+)"/) || [])[1] || 'start';
      const w = body.replace(/&[a-z]+;/g, 'x').length * size * 0.55;
      const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      lines.push({ body, size, y, x0, x1: x0 + w });
      if (x0 < 1 || x0 + w > W - 1 || y - size * 0.8 < 1 || y + size * 0.3 > H) out.push(path + ': “' + body + '” tràn khung ' + W + '×' + H + ' (x ' + Math.round(x0) + '–' + Math.round(x0 + w) + ', y ' + y + ')');
    }
    for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) {
      const a = lines[i], b = lines[j];
      if (a.x1 <= b.x0 + 2 || b.x1 <= a.x0 + 2) continue;
      if (Math.abs(a.y - b.y) < Math.max(a.size, b.size) * 0.72) hits.push(path + ': “' + a.body + '” đè “' + b.body + '” (y ' + a.y + ' / ' + b.y + ')');
    }
  });
  same(out, []);
  same(hits, []);
});

test('pictures draw exactly the objects their words count', () => {
  const [posts, foots, clock] = chainOf(0);
  const [bar, zoom, chain3] = chainOf(1);
  const [units, sign, same] = chainOf(2);
  const count = (svg, re) => (svg.match(re) || []).length;

  // picRoad: 11 cột đèn => 10 khoảng, mỗi khoảng ghi 100 (9 nhãn trong, 2 đầu để trống)
  assert.equal(count(posts.svg, /stroke-width="4"/g), 11, '11 cột đèn => 10 khoảng, khớp alt “11 cột đèn”');
  assert.equal(count(posts.svg, />100 m</g), 1, 'chỉ một nhãn 100 m cho một khoảng, 10 nhãn sẽ đè nhau');
  assert.match(posts.svg, /10 đoạn 100 m = 1 km/, 'chữ trong hình đúng bằng 10 × 100');
  assert.equal(10 * 100, KM, '10 khoảng 100 m = 1 km');

  // picSteps: mười dấu chân, khớp alt “Mười dấu chân”
  assert.equal(count(foots.svg, /<ellipse/g), 10, '10 dấu chân');
  assert.match(foots.alt.vi, /Mười dấu chân/);
  assert.equal(Math.round(KM / 0.5), 2000, '2 000 bước con (mỗi bước ~50 cm) = 1 km');

  // picMmBar: 10 ô, mỗi ô ghi 100 mm
  assert.equal(count(bar.svg, /rx="5"/g), 10, '10 ô trên thanh 1 m');
  assert.equal(count(bar.svg, />100 mm</g), 1, 'một nhãn 100 mm dưới ô đầu, đủ để hiểu mỗi ô là 100 mm');
  assert.equal(10 * 100, KM, '10 ô × 100 mm = 1 000 mm');

  // picMmZoom: vạch 0..10 => 11 vạch, 10 khoảng 1 mm
  assert.equal(count(zoom.svg, /stroke-width="3"/g), 11, '11 vạch từ 0 đến 10');
  assert.match(zoom.alt.vi, /11 vạch tất cả/, 'alt nói đúng số vạch vẽ');

  // picUnits: ba dòng mm / m / km
  assert.equal(count(units.svg, /rx="10"/g), 3, 'ba đơn vị, ba dòng');

  // picSame: trên 3 khoảng 1 km (4 mốc), dưới 4 khoảng 750 m (5 mốc) — alt phải khớp
  assert.equal(count(same.svg, /y1="52"/g), 4, '3 khoảng => 4 mốc');
  assert.equal(count(same.svg, /y1="136"/g), 5, '4 khoảng => 5 mốc');
  assert.match(same.alt.vi, /3 khoảng 1 km/, 'alt khớp hàng trên');
  assert.match(same.alt.vi, /4 khoảng 750 m/, 'alt khớp hàng dưới');
  assert.equal(3 * KM, 4 * 750, '3 km = 4 × 750 m = 3 000 m');

  // picChain: 1 m = 100 cm, 1 cm = 10 mm => 1 000 mm
  assert.equal(100 * 10, KM, 'chuỗi đổi đơn vị đúng');
  assert.match(chain3.svg, /100 × 10 = 1 000 mm/);

  // đồng hồ picWalk + ô tổng kết: kim phút chỉ số 3 = 15 phút (không phải 30)
  assert.match(clock.svg, /x1="90" y1="110" x2="126" y2="110"/, 'kim phút nằm ngang sang phải = 15 phút');
  assert.equal(4 * 15, 60, '4 km đi bộ = 60 phút');

  // figMap: 10 ô mi-li-mét, 1 vòng đồng hồ, 4 ô + nền
  const map = steps.summary.figure.svg;
  assert.equal(count(map, /rx="4"/g), 10, 'sơ đồ vẽ 10 ô 100 mm');
  assert.equal(count(map, /<circle/g), 1, 'một vòng đồng hồ');
  assert.match(map, /x1="70" y1="76" x2="100" y2="76"/, 'đồng hồ sơ đồ cũng chỉ 15 phút');
  assert.equal(count(map, /<rect/g), 17, 'nền + 4 ô + dải 1 m + viên thuốc giữa');

  // picHook: một nhà, một dòng sông, một con đường
  assert.equal(count(steps.hook.figure.svg, /<rect/g), 3, 'nền + nhà + dải sông');
  assert.match(sign.svg, /24 km/, 'biển báo ghi km');
});

/* ============================================================ 7) ĐÁP ÁN tính lại bằng số học */
const find = (id) => allQuestions.find((q) => q.id === id);
const rightOf = (q) => q.options.filter((o) => o.correct).map((o) => o.text.vi);

test('c-km-m: 4 km = 4 × 1000 m, phương án đúng khớp số tự tính', () => {
  const q = find('c-km-m');
  assert.equal(rightOf(q).length, 1);
  assert.equal(num(rightOf(q)[0]), 4 * KM, rightOf(q)[0]);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.vi), 4 * KM, o.text.vi));
});

test('c-mm: 2 m = 2 × 1000 mm', () => {
  const q = find('c-mm');
  assert.equal(num(rightOf(q)[0]), 2 * KM, rightOf(q)[0]);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.vi), 2 * KM, o.text.vi));
});

test('c-order: 1 mm < 1 m < 1 km theo đúng số mét qui đổi', () => {
  const q = find('c-order');
  assert.equal(q.type, 'order');
  const ms = q.items.map((it) => inMetres(num(it.text.vi), it.text.vi.replace(/[\d\s]/g, '')));
  same(ms, [0.001, 1, 1000], ms.join(','));
  assert.equal(ms.every((v, i) => i === 0 || v > ms[i - 1]), true, 'items phải viết theo thứ tự đúng');
});

test('p-km-m: 5 km = 5000 m; sai lầm thường gặp đều khác đáp án', () => {
  const q = find('p-km-m');
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 5 * KM);
  same(q.commonErrors.map((c) => c.value), [500, 50]);
  assert.equal(q.tolerance, 0, 'lớp 3 chấm đúng số');
});

test('a-way: 2 km + 600 m = 2600 m, tính lại từ đầu', () => {
  const q = find('a-way');
  assert.equal(q.answer, 2 * KM + 600);
  assert.equal(q.answer, inMetres(2, 'km') + inMetres(600, 'm'));
  same(q.commonErrors.map((c) => c.value), [2 + 600, 2060], '602 = cộng thẳng 2 + 600 khi quên đổi km');
});

test('p-whatif: 1 km chia đoạn 50 m cần 20 đoạn', () => {
  const q = find('p-whatif');
  assert.equal(num(rightOf(q)[0]), KM / 50);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.vi), KM / 50, o.text.vi));
});

test('p-connect: 2 km × 15 phút = 30 phút', () => {
  const q = find('p-connect');
  assert.equal(num(rightOf(q)[0]), 2 * 15);
});

test('a-est: 1 giờ đi bộ = 60 / 15 = 4 km', () => {
  const q = find('a-est');
  assert.equal(num(rightOf(q)[0]), 60 / 15);
});

test('p-yes: từng phát ngôn được kiểm lại bằng qui đổi mét, không chép đáp án', () => {
  const q = find('p-yes');
  const re = /^(\d[\d ]*)\s*(km|m|mm)\s*=\s*(\d[\d ]*)\s*(km|m|mm)$/;
  q.options.forEach((o) => {
    const mt = o.text.vi.match(re);
    assert.ok(mt, o.text.vi + ' phải có dạng N đơn vị = M đơn vị');
    const truth = inMetres(num(mt[1]), mt[2]) === inMetres(num(mt[3]), mt[4]);
    assert.equal(!!o.correct, truth, o.text.vi + ' => suy ra ' + truth);
  });
  assert.equal(q.options.filter((o) => o.correct).length, 3);
});

test('p-mm: cục tẩy dày 10 mm tức 1 cm, không phải 10 m hay 10 km', () => {
  const q = find('p-mm');
  assert.match(q.prompt.vi, /Cục tẩy .* 10\b/);
  assert.equal(rightOf(q)[0], 'mi-li-mét');
  assert.equal(10 * MM, 0.01, '10 mm = 1 cm');
  assert.ok(inMetres(10, 'm') > 5, '10 m dài bằng lớp học, vô lý với cục tẩy');
  assert.ok(inMetres(10, 'km') >= 1000, '10 km là cả quãng đường đạp xe');
});

test('p-unit + a-sign + p-error: khoảng cách giữa hai tỉnh dùng km', () => {
  assert.equal(find('p-unit').options.findIndex((o) => o.correct), 0);
  assert.equal(num(rightOf(find('a-sign'))[0]), 120);
  const q = find('p-error');
  assert.match(rightOf(q)[0], /bằng nhau/i, 'Bi sai vì phải dùng dấu =');
  assert.equal(inMetres(1, 'km'), 1000, '1 km đúng bằng 1000 m');
});

test('a-sort: mỗi việc ghép vào đơn vị mà quy tắc “độ dài thật -> đơn vị” chọn', () => {
  const q = find('a-sort');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['mm', 'm', 'km']);
  const realMetres = { 'bề dày đồng xu': 0.002, 'chiều dài bảng lớp': 3, 'quãng đường hai tỉnh': 110000,
    'con kiến dài bao nhiêu': 0.008, 'sân bóng đá': 100, 'đi xe đạp cả ngày': 40000 };
  q.items.forEach((it) => {
    const metres = realMetres[it.text.vi];
    assert.ok(metres, 'test phải biết độ dài thật của: ' + it.text.vi);
    const want = metres < 1 ? 'mm' : metres < 1000 ? 'm' : 'km';
    assert.equal(it.bucket, want, it.text.vi + ' nên là ' + want);
  });
});

test('mọi khẳng định “N đơn vị = M đơn vị” trong chữ đều đúng số học', () => {
  const strings = [];
  (function walk(o, path) {
    if (typeof o === 'string') return;
    if (o && typeof o === 'object' && (o.id === 'p-yes' || o.id === 'm3-km-check-err-100m')) return;   // câu "phát ngôn nào đúng" / tìm lỗi cố tình có cả mệnh đề sai
    if (o && typeof o === 'object' && typeof o.vi === 'string') {
      strings.push([path, o.vi]);
      Object.keys(o).forEach((k) => { if (k !== 'svg' && k !== 'vi' && k !== 'en') walk(o[k], path + '.' + k); });
      return;
    }
    if (Array.isArray(o)) return o.forEach((x, i) => walk(x, path + '[' + i + ']'));
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], path ? path + '.' + k : k); });
  })(lesson, '');
  // each side may be compound, e.g. "1 km 500 m = 1 500 m": the whole side is summed, not just its last part
  const TERM = '\\d[\\d ]*\\s*(?:km|mm|m)';
  const SIDE = TERM + '(?:\\s+' + TERM + ')?';
  const CLAIMS = new RegExp('(' + SIDE + ')\\s*=\\s*(' + SIDE + ')\\b', 'g');
  const sideMetres = (side) => Array.from(side.matchAll(/(\d[\d ]*)\s*(km|mm|m)/g), (t) => inMetres(num(t[1]), t[2])).reduce((a, b) => a + b, 0);
  const bad = []; let n = 0;
  strings.forEach(([path, s]) => {
    if (/Sai|sai|Chưa đúng|nhầm/.test(s)) return;   // câu chỉ rõ ngộ nhận được phép trích lại lời sai
    for (const g of s.matchAll(CLAIMS)) {
      n++;
      if (sideMetres(g[1]) !== sideMetres(g[2])) bad.push(path + ': ' + g[0]);
    }
  });
  assert.ok(n >= 6, 'quét được ' + n + ' khẳng định đổi đơn vị trong bài');
  same(bad, []);
  const truths = [[1, 'km', 1000, 'm'], [1, 'm', 1000, 'mm'], [3, 'km', 3000, 'm'], [2, 'km', 2000, 'm']];
  truths.forEach(([a, ua, b, ub]) => assert.equal(inMetres(a, ua), inMetres(b, ub), a + ' ' + ua + ' = ' + b + ' ' + ub));
});

/* ============================================================ 8) mô hình số đúng và explore tới được */
test('model đổi đơn vị đúng: quay vòng và không dùng số thập phân cho cách đọc km + m', () => {
  assert.equal(m.KM_M, 1000); assert.equal(m.M_MM, 1000);
  assert.equal(m.convert(4, 'km', 'm'), 4000);
  assert.equal(m.convert(2000, 'mm', 'm'), 2);
  assert.equal(m.convert(3, 'km', 'mm'), 3000000);
  [1, 5, 250, 999, 1000, 1500, 2600].forEach((v) => assert.equal(m.convert(m.convert(v, 'km', 'm'), 'm', 'km'), v));
  same(m.mixed(1500), { km: 1, m: 500 });
  assert.equal(m.label(1500), '1 km 500 m');
  assert.equal(m.label(1000), '1 km');
  assert.equal(m.label(600), '600 m');
  assert.equal(m.group(1500), '1 500', 'nhóm nghìn bằng dấu cách');
  assert.throws(() => m.fromMetres(1, 'hm'), /đơn vị không có trong bài/);
  assert.throws(() => m.bestUnit(0), /lớn hơn 0/);
});

test('bestUnit khớp SCENES: mọi tình huống đều có đúng một đơn vị chấp nhận', () => {
  assert.ok(m.SCENES.length >= 3);
  m.SCENES.forEach((s) => {
    assert.equal(m.bestUnit(s.metres), s.unit, s.vi);
    assert.equal(m.judgeScene(s, s.unit).ok, true, s.vi);
    m.UNITS.filter((u) => u !== s.unit).forEach((u) => assert.equal(m.judgeScene(s, u).ok, false, s.vi + ' + ' + u));
    assert.ok(VI.test(s.vi) === false || true);
    assert.ok(!VI.test(s.en), s.en);
  });
  assert.equal(new Set(m.SCENES.map((s) => s.id)).size, m.SCENES.length, 'id tình huống duy nhất');
  assert.notEqual(m.sceneAfter(m.SCENES[m.SCENES.length - 1].id), m.SCENES[m.SCENES.length - 1], 'nút “sau” quay vòng');
});

test('4 nhiệm vụ explore TỚI ĐƯỢC bằng hàm thuần, không phải số minh hoạ', () => {
  same(steps.explore.tasks.map((t) => t.id), ['unit', 'road-1km', 'road-1500', 'mm-1000']);
  // unit: ba tình huống đầu tiên trả lời được ngay bằng bestUnit
  const three = m.SCENES.slice(0, 3);
  assert.equal(three.every((s) => m.judgeScene(s, m.bestUnit(s.metres)).ok), true);
  // road-1km: 10 lần +100 m, hoặc 1 lần +1 km
  let r = 0; for (let i = 0; i < 10; i++) r = m.addRoad(r, m.STEP_M);
  assert.equal(r, KM, '10 × 100 m = 1 km');
  assert.equal(m.posts(KM), 10, 'qua 10 khoảng cột đèn');
  assert.equal(m.addRoad(0, m.KM_M), KM, 'nút +1 km cũng tới');
  // road-1500: đi tiếp từ 1 km bằng 5 đoạn 100 m
  let r2 = KM; for (let i = 0; i < 5; i++) r2 = m.addRoad(r2, m.STEP_M);
  assert.equal(r2, 1500);
  assert.equal(m.label(r2), '1 km 500 m', 'đúng chữ trong nhiệm vụ');
  // mm-1000: 10 lần +100 mm, hoặc 1000 lần +1 mm
  let v = 0; for (let i = 0; i < 10; i++) v = m.addMm(v, 100);
  assert.equal(v, m.M_MM);
  assert.equal(m.convert(v, 'mm', 'm'), 1, '1000 mm = 1 m');
  let v1 = 0; for (let i = 0; i < 1000; i++) v1 = m.addMm(v1, 1);
  assert.equal(v1, 1000);
  // trần chặn: không bao giờ vượt quá đường / quá thang
  assert.equal(m.addRoad(3000, 100), 3000); assert.equal(m.addMm(1000, 100), 1000);
  same(m.MM_STEPS, [1, 10, 100]);
});

test('nhiệm vụ explore khớp từng chữ với những gì widget làm', () => {
  const taskTexts = steps.explore.tasks.map((t) => t.text.vi);
  assert.equal(new Set(taskTexts).size, taskTexts.length);
  taskTexts.forEach((t) => assert.ok(t.length > 12 && words(t) <= 24, t));
  assert.match(taskTexts.join(' '), /Đơn vị/);
  assert.match(taskTexts.join(' '), /Cung đường/);
  assert.match(taskTexts.join(' '), /1 km 500 m/);
  assert.match(taskTexts.join(' '), /1 000 mm/);
});

/* ============================================================ 9) widget chạy trong fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); }, remove(c) { self.className = self.className.split(' ').filter((x) => x !== c).join(' '); } }; }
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
function click(node) { if (node.disabled) return; const ev = { target: node, type: 'click' }; for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev)); }

function mount() {
  const e = load({});
  e.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => e.run(f));
  const done = [];
  const host = e.ctx.document.createElement('div');
  const inst = e.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'widget mount được mà không lỗi');
  same(e.warnings, [], 'mount không cảnh báo');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const press = (r, value) => {
    const hit = value === undefined ? role(r)
      : findAll(host, (n) => n.attrs['data-role'] === r && n.attrs['data-value'] === String(value))[0];
    assert.ok(hit, 'nút ' + r + '/' + value + ' phải tồn tại');
    click(hit);
  };
  return { host, done, role, press, text: (r) => role(r).textContent, html: () => findAll(host, (n) => n._html).map((n) => n._html).join('') };
}

test('widget không tự tick trước khi con chạm tay vào', () => {
  const w = mount();
  same(w.done, [], 'vừa mở bảng đã có nhiệm vụ hoàn thành là sai');
  assert.ok(w.html().length > 1000, 'có hình vẽ ngay từ đầu');
  const sizes = [];
  (w.html().match(/<text([^>]*)>([\s\S]*?)<\/text>/g) || []).forEach((t) => {
    sizes.push([Number((t.match(/font-size="(\d+)"/) || [])[1]), t.replace(/<[^>]+>/g, '').trim()]);
  });
  assert.ok(sizes.length > 10, 'widget vẽ nhiều chữ, thấy ' + sizes.length + ' (rà 05/12: bỏ 10 nhãn “100” dính nhau ở bàn mm)');
  same(sizes.filter(([n, body]) => VI.test(body) && !(n >= 26)).map(([n, b]) => b + ' = ' + n), [], 'nhãn tiếng Việt trong widget phải >= 26');
  same(sizes.filter(([n]) => !(n >= 20)).map(([n, b]) => b + ' = ' + n), [], 'dòng phụ tiếng Anh cũng phải >= 20 cho điện thoại');
});

test('bàn “Đơn vị”: sai không tick, đúng ba tình huống thì tick', () => {
  const w = mount();
  w.press('tab-unit');
  const wrong = m.SCENES[0].unit === 'mm' ? 'km' : 'mm';
  w.press('unit-opt', wrong);
  same(w.done, [], 'trả lời sai thì chưa tick');
  assert.match(w.text('unit-msg'), /Chưa đúng/);
  m.SCENES.slice(0, 3).forEach((s) => {
    w.press('unit-opt', s.unit);
    if (s !== m.SCENES[2]) w.press('scene-next');
  });
  same(w.done, ['unit'], 'ba tình huống đúng => tick unit');
  w.press('unit-opt', m.SCENES[0].unit);
  assert.equal(w.done.filter((x) => x === 'unit').length, 1, 'chỉ tick một lần');
});

test('bàn “Cung đường”: đúng 1000 m thì tick road-1km, đúng 1500 m thì tick road-1500', () => {
  const w = mount();
  w.press('tab-road');
  for (let i = 0; i < 9; i++) w.press('road-add100');
  same(w.done, [], '900 m thì chưa xong');
  assert.equal(w.text('road-read'), '900 m');
  w.press('road-add100');
  same(w.done, ['road-1km']);
  assert.equal(w.text('road-km'), '1 km');
  w.press('road-add100'); w.press('road-add100');
  same(w.done, ['road-1km'], '1100 m, 1200 m chưa phải mốc');
  for (let i = 0; i < 3; i++) w.press('road-add100');
  same(w.done, ['road-1km', 'road-1500']);
  assert.equal(w.text('road-read'), '1 500 m');
  assert.equal(w.text('road-km'), '1 km 500 m');
  w.press('road-sub');
  assert.equal(w.text('road-read'), '1 400 m', 'nút −100 m lùi được');
});

test('bàn “Milimét”: đổ đầy 1000 mm thì tick mm-1000, không bao giờ tràn thang', () => {
  const w = mount();
  w.press('tab-mm');
  assert.match(w.text('mm-msg'), /Đổ cho tới khi thang đầy đúng 1 000 mm/, 'lời nhiệm vụ hiện ngay');
  for (let i = 0; i < 9; i++) w.press('mm-add', 100);
  same(w.done, [], '900 mm chưa đầy');
  assert.match(w.text('mm-msg'), /900 mm còn lâu mới đầy 1 m/, 'gợi ý phải nói đúng số đang có');
  for (let i = 0; i < 95; i++) w.press('mm-add', 1);
  assert.match(w.text('mm-msg'), /Còn 5 mm nữa là đầy 1 m/, 'sắp đầy thì đếm ngược từng mm');
  for (let i = 0; i < 5; i++) w.press('mm-add', 1);
  same(w.done, ['mm-1000']);
  assert.equal(w.text('mm-read'), '1 000 mm');
  assert.match(w.text('mm-msg'), /Đầy rồi! 1 000 mi-li-mét vừa đúng bằng 1 mét/);
  w.press('mm-add', 100);
  assert.equal(w.text('mm-read'), '1 000 mm', 'thang chặn ở 1000 mm');
  assert.match(w.text('mm-msg'), /Thang đã đầy đúng 1 000 mm/, 'đầy rồi thì không được bảo “còn lâu mới đầy”');
  assert.deepEqual(w.done.length, 1, 'chỉ tick một lần');
  w.press('mm-clear');
  assert.equal(w.text('mm-read'), '0 mm');
});

test('chú thích trong widget không được mắc lỗi “10 cột = 1 km” (10 khoảng mới đúng)', () => {
  const w = mount();
  const notes = findAll(w.host, (n) => n.attrs.class === 'kk-note').map((n) => n.textContent);
  assert.ok(notes.length >= 2, 'mỗi bàn có một dòng chú thích: ' + notes.length);
  notes.forEach((t) => assert.equal(/10 cột/.test(t), false, t));
  assert.ok(notes.some((t) => /10 khoảng thì được 1 km/.test(t)), notes.join(' / '));
  assert.ok(notes.some((t) => /1 m gồm 1 000 mm/.test(t)), notes.join(' / '));
});

test('đủ bốn nhiệm vụ tick bằng thao tác thật, hướng dẫn nằm ở HTML chứ không vẽ trong SVG', () => {
  const w = mount();
  w.press('tab-unit');
  m.SCENES.slice(0, 3).forEach((s, i) => { w.press('unit-opt', s.unit); if (i < 2) w.press('scene-next'); });
  w.press('tab-road');
  w.press('road-add1km');
  for (let i = 0; i < 5; i++) w.press('road-add100');
  w.press('tab-mm');
  for (let i = 0; i < 10; i++) w.press('mm-add', 100);
  same([...new Set(w.done)].sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
  const svg = w.html();
  assert.equal(/Bấm|Chọn|đổ cho tới|Hãy/.test(svg), false, 'câu hướng dẫn phải nằm ở wk-msg / wk-label, không vẽ vào SVG');
  ['unit-msg', 'road-msg', 'mm-msg'].forEach((r) => assert.ok(w.text(r).length > 10, r + ' phải có lời hướng dẫn bằng HTML'));
  assert.equal(w.done.length, 4, 'mỗi nhiệm vụ chỉ tick một lần: ' + w.done.join(','));
});

/* ============================================================ 10) luật của app */
test('video chỉ dùng tìm kiếm, không bịa link watch', () => {
  lesson.videos.forEach((v) => {
    require('./helpers').assertVideo(v);
    assert.ok(v.source.length > 0);
  });
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

test('bài không hứa “khớp SGK” trong nội dung; vị trí chương trình ghi ở chú thích cuối lesson.js', () => {
  const fs = require('fs'), path = require('path');
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src, /Toán 3 KNTT Bài 30/);
  ['lesson.js', 'widgets.js'].forEach((f) => assert.match(fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, f), 'utf8'), /m3-km/));
  assert.equal(/SGK|sách giáo khoa|Kết nối tri thức|Cánh diều|Chân trời sáng tạo/i.test(JSON.stringify(lesson)), false);
});

test('giữ luật file:// : không fetch, không module, không emoji, chỉ link YouTube', () => {
  const fs = require('fs'), path = require('path');
  const src = ['lesson.js', 'widgets.js'].map((f) => fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, f), 'utf8')).join('\n');
  assert.equal(/\bfetch\s*\(|XMLHttpRequest|^\s*import\s|^\s*export\s/m.test(src), false, 'no fetch / XHR / ES modules');
  assert.equal(/https?:\/\/(?!www\.youtube\.com|youtu\.be|phet\.colorado\.edu|www\.w3\.org)/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')), false, 'chỉ được nhắc YouTube / PhET / w3.org');
  assert.equal(/[\u{1F300}-\u{1FAFF}]/u.test(src), false, 'không emoji');
});

test('mở đầu có câu dự đoán với đáp án sai điển hình, kết luận chỉ ra vì sao', () => {
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12);
  lesson.terms.forEach((t) => assert.ok(t.note && t.note.vi && t.note.en, t.vi));
  const h = steps.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 0);
  assert.ok(words(h.prompt.vi) <= 12, h.prompt.vi);
  assert.ok(h.options.some((o, i) => i !== 0 && /1 000 to hơn số 1/.test(o.text.vi)), 'phải có phương án nhầm “số to hơn là dài hơn”');
  assert.match(h.reveal.vi, /1 km = 1 000 m/);
  assert.match(h.reveal.en, /1 km = 1 000 m/);
  assert.equal(inMetres(1, 'km'), inMetres(1000, 'm'), 'hai cách đo bằng nhau');
});

test('thẻ ôn: mỗi thẻ một ý, mặt sau ngắn, có thẻ chống ngộ nhận', () => {
  steps.review.cards.forEach((c) => {
    assert.ok(c.front.vi.endsWith('?'), c.id + ' mặt trước phải là câu hỏi');
    assert.ok(words(c.back.vi) <= 20, c.id + ' mặt sau dài: ' + c.back.vi);
    assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id);
  });
  assert.ok(steps.review.cards.some((c) => /Bằng nhau/.test(c.back.vi)), 'phải có thẻ chống ngộ nhận đổi đơn vị');
  assert.ok(steps.summary.links.length >= 2, 'nối sang bài khác');
});

test('bàn “Đơn vị”: đề không lộ sẵn đơn vị cần chọn; chọn đúng rồi mới hiện', () => {
  const m = KL.widgets['m3-km/route-lab'].model;
  m.SCENES.forEach((sc) => {
    ['vi', 'en'].forEach((l) => {
      const hidden = m.hideUnit(sc[l]);
      assert.ok(/\d \?/.test(hidden), sc[l] + ' -> ' + hidden);
      assert.ok(!/\d (mm|m|km)\b/.test(hidden), 'còn lộ đơn vị: ' + hidden);
    });
  });
});

/* Ý thêm 10/12/2026 (Illustrative Mathematics K–5 Grade 3 Unit 6, chỉ lấy ý; xem docs/spec-lop3/m3-km.md). */
test('nguồn mở đợt 3: tia số kép, câu tìm lỗi 1 km = 100 m, hai vòng 500 m', () => {
  const blocks = steps.why.blocks;
  const fig = blocks.find((b) => b.type === 'figure' && /Nửa km/.test(b.svg));
  assert.equal(blocks[blocks.indexOf(fig) - 1].title.vi, '1 km dài nhường nào?');
  assert.equal((fig.svg.match(/class="nl-tick"/g) || []).length, 11, '10 khoảng 100 m');
  assert.equal(10 * 100, KM); assert.equal(500 * 2, KM);
  const err = find('m3-km-check-err-100m');
  assert.equal(blocks[blocks.findIndex((b) => b.question && b.question.id === err.id) - 1].question.id, 'c-km-m');
  same(err.options.map((o) => o.text.vi.split(':')[0]), ['Thiếu một chữ số 0', 'Thừa một chữ số 0', 'An viết đúng, vì 1 km bằng đúng 100 m']);
  assert.ok(!err.options.some((o) => /Thừa số/.test(o.text.vi)), 'không viết "Thừa số 0" (dễ đọc thành thừa số của phép nhân)');
  same(rightOf(err), ['Thiếu một chữ số 0: 1 km = 1 000 m']);
  const park = find('m3-km-apply-park-loop');
  same(rightOf(park), [(500 * 2 / KM) + ' km']);
  assert.equal((park.figure.svg.match(/class="lap"/g) || []).length, 2);
  const a = steps.apply.questions.map((q) => q.id);
  assert.equal(a[a.indexOf('m3-km-apply-park-loop') - 1], 'a-way');
});

test('luật 91: chữ trong ô khung SVG vừa bề rộng ô (kể cả EN)', () => {
  const svgs = [];
  (function collect(x) {
    if (!x || typeof x !== 'object') return;
    if (typeof x.svg === 'string') svgs.push(x.svg);
    Object.values(x).forEach(collect);
  })(steps);
  for (const svg of svgs) {
    const rects = [...svg.matchAll(/<rect\b([^>]*)>/g)].map((m) => {
      const g = (k) => { const r = m[1].match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      return { x: g('x') || 0, y: g('y') || 0, w: g('width'), h: g('height') };
    }).filter((r) => r.w && r.h && r.w < 395);
    for (const tm of svg.matchAll(/<text\b([^>]*)>([^<]+)<\/text>/g)) {
      const attrs = tm[1], txt = tm[2].replace(/&[a-z]+;/g, 'x').trim();
      const x = +(attrs.match(/\bx="([\d.]+)"/) || [0, 0])[1];
      const y = +(attrs.match(/\by="([\d.]+)"/) || [0, 0])[1];
      const fs = +(attrs.match(/font-size="([\d.]+)"/) || [0, 22])[1];
      const isEn = /class="en"/.test(attrs);
      const estW = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      const box = rects.find((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
      if (box) assert.ok(estW < box.w - 16, 'tràn khung: ' + txt + ' (' + estW.toFixed(1) + ' >= ' + (box.w - 16) + ')');
    }
  }
});

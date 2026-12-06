/* [Qoder-dot11] Bài kiểm chứng cho m8-fractions-alg-ops (Cộng, trừ, nhân, chia phân thức đại số).
 * Ba việc: (1) bài hợp lệ theo khung và dùng đủ cơ chế sẵn có của app (skills, variants, gate, ctx.done);
 * (2) năm cụm kỹ năng phủ kín, mỗi cụm có câu kiểm tra hiểu và biến thể luyện tập;
 * (3) đáp số đại số được kiểm chứng lại bằng số, kể cả các phương án sai phải thực sự sai.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm8-fractions-alg-ops';
const { KL } = load({ lessons: [ID] });
const L = KL.lessons[ID];
const s = L.steps;

const SKILLS = ['concept', 'reason', 'apply', 'visual', 'compute'];
const questions = []
  .concat(s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
  .concat(s.practice.questions)
  .concat(s.apply.questions);

/** Đổi công thức viết như trong bài sang JavaScript: "−" trừ, " : " chia, "·" nhân, x² luỹ thừa. */
function toJs(e) {
  return e.replace(/−/g, '-').replace(/\s*:\s*/g, '/').replace(/·/g, '*').replace(/\u00b2/g, '**2')
    .replace(/([0-9])([x(])/g, '$1*$2').replace(/([x)])(\s*\()/g, '$1*$2').replace(/([)])\s*([0-9x])/g, '$1*$2');
}
function value(js, env) {
  const keys = Object.keys(env);
  const f = new Function(...keys, 'return (' + toJs(js) + ');');
  return f(...keys.map((k) => env[k]));
}
/** Hai biểu thức có cho cùng giá trị trên mọi bộ số đã chọn không? */
function same(a, b, points) {
  return points.every((p) => Math.abs(value(a, p) - value(b, p)) < 1e-9);
}
const PTS = [{ x: 7, y: 3 }, { x: 2.5, y: 11 }, { x: 13, y: 0.5 }, { x: -3, y: 8 }];

test('the lesson is in the manifest and passes the schema validator', () => {
  assert.ok(KL.nodes[ID], ID + ' must be listed in lessons/manifest.js');
  assert.equal(KL.nodes[ID].grade, 8);
  assert.deepEqual(Array.from(KL.validate.lesson(L)), []);
});

test('every question declares 1-2 skills and names its cluster in notes', () => {
  questions.forEach((q) => {
    assert.ok(q.skills && q.skills.length >= 1 && q.skills.length <= 2, q.id + ' needs q.skills');
    q.skills.forEach((k) => assert.ok(SKILLS.indexOf(k) >= 0, q.id + ' unknown skill ' + k));
    assert.match(q.notes.vi, /^Cụm [1-5] · /, q.id + ' notes must name its cluster');
    assert.ok(q.notes.en.length > 0 && q.notes.vi !== q.notes.en, q.id + ' notes must be bilingual');
  });
});

test('five skill clusters, each with an understanding check plus practice variants', () => {
  const clusters = {};
  const isCheck = (q) => s.why.blocks.some((b) => b.type === 'check' && b.question === q);
  questions.forEach((q) => {
    const n = q.notes.vi.match(/^Cụm (\d)/)[1];
    clusters[n] = clusters[n] || { checks: 0, drills: 0, variants: 0 };
    if (isCheck(q)) clusters[n].checks++;
    else clusters[n].drills++;
    clusters[n].variants += (q.variants || []).length;
  });
  ['1', '2', '3', '4', '5'].forEach((n) => {
    assert.ok(clusters[n], 'cluster ' + n + ' has no question at all');
    assert.ok(clusters[n].checks >= 1, 'cluster ' + n + ' needs the short understanding check');
    assert.ok(clusters[n].drills + clusters[n].variants >= 2, 'cluster ' + n + ' needs several practice variants');
  });
});

test('all seven kinds appear, and the variants and authored gates mechanisms are used', () => {
  const kinds = {};
  questions.forEach((q) => { kinds[q.kind] = (kinds[q.kind] || 0) + 1; });
  ['explain', 'find-error', 'what-if', 'real-world', 'connect', 'predict', 'compute'].forEach((k) => {
    assert.ok(kinds[k] >= 1, 'kind ' + k + ' missing');
  });
  const withVariants = questions.filter((q) => q.variants && q.variants.length);
  assert.ok(withVariants.length >= 2, 'at least 2 questions must carry q.variants');
  const gated = questions.filter((q) => (q.options || []).some((o) => o.gate));
  assert.ok(gated.length >= 2, 'at least 2 questions must carry an authored o.gate');
  gated.forEach((q) => q.options.filter((o) => o.gate).forEach((o) => {
    assert.ok(!o.correct, q.id + ': a gate belongs to a WRONG option');
    assert.ok(o.gate.options.length >= 2 && o.gate.options.length <= 4, q.id + ': gate needs 2-4 options');
    assert.equal(o.gate.options.filter((g) => g.correct).length, 1, q.id + ': gate needs exactly one right answer');
    o.gate.options.forEach((g) => assert.ok(g.text.vi.length > 0 && g.text.en.length > 0, q.id + ': empty gate option'));
  }));
  withVariants.forEach((q) => q.variants.forEach((v) => {
    assert.equal(v.options.filter((o) => o.correct).length, 1, q.id + ': variant needs one right answer');
    assert.ok(v.prompt.vi.length > 0 && v.explain.vi.length > 0, q.id + ': variant wording must be filled in');
  }));
});

test('the answers are algebraically right and the distractors really differ', () => {
  // Cụm 1: cùng mẫu thì cộng tử, giữ mẫu
  assert.ok(same('2x/(x − 5) + (10 − 2x)/(x − 5)', '10/(x − 5)', PTS));
  assert.ok(!same('2x/(x − 5) + (10 − 2x)/(x − 5)', '10/(2x − 10)', PTS), 'adding the bottoms must stay a real mistake');
  assert.ok(same('(3x + 1)/(x − 2) − (x − 5)/(x − 2)', '(2x + 6)/(x − 2)', PTS));
  assert.ok(!same('(3x + 1)/(x − 2) − (x − 5)/(x − 2)', '(2x − 4)/(x − 2)', PTS), 'the sign slip must change the value');
  assert.ok(same('(x + 3)/(2x + 1) + (x − 8)/(2x + 1)', '(2x − 5)/(2x + 1)', PTS));
  // Cụm 2: quy đồng rồi cộng, trừ
  assert.ok(same('2/x + 3/(x + 1)', '(5x + 2)/(x(x + 1))', PTS));
  assert.ok(!same('2/x + 3/(x + 1)', '(3x + 2)/(x(x + 1))', PTS), 'a wrong extra factor must differ');
  assert.ok(!same('2/x + 3/(x + 1)', '5/(2x + 1)', PTS));
  assert.ok(same('1/(x + 2) − 1/x', '−2/(x(x + 2))', PTS));
  assert.ok(same('1/(x² − 4) + 3/(x − 2)', '(3x + 7)/((x − 2)(x + 2))', PTS));
  assert.ok(!same('1/(x² − 4) + 3/(x − 2)', '(3x + 3)/((x − 2)(x + 2))', PTS), 'forgetting to distribute the extra factor must differ');
  // Cụm 3: dấu trừ, phân thức đối, quy tắc dấu ngoặc
  assert.ok(same('5/x + 3/(1 − x)', '(2x − 5)/(x(x − 1))', PTS), 'opposite denominators');
  assert.ok(same('(5x)/(x + 1) − ((3x)/(x + 1) − (2x + 4)/(x + 1))', '4', [{ x: 7 }, { x: 2.5 }]), 'bracket rule result');
  assert.ok(!same('(5x)/(x + 1) − ((3x)/(x + 1) − (2x + 4)/(x + 1))', '−4/(x + 1)', [{ x: 7 }]), 'forgetting to flip must differ');
  assert.ok(!same('(5x)/(x + 1) − ((3x)/(x + 1) − (2x + 4)/(x + 1))', '4/(x + 1)', [{ x: 7 }]), 'flipping one term only must differ');
  assert.ok(same('2/(3x + 1) + (4/(5x − 2) − (4/(5x − 2) + 2/(3x + 1)))', '0', [{ x: 9 }, { x: 4 }]));
  // Cụm 4: nhân và chia
  assert.ok(same('(3x)/(x + 2) · (x + 2)/(6x²)', '1/(2x)', PTS));
  assert.ok(same('(x + 2)/3 : ((x + 2)/(x − 1))', '(x − 1)/3', [{ x: 7 }, { x: 11 }]));
  assert.ok(!same('(x + 2)/3 : ((x + 2)/(x − 1))', '(x + 2)²/(3(x − 1))', [{ x: 7 }]), 'not flipping the divisor must differ');
  assert.ok(same('(2x − 1)(x − 1)', '2x² − 3x + 1', [{ x: 7 }, { x: 4 }]));
  assert.ok(!same('(2x − 1)(x − 1)', '2x² − 3x − 1', [{ x: 7 }]));
  // Cụm 5: tính nhanh nhờ tính chất
  assert.ok(Math.abs(value('1/(1·2) + 1/(2·3) + 1/(3·4)', {}) - 0.75) < 1e-12, 'the telescoping sum is 3/4');
  assert.ok(same('x/y · (x − 1)/(x + 1) · y/x', '(x − 1)/(x + 1)', [{ x: 7, y: 3 }, { x: 4, y: -5 }]), 'p-fast variant: x/y · y/x = 1 leaves (x − 1)/(x + 1)');
  assert.ok(!same('x/y · (x − 1)/(x + 1) · y/x', '1', [{ x: 7, y: 3 }]), 'and the answer 1 is a real slip');
  assert.ok(same('(x² − 8x + 16)/(16 − x²) + (3x + 12)/(x + 4)', '(2x + 16)/(x + 4)', [{ x: 12 }, { x: 7 }]));
  assert.equal(Math.round(value('(2x + 16)/(x + 4)', { x: 12 }) * 100) / 100, 2.5);
  assert.equal(value('12/(8 + x) + 12/(8 − x)', { x: 4 }), 4, 'the river trip at x = 4 takes 4 hours');
});

test('the widget models really build the common denominator', () => {
  const m = KL.widgets[ID + '/mtc-board'].model;
  assert.equal(m.label(m.mtc(['(x − 2)', '(x + 2)'], ['(x − 2)'])), '(x − 2)(x + 2)');
  assert.equal(m.label(m.extra(['(x − 2)'], ['(x − 2)', '(x + 2)'])), '(x + 2)', 'the extra factor multiplies the top as well');
  assert.equal(m.extra(['(x − 2)', '(x + 2)'], ['(x − 2)', '(x + 2)']).length, 0, 'a denominator that already matches needs factor 1');
  assert.equal(m.covers(['(x − 2)'], ['(x − 2)', '(x + 2)']), false, 'a shorter product cannot cover both');
  assert.equal(m.label(m.mtc(['(x − 1)', '(x − 1)'], ['(x − 1)', '(x + 1)'])), '(x − 1)(x − 1)(x + 1)', 'a repeated factor is taken twice');
  assert.equal(m.usable(['(x + 2)', '(x − 3)', '(x + 3)'], ['(x + 2)', '(x + 3)'], ['(x − 3)', '(x + 3)']), true);
  assert.equal(m.isLeast(['(x + 2)', '(x − 3)', '(x + 3)', 'x'], ['(x + 2)', '(x + 3)'], ['(x − 3)', '(x + 3)']), false, 'usable but not the smallest');
  assert.equal(m.PAIRS.length, 3);
  m.PAIRS.forEach((p) => assert.equal(m.label(m.mtc(p.den1, p.den2)).length > 3, true, p.id + ' must have a common denominator'));
  const b = KL.widgets[ID + '/bar-lab'].model;
  assert.equal(Object.keys(b.toCommon(1, 2, 1, 3)).sort().join(','), 'D,N1,N2,S,f1,f2');
  assert.equal(b.toCommon(1, 2, 1, 3).D, 6);
  assert.equal(b.toCommon(1, 2, 1, 3).f1, 3, 'the 1/2 bar needs the extra factor 3');
  assert.equal(b.toCommon(1, 2, 1, 3).f2, 2, 'the 1/3 bar needs the extra factor 2');
  assert.equal(b.toCommon(2, 3, 3, 4).S, 17, '2/3 + 3/4 fills 17 twelfths');
  assert.equal(b.lcm(4, 6), 12);
  const cutMsg = b.barMessage({ n1: 1, d1: 2, n2: 1, d2: 3, cut: true });
  assert.equal(cutMsg.vi, 'Cắt xong mỗi thanh có 6 ô bằng nhau, tổng là 5 ô 6.', 'after the recut the message uses the recut numbers');
  assert.ok(!/2 ô 2|ô 2\./.test(cutMsg.vi), 'no stale pre-cut count');
  assert.match(b.barMessage({ n1: 1, d1: 2, n2: 1, d2: 3, cut: false }).vi, /^Bấm/, 'before the recut it asks for the button');
  assert.equal(b.barMessage({ n1: 1, d1: 5, n2: 2, d2: 5, cut: false }).vi, 'Hai thanh đã cùng cỡ nên đếm ô luôn được: 3 ô 5.');
});

test('the explore tasks are the three the widget ticks with ctx.done', () => {
  const ids = s.explore.tasks.map((t) => t.id);
  assert.equal(ids.join(','), 'build,extra,repeat');
  s.explore.tasks.forEach((t) => assert.equal(t.auto, true, t.id + ' must be ticked by the widget'));
});

test('Vietnamese content is real Vietnamese, with safe signs and no copied textbook sentences', () => {
  const seen = [];
  (function walk(n) {
    if (Array.isArray(n)) n.forEach(walk);
    else if (n && typeof n === 'object') { if (n.vi !== undefined) seen.push(n); Object.keys(n).forEach((k) => walk(n[k])); }
  })(L);
  assert.ok(seen.length > 80, 'expected every string pair to be bilingual, found ' + seen.length);
  const VI = /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơờởỡớợùúủũụưứừửữựỳýỷỹỵđ]/i;
  seen.forEach((p) => {
    assert.ok(typeof p.vi === 'string' && p.vi.length > 0);
    assert.ok(VI.test(p.vi) || !/[a-z]{3,}/i.test(p.vi), 'not Vietnamese prose: ' + p.vi);
    assert.ok(!/[a-z0-9)] - [0-9a-z(]/.test(p.vi), 'ASCII hyphen used as minus: ' + p.vi);
    assert.ok(!/[\u{1D400}-\u{1D7FF}\u{1F300}-\u{1FAFF}]/u.test(p.vi), 'forbidden glyph in: ' + p.vi);
  });
  // SGK chỉ là nguồn tham chiếu phạm vi và số liệu; câu chữ phải do bài tự viết
  assert.ok(!/Cho hai phân thức|Hãy tìm mẫu thức chung của|Thực hiện phép tính/.test(JSON.stringify(L)));
});

test('picture-first limits for grade 8 hold in this lesson', () => {
  const words = (t) => t.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
  const chains = s.why.blocks.filter((b) => b.type === 'chain');
  assert.ok(chains.length >= 4, 'each cluster should get a reasoning chain');
  chains.forEach((b) => b.items.forEach((it) => {
    assert.ok(it.svg && it.alt && it.text, 'chain items stay picture cards');
    assert.ok(words(it.text.vi) <= 24, 'chain line too long: ' + it.text.vi);
  }));
  assert.ok(s.why.blocks.length <= 14);
  s.why.blocks.forEach((b) => {
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 45, 'callout too long: ' + b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 35, 'check prompt too long: ' + b.question.prompt.vi);
  });
  s.summary.keyPoints.forEach((k) => {
    assert.ok(k.svg && k.alt && k.text, 'key points are picture cards');
    assert.ok(words(k.text.vi) <= 14, 'key point too long: ' + k.text.vi);
  });
});

test('the correct option is not usually the longest one', () => {
  let n = 0, longest = 0;
  questions.forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3) return;
    n++;
    const len = q.options.map((o) => o.text.vi.length);
    const c = q.options.findIndex((o) => o.correct);
    const mx = Math.max.apply(null, len);
    if (len[c] === mx && len.filter((l) => l === mx).length === 1) longest++;
  });
  assert.ok(longest / n <= 0.4, longest + '/' + n + ' questions tempt a guess-the-longest answer');
});

test('the lesson links back to its prerequisite and to the two lessons it borrows work from', () => {
  const linked = s.summary.links.map((l) => l.lesson);
  KL.nodes[ID].prerequisites.forEach((p) => assert.ok(linked.indexOf(p) >= 0, 'missing link to ' + p));
  ['m8-factoring', 'm8-poly-ops'].forEach((p) => assert.ok(linked.indexOf(p) >= 0, 'missing link to ' + p));
  assert.ok(questions.some((q) => q.kind === 'connect'), 'a lesson with prerequisites needs a connect question');
});

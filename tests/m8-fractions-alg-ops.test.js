/* [Qoder-dot11] Bài kiểm chứng cho m8-fractions-alg-ops (Cộng, trừ, nhân, chia phân thức đại số).
 * Ba việc: (1) bài hợp lệ theo khung và dùng đủ cơ chế sẵn có của app (skills, variants, gate, ctx.done);
 * (2) năm cụm kỹ năng phủ kín, mỗi cụm có câu kiểm tra hiểu và biến thể luyện tập;
 * (3) đáp số đại số được kiểm chứng lại bằng số (>= 5 giá trị hợp lệ), kể cả các phương án sai phải thực sự sai,
 *     và hình SVG tuân thủ Luật 91.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm8-fractions-alg-ops';
const { KL } = load({ lessons: [ID] });
const L = KL.lessons[ID];
const plain = (v) => JSON.parse(JSON.stringify(v));
const s = L.steps;

const SKILLS = ['concept', 'reason', 'apply', 'visual', 'compute'];
const questions = []
  .concat(s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
  .concat(s.practice.questions)
  .concat(s.apply.questions);
const question = (id) => questions.find((q) => q.id === id);

/** Đổi công thức viết như trong bài sang JavaScript: "−" trừ, " : " chia, "·" nhân, x² luỹ thừa. */
function toJs(e) {
  return e.replace(/−/g, '-').replace(/\s*:\s*/g, '/').replace(/·/g, '*').replace(/\u00b2/g, '**2')
    .replace(/([0-9])([xy(])/g, '$1*$2').replace(/([x)])(\s*\()/g, '$1*$2').replace(/([)])\s*([0-9x])/g, '$1*$2');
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

test('the lesson is in the manifest and passes the schema validator', () => {
  assert.ok(KL.nodes[ID], ID + ' must be listed in lessons/manifest.js');
  assert.equal(KL.nodes[ID].grade, 8);
  assert.equal(L.version, 5);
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
  const PTS5 = [{ x: 7, y: 3 }, { x: 2.5, y: 11 }, { x: 13, y: 0.5 }, { x: -3, y: 8 }, { x: 9, y: -4 }];
  // Cụm 1: cùng mẫu thì cộng tử, giữ mẫu
  assert.ok(same('2x/(x − 5) + (10 − 2x)/(x − 5)', '10/(x − 5)', PTS5));
  assert.ok(!same('2x/(x − 5) + (10 − 2x)/(x − 5)', '10/(2x − 10)', PTS5), 'adding the bottoms must stay a real mistake');
  assert.ok(!same('2x/(x − 5) + (10 − 2x)/(x − 5)', '10/(x − 5)²', PTS5), 'multiplying the bottoms must stay a real mistake');
  assert.ok(same('3x/(x − 4) + 5/(x − 4)', '(3x + 5)/(x − 4)', PTS5), 'chain example');
  assert.ok(same('5/(x − 3) + x/(−3 + x)', '(5 + x)/(x − 3)', [{ x: 7 }, { x: 2.5 }, { x: 13 }, { x: -4 }, { x: 9 }]), 'check-same-den');
  assert.ok(same('(3x + 6)/(x + 2)', '3', PTS5));
  assert.ok(same('(3x + 1)/(x − 2) − (x − 5)/(x − 2)', '(2x + 6)/(x − 2)', PTS5));
  assert.ok(!same('(3x + 1)/(x − 2) − (x − 5)/(x − 2)', '(2x − 4)/(x − 2)', PTS5), 'the sign slip must change the value');
  assert.ok(same('(x + 3)/(2x + 1) + (x − 8)/(2x + 1)', '(2x − 5)/(2x + 1)', PTS5));
  // Cụm 2: quy đồng rồi cộng, trừ
  assert.ok(same('2/x + 3/(x + 1)', '(5x + 2)/(x(x + 1))', PTS5));
  assert.ok(!same('2/x + 3/(x + 1)', '(3x + 2)/(x(x + 1))', PTS5), 'a wrong extra factor must differ');
  assert.ok(!same('2/x + 3/(x + 1)', '5/(2x + 1)', PTS5));
  assert.ok(same('1/(x + 2) − 1/x', '−2/(x(x + 2))', PTS5));
  assert.ok(same('1/(x² − 4) + 3/(x − 2)', '(3x + 7)/((x − 2)(x + 2))', PTS5));
  assert.ok(!same('1/(x² − 4) + 3/(x − 2)', '(3x + 3)/((x − 2)(x + 2))', PTS5), 'forgetting to distribute the extra factor must differ');
  // Cụm 3: dấu trừ, phân thức đối, quy tắc dấu ngoặc
  assert.ok(same('5/x + 3/(1 − x)', '(2x − 5)/(x(x − 1))', PTS5), 'opposite denominators');
  const brk = '(6x + 1)/(x + 2) − (2x − 7)/(x + 2)';
  assert.ok(same(brk, '4', PTS5), 'p-bracket');
  assert.ok(same('(4x − 6)/(x + 2)', '(6x + 1 − 2x − 7)/(x + 2)', PTS5), 'wrong option 1 = the sign of −7 left alone');
  assert.ok(same('(8x − 6)/(x + 2)', '(6x + 1 + 2x − 7)/(x + 2)', PTS5), 'wrong option 2 = the tops added');
  assert.equal(4 + 8 / 2, 8, 'wrong option 3 = cancelling term by term');
  assert.ok(same('2/(3x + 1) + (4/(5x − 2) − (4/(5x − 2) + 2/(3x + 1)))', '0', PTS5));
  // Cụm 4: nhân và chia
  assert.ok(same('(3x)/(x + 2) · (x + 2)/(6x²)', '1/(2x)', PTS5));
  assert.ok(same('(x + 2)/3 : ((x − 1)/(x + 2))', '(x + 2)²/(3(x − 1))', PTS5), 'p-div-error exact quotient');
  assert.ok(!same('(x + 2)/3 : ((x − 1)/(x + 2))', '1/(3(x − 1))', PTS5), 'the result Minh writes is really wrong');
  assert.ok(same('1/3 : ((x − 1)/1)', '1/(3(x − 1))', PTS5), 'and every step of Minh after the cancelling is right');
  assert.ok(same('((x + 1)/x) : (2/x)', '(x + 1)/2', PTS5), 'check-mult');
  assert.ok(same('(x/(x + 1)) · (2/x)', '2/(x + 1)', PTS5), 'check-mult slip 1 = the first fraction flipped');
  assert.ok(same('((x + 1)/x) · (2/x)', '2(x + 1)/(x²)', PTS5), 'check-mult slip 2 = not flipped at all');
  assert.ok(same('(2x − 1)(x + 1)', '2x² + x − 1', PTS5), 'a-mult-poly: the slip named in the feedback');
  assert.ok(same('(2x − 1)(x − 1)', '2x² − 3x + 1', PTS5));
  assert.ok(!same('(2x − 1)(x − 1)', '2x² − 3x − 1', PTS5));
  // Cụm 5: tính nhanh nhờ tính chất & thứ tự phép tính
  assert.ok(Math.abs(value('1/(1·2) + 1/(2·3) + 1/(3·4)', {}) - 0.75) < 1e-12, 'the telescoping sum is 3/4');
  assert.ok(Math.abs(value('1/2 + 1/6 + 1/12', {}) - value('1 − 1/4', {})) < 1e-12, 'check-fast');
  [['1/2', '1 − 1/2'], ['1/6', '1/2 − 1/3'], ['1/12', '1/3 − 1/4']].forEach((p) => {
    assert.ok(Math.abs(value(p[0], {}) - value(p[1], {})) < 1e-12);
    assert.ok(question('check-fast').prompt.vi.includes(p[0] + ' = ' + p[1]), 'the prompt gives ' + p.join(' = '));
  });
  // p-fast: tính lại từ chính các lựa chọn: tách đúng từng số hạng VÀ nối đuôi nhau
  const chainOk = question('p-fast').options.map((o) => {
    const t = [...o.text.vi.matchAll(/1\/\((\d)·(\d)\)/g)].map((m) => [+m[1], +m[2]]);
    assert.equal(t.length, 3);
    return t.every((p) => Math.abs(1 / (p[0] * p[1]) - (1 / p[0] - 1 / p[1])) < 1e-12) && t.slice(1).every((p, i) => p[0] === t[i][1]);
  });
  assert.deepEqual(plain(chainOk), plain(question('p-fast').options.map((o) => !!o.correct)));
  assert.ok(Math.abs(value('1/(2·3) + 1/(3·4) + 1/(4·5)', {}) - 0.3) < 1e-12);
  // check-sign: đổi dấu hai lần
  assert.ok(same('x − (y − (y + 5))', 'x + 5', PTS5));
  // a-domain
  assert.ok(same('(x² − 6x + 9)/(9 − x²) + 2x/(x + 3)', '1', [{ x: 7 }, { x: 2.5 }, { x: 13 }, { x: -4 }, { x: 9 }]));
  assert.equal(value('9 − x²', { x: 3 }), 0); assert.equal(value('9 − x²', { x: 9 }), -72);
  assert.ok(same('1/(x(x + 1)) + 1/((x + 1)(x + 2))', '2/(x(x + 2))', PTS5), 'telescoping sum');
  assert.ok(same('(2/(x − 1) + 7/(1 − x)) : (1/(x² − 1))', '−5(x + 1)', PTS5), 'a-bracket-order expression');
  assert.ok(question('a-bracket-order').prompt.vi.includes('[2/(x − 1) + 7/(1 − x)] : 1/(x² − 1)'));
  assert.ok(same('x/y · (x − 1)/(x + 1) · y/x', '(x − 1)/(x + 1)', PTS5), 'p-fast variant: x/y · y/x = 1 leaves (x − 1)/(x + 1)');
  assert.ok(!same('x/y · (x − 1)/(x + 1) · y/x', '1', PTS5), 'and the answer 1 is a real slip');
  assert.ok(same('(x² − 8x + 16)/(16 − x²) + (3x + 12)/(x + 4)', '(2x + 16)/(x + 4)', PTS5));
  assert.equal(Math.round(value('(2x + 16)/(x + 4)', { x: 12 }) * 100) / 100, 2.5);
  assert.equal(value('(x² − 8x + 16)/(16 − x²) + (3x + 12)/(x + 4)', { x: 12 }), question('a-value').answer);
  assert.equal(value('(3x + 12)/(x + 4)', { x: 12 }), 3, 'common error 3 = the second fraction only');
  assert.equal(2 + 16 / 4, 6, 'common error 6 = cancelling term by term');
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
  assert.equal(m.PAIRS[1].id, 'pair2');
  assert.ok(!JSON.stringify(m.PAIRS[1]).includes('x² + 5x + 6'), 'widget pair must not leak p-mtc-choose');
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

/* ================= Luật 91: đo MỌI hình của bài và các trạng thái chính của thí nghiệm =================
 * Bề rộng chữ = số kí tự × 0,55 × cỡ chữ. Đo riêng ba chế độ: chỉ Việt, chỉ Anh (js/svg.js kéo dòng Anh lên chỗ dòng Việt), cả hai.
 * Bắt: khung rộng quá 400; tràn bốn mép (cộng cả <g transform="translate">); chữ Việt < 21, chữ Anh và công thức < 18; hai dòng Việt, Anh
 * sát nhau; hai nhãn đè nhau; chữ đè nét vẽ hoặc đè khung; chữ sát mép ô; chữ trung lập có tiếng Việt hoặc số thập phân dấu phẩy.
 * Nét gạch bỏ nhân tử cố ý nằm trên chữ thì mang data-strike. */
const VN91 = /[ăâđêôơưàáảãạắằẳẵặấầẩẫậèéẻẽẹếềểễệìíỉĩịòóỏõọốồổỗộớờởỡợùúủũụứừửữựỳýỷỹỵ]/i;
const attr91 = (tag, k) => { const m = new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(tag); return m ? m[1] : null; };
const num91 = (tag, k, d) => { const v = parseFloat(attr91(tag, k)); return Number.isNaN(v) ? d : v; };
function seg91(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function path91(d) {   // điểm cách nhau khoảng 2 px dọc theo đường M L H V C Q T Z (tuyệt đối và tương đối)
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
      shapes.push({ order, kind: m[2], a: m[3], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), strike: attr91(m[3], 'data-strike') !== null,
        solid: (m[2] === 'rect' || m[2] === 'circle') && fill && fill !== 'none', half: attr91(m[3], 'stroke') && attr91(m[3], 'stroke') !== 'none' ? num91(m[3], 'stroke-width', 1) / 2 : 0 });
    } else {
      const o = move(top, m[4]), txt = m[5].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
      if (/<tspan[^>]*\s(?:x|y|dx|dy)=/.test(m[5])) throw new Error('scan91: chưa đo tspan nhiều dòng "' + txt + '"');
      if (!txt) continue;
      const cls = (attr91(m[4], 'class') || '').split(/\s+/);
      const t = { txt, x: o.x + num91(m[4], 'x', 0), y: o.y + num91(m[4], 'y', 0), fs: num91(m[4], 'font-size', 16), anchor: attr91(m[4], 'text-anchor') || 'start',
        lang: cls.includes('vi') ? 'vi' : cls.includes('en') ? 'en' : '', bi: top.bi };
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
    if (en.y - vi.y < 1.15 * vi.fs - 0.01) add('bi-svg gap ' + (en.y - vi.y) + ' "' + vi.txt + '"');
    en.pair = vi;
  });
  texts.forEach((t) => {
    if (t.lang && !t.bi) add('vi/en class outside bi-svg "' + t.txt + '"');
    if (t.fs < (t.lang === 'vi' ? 21 : 18) - 1e-6) add((t.lang || 'neutral') + ' font ' + t.fs + ' too small "' + t.txt + '"');
    if (!t.lang && (VN91.test(t.txt) || /\d,\d/.test(t.txt) || /[a-z]{2}/i.test(t.txt.replace(/\b(?:km\/h|km|cm|AD|BC|AC|BD|xy)\b/g, '')))) add('neutral text needs vi/en "' + t.txt + '"');
    if (t.lang === 'en' && (VN91.test(t.txt) || /\d,\d(?!\d\d)/.test(t.txt))) add('Vietnamese or decimal comma in EN "' + t.txt + '"');
    if (t.lang === 'vi' && /\d\.\d/.test(t.txt)) add('decimal point in VI "' + t.txt + '"');
  });
  const walls = shapes.filter((s) => s.kind === 'rect' && s.r - s.l > 24 && s.b - s.t > 20 && s.r - s.l < W - 1);
  const drawn = shapes.filter((s) => !s.strike && !(s.kind === 'rect' && s.r - s.l >= W - 1));
  ['vi', 'en', 'both'].forEach((mode) => {
    const on = texts.filter((t) => mode === 'both' || !t.lang || t.lang === mode).map((t) => {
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
    focus() {}
  }
  return { createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t), createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment') };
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
  const click = (n, target) => { assert.ok(!n.disabled, 'the button is disabled'); (n.listeners.click || []).forEach((fn) => fn({ target: target || n, currentTarget: n, preventDefault() {} })); };
  return { done, host, by, click, all: (pred) => findAll(host, pred),
    slide: (n, v) => { n.value = String(v); (n.listeners.input || []).forEach((fn) => fn({ target: { value: String(v) } })); },
    svg: () => { const s = findAll(host, (n) => n.tag === 'svg'); assert.equal(s.length, 1); return markup(s[0]); },
    say: (role) => by('data-role', role).textContent };
}

/* ================= Không biểu thức nào của câu hỏi đã được giải ở phần trước ================= */
/** Các biểu thức, phương trình trong một chuỗi: đoạn chỉ gồm số, chữ cái biến và dấu phép tính, bỏ khoảng trắng. */
function mathIn(s) {
  return (String(s).replace(/\*\*/g, '').replace(/\p{L}{2,}/gu, (w) => (/^(?:x|y)+$/.test(w) ? w : ';')).match(/[0-9xyrmvtABCDFM²³()[\]+−·×:/=,.; ]+/g) || [])
    .flatMap((e) => e.split(/;|, |\. /)).map((e) => e.replace(/\s+/g, '').replace(/^[,.:;=)\]]+|[,.:;=([]+$/g, ''))
    .filter((e) => e.length >= 5 && /[+−·×:/=]/.test(e.slice(1)) && /\d|x/.test(e) && !/^\(?−?\(?−?x[+−]\d\)*$/.test(e));   // một nhân tử đứng riêng như (x − 1) không phải phép tính đã giải
}
/** Mọi chữ con đã thấy theo thứ tự màn hình: { id: câu, text: [chuỗi trước câu đó] }; chữ trong hình lấy từ alt và từ <text>. */
function seenBefore(steps, extra) {
  const seen = extra.slice(), at = {};
  (function walk(v, key) {
    if (v == null) return;
    if (typeof v === 'string') { if (key === 'svg') scan91(v).texts.forEach((t) => { if (t.lang !== 'en') seen.push(t.txt); }); return; }
    if (typeof v !== 'object') return;
    if (typeof v.vi === 'string') { seen.push(v.vi); return; }
    if (v.id && v.prompt) at[v.id] = seen.slice();
    Object.keys(v).forEach((k) => { if (k !== 'variants') walk(v[k], k); });
    (v.variants || []).forEach((x) => walk(x, ''));
  })(steps, '');
  return at;
}

test('Rule 91: every figure of the lesson, in VI, EN and VI+EN mode', () => {
  const figs = allSvgs91(L), errs = [];
  assert.equal(figs.length, 26, 'every figure is measured');
  figs.forEach(([k, svg]) => errs.push(...checkSvgRule91(svg, k)));
  assert.deepEqual(errs, []);
  assert.equal(figs.reduce((n, f) => n + (f[1].match(/data-strike/g) || []).length, 0), 5, 'only the crossed-out factors may lie on text');
  negatives91();
});

test('figures match their text: arrows start and end at the right terms, bars show the right cells, nothing gives an answer', () => {
  const chain = (i) => s.why.blocks.filter((b) => b.type === 'chain')[i].items;
  const near = (svg, txt) => scan91(svg).texts.filter((t) => t.txt === txt).map((t) => t.x);
  const arcs = (svg) => [...svg.matchAll(/data-from="(\d+)" data-to="(\d+)"/g)].map((m) => [+m[1], +m[2]]);
  // 1/x thứ nhất tới 1/x thứ hai: hai mẫu "x" nằm đúng ở hai đầu mũi tên
  assert.deepEqual(plain(arcs(chain(3)[0].svg)), [near(chain(3)[0].svg, 'x')]);
  // dấu trừ tới B và C trong ngoặc
  const m = chain(3)[1].svg;
  assert.deepEqual(plain(arcs(m)), [[near(m, '−')[0], near(m, 'B')[0]], [near(m, '−')[0], near(m, 'C')[0]]]);
  // mỗi thanh: số ô tô màu và số ô đúng bằng phân số ghi bên trái, các ô rộng bằng nhau
  [chain(0)[0].svg, chain(1)[0].svg, chain(1)[1].svg, s.why.blocks.find((b) => b.question && b.question.id === 'check-same-den').question.figure.svg].forEach((svg) => {
    const { shapes, texts } = scan91(svg);
    const frames = shapes.filter((r) => r.kind === 'rect' && r.r - r.l === 250);
    assert.ok(frames.length >= 2);
    frames.forEach((f) => {
      const [n, d] = texts.find((t) => /^\d\/\d$/.test(t.txt) && t.y > f.t && t.y < f.b).txt.split('/').map(Number);
      const cells = shapes.filter((r) => r.kind === 'rect' && r !== f && r.t === f.t && r.r - r.l < 250);
      assert.equal(cells.length, n);
      cells.forEach((c) => assert.ok(Math.abs(c.r - c.l - 250 / d) < 0.2, n + '/' + d));
      assert.equal(shapes.filter((l) => l.kind === 'line' && l.l === l.r && l.t === f.t && l.b === f.b).length, d - 1);
    });
  });
  const words = (f) => scan91(f.svg).texts.map((t) => t.txt).join(' | ') + ' | ' + f.alt.vi;
  assert.doesNotMatch(words(s.hook.figure), /P = |= 0|gạch/);
  assert.doesNotMatch(s.hook.figure.svg, /data-strike/);
  assert.doesNotMatch(words(s.apply.figure), /8 [+−] x/, 'the speed of each leg is what a-boat asks');
  assert.doesNotMatch(words(question('check-mtc').figure), /✓|nhân tử x/);
  assert.doesNotMatch(words(question('p-mtc-choose').figure), /x [+−] 3|x \+ 2/);
  assert.equal(question('check-mtc').figure.svg.includes('m-6 '), false);
});

test('mtc-board: each task is done by doing what its text says, once, and never on opening', () => {
  const opened = mount('mtc-board');
  assert.deepEqual(opened.done, []);
  const least = { pair1: ['(x − 2)', '(x + 2)'], pair2: ['(x + 1)', '(x + 4)', '(x − 4)'], pair3: ['(x − 1)', '(x − 1)', '(x + 1)'] };
  const plan = { build: 'pair1', extra: 'pair2', repeat: 'pair3' };
  const errs = checkSvgRule91(opened.svg(), 'open');
  s.explore.tasks.forEach((t) => {
    const w = mount('mtc-board'), pair = plan[t.id];
    assert.ok(t.text.vi.includes('Cặp ' + pair.slice(-1)) && t.text.en.includes('Pair ' + pair.slice(-1)), t.id + ' names its pair');
    w.click(w.by('data-pair', pair));
    least[pair].forEach((f, i) => { assert.deepEqual(w.done, [], t.id + ' is not done after ' + i + ' factors'); w.click(w.by('data-add', f)); errs.push(...checkSvgRule91(w.svg(), t.id + i)); });
    assert.deepEqual(w.done, [t.id]);
    // bỏ một khối bằng cách chạm vào hình rồi ghép lại: không báo xong lần hai
    const tap = (i) => w.click(w.all((n) => n.tag === 'svg')[0], { closest: (q) => (q === '[data-pick]' ? { getAttribute: () => String(i) } : null) });
    assert.ok(w.svg().includes('data-pick="' + (least[pair].length - 1) + '"'), 'the blocks can be tapped');
    tap(0);
    assert.ok(w.say('readout').includes(least[pair].slice(1).join('')) && !w.say('readout').includes(least[pair].join('')), 'the tapped factor is gone');
    w.click(w.by('data-add', least[pair][0]));
    assert.deepEqual(w.done, [t.id]);
  });
  // ghép sai hoặc thiếu thì không báo; chạm ra ngoài khối thì không mất gì
  const w = mount('mtc-board');
  w.click(w.by('data-add', '(x − 2)')); w.click(w.by('data-add', 'x')); w.click(w.by('data-add', 'x')); w.click(w.by('data-add', '(x + 2)'));
  errs.push(...checkSvgRule91(w.svg(), 'four blocks'));
  assert.deepEqual(w.done, [], 'usable but not the smallest');
  w.click(w.all((n) => n.tag === 'svg')[0], { closest: () => null });
  assert.ok(w.say('readout').includes('(x − 2)xx(x + 2)'));
  w.click(w.by('data-role', 'clear'));
  assert.ok(!w.svg().includes('data-pick'));
  assert.deepEqual(errs, []);
});

test('bar-lab: figure measured for every setting of the sliders, cells drawn as the numbers say', () => {
  const w = mount('bar-lab'), errs = [];
  for (let d1 = 2; d1 <= 6; d1++) for (let d2 = 2; d2 <= 6; d2++) {
    w.slide(w.by('data-key', 'd1'), d1); w.slide(w.by('data-key', 'd2'), d2);
    w.slide(w.by('data-key', 'n1'), d1 - 1); w.slide(w.by('data-key', 'n2'), d2 - 1);
    errs.push(...checkSvgRule91(w.svg(), d1 + ',' + d2));
    w.click(w.by('data-role', 'cut'));
    errs.push(...checkSvgRule91(w.svg(), d1 + ',' + d2 + ' cut'));
    const { shapes, texts } = scan91(w.svg());
    const sum = texts.find((t) => /=/.test(t.txt)).txt, m = /^(\d+)\/(\d+) \+ (\d+)\/(\d+) = (\d+)\/(\d+)$/.exec(sum).slice(1).map(Number);
    assert.ok(m[1] === m[3] && m[3] === m[5] && m[0] + m[2] === m[4], sum);
    assert.ok(Math.abs(m[4] / m[5] - (d1 - 1) / d1 - (d2 - 1) / d2) < 1e-12, sum);
    assert.equal(shapes.filter((r) => /#bfdbfe|#fed7aa/.test(r.a)).length, m[4], 'shaded cells');
    w.click(w.by('data-role', 'cut'));
  }
  assert.deepEqual(errs, []);
  assert.deepEqual(w.done, []);
});

test('no expression of a question was worked out earlier (chain, figures, widget, explanations); no answer was printed before', () => {
  const m = KL.widgets[ID + '/mtc-board'].model;
  const widget = m.PAIRS.map((p) => p.show1 + ' ; ' + p.show2 + ' ; ' + m.label(m.mtc(p.den1, p.den2)));
  const at = seenBefore(s, widget), hits = [];
  questions.forEach((q) => {
    const before = at[q.id].flatMap(mathIn), txt = before.join(' ');
    const has = (e) => txt.includes(e);
    mathIn(q.prompt.vi).forEach((e) => { if (has(e)) hits.push(q.id + ' prompt ' + e); });
    (q.items || []).forEach((o) => mathIn(o.text.vi).forEach((e) => { if (has(e)) hits.push(q.id + ' item ' + e); }));
    (q.options || []).filter((o) => o.correct).forEach((o) => mathIn(o.text.vi).forEach((e) => { if (has(e)) hits.push(q.id + ' answer ' + e); }));
  });
  assert.deepEqual(hits, []);
  // phép kiểm phải bắt được một biểu thức đã giải ở trước
  assert.ok(seenBefore({ a: { vi: 'Ta có 2/x + 3/(x + 1) = (5x + 2)/(x(x + 1)).' }, q: { id: 'p', prompt: {} } }, []).p.flatMap(mathIn).join(' ').includes(mathIn('Tính 2/x + 3/(x + 1), với x ≠ 0')[0]), 'the check would catch a solved expression');
  // đáp số bắt buộc không in ở trước câu của nó
  const before = (id) => at[id].join(' \n ');
  assert.doesNotMatch(before('p-same-add'), /10\/\(x − 5\)/);
  assert.doesNotMatch(before('a-value'), /2,5|40\/16|2x \+ 16/);
  assert.doesNotMatch(before('p-fast'), /3\/10|1\/2 − 1\/5/);
  assert.doesNotMatch(before('p-bracket'), /4x \+ 8|2x − 7/);
});

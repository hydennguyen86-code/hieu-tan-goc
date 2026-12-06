/* Bộ luyện kỹ năng Toán 7 (drills/toan7-skills.js): 6 bộ × 9 câu, 3 nhận biết / 3 vận dụng / 3 tìm lỗi.
 * Test này (1) kiểm khung, (2) TÍNH LẠI từng đáp án bằng số học ngay trong test, (3) gọi thẳng
 * KL.mockExams.validate của js/mock-exams.js để chứng minh schema khớp cơ chế đề thi hiện có.
 * Đặc tả và số dòng: docs/spec-lop7/drills.md.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const env = load({ exams: true });
const KL = env.KL;
env.run('drills/toan7-skills.js');
const DRILLS = KL.toan7Drills;
assert.ok(Array.isArray(DRILLS) && DRILLS.length === 6, 'drills/toan7-skills.js must export an array of 6 sets');

/* ---------- helpers ---------- */
/** deepEqual across the vm realm (objects built inside the app context have other prototypes). */
function same(a, b, msg) { assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg); }
const byId = {};
DRILLS.forEach((set) => set.questions.forEach((q) => { byId[q.id] = q; }));
/** Parse every number in a bilingual string: − → -, thousands spaces removed, comma → dot, a/b kept as a ratio. */
function nums(s) {
  const t = String(s).replace(/−/g, '-').replace(/\s+/g, '').replace(/,/g, '.');
  const out = [];
  const re = /-?\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)?/g;
  let m;
  while ((m = re.exec(t))) {
    if (m[0].includes('/')) { const [a, b] = m[0].split('/').map(Number); out.push(a / b); } else out.push(Number(m[0]));
  }
  return out;
}
const first = (s) => nums(s)[0];
const last = (s) => nums(s)[nums(s).length - 1];
const near = (a, b) => Math.abs(a - b) < 1e-9;
/** The single option marked correct. */
function right(q) {
  const hits = q.options.filter((o) => o.correct === true);
  assert.equal(hits.length, 1, q.id + ': needs exactly one correct option');
  return hits[0];
}
/** Value derived inside the test, then matched against the option the drill marks correct. */
function expectNum(id, value) {
  const q = byId[id];
  assert.ok(q, id + ' missing');
  assert.ok(near(first(right(q).text.vi), value), `${id}: correct option says "${right(q).text.vi}" but the test computes ${value}`);
}
function expectLast(id, value) {
  const q = byId[id];
  assert.ok(near(last(right(q).text.vi), value), `${id}: last number of "${right(q).text.vi}" should be ${value}`);
}
function expectPair(id, pair) {
  const q = byId[id];
  assert.deepEqual(nums(right(q).text.vi).slice(-2), pair, `${id}: expected the bounds ${pair.join(' and ')}`);
}
function expectHas(id, values) {
  const q = byId[id];
  const found = nums(right(q).text.vi);
  values.forEach((v) => assert.ok(found.some((x) => near(x, v)), `${id}: "${right(q).text.vi}" should contain ${v}`));
}
function expectWords(id, vi, en) {
  const q = byId[id];
  assert.equal(right(q).text.vi, vi, id + ': wrong Vietnamese option marked correct');
  assert.equal(right(q).text.en, en, id + ': wrong English option marked correct');
}

/** Assert a bilingual string really carries the numbers the test then uses. */
function hasIn(text, values, tag) {
  const found = nums(text);
  values.forEach((v) => assert.ok(found.some((x) => near(x, v)), tag + ': "' + text + '" should state ' + values.join(' and ')));
}

/* ---------- 1. khung của từng bộ ---------- */
for (const set of DRILLS) {
  test(set.id + ': 9 questions, three per level, unique ids', () => {
    assert.match(set.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(set.title.vi.trim() && set.title.en.trim());
    assert.ok(set.goal.vi.trim() && set.goal.en.trim());
    same(set.levels.map((l) => l.count), [3, 3, 3], 'levels must be 3 recognise / 3 apply / 3 find-error');
    assert.equal(set.questions.length, 9, set.id + ' must hold 9 questions');
    const tally = { rec: 0, app: 0, err: 0 };
    set.questions.forEach((q) => { tally[q.level] = (tally[q.level] || 0) + 1; });
    same(tally, { rec: 3, app: 3, err: 3 }, set.id + ': level tally');
    set.reviews.forEach((r) => {
      assert.ok(KL.nodes[r], set.id + ': unknown review lesson "' + r + '"');
      assert.equal(KL.nodes[r].grade, 7, r + ' is not a grade-7 lesson');
    });
  });
  test(set.id + ': every question is bilingual, has feedback and one answer', () => {
    const seen = {};
    set.questions.forEach((q) => {
      assert.match(q.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
      assert.ok(!seen[q.id], 'duplicate question id ' + q.id); seen[q.id] = true;
      assert.equal(q.type, 'mcq');
      ['prompt', 'explain'].forEach((k) => {
        assert.ok(q[k] && typeof q[k].vi === 'string' && q[k].vi.trim(), q.id + '.' + k + '.vi empty');
        assert.ok(typeof q[k].en === 'string' && q[k].en.trim(), q.id + '.' + k + '.en empty');
      });
      assert.ok(q.options.length >= 3 && q.options.length <= 5, q.id + ': needs 3-5 options');
      const viSeen = {};
      q.options.forEach((o, i) => {
        ['text', 'feedback'].forEach((k) => {
          assert.ok(o[k] && o[k].vi.trim() && o[k].en.trim(), `${q.id}.options[${i}].${k}: { vi, en } must be non-empty`);
        });
        assert.ok(!viSeen[o.text.vi], q.id + ': two options read the same'); viSeen[o.text.vi] = true;
      });
      assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ': exactly one correct');
      assert.ok(['compute', 'explain', 'real-world', 'find-error'].includes(q.kind), q.id + ': kind ' + q.kind);
      assert.ok(KL.nodes[q.review] && KL.nodes[q.review].grade === 7, q.id + ': review lesson');
      if (q.figure) {
        assert.ok(/^<svg/.test(q.figure.svg) && /viewBox=/.test(q.figure.svg), q.id + ': figure svg');
        assert.ok(q.figure.alt.vi.trim() && q.figure.alt.en.trim(), q.id + ': figure alt');
      }
    });
  });
}

test('sets: ids unique across all 54 questions', () => {
  assert.equal(Object.keys(byId).length, 54, 'expected 54 distinct question ids');
});
test('sets: the English side never carries Vietnamese characters', () => {
  const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  Object.values(byId).forEach((q) => {
    [q.prompt, q.explain].forEach((b) => assert.ok(!VI.test(b.en), q.id + ': Vietnamese letters in en'));
    q.options.forEach((o) => assert.ok(!VI.test(o.text.en) && !VI.test(o.feedback.en), q.id + ': Vietnamese letters in option en'));
    if (q.figure) assert.ok(!VI.test(q.figure.alt.en), q.id + ': Vietnamese letters in figure alt en');
  });
});
test('sets: the correct option is not usually the longest (same rule as tests/option-balance.test.js)', () => {
  DRILLS.forEach((set) => {
    let n = 0, longest = 0; const hits = [];
    set.questions.forEach((q) => {
      const len = q.options.map((o) => o.text.vi.length);
      const c = q.options.findIndex((o) => o.correct);
      n++;
      if (len[c] === Math.max(...len) && len.filter((l) => l === Math.max(...len)).length === 1) { longest++; hits.push(q.id); }
    });
    assert.ok(longest / n <= 0.4, `${set.id}: correct option is the longest in ${longest}/${n} (${hits.join(', ')})`);
  });
});
test('sets: vi uses a decimal comma, en uses a decimal point', () => {
  const parts = (q) => [q.prompt, q.explain, q.answer].concat(q.options.map((o) => o.text), q.options.map((o) => o.feedback));
  Object.values(byId).forEach((q) => {
    parts(q).forEach((b, i) => {
      const tag = q.id + ' part ' + i;
      if (/\d\.\d/.test(b.vi)) assert.fail(tag + ': vi must use a comma decimal, found "' + b.vi + '"');
      if (/\d,\d\d(?!\d)/.test(b.en)) assert.fail(tag + ': en must use a point decimal, found "' + b.en + '"');
      if (/\d{5,}/.test(b.vi)) assert.fail(tag + ': vi must group thousands with a space, found "' + b.vi + '"');
    });
  });
});

/* ---------- 2. tính lại từng đáp án ---------- */
test('set 1 · rationals: recomputed in the test', () => {
  expectNum('d1-add', (-2 / 3) + (1 / 6));                      // −1/2
  expectNum('d1-abs', Math.abs(-1.5));                          // 1,5
  expectNum('d1-sq', Math.pow(-3, 2));                          // 9
  expectNum('d1-mix', (2 / 3) * (3 / 4) + 1 / 2);               // 1
  expectNum('d1-order', 0.5 * 4 - 1.2 / 0.3);                   // −2
  expectNum('d1-solve', -1 / 2 + 2 / 5);                        // −1/10
  expectNum('d1-neg-mult', (-2) * (-3));                        // 6
  expectNum('d1-order2', 3 + 2 * 4);                            // 11
  expectNum('d1-frac', 1 / 2 + 1 / 3);                          // 5/6
});
test('set 2 · square roots: bounds and rounding recomputed', () => {
  expectNum('d2-perfect', Math.sqrt(49));
  expectPair('d2-between30', [Math.floor(Math.sqrt(30)), Math.ceil(Math.sqrt(30))]);
  expectNum('d2-round10', Math.round(Math.sqrt(10) * 10) / 10);
  expectPair('d2-between70', [Math.floor(Math.sqrt(70)), Math.ceil(Math.sqrt(70))]);
  expectNum('d2-round20', Math.round(Math.sqrt(20) * 10) / 10);
  expectNum('d2-garden', Math.round(Math.sqrt(50) * 10) / 10);
  assert.equal(Math.floor(Math.sqrt(45)), 6);
  expectPair('d2-comma', [Math.floor(Math.sqrt(45)), Math.ceil(Math.sqrt(45))]);
  expectLast('d2-pm', Math.sqrt(81));
  expectLast('d2-closest', Math.sqrt(36));
  assert.ok(Math.sqrt(30) < 6 && Math.sqrt(30) > 5);
});
test('set 3 · unit rates: recomputed', () => {
  expectLast('d3-meaning', 1);
  expectNum('d3-unit-price', 45000 / 3);
  expectNum('d3-scale-up', (36000 / 2) * 5);
  expectNum('d3-noodles', (28000 / 4) * 9);
  hasIn(byId['d3-shops'].prompt.vi, [5, 3], 'd3-shopes masses');
  expectLast('d3-shops', (57000 / 3) - (90000 / 5));
  assert.equal(right(byId['d3-shops']).text.vi, 'A rẻ hơn 1 000 đồng mỗi kg');
  assert.ok((57000 / 3) > (90000 / 5), 'shop B really is dearer per kg');
  hasIn(byId['d3-fruit'].prompt.vi, [1.5, 2], 'd3-fruit masses');
  expectLast('d3-fruit', (90000 / 1.5) - (52000 / 2));
  assert.equal(right(byId['d3-fruit']).text.vi, 'Nho đắt hơn 34 000 đồng mỗi kg');
  expectLast('d3-milk', 96000 / 6);
  expectLast('d3-detergent', (184000 / 8) * 5);
  assert.ok(near(184000 / 8, 23000) && !near(184000 / 8, 22000), 'Long slipped: 184 000 : 8 is 23 000, not 22 000');
  expectLast('d3-half-kg', 90000 * 0.5);
});
test('set 4 · percentages: recomputed', () => {
  expectNum('d4-cut', 250000 * 0.1);
  expectNum('d4-of', 400000 * 0.25);
  expectNum('d4-newpct', 100 - 20);
  expectNum('d4-initial', 255000 / (1 - 0.15));
  assert.ok(near(300000 * (1 - 0.15), 255000), 'the recovered original price must reproduce 255 000');
  expectNum('d4-vat', 500000 * (1 + 0.08));
  expectNum('d4-double', 400000 * 0.9 * 0.9);
  assert.ok(400000 * 0.9 * 0.9 !== 400000 * 0.8, 'two 10% cuts are not one 20% cut');
  expectLast('d4-back', 180000 / (1 - 0.1));
  expectLast('d4-vat-err', 350000 * 0.08);
  expectHas('d4-two', [500000 * 0.8 * 1.2, 500000 - 500000 * 0.8 * 1.2]);
});
test('set 5 · map scale and units: recomputed', () => {
  expectHas('d5-read', [1, 10000]);
  expectNum('d5-km', 2.5 * 1000);
  expectNum('d5-sq', Math.pow(100, 2));
  expectNum('d5-real', (4 * 200000) / 100000);
  expectHas('d5-rect', [30 * 100 / 500, 20 * 100 / 500]);
  expectNum('d5-line', (2.5 * 100000) / 10000);
  expectHas('d5-len-err', [(5 * 100000) / 100000]);
  expectHas('d5-area-err', [(4 * 100) * (4 * 100), (4 * 100 / 100) * (4 * 100 / 100)]);
  expectLast('d5-sq-err', 3.2 * Math.pow(100, 2));
});
test('set 6 · tables and graphs: recomputed', () => {
  const votes = { maths: 12, lit: 9, eng: 8, pe: 11 };
  const total = votes.maths + votes.lit + votes.eng + votes.pe;
  assert.equal(total, 40);
  expectNum('d6-total', total);
  expectWords('d6-least', 'Tiếng Anh', 'English');
  assert.equal(Math.min(votes.maths, votes.lit, votes.eng, votes.pe), votes.eng, 'English must be the smallest column');
  expectNum('d6-pct', (votes.maths / total) * 100);
  const books = [8, 12, 6, 10];
  expectNum('d6-avg', books.reduce((a, b) => a + b, 0) / books.length);
  expectNum('d6-rel', 22 / 40);
  expectNum('d6-pie', 160 * 0.4);
  expectLast('d6-avg-err', (60 + 25) / 5);
  expectHas('d6-dice-err', [60 + 1]);
  expectLast('d6-pie-err', 40 * 0.3 - 40 * 0.2);
});

test('sets: no distractor repeats the computed answer of its own question', () => {
  const numeric = ['d1-add', 'd1-abs', 'd1-sq', 'd1-mix', 'd1-order', 'd1-solve', 'd2-perfect', 'd2-round10', 'd2-round20',
    'd2-garden', 'd3-unit-price', 'd3-scale-up', 'd3-noodles', 'd4-cut', 'd4-of', 'd4-newpct', 'd4-initial', 'd4-vat', 'd4-double'];
  numeric.forEach((id) => {
    const q = byId[id], want = first(right(q).text.vi);
    q.options.filter((o) => !o.correct && !o.text.vi.includes('\u00b1')).forEach((o) => {
      assert.ok(!near(first(o.text.vi), want), `${id}: distractor "${o.text.vi}" is numerically equal to the answer`);
    });
  });
});
test('sets: ext flags (16 out-of-textbook questions, reviewed against SGK KNTT Toán 7)', () => {
  // d6-dice-err (Bài 29–30) and d6-pie-err (Bài 18, bài tập 5.8–5.9) are inside the textbook, so not ext.
  const ext = Object.values(byId).filter((q) => q.ext === true).map((q) => q.id);
  assert.equal(ext.length, 16, 'ext ids: ' + ext.join(', '));
  assert.equal(ext.filter((id) => id.startsWith('d4-')).length, 6);
  assert.equal(ext.filter((id) => id.startsWith('d5-')).length, 9);
  same(ext.filter((id) => id.startsWith('d6-')), ['d6-rel']);
  assert.equal(ext.filter((id) => /^d[123]-/.test(id)).length, 0);
});
test('sets: an ext question tells the learner so in its prompt; others do not', () => {
  Object.values(byId).forEach((q) => {
    const vi = /^Mở rộng \(ngoài SGK Toán 7\): /.test(q.prompt.vi), en = /^Extension \(beyond the Maths 7 textbook\): /.test(q.prompt.en);
    assert.equal(vi, q.ext === true, q.id + ': vi prompt label must match ext');
    assert.equal(en, q.ext === true, q.id + ': en prompt label must match ext');
  });
  DRILLS.filter((d) => d.questions.every((q) => q.ext)).forEach((d) => {
    assert.match(d.title.vi, /mở rộng/, d.id + ': an all-extension set says so in its title');
    assert.match(d.title.en, /extension/, d.id + ': an all-extension set says so in its title');
  });
});
test('sets: en groups thousands with a space, like vi (no 400,000)', () => {
  Object.values(byId).forEach((q) => {
    const parts = [q.prompt, q.explain, q.answer].concat(q.options.map((o) => o.text), q.options.map((o) => o.feedback));
    parts.forEach((b, i) => assert.ok(!/\d,\d{3}(?!\d)/.test(b.en), q.id + ' part ' + i + ': "' + b.en + '"'));
  });
});
test('sets: distractors come from the mistake their feedback names', () => {
  const opt = (id, vi) => { const o = byId[id].options.find((x) => x.text.vi === vi); assert.ok(o, id + ': option ' + vi); return o; };
  assert.ok(near(-(-4 / 6 + 1 / 6), 1 / 2) && /quên dấu trừ/.test(opt('d1-add', '1/2').feedback.vi));
  assert.ok(near(1 / 2 - 2 / 5, 1 / 10) && /bỏ dấu trừ của −1\/2/.test(opt('d1-solve', '1/10').feedback.vi));
  assert.equal(45000 - 3000, 42000); assert.match(opt('d3-unit-price', '42 000 đồng').feedback.vi, /45 000 − 3 000/);
  assert.equal(36000 * 2, 72000); assert.equal(36000 * 3, 108000); assert.equal(36000 * 5, 180000);
  assert.equal(184000 * 8 / 5, 294400); assert.match(opt('d3-detergent', 'Sai ngay từ đầu: phải lấy 184 000 · 8 : 5.').feedback.vi, /294 400/);
  assert.ok(near(500000 * (1 + 0.008), 504000)); assert.match(opt('d4-vat', '504 000 đồng').feedback.vi, /0,008/);
  assert.ok(near(180000 / 0.1, 1800000));
  assert.ok(near(500000 * 0.8, 400000) && near(500000 + (500000 - 500000 * 0.8 * 1.2), 520000));
  assert.equal(2.5 * 10000, 25000); assert.equal(2.5 * 100, 250); assert.equal(2.5 * 10, 25);
  assert.equal(800000 / 10000, 80); assert.equal(800000 / 1000, 800); assert.ok(near(800000 / 1000000, 0.8));
  assert.equal(250000 / 1000, 250); assert.ok(near(3.2 / 100, 0.032));
  assert.ok(Math.round(Math.sqrt(10)) === 3, 'rounding √10 to units gives 3, so option 4 is the upper bound, not a rounding');
  assert.match(opt('d2-round10', '4').feedback.vi, /cận trên/);
});

/* ---------- 3. gọi thẳng validator của js/mock-exams.js ---------- */
function written(n) {
  const out = [];
  for (let i = 0; i < n; i++) out.push({ id: 'drw' + i, points: 1, prompt: { vi: 'Bài ' + (i + 1) + ' tự luận.', en: 'Written problem ' + (i + 1) + '.' }, solution: { vi: 'Lời giải từng bước.', en: 'Step-by-step solution.' } });
  return out;
}
function exam(id, items, wr) {
  return { id, course: 'toan7', grade: 7, month: 1, minutes: 45,
    title: { vi: 'Bộ luyện Toán 7', en: 'Grade 7 maths drill' },
    groups: [{ title: { vi: 'Phần 1', en: 'Part 1' }, items }], written: wr || [] };
}

test('validate: a 20-question exam built from the drill sets passes js/mock-exams.js untouched', () => {
  const items = DRILLS[0].questions.concat(DRILLS[1].questions, DRILLS[2].questions.slice(0, 2));
  assert.equal(items.length, 20, 'LIMITS.old.mcq is [20, 25] (js/mock-exams.js:22)');
  const errs = KL.mockExams.validate(exam('toan7-dr1', items, written(2)));
  same(errs, [], 'validator said: ' + errs.join(' | '));
});
test('validate: a single 9-question set is schema-clean and only fails the question-count gate', () => {
  const errs = KL.mockExams.validate(exam('toan7-dr2', DRILLS[3].questions));
  const allowed = /grade 7 needs 20–25 multiple-choice questions|grade 7 needs 2–3 written problems/;
  const bad = errs.filter((e) => !allowed.test(e));
  same(bad, [], 'unexpected schema errors: ' + errs.join(' | '));
  assert.ok(errs.some((e) => e.includes('needs 20–25 multiple-choice questions (has 9)')), 'count error expected: ' + errs.join(' | '));
});
test('validate: register + items() round-trips a drill-built exam', () => {
  const items = DRILLS[4].questions.concat(DRILLS[5].questions, DRILLS[0].questions.slice(0, 2));
  const e = KL.mockExams.register(exam('toan7-dr3', items, written(2)));
  same(KL.mockExams.validate(e), []);
  const list = KL.mockExams.items(e);
  assert.equal(list.length, 20);
  list.forEach((row) => {
    assert.ok(row.question, row.key + ': question not found');
    assert.equal(row.question.type, 'mcq');
    assert.equal(row.review, row.question.review, row.key + ': review lesson not carried through');
  });
  const blank = KL.mockExams.grade(e, {}, {});
  same([blank.total, blank.right, blank.unanswered, blank.mcqPoints, blank.score10], [20, 0, 20, 8, 0], 'empty attempt');
  const picks = {};
  list.forEach((row) => { picks[row.key] = row.question.options.findIndex((opt) => opt.correct === true); });
  const full = KL.mockExams.grade(e, picks, {});
  same([full.total, full.right, full.mcqScore, full.score10], [20, 20, 8, 8], 'a child who knows every drill answer scores 8 of 10 on the mcq part');
});
test('validate: LIMITS in js/mock-exams.js still say 20-25 mcq and 2-3 written', () => {
  same(KL.mockExams.LIMITS.old.mcq, [20, 25]);
  same(KL.mockExams.LIMITS.old.written, [2, 3]);
  same(KL.mockExams.LIMITS.old.options, [3, 5]);
  assert.equal(KL.mockExams.LIMITS.old.minutes, 45);
  assert.ok(!KL.mockExams.FILES.includes('toan7-dr1'), 'the drill exam is deliberately NOT registered in FILES (js/mock-exams.js:26)');
});

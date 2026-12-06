/* Bộ luyện kỹ năng Sinh học 7 (drills/sinhhoc7-skills.js): 4 bộ × 9 câu, 3 nhận biết / 3 vận dụng / 3 tìm lỗi. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const env = load({ exams: true });
const KL = env.KL;
env.run('drills/sinhhoc7-skills.js');
const DRILLS = KL.sinhhoc7Drills;
assert.ok(Array.isArray(DRILLS) && DRILLS.length === 4, 'drills/sinhhoc7-skills.js must export an array of 4 sets');

function same(a, b, msg) { assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg); }
const byId = {};
DRILLS.forEach((set) => set.questions.forEach((q) => { byId[q.id] = q; }));
const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

for (const set of DRILLS) {
  test(set.id + ': 9 questions, three per level, unique ids', () => {
    assert.match(set.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(set.title.vi.trim() && set.title.en.trim());
    assert.ok(set.goal.vi.trim() && set.goal.en.trim());
    same(set.levels.map((l) => l.count), [3, 3, 3]);
    assert.equal(set.questions.length, 9);
    const tally = { rec: 0, app: 0, err: 0 };
    set.questions.forEach((q) => { tally[q.level] = (tally[q.level] || 0) + 1; });
    same(tally, { rec: 3, app: 3, err: 3 });
    set.reviews.forEach((r) => {
      assert.ok(KL.nodes[r], set.id + ': unknown review lesson "' + r + '"');
      assert.equal(KL.nodes[r].grade, 7, r + ' is not grade 7');
      assert.equal(KL.nodes[r].subject, 'biology', r + ' is not biology');
    });
  });

  test(set.id + ': every question is bilingual, has feedback and one answer', () => {
    const seen = {};
    set.questions.forEach((q) => {
      assert.match(q.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
      assert.ok(!seen[q.id], 'duplicate id ' + q.id); seen[q.id] = true;
      assert.equal(q.type, 'mcq');
      ['prompt', 'explain'].forEach((k) => {
        assert.ok(q[k] && q[k].vi.trim() && q[k].en.trim(), q.id + '.' + k);
      });
      assert.ok(q.options.length >= 3 && q.options.length <= 5, q.id + ': options count');
      const viSeen = {};
      q.options.forEach((o, i) => {
        ['text', 'feedback'].forEach((k) => {
          assert.ok(o[k] && o[k].vi.trim() && o[k].en.trim(), `${q.id}.options[${i}].${k}`);
        });
        assert.ok(!viSeen[o.text.vi], q.id + ': duplicate option'); viSeen[o.text.vi] = true;
      });
      assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ': one correct');
      assert.ok(['compute', 'explain', 'real-world', 'find-error'].includes(q.kind), q.id + ': kind');
      assert.ok(KL.nodes[q.review] && KL.nodes[q.review].grade === 7, q.id + ': review lesson');
    });
  });
}

test('sinhhoc7 drills: 36 unique questions, no Vietnamese in en, balanced option lengths, proper decimals', () => {
  assert.equal(Object.keys(byId).length, 36);
  Object.values(byId).forEach((q) => {
    [q.prompt, q.explain].forEach((b) => assert.ok(!VI.test(b.en), q.id + ': VN in en'));
    q.options.forEach((o) => assert.ok(!VI.test(o.text.en) && !VI.test(o.feedback.en), q.id + ': VN in option en'));
    const parts = [q.prompt, q.explain, q.answer].concat(q.options.map((o) => o.text), q.options.map((o) => o.feedback));
    parts.forEach((b) => {
      assert.ok(!/\d\.\d/.test(b.vi), q.id + ': decimal point in vi: ' + b.vi);
      assert.ok(!/\d,\d\d(?!\d)/.test(b.en), q.id + ': decimal comma in en: ' + b.en);
      assert.ok(!/\d,\d{3}(?!\d)/.test(b.en), q.id + ': comma thousands in en: ' + b.en);
    });
  });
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

test('js/drills.js registers sinhhoc7 drills', () => {
  const env2 = load({ lessons: true, exams: true });
  env2.run('drills/sinhhoc7-skills.js');
  env2.run('js/drills.js');
  assert.ok(Array.isArray(env2.KL.drillSets.sinhhoc7) && env2.KL.drillSets.sinhhoc7.length === 4);
  env2.KL.drillSets.sinhhoc7.forEach((id) => {
    const ex = env2.KL.semesterExams[id];
    assert.ok(ex && ex.drill === true && ex.course === 'sinhhoc7' && ex.grade === 7, id);
  });
});

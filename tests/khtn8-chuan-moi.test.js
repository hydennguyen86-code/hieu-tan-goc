/* Tests verifying Grade 8 Physics (4 lessons, 10 skills) and Grade 8 Chemistry (3 lessons, 8 skills):
 *   1. 100% question-to-skill coverage in KL.skillMap (vatly8, hoahoc8) with separate re-check questions.
 *   2. 100% cross-lesson visual bridge diagrams (kind: 'connect' with SVG figure) + summary.links.
 *   3. End-to-end placement -> practice -> reload persistence -> re-check -> parent report.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function setup() {
  const env = load({ lessons: true, exams: true, now: '2027-01-15T09:00:00' });
  ['js/skill-map.js', 'js/today.js'].forEach(env.run);
  return env;
}

const SPECS = [
  { grade: 8, subject: 'physics', course: 'vatly8', expectedLessons: 109, expectedSkills: 220, minClusters: 4 },
  { grade: 8, subject: 'chemistry', course: 'hoahoc8', expectedLessons: 101, expectedSkills: 203, minClusters: 3 },
  { grade: 8, subject: 'math', course: 'toan8', expectedLessons: 28, expectedSkills: 68, minClusters: 4 }
];

test('all Grade 8 Physics & Chemistry lessons have 100% skill coverage, visual connect bridges and summary links', () => {
  const { KL } = setup();
  const T = KL.today;

  for (const spec of SPECS) {
    const lessons = KL.manifest.lessons
      .filter((m) => m.grade === spec.grade && m.subject === spec.subject)
      .map((m) => m.id);
    const skills = T.SKILLS.filter((s) => s.course === spec.course);
    assert.equal(lessons.length, spec.expectedLessons, `expected ${spec.expectedLessons} lessons for ${spec.course}`);
    assert.equal(skills.length, spec.expectedSkills, `expected ${spec.expectedSkills} skills for ${spec.course}`);

    for (const id of lessons) {
      const st = KL.lessons[id].steps;
      const allQs = st.why.blocks.filter((b) => b.question).map((b) => b.question)
        .concat(st.practice.questions, st.apply.questions);
      const expected = allQs.map((q) => q.id);
      const actual = skills.filter((s) => s.lesson === id).flatMap((s) => s.qs);
      assert.deepEqual(actual.sort(), expected.sort(), `skill coverage mismatch in ${id}`);

      const connectWithFig = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg && q.figure.svg.includes('<svg'));
      assert.ok(connectWithFig.length >= 1, `${id} missing a kind:'connect' question with an SVG figure`);
      assert.ok((st.summary.links || []).length >= 1, `${id} missing summary.links`);
    }

    for (const skill of skills) {
      const pool = T.poolOf(skill);
      assert.ok(pool.length >= 3, `${skill.id} pool too small (${pool.length})`);
      assert.ok(pool.length > T.practiceCount(skill), `${skill.id} lacks separate re-check question`);
    }
  }
});

for (const spec of SPECS) {
  test(`${spec.course} end-to-end flow: placement -> practice -> reload persistence -> re-check -> parent report`, () => {
    const { KL } = setup();
    const T = KL.today;
    const plan = T.placementPlan(spec.course);
    assert.ok(plan.length >= spec.minClusters, `expected ${spec.course} placement plan >= ${spec.minClusters}, got ${plan.length}`);

    const item = plan[0];
    const date = '2027-01-15T09:00:00';
    const later = '2027-01-19T09:00:00';
    let profile = { grade: 8, lessons: {}, mistakes: [], cards: {} };

    T.saveWhere(profile, spec.course, [{ skill: item.skill, cluster: item.cluster, q: item.q, ok: false }], date);
    const picked = T.pick(profile, date, spec.course);
    assert.equal(picked.skill, item.skill);

    const skill = T.skill(item.skill);
    const used = T.chooseQuestions(profile, skill, T.practiceCount(skill)).map((x) => x.q);
    const follow = T.afterSession(profile, skill.id, used, date);
    assert.ok(follow && follow.q && !used.includes(follow.q), `${skill.id} must schedule a separate re-check`);

    profile = JSON.parse(JSON.stringify(profile));
    const due = T.dueFollowup(profile, later, spec.course);
    assert.ok(due && due.skill === skill.id && due.q === follow.q);

    T.recordFollowup(profile, due, true, later);
    const rep = T.report(profile, later, spec.course);
    assert.equal(rep.lastReview.skill, skill.id);
    assert.equal(rep.lastReview.ok, true);
  });
}

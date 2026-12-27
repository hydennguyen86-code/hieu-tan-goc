/* Tests verifying that ALL 68 Biology lessons across Grades 6, 7, 8, and 9
 * meet the complete new standard:
 *   1. 100% question-to-skill coverage in KL.skillMap (sinhhoc6, sinhhoc7, sinhhoc8, sinhhoc9)
 *      with separate re-check questions (pool >= 3, pool > practiceCount).
 *   2. 100% cross-lesson visual bridge diagrams (kind: 'connect' with SVG figure) + summary.links.
 *   3. End-to-end placement -> practice -> reload persistence -> re-check -> parent report
 *      for sinhhoc6, sinhhoc7, and sinhhoc9 (sinhhoc8 is covered in b8-* tests).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function setup() {
  const env = load({ lessons: true, exams: true, now: '2027-01-15T09:00:00' });
  ['js/skill-map.js', 'js/skill-map-sinh7.js', 'js/today.js'].forEach(env.run);
  return env;
}

const GRADE_SPECS = [
  { grade: 6, course: 'sinhhoc6', expectedLessons: 13, expectedSkills: 29, minClusters: 3 },
  { grade: 7, course: 'sinhhoc7', expectedLessons: 24, expectedSkills: null, minClusters: 1 },
  { grade: 8, course: 'sinhhoc8', expectedLessons: 21, expectedSkills: 61, minClusters: 19 },
  { grade: 9, course: 'sinhhoc9', expectedLessons: 10, expectedSkills: 20, minClusters: 1 }
];

test('all 68 Biology lessons (Grades 6-9) have 100% skill coverage and separate re-check questions', () => {
  const { KL } = setup();
  const T = KL.today;
  let totalLessons = 0;
  let totalSkills = 0;

  for (const spec of GRADE_SPECS) {
    const lessons = KL.manifest.lessons
      .filter((m) => m.grade === spec.grade && m.subject === 'biology')
      .map((m) => m.id);
    const skills = T.SKILLS.filter((s) => s.course === spec.course);
    assert.equal(lessons.length, spec.expectedLessons, `expected ${spec.expectedLessons} Grade ${spec.grade} Biology lessons`);
    if (spec.expectedSkills != null) assert.equal(skills.length, spec.expectedSkills, `expected ${spec.expectedSkills} ${spec.course} skills`);
    totalLessons += lessons.length;
    totalSkills += skills.length;

    for (const id of lessons) {
      const { why, practice, apply } = KL.lessons[id].steps;
      const expected = why.blocks.filter((b) => b.question).map((b) => b.question.id)
        .concat(practice.questions.concat(apply.questions).map((q) => q.id));
      const actual = skills.filter((s) => s.lesson === id).flatMap((s) => s.qs);
      assert.deepEqual(actual.sort(), expected.sort(), `skill coverage mismatch in ${id}`);
    }

    for (const skill of skills) {
      const pool = T.poolOf(skill);
      assert.ok(pool.length >= 3, `${skill.id} pool too small (${pool.length})`);
      assert.ok(pool.length > T.practiceCount(skill), `${skill.id} lacks separate re-check question`);
    }
  }

  assert.equal(totalLessons, 68, 'expected 68 total Biology lessons across Grades 6-9');
});

test('all 68 Biology lessons (Grades 6-9) have visual connect SVG bridges and summary links', () => {
  const { KL } = setup();
  const bio = KL.manifest.lessons.filter((m) => m.subject === 'biology');
  assert.equal(bio.filter((m) => m.grade >= 6 && m.grade <= 9).length, 68, 'expected 68 Biology lessons in Grades 6-9');
  const bioLessons = bio.map((m) => m.id); // the checks below also cover higher grades

  for (const id of bioLessons) {
    const st = KL.lessons[id].steps;
    const allQs = st.why.blocks.filter((b) => b.question).map((b) => b.question)
      .concat(st.practice.questions, st.apply.questions);
    const connectWithFig = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg && q.figure.svg.includes('<svg'));
    assert.ok(connectWithFig.length >= 1, `${id} missing a kind:'connect' question with an SVG figure`);
    assert.ok((st.summary.links || []).length >= 1, `${id} missing summary.links`);
  }
});

for (const spec of GRADE_SPECS.filter((s) => s.course !== 'sinhhoc8')) {
  test(`${spec.course} end-to-end flow: placement -> practice -> reload persistence -> re-check -> parent report`, () => {
    const { KL } = setup();
    const T = KL.today;
    const plan = T.placementPlan(spec.course);
    assert.ok(plan.length >= spec.minClusters, `expected ${spec.course} placement plan >= ${spec.minClusters}, got ${plan.length}`);

    const item = plan[0];
    const date = '2027-01-15T09:00:00';
    const later = '2027-01-19T09:00:00';
    let profile = { grade: spec.grade, lessons: {}, mistakes: [], cards: {} };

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

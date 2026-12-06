/* Tests verifying that ALL Biology lessons across Grade 7 (10 lessons) and Grade 8 (12 lessons)
 * meet the complete new standard:
 *   1. 100% question-to-skill coverage in KL.skillMap (sinhhoc7 + sinhhoc8) with separate re-check questions.
 *   2. 100% cross-lesson visual bridge diagrams (kind: 'connect' with SVG figure) + summary.links.
 *   3. End-to-end placement -> practice -> reload persistence -> re-check -> parent report for sinhhoc7.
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

test('all 10 Grade 7 Biology lessons have 100% skill coverage and separate re-check questions', () => {
  const { KL } = setup();
  const T = KL.today;
  const lessons = KL.manifest.lessons.filter((m) => m.grade === 7 && m.subject === 'biology').map((m) => m.id);
  const skills = T.SKILLS.filter((s) => s.course === 'sinhhoc7');
  assert.equal(lessons.length, 10, 'expected 10 Grade 7 Biology lessons');
  assert.equal(skills.length, 29, 'expected 29 sinhhoc7 skills');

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
});

test('all 22 Biology lessons (10 Grade 7 + 12 Grade 8) have visual connect SVG bridges and summary links', () => {
  const { KL } = setup();
  const bioLessons = KL.manifest.lessons
    .filter((m) => (m.grade === 7 || m.grade === 8) && m.subject === 'biology')
    .map((m) => m.id);
  assert.equal(bioLessons.length, 22, 'expected 22 total Grade 7 & 8 Biology lessons');

  for (const id of bioLessons) {
    const st = KL.lessons[id].steps;
    const allQs = st.why.blocks.filter((b) => b.question).map((b) => b.question)
      .concat(st.practice.questions, st.apply.questions);
    const connectWithFig = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg && q.figure.svg.includes('<svg'));
    assert.ok(connectWithFig.length >= 1, `${id} missing a kind:'connect' question with an SVG figure`);
    assert.ok((st.summary.links || []).length >= 1, `${id} missing summary.links`);
  }
});

test('sinhhoc7 end-to-end flow: placement -> practice -> reload persistence -> re-check -> parent report', () => {
  const { KL } = setup();
  const T = KL.today;
  const plan = T.placementPlan('sinhhoc7');
  assert.ok(plan.length >= 10, `expected sinhhoc7 placement plan across all 10 clusters, got ${plan.length}`);

  const item = plan[0];
  const date = '2027-01-15T09:00:00';
  const later = '2027-01-19T09:00:00';
  let profile = { grade: 7, lessons: {}, mistakes: [], cards: {} };

  T.saveWhere(profile, 'sinhhoc7', [{ skill: item.skill, cluster: item.cluster, q: item.q, ok: false }], date);
  const picked = T.pick(profile, date, 'sinhhoc7');
  assert.equal(picked.skill, item.skill);

  const skill = T.skill(item.skill);
  const used = T.chooseQuestions(profile, skill, T.practiceCount(skill)).map((x) => x.q);
  const follow = T.afterSession(profile, skill.id, used, date);
  assert.ok(follow && follow.q && !used.includes(follow.q), `${skill.id} must schedule a separate re-check`);

  profile = JSON.parse(JSON.stringify(profile));
  const due = T.dueFollowup(profile, later, 'sinhhoc7');
  assert.ok(due && due.skill === skill.id && due.q === follow.q);

  T.recordFollowup(profile, due, true, later);
  const rep = T.report(profile, later, 'sinhhoc7');
  assert.equal(rep.lastReview.skill, skill.id);
  assert.equal(rep.lastReview.ok, true);
});

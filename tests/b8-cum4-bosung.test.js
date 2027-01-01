/* Tests for the 2 supplementary Grade 8 Biology lessons:
 *   - b8-movement (Bài 31 · Hệ vận động ở người)
 *   - b8-reproduction (Bài 40 · Sinh sản ở người)
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function setup() {
  const env = load({ lessons: true, exams: true, now: '2027-01-12T09:00:00' });
  ['js/skill-map.js', 'js/today.js'].forEach(env.run);
  return env;
}

test('b8-movement widget model returns accurate locomotor mechanics and bone health states', () => {
  const { KL } = setup();
  const M = KL.widgets['b8-movement/lever-lab'].model;
  assert.deepEqual(Array.from(M.parts()), ['head', 'trunk', 'limbs']);

  const flex = M.armState('flex');
  assert.equal(flex.biceps, 'contracted');
  assert.equal(flex.triceps, 'relaxed');
  assert.equal(flex.fulcrum, 'elbow');

  const ext = M.armState('extend');
  assert.equal(ext.biceps, 'relaxed');
  assert.equal(ext.triceps, 'contracted');
  assert.equal(ext.fulcrum, 'elbow');

  assert.equal(M.boneHealth('normal').fractureRisk, 'low');
  assert.equal(M.boneHealth('osteoporosis').fractureRisk, 'high');
  assert.equal(M.postureRisk('good').risk, 'low');
  assert.equal(M.postureRisk('slouch').risk, 'scoliosis');
});

test('b8-reproduction widget model returns accurate organ roles, stages, and cycle outcomes', () => {
  const { KL } = setup();
  const M = KL.widgets['b8-reproduction/life-cycle-lab'].model;
  const male = M.organRoles('male');
  const female = M.organRoles('female');
  assert.ok(male.some((o) => o.id === 'testes'));
  assert.ok(female.some((o) => o.id === 'ovaries'));
  assert.ok(female.some((o) => o.id === 'uterus'));

  assert.deepEqual(Array.from(M.stages()), ['ovulation', 'fertilization', 'cleavage', 'implantation']);
  assert.equal(M.stageInfo('fertilization').where, 'oviduct');
  assert.equal(M.stageInfo('implantation').where, 'uterus');

  const notFert = M.cycleOutcome(false);
  assert.equal(notFert.menstruation, true);
  const fert = M.cycleOutcome(true);
  assert.equal(fert.menstruation, false);
});

test('b8-movement and b8-reproduction have cross-lesson visual bridges and summary links', () => {
  const { KL } = setup();
  const checks = [
    ['b8-movement', 'b8-mv-a2', 'p8-lever'],
    ['b8-reproduction', 'b8-rp-a2', 'b8-hormones']
  ];
  for (const [lessonId, qId, linkedLesson] of checks) {
    const lesson = KL.lessons[lessonId];
    assert.ok(lesson, `missing lesson ${lessonId}`);
    const q = lesson.steps.apply.questions.find((x) => x.id === qId);
    assert.ok(q, `${lessonId} missing connect question ${qId}`);
    assert.equal(q.kind, 'connect', `${lessonId}/${qId} should be kind: 'connect'`);
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `${lessonId}/${qId} missing SVG figure`);
    assert.ok(lesson.steps.summary.links.some((l) => l.lesson === linkedLesson), `${lessonId} missing summary link to ${linkedLesson}`);
  }
});

test('sinhhoc8 now has 106 lessons and 231 skills; new skills support placement, practice, reload and re-check', () => {
  const { KL } = setup();
  const T = KL.today;
  const lessons = Object.keys(KL.lessons).filter((id) => id.startsWith('b8-'));
  const skills = T.SKILLS.filter((s) => s.course === 'sinhhoc8');
  assert.equal(lessons.length, 106, 'expected 106 Grade 8 Biology lessons');
  assert.equal(skills.length, 231, 'expected 231 sinhhoc8 skills');

  const plan = T.placementPlan('sinhhoc8');
  for (const prefix of ['b8-mv-', 'b8-rp-']) {
    const item = plan.find((x) => x.skill.startsWith(prefix));
    assert.ok(item, `placement plan missing ${prefix} skills`);

    const date = '2027-01-12T09:00:00';
    const later = '2027-01-16T09:00:00';
    let profile = { grade: 8, lessons: {}, mistakes: [], cards: {} };

    T.saveWhere(profile, 'sinhhoc8', [{ skill: item.skill, cluster: item.cluster, q: item.q, ok: false }], date);
    const picked = T.pick(profile, date, 'sinhhoc8');
    assert.equal(picked.skill, item.skill);

    const skill = T.skill(item.skill);
    const used = T.chooseQuestions(profile, skill, T.practiceCount(skill)).map((x) => x.q);
    const follow = T.afterSession(profile, skill.id, used, date);
    assert.ok(follow && follow.q && !used.includes(follow.q), `${skill.id} should schedule a separate re-check`);

    profile = JSON.parse(JSON.stringify(profile));
    const due = T.dueFollowup(profile, later, 'sinhhoc8');
    assert.ok(due && due.skill === skill.id && due.q === follow.q);
    T.recordFollowup(profile, due, true, later);
    const rep = T.report(profile, later, 'sinhhoc8');
    assert.equal(rep.lastReview.skill, skill.id);
    assert.equal(rep.lastReview.ok, true);
  }
});

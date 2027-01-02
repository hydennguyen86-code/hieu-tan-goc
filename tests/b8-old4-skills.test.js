/* Tests for connecting the 4 legacy Grade 8 Biology lessons (b8-digestion, b8-circulation, b8-breathing, b8-ecosystem)
 * into KL.skillMap.sinhhoc8, preserving existing question IDs, verifying cross-lesson visual bridges, and testing
 * the full placement -> practice -> reload persistence -> re-check -> parent report flow. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function setup() {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  ['js/skill-map.js', 'js/today.js'].forEach(env.run);
  return env;
}

const OLD4_EXPECTED_IDS = {
  'b8-digestion': [
    'c-liver', 'c-oil', 'c-tray',
    'p-route', 'p-sort', 'p-stomach-error', 'p-bile', 'p-chem-where', 'p-count', 'p-fibre',
    'a-chew', 'a-minh', 'a-reaction', 'a-boil'
  ],
  'b8-circulation': [
    'c-pa', 'c-clot', 'c-one-loop',
    'p-systemic-order', 'p-oxygen-sort', 'p-artery-error', 'p-cell-jobs', 'p-leaky-valve', 'p-thick-wall', 'p-heart-passes',
    'a-run-pulse', 'a-artery-wall', 'a-pus', 'a-heart-habits'
  ],
  'b8-breathing': [
    'c-nose', 'c-diaphragm', 'c-tissue',
    'p-path', 'p-sort', 'p-lung-error', 'p-hole', 'p-exhaled', 'p-hold', 'p-volume',
    'a-circulation', 'a-glucose', 'a-run', 'a-smoke'
  ],
  'b8-ecosystem': [
    'c-arrow', 'c-spray',
    'p-roles', 'p-arrow-error', 'p-ecosystem', 'p-pond-order', 'p-level', 'p-no-frogs', 'p-no-decomposers',
    'a-photosynthesis', 'a-natural-enemy', 'a-compost', 'a-diverse'
  ]
};

test('all existing question IDs in the 4 legacy Grade 8 Biology lessons are preserved', () => {
  const { KL } = setup();
  for (const [id, legacyIds] of Object.entries(OLD4_EXPECTED_IDS)) {
    const { why, practice, apply } = KL.lessons[id].steps;
    const allIds = new Set(
      why.blocks.filter((b) => b.question).map((b) => b.question.id)
        .concat(practice.questions.map((q) => q.id))
        .concat(apply.questions.map((q) => q.id))
    );
    for (const qid of legacyIds) {
      assert.ok(allIds.has(qid), `${id} missing legacy question ID: ${qid}`);
    }
  }
});

test('all Grade 8 Biology lessons have 100% question-to-skill coverage and separate re-check questions', () => {
  const { KL } = setup();
  const T = KL.today;
  const skills = T.SKILLS.filter((s) => s.course === 'sinhhoc8');
  const lessons = Object.keys(KL.lessons).filter((id) => id.startsWith('b8-'));
  assert.ok(lessons.length >= 10, `expected at least 10 Grade 8 Biology lessons, got ${lessons.length}`);
  // 3 kỹ năng mỗi bài, trừ các bài liên môn có 2 kỹ năng: b8-blood-donation (L378-LM6), b8-herd-immunity (L89-LM8).
  const twoSkill = ['b8-two-stomatopods', 'b8-hornbill-tree', 'b8-otter-river', 'b8-giant-clam', 'b8-gaur-meadow', 'b8-water-monitor', 'b8-tam-dao-newt', 'b8-corn-armyworm', 'b8-dodder-vine', 'b8-passion-carpenter-bee', 'b8-giant-catfish', 'b8-mud-butterfly', 'b8-eel-lagoon', 'b8-guava-fly', 'b8-sargassum-bed', 'b8-land-snail', 'b8-nutgrass', 'b8-duck-field', 'b8-winged-fruit', 'b8-fighting-fish', 'b8-remora', 'b8-sand-bubbler', 'b8-blood-cockle', 'b8-night-cactus', 'b8-drongo', 'b8-beach-vine', 'b8-garden-mantis', 'b8-sun-skink', 'b8-pelican', 'b8-douc', 'b8-anemonefish', 'b8-scorpion', 'b8-stick-insect', 'b8-pond-skater', 'b8-porcupine', 'b8-coucal', 'b8-rooster-crow', 'b8-bird-chilli', 'b8-armored-catfish', 'b8-peanut-worm', 'b8-barn-swallow', 'b8-foam-nest', 'b8-dung-beetle', 'b8-hermit-crab', 'b8-pigeon-milk', 'b8-jumping-spider', 'b8-fire-ant-raft', 'b8-antlion', 'b8-hopper-lamp', 'b8-quail-egg', 'b8-water-mimosa', 'b8-mole-cricket', 'b8-openbill', 'b8-creeper-snail', 'b8-fig-wasp', 'b8-clam-bed', 'b8-bark-lichen', 'b8-bullfrog-rain', 'b8-vetiver-bank', 'b8-climbing-perch', 'b8-durian-bat', 'b8-millipede', 'b8-forest-vine', 'b8-cattle-egret', 'b8-cricket-song', 'b8-dragonfly', 'b8-linh-fish', 'b8-rice-mimic', 'b8-stork-garden', 'b8-giant-water-bug', 'b8-sea-urchin', 'b8-soldier-fly', 'b8-paddy-crab', 'b8-mud-wasp', 'b8-nypa', 'b8-stingless-bee', 'b8-sea-grape', 'b8-blood-donation', 'b8-herd-immunity', 'b8-rice-shrimp', 'b8-swiftlet', 'b8-crane', 'b8-dugong', 'b8-termite', 'b8-floating-rice', 'b8-ragworm', 'b8-azolla', 'b8-pearl-oyster', 'b8-crab-molt', 'b8-night-light', 'b8-rice-pests', 'b8-climate-change', 'b8-invasive', 'b8-lake-bloom', 'b8-mangrove', 'b8-wildlife', 'b8-crocodile', 'b8-peat-forest', 'b8-bee-nest', 'b8-compost-worm', 'b8-weaver-ant', 'b8-mudskipper', 'b8-straw-mushroom', 'b8-barnacle', 'b8-casuarina', 'b8-mistletoe', 'b8-leaf-crab', 'b8-weaver-bird'];
  const expectedSkills = lessons.length * 3 - twoSkill.filter((id) => lessons.includes(id)).length;
  assert.equal(skills.length, expectedSkills, `expected ${expectedSkills} sinhhoc8 skills across ${lessons.length} lessons`);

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

test('all 4 legacy lessons have cross-lesson visual bridge diagrams and summary links', () => {
  const { KL } = setup();
  const checks = [
    ['b8-digestion', 'a-to-circulation', 'b8-circulation'],
    ['b8-circulation', 'a-breath-link', 'b8-breathing'],
    ['b8-breathing', 'a-circulation', 'b8-circulation'],
    ['b8-ecosystem', 'a-levels-link', 'b8-populations-communities']
  ];
  for (const [lessonId, qId, linkedLesson] of checks) {
    const lesson = KL.lessons[lessonId];
    const q = lesson.steps.apply.questions.find((x) => x.id === qId);
    assert.ok(q, `${lessonId} missing connect question ${qId}`);
    assert.equal(q.kind, 'connect', `${lessonId}/${qId} should be kind: 'connect'`);
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `${lessonId}/${qId} missing SVG figure`);
    assert.ok(lesson.steps.summary.links.some((l) => l.lesson === linkedLesson), `${lessonId} missing summary link to ${linkedLesson}`);
  }
});

test('sinhhoc8 end-to-end flow: placement -> practice -> reload persistence -> re-check -> parent report', () => {
  const { KL } = setup();
  const T = KL.today;
  const plan = T.placementPlan('sinhhoc8');
  assert.ok(plan.length >= 10, `expected placement plan covering all clusters, got ${plan.length}`);

  // Pick a skill from the legacy lessons (b8-digestion)
  const q0 = plan.find((item) => item.skill.startsWith('b8-dg-'));
  assert.ok(q0, 'placement plan should include legacy b8-digestion skills');

  const date = '2027-01-10T09:00:00';
  const later = '2027-01-14T09:00:00';
  let profile = { grade: 8, lessons: {}, mistakes: [], cards: {} };

  T.saveWhere(profile, 'sinhhoc8', [{ skill: q0.skill, cluster: q0.cluster, q: q0.q, ok: false }], date);
  const picked = T.pick(profile, date, 'sinhhoc8');
  assert.equal(picked.skill, q0.skill);

  const skill = T.skill(q0.skill);
  const used = T.chooseQuestions(profile, skill, T.practiceCount(skill)).map((x) => x.q);
  const follow = T.afterSession(profile, skill.id, used, date);
  assert.ok(follow && follow.q, 'follow-up re-check should be scheduled');
  assert.ok(!used.includes(follow.q), 're-check question must differ from practice questions');

  // Simulate full browser reload persistence via JSON roundtrip
  profile = JSON.parse(JSON.stringify(profile));
  const due = T.dueFollowup(profile, later, 'sinhhoc8');
  assert.ok(due, 'follow-up should persist after reload');
  assert.equal(due.skill, skill.id);
  assert.equal(due.q, follow.q);

  T.recordFollowup(profile, due, true, later);
  const rep = T.report(profile, later, 'sinhhoc8');
  assert.equal(rep.lastReview.skill, skill.id);
  assert.equal(rep.lastReview.ok, true);
});

'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const env = require('./helpers').load({ lessons: true });
['js/skill-map.js', 'js/today.js'].forEach(env.run);
const { KL } = env;

for (const id of ['c7-valence-read', 'c7-formula-write', 'c7-formula-check']) {
  test(id + ': full lesson with independently scored widget tasks and a recheck question', () => {
    const lesson = KL.lessons[id];
    assert.deepEqual([...KL.validate.lesson(lesson)], []);
    const { explore } = lesson.steps;
    const { balance } = KL.widgets[explore.widget].model;
    assert.deepEqual([...explore.props.cases.map((item) => item.id)], [...explore.tasks.map((task) => task.id)]);
    for (const item of explore.props.cases) {
      assert.ok(explore.tasks.find((task) => task.id === item.id).auto);
      assert.equal(item.options.filter((choice) => balance(item, choice).ok).length, 1);
    }
    const skill = KL.today.SKILLS.find((s) => s.lesson === id);
    const p = { grade: 7, lessons: {}, cards: {}, mistakes: [] };
    const practice = KL.today.chooseQuestions(p, skill, KL.today.practiceCount(skill)).map((x) => x.q);
    const recheck = KL.today.afterSession(p, skill.id, practice, '2027-01-01T10:00:00');
    assert.ok(recheck && !practice.includes(recheck.q));
  });
}

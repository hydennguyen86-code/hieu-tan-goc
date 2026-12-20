/* Entry for the Toán 7 skill drills (js/drills.js): each set is a review-page exam reachable from the Toán 7 subject page. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load } = require('./helpers');

test('six Toán 7 drill sets become six grade-7 review exams, three levels of three questions, each linked to a real lesson', () => {
  const env = load({ lessons: true, exams: true });
  env.run('drills/toan7-skills.js'); env.run('js/drills.js');
  const KL = env.KL;
  const ids = KL.drillSets.toan7;
  assert.equal(ids.length, 6);
  assert.equal(new Set(ids).size, 6);
  ids.forEach((id, i) => {
    const e = KL.semesterExams[id];
    assert.equal(e.id, id); assert.equal(e.grade, 7); assert.equal(e.course, 'toan7'); assert.ok(e.drill);
    assert.equal(e.title.vi, KL.toan7Drills[i].title.vi);
    assert.equal(e.groups.map((g) => g.items.length).join(','), '3,3,3', id);
    e.groups.forEach((g) => g.items.forEach((it) => {
      assert.ok(KL.nodes[it.review], id + ': review lesson ' + it.review + ' exists');
      assert.equal(it.question.options.filter((o) => o.correct).length, 1, it.question.id);
    }));
  });
  assert.ok(!KL.semesterExams[ids[0]].id.startsWith('math'), 'drill ids never collide with the Toán 7 semester exam');
});

test('index.html loads drill engine & metadata/data before js/courses.js', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const at = (f) => html.indexOf('<script src="' + f + '"></script>');
  if (at('js/drills-index.js') > 0) {
    assert.ok(at('js/drills.js') > 0 && at('js/drills.js') < at('js/drills-index.js') && at('js/drills-index.js') < at('js/courses.js'));
    const idx = fs.readFileSync(path.join(__dirname, '..', 'js', 'drills-index.js'), 'utf8');
    assert.ok(idx.includes('toan7-skills'), 'js/drills-index.js must register toan7-skills');
  } else {
    assert.ok(at('drills/toan7-skills.js') > 0 && at('drills/toan7-skills.js') < at('js/drills.js') && at('js/drills.js') < at('js/courses.js'));
  }
});

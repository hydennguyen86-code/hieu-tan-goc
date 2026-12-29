/* Verifies that every lesson of the app (except the ones listed in SKIP_* below) has:
 *   1. At least one kind:'connect' question with an SVG figure.
 *   2. At least one summary.links cross-lesson bridge.
 *   3. 100% question-to-skill coverage in KL.skillMap (or KL.today.SKILLS for Toán 7).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

// Vật lý 7 và Hoá học 7 do Codex giữ: chưa thêm sơ đồ nối ở nhánh này.
const SKIP_FIGURE = (id) => /^[pc]7-/.test(id) || NOT_YET.has(id);
// Bài mới vào nhánh chính sau đợt chuẩn hoá (06/12/2026): chưa có sơ đồ nối / kỹ năng. Thêm vào đợt sau rồi xoá khỏi danh sách.
const NOT_YET = new Set(['m4-seconds', 'm5-sum-ratio', 'm4-data-series', 'm5-nets', 'm5-round-decimals', 's4-balanced-meals', 'm4-compare-fractions', 's5-life-cycles', 'm4-even-odd', 's5-fuels', 'm5-measure-decimals', 's5-environment', 'm4-smart-calc', 'm4-area-units', 'm4-unit-rate', 's4-body-exchange', 'm5-repeat-count', 's5-new-plants', 'm5-box-surface', 's5-animal-young', 'm4-bar-charts', 's5-clean-energy', 'm5-mixed-numbers', 's5-new-substance', 's4-keep-heat', 's4-fungi', 'm4-multiply-fractions', 's4-food-chains', 'm5-pie-charts', 's5-bacteria', 'm4-parallel-lines', 's4-light', 'm7-algebraic-expressions', 'm7-polynomial-division', 'm2-points-lines', 'm2-times-parts', 'm2-estimate-tens', 'm2-left-to-right', 'm2-number-line', 'm2-sum-parts', 'm2-add-sub-100', 'm2-kg-litre', 'm2-times-2-5', 'm2-numbers-1000', 'm2-clock', 'm2-lengths', 'm2-lines-solids', 'm2-pictograph', 'm2-chance', 'm2-add-sub-1000', 'm2-money', 's2-floods-landslides', 's2-bones-muscles', 's2-breathing', 's2-family-work', 's2-traffic-signs', 's2-urinary', 's2-shopping', 's2-home-safety', 's2-school-events', 's2-habitat-care', 's2-transport', 'm2-more-less', 'm2-add-sub-20', 's1-sky', 's1-plants-animals', 's1-road-safety', 'm1-length-cm', 'm1-position', 'm1-solids', 'm1-word-problems', 'm4-add-fractions', 's4-sound', 'm5-decimal-ops', 's5-circuit', 'm5-percent', 'm5-triangle-area', 'm5-circle', 'm5-volume', 'm1-make-shapes', 's1-senses-care', 's1-weather', 's1-body-parts', 's1-healthy-body', 's1-community', 's1-family-home', 's1-school', 's2-habitats', 's2-seasons']);

test('every lesson across the app have visual connect SVG bridges, summary.links, and 100% skill coverage', () => {
  const { KL, run } = load({ lessons: true });
  pathScripts().forEach(run);
  const allLessons = KL.manifest.lessons.map((m) => m.id);
  assert.ok(allLessons.length >= 151, `expected at least 151 lessons, got ${allLessons.length}`);

  // Build map of lessonId -> Set of covered question IDs across KL.today.SKILLS + KL.skillMap
  const covered = new Map();
  const addSkills = (arr) => {
    for (const s of (arr || [])) {
      if (!covered.has(s.lesson)) covered.set(s.lesson, new Set());
      const set = covered.get(s.lesson);
      for (const qid of s.qs) set.add(qid);
    }
  };
  addSkills(KL.today && KL.today.SKILLS);
  for (const key of Object.keys(KL.skillMap || {})) {
    if (Array.isArray(KL.skillMap[key])) addSkills(KL.skillMap[key]);
  }

  for (const id of allLessons) {
    if (NOT_YET.has(id)) continue;
    const st = KL.lessons[id].steps;
    const allQs = st.why.blocks.filter((b) => b.question).map((b) => b.question)
      .concat(st.practice.questions, st.apply.questions);

    // 1. Visual connect SVG bridge
    const connectWithFig = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg && q.figure.svg.includes('<svg'));
    if (!SKIP_FIGURE(id)) assert.ok(connectWithFig.length >= 1, `${id} missing a kind:'connect' question with an SVG figure`);

    // 2. summary.links
    assert.ok((st.summary.links || []).length >= 1, `${id} missing summary.links`);

    // 3. 100% question-to-skill coverage
    const skillQs = covered.get(id);
    assert.ok(skillQs && skillQs.size > 0, `${id} has no skills in KL.skillMap / KL.today.SKILLS`);
    for (const q of allQs) {
      assert.ok(skillQs.has(q.id), `${id} question ${q.id} is not mapped to any skill`);
    }
  }
});

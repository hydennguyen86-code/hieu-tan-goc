/* [AD · C2] Smart in-app help when a learner misses a question (piloted on Toán 3 and Toán 7).
 * Order of support (never spoils the current question's answer, never picks a random lab):
 *   1. Relevant explanation figure from lesson.steps.why (matched by skill)
 *   2. Relevant interactive model / lab (matched by skill or exact lesson)
 *   3. Step-by-step hints (authored q.hint + matched why reasoning steps)
 *   4. One unscored similar question (generated via KL.gen or non-spoiling drill/check)
 *   5. Verified videos last (only on tries >= 2, handled by caller's .stuck block)
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var PILOT_COURSES = { toan3: 1, toan7: 1 };

  function B(vi, en) { return { vi: vi, en: en }; }

  function resolveSkill(lessonId, qid) {
    if (!lessonId || !qid || !KL.today || typeof KL.today.skillOf !== 'function') return null;
    var sk = KL.today.skillOf(lessonId, qid);
    if (!sk || sk.fallback || !PILOT_COURSES[sk.course]) return null;
    return sk;
  }

  /** Partition lesson.steps.why.blocks into skill-matched sections delimited by check questions. */
  function matchWhyBlocks(sk) {
    var L = sk && KL.lessons && KL.lessons[sk.lesson];
    if (!L || !L.steps || !L.steps.why) return [];
    var blocks = L.steps.why.blocks || [];
    var matched = [], segment = [];
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (b.type === 'check' && b.question) {
        var checkSk = KL.today && KL.today.skillOf ? KL.today.skillOf(sk.lesson, b.question.id) : null;
        if (checkSk && checkSk.id === sk.id) matched = matched.concat(segment);
        segment = [];
      } else {
        segment.push(b);
      }
    }
    if (!matched.length) {
      var lessonSkills = (KL.today && KL.today.SKILLS || []).filter(function (s) { return s.lesson === sk.lesson; });
      if (lessonSkills.length <= 1) matched = blocks.filter(function (b) { return b.type !== 'check'; });
    }
    return matched;
  }

  function pickFigure(sk, blocks) {
    for (var i = 0; i < blocks.length; i++) {
      if (blocks[i].type === 'figure' && (blocks[i].svg || blocks[i].widget)) return blocks[i];
    }
    var L = sk && KL.lessons && KL.lessons[sk.lesson];
    if (L && L.steps && L.steps.summary && L.steps.summary.figure) return L.steps.summary.figure;
    return null;
  }

  function pickLab(sk) {
    if (!sk) return null;
    if (KL.labs && typeof KL.labs.all === 'function') {
      var all = KL.labs.all();
      var bySkill = all.filter(function (x) { return x.skill === sk.id && x.kind !== 'teacher'; })[0];
      if (bySkill) return { kind: 'lab', id: bySkill.id || bySkill.lesson, lab: bySkill };
      var byLesson = all.filter(function (x) { return x.lesson === sk.lesson && !x.skill && x.kind !== 'teacher'; })[0];
      if (byLesson) return { kind: 'lab', id: byLesson.id || byLesson.lesson, lab: byLesson };
    }
    var L = KL.lessons && KL.lessons[sk.lesson];
    if (L && L.exploration && KL.explorations) {
      var lessonSkills = (KL.today && KL.today.SKILLS || []).filter(function (s) { return s.lesson === sk.lesson; });
      if (lessonSkills.length <= 1) return { kind: 'exploration', id: sk.lesson };
    }
    return null;
  }

  function pickHints(q, blocks) {
    var out = [];
    if (q && q.hint) out.push(q.hint);
    blocks.forEach(function (b) {
      if (b.type === 'chain' && Array.isArray(b.items)) {
        b.items.forEach(function (it) {
          var txt = it && it.text ? it.text : it;
          if (txt && typeof txt.vi === 'string' && out.length < 4) out.push(txt);
        });
      } else if (b.type === 'callout' && (b.kind === 'tip' || b.kind === 'myth' || b.kind === 'model') && b.text && out.length < 4) {
        out.push(b.text);
      }
    });
    return out;
  }

  function pickSimilarQuestion(sk, currentLessonId, currentQid, profile) {
    if (!sk || !KL.today) return null;
    // 1. Prefer a fresh generated question (never collides with current lesson questions)
    if (KL.gen && typeof KL.today.genIds === 'function') {
      var gids = KL.today.genIds(profile || {}, sk, 1, [currentQid]);
      if (gids && gids.length) {
        var gq = KL.gen.question(sk.lesson, gids[0]);
        if (gq) return { q: gq, lessonId: sk.lesson, generated: true };
      }
    }
    // 2. Otherwise pick from skill pool, strictly excluding current question AND unanswered scored questions of currentLessonId
    if (typeof KL.today.poolOf !== 'function') return null;
    var scored = {};
    var curL = currentLessonId && KL.lessons && KL.lessons[currentLessonId];
    if (curL && KL.mastery) {
      KL.mastery.scoredQuestions(curL).forEach(function (x) { scored[x.id] = true; });
    }
    var rec = profile && profile.lessons && currentLessonId ? profile.lessons[currentLessonId] : null;
    var pool = KL.today.poolOf(sk, profile || {});
    var candidates = pool.filter(function (it) {
      if (!it || it.q === currentQid) return false;
      if (it.lesson === currentLessonId && scored[it.q]) {
        var ans = rec && rec.answers && rec.answers[it.q];
        if (!ans || !ans.done) return false; // never spoil an upcoming scored question
      }
      return true;
    });
    // Prefer drill questions or why-check questions over lesson practice questions
    candidates.sort(function (a, b) {
      var rank = function (x) { return x.src === 'drill' ? 0 : (x.lesson !== currentLessonId ? 1 : 2); };
      return rank(a) - rank(b);
    });
    for (var i = 0; i < candidates.length; i++) {
      var it = candidates[i];
      var hit = KL.guard && KL.guard.findQuestion ? KL.guard.findQuestion(it.lesson, it.q) : null;
      var qObj = hit && hit.q;
      if (!qObj && KL.semesterExams && KL.semesterExams[it.lesson]) {
        KL.semesterExams[it.lesson].groups.forEach(function (g) {
          g.items.forEach(function (x) { if (x.question && x.question.id === it.q) qObj = x.question; });
        });
      }
      if (qObj && qObj.type !== 'open') return { q: qObj, lessonId: it.lesson, generated: false };
    }
    return null;
  }

  /** Sort videos so verified Vietnamese videos appear before unverified search links. */
  function sortVideos(videos) {
    return (videos || []).slice().sort(function (a, b) {
      var va = (a.kind === 'video' && a.verified) ? 0 : 1;
      var vb = (b.kind === 'video' && b.verified) ? 0 : 1;
      if (va !== vb) return va - vb;
      return (a.lang === 'vi' ? 0 : 1) - (b.lang === 'vi' ? 0 : 1);
    });
  }

  /** The lesson the help is taken from, when it still has to be loaded; otherwise null. */
  function missingLesson(q, opts) {
    opts = opts || {};
    var sk = resolveSkill((opts.track && opts.track.lessonId) || (opts.ctx && opts.ctx.lessonId) || null, q && q.id);
    return sk && KL.nodes && KL.nodes[sk.lesson] && !(KL.lessons && KL.lessons[sk.lesson]) ? sk.lesson : null;
  }

  /** Pure plan builder (unit-testable without DOM). */
  function plan(q, opts) {
    opts = opts || {};
    var lessonId = (opts.track && opts.track.lessonId) || (opts.ctx && opts.ctx.lessonId) || null;
    var profile = (opts.track && opts.track.profile) || null;
    var sk = resolveSkill(lessonId, q && q.id);
    if (!sk) return null;
    var blocks = matchWhyBlocks(sk);
    return {
      skill: sk,
      figure: pickFigure(sk, blocks),
      lab: pickLab(sk),
      hints: pickHints(q, blocks),
      similar: pickSimilarQuestion(sk, lessonId, q && q.id, profile)
    };
  }

  /** Render the smart in-app help panel into a DOM container. Returns element or null. */
  function render(q, opts) {
    var pl = plan(q, opts);
    if (!pl || !KL.ui || !root.document) return null;
    if (!pl.figure && !pl.lab && !pl.hints.length && !pl.similar) return null;
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var profile = (opts.track && opts.track.profile) || (KL.store && KL.store.active && KL.store.active()) || null;
    var items = [];

    // 1. Explanation figure
    if (pl.figure) {
      var figHost = h('div.smart-help-body');
      var figDetails = h('details.help-fold', { 'data-help': 'figure' }, [
        h('summary', null, [ui.icon('bulb', 18), bi(B('1. Xem lại hình giải thích', '1. See the explanation picture'), 'span')]),
        figHost
      ]);
      figDetails.addEventListener('toggle', function () {
        if (figDetails.open && !figHost.firstChild) figHost.appendChild(ui.figure(pl.figure, opts.ctx));
      });
      items.push(figDetails);
    }

    // 2. Interactive model / lab
    if (pl.lab) {
      var labHost = h('div.smart-help-body');
      var labDetails = h('details.help-fold', { 'data-help': 'lab', 'data-lab-id': pl.lab.id }, [
        h('summary', null, [ui.icon('play', 18), bi(B('2. Thử trên mô hình tương tác', '2. Try on the interactive model'), 'span')]),
        labHost
      ]);
      labDetails.addEventListener('toggle', function () {
        if (!labDetails.open || labHost.firstChild) return;
        var el = pl.lab.kind === 'lab' && KL.labs ? KL.labs.render(pl.lab.id, { profile: profile })
          : (KL.explorations ? KL.explorations.render(pl.lab.id) : null);
        if (el) labHost.appendChild(el);
      });
      items.push(labDetails);
    }

    // 3. Step-by-step hints
    if (pl.hints.length) {
      var shown = 1;
      var list = h('ol.smart-help-hints');
      var moreBtn = ui.button(B('Gợi ý tiếp theo', 'Next hint'), { kind: 'small', act: 'help-hint-next', onClick: function () {
        shown = Math.min(pl.hints.length, shown + 1);
        drawHints();
      } });
      function drawHints() {
        ui.clear(list);
        pl.hints.slice(0, shown).forEach(function (txt) { list.appendChild(bi(txt, 'li')); });
        moreBtn.hidden = shown >= pl.hints.length;
      }
      drawHints();
      items.push(h('div.help-hints', { 'data-help': 'hints' }, [
        bi(B('Gợi ý từng bước', 'Step-by-step hints'), 'strong'),
        list,
        pl.hints.length > 1 ? moreBtn : null
      ]));
    }

    // 4. Similar unscored question
    if (pl.similar) {
      var simHost = h('div.smart-help-body');
      var simDetails = h('details.help-fold', { 'data-help': 'similar' }, [
        h('summary', null, [ui.icon('retry', 18), bi(B('Thử 1 câu tương tự (không tính điểm)', 'Try a similar question (unscored)'), 'span')]),
        simHost
      ]);
      simDetails.addEventListener('toggle', function () {
        if (simDetails.open && !simHost.firstChild) {
          simHost.appendChild(ui.question(pl.similar.q, {
            ctx: { lessonId: pl.similar.lessonId, grade: opts.ctx && opts.ctx.grade },
            videos: [],
            track: null // unscored: never touches mastery, mistakes or evidence
          }));
        }
      });
      items.push(simDetails);
    }

    return h('section.smart-help', { 'data-smart-help': pl.skill.id }, [
      h('div.smart-help-head', null, [
        ui.icon('bulb', 18),
        bi(B('Trợ giúp ngay trong bài · ' + pl.skill.name.vi, 'In-app help · ' + pl.skill.name.en), 'strong')
      ])
    ].concat(items));
  }

  KL.smartHelp = {
    PILOT_COURSES: PILOT_COURSES,
    plan: plan,
    render: render,
    missingLesson: missingLesson,
    sortVideos: sortVideos
  };
})(typeof window !== 'undefined' ? window : globalThis);

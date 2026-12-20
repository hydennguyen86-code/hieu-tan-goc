/* [Fable] Mastery + unlocking rules (SPEC.md section 6).
 *   score   = scored questions (practice + apply) answered right on the FIRST try / all scored questions
 *   passed  = all 7 steps done AND best score >= PASS            -> unlocks lessons that depend on it
 *   mastered= passed AND every review card of the lesson is long-term in FSRS (stability >= 7 days)
 *   unlocked= every prerequisite passed, OR parent unlocked the lesson, OR profile.unlockAll
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var PASS = 0.7;

  function scoredQuestions(lesson) {
    var s = lesson.steps || {};
    return ((s.practice && s.practice.questions) || []).concat((s.apply && s.apply.questions) || []);
  }

  var mastery = {
    PASS: PASS,
    scoredQuestions: scoredQuestions,

    computeScore: function (lesson, rec) {
      var qs = scoredQuestions(lesson), correct = 0;
      qs.forEach(function (q) { var a = rec.answers[q.id]; if (a && a.first === true) correct++; });
      return { correct: correct, total: qs.length, ratio: qs.length ? correct / qs.length : 1 };
    },

    isPassed: function (profile, lessonId) {
      var rec = profile.lessons[lessonId];
      return !!(rec && rec.passed);
    },
    missingPrereqs: function (profile, lessonId) {
      var n = KL.nodes[lessonId];
      if (!n) return [];
      return n.prerequisites.filter(function (p) { return KL.nodes[p] && !mastery.isPassed(profile, p); });
    },
    isUnlocked: function (profile, lessonId) {
      if (profile.unlockAll) return true;
      var rec = profile.lessons[lessonId];
      if (rec && rec.parentUnlocked) return true;
      return mastery.missingPrereqs(profile, lessonId).length === 0;
    },

    /** 'soon' | 'locked' | 'available' | 'started' | 'needs-work' | 'passed' | 'mastered' */
    state: function (profile, lessonId) {
      var lesson = KL.lessons[lessonId], meta = KL.lessonMeta && KL.lessonMeta[lessonId], rec = profile.lessons[lessonId];
      if (!lesson && !meta) return 'soon';
      if (rec && rec.passed) {
        var cardIds = lesson ? ((lesson.steps.review && lesson.steps.review.cards) || []).map(function (c) { return c.id; }) : ((meta && meta.cardIds) || []);
        var all = cardIds.length > 0 && cardIds.every(function (cid) {
          return KL.srs.isLongTerm(profile.cards[KL.srs.gid(lessonId, cid)]);
        });
        return all ? 'mastered' : 'passed';
      }
      if (!mastery.isUnlocked(profile, lessonId)) return 'locked';
      if (rec && rec.status === 'done') return 'needs-work';
      if (rec && rec.status === 'started') return 'started';
      return 'available';
    },

    start: function (profile, lessonId) {
      var rec = KL.store.lessonRec(profile, lessonId);
      if (rec.status === 'new') { rec.status = 'started'; rec.startedAt = KL.now().toISOString(); }
      rec.updatedAt = KL.now().toISOString();
      return rec;
    },

    stepDone: function (profile, lessonId, step) {
      var rec = mastery.start(profile, lessonId);
      if (rec.stepsDone.indexOf(step) < 0) {
        rec.stepsDone.push(step);
        KL.store.logEvent(profile, 'step', { lesson: lessonId, step: step });
      }
      return rec;
    },
    isStepDone: function (profile, lessonId, step) {
      var rec = profile.lessons[lessonId];
      return !!rec && rec.stepsDone.indexOf(step) >= 0;
    },
    /** Index of the first step not yet done (0..7; 7 means everything is done). */
    firstOpenStep: function (profile, lessonId) {
      var rec = profile.lessons[lessonId];
      for (var i = 0; i < KL.STEPS.length; i++) {
        if (!rec || rec.stepsDone.indexOf(KL.STEPS[i]) < 0) return i;
      }
      return KL.STEPS.length;
    },

    /** Record an answer. Only the first call per question fixes `first`; later calls only update tries/done. */
    /** Latest answers written (or said) in the child's own words: type 'open' questions, newest first. [{ lesson, q, open }] */
    openAnswers: function (profile, max) {
      var out = [];
      Object.keys(profile.lessons || {}).forEach(function (lid) {
        var ans = (profile.lessons[lid] && profile.lessons[lid].answers) || {};
        Object.keys(ans).forEach(function (qid) {
          var a = ans[qid]; if (!a || !a.open) return;
          var hit = KL.guard.findQuestion(lid, qid);
          if (hit && hit.q && hit.q.type === 'open') {
            out.push({ lesson: lid, q: hit.q, open: a.open });
          } else if (!KL.lessons[lid] && KL.lessonMeta && KL.lessonMeta[lid] && KL.lessonMeta[lid].openIds && KL.lessonMeta[lid].openIds.indexOf(qid) >= 0) {
            out.push({ lesson: lid, q: { id: qid, type: 'open' }, open: a.open });
          }
        });
      });
      out.sort(function (a, b) { return String(b.open.at || '').localeCompare(String(a.open.at || '')); });
      return out.slice(0, max || 5);
    },

    recordAnswer: function (profile, lessonId, bucket, qid, result) {
      var rec = mastery.start(profile, lessonId);
      var map = bucket === 'checks' ? rec.checks : rec.answers;
      var a = map[qid];
      if (!a) {
        a = map[qid] = { first: !!result.first, tries: 0, done: false, at: KL.now().toISOString() };
        if (bucket !== 'checks') { if (!rec.history) rec.history = {}; rec.history[qid] = { first: a.first, at: a.at }; }   // kept across "redo" for the radar
      }
      a.tries = result.tries;
      if (result.done) a.done = true;
      if (result.open) a.open = { text: String(result.open.text || '').slice(0, 600), said: !!result.open.said, got: result.open.got | 0, n: result.open.n | 0, ticks: Array.isArray(result.open.ticks) ? result.open.ticks.map(Boolean) : null, at: KL.now().toISOString() };
      return a;
    },

    /** Call after the last step. Returns { score, passed, wasPassed, newlyUnlocked: [ids] }. */
    finish: function (profile, lessonId) {
      var lesson = KL.lessons[lessonId], rec = mastery.start(profile, lessonId);
      var before = KL.nodeOrder.filter(function (id) { return mastery.isUnlocked(profile, id); });
      var score = mastery.computeScore(lesson, rec);
      var allSteps = KL.STEPS.every(function (s) { return rec.stepsDone.indexOf(s) >= 0; });
      var wasPassed = rec.passed;
      rec.score = score.ratio;
      rec.best = rec.best == null ? score.ratio : Math.max(rec.best, score.ratio);
      if (allSteps) {
        if (rec.status !== 'done') { rec.completedAt = KL.now().toISOString(); KL.store.logEvent(profile, 'lesson', { lesson: lessonId }); }
        rec.status = 'done';
        if (rec.best >= PASS) rec.passed = true;
      }
      rec.updatedAt = KL.now().toISOString();
      var newly = KL.nodeOrder.filter(function (id) {
        return before.indexOf(id) < 0 && mastery.isUnlocked(profile, id) && KL.nodes[id].grade === KL.nodes[lessonId].grade;
      });
      return { score: score, passed: rec.passed, wasPassed: wasPassed, newlyUnlocked: newly };
    },

    /** Clear scored answers so the child can redo practice + apply (best score and cards are kept). */
    redoQuestions: function (profile, lessonId) {
      var rec = KL.store.lessonRec(profile, lessonId);
      rec.answers = {};
      rec.runs++;
      rec.stepsDone = rec.stepsDone.filter(function (s) { return s !== 'practice' && s !== 'apply'; });
      return rec;
    },

    /** Lesson to suggest on the home page, or null. */
    recommended: function (profile) {
      var ids = KL.graph.forGrade(profile.grade);
      var by = function (st) { return ids.filter(function (id) { return mastery.state(profile, id) === st; })[0]; };
      return by('started') || by('needs-work') || by('available') || null;
    },

    cardStats: function (profile, lessonId) {
      var recs = KL.srs.lessonCards(profile, lessonId);
      return { total: recs.length, longTerm: recs.filter(KL.srs.isLongTerm).length,
        due: recs.filter(function (r) { return r.seen > 0 && KL.srs.isDue(r); }).length };
    }
  };

  KL.mastery = mastery;
})(typeof window !== 'undefined' ? window : globalThis);

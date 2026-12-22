/* [Fable] Anti-guessing guard, mistake log and the six-skill radar (SPEC.md sections 12-14).
 * Pure logic, no DOM: unit-tested in tests/guard.test.js. Works fully offline.
 *
 *   profile.guard    = { answers, fast, wrong, gatePass, gateFail, ack, fixed, confLeft, fastStreak }
 *   profile.mistakes = [ { t, lesson, step, q, opt, type, fast, fixed, gate, variant? } ]   (capped; variant = index into q.variants + 1 when the retry wording was on screen)
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var MAX_MISTAKES = 800;

  var config = {
    timeScale: typeof root.__KL_TIME_SCALE === 'number' ? root.__KL_TIME_SCALE : 1, // e2e shrinks waits, logic stays
    readMsPerChar: 38, readMin: 2500, readMax: 9000,       // minimum time to read an analysis
    fastMsPerChar: 13, fastMin: 1200, fastMax: 6000,       // answering faster than this = did not read the question
    confidenceAfter: 2,                                    // fast guesses in a row before the "how sure are you?" tier
    confidenceFor: 3,                                      // ...which then stays on for this many answers
    minSamples: 5, halfLifeDays: 30                        // radar
  };

  var SKILLS = [
    { id: 'concept', vi: 'Hiểu khái niệm', en: 'Core ideas' },
    { id: 'reason',  vi: 'Giải thích vì sao', en: 'Explaining why' },
    { id: 'apply',   vi: 'Vận dụng thực tế', en: 'Real-life use' },
    { id: 'visual',  vi: 'Đọc hình, đồ thị', en: 'Reading pictures & graphs' },
    { id: 'compute', vi: 'Tính toán, đơn vị', en: 'Numbers & units' },
    { id: 'care',    vi: 'Cẩn thận, tự sửa lỗi', en: 'Care & self-correction' }
  ];

  function len(bi) { return bi ? String(bi.vi || '').length : 0; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function iso() { return KL.now().toISOString(); }

  function stats(profile) {
    var g = profile.guard || (profile.guard = {});
    ['answers', 'fast', 'wrong', 'gatePass', 'gateFail', 'ack', 'fixed', 'confLeft', 'fastStreak'].forEach(function (k) { if (typeof g[k] !== 'number') g[k] = 0; });
    if (!Array.isArray(profile.mistakes)) profile.mistakes = [];
    return g;
  }

  var guard = {
    config: config, SKILLS: SKILLS,
    stats: stats,

    /** ms a child must spend on an analysis before the gate opens. */
    readTime: function (bi) { return Math.round(clamp(len(bi) * config.readMsPerChar, config.readMin, config.readMax) * config.timeScale); },

    /** ms below which a first answer counts as a blind click (prompt + options cannot be read that fast). */
    fastThreshold: function (q) {
      var chars = len(q.prompt);
      (q.options || []).forEach(function (o) { chars += len(o.text); });
      return Math.round(clamp(chars * config.fastMsPerChar, config.fastMin, config.fastMax) * config.timeScale);
    },

    /** Grades 1–2 hear the question instead of reading it: only the fixed minimum counts as a blind click. */
    fastThresholdEarly: function () { return Math.round(config.fastMin * config.timeScale); },

    /** Gate for a wrong mcq choice: "why was YOUR choice wrong?" Built from the feedback the lesson already has.
     *  Authors may override per option with option.gate = { prompt: Bi, options: [{ text: Bi, correct? }] }.
     *  The correct option's feedback is never used (it would give the answer away). */
    buildGate: function (q, chosen, rng) {
      var opt = q.options[chosen];
      if (opt.gate && Array.isArray(opt.gate.options)) return { prompt: opt.gate.prompt, options: KL.util.shuffle(opt.gate.options, rng), authored: true };
      var options = [{ text: opt.feedback, correct: true }];
      q.options.forEach(function (o, i) { if (i !== chosen && !o.correct && options.length < 3) options.push({ text: o.feedback, correct: false }); });
      if (options.length < 2) options.push({ text: { vi: 'Lựa chọn này không sai, chỉ là máy chấm nhầm.', en: 'This choice is not wrong; the app just marked it badly.' }, correct: false });
      return { prompt: { vi: 'Phần phân tích vừa rồi nói lựa chọn của con chưa đúng vì lí do nào?', en: 'According to the analysis you just read, why was your choice not right?' },
        options: KL.util.shuffle(options, rng), authored: false };
    },

    /* ----- counters ----- */
    noteAnswer: function (profile, correct) {
      var g = stats(profile);
      g.answers++; g.fastStreak = 0;
      if (!correct) g.wrong++;
      if (g.confLeft > 0) g.confLeft--;
    },
    noteFast: function (profile) {
      var g = stats(profile);
      g.fast++; g.fastStreak++;
      if (g.fastStreak >= config.confidenceAfter) { g.confLeft = config.confidenceFor; g.fastStreak = 0; }
    },
    noteGate: function (profile, passed) { var g = stats(profile); if (passed) g.gatePass++; else g.gateFail++; },
    noteAck: function (profile) { stats(profile).ack++; },
    needConfidence: function (profile) { return stats(profile).confLeft > 0; },

    /* ----- pending locks: a wrong answer stays locked across reloads and navigation until the gate is passed ----- */
    pendingKey: function (mode, lessonId, qid) { return (mode || 'L') + ':' + lessonId + ':' + qid; },
    getPending: function (profile, key) { return (profile.pending && profile.pending[key]) || null; },
    setPending: function (profile, key, value) { if (!profile.pending || typeof profile.pending !== 'object') profile.pending = {}; profile.pending[key] = value; },
    clearPending: function (profile, key) { if (profile.pending) delete profile.pending[key]; },

    /* ----- mistake log ----- */
    /** entry: { lesson, step, q, opt (index|null), type, fast? } */
    logMistake: function (profile, entry) {
      stats(profile);
      var e = { t: iso(), lesson: entry.lesson, step: entry.step, q: entry.q, opt: entry.opt == null ? null : entry.opt,
        type: entry.type || 'mcq', fast: !!entry.fast, fixed: false, gate: null };
      if (entry.variant > 0) e.variant = entry.variant;   // the option index belongs to that wording (q.variants[variant - 1])
      profile.mistakes.push(e);
      if (profile.mistakes.length > MAX_MISTAKES) profile.mistakes.splice(0, profile.mistakes.length - MAX_MISTAKES);
      return e;
    },
    /** A question answered right on the first try in a drill (or a card remembered) repairs its earlier mistakes. */
    markFixed: function (profile, lessonId, qid) {
      var g = stats(profile), n = 0;
      profile.mistakes.forEach(function (m) { if (m.lesson === lessonId && m.q === qid && !m.fixed && !m.fast) { m.fixed = true; m.fixedAt = iso(); n++; } });
      if (n) g.fixed++;
      return n;
    },

    /** Right after one or more misses (after reading the analysis): the open mistakes of this question turn "understood"
     *  (yellow). They stop counting as red, and come back in the drill from the next day; a right first try then fixes them. */
    markUnderstood: function (profile, lessonId, qid) {
      stats(profile);
      var n = 0, now = iso();
      profile.mistakes.forEach(function (m) { if (m.lesson === lessonId && m.q === qid && !m.fixed && !m.fast && !m.understood) { m.understood = true; m.understoodAt = now; n++; } });
      return n;
    },
    /** One call for every question view: right on the first try repairs, right after misses makes it "understood". */
    noteResult: function (profile, lessonId, qid, r) {
      if (!r || !r.done) return 0;
      return r.first ? guard.markFixed(profile, lessonId, qid) : guard.markUnderstood(profile, lessonId, qid);
    },

    /** Find a question (or card) by id anywhere in a lesson. Returns { q, step } or null. */
    findQuestion: function (lessonId, qid) {
      if (KL.gen && KL.gen.isId(qid)) { var g = KL.gen.question(lessonId, qid); return g ? { q: g, step: 'practice' } : null; }   // 'gen.<template>.<seed>' (js/gen.js)
      var l = KL.lessons[lessonId];
      if (!l) return KL.mockExams && KL.mockExams.findQuestion ? KL.mockExams.findQuestion(lessonId, qid) : null;   // 'exam:<id>' questions
      var s = l.steps, hit = null;
      (s.why.blocks || []).forEach(function (b) { if (b.type === 'check' && b.question.id === qid) hit = { q: b.question, step: 'why' }; });
      (s.practice.questions || []).forEach(function (q) { if (q.id === qid) hit = { q: q, step: 'practice' }; });
      (s.apply.questions || []).forEach(function (q) { if (q.id === qid) hit = { q: q, step: 'apply' }; });
      // a question wins over a review card with the same id (several lessons reuse an id for both); the card only when no question has it
      if (!hit) (s.review.cards || []).forEach(function (c) { if (c.id === qid) hit = { card: c, step: 'review' }; });
      return hit;
    },

    /** Does this question (or card) still exist? Same answer whether the lesson is loaded or not: an unloaded lesson is looked up
     *  in lessons/meta.js. Use this for counts and filters; findQuestion() needs the lesson itself. */
    hasQuestion: function (lessonId, qid, onlyQuestions) {
      var hit = guard.findQuestion(lessonId, qid);
      if (hit) return onlyQuestions ? !!hit.q : true;
      var meta = !KL.lessons[lessonId] && KL.lessonMeta && KL.lessonMeta[lessonId];
      if (!meta) return false;
      if (meta.qSkills && Object.prototype.hasOwnProperty.call(meta.qSkills, qid)) return true;
      return !onlyQuestions && (meta.cardIds || []).indexOf(qid) >= 0;
    },

    /** The option a key of groups().opts names: '2' = q.options[2], '1:2' = q.variants[0].options[2] (picked on the retry wording). */
    optionOf: function (q, key) {
      if (!q || !q.options) return null;
      var k = String(key), c = k.indexOf(':'), v = c < 0 ? 0 : +k.slice(0, c), i = +k.slice(c + 1);
      var opts = v ? (q.variants && q.variants[v - 1] && q.variants[v - 1].options) : q.options;
      return (opts && opts[i]) || null;
    },
    /** Mistakes grouped per question, most pressing first (frequency x recency, unfixed first). */
    groups: function (profile, now) {
      stats(profile);
      now = now ? new Date(now) : KL.now();
      var map = {};
      profile.mistakes.forEach(function (m) {
        if (!guard.hasQuestion(m.lesson, m.q)) return; // content removed
        var k = m.lesson + ':' + m.q;
        var g = map[k] || (map[k] = { lesson: m.lesson, q: m.q, step: m.step, count: 0, open: 0, fast: 0, last: m.t, opts: {}, weight: 0, red: 0, understoodAt: null });
        if (m.fast) { g.fast++; return; }
        g.count++;
        if (!m.fixed) { g.open++; if (m.understood) { if (!g.understoodAt || m.understoodAt > g.understoodAt) g.understoodAt = m.understoodAt; } else g.red++; }
        if (m.opt != null) { var ok = m.variant ? m.variant + ':' + m.opt : String(m.opt); g.opts[ok] = (g.opts[ok] || 0) + 1; }
        if (m.t > g.last) g.last = m.t;
        var age = Math.max(0, (now - new Date(m.t)) / 864e5);
        g.weight += (m.fixed ? 0.25 : 1) * Math.pow(0.5, age / 14);
      });
      var today = KL.util.dayKey(now);
      Object.keys(map).forEach(function (k) {   // state: 'red' (not fixed), 'yellow' (understood, wait), 'due' (understood on an earlier day: ask again), 'fixed'
        var g = map[k];
        g.state = !g.open ? 'fixed' : g.red ? 'red' : KL.util.dayKey(new Date(g.understoodAt)) < today ? 'due' : 'yellow';
      });
      return Object.keys(map).map(function (k) { return map[k]; }).filter(function (g) { return g.count > 0; })
        .sort(function (a, b) { return b.weight - a.weight || (a.last < b.last ? 1 : -1); });
    },
    /** A group the child should work on now: red, or understood on an earlier day (the menu badge counts these). */
    isTodo: function (g) { return g.state === 'red' || g.state === 'due'; },
    /** Same, rolled up per lesson: [{ lesson, count, open, items:[groups] }]. */
    byLesson: function (profile, now) {
      var out = {}, order = [];
      guard.groups(profile, now).forEach(function (g) {
        if (!out[g.lesson]) { out[g.lesson] = { lesson: g.lesson, count: 0, open: 0, weight: 0, items: [], todo: 0 }; order.push(g.lesson); }
        var L = out[g.lesson]; L.count += g.count; L.open += g.open; L.weight += g.weight; L.items.push(g);
        if (guard.isTodo(g)) L.todo++;
      });
      return order.map(function (id) { return out[id]; }).sort(function (a, b) { return b.weight - a.weight; });
    },

    /** Honest-effort indicators for the parent page. Rates are null until there is something to divide by. */
    summary: function (profile) {
      var g = stats(profile);
      var attempts = g.answers + g.fast, gates = g.gatePass + g.gateFail;
      var real = profile.mistakes.filter(function (m) { return !m.fast; });
      return { answers: g.answers, fast: g.fast, wrong: g.wrong,
        fastRate: attempts >= 5 ? g.fast / attempts : null,
        gateRate: gates >= 3 ? g.gatePass / gates : null,
        fixedRate: real.length >= 3 ? real.filter(function (m) { return m.fixed; }).length / real.length : null };
    },

    /* ----- six skills ----- */
    /** Skills a question trains. Authors may set q.skills = ['visual', 'reason']; otherwise derived from kind/type/figure/step. */
    skillsOf: function (q, step) {
      if (Array.isArray(q.skills) && q.skills.length) return q.skills.slice(0, 2);
      var out = [];
      var byKind = { explain: 'reason', 'find-error': 'reason', 'what-if': 'reason', 'real-world': 'apply', connect: 'concept', predict: 'concept', compute: 'compute' };
      if (q.figure) out.push('visual');
      if (q.type === 'numeric' && out.indexOf('compute') < 0) out.push('compute');
      var k = byKind[q.kind] || (step === 'apply' ? 'apply' : 'concept');
      if (out.indexOf(k) < 0) out.push(k);
      if (step === 'apply' && out.length < 2 && out.indexOf('apply') < 0) out.push('apply');
      return out.slice(0, 2);
    },

    /** { concept: { score: 0..1 | null, n }, ... }. First-try results weighted by recency; null below minSamples.
     *  "care" comes from behaviour: not blind-clicking, passing the understanding gate, repairing old mistakes. */
    radar: function (profile, now) {
      stats(profile);
      now = now ? new Date(now) : KL.now();
      var acc = {};
      SKILLS.forEach(function (s) { acc[s.id] = { w: 0, ok: 0, n: 0 }; });
      Object.keys(profile.lessons).forEach(function (lid) {
        var lesson = KL.lessons[lid], meta = KL.lessonMeta && KL.lessonMeta[lid], rec = profile.lessons[lid];
        if (!lesson && !(meta && meta.qSkills)) return;
        var hist = {}; Object.keys(rec.answers || {}).forEach(function (k) { hist[k] = rec.answers[k]; }); Object.keys(rec.history || {}).forEach(function (k) { hist[k] = rec.history[k]; });
        [rec.checks || {}, hist].forEach(function (map) {
          Object.keys(map).forEach(function (qid) {
            var a = map[qid];
            if (!a || typeof a.first !== 'boolean') return;
            var sks = null;
            if (lesson) {
              var hit = guard.findQuestion(lid, qid);
              if (hit && hit.q) sks = guard.skillsOf(hit.q, hit.step);
            } else if (meta && meta.qSkills && meta.qSkills[qid]) {
              sks = meta.qSkills[qid];
            }
            if (!sks || !sks.length) return;
            var age = a.at ? Math.max(0, (now - new Date(a.at)) / 864e5) : 0;
            var w = Math.pow(0.5, age / config.halfLifeDays);
            sks.forEach(function (sk) { acc[sk].w += w; acc[sk].n++; if (a.first) acc[sk].ok += w; });
          });
        });
      });
      var out = {};
      SKILLS.forEach(function (s) {
        var a = acc[s.id];
        out[s.id] = { n: a.n, score: a.n >= config.minSamples ? a.ok / a.w : null };
      });
      var sm = guard.summary(profile), parts = [];
      if (sm.fastRate != null) parts.push(1 - Math.min(1, sm.fastRate * 3));   // 33% blind clicks -> 0
      if (sm.gateRate != null) parts.push(sm.gateRate);
      if (sm.fixedRate != null) parts.push(0.5 + 0.5 * sm.fixedRate);
      var g = profile.guard, n = g.answers + g.fast;
      out.care = { n: n, score: n >= config.minSamples && parts.length ? parts.reduce(function (x, y) { return x + y; }, 0) / parts.length : null };
      return out;
    },
    /** Weakest axis that has data, or null. */
    weakest: function (radar) {
      var worst = null;
      var have = 0;
      SKILLS.forEach(function (s) { var r = radar[s.id]; if (r.score != null) { have++; if (worst === null || r.score < radar[worst].score) worst = s.id; } });
      return have >= 2 && radar[worst].score < 0.7 ? worst : null;   // a tip needs something to compare with, and a real weakness
    }
  };

  KL.guard = guard;
})(typeof window !== 'undefined' ? window : globalThis);

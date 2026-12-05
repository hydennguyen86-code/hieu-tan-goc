/* [Fable] Badges and the fair weekly sibling contest (SPEC.md sections 17-18). Pure logic, no DOM.
 * Everything rewards effort and understanding (days studied, lessons made solid, reviews done, mistakes repaired,
 * analyses understood) and never raw question counts, so a grade-3 and a grade-7 learner compete on equal terms.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function weekStart(date) { var d = new Date(date); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; }   // Monday
  function weekKey(date) { return KL.util.dayKey(weekStart(date)); }
  function inWeek(iso, ws) { if (!iso) return false; var t = new Date(iso).getTime(); return t >= ws.getTime() && t < ws.getTime() + 7 * 864e5; }
  function streak(profile, now) {
    var n = 0, d = new Date(now);
    if (!active(profile, d)) d.setDate(d.getDate() - 1);            // today not studied yet does not break the streak
    while (active(profile, d)) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function active(profile, d) { var r = profile.days[KL.util.dayKey(d)]; return !!r && (r.reviews + r.steps + r.lessons) > 0; }
  function passedIds(profile) { return KL.graph.forGrade(profile.grade).filter(function (id) { return KL.mastery.isPassed(profile, id); }); }

  /* ---------- badges ---------- */
  var BADGES = [
    { id: 'first-solid', icon: 'star', vi: 'Viên gạch đầu tiên', en: 'First brick', dvi: 'Học vững bài đầu tiên.', den: 'Get solid on your first lesson.', need: 1, have: function (p) { return passedIds(p).length; } },
    { id: 'three-solid', icon: 'star', vi: 'Ba bài vững', en: 'Three solid', dvi: 'Học vững 3 bài.', den: 'Get solid on 3 lessons.', need: 3, have: function (p) { return passedIds(p).length; } },
    { id: 'chapter', icon: 'map', vi: 'Trọn một môn', en: 'A whole subject', dvi: 'Học vững mọi bài của một môn.', den: 'Get solid on every lesson of one subject.', need: 1, have: function (p) {
      var ids = KL.graph.forGrade(p.grade), by = {};
      ids.forEach(function (id) { var s = KL.nodes[id].subject; by[s] = by[s] || { n: 0, ok: 0 }; by[s].n++; if (KL.mastery.isPassed(p, id)) by[s].ok++; });
      return Object.keys(by).some(function (s) { return by[s].n > 0 && by[s].ok === by[s].n; }) ? 1 : 0; } },
    { id: 'streak-3', icon: 'clock', vi: 'Ba ngày liền', en: 'Three days running', dvi: 'Học 3 ngày liên tiếp.', den: 'Study 3 days in a row.', need: 3, have: function (p, now) { return streak(p, now); } },
    { id: 'streak-7', icon: 'clock', vi: 'Một tuần bền bỉ', en: 'A steady week', dvi: 'Học 7 ngày liên tiếp.', den: 'Study 7 days in a row.', need: 7, have: function (p, now) { return streak(p, now); } },
    { id: 'reviewer', icon: 'cards', vi: 'Người giữ lửa', en: 'Keeper of the flame', dvi: 'Ôn thẻ vào 5 ngày khác nhau.', den: 'Review cards on 5 different days.', need: 5, have: function (p) { return Object.keys(p.days).filter(function (k) { return p.days[k].reviews > 0; }).length; } },
    { id: 'long-memory', icon: 'check', vi: 'Nhớ lâu', en: 'Long memory', dvi: 'Đưa một bài lên mức "Nhớ lâu".', den: 'Take one lesson to "Mastered".', need: 1, have: function (p) { return KL.graph.forGrade(p.grade).filter(function (id) { return KL.mastery.state(p, id) === 'mastered'; }).length; } },
    { id: 'fixer-1', icon: 'bulb', vi: 'Sửa được lỗi', en: 'Mistake fixed', dvi: 'Sửa đúng một câu từng làm sai.', den: 'Fix a question you once got wrong.', need: 1, have: function (p) { return KL.guard.stats(p).fixed; } },
    { id: 'fixer-5', icon: 'bulb', vi: 'Thợ sửa lỗi', en: 'Mistake mender', dvi: 'Sửa đúng 5 câu từng làm sai.', den: 'Fix 5 questions you once got wrong.', need: 5, have: function (p) { return KL.guard.stats(p).fixed; } },
    { id: 'reader', icon: 'bulb', vi: 'Đọc để hiểu', en: 'Reads to understand', dvi: 'Hiểu phần phân tích ngay lần đầu 10 lần.', den: 'Understand the analysis first time, 10 times.', need: 10, have: function (p) { return KL.guard.stats(p).gatePass; } },
    { id: 'careful', icon: 'check', vi: 'Không đoán mò', en: 'No guessing', dvi: 'Trả lời 30 câu mà gần như không bấm bừa.', den: 'Answer 30 questions with almost no blind clicks.', need: 30, have: function (p) { var g = KL.guard.stats(p); return g.fast <= g.answers * 0.05 ? g.answers : Math.min(g.answers, 29); } },
    { id: 'mission', icon: 'home', vi: 'Nhà khoa học tại gia', en: 'Scientist at home', dvi: 'Làm 2 nhiệm vụ "Thử ở nhà".', den: 'Do 2 "Try it at home" missions.', need: 2, have: function (p) { return Object.keys(p.lessons).filter(function (k) { return p.lessons[k].mission; }).length; } }
  ];

  var rewards = {
    BADGES: BADGES, weekStart: weekStart, weekKey: weekKey, streak: streak,

    /** [{ badge, have, need, earned: iso|null }] */
    badges: function (profile, now) {
      now = now ? new Date(now) : KL.now();
      var got = profile.badges || {};
      return BADGES.map(function (b) { return { badge: b, have: Math.min(b.need, b.have(profile, now)), need: b.need, earned: got[b.id] || null }; });
    },
    /** Records newly earned badges; returns them (for the celebration). Badges are never taken away. */
    sync: function (profile, now) {
      now = now ? new Date(now) : KL.now();
      if (!profile.badges || typeof profile.badges !== 'object') profile.badges = {};
      var fresh = [];
      BADGES.forEach(function (b) { if (!profile.badges[b.id] && b.have(profile, now) >= b.need) { profile.badges[b.id] = now.toISOString(); fresh.push(b); } });
      return fresh;
    },

    /* ---------- weekly contest ---------- */
    /** { week, total, parts: { days, solid, reviews, fixed, understood, blind }, challenges: [{ id, have, need, done }] } */
    week: function (profile, now) {
      now = now ? new Date(now) : KL.now();
      var ws = weekStart(now), days = 0, reviews = 0;
      for (var i = 0; i < 7; i++) { var d = new Date(ws); d.setDate(d.getDate() + i); var r = profile.days[KL.util.dayKey(d)]; if (r && (r.reviews + r.steps + r.lessons) > 0) { days++; reviews += r.reviews; } }
      var solid = Object.keys(profile.lessons).filter(function (k) { var x = profile.lessons[k]; return x.passed && inWeek(x.completedAt, ws); }).length;
      var ms = (profile.mistakes || []).filter(function (m) { return inWeek(m.t, ws) || inWeek(m.fixedAt, ws); });
      var fixedQ = {}; ms.forEach(function (m) { if (m.fixed && inWeek(m.fixedAt, ws)) fixedQ[m.lesson + ':' + m.q] = true; });
      var fixed = Object.keys(fixedQ).length;
      var understood = ms.filter(function (m) { return m.gate === 'pass' && inWeek(m.t, ws); }).length;
      var blind = ms.filter(function (m) { return m.fast && inWeek(m.t, ws); }).length;
      var parts = { days: days * 10, solid: solid * 30, reviews: Math.min(40, reviews), fixed: fixed * 8, understood: Math.min(30, understood * 2), blind: -Math.min(30, blind * 2) };
      var challenges = [
        { id: 'days5', vi: 'Học 5 ngày trong tuần', en: 'Study on 5 days this week', have: Math.min(5, days), need: 5 },
        { id: 'fix3', vi: 'Sửa đúng 3 câu từng sai', en: 'Fix 3 questions you got wrong', have: Math.min(3, fixed), need: 3 },
        { id: 'solid1', vi: 'Học vững thêm 1 bài mới', en: 'Get solid on 1 new lesson', have: Math.min(1, solid), need: 1 }
      ];
      var bonus = 0; challenges.forEach(function (c) { c.done = c.have >= c.need; if (c.done) bonus += 20; });
      parts.challenges = bonus;
      var total = Math.max(0, Object.keys(parts).reduce(function (s, k) { return s + parts[k]; }, 0));
      return { week: weekKey(now), total: total, parts: parts, challenges: challenges, raw: { days: days, solid: solid, reviews: reviews, fixed: fixed, understood: understood, blind: blind } };
    },

    /* ---------- achievement code (two computers, no server) ---------- */
    checksum: function (str) { var h = 7; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 46656; return ('00' + h.toString(36)).slice(-3); },
    /** Short text a child copies to the sibling's computer. Carries ONLY this week's contest numbers. */
    /** Any learner id the app makes (p3, p7, u1… from the family server, learner… on one device) can go in a code. */
    codeId: function (id) { return typeof id === 'string' && /^[a-z][a-z0-9]{0,31}$/.test(id); },
    makeCode: function (profile, now) {
      var w = rewards.week(profile, now), r = w.raw;
      var body = [1, profile.id, w.week.replace(/-/g, ''), w.total, r.days, r.solid, r.reviews, r.fixed, r.understood, r.blind, w.challenges.filter(function (c) { return c.done; }).length].join('.');
      return 'KL-' + body + '-' + rewards.checksum(body);
    },
    /** Parse + validate. Returns { profileId, week, total, raw, challengesDone } or throws Error(code). */
    readCode: function (code) {
      var m = /^KL-([0-9a-z.]+)-([0-9a-z]{3})$/.exec(String(code).trim());
      if (!m) throw new Error('format');
      if (rewards.checksum(m[1]) !== m[2]) throw new Error('checksum');
      var f = m[1].split('.');
      if (f.length !== 11 || f[0] !== '1' || !rewards.codeId(f[1]) || !/^\d{8}$/.test(f[2])) throw new Error('format');
      var n = f.slice(3).map(Number);
      if (n.some(function (x) { return !isFinite(x) || x < 0 || x > 9999; })) throw new Error('format');
      return { profileId: f[1], week: f[2].slice(0, 4) + '-' + f[2].slice(4, 6) + '-' + f[2].slice(6), total: n[0], raw: { days: n[1], solid: n[2], reviews: n[3], fixed: n[4], understood: n[5], blind: n[6] }, challengesDone: n[7] };
    },
    /** Store a sibling's code. Touches ONLY state.rivals (never progress). activeId = who is importing. */
    importCode: function (state, activeId, code, now) {
      var c = rewards.readCode(code);
      if (c.profileId === activeId) throw new Error('own');
      if (c.week !== weekKey(now ? new Date(now) : KL.now())) throw new Error('week');
      if (!state.rivals || typeof state.rivals !== 'object') state.rivals = {};
      c.importedAt = (now ? new Date(now) : KL.now()).toISOString();
      state.rivals[c.profileId] = c;
      return c;
    },
    /** Scoreboard rows for this week: local data, or the imported code when this computer holds one for the sibling. */
    board: function (state, now) {
      now = now ? new Date(now) : KL.now();
      return Object.keys(state.profiles).map(function (pid) {
        var p = state.profiles[pid], w = rewards.week(p, now), rv = state.rivals && state.rivals[pid];
        var row = { id: pid, name: p.name, grade: p.grade, total: w.total, raw: w.raw, challengesDone: w.challenges.filter(function (c) { return c.done; }).length, source: 'local' };
        if (rv && rv.week === w.week && rv.total >= w.total) { row.total = rv.total; row.raw = rv.raw; row.challengesDone = rv.challengesDone; row.source = 'code'; row.importedAt = rv.importedAt; }
        return row;
      }).sort(function (a, b) { return b.total - a.total; });
    }
  };

  KL.rewards = rewards;
})(typeof window !== 'undefined' ? window : globalThis);

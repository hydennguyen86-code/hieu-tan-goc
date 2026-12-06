/* "Hôm nay học gì?" (pilot: Toán 7). One thing the child can start right now, with a short reason, on the home page.
 * Pure picking logic (KL.today.pick) is unit-tested in tests/today.test.js; the small view parts sit at the bottom.
 * It only reuses data the app already keeps per profile: lesson progress (mastery), the mistake log (guard),
 * spaced-review cards (srs). New: profile.today.followups, the "ask again with another question a few days later" list.
 *
 * RULES (first match wins; only Toán 7 lessons and Toán 7 mock exams count):
 *   1. variant  - a skill was repaired in a drill >= FOLLOW_DAYS ago and its follow-up question is still unanswered:
 *                 ask ONE other question of the same skill (never the one that was wrong).
 *   2. drill    - open (unfixed) mistakes: the skill with the heaviest open mistakes (frequency x recency, guard.groups);
 *                 "Con còn nhầm <kỹ năng>. Luyện N câu, khoảng M phút." -> #/drill/<lesson>.
 *   3. review   - MANY_DUE or more Toán 7 review cards are due (several skills waiting): review first.
 *   4. resume   - a Toán 7 lesson is started / needs work: continue it at the first step not done.
 *   5. review   - 1..MANY_DUE-1 cards due.
 *   6. next     - the next available lesson (mastery order); "start" for a brand-new profile.
 *   7. done     - nothing left: say so.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  var FOLLOW_DAYS = 3, MANY_DUE = 5, MIN_PER_Q = 1.5, MIN_PER_CARD = 0.5;
  var COURSE = 'toan7';

  /* Skills of Toán 7 that really exist in the lessons: each lists the question ids (checks, practice, apply) that test it.
   * The vi/en text completes "Con còn nhầm …" / "You still mix up …". */
  function S(id, lesson, vi, en, qs) { return { id: id, lesson: lesson, name: { vi: vi, en: en }, qs: qs.split(' ') }; }
  var SKILLS = [
    S('r-sign', 'm7-rational', 'dấu khi cộng, nhân số hữu tỉ', 'signs when adding or multiplying rational numbers', 'p-sign p-temp p-water p-whatif a-bank a-flood'),
    S('r-frac', 'm7-rational', 'cách cộng, nhân, chia phân số', 'how to add, multiply and divide fractions', 'c-mult p-error p-div a-cups'),
    S('r-order', 'm7-rational', 'so sánh số hữu tỉ trên trục số', 'comparing rational numbers on the number line', 'c-place c-compare p-classify p-order a-temp a-mixed'),
    S('ang-pair', 'm7-angles', 'góc đối đỉnh với góc kề bù', 'vertical angles and supplementary adjacent angles', 'c-adj p-sort p-fan p-whatif p-total p-compute p-multi a-chair a-scissors'),
    S('ang-proof', 'm7-angles', 'lập luận thay cho đo góc', 'reasoning instead of measuring angles', 'c-proof p-measure a-measure'),
    S('ang-bisect', 'm7-angles', 'tia phân giác của góc', 'the bisector of an angle', 'p-bisect a-bisect'),
    S('par-pairs', 'm7-parallel', 'cặp góc so le trong, đồng vị', 'alternate and corresponding angle pairs', 'c-corr p-recog-z p-recog-f p-connect p-multi a-shelf'),
    S('par-test', 'm7-parallel', 'cách dùng góc để kiểm tra hai đường song song', 'using angles to test whether two lines are parallel', 'c-sign p-reverse p-whatif5 p-compute a-rail a-eye'),
    S('prop-cross', 'm7-proportion', 'nhân chéo trong tỉ lệ thức', 'cross-multiplying in a proportion', 'c-ratio p-cross p-error p-whatif p-four p-x a-flag a-lemon a-photo'),
    S('prop-share', 'm7-proportion', 'chia theo tỉ lệ bằng dãy tỉ số bằng nhau', 'sharing in a ratio with equal ratios', 'c-share p-sum p-split a-trees'),
    S('pq-kind', 'm7-proportional', 'tỉ lệ thuận với tỉ lệ nghịch', 'direct and inverse proportion', 'c-neither p-classify p-error p-whatif p-ratio a-taxi'),
    S('pq-direct', 'm7-proportional', 'cách tính với đại lượng tỉ lệ thuận', 'working with directly proportional quantities', 'c-coef p-connect p-share p-swap a-lemon'),
    S('pq-inverse', 'm7-proportional', 'cách tính với đại lượng tỉ lệ nghịch', 'working with inversely proportional quantities', 'c-speed p-pumps a-beans a-bike'),
    S('poly-value', 'm7-polynomial', 'dấu khi thay số âm vào đa thức', 'signs when putting a negative number into a polynomial', 'c-value p-error p-value a-garden a-ball a-pens'),
    S('poly-collect', 'm7-polynomial', 'cách thu gọn, sắp xếp và tìm bậc của đa thức', 'collecting, ordering and finding the degree of a polynomial', 'c-degree p-collected p-whatif p-order p-constant'),
    S('poly-root', 'm7-polynomial', 'nghiệm của đa thức', 'roots of a polynomial', 'c-root p-root'),
    S('prob-kind', 'm7-probability', 'biến cố chắc chắn, không thể, ngẫu nhiên', 'certain, impossible and random events', 'c-odd c-promise p-cards p-gambler'),
    S('prob-value', 'm7-probability', 'cách tính xác suất bằng các phần bằng nhau', 'finding a probability from equal parts', 'c-wheel8 p-not-prob p-equal p-order p-whatif p-percent a-fair a-lots a-weather'),
    S('tri-ineq', 'm7-triangle-sides', 'bất đẳng thức tam giác', 'the triangle inequality', 'c-bamboo p-which-set p-one-side p-whatif-flat p-count a-route a-frame a-garden'),
    S('tri-angle', 'm7-triangle-sides', 'góc đối diện với cạnh lớn hơn', 'the angle opposite the longer side', 'c-def p-angle-order p-opposite p-obtuse'),
    S('tri-perp', 'm7-triangle-sides', 'đường vuông góc và đường xiên', 'perpendicular and oblique segments', 'p-perp'),
    S('cong-sum', 'm7-congruent-triangles', 'tổng ba góc của tam giác', 'the angle sum of a triangle', 'p-angle'),
    S('cong-case', 'm7-congruent-triangles', 'các trường hợp bằng nhau của tam giác', 'the congruence cases for triangles', 'c-included p-scale p-ssa p-order p-asa a-frames a-hinge'),
    S('prism-faces', 'm7-prisms', 'mặt, cạnh và hình khai triển của lăng trụ', 'faces, edges and nets of prisms', 'c-count p-cube p-net a-cover'),
    S('prism-volume', 'm7-prisms', 'thể tích hình hộp, lăng trụ', 'volume of boxes and prisms', 'p-double p-cube-volume a-trapezium'),
    /* lessons of the đợt 8 handoff (PR #22) */
    S('pow-sign', 'm7-powers', 'dấu của luỹ thừa có cơ số âm', 'the sign of a power with a negative base', 'c-sign p-paren p-classify p-whatif p-val p-connect a-sign'),
    S('pow-rules', 'm7-powers', 'nhân, chia hai luỹ thừa cùng cơ số và luỹ thừa của luỹ thừa', 'multiplying and dividing powers of one base, and a power of a power', 'c-samebase c-powpow p-order'),
    S('pow-value', 'm7-powers', 'cách tính giá trị của một luỹ thừa', 'working out the value of a power', 'c-power a-bacteria a-jar'),
    S('real-sqrt', 'm7-real', 'căn bậc hai số học', 'arithmetic square roots', 'c-sqrt p-sqrt p-between p-err a-gym a-kheops'),
    S('real-sets', 'm7-real', 'số vô tỉ, số thực và giá trị tuyệt đối', 'irrational numbers, real numbers and absolute value', 'c-cycle p-classify p-abs p-connect'),
    S('real-line', 'm7-real', 'vị trí số thực trên trục số', 'placing real numbers on the number line', 'c-line a-line'),
    S('real-round', 'm7-real', 'cách làm tròn số', 'rounding numbers', 'p-round p-whatif'),
    S('data-kind', 'm7-data', 'loại dữ liệu và cách thu thập cho đại diện', 'kinds of data and collecting a fair sample', 'bus-line classify-rows representative predict connect-grade3'),
    S('data-pie', 'm7-data', 'cách đọc và vẽ biểu đồ hình quạt tròn', 'reading and drawing pie charts', 'what-sector-means count-not-percent sector-angle two-classes breakfast-angle pie-or-line'),
    S('data-line', 'm7-data', 'cách đọc biểu đồ đoạn thẳng', 'reading line graphs', 'steepest rain-gap between-points'),
    S('rt-case', 'm7-right-triangle-congruence', 'các trường hợp bằng nhau của tam giác vuông', 'the congruence cases for right triangles', 'c-hg p-name p-hyp p-role p-connect p-turn a-ladder a-shelf'),
    S('rt-angle', 'm7-right-triangle-congruence', 'hai góc nhọn của tam giác vuông', 'the two acute angles of a right triangle', 'p-angle'),
    S('pop-addsub', 'm7-polynomial-operations', 'dấu khi cộng, trừ đa thức', 'signs when adding or subtracting polynomials', 'c-add-like c-sub-sign p-sub-sign p-degdrop p-order a-money'),
    S('pop-mul', 'm7-polynomial-operations', 'cách nhân đơn thức, đa thức', 'multiplying monomials and polynomials', 'c-area p-mul-missing p-mono-dist p-exp-rule a-path a-age'),
    S('pop-check', 'm7-polynomial-operations', 'cách thử lại kết quả bằng một số cụ thể', 'checking a result by putting in a number', 'c-check p-check-value'),
    S('tm-centroid', 'm7-triangle-medians-bisectors', 'trung tuyến và trọng tâm', 'medians and the centroid', 'c-mid q-median-def q-ga q-gn q-board'),
    S('tm-bisector', 'm7-triangle-medians-bisectors', 'giao điểm ba đường phân giác', 'the point where the three angle bisectors meet', 'q-equal-dist q-paint q-connect-isosceles'),
    S('tm-tell', 'm7-triangle-medians-bisectors', 'trọng tâm với giao điểm ba đường phân giác', 'telling the centroid from the bisector point', 'c-notcentroid q-is-it-centroid q-two-points q-count')
  ];
  var BY_Q = {};
  SKILLS.forEach(function (s) { s.qs.forEach(function (q) { BY_Q[s.lesson + '|' + q] = s; }); });

  function now() { return KL.now ? KL.now() : new Date(); }
  function days(n) { return n * 864e5; }
  function inCourse(lessonId) {
    if (/^exam:toan7-/.test(lessonId)) return true;
    var n = KL.nodes && KL.nodes[lessonId];
    return !!(n && n.grade === 7 && n.subject === 'math');
  }
  function title(lessonId) {
    var n = KL.sourceNode ? KL.sourceNode(lessonId) : KL.nodes && KL.nodes[lessonId];
    return (n && n.title) || { vi: lessonId, en: lessonId };
  }
  /** The skill a question belongs to. Mock-exam questions and unmapped ones fall back to their lesson. */
  function skillOf(lessonId, qid) {
    var s = BY_Q[lessonId + '|' + qid];
    if (s) return s;
    var t = title(lessonId);
    return { id: 'lesson:' + lessonId, lesson: lessonId, name: { vi: 'phần “' + t.vi + '”', en: 'the part “' + t.en + '”' }, qs: [], fallback: true };
  }
  function state(profile) {
    if (!profile.today || typeof profile.today !== 'object' || Array.isArray(profile.today)) profile.today = {};
    if (!Array.isArray(profile.today.followups)) profile.today.followups = [];
    return profile.today;
  }
  function minutes(x) { return Math.max(1, Math.round(x)); }
  function stepName(i) { var s = KL.STEPS[i]; var t = KL.i18n && KL.i18n.strings && KL.i18n.strings['step_' + s]; return t || { vi: s, en: s }; }

  /** Another question of the same skill, never the one that went wrong; questions never missed come first. */
  function pickVariant(profile, skill, fromQ) {
    if (!skill || skill.fallback) return null;
    var wrong = {};
    (profile.mistakes || []).forEach(function (m) { if (m.lesson === skill.lesson && !m.fast) wrong[m.q] = true; });
    var pool = skill.qs.filter(function (q) { return q !== fromQ && KL.guard.findQuestion(skill.lesson, q) && KL.guard.findQuestion(skill.lesson, q).q; });
    var fresh = pool.filter(function (q) { return !wrong[q]; });
    return (fresh.length ? fresh : pool)[0] || null;
  }

  var today = KL.today = {
    FOLLOW_DAYS: FOLLOW_DAYS, MANY_DUE: MANY_DUE, SKILLS: SKILLS, COURSE: COURSE,
    skillOf: skillOf, inCourse: inCourse,

    /** For grade-7 profiles only (the pilot). */
    applies: function (profile) { return !!profile && profile.grade === 7; },

    /** Called by the drill when a mistake of `qid` was repaired on a genuine first try: schedule one other question of the
     *  same skill FOLLOW_DAYS later. Returns the follow-up or null (not Toán 7, no other question in the bank, already queued). */
    noteFixed: function (profile, lessonId, qid, at) {
      if (!inCourse(lessonId)) return null;
      var skill = skillOf(lessonId, qid), st = state(profile);
      var variant = pickVariant(profile, skill, qid);
      if (!variant) return null;
      if (st.followups.some(function (f) { return f.skill === skill.id && !f.result; })) return null;
      var t = at ? new Date(at) : now();
      var f = { skill: skill.id, lesson: skill.lesson, from: qid, q: variant, fixedAt: t.toISOString(), dueAt: new Date(t.getTime() + days(FOLLOW_DAYS)).toISOString(), result: null };
      st.followups.push(f);
      if (st.followups.length > 60) st.followups.splice(0, st.followups.length - 60);
      return f;
    },
    /** The follow-up waiting to be asked now, or null. */
    dueFollowup: function (profile, at) {
      var t = (at ? new Date(at) : now()).toISOString();
      return state(profile).followups.filter(function (f) { return !f.result && f.dueAt <= t && KL.guard.findQuestion(f.lesson, f.q); })[0] || null;
    },
    /** Store how the follow-up went: { first: answered right on the first try, at }. */
    recordFollowup: function (profile, f, first, at) {
      f.result = { first: !!first, at: (at ? new Date(at) : now()).toISOString() };
      return f;
    },

    /** The one suggestion: { kind, href, reason:{vi,en}, minutes, count, skill?, lesson? } (see RULES at the top). */
    pick: function (profile, at) {
      var t = at ? new Date(at) : now();
      var f = today.dueFollowup(profile, t);
      if (f) {
        var fs = skillOf(f.lesson, f.from);
        return { kind: 'variant', href: '#/today/variant', count: 1, minutes: 1, skill: fs.id, lesson: f.lesson,
          reason: { vi: 'Mấy hôm trước con đã sửa lỗi ' + fs.name.vi + '. Làm 1 câu mới để chắc là con nhớ, khoảng 1 phút.',
            en: 'A few days ago you fixed a mistake with ' + fs.name.en + '. Try 1 new question to check it stuck, about 1 minute.' } };
      }
      /* open mistakes, grouped by skill, heaviest first (guard.groups is already frequency x recency) */
      var bySkill = {}, order = [];
      KL.guard.groups(profile, t).forEach(function (g) {
        if (!g.open || !inCourse(g.lesson)) return;
        var s = skillOf(g.lesson, g.q);
        if (!bySkill[s.id]) { bySkill[s.id] = { skill: s, lesson: g.lesson, weight: 0 }; order.push(s.id); }
        bySkill[s.id].weight += g.weight;
      });
      if (order.length) {
        order.sort(function (a, b) { return bySkill[b].weight - bySkill[a].weight; });
        var top = bySkill[order[0]];
        /* the drill asks every open mistake of that lesson (or exam) */
        var n = KL.guard.groups(profile, t).filter(function (g) { return g.lesson === top.lesson && g.open; }).length;
        var m = minutes(n * MIN_PER_Q);
        return { kind: 'drill', href: '#/drill/' + encodeURIComponent(top.lesson), count: n, minutes: m, skill: top.skill.id, lesson: top.lesson,
          reason: { vi: 'Con còn nhầm ' + top.skill.name.vi + '. Luyện ' + n + ' câu, khoảng ' + m + ' phút.',
            en: 'You still mix up ' + top.skill.name.en + '. Practise ' + n + (n === 1 ? ' question' : ' questions') + ', about ' + m + (m === 1 ? ' minute.' : ' minutes.') } };
      }
      var due = KL.srs.due(profile, t).filter(function (gid) { var c = profile.cards[gid]; return c && inCourse(c.lessonId); });
      var reviewTip = function () {
        var m2 = minutes(due.length * MIN_PER_CARD), lessons = {};
        due.forEach(function (gid) { lessons[profile.cards[gid].lessonId] = 1; });
        var k = Object.keys(lessons).length;
        return { kind: 'review', href: '#/review', count: due.length, minutes: m2,
          reason: { vi: 'Có ' + due.length + ' thẻ Toán 7 của ' + k + ' bài đến hạn ôn. Ôn ngay khi còn nhớ, khoảng ' + m2 + ' phút.',
            en: due.length + ' Toán 7 cards from ' + k + (k === 1 ? ' lesson are' : ' lessons are') + ' due. Review them while you still remember, about ' + m2 + (m2 === 1 ? ' minute.' : ' minutes.') } };
      };
      if (due.length >= MANY_DUE) return reviewTip();
      var ids = KL.graph.forGrade(7).filter(inCourse);
      var stOf = function (id) { return KL.mastery.state(profile, id); };
      var open = ids.filter(function (id) { return stOf(id) === 'started'; })[0] || ids.filter(function (id) { return stOf(id) === 'needs-work'; })[0];
      if (open) {
        var i = KL.mastery.firstOpenStep(profile, open), L = KL.lessons[open], step = KL.STEPS[Math.min(i, KL.STEPS.length - 1)];
        var left = L && L.minutes ? minutes(L.minutes * (KL.STEPS.length - i) / KL.STEPS.length) : 10, sn = stepName(Math.min(i, KL.STEPS.length - 1)), tt = title(open);
        var redo = stOf(open) === 'needs-work';
        return { kind: 'resume', href: '#/lesson/' + open + (redo ? '/practice' : '/' + step), count: 1, minutes: left, lesson: open,
          reason: redo ? { vi: 'Bài “' + tt.vi + '” chưa đạt. Làm lại phần luyện tập, khoảng ' + left + ' phút.', en: '“' + tt.en + '” is not passed yet. Redo the practice, about ' + left + ' minutes.' }
            : { vi: 'Con đang học dở bài “' + tt.vi + '”, tới bước ' + sn.vi + '. Học tiếp, khoảng ' + left + ' phút.', en: 'You are partway through “' + tt.en + '”, at the ' + sn.en + ' step. Carry on, about ' + left + ' minutes.' } };
      }
      if (due.length) return reviewTip();
      var next = ids.filter(function (id) { return stOf(id) === 'available'; })[0];
      if (next) {
        var tn = title(next), mn = (KL.lessons[next] && KL.lessons[next].minutes) || 20;
        var fresh = !ids.some(function (id) { var r = profile.lessons && profile.lessons[id]; return r && r.status && r.status !== 'new'; });
        return { kind: fresh ? 'start' : 'next', href: '#/lesson/' + next, count: 1, minutes: mn, lesson: next,
          reason: fresh ? { vi: 'Bắt đầu Toán 7 với bài “' + tn.vi + '”, khoảng ' + mn + ' phút.', en: 'Start Toán 7 with “' + tn.en + '”, about ' + mn + ' minutes.' }
            : { vi: 'Bài tiếp theo: “' + tn.vi + '”, khoảng ' + mn + ' phút.', en: 'Next lesson: “' + tn.en + '”, about ' + mn + ' minutes.' } };
      }
      return { kind: 'done', href: '#/subject/' + COURSE, count: 0, minutes: 0,
        reason: { vi: 'Con đã học hết các bài Toán 7 hiện có và không còn lỗi nào phải sửa.', en: 'You have finished every Toán 7 lesson so far, with no mistakes left to fix.' } };
    },

    /** For the parent page: one row per Toán 7 skill the child got stuck on.
     *  [{ skill, name, lesson, wrong, open, fixedAt, followup: { q, dueAt, result } | null }] newest first. */
    stuckSkills: function (profile) {
      var rows = {}, list = [];
      (profile.mistakes || []).forEach(function (m) {
        if (m.fast || !inCourse(m.lesson) || !KL.guard.findQuestion(m.lesson, m.q)) return;
        var s = skillOf(m.lesson, m.q);
        var r = rows[s.id] || (rows[s.id] = { skill: s.id, name: s.name, lesson: s.lesson, wrong: 0, open: 0, last: m.t, fixedAt: null, followup: null });
        if (!list.includes(r)) list.push(r);
        r.wrong++; if (!m.fixed) r.open++;
        if (m.t > r.last) r.last = m.t;
        if (m.fixed && m.fixedAt && (!r.fixedAt || m.fixedAt > r.fixedAt)) r.fixedAt = m.fixedAt;
      });
      state(profile).followups.forEach(function (f) { var r = rows[f.skill]; if (r && (!r.followup || f.fixedAt > r.followup.fixedAt)) r.followup = f; });
      return list.sort(function (a, b) { return a.last < b.last ? 1 : -1; });
    }
  };

  /* ---------------- views (browser only) ---------------- */
  if (!KL.views || !KL.ui) return;
  var V = KL.views, ui = KL.ui, h = ui.h, bi = ui.bi;
  var ICON = { variant: 'bulb', drill: 'bulb', review: 'cards', resume: 'play', next: 'play', start: 'play', done: 'star' };
  var GO = { variant: { vi: 'Làm 1 câu', en: 'Try 1 question' }, drill: { vi: 'Luyện ngay', en: 'Practise now' }, review: { vi: 'Ôn ngay', en: 'Review now' },
    resume: { vi: 'Học tiếp', en: 'Continue' }, next: { vi: 'Bắt đầu', en: 'Start' }, start: { vi: 'Bắt đầu', en: 'Start' }, done: { vi: 'Xem các bài', en: 'See the lessons' } };

  /** The home-page card. */
  V.todayCard = function (p) {
    var tip = today.pick(p);
    return h('section.card.card-today', { 'data-view': 'today', 'data-kind': tip.kind, 'data-skill': tip.skill || null }, [
      h('div.card-head', null, [ui.icon(ICON[tip.kind] || 'bulb', 26), bi({ vi: 'Hôm nay học gì?', en: 'What to do today?' }, 'h2')]),
      bi(tip.reason, 'p', 'today-reason'),
      h('a.btn.btn-primary', { href: tip.href, 'data-act': 'today-go' }, [ui.icon('play', 18), bi(GO[tip.kind])])
    ]);
  };
  var showHome = V.home;
  V.home = function (main) {
    showHome(main);
    var p = KL.store.active(), home = main.querySelector('.home');
    if (!home || !today.applies(p)) return;
    var hello = home.querySelector('.home-hello');
    home.insertBefore(V.todayCard(p), hello ? hello.nextSibling : home.firstChild);
  };

  /** #/today/variant: the one follow-up question. A right first try closes it; a miss goes to the mistake log as usual. */
  V.todayVariant = function (main) {
    var p = KL.store.active(), f = today.dueFollowup(p);
    var page = h('div.lesson', { 'data-view': 'today-variant' }, [
      h('div.lesson-titlebar', null, [h('a.icon-btn', { href: '#/home' }, ui.icon('prev', 20)), h('div', null, [bi({ vi: 'Hỏi lại sau vài ngày', en: 'Asked again a few days later' }, 'span', 'muted'), bi(f ? skillOf(f.lesson, f.from).name : { vi: 'Không có câu nào đến hạn', en: 'Nothing due' }, 'h1', 'lesson-h1')])])
    ]);
    main.appendChild(page);
    if (!f) { page.appendChild(h('a.btn.btn-primary', { href: '#/home' }, bi({ vi: 'Về trang chủ', en: 'Back home' }))); return; }
    var hit = KL.guard.findQuestion(f.lesson, f.q), L = KL.lessons[f.lesson], doneBox = h('div');
    page.appendChild(h('div.q-wrap', null, [ui.question(hit.q, { videos: L ? L.videos : [], ctx: { lessonId: f.lesson, grade: p.grade },
      track: { profile: p, lessonId: f.lesson, step: hit.step, mode: 'V' }, onResult: function (r) {
        if (!r.done) { KL.store.save(); return; }
        if (!f.result) today.recordFollowup(p, f, r.first);
        KL.guard.clearPending(p, KL.guard.pendingKey('V', f.lesson, f.q));
        KL.store.save();
        ui.clear(doneBox).appendChild(h('section.card.center-col', { 'data-variant-done': f.result.first ? 'right' : 'wrong' }, [
          bi(f.result.first ? { vi: 'Con vẫn nhớ, giỏi lắm!', en: 'You still remember it. Well done!' } : { vi: 'Câu này con cần luyện thêm. Lỗi đã được ghi lại để luyện tiếp.', en: 'This one needs more practice. The mistake is saved for your next drill.' }, 'p', 'big-number-line'),
          h('a.btn.btn-primary', { href: '#/home' }, bi({ vi: 'Về trang chủ', en: 'Back home' }))]));
      } })]));
    page.appendChild(doneBox);
  };

  /** Parent page: the skills each grade-7 child got stuck on and how the later re-check went. */
  V.todayParentRows = function (p) {
    var rows = today.stuckSkills(p);
    if (!today.applies(p)) return null;
    var fmt = function (iso) { var d = new Date(iso); return d.getDate() + '/' + (d.getMonth() + 1); };
    return h('div.today-parent', { 'data-today-parent': p.id }, [
      bi({ vi: 'Toán 7: kỹ năng bé từng vướng', en: 'Toán 7: skills that tripped them up' }, 'h3'),
      rows.length ? h('ul.today-skills', null, rows.map(function (r) {
        var status;
        if (r.open) status = { vi: 'còn ' + r.open + ' lỗi chưa sửa', en: r.open + ' still to fix' };
        else if (r.followup && r.followup.result) status = r.followup.result.first ? { vi: 'đã sửa; ngày ' + fmt(r.followup.result.at) + ' hỏi lại câu khác: đúng ngay', en: 'fixed; asked again on ' + fmt(r.followup.result.at) + ' with another question: right first time' }
          : { vi: 'đã sửa; ngày ' + fmt(r.followup.result.at) + ' hỏi lại câu khác: còn sai', en: 'fixed; asked again on ' + fmt(r.followup.result.at) + ' with another question: still wrong' };
        else if (r.followup) status = { vi: 'đã sửa; hẹn hỏi lại câu khác ngày ' + fmt(r.followup.dueAt), en: 'fixed; another question due on ' + fmt(r.followup.dueAt) };
        else status = { vi: 'đã sửa', en: 'fixed' };
        return h('li', { 'data-skill': r.skill }, [bi(r.name, 'strong'), h('span', { text: ' · ' }), bi({ vi: 'sai ' + r.wrong + ' lần', en: 'wrong ' + r.wrong + ' times' }, 'span'), h('span', { text: ' · ' }), bi(status, 'span')]);
      })) : bi({ vi: 'Chưa có dữ liệu.', en: 'No data yet.' }, 'p', 'muted')
    ]);
  };
  var showParent = V.parent;
  V.parent = function (main) {
    showParent.apply(V, arguments);
    Array.prototype.slice.call(main.querySelectorAll('.parent-profile[data-profile]')).forEach(function (box) {
      var p = KL.store.profile ? KL.store.profile(box.getAttribute('data-profile')) : null;
      var rows = p ? V.todayParentRows(p) : null;
      if (rows) box.appendChild(rows);
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);

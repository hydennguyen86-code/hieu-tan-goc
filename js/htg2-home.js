/* Hiểu Tận Gốc 2.0 · màn "Hôm nay" (Mau-HTG-2/GIAO-CLAUDE.md, PR A).
 * One meaningful thing on the first screen: a question, why it is suggested, one main button, then a short journey.
 * The suggestion itself is KL.today.pick() (js/today.js), unchanged. This file only decides how it is shown:
 *   1. a half-done "Hôm nay" page (skill practice, mixed re-check, start check) is offered first: "Làm tiếp";
 *   2. otherwise pick(); for a brand-new learner pick() says "where" (start check): the hero then opens an exploration
 *      that needs no unlock, and the start check stays one optional link;
 *   3. "Đổi môn" changes the course of the hero (remembered per learner), it never changes the grade.
 * Every grade has this design (V2_GRADES; grades 3 and 7 were the pilot). Grade 2 has no skill list in js/today.js yet:
 *    its hero offers the next lesson of the subject instead (lessonTip).
 * Way back to the old home: open index.html?giao-dien=cu once (remembered on this device), or KL.htg2.set(false);
 * ?giao-dien=moi turns it on again.
 * Route #/explore/<lessonId>: an optional exploration on its own page. Never touches lesson gates or scores.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.views || !KL.ui || !KL.today) return;
  var V = KL.views, ui = KL.ui, h = ui.h, bi = ui.bi, T = KL.today, doc = root.document;
  function B(vi, en) { return { vi: vi, en: en }; }
  var V2_GRADES = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1, 9: 1, 10: 1, 11: 1, 12: 1 };
  /** Explorations offered to a new learner, best first. The first one that exists in the grade wins. A grade without one starts
   *  with the app's own suggestion (the start check). An id is a lesson or a lab (js/labs/<id>.js). */
  var FEATURED = { 3: ['m3-perimeter-area'], 7: ['m7-proportional', 'm7-proportion'], 9: ['m9-cone-half'] };
  var KEY = 'kl-giao-dien';

  /* ---------- on / off ---------- */
  function readFlag() {
    try {
      var m = /[?&]giao-dien=(cu|moi)\b/.exec(root.location.search || '');
      if (m) root.localStorage.setItem(KEY, m[1]);
      return root.localStorage.getItem(KEY) || 'moi';
    } catch (e) { return 'moi'; }
  }
  var flag = readFlag();
  function on(p) { return flag !== 'cu' && !!p && !!V2_GRADES[p.grade] && coursesOf(p).length > 0; }

  function st(p) { if (!p.today || typeof p.today !== 'object') p.today = {}; return p.today; }
  function nodeTitle(id) { return (KL.nodes[id] && KL.nodes[id].title) || B(id, id); }
  /** The subjects of the hero: the ones js/today.js can suggest for, else the grade's own subjects (maths first). */
  function coursesOf(p) {
    var list = T.coursesOf(p);
    if (list.length || !KL.courses) return list;
    return KL.courses.forGrade(p.grade).filter(function (c) { return !c.examOnly; })
      .sort(function (a, b) { return (b.subjects[0] === 'math') - (a.subjects[0] === 'math'); }).map(function (c) { return c.id; });
  }
  function labelOf(course) {
    var c = !T.label(course) && KL.courses ? KL.courses.get(course) : null;
    return T.label(course) || (c && (c.full || c.title)) || B(course, course);
  }
  /** The suggestion for a subject without a skill list: the lesson in progress, else the next one. Same shape as KL.today.pick(). */
  function lessonTip(p, course) {
    var ids = KL.graph.forGrade(p.grade).filter(function (id) { var c = KL.courses.ofLesson(id); return c && c.id === course; });
    var first = function (state) { return ids.filter(function (id) { return KL.mastery.state(p, id) === state; })[0]; };
    var open = first('started') || first('needs-work'), id = open || first('available'), label = labelOf(course);
    if (!id) return { kind: 'done', href: '#/subject/' + course, count: 0, minutes: 0,
      reason: B('Con đã học hết các bài ' + label.vi + ' hiện có.', 'You have finished every ' + label.en + ' lesson so far.') };
    var M = KL.lessonMeta && KL.lessonMeta[id], n = (M && M.minutes) || 20;
    return { kind: open ? 'resume' : 'next', href: '#/lesson/' + id, lesson: id, count: 1, minutes: n,
      reason: open ? B('Con đang học dở bài này. Học tiếp nhé.', 'You are partway through this lesson. Carry on.')
        : B('Bài tiếp theo của con, khoảng ' + n + ' phút.', 'Your next lesson, about ' + n + ' minutes.') };
  }
  function minutesText(m) { return B(m + ' phút', m + (m === 1 ? ' min' : ' min')); }

  /** The exploration a learner can open right now in this course, or null. */
  function featured(p, course) {
    var list = (FEATURED[p.grade] || []).filter(function (id) {
      var lid = lessonOfLab(id), M = KL.lessonMeta && KL.lessonMeta[lid], L = KL.lessons[lid];
      return (M || L) && (lab(id) || (M && M.hasExploration) || (L && L.exploration)) && KL.nodes[lid] && T.inCourse(lid, course);
    });
    return list[0] || null;
  }
  function lab(id) { return KL.labs ? KL.labs.get(id) : null; }
  function lessonOfLab(id) { var x = lab(id); return x ? x.lesson : id; }
  function exploreInfo(id) {
    var x = lab(id), L = KL.lessons[x ? x.lesson : id];
    x = x || (L && L.exploration);
    var hero = (x && x.hero) || {};
    return { id: id, tag: hero.tag || null, question: hero.question || x.predict, lead: hero.lead || x.base,
      minutes: x.minutes || [1, 3, 2] };
  }
  /** How far a learner got in an exploration: 0 predict, 1 try, 2 own question, 3 done (js/explorations.js may know). */
  function exploreStep(p, id) { return lab(id) ? KL.labs.progress(p, id) : 0; }

  /** A "Hôm nay" page left half-way (today-path.js keeps them as drafts). */
  function draftOf(p, course) {
    var s = st(p), main = course === T.courseOf(p), out = null;
    var sess = s[main ? 'session' : 'session-' + course];
    if (sess && sess.items && sess.items.length) {
      var doneN = sess.items.filter(function (it) { var r = sess.res && sess.res[it.lesson + '|' + it.q]; return r && r.done; }).length;
      var sk = T.skill(sess.skill);
      if (sk && doneN < sess.items.length) out = { kind: 'session', href: '#/today/skill/' + sess.skill, done: doneN, total: sess.items.length, name: sk.name };
    }
    var mix = s[main ? 'mixDraft' : 'mixDraft-' + course];
    if (!out && mix && mix.course === course && mix.items && mix.items.length) {
      var md = mix.items.filter(function (it) { var r = mix.res && mix.res[it.lesson + '|' + it.q]; return r && r.done; }).length;
      if (md < mix.items.length) out = { kind: 'mix', href: T.pathHref('mix', course), done: md, total: mix.items.length };
    }
    return out;
  }

  /** Everything the hero shows, from the app's own suggestion. */
  function plan(p, course) {
    var known = !!T.label(course), label = labelOf(course), tip = known ? T.pick(p, null, course) : lessonTip(p, course), d = known ? draftOf(p, course) : null;
    var out = { course: course, label: label, tip: tip, href: tip.href, act: 'today-go', kind: tip.kind, reason: tip.reason, journey: [], check: null };
    var plan0 = known ? T.placementPlan(course) : [], w = known ? T.placement(p, course) : null;
    if (plan0.length && !w && tip.kind !== 'where') out.check = { href: T.pathHref('where', course), n: plan0.length };
    if (d) {
      out.kind = 'draft'; out.href = d.href; out.act = 'htg-resume';
      out.title = d.kind === 'session' ? B('Làm tiếp: ' + d.name.vi, 'Carry on: ' + d.name.en) : B('Làm tiếp phần ôn trộn', 'Carry on with the mixed re-check');
      out.reason = B('Con đã làm ' + d.done + '/' + d.total + ' câu. Làm nốt ' + (d.total - d.done) + ' câu còn lại.', 'You have done ' + d.done + '/' + d.total + '. Finish the last ' + (d.total - d.done) + '.');
      out.go = B('Làm tiếp', 'Carry on');
      out.journey = [{ label: B('Làm nốt ' + (d.total - d.done) + ' câu', 'Finish ' + (d.total - d.done) + ' questions'), min: Math.max(1, d.total - d.done), now: true }];
      return out;
    }
    var ex = tip.kind === 'where' ? featured(p, course) : null;
    if (ex) {
      var info = exploreInfo(ex), at = exploreStep(p, ex);
      out.kind = 'explore'; out.lesson = lessonOfLab(ex); out.lab = ex; out.href = '#/explore/' + ex; out.act = 'htg-explore';
      out.tag = info.tag; out.title = info.question; out.reason = info.lead;
      out.go = at > 0 && at < 3 ? B('Làm tiếp', 'Carry on') : B('Thử ngay', 'Try it now');
      out.journey = [B('Dự đoán', 'Predict'), B('Thử trên mô hình', 'Try the model'), B('Tự giải câu mới', 'Solve a new one')].map(function (l, i) {
        return { label: l, min: info.minutes[i], now: i === Math.min(at, 2) && at < 3, done: i < at };
      });
      out.check = plan0.length && !w ? { href: T.pathHref('where', course), n: plan0.length } : null;
      return out;
    }
    var sk = tip.skill ? T.skill(tip.skill) : null, n = tip.count;
    if (tip.kind === 'resume' || tip.kind === 'next' || tip.kind === 'start') {
      var i = tip.kind === 'resume' ? KL.mastery.firstOpenStep(p, tip.lesson) : 0;
      var M = KL.lessonMeta && KL.lessonMeta[tip.lesson], L = KL.lessons[tip.lesson];
      var per = Math.max(1, Math.round((((M && M.minutes) || (L && L.minutes) || 20)) / KL.STEPS.length));
      out.tag = tip.kind === 'resume' ? B('Học tiếp', 'Carry on') : B('Bài mới', 'New lesson');
      out.title = nodeTitle(tip.lesson);
      out.journey = KL.STEPS.slice(i, i + 3).map(function (s, k) {
        return { label: KL.i18n.strings['step_' + s] || B(s, s), min: per, now: k === 0, step: i + k + 1 };
      });
      if (KL.STEPS.length - i > 3) out.more = KL.STEPS.length - i - 3;
    } else {
      out.title = {
        where: B('Con đang ở đâu?', 'Where are you now?'),
        variant: sk ? B('Con còn nhớ ' + sk.name.vi + '?', 'Do you still remember ' + sk.name.en + '?') : B('Hỏi lại 1 câu', 'One question again'),
        drill: sk ? B('Sửa lỗi: ' + sk.name.vi, 'Fix it: ' + sk.name.en) : B('Sửa lỗi', 'Fix mistakes'),
        skill: sk ? B('Luyện ' + sk.name.vi, 'Practise ' + sk.name.en) : B('Luyện một kỹ năng', 'Practise a skill'),
        review: B('Ôn ' + n + ' thẻ khi còn nhớ', 'Review ' + n + ' cards while you remember'),
        mix: B('Ôn trộn ' + n + ' kỹ năng', 'Mixed re-check of ' + n + ' skills'),
        done: B('Con đã học hết các bài hiện có', 'You have done every lesson so far')
      }[tip.kind] || label;
      var one = {
        where: B(n + ' câu ngắn', n + ' short questions'), variant: B('1 câu mới', '1 new question'),
        drill: B('Làm lại ' + n + ' câu từng sai', 'Redo ' + n + ' missed questions'), skill: B('Làm ' + n + ' câu', 'Answer ' + n + ' questions'),
        review: B('Lật ' + n + ' thẻ', 'Flip ' + n + ' cards'), mix: B(n + ' câu, mỗi kỹ năng 1 câu', n + ' questions, one per skill')
      }[tip.kind];
      // the title already asks the question: the reason must not repeat it
      if (tip.kind === 'where') out.reason = B(tip.reason.vi.replace(/^Con đang ở đâu\? /, ''), tip.reason.en.replace(/^Where are you now\? /, ''));
      if (one) out.journey = [{ label: one, min: tip.minutes, now: true }];
    }
    return out;
  }

  /* ---------- picture (decorative: alt="", words never sit on it). The shared picture library is js/tranh.js:
   * the suggested lesson's own picture, else its topic's, else the subject's for this age, else a light SVG. ---------- */
  function lessonOf(pl) {
    var sk = pl.tip.skill ? T.skill(pl.tip.skill) : null;
    return pl.lesson || pl.tip.lesson || (sk && !sk.fallback ? sk.lesson : null) || null;
  }
  function artPick(p, pl) {
    if (!KL.tranh) return null;
    var c = KL.courses && KL.courses.get ? KL.courses.get(pl.course) : null;
    return KL.tranh.pick({ lesson: lessonOf(pl), subject: c && c.subjects ? c.subjects[0] : null, grade: p.grade });
  }

  /* ---------- the hero ---------- */
  function hero(p) {
    var s = st(p), courses = coursesOf(p);
    var course = courses.indexOf(s.heroCourse) >= 0 ? s.heroCourse : T.courseOf(p) || courses[0];
    var pl = plan(p, course);
    var picker = h('div.htg-courses', { id: 'htg-courses', hidden: true, role: 'group', 'aria-label': 'Đổi môn / Change subject' }, courses.map(function (c) {
      return h('button.htg-chip', { type: 'button', 'aria-pressed': String(c === course), 'data-course': c, onclick: function () {
        st(p).heroCourse = c; KL.store.save(); KL.app.route();
        var again = doc.querySelector('.htg-go'); if (again) again.focus();
      } }, bi(labelOf(c)));
    }));
    var swap = courses.length > 1 ? h('button.htg-ghost', { type: 'button', 'aria-expanded': 'false', 'aria-controls': 'htg-courses', 'data-act': 'htg-subject', onclick: function () {
      picker.hidden = !picker.hidden; swap.setAttribute('aria-expanded', String(!picker.hidden));
    } }, bi(B('Đổi môn', 'Change subject'))) : null;
    var tag = pl.tag ? { vi: pl.label.vi + ' · ' + pl.tag.vi, en: pl.label.en + ' · ' + pl.tag.en } : pl.label;
    var intro = h('div.htg-intro', null, [
      h('p.htg-hello', null, [bi(B('Chào ' + p.name + '!', 'Hi ' + p.name + '!'), 'span')]),
      bi(tag, 'p', 'htg-tag'),
      bi(pl.title, 'h1', 'htg-title'),
      bi(pl.reason, 'p', pl.kind === 'explore' ? 'htg-why' : 'today-reason htg-why'),
      h('div.htg-actions', null, [
        h('a.htg-go', { href: pl.href, 'data-act': pl.act, 'data-kind': pl.kind }, [bi(pl.go || GO[pl.kind] || B('Bắt đầu', 'Start')), h('span.htg-arrow', { 'aria-hidden': 'true', text: '→' })]),
        swap
      ]),
      picker,
      // For a new learner the app's own suggestion (pick() = "where") stays one optional link: it keeps data-act="today-go".
      // a quiet secondary button: never as loud as the main one (Mau-HTG-2 review 17/12)
      pl.check ? h('a.htg-sub', { href: pl.check.href, 'data-act': pl.kind === 'explore' && pl.tip.kind === 'where' ? 'today-go' : 'today-where' }, [
        bi(B('Con đang ở đâu? Kiểm tra đầu vào ' + pl.label.vi + ' · ' + pl.check.n + ' câu', 'Where are you now? ' + pl.label.en + ' start check · ' + pl.check.n + ' questions'), 'span', pl.kind === 'explore' ? 'today-reason' : null),
        bi(B('Tùy chọn', 'Optional'), 'span', 'htg-sub-tag')]) : null
    ]);
    var pic = artPick(p, pl);
    var section = h('section.htg-hero', { 'data-view': 'today', 'data-kind': pl.tip.kind, 'data-hero': pl.kind, 'data-skill': pl.tip.skill || null, 'data-course': course,
      'data-lesson': lessonOf(pl), style: pic ? '--htg-hero:' + pic.bg : null }, [intro, pic ? KL.tranh.el(pic) : null]);
    return { el: section, plan: pl };
  }
  var GO = { where: B('Bắt đầu kiểm tra', 'Start the check'), skill: B('Luyện ngay', 'Practise now'), mix: B('Ôn trộn', 'Mixed re-check'),
    variant: B('Làm 1 câu', 'Try 1 question'), drill: B('Luyện ngay', 'Practise now'), review: B('Ôn ngay', 'Review now'),
    resume: B('Học tiếp', 'Continue'), next: B('Bắt đầu', 'Start'), start: B('Bắt đầu', 'Start'), done: B('Xem các bài', 'See the lessons') };

  function journey(pl) {
    if (!pl.journey.length) return null;
    var total = pl.journey.reduce(function (a, s) { return a + (s.min || 0); }, 0);
    return h('section.htg-card.htg-journey', { 'data-view': 'htg-journey', 'aria-labelledby': 'htg-journey-h' }, [
      h('div.htg-card-head', null, [bi(B('Hành trình hôm nay', 'Today\'s journey'), 'h2'), total ? bi(B('khoảng ' + total + ' phút', 'about ' + total + ' min'), 'span', 'htg-muted') : null]),
      h('ol.htg-steps', null, pl.journey.map(function (s, i) {
        var mark = s.done ? '✓' : String(s.step || i + 1);
        return h('li' + (s.now ? '.htg-now' : '') + (s.done ? '.htg-done' : ''), { 'aria-current': s.now ? 'step' : null }, [
          h('span.htg-num', { 'aria-hidden': 'true', text: mark }),
          h('span.htg-step', null, [bi(s.label, 'strong'), s.now ? bi(B('Đang ở bước này', 'You are here'), 'span', 'htg-sr') : null, s.done ? bi(B('Đã xong', 'Done'), 'span', 'htg-sr') : null]),
          s.min ? bi(minutesText(s.min), 'span', 'htg-muted') : null
        ]);
      })),
      pl.more ? bi(B('Sau đó còn ' + pl.more + ' bước nữa của bài.', 'Then ' + pl.more + ' more steps of the lesson.'), 'p', 'htg-muted') : null
    ]);
  }

  var showHome = V.home;
  V.home = function (main) {
    showHome.apply(V, arguments);
    var p = KL.store.active(), home = main.querySelector('.home');
    if (!home || !on(p)) { doc.documentElement.removeAttribute('data-ui'); return; }
    doc.documentElement.setAttribute('data-ui', 'htg2');
    home.classList.add('htg2');
    // the old greeting, suggestion card and per-science suggestion cards are folded into the hero ("Đổi môn")
    ['.home-hello', '[data-view="today"]', '[data-view="science-paths"]'].forEach(function (sel) {
      var el = home.querySelector(sel); if (el) el.remove();
    });
    var made = hero(p), j = journey(made.plan);
    home.insertBefore(h('div.htg-top', null, [made.el, j]), home.firstChild);
  };

  /* ---------- #/explore/<lessonId> ---------- */
  V.explore = function (main, id) {   // id: a lesson, or a "Con thử làm thầy cô" activity (tc-<lesson>) of one
    var x = lab(id), lid = x ? x.lesson : id;
    var p = KL.store.active(), L = KL.lessons[lid], node = KL.nodes[lid];
    if (on(p)) doc.documentElement.setAttribute('data-ui', 'htg2'); else doc.documentElement.removeAttribute('data-ui');
    if (!node || !(lab(id) || (L && L.exploration && KL.explorations))) { root.location.hash = '#/home'; return; }
    var info = x && KL.labs.teacher(x) ? { question: x.hero.question } : exploreInfo(id);
    var panel = lab(id) ? KL.labs.render(id, { profile: p }) : KL.explorations.render(id);
    main.appendChild(h('div.lesson.htg-explore', { 'data-view': 'explore', 'data-lesson': lid, 'data-activity': id }, [
      h('div.lesson-titlebar', null, [h('a.icon-btn', { href: '#/home', 'aria-label': KL.i18n.plain(B('Về trang Hôm nay', 'Back to Today')), 'data-act': 'explore-back' }, ui.icon('prev', 20)),
        h('div', null, [bi(x && KL.labs.teacher(x) ? B('Con thử làm thầy cô · ' + node.title.vi, 'You be the teacher · ' + node.title.en) : B('Khám phá · ' + node.title.vi, 'Explore · ' + node.title.en), 'span', 'muted'), bi(info.question, 'h1', 'lesson-h1')])]),
      panel,
      h('p.htg-explore-foot', null, h('a', { href: '#/lesson/' + lid, 'data-act': 'explore-lesson' }, bi(B('Mở bài học 7 bước', 'Open the 7-step lesson'))))
    ]));
  };

  /* ---------- trang môn: "Khám phá" (Codex 18/12: các phòng mới chỉ tìm được qua URL hoặc trang Hôm nay Toán) ---------- */
  /** The labs of a course this learner may open now. Only lessons the usual rules have unlocked (KL.mastery.isUnlocked):
   *  nothing is unlocked here and the review plan is not touched. Order: a lab left half-way, then one not tried yet,
   *  then the ones already done; inside each group the lesson order, the try-it lab before "Con thử làm thầy cô". */
  function courseLabs(p, course) {
    if (!KL.labs || !p || !KL.courses || !KL.mastery) return [];
    var order = KL.nodeOrder || [];
    return KL.labs.all().filter(function (x) {
      var c = KL.courses.ofLesson(x.lesson);
      return c && c.id === course && ((KL.lessonMeta && KL.lessonMeta[x.lesson]) || KL.lessons[x.lesson]) && KL.nodes[x.lesson] && KL.mastery.isUnlocked(p, x.lesson);
    }).map(function (x) {
      var id = x.id || x.lesson, s = p.today && p.today.labs && p.today.labs[id];
      var step = KL.labs.progress(p, id), begun = !!(s && (s.predict != null || s.tried || s.shown));
      return { lab: x, id: id, step: step, rank: step === 3 ? 2 : begun ? 0 : 1 };
    }).sort(function (a, b) {
      return a.rank - b.rank || order.indexOf(a.lab.lesson) - order.indexOf(b.lab.lesson) || (a.lab.kind === 'teacher') - (b.lab.kind === 'teacher');
    });
  }
  var STATE = { 0: B('Đang làm dở', 'Half-way'), 1: B('Chưa thử', 'Not tried yet'), 2: B('Đã xong', 'Done') };
  /* The first 3 labs show at once; every other open lab sits under "Xem thêm", so each lab stays reachable from its
   * subject page however many labs a course gets (TC-2 19/12: a 4th lab of Toán 3 had dropped out of the card). */
  function labsCard(p, course) {
    var all = courseLabs(p, course), list = all.slice(0, 3), more = all.slice(3);
    if (!list.length) return null;
    function item(x) {
      var tc = x.lab.kind === 'teacher';
      return h('li', null, h('a.btn.btn-ghost.subject-lab', { href: '#/explore/' + x.id, 'data-act': 'subject-lab', 'data-lab': x.id, 'data-rank': x.rank }, [
        ui.icon('bulb', 21),
        h('span', null, [bi(tc ? B('Con thử làm thầy cô', 'You be the teacher') : x.lab.hero.tag || B('Phòng thử', 'Try-it lab'), 'span', 'muted small'),
          bi(x.lab.hero.question, 'strong'), bi(STATE[x.rank], 'span', 'muted small')])]));
    }
    return h('section.card.subject-labs', { 'data-subject-labs': course }, [
      h('div.card-head', null, [ui.icon('bulb', 26), bi(B('Khám phá', 'Explore'), 'h2')]),
      bi(B('Phòng thử của môn: con đoán trước, tự thử rồi tự giải câu mới. Không tính điểm bài học.',
        'Try-it labs of this subject: guess first, test it, then solve new questions. Lesson scores are not touched.'), 'p', 'muted small'),
      h('ul.subject-labs-list', null, list.map(item)),
      more.length ? h('details.subject-labs-more', null, [
        h('summary', { 'data-act': 'subject-labs-more' }, bi(B('Xem thêm ' + more.length + ' phòng', 'See ' + more.length + ' more'))),
        h('ul.subject-labs-list', null, more.map(item))]) : null]);
  }
  var showSubject = V.subject;
  if (showSubject) V.subject = function (main, params) {
    showSubject.apply(V, arguments);
    var p = KL.store.active(), course = params && params.id, card = labsCard(p, course);
    var page = main.querySelector('[data-view="subject"]') || main.firstElementChild;
    if (!card || !page) return;
    var today = page.querySelector('[data-view="today"]');
    if (today && today.parentNode) today.parentNode.insertBefore(card, today.nextSibling);
    else page.insertBefore(card, page.children[1] || null);
  };

  /* ---------- tab label: "Lỗi hay sai" reads "Thử lại" (same #/mistakes link) ---------- */
  function wrapHeader() {   // called by js/app.js once KL.app exists
    var refresh = KL.app.refreshHeader;
    KL.app.refreshHeader = function () {
      refresh.apply(KL.app, arguments);
      if (!on(KL.store.active())) return;
      Array.prototype.forEach.call(doc.querySelectorAll('[data-nav="mistakes"] .nav-text'), function (el) {
        var text = B('Thử lại', 'Try again'); KL.ui.clear(el); el.appendChild(bi(text, 'span'));
      });
    };
  }

  KL.htg2 = { on: on, plan: plan, featured: featured, draftOf: draftOf, courseLabs: courseLabs, V2_GRADES: V2_GRADES,
    set: function (yes) { flag = yes ? 'moi' : 'cu'; try { root.localStorage.setItem(KEY, flag); } catch (e) { /* private mode */ } },
    wrapHeader: wrapHeader };
})(typeof window !== 'undefined' ? window : globalThis);

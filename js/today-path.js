/* The learning path pages behind "Hôm nay học gì?" (Toán 3 and Toán 7). Logic lives in js/today.js (KL.today, unit-tested);
 * this file only draws pages and records what happens on them.
 *   #/today/where        "Con đang ở đâu?": a short start check, one question at a time, can be skipped; then up to 3 skills to practise.
 *   #/today/skill/<id>   practise one skill: SESSION questions of that skill; afterwards a re-check with another question is booked.
 *   #/today/mix          mixed re-check: one new question for each of a few skills done right some days ago.
 *   #/today/variant      the re-check question itself (js/today.js).
 * Every lesson question answered anywhere in the app also becomes evidence of its skill (KL.ui.question is wrapped below).
 * Drafts (profile.today.whereDraft, .session, .mixDraft) keep a page where it was after a reload or a lost connection.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.today || !KL.views || !KL.ui) return;
  var T = KL.today, V = KL.views, ui = KL.ui, h = ui.h, bi = ui.bi;
  function B(vi, en) { return { vi: vi, en: en }; }
  function st(p) { if (!p.today || typeof p.today !== 'object') p.today = {}; return p.today; }
  /** "đọc, viết số…" -> "Đọc, viết số…" for a heading. */
  function cap(t) { var up = function (x) { return x ? x.charAt(0).toUpperCase() + x.slice(1) : x; }; return { vi: up(t.vi), en: up(t.en) }; }
  function fmt(iso) { var d = new Date(iso); return d.getDate() + '/' + (d.getMonth() + 1); }
  function save() { KL.store.save(); }
  function go(hash) { if ((root.location.hash || '') === hash) KL.app.route(); else root.location.hash = hash; }
  function questionOf(lesson, q) {
    var hit = KL.guard.findQuestion(lesson, q);
    if (hit && hit.q) return { q: hit.q, step: hit.step };
    var ex = KL.semesterExams && KL.semesterExams[lesson], found = null;
    if (ex) ex.groups.forEach(function (g) { g.items.forEach(function (it) { if (it.question.id === q) found = it.question; }); });
    return found ? { q: found, step: 'drill-set' } : null;
  }
  function titlebar(kicker, title, back) {
    return h('div.lesson-titlebar', null, [h('a.icon-btn', { href: back || '#/home', 'aria-label': KL.i18n.plain(B('Về trang chủ', 'Back home')) }, ui.icon('prev', 20)),
      h('div', null, [bi(kicker, 'span', 'muted'), bi(title, 'h1', 'lesson-h1')])]);
  }
  /** Evidence for a question shown on one of these pages. kinds: 'practice' (solo / hint / miss) or 'recheck' (re-ok / re-miss). */
  function recorder(p, skillId, item, src, kind) {
    var entry = null;
    return function (r) {
      if (r.tries === 1 && !entry) {
        var right = kind === 'recheck' ? 're-ok' : 'solo', wrong = kind === 'recheck' ? 're-miss' : 'miss';
        entry = T.addEvidence(p, skillId, { r: r.first ? right : wrong, q: item.q, lesson: item.lesson, src: src });
      } else if (entry && kind !== 'recheck' && entry.r === 'miss' && r.done) entry.r = 'hint';
      save();
    };
  }
  /** One question, tracked when it belongs to a lesson (wrong answers then go to "Lỗi hay sai" as usual). */
  function askOne(p, item, mode, onResult) {
    var hit = questionOf(item.lesson, item.q), L = KL.lessons[item.lesson];
    var tracked = !!KL.guard.findQuestion(item.lesson, item.q);
    return ui.question(hit.q, { videos: L ? L.videos : [], ctx: { lessonId: L ? item.lesson : null, grade: p.grade },
      track: tracked && mode ? { profile: p, lessonId: item.lesson, step: hit.step, mode: mode } : null, onResult: onResult });
  }

  /* ---------- evidence from every tracked lesson question (lessons, drills) ---------- */
  var question = ui.question;
  if (!question.klPath) {
    ui.question = function (q, opts) {
      var tr = opts && opts.track;
      if (tr && tr.profile && (tr.mode === undefined || tr.mode === 'D') && q && q.id) {
        var inner = opts.onResult;
        opts.onResult = function (r) {
          try { T.noteAnswer(tr.profile, tr.lessonId, q.id, r, tr.mode); } catch (e) { KL.warn('evidence: ' + (e && e.message)); }
          if (inner) inner(r);
        };
      }
      return question(q, opts);
    };
    ui.question.klPath = true;
  }

  /* ---------- #/today/where ---------- */
  function wherePage(main, course) {
    var p = KL.store.active();
    var draftKey = course === T.courseOf(p) ? 'whereDraft' : 'whereDraft-' + course;
    var page = h('div.lesson.today-path', { 'data-view': 'today-where' }, [titlebar(B('Hôm nay học gì?', 'What to do today?'), B('Con đang ở đâu?', 'Where are you now?'))]);
    main.appendChild(page);
    var plan = course ? T.placementPlan(course) : [];
    var s = st(p), draft = s[draftKey] && s[draftKey].course === course ? s[draftKey] : null;
    var body = h('div');
    page.appendChild(body);
    if (!plan.length) { body.appendChild(bi(B('Lớp này chưa có bài kiểm tra đầu vào.', 'There is no start check for this grade yet.'), 'p')); return; }
    function skip() { delete s[draftKey]; T.skipWhere(p, course); save(); go('#/home'); }
    function finish() {
      var answers = draft ? draft.answers : [];
      delete s[draftKey];
      if (!answers.length) { skip(); return; }
      var recs = T.saveWhere(p, course, answers);
      save();
      result(recs, answers);
    }
    function result(recs, answers) {
      ui.clear(body);
      var right = answers.filter(function (a) { return a.ok; }).length;
      body.appendChild(h('section.card', { 'data-where-done': '1' }, [
        bi(B('Con làm đúng ' + right + '/' + answers.length + ' câu.', right + ' of ' + answers.length + ' right.'), 'p', 'big-number-line'),
        recs.length ? bi(B('Nên luyện tiếp:', 'Practise next:'), 'h2') : bi(B('Con nắm được các phần này. Học bài tiếp theo nhé.', 'You know these parts. Go on with the next lesson.'), 'p'),
        recs.length ? h('ol.today-recs', null, recs.map(function (r) {
          return h('li.today-rec', { 'data-rec': r.skill, 'data-rec-kind': r.kind }, [bi(cap(r.name), 'strong'), bi(r.reason, 'p', 'muted'),
            h('a.btn.btn-primary', { href: '#/today/skill/' + r.skill, 'data-act': 'where-practise' }, [ui.icon('play', 18), bi(B('Luyện ngay', 'Practise now'))])]);
        })) : h('a.btn.btn-primary', { href: '#/home', 'data-act': 'where-home' }, bi(B('Về trang chủ', 'Back home')))
      ]));
    }
    function intro() {
      ui.clear(body);
      body.appendChild(h('section.card', { 'data-where-intro': '1' }, [
        bi(B('Con làm ' + plan.length + ' câu ngắn. Mỗi câu chỉ tính lần chọn đầu tiên. Xong, app gợi ý tối đa 3 phần nên luyện.',
          'Answer ' + plan.length + ' short questions. Only your first choice counts. Then the app suggests up to 3 parts to practise.'), 'p'),
        bi(B('Đây không phải bài thi, không có điểm. Không muốn làm thì bỏ qua.', 'This is not a test and has no score. You can skip it.'), 'p', 'muted'),
        h('div.row', null, [
          h('button.btn.btn-primary', { type: 'button', 'data-act': 'where-start', onclick: function () { draft = s[draftKey] = { course: course, i: 0, answers: [] }; save(); ask(); } }, [ui.icon('play', 18), bi(B('Bắt đầu', 'Start'))]),
          h('button.btn', { type: 'button', 'data-act': 'where-skip', onclick: skip }, bi(B('Bỏ qua', 'Skip')))])
      ]));
    }
    function ask() {
      ui.clear(body);
      var i = draft.i, item = plan[i];
      if (!item) { finish(); return; }
      var answered = draft.answers.some(function (a) { return a.q === item.q && a.skill === item.skill; });
      var next = h('button.btn.btn-primary', { type: 'button', 'data-act': 'where-next', hidden: !answered, onclick: function () { draft.i++; save(); ask(); } },
        bi(i + 1 < plan.length ? B('Câu tiếp', 'Next question') : B('Xem gợi ý', 'See suggestions')));
      body.appendChild(h('p.muted', { 'data-where-step': String(i + 1) }, bi(B('Câu ' + (i + 1) + '/' + plan.length, 'Question ' + (i + 1) + ' of ' + plan.length), 'span')));
      body.appendChild(h('div.q-wrap', null, [ui.question(item.question, { ctx: { lessonId: item.lesson, grade: p.grade }, onResult: function (r) {
        if (r.tries !== 1 || answered) return;
        answered = true;
        draft.answers.push({ skill: item.skill, cluster: item.cluster, q: item.q, ok: !!r.first });
        save();
        next.hidden = false;
      } })]));
      body.appendChild(h('div.row', null, [next, h('button.btn', { type: 'button', 'data-act': 'where-stop', onclick: finish }, bi(B('Dừng ở đây', 'Stop here')))]));
    }
    var done = T.placement(p, course);
    if (draft) ask();
    else if (done && !done.skipped && done.course === course) {
      result(T.recommend(course, done.answers), done.answers);
      body.appendChild(h('button.btn', { type: 'button', 'data-act': 'where-again', onclick: function () { draft = s[draftKey] = { course: course, i: 0, answers: [] }; save(); ask(); } }, bi(B('Làm lại kiểm tra', 'Do the check again'))));
    } else intro();
  }

  /* ---------- #/today/skill/<id> ---------- */
  function skillPage(main, skillId) {
    var p = KL.store.active(), skill = T.skill(skillId), s = st(p);
    if (!skill || T.coursesOf(p).indexOf(skill.course) < 0) { go('#/home'); return; }
    var page = h('div.lesson.today-path', { 'data-view': 'today-skill', 'data-skill': skill.id }, [titlebar(B('Luyện kỹ năng', 'Practise a skill'), cap(skill.name))]);
    main.appendChild(page);
    var sessionKey = skill.course === T.courseOf(p) ? 'session' : 'session-' + skill.course;
    var sess = s[sessionKey] && s[sessionKey].skill === skill.id ? s[sessionKey] : null;
    if (!sess) {
      sess = s[sessionKey] = { skill: skill.id, at: KL.now().toISOString(), items: T.chooseQuestions(p, skill, T.practiceCount(skill)).map(function (x) { return { lesson: x.lesson, q: x.q }; }), res: {} };
      save();
    }
    var status = T.skillStatus(p, skill.id);
    page.appendChild(h('p.muted', { 'data-skill-status': status.status }, bi(statusText(status), 'span')));
    var doneBox = h('div');
    function check() {
      var all = sess.items.every(function (it) { return sess.res[it.lesson + '|' + it.q] && sess.res[it.lesson + '|' + it.q].done; });
      if (!all) return;
      var solo = sess.items.filter(function (it) { return sess.res[it.lesson + '|' + it.q].first; }).length;
      var f = T.afterSession(p, skill.id, sess.items.map(function (it) { return it.q; }));
      delete s[sessionKey]; save();
      ui.clear(doneBox).appendChild(h('section.card.center-col', { 'data-skill-done': '1' }, [ui.icon('star', 40),
        bi(B('Con tự làm đúng ngay ' + solo + '/' + sess.items.length + ' câu.', solo + ' of ' + sess.items.length + ' right on the first try.'), 'p', 'big-number-line'),
        f ? bi(B('Ngày ' + fmt(f.dueAt) + ' app sẽ hỏi lại 1 câu khác của phần này.', 'On ' + fmt(f.dueAt) + ' the app will ask 1 other question on this.'), 'p') : null,
        h('a.btn.btn-primary', { href: '#/home', 'data-act': 'skill-home' }, bi(B('Về trang chủ', 'Back home')))]));
    }
    sess.items.forEach(function (it, i) {
      if (!questionOf(it.lesson, it.q)) return;
      var rec = recorder(p, skill.id, it, 'skill', 'practice');
      var saved = sess.res[it.lesson + '|' + it.q] || null;
      page.appendChild(h('div.q-wrap', null, [h('span.q-num', { text: String(i + 1) }), saved && saved.done ? doneNote(it) : askOne(p, it, 'S', function (r) {
        sess.res[it.lesson + '|' + it.q] = { first: sess.res[it.lesson + '|' + it.q] ? sess.res[it.lesson + '|' + it.q].first : r.first, done: r.done };
        if (r.done && r.first && KL.guard.findQuestion(it.lesson, it.q)) KL.guard.markFixed(p, it.lesson, it.q);   // an older mistake of this question, now right on the first try
        rec(r); check();
      })]));
    });
    page.appendChild(doneBox);
    check();
  }
  function doneNote(it) { return h('p.muted', { 'data-q-done': it.q }, bi(B('Câu này con đã làm xong.', 'You already finished this one.'), 'span')); }
  function statusText(x) {
    return {
      unknown: B('Chưa đủ dữ liệu về phần này: cần kiểm tra thêm.', 'Not enough answers on this yet: needs more checking.'),
      needs: B('Lần gần nhất con chưa làm đúng phần này: còn cần luyện.', 'Last time this was not right yet: needs practice.'),
      hint: B('Con làm đúng sau khi xem gợi ý. Luyện thêm để tự làm được.', 'Right after a hint. Practise to do it on your own.'),
      solid: B('Con đã tự làm được phần này.', 'You can do this on your own.')
    }[x.status];
  }

  /* ---------- #/today/mix ---------- */
  function mixPage(main, course) {
    var p = KL.store.active(), s = st(p);
    var draftKey = course === T.courseOf(p) ? 'mixDraft' : 'mixDraft-' + course;
    var page = h('div.lesson.today-path', { 'data-view': 'today-mix' }, [titlebar(B('Hôm nay học gì?', 'What to do today?'), B('Ôn trộn', 'Mixed re-check'))]);
    main.appendChild(page);
    var draft = s[draftKey] && s[draftKey].course === course ? s[draftKey] : null;
    if (!draft) {
      var used = {};   // one question id per page (ids like "p-error" repeat across lessons)
      var items = T.mixCandidates(p, course).map(function (sk) {
        var x = T.chooseQuestions(p, sk, 6).filter(function (y) { return !used[y.q]; })[0];
        if (!x) return null;
        used[x.q] = 1;
        return { skill: sk.id, lesson: x.lesson, q: x.q };
      }).filter(Boolean);
      if (!items.length) { page.appendChild(bi(B('Chưa có phần nào cần ôn trộn. Quay lại sau vài ngày nhé.', 'Nothing to mix yet. Come back in a few days.'), 'p')); return; }
      draft = s[draftKey] = { course: course, items: items, res: {} };
      save();
    }
    page.appendChild(bi(B('Mỗi câu thuộc một phần khác nhau con đã làm đúng trước đây. Chỉ tính lần chọn đầu tiên.', 'Each question is from a different part you got right before. Only your first choice counts.'), 'p', 'muted'));
    var doneBox = h('div');
    function check() {
      if (!draft.items.every(function (it) { return draft.res[it.lesson + '|' + it.q] && draft.res[it.lesson + '|' + it.q].tried; })) return;
      var ok = draft.items.filter(function (it) { return draft.res[it.lesson + '|' + it.q].first; });
      delete s[draftKey]; save();
      ui.clear(doneBox).appendChild(h('section.card.center-col', { 'data-mix-done': '1' }, [ui.icon('star', 40),
        bi(B('Con vẫn nhớ ' + ok.length + '/' + draft.items.length + ' phần.', 'You still remember ' + ok.length + ' of ' + draft.items.length + ' parts.'), 'p', 'big-number-line'),
        ok.length < draft.items.length ? bi(B('Phần chưa đúng đã vào mục Lỗi hay sai để luyện lại.', 'The parts that slipped are in My mistakes to practise again.'), 'p') : null,
        h('a.btn.btn-primary', { href: '#/home', 'data-act': 'mix-home' }, bi(B('Về trang chủ', 'Back home')))]));
    }
    draft.items.forEach(function (it, i) {
      if (!questionOf(it.lesson, it.q)) return;
      var rec = recorder(p, it.skill, it, 'mix', 'recheck'), saved = draft.res[it.lesson + '|' + it.q];
      page.appendChild(h('div.q-wrap', { 'data-mix-skill': it.skill }, [h('span.q-num', { text: String(i + 1) }), h('div.today-mix-item', null, [bi(cap(T.skill(it.skill).name), 'p', 'muted small'),
        saved && saved.tried ? doneNote(it) : askOne(p, it, 'X', function (r) {
          if (!draft.res[it.lesson + '|' + it.q]) draft.res[it.lesson + '|' + it.q] = { first: !!r.first, tried: true };
          rec(r); check();
        })])]));
    });
    page.appendChild(doneBox);
    check();
  }

  /* ---------- parent page: the learning-path report of each child ---------- */
  /** Make `p` the active learner and open `href` (a practice set from the parents' report). */
  function openFor(p, href) {
    return function (e) {
      if (e) e.preventDefault();
      KL.store.state.settings.activeProfile = p.id; save();
      go(href);
    };
  }
  V.skillBridge = function (p, lesson, parent) {
    var b = T.bridge(p, lesson);
    if (!b) return null;
    var href = '#/today/skill/' + b.next;
    var action = b.state === 'ready' ? B('Thử lại bài đang học', 'Retry the current skill') :
      b.state === 'review' ? B('Ôn bước nền', 'Review the earlier skill') : B('Thử bước nền', 'Check the earlier skill');
    var status = b.state === 'ready' ? B('Đã tự làm được', 'Solved independently') :
      b.state === 'review' ? B('Còn nhầm ở hai câu', 'Two different mistakes') : B('Cần kiểm tra thêm', 'Needs more evidence');
    var why = lesson === 'm3-muldiv-100000' ?
      B('Khi chia từng hàng, con ghép số dư với chữ số tiếp theo.', 'In long division, bring the next digit down beside the remainder.') :
      B('Với hai đại lượng tỉ lệ thuận, con có thể lập tỉ lệ thức để tìm số còn thiếu.', 'For direct proportion, use equal ratios to find the missing value.');
    return h('section.today-next', { 'data-bridge': b.state }, [
      bi(parent ? B('Cùng con tìm bước còn vướng', 'Find the tricky step together') : B('Hai bước nối với nhau thế nào?', 'How are these steps connected?'), 'h4'),
      bi(cap(b.base.name), 'strong'), bi(status, 'div'),
      h('div', { 'aria-hidden': 'true', text: '↓' }), bi(why, 'p'),
      bi(cap(b.target.name), 'strong'), bi(B('Con vừa sai ở hai câu khác nhau.', 'Two different questions were missed.'), 'p'),
      h('a.btn', { href: href, onclick: parent ? openFor(p, href) : null }, bi(action))
    ]);
  };
  V.pathReport = function (p, course) {
    var r = T.report(p, null, course);
    if (!r) return null;
    var names = function (list) { return list.map(function (x) { return cap(x.name).vi; }).join('; '); };
    var namesEn = function (list) { return list.map(function (x) { return cap(x.name).en; }).join('; '); };
    var rows = [];
    rows.push(h('li', { 'data-report': 'solid' }, [bi(B('Tự làm được', 'Can do on their own'), 'strong'), h('span', { text: ': ' }),
      r.solid.length ? bi(B(names(r.solid), namesEn(r.solid)), 'span') : bi(B('chưa có kỹ năng nào đủ bằng chứng', 'no skill with enough evidence yet'), 'span', 'muted')]));
    if (r.hinted.length) rows.push(h('li', { 'data-report': 'hint' }, [bi(B('Đúng sau gợi ý', 'Right after a hint'), 'strong'), h('span', { text: ': ' }), bi(B(names(r.hinted), namesEn(r.hinted)), 'span')]));
    rows.push(h('li', { 'data-report': 'repeating' }, [bi(B('Lỗi còn lặp', 'Mistakes that repeat'), 'strong'), h('span', { text: ': ' }),
      r.repeating.length ? h('ul.today-skills', null, r.repeating.map(function (x) {
        return h('li', { 'data-skill': x.skill }, [bi(cap(x.name), 'span'), h('span', { text: ' · ' }), bi(B('sai ' + x.wrong + ' lần', 'wrong ' + x.wrong + ' times'), 'span'), h('span', { text: ' · ' }),
          h('a', { href: '#/today/skill/' + x.skill, 'data-act': 'report-practise', 'data-skill': x.skill, onclick: openFor(p, '#/today/skill/' + x.skill) }, bi(B('Mở lượt luyện', 'Open a practice set'), 'span'))]);
      })) : bi(B('không có', 'none'), 'span', 'muted')]));
    var lr = r.lastReview;
    rows.push(h('li', { 'data-report': 'last-review' }, [bi(B('Lần ôn gần nhất', 'Last re-check'), 'strong'), h('span', { text: ': ' }),
      lr ? bi(B(fmt(lr.at) + ' · ' + cap(lr.name).vi + ' · ' + (lr.ok ? 'đúng' : 'còn sai'), fmt(lr.at) + ' · ' + cap(lr.name).en + ' · ' + (lr.ok ? 'right' : 'still wrong')), 'span')
        : bi(B('chưa ôn lần nào', 'no re-check yet'), 'span', 'muted')]));
    if (r.unknown || r.seen < 2) rows.push(h('li', { 'data-report': 'unknown' }, bi(r.seen < 2 ? B('Còn ít dữ liệu: cần kiểm tra thêm trước khi kết luận.', 'Little data yet: needs more checking before drawing conclusions.')
      : B(r.unknown + ' kỹ năng mới có 1 câu: cần kiểm tra thêm.', r.unknown + ' skills have only 1 answer: need more checking.'), 'span', 'muted')));
    return h('div.today-report', { 'data-path-report': p.id, 'data-course': r.course }, [
      bi(B('Lộ trình ' + r.label.vi, r.label.en + ' learning path'), 'h3'),
      h('ul.today-report-rows', null, rows),
      r.course === 'toan3' ? V.skillBridge(p, 'm3-muldiv-100000', true) :
        r.course === 'toan7' ? V.skillBridge(p, 'm7-proportional', true) : null,
      h('div.today-next', { 'data-report': 'next', 'data-kind': r.next.kind }, [bi(B('Việc nên làm tiếp', 'What to do next'), 'strong'), bi(r.next.reason, 'p'),
        h('a.btn.btn-primary', { href: r.next.href, 'data-act': 'report-go', onclick: openFor(p, r.next.href) }, [ui.icon('play', 16), bi(B('Mở cho ' + p.name, 'Open for ' + p.name), 'span')])])
    ]);
  };
  var showParent = V.parent;
  V.parent = function (main) {
    showParent.apply(V, arguments);
    Array.prototype.slice.call(main.querySelectorAll('.parent-profile[data-profile]')).forEach(function (box) {
      var p = KL.store.profile ? KL.store.profile(box.getAttribute('data-profile')) : null;
      if (!p) return;
      var old = box.querySelector('[data-today-parent]');
      T.coursesOf(p).forEach(function (course) { box.insertBefore(V.pathReport(p, course), old); });
    });
  };

  /* ---------- routes and the home card link ---------- */
  V.todayRoute = function (main, a, b) {
    if (a === 'skill' && b) return skillPage(main, b);
    var p = KL.store.active(), course = b || T.courseOf(p);
    if (T.coursesOf(p).indexOf(course) < 0) return go('#/home');
    if (a === 'variant') return V.todayVariant(main, course);
    if (a === 'where') return wherePage(main, course);
    if (a === 'mix') return mixPage(main, course);
    go('#/home');
  };
  var card = V.todayCard;
  V.todayCard = function (p, course) {
    var home = !course;
    course = course || T.courseOf(p);
    var el = card(p, course), w = T.placement(p, course);
    if (home && el.getAttribute('data-kind') !== 'where' && (!w || w.skipped)) {
      var n = T.placementPlan(course).length;
      if (n) el.appendChild(h('a.today-where-link', { href: T.pathHref('where', course), 'data-act': 'today-where' }, bi(B('Con đang ở đâu? Làm ' + n + ' câu ngắn', 'Where are you now? ' + n + ' short questions'))));
    }
    return el;
  };
  var showSubject = V.subject;
  V.subject = function (main, params) {
    showSubject.apply(V, arguments);
    var p = KL.store.active(), course = params && params.id;
    if (!T.isScience(course) || T.coursesOf(p).indexOf(course) < 0) return;
    var page = main.querySelector('[data-view="subject"]');
    if (!page) return;
    var suggestion = V.todayCard(p, course);
    var topics = page.querySelector('[data-role="science-skills"]');
    if (topics) {
      var duplicate = suggestion.querySelector('.today-where-link');
      if (duplicate) duplicate.remove();
      if (suggestion.getAttribute('data-kind') === 'where') {
        var link = topics.querySelector('.practice-heading a');
        if (link) link.remove();
        topics.insertBefore(suggestion, topics.firstChild);
        page.insertBefore(topics, page.children[1]);
        return;
      }
    }
    page.insertBefore(suggestion, page.children[1] || null);
  };
})(typeof window !== 'undefined' ? window : globalThis);
